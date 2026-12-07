const express = require("express");
const multer = require("multer");
const crypto = require("crypto");
const pool = require("../config/database");
const { scanFile } = require("../services/fileScanner");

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

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
    fields: 3,
    parts: 4,
    fieldSize: 8192
  }
});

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

function parseUpload(req, res, next) {
  upload.single("file")(req, res, error => {
    if (error) {
      return res.status(400).json({
        message: "Invalid upload or file exceeds 5 MB."
      });
    }

    next();
  });
}

member.use((req, res, next) => {
  if (!req.member) {
    return res.status(401).json({
      message: "Authentication required."
    });
  }

  next();
});

admin.use((req, res, next) => {
  if (!req.admin || req.admin.role !== "admin") {
    return res.status(403).json({
      message: "Administrator access required."
    });
  }

  next();
});

// Upload a new resource document.
member.post("/", parseUpload, async (req, res, next) => {
  let connection;

  try {
    const file = req.file;
    const title = text(req.body?.title);
    const description = text(req.body?.description);
    const category = text(req.body?.category);

    if (
      !file ||
      title.length < 5 ||
      title.length > 200 ||
      description.length < 10 ||
      description.length > 2000 ||
      !categories.includes(category)
    ) {
      return res.status(400).json({
        message: "Incomplete or invalid resource details."
      });
    }

    if (
      file.mimetype !== "application/pdf" ||
      !file.originalname.toLowerCase().endsWith(".pdf") ||
      file.buffer.subarray(0, 5).toString() !== "%PDF-"
    ) {
      return res.status(415).json({
        message: "Only valid PDF uploads are accepted."
      });
    }

    const scan = await scanFile(file.buffer);

    if (scan.unavailable) {
      return res.status(503).json({
        message: "Document scanning service unavailable."
      });
    }

    if (!scan.clean) {
      return res.status(422).json({
        message: "Document failed security screening."
      });
    }

    const hash = crypto
      .createHash("sha256")
      .update(file.buffer)
      .digest("hex");

    const name = file.originalname
      .replace(/[^a-zA-Z0-9._ -]/g, "_")
      .slice(0, 255);

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [resource] = await connection.execute(`
      INSERT INTO community_resources
        (submitted_by, title, description,
         category, resource_url, status)
      VALUES (?, ?, ?, ?, '', 'pending')
    `, [
      req.member.id,
      title,
      description,
      category
    ]);

    const resourceId = resource.insertId;

    await connection.execute(`
      INSERT INTO community_resource_files
        (resource_id, original_name, mime_type,
         file_size, file_hash, file_data,
         scan_status, scanned_at)
      VALUES (?, ?, ?, ?, ?, ?, 'clean',
              UTC_TIMESTAMP())
    `, [
      resourceId,
      name,
      "application/pdf",
      file.size,
      hash,
      file.buffer
    ]);

    await connection.execute(`
      UPDATE community_resources
      SET resource_url = ?
      WHERE id = ?
    `, [
      "/api/community/resources/files/" + resourceId,
      resourceId
    ]);

    await connection.commit();

    res.status(201).json({
      id: resourceId,
      message: "Document uploaded and awaiting approval."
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

// Protected document downloads.
async function download(req, res, next, isAdmin) {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid resource ID."
      });
    }

    const params = [req.params.id];

    let access = "";

    if (!isAdmin) {
      access = `
        AND (
          r.status = 'approved'
          OR r.submitted_by = ?
        )
      `;

      params.push(req.member.id);
    }

    const [files] = await pool.execute(`
      SELECT f.original_name,
             f.file_data,
             f.file_size
      FROM community_resource_files f
      JOIN community_resources r
        ON r.id = f.resource_id
      WHERE r.id = ?
        AND f.scan_status = 'clean'
        ${access}
      LIMIT 1
    `, params);

    if (!files.length) {
      return res.status(404).json({
        message: "Document not available."
      });
    }

    const file = files[0];

    res.set({
      "Content-Type": "application/pdf",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    });

    res.attachment(file.original_name);
    res.send(file.file_data);

  } catch (error) {
    next(error);
  }
}

member.get("/:id", (req, res, next) =>
  download(req, res, next, false)
);

admin.get("/:id", (req, res, next) =>
  download(req, res, next, true)
);

module.exports = { member, admin };
