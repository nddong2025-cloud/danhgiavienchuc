import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
for(const file of ['web/prod.js','web/app.js']){
 const prod=file.endsWith('prod.js'),src=await readFile(file,'utf8');
 const nodes=new Map();
 const node=id=>{if(!nodes.has(id))nodes.set(id,{id,value:'',checked:false,hidden:true,disabled:false,textContent:'',innerHTML:'',addEventListener(){},showModal(){this.open=true},close(){this.open=false},querySelectorAll(){return inputs},scrollIntoView(){},focus(){}});return nodes.get(id)};
 const checks=[{value:'gv',checked:true},{value:'tt',checked:false},{value:'other',checked:false}];
 const inputs=[{value:'0',checkValidity:()=>true},{value:'0',checkValidity:()=>true}];
 const document={getElementById:node,querySelectorAll:s=>s.includes('bulk-option')?checks:inputs,body:{classList:{remove(){}}}};
 const ctx=vm.createContext({document,Intl,Date,console,setTimeout,clearTimeout,localStorage:{getItem(){return null},setItem(){}},fetch:async()=>{},window:{}});
 // Evaluate declarations without startup, use mock DOM for user-controlled review actions.
 const cutoff=prod?src.indexOf('const parts=currentMonth.split'):src.indexOf("$('period').innerHTML=Array.from");
 vm.runInContext(src.slice(0,cutoff).replace('const person=','let person=').replace('const persist=','let persist='),ctx);
 vm.runInContext(`
 const mockPeople=[{id:'pht',name:'PHT A',role:'PHT',team:'BGH',campus:1,active:true},{id:'ht',name:'HT',role:'HT',team:'BGH',campus:0,active:true},{id:'gv',name:'GV A',role:'GV',team:'A',campus:1,active:true},{id:'tt',name:'TT A',role:'TT',team:'A',campus:1,active:true},{id:'other',name:'GV B',role:'GV',team:'A',campus:2,active:true}];
 const mockForms=[{id:'gv',owner:'gv',status:'vp',version:2,scores:[4,6],reviews:[{stage:'team',level:levels[1],score:8,scores:[3,5]}],selfLevel:levels[0],history:[]},{id:'tt',owner:'tt',status:'vp',version:1,scores:[2,5],reviews:[],selfLevel:levels[2],history:[]},{id:'other',owner:'other',status:'vp',version:2,scores:[4,6],reviews:[{stage:'team',level:levels[1],score:8,scores:[3,5]}],selfLevel:levels[1],history:[]}];
 person=id=>mockPeople.find(p=>p.id===id);all=()=>mockForms;actor=mockPeople[0];view='inbox';period='2026-12';
 `,ctx);
 assert.equal(vm.runInContext("all().filter(canReview).length",ctx),2);
 vm.runInContext("copySelfScores('tt')",ctx);
 assert.deepEqual(inputs.map(x=>x.value),['2','5']);
 vm.runInContext("copySelfScores('other')",ctx);
 assert.deepEqual(inputs.map(x=>x.value),['2','5']);
 assert.match(vm.runInContext("inboxTable(all().filter(canReview),true)",ctx),/Đánh giá hàng loạt/);
 assert.doesNotMatch(vm.runInContext("inboxTable(all().filter(canReview),false)",ctx),/Đánh giá hàng loạt/);
 checks.forEach(x=>x.checked=true);
 vm.runInContext("openBulkReview()",ctx);
 assert.equal(vm.runInContext("bulkSnapshot.forms.length",ctx),2);
 assert.match(node('modal').innerHTML,/Điểm cấp chấm đầu tiên/);
 assert.match(node('modal').innerHTML,/Lấy điểm tự chấm/);
 node('bulkComment').value='Nhận xét chung';node('bulkComment0').value='Nhận xét riêng';node('bulkLevel0').value='Hoàn thành tốt nhiệm vụ';node('bulkLevel1').value='Hoàn thành nhiệm vụ';
 assert.equal(vm.runInContext("collectBulkReview()",ctx),null);
 node('bulkCopyConfirm').checked=true;
 const payload=vm.runInContext("collectBulkReview()",ctx);
 assert.equal(payload[0].scores,null);assert.equal(payload[0].comment,'Nhận xét riêng');assert.deepEqual(Array.from(payload[1].scores),[2,5]);assert.equal(payload[1].comment,'Nhận xét chung');
 node('bulkProgress');node('bulkSubmit');
 if(prod){
  vm.runInContext("var sent=[];request=async(path,b)=>{sent.push(b)};loadState=async()=>{};render=()=>{}",ctx);
  await vm.runInContext("submitBulkReview()",ctx);
  const sent=vm.runInContext("sent",ctx);assert.equal(sent.length,2);assert.equal(sent[0].owner,'gv');assert.equal(sent[0].scores,null);assert.equal(sent[1].owner,'tt');assert.equal(sent[1].version,1);
 }else{
  vm.runInContext("persist=()=>{};render=()=>{};submitBulkReview()",ctx);
  assert.equal(vm.runInContext("all()[0].status",ctx),'principal');assert.equal(vm.runInContext("all()[1].reviews[0].score",ctx),7);assert.equal(vm.runInContext("all()[2].status",ctx),'vp');
 }
 assert.match(node('modal').innerHTML,/thành công 2 phiếu/);
 vm.runInContext("actor=mockPeople[1];mockForms[0].status='principal';mockForms[1].status='principal';mockForms[2].status='principal'",ctx);
 assert.equal(vm.runInContext("all().filter(canReview).length",ctx),3);
 node('bulkAll');node('bulkCount');node('bulkStart');
 vm.runInContext("selectAllBulk(true)",ctx);assert.ok(checks.every(c=>c.checked));
 vm.runInContext("actor=mockPeople[2]",ctx);
 assert.doesNotMatch(vm.runInContext("inboxTable(all().filter(canReview),true)",ctx),/Đánh giá hàng loạt/);
 console.log('PASS bulk selection, campus scope, first-level confirmation, per-row rating, comments, and submit: '+file);
}
