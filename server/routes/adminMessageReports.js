const express=require("express");
const pool=require("../config/database");
const router=express.Router();
// Mounted only AFTER administrator session and MFA checks.
router.use((req,res,next)=>{
  res.setHeader("Cache-Control","no-store, private");
  if(!req.admin?.id || !req.adminSessionId) return res.status(403).json({message:"Administrator MFA required."});
  next();
});
router.get("/",async(req,res,next)=>{
  try{
    const status=req.query.status??"pending", page=Number(req.query.page??1);
    if(!["pending","resolved","dismissed"].includes(status)||!Number.isInteger(page)||page<1||page>500) return res.status(400).json({message:"Invalid filter."});
    const [rows]=await pool.execute(`SELECT CAST(r.id AS CHAR) AS id,r.reason,r.status,r.created_at AS createdAt,
      r.reviewed_at AS reviewedAt,r.review_note AS reviewNote,CAST(r.reviewed_by AS CHAR) AS reviewedBy,
      reporter.full_name AS reporterName,sender.full_name AS senderName,m.body,m.created_at AS sentAt
      FROM community_message_reports r JOIN community_messages m ON m.id=r.message_id AND m.recipient_id=r.reporter_id
      JOIN users reporter ON reporter.id=r.reporter_id JOIN users sender ON sender.id=m.sender_id
      WHERE r.status=? ORDER BY r.id DESC LIMIT 21 OFFSET ?`,[status,(page-1)*20]);
    res.json({reports:rows.slice(0,20),hasMore:rows.length>20&&page<500});
  }catch(e){next(e);}
});
router.patch("/:id",async(req,res,next)=>{
  try{
    const id=req.params.id,{status,note}=req.body||{};
    if(!/^[1-9][0-9]{0,19}$/.test(id)||BigInt(id)>18446744073709551615n||!["resolved","dismissed"].includes(status)||typeof note!=="string"||!note.trim()||note.length>500) return res.status(400).json({message:"Choose a decision and enter a review note (1–500 characters)."});
    const [result]=await pool.execute(`UPDATE community_message_reports SET status=?,review_note=?,reviewed_by=?,reviewed_at=UTC_TIMESTAMP() WHERE id=? AND status='pending'`,[status,note.trim(),req.admin.id,id]);
    if(!result.affectedRows) return res.status(409).json({message:"Report is unavailable or already reviewed."});
    res.json({message:"Review recorded."});
  }catch(e){next(e);}
});
module.exports=router;
