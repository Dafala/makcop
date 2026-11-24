"use strict";
require("dotenv").config({ path: require("node:path").join(__dirname, ".env") });

const path = require("node:path");
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { rateLimit } = require("express-rate-limit");
const mysql = require("mysql2/promise");
const nodemailer = require("nodemailer");
const { hashPassword, verifyPassword, makeToken, tokenHash, isToken } = require("./security.cjs");

const required = ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD", "FRONTEND_URL"];
for (const name of required) {
  if (!process.env[name]) throw new Error("Required environment variable missing: " + name);
}
const FRONTEND_ORIGIN = new URL(process.env.FRONTEND_URL).origin;
const PRODUCTION = process.env.NODE_ENV === "production";
if (PRODUCTION && !FRONTEND_ORIGIN.startsWith("https://")) {
  throw new Error("FRONTEND_URL must use HTTPS in production");
}
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 20,
  charset: "utf8mb4",
  timezone: "Z",
});
const mailReady = [
  "SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD", "EMAIL_FROM",
].every(name => Boolean(process.env[name]));
if (PRODUCTION && !mailReady) {
  throw new Error("SMTP_HOST, SMTP_USER, SMTP_PASSWORD and EMAIL_FROM are required in production");
}
const mail = mailReady ? nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: process.env.SMTP_SECURE === "true",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
}) : null;

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      "script-src": ["'self'", "https://www.googletagmanager.com", "https://www.google-analytics.com"],
      "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      "font-src": ["'self'", "data:", "https://fonts.gstatic.com"],
      "img-src": ["'self'", "data:", "https:"],
      "frame-src": ["'self'", "https://www.youtube.com", "https://www.youtube-nocookie.com"],
      "connect-src": ["'self'", "https://www.google-analytics.com", "https://region1.google-analytics.com"],
      "upgrade-insecure-requests": PRODUCTION ? [] : null,
    },
  },
}));
app.use((req, res, next) => {
  if (process.env.ROBOTS_NOINDEX === "true") {
    res.set("X-Robots-Tag", "noindex, nofollow");
  }
  next();
});
app.use(cors({ origin: FRONTEND_ORIGIN, credentials: true }));
app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());

const api = express.Router();
const COOKIE = "datacop_session";
const cookieOptions = {
  httpOnly: true,
  secure: PRODUCTION,
  sameSite: "lax",
  path: "/api/community",
};
const GENERIC_REGISTRATION = "If eligible, you will receive a verification email. Please check your inbox.";
const GENERIC_RESET = "If an active account exists, password reset instructions will be sent.";
const GENERIC_RESEND = "If eligible, your verification email will be sent.";
const validText = (value, max) =>
  typeof value === "string" && value.trim().length > 0 && value.trim().length <= max;
const validEmail = (value) =>
  typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const normalizedEmail = value => value.trim().toLowerCase();
const safe = handler => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

const limitApi = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});
const limitAuth = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many attempts. Try again later." },
});

api.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method) &&
      req.get("Origin") !== FRONTEND_ORIGIN) {
    return res.status(403).json({ message: "Request origin not permitted." });
  }
  next();
});
api.use(limitApi);
for (const endpoint of [
  "/signup", "/login", "/verify", "/resend-verification", "/forgot-password", "/reset-password",
]) api.use(endpoint, limitAuth);

async function sendAccountEmail(to, type, token) {
  if (!mail) throw new Error("SMTP is not configured");
  const verify = type === "verify_email";
  const page = verify ? "verify" : "reset-password";
  const link = FRONTEND_ORIGIN + "/community/" + page + "#token=" + token;
  await mail.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: verify ? "Verify your DataCoP membership" : "Reset your DataCoP password",
    text: [
      verify ? "Welcome to the DataCoP Community." : "A password reset was requested for your DataCoP account.",
      "",
      "Open this link:",
      link,
      "",
      verify ? "Link expires after 24 hours." : "Link expires after 30 minutes.",
      "If you did not request this, ignore this message.",
      "",
      "DataCoP Community",
    ].join("\n"),
  });
}
async function insertAccountToken(userId, type, durationMinutes) {
  const token = makeToken();
  await pool.execute(
    "INSERT INTO account_tokens (user_id, token_hash, token_type, expires_at) VALUES (?, ?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL " +
      Number(durationMinutes) + " MINUTE))",
    [userId, tokenHash(token), type]
  );
  return token;
}
const dummyPasswordHash = hashPassword(makeToken());

