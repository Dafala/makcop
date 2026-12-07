const express = require("express");
const pool = require("../config/database");

const router = express.Router();

// Require administrator identity from parent router.
router.use((req, res, next) => {
  if (!req.admin || req.admin.role !== "admin") {
    return res.status(403).json({
      message: "Administrator access required."
    });
  }

  next();
});

function validId(value) {
  const id = String(value ?? "");

  return /^[1-9][0-9]{0,19}$/.test(id) &&
    BigInt(id) <= 18446744073709551615n;
}

function getPage(value) {
  const page = Number(value);

  return Number.isInteger(page) && page > 0
    ? Math.min(page, 10000)
    : 1;
}

// List all discussions.
router.get("/topics", async (req, res, next) => {
  try {
    const page = getPage(req.query.page);
    const offset = (page - 1) * 20;

    const search = typeof req.query.search === "string"
      ? req.query.search.trim().slice(0, 180)
      : "";

    const status = req.query.status;
    const conditions = ["1=1"];
    const params = [];

    if (status === "visible" || status === "hidden") {
      conditions.push("t.status = ?");
      params.push(status);
    }

    if (search) {
      conditions.push("(t.title LIKE ? OR t.body LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    const [topics] = await pool.execute(`
      SELECT t.id, t.title, t.body, t.status,
        t.is_pinned AS isPinned,
        t.is_locked AS isLocked,
        t.created_at AS createdAt,
        c.name AS category,
        COALESCE(u.full_name, 'Former member') AS author,
        (
          SELECT COUNT(*)
          FROM community_discussion_replies r
          WHERE r.topic_id = t.id
        ) AS replyCount
      FROM community_discussion_topics t
      JOIN community_discussion_categories c
        ON c.id = t.category_id
      LEFT JOIN users u ON u.id = t.author_id
      WHERE ${conditions.join(" AND ")}
      ORDER BY t.created_at DESC, t.id DESC
      LIMIT 21 OFFSET ${offset}
    `, params);

    res.json({
      topics: topics.slice(0, 20),
      page,
      hasMore: topics.length > 20
    });
  } catch (error) {
    next(error);
  }
});

// View all replies, including hidden replies.
router.get("/topics/:id/replies", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid topic ID."
      });
    }

    const page = getPage(req.query.page);
    const offset = (page - 1) * 50;

    const [replies] = await pool.execute(`
      SELECT r.id, r.body, r.status,
        r.created_at AS createdAt,
        r.parent_reply_id AS parentReplyId,
        COALESCE(u.full_name, 'Former member') AS author
      FROM community_discussion_replies r
      LEFT JOIN users u ON u.id = r.author_id
      WHERE r.topic_id = ?
      ORDER BY r.created_at ASC, r.id ASC
      LIMIT 51 OFFSET ${offset}
    `, [req.params.id]);

    res.json({
      replies: replies.slice(0, 50),
      page,
      hasMore: replies.length > 50
    });
  } catch (error) {
    next(error);
  }
});

// Allowed moderation actions.
const actions = {
  pin: ["is_pinned", 1],
  unpin: ["is_pinned", 0],
  lock: ["is_locked", 1],
  unlock: ["is_locked", 0],
  hide: ["status", "hidden"],
  restore: ["status", "visible"]
};

function getAction(action) {
  return typeof action === "string" &&
    Object.prototype.hasOwnProperty.call(actions, action)
      ? actions[action]
      : null;
}

// Record administrator action.
async function audit(
  connection, admin, topicId,
  replyId, action, previousValue, newValue
) {
  await connection.execute(`
    INSERT INTO community_moderation_logs
      (admin_id, admin_name, topic_id,
       reply_id, action, previous_value, new_value)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `, [
    String(admin.id),
    admin.fullName || "Administrator",
    topicId,
    replyId,
    action,
    String(previousValue),
    String(newValue)
  ]);
}

// Moderate discussion topics.
router.patch("/topics/:id", async (req, res, next) => {
  let connection;

  try {
    const action = req.body?.action;
    const operation = getAction(action);

    if (!validId(req.params.id) || !operation) {
      return res.status(400).json({
        message: "Invalid moderation action."
      });
    }

    const [field, value] = operation;

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [topics] = await connection.execute(`
      SELECT id, status, is_pinned, is_locked
      FROM community_discussion_topics
      WHERE id = ?
      FOR UPDATE
    `, [req.params.id]);

    if (!topics.length) {
      await connection.rollback();

      return res.status(404).json({
        message: "Discussion not found."
      });
    }

    const previousValue = topics[0][field];

    if (String(previousValue) !== String(value)) {
      await connection.execute(`
        UPDATE community_discussion_topics
        SET ${field} = ?
        WHERE id = ?
      `, [value, req.params.id]);

      await audit(
        connection,
        req.admin,
        req.params.id,
        null,
        action.toUpperCase() + "_TOPIC",
        previousValue,
        value
      );
    }

    await connection.commit();

    res.json({
      message: "Discussion moderation completed."
    });

  } catch (error) {
    if (connection) {
      await connection.rollback().catch(() => {});
    }

    next(error);
  } finally {
    if (connection) connection.release();
  }
});

// Moderate individual replies.
router.patch(
  "/topics/:id/replies/:replyId",
  async (req, res, next) => {
    let connection;

    try {
      const action = req.body?.action;

      if (
        !validId(req.params.id) ||
        !validId(req.params.replyId) ||
        !["hide", "restore"].includes(action)
      ) {
        return res.status(400).json({
          message: "Invalid reply moderation action."
        });
      }

      const newStatus =
        action === "hide" ? "hidden" : "visible";

      connection = await pool.getConnection();
      await connection.beginTransaction();

      const [topics] = await connection.execute(`
        SELECT id FROM community_discussion_topics
        WHERE id = ?
        FOR UPDATE
      `, [req.params.id]);

      if (!topics.length) {
        await connection.rollback();

        return res.status(404).json({
          message: "Discussion not found."
        });
      }

      const [replies] = await connection.execute(`
        SELECT id, status
        FROM community_discussion_replies
        WHERE id = ? AND topic_id = ?
        FOR UPDATE
      `, [req.params.replyId, req.params.id]);

      if (!replies.length) {
        await connection.rollback();

        return res.status(404).json({
          message: "Reply not found."
        });
      }

      if (replies[0].status !== newStatus) {
        await connection.execute(`
          UPDATE community_discussion_replies
          SET status = ?
          WHERE id = ? AND topic_id = ?
        `, [
          newStatus,
          req.params.replyId,
          req.params.id
        ]);

        await audit(
          connection,
          req.admin,
          req.params.id,
          req.params.replyId,
          action.toUpperCase() + "_REPLY",
          replies[0].status,
          newStatus
        );
      }

      await connection.commit();

      res.json({
        message: "Reply moderation completed."
      });

    } catch (error) {
      if (connection) {
        await connection.rollback().catch(() => {});
      }

      next(error);
    } finally {
      if (connection) connection.release();
    }
  }
);

// Moderation audit history.
router.get("/audit-logs", async (req, res, next) => {
  try {
    const page = getPage(req.query.page);
    const offset = (page - 1) * 50;

    const [logs] = await pool.execute(`
      SELECT id,
        admin_id AS adminId,
        admin_name AS adminName,
        topic_id AS topicId,
        reply_id AS replyId,
        action,
        previous_value AS previousValue,
        new_value AS newValue,
        created_at AS createdAt
      FROM community_moderation_logs
      ORDER BY created_at DESC, id DESC
      LIMIT 51 OFFSET ${offset}
    `);

    res.json({
      logs: logs.slice(0, 50),
      page,
      hasMore: logs.length > 50
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
