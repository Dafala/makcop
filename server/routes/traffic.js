const express = require("express");
const pool = require("../config/database");

const visitor = express.Router();
const admin = express.Router();

const environment =
  process.env.TRAFFIC_ENVIRONMENT === "production"
    ? "production"
    : "development";

const allowedPages = new Set([
  "/",
  "/about",
  "/about-cop",
  "/knowledge-hub",
  "/patterns",
  "/community",
  "/events",
  "/survey",
  "/publications",
  "/contact",
  "/register/q4-2026"
]);

// Record anonymous aggregate page views.
visitor.post("/page-view", async (req, res, next) => {
  try {
    const pagePath = req.body?.pagePath;

    if (
      typeof pagePath !== "string" ||
      !allowedPages.has(pagePath)
    ) {
      return res.status(400).json({
        message: "Invalid page."
      });
    }

    await pool.execute(`
      INSERT INTO community_website_traffic
        (event_day, environment, page_path, total)
      VALUES (UTC_DATE(), ?, ?, 1)
      ON DUPLICATE KEY UPDATE
        total = total + 1
    `, [environment, pagePath]);

    res.status(204).end();

  } catch (error) {
    next(error);
  }
});

// Restrict reporting to administrators.
admin.use((req, res, next) => {
  if (!req.admin || req.admin.role !== "admin") {
    return res.status(403).json({
      message: "Administrator access required."
    });
  }

  next();
});

// Traffic summary for the last 30 calendar days.
admin.get("/", async (req, res, next) => {
  try {
    const [daily] = await pool.execute(`
      SELECT
        DATE_FORMAT(event_day, '%Y-%m-%d') AS date,
        SUM(total) AS views
      FROM community_website_traffic
      WHERE environment = ?
        AND event_day BETWEEN
          UTC_DATE() - INTERVAL 29 DAY AND UTC_DATE()
      GROUP BY event_day
      ORDER BY event_day
    `, [environment]);

    const [pages] = await pool.execute(`
      SELECT page_path AS page,
        SUM(total) AS views
      FROM community_website_traffic
      WHERE environment = ?
        AND event_day BETWEEN
          UTC_DATE() - INTERVAL 29 DAY AND UTC_DATE()
      GROUP BY page_path
      ORDER BY views DESC
    `, [environment]);

    const [totals] = await pool.execute(`
      SELECT COALESCE(SUM(total), 0) AS totalViews
      FROM community_website_traffic
      WHERE environment = ?
    `, [environment]);

    const dailyViews = daily.map(item => ({
      date: item.date,
      views: Number(item.views)
    }));

    res.json({
      environment,
      generatedAt: new Date().toISOString(),
      totalViews: Number(totals[0].totalViews),
      last30Days: dailyViews.reduce(
        (sum, item) => sum + item.views, 0
      ),
      daily: dailyViews,
      pages: pages.map(item => ({
        page: item.page,
        views: Number(item.views)
      }))
    });

  } catch (error) {
    next(error);
  }
});

module.exports = { visitor, admin };
