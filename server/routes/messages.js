const express = require("express");
const { rateLimit } = require("express-rate-limit");
const pool = require("../config/database");
const { hashToken } = require("../services/security");
const router = express.Router();
const validId = value => typeof value === "string" && /^[1-9][0-9]{0,19}$/.test(value) && BigInt(value) <= 18446744073709551615n;
router.use(async (req,res,next) => {
  res.setHeader("Cache-Control", "no-store, private");
  try {
    const token = req.cookies?.datacop_session;
    if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) return res.status(401).json({message:"Authentication required."});
    const [rows] = await pool.execute(`SELECT CAST(u.id AS CHAR) AS id FROM sessions s
      JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>UTC_TIMESTAMP()
      AND u.status='active' AND u.email_verified_at IS NOT NULL LIMIT 1`,[hashToken(token)]);
    if (!rows.length) return res.status(401).json({message:"Invalid or expired session."});
    req.messageUserId=rows[0].id; next();
  } catch(e) { next(e); }
});
const sendLimit=rateLimit({windowMs:60000,limit:10,keyGenerator:req=>req.messageUserId,standardHeaders:true,legacyHeaders:false,message:{message:"Too many messages. Try again shortly."}});
router.get("/", async(req,res,next)=>{
  try {
    const me=req.messageUserId;
    const page=Number(req.query.page??1);
    if(!Number.isInteger(page)||page<1||page>500) return res.status(400).json({message:"Invalid page."});
    const [rows]=await pool.execute(`SELECT CAST(u.id AS CHAR) AS id,u.full_name AS fullName,m.created_at AS lastAt
      FROM (SELECT peer,MAX(id) AS last_id FROM (
        SELECT recipient_id AS peer,id FROM community_messages WHERE sender_id=?
        UNION ALL SELECT sender_id AS peer,id FROM community_messages WHERE recipient_id=?
      ) t GROUP BY peer) x JOIN community_messages m ON m.id=x.last_id JOIN users u ON u.id=x.peer
      ORDER BY x.last_id DESC LIMIT 21 OFFSET ?`,[me,me,(page-1)*20]);
    res.json({me,threads:rows.slice(0,20),hasMore:rows.length>20&&page<500});
  } catch(e){next(e);}
});
router.get("/:peer",async(req,res,next)=>{
  try {
    const me=req.messageUserId,peer=req.params.peer;
    if(!validId(peer)||peer===me) return res.status(400).json({message:"Choose another member."});
    const before=req.query.before;
    if(before!==undefined&&!validId(before)) return res.status(400).json({message:"Invalid message cursor."});
    const [users]=await pool.execute(`SELECT u.full_name AS fullName,
      (u.status='active' AND u.email_verified_at IS NOT NULL AND COALESCE(v.is_visible,0)=1) AS available,
      EXISTS(SELECT 1 FROM community_message_blocks WHERE blocker_id=? AND blocked_id=u.id) AS blocked,
      EXISTS(SELECT 1 FROM community_message_blocks WHERE blocker_id=u.id AND blocked_id=?) AS reverseBlocked,
      EXISTS(SELECT 1 FROM community_messages WHERE (sender_id=? AND recipient_id=u.id) OR (sender_id=u.id AND recipient_id=?)) AS previous
      FROM users u LEFT JOIN community_directory_visibility v ON v.user_id=u.id WHERE u.id=?`,[me,me,me,me,peer]);
    const u=users[0];
    if(!u||(!u.available&&!u.previous)) return res.status(404).json({message:"Member unavailable."});
    const [rows]=await pool.execute(`SELECT CAST(id AS CHAR) AS id,CAST(sender_id AS CHAR) AS senderId,body,created_at AS createdAt
      FROM community_messages WHERE ((sender_id=? AND recipient_id=?) OR (sender_id=? AND recipient_id=?))
      ${before!==undefined?"AND id < ?":""} ORDER BY id DESC LIMIT 51`,[me,peer,peer,me,...(before!==undefined?[before]:[])]);
    const [prefs]=await pool.execute("SELECT is_visible FROM community_directory_visibility WHERE user_id=?",[me]);
    res.json({me,peerId:peer,fullName:u.fullName,blocked:Boolean(u.blocked),canSend:Boolean(u.available&&!u.blocked&&!u.reverseBlocked&&prefs[0]?.is_visible),messages:rows.slice(0,50).reverse(),hasMore:rows.length>50});
  } catch(e){next(e);}
});
router.post("/:peer",sendLimit,async(req,res,next)=>{
  try {
    const me=req.messageUserId,peer=req.params.peer;
    const body=typeof req.body?.body==="string"?req.body.body.trim():"";
    if(!validId(peer)||peer===me||!body||body.length>2000) return res.status(400).json({message:"Enter a message of 1 to 2,000 characters for another member."});
    const [result]=await pool.execute(`INSERT INTO community_messages(sender_id,recipient_id,body)
      SELECT s.id,r.id,? FROM users s JOIN users r ON r.id=?
      JOIN community_directory_visibility sv ON sv.user_id=s.id AND sv.is_visible=1
      JOIN community_directory_visibility rv ON rv.user_id=r.id AND rv.is_visible=1
      WHERE s.id=? AND s.status='active' AND s.email_verified_at IS NOT NULL AND r.status='active' AND r.email_verified_at IS NOT NULL
      AND NOT EXISTS(SELECT 1 FROM community_message_blocks b WHERE (b.blocker_id=s.id AND b.blocked_id=r.id) OR (b.blocker_id=r.id AND b.blocked_id=s.id))`,[body,peer,me]);
    if(!result.affectedRows) return res.status(403).json({message:"Messaging is unavailable. Both members must share their directory profiles and neither may block the other."});
    res.status(201).json({message:"Message sent."});
  } catch(e){next(e);}
});
router.patch("/:peer/block",async(req,res,next)=>{
  try {
    const me=req.messageUserId,peer=req.params.peer,blocked=req.body?.blocked;
    if(!validId(peer)||peer===me||typeof blocked!=="boolean") return res.status(400).json({message:"Invalid block request."});
    if(blocked){
      const [r]=await pool.execute(`INSERT INTO community_message_blocks(blocker_id,blocked_id)
        SELECT ?,u.id FROM users u WHERE u.id=? AND (EXISTS(SELECT 1 FROM community_directory_visibility v WHERE v.user_id=u.id AND v.is_visible=1)
        OR EXISTS(SELECT 1 FROM community_messages WHERE (sender_id=? AND recipient_id=u.id) OR (sender_id=u.id AND recipient_id=?)))
        ON DUPLICATE KEY UPDATE blocked_id=VALUES(blocked_id)`,[me,peer,me,me]);
      // Repeated blocks are idempotent; no member details are returned.
    } else await pool.execute("DELETE FROM community_message_blocks WHERE blocker_id=? AND blocked_id=?",[me,peer]);
    res.json({blocked});
  } catch(e){next(e);}
});
const reportLimit=rateLimit({windowMs:15*60000,limit:5,keyGenerator:req=>req.messageUserId,standardHeaders:true,legacyHeaders:false,message:{message:"Too many reports. Try again later."}});
router.post("/report/:id",reportLimit,async(req,res,next)=>{
  try{
    const id=req.params.id,reason=req.body?.reason;
    if(!validId(id)||!["harassment","spam","privacy","research_ethics","other"].includes(reason))return res.status(400).json({message:"Choose a valid report reason."});
    const [result]=await pool.execute(`INSERT INTO community_message_reports(message_id,reporter_id,reason)
      SELECT id,recipient_id,? FROM community_messages WHERE id=? AND recipient_id=?`,[reason,id,req.messageUserId]);
    if(!result.affectedRows)return res.status(404).json({message:"Message unavailable."});
    res.status(201).json({message:"Report submitted."});
  }catch(e){if(e.code==="ER_DUP_ENTRY")return res.status(409).json({message:"Message already reported."});next(e);}
});

module.exports=router;
