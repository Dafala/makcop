require("dotenv").config({ quiet: true });
const pool = require("../config/database");

async function migrate() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_website_traffic (
        event_day DATE NOT NULL,
        environment ENUM('development','production')
          NOT NULL DEFAULT 'development',
        page_path VARCHAR(150) NOT NULL,
        total BIGINT UNSIGNED NOT NULL DEFAULT 0,
        PRIMARY KEY (event_day, environment, page_path),
        INDEX idx_traffic_environment (environment, event_day)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Website traffic analytics table ready.");

  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