api.post("/signup", safe(async (req, res) => {
  const {
    fullName, email, country, organisation, jobTitle, interest, password, privacyConsent,
  } = req.body || {};
  if (!validText(fullName, 150) || !validEmail(email) ||
      !validText(country, 100) || !validText(organisation, 255) ||
      !validText(jobTitle, 150) || !validText(interest, 150) ||
      typeof password !== "string" || password.length < 15 ||
      password.length > 128 || privacyConsent !== true) {
    return res.status(400).json({ message: "Please provide valid registration details." });
  }
  const hashed = await hashPassword(password);
  const connection = await pool.getConnection();
  let userId;
  let token;
  try {
    await connection.beginTransaction();
    const [result] = await connection.execute(
      "INSERT INTO users (full_name,email,password_hash,country,organisation,job_title,interest,privacy_consent_at,privacy_policy_version) " +
      "VALUES (?,?,?,?,?,?,?,UTC_TIMESTAMP(),?)",
      [fullName.trim(), normalizedEmail(email), hashed, country.trim(), organisation.trim(),
        jobTitle.trim(), interest.trim(), process.env.PRIVACY_POLICY_VERSION || "1.0"]
    );
    userId = result.insertId;
    token = makeToken();
    await connection.execute(
      "INSERT INTO account_tokens (user_id,token_hash,token_type,expires_at) " +
      "VALUES (?,?,'verify_email',DATE_ADD(UTC_TIMESTAMP(),INTERVAL 24 HOUR))",
      [userId, tokenHash(token)]
    );
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(202).json({ message: GENERIC_REGISTRATION });
    }
    throw error;
  } finally {
    connection.release();
  }
  try {
    await sendAccountEmail(normalizedEmail(email), "verify_email", token);
  } catch (error) {
    console.error("Verification delivery unavailable:", error.code || error.name);
  }
  res.status(202).json({ message: GENERIC_REGISTRATION });
}));

api.post("/verify", safe(async (req, res) => {
  const { token } = req.body || {};
  if (!isToken(token)) return res.status(400).json({ message: "Invalid verification token." });
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      "SELECT t.id,t.user_id FROM account_tokens t JOIN users u ON u.id=t.user_id " +
      "WHERE t.token_hash=? AND t.token_type='verify_email' AND t.used_at IS NULL " +
      "AND t.expires_at>UTC_TIMESTAMP() AND u.status='pending' FOR UPDATE",
      [tokenHash(token)]
    );
    if (!rows.length) {
      await connection.rollback();
      return res.status(400).json({ message: "Invalid or expired verification link." });
    }
    await connection.execute(
      "UPDATE users SET status='active',email_verified_at=UTC_TIMESTAMP() WHERE id=?",
      [rows[0].user_id]
    );
    await connection.execute(
      "UPDATE account_tokens SET used_at=UTC_TIMESTAMP() " +
      "WHERE user_id=? AND token_type='verify_email' AND used_at IS NULL",
      [rows[0].user_id]
    );
    await connection.commit();
    res.json({ message: "Email verified. You can now log in." });
  } catch (error) {
    await connection.rollback(); throw error;
  } finally { connection.release(); }
}));

api.post("/resend-verification", safe(async (req, res) => {
  const { email, password } = req.body || {};
  if (!validEmail(email) || typeof password !== "string" || password.length > 128) {
    return res.status(400).json({ message: "Invalid account details." });
  }
  const [rows] = await pool.execute(
    "SELECT id,password_hash,status FROM users WHERE email=? LIMIT 1",
    [normalizedEmail(email)]
  );
  const user = rows[0];
  const valid = await verifyPassword(password, user ? user.password_hash : await dummyPasswordHash);
  if (user && valid && user.status === "pending") {
    const token = await insertAccountToken(user.id, "verify_email", 1440);
    try { await sendAccountEmail(normalizedEmail(email), "verify_email", token); }
    catch (error) { console.error("Verification resend unavailable:", error.code || error.name); }
  }
  res.status(202).json({ message: GENERIC_RESEND });
}));

