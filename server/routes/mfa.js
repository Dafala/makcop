const express = require("express");
const crypto = require("crypto");
const OTPAuth = require("otpauth");
const { rateLimit } = require("express-rate-limit");
const pool = require("../config/database");
const { verifyPassword, hashToken } = require("../services/security");
const mfaCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/community",
};

const router = express.Router();

router.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skip: req => req.method === "GET" && req.path === "/status",
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many MFA attempts. Try again later." }
}));

function getKey() {
  const value = process.env.ADMIN_MFA_ENCRYPTION_KEY || "";

  if (!/^[a-f0-9]{64}$/i.test(value)) {
    throw new Error("Invalid MFA encryption key.");
  }

  return Buffer.from(value, "hex");
}

function encrypt(secret, userId) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(
    "aes-256-gcm", getKey(), iv
  );

  cipher.setAAD(Buffer.from(String(userId)));

  const encrypted = Buffer.concat([
    cipher.update(secret, "utf8"),
    cipher.final()
  ]);

  return [
    iv.toString("hex"),
    cipher.getAuthTag().toString("hex"),
    encrypted.toString("hex")
  ].join(":");
}

function decrypt(value, userId) {
  const [iv, tag, encrypted] = value.split(":");

  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    getKey(),
    Buffer.from(iv, "hex")
  );

  decipher.setAAD(Buffer.from(String(userId)));
  decipher.setAuthTag(Buffer.from(tag, "hex"));

  return Buffer.concat([
    decipher.update(Buffer.from(encrypted, "hex")),
    decipher.final()
  ]).toString("utf8");
}

// Rotate the password-only session token in the same transaction as MFA.
async function verifySession(connection, req) {
  const previousHash = hashToken(req.cookies.datacop_session);
  const [sessions] = await connection.execute(
    `SELECT TIMESTAMPDIFF(SECOND, UTC_TIMESTAMP(), expires_at) AS remaining
     FROM sessions WHERE id = ? AND user_id = ? AND token_hash = ?
     AND expires_at > UTC_TIMESTAMP() FOR UPDATE`,
    [req.adminSessionId, req.admin.id, previousHash]
  );
  if (!sessions.length || Number(sessions[0].remaining) < 1) {
    const error = new Error("Session expired. Sign in again.");
    error.status = 401;
    throw error;
  }
  const token = crypto.randomBytes(32).toString("hex");
  await connection.execute("UPDATE sessions SET token_hash = ? WHERE id = ?", [hashToken(token), req.adminSessionId]);
  await connection.execute(
    `INSERT INTO admin_mfa_sessions (session_id, verified_at)
     VALUES (?, UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE verified_at = UTC_TIMESTAMP()`,
    [req.adminSessionId]
  );
  return { token, maxAge: Number(sessions[0].remaining) * 1000 };
}
function sendVerified(res, session) {
  res.cookie("datacop_session", session.token, { ...mfaCookieOptions, maxAge: session.maxAge });
  res.json({ enabled: true, verified: true, message: "Administrator MFA verified." });
}

