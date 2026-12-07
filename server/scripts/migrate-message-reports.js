require("dotenv").config({quiet:true});
const pool=require("../config/database");
(async()=>{
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS community_message_reports (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      message_id BIGINT UNSIGNED NOT NULL,
      reporter_id BIGINT UNSIGNED NOT NULL,
      reason ENUM('harassment','spam','privacy','research_ethics','other') NOT NULL,
      status ENUM('pending','resolved','dismissed') NOT NULL DEFAULT 'pending',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      reviewed_by BIGINT UNSIGNED NULL,
      reviewed_at DATETIME NULL,
      review_note VARCHAR(500) NULL,
      UNIQUE KEY uq_message_report (message_id, reporter_id),
      INDEX idx_message_report_status (status,id),
      FOREIGN KEY (message_id) REFERENCES community_messages(id) ON DELETE CASCADE,
      FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    console.log("Private message reporting table ready.");
  } catch(e){console.error("Migration failed:",e.message);process.exitCode=1;}
  finally{await pool.end();}
})();
