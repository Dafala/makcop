const express = require("express");
const pool = require("../config/database");
const { hashToken } = require("../services/security");

const member = express.Router();
const admin = express.Router();

const categories = [
  "Research and Publications",
  "Health Data Science",
  "Health Information Systems",
  "Training Materials",
  "Artificial Intelligence",
  "Data and Datasets",
  "Guidelines and SOPs",
  "Opportunities"
];

const statuses = [
  "pending", "approved", "rejected", "archived"
];

function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

function validId(value) {
  return /^[1-9][0-9]{0,19}$/.test(String(value ?? "")) &&
    BigInt(String(value)) <= 18446744073709551615n;
}

function getPage(value) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0
    ? Math.min(page, 10000)
    : 1;
}

// Existing DataCoP session authentication.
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

// List resource categories.
member.get("/categories", (req, res) => {
  res.json({ categories });
});

// Shared resource listing.
async function listResources(req, res, next, mode) {
  try {
    const page = getPage(req.query.page);
    const offset = (page - 1) * 20;
    const search = text(req.query.search).slice(0, 200);
    const category = text(req.query.category);
    const status = text(req.query.status);

    const conditions = ["1=1"];
    const params = [];

    if (mode === "library") {
      conditions.push("r.status = 'approved'");
    }

    if (mode === "mine") {
      conditions.push("r.submitted_by = ?");
      params.push(req.member.id);
    }

    if (mode === "admin" && statuses.includes(status)) {
      conditions.push("r.status = ?");
      params.push(status);
    }

    if (categories.includes(category)) {
      conditions.push("r.category = ?");
      params.push(category);
    }

    if (search) {
      conditions.push(
        "(r.title LIKE ? OR r.description LIKE ?)"
      );
      params.push(`%${search}%`, `%${search}%`);
    }

    const reviewFields = mode !== "library"
      ? ", r.review_notes AS reviewNotes, r.reviewed_at AS reviewedAt"
      : "";

    const [resources] = await pool.execute(`
      SELECT r.id, r.title, r.description,
        r.category, r.resource_url AS resourceUrl,
        r.status, r.created_at AS createdAt,
        COALESCE(u.full_name, 'Former member') AS author
        ${reviewFields}
      FROM community_resources r
      LEFT JOIN users u ON u.id = r.submitted_by
      WHERE ${conditions.join(" AND ")}
      ORDER BY r.created_at DESC, r.id DESC
      LIMIT 21 OFFSET ${offset}
    `, params);

    res.json({
      resources: resources.slice(0, 20),
      page,
      hasMore: resources.length > 20
    });

  } catch (error) {
    next(error);
  }
}

member.get("/", (req, res, next) =>
  listResources(req, res, next, "library")
);

member.get("/mine", (req, res, next) =>
  listResources(req, res, next, "mine")
);

// Submit a resource for approval.
member.post("/", async (req, res, next) => {
  try {
    const title = text(req.body?.title);
    const description = text(req.body?.description);
    const category = text(req.body?.category);
    const resourceUrl = text(req.body?.resourceUrl);

    let url;

    try {
      url = new URL(resourceUrl);
    } catch {
      return res.status(400).json({
        message: "Enter a valid resource URL."
      });
    }

    if (
      title.length < 5 ||
      title.length > 200 ||
      description.length < 10 ||
      description.length > 2000 ||
      !categories.includes(category) ||
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.href.length > 2048
    ) {
      return res.status(400).json({
        message: "Invalid resource details. An HTTPS link is required."
      });
    }

    const [result] = await pool.execute(`
      INSERT INTO community_resources
        (submitted_by, title, description,
         category, resource_url, status)
      VALUES (?, ?, ?, ?, ?, 'pending')
    `, [
      req.member.id,
      title,
      description,
      category,
      url.href
    ]);

    res.status(201).json({
      id: result.insertId,
      message: "Resource submitted for administrator approval."
    });

  } catch (error) {
    next(error);
  }
});

// Administrator permissions.
admin.use((req, res, next) => {
  if (!req.admin || req.admin.role !== "admin") {
    return res.status(403).json({
      message: "Administrator access required."
    });
  }

  next();
});

admin.get("/", (req, res, next) =>
  listResources(req, res, next, "admin")
);

// Approve, reject or archive a resource.
admin.patch("/:id", async (req, res, next) => {
  let connection;

  try {
    const status = text(req.body?.status);
    const notes = text(req.body?.notes);

    if (
      !validId(req.params.id) ||
      !["approved", "rejected", "archived"].includes(status) ||
      notes.length > 1000 ||
      (status === "rejected" && !notes)
    ) {
      return res.status(400).json({
        message: "Invalid review decision."
      });
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.execute(`
      SELECT status FROM community_resources
      WHERE id = ? FOR UPDATE
    `, [req.params.id]);

    if (!rows.length) {
      await connection.rollback();
      return res.status(404).json({
        message: "Resource not found."
      });
    }

    const previous = rows[0].status;

    const allowed = (
      previous === "pending" &&
      ["approved", "rejected"].includes(status)
    ) || (
      previous === "approved" &&
      status === "archived"
    );

    if (!allowed) {
      await connection.rollback();
      return res.status(409).json({
        message: "Invalid resource status transition."
      });
    }

    await connection.execute(`
      UPDATE community_resources
      SET status = ?,
          reviewed_by = ?,
          review_notes = ?,
          reviewed_at = UTC_TIMESTAMP()
      WHERE id = ?
    `, [
      status,
      req.admin.id,
      notes,
      req.params.id
    ]);

    await connection.execute(`
      INSERT INTO community_resource_review_logs
        (resource_id, admin_id, previous_status,
         new_status, review_notes)
      VALUES (?, ?, ?, ?, ?)
    `, [
      req.params.id,
      String(req.admin.id),
      previous,
      status,
      notes
    ]);

    await connection.commit();

    res.json({
      message: "Resource review completed successfully."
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

member.use("/files", require("./resourceFiles").member);
admin.use("/files", require("./resourceFiles").admin);
module.exports = { member, admin };
