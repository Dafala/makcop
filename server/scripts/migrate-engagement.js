require("dotenv").config({ quiet: true });
const pool = require("../config/database");

async function migrate() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_website_engagement (
        event_day DATE NOT NULL,
        environment ENUM('development','production')
          NOT NULL DEFAULT 'development',
        event_type VARCHAR(80) NOT NULL,
        total BIGINT UNSIGNED NOT NULL DEFAULT 0,
        PRIMARY KEY (
          event_day, environment, event_type
        ),
        INDEX idx_engagement_date (
          environment, event_day
        )
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Website engagement table ready.");

  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
