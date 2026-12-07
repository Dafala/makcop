const express=require('express');
const pool=require('../config/database');
const {hashToken}=require('../services/security');
const {randomUUID}=require('node:crypto');
const member=express.Router(),admin=express.Router();
const fail=(res,n,message)=>res.status(n).json({message});
const safe=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
const validId=x=>typeof x==='string'&&/^[1-9]\d{0,19}$/.test(x)&&BigInt(x)<=18446744073709551615n;
const pageOf=x=>{const p=String(x??'1');return /^[1-9]\d{0,4}$/.test(p)?Number(p):null;};
const noCache=(req,res,next)=>{res.set('Cache-Control','no-store, private');next();};
const writeGuard=(req,res,next)=>{
 if(!req.is('application/json')||req.get('X-DataCoP-Learning')!=='1')return fail(res,415,'JSON request required.');
 const origin=req.get('Origin');const allowed=['https://datacop.musph.ac.ug'];if(process.env.NODE_ENV!=='production')allowed.push('http://localhost:8080','http://127.0.0.1:8080');
 if(origin&&!allowed.includes(origin))return fail(res,403,'Origin not permitted.');next();
};
member.use(noCache,safe(async(req,res,next)=>{
 const t=req.cookies?.datacop_session;if(typeof t!=='string'||!/^[a-f0-9]{64}$/.test(t))return fail(res,401,'Sign in required.');
 const [r]=await pool.execute(`SELECT CAST(u.id AS CHAR) AS id,u.full_name AS fullName FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>UTC_TIMESTAMP() AND u.status='active' AND u.email_verified_at IS NOT NULL LIMIT 1`,[hashToken(t)]);
 if(!r.length)return fail(res,401,'Sign in required.');req.learningMember=r[0];next();
}));
admin.use(noCache,safe(async(req,res,next)=>{
 if(!req.admin?.id||!req.adminSessionId)return fail(res,403,'Administrator MFA required.');
 const [r]=await pool.execute(`SELECT 1 FROM sessions s JOIN users u ON u.id=s.user_id JOIN admin_mfa m ON m.user_id=u.id JOIN admin_mfa_sessions v ON v.session_id=s.id WHERE s.id=? AND s.user_id=? AND s.expires_at>UTC_TIMESTAMP() AND u.role='admin' AND u.status='active' AND u.email_verified_at IS NOT NULL AND m.enabled_at IS NOT NULL AND v.verified_at>=m.enabled_at LIMIT 1`,[req.adminSessionId,req.admin.id]);
 if(!r.length)return fail(res,403,'Administrator MFA required.');next();
}));
const ended="COALESCE(e.ends_at,e.starts_at)<=UTC_TIMESTAMP()";
const eligible=`e.status='published' AND ${ended} AND a.attendance_status='attended'`;
member.get('/',safe(async(req,res)=>{
 const p=pageOf(req.query.page);if(!p)return fail(res,400,'Invalid page.');const uid=req.learningMember.id;
 const [rows]=await pool.execute(`SELECT CAST(e.id AS CHAR) AS id,e.title,e.status,DATE_FORMAT(e.starts_at,'%Y-%m-%dT%H:%i:%sZ') AS startsAt,COALESCE(a.attendance_status,'pending') AS attendance,CASE WHEN ${eligible} THEN COALESCE(c.cpd_minutes,l.cpd_minutes,0) ELSE 0 END AS minutes,CASE WHEN ${eligible} AND (c.id IS NOT NULL OR l.certificates_enabled=1) THEN 1 ELSE 0 END AS certificateEligible,CASE WHEN ${eligible} THEN c.id ELSE NULL END AS certificateId,CASE WHEN ${eligible} THEN 1 ELSE 0 END AS feedbackEligible,f.rating FROM community_event_registrations r JOIN community_events e ON e.id=r.event_id LEFT JOIN community_event_attendance a ON a.event_id=r.event_id AND a.user_id=r.user_id LEFT JOIN community_learning_policy l ON l.event_id=e.id LEFT JOIN community_learning_certificates c ON c.event_id=e.id AND c.user_id=r.user_id LEFT JOIN community_learning_feedback f ON f.event_id=e.id AND f.user_id=r.user_id WHERE r.user_id=? ORDER BY e.starts_at DESC,e.id DESC LIMIT 50 OFFSET ?`,[uid,(p-1)*50]);
 const [tot]=await pool.execute(`SELECT COUNT(*) AS total,COALESCE(SUM(CASE WHEN ${eligible} THEN COALESCE(c.cpd_minutes,l.cpd_minutes,0) ELSE 0 END),0) AS minutes FROM community_event_registrations r JOIN community_events e ON e.id=r.event_id LEFT JOIN community_event_attendance a ON a.event_id=r.event_id AND a.user_id=r.user_id LEFT JOIN community_learning_policy l ON l.event_id=e.id LEFT JOIN community_learning_certificates c ON c.event_id=e.id AND c.user_id=r.user_id WHERE r.user_id=?`,[uid]);
 res.json({events:rows,total:Number(tot[0].total),minutes:Number(tot[0].minutes),page:p});
}));
async function lockedEligibility(conn,eventId,uid){
 const [ev]=await conn.execute("SELECT id,title,status,COALESCE(ends_at,starts_at)<=UTC_TIMESTAMP() AS ended FROM community_events WHERE id=? FOR UPDATE",[eventId]);
 if(!ev.length||ev[0].status!=='published'||!ev[0].ended)return null;
 const [reg]=await conn.execute('SELECT user_id FROM community_event_registrations WHERE event_id=? AND user_id=? FOR UPDATE',[eventId,uid]);if(!reg.length)return null;
 const [att]=await conn.execute('SELECT attendance_status FROM community_event_attendance WHERE event_id=? AND user_id=? FOR UPDATE',[eventId,uid]);if(att[0]?.attendance_status!=='attended')return null;return ev[0];
}
async function transaction(fn){const c=await pool.getConnection();try{await c.beginTransaction();const result=await fn(c);await c.commit();return result;}catch(e){await c.rollback();throw e;}finally{c.release();}}
member.post('/:id/certificate',writeGuard,safe(async(req,res)=>{
 const id=req.params.id,uid=req.learningMember.id;if(!validId(id))return fail(res,400,'Invalid event.');
 const result=await transaction(async c=>{
 const ev=await lockedEligibility(c,id,uid);if(!ev)return null;
 const [old]=await c.execute('SELECT id FROM community_learning_certificates WHERE event_id=? AND user_id=?',[id,uid]);if(old.length)return old[0];
 const [policy]=await c.execute('SELECT certificates_enabled,cpd_minutes FROM community_learning_policy WHERE event_id=?',[id]);if(!policy[0]?.certificates_enabled)return null;
 const cert=randomUUID();await c.execute('INSERT INTO community_learning_certificates (id,event_id,user_id,member_name,event_title,cpd_minutes) VALUES (?,?,?,?,?,?)',[cert,id,uid,req.learningMember.fullName,ev.title,policy[0].cpd_minutes]);return {id:cert};});
 if(!result)return fail(res,409,'Certificate is not available for this event.');res.json(result);
}));
member.get('/:id/certificate',safe(async(req,res)=>{
 if(!validId(req.params.id))return fail(res,400,'Invalid event.');
 const [r]=await pool.execute(`SELECT c.id,c.member_name AS memberName,c.event_title AS eventTitle,c.cpd_minutes AS minutes,DATE_FORMAT(c.issued_at,'%Y-%m-%dT%H:%i:%sZ') AS issuedAt FROM community_learning_certificates c JOIN community_events e ON e.id=c.event_id JOIN community_event_registrations r ON r.event_id=c.event_id AND r.user_id=c.user_id JOIN community_event_attendance a ON a.event_id=c.event_id AND a.user_id=c.user_id WHERE c.event_id=? AND c.user_id=? AND ${eligible}`,[req.params.id,req.learningMember.id]);
 if(!r.length)return fail(res,404,'Certificate is not available.');res.json(r[0]);
}));
member.post('/:id/feedback',writeGuard,safe(async(req,res)=>{
 const id=req.params.id,rating=req.body?.rating,uid=req.learningMember.id;if(!validId(id)||!Number.isInteger(rating)||rating<1||rating>5)return fail(res,400,'Select a rating from 1 to 5.');
 const ok=await transaction(async c=>{if(!await lockedEligibility(c,id,uid))return false;await c.execute('INSERT INTO community_learning_feedback (event_id,user_id,rating) VALUES (?,?,?) ON DUPLICATE KEY UPDATE rating=VALUES(rating),updated_at=UTC_TIMESTAMP()',[id,uid,rating]);return true;});
 if(!ok)return fail(res,409,'Feedback is available after attended events.');res.json({saved:true});
}));
admin.get('/events',safe(async(req,res)=>{
 const p=pageOf(req.query.page);if(!p)return fail(res,400,'Invalid page.');
 const [rows]=await pool.execute(`SELECT CAST(e.id AS CHAR) AS id,e.title,e.status,COALESCE(l.cpd_minutes,0) AS minutes,COALESCE(l.certificates_enabled,0) AS certificatesEnabled,(SELECT COUNT(*) FROM community_event_registrations r WHERE r.event_id=e.id) AS registered,(SELECT COUNT(*) FROM community_event_registrations r JOIN community_event_attendance a ON a.event_id=r.event_id AND a.user_id=r.user_id WHERE r.event_id=e.id AND a.attendance_status='attended') AS attended,(SELECT COUNT(*) FROM community_learning_feedback f WHERE f.event_id=e.id) AS feedbackCount,(SELECT CASE WHEN COUNT(*)>=5 THEN ROUND(AVG(f.rating),2) ELSE NULL END FROM community_learning_feedback f WHERE f.event_id=e.id) AS averageRating FROM community_events e LEFT JOIN community_learning_policy l ON l.event_id=e.id ORDER BY e.starts_at DESC,e.id DESC LIMIT 50 OFFSET ?`,[(p-1)*50]);
 const [total]=await pool.query('SELECT COUNT(*) AS total FROM community_events');res.json({events:rows,total:Number(total[0].total)});
}));
admin.patch('/events/:id/policy',writeGuard,safe(async(req,res)=>{
 const id=req.params.id,{minutes,certificatesEnabled}=req.body??{};if(!validId(id)||!Number.isInteger(minutes)||minutes<0||minutes>10080||typeof certificatesEnabled!=='boolean')return fail(res,400,'Invalid learning policy (0–10080 minutes).');
 const ok=await transaction(async c=>{const [e]=await c.execute('SELECT id FROM community_events WHERE id=? FOR UPDATE',[id]);if(!e.length)return false;const [old]=await c.execute('SELECT cpd_minutes,certificates_enabled FROM community_learning_policy WHERE event_id=?',[id]);await c.execute('INSERT INTO community_learning_policy (event_id,cpd_minutes,certificates_enabled,updated_by) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE cpd_minutes=VALUES(cpd_minutes),certificates_enabled=VALUES(certificates_enabled),updated_by=VALUES(updated_by),updated_at=UTC_TIMESTAMP()',[id,minutes,certificatesEnabled?1:0,req.admin.id]);await c.execute('INSERT INTO community_learning_policy_audit (event_id,actor_id,previous_minutes,previous_enabled,new_minutes,new_enabled) VALUES (?,?,?,?,?,?)',[id,req.admin.id,old[0]?.cpd_minutes??null,old[0]?.certificates_enabled??null,minutes,certificatesEnabled?1:0]);return true;});if(!ok)return fail(res,404,'Event not found.');res.json({saved:true});
}));
// CSV formula injection protection, quoting and line endings.
const csvCell=v=>{let s=String(v??'');if(/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
admin.get('/events/:id/export',safe(async(req,res)=>{
 const id=req.params.id;if(!validId(id))return fail(res,400,'Invalid event.');const [ev]=await pool.execute('SELECT id FROM community_events WHERE id=?',[id]);if(!ev.length)return fail(res,404,'Event not found.');
 const [r]=await pool.execute(`SELECT CAST(r.user_id AS CHAR) AS memberId,u.full_name AS fullName,r.registered_at AS registeredAt,COALESCE(a.attendance_status,'pending') AS attendance,DATE_FORMAT(a.checked_in_at,'%Y-%m-%dT%H:%i:%sZ') AS checkedInAt FROM community_event_registrations r JOIN users u ON u.id=r.user_id LEFT JOIN community_event_attendance a ON a.event_id=r.event_id AND a.user_id=r.user_id WHERE r.event_id=? ORDER BY r.user_id LIMIT 10001`,[id]);
 if(r.length>10000)return fail(res,413,'Export exceeds 10,000 participants.');const keys=['memberId','fullName','registeredAt','attendance','checkedInAt'];res.set('Content-Disposition',`attachment; filename="datacop-event-${id}-attendance.csv"`);res.type('text/csv').send('\uFEFF'+[keys.map(csvCell).join(','),...r.map(x=>keys.map(k=>csvCell(x[k])).join(','))].join('\r\n')+'\r\n');
}));
module.exports={member,admin,csvCell};
