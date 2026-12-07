require('dotenv').config({quiet:true});
const pool=require('../config/database');
(async()=>{try{
 await pool.query(`CREATE TABLE IF NOT EXISTS community_events (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, title VARCHAR(200) NOT NULL,
 description TEXT NOT NULL, starts_at DATETIME NOT NULL, ends_at DATETIME NOT NULL,
 venue VARCHAR(200) NOT NULL, join_url VARCHAR(1024) NULL,
 capacity INT UNSIGNED NULL, status ENUM('draft','published','cancelled') NOT NULL DEFAULT 'draft',
 created_by BIGINT UNSIGNED NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(created_by) REFERENCES users(id) ON DELETE SET NULL,
 INDEX(status,starts_at)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
 await pool.query(`CREATE TABLE IF NOT EXISTS community_event_registrations (
 event_id BIGINT UNSIGNED NOT NULL,user_id BIGINT UNSIGNED NOT NULL,
 registered_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(event_id,user_id),
 FOREIGN KEY(event_id) REFERENCES community_events(id) ON DELETE CASCADE,
 FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
 INDEX(user_id,event_id)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
 console.log('Community event tables ready.');
}catch(e){console.error('Migration failed:',e.message);process.exitCode=1;}finally{await pool.end();}})();
