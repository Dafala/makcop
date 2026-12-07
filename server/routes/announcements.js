const express = require("express");
const pool = require("../config/database");
const { hashToken } = require("../services/security");

const member = express.Router();
const admin = express.Router();

const categories = [
  "General Announcement",
  "Webinars and Events",
  "Training and Workshops",
  "Research Opportunities",
  "Funding and Fellowships",
  "Career Opportunities",
  "Community Updates",
  "Institutional Notices"
];

const priorities = [
  "normal", "important", "urgent"
];

const statuses = [
  "draft", "published", "archived"
];

function text(value) {
  return typeof value === "string"
    ? value.trim()
    : "";
}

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

function validateAnnouncement(body) {
  const title = text(body?.title);
  const content = text(body?.body);
  const category = text(body?.category);
  const priority = text(body?.priority) || "normal";

  if (
    title.length < 5 ||
    title.length > 200 ||
    content.length < 10 ||
    content.length > 6000 ||
    !categories.includes(category) ||
    !priorities.includes(priority)
  ) {
    return null;
  }

  return {
    title,
    body: content,
    category,
    priority
  };
}

// Authenticate active, verified members.
member.use(async (req, res, next) => {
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

// Administrator authentication inherited
// from the main administrator router.
admin.use((req, res, next) => {
  if (!req.admin || req.admin.role !== "admin") {
    return res.status(403).json({
      message: "Administrator access required."
    });
  }

  next();
});

member.get("/categories", (req, res) => {
  res.json({ categories });
});

admin.get("/categories", (req, res) => {
  res.json({ categories, priorities });
});

// List announcements.
async function list(req, res, next, isAdmin) {
  try {
    const page = getPage(req.query.page);
    const offset = (page - 1) * 20;

    const search = text(req.query.search).slice(0, 200);
    const category = text(req.query.category);
    const status = text(req.query.status);

    const conditions = ["1=1"];
    const params = [];

    if (!isAdmin) {
      conditions.push("status = 'published'");
    }

    if (isAdmin && statuses.includes(status)) {
      conditions.push("status = ?");
      params.push(status);
    }

    if (categories.includes(category)) {
      conditions.push("category = ?");
      params.push(category);
    }

    if (search) {
      conditions.push(
        "(title LIKE ? OR body LIKE ?)"
      );

      params.push(`%${search}%`, `%${search}%`);
    }

    const ordering = isAdmin
      ? "created_at DESC, id DESC"
      : `CASE priority
          WHEN 'urgent' THEN 1
          WHEN 'important' THEN 2
          ELSE 3
        END, published_at DESC, id DESC`;

    const [rows] = await pool.execute(`
      SELECT id, title, body, category,
        priority, status,
        published_at AS publishedAt,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM community_announcements
      WHERE ${conditions.join(" AND ")}
      ORDER BY ${ordering}
      LIMIT 21 OFFSET ${offset}
    `, params);

    res.json({
      announcements: rows.slice(0, 20),
      page,
      hasMore: rows.length > 20
    });

  } catch (error) {
    next(error);
  }
}

member.get("/", (req, res, next) =>
  list(req, res, next, false)
);

admin.get("/", (req, res, next) =>
  list(req, res, next, true)
);

// Create an announcement as a draft.
admin.post("/", async (req, res, next) => {
  try {
    const data = validateAnnouncement(req.body);

    if (!data) {
      return res.status(400).json({
        message: "Invalid announcement details."
      });
    }

    const [result] = await pool.execute(`
      INSERT INTO community_announcements
        (title, body, category, priority,
         status, created_by)
      VALUES (?, ?, ?, ?, 'draft', ?)
    `, [
      data.title,
      data.body,
      data.category,
      data.priority,
      String(req.admin.id)
    ]);

    res.status(201).json({
      id: result.insertId,
      message: "Announcement draft created."
    });

  } catch (error) {
    next(error);
  }
});

// Edit an existing draft or published announcement.
admin.patch("/:id", async (req, res, next) => {
  try {
    const data = validateAnnouncement(req.body);

    if (!validId(req.params.id) || !data) {
      return res.status(400).json({
        message: "Invalid announcement details."
      });
    }

    const [result] = await pool.execute(`
      UPDATE community_announcements
      SET title = ?,
          body = ?,
          category = ?,
          priority = ?,
          updated_by = ?
      WHERE id = ?
        AND status IN ('draft','published')
    `, [
      data.title,
      data.body,
      data.category,
      data.priority,
      String(req.admin.id),
      req.params.id
    ]);

    if (!result.affectedRows) {
      return res.status(404).json({
        message: "Editable announcement not found."
      });
    }

    res.json({
      message: "Announcement updated successfully."
    });

  } catch (error) {
    next(error);
  }
});

// Publish or archive an announcement.
admin.patch("/:id/status", async (req, res, next) => {
  try {
    const status = text(req.body?.status);

    if (
      !validId(req.params.id) ||
      !["published", "archived"].includes(status)
    ) {
      return res.status(400).json({
        message: "Invalid publication status."
      });
    }

    const previousStatus =
      status === "published" ? "draft" : "published";

    const [result] = await pool.execute(`
      UPDATE community_announcements
      SET status = ?,
          updated_by = ?,
          published_at = CASE
            WHEN ? = 'published'
            THEN UTC_TIMESTAMP()
            ELSE published_at
          END
      WHERE id = ?
        AND status = ?
    `, [
      status,
      String(req.admin.id),
      status,
      req.params.id,
      previousStatus
    ]);

    if (!result.affectedRows) {
      return res.status(409).json({
        message: "Invalid announcement status transition."
      });
    }

    res.json({
      message: status === "published"
        ? "Announcement published successfully."
        : "Announcement archived successfully."
    });

  } catch (error) {
    next(error);
  }
});

module.exports = { member, admin };
