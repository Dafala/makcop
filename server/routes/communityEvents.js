const express=require('express');
const {rateLimit}=require('express-rate-limit');
const pool=require('../config/database');
const {hashToken}=require('../services/security');
const member=express.Router(),admin=express.Router();
const validId=id=>typeof id==='string'&&/^[1-9][0-9]{0,19}$/.test(id)&&BigInt(id)<=18446744073709551615n;
member.use(async(req,res,next)=>{try{
 res.setHeader('Cache-Control','no-store, private');const token=req.cookies?.datacop_session;
 if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))return res.status(401).json({message:'Authentication required.'});
 const [rows]=await pool.execute(`SELECT CAST(u.id AS CHAR) AS id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>UTC_TIMESTAMP() AND u.status='active' AND u.email_verified_at IS NOT NULL LIMIT 1`,[hashToken(token)]);
 if(!rows.length)return res.status(401).json({message:'Invalid or expired session.'});req.eventUserId=rows[0].id;next();
}catch(e){next(e);}});
admin.use((req,res,next)=>{res.setHeader('Cache-Control','no-store, private');if(!req.admin?.id||!req.adminSessionId)return res.status(403).json({message:'Administrator MFA required.'});next();});
function list(isAdmin){return async(req,res,next)=>{try{
 const page=Number(req.query.page??1);if(!Number.isInteger(page)||page<1||page>500)return res.status(400).json({message:'Invalid page.'});
 const params=isAdmin?[]:[req.eventUserId];
 const own=isAdmin?'0':'EXISTS(SELECT 1 FROM community_event_registrations own WHERE own.event_id=e.id AND own.user_id=?)';
 const [rows]=await pool.execute(`SELECT CAST(e.id AS CHAR) AS id,e.title,e.description,e.venue,e.capacity,e.status,e.join_url AS joinUrl,
 DATE_FORMAT(e.starts_at,'%Y-%m-%dT%H:%i:%sZ') AS startsAt,DATE_FORMAT(e.ends_at,'%Y-%m-%dT%H:%i:%sZ') AS endsAt,
 (e.starts_at>UTC_TIMESTAMP()) AS registrationOpen,(SELECT COUNT(*) FROM community_event_registrations r WHERE r.event_id=e.id) AS registeredCount,
 ${own} AS registered FROM community_events e ${isAdmin?'':"WHERE e.status IN ('published','cancelled')"}
 ORDER BY (e.ends_at>=UTC_TIMESTAMP()) DESC, CASE WHEN e.ends_at>=UTC_TIMESTAMP() THEN e.starts_at END ASC,e.starts_at DESC,e.id DESC LIMIT 21 OFFSET ?`,[...params,(page-1)*20]);
 res.json({events:rows.slice(0,20).map(e=>({...e,registered:!!e.registered,registrationOpen:!!e.registrationOpen&&e.status==='published',registeredCount:Number(e.registeredCount),joinUrl:isAdmin||(e.registered&&e.status==='published')?e.joinUrl:null})),hasMore:rows.length>20&&page<500});
}catch(e){next(e);}};}
member.get('/',list(false));admin.get('/',list(true));
const registrationLimit=rateLimit({windowMs:60000,limit:12,keyGenerator:req=>req.eventUserId,standardHeaders:true,legacyHeaders:false});
member.post('/:id/registration',registrationLimit,async(req,res,next)=>{let c;try{
 const id=req.params.id;if(!validId(id))return res.status(400).json({message:'Invalid event.'});
 c=await pool.getConnection();await c.beginTransaction();
 const [events]=await c.execute('SELECT status,capacity,(starts_at>UTC_TIMESTAMP()) AS registrationOpen FROM community_events WHERE id=? FOR UPDATE',[id]);
 const e=events[0];if(!e||e.status!=='published'||!e.registrationOpen){await c.rollback();return res.status(409).json({message:'Registration is closed.'});}
 const [own]=await c.execute('SELECT user_id FROM community_event_registrations WHERE event_id=? AND user_id=?',[id,req.eventUserId]);
 if(own.length){await c.rollback();return res.json({message:'Already registered.'});}
 const [[count]]=await c.execute('SELECT COUNT(*) AS total FROM community_event_registrations WHERE event_id=?',[id]);
 if(e.capacity!==null&&Number(count.total)>=Number(e.capacity)){await c.rollback();return res.status(409).json({message:'Event is full.'});}
 await c.execute('INSERT INTO community_event_registrations(event_id,user_id) VALUES(?,?)',[id,req.eventUserId]);await c.commit();res.status(201).json({message:'Registration confirmed.'});
}catch(e){if(c)await c.rollback();next(e);}finally{if(c)c.release();}});
member.delete('/:id/registration',registrationLimit,async(req,res,next)=>{let c;try{
 const id=req.params.id;if(!validId(id))return res.status(400).json({message:'Invalid event.'});
 c=await pool.getConnection();await c.beginTransaction();const [events]=await c.execute('SELECT status,(starts_at>UTC_TIMESTAMP()) AS registrationOpen FROM community_events WHERE id=? FOR UPDATE',[id]);
 if(events[0]?.status!=='published'||!events[0].registrationOpen){await c.rollback();return res.status(409).json({message:'Cancellation is closed.'});}
 await c.execute('DELETE FROM community_event_registrations WHERE event_id=? AND user_id=?',[id,req.eventUserId]);await c.commit();res.json({message:'Registration cancelled.'});
}catch(e){if(c)await c.rollback();next(e);}finally{if(c)c.release();}});
function parseTime(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(v))return null;const d=new Date(v);return Number.isFinite(d.getTime())&&d.toISOString()===v?d:null;}
function text(v,max){return typeof v==='string'&&v.trim()&&v.trim().length<=max?v.trim():null;}
admin.post('/',async(req,res,next)=>{try{
 const b=req.body||{},title=text(b.title,200),description=text(b.description,4000),venue=text(b.venue,200),start=parseTime(b.startsAt),end=parseTime(b.endsAt);
 const capacity=b.capacity===null?null:b.capacity;
 if(!title||!description||!venue||!start||!end||start.getTime()<=Date.now()||end<=start|| (capacity!==null&&(!Number.isInteger(capacity)||capacity<1||capacity>100000)))return res.status(400).json({message:'Enter valid details, future start/end times and capacity.'});
 let url=null;if(b.joinUrl){try{if(typeof b.joinUrl!=='string'||b.joinUrl.length>1024)throw Error();const u=new URL(b.joinUrl);if(u.protocol!=='https:'||u.username||u.password||u.href.length>1024)throw Error();url=u.href;}catch{return res.status(400).json({message:'Use a valid HTTPS event link.'});}}
 const sqlTime=d=>d.toISOString().slice(0,19).replace('T',' ');
 await pool.execute('INSERT INTO community_events(title,description,venue,starts_at,ends_at,join_url,capacity,created_by) VALUES(?,?,?,?,?,?,?,?)',[title,description,venue,sqlTime(start),sqlTime(end),url,capacity,req.admin.id]);res.status(201).json({message:'Event draft created.'});
}catch(e){next(e);}});
admin.patch('/:id/status',async(req,res,next)=>{try{
 const id=req.params.id,status=req.body?.status;if(!validId(id)||!['published','cancelled'].includes(status))return res.status(400).json({message:'Invalid event status.'});
 const [r]=await pool.execute(status==='published'?"UPDATE community_events SET status='published' WHERE id=? AND status='draft' AND starts_at>UTC_TIMESTAMP()":"UPDATE community_events SET status='cancelled' WHERE id=? AND status='published' AND starts_at>UTC_TIMESTAMP()",[id]);
 if(!r.affectedRows)return res.status(409).json({message:'Event cannot transition to that status.'});res.json({message:'Event status updated.'});
}catch(e){next(e);}});
module.exports={member,admin};
