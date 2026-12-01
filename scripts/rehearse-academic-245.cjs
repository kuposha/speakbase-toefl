'use strict';
// Rehearse the combined Listening and 245-question Reading review candidate.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {normalize,analyze,lengthRanks}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_LISTENING_REHEARSAL_DIR;
const json=f=>JSON.parse(fs.readFileSync(f,'utf8')),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const originalVersion='20261128-speaking29',priorVersion='qa-reading-listening-combined-20261201',version='qa-academic-245-20261201';
const prior=fs.readFileSync(path.join(dir,'qa-reading-listening-combined.js'),'utf8');
assert.equal(sha(prior),json(path.join(dir,'reading-listening-combined-proof.json')).sourceHash);
const versions={'qa-listening-editorial-next':'examListeningEditorialItems','qa-listening-question-redesign':'examListeningRedesignItems','qa-listening-appointment-redesign':'examListeningAppointmentItems','qa-listening-form18-redesign':'examListeningForm18Items','qa-listening-combined-20261201':'examListeningCombinedItems','qa-listening-form24-topics-20261201':'examListeningForm24TopicItems',[priorVersion]:'examReadingListeningCombinedItems'};
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8'),prefix=runner.slice(0,runner.indexOf('function examCounts'));
const files=['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'];
function revision(active,additional){return prefix.replace('const examBankVersion=examSpeaking29BankVersion;', 'const examBankVersion='+JSON.stringify(active)+';').replace('[examSpeaking29BankVersion]:examSpeaking29Items','[examSpeaking29BankVersion]:examSpeaking29Items,\n '+Object.entries(additional).map(([v,fn])=>JSON.stringify(v)+':'+fn).join(',\n '));}
function context(extra,rev){const c=vm.createContext({});for(const file of files)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);if(extra)vm.runInContext(extra,c);vm.runInContext(rev,c);return c;}
const ev=(c,x)=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const all=(c,v)=>ev(c,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(v)+',f,s)))');
const base=context(prior,revision(priorVersion,versions)),historic=all(base,originalVersion),before=all(base,priorVersion);
const reports=[['QA_READING_THIRD_02_07_REPORT',30],['QA_READING_THIRD_08_13_REPORT',30],['QA_READING_THIRD_14_19_REPORT',30],['QA_READING_THIRD_20_24_REPORT',25]];
const priorReport=json(path.join(dir,'reading-listening-combined-review.json'));assert.equal(priorReport.proof.reviewedAcademicItems,130);assert.equal(priorReport.proof.sourceHash,sha(prior));
const replacements=Array.from({length:24},()=>({})),seen=new Set(),reviewRows=[];
let changed=0,exactEvidence=0;
for(const [variable,count] of reports){
 const report=json(process.env[variable]);assert.equal(report.baseBankVersion,originalVersion);assert.equal(report.active,false);assert.equal(report.activationAllowed,false);assert.equal(report.selection.length,count);
 for(const row of report.selection){
  const f=row.form-1,p=row.pos,key=f+':'+p;assert(!seen.has(key));seen.add(key);
  const old=historic[f][0][p];assert.equal(old.type,'Read an Academic Passage');assert.deepEqual(old,before[f][0][p]);
  for(const k of ['source','ask','answer','why'])assert.equal(old[k],row[k]);
  if(row.evidence){assert(old.source.includes(row.evidence));exactEvidence++;}
  assert.deepEqual(old.options.filter(o=>o!==old.answer).slice().sort(),row.originalDistractors.slice().sort());
  assert.equal(row.options.length,4);assert.equal(new Set(row.options.map(normalize)).size,4);
  assert.equal(row.options.indexOf(old.answer),old.options.indexOf(old.answer));
  assert.deepEqual(row.options,old.options.map(o=>o===old.answer?o:row.selectedDistractors[row.originalDistractors.indexOf(o)]));
  if(JSON.stringify(old.options)!==JSON.stringify(row.options)){changed++;replacements[f][p]=row.options;}
  reviewRows.push({...row,independentSemanticAcceptance:'pending'});
 }
}
assert.equal(seen.size,115);assert.equal(exactEvidence,115);
for(let f=1;f<24;f++)for(let p=45;p<=49;p++)assert(seen.has(f+':'+p));
for(const row of priorReport.reviewRows){const key=(row.form-1)+':'+row.pos;assert(!seen.has(key));seen.add(key);assert.deepEqual(before[row.form-1][0][row.pos].options,row.options);reviewRows.push(row);}
assert.equal(seen.size,245);assert.equal(reviewRows.length,245);for(let f=0;f<24;f++)for(let p=40;p<=49;p++)assert(seen.has(f+':'+p));
const generated=prior+'\nconst examAcademicThirdReviewOptions='+JSON.stringify(replacements)+';\nfunction examAcademic245Items(form,section){const base=examReadingListeningCombinedItems(form,section);if(section!==0)return base;return base.map((item,pos)=>Object.hasOwn(examAcademicThirdReviewOptions[form],pos)?{...item,options:examAcademicThirdReviewOptions[form][pos].slice()}:item);}\n';
const next=context(generated,revision(version,{...versions,[version]:'examAcademic245Items'})),after=all(next,version);
for(const v of [originalVersion,...Object.keys(versions)])assert.deepEqual(all(next,v),all(base,v));
assert.equal(historic.flat(2).length,2880);
const expected=JSON.parse(JSON.stringify(before));for(let f=0;f<24;f++)for(const [pos,opts] of Object.entries(replacements[f]))expected[f][0][pos]={...expected[f][0][pos],options:opts};
assert.deepEqual(after,expected);
const run=(c,a,s)=>ev(c,'(()=>{const a='+JSON.stringify(a)+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+'),attempt:a}})()');
let routes=0,historicRoutes=0;
for(let f=0;f<24;f++)for(const s of [0,1])for(const upper of [false,true]){
 const a={form:f,bankVersion:priorVersion,runnerVersion:32,answers:{},sections:[s],section:0,pos:0};
 if(upper)for(let i=0;i<(s===0?35:27);i++)a.answers[s+'-'+i]={correct:true};
 const b=run(base,a,s);
 for(const v of [originalVersion,...Object.keys(versions)]){const old={...a,bankVersion:v};assert.deepEqual(run(next,old,s),run(base,old,s));historicRoutes++;}
 const n=run(next,{...a,bankVersion:version},s);assert.deepEqual(n.route,b.route);
 const exp=JSON.parse(JSON.stringify(b.items));if(s===0)for(const [pos,opts] of Object.entries(replacements[b.route.form]))exp[pos]={...exp[pos],options:opts};
 assert.deepEqual(n.items,exp);assert.deepEqual(ev(next,'examAttemptItems('+JSON.stringify(n.attempt)+','+s+')'),n.items);routes++;
}
const b=analyze(before),n=analyze(after);
assert(!n.queue.some(x=>x.kind==='normalized_duplicate_option'));
for(const [type,stats] of Object.entries(b.byType)){assert.equal(n.byType[type].total,stats.total);assert.deepEqual(n.byType[type].positions,stats.positions);}
const readingType='Read an Academic Passage';assert.equal(n.byType[readingType].total,360);
const ranks=(bank)=>{const total=[0,0,0,0];for(const row of reviewRows){const item=bank[row.form-1][0][row.pos];const counts=item.options.map(s=>normalize(s).split(/\s+/).filter(Boolean).length);lengthRanks(counts,item.options.indexOf(item.answer)).forEach((v,i)=>total[i]+=v);}return total.map(v=>Math.round(v*1000/245)/10);};
const proof={version,baseBankVersion:originalVersion,sourceHash:sha(generated),reviewedAcademicItems:245,exactEvidenceItems:185,priorPilotItems:60,changedReadingItems:priorReport.proof.changedReadingItems+changed,newChangedReadingItems:changed,academicBankItems:360,remainingAcademicItems:115,secondPassageCoverage:120,thirdPassageCoverage:120,firstPassageCoverage:5,allFixedItems:2880,adaptiveRoutes:routes,precedingVersionRoutes:historicRoutes,originalPilotLengthRanks:ranks(historic),candidatePilotLengthRanks:ranks(after),originalAllAcademicLengthRanks:analyze(historic).byType[readingType].lengthRankGuess,candidateAllAcademicLengthRanks:n.byType[readingType].lengthRankGuess,semanticAcceptance:'pending',audioAcceptance:'pending',difficultyCalibration:'not established',active:false,activationAllowed:false};
fs.writeFileSync(path.join(dir,'qa-academic-245.js'),generated,{flag:'wx'});
fs.writeFileSync(path.join(dir,'academic-245-proof.json'),JSON.stringify(proof,null,2)+'\n',{flag:'wx'});
fs.writeFileSync(path.join(dir,'academic-245-review.json'),JSON.stringify({proof,reviewRows},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(proof,null,2));
