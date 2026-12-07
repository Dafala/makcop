const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const { rateLimit } = require('express-rate-limit');
const pool = require('../config/database');
const { hashToken } = require('../services/security');
const { scanFile } = require('../services/fileScanner');
const router = express.Router();
const maxBytes = 2 * 1024 * 1024;
const receive = multer({storage: multer.memoryStorage(), limits: {fileSize:maxBytes, files:1, fields:0, parts:2}}).single('photo');
const uploadLimit = rateLimit({windowMs:15*60*1000, limit:5, standardHeaders:true, legacyHeaders:false, message:{message:'Too many photo uploads. Try again later.'}});
let activeUploads = 0;
const sessionCondition = `s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP() AND u.status = 'active' AND u.email_verified_at IS NOT NULL`;
router.use(async (req,res,next) => {
  res.setHeader('Cache-Control','no-store, private');
  res.setHeader('X-Content-Type-Options','nosniff');
  try {
    const token = req.cookies?.datacop_session;
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return res.status(401).json({message:'Authentication required.'});
    req.photoTokenHash = hashToken(token);
    const [rows] = await pool.execute(`SELECT CAST(u.id AS CHAR) AS id FROM users u JOIN sessions s ON s.user_id=u.id WHERE ${sessionCondition} LIMIT 1`,[req.photoTokenHash]);
    if (!rows.length) return res.status(401).json({message:'Invalid or expired session.'});
    req.photoUserId=rows[0].id; next();
  } catch(e) {next(e);}
});
router.get('/settings', async(req,res,next)=>{
  try {
    const [rows]=await pool.execute('SELECT share_in_directory FROM community_profile_photos WHERE user_id=?',[req.photoUserId]);
    res.json({hasPhoto:rows.length>0, shared:Boolean(rows[0]?.share_in_directory)});
  } catch(e){next(e);}
});
function sendPhoto(res,rows){
  if(!rows.length) return res.status(404).json({message:'Photo not available.'});
  res.setHeader('Content-Type','image/jpeg');
  res.setHeader('Content-Disposition','inline; filename="profile.jpg"');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  return res.send(rows[0].photo_data);
}
router.get('/me', async(req,res,next)=>{
  try {const [rows]=await pool.execute('SELECT photo_data FROM community_profile_photos WHERE user_id=?',[req.photoUserId]);sendPhoto(res,rows);}catch(e){next(e);}
});
router.get('/member/:id',async(req,res,next)=>{
  try {
    if(!/^[1-9][0-9]{0,19}$/.test(req.params.id)) return res.status(404).json({message:'Photo not available.'});
    const [rows]=await pool.execute(`SELECT p.photo_data FROM community_profile_photos p JOIN community_directory_visibility v ON v.user_id=p.user_id JOIN users u ON u.id=p.user_id WHERE p.user_id=? AND p.share_in_directory=1 AND v.is_visible=1 AND u.status='active' AND u.email_verified_at IS NOT NULL`,[req.params.id]);
    sendPhoto(res,rows);
  } catch(e){next(e);}
});
function formatOf(b){
  if(b.length>=3 && b[0]===255 && b[1]===216 && b[2]===255) return 'jpeg';
  if(b.length>=8 && b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png';
  return null;
}
router.post('/',uploadLimit,(req,res,next)=>{
  if(activeUploads>=2) return res.status(503).json({message:'Photo scanner is busy. Please try again.'});
  activeUploads++;
  receive(req,res,async(err)=>{
    try {
      if(err) return res.status(400).json({message:'Upload one JPG or PNG image, maximum 2 MB.'});
      const input=req.file?.buffer;
      const format=input && formatOf(input);
      if(!format || req.file.mimetype!=='image/'+format) return res.status(400).json({message:'Select a valid JPEG or PNG image.'});
      const scan=await scanFile(input);
      if(scan.unavailable) return res.status(503).json({message:'Photo scanning is unavailable. Try again later.'});
      if(!scan.clean) return res.status(400).json({message:'Photo rejected by security scanner.'});
      let output;
      try {
        const image=sharp(input,{limitInputPixels:16000000, failOn:'warning'});
        const meta=await image.metadata();
        if(meta.format!==format || (meta.pages||1)!==1 || !meta.width || !meta.height || meta.width*meta.height>16000000) throw new Error('Invalid image');
        output=await image.rotate().resize(400,400,{fit:'cover',position:'centre'}).flatten({background:'#ffffff'}).jpeg({quality:82}).toBuffer();
      }catch(e){return res.status(400).json({message:'Unable to read image. Use a valid non-animated JPG or PNG under 16 megapixels.'});}
      if(output.length>maxBytes) return res.status(400).json({message:'Processed image is too large.'});
      // Recheck session at write time, not only before the potentially long scan.
      const [result]=await pool.execute(`INSERT INTO community_profile_photos (user_id,photo_data,share_in_directory,updated_at)
        SELECT u.id,?,0,UTC_TIMESTAMP() FROM users u JOIN sessions s ON s.user_id=u.id WHERE ${sessionCondition}
        ON DUPLICATE KEY UPDATE photo_data=VALUES(photo_data),share_in_directory=0,updated_at=UTC_TIMESTAMP()`,[output,req.photoTokenHash]);
      if(!result.affectedRows) return res.status(401).json({message:'Session expired. Sign in again.'});
      res.json({hasPhoto:true,shared:false});
    }catch(e){next(e);}finally{activeUploads--;}
  });
});
router.patch('/visibility',async(req,res,next)=>{
  try {
    if(typeof req.body?.shared!=='boolean') return res.status(400).json({message:'Choose a photo visibility preference.'});
    await pool.execute(`UPDATE community_profile_photos p JOIN users u ON u.id=p.user_id JOIN sessions s ON s.user_id=u.id SET p.share_in_directory=? WHERE ${sessionCondition}`,[req.body.shared?1:0,req.photoTokenHash]);
    const [rows]=await pool.execute(`SELECT p.share_in_directory FROM community_profile_photos p JOIN users u ON u.id=p.user_id JOIN sessions s ON s.user_id=u.id WHERE ${sessionCondition} LIMIT 1`,[req.photoTokenHash]);
    if(!rows.length) return res.status(404).json({message:'Upload a photo first or sign in again.'});
    res.json({hasPhoto:true,shared:Boolean(rows[0].share_in_directory)});
  }catch(e){next(e);}
});
router.delete('/',async(req,res,next)=>{
  try {await pool.execute(`DELETE p FROM community_profile_photos p JOIN users u ON u.id=p.user_id JOIN sessions s ON s.user_id=u.id WHERE ${sessionCondition}`,[req.photoTokenHash]);res.json({hasPhoto:false,shared:false});}catch(e){next(e);}
});
module.exports=router;
