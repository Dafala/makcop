const express = require('express');
const pool = require('../config/database');
const { hashToken } = require('../services/security');
const router = express.Router();
const fields = { country: 100, organisation: 255, jobTitle: 150, interest: 150 };
const select = `SELECT u.full_name AS fullName, u.email, u.country, u.organisation,
  u.job_title AS jobTitle, u.interest FROM users u
  JOIN sessions s ON s.user_id = u.id
  WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()
  AND u.status = 'active' AND u.email_verified_at IS NOT NULL LIMIT 1`;
router.use(async (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, private');
  try {
    const token = req.cookies?.datacop_session;
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return res.status(401).json({message:'Authentication required.'});
    req.profileTokenHash = hashToken(token);
    const [rows] = await pool.execute(select, [req.profileTokenHash]);
    if (!rows.length) return res.status(401).json({message:'Invalid or expired session.'});
    req.profile = rows[0];
    next();
  } catch (error) { next(error); }
});
router.get('/', (req, res) => res.json(req.profile));
router.patch('/', async (req, res, next) => {
  try {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).length !== Object.keys(fields).length || Object.keys(body).some(k => !Object.hasOwn(fields,k))) return res.status(400).json({message:'Only professional profile fields may be updated.'});
    const values = {};
    for (const [key, max] of Object.entries(fields)) {
      const value = typeof body[key] === 'string' ? body[key].trim() : '';
      if (!value || [...value].length > max || /[\x00-\x1f\x7f]/.test(value)) return res.status(400).json({message:`Invalid ${key}: enter 1–${max} characters.`});
      values[key] = value;
    }
    await pool.execute(`UPDATE users u JOIN sessions s ON s.user_id = u.id
      SET u.country = ?, u.organisation = ?, u.job_title = ?, u.interest = ?, u.updated_at = UTC_TIMESTAMP()
      WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()
      AND u.status = 'active' AND u.email_verified_at IS NOT NULL`,
      [values.country, values.organisation, values.jobTitle, values.interest, req.profileTokenHash]);
    const [rows] = await pool.execute(select, [req.profileTokenHash]);
    if (!rows.length) return res.status(401).json({message:'Invalid or expired session.'});
    res.json(rows[0]);
  } catch (error) { next(error); }
});
module.exports = router;
