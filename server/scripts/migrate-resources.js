require("dotenv").config({ quiet: true });
const pool = require("../config/database");

async function migrate() {
  try {
    const [columns] = await pool.query(
      "SHOW FULL COLUMNS FROM users WHERE Field = 'id'"
    );

    if (!columns.length) {
      throw new Error("Users ID column not found.");
    }

    let userType = columns[0].Type;

    if (!/^(?:(?:tinyint|smallint|mediumint|int|bigint)(?:\(\d+\))?(?: unsigned)?|(?:var)?(?:char|binary)\(\d+\))$/i.test(userType)) {
      throw new Error("Unsupported user ID type.");
    }

    const collation = columns[0].Collation;

    if (collation) {
      if (!/^[a-z0-9_]+$/i.test(collation)) {
        throw new Error("Unsupported collation.");
      }

      userType += ` CHARACTER SET ${collation.split("_")[0]} COLLATE ${collation}`;
    }

    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_resources (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        submitted_by ${userType} NULL,
        title VARCHAR(200) NOT NULL,
        description TEXT NOT NULL,
        category VARCHAR(100) NOT NULL,
        resource_url VARCHAR(2048) NOT NULL,
        status ENUM(
          'pending','approved','rejected','archived'
        ) NOT NULL DEFAULT 'pending',
        reviewed_by ${userType} NULL,
        review_notes TEXT,
        reviewed_at DATETIME NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_resource_status (status, created_at),
        INDEX idx_resource_category (category),
        FOREIGN KEY (submitted_by)
          REFERENCES users(id) ON DELETE SET NULL,
        FOREIGN KEY (reviewed_by)
          REFERENCES users(id) ON DELETE SET NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_resource_review_logs (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        resource_id BIGINT UNSIGNED NOT NULL,
        admin_id VARCHAR(191) NOT NULL,
        previous_status VARCHAR(30) NOT NULL,
        new_status VARCHAR(30) NOT NULL,
        review_notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (resource_id)
          REFERENCES community_resources(id),
        INDEX idx_resource_review (resource_id, created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Community Resources tables ready.");

  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
