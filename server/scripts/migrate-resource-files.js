require("dotenv").config({ quiet: true });
const pool = require("../config/database");

async function migrate() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_resource_files (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        resource_id BIGINT UNSIGNED NOT NULL UNIQUE,
        original_name VARCHAR(255) NOT NULL,
        mime_type VARCHAR(100) NOT NULL,
        file_size INT UNSIGNED NOT NULL,
        file_hash CHAR(64) NOT NULL,
        file_data MEDIUMBLOB NOT NULL,
        scan_status ENUM('clean','quarantined')
          NOT NULL DEFAULT 'quarantined',
        scanned_at DATETIME NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (resource_id)
          REFERENCES community_resources(id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    const [settings] = await pool.query(
      "SELECT @@max_allowed_packet AS maxPacket"
    );

    console.log("Resource document storage ready.");
    console.table(settings);

    if (Number(settings[0].maxPacket) < 6 * 1024 * 1024) {
      console.warn(
        "Database packet limit may be too low for 5 MB uploads."
      );
    }

  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
