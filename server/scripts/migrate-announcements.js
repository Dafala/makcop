require("dotenv").config({ quiet: true });
const pool = require("../config/database");

async function migrate() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_announcements (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        body TEXT NOT NULL,
        category VARCHAR(100) NOT NULL,
        priority ENUM('normal','important','urgent')
          NOT NULL DEFAULT 'normal',
        status ENUM('draft','published','archived')
          NOT NULL DEFAULT 'draft',
        created_by VARCHAR(191) NOT NULL,
        updated_by VARCHAR(191) NULL,
        published_at DATETIME NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_announcement_status (status, published_at),
        INDEX idx_announcement_category (category)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Community Announcements table ready.");

  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
