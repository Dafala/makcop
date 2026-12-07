const express=require('express');
const {rateLimit}=require('express-rate-limit');
const pool=require('../config/database');
const {hashToken}=require('../services/security');
const member=express.Router(),admin=express.Router();
const validId=id=>typeof id==='string'&&/^[1-9][0-9]{0,19}$/.test(id)&&BigInt(id)<=18446744073709551615n;
member.use(async(req,res,next)=>{try{
 res.setHeader('Cache-Control','no-store, private');
 const token=req.cookies?.datacop_session;
 if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))return res.status(401).json({message:'Authentication required.'});
 const [rows]=await pool.execute(`SELECT CAST(u.id AS CHAR) AS id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>UTC_TIMESTAMP() AND u.status='active' AND u.email_verified_at IS NOT NULL LIMIT 1`,[hashToken(token)]);
 if(!rows.length)return res.status(401).json({message:'Invalid or expired session.'});
 req.pollUserId=rows[0].id;next();
}catch(e){next(e);}});
admin.use((req,res,next)=>{res.setHeader('Cache-Control','no-store, private');if(!req.admin?.id||!req.adminSessionId)return res.status(403).json({message:'Administrator MFA required.'});next();});
function list(isAdmin){return async(req,res,next)=>{try{
 const page=Number(req.query.page??1);if(!Number.isInteger(page)||page<1||page>500)return res.status(400).json({message:'Invalid page.'});
 const [rows]=await pool.execute(`SELECT CAST(id AS CHAR) AS id,question,status,created_at AS createdAt FROM community_polls ${isAdmin?'':"WHERE status IN ('open','closed')"} ORDER BY id DESC LIMIT 21 OFFSET ?`,[(page-1)*20]);
 const polls=rows.slice(0,20);if(!polls.length)return res.json({polls:[],hasMore:false});
 const ids=polls.map(p=>p.id),marks=ids.map(()=>'?').join(',');
 const [options]=await pool.execute(`SELECT CAST(o.poll_id AS CHAR) AS pollId,o.option_no AS number,o.label FROM community_poll_options o WHERE o.poll_id IN (${marks}) ORDER BY o.option_no`,ids);
 const [counts]=await pool.execute(`SELECT CAST(v.poll_id AS CHAR) AS pollId,v.option_no AS number,COUNT(*) AS votes FROM community_poll_votes v JOIN community_polls p ON p.id=v.poll_id WHERE v.poll_id IN (${marks}) ${isAdmin?'':"AND p.status='closed'"} GROUP BY v.poll_id,v.option_no`,ids);
 let own=[];if(!isAdmin){[own]=await pool.execute(`SELECT CAST(poll_id AS CHAR) AS pollId,option_no AS number FROM community_poll_votes WHERE user_id=? AND poll_id IN (${marks})`,[req.pollUserId,...ids]);}
 res.json({polls:polls.map(p=>({...p,selected:isAdmin?null:(own.find(v=>v.pollId===p.id)?.number??null),options:options.filter(o=>o.pollId===p.id).map(o=>({number:o.number,label:o.label,votes:isAdmin||p.status==='closed'?Number(counts.find(c=>c.pollId===p.id&&c.number===o.number)?.votes??0):null}))})),hasMore:rows.length>20&&page<500});
}catch(e){next(e);}};}
member.get('/',list(false));admin.get('/',list(true));
const voteLimit=rateLimit({windowMs:60000,limit:10,keyGenerator:req=>req.pollUserId,standardHeaders:true,legacyHeaders:false});
member.post('/:id/vote',voteLimit,async(req,res,next)=>{let c;try{
 const id=req.params.id,n=req.body?.option;if(!validId(id)||!Number.isInteger(n)||n<1||n>6)return res.status(400).json({message:'Choose a valid option.'});
 c=await pool.getConnection();await c.beginTransaction();
 const [p]=await c.execute('SELECT status FROM community_polls WHERE id=? FOR UPDATE',[id]);
 if(p[0]?.status!=='open'){await c.rollback();return res.status(409).json({message:'Poll is not open.'});}
 const [o]=await c.execute('SELECT option_no FROM community_poll_options WHERE poll_id=? AND option_no=?',[id,n]);
 if(!o.length){await c.rollback();return res.status(400).json({message:'Invalid option.'});}
 await c.execute('INSERT INTO community_poll_votes(poll_id,user_id,option_no) VALUES(?,?,?)',[id,req.pollUserId,n]);await c.commit();res.status(201).json({message:'Vote recorded.'});
}catch(e){if(c)await c.rollback();if(e.code==='ER_DUP_ENTRY')return res.status(409).json({message:'You have already voted.'});next(e);}finally{if(c)c.release();}});
admin.post('/',async(req,res,next)=>{let c;try{
 const q=typeof req.body?.question==='string'?req.body.question.trim():'';
 const raw=req.body?.options;
 if(!q||q.length>250||!Array.isArray(raw)||raw.length<2||raw.length>6||raw.some(v=>typeof v!=='string'||!v.trim()||v.trim().length>150))return res.status(400).json({message:'Enter a question and 2–6 distinct options.'});
 const opts=raw.map(v=>v.trim());if(new Set(opts.map(v=>v.toLowerCase())).size!==opts.length)return res.status(400).json({message:'Options must be distinct.'});
 c=await pool.getConnection();await c.beginTransaction();const [r]=await c.execute('INSERT INTO community_polls(question,created_by) VALUES(?,?)',[q,req.admin.id]);
 const [[id]]=await c.query('SELECT CAST(LAST_INSERT_ID() AS CHAR) AS id');
 for(let j=0;j<opts.length;j++)await c.execute('INSERT INTO community_poll_options(poll_id,option_no,label) VALUES(?,?,?)',[id.id,j+1,opts[j]]);
 await c.commit();res.status(201).json({message:'Draft created.'});
}catch(e){if(c)await c.rollback();next(e);}finally{if(c)c.release();}});
admin.patch('/:id/status',async(req,res,next)=>{try{
 const id=req.params.id,status=req.body?.status;if(!validId(id)||!['open','closed'].includes(status))return res.status(400).json({message:'Invalid status.'});
 const [r]=await pool.execute(status==='open'?"UPDATE community_polls SET status='open',opened_at=UTC_TIMESTAMP() WHERE id=? AND status='draft'":"UPDATE community_polls SET status='closed',closed_at=UTC_TIMESTAMP() WHERE id=? AND status='open'",[id]);
 if(!r.affectedRows)return res.status(409).json({message:'Poll cannot transition to that status.'});res.json({message:'Poll status updated.'});
}catch(e){next(e);}});
module.exports={member,admin};
