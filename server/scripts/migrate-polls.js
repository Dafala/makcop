require('dotenv').config({quiet:true});
const pool=require('../config/database');
(async()=>{try{
 await pool.query(`CREATE TABLE IF NOT EXISTS community_polls (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, question VARCHAR(250) NOT NULL,
 status ENUM('draft','open','closed') NOT NULL DEFAULT 'draft',
 created_by BIGINT UNSIGNED NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 opened_at DATETIME NULL, closed_at DATETIME NULL,
 FOREIGN KEY(created_by) REFERENCES users(id) ON DELETE SET NULL,
 INDEX(status,id)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
 await pool.query(`CREATE TABLE IF NOT EXISTS community_poll_options (
 poll_id BIGINT UNSIGNED NOT NULL, option_no TINYINT UNSIGNED NOT NULL, label VARCHAR(150) NOT NULL,
 PRIMARY KEY(poll_id,option_no), FOREIGN KEY(poll_id) REFERENCES community_polls(id) ON DELETE CASCADE
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
 await pool.query(`CREATE TABLE IF NOT EXISTS community_poll_votes (
 poll_id BIGINT UNSIGNED NOT NULL, user_id BIGINT UNSIGNED NOT NULL, option_no TINYINT UNSIGNED NOT NULL,
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(poll_id,user_id),
 FOREIGN KEY(poll_id,option_no) REFERENCES community_poll_options(poll_id,option_no) ON DELETE CASCADE,
 FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
 console.log('Community poll tables ready.');
}catch(e){console.error('Migration failed:',e.message);process.exitCode=1;}finally{await pool.end();}})();
