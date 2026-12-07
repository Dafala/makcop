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
      CREATE TABLE IF NOT EXISTS community_notification_reads (
        user_id ${userType} NOT NULL,
        event_key VARCHAR(80) NOT NULL,
        read_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (user_id, event_key),
        FOREIGN KEY (user_id)
          REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Community notification table ready.");

  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
