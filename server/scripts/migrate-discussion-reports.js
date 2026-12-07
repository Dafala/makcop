require("dotenv").config({ quiet: true });
const pool = require("../config/database");

async function migrate() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_discussion_reports (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        topic_id BIGINT UNSIGNED NOT NULL,
        reply_id BIGINT UNSIGNED NULL,
        target_key VARCHAR(20) NOT NULL,
        reporter_id VARCHAR(191) NOT NULL,
        reason VARCHAR(50) NOT NULL,
        details TEXT,
        status ENUM('pending','resolved','dismissed')
          NOT NULL DEFAULT 'pending',
        reviewed_by VARCHAR(191) NULL,
        reviewed_at DATETIME NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_report
          (reporter_id, topic_id, target_key),
        INDEX idx_report_status (status, created_at),
        FOREIGN KEY (topic_id)
          REFERENCES community_discussion_topics(id),
        FOREIGN KEY (reply_id)
          REFERENCES community_discussion_replies(id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Community content reporting table ready.");
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
