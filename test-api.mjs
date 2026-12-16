import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
const src=await readFile('dist/server/index.js','utf8');
const worker=(await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))).default;
const sql=await readFile('drizzle/0000_init.sql','utf8'), db=new DatabaseSync(':memory:');
db.exec(sql);db.exec(await readFile('drizzle/0001_password_auth.sql','utf8'));db.exec(await readFile('drizzle/0002_legacy_results.sql','utf8'));db.exec(await readFile('drizzle/0003_staff_archive.sql','utf8'));
const DB={prepare(sql){return {args:[],bind(...args){this.args=args;return this},async first(){return db.prepare(sql).get(...this.args)||null},async all(){return {results:db.prepare(sql).all(...this.args)}},async run(){return {meta:{changes:db.prepare(sql).run(...this.args).changes}}}}},async batch(stmts){db.exec('BEGIN');try{const res=[];for(const s of stmts)res.push(await s.run());db.exec('COMMIT');return res}catch(e){db.exec('ROLLBACK');throw e}}};
const rows=[
 ['gv','GV','Tổ A',1],['cn','GVCN','Tổ A',2],['nv','NV','Văn phòng',1],
 ['tt','TT','Tổ A',1],['tp','TP','Tổ A',2],['ttb','TT','Tổ B',1],['ttvp','TT','Văn phòng',0],['tpvp','TP','Văn phòng',2],
 ['pht1','PHT','Ban giám hiệu',1],['pht2','PHT','Ban giám hiệu',2],['pht0','PHT','Ban giám hiệu',0],['ht','HT','Ban giám hiệu',0],
 ['blocked','GV','Tổ A',1]
].map(([id,role,team,campus])=>({id,email:id+'@example.test',name:id,role,team,campus,active:id==='blocked'?0:1,issue:''}));
const env={DB,PASSWORD_PEPPER:'test-only-'+ 'x'.repeat(64),ADMIN_EMAIL:'owner@example.test',ROSTER_PART_COUNT:'1',ROSTER_PART_1:JSON.stringify(rows)};
const origin='https://school.example.test',period='2026-12',level='Hoàn thành tốt nhiệm vụ';
async function req(id,path,body,custom={}){
 const headers={...(id?{'oai-authenticated-user-id':'identity-'+id,'oai-authenticated-user-email':id+'@example.test'}:{}),...(body!==undefined?{'Content-Type':'application/json','Origin':origin}:{}),...custom};
 const r=await worker.fetch(new Request(origin+path,{method:body===undefined?'GET':'POST',headers,...(body===undefined?{}:{body:JSON.stringify(body)})}),env);let data;try{data=await r.json()}catch{data=null}return [r.status,data,r.headers.get('set-cookie')];
}
async function state(id){const [s,d]=await req(id,'/api/state?period='+period);assert.equal(s,200,JSON.stringify(d));return d}
async function self(id,n){const [s,d]=await req(id,'/api/self',{period,version:0,scores:Array(n).fill(0),strength:'Kiểm thử',weakness:'Kiểm thử',selfLevel:level,submit:true});assert.equal(s,200,JSON.stringify(d));}
async function review(id,owner,version,n,approve=true){return req(id,'/api/review',{owner,period,version,approve,comment:'Kiểm thử',level,scores:n===null?null:Array(n).fill(0)})}
assert.equal((await req(null,'/api/state?period='+period))[0],401);
assert.equal((await req('unknown','/api/state?period='+period))[0],403);
assert.equal((await req('blocked','/api/state?period='+period))[0],403);
assert.equal((await req('gv','/api/admin/staff'))[0],403);
assert.equal((await req('owner','/api/admin/staff'))[0],200);
assert.equal((await req('gv','/demo'))[0],403);
assert.equal((await req('owner','/demo'))[0],200);
assert.equal((await req('gv','/api/state?period='+period,undefined,{'oai-authenticated-user-id':'other-id'}))[0],403);
assert.equal((await req('gv','/api/self',{period}, {'Origin':'https://attacker.test'}))[0],403);
await self('cn',22);
assert.equal((await state('gv')).forms.length,0);
assert.equal((await state('ttb')).forms.length,0);
assert.equal((await state('pht1')).forms.length,0);
assert.equal((await state('pht2')).forms.length,0);
assert.equal((await state('tt')).forms[0].owner,'cn');
assert.equal((await review('ttb','cn',1,22))[0],403);
assert.equal((await review('tt','cn',1,21))[0],400);
assert.equal((await req('tt','/api/review',{owner:'cn',period,version:1,approve:true,comment:'Kiểm thử',level,scores:[1,...Array(21).fill(0)]}))[0],200);
assert.equal((await review('tp','cn',1,22))[0],403);
assert.equal((await state('pht1')).forms.length,0);
assert.equal((await state('pht2')).forms[0].status,'vp');
assert.equal((await req('pht2','/api/review',{owner:'cn',period,version:2,approve:true,comment:'Kiểm thử hàng loạt',level,scores:Array(22).fill(0)}))[0],200);
assert.equal((await review('ht','cn',3,null))[0],200);
const done=(await state('cn')).forms[0];assert.equal(done.status,'done');assert.equal(done.reviews.length,3);assert.equal(done.reviews[0].score,1);assert.equal(done.reviews[1].scores,undefined);assert.equal(done.reviews[2].scores,undefined);
await self('ttvp',12);
assert.equal((await review('pht0','ttvp',1,12))[0],200);
assert.equal((await review('ht','ttvp',2,null))[0],200);
await self('pht1',9);
assert.equal((await review('ht','pht1',1,9))[0],200);
await self('nv',15);
assert.equal((await review('ttvp','nv',1,null,false))[0],200);
assert.equal((await state('nv')).forms[0].status,'return');
assert.equal((await req('nv','/api/self',{period,version:1,scores:Array(15).fill(0),strength:'Test',weakness:'Test',selfLevel:level,submit:true}))[0],409);
assert.equal((await req('nv','/api/self',{period,version:2,scores:Array(15).fill(0),strength:'Test',weakness:'Test',selfLevel:level,submit:true}))[0],200);
console.log('PASS: 401/403 identity, admin/role gates, CSRF, 3 approval paths, criteria validation, cross-campus routing, return/resubmit, concurrency version.');

