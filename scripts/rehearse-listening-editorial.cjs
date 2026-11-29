'use strict';
// Rehearse the REAL full proposed bank in an isolated VM. Never publish,
// mutate the active source arrays, or mark semantic review as complete.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {inputRows,verify}=require('./balance-listening-proposals.cjs');
const {analyze}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..');
const reportPath=process.env.QA_LISTENING_BALANCED_REPORT;
const out=process.env.QA_LISTENING_REHEARSAL_DIR;
assert.ok(reportPath&&out,'Review-only output paths required');
assert.ok(!fs.existsSync(out),'Refuse existing output directory');
const report=JSON.parse(fs.readFileSync(reportPath,'utf8'));
const rows=inputRows();
assert.equal(report.baseBankVersion,'20261128-speaking29');
assert.equal(report.items,720);
assert.equal(report.selection.length,720);
assert.equal(rows.length,720);
assert.deepEqual(report.forms,Array.from({length:24},(_,i)=>i+1));
assert.equal(report.active,false);assert.equal(report.activationAllowed,false);
assert.equal(report.semanticAcceptance,'pending');
const metrics=verify(rows,report.selection);
assert.deepEqual(metrics,report.groups);
assert.ok(Object.values(metrics).every(m=>m.lengthScreenPass));
const bankFiles=['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'];
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8');
const prefix=runner.slice(0,runner.indexOf('function examCounts'));
function context(){
 const c=vm.createContext({});
 for(const f of bankFiles)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
 return c;
}
const old=context();
vm.runInContext(prefix,old);
const evaluate=(c,e)=>JSON.parse(vm.runInContext('JSON.stringify('+e+')',c));
const original=evaluate(old,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examItems(f,s)))');
assert.equal(original.flat(2).length,2880);
const replacements=Array.from({length:24},()=>({}));
const queue=[];
for(const [i,row] of report.selection.entries()){
 const form=row.form-1,pos=row.pos;
 assert.equal(form,Math.floor(i/30));assert.equal(pos,17+i%30);
 const item=original[form][1][pos];
 for(const k of ['source','ask','answer'])assert.equal(item[k],row[k]);
 const oldDs=item.options.filter(o=>o!==item.answer);
 assert.deepEqual([...oldDs].sort(),[...row.originalDistractors].sort());
 // Match existing distractors by literal value, never by display position.
 // This preserves the old order and the correct option position even for
 // banks whose original alternatives were shuffled before presentation.
 const options=item.options.map(o=>o===item.answer?o:row.selectedDistractors[row.originalDistractors.indexOf(o)]);
 assert.ok(options.every(x=>typeof x==='string'&&x.trim()));
 assert.equal(options.indexOf(item.answer),item.options.indexOf(item.answer));
 if(JSON.stringify(options)!==JSON.stringify(item.options))replacements[form][pos]=options;
 queue.push({form:row.form,pos:pos+1,type:item.type,source:item.source,question:item.ask,answer:item.answer,originalOptions:item.options,proposedOptions:options,explanation:item.why,audio:item.audio,semanticReview:'pending'});
}
const version='qa-listening-editorial-next';
const overlay="'use strict';\nconst examListeningEditorialOptions="+JSON.stringify(replacements)+";\nfunction examListeningEditorialItems(form,section){const base=examSpeaking29Items(form,section);if(section!==1)return base;return base.map((item,pos)=>Object.hasOwn(examListeningEditorialOptions[form],pos)?{...item,options:examListeningEditorialOptions[form][pos].slice()}:item);}\n";
const revision=prefix.replace('const examBankVersion=examSpeaking29BankVersion;', "const examBankVersion='"+version+"';").replace('[examSpeaking29BankVersion]:examSpeaking29Items',"[examSpeaking29BankVersion]:examSpeaking29Items,\n '"+version+"':examListeningEditorialItems");
assert.notEqual(revision,prefix);
const next=context();
vm.runInContext(overlay,next,{filename:'qa-listening-editorial.js'});
vm.runInContext(revision,next);
assert.equal(vm.runInContext('examBankVersion',next),version);
const current=evaluate(next,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examItems(f,s)))');
let changed=0,fixed=0,routes=0;
function compare(oldItems,newItems,form,s,start=0){
 assert.equal(oldItems.length,newItems.length);
 for(let i=0;i<oldItems.length;i++){
  const item=oldItems[i],expected=s===1?replacements[form][i+start]:undefined;
  assert.deepEqual(newItems[i],expected?{...item,options:expected}:item);
 }
}
for(let f=0;f<24;f++){
 for(let s=0;s<4;s++){
  assert.deepEqual(evaluate(next,'examAttemptItems({form:'+f+',bankVersion:"20261128-speaking29",runnerVersion:31},'+s+')'),original[f][s]);
  compare(original[f][s],current[f][s],f,s);
  changed+=current[f][s].filter((x,i)=>JSON.stringify(x)!==JSON.stringify(original[f][s][i])).length;
  fixed++;
 }
 for(const s of [0,1])for(const upper of [false,true]){
  const a={form:f,bankVersion:'20261128-speaking29',runnerVersion:32,answers:{},sections:[s],section:0,pos:0};
  const size=s===0?35:27;
  if(upper)for(let i=0;i<size;i++)a.answers[s+'-'+i]={correct:true};
  const j=JSON.stringify(a);
  const oldRoute=evaluate(old,'(()=>{const a='+j+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+'),attempt:a}})()');
  assert.deepEqual(evaluate(next,'examAttemptItems('+j+','+s+')'),evaluate(old,'examAttemptItems('+j+','+s+')'));
  assert.deepEqual(evaluate(next,'examAttemptItems('+JSON.stringify(oldRoute.attempt)+','+s+')'),oldRoute.items);
  const fresh={...a,bankVersion:version};
  const updated=evaluate(next,'(()=>{const a='+JSON.stringify(fresh)+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+'),attempt:a}})()');
  assert.deepEqual(updated.route,oldRoute.route);
  compare(oldRoute.items.slice(0,size),updated.items.slice(0,size),f,s);
  compare(oldRoute.items.slice(size),updated.items.slice(size),updated.route.form,s,size);
  assert.deepEqual(evaluate(next,'examAttemptItems('+JSON.stringify(updated.attempt)+','+s+')'),updated.items);
  routes++;
 }
}
assert.equal(changed,replacements.reduce((n,f)=>n+Object.keys(f).length,0));
assert.ok(changed>0&&changed<=720);
assert.deepEqual(evaluate(next,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems("20261128-speaking29",f,s)))'),original);
const audit=analyze(current),before=analyze(original);
for(const type of Object.keys(before.byType)){
 assert.deepEqual(audit.byType[type].positions,before.byType[type].positions);
 assert.equal(audit.byType[type].total,before.byType[type].total);
}
for(const type of ['Listen to a Conversation','Listen to an Announcement','Listen to an Academic Talk'])assert.ok(Math.max(...audit.byType[type].lengthRankGuess)<=40);
assert.ok(!audit.queue.some(x=>x.kind==='normalized_duplicate_option'));
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const proof={baseBankVersion:report.baseBankVersion,candidateVersion:version,items:720,changed,fixedSections:fixed,adaptiveBranches:routes,sourceHash:sha(overlay),reviewQueueHash:sha(JSON.stringify(queue)),lengthRankScreen:true,semanticAcceptance:'pending',active:false,activationAllowed:false,byType:Object.fromEntries(['Listen to a Conversation','Listen to an Announcement','Listen to an Academic Talk'].map(t=>[t,{before:before.byType[t].lengthRankGuess,after:audit.byType[t].lengthRankGuess}]))};
fs.mkdirSync(out,{recursive:false});
fs.writeFileSync(path.join(out,'qa-listening-editorial.js'),overlay,{flag:'wx'});
fs.writeFileSync(path.join(out,'semantic-review.json'),JSON.stringify(queue,null,2)+'\n',{flag:'wx'});
fs.writeFileSync(path.join(out,'proof.json'),JSON.stringify(proof,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(proof,null,2));
