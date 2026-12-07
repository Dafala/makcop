'use strict';
const express=require('express');
const pool=require('../config/database');
const config=require('../config/eventAttendanceSchema.json');
const create=function routeFactory(express,pool,config){
  const router=express.Router();
  const q=x=>{if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(x))throw Error('Invalid SQL identifier');return '`'+x+'`';};
  const c=config, att=q('community_event_attendance'), audit=q('community_event_attendance_audit');
  const r=q(c.reg), e=q(c.events), field=(alias,name)=>alias+'.'+q(name);
  const rr=n=>field('r',n), ee=n=>field('e',n), aa=n=>field('a',n);
  const join=c.key.map(k=>aa(k.a)+'='+rr(k.r)).join(' AND ');
  const id=x=>typeof x==='string'&&/^[1-9]\d{0,19}$/.test(x)&&BigInt(x)<=18446744073709551615n;
  const allowed=new Set(['pending','attended','absent','excused']);
  const registrationStatus=c.rs?rr(c.rs):"'registered'";
  const attendance=c.rs?"CASE WHEN "+rr(c.rs)+"=? THEN COALESCE(a.attendance_status,'pending') WHEN "+rr(c.rs)+"=? THEN 'cancelled' ELSE 'ineligible' END":"COALESCE(a.attendance_status,'pending')";
  const statusArgs=c.rs?[c.registered,c.cancelled]:[];
  const checkIn=c.rs?`CASE WHEN ${rr(c.rs)}=? THEN DATE_FORMAT(a.checked_in_at,'%Y-%m-%dT%H:%i:%s.%fZ') ELSE NULL END`:`DATE_FORMAT(a.checked_in_at,'%Y-%m-%dT%H:%i:%s.%fZ')`;
  const bad=(res,status,message)=>res.status(status).json({message});
  // The parent admin router still performs its existing authorization. Explicit
  // MFA binding below also checks the very same authenticated session.
  router.use(async(req,res,next)=>{try{
    const token=req.cookies?.datacop_session;
    if(!req.admin?.id||!req.adminSessionId||typeof token!=='string'||! /^[a-f0-9]{64}$/.test(token))return bad(res,401,'Authentication required.');
    const [rows]=await pool.execute(`SELECT 1 FROM sessions s JOIN users u ON u.id=s.user_id JOIN admin_mfa m ON m.user_id=u.id JOIN admin_mfa_sessions ms ON ms.session_id=s.id WHERE s.id=? AND s.user_id=? AND s.expires_at>UTC_TIMESTAMP() AND u.role='admin' AND u.status='active' AND u.email_verified_at IS NOT NULL AND m.enabled_at IS NOT NULL AND ms.verified_at IS NOT NULL LIMIT 1`,[req.adminSessionId,req.admin.id]);
    if(!rows.length)return bad(res,403,'Verified administrator MFA session required.');
    res.set('Cache-Control','no-store, private');next();
  }catch(err){next(err);}});
  router.get('/events',async(req,res,next)=>{try{
    const page=String(req.query.page??'1');if(!/^[1-9]\d{0,5}$/.test(page))return bad(res,400,'Invalid page.');
    const [rows]=await pool.execute(`SELECT CAST(${ee(c.eid)} AS CHAR) AS id,${ee(c.title)} AS title,${ee(c.es)} AS status FROM ${e} e ORDER BY ${ee(c.eid)} DESC LIMIT 50 OFFSET ?`,[(Number(page)-1)*50]);
    res.json({events:rows,page:Number(page),pageSize:50});
  }catch(err){next(err);}});
  router.get('/events/:eventId/participants',async(req,res,next)=>{try{
    const eventId=req.params.eventId;const page=String(req.query.page??'1');const status=req.query.status??'all';const search=req.query.search??'';
    if(!id(eventId)||! /^[1-9]\d{0,5}$/.test(page)||typeof status!=='string'||!['all','pending','attended','absent','excused','cancelled','ineligible'].includes(status)||typeof search!=='string'||search.length>100)return bad(res,400,'Invalid participant query.');
    const [ev]=await pool.execute(`SELECT CAST(${ee(c.eid)} AS CHAR) AS id,${ee(c.title)} AS title,${ee(c.es)} AS status FROM ${e} e WHERE ${ee(c.eid)}=?`,[eventId]);if(!ev.length)return bad(res,404,'Event not found.');
    const base=`FROM ${r} r LEFT JOIN users u ON u.id=${rr(c.member)} LEFT JOIN ${att} a ON ${join} WHERE ${rr(c.event)}=?`;
    const [counts]=await pool.execute(`SELECT ${attendance} AS status,COUNT(*) AS total ${base} GROUP BY 1`,[...statusArgs,eventId]);
    const summary={registered:0,pending:0,attended:0,absent:0,excused:0,cancelled:0,ineligible:0};
    for(const row of counts){summary[row.status]=Number(row.total);}
    summary.registered=summary.pending+summary.attended+summary.absent+summary.excused;
    summary.totalRegistrations=summary.registered+summary.cancelled+summary.ineligible;
    summary.attendanceRate=summary.registered?Math.round(summary.attended/summary.registered*10000)/100:null;
    const args=[...statusArgs,...(c.rs?[c.registered]:[]),eventId];
    let where=''; if(search.trim()){where+=' AND LOCATE(?,COALESCE(u.full_name,\'\'))>0';args.push(search.trim());}
    const sub=`SELECT CAST(${rr(c.member)} AS CHAR) AS memberId,u.full_name AS fullName,${registrationStatus} AS registrationStatus,${attendance} AS attendanceStatus,${checkIn} AS checkedInAt ${base}${where}`;
    const filtered=`SELECT * FROM (${sub}) participants${status==='all'?'':' WHERE attendanceStatus=?'}`;
    if(status!=='all')args.push(status);
    const [tot]=await pool.execute(`SELECT COUNT(*) AS total FROM (${filtered}) filtered`,args);
    const [rows]=await pool.execute(filtered+' ORDER BY fullName,memberId LIMIT 50 OFFSET ?',[...args,(Number(page)-1)*50]);
    res.json({event:ev[0],summary,participants:rows,page:Number(page),pageSize:50,total:Number(tot[0].total)});
  }catch(err){next(err);}});
  router.patch('/events/:eventId/participants/:memberId',async(req,res,next)=>{
    const {eventId,memberId}=req.params;const status=req.body?.attendanceStatus;
    if(!id(eventId)||!id(memberId)||!allowed.has(status))return bad(res,400,'Invalid event, member or attendance status.');
    // JSON and custom header force a cross-origin preflight; existing server CORS remains in force.
    if(!req.is('application/json')||req.get('X-DataCoP-Attendance')!=='1')return bad(res,415,'Attendance updates require JSON and X-DataCoP-Attendance: 1.');
    const origin=req.get('Origin');
    const origins=['https://datacop.musph.ac.ug'];if(process.env.NODE_ENV!=='production')origins.push('http://localhost:8080','http://127.0.0.1:8080');
    if(origin&&!origins.includes(origin))return bad(res,403,'Origin not permitted.');
    let conn;try{
      conn=await pool.getConnection();await conn.beginTransaction();
      const [ev]=await conn.execute(`SELECT ${q(c.es)} AS status FROM ${e} WHERE ${q(c.eid)}=? FOR UPDATE`,[eventId]);
      if(!ev.length){await conn.rollback();return bad(res,404,'Event not found.');}
      if(ev[0].status===c.eventCancelled){await conn.rollback();return bad(res,409,'Cancelled event.');}
      const [reg]=await conn.execute(`SELECT ${c.rs?q(c.rs):"'registered'"} AS registrationStatus,${c.key.map((k,i)=>`CAST(${q(k.r)} AS CHAR) AS k${i}`).join(',')} FROM ${r} WHERE ${q(c.event)}=? AND ${q(c.member)}=? FOR UPDATE`,[eventId,memberId]);
      if(!reg.length){await conn.rollback();return bad(res,404,'Registration not found.');}
      if(reg.length!==1||reg[0].registrationStatus!==c.registered){await conn.rollback();return bad(res,409,'Registration is not uniquely active.');}
      const keys=c.key.map((k,i)=>reg[0]['k'+i]);
      const condition=c.key.map(k=>q(k.a)+'=?').join(' AND ');
      const [old]=await conn.execute(`SELECT attendance_status AS status,checked_in_at FROM ${att} WHERE ${condition} FOR UPDATE`,keys);
      const previous=old[0]?.status??'pending';
      if(previous!==status){
        if(old.length)await conn.execute(`UPDATE ${att} SET attendance_status=?,checked_in_at=IF(?='attended',UTC_TIMESTAMP(6),NULL) WHERE ${condition}`,[status,status,...keys]);
        else await conn.execute(`INSERT INTO ${att} (${c.key.map(k=>q(k.a)).join(',')},attendance_status,checked_in_at) VALUES (${keys.map(()=>'?').join(',')},?,IF(?='attended',UTC_TIMESTAMP(6),NULL))`,[...keys,status,status]);
        await conn.execute(`INSERT INTO ${audit} (actor_id,event_id,member_id,registration_key,previous_status,new_status,created_at) VALUES (?,?,?,?,?,?,UTC_TIMESTAMP(6))`,[String(req.admin.id),eventId,memberId,JSON.stringify(keys),previous,status]);
      }
      const [result]=await conn.execute(`SELECT attendance_status AS attendanceStatus,DATE_FORMAT(checked_in_at,'%Y-%m-%dT%H:%i:%s.%fZ') AS checkedInAt FROM ${att} WHERE ${condition}`,keys);
      await conn.commit();res.json({memberId,...(result[0]||{attendanceStatus:'pending',checkedInAt:null}),changed:previous!==status});
    }catch(err){if(conn)await conn.rollback().catch(()=>{});next(err);}finally{if(conn)conn.release();}
  });
  return router;
};
module.exports=create(express,pool,config);
