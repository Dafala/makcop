#!/usr/bin/env node
'use strict';
/* DataCoP Step 25.23B: additive attendance migration. No route/auth changes. */
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const TABLE = 'community_event_attendance';
const CANDIDATES = ['community_event_registrations','community_event_participants','event_registrations','event_participants','community_event_registration'];
const ident = name => { if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name)) throw new Error('Unsafe SQL identifier.'); return '`'+name+'`'; };
const intType = t => /^(?:tinyint|smallint|mediumint|int|integer|bigint)(?:\(\d+\))?(?: unsigned)?$/i.test(t);
const normalize = t => String(t).toLowerCase().replace(/\(\d+\)/g,'').replace(/^integer\b/,'int');
function plan(tables, columns, primary, explicit) {
  const candidates = tables.filter(t=>CANDIDATES.includes(t.name));
  const source = explicit ? tables.find(t=>t.name===explicit && CANDIDATES.includes(explicit)) : candidates.length===1 ? candidates[0] : null;
  if (!source) throw new Error('Expected exactly one recognized registration table; found: '+(candidates.map(t=>t.name).join(', ')||'none')+'. Confirm Step 25.22 migration or use --registration-table=NAME for a recognized table.');
  if (String(source.engine).toLowerCase()!=='innodb') throw new Error('Registration table must use InnoDB.');
  const cols = columns.filter(c=>c.table_name===source.name);
  const names = new Set(cols.map(c=>c.name));
  if (![...names].some(n=>/^(event_id|community_event_id)$/.test(n)) || ![...names].some(n=>/^(member_id|user_id|community_member_id|participant_id)$/.test(n))) throw new Error('Registration table does not have recognized event and member reference columns. No changes made.');
  const keys = primary.filter(k=>k.table_name===source.name).sort((a,b)=>a.seq-b.seq).map(k=>cols.find(c=>c.name===k.name));
  if (!keys.length || keys.length>2 || keys.some(k=>!k||!intType(k.type)||k.nullable!=='NO')) throw new Error('Unsupported registration primary key; expected one or two non-null integer columns.');
  if (keys.length===2 && !(keys.some(k=>/^(event_id|community_event_id)$/.test(k.name)) && keys.some(k=>/^(member_id|user_id|community_member_id|participant_id)$/.test(k.name)))) throw new Error('Unsupported composite registration key.');
  const mapping=keys.map(k=>({source:k.name,target:keys.length===1?'registration_id':k.name,type:k.type}));
  const targetCols=mapping.map(k=>ident(k.target)).join(', ');
  const sourceCols=mapping.map(k=>ident(k.source)).join(', ');
  const sql=`CREATE TABLE IF NOT EXISTS ${ident(TABLE)} (\n  ${mapping.map(k=>`${ident(k.target)} ${k.type} NOT NULL`).join(',\n  ')},\n  attendance_status ENUM('pending','attended','absent','excused') NOT NULL DEFAULT 'pending',\n  checked_in_at DATETIME(6) NULL,\n  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),\n  updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),\n  PRIMARY KEY (${targetCols}),\n  INDEX idx_event_attendance_status (attendance_status),\n  CONSTRAINT fk_datacop_attendance_registration FOREIGN KEY (${targetCols}) REFERENCES ${ident(source.name)} (${sourceCols}) ON DELETE CASCADE ON UPDATE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`;
  return {source:source.name,mapping,sql};
}
async function metadata(pool) {
  const [tables]=await pool.query('SELECT TABLE_NAME AS name, ENGINE AS engine FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE()');
  const [columns]=await pool.query('SELECT TABLE_NAME AS table_name, COLUMN_NAME AS name, COLUMN_TYPE AS type, IS_NULLABLE AS nullable FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE()');
  const [primary]=await pool.query("SELECT TABLE_NAME AS table_name, COLUMN_NAME AS name, SEQ_IN_INDEX AS seq FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND INDEX_NAME='PRIMARY'");
  return {tables,columns,primary};
}
async function verify(pool,p) {
  const m=await metadata(pool);
  const t=m.tables.find(t=>t.name===TABLE);
  const cols=m.columns.filter(c=>c.table_name===TABLE);
  const byName=n=>cols.find(c=>c.name===n);
  const pk=m.primary.filter(c=>c.table_name===TABLE).sort((a,b)=>a.seq-b.seq).map(c=>c.name);
  const [fk]=await pool.execute(`SELECT k.COLUMN_NAME AS col, k.REFERENCED_TABLE_NAME AS ref_table, k.REFERENCED_COLUMN_NAME AS ref_col, r.DELETE_RULE AS delete_rule, r.UPDATE_RULE AS update_rule FROM information_schema.KEY_COLUMN_USAGE k JOIN information_schema.REFERENTIAL_CONSTRAINTS r ON r.CONSTRAINT_SCHEMA=k.CONSTRAINT_SCHEMA AND r.CONSTRAINT_NAME=k.CONSTRAINT_NAME AND r.TABLE_NAME=k.TABLE_NAME WHERE k.TABLE_SCHEMA=DATABASE() AND k.TABLE_NAME=? AND k.REFERENCED_TABLE_NAME IS NOT NULL ORDER BY k.ORDINAL_POSITION`,[TABLE]);
  if (!t || String(t.engine).toLowerCase()!=='innodb' || JSON.stringify(pk)!==JSON.stringify(p.mapping.map(k=>k.target)) || p.mapping.some(k=>!byName(k.target)||normalize(byName(k.target).type)!==normalize(k.type)||byName(k.target).nullable!=='NO') || byName('attendance_status')?.type.toLowerCase()!=="enum('pending','attended','absent','excused')" || byName('attendance_status')?.nullable!=='NO' || byName('checked_in_at')?.type.toLowerCase()!=='datetime(6)' || byName('checked_in_at')?.nullable!=='YES' || ['created_at','updated_at'].some(n=>byName(n)?.type.toLowerCase()!=='timestamp(6)'||byName(n)?.nullable!=='NO') || fk.length!==p.mapping.length || p.mapping.some(k=>!fk.some(f=>f.col===k.target&&f.ref_table===p.source&&f.ref_col===k.source&&f.delete_rule==='CASCADE'&&f.update_rule==='CASCADE'))) throw new Error('Existing attendance table does not match the expected schema. No automatic alterations will be attempted.');
}
async function main(){
  const cwd=process.cwd();
  const root=fs.existsSync(path.join(cwd,'server','package.json'))?cwd:path.basename(cwd)==='server'&&fs.existsSync(path.join(cwd,'package.json'))?path.dirname(cwd):null;
  if(!root||!fs.existsSync(path.join(root,'src','App.tsx'))) throw new Error('Run from the DataCoP repository root.');
  const server=path.join(root,'server');
  const localRequire=createRequire(path.join(server,'package.json'));
  process.chdir(server);
  localRequire('dotenv').config({quiet:true,path:path.join(server,'.env')});
  if(process.env.NODE_ENV==='production'||process.env.TRAFFIC_ENVIRONMENT==='production') throw new Error('Production mode detected. Run this migration in the development environment only.');
  const args=process.argv.slice(2);
  if(args.some(a=>a!=='--apply'&&!a.startsWith('--registration-table=')))throw new Error('Supported options: --apply, --registration-table=NAME');
  const explicit=args.find(a=>a.startsWith('--registration-table='))?.split('=')[1];
  const pool=localRequire('./config/database');
  try {
    const m=await metadata(pool);
    const p=plan(m.tables,m.columns,m.primary,explicit);
    console.log('Registration source: '+p.source);
    console.log('Key mapping: '+p.mapping.map(k=>k.source+' -> '+k.target+' ('+k.type+')').join(', '));
    if(m.tables.some(t=>t.name===TABLE)) {await verify(pool,p); console.log('Attendance table already exists and matches the required schema.');}
    else if(args.includes('--apply')) {
      await pool.query(p.sql);
      await verify(pool,p);
      console.log('Attendance table created and verified.');
    } else {console.log(p.sql+';');console.log('Dry run only. Use --apply to install.');return;}
    if(args.includes('--apply')) {
      const dest=path.join(server,'scripts','migrate-event-attendance.cjs');
      fs.mkdirSync(path.dirname(dest),{recursive:true});
      const source=fs.readFileSync(__filename);
      if(fs.existsSync(dest)) {
        if(!fs.readFileSync(dest).equals(source)) {console.log('Existing migration file preserved; downloaded script differs. Review before committing.');process.exitCode=2;return;}
      } else fs.writeFileSync(dest,source,{flag:'wx'});
      console.log('Migration saved: server/scripts/migrate-event-attendance.cjs');
    }
    console.log('No existing registration records were updated.');
    console.log('STEP 25.23B DATABASE READY — secured API and UI remain pending.');
  } finally {await pool.end();process.chdir(cwd);}
}
module.exports={plan};
if(require.main===module) main().catch(e=>{console.error('Migration stopped:',e.code||e.message);process.exitCode=1;});
