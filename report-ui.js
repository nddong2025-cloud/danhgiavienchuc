let reportTicket=0,reportResult=null,reportMode='month',reportStart='',reportEnd='',reportOwner='',reportKey='';
let adminReportTicket=0,adminReportResult=null,adminReportCampus='all';
function adminReportPage(){
 if(!actor.admin)return '<div class="card">Không có quyền.</div>';
 adminReportResult=null;
 return heading('Quản trị','Báo cáo đánh giá theo tháng','Kỳ '+E(reportMonthTitle(period))+' · Chọn tháng ở thanh trên.')+
  '<div class="card"><div class="report-controls"><div class="field"><label for="adminReportCampus">Phạm vi báo cáo</label><select id="adminReportCampus" onchange="changeAdminReportCampus(this.value)"><option value="all">Toàn trường</option>'+
  campuses.map((c,i)=>'<option value="'+i+'"'+(adminReportCampus===String(i)?' selected':'')+'>'+E(c)+'</option>').join('')+
  '</select></div><button class="button secondary" onclick="refreshAdminReport()">Cập nhật số liệu</button><button class="button" id="adminReportPrint" onclick="printAdminReport()" disabled>In / lưu PDF</button></div>'+
  '<p class="sub">Thống kê theo kết quả xếp loại cuối cùng của Hiệu trưởng. Danh sách dựa trên hồ sơ nhân sự hiện tại và hồ sơ đã lưu của người đã nghỉ hoặc được xóa khỏi danh sách.</p></div>'+
  '<div id="adminReportOutput" aria-live="polite"><div class="card">Đang tải báo cáo…</div></div>';
}
async function refreshAdminReport(){
 if(view!=='adminReport'||!actor?.admin)return;
 const ticket=++adminReportTicket,owner=actor.id,month=period;
 adminReportResult=null;
 $('adminReportPrint').disabled=true;
 $('adminReportOutput').innerHTML='<div class="card">Đang tải báo cáo…</div>';
 try{
  const data=await request('/api/report?scope=admin&from='+encodeURIComponent(month)+'&to='+encodeURIComponent(month));
  if(ticket!==adminReportTicket||view!=='adminReport'||!actor?.admin||actor.id!==owner||period!==month)return;
  adminReportResult=data;
  renderAdminReport();
 }catch(e){
  if(ticket===adminReportTicket&&view==='adminReport'&&actor?.id===owner)$('adminReportOutput').innerHTML='<div class="card form-error">'+E(e.message)+'</div>';
 }
}
function changeAdminReportCampus(value){
 adminReportCampus=value;
 renderAdminReport();
}
function adminMonthlyRows(){
 return (adminReportResult?.rows||[]).filter(p=>adminReportCampus==='all'||String(p.campus)===adminReportCampus).sort((a,b)=>a.campus-b.campus||a.name.localeCompare(b.name,'vi'));
}
function adminMonthlyStats(rows,month){
 const finalResults=rows.map(p=>p.months.find(m=>m.month===month)?.results?.principal);
 const counts=levels.map(level=>finalResults.filter(result=>result===level).length);
 const done=counts.reduce((a,b)=>a+b,0);
 return {total:rows.length,done,counts,pending:rows.length-done};
}
function adminMonthlySummary(rows,month){
 const summaryRow=(name,members,total=false)=>{
  const s=adminMonthlyStats(members,month);
  const values=[name,s.total,s.done,...s.counts,s.pending,s.total?(s.done*100/s.total).toFixed(1)+'%':'—'];
  return '<tr'+(total?' class="pdf-total"':'')+'>'+values.map(v=>'<td>'+E(v)+'</td>').join('')+'</tr>';
 };
 const units=campuses.map((name,i)=>({name,i})).filter(c=>adminReportCampus==='all'||String(c.i)===adminReportCampus);
 return '<table class="table report-table admin-report-summary"><thead><tr>'+['Đơn vị','Số người','Đã xếp loại','HTXSNV','HTTNV','HTNV','KHTNV','Chưa có kết quả','Tỷ lệ hoàn tất'].map(h=>'<th scope="col">'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+
  units.map(c=>summaryRow(c.name,rows.filter(p=>p.campus===c.i))).join('')+summaryRow('TỔNG CỘNG',rows,true)+'</tbody></table>'+
  '<p class="sub">HTXSNV: Hoàn thành xuất sắc nhiệm vụ · HTTNV: Hoàn thành tốt nhiệm vụ · HTNV: Hoàn thành nhiệm vụ · KHTNV: Không hoàn thành nhiệm vụ.</p>';
}
function adminMonthlyDetail(rows,month){
 const headings=['STT','Họ và tên','Chức vụ','Phân hiệu / điểm trường',...reportExcelHead.slice(1)];
 return '<table class="table report-table admin-report-detail"><thead><tr>'+headings.map(h=>'<th scope="col">'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map((p,i)=>{
   const cells=[i+1,p.name,roles[p.role]||p.role,campuses[p.campus],...reportExcelRow(p,month).slice(1)];
   return '<tr>'+cells.map(v=>'<td>'+E(v)+'</td>').join('')+'</tr>';
  }).join('')+(!rows.length?'<tr><td colspan="8">Không có nhân sự trong phạm vi này.</td></tr>':'')+'</tbody></table>';
}
function renderAdminReport(){
 if(!adminReportResult||!actor?.admin)return;
 const rows=adminMonthlyRows(),month=adminReportResult.months[0],s=adminMonthlyStats(rows,month);
 $('adminReportOutput').innerHTML='<div class="metrics">'+metric('Số người',s.total,'Trong phạm vi báo cáo','♙')+metric('Đã xếp loại',s.done,'Kết quả cuối của Hiệu trưởng','✓')+metric('Chưa có kết quả',s.pending,'Chưa có xếp loại cuối','◷')+metric('Tỷ lệ hoàn tất',s.total?(s.done*100/s.total).toFixed(1)+'%':'—','Theo số người','▤')+'</div>'+
  '<div class="card"><h2>Tổng hợp số lượng xếp loại</h2><div class="table-wrap">'+adminMonthlySummary(rows,month)+'</div></div>'+
  '<div class="card"><h2>Danh sách đánh giá từng cá nhân ('+rows.length+')</h2><div class="table-wrap">'+adminMonthlyDetail(rows,month)+'</div></div>';
 $('adminReportPrint').disabled=false;
}
function printAdminReport(){
 if(!actor?.admin||view!=='adminReport'||!adminReportResult||adminReportResult.months[0]!==period)return;
 const rows=adminMonthlyRows(),month=adminReportResult.months[0],scope=adminReportCampus==='all'?'Toàn trường':campuses[Number(adminReportCampus)];
 const header='<header class="pdf-header"><div>UBND XÃ CAO DƯƠNG<br><b>TRƯỜNG THCS CAO DƯƠNG</b><div class="pdf-rule"></div></div><div><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b><div class="pdf-rule"></div></div></header>';
 $('printRoot').innerHTML='<article class="pdf-page report-print admin-month-print">'+header+
  '<h1>BÁO CÁO KẾT QUẢ ĐÁNH GIÁ VIÊN CHỨC</h1><p class="pdf-period">'+E(reportMonthTitle(month))+'</p><p><b>Phạm vi: '+E(scope)+'</b></p>'+
  '<h3>I. Tổng hợp số lượng xếp loại</h3>'+adminMonthlySummary(rows,month)+
  '<h3>II. Danh sách kết quả đánh giá từng cá nhân</h3>'+adminMonthlyDetail(rows,month)+
  '<p>Ngày lập báo cáo: '+E(new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}).format(new Date()))+'</p>'+
  '<div class="pdf-signatures" style="--sign-count:2"><div><b>NGƯỜI LẬP BÁO CÁO</b><div class="pdf-sign-space"></div>'+E(actor.name)+'</div><div><b>HIỆU TRƯỞNG</b><div class="pdf-sign-space"></div></div></div></article>';
 const old=document.title;
 document.title='Bao_cao_DGVC_'+month+'_'+(adminReportCampus==='all'?'Toan_truong':scope.replaceAll(' ','_'));
 document.body.classList.add('report-printing');
 try{window.print()}finally{document.body.classList.remove('report-printing');document.title=old;$('printRoot').innerHTML=''}
}
const reportLabel={team:'Tổ trưởng / Tổ phó',vp:'Phó hiệu trưởng',principal:'Hiệu trưởng'};
const reportShort={'Hoàn thành xuất sắc nhiệm vụ':'HT xuất sắc','Hoàn thành tốt nhiệm vụ':'HT tốt','Hoàn thành nhiệm vụ':'HT nhiệm vụ','Không hoàn thành nhiệm vụ':'Không HT'};
function reportScopeName(){return ['TT','TP'].includes(actor.role)?actor.team:actor.role==='PHT'?campuses[actor.campus]:actor.role==='HT'?'Toàn trường':'Cá nhân'}
function reportPage(){
 if(reportOwner!==actor.id){reportOwner=actor.id;reportMode='month';reportStart=period;reportEnd=period;reportResult=null}
 if(reportMode==='month'){reportStart=period;reportEnd=period}
 if(reportMode==='range'&&!reportStart){reportStart=period.slice(0,4)+'-09';reportEnd=period}
 return heading('Báo cáo','Báo cáo kết quả đánh giá','Phạm vi: '+E(reportScopeName())+' · '+E(reportMode==='range'?'Kết quả cuối của Hiệu trưởng':reportLabel[reportStage(actor)]))+
 '<div class="card"><div class="report-controls"><div class="field"><label for="reportMode">Loại báo cáo</label><select id="reportMode" onchange="changeReportMode(this.value)"><option value="month" '+(reportMode==='month'?'selected':'')+'>Báo cáo tháng đang chọn</option><option value="range" '+(reportMode==='range'?'selected':'')+'>Tổng hợp nhiều tháng</option></select></div><div class="field"><label for="reportFrom">Từ tháng</label><input type="month" id="reportFrom" value="'+E(reportStart)+'" '+(reportMode==='month'?'disabled':'')+'></div><div class="field"><label for="reportTo">Đến tháng</label><input type="month" id="reportTo" value="'+E(reportEnd)+'" '+(reportMode==='month'?'disabled':'')+'></div><button class="button" onclick="refreshReport(true)">Xem báo cáo</button></div><p class="sub">Chọn tối đa 12 tháng liên tiếp. Danh sách lấy theo nhân sự và phân quyền hiện tại, kể cả tài khoản tạm khóa. Bảng chi tiết gồm họ tên và xếp loại từng cấp. Hồ sơ lịch sử: “từ điểm gốc” là kết quả tính theo ngưỡng của hệ thống cũ; “Thiếu dữ liệu nguồn” là chưa có căn cứ xác định kết quả.</p></div><div id="reportOutput" aria-live="polite"><div class="card">Đang tải báo cáo…</div></div>';
}
function changeReportMode(mode){reportMode=mode;if(mode==='range'){const y=Number(period.slice(0,4)),m=Number(period.slice(5));reportStart=(m>=9?y:y-1)+'-09';reportEnd=period}else reportStart=reportEnd=period;render()}
async function refreshReport(readInputs=false){
 if(view!=='summary'||!actor||!$('reportOutput'))return;
 if(readInputs&&reportMode==='range'){reportStart=$('reportFrom').value;reportEnd=$('reportTo').value}
 const months=reportMonths(reportStart,reportEnd),ticket=++reportTicket,owner=actor.id;
 reportResult=null;
 if(!months.length){$('reportOutput').innerHTML='<div class="card form-error">Vui lòng chọn khoảng tháng hợp lệ, tối đa 12 tháng.</div>';return}
 $('reportOutput').innerHTML='<div class="card">Đang tải báo cáo…</div>';
 try{let data=await fetchReportData(months);if(ticket!==reportTicket||view!=='summary'||actor?.id!==owner||!$('reportOutput'))return;reportResult=data;reportKey=months[0]+'_'+months.at(-1);renderReport()}
 catch(e){if(ticket===reportTicket&&view==='summary'&&$('reportOutput'))$('reportOutput').innerHTML='<div class="card form-error">'+E(e.message||'Không thể tải báo cáo.')+'</div>'}
}
function reportRows(source=reportResult){const q=($('reportSearch')?.value||'').trim().toLowerCase(),c=$('reportCampus')?.value||'all',t=$('reportTeam')?.value||'all';return (source?.rows||[]).filter(p=>(!q||(p.name+' '+p.team).toLowerCase().includes(q))&&(c==='all'||String(p.campus)===c)&&(t==='all'||p.team===t))}
function reportRecords(rows){return rows.flatMap(p=>p.months)}
function reportStats(rows){const records=reportRecords(rows),done=records.filter(x=>reportMode==='range'?!!finalRatingShort[x.results?.principal]:!!x.level),counts=levels.map(l=>done.filter(x=>(reportMode==='range'?x.results?.principal:x.level)===l).length);return {total:records.length,done:done.length,counts,waiting:reportMode==='range'?records.filter(x=>!finalRatingShort[x.results?.principal]&&x.status==='Chờ đánh giá').length:records.filter(x=>x.status==='Chờ đánh giá').length,missing:reportMode==='range'?records.length-done.length-records.filter(x=>!finalRatingShort[x.results?.principal]&&x.status==='Chờ đánh giá').length:records.filter(x=>['Chưa có phiếu','Chưa trình','Đã trả lại','Chưa đến cấp','Đã duyệt; thiếu dữ liệu cấp'].includes(x.status)).length}}
function reportAvg(p){const scores=p.months.filter(x=>x.level&&Number.isFinite(x.score)).map(x=>x.score);return scores.length?(scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(2):'—'}
function reportCell(x){return x.level?'<strong>'+E(x.score??'—')+'</strong><small>'+E(reportShort[x.level]||x.level)+'</small>':'<span class="sub">'+E(x.status)+'</span>'}
function reportTable(rows,months){return months.map(m=>'<section class="report-month-block"><h3>'+E(reportMonthTitle(m))+'</h3><table class="table report-table report-five"><thead><tr>'+reportExcelHead.map(h=>'<th>'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(p=>'<tr>'+reportExcelRow(p,m).map((v,i)=>'<td>'+(i===0?'<strong>'+E(v)+'</strong>':E(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></section>').join('')}
function reportFinalTable(rows,months){return '<table class="table report-table report-final"><thead><tr>'+reportFinalHead(months).map(h=>'<th>'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(p=>'<tr>'+reportFinalRow(p,months).map((v,i)=>'<td>'+(i===0?'<strong>'+E(v)+'</strong>':E(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table><p class="sub">HTXSNV: Hoàn thành xuất sắc nhiệm vụ · HTTNV: Hoàn thành tốt nhiệm vụ · HTNV: Hoàn thành nhiệm vụ · KHTNV: Không hoàn thành nhiệm vụ · —: Chưa có kết quả cuối của HT.</p>'}
function reportBreakdown(rows){const s=reportStats(rows),groupKey=['TT','TP'].includes(actor.role)?'campus':actor.role==='PHT'?'team':'campus';const groups=new Map();for(const p of rows){const k=groupKey==='campus'?campuses[p.campus]:p.team;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p)}const tr=(name,ps)=>{const x=reportStats(ps);return '<tr><td>'+E(name)+'</td><td>'+ps.length+'</td><td>'+x.total+'</td><td>'+x.done+'</td>'+x.counts.map(n=>'<td>'+n+'</td>').join('')+'<td>'+(x.total?(x.done*100/x.total).toFixed(1):'0')+'%</td></tr>'};return '<table class="table report-table"><thead><tr><th>Đơn vị</th><th>Nhân sự</th><th>Phiếu cần đánh giá</th><th>Đã đánh giá</th><th>Xuất sắc</th><th>Tốt</th><th>Hoàn thành</th><th>Không HT</th><th>Tỷ lệ</th></tr></thead><tbody>'+[...groups].map(([name,ps])=>tr(name,ps)).join('')+tr('TỔNG CỘNG',rows)+'</tbody></table>'}
function renderReport(){const d=reportResult;if(!d)return;const teams=[...new Set(d.rows.map(p=>p.team))].sort((a,b)=>a.localeCompare(b,'vi'));$('reportOutput').innerHTML='<div class="card"><div class="filters"><input type="search" id="reportSearch" placeholder="Tìm họ tên" oninput="renderReportTables()"><select id="reportCampus" onchange="renderReportTables()"><option value="all">Tất cả phân hiệu</option>'+[...new Set(d.rows.map(p=>p.campus))].map(c=>'<option value="'+c+'">'+E(campuses[c])+'</option>').join('')+'</select><select id="reportTeam" onchange="renderReportTables()"><option value="all">Tất cả tổ</option>'+teams.map(t=>'<option value="'+E(t)+'">'+E(t)+'</option>').join('')+'</select><button class="button secondary" onclick="downloadReport()">Tải Excel 2 bảng</button><button class="button secondary" onclick="printReport()">In / lưu PDF</button></div></div><div id="reportTables"></div>';renderReportTables()}
function renderReportTables(){if(!reportResult)return;const rows=reportRows(),s=reportStats(rows);$('reportTables').innerHTML='<div class="metrics">'+metric('Nhân sự',rows.length,'Theo danh sách hiện tại','♙')+metric('Đã đánh giá',s.done+'/'+s.total,'Phiếu-tháng theo báo cáo','✓')+metric('Chờ đánh giá',s.waiting,'Phiếu đã đến cấp này','◷')+metric('Chưa hoàn tất',s.missing,'Chưa trình / trả lại / chưa đến cấp','▤')+'</div><div class="card"><h2>Tổng hợp xếp loại</h2><div class="table-wrap">'+reportBreakdown(rows)+'</div><p class="sub">Số lượng xếp loại tính theo phiếu-tháng, không phải số cá nhân duy nhất. Không dùng điểm trung bình để tự động xếp loại cuối năm.</p></div><div class="card"><h2>Danh sách chi tiết từng cá nhân ('+rows.length+')</h2><div class="table-wrap">'+(reportMode==='range'&&!reportResult.months.some(m=>reportHasData(rows,m))?'<p>Chưa có kết quả đánh giá trong khoảng tháng đã chọn.</p>':(reportMode==='range'?reportFinalTable(rows,reportResult.months.filter(m=>reportHasData(rows,m))):reportTable(rows,reportResult.months)))+'</div></div>'}
async function downloadReport(){if(!reportResult)return;const owner=actor.id,month=period,source=reportResult,fromYear=Number(month.slice(0,4)),start=(Number(month.slice(5))>=9?fromYear:fromYear-1)+'-09';let months=reportMode==='range'?source.months:reportMonths(start,month);const filters={q:($('reportSearch')?.value||'').trim().toLowerCase(),c:$('reportCampus')?.value||'all',t:$('reportTeam')?.value||'all'},filter=d=>d.rows.filter(p=>(!filters.q||(p.name+' '+p.team).toLowerCase().includes(filters.q))&&(filters.c==='all'||String(p.campus)===filters.c)&&(filters.t==='all'||p.team===filters.t));try{const combined=source.months.join()===months.join()?source:await fetchReportData(months);const monthly=combined.months.includes(month)?combined:await fetchReportData([month]);if(actor?.id!==owner||view!=='summary')return;const sheets=reportExcelSheets(month,filter(monthly),months,filter(combined),reportScopeName()),bytes=reportXlsx(sheets);const url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));const a=document.createElement('a');a.href=url;a.download='Bao_cao_DGVC_'+month+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch(e){notify('Không thể xuất Excel: '+e.message)}}
function printReport(){if(!reportResult)return;const rows=reportRows(),allMonths=reportResult.months,months=reportMode==='range'?allMonths.filter(m=>reportHasData(rows,m)):allMonths;const range=allMonths[0]+(allMonths.length>1?' đến '+allMonths.at(-1):'');const header='<header class="pdf-header"><div>UBND XÃ CAO DƯƠNG<br>TRƯỜNG THCS CAO DƯƠNG</div><div><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b></div></header>';$('printRoot').innerHTML='<article class="pdf-page report-print">'+header+'<h1>'+ (reportMode==='range'?'BẢNG TỔNG HỢP CÁC THÁNG ĐÃ ĐÁNH GIÁ':'BÁO CÁO KẾT QUẢ ĐÁNH GIÁ VIÊN CHỨC')+'</h1><p class="pdf-period">'+E(range)+'</p><p>Phạm vi: '+E(reportScopeName())+'</p>'+(months.length?(reportMode==='range'?reportFinalTable(rows,months):reportTable(rows,months)):'<p>Chưa có kết quả đánh giá trong khoảng tháng đã chọn.</p>')+'<p>Người lập báo cáo: '+E(actor.name)+'</p></article>';const old=document.title;document.title='Bao_cao_DGVC_'+reportKey;document.body.classList.add('report-printing');try{window.print()}finally{document.body.classList.remove('report-printing');document.title=old}}
