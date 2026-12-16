/* Minimal uncompressed Open XML workbook. All cells are inline text, never formulas. */
const reportExcelHead=['Họ và tên','Kết quả tự đánh giá','Kết quả tổ đánh giá','Kết quả PHT đánh giá','Kết quả Hiệu trưởng đánh giá'];
function reportExcelRow(p,m){const r=p.months.find(x=>x.month===m)?.results||{};return [p.name,r.self||'Chưa có phiếu',r.team||'Chưa đánh giá',r.vp||'Chưa đánh giá',r.principal||'Chưa đánh giá']}
function reportMonthTitle(m){return 'THÁNG '+Number(m.slice(5))+' NĂM '+m.slice(0,4)}
function reportHasData(rows,m){return rows.some(p=>{const x=p.months.find(z=>z.month===m);return x&&Object.values(x.results||{}).some(v=>v&&v.startsWith('Hoàn thành')||v==='Không hoàn thành nhiệm vụ')})}
const finalRatingShort={'Hoàn thành xuất sắc nhiệm vụ':'HTXSNV','Hoàn thành tốt nhiệm vụ':'HTTNV','Hoàn thành nhiệm vụ':'HTNV','Không hoàn thành nhiệm vụ':'KHTNV'};
const reportRoleNames={GV:'Giáo viên',GVCN:'Giáo viên chủ nhiệm',NV:'Nhân viên',TT:'Tổ trưởng',TP:'Tổ phó',PHT:'Phó hiệu trưởng',HT:'Hiệu trưởng'};
function reportFinalHead(months){return ['Họ và tên','Chức vụ',...months.map(m=>'Tháng '+m.slice(5)+'/'+m.slice(0,4))]}
function reportFinalRow(p,months){return [p.name,reportRoleNames[p.role]||p.role,...months.map(m=>finalRatingShort[p.months.find(x=>x.month===m)?.results?.principal]||'—')]}
function reportExcelSheets(month,monthly,months,all,scope){
 const one=[{title:'BẢNG TỔNG HỢP KẾT QUẢ '+reportMonthTitle(month)},{title:'Phạm vi: '+scope},{header:true,cells:reportExcelHead},...monthly.map(p=>({cells:reportExcelRow(p,month)}))];
 const multi=[{title:'BẢNG TỔNG HỢP CÁC THÁNG ĐÃ ĐÁNH GIÁ'},{title:'Phạm vi: '+scope}];
 const ms=months.filter(m=>reportHasData(all,m));
 if(!ms.length)multi.push({title:'Chưa có kết quả đánh giá trong khoảng tháng đã chọn.'});
 if(ms.length)multi.push({header:true,cells:reportFinalHead(ms)},...all.map(p=>({cells:reportFinalRow(p,ms)})));
 return [{name:'Tháng '+month.slice(5)+'-'+month.slice(0,4),rows:one},{name:'Tổng hợp các tháng',rows:multi}];
}
function reportXml(s){return String(s??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&apos;")}
function reportSheetXml(rows,columnWidths){
 const count=Math.max(2,...rows.map(r=>r.cells?.length||1)),last=String.fromCharCode(64+count),isMulti=rows.some(r=>r.header&&r.cells?.[1]==='Chức vụ');const merges=[];const body=rows.map((r,i)=>{const n=i+1;let cells=r.cells||[r.title];if(r.title!==undefined)merges.push('A'+n+':'+last+n);return '<row r="'+n+'" ht="'+(r.title!==undefined?26:r.header?34:32)+'" customHeight="1">'+cells.map((c,j)=>'<c r="'+String.fromCharCode(65+j)+n+'" t="inlineStr" s="'+(r.title!==undefined?2:r.header?1:3)+'"><is><t xml:space="preserve">'+reportXml(c)+'</t></is></c>').join('')+'</row>'}).join('');
 const columns=columnWidths
  ? columnWidths.map((width,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+width+'" customWidth="1"/>').join('')
  : '<col min="1" max="2" width="31" customWidth="1"/>'+(count>2?'<col min="3" max="'+count+'" width="'+(isMulti?15:31)+'" customWidth="1"/>':'');
 return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"/></sheetViews><cols>'+columns+'</cols><sheetData>'+body+'</sheetData>'+(merges.length?'<mergeCells count="'+merges.length+'">'+merges.map(ref=>'<mergeCell ref="'+ref+'"/>').join('')+'</mergeCells>':'')+'<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup orientation="landscape" paperSize="9" fitToWidth="1" fitToHeight="0"/></worksheet>';
}
function reportXlsx(sheets){
 const xmlHead='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main',rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',pkg='http://schemas.openxmlformats.org/package/2006/relationships';
 const files={
 '[Content_Types].xml':xmlHead+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>',
 '_rels/.rels':xmlHead+'<Relationships xmlns="'+pkg+'"><Relationship Id="rId1" Type="'+rel+'/officeDocument" Target="xl/workbook.xml"/></Relationships>',
 'xl/workbook.xml':xmlHead+'<workbook xmlns="'+ns+'" xmlns:r="'+rel+'"><sheets>'+sheets.map((s,i)=>'<sheet name="'+reportXml(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>',
 'xl/_rels/workbook.xml.rels':xmlHead+'<Relationships xmlns="'+pkg+'">'+sheets.map((_,i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+rel+'/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rId'+(sheets.length+1)+'" Type="'+rel+'/styles" Target="styles.xml"/></Relationships>',
 'xl/styles.xml':xmlHead+'<styleSheet xmlns="'+ns+'"><fonts count="3"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/><color rgb="FFFFFFFF"/></font><font><b/><sz val="13"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF176E79"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border/><border><left style="thin"/><right style="thin"/><top style="thin"/><bottom style="thin"/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'
 };
 sheets.forEach((s,i)=>files['xl/worksheets/sheet'+(i+1)+'.xml']=reportSheetXml(s.rows,s.columnWidths));
 const enc=new TextEncoder(),chunks=[],central=[];let offset=0,cs=0;
 const crc=data=>{let c=0xffffffff;for(const b of data){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^(c&1?0xedb88320:0)}return (c^0xffffffff)>>>0};
 const bytes=(n,fn)=>{const b=new Uint8Array(n);fn(new DataView(b.buffer));return b};
 for(const [name,content] of Object.entries(files)){const n=enc.encode(name),d=enc.encode(content),check=crc(d);
  const h=bytes(30,v=>{v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint32(14,check,true);v.setUint32(18,d.length,true);v.setUint32(22,d.length,true);v.setUint16(26,n.length,true)});
  const c=bytes(46,v=>{v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);v.setUint16(6,20,true);v.setUint32(16,check,true);v.setUint32(20,d.length,true);v.setUint32(24,d.length,true);v.setUint16(28,n.length,true);v.setUint32(42,offset,true)});
  chunks.push(h,n,d);central.push(c,n);offset+=h.length+n.length+d.length;cs+=c.length+n.length;
 }
 const end=bytes(22,v=>{v.setUint32(0,0x06054b50,true);v.setUint16(8,Object.keys(files).length,true);v.setUint16(10,Object.keys(files).length,true);v.setUint32(12,cs,true);v.setUint32(16,offset,true)});
 const all=[...chunks,...central,end],out=new Uint8Array(offset+cs+22);let pos=0;for(const a of all){out.set(a,pos);pos+=a.length}return out;
}
