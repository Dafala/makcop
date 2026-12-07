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

    const userIdType = columns[0].Type;

    if (!/^(?:(?:tinyint|smallint|mediumint|int|bigint)(?:\(\d+\))?(?: unsigned)?|(?:var)?(?:char|binary)\(\d+\))$/i.test(userIdType)) {
      throw new Error("Unsupported user ID type.");
    }

    let authorType = userIdType;

    if (columns[0].Collation) {
      const collation = columns[0].Collation;

      if (!/^[a-z0-9_]+$/i.test(collation)) {
        throw new Error("Unsupported collation.");
      }

      const charset = collation.split("_")[0];

      authorType += ` CHARACTER SET ${charset} COLLATE ${collation}`;
    }

    console.log("Detected user ID type:", authorType);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_discussion_categories (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        slug VARCHAR(150) NOT NULL UNIQUE,
        description TEXT,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Discussion categories table ready.");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_discussion_topics (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        category_id BIGINT UNSIGNED NOT NULL,
        author_id ${authorType} NULL,
        title VARCHAR(180) NOT NULL,
        body TEXT NOT NULL,
        status ENUM('visible','hidden') DEFAULT 'visible',
        is_pinned BOOLEAN DEFAULT FALSE,
        is_locked BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_topics_category (category_id, created_at),
        FOREIGN KEY (category_id)
          REFERENCES community_discussion_categories(id),
        FOREIGN KEY (author_id)
          REFERENCES users(id) ON DELETE SET NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Discussion topics table ready.");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS community_discussion_replies (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        topic_id BIGINT UNSIGNED NOT NULL,
        author_id ${authorType} NULL,
        parent_reply_id BIGINT UNSIGNED NULL,
        body TEXT NOT NULL,
        status ENUM('visible','hidden') DEFAULT 'visible',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_replies_topic (topic_id, created_at),
        FOREIGN KEY (topic_id)
          REFERENCES community_discussion_topics(id),
        FOREIGN KEY (author_id)
          REFERENCES users(id) ON DELETE SET NULL,
        FOREIGN KEY (parent_reply_id)
          REFERENCES community_discussion_replies(id)
          ON DELETE SET NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log("Discussion replies table ready.");

    const categories = [
      ["General Discussions", "general"],
      ["Health Informatics", "health-informatics"],
      ["Health Data Science", "health-data-science"],
      ["Biostatistics and Epidemiology", "biostatistics"],
      ["DHIS2 and Health Information Systems", "dhis2"],
      ["Digital Health", "digital-health"],
      ["Artificial Intelligence and Machine Learning", "artificial-intelligence"],
      ["Research and Publications", "research"],
      ["Data Governance and Ethics", "data-governance"],
      ["Career Development and Opportunities", "opportunities"]
    ];

    for (const [name, slug] of categories) {
      await pool.query(
        `INSERT INTO community_discussion_categories
         (name, slug) VALUES (?, ?)
         ON DUPLICATE KEY UPDATE slug = slug`,
        [name, slug]
      );
    }

    const [rows] = await pool.query(
      "SELECT id, name, slug FROM community_discussion_categories"
    );

    console.table(rows);
    console.log("Discussion database migration completed successfully.");

  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
