require("dotenv").config({ quiet: true });
const pool = require("../config/database");

async function migrate() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_moderation_logs (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        admin_id VARCHAR(191) NOT NULL,
        admin_name VARCHAR(255) NOT NULL,
        topic_id BIGINT UNSIGNED NOT NULL,
        reply_id BIGINT UNSIGNED NULL,
        action VARCHAR(50) NOT NULL,
        previous_value VARCHAR(50),
        new_value VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_moderation_topic (topic_id),
        INDEX idx_moderation_admin (admin_id),
        INDEX idx_moderation_date (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Discussion moderation audit table ready.");
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
