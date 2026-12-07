const express = require('express');
const pool = require('../config/database');
const { hashToken } = require('../services/security');
const router = express.Router();

router.use(async (req, res, next) => {
  try {
    const token = req.cookies?.datacop_session;
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) {
      return res.status(401).json({ message: 'Authentication required.' });
    }
    const [rows] = await pool.execute(
      `SELECT CAST(u.id AS CHAR) AS id FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()
       AND u.status = 'active' AND u.email_verified_at IS NOT NULL LIMIT 1`,
      [hashToken(token)]
    );
    if (!rows.length) return res.status(401).json({ message: 'Invalid or expired session.' });
    req.directoryUserId = rows[0].id;
    res.setHeader('Cache-Control', 'no-store, private');
    next();
  } catch (error) { next(error); }
});

router.get('/', async (req, res, next) => {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
    const page = Number(req.query.page ?? 1);
    if (!Number.isSafeInteger(page) || page < 1 || page > 500) {
      return res.status(400).json({ message: 'Invalid page.' });
    }
    const [settings] = await pool.execute(
      'SELECT is_visible FROM community_directory_visibility WHERE user_id = ?', [req.directoryUserId]
    );
    const [rows] = await pool.execute(
      `SELECT CAST(u.id AS CHAR) AS id, u.full_name AS fullName,
              u.organisation, u.country, u.job_title AS jobTitle,
              CASE WHEN p.share_in_directory=1 THEN 1 ELSE 0 END AS hasPhoto
       FROM community_directory_visibility v JOIN users u ON u.id = v.user_id
       LEFT JOIN community_profile_photos p ON p.user_id=u.id
       WHERE v.is_visible = 1 AND u.status = 'active' AND u.email_verified_at IS NOT NULL
       AND (? = '' OR LOCATE(LOWER(?), LOWER(CONCAT_WS(' ',u.full_name,u.organisation,u.country,u.job_title))) > 0)
       ORDER BY u.full_name, u.id LIMIT 21 OFFSET ?`,
      [q, q, (page - 1) * 20]
    );
    res.json({ visible: Boolean(settings[0]?.is_visible), members: rows.slice(0, 20), page, hasMore: rows.length > 20 && page < 500 });
  } catch (error) { next(error); }
});

router.patch('/visibility', async (req, res, next) => {
  try {
    if (typeof req.body?.visible !== 'boolean') return res.status(400).json({ message: 'Choose a visibility preference.' });
    const visible = req.body.visible;
    await pool.execute(
      `INSERT INTO community_directory_visibility (user_id, is_visible, changed_at)
       VALUES (?, ?, UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE
       is_visible = VALUES(is_visible), changed_at = UTC_TIMESTAMP()`,
      [req.directoryUserId, visible ? 1 : 0]
    );
    res.json({ visible });
  } catch (error) { next(error); }
});

module.exports = router;
