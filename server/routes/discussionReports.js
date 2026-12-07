const express = require("express");
const pool = require("../config/database");

const member = express.Router();
const admin = express.Router();

const reasons = [
  "privacy",
  "misinformation",
  "research_ethics",
  "harassment",
  "spam",
  "other"
];

function validId(value) {
  return /^[1-9][0-9]{0,19}$/.test(String(value ?? "")) &&
    BigInt(String(value)) <= 18446744073709551615n;
}

// Submit a confidential content report.
member.post("/", async (req, res, next) => {
  try {
    if (!req.member) {
      return res.status(401).json({
        message: "Authentication required."
      });
    }

    const { topicId, replyId = null, reason } = req.body || {};

    const details = typeof req.body?.details === "string"
      ? req.body.details.trim()
      : "";

    if (
      !validId(topicId) ||
      (replyId !== null && !validId(replyId)) ||
      !reasons.includes(reason) ||
      details.length > 1000
    ) {
      return res.status(400).json({
        message: "Invalid report details."
      });
    }

    const [result] = await pool.execute(`
      INSERT INTO community_discussion_reports
        (topic_id, reply_id, target_key,
         reporter_id, reason, details)
      SELECT t.id, r.id, ?, ?, ?, ?
      FROM community_discussion_topics t
      JOIN community_discussion_categories c
        ON c.id = t.category_id
      LEFT JOIN community_discussion_replies r
        ON r.topic_id = t.id
        AND r.id = ?
        AND r.status = 'visible'
      WHERE t.id = ?
        AND t.status = 'visible'
        AND c.is_active = TRUE
        AND (? IS NULL OR r.id IS NOT NULL)
    `, [
      replyId === null ? "0" : String(replyId),
      String(req.member.id),
      reason,
      details,
      replyId,
      topicId,
      replyId
    ]);

    if (!result.affectedRows) {
      return res.status(404).json({
        message: "Content not available."
      });
    }

    res.status(201).json({
      message: "Report submitted for administrator review."
    });

  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "You have already reported this content."
      });
    }

    next(error);
  }
});

// Administrator access only.
admin.use((req, res, next) => {
  if (!req.admin || req.admin.role !== "admin") {
    return res.status(403).json({
      message: "Administrator access required."
    });
  }

  next();
});

// List submitted reports.
admin.get("/", async (req, res, next) => {
  try {
    const status = req.query.status;

    const page = Math.max(
      1,
      Math.min(10000, parseInt(req.query.page, 10) || 1)
    );

    const offset = (page - 1) * 30;

    const filtered = [
      "pending", "resolved", "dismissed"
    ].includes(status);

    const [reports] = await pool.execute(`
      SELECT r.id,
        r.topic_id AS topicId,
        r.reply_id AS replyId,
        r.reason,
        r.details,
        r.status,
        r.reporter_id AS reporterId,
        r.reviewed_by AS reviewedBy,
        r.reviewed_at AS reviewedAt,
        r.created_at AS createdAt,
        t.title AS topicTitle
      FROM community_discussion_reports r
      JOIN community_discussion_topics t
        ON t.id = r.topic_id
      ${filtered ? "WHERE r.status = ?" : ""}
      ORDER BY
        (r.status = 'pending') DESC,
        r.created_at DESC
      LIMIT 31 OFFSET ${offset}
    `, filtered ? [status] : []);

    res.json({
      reports: reports.slice(0, 30),
      page,
      hasMore: reports.length > 30
    });

  } catch (error) {
    next(error);
  }
});

// Resolve or dismiss a submitted report.
admin.patch("/:id", async (req, res, next) => {
  try {
    const { status } = req.body || {};

    if (
      !validId(req.params.id) ||
      !["resolved", "dismissed"].includes(status)
    ) {
      return res.status(400).json({
        message: "Invalid review action."
      });
    }

    const [result] = await pool.execute(`
      UPDATE community_discussion_reports
      SET status = ?,
          reviewed_by = ?,
          reviewed_at = UTC_TIMESTAMP()
      WHERE id = ?
        AND status = 'pending'
    `, [
      status,
      String(req.admin.id),
      req.params.id
    ]);

    if (!result.affectedRows) {
      return res.status(409).json({
        message: "Report not found or already reviewed."
      });
    }

    res.json({
      message: "Report review recorded successfully."
    });

  } catch (error) {
    next(error);
  }
});

module.exports = { member, admin };