// Reports: independent periods, complete roster, and role-specific visibility.
const prev='2026-11';
assert.equal((await req('cn','/api/self',{period:prev,version:0,scores:Array(22).fill(0),strength:'Test',weakness:'Test',selfLevel:level,submit:true}))[0],200);
const rr=async id=>{const [status,d]=await req(id,'/api/report?from='+prev+'&to='+period);assert.equal(status,200);return d};
assert.equal((await req(null,'/api/report?from='+prev+'&to='+period))[0],401);
assert.equal((await req('owner','/api/report?from='+prev+'&to='+period))[0],403);
const adminReportPath='/api/report?scope=admin&from='+period+'&to='+period;
assert.equal((await req(null,adminReportPath))[0],401);
for(const id of ['gv','tt','pht1','ht'])assert.equal((await req(id,adminReportPath))[0],403);
const [adminReportStatus,adminReport]=await req('owner',adminReportPath);
assert.equal(adminReportStatus,200);
assert.deepEqual(adminReport.months,[period]);
assert.equal(adminReport.stage,'principal');
assert.ok(adminReport.rows.some(p=>p.id==='cn'&&p.campus===2&&p.months[0].results.principal===level));
assert.ok(adminReport.rows.some(p=>p.id==='blocked'&&!p.active));
assert.ok(!adminReport.rows.some(p=>['HT','ADMIN'].includes(p.role)));
assert.equal((await req('ht','/api/report?from=2025-01&to='+period))[0],400);
let rep=await rr('tt');assert.equal(rep.stage,'team');assert.deepEqual(rep.months,[prev,period]);assert.ok(rep.rows.some(p=>p.id==='gv'&&p.months.every(m=>m.status==='Chưa có phiếu')));let personReport=rep.rows.find(p=>p.id==='cn');assert.equal(personReport.months[0].status,'Chờ đánh giá');assert.equal(personReport.months[1].score,1);assert.equal(personReport.months[1].level,level);assert.ok(!rep.rows.some(p=>p.id==='nv'||p.id==='tt'));
rep=await rr('pht1');assert.equal(rep.stage,'vp');assert.ok(!rep.rows.some(p=>p.id==='cn'||p.id==='pht1'));assert.ok(rep.rows.some(p=>p.id==='tt'));
rep=await rr('pht2');personReport=rep.rows.find(p=>p.id==='cn');assert.equal(personReport.months[0].status,'Chưa đến cấp');assert.equal(personReport.months[0].selfScore,null);assert.equal(personReport.months[0].results.self,'Chưa đến cấp');assert.equal(personReport.months[0].results.team,'Chưa đánh giá');assert.equal(personReport.months[1].level,level);assert.equal(personReport.months[1].score,1);assert.equal(personReport.months[1].results.team,level);assert.equal(personReport.months[1].results.vp,level);assert.equal(personReport.months[1].results.principal,level);
rep=await rr('ht');assert.ok(rep.rows.some(p=>p.id==='pht1'&&p.months[1].level===level&&p.months[1].results.team==='Không áp dụng'&&p.months[1].results.vp==='Không áp dụng'));assert.ok(rep.rows.some(p=>p.id==='blocked'&&!p.active));assert.ok(!rep.rows.some(p=>p.id==='ht'));
rep=await rr('cn');assert.deepEqual(rep.rows.map(p=>p.id),['cn']);assert.equal(rep.rows[0].months[1].level,level);
console.log('PASS: two-month reports, roster completeness, exact role scope and per-level results, unauthorized access, bounded range.');

