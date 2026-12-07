require('dotenv').config({quiet:true});
const pool=require('../config/database');
(async()=>{
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS community_profile_photos (
      user_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
      photo_data MEDIUMBLOB NOT NULL,
      share_in_directory TINYINT(1) NOT NULL DEFAULT 0,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_profile_photo_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    console.log('Profile photo table ready. Photos are private by default.');
  }catch(e){console.error('Migration failed:',e.message);process.exitCode=1;}finally{await pool.end();}
})();
