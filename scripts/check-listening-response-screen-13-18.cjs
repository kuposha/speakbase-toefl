'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {normalize,analyze}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..'),q=JSON.parse(fs.readFileSync(path.join(root,'qa/listening-response-screen-13-18.json'),'utf8'));
assert.equal(q.activationAllowed,false);assert.equal(q.items.length,102);
const c=vm.createContext({});for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c);
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
const ev=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const original=ev('Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examItems(f,s)))'),candidate=JSON.parse(JSON.stringify(original));
let changed=0;
for(const [i,row] of q.items.entries()){
 assert.equal(row.form,Math.floor(i/17)+13);assert.equal(row.pos,i%17);
 const old=original[row.form-1][1][row.pos];
 assert.equal(old.type,'Listen and Choose a Response');assert.equal(old.source,row.source);assert.equal(old.answer,row.answer);
 assert.deepEqual(old.options.filter(x=>x!==old.answer),row.originalDistractors);
 assert(row.pragmaticRationale.trim()&&row.alternativeRationale.trim());
 const opts=old.options.map(x=>x===old.answer?x:row.distractors[row.originalDistractors.indexOf(x)]);
 assert.equal(new Set(opts.map(normalize)).size,4);assert.equal(opts.indexOf(old.answer),old.options.indexOf(old.answer));
 candidate[row.form-1][1][row.pos]={...old,options:opts};
 if(JSON.stringify(old.options)!==JSON.stringify(opts)){changed++;assert.equal(row.decision,'proposed-revision');}else assert.equal(row.decision,'screened-no-new-edit');
}
assert.equal(changed,12);
assert.deepEqual(ev('Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examItems(f,s)))'),original);
const before=analyze(original).byType['Listen and Choose a Response'],after=analyze(candidate).byType['Listen and Choose a Response'];
assert.deepEqual(before.positions,after.positions);
assert.equal(before.total,408);
console.log(JSON.stringify({screened:102,proposedRevisions:changed,remaining:102,answerPositionsUnchanged:true,active:false,activationAllowed:false,independentSemanticAcceptance:'pending',audioAcceptance:'pending',originalLengthRankPercent:before.lengthRankGuess,candidateLengthRankPercent:after.lengthRankGuess}));