// Historical source records are imported separately, never overwrite active forms.
const historic=[['cn','2026-11','PDG_REAL_demo_existing','GVCN',[level,level,level,level],[90,90,null,null],90,'2026-12-01',[true,false]],['gv','2026-09','PDG_REAL_demo_1','GV',[level,null,level,level],[90,null,null,null],90,'2026-10-01',[true,false]],['tt','2026-10','PDG_REAL_demo_2','TT',[level,null,level,level],[90,null,91,null],91,'2026-11-01',[true,false]]];
env.LEGACY_PART_COUNT='1';env.LEGACY_EXPECTED='3';env.LEGACY_PART_1=JSON.stringify(historic);
let legacyStatus=(await req('owner','/api/admin/legacy-status'))[1];assert.equal(legacyStatus.total,2);
assert.equal((await req('owner','/api/admin/legacy-status'))[1].total,2);
assert.equal((await req('gv','/api/admin/legacy-status'))[0],403);
let history=(await req('ht','/api/report?from=2026-09&to=2026-12'))[1];
let h=history.rows.find(p=>p.id==='gv').months[0];assert.equal(h.legacy,true);assert.equal(h.results.self,level+' (từ điểm gốc)');assert.equal(h.results.team,'Thiếu dữ liệu nguồn');assert.equal(h.results.principal,level);
h=history.rows.find(p=>p.id==='cn').months[2];assert.equal(h.legacy,undefined);assert.equal(h.status,'Chưa đến cấp');
h=history.rows.find(p=>p.id==='tt').months[1];assert.equal(h.results.team,'Không áp dụng');
const [adminHistoryStatus,adminHistory]=await req('owner','/api/report?scope=admin&from=2026-09&to=2026-09');
assert.equal(adminHistoryStatus,200);
assert.equal(adminHistory.rows.find(p=>p.id==='gv').months[0].results.principal,level);
assert.equal((await req('gv','/api/state?period=2026-09'))[1].historical.finalScore,90);
assert.equal((await req('gv','/api/self',{period:'2026-09',version:0,scores:[],submit:false}))[0],409);
assert.equal((await req('pht2','/api/report?from=2026-09&to=2026-12'))[1].rows.some(p=>p.id==='gv'),false);
console.log('PASS: legacy import idempotent, live record priority, historical lock, missing values and report scope.');

