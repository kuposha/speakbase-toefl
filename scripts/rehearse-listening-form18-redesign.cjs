'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {normalize,analyze}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_LISTENING_REHEARSAL_DIR;
assert(dir);const p=JSON.parse(fs.readFileSync(path.join(root,'qa/listening-form18-redesign.json'),'utf8'));
assert.equal(p.active,false);assert.equal(p.activationAllowed,false);assert.equal(p.semanticAcceptance,'pending');
assert.equal(p.items.length,2);assert.deepEqual(p.items.map(x=>[x.form,x.pos]),[[18,17],[18,29]]);
const held=JSON.parse(fs.readFileSync(path.join(root,'qa/listening-transcript-screen-16-18.json'),'utf8')).items.filter(x=>x.decision==='hold-question-redesign');
assert.deepEqual(held.map(x=>[x.form,x.pos]),p.items.map(x=>[x.form,x.pos]));
const first=fs.readFileSync(path.join(dir,'qa-listening-appointment-redesign.js'),'utf8'),proof=JSON.parse(fs.readFileSync(path.join(dir,'appointment-redesign-proof.json'),'utf8'));
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
assert.equal(sha(first),proof.sourceHash);
const files=['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'];
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8');
const prefix=runner.slice(0,runner.indexOf('function examCounts'));
function context(extra,revision){const c=vm.createContext({});for(const file of files)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);if(extra)vm.runInContext(extra,c);vm.runInContext(revision,c);return c;}
const ev=(c,x)=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const original=context('',prefix);
const replacements={};
for(const item of p.items){
 const f=item.form-1,pos=item.pos;
 const old=ev(original,'examVersionedItems('+JSON.stringify(p.baseBankVersion)+','+f+',1)')[pos];
 for(const k of ['source','ask','answer'])assert.equal(old[k],item.original[k]);
 assert.deepEqual(old.options.filter(x=>x!==old.answer).sort(),item.original.distractors.slice().sort());
 assert(old.source.includes(pos===17?"Don't remove it just because it is unusual.":"Submitting a preference form does not guarantee a particular room."));
 const key=old.options.indexOf(old.answer);
 const options=item.replacement.distractors.slice();options.splice(key,0,item.replacement.answer);
 assert.equal(new Set(options.map(normalize)).size,4);assert.equal(options.indexOf(item.replacement.answer),key);
 replacements[pos]={ask:item.replacement.ask,answer:item.replacement.answer,options,why:item.replacement.why};
}
const second=first+'\nconst examListeningForm18Patch='+JSON.stringify(replacements)+';\nfunction examListeningForm18Items(form,section){const base=examListeningAppointmentItems(form,section);return form===17&&section===1?base.map((item,pos)=>Object.hasOwn(examListeningForm18Patch,pos)?{...item,...examListeningForm18Patch[pos],options:examListeningForm18Patch[pos].options.slice()}:item):base;}\n';
const baseRevision=prefix.replace('const examBankVersion=examSpeaking29BankVersion;', 'const examBankVersion='+JSON.stringify(p.overlayBase)+';').replace('[examSpeaking29BankVersion]:examSpeaking29Items','[examSpeaking29BankVersion]:examSpeaking29Items,\n "qa-listening-editorial-next":examListeningEditorialItems,\n "qa-listening-question-redesign":examListeningRedesignItems,\n '+JSON.stringify(p.overlayBase)+':examListeningAppointmentItems');
const nextRevision=baseRevision.replace('const examBankVersion='+JSON.stringify(p.overlayBase)+';', 'const examBankVersion='+JSON.stringify(p.candidateVersion)+';').replace(JSON.stringify(p.overlayBase)+':examListeningAppointmentItems',JSON.stringify(p.overlayBase)+':examListeningAppointmentItems,\n '+JSON.stringify(p.candidateVersion)+':examListeningForm18Items');
const base=context(first,baseRevision),next=context(second,nextRevision);
const all=(c,version)=>ev(c,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(version)+',f,s)))');
const historic=all(original,p.baseBankVersion),before=all(base,p.overlayBase),after=all(next,p.candidateVersion);
assert.deepEqual(all(next,p.baseBankVersion),historic);
assert.deepEqual(all(next,p.overlayBase),before);
for(const v of ['qa-listening-editorial-next','qa-listening-question-redesign'])assert.deepEqual(all(next,v),all(base,v));
const expected=JSON.parse(JSON.stringify(before));for(const [pos,replacement] of Object.entries(replacements)){expected[17][1][pos]={...expected[17][1][pos],...replacement};assert.equal(after[17][1][pos].audio,historic[17][1][pos].audio);assert.equal(after[17][1][pos].source,historic[17][1][pos].source);}
assert.deepEqual(after,expected);
const run=(c,a,s)=>ev(c,'(()=>{const a='+JSON.stringify(a)+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+'),attempt:a}})()');
let routes=0;
for(let form=0;form<24;form++)for(const s of [0,1])for(const upper of [false,true]){
 const size=s===0?35:27;
 const a={form,bankVersion:p.overlayBase,runnerVersion:32,answers:{},sections:[s],section:0,pos:0};
 if(upper)for(let i=0;i<size;i++)a.answers[s+'-'+i]={correct:true};
 const b=run(base,a,s);
 assert.deepEqual(run(next,a,s),b);
 const n=run(next,{...a,bankVersion:p.candidateVersion},s);
 assert.deepEqual(n.route,b.route);
 const exp=JSON.parse(JSON.stringify(b.items));
 if(s===1){if(form===17)exp[17]={...exp[17],...replacements[17]};if(b.route.form===17)exp[29]={...exp[29],...replacements[29]};}
 assert.deepEqual(n.items,exp);
 assert.deepEqual(ev(next,'examAttemptItems('+JSON.stringify(n.attempt)+','+s+')'),n.items);
 routes++;
}
const metrics=analyze(after);
assert.ok(!metrics.queue.some(x=>x.kind==='normalized_duplicate_option'));
for(const type of ['Listen to a Conversation','Listen to an Announcement','Listen to an Academic Talk'])assert(Math.max(...metrics.byType[type].lengthRankGuess)<=40);
const report={version:p.candidateVersion,sourceHash:sha(second),questionRedesigns:2,fixedSections:96,adaptiveBranches:routes,oldVersionsRetained:true,semanticAcceptance:'pending',active:false,activationAllowed:false};
fs.writeFileSync(path.join(dir,'qa-listening-form18-redesign.js'),second,{flag:'wx'});
fs.writeFileSync(path.join(dir,'form18-redesign-proof.json'),JSON.stringify(report,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(report));
