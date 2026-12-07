const express = require("express");
const pool = require("../config/database");

const {
  hashPassword,
  verifyPassword,
  generateToken,
  hashToken,
} = require("../services/security");

const {
  sendVerificationEmail,
  sendPasswordResetEmail,
} = require("../services/email");

const router = express.Router();

const COOKIE_NAME = "datacop_session";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/community",
};

const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

const validToken = (value) =>
  typeof value === "string" &&
  /^[a-f0-9]{64}$/.test(value);

const validEmail = (value) =>
  typeof value === "string" &&
  value.length <= 254 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const validText = (value, max) =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  value.trim().length <= max;

const dummyHash = hashPassword(generateToken());

// SIGN UP

router.post("/signup", asyncHandler(async (req, res) => {
  const {
    fullName,
    email,
    country,
    organisation,
    jobTitle,
    interest,
    password,
    privacyConsent,
  } = req.body || {};

  if (
    !validText(fullName, 150) ||
    !validEmail(email) ||
    !validText(country, 100) ||
    !validText(organisation, 255) ||
    !validText(jobTitle, 150) ||
    !validText(interest, 150) ||
    typeof password !== "string" ||
    password.length < 15 ||
    password.length > 128 ||
    privacyConsent !== true
  ) {
    return res.status(400).json({
      message: "Please provide valid registration details.",
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await hashPassword(password);
  const token = generateToken();

  const message =
    "Registration received. If eligible, you will receive verification instructions by email.";

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [result] = await connection.execute(
      `INSERT INTO users (
        full_name, email, password_hash, country,
        organisation, job_title, interest,
        privacy_consent_at, privacy_policy_version
      ) VALUES (?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), ?)`,
      [
        fullName.trim(),
        normalizedEmail,
        passwordHash,
        country.trim(),
        organisation.trim(),
        jobTitle.trim(),
        interest.trim(),
        process.env.PRIVACY_POLICY_VERSION || "1.0",
      ]
    );

    await connection.execute(
      `INSERT INTO account_tokens (
        user_id, token_hash, token_type, expires_at
      ) VALUES (
        ?, ?, 'verify_email',
        DATE_ADD(UTC_TIMESTAMP(), INTERVAL 24 HOUR)
      )`,
      [result.insertId, hashToken(token)]
    );

    await connection.commit();

  } catch (error) {
    await connection.rollback();

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(202).json({ message });
    }

    throw error;

  } finally {
    connection.release();
  }

  try {
    await sendVerificationEmail(normalizedEmail, token);
  } catch {
    console.error("Verification email delivery failed.");
  }

  res.status(202).json({ message });
}));


// VERIFY EMAIL

router.post("/verify", asyncHandler(async (req, res) => {
  const { token } = req.body || {};

  if (!validToken(token)) {
    return res.status(400).json({
      message: "Invalid verification token.",
    });
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT t.id, t.user_id
       FROM account_tokens t
       INNER JOIN users u ON u.id = t.user_id
       WHERE t.token_hash = ?
       AND t.token_type = 'verify_email'
       AND t.used_at IS NULL
       AND t.expires_at > UTC_TIMESTAMP()
       AND u.status = 'pending'
       FOR UPDATE`,
      [hashToken(token)]
    );

    if (rows.length === 0) {
      await connection.rollback();

      return res.status(400).json({
        message: "Invalid or expired verification link.",
      });
    }

    await connection.execute(
      `UPDATE users
       SET status = 'active',
           email_verified_at = UTC_TIMESTAMP()
       WHERE id = ?`,
      [rows[0].user_id]
    );

    await connection.execute(
      `UPDATE account_tokens
       SET used_at = UTC_TIMESTAMP()
       WHERE user_id = ?
       AND token_type = 'verify_email'
       AND used_at IS NULL`,
      [rows[0].user_id]
    );

    await connection.commit();

    res.json({
      message: "Email verified successfully. You can now log in.",
    });

  } catch (error) {
    await connection.rollback();
    throw error;

  } finally {
    connection.release();
  }
}));


// LOGIN

router.post("/login", asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};

  if (
    !validEmail(email) ||
    typeof password !== "string" ||
    password.length > 128
  ) {
    return res.status(400).json({
      message: "Invalid login details.",
    });
  }

  const [rows] = await pool.execute(
    `SELECT id, password_hash, status, email_verified_at
     FROM users
     WHERE email = ?
     LIMIT 1`,
    [email.trim().toLowerCase()]
  );

  const user = rows[0];

  const valid = await verifyPassword(
    password,
    user ? user.password_hash : await dummyHash
  );

  if (!user || !valid) {
    return res.status(401).json({
      message: "Invalid email or password.",
    });
  }

  if (user.status !== "active" || !user.email_verified_at) {
    return res.status(403).json({
      message: "Your account is not active. Check your verification email.",
    });
  }

  const token = generateToken();

  const existingToken = req.cookies[COOKIE_NAME];

  if (validToken(existingToken)) {
    await pool.execute(
      "DELETE FROM sessions WHERE token_hash = ?",
      [hashToken(existingToken)]
    );
  }

  await pool.execute(
    `INSERT INTO sessions (
      user_id, token_hash, expires_at
    ) VALUES (
      ?, ?,
      DATE_ADD(UTC_TIMESTAMP(), INTERVAL 8 HOUR)
    )`,
    [user.id, hashToken(token)]
  );

  res.cookie(COOKIE_NAME, token, {
    ...cookieOptions,
    maxAge: 8 * 60 * 60 * 1000,
  });

  res.json({
    message: "Login successful.",
  });
}));


// CURRENT MEMBER PROFILE

router.get("/me", asyncHandler(async (req, res) => {
  const token = req.cookies[COOKIE_NAME];

  if (!validToken(token)) {
    return res.status(401).json({
      message: "Authentication required.",
    });
  }

  const [rows] = await pool.execute(
    `SELECT
      u.id,
      u.full_name AS fullName,
      u.email,
      u.country,
      u.organisation,
      u.job_title AS jobTitle,
      u.interest,
      u.role

     FROM sessions s
     INNER JOIN users u ON u.id = s.user_id

     WHERE s.token_hash = ?
     AND s.expires_at > UTC_TIMESTAMP()
     AND u.status = 'active'
     AND u.email_verified_at IS NOT NULL
     LIMIT 1`,
    [hashToken(token)]
  );

  if (rows.length === 0) {
    return res.status(401).json({
      message: "Your session has expired.",
    });
  }

  res.json(rows[0]);
}));


// LOGOUT

router.post("/logout", asyncHandler(async (req, res) => {
  const token = req.cookies[COOKIE_NAME];

  if (validToken(token)) {
    await pool.execute(
      "DELETE FROM sessions WHERE token_hash = ?",
      [hashToken(token)]
    );
  }

  res.clearCookie(COOKIE_NAME, cookieOptions);

  res.json({
    message: "Logged out successfully.",
  });
}));

// RESEND VERIFICATION EMAIL

router.post(
  "/resend-verification",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body || {};

    const message =
      "If your account is eligible, a verification email will be sent.";

    if (
      !validEmail(email) ||
      typeof password !== "string" ||
      password.length > 128
    ) {
      return res.status(400).json({
        message: "Invalid account details.",
      });
    }

    const [rows] = await pool.execute(
      `SELECT id, password_hash, status
       FROM users WHERE email = ? LIMIT 1`,
      [email.trim().toLowerCase()]
    );

    const user = rows[0];

    const valid = await verifyPassword(
      password,
      user ? user.password_hash : await dummyHash
    );

    if (!user || !valid || user.status !== "pending") {
      return res.status(202).json({ message });
    }

    const token = generateToken();

    await pool.execute(
      `INSERT INTO account_tokens (
        user_id, token_hash, token_type, expires_at
      ) VALUES (
        ?, ?, 'verify_email',
        DATE_ADD(UTC_TIMESTAMP(), INTERVAL 24 HOUR)
      )`,
      [user.id, hashToken(token)]
    );

    res.status(202).json({ message });

    try {
      await sendVerificationEmail(email, token);
    } catch {
      console.error("Verification email delivery failed.");
    }
  })
);


// FORGOT PASSWORD

router.post(
  "/forgot-password",
  asyncHandler(async (req, res) => {
    const { email } = req.body || {};

    if (!validEmail(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    const message =
      "If an active account exists, password reset instructions will be sent.";

    const [rows] = await pool.execute(
      `SELECT id FROM users
       WHERE email = ?
       AND status = 'active'
       AND email_verified_at IS NOT NULL
       LIMIT 1`,
      [email.trim().toLowerCase()]
    );

    if (!rows.length) {
      return res.status(202).json({ message });
    }

    const token = generateToken();

    await pool.execute(
      `INSERT INTO account_tokens (
        user_id, token_hash, token_type, expires_at
      ) VALUES (
        ?, ?, 'password_reset',
        DATE_ADD(UTC_TIMESTAMP(), INTERVAL 30 MINUTE)
      )`,
      [rows[0].id, hashToken(token)]
    );

    res.status(202).json({ message });

    try {
      await sendPasswordResetEmail(email, token);
    } catch {
      console.error("Password reset email delivery failed.");
    }
  })
);


// RESET PASSWORD

router.post(
  "/reset-password",
  asyncHandler(async (req, res) => {
    const { token, password } = req.body || {};

    if (
      !validToken(token) ||
      typeof password !== "string" ||
      password.length < 15 ||
      password.length > 128
    ) {
      return res.status(400).json({
        message: "Invalid token or password.",
      });
    }

    const passwordHash = await hashPassword(password);
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const [rows] = await connection.execute(
        `SELECT t.id, t.user_id
         FROM account_tokens t
         INNER JOIN users u ON u.id = t.user_id
         WHERE t.token_hash = ?
         AND t.token_type = 'password_reset'
         AND t.expires_at > UTC_TIMESTAMP()
         AND t.used_at IS NULL
         AND u.status = 'active'
         FOR UPDATE`,
        [hashToken(token)]
      );

      if (!rows.length) {
        await connection.rollback();

        return res.status(400).json({
          message: "Invalid or expired password reset link.",
        });
      }

      const userId = rows[0].user_id;

      await connection.execute(
        `UPDATE users
         SET password_hash = ?
         WHERE id = ?`,
        [passwordHash, userId]
      );

      await connection.execute(
        `UPDATE account_tokens
         SET used_at = UTC_TIMESTAMP()
         WHERE user_id = ?
         AND token_type = 'password_reset'
         AND used_at IS NULL`,
        [userId]
      );

      // Revoke all existing login sessions.
      await connection.execute(
        "DELETE FROM sessions WHERE user_id = ?",
        [userId]
      );

      await connection.commit();

      res.clearCookie(COOKIE_NAME, cookieOptions);

      res.json({
        message: "Password reset successful. Please log in.",
      });

    } catch (error) {
      await connection.rollback();
      throw error;

    } finally {
      connection.release();
    }
  })
);

module.exports = router;