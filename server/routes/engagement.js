const express = require("express");
const pool = require("../config/database");

const visitor = express.Router();
const admin = express.Router();

const environment =
  process.env.TRAFFIC_ENVIRONMENT === "production"
    ? "production"
    : "development";

const events = new Set([
  "webinar_registration_page",
  "webinar_registration_click",
  "zoom_click",
  "knowledge_video_click",
  "survey_click",
  "resource_download",
  "external_resource_click"
]);

visitor.post("/", async (req, res, next) => {
  try {
    const eventType = req.body?.eventType;

    if (
      typeof eventType !== "string" ||
      !events.has(eventType)
    ) {
      return res.status(400).json({
        message: "Invalid engagement event."
      });
    }

    await pool.execute(`
      INSERT INTO community_website_engagement
        (event_day, environment, event_type, total)
      VALUES (UTC_DATE(), ?, ?, 1)
      ON DUPLICATE KEY UPDATE total = total + 1
    `, [environment, eventType]);

    res.status(204).end();

  } catch (error) {
    next(error);
  }
});

admin.use((req, res, next) => {
  if (!req.admin || req.admin.role !== "admin") {
    return res.status(403).json({
      message: "Administrator access required."
    });
  }

  next();
});

admin.get("/", async (req, res, next) => {
  try {
    const [totals] = await pool.execute(`
      SELECT event_type AS eventType,
        SUM(total) AS total
      FROM community_website_engagement
      WHERE environment = ?
      GROUP BY event_type
    `, [environment]);

    const [recent] = await pool.execute(`
      SELECT event_type AS eventType,
        SUM(total) AS total
      FROM community_website_engagement
      WHERE environment = ?
        AND event_day BETWEEN
          UTC_DATE() - INTERVAL 29 DAY
          AND UTC_DATE()
      GROUP BY event_type
    `, [environment]);

    const [daily] = await pool.execute(`
      SELECT DATE_FORMAT(event_day, '%Y-%m-%d') AS date,
        event_type AS eventType,
        total
      FROM community_website_engagement
      WHERE environment = ?
        AND event_day BETWEEN
          UTC_DATE() - INTERVAL 29 DAY
          AND UTC_DATE()
      ORDER BY event_day ASC
    `, [environment]);

    const normalize = rows => rows.map(row => ({
      ...row,
      total: Number(row.total)
    }));

    res.json({
      environment,
      generatedAt: new Date().toISOString(),
      totals: normalize(totals),
      recent: normalize(recent),
      daily: normalize(daily)
    });

  } catch (error) {
    next(error);
  }
});

module.exports = { visitor, admin };
