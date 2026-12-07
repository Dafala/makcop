const express = require("express");
const pool = require("../config/database");
const { hashToken } = require("../services/security");

const router = express.Router();

// Authenticate active and verified members.
router.use(async (req, res, next) => {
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

    const [rows] = await pool.execute(`
      SELECT u.id, u.full_name, u.role
      FROM sessions s
      JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ?
        AND s.expires_at > UTC_TIMESTAMP()
        AND u.status = 'active'
        AND u.email_verified_at IS NOT NULL
      LIMIT 1
    `, [hashToken(token)]);

    if (!rows.length) {
      return res.status(401).json({
        message: "Invalid or expired session."
      });
    }

    req.member = rows[0];
    next();

  } catch (error) {
    next(error);
  }
});

// Derive notifications from existing community records.
function notificationEvents(userId) {
  return {
    sql: `
      SELECT
        CONCAT('announcement:', a.id) AS eventKey,
        'announcement' AS kind,
        'New community announcement' AS title,
        a.title AS description,
        a.published_at AS createdAt
      FROM community_announcements a
      WHERE a.status = 'published'
        AND a.published_at IS NOT NULL

      UNION ALL

      SELECT
        CONCAT('resource:', l.id) AS eventKey,
        'resource' AS kind,
        CONCAT(
          'Your resource has been ',
          l.new_status
        ) AS title,
        r.title AS description,
        l.created_at AS createdAt
      FROM community_resource_review_logs l
      JOIN community_resources r
        ON r.id = l.resource_id
      WHERE r.submitted_by = ?
        AND l.new_status IN (
          'approved', 'rejected', 'archived'
        )

      UNION ALL

      SELECT
        CONCAT('reply:', r.id) AS eventKey,
        'discussion' AS kind,
        'New discussion reply' AS title,
        t.title AS description,
        r.created_at AS createdAt
      FROM community_discussion_replies r
      JOIN community_discussion_topics t
        ON t.id = r.topic_id
      JOIN community_discussion_categories c
        ON c.id = t.category_id
      LEFT JOIN community_discussion_replies p
        ON p.id = r.parent_reply_id
        AND p.topic_id = t.id
        AND p.status = 'visible'
      WHERE r.status = 'visible'
        AND t.status = 'visible'
        AND c.is_active = TRUE
        AND r.author_id <> ?
        AND (
          t.author_id = ?
          OR p.author_id = ?
        )
    `,
    params: [
      userId,
      userId,
      userId,
      userId
    ]
  };
}

// Get notification history and unread count.
router.get("/", async (req, res, next) => {
  try {
    const userId = req.member.id;

    const page = Math.max(
      1,
      Math.min(
        10000,
        parseInt(req.query.page, 10) || 1
      )
    );

    const offset = (page - 1) * 20;
    const unreadOnly = req.query.unread === "true";
    const events = notificationEvents(userId);

    const [notifications] = await pool.execute(`
      SELECT
        e.*,
        n.read_at AS readAt
      FROM (${events.sql}) e
      LEFT JOIN community_notification_reads n
        ON n.event_key = e.eventKey
        AND n.user_id = ?
      ${unreadOnly ? "WHERE n.read_at IS NULL" : ""}
      ORDER BY e.createdAt DESC, e.eventKey DESC
      LIMIT 21 OFFSET ${offset}
    `, [...events.params, userId]);

    const [counts] = await pool.execute(`
      SELECT COUNT(*) AS unreadCount
      FROM (${events.sql}) e
      LEFT JOIN community_notification_reads n
        ON n.event_key = e.eventKey
        AND n.user_id = ?
      WHERE n.read_at IS NULL
    `, [...events.params, userId]);

    res.json({
      notifications: notifications.slice(0, 20),
      unreadCount: Number(counts[0].unreadCount),
      page,
      hasMore: notifications.length > 20
    });

  } catch (error) {
    next(error);
  }
});

// Mark every currently available notification as read.
router.patch("/read-all", async (req, res, next) => {
  try {
    const userId = req.member.id;
    const events = notificationEvents(userId);

    await pool.execute(`
      INSERT INTO community_notification_reads
        (user_id, event_key)
      SELECT ?, e.eventKey
      FROM (${events.sql}) e
      ON DUPLICATE KEY UPDATE
        read_at = community_notification_reads.read_at
    `, [userId, ...events.params]);

    res.json({
      message: "All notifications marked as read."
    });

  } catch (error) {
    next(error);
  }
});

// Mark an individual notification as read.
router.patch("/read", async (req, res, next) => {
  try {
    const eventKey = req.body?.eventKey;

    if (
      typeof eventKey !== "string" ||
      !/^(announcement|resource|reply):[1-9][0-9]{0,19}$/.test(eventKey)
    ) {
      return res.status(400).json({
        message: "Invalid notification."
      });
    }

    const userId = req.member.id;
    const events = notificationEvents(userId);

    await pool.execute(`
      INSERT INTO community_notification_reads
        (user_id, event_key)
      SELECT ?, e.eventKey
      FROM (${events.sql}) e
      WHERE e.eventKey = ?
      ON DUPLICATE KEY UPDATE
        read_at = community_notification_reads.read_at
    `, [
      userId,
      ...events.params,
      eventKey
    ]);

    res.json({
      message: "Notification read request completed."
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
