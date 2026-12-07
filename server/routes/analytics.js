const express = require("express");
const pool = require("../config/database");

const router = express.Router();

router.use((req, res, next) => {
  if (!req.admin || req.admin.role !== "admin") {
    return res.status(403).json({
      message: "Administrator access required."
    });
  }

  next();
});

router.get("/", async (req, res, next) => {
  try {
    const queries = {
      membership: `
        SELECT status AS label, COUNT(*) AS total
        FROM users
        GROUP BY status
      `,

      growth: `
        SELECT DATE_FORMAT(created_at, '%Y-%m-%d') AS label,
          COUNT(*) AS total
        FROM users
        WHERE created_at >= UTC_DATE() - INTERVAL 29 DAY
        GROUP BY DATE_FORMAT(created_at, '%Y-%m-%d')
        ORDER BY label ASC
      `,

      countries: `
        SELECT
          COALESCE(NULLIF(TRIM(country), ''), 'Not specified') AS label,
          COUNT(*) AS total
        FROM users
        WHERE status = 'active'
        GROUP BY label
        ORDER BY total DESC
        LIMIT 20
      `,

      organisations: `
        SELECT
          COALESCE(NULLIF(TRIM(organisation), ''), 'Not specified') AS label,
          COUNT(*) AS total
        FROM users
        WHERE status = 'active'
        GROUP BY label
        ORDER BY total DESC
        LIMIT 15
      `,

      professions: `
        SELECT
          COALESCE(NULLIF(TRIM(job_title), ''), 'Not specified') AS label,
          COUNT(*) AS total
        FROM users
        WHERE status = 'active'
        GROUP BY label
        ORDER BY total DESC
        LIMIT 15
      `,

      discussions: `
        SELECT 'Visible discussions' AS label,
          COUNT(*) AS total
        FROM community_discussion_topics
        WHERE status = 'visible'

        UNION ALL

        SELECT 'Visible replies', COUNT(*)
        FROM community_discussion_replies r
        JOIN community_discussion_topics t
          ON t.id = r.topic_id
        WHERE r.status = 'visible'
          AND t.status = 'visible'

        UNION ALL

        SELECT 'Contributors', COUNT(DISTINCT author_id)
        FROM (
          SELECT author_id
          FROM community_discussion_topics
          WHERE status = 'visible'

          UNION ALL

          SELECT r.author_id
          FROM community_discussion_replies r
          JOIN community_discussion_topics t
            ON t.id = r.topic_id
          WHERE r.status = 'visible'
            AND t.status = 'visible'
        ) contributors
      `,

      discussionCategories: `
        SELECT c.name AS label, COUNT(t.id) AS total
        FROM community_discussion_categories c
        LEFT JOIN community_discussion_topics t
          ON t.category_id = c.id
          AND t.status = 'visible'
        WHERE c.is_active = TRUE
        GROUP BY c.id, c.name
        ORDER BY total DESC
      `,

      resources: `
        SELECT status AS label, COUNT(*) AS total
        FROM community_resources
        GROUP BY status
      `,

      resourceCategories: `
        SELECT category AS label, COUNT(*) AS total
        FROM community_resources
        WHERE status = 'approved'
        GROUP BY category
        ORDER BY total DESC
      `,

      announcements: `
        SELECT status AS label, COUNT(*) AS total
        FROM community_announcements
        GROUP BY status
      `,

      reports: `
        SELECT status AS label, COUNT(*) AS total
        FROM community_discussion_reports
        GROUP BY status
      `
    };

    const results = await Promise.all(
      Object.entries(queries).map(async ([key, sql]) => {
        const [rows] = await pool.query(sql);

        return [
          key,
          rows.map(row => ({
            label: row.label,
            total: Number(row.total)
          }))
        ];
      })
    );

    res.json({
      generatedAt: new Date().toISOString(),
      ...Object.fromEntries(results)
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
