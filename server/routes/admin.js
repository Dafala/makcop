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
      `SELECT u.id, u.full_name AS fullName, u.role, s.id AS sessionId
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

    const { sessionId, ...administrator } = rows[0];
    req.adminSessionId = sessionId;
    req.admin = administrator;
    next();

  } catch (error) {
    next(error);
  }
}

router.use(requireAdmin);
// DATACOP_SESSION_MFA_GATE: only enrollment and challenge precede MFA.
router.use("/mfa", require("./mfa"));
router.use(async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT 1 FROM admin_mfa m
       JOIN admin_mfa_sessions v ON v.session_id = ?
       WHERE m.user_id = ? AND m.enabled_at IS NOT NULL
         AND v.verified_at >= m.enabled_at LIMIT 1`,
      [req.adminSessionId, req.admin.id]
    );
    if (!rows.length) return res.status(403).json({
      code: "MFA_REQUIRED", message: "Complete administrator MFA first."
    });
    next();
  } catch (error) { next(error); }
});
router.use("/engagement", require("./engagement").admin);
router.use("/events", require("./communityEvents").admin);
router.use("/event-attendance", require("./eventAttendance"));
router.use("/learning", require("./communityLearning").admin);
router.use("/growth", require("./communityGrowth").admin);
router.use("/research-centre", require("./communityResearch").admin);
router.use("/operations", require("./communityOperations").admin);
router.use("/privacy-centre", require("./communityPrivacy").admin);
router.use("/polls", require("./polls").admin);
router.use("/message-reports", require("./adminMessageReports"));
router.use("/traffic", require("./traffic").admin);
router.use("/analytics", require("./analytics"));
router.use("/announcements", require("./announcements").admin);
router.use("/resources", require("./resources").admin);
router.use("/discussion-reports", require("./discussionReports").admin);
router.use("/discussions", require("./adminDiscussions"));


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

router.patch("/members/:id/status", async (req, res, next) => {
  let connection;

  try {
    const id = Number(req.params.id);
    const { status } = req.body || {};

    if (!Number.isSafeInteger(id) || id < 1 ||
        !["active", "suspended"].includes(status)) {
      return res.status(400).json({
        message: "Invalid account or status."
      });
    }

    if (String(id) === String(req.admin.id)) {
      return res.status(403).json({
        message: "You cannot change your own account status."
      });
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT id, role, status, email_verified_at
       FROM users WHERE id = ? FOR UPDATE`,
      [id]
    );

    if (!rows.length) {
      await connection.rollback();
      return res.status(404).json({
        message: "Member not found."
      });
    }

    const member = rows[0];

    if (member.role !== "member") {
      await connection.rollback();
      return res.status(403).json({
        message: "Protected account."
      });
    }

    if (!member.email_verified_at ||
        !["active", "suspended"].includes(member.status)) {
      await connection.rollback();
      return res.status(400).json({
        message: "Only verified member accounts can be managed."
      });
    }

    if (member.status === status) {
      await connection.rollback();
      return res.json({
        message: "Account status is already up to date."
      });
    }

    await connection.execute(
      "UPDATE users SET status = ? WHERE id = ?",
      [status, id]
    );

    if (status === "suspended") {
      await connection.execute(
        "DELETE FROM sessions WHERE user_id = ?",
        [id]
      );
    }

    await connection.execute(
      `INSERT INTO admin_audit_logs
       (admin_id, target_user_id, action,
        previous_status, new_status, created_at)
       VALUES (?, ?, ?, ?, ?, UTC_TIMESTAMP())`,
      [
        req.admin.id,
        id,
        status === "suspended"
          ? "SUSPEND_MEMBER"
          : "REACTIVATE_MEMBER",
        member.status,
        status
      ]
    );

    await connection.commit();

    res.json({
      message: status === "suspended"
        ? "Member suspended successfully."
        : "Member reactivated successfully."
    });

  } catch (error) {
    if (connection) await connection.rollback();
    next(error);
  } finally {
    if (connection) connection.release();
  }
});


router.get("/audit-logs", async (req, res, next) => {
  try {
    const page = Number(req.query.page || 1);

    if (!Number.isSafeInteger(page) || page < 1 || page > 1000000) {
      return res.status(400).json({
        message: "Invalid page number."
      });
    }

    const [logs] = await pool.execute(`
      SELECT
        l.id,
        a.full_name AS administrator,
        u.full_name AS member,
        l.action,
        l.previous_status AS previousStatus,
        l.new_status AS newStatus,
        l.created_at AS createdAt
      FROM admin_audit_logs l
      LEFT JOIN users a ON a.id = l.admin_id
      LEFT JOIN users u ON u.id = l.target_user_id
      ORDER BY l.created_at DESC, l.id DESC
      LIMIT 51 OFFSET ?
    `, [(page - 1) * 50]);

    res.json({
      logs: logs.slice(0, 50),
      page,
      hasMore: logs.length > 50
    });

  } catch (error) {
    next(error);
  }
});
