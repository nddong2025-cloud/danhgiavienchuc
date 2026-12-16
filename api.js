const levels=['Hoàn thành xuất sắc nhiệm vụ','Hoàn thành tốt nhiệm vụ','Hoàn thành nhiệm vụ','Không hoàn thành nhiệm vụ'];
const roleCodes=['GV','GVCN','NV','TT','TP','PHT','HT','ADMIN'];
const member=p=>['GV','GVCN','NV'].includes(p.role), leader=p=>['TT','TP'].includes(p.role);
const route=p=>member(p)?['team','vp','principal']:leader(p)?['vp','principal']:p.role==='PHT'?['principal']:[];
const criteriaKey=p=>p.role==='TT'?(p.team==='Văn phòng'?'TO_TRUONG_VP':'TO_TRUONG'):p.role==='TP'?(p.team==='Văn phòng'?'TO_PHO_VP':'TO_PHO'):({GV:'GIAO_VIEN',GVCN:'GVCN',NV:'NHAN_VIEN',PHT:'PHT'})[p.role];
const criteriaFor=p=>[...criterionGroups.TAT_CA,...(criterionGroups[criteriaKey(p)]||[])];
const sum=a=>a.reduce((x,y)=>x+y,0);
const cleanEmail=s=>String(s||'').trim().toLowerCase();
const validEmail=s=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)&&s.length<=254;
const now=()=>new Date().toISOString();
const displayTime=()=>new Date().toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});
const publicStaff=p=>({id:p.id,name:p.name,role:p.role,team:p.team,campus:p.campus,active:!!p.active});
const asJSON=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
class HttpError extends Error{constructor(status,message){super(message);this.status=status}}
const requireCheck=(b,status,msg)=>{if(!b)throw new HttpError(status,msg)};
function canReview(a,p,f){
 return a.id!==p.id&&a.active&&p.active&&(
  f.status==='team'&&leader(a)&&member(p)&&a.team===p.team||
  f.status==='vp'&&a.role==='PHT'&&a.campus===p.campus&&(member(p)||leader(p))||
  f.status==='principal'&&a.role==='HT'&&route(p).length>0);
}
function inScope(a,p){return a.id===p.id||a.role==='HT'&&p.role!=='ADMIN'||a.role==='PHT'&&a.campus===p.campus&&p.role!=='HT'&&p.role!=='PHT'&&p.role!=='ADMIN'||leader(a)&&member(p)&&a.team===p.team}
function canRead(a,p,f){
 if(a.id===p.id||a.role==='HT'&&p.role!=='ADMIN')return true;
 if(!inScope(a,p))return false;
 if(leader(a))return f.status!=='draft';
 if(a.role==='PHT')return ['vp','principal','done'].includes(f.status)||f.status==='return'&&f.history.some(h=>h.by===a.id);
 return false;
}
function periodValue(s){requireCheck(typeof s==='string'&&/^20\d{2}-(0[1-9]|1[0-2])$/.test(s),400,'Kỳ đánh giá không hợp lệ.');return s}
function validateText(s,label,required=false){requireCheck(typeof s==='string'&&s.length<=20000&&(!required||s.trim().length>0),400,'Vui lòng kiểm tra '+label+'.');return s.trim()}
function validScores(scores,criteria){requireCheck(Array.isArray(scores)&&scores.length===criteria.length&&scores.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=criteria[i][1]),400,'Điểm từng tiêu chí phải là số nguyên trong giới hạn.');return scores}
function validLevel(s){requireCheck(levels.includes(s),400,'Xếp loại không hợp lệ.');return s}
async function ensureSeed(env){
 const db=env.DB;
 if(await db.prepare("SELECT value FROM settings WHERE key='staff_seeded'").first())return;
 const n=Number(env.ROSTER_PART_COUNT||0);requireCheck(Number.isInteger(n)&&n>0&&n<=80,503,'Chưa cấu hình danh sách nhân sự. Liên hệ quản trị viên.');
 let json='';for(let i=1;i<=n;i++){requireCheck(typeof env['ROSTER_PART_'+i]==='string',503,'Thiếu dữ liệu danh sách nhân sự.');json+=env['ROSTER_PART_'+i]}
 const rows=JSON.parse(json);requireCheck(Array.isArray(rows)&&rows.length<=1000,503,'Danh sách nhân sự không hợp lệ.');
 for(let i=0;i<rows.length;i+=50){
   const statements=rows.slice(i,i+50).map(p=>db.prepare('INSERT OR IGNORE INTO staff(id,email,name,role,team,campus,active,issue) VALUES(?,?,?,?,?,?,?,?)').bind(p.id,p.email,p.name,p.role,p.team,p.campus,p.active,p.issue||''));
   if(statements.length)await db.batch(statements);
 }
 await db.prepare("INSERT OR IGNORE INTO settings(key,value) VALUES('staff_seeded','1')").run();
}
async function getHostedActor(request,env){
 const uid=request.headers.get('oai-authenticated-user-id'),email=cleanEmail(request.headers.get('oai-authenticated-user-email'));
 requireCheck(uid&&email,401,'Vui lòng đăng nhập bằng email và mật khẩu đã đăng ký tại nhà trường.');
 await ensureSeed(env);
 const owner=cleanEmail(env.ADMIN_EMAIL)===email;
 let row=await env.DB.prepare('SELECT * FROM staff WHERE identity_id=?').bind(uid).first();
 if(row&&row.email!==email)throw new HttpError(403,'Email tài khoản đã thay đổi. Liên hệ quản trị viên.');
 if(!row){
   row=await env.DB.prepare('SELECT * FROM staff WHERE email=?').bind(email).first();
   if(row&&row.active&&(!row.identity_id||row.identity_id===uid)){
     await env.DB.prepare('UPDATE staff SET identity_id=? WHERE id=? AND identity_id IS NULL').bind(uid,row.id).run();
     row=await env.DB.prepare('SELECT * FROM staff WHERE id=?').bind(row.id).first();
   }
 }
 if(row&&row.active&&row.identity_id===uid&&row.role!=='ADMIN')return {...row,admin:owner};
 if(owner)return {id:'site-owner',name:'Quản trị viên hệ thống',email,role:'ADMIN',team:'Quản trị hệ thống',campus:0,active:1,admin:true};
 throw new HttpError(403,'Tài khoản chưa được cấp quyền hoặc email cần xác minh. Liên hệ quản trị viên nhà trường.');
}
const authCookie='__Host-dgvc';
const encoder=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const randomHex=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(s)));
const timeSec=()=>Math.floor(Date.now()/1000);
function passwordOK(s){return typeof s==='string'&&s.length>=8&&s.length<=128&&encoder.encode(s).length<=512}
function passwordInput(s){return typeof s==='string'&&s.length>0&&s.length<=128&&encoder.encode(s).length<=512}
function secureEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let v=0;for(let i=0;i<a.length;i++)v|=a.charCodeAt(i)^b.charCodeAt(i);return v===0}
async function passwordHash(env,password,salt){
 requireCheck(typeof env.PASSWORD_PEPPER==='string'&&env.PASSWORD_PEPPER.length>=64,503,'Chức năng mật khẩu chưa được cấu hình.');
 const pepper=await crypto.subtle.importKey('raw',encoder.encode(env.PASSWORD_PEPPER),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 let material=await crypto.subtle.sign('HMAC',pepper,encoder.encode(password));
 // Worker PBKDF2 has a per-call iteration limit; use three domain-separated 100k SHA-512 rounds.
 for(let i=0;i<3;i++){const key=await crypto.subtle.importKey('raw',material,'PBKDF2',false,['deriveBits']);material=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-512',salt:encoder.encode('DGVC-v1:'+salt+':'+i),iterations:100000},key,256)}
 return hex(material);
}
function cookieToken(request){const v=(request.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(authCookie+'='))?.slice(authCookie.length+1);return /^[a-f0-9]{64}$/.test(v||'')?v:null}
function cookieResponse(data,token='',maxAge=0){const r=asJSON(data);r.headers.append('Set-Cookie',authCookie+'='+token+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+maxAge);return r}
async function staffByEmail(env,email){const row=await env.DB.prepare('SELECT * FROM staff WHERE email=? AND active=1 AND role<>?').bind(email,'ADMIN').first();if(row)return {...row,admin:email===cleanEmail(env.ADMIN_EMAIL)};if(email&&email===cleanEmail(env.ADMIN_EMAIL))return {id:'site-owner',name:'Quản trị viên hệ thống',email,role:'ADMIN',team:'Quản trị hệ thống',campus:0,active:1,admin:true};return null}
async function credentials(env,id){return env.DB.prepare('SELECT * FROM password_accounts WHERE staff_id=?').bind(id).first()}
async function writePassword(env,a,password,mustChange,oldGeneration=null){
 const salt=randomHex(16),hash=await passwordHash(env,password,salt),generation=randomHex(16),t=timeSec();
 const db=env.DB;
 let result;
 if(oldGeneration===null){result=await db.prepare('INSERT OR IGNORE INTO password_accounts(staff_id,email,salt,hash,generation,must_change,temp_until,updated_at) VALUES(?,?,?,?,?,?,?,?)').bind(a.id,a.email,salt,hash,generation,mustChange?1:0,mustChange?t+7*86400:0,t).run()}
 else{result=await db.prepare('UPDATE password_accounts SET email=?,salt=?,hash=?,generation=?,must_change=?,temp_until=?,updated_at=? WHERE staff_id=? AND generation=?').bind(a.email,salt,hash,generation,mustChange?1:0,mustChange?t+7*86400:0,t,a.id,oldGeneration).run()}
 requireCheck(result.meta.changes===1,409,'Thông tin mật khẩu vừa thay đổi. Vui lòng tải lại và thử lại.');
 // Existing sessions are logically revoked by credential generation, then cleaned up.
 await db.prepare('DELETE FROM password_sessions WHERE staff_id=? AND generation<>?').bind(a.id,generation).run();
 return {generation,must_change:mustChange?1:0};
}
async function newSession(env,a,c){const token=randomHex(32),lifetime=c.must_change?900:12*3600;await env.DB.prepare('INSERT INTO password_sessions(token_hash,staff_id,generation,expires_at) VALUES(?,?,?,?)').bind(await sha(token),a.id,c.generation,timeSec()+lifetime).run();return cookieResponse({ok:true,mustChange:!!c.must_change},token,lifetime)}
async function sessionActor(request,env){
 const token=cookieToken(request);if(!token)return null;
 const s=await env.DB.prepare('SELECT s.staff_id,s.generation,s.expires_at,c.email,c.must_change,c.temp_until FROM password_sessions s JOIN password_accounts c ON c.staff_id=s.staff_id AND c.generation=s.generation WHERE s.token_hash=? AND s.expires_at>?').bind(await sha(token),timeSec()).first();
 if(!s)return null;
 const a=await staffByEmail(env,s.email);if(!a||a.id!==s.staff_id||(s.must_change&&s.temp_until<timeSec()))return null;
 return {...a,authMode:'password',mustChange:!!s.must_change,generation:s.generation};
}
async function rateLimit(env,key,limit){const bucket=Math.floor(timeSec()/900);const row=await env.DB.prepare('INSERT INTO password_attempts(key,bucket,count) VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN bucket=excluded.bucket THEN count+1 ELSE 1 END,bucket=excluded.bucket RETURNING count').bind(await sha(key),bucket).first();requireCheck(row&&row.count<=limit,429,'Quá nhiều lần thử. Vui lòng đợi 15 phút rồi thử lại.')}
async function passwordLogin(request,env,b){
 const email=cleanEmail(b.email),password=b.password;requireCheck(validEmail(email)&&passwordInput(password),400,'Vui lòng nhập email và mật khẩu hợp lệ.');
 await ensureSeed(env);
 await rateLimit(env,'ip:'+String(request.headers.get('CF-Connecting-IP')||'unknown'),250);
 await rateLimit(env,'email:'+email,8);
 const a=await staffByEmail(env,email),c=a?await credentials(env,a.id):null;
 const hash=await passwordHash(env,password,c?.salt||'00000000000000000000000000000000');
 requireCheck(c&&c.email===email&&secureEqual(hash,c.hash)&&(!c.must_change||c.temp_until>=timeSec()),401,'Email hoặc mật khẩu không đúng, chưa được cấp hoặc đã hết hạn.');
 return newSession(env,a,c);
}
async function passwordChange(request,env,b){
 const a=await getActor(request,env,true);requireCheck(passwordOK(b.password),400,'Mật khẩu mới phải có từ 8 đến 128 ký tự. Nên sử dụng mật khẩu khó đoán.');
 const old=await credentials(env,a.id);
 await rateLimit(env,'change:'+a.id,8);
 if(old){if(a.authMode==='password'){requireCheck(a.generation===old.generation&&passwordInput(b.currentPassword)&&secureEqual(await passwordHash(env,b.currentPassword,old.salt),old.hash),401,'Mật khẩu hiện tại không đúng.');requireCheck(b.currentPassword!==b.password,400,'Mật khẩu mới phải khác mật khẩu hiện tại.')}else requireCheck(a.admin,403,'Vui lòng đăng nhập bằng mật khẩu đã cấp.')}
 const c=await writePassword(env,a,b.password,false,old?.generation||null);return newSession(env,a,c);
}
function temporaryPassword(){
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
 let result='';
 // Avoid modulo bias; keep cryptographically random credentials.
 while(result.length<8){for(const b of crypto.getRandomValues(new Uint8Array(16))){if(b<248){result+=alphabet[b%62];if(result.length===8)break}}}
 return result;
}
async function issuePassword(env,a,b){
 requireCheck(a.admin,403,'Chỉ quản trị viên được cấp mật khẩu.');
 const row=await env.DB.prepare('SELECT * FROM staff WHERE id=? AND active=1 AND role<>?').bind(String(b.id||''),'ADMIN').first();
 requireCheck(row&&validEmail(row.email),400,'Tài khoản không hoạt động hoặc chưa có email hợp lệ.');
 requireCheck(!await credentials(env,row.id),409,'Tài khoản đã có mật khẩu. Không ghi đè.');
 const temporary=temporaryPassword();
 await writePassword(env,row,temporary,true);
 return {email:row.email,temporaryPassword:temporary,expiresInDays:7};
}
async function resetPassword(env,a,b){
 requireCheck(a.admin,403,'Chỉ quản trị viên được cấp lại mật khẩu.');
 const row=await env.DB.prepare('SELECT * FROM staff WHERE id=? AND active=1 AND role<>?').bind(String(b.id||''),'ADMIN').first();
 requireCheck(row&&validEmail(row.email),400,'Tài khoản không hoạt động hoặc chưa có email hợp lệ.');
 const old=await credentials(env,row.id),temporary=temporaryPassword();
 await writePassword(env,row,temporary,true,old?.generation||null);
 return {email:row.email,temporaryPassword:temporary,expiresInDays:7};
}
async function getActor(request,env,allowChange=false){
 const session=await sessionActor(request,env);
 if(session){requireCheck(allowChange||!session.mustChange,428,'Vui lòng đổi mật khẩu tạm thời trước khi sử dụng hệ thống.');return session}
 const a=await getHostedActor(request,env);
 const c=await credentials(env,a.id);
 requireCheck(!c||a.admin,401,'Tài khoản này đã có mật khẩu. Vui lòng đăng nhập bằng email và mật khẩu.');
 return {...a,authMode:'chatgpt',mustChange:false};
}
async function requireJSON(request){
 const origin=request.headers.get('Origin');requireCheck(origin===new URL(request.url).origin,403,'Yêu cầu không cùng nguồn.');
 requireCheck((request.headers.get('Content-Type')||'').startsWith('application/json'),415,'Định dạng yêu cầu không hợp lệ.');
 const raw=await request.text();requireCheck(raw.length<=100000,413,'Dữ liệu quá lớn.');try{return JSON.parse(raw)}catch{throw new HttpError(400,'Dữ liệu JSON không hợp lệ.')}
}
async function getForm(db,owner,period){let r=await db.prepare('SELECT * FROM forms WHERE owner=? AND period=?').bind(owner,period).first();if(!r)return null;return {...JSON.parse(r.data),version:r.version}}
function statusWrite(db,f,oldVersion){
 const data={...f};delete data.version;
 return oldVersion===0?db.prepare('INSERT OR IGNORE INTO forms(owner,period,status,version,data,updated_at) VALUES(?,?,?,1,?,?)').bind(f.owner,f.period,f.status,JSON.stringify(data),now()).run():
 db.prepare('UPDATE forms SET status=?,data=?,version=version+1,updated_at=? WHERE owner=? AND period=? AND version=?').bind(f.status,JSON.stringify(data),now(),f.owner,f.period,oldVersion).run()
}
const legacyMarker='legacy_2026_t09_t11_v1';
async function ensureLegacy(env){
 if(!env.LEGACY_PART_COUNT)return;
 const db=env.DB;if(await db.prepare('SELECT value FROM settings WHERE key=?').bind(legacyMarker).first())return;
 const n=Number(env.LEGACY_PART_COUNT),expected=Number(env.LEGACY_EXPECTED);
 requireCheck(Number.isInteger(n)&&n>0&&n<=60&&Number.isInteger(expected)&&expected>0&&expected<=306,503,'Cấu hình dữ liệu lịch sử chưa hợp lệ.');
 const rows=[];for(let i=1;i<=n;i++){const p=JSON.parse(env['LEGACY_PART_'+i]||'null');requireCheck(Array.isArray(p),503,'Thiếu dữ liệu lịch sử.');rows.push(...p)}
 requireCheck(rows.length===expected,503,'Số lượng hồ sơ lịch sử không khớp.');
 const staff=(await db.prepare('SELECT id FROM staff').all()).results,ids=new Set(staff.map(x=>x.id)),keys=new Set(),source=new Set();
 const validScore=s=>s===null||typeof s==='number'&&Number.isFinite(s)&&s>=0&&s<=100;
 for(const r of rows){requireCheck(Array.isArray(r)&&r.length===9,503,'Hồ sơ lịch sử không đúng cấu trúc.');const [owner,period,sourceId,role,ls,sc,finalScore,approved,derived]=r;const key=owner+'|'+period;
 requireCheck(ids.has(owner)&&['2026-09','2026-10','2026-11'].includes(period)&&typeof sourceId==='string'&&sourceId.startsWith('PDG_REAL_')&&sourceId.length<=160&&!keys.has(key)&&!source.has(sourceId)&&['GV','GVCN','NV','TT','TP','PHT'].includes(role)&&Array.isArray(ls)&&ls.length===4&&ls.every(x=>x===null||levels.includes(x))&&levels.includes(ls[3])&&Array.isArray(sc)&&sc.length===4&&sc.every(validScore)&&validScore(finalScore)&&typeof approved==='string'&&approved.length<=150&&Array.isArray(derived)&&derived.length===2&&derived.every(x=>typeof x==='boolean'),503,'Hồ sơ lịch sử cần đối chiếu lại.');keys.add(key);source.add(sourceId)}
 for(let i=0;i<rows.length;i+=40){const batch=rows.slice(i,i+40).map(r=>{const [owner,period,sourceId,role,ls,sc,finalScore,approved,derived]=r;return db.prepare('INSERT OR IGNORE INTO legacy_results(owner,period,source_id,data,imported_at) SELECT ?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM forms WHERE owner=? AND period=?)').bind(owner,period,sourceId,JSON.stringify({role,levels:ls,scores:sc,finalScore,approved,derived}),now(),owner,period)});await db.batch(batch)}
 const count=await db.prepare('SELECT COUNT(*) AS n FROM legacy_results').first();
 await db.prepare('INSERT OR IGNORE INTO settings(key,value) VALUES(?,?)').bind(legacyMarker,JSON.stringify({expected,imported:count.n,at:now()})).run();
}
async function legacyStatus(env,a){requireCheck(a.admin,403,'Chỉ quản trị viên.');await ensureLegacy(env);const rows=(await env.DB.prepare('SELECT period,COUNT(*) AS count FROM legacy_results GROUP BY period ORDER BY period').all()).results;return {periods:rows,total:rows.reduce((s,r)=>s+r.count,0),expected:Number(env.LEGACY_EXPECTED||0),unresolved:2}}
async function state(env,a,period){
 await ensureLegacy(env);
 const all=(await env.DB.prepare('SELECT id,name,role,team,campus,active,archived_at FROM staff').all()).results;
 const map=new Map(all.map(p=>[p.id,p]));
 const rows=(await env.DB.prepare('SELECT owner,version,data FROM forms WHERE period=?').bind(period).all()).results;
 const forms=rows.map(r=>({...JSON.parse(r.data),version:r.version})).filter(f=>map.has(f.owner)&&canRead(a,map.get(f.owner),f));
 const ids=new Set(all.filter(p=>p.active&&inScope(a,p)).map(p=>p.id));
 forms.forEach(f=>{ids.add(f.owner);f.reviews.forEach(r=>ids.add(r.by));f.history.forEach(h=>ids.add(h.by))});
 ids.add(a.id);
 const historical=await env.DB.prepare('SELECT data FROM legacy_results WHERE owner=? AND period=?').bind(a.id,period).first();
 return {historical:historical?JSON.parse(historical.data):null,actor:{...publicStaff(a),admin:!!a.admin,authMode:a.authMode},people:[...all.filter(p=>ids.has(p.id)).map(publicStaff),...(all.some(p=>p.id===a.id)?[]:[publicStaff(a)])],forms};
}
async function reportData(env,a,from,to,adminScope=false){
 if(adminScope){
  requireCheck(a.admin,403,'Chỉ quản trị viên được xem báo cáo toàn trường.');
  a={...a,role:'HT'};
 }
 await ensureLegacy(env);
 const months=reportMonths(from,to);requireCheck(months.length,400,'Chọn khoảng tháng hợp lệ, tối đa 12 tháng.');
 requireCheck(a.role!=='ADMIN',403,'Tài khoản ADMIN thuần không có phạm vi đánh giá.');
 const staff=(await env.DB.prepare('SELECT id,name,role,team,campus,active,archived_at FROM staff').all()).results;
 const scope=new Set(staff.filter(p=>reportIncludes(a,p)).map(p=>p.id));
 const condition=a.role==='HT'?" AND s.role NOT IN ('ADMIN','HT')":a.role==='PHT'?" AND s.campus=? AND s.role IN ('GV','GVCN','NV','TT','TP')":leader(a)?" AND s.team=? AND s.role IN ('GV','GVCN','NV')":' AND s.id=?';
 const args=a.role==='HT'?[from,to]:[from,to,a.role==='PHT'?a.campus:leader(a)?a.team:a.id];
 const raw=(await env.DB.prepare('SELECT f.owner,f.period,f.data FROM forms f JOIN staff s ON s.id=f.owner WHERE f.period>=? AND f.period<=?'+condition).bind(...args).all()).results;
 const forms=raw.filter(r=>scope.has(r.owner)).map(r=>({...JSON.parse(r.data),owner:r.owner,period:r.period}));
 const historical=(await env.DB.prepare('SELECT f.owner,f.period,f.data FROM legacy_results f JOIN staff s ON s.id=f.owner WHERE f.period>=? AND f.period<=?'+condition).bind(...args).all()).results;
 const existing=new Set(forms.map(f=>f.owner+'|'+f.period));for(const r of historical)if(scope.has(r.owner)&&!existing.has(r.owner+'|'+r.period))forms.push({owner:r.owner,period:r.period,legacy:JSON.parse(r.data)});
 const recorded=new Set(forms.map(f=>f.owner));return buildReport(a,staff.filter(p=>!p.archived_at||recorded.has(p.id)),forms,months)
}
async function saveSelf(env,a,b){
 requireCheck(route(a).length>0,403,'Tài khoản này không tự đánh giá.');
 const period=periodValue(b.period);await ensureLegacy(env);requireCheck(!await env.DB.prepare('SELECT 1 FROM legacy_results WHERE owner=? AND period=?').bind(a.id,period).first(),409,'Kỳ này đã có kết quả lịch sử được duyệt; không tạo phiếu mới.');const old=await getForm(env.DB,a.id,period);
 requireCheck(!old||['draft','return'].includes(old.status),409,'Phiếu đã trình, không thể sửa trực tiếp.');
 const expected=old?.version||0;requireCheck(b.version===expected,409,'Phiếu đã thay đổi. Tải lại trước khi lưu.');
 const criteria=old?.criteriaSnapshot||criteriaFor(a);
 requireCheck(sum(criteria.map(r=>r[1]))===100,503,'Chưa có bộ tiêu chí đúng cho vị trí này.');
 const scores=validScores(b.scores,criteria),strength=validateText(b.strength,'ưu điểm',!!b.submit),weakness=validateText(b.weakness,'hạn chế',!!b.submit),selfLevel=validLevel(b.selfLevel);
 if(b.submit){const next=route(a)[0];const all=(await env.DB.prepare('SELECT id,role,team,campus,active FROM staff WHERE active=1').all()).results;requireCheck(all.some(p=>canReview(p,a,{status:next})),409,'Chưa có người đánh giá được phân quyền. Liên hệ quản trị viên.')}
 const f={id:a.id,owner:a.id,period,criteriaKey:old?.criteriaKey||criteriaKey(a),criteriaSnapshot:criteria,scores,strength,weakness,selfLevel,status:b.submit?route(a)[0]:'draft',reviews:[],history:[...(old?.history||[]),{by:a.id,action:b.submit?'Trình phiếu tự đánh giá':'Lưu nháp',at:displayTime()}]};
 const result=await statusWrite(env.DB,f,expected);requireCheck(result.meta.changes===1,409,'Phiếu đã thay đổi. Tải lại và thử lại.');return {ok:true}
}
async function review(env,a,b){
 const period=periodValue(b.period);const p=await env.DB.prepare('SELECT * FROM staff WHERE id=?').bind(String(b.owner||'')).first();
 requireCheck(p,404,'Không tìm thấy phiếu.');
 const f=await getForm(env.DB,p.id,period);requireCheck(f&&canReview(a,p,f),403,'Phiếu không thuộc thẩm quyền hoặc đã được xử lý.');
 requireCheck(f.version===b.version,409,'Phiếu đã thay đổi. Tải lại trước khi xử lý.');
 const comment=validateText(b.comment,'nhận xét hoặc lý do trả lại',true);requireCheck(typeof b.approve==='boolean',400,'Hành động không hợp lệ.');
 if(!b.approve){f.status='return';f.reviews=[];f.history.push({by:a.id,action:'Trả lại phiếu: '+comment,at:displayTime()})}
 else{
   const first=f.reviews.length===0,level=validLevel(b.level);const scores=first?validScores(b.scores,f.criteriaSnapshot):null;
   const steps=route(p),index=steps.indexOf(f.status);requireCheck(index>=0,409,'Trạng thái phiếu không hợp lệ.');
   const next=steps[index+1]||'done';
   if(next!=='done'){const all=(await env.DB.prepare('SELECT id,role,team,campus,active FROM staff WHERE active=1').all()).results;requireCheck(all.some(x=>canReview(x,p,{status:next})),409,'Chưa có người nhận cấp tiếp theo. Liên hệ quản trị viên.')}
   f.reviews.push({stage:f.status,by:a.id,level,comment,...(first?{scores,score:sum(scores)}:{})});f.status=next;f.history.push({by:a.id,action:next==='done'?'Duyệt kết quả cuối cùng':'Đánh giá và chuyển cấp trên',at:displayTime()});
 }
 const result=await statusWrite(env.DB,f,f.version);requireCheck(result.meta.changes===1,409,'Phiếu đã được người khác xử lý. Tải lại.');return {ok:true}
}
async function adminStaff(env,a,b){
 requireCheck(a.admin,403,'Chỉ quản trị viên được quản lý tài khoản.');
 const id=String(b.id||''),old=id?await env.DB.prepare('SELECT * FROM staff WHERE id=?').bind(id).first():null;
 requireCheck(!id||old,404,'Không tìm thấy nhân sự.');
 requireCheck(!old||old.role!=='ADMIN',403,'Không được sửa tài khoản quản trị nguồn.');
 requireCheck(!old||!old.archived_at,409,'Nhân sự đã xóa khỏi danh sách; cần khôi phục trước khi sửa.');
 const name=validateText(b.name,'họ tên',true),email=cleanEmail(b.email),role=String(b.role||''),team=validateText(b.team,'tổ',true),campus=Number(b.campus),active=b.active===true?1:0;
 requireCheck(name.length<=200&&team.length<=150&&roleCodes.includes(role)&&role!=='ADMIN'&&Number.isInteger(campus)&&campus>=0&&campus<=3,400,'Thông tin nhân sự không hợp lệ.');
 requireCheck(!active||validEmail(email),400,'Tài khoản hoạt động phải có email hợp lệ.');requireCheck(!email||validEmail(email),400,'Email không hợp lệ.');
 if(old?.identity_id&&old.email!==email)throw new HttpError(409,'Tài khoản đã gắn đăng nhập. Không tự đổi email; cần xử lý xác minh riêng.');
 if(old&&(old.role!==role||old.team!==team||old.campus!==campus)){const has=await env.DB.prepare('SELECT 1 FROM forms WHERE owner=? LIMIT 1').bind(id).first();requireCheck(!has,409,'Đã có phiếu theo chức vụ cũ. Không đổi vai trò khi chưa xử lý hồ sơ lịch sử.')}
 const duplicate=email?await env.DB.prepare('SELECT id FROM staff WHERE email=? AND id<>?').bind(email,id).first():null;requireCheck(!duplicate,409,'Email đã được gán cho tài khoản khác.');
 const newId=id||('vc-'+crypto.randomUUID());if(old)await env.DB.prepare('UPDATE staff SET email=?,name=?,role=?,team=?,campus=?,active=?,issue=? WHERE id=?').bind(email||null,name,role,team,campus,active,active?'':'Tạm khóa bởi quản trị viên',id).run();else await env.DB.prepare('INSERT INTO staff(id,email,name,role,team,campus,active,issue) VALUES(?,?,?,?,?,?,?,?)').bind(newId,email||null,name,role,team,campus,active,active?'':'Chưa kích hoạt').run();return {ok:true};
}
async function adminArchiveStaff(env,a,b,restore=false){
 requireCheck(a.admin,403,'Chỉ quản trị viên được xóa hoặc khôi phục nhân sự.');
 const p=await env.DB.prepare('SELECT * FROM staff WHERE id=?').bind(String(b.id||'')).first();
 requireCheck(p,404,'Không tìm thấy nhân sự.');
 requireCheck(p.role!=='ADMIN'&&p.id!==a.id&&(!p.email||cleanEmail(p.email)!==cleanEmail(env.ADMIN_EMAIL)),403,'Không được xóa hoặc khôi phục tài khoản ADMIN.');
 if(restore){requireCheck(p.archived_at,409,'Nhân sự chưa bị xóa.');await env.DB.prepare('UPDATE staff SET active=COALESCE(archived_active,0),archived_at=NULL,archived_active=NULL WHERE id=? AND archived_at IS NOT NULL').bind(p.id).run();return {ok:true}}
 requireCheck(!p.archived_at,409,'Nhân sự đã được xóa khỏi danh sách.');
 const pending=await env.DB.prepare("SELECT 1 FROM forms WHERE owner=? AND status<>'done' LIMIT 1").bind(p.id).first();requireCheck(!pending,409,'Nhân sự còn phiếu chưa hoàn tất. Cần hoàn thành quy trình trước khi xóa.');
 const result=await env.DB.prepare("UPDATE staff SET archived_at=?,archived_active=active,active=0 WHERE id=? AND archived_at IS NULL AND NOT EXISTS (SELECT 1 FROM forms WHERE owner=? AND status<>'done')").bind(now(),p.id,p.id).run();requireCheck(result.meta.changes===1,409,'Nhân sự vừa thay đổi hoặc còn phiếu chưa hoàn tất.');
 await env.DB.prepare('DELETE FROM password_sessions WHERE staff_id=?').bind(p.id).run();return {ok:true};
}
async function api(request,env,url){
 try{
 if(request.method==='POST'&&url.pathname==='/api/auth/login')return await passwordLogin(request,env,await requireJSON(request));
 if(request.method==='POST'&&url.pathname==='/api/auth/change')return await passwordChange(request,env,await requireJSON(request));
 if(request.method==='POST'&&url.pathname==='/api/auth/logout'){await requireJSON(request);const token=cookieToken(request);if(token)await env.DB.prepare('DELETE FROM password_sessions WHERE token_hash=?').bind(await sha(token)).run();return cookieResponse({ok:true})}
 const a=await getActor(request,env);
 if(request.method==='POST'&&url.pathname==='/api/admin/archive-staff')return asJSON(await adminArchiveStaff(env,a,await requireJSON(request)));
 if(request.method==='POST'&&url.pathname==='/api/admin/restore-staff')return asJSON(await adminArchiveStaff(env,a,await requireJSON(request),true));
 if(request.method==='POST'&&url.pathname==='/api/admin/issue-password')return asJSON(await issuePassword(env,a,await requireJSON(request)));
 if(request.method==='POST'&&url.pathname==='/api/admin/reset-password')return asJSON(await resetPassword(env,a,await requireJSON(request)));
 if(request.method==='GET'&&url.pathname==='/api/admin/legacy-status')return asJSON(await legacyStatus(env,a));
 if(request.method==='GET'&&url.pathname==='/api/report')return asJSON(await reportData(env,a,url.searchParams.get('from'),url.searchParams.get('to'),url.searchParams.get('scope')==='admin'));
 if(request.method==='GET'&&url.pathname==='/api/state')return asJSON(await state(env,a,periodValue(url.searchParams.get('period'))));
 if(request.method==='GET'&&url.pathname==='/api/admin/staff'){requireCheck(a.admin,403,'Chỉ quản trị viên.');const r=await env.DB.prepare('SELECT s.id,s.email,s.name,s.role,s.team,s.campus,s.active,s.issue,s.identity_id,s.archived_at,CASE WHEN c.staff_id IS NOT NULL AND c.email=s.email THEN 1 ELSE 0 END AS has_password,c.must_change AS password_pending FROM staff s LEFT JOIN password_accounts c ON c.staff_id=s.id ORDER BY s.name').all();return asJSON({staff:r.results.map(p=>({...p,linked:!!p.identity_id,identity_id:undefined}))})}
 if(request.method==='POST'&&url.pathname==='/api/self')return asJSON(await saveSelf(env,a,await requireJSON(request)));
 if(request.method==='POST'&&url.pathname==='/api/review')return asJSON(await review(env,a,await requireJSON(request)));
 if(request.method==='POST'&&url.pathname==='/api/admin/staff')return asJSON(await adminStaff(env,a,await requireJSON(request)));
 throw new HttpError(404,'Không tìm thấy chức năng.');
 }catch(e){if(e instanceof HttpError)return asJSON({error:e.message},e.status);console.error('DGVC request failed',e?.name||'Error');return asJSON({error:'Hệ thống tạm thời chưa xử lý được. Vui lòng thử lại.'},503);}
}
const htmlHeaders={'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'};
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname.startsWith('/api/'))return api(request,env,url);
 if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405});
 if(url.pathname==='/demo'||url.pathname==='/demo/'){
  try{const a=await getActor(request,env);requireCheck(a.admin,403,'Chỉ quản trị viên được kiểm thử.');return new Response(assets.demo,{headers:htmlHeaders})}catch(e){return new Response('Không có quyền truy cập khu vực kiểm thử.',{status:e.status||503,headers:htmlHeaders})}
 }
 if(url.pathname==='/'){try{await ensureLegacy(env)}catch(e){console.error('Legacy import pending:',e?.name||'Error')}return new Response(assets.prod,{headers:htmlHeaders});}
 const map={'/styles.css':['styles','text/css'],'/criteria.js':['criteria','application/javascript'],'/prod.js':['prodjs','application/javascript'],'/app.js':['demojs','application/javascript'],'/report-data.js':['reportdata','application/javascript'],'/report-ui.js':['reportui','application/javascript'],'/report-xlsx.js':['reportxlsx','application/javascript']};
 if(map[url.pathname]){const [key,type]=map[url.pathname];return new Response(assets[key],{headers:{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}})}
 return new Response('Not found',{status:404});
}};