// Password migration and administrator reset use this local in-memory database only.
const password='Dgvc9!Az';
const nextPassword='T3st!Abc';
const cookieHeader=r=>({Cookie:r[2].split(';')[0]});
assert.equal((await req('gv','/api/admin/reset-password',{id:'cn'}))[0],403);
let result=await req('owner','/api/admin/reset-password',{id:'cn'});
assert.equal(result[0],200);let temporary=result[1].temporaryPassword;assert.equal(temporary.length,8);assert.match(temporary,/^[A-Za-z0-9]{8}$/);
assert.equal((await req('cn','/api/state?period='+period))[0],401);
assert.equal((await req(null,'/api/auth/login',{email:'cn@example.test',password:'incorrect'}))[0],401);
result=await req(null,'/api/auth/login',{email:'cn@example.test',password:temporary});
assert.equal(result[0],200);assert.equal(result[1].mustChange,true);assert.match(result[2],/HttpOnly/);
let tempCookie=cookieHeader(result);assert.equal((await req(null,'/api/state?period='+period,undefined,tempCookie))[0],428);
assert.equal((await req(null,'/api/auth/change',{currentPassword:temporary,password:'Abc1234'},tempCookie))[0],400);
result=await req(null,'/api/auth/change',{currentPassword:temporary,password},tempCookie);assert.equal(result[0],200);assert.equal(result[1].mustChange,false);
let currentCookie=cookieHeader(result);
assert.equal((await req(null,'/api/state?period='+period,undefined,tempCookie))[0],401);
result=await req(null,'/api/state?period='+period,undefined,currentCookie);
assert.equal(result[0],200);assert.equal(result[1].actor.id,'cn');assert.equal(result[1].forms[0].status,'done');
assert.equal((await req(null,'/api/admin/staff',undefined,currentCookie))[0],403);
assert.equal((await req(null,'/api/auth/logout',{},currentCookie))[0],200);
assert.equal((await req(null,'/api/state?period='+period,undefined,currentCookie))[0],401);
result=await req(null,'/api/auth/login',{email:'cn@example.test',password});assert.equal(result[0],200);currentCookie=cookieHeader(result);
result=await req('owner','/api/admin/reset-password',{id:'cn'});assert.equal(result[0],200);assert.notEqual(result[1].temporaryPassword,temporary);
assert.equal((await req(null,'/api/state?period='+period,undefined,currentCookie))[0],401);
assert.equal((await req(null,'/api/auth/login',{email:'cn@example.test',password}))[0],401);
assert.equal((await req('gv','/api/auth/change',{password:nextPassword}))[0],200);
assert.equal((await req('gv','/api/state?period='+period))[0],401);
assert.equal((await req(null,'/api/auth/login',{email:'gv@example.test',password:nextPassword}))[0],200);
assert.equal((await req('owner','/api/admin/staff'))[0],200);
assert.equal((await req(null,'/api/auth/login',{email:'gv@example.test',password:nextPassword},{Origin:'https://attacker.test'}))[0],403);
assert.equal((await req(null,'/api/auth/login',{email:'blocked@example.test',password}))[0],401);
assert.equal(db.prepare("SELECT hash FROM password_accounts WHERE staff_id='gv'").get().hash.length,64);
console.log('PASS: password login, one-time temporary password, forced change, legacy migration, session revocation, admin reset and CSRF.');

// First-time bulk provisioning must never overwrite an existing password.
assert.equal((await req('tt','/api/admin/issue-password',{id:'nv'}))[0],403);
let issued=await req('owner','/api/admin/issue-password',{id:'nv'});assert.equal(issued[0],200);assert.match(issued[1].temporaryPassword,/^[A-Za-z0-9]{8}$/);
assert.equal((await req('owner','/api/admin/issue-password',{id:'nv'}))[0],409);
assert.equal((await req('owner','/api/admin/issue-password',{id:'blocked'}))[0],400);
assert.equal((await req('owner','/api/admin/issue-password',{id:'gv'}))[0],409);
assert.equal((await req(null,'/api/auth/login',{email:'nv@example.test',password:issued[1].temporaryPassword}))[0],200);
console.log('PASS: initial password issuance protects existing credentials and excludes inactive users.');

// Archive a personnel record without deleting any history, reject ongoing review and non-admin operations.
assert.equal((await req('tt','/api/admin/archive-staff',{id:'gv'}))[0],403);
assert.equal((await req('owner','/api/admin/archive-staff',{id:'nv'}))[0],409);
let gvLogin=await req(null,'/api/auth/login',{email:'gv@example.test',password:nextPassword});assert.equal(gvLogin[0],200);
const gvSession=cookieHeader(gvLogin);
assert.equal((await req('owner','/api/admin/archive-staff',{id:'gv'}))[0],200);
assert.equal((await req(null,'/api/state?period='+period,undefined,gvSession))[0],401);
assert.equal((await req(null,'/api/auth/login',{email:'gv@example.test',password:nextPassword}))[0],401);
assert.equal((await req('ht','/api/report?from=2026-12&to=2026-12'))[1].rows.some(p=>p.id==='gv'),false);
assert.equal((await req('ht','/api/report?from=2026-09&to=2026-09'))[1].rows.find(p=>p.id==='gv').months[0].results.principal,level);
assert.equal((await req('owner','/api/admin/restore-staff',{id:'gv'}))[0],200);
assert.equal((await req(null,'/api/auth/login',{email:'gv@example.test',password:nextPassword}))[0],200);
console.log('PASS: staff archive permissions, blocking active reviews, session revocation, historical report and restore.');
