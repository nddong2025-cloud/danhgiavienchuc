"use strict";
const campuses=['Điểm trường chính','Phân hiệu Long Sơn','Phân hiệu Cao Dương','Phân hiệu Tân Thành'];
const roles={GV:'Giáo viên',GVCN:'Giáo viên chủ nhiệm',NV:'Nhân viên',TT:'Tổ trưởng',TP:'Tổ phó',PHT:'Phó hiệu trưởng',HT:'Hiệu trưởng',ADMIN:'Quản trị viên'};
let people=[],serverForms=[],staffAdmin=[],loading=false,historicalResult=null,legacyInfo=null;
const statuses={draft:'Bản nháp',team:'Chờ tổ đánh giá',vp:'Chờ PHT đánh giá',principal:'Chờ HT đánh giá',done:'Đã hoàn thành',return:'Đã trả lại'};
const levels=['Hoàn thành xuất sắc nhiệm vụ','Hoàn thành tốt nhiệm vụ','Hoàn thành nhiệm vụ','Không hoàn thành nhiệm vụ'];
const legacyCriteria=[['Phẩm chất chính trị, đạo đức, lối sống',10],['Ý thức tổ chức kỷ luật',10],['Tác phong, tinh thần trách nhiệm',10],['Kết quả thực hiện nhiệm vụ được giao',45],['Chất lượng, tiến độ và hiệu quả công việc',15],['Phối hợp, đổi mới và phát triển chuyên môn',10]];
const $=id=>document.getElementById(id), E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const person=id=>people.find(p=>p.id===id), member=p=>['GV','GVCN','NV'].includes(p.role), leader=p=>['TT','TP'].includes(p.role), route=p=>member(p)?['team','vp','principal']:leader(p)?['vp','principal']:p.role==='PHT'?['principal']:[];
const sum=a=>a.reduce((x,y)=>x+Number(y),0), scoreFor=f=>f.reviews.find(r=>r.scores)?.score??sum(f.scores);
const currentMonth=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit'}).format(new Date());let period=currentMonth,actor=null,view='home',search='',campusFilter='all',statusFilter='all';
async function request(path,body){const r=await fetch(path,{method:body===undefined?'GET':'POST',headers:body===undefined?{}:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)}),credentials:'same-origin',cache:'no-store'});let data;try{data=await r.json()}catch{throw Error('Máy chủ chưa sẵn sàng. Vui lòng thử lại.')}if(!r.ok){const e=Error(data.error||'Không thể xử lý yêu cầu.');e.status=r.status;throw e}return data}
async function loadState(){const d=await request('/api/state?period='+encodeURIComponent(period));actor=d.actor;people=d.people;serverForms=d.forms;historicalResult=d.historical||null;$('actorName').textContent=actor.name+' · '+roles[actor.role];$('avatar').textContent=actor.role;return d}
async function reloadData(){if(loading)return;loading=true;try{await loadState();if(view==='admin')await loadStaff();render();}catch(e){if([401,403,428].includes(e.status)){closeModal();showBlocked(e)}else notify(e.message)}finally{loading=false}}
function showBlocked(err){adminReportResult=null;adminReportTicket++;adminReportCampus='all';selectedStaff.clear();Object.assign(staffDirectory,{group:'all',status:'all',query:''});historicalResult=null;legacyInfo=null;reportResult=null;reportTicket++;reportOwner='';actor=null;people=[];serverForms=[];staffAdmin=[];$('nav').innerHTML='';$('actorName').textContent='Chưa đăng nhập';$('avatar').textContent='';document.body.classList.add('auth-gate');if(err.status===428){showPasswordGate(true);return}$('app').innerHTML='<div class="card auth-card"><div class="eyebrow">Trường THCS Cao Dương</div><h1>Đăng nhập hệ thống</h1><p class="sub">Sử dụng email và mật khẩu của nhà trường.</p><form id="loginForm" class="auth-form"><div class="field"><label for="loginEmail">Email đăng nhập</label><input id="loginEmail" type="email" autocomplete="username" required placeholder="Email đã đăng ký"></div><div class="field"><label for="loginPassword">Mật khẩu</label><input id="loginPassword" type="password" autocomplete="current-password" required maxlength="128"></div><p id="authError" class="form-error" role="alert" hidden></p><button class="button" type="submit" id="loginSubmit">Đăng nhập</button></form><p class="sub">Quên mật khẩu hoặc chưa được cấp? Liên hệ ADMIN để được cấp lại. Nếu chưa tạo mật khẩu, có thể sử dụng tài khoản ChatGPT đã xác minh để tạo mật khẩu lần đầu.</p><a class="button secondary" href="/signin-with-chatgpt?return_to=/" target="_top">Xác minh qua ChatGPT (lần đầu / ADMIN)</a></div>';$('loginForm').onsubmit=async ev=>{ev.preventDefault();if(loading)return;loading=true;$('loginSubmit').disabled=true;try{const r=await request('/api/auth/login',{email:$('loginEmail').value,password:$('loginPassword').value});$('loginPassword').value='';if(r.mustChange){showPasswordGate(true);return}await enterAuthenticated()}catch(e){const el=$('authError');if(el){el.hidden=false;el.textContent=e.message}}finally{loading=false;if($('loginSubmit'))$('loginSubmit').disabled=false}}}
async function enterAuthenticated(){await loadState();document.body.classList.remove('auth-gate');view=actor.role==='ADMIN'?'admin':'home';if(view==='admin')await loadStaff();render()}
function passwordFields(requireCurrent){return '<form id="passwordForm" class="auth-form">'+(requireCurrent?'<div class="field"><label for="oldPassword">Mật khẩu hiện tại / mật khẩu tạm thời</label><input id="oldPassword" type="password" autocomplete="current-password" maxlength="128" required></div>':'')+'<div class="field"><label for="newPassword">Mật khẩu mới (ít nhất 8 ký tự)</label><input id="newPassword" type="password" autocomplete="new-password" minlength="8" maxlength="128" required></div><div class="field"><label for="confirmPassword">Nhập lại mật khẩu mới</label><input id="confirmPassword" type="password" autocomplete="new-password" minlength="8" maxlength="128" required></div><p id="authError" class="form-error" role="alert" hidden></p><button id="passwordSubmit" class="button" type="submit">Lưu mật khẩu mới</button></form>'}
function showPasswordGate(temporary){document.body.classList.add('auth-gate');$('app').innerHTML='<div class="card auth-card"><div class="eyebrow">Bảo mật tài khoản</div><h1>Đổi mật khẩu bắt buộc</h1><p class="sub">Mật khẩu tạm thời chỉ dùng để kích hoạt tài khoản. Đổi mật khẩu mới để đánh giá viên chức.</p>'+passwordFields(true)+'<button class="button secondary" onclick="logoutAccount()">Đăng xuất</button></div>';bindPasswordForm(false)}
function openPasswordChange(){if(!actor)return;modal('Tạo / đổi mật khẩu','<p class="sub">Mật khẩu mới tối thiểu 8 ký tự. Không chia sẻ mật khẩu của bạn. Các phiên đăng nhập cũ sẽ hết hiệu lực.</p>'+passwordFields(actor.authMode==='password'));bindPasswordForm(true)}
function bindPasswordForm(inModal){$('passwordForm').onsubmit=async ev=>{ev.preventDefault();if(loading)return;const pw=$('newPassword').value,err=$('authError');if(pw!==$('confirmPassword').value){err.hidden=false;err.textContent='Hai mật khẩu mới không khớp.';return}loading=true;$('passwordSubmit').disabled=true;try{await request('/api/auth/change',{currentPassword:$('oldPassword')?.value||'',password:pw});$('newPassword').value='';$('confirmPassword').value='';if($('oldPassword'))$('oldPassword').value='';if(inModal)closeModal();await enterAuthenticated();notify('Đã lưu mật khẩu mới.')}catch(e){const el=$('authError');if(el){el.hidden=false;el.textContent=e.message}}finally{loading=false;if($('passwordSubmit'))$('passwordSubmit').disabled=false}}}
async function logoutAccount(){if(loading)return;loading=true;try{await request('/api/auth/logout',{});window.location.href='/signout-with-chatgpt?return_to=/'}catch(e){notify(e.message)}finally{loading=false}}
const criteriaNames={GIAO_VIEN:'Giáo viên',GVCN:'Giáo viên chủ nhiệm',NHAN_VIEN:'Nhân viên',TO_TRUONG:'Tổ trưởng chuyên môn',TO_PHO:'Tổ phó chuyên môn',TO_TRUONG_VP:'Tổ trưởng văn phòng',TO_PHO_VP:'Tổ phó văn phòng',PHT:'Phó hiệu trưởng'};
function criteriaKey(p){return p.role==='TT'?(p.team==='Văn phòng'?'TO_TRUONG_VP':'TO_TRUONG'):p.role==='TP'?(p.team==='Văn phòng'?'TO_PHO_VP':'TO_PHO'):({GV:'GIAO_VIEN',GVCN:'GVCN',NV:'NHAN_VIEN',PHT:'PHT'})[p.role]}
function newCriteria(p){return [...criterionGroups.TAT_CA,...(criterionGroups[criteriaKey(p)]||[])].map(r=>[...r])}
function criteriaFor(f,p){return f?(Array.isArray(f.criteriaSnapshot)?f.criteriaSnapshot:legacyCriteria):newCriteria(p)}
function templateName(f,p){return f&&!f.criteriaSnapshot?'Mẫu minh họa cũ':criteriaNames[f?.criteriaKey||criteriaKey(p)]||roles[p.role]}
function criteriaIntro(f,p){return '<div class="criteria-intro"><strong>Bộ tiêu chí: '+E(templateName(f,p))+'</strong><p class="sub">'+(f&&!f.criteriaSnapshot?'Phiếu đã lưu theo mẫu cũ; giữ nguyên điểm và dữ liệu. Tạo phiếu ở kỳ chưa có đánh giá để sử dụng bộ tiêu chí mới.':'30 điểm tiêu chí chung + 70 điểm nhiệm vụ theo vị trí việc làm.')+'</p></div>'}
function sectionRow(row,index,cols){return row[5]&& (index===0||index===5)?'<tr class="criteria-section"><th colspan="'+cols+'">'+(row[5]==='common'?'A. TIÊU CHÍ CHUNG – 30 ĐIỂM':'B. NHIỆM VỤ THEO VỊ TRÍ VIỆC LÀM – 70 ĐIỂM')+'</th></tr>':''}
function labelCell(row){return E(row[0])+(row[3]&&row[5]==='job'?'<small class="criterion-category">'+E(row[3])+'</small>':'')+(row[4]?'<small class="criterion-hint"><b>Minh chứng gợi ý:</b> '+E(row[4])+'</small>':'')}
let activeCriteria=legacyCriteria;
const now=()=>new Date().toLocaleString('vi-VN');
function all(){return serverForms}
function mine(){return all().find(f=>f.owner===actor.id)}
function canReview(f){const p=person(f.owner);if(!p||p.id===actor.id||!p.active||!actor.active)return false;return f.status==='team'&&leader(actor)&&member(p)&&actor.team===p.team||f.status==='vp'&&actor.role==='PHT'&&actor.campus===p.campus&&(member(p)||leader(p))||f.status==='principal'&&actor.role==='HT'}
function visibility(f){const p=person(f.owner);if(!p)return false;return p.id===actor.id||actor.role==='HT'||actor.role==='PHT'&&p.campus===actor.campus&&p.role!=='HT'&&p.role!=='PHT'||leader(actor)&&member(p)&&p.team===actor.team}
function scopedPeople(){return people.filter(p=>p.active&&p.role!=='HT'&&p.role!=='ADMIN'&&(actor.role==='HT'||p.id===actor.id||actor.role==='PHT'&&p.campus===actor.campus&&p.role!=='PHT'||leader(actor)&&member(p)&&p.team===actor.team))}
function visible(){return all().filter(visibility)}
function notify(msg){const inline=$('formError');if($('dialog')?.open&&inline){inline.textContent=msg;inline.hidden=false;inline.scrollIntoView({block:'nearest'});return}$('toast').textContent=msg;$('toast').style.display='block';clearTimeout(notify.t);notify.t=setTimeout(()=>$('toast').style.display='none',3500)}
const badge=s=>'<span class="badge '+s+'">'+statuses[s]+'</span>';
const navItems=[['home','▦','Tổng quan'],['self','▤','Phiếu tự đánh giá'],['inbox','✓','Phiếu chờ đánh giá'],['records','▱','Danh sách phiếu'],['summary','▥','Tổng hợp kết quả'],['staff','♙','Danh sách nhân sự'],['guide','ⓘ','Quy trình & hướng dẫn']];
async function go(v){if(v!==view)selectedStaff.clear();view=v;search='';campusFilter='all';statusFilter='all';document.body.classList.remove('menu-open');if(v==='admin')await loadStaff();render()}
function renderNav(){const n=all().filter(canReview).length;const items=actor.role==='ADMIN'?[]:navItems.filter(([v])=>v!=='self'||actor.role!=='HT').filter(([v])=>v!=='inbox'||!member(actor));if(actor.admin)items.push(['admin','⚙','Quản trị nhân sự'],['adminReport','▥','Báo cáo tháng (ADMIN)']);$('nav').innerHTML=items.map(([v,icon,label])=>'<button class="nav-btn '+(v===view?'active':'')+'" data-nav="'+v+'"><span class="nav-icon">'+icon+'</span>'+label+(v==='inbox'&&n?'<span class="nav-count">'+n+'</span>':'')+'</button>').join('')+(actor.admin?'<a class="nav-btn" href="/demo" target="_blank" rel="noopener"><span class="nav-icon">⚗</span> Kiểm thử</a>':'');document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));$('nav').insertAdjacentHTML('beforeend','<button class="nav-btn" onclick="openPasswordChange()"><span class="nav-icon">⚿</span> Tạo / đổi mật khẩu</button>')}
function heading(eyebrow,title,sub,action=''){return '<div class="page-heading"><div><div class="eyebrow">'+eyebrow+'</div><h1>'+title+'</h1><p class="sub">'+sub+'</p></div>'+action+'</div>'}
function button(label,action,cls=''){return '<button class="button '+cls+'" onclick="'+action+'">'+label+'</button>'}
function table(fs,bulk=false){if(!fs.length)return '<div class="empty">Không có phiếu phù hợp.</div>';return '<div class="table-wrap"><table class="table"><thead><tr>'+(bulk?'<th class="bulk-check"><input type="checkbox" id="bulkAll" aria-label="Chọn tất cả phiếu đang hiển thị" onchange="selectAllBulk(this.checked)"></th>':'')+'<th>Viên chức</th><th>Phân hiệu / điểm trường</th><th>Điểm tự đánh giá</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>'+fs.map(f=>{const p=person(f.owner);return '<tr>'+(bulk?'<td class="bulk-check"><input type="checkbox" class="bulk-option" value="'+E(f.id)+'" aria-label="Chọn '+E(p.name)+'" onchange="updateBulkSelection()"></td>':'')+'<td><strong>'+E(p.name)+'</strong><small>'+roles[p.role]+' · '+E(p.team)+'</small></td><td>'+campuses[p.campus]+'</td><td><strong>'+sum(f.scores)+'</strong>/100</td><td>'+badge(f.status)+'</td><td><button class="link" onclick="openRecord(\''+f.id+'\')">'+(canReview(f)?'Đánh giá':f.owner===actor.id&&['draft','return'].includes(f.status)?'Tiếp tục':'Xem chi tiết')+'</button></td></tr>'}).join('')+'</tbody></table></div>'}
function flows(){return [['Giáo viên / GVCN / Nhân viên','Tự đánh giá','Tổ trưởng / Tổ phó','PHT phụ trách','Hiệu trưởng'],['Tổ trưởng / Tổ phó','Tự đánh giá','PHT phụ trách','Hiệu trưởng'],['Phó hiệu trưởng','Tự đánh giá','Hiệu trưởng']].map(arr=>'<div class="flow"><div class="flow-label">'+arr[0]+'</div>'+arr.slice(1).map((s,i)=> (i?'<span class="arrow">›</span>':'')+'<span class="step '+(i===arr.length-2?'final':'')+'">'+s+'</span>').join('')+'</div>').join('')}
function metric(label,num,small,icon){return '<div class="metric"><div class="metric-head">'+label+'<span class="metric-icon">'+icon+'</span></div><div class="number">'+num+'</div><small>'+small+'</small></div>'}
function home(){const fs=visible(),ps=scopedPeople(),done=fs.filter(f=>f.status==='done').length,queue=all().filter(canReview);return heading('Tổng quan kỳ đánh giá','Xin chào, '+E(actor.name)+'!',roles[actor.role]+' · '+(actor.role==='HT'?'Toàn trường':campuses[actor.campus]),actor.role!=='HT'?button('＋ Phiếu của tôi',"go('self')"):button('Xem phiếu chờ duyệt',"go('inbox')"))+'<div class="notice"><span>ⓘ</span><div><strong>Hệ thống đánh giá trực tuyến</strong> · Dữ liệu phiếu được lưu tập trung. Chỉ thực hiện nhiệm vụ theo quyền của tài khoản đang đăng nhập.</div></div><div class="metrics">'+metric('Nhân sự thuộc phạm vi',ps.length,'Người cần đánh giá','♙')+metric('Phiếu đã trình',fs.filter(f=>!['draft','return'].includes(f.status)).length,'Trong kỳ đang chọn','▤')+metric('Chờ bạn đánh giá',queue.length,'Cần xử lý','◷')+metric('Đã hoàn thành',done,ps.length?Math.round(done/ps.length*100)+'% nhân sự':'0%','✓')+'</div><div class="two"><div class="card"><div class="card-header"><h2>Quy trình đánh giá</h2><span class="tag">3 luồng</span></div>'+flows()+'</div><div class="card"><div class="card-header"><h2>Tiến độ theo phân hiệu</h2><span class="sub">Đã hoàn thành</span></div>'+campuses.map((c,i)=>{const total=ps.filter(p=>p.campus===i).length,num=fs.filter(f=>f.status==='done'&&person(f.owner).campus===i).length;return '<div class="bar-row"><div class="bar-label"><span>'+c+'</span><strong>'+num+'/'+total+'</strong></div><div class="bar"><i style="width:'+(total?100*num/total:0)+'%"></i></div></div>'}).join('')+'</div></div><div class="card"><div class="card-header"><h2>'+(member(actor)?'Phiếu của tôi':'Phiếu cần xử lý')+'</h2>'+button('Xem tất cả',"go('records')",'secondary')+'</div>'+table(member(actor)?fs:queue)+'</div>'}
function listPage(inbox=false){let fs=inbox?all().filter(canReview):visible();return heading('Quản lý phiếu',inbox?'Phiếu chờ đánh giá':'Danh sách phiếu',inbox?'Chỉ hiển thị phiếu đúng thẩm quyền của tài khoản đang chọn.':'Tra cứu phiếu trong phạm vi quản lý.')+'<div class="card"><div class="filters"><input id="search" type="search" placeholder="Tìm tên hoặc tổ chuyên môn" aria-label="Tìm kiếm"><select id="campusFilter"><option value="all">Tất cả phân hiệu</option>'+campuses.map((c,i)=>'<option value="'+i+'">'+c+'</option>').join('')+'</select><select id="statusFilter"><option value="all">Tất cả trạng thái</option>'+Object.entries(statuses).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></div><div id="listTable">'+inboxTable(fs,inbox)+'</div></div>'}
function filterList(){const q=$('search').value.toLowerCase(),c=$('campusFilter').value,s=$('statusFilter').value;const fs=(view==='inbox'?all().filter(canReview):visible()).filter(f=>{const p=person(f.owner);return (p.name+' '+p.team).toLowerCase().includes(q)&&(c==='all'||p.campus===+c)&&(s==='all'||f.status===s)});$('listTable').innerHTML=inboxTable(fs,view==='inbox')}
function bulkAllowed(){return ['PHT','HT'].includes(actor?.role)}
let bulkBusy=false,bulkSnapshot=null,resetBusy=false,issueBusy=false,issuedList=[],issueDownloaded=false;
function inboxTable(fs,inbox){if(!inbox||!bulkAllowed()||!fs.length)return table(fs);return '<div class="bulk-toolbar"><span id="bulkCount" aria-live="polite">Đã chọn 0/'+fs.length+' phiếu</span><button type="button" class="button secondary" id="bulkStart" onclick="openBulkReview()" disabled>Đánh giá hàng loạt</button><small>Chọn các phiếu cần xử lý; có thể lọc trước khi chọn tất cả.</small></div>'+table(fs,true)}
function bulkChecks(){return [...document.querySelectorAll('#listTable .bulk-option')]}
function selectAllBulk(checked){bulkChecks().forEach(el=>el.checked=checked);updateBulkSelection()}
function updateBulkSelection(){const checks=bulkChecks(),count=checks.filter(el=>el.checked).length;const header=$('bulkAll');if(!header)return;header.checked=count===checks.length&&count>0;header.indeterminate=count>0&&count<checks.length;$('bulkCount').textContent='Đã chọn '+count+'/'+checks.length+' phiếu';$('bulkStart').disabled=!count}
function openBulkReview(){if(!bulkAllowed()||bulkBusy)return;const ids=new Set(bulkChecks().filter(el=>el.checked).map(el=>el.value));const selected=all().filter(f=>ids.has(f.id)&&canReview(f));if(!selected.length)return notify('Chưa chọn phiếu hợp lệ.');bulkSnapshot={period,actor:actor.id,forms:selected.map(f=>({id:f.id,owner:f.owner,version:f.version,first:f.reviews.length===0,scores:f.reviews.length===0?[...f.scores]:null,name:person(f.owner).name,level:f.reviews.at(-1)?.level||f.selfLevel}))};const firstCount=bulkSnapshot.forms.filter(f=>f.first).length;modal('Đánh giá hàng loạt · '+E(period),'<p class="notice">Đang chuẩn bị '+selected.length+' phiếu. Điểm đã chấm ở cấp đầu tiên được giữ nguyên. Xếp loại mặc định lấy từ cấp trước; kiểm tra và điều chỉnh từng người trước khi xác nhận.</p><div class="field"><label for="bulkComment">Nhận xét chung (bắt buộc nếu không nhập nhận xét riêng)</label><textarea id="bulkComment" placeholder="Nhập nhận xét áp dụng cho những phiếu không có nhận xét riêng"></textarea></div>'+(firstCount?'<div class="notice"><label><input type="checkbox" id="bulkCopyConfirm"> Tôi đồng ý lấy điểm tự chấm của '+firstCount+' phiếu mà tôi là cấp chấm đầu tiên. Phiếu cần chỉnh từng tiêu chí hãy đánh giá riêng.</label></div>':'')+'<div class="table-wrap"><table class="table bulk-review-table"><thead><tr><th>Viên chức</th><th>Điểm sử dụng</th><th>Xếp loại</th><th>Nhận xét riêng (nếu cần)</th></tr></thead><tbody>'+selected.map((f,i)=>{const p=person(f.owner);return '<tr><td><strong>'+E(p.name)+'</strong><small>'+E(roles[p.role])+' · '+E(campuses[p.campus])+'</small></td><td><strong>'+scoreFor(f)+'/100</strong><small>'+(f.reviews.length?'Điểm cấp chấm đầu tiên':'Lấy điểm tự chấm')+'</small></td><td><select id="bulkLevel'+i+'" aria-label="Xếp loại '+E(p.name)+'">'+options(f.reviews.at(-1)?.level||f.selfLevel)+'</select></td><td><textarea id="bulkComment'+i+'" aria-label="Nhận xét riêng '+E(p.name)+'" rows="2" placeholder="Dùng nhận xét chung"></textarea></td></tr>'}).join('')+'</tbody></table></div><div class="actions"><button type="button" class="button secondary" onclick="closeModal()">Hủy</button><button type="button" class="button" id="bulkSubmit" onclick="submitBulkReview()">'+(actor.role==='HT'?'Xác nhận duyệt cuối':'Xác nhận và trình Hiệu trưởng')+' · '+selected.length+' phiếu</button></div><p id="bulkProgress" role="status" aria-live="polite"></p>')}
function collectBulkReview(){if(!bulkSnapshot||bulkSnapshot.period!==period||bulkSnapshot.actor!==actor.id||!bulkAllowed())return null;const comment=$('bulkComment').value.trim(),forms=bulkSnapshot.forms; if(forms.some(f=>f.first)&&!$('bulkCopyConfirm')?.checked){notify('Vui lòng xác nhận lấy điểm tự chấm cho các phiếu cần chấm trực tiếp.');return null}const payloads=forms.map((f,i)=>({...f,comment:$('bulkComment'+i).value.trim()||comment,level:$('bulkLevel'+i).value}));if(payloads.some(f=>!f.comment||!levels.includes(f.level))){notify('Mỗi phiếu phải có nhận xét và xếp loại hợp lệ.');return null}return payloads}
function renderBulkResult(ok,failed){bulkSnapshot=null;$('modal').innerHTML='<div class="modal-head"><h2>Kết quả đánh giá hàng loạt</h2><button class="close" onclick="closeModal()" aria-label="Đóng">✕</button></div><div class="modal-body"><p class="notice">Đã xử lý thành công '+ok+' phiếu; '+failed.length+' phiếu chưa xác nhận thành công.</p>'+(failed.length?'<p>Kiểm tra lại các phiếu sau trong danh sách chờ trước khi thực hiện lại:</p><ul>'+failed.map(f=>'<li><strong>'+E(f.name)+'</strong>: '+E(f.error)+'</li>').join('')+'</ul>':'<p>Tất cả các phiếu đã được chuyển theo đúng thẩm quyền.</p>')+'<div class="actions"><button class="button" onclick="closeModal()">Đóng</button></div></div>'}
async function submitBulkReview(){if(loading||bulkBusy)return;const payloads=collectBulkReview();if(!payloads)return;const batchPeriod=bulkSnapshot.period;bulkBusy=true;loading=true;const submit=$('bulkSubmit');submit.disabled=true;let ok=0;const failed=[];try{for(let i=0;i<payloads.length;i++){const f=payloads[i];$('bulkProgress').textContent='Đang xử lý '+(i+1)+'/'+payloads.length+' phiếu…';try{await request('/api/review',{owner:f.owner,period:batchPeriod,version:f.version,approve:true,comment:f.comment,level:f.level,scores:f.scores});ok++}catch(e){failed.push({name:f.name,error:e.message})}}try{await loadState();render()}catch(e){failed.push({name:'Làm mới danh sách',error:e.message})}renderBulkResult(ok,failed)}finally{bulkBusy=false;loading=false}}
function selfPage(){if(historicalResult){const r=historicalResult;return heading('Cá nhân','Kết quả đánh giá lịch sử','Kỳ '+E(period)+' · Hồ sơ được chuyển từ hệ thống Google Apps Script')+'<div class="card"><h2>Đã phê duyệt – chỉ xem</h2><p>Kết quả cuối: <strong>'+E(r.levels[3])+'</strong></p><p>Điểm cuối: '+E(r.finalScore??'Thiếu dữ liệu nguồn')+'</p><p>Không phải phiếu chi tiết. Các kết quả từ điểm gốc được ghi chú riêng.</p><div class="table-wrap"><table class="table"><thead><tr><th>Tự đánh giá</th><th>Tổ đánh giá</th><th>PHT đánh giá</th><th>HT đánh giá</th></tr></thead><tbody><tr>'+r.levels.map((l,i)=>'<td>'+E(l?l+(i<2&&r.derived?.[i]?' (từ điểm gốc)':''):(i===1&&!['GV','GVCN','NV'].includes(r.role)||i===2&&r.role==='PHT'?'Không áp dụng':'Thiếu dữ liệu nguồn'))+'</td>').join('')+'</tr></tbody></table></div>'+'</div>'}const f=mine();if(!f)return heading('Cá nhân','Phiếu tự đánh giá','Tạo phiếu cho kỳ '+period)+ '<div class="card"><h2>Chưa có phiếu đánh giá</h2><p class="sub" style="margin:12px 0">Hoàn thành nội dung tự đánh giá trước khi trình cấp có thẩm quyền.</p>'+button('Tạo phiếu mới',"openSelf()")+'</div>';return heading('Cá nhân','Phiếu tự đánh giá','Theo dõi và hoàn thiện phiếu của bạn')+'<div class="card"><div class="card-header"><h2>'+E(actor.name)+'</h2>'+badge(f.status)+'</div>'+table([f])+'</div>'}
function summary(){return reportPage()}
async function fetchReportData(months){return request('/api/report?from='+encodeURIComponent(months[0])+'&to='+encodeURIComponent(months.at(-1)))}
function staff(){return heading('Tổ chức','Danh sách nhân sự','Danh sách nhân sự theo quyền quản lý hiện tại.')+'<div class="card"><div class="table-wrap"><table class="table"><thead><tr><th>Họ và tên (mẫu)</th><th>Chức vụ</th><th>Tổ chuyên môn</th><th>Đơn vị</th></tr></thead><tbody>'+scopedPeople().map(p=>'<tr><td><strong>'+E(p.name)+'</strong></td><td>'+roles[p.role]+'</td><td>'+E(p.team)+'</td><td>'+campuses[p.campus]+'</td></tr>').join('')+'</tbody></table></div></div>'}
function guide(){return heading('Nghiệp vụ','Quy trình & hướng dẫn','Phân định trách nhiệm theo từng chức vụ.')+'<div class="card">'+flows()+'</div><div class="card"><h2>Phân quyền xử lý phiếu</h2><div class="record-section role-card"><h3>Tổ trưởng / Tổ phó</h3><p>Đánh giá thành viên toàn tổ, không giới hạn phân hiệu; phiếu của chính mình trình PHT phụ trách.</p></div><div class="record-section role-card"><h3>Phó hiệu trưởng</h3><p>Nhận phiếu do tổ chuyển thuộc phân hiệu quản lý; đánh giá trực tiếp tổ trưởng, tổ phó của phân hiệu. Tự đánh giá và trình Hiệu trưởng.</p></div><div class="record-section role-card"><h3>Hiệu trưởng</h3><p>Đánh giá cuối cùng các phiếu đã qua cấp có thẩm quyền. Chấm điểm trực tiếp đối với phiếu PHT.</p></div><p class="notice">Mỗi vị trí việc làm có bộ tiêu chí 100 điểm riêng (30 điểm chung, 70 điểm nhiệm vụ), lấy từ bảng TIEU_CHI của hồ sơ nhà trường. Cấp chấm đầu tiên chấm điểm; các cấp tiếp theo nhận xét và xếp loại. Dữ liệu dùng chung; tài khoản và quyền được xác thực ở máy chủ.</p></div><div class="card"><h2>Cơ cấu nhà trường</h2><div class="campus-grid" style="margin-top:15px">'+campuses.map(c=>'<div class="campus"><strong>'+c+'</strong><span class="sub">Quản lý theo phân công của Ban giám hiệu</span></div>').join('')+'</div></div>'}
function render(){if(!actor)return;renderNav();$('avatar').textContent=actor.role;$('app').innerHTML=({home,self:selfPage,inbox:()=>listPage(true),records:()=>listPage(),summary,staff,guide,admin:adminPage,adminReport:adminReportPage}[view]||home)();if(['records','inbox'].includes(view)){['search','campusFilter','statusFilter'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',filterList))}if(view==='summary')refreshReport();if(view==='adminReport'&&actor.admin)refreshAdminReport();if(view==='admin'&&actor.admin)updateStaffSelection()}
function modal(title,body){$('modal').innerHTML='<div class="modal-head"><h2>'+title+'</h2><button class="close" onclick="closeModal()" aria-label="Đóng">✕</button></div><div class="modal-body"><div id="formError" class="form-error" role="alert" hidden></div>'+body+'</div>';$('dialog').showModal()}
function closeModal(){if(bulkBusy||resetBusy||issueBusy)return;if(issuedList.length&&!issueDownloaded&&!confirm('Chưa tải danh sách mật khẩu. Đóng sẽ mất dữ liệu mật khẩu tạm thời. Bạn có chắc chắn?'))return;issuedList=[];issueDownloaded=false;$('dialog').close();bulkSnapshot=null;$('modal').innerHTML=''}
$('dialog').addEventListener('cancel',e=>{if(bulkBusy||resetBusy||issueBusy||(issuedList.length&&!issueDownloaded))e.preventDefault();else{issuedList=[];issueDownloaded=false;bulkSnapshot=null;$('modal').innerHTML=''}});
const options=val=>levels.map(l=>'<option '+(val===l?'selected':'')+'>'+l+'</option>').join('');
function scoreFields(scores,criteria){activeCriteria=criteria;return '<div class="table-wrap"><table class="table" style="min-width:400px"><thead><tr><th>Tiêu chí đánh giá</th><th>Tối đa</th><th>Điểm</th></tr></thead><tbody>'+criteria.map((row,i)=>{const [c,max]=row;return sectionRow(row,i,3)+'<tr><td>'+labelCell(row)+'</td><td>'+max+'</td><td><input class="score-input" aria-label="'+E(c)+'" type="number" min="0" max="'+max+'" step="1" required value="'+(scores[i]??0)+'" oninput="updateScore()"></td></tr>'}).join('')+'</tbody></table></div><div class="score-box"><span>Tổng điểm</span><strong id="scoreTotal">'+sum(scores)+' / 100</strong></div>'}
function updateScore(){const inputs=[...document.querySelectorAll('.score-input')];$('scoreTotal').textContent=inputs.some(x=>x.value===''||!x.checkValidity())?'Điểm chưa hợp lệ':sum(inputs.map(x=>+x.value))+' / 100';}
function copySelfScores(id){const f=all().find(x=>x.id===id);if(!f||!canReview(f)||f.reviews.length!==0)return;const inputs=[...$('dialog').querySelectorAll('.score-input')];if(inputs.length!==f.scores.length)return notify('Bộ tiêu chí không khớp.');inputs.forEach((el,i)=>el.value=String(f.scores[i]));updateScore();if($('formError'))$('formError').hidden=true}
function readScores(){const inputs=[...document.querySelectorAll('.score-input')];const invalid=inputs.find(x=>!x.checkValidity()||x.value==='');if(inputs.length!==activeCriteria.length||invalid){notify('Điểm phải là số nguyên trong giới hạn từng tiêu chí.');invalid?.focus();return null}return inputs.map(x=>+x.value)}
function openSelf(){if(historicalResult){go('self');return}if(actor.role==='HT')return;const f=mine();if(f&&!['draft','return'].includes(f.status))return openRecord(f.id);const criteria=criteriaFor(f,actor);modal('Phiếu tự đánh giá · '+period,'<div class="detail-grid"><div><small>Viên chức</small><strong>'+E(actor.name)+'</strong></div><div><small>Đơn vị</small><strong>'+campuses[actor.campus]+'</strong></div></div>'+criteriaIntro(f,actor)+scoreFields(f?.scores||criteria.map(()=>0),criteria)+'<div class="field"><label for="strength">Ưu điểm, kết quả nổi bật</label><textarea id="strength">'+E(f?.strength||'')+'</textarea></div><div class="field"><label for="weakness">Hạn chế, biện pháp khắc phục</label><textarea id="weakness">'+E(f?.weakness||'')+'</textarea></div><div class="field"><label for="level">Tự xếp loại</label><select id="level">'+options(f?.selfLevel||levels[1])+'</select></div><div class="actions">'+(f?button('Xuất PDF phiếu đã lưu',"printRecord('"+f.id+"')",'secondary'):'')+button('Lưu nháp','saveSelf(false)','secondary')+button('Trình đánh giá','saveSelf(true)')+'</div>')}
async function saveSelf(submit){const scores=readScores();if(!scores)return;const strength=$('strength').value.trim(),weakness=$('weakness').value.trim();if(submit&&(!strength||!weakness)){notify('Vui lòng nhập ưu điểm và hạn chế trước khi trình.');return}if(loading)return;loading=true;try{await request('/api/self',{period,version:mine()?.version||0,scores,strength,weakness,selfLevel:$('level').value,submit});closeModal();await loadState();render();notify(submit?'Đã trình phiếu đến đúng cấp đánh giá.':'Đã lưu phiếu nháp.')}catch(e){notify(e.message)}finally{loading=false}}
function openRecord(id){const f=all().find(x=>x.id===id);if(!f||!visibility(f))return;if(f.owner===actor.id&&['draft','return'].includes(f.status))return openSelf();const p=person(f.owner),criteria=criteriaFor(f,p),review=canReview(f),first=f.reviews.length===0,editing=review&&first,stageLabel=member(p)?'Tổ chấm':leader(p)?'PHT chấm':'HT chấm',target=f.status==='team'?'PHT phụ trách '+campuses[p.campus]:f.status==='vp'?'Hiệu trưởng':'Hoàn thành đánh giá';activeCriteria=criteria;const details='<div class="detail-grid"><div><small>Viên chức</small><strong>'+E(p.name)+'</strong></div><div><small>Chức vụ</small><strong>'+roles[p.role]+'</strong></div><div><small>Tổ</small>'+E(p.team)+'</div><div><small>Đơn vị</small>'+campuses[p.campus]+'</div></div>'+badge(f.status)+criteriaIntro(f,p)+'<div class="record-section"><h3>I. Kết quả tự đánh giá</h3><div class="score-box"><span>'+E(f.selfLevel)+'</span><strong>'+sum(f.scores)+' / 100</strong></div><div class="table-wrap"><table class="table" style="min-width:350px"><thead><tr><th>Tiêu chí</th><th>Tối đa</th><th>Tự chấm</th><th>'+stageLabel+'</th></tr></thead><tbody>'+criteria.map((row,i)=>{const [c,max]=row;return sectionRow(row,i,4)+'<tr><td>'+labelCell(row)+'</td><td>'+max+'</td><td>'+f.scores[i]+'</td><td>'+(editing?'<input class="score-input" aria-label="'+stageLabel+': '+E(c)+'" type="number" min="0" max="'+max+'" step="1" required value="'+f.scores[i]+'" oninput="updateScore()">':(f.reviews[0]?.scores?.[i]??'—'))+'</td></tr>'}).join('')+'</tbody></table></div>'+(editing?'<div class="score-box"><span>Tổng điểm '+stageLabel.toLowerCase()+'</span><strong id="scoreTotal">'+sum(f.scores)+' / 100</strong></div><div class="actions">'+button('Lấy điểm tự chấm',"copySelfScores('"+id+"')",'secondary')+'</div>':'')+'<h3 style="margin-top:15px">Ưu điểm</h3><p>'+E(f.strength)+'</p><h3 style="margin-top:15px">Hạn chế</h3><p>'+E(f.weakness)+'</p></div><div class="record-section"><h3>II. Kết quả đánh giá các cấp</h3>'+ (f.reviews.length?f.reviews.map(r=>'<div class="record-section role-card"><strong>'+E(person(r.by).name)+'</strong> · '+roles[person(r.by).role]+'<p>'+E(r.level)+(r.score!==undefined?' · '+r.score+'/100':'')+'</p><p>'+E(r.comment)+'</p></div>').join(''):'<p class="sub">Chưa có đánh giá của cấp trên.</p>')+'</div>';
const form=review?'<div class="record-section"><h3>III. Ý kiến đánh giá của '+E(actor.name)+'</h3>'+(first?'':'<div class="score-box"><span>Điểm đã chấm ở cấp đầu tiên</span><strong>'+scoreFor(f)+' / 100</strong></div>')+'<div class="field"><label for="reviewLevel">Xếp loại</label><select id="reviewLevel">'+options(f.reviews.at(-1)?.level||f.selfLevel)+'</select></div><div class="field"><label for="comment">Nhận xét / lý do trả lại (bắt buộc)</label><textarea id="comment" placeholder="Nhập nhận xét..." required></textarea></div><p class="sub">Nơi nhận tiếp theo: <strong>'+E(target)+'</strong></p><div class="actions">'+button('Trả lại phiếu',"reviewForm('"+id+"',false)",'danger')+button(f.status==='principal'?'Duyệt kết quả cuối cùng':f.status==='team'?'Lưu và trình PHT':'Lưu và trình Hiệu trưởng',"reviewForm('"+id+"',true)")+'</div></div>':'';
const history='<div class="record-section"><h3>Lịch sử xử lý</h3><div class="timeline">'+f.history.map(h=>'<div class="timeline-item"><strong>'+E(h.action)+'</strong><small>'+E(person(h.by).name)+' · '+E(h.at)+'</small></div>').join('')+'</div></div>';
modal('Phiếu đánh giá viên chức · '+period,details+form+history+'<div class="actions">'+button('Xuất PDF phiếu đã lưu',"printRecord('"+id+"')",'secondary')+'</div>')}
const stageTitle={team:'Tổ trưởng/Tổ phó',vp:'Phó hiệu trưởng',principal:'Hiệu trưởng'};
function printMarkup(f){
  const p=person(f.owner),criteria=criteriaFor(f,p),steps=route(p),first=f.reviews.find(r=>r.stage===steps[0]),final=f.reviews.find(r=>r.stage==='principal'),max=sum(criteria.map(c=>c[1]));
  const firstTitle=steps[0]==='team'?'Tổ chấm':steps[0]==='vp'?'PHT chấm':'HT chấm';
  const totalFirst=Array.isArray(first?.scores)?sum(first.scores):'—';
  const [year,month]=String(f.period||period).split('-');
  const present=x=>x===null||x===undefined||x===''?'—':E(x);
  const reviewSections=steps.map((stage,i)=>{
    const r=f.reviews.find(x=>x.stage===stage), reviewer=r?person(r.by):null;
    return '<section class="pdf-section"><h3>'+['III','IV','V'][i]+'. Kết quả đánh giá của '+stageTitle[stage]+'</h3>'+
      '<p><b>Người đánh giá:</b> '+(reviewer?E(reviewer.name)+' ('+E(roles[reviewer.role])+')':'Chưa đánh giá')+'</p>'+
      (i===0?'<p><b>Tổng điểm:</b> '+present(r?.score!==undefined?r.score:totalFirst)+(totalFirst==='—'?'':' / '+max)+'</p>':'')+
      '<p><b>Nhận xét:</b></p><p class="pdf-note">'+present(r?.comment)+'</p>'+
      '<p><b>Xếp loại:</b> '+present(r?.level)+'</p></section>';
  }).join('');
  const signaturePeople=[{label:'Người tự đánh giá',name:p.name},...steps.map(stage=>{
    const r=f.reviews.find(x=>x.stage===stage),who=r?person(r.by):null;
    return {label:who?roles[who.role]:stageTitle[stage],name:who?.name||''};
  })];
  return '<article class="pdf-page"><header class="pdf-header"><div>UBND XÃ CAO DƯƠNG<br><span>TRƯỜNG THCS CAO DƯƠNG</span><div class="pdf-rule"></div></div><div><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b><div class="pdf-rule"></div></div></header>'+
    '<h1>PHIẾU ĐÁNH GIÁ, XẾP LOẠI VIÊN CHỨC</h1><p class="pdf-period">Tháng '+Number(month)+' năm '+E(year)+'</p>'+
    '<p class="pdf-demo">TRẠNG THÁI: '+E(statuses[f.status])+'</p>'+
    '<div class="pdf-info"><p><b>Họ và tên:</b> '+E(p.name)+'</p><p><b>Chức vụ:</b> '+E(roles[p.role])+'</p><p><b>Tổ:</b> '+E(p.team)+'</p><p><b>Đơn vị công tác:</b> '+E(campuses[p.campus])+'</p></div><p><b>Bộ tiêu chí:</b> '+E(templateName(f,p))+'</p>'+
    '<section class="pdf-section"><h3>I. Nội dung và kết quả chấm điểm</h3><table class="pdf-table"><thead><tr><th>STT</th><th>Tiêu chí đánh giá</th><th>Điểm tối đa</th><th>Tự chấm</th><th>'+firstTitle+'</th></tr></thead><tbody>'+
    criteria.map((row,i)=>{const [label,limit]=row;return sectionRow(row,i,5)+'<tr><td>'+(i+1)+'</td><td>'+E(label)+'</td><td>'+limit+'</td><td>'+present(f.scores[i])+'</td><td>'+present(first?.scores?.[i])+'</td></tr>'}).join('')+
    '<tr class="pdf-total"><td colspan="2">Tổng điểm</td><td>'+max+'</td><td>'+sum(f.scores)+'</td><td>'+present(totalFirst)+'</td></tr></tbody></table></section>'+
    '<section class="pdf-section"><h3>II. Kết quả tự đánh giá</h3><p><b>Ưu điểm, kết quả nổi bật:</b></p><p class="pdf-note">'+present(f.strength)+'</p><p><b>Hạn chế, biện pháp khắc phục:</b></p><p class="pdf-note">'+present(f.weakness)+'</p><p><b>Tổng điểm tự đánh giá:</b> '+sum(f.scores)+' / '+max+'</p><p><b>Tự xếp loại:</b> '+present(f.selfLevel)+'</p></section>'+
    reviewSections+'<section class="pdf-section pdf-final"><h3>Kết quả xếp loại cuối cùng</h3><p><b>Điểm đánh giá:</b> '+(totalFirst==='—'?'Chưa chấm':present(totalFirst)+' / '+max)+'</p><p><b>Xếp loại:</b> '+(f.status==='done'&&final?present(final.level):'Chưa được Hiệu trưởng phê duyệt')+'</p></section>'+
    '<section class="pdf-signatures" style="--sign-count:'+signaturePeople.length+'">'+signaturePeople.map(s=>'<div><b>'+E(s.label)+'</b><p>(Ký, ghi rõ họ tên)</p><div class="pdf-sign-space"></div><strong>'+E(s.name||'')+'</strong></div>').join('')+'</section></article>';
}
function printRecord(id){
  const f=all().find(x=>x.id===id);if(!f||!visibility(f)){notify('Không tìm thấy phiếu hoặc không có quyền xuất.');return;}
  const root=$('printRoot'),dlg=$('dialog');root.innerHTML=printMarkup(f);
  // Print from the ordinary document flow, not the scrollable top-layer dialog.
  const wasOpen=dlg.open;if(wasOpen)dlg.close();
  const oldTitle=document.title;document.title='Phieu_danh_gia_'+person(f.owner).name+'_'+f.period;
  try{window.print()}finally{document.title=oldTitle;if(wasOpen&&!dlg.open)dlg.showModal();}
}

async function reviewForm(id,approve){const f=all().find(x=>x.id===id);if(!f||!canReview(f))return;const comment=$('comment').value.trim();if(!comment){notify('Vui lòng nhập nhận xét hoặc lý do trả lại.');$('comment').focus();return}const scores=approve&&f.reviews.length===0?readScores():null;if(approve&&f.reviews.length===0&&!scores)return;if(loading)return;loading=true;try{await request('/api/review',{owner:f.owner,period,version:f.version,approve,comment,level:$('reviewLevel').value,scores});closeModal();await loadState();render();notify(approve?'Đã lưu và chuyển phiếu theo đúng thẩm quyền.':'Đã trả lại phiếu cho cá nhân hoàn thiện.')}catch(e){notify(e.message)}finally{loading=false}}
function exportCSV(){const rows=[['Họ tên','Chức vụ','Tổ','Đơn vị','Kỳ','Điểm tự chấm','Điểm cấp chấm đầu tiên','Trạng thái','Xếp loại cuối cùng'],...visible().map(f=>{const p=person(f.owner);return[p.name,roles[p.role],p.team,campuses[p.campus],period,sum(f.scores),f.reviews[0]?.score??'',statuses[f.status],f.status==='done'?f.reviews.at(-1).level:'']})];const csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='DGVC_'+period+'.csv';a.click();URL.revokeObjectURL(url)}

const selectedStaff=new Set();
const staffGroups={
  NV:{label:'Nhân viên',roles:['NV']},
  GV:{label:'Giáo viên',roles:['GV']},
  GVCN:{label:'Giáo viên chủ nhiệm (GVCN)',roles:['GVCN']},
  TTTP:{label:'Tổ trưởng / Tổ phó (TT/TP)',roles:['TT','TP']},
  BGH:{label:'Ban giám hiệu (BGH)',roles:['HT','PHT']}
};
const staffDirectory={group:'all',status:'all',query:''};
async function loadStaff(){if(!actor?.admin)return;try{const r=await request('/api/admin/staff');staffAdmin=r.staff;const eligible=new Set(staffAdmin.filter(canSelectStaff).map(p=>p.id));for(const id of selectedStaff)if(!eligible.has(id))selectedStaff.delete(id);legacyInfo=await request('/api/admin/legacy-status')}catch(e){notify(e.message)}}
function adminPage(){if(!actor.admin)return '<div class="card">Không có quyền.</div>';const active=staffAdmin.filter(p=>p.active&&p.role!=='ADMIN').length,blocked=staffAdmin.filter(p=>!p.active&&!p.archived_at&&p.role!=='ADMIN').length;return heading('Quản trị','Quản lý tài khoản','Phân quyền theo email đã đăng ký; người dùng không được tự đổi chức vụ.','<div class="actions">'+button('Cấp mật khẩu hàng loạt','openBulkIssue()')+button('Thêm nhân sự',"openStaff('')",'secondary')+'</div>')+'<div class="card"><h2>Đồng bộ kết quả từ hệ thống cũ</h2><p>Đã lưu '+E(legacyInfo?.total??0)+' / '+E(legacyInfo?.expected??306)+' kết quả lịch sử. 2 hồ sơ cần xác minh nhân sự; không ghi đè phiếu thật.</p><p>'+E((legacyInfo?.periods||[]).map(r=>r.period+': '+r.count+' phiếu').join(' · '))+'</p>'+button('Kiểm tra đồng bộ','reloadData()','secondary')+'</div><div class="notice">Tích chọn các tài khoản đang hoạt động để cấp lại mật khẩu cùng lúc. Mật khẩu được hiển thị một lần, hết hạn sau 7 ngày và phải đổi khi đăng nhập. Không gửi mật khẩu tự động.</div><div class="metrics">'+metric('Nhân sự nguồn',staffAdmin.filter(p=>p.role!=='ADMIN'&&!p.archived_at).length,'Theo hồ sơ đã nhập','♙')+metric('Đủ điều kiện tài khoản',active,'Email hợp lệ và chức vụ đã gán','✓')+metric('Cần xác minh',blocked,'Tạm khóa','!')+metric('Đã liên kết đăng nhập',staffAdmin.filter(p=>p.linked).length,'Tài khoản xác thực','◷')+'</div>'+staffGroupSummary()+staffDirectoryCard()}
function staffGroupSummary(){
  const current=staffAdmin.filter(p=>!p.archived_at);
  const rows=Object.entries(staffGroups).map(([id,group])=>{
    const members=current.filter(p=>group.roles.includes(p.role));
    const active=members.filter(p=>p.active).length;
    return '<tr><th scope="row"><button type="button" class="link staff-group-choice" data-group="'+id+'" aria-controls="adminTable" aria-pressed="'+(staffDirectory.group===id)+'" onclick="chooseStaffGroup(this.dataset.group)">'+E(group.label)+'</button></th>'+
      '<td>'+members.length+'</td><td>'+active+'</td><td>'+(members.length-active)+'</td></tr>';
  }).join('');
  return '<section class="card" aria-labelledby="staffGroupSummaryTitle"><div class="card-header"><h2 id="staffGroupSummaryTitle">Tổng hợp nhân sự theo chức vụ</h2>'+
    '<button type="button" class="button secondary staff-group-choice" data-group="all" aria-controls="adminTable" aria-pressed="'+(staffDirectory.group==='all')+'" onclick="chooseStaffGroup(this.dataset.group)">Tất cả chức vụ</button></div>'+
    '<div class="table-wrap"><table class="table staff-group-table"><thead><tr><th scope="col">Nhóm chức vụ</th><th scope="col">Tổng số hiện tại</th><th scope="col">Hoạt động</th><th scope="col">Tạm khóa</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>';
}
function staffDirectoryRows(){
  const {group,status,query}=staffDirectory;
  const groupRoles=staffGroups[group]?.roles;
  const term=query.trim().toLocaleLowerCase('vi');
  return staffAdmin.filter(p=>{
    if(groupRoles&&!groupRoles.includes(p.role))return false;
    if(status==='archived'?!p.archived_at:p.archived_at)return false;
    if((status==='active'&&!p.active)||(status==='blocked'&&p.active))return false;
    return [p.name,p.email,p.team,campuses[p.campus]].join(' ').toLocaleLowerCase('vi').includes(term);
  });
}
function staffDirectoryTitle(){
  return staffGroups[staffDirectory.group]?.label||'Tất cả chức vụ';
}
function staffDirectoryCard(){
  const options={all:'Nhân sự hiện tại',active:'Đủ điều kiện',blocked:'Cần xác minh / tạm khóa',archived:'Đã xóa khỏi danh sách'};
  const rows=staffDirectoryRows();
  return '<section class="card" aria-labelledby="staffDirectoryTitle"><div class="card-header"><h2 id="staffDirectoryTitle">Danh sách · '+E(staffDirectoryTitle())+'</h2>'+
    '<span id="staffDirectoryCount" class="sub" role="status">'+rows.length+' người</span></div>'+
    '<div class="filters"><input id="staffSearch" type="search" aria-label="Tìm nhân sự" placeholder="Tìm tên, email, tổ hoặc phân hiệu" value="'+E(staffDirectory.query)+'" oninput="filterStaff()">'+
    '<select id="staffFilter" aria-label="Trạng thái nhân sự" onchange="filterStaff()">'+Object.entries(options).map(([id,label])=>'<option value="'+id+'"'+(staffDirectory.status===id?' selected':'')+'>'+label+'</option>').join('')+'</select></div>'+
    staffSelectionToolbar()+'<div id="adminTable">'+staffTable(rows)+'</div></section>';
}
function chooseStaffGroup(group){
  if(!actor?.admin||(group!=='all'&&!Object.hasOwn(staffGroups,group)))return;
  staffDirectory.group=group;
  document.querySelectorAll('.staff-group-choice').forEach(control=>{
    control.setAttribute('aria-pressed',String(control.dataset.group===group));
  });
  filterStaff();
}
function staffTable(list){if(!list.length)return '<div class="empty">Không có nhân sự phù hợp.</div>';return '<div class="table-wrap"><table class="table"><thead><tr><th class="bulk-check" scope="col"><label class="staff-select-all"><input type="checkbox" id="staffSelectAll" onchange="selectAllVisibleStaff(this.checked)" aria-label="Chọn tất cả tài khoản đủ điều kiện đang hiển thị">Chọn tất cả</label></th><th>Họ và tên / Email</th><th>Chức vụ</th><th>Tổ / Phân hiệu</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>'+list.map(p=>'<tr>'+staffSelectionCell(p)+'<td><strong>'+E(p.name)+'</strong><small>'+E(p.email||'Chưa xác minh email')+'</small></td><td>'+roles[p.role]+'</td><td>'+E(p.team)+'<small>'+campuses[p.campus]+'</small></td><td><span class="badge '+(p.active?'done':'return')+'">'+(p.archived_at?'Đã xóa':p.active?'Đủ điều kiện':'Tạm khóa')+'</span><small>'+E(p.issue|| (p.has_password?(p.password_pending?'Mật khẩu tạm thời':'Đã có mật khẩu'):'Chưa có mật khẩu'))+'</small></td><td>'+(p.role==='ADMIN'||p.id===actor.id?'—':p.archived_at?button('Khôi phục',"openArchiveStaff('"+p.id+"',true)",'secondary'):button('Sửa',"openStaff('"+p.id+"')",'secondary')+(p.active?' '+button(p.has_password?'Cấp lại mật khẩu':'Cấp mật khẩu',"openResetPassword('"+p.id+"')",'secondary'):'')+' '+button('Xóa nhân sự',"openArchiveStaff('"+p.id+"',false)",'danger'))+'</td></tr>').join('')+'</tbody></table></div>'}
function canSelectStaff(p){
  return p.active&&!p.archived_at&&p.role!=='ADMIN'&&p.id!==actor?.id&&p.email;
}
function staffSelectionCell(p){
  if(!canSelectStaff(p))return '<td class="bulk-check"></td>';
  return '<td class="bulk-check"><input type="checkbox" class="staff-reset-option" value="'+E(p.id)+'" aria-label="Chọn '+E(p.name+' · '+p.email)+'" onchange="toggleStaffSelection(this)"'+(selectedStaff.has(p.id)?' checked':'')+'></td>';
}
function staffSelectionToolbar(){
  const disabled=selectedStaff.size?'':' disabled';
  return '<div class="bulk-toolbar"><span id="staffSelectedCount" role="status">Đã chọn '+selectedStaff.size+' tài khoản</span><button type="button" id="staffResetSelected" class="button" onclick="openSelectedReset()"'+disabled+'>Cấp lại mật khẩu đã chọn</button><button type="button" id="staffClearSelected" class="button secondary" onclick="clearStaffSelection()"'+disabled+'>Bỏ chọn tất cả</button></div>';
}
function visibleStaffOptions(){
  return [...document.querySelectorAll('#adminTable .staff-reset-option')];
}
function updateStaffSelection(){
  const options=visibleStaffOptions();
  const checked=options.filter(checkbox=>checkbox.checked).length;
  const selectAll=$('staffSelectAll');
  if(selectAll){
    selectAll.disabled=options.length===0;
    selectAll.checked=checked>0&&checked===options.length;
    selectAll.indeterminate=checked>0&&checked<options.length;
  }
  $('staffSelectedCount').textContent='Đã chọn '+selectedStaff.size+' tài khoản';
  $('staffResetSelected').disabled=selectedStaff.size===0;
  $('staffClearSelected').disabled=selectedStaff.size===0;
}
function selectAllVisibleStaff(checked){
  for(const checkbox of visibleStaffOptions()){
    checkbox.checked=checked;
    if(checked)selectedStaff.add(checkbox.value);
    else selectedStaff.delete(checkbox.value);
  }
  updateStaffSelection();
}
function toggleStaffSelection(checkbox){
  if(checkbox.checked)selectedStaff.add(checkbox.value);
  else selectedStaff.delete(checkbox.value);
  updateStaffSelection();
}
function clearStaffSelection(){
  selectedStaff.clear();
  visibleStaffOptions().forEach(checkbox=>{checkbox.checked=false});
  updateStaffSelection();
}
function openSelectedReset(){
  if(!actor?.admin||loading||issueBusy)return;
  const candidates=staffAdmin.filter(p=>selectedStaff.has(p.id)&&canSelectStaff(p));
  if(!candidates.length)return notify('Chưa chọn tài khoản đủ điều kiện.');
  issuedList=[];
  issueDownloaded=false;
  const names=candidates.map(p=>'<li><strong>'+E(p.name)+'</strong> · '+E(p.email)+'</li>').join('');
  modal('Cấp lại mật khẩu đã chọn',
    '<p class="notice">Mỗi tài khoản sẽ có một mật khẩu tạm thời 8 ký tự, hết hạn sau 7 ngày. Mật khẩu cũ và phiên đăng nhập bằng mật khẩu sẽ bị vô hiệu hóa. Người dùng phải đổi mật khẩu khi đăng nhập.</p>'+
    '<p><strong>Danh sách '+candidates.length+' tài khoản đã chọn</strong></p>'+
    '<ul class="staff-reset-preview">'+names+'</ul>'+
    '<div class="actions"><button type="button" class="button secondary" onclick="closeModal()">Hủy</button><button type="button" class="button" id="issueConfirm">Xác nhận cấp lại '+candidates.length+' tài khoản</button></div>'+
    '<p id="issueProgress" role="status" aria-live="polite"></p>');
  $('issueConfirm').onclick=()=>submitBulkPasswords(candidates,true);
}
function issueCandidates(){return staffAdmin.filter(p=>p.active&&p.role!=='ADMIN'&&!p.has_password&&p.email)}
function openBulkIssue(){if(!actor?.admin||issueBusy)return;const candidates=issueCandidates();if(!candidates.length)return notify('Tất cả tài khoản đủ điều kiện đã có mật khẩu.');issuedList=[];issueDownloaded=false;modal('Cấp mật khẩu lần đầu cho toàn trường','<p><strong>'+candidates.length+' tài khoản</strong> đang hoạt động chưa có mật khẩu.</p><p class="notice">Mỗi người nhận một mật khẩu ngẫu nhiên 8 ký tự, có hiệu lực 7 ngày. Tài khoản đã có mật khẩu được giữ nguyên. Sau khi cấp, tải danh sách mật khẩu một lần và trao riêng cho từng người. Không chia sẻ cả danh sách trong nhóm chung.</p><div class="actions"><button class="button secondary" onclick="closeModal()">Hủy</button><button class="button" id="issueConfirm" onclick="submitBulkIssue()">Xác nhận cấp '+candidates.length+' tài khoản</button></div><p id="issueProgress" role="status" aria-live="polite"></p>')}
function submitBulkIssue(){
  return submitBulkPasswords(issueCandidates(),false);
}
async function submitBulkPasswords(candidates,reset){
  if(!actor?.admin||loading||issueBusy||!candidates.length)return;
  const endpoint=reset?'/api/admin/reset-password':'/api/admin/issue-password';
  loading=true;
  issueBusy=true;
  $('issueConfirm').disabled=true;
  const failures=[];
  let done=0;
  try{
    for(let i=0;i<candidates.length;i+=4){
      await Promise.all(candidates.slice(i,i+4).map(async p=>{
        try{
          const r=await request(endpoint,{id:p.id});
          issuedList.push({name:p.name,email:r.email,role:p.role,campus:p.campus,password:r.temporaryPassword});
          if(reset)selectedStaff.delete(p.id);
        }catch(e){
          failures.push({name:p.name,email:p.email,error:e.message});
        }finally{
          done++;
          $('issueProgress').textContent='Đã xử lý '+done+' / '+candidates.length+' tài khoản…';
        }
      }));
    }
    issuedList.sort((a,b)=>a.name.localeCompare(b.name,'vi'));
    const action=reset?'cấp lại':'cấp';
    $('modal').innerHTML='<div class="modal-head"><h2>Kết quả '+action+' mật khẩu</h2><button class="close" onclick="closeModal()" aria-label="Đóng">✕</button></div>'+
      '<div class="modal-body"><p><strong>Đã '+action+' mật khẩu cho '+issuedList.length+' tài khoản. '+failures.length+' tài khoản chưa xử lý thành công.</strong></p>'+
      (issuedList.length?'<p class="notice">Tải danh sách mật khẩu ngay. Hệ thống không lưu mật khẩu rõ và không thể xem lại sau khi đóng. Chỉ trao riêng cho mỗi người tài khoản của họ.</p><button class="button" onclick="downloadIssuedPasswords()">Tải danh sách tài khoản và mật khẩu (Excel)</button>':'')+
      (failures.length?'<p>Kiểm tra các tài khoản sau trước khi thử lại.</p><ul>'+failures.map(f=>'<li>'+E(f.name)+' · '+E(f.email)+' — '+E(f.error)+'</li>').join('')+'</ul>':'')+
      '<p id="issueDownloadStatus" role="status"></p><div class="actions"><button class="button secondary" onclick="closeModal()">Hoàn tất</button></div></div>';
    await loadStaff();
    render();
  }catch(e){
    notify(e.message);
  }finally{
    issueBusy=false;
    loading=false;
  }
}
function downloadIssuedPasswords(){
  if(!actor?.admin||!issuedList.length)return;
  const rows=[
    {header:true,cells:['Họ và tên','Chức vụ','Phân hiệu','Email đăng nhập','Mật khẩu tạm thời']},
    ...issuedList.map(p=>({cells:[p.name,roles[p.role],campuses[p.campus],p.email,p.password]}))
  ];
  const workbook=reportXlsx([{name:'Mật khẩu tạm thời',rows,columnWidths:[31,28,27,42,24]}]);
  const blob=new Blob([workbook],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;
  link.download='DGVC_Mat_khau_tam_thoi_'+new Date().toISOString().slice(0,10)+'.xlsx';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  issueDownloaded=true;
  $('issueDownloadStatus').textContent='Đã yêu cầu tải xuống. Kiểm tra tệp tải về trước khi đóng.';
}
function openResetPassword(id){const p=staffAdmin.find(x=>x.id===id);if(!actor?.admin||!p?.active||p.role==='ADMIN')return;modal(p.has_password?'Cấp lại mật khẩu':'Cấp mật khẩu','<p><strong>'+E(p.name)+'</strong> · '+E(p.email)+'</p><p class="notice">Mật khẩu tạm thời có hiệu lực 7 ngày. Người dùng phải đổi mật khẩu khi đăng nhập. Nếu cấp lại, mật khẩu và các phiên đăng nhập bằng mật khẩu cũ sẽ bị vô hiệu hóa. Chỉ trao mật khẩu trực tiếp cho đúng người.</p><div class="actions"><button class="button secondary" onclick="closeModal()">Hủy</button><button class="button" id="resetConfirm" data-id="'+E(id)+'" onclick="resetStaffPassword(this.dataset.id)">Xác nhận cấp mật khẩu</button></div>')}
async function resetStaffPassword(id){if(loading||!actor?.admin)return;loading=true;resetBusy=true;$('resetConfirm').disabled=true;try{const r=await request('/api/admin/reset-password',{id});$('modal').innerHTML='<div class="modal-head"><h2>Mật khẩu tạm thời</h2><button class="close" onclick="closeModal()" aria-label="Đóng">✕</button></div><div class="modal-body"><p><strong>'+E(r.email)+'</strong></p><div class="field"><label for="tempPassword">Mật khẩu tạm thời (chỉ hiển thị một lần)</label><input id="tempPassword" readonly value="'+E(r.temporaryPassword)+'"></div><p>Hết hạn sau '+r.expiresInDays+' ngày. Gửi riêng cho đúng người và yêu cầu đổi mật khẩu. Không lưu vào nhóm chat hoặc bảng công khai.</p><button class="button" onclick="closeModal()">Hoàn tất</button></div>';await loadStaff();render()}catch(e){notify(e.message);if($('resetConfirm'))$('resetConfirm').disabled=false}finally{resetBusy=false;loading=false}}
function filterStaff(){
  staffDirectory.query=$('staffSearch').value;
  staffDirectory.status=$('staffFilter').value;
  const rows=staffDirectoryRows();
  $('staffDirectoryTitle').textContent='Danh sách · '+staffDirectoryTitle();
  $('staffDirectoryCount').textContent=rows.length+' người';
  $('adminTable').innerHTML=staffTable(rows);
  updateStaffSelection();
}
function openArchiveStaff(id,restore){const p=staffAdmin.find(x=>x.id===id);if(!actor?.admin||!p)return;modal(restore?'Khôi phục nhân sự':'Xóa nhân sự khỏi danh sách','<p><strong>'+E(p.name)+'</strong> · '+E(p.email||'Chưa có email')+'</p><p class="notice">'+(restore?'Khôi phục thông tin và trạng thái hoạt động trước khi xóa.':'Tài khoản sẽ không thể đăng nhập, không còn trong danh sách nhân sự hiện tại. Các phiếu và kết quả đã duyệt được bảo toàn. Không thể xóa khi còn phiếu chưa hoàn tất.')+'</p><div class="actions"><button class="button secondary" onclick="closeModal()">Hủy</button><button id="archiveConfirm" class="button '+(restore?'':'danger')+'" data-id="'+E(id)+'" onclick="submitArchiveStaff(this.dataset.id,'+restore+')">'+(restore?'Xác nhận khôi phục':'Xác nhận xóa nhân sự')+'</button></div>')}
async function submitArchiveStaff(id,restore){if(loading||!actor?.admin)return;loading=true;$('archiveConfirm').disabled=true;try{await request(restore?'/api/admin/restore-staff':'/api/admin/archive-staff',{id});closeModal();await loadStaff();await loadState();render();notify(restore?'Đã khôi phục nhân sự.':'Đã xóa nhân sự khỏi danh sách; hồ sơ đánh giá được bảo toàn.')}catch(e){notify(e.message);if($('archiveConfirm'))$('archiveConfirm').disabled=false}finally{loading=false}}
function openStaff(id){const p=staffAdmin.find(x=>x.id===id)||{name:'',email:'',role:'GV',team:'',campus:0,active:0};modal(id?'Cập nhật nhân sự':'Thêm nhân sự','<div class="field"><label for="staffName">Họ và tên</label><input id="staffName" value="'+E(p.name)+'"></div><div class="field"><label for="staffEmail">Email đăng nhập</label><input id="staffEmail" type="email" value="'+E(p.email||'')+'"></div><div class="formgrid"><div class="field"><label for="staffRole">Chức vụ</label><select id="staffRole">'+Object.entries(roles).filter(([k])=>k!=='ADMIN').map(([k,v])=>'<option value="'+k+'" '+(p.role===k?'selected':'')+'>'+v+'</option>').join('')+'</select></div><div class="field"><label for="staffCampus">Phân hiệu</label><select id="staffCampus">'+campuses.map((c,i)=>'<option value="'+i+'" '+(p.campus===i?'selected':'')+'>'+c+'</option>').join('')+'</select></div></div><div class="field"><label for="staffTeam">Tổ công tác</label><select id="staffTeam">'+[...new Set([...staffAdmin.filter(x=>x.role!=='ADMIN').map(x=>x.team),p.team].filter(Boolean))].sort().map(t=>'<option '+(p.team===t?'selected':'')+'>'+E(t)+'</option>').join('')+'</select></div><div class="field"><label><input id="staffActive" type="checkbox" '+(p.active?'checked':'')+'> Cho phép đăng nhập sau khi được cấp quyền truy cập Site</label></div><p class="sub">Thay đổi này không gửi lời mời. Tài khoản đã liên kết không được đổi email tự động.</p><div class="actions">'+button('Lưu thông tin',"saveStaff('"+id+"')")+'</div>')}
async function saveStaff(id){if(loading)return;loading=true;try{await request('/api/admin/staff',{id,name:$('staffName').value,email:$('staffEmail').value,role:$('staffRole').value,team:$('staffTeam').value,campus:Number($('staffCampus').value),active:$('staffActive').checked});closeModal();await loadStaff();await loadState();render();notify('Đã lưu thông tin nhân sự.')}catch(e){notify(e.message)}finally{loading=false}}
const parts=currentMonth.split('-');$('period').innerHTML=Array.from({length:36},(_,i)=>{const d=new Date(Number(parts[0]),Number(parts[1])-1-i,1),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');return '<option value="'+k+'">Tháng '+(d.getMonth()+1)+'/'+d.getFullYear()+'</option>'}).join('');$('period').value=period;$('period').onchange=async()=>{period=$('period').value;await reloadData()};
(async()=>{try{await enterAuthenticated()}catch(e){showBlocked(e)}})();