router.get("/status", async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT m.enabled_at, EXISTS (
        SELECT 1 FROM admin_mfa_sessions v
        WHERE v.session_id = ? AND v.verified_at >= m.enabled_at
      ) AS session_verified
      FROM admin_mfa m WHERE m.user_id = ?`,
      [req.adminSessionId, req.admin.id]
    );

    res.json({
      enabled: Boolean(rows[0]?.enabled_at),
      verified: Boolean(rows[0]?.enabled_at && Number(rows[0]?.session_verified))
    });
  } catch (error) {
    next(error);
  }
});

router.post("/setup", async (req, res, next) => {
  let connection;

  try {
    const { password } = req.body || {};

    if (typeof password !== "string" ||
        !password || password.length > 128) {
      return res.status(400).json({
        message: "Enter your administrator password."
      });
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [users] = await connection.execute(
      `SELECT email, password_hash FROM users
       WHERE id = ? AND role = 'admin'
       AND status = 'active'
       AND email_verified_at IS NOT NULL
       FOR UPDATE`,
      [req.admin.id]
    );

    if (!users.length ||
        !await verifyPassword(password, users[0].password_hash)) {
      await connection.rollback();
      return res.status(403).json({
        message: "Password verification failed."
      });
    }

    const [existing] = await connection.execute(
      "SELECT enabled_at FROM admin_mfa WHERE user_id = ? FOR UPDATE",
      [req.admin.id]
    );

    if (existing[0]?.enabled_at) {
      await connection.rollback();
      return res.status(409).json({
        message: "MFA is already enrolled."
      });
    }

    const secret = new OTPAuth.Secret({ size: 20 });

    const totp = new OTPAuth.TOTP({
      issuer: "DataCoP",
      label: users[0].email,
      algorithm: "SHA1",
      digits: 6,
      period: 30,
      secret
    });

    await connection.execute(
      `INSERT INTO admin_mfa
       (user_id, secret_encrypted, enrollment_expires_at)
       VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 10 MINUTE))
       ON DUPLICATE KEY UPDATE
       secret_encrypted = VALUES(secret_encrypted),
       enrollment_expires_at = VALUES(enrollment_expires_at),
       last_used_step = NULL`,
      [req.admin.id, encrypt(secret.base32, req.admin.id)]
    );

    await connection.commit();

    res.json({
      secret: secret.base32,
      uri: totp.toString(),
      expiresIn: 600
    });

  } catch (error) {
    if (connection) await connection.rollback();
    next(error);
  } finally {
    if (connection) connection.release();
  }
});

router.post("/confirm", async (req, res, next) => {
  let connection;

  try {
    const { code } = req.body || {};

    if (typeof code !== "string" || !/^\d{6}$/.test(code)) {
      return res.status(400).json({
        message: "Enter a six-digit authenticator code."
      });
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT secret_encrypted FROM admin_mfa
       WHERE user_id = ?
       AND enabled_at IS NULL
       AND enrollment_expires_at > UTC_TIMESTAMP()
       FOR UPDATE`,
      [req.admin.id]
    );

    if (!rows.length) {
      await connection.rollback();
      return res.status(400).json({
        message: "No valid MFA enrollment found."
      });
    }

    const totp = new OTPAuth.TOTP({
      algorithm: "SHA1",
      digits: 6,
      period: 30,
      secret: OTPAuth.Secret.fromBase32(
        decrypt(rows[0].secret_encrypted, req.admin.id)
      )
    });

    const timestamp = Date.now();

    const delta = totp.validate({
      token: code,
      timestamp,
      window: 1
    });

    if (delta === null) {
      await connection.rollback();
      return res.status(400).json({
        message: "Invalid authenticator code."
      });
    }

    await connection.execute(
      `UPDATE admin_mfa
       SET enabled_at = UTC_TIMESTAMP(),
           enrollment_expires_at = NULL,
           last_used_step = ?
       WHERE user_id = ?`,
      [Math.floor(timestamp / 30000) + delta, req.admin.id]
    );

    const session = await verifySession(connection, req);
    await connection.commit();
    sendVerified(res, session);

  } catch (error) {
    if (connection) await connection.rollback();
    next(error);
  } finally {
    if (connection) connection.release();
  }
});

router.post("/verify", async (req, res, next) => {
  const code = req.body?.code;
  if (typeof code !== "string" || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ message: "Enter a six-digit authenticator code." });
  }
  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      `SELECT secret_encrypted, last_used_step FROM admin_mfa
       WHERE user_id = ? AND enabled_at IS NOT NULL FOR UPDATE`,
      [req.admin.id]
    );
    if (!rows.length) {
      await connection.rollback();
      return res.status(400).json({ message: "MFA enrollment is required." });
    }
    const totp = new OTPAuth.TOTP({ algorithm: "SHA1", digits: 6, period: 30,
      secret: OTPAuth.Secret.fromBase32(decrypt(rows[0].secret_encrypted, req.admin.id)) });
    const timestamp = Date.now();
    const delta = totp.validate({ token: code, timestamp, window: 1 });
    const step = delta === null ? null : Math.floor(timestamp / 30000) + delta;
    if (step === null || (rows[0].last_used_step !== null && step <= Number(rows[0].last_used_step))) {
      await connection.rollback();
      return res.status(400).json({ message: "Invalid or already used code. Wait for the next code and try again." });
    }
    await connection.execute("UPDATE admin_mfa SET last_used_step = ? WHERE user_id = ?", [step, req.admin.id]);
    const session = await verifySession(connection, req);
    await connection.commit();
    sendVerified(res, session);
  } catch (error) {
    if (connection) await connection.rollback();
    if (error.status === 401) return res.status(401).json({ message: "Session expired. Sign in again." });
    next(error);
  } finally { if (connection) connection.release(); }
});

module.exports = router;
