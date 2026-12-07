require('dotenv').config({ quiet: true });
const pool = require('../config/database');
(async () => {
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS community_directory_visibility (
      user_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
      is_visible TINYINT(1) NOT NULL DEFAULT 0,
      changed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_directory_visibility_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    console.log('Member directory visibility table ready. Existing accounts remain private by default.');
  } catch (error) {
    console.error('Migration failed:', error.message);
    process.exitCode = 1;
  } finally { await pool.end(); }
})();
