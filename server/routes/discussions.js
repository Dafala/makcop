const express = require("express");
const pool = require("../config/database");
const { hashToken } = require("../services/security");

const router = express.Router();

async function requireMember(req, res, next) {
  try {
    const token = req.cookies?.datacop_session;

    if (!token || !/^[a-f0-9]{64}$/.test(token)) {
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

    req.member = rows[0];
    next();
  } catch (error) {
    next(error);
  }
}

router.use(requireMember);
router.use("/reports", require("./discussionReports").member);

function validId(value) {
  const id = String(value ?? "");
  return /^[1-9][0-9]{0,19}$/.test(id) &&
    BigInt(id) <= 18446744073709551615n;
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function getPage(value) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0
    ? Math.min(page, 10000)
    : 1;
}

// List discussion categories
router.get("/categories", async (req, res, next) => {
  try {
    const [categories] = await pool.execute(`
      SELECT c.id, c.name, c.slug, c.description,
        (
          SELECT COUNT(*)
          FROM community_discussion_topics t
          WHERE t.category_id = c.id
          AND t.status = 'visible'
        ) AS topicCount
      FROM community_discussion_categories c
      WHERE c.is_active = TRUE
      ORDER BY c.id
    `);

    res.json({ categories });
  } catch (error) {
    next(error);
  }
});

// List and search discussion topics
router.get("/topics", async (req, res, next) => {
  try {
    const search = cleanText(req.query.search).slice(0, 180);
    const category = cleanText(req.query.category);
    const page = getPage(req.query.page);
    const offset = (page - 1) * 20;

    const conditions = [
      "t.status = 'visible'",
      "c.is_active = TRUE"
    ];
    const params = [];

    if (category) {
      conditions.push("c.slug = ?");
      params.push(category);
    }

    if (search) {
      conditions.push("(t.title LIKE ? OR t.body LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    const [topics] = await pool.execute(`
      SELECT t.id, t.title,
        LEFT(t.body, 300) AS excerpt,
        t.is_pinned AS isPinned,
        t.is_locked AS isLocked,
        t.created_at AS createdAt,
        c.name AS category,
        c.slug AS categorySlug,
        COALESCE(u.full_name, 'Former member') AS author,
        (
          SELECT COUNT(*)
          FROM community_discussion_replies r
          WHERE r.topic_id = t.id
          AND r.status = 'visible'
        ) AS replyCount
      FROM community_discussion_topics t
      JOIN community_discussion_categories c
        ON c.id = t.category_id
      LEFT JOIN users u ON u.id = t.author_id
      WHERE ${conditions.join(" AND ")}
      ORDER BY t.is_pinned DESC, t.created_at DESC, t.id DESC
      LIMIT 20 OFFSET ${offset}
    `, params);

    res.json({ topics, page });
  } catch (error) {
    next(error);
  }
});

// Create a discussion topic
router.post("/topics", async (req, res, next) => {
  try {
    const { categoryId } = req.body || {};
    const title = cleanText(req.body?.title);
    const body = cleanText(req.body?.body);

    if (
      !validId(categoryId) ||
      title.length < 5 ||
      title.length > 180 ||
      body.length < 10 ||
      body.length > 6000
    ) {
      return res.status(400).json({
        message: "Provide a valid category, title and discussion content."
      });
    }

    const [result] = await pool.execute(`
      INSERT INTO community_discussion_topics
        (category_id, author_id, title, body)
      SELECT id, ?, ?, ?
      FROM community_discussion_categories
      WHERE id = ? AND is_active = TRUE
    `, [req.member.id, title, body, String(categoryId)]);

    if (!result.affectedRows) {
      return res.status(404).json({
        message: "Discussion category not found."
      });
    }

    res.status(201).json({
      message: "Discussion created successfully.",
      id: result.insertId
    });
  } catch (error) {
    next(error);
  }
});

// View a discussion and its replies
router.get("/topics/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid discussion ID."
      });
    }

    const [topics] = await pool.execute(`
      SELECT t.id, t.title, t.body,
        t.is_pinned AS isPinned,
        t.is_locked AS isLocked,
        t.created_at AS createdAt,
        c.name AS category,
        COALESCE(u.full_name, 'Former member') AS author
      FROM community_discussion_topics t
      JOIN community_discussion_categories c
        ON c.id = t.category_id
      LEFT JOIN users u ON u.id = t.author_id
      WHERE t.id = ?
      AND t.status = 'visible'
      AND c.is_active = TRUE
    `, [req.params.id]);

    if (!topics.length) {
      return res.status(404).json({
        message: "Discussion not found."
      });
    }

    const page = getPage(req.query.page);
    const offset = (page - 1) * 100;

    const [replies] = await pool.execute(`
      SELECT r.id, r.body,
        r.parent_reply_id AS parentReplyId,
        r.created_at AS createdAt,
        COALESCE(u.full_name, 'Former member') AS author
      FROM community_discussion_replies r
      LEFT JOIN users u ON u.id = r.author_id
      WHERE r.topic_id = ?
      AND r.status = 'visible'
      ORDER BY r.created_at ASC, r.id ASC
      LIMIT 100 OFFSET ${offset}
    `, [req.params.id]);

    res.json({ topic: topics[0], replies, page });
  } catch (error) {
    next(error);
  }
});

// Reply to a discussion
router.post("/topics/:id/replies", async (req, res, next) => {
  let connection;

  try {
    const body = cleanText(req.body?.body);
    const parentReplyId = req.body?.parentReplyId ?? null;

    if (
      !validId(req.params.id) ||
      body.length < 2 ||
      body.length > 6000 ||
      (parentReplyId !== null && !validId(parentReplyId))
    ) {
      return res.status(400).json({
        message: "Invalid reply."
      });
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [topics] = await connection.execute(`
      SELECT t.id, t.is_locked
      FROM community_discussion_topics t
      JOIN community_discussion_categories c
        ON c.id = t.category_id
      WHERE t.id = ?
      AND t.status = 'visible'
      AND c.is_active = TRUE
      FOR UPDATE
    `, [req.params.id]);

    if (!topics.length || topics[0].is_locked) {
      await connection.rollback();

      return res.status(403).json({
        message: "Discussion unavailable or locked."
      });
    }

    if (parentReplyId !== null) {
      const [parents] = await connection.execute(`
        SELECT id
        FROM community_discussion_replies
        WHERE id = ? AND topic_id = ?
        AND status = 'visible'
        FOR UPDATE
      `, [String(parentReplyId), req.params.id]);

      if (!parents.length) {
        await connection.rollback();

        return res.status(400).json({
          message: "Invalid parent reply."
        });
      }
    }

    const [result] = await connection.execute(`
      INSERT INTO community_discussion_replies
        (topic_id, author_id, parent_reply_id, body)
      VALUES (?, ?, ?, ?)
    `, [
      req.params.id,
      req.member.id,
      parentReplyId,
      body
    ]);

    await connection.commit();

    res.status(201).json({
      message: "Reply posted successfully.",
      id: result.insertId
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

module.exports = router;
