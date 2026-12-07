require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { rateLimit } = require("express-rate-limit");

const pool = require("./config/database");
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");

const app = express();

// DataCoP API security headers
app.disable("x-powered-by");

app.use("/api/community", (req, res, next) => {
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});


const PORT = Number(process.env.PORT || 5000);
const FRONTEND_ORIGIN =
  new URL(process.env.FRONTEND_URL).origin;

app.disable("x-powered-by");

app.use(helmet());

app.use(cors({
  origin: FRONTEND_ORIGIN,
  credentials: true,
}));

app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());

app.use("/api/community", (req, res, next) => {
  res.set("Cache-Control", "no-store");

  if (
    ["POST", "PUT", "PATCH", "DELETE"].includes(req.method) &&
    req.get("Origin") !== FRONTEND_ORIGIN
  ) {
    return res.status(403).json({
      message: "Request origin not permitted.",
    });
  }

  next();
});

app.use("/api/community", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
}));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: {
    message: "Too many attempts. Please try again later.",
  },
});

app.use("/api/community/login", authLimiter);
app.use("/api/community/signup", authLimiter);
app.use("/api/community/verify", authLimiter);
app.use("/api/community/resend-verification", authLimiter);
app.use("/api/community/forgot-password", authLimiter);
app.use("/api/community/reset-password", authLimiter);

app.use("/api/community/admin", adminRoutes);
app.use("/api/community/events", require("./routes/communityEvents").member);
app.use("/api/community/learning", require("./routes/communityLearning").member);
app.use("/api/community/growth", require("./routes/communityGrowth").member);
app.use("/api/community/research-centre", require("./routes/communityResearch").member);
app.use("/api/community/operations", require("./routes/communityOperations").member);
app.use("/api/community/privacy-centre", require("./routes/communityPrivacy").member);
app.use("/api/community/certificate-verification", require("./routes/communityOperations").publicRouter);
app.use("/api/community/polls", require("./routes/polls").member);
app.use("/api/community/profile-photo", require("./routes/profilePhoto"));
app.use("/api/community/profile", require("./routes/profile"));
app.use("/api/community/directory", require("./routes/directory"));
app.use("/api/community/messages", require("./routes/messages"));
app.use("/api/community/engagement", require("./routes/engagement").visitor);
app.use("/api/community/traffic", require("./routes/traffic").visitor);
app.use("/api/community/notifications", require("./routes/notifications"));
app.use("/api/community/announcements", require("./routes/announcements").member);
app.use("/api/community/resources", require("./routes/resources").member);
app.use("/api/community/discussions", require("./routes/discussions"));
app.use("/api/community", authRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    service: "DataCoP Community API",
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: "Endpoint not found.",
  });
});

app.use((error, req, res, next) => {
  console.error("API error:", error.code || error.name);

  res.status(500).json({
    message: "An internal server error occurred.",
  });
});

async function startServer() {
  try {
    await pool.query("SELECT 1");

    app.listen(PORT, () => {
      console.log(`DataCoP API running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Unable to connect to MySQL:", error.code);
    process.exitCode = 1;
    await pool.end();
  }
}

startServer();