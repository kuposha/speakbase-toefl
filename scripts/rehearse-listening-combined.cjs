'use strict';
// Combined review-only bank: comprehension candidate plus all 408 response ledgers.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {normalize,analyze}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_LISTENING_REHEARSAL_DIR;
assert(dir);
const json=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const originalVersion='20261128-speaking29',priorVersion='qa-listening-form18-redesign',version='qa-listening-combined-20261201';
const prior=fs.readFileSync(path.join(dir,'qa-listening-form18-redesign.js'),'utf8');
assert.equal(sha(prior),json(path.join(dir,'form18-redesign-proof.json')).sourceHash);
const report=json(process.env.QA_LISTENING_COMPLETE_REPORT);assert.equal(report.candidateSourceHash,sha(prior));assert.equal(report.comprehensionItems,720);assert.equal(report.activationAllowed,false);
const versions={'qa-listening-editorial-next':'examListeningEditorialItems','qa-listening-question-redesign':'examListeningRedesignItems','qa-listening-appointment-redesign':'examListeningAppointmentItems',[priorVersion]:'examListeningForm18Items'};
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8'),prefix=runner.slice(0,runner.indexOf('function examCounts'));
const files=['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'];
function revision(active,additional){return prefix.replace('const examBankVersion=examSpeaking29BankVersion;', 'const examBankVersion='+JSON.stringify(active)+';').replace('[examSpeaking29BankVersion]:examSpeaking29Items','[examSpeaking29BankVersion]:examSpeaking29Items,\n '+Object.entries(additional).map(([v,fn])=>JSON.stringify(v)+':'+fn).join(',\n '));}
function context(extra,rev){const c=vm.createContext({});for(const file of files)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);if(extra)vm.runInContext(extra,c);vm.runInContext(rev,c);return c;}
const ev=(c,x)=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const all=(c,v)=>ev(c,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(v)+',f,s)))');
const base=context(prior,revision(priorVersion,versions)),historic=all(base,originalVersion),before=all(base,priorVersion);
const ledgers=fs.readdirSync(path.join(root,'qa')).filter(s=>/^listening-response-screen-\d\d-\d\d\.json$/.test(s)).sort();
assert.equal(ledgers.length,5);
const rows=new Map();
for(const name of ledgers){const l=json(path.join(root,'qa',name));assert.equal(l.active,false);assert.equal(l.activationAllowed,false);for(const row of l.items){const key=row.form+':'+row.pos;assert(!rows.has(key));rows.set(key,row);}}
assert.equal(rows.size,408);
const replacements=Array.from({length:24},()=>({})),reviewRows=[];
let changes=0,topicFlags=0;
for(let f=0;f<24;f++)for(let pos=0;pos<17;pos++){
 const row=rows.get((f+1)+':'+pos),old=historic[f][1][pos];assert(row);assert.deepEqual(before[f][1][pos],old);
 assert.equal(old.type,'Listen and Choose a Response');assert.equal(old.source,row.source);assert.equal(old.answer,row.answer);assert.deepEqual(old.options.filter(x=>x!==old.answer),row.originalDistractors);
 assert(row.pragmaticRationale.trim()&&row.alternativeRationale.trim());assert.equal(row.distractors.length,3);
 const options=old.options.map(x=>x===old.answer?x:row.distractors[row.originalDistractors.indexOf(x)]);
 assert.equal(new Set(options.map(normalize)).size,4);assert.equal(options.indexOf(old.answer),old.options.indexOf(old.answer));
 const changed=JSON.stringify(options)!==JSON.stringify(old.options);assert.equal(row.decision,changed?'proposed-revision':'screened-no-new-edit');
 if(changed){replacements[f][pos]=options;changes++;}
 if(row.topicReviewFlag)topicFlags++;
 reviewRows.push({form:f+1,pos,source:old.source,audio:old.audio,question:old.ask,answer:old.answer,options,explanation:old.why,pragmaticRationale:row.pragmaticRationale,alternativeRationale:row.alternativeRationale,textScreen:row.decision,topicReviewFlag:!!row.topicReviewFlag,independentSemanticAcceptance:'pending',audioAcceptance:'pending'});
}
assert.equal(changes,56);
const generated=prior+'\nconst examListeningResponseOptions='+JSON.stringify(replacements)+';\nfunction examListeningCombinedItems(form,section){const base=examListeningForm18Items(form,section);if(section!==1)return base;return base.map((item,pos)=>Object.hasOwn(examListeningResponseOptions[form],pos)?{...item,options:examListeningResponseOptions[form][pos].slice()}:item);}\n';
const next=context(generated,revision(version,{...versions,[version]:'examListeningCombinedItems'})),after=all(next,version);
for(const v of [originalVersion,...Object.keys(versions)])assert.deepEqual(all(next,v),all(base,v));
assert.equal(historic.flat(2).length,2880);
let totalChanges=0;
for(let f=0;f<24;f++)for(let s=0;s<4;s++)for(let pos=0;pos<before[f][s].length;pos++){
 const old=before[f][s][pos],item=after[f][s][pos],opts=s===1?replacements[f][pos]:undefined;
 assert.deepEqual(item,opts?{...old,options:opts}:old);
 if(s===1){assert.equal(item.source,historic[f][s][pos].source);assert.equal(item.audio,historic[f][s][pos].audio);assert.equal(item.options.indexOf(item.answer),historic[f][s][pos].options.indexOf(historic[f][s][pos].answer));}
 if(JSON.stringify(item)!==JSON.stringify(historic[f][s][pos]))totalChanges++;
}
assert.equal(totalChanges,report.changedItems+changes);
const run=(c,a,s)=>ev(c,'(()=>{const a='+JSON.stringify(a)+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+'),attempt:a}})()');
let routes=0,historicRoutes=0;
for(let form=0;form<24;form++)for(const s of [0,1])for(const upper of [false,true]){
 const size=s===0?35:27;
 const a={form,bankVersion:priorVersion,runnerVersion:32,answers:{},sections:[s],section:0,pos:0};
 if(upper)for(let i=0;i<size;i++)a.answers[s+'-'+i]={correct:true};
 const b=run(base,a,s);
 for(const v of [originalVersion,...Object.keys(versions)]){
  const legacy={...a,bankVersion:v};assert.deepEqual(run(next,legacy,s),run(base,legacy,s));historicRoutes++;
 }
 const n=run(next,{...a,bankVersion:version},s);assert.deepEqual(n.route,b.route);
 const exp=JSON.parse(JSON.stringify(b.items));
 if(s===1)for(const [pos,opts] of Object.entries(replacements[form]))exp[pos]={...exp[pos],options:opts};
 assert.deepEqual(n.items,exp);assert.deepEqual(ev(next,'examAttemptItems('+JSON.stringify(n.attempt)+','+s+')'),n.items);routes++;
}
const b=analyze(historic),n=analyze(after);
assert(!n.queue.some(x=>x.kind==='normalized_duplicate_option'));
for(const [type,stats] of Object.entries(b.byType)){assert.equal(n.byType[type].total,stats.total);assert.deepEqual(n.byType[type].positions,stats.positions);}
for(const type of ['Listen to a Conversation','Listen to an Announcement','Listen to an Academic Talk'])assert(Math.max(...n.byType[type].lengthRankGuess)<=40);
const responseType='Listen and Choose a Response';
const proof={version,baseBankVersion:originalVersion,sourceHash:sha(generated),comprehensionItems:720,responseItems:408,responseChanges:changes,allChangedItems:totalChanges,unchangedOutsideListening:1752,unchangedAudioReferences:1128,fixedSections:96,adaptiveRoutes:routes,precedingVersionRoutes:historicRoutes,originalResponseLengthRankPercent:b.byType[responseType].lengthRankGuess,candidateResponseLengthRankPercent:n.byType[responseType].lengthRankGuess,responseTopicFlags:topicFlags,comprehensionTopicFlags:report.topicReviewFlaggedItems,textScreenComplete:true,independentSemanticAcceptance:'pending',audioAcceptance:'pending',topicDiversityReview:'pending',difficultyCalibration:'not established',active:false,activationAllowed:false};
fs.writeFileSync(path.join(dir,'qa-listening-combined.js'),generated,{flag:'wx'});
fs.writeFileSync(path.join(dir,'combined-listening-proof.json'),JSON.stringify(proof,null,2)+'\n',{flag:'wx'});
fs.writeFileSync(path.join(dir,'combined-listening-review.json'),JSON.stringify({proof,responseRows:reviewRows,comprehensionRows:report.reviewRows},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(proof,null,2));
