const express = require("express");
const pool = require("../config/database");
const { hashToken } = require("../services/security");

const router = express.Router();

async function requireAdmin(req, res, next) {
  try {
    const token = req.cookies?.datacop_session;

    if (
      typeof token !== "string" ||
      !/^[a-f0-9]{64}$/.test(token)
    ) {
      return res.status(401).json({
        message: "Authentication required."
      });
    }

    const [rows] = await pool.execute(
      `SELECT u.id, u.full_name AS fullName, u.role
       FROM sessions s
       INNER JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ?
       AND s.expires_at > UTC_TIMESTAMP()
       AND u.status = 'active'
       AND u.email_verified_at IS NOT NULL
       LIMIT 1`,
      [hashToken(token)]
    );

    if (!rows.length) {
      return res.status(401).json({
        message: "Invalid or expired session."
      });
    }

    if (rows[0].role !== "admin") {
      return res.status(403).json({
        message: "Administrator access required."
      });
    }

    req.admin = rows[0];
    next();

  } catch (error) {
    next(error);
  }
}

router.use(requireAdmin);

router.get("/overview", async (req, res, next) => {
  try {
    const [stats] = await pool.query(`
      SELECT
        COUNT(*) AS totalMembers,
        COALESCE(SUM(status = 'active'), 0) AS activeMembers,
        COALESCE(SUM(status = 'pending'), 0) AS pendingMembers,
        COALESCE(SUM(status = 'suspended'), 0) AS suspendedMembers
      FROM users
    `);

    const [recentMembers] = await pool.query(`
      SELECT
        id,
        full_name AS fullName,
        country,
        organisation,
        role,
        status,
        created_at AS createdAt
      FROM users
      ORDER BY created_at DESC, id DESC
      LIMIT 10
    `);

    res.json({
      administrator: req.admin,
      statistics: stats[0],
      recentMembers
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;

router.get("/members", async (req, res, next) => {
  try {
    const page = Number(req.query.page || 1);
    const search = String(req.query.search || "").trim();
    const status = String(req.query.status || "");

    if (!Number.isSafeInteger(page) ||
        page < 1 || page > 1000000 ||
        search.length > 150 ||
        !["", "active", "pending", "suspended"].includes(status)) {
      return res.status(400).json({
        message: "Invalid search or filter."
      });
    }

    const conditions = [];
    const params = [];

    if (search) {
      conditions.push(
        "(LOCATE(?, full_name) > 0 OR LOCATE(?, email) > 0 OR LOCATE(?, country) > 0 OR LOCATE(?, organisation) > 0)"
      );
      params.push(search, search, search, search);
    }

    if (status) {
      conditions.push("status = ?");
      params.push(status);
    }

    const where = conditions.length
      ? " WHERE " + conditions.join(" AND ")
      : "";

    const [totals] = await pool.execute(
      "SELECT COUNT(*) AS total FROM users" + where,
      params
    );

    const [members] = await pool.execute(
      "SELECT id, full_name AS fullName, email, country, organisation, job_title AS jobTitle, interest, role, status, email_verified_at AS emailVerifiedAt, created_at AS createdAt FROM users" +
      where +
      " ORDER BY created_at DESC, id DESC LIMIT 51 OFFSET ?",
      [...params, (page - 1) * 50]
    );

    res.json({
      members: members.slice(0, 50),
      total: Number(totals[0].total),
      page,
      hasMore: members.length > 50
    });

  } catch (error) {
    next(error);
  }
});