api.post("/forgot-password", safe(async (req, res) => {
  const { email } = req.body || {};
  if (!validEmail(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  const [rows] = await pool.execute(
    "SELECT id FROM users WHERE email=? AND status='active' AND email_verified_at IS NOT NULL LIMIT 1",
    [normalizedEmail(email)]
  );
  if (rows.length) {
    const token = await insertAccountToken(rows[0].id, "password_reset", 30);
    try { await sendAccountEmail(normalizedEmail(email), "password_reset", token); }
    catch (error) { console.error("Reset email unavailable:", error.code || error.name); }
  }
  res.status(202).json({ message: GENERIC_RESET });
}));

api.post("/reset-password", safe(async (req, res) => {
  const { token, password } = req.body || {};
  if (!isToken(token) || typeof password !== "string" ||
      password.length < 15 || password.length > 128) {
    return res.status(400).json({ message: "Invalid link or password." });
  }
  const hashed = await hashPassword(password);
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      "SELECT t.user_id FROM account_tokens t JOIN users u ON u.id=t.user_id " +
      "WHERE t.token_hash=? AND t.token_type='password_reset' AND t.used_at IS NULL " +
      "AND t.expires_at>UTC_TIMESTAMP() AND u.status='active' FOR UPDATE",
      [tokenHash(token)]
    );
    if (!rows.length) {
      await connection.rollback();
      return res.status(400).json({ message: "Invalid or expired reset link." });
    }
    const userId = rows[0].user_id;
    await connection.execute("UPDATE users SET password_hash=? WHERE id=?", [hashed, userId]);
    await connection.execute(
      "UPDATE account_tokens SET used_at=UTC_TIMESTAMP() WHERE user_id=? AND token_type='password_reset' AND used_at IS NULL",
      [userId]
    );
    await connection.execute("DELETE FROM sessions WHERE user_id=?", [userId]);
    await connection.commit();
    res.clearCookie(COOKIE, cookieOptions);
    res.json({ message: "Password changed. Please log in." });
  } catch (error) { await connection.rollback(); throw error; }
  finally { connection.release(); }
}));

api.post("/login", safe(async (req, res) => {
  const { email, password } = req.body || {};
  if (!validEmail(email) || typeof password !== "string" || password.length > 128) {
    return res.status(400).json({ message: "Invalid email or password." });
  }
  const [rows] = await pool.execute(
    "SELECT id,password_hash,status,email_verified_at FROM users WHERE email=? LIMIT 1",
    [normalizedEmail(email)]
  );
  const user = rows[0];
  const valid = await verifyPassword(password, user ? user.password_hash : await dummyPasswordHash);
  if (!user || !valid) {
    return res.status(401).json({ message: "Invalid email or password." });
  }
  if (user.status !== "active" || !user.email_verified_at) {
    return res.status(403).json({ message: "Account inactive. Check your email verification." });
  }
  const token = makeToken();
  await pool.execute(
    "INSERT INTO sessions (user_id,token_hash,expires_at) " +
    "VALUES (?,?,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR))",
    [user.id, tokenHash(token)]
  );
  res.cookie(COOKIE, token, { ...cookieOptions, maxAge: 8 * 60 * 60 * 1000 });
  res.json({ message: "Login successful." });
}));

api.get("/me", safe(async (req, res) => {
  const token = req.cookies[COOKIE];
  if (!isToken(token)) {
    return res.status(401).json({ message: "Authentication required." });
  }
  const [rows] = await pool.execute(
    "SELECT u.id,u.full_name AS fullName,u.email,u.country,u.organisation," +
    "u.job_title AS jobTitle,u.interest,u.role FROM sessions s " +
    "JOIN users u ON u.id=s.user_id " +
    "WHERE s.token_hash=? AND s.expires_at>UTC_TIMESTAMP() " +
    "AND u.status='active' AND u.email_verified_at IS NOT NULL LIMIT 1",
    [tokenHash(token)]
  );
  if (!rows.length) return res.status(401).json({ message: "Session expired." });
  res.json(rows[0]);
}));

api.post("/logout", safe(async (req, res) => {
  const token = req.cookies[COOKIE];
  if (isToken(token)) {
    await pool.execute("DELETE FROM sessions WHERE token_hash=?", [tokenHash(token)]);
  }
  res.clearCookie(COOKIE, cookieOptions);
  res.json({ message: "Logged out successfully." });
}));

app.use("/api/community", api);
app.get("/api/health", (req, res) => res.json({ status: "OK", service: "DataCoP Community" }));
app.use("/api", (req, res) => res.status(404).json({ message: "API endpoint not found." }));

const dist = path.resolve(__dirname, "../dist");
app.use(express.static(dist, { index: false }));
app.get("*", (req, res, next) => {
  res.sendFile(path.join(dist, "index.html"), error => {
    if (error) next(error);
  });
});
app.use((error, req, res, next) => {
  console.error("API/server error:", error.code || error.name);
  if (res.headersSent) return next(error);
  res.status(500).json({ message: "An internal server error occurred." });
});

async function start() {
  await pool.query("SELECT 1");
  const port = Number(process.env.PORT || 5000);
  app.listen(port, "0.0.0.0", () => {
    console.log("DataCoP Community API started on port " + port);
  });
}
start().catch(error => {
  console.error("Startup failed:", error.code || error.name);
  process.exitCode = 1;
  pool.end().catch(() => {});
});
