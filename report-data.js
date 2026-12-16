/* Pure report calculation, shared by server and isolated demo. */
function reportMonths(from,to){
 if(!/^20\d{2}-(0[1-9]|1[0-2])$/.test(from||'')||!/^20\d{2}-(0[1-9]|1[0-2])$/.test(to||'')||from>to)return [];
 const r=[];let [y,m]=from.split('-').map(Number);
 while(r.length<12){const k=y+'-'+String(m).padStart(2,'0');if(k>to)break;r.push(k);if(k===to)return r;if(++m===13){m=1;y++}}
 return [];
}
function reportStage(a){return ['TT','TP'].includes(a.role)?'team':a.role==='PHT'?'vp':'principal'}
function reportIncludes(a,p){
 if(p.role==='ADMIN'||p.role==='HT')return false;
 if(a.role==='HT')return true;
 if(a.role==='PHT')return p.campus===a.campus&&['GV','GVCN','NV','TT','TP'].includes(p.role);
 if(['TT','TP'].includes(a.role))return p.team===a.team&&['GV','GVCN','NV'].includes(p.role);
 return p.id===a.id&&['GV','GVCN','NV'].includes(a.role)
}
function buildReport(a,staff,forms,months){
 const stage=reportStage(a),peopleMap=new Map(staff.map(p=>[p.id,p])),scoped=staff.filter(p=>reportIncludes(a,p)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'vi'));
 const map=new Map(forms.map(f=>[f.owner+'|'+f.period,f]));
 const rows=scoped.map(p=>({id:p.id,name:p.name,role:p.role,team:p.team,campus:p.campus,active:p.active===undefined?true:!!p.active,months:months.map(month=>{
  const f=map.get(p.id+'|'+month);
  if(f?.legacy){const l=f.legacy,ls=l.levels,role=l.role,member=['GV','GVCN','NV'].includes(role),leader=['TT','TP'].includes(role),applies={team:member,vp:member||leader,principal:true},stepIdx={team:1,vp:2,principal:3},idx=stepIdx[stage];
   const results={self:ls[0]?(ls[0]+(l.derived?.[0]?' (từ điểm gốc)':'')):'Thiếu dữ liệu nguồn'};
   for(const step of ['team','vp','principal']){const i=stepIdx[step];results[step]=!applies[step]?'Không áp dụng':ls[i]?(ls[i]+(i===1&&l.derived?.[1]?' (từ điểm gốc)':'')):'Thiếu dữ liệu nguồn'}
   return {month,status:ls[idx]?'Đã đánh giá':'Đã duyệt; thiếu dữ liệu cấp',selfScore:l.scores[0],score:member?l.scores[1]:leader?l.scores[2]:l.finalScore,level:ls[idx],reviewer:null,results,legacy:true};
  }
  const r=f?.reviews?.find(x=>x.stage===stage);
  const status=r?'Đã đánh giá':!f?'Chưa có phiếu':f.status==='draft'?'Chưa trình':f.status==='return'?'Đã trả lại':f.status===stage?'Chờ đánh giá':'Chưa đến cấp';
  // Reports deliberately omit private draft/return content and unreached PHT/TT score data.
  const reached=!!r||f?.status===stage||stage==='principal'&&f&&!['draft','return'].includes(f.status);
  const first=reached?f?.reviews?.[0]:null;
  const selfScore=reached&&Array.isArray(f?.scores)?f.scores.reduce((s,n)=>s+Number(n),0):null;
  const score=first&&Number.isFinite(first.score)?first.score:null;
  const applies={team:['GV','GVCN','NV'].includes(p.role),vp:['GV','GVCN','NV','TT','TP'].includes(p.role),principal:true};
  const self=reached&&f?.selfLevel?f.selfLevel:!f?'Chưa có phiếu':f.status==='draft'?'Chưa trình':f.status==='return'?'Đã trả lại':'Chưa đến cấp';
  const results={self};for(const step of ['team','vp','principal'])results[step]=!applies[step]?'Không áp dụng':reached&&f?.reviews?.find(x=>x.stage===step)?.level||'Chưa đánh giá';
  return {month,status,selfScore,score,level:r?.level||null,reviewer:r?peopleMap.get(r.by)?.name||'':null,results};
 })}));
 return {stage,months,rows};
}
