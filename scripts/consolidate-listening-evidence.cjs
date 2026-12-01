'use strict';
// Consolidate evidence from all eight review ledgers, actual selected options,
// and the last rehearsed version. Nothing here changes the active bank.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),cp=require('node:child_process');
const {inputRows,verify}=require('./balance-listening-proposals.cjs');
const {analyze,normalize,overlap}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_LISTENING_REHEARSAL_DIR;
const dest=process.env.QA_LISTENING_COMPLETE_REPORT;
assert(dir&&dest);
const json=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const qa=f=>json(path.join(root,'qa',f));
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const rows=inputRows(),balanced=json(process.env.QA_LISTENING_BALANCED_REPORT);
assert.equal(rows.length,720);assert.equal(balanced.activationAllowed,false);
assert.ok(Object.values(verify(rows,balanced.selection)).every(x=>x.lengthScreenPass));
const ledgers=fs.readdirSync(path.join(root,'qa')).filter(s=>/^listening-transcript-screen-\d\d-\d\d\.json$/.test(s)).sort();
assert.equal(ledgers.length,8);
const evidence=new Map(),forms=new Set(),counts={};
for(const name of ledgers){
 const l=qa(name);assert.equal(l.activationAllowed,false);assert.equal(l.items.length,90);assert.equal(l.forms.length,3);
 for(const f of l.forms){
  assert(!forms.has(f.form));forms.add(f.form);
  assert.equal(cp.execFileSync('git',['hash-object',f.path],{cwd:root,encoding:'utf8'}).trim(),f.blob);
 }
 for(const i of l.items){
  const key=i.form+':'+i.pos;assert(!evidence.has(key));evidence.set(key,i);counts[i.decision]=(counts[i.decision]||0)+1;
 }
}
assert.equal(forms.size,24);assert.equal(evidence.size,720);
const overrides=qa('listening-semantic-overrides.json').items,exclusions=qa('listening-semantic-exclusions.json').items;
const editKeys=new Set(overrides.map(x=>x.form+':'+x.pos));assert.equal(editKeys.size,overrides.length);
const redesigns=['listening-question-redesign.json','listening-appointment-redesign.json','listening-form18-redesign.json'].flatMap(name=>{const p=qa(name);assert.equal(p.activationAllowed,false);return p.items;});
const patches=new Map(redesigns.map(i=>[i.form+':'+i.pos,i]));
assert.equal(patches.size,4);assert.equal(counts['hold-question-redesign'],patches.size);
const bankFiles=['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'];
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8'),prefix=runner.slice(0,runner.indexOf('function examCounts'));
const version='qa-listening-form18-redesign';
const generated=fs.readFileSync(path.join(dir,'qa-listening-form18-redesign.js'),'utf8');
assert.equal(sha(generated),json(path.join(dir,'form18-redesign-proof.json')).sourceHash);
function context(extra,revision){const c=vm.createContext({});for(const f of bankFiles)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c);if(extra)vm.runInContext(extra,c);vm.runInContext(revision,c);return c;}
const ev=(c,x)=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const base=context('',prefix);
const revision=prefix.replace('const examBankVersion=examSpeaking29BankVersion;', 'const examBankVersion="'+version+'";').replace('[examSpeaking29BankVersion]:examSpeaking29Items','[examSpeaking29BankVersion]:examSpeaking29Items,\n "'+version+'":examListeningForm18Items');
assert.notEqual(revision,prefix);
const next=context(generated,revision);
const all=(c,v)=>ev(c,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(v)+',f,s)))');
const original=all(base,'20261128-speaking29'),candidate=all(next,version);
assert.equal(original.flat(2).length,2880);assert.deepEqual(all(next,'20261128-speaking29'),original);
const reviewRows=[],sourceGroups=new Map(),metaQueue=[];
let changed=0,changedOptions=0;
for(let f=0;f<24;f++)for(let s=0;s<4;s++)for(let pos=0;pos<original[f][s].length;pos++){
 const old=original[f][s][pos],item=candidate[f][s][pos];
 if(s!==1||pos<17||pos>46){assert.deepEqual(item,old);continue;}
 const key=(f+1)+':'+pos,l=evidence.get(key),row=rows[f*30+pos-17],sel=balanced.selection[f*30+pos-17],patch=patches.get(key);
 assert(l&&l.ask===old.ask&&l.answer===old.answer&&old.source.includes(l.evidence)&&l.reason.trim());
 assert.equal(row.form,f);assert.equal(row.pos,pos);assert.deepEqual(l.reviewedDistractors,row.distractors);
 assert.equal(Boolean(patch),l.decision==='hold-question-redesign');
 assert.equal(editKeys.has(key),l.decision==='screened-with-overlay');
 const keyPos=old.options.indexOf(old.answer);
 const options=patch?patch.replacement.distractors.slice():old.options.map(x=>x===old.answer?x:sel.selectedDistractors[row.originalDistractors.indexOf(x)]);
 if(patch)options.splice(keyPos,0,patch.replacement.answer);
 const expected=patch?{...old,ask:patch.replacement.ask,answer:patch.replacement.answer,options,why:patch.replacement.why}:{...old,options};
 assert.deepEqual(item,expected);assert.equal(item.options.indexOf(item.answer),keyPos);
 const banned=exclusions.filter(x=>x.form===f+1&&x.pos===pos).map(x=>normalize(x.original));
 assert(item.options.every(x=>!banned.includes(normalize(x))),key+' excluded choice reappeared');
 assert.equal(new Set(item.options.map(normalize)).size,4);
 if(JSON.stringify(old)!==JSON.stringify(item))changed++;
 if(JSON.stringify(old.options)!==JSON.stringify(item.options))changedOptions++;
 const sourceKey=sha(old.source);let group=sourceGroups.get(sourceKey);
 if(!group){group={source:old.source,type:old.type,audio:old.audio,forms:[],items:[]};sourceGroups.set(sourceKey,group);}
 assert.equal(group.type,old.type);if(!group.forms.includes(f+1))group.forms.push(f+1);group.items.push(key);
 // This flag is a heuristic queue, not proof of inappropriate or invalid content.
 const meta=/\b(?:practice (?:test|exam|assessment|score)|learning (?:platform|application|resource)|timed (?:practice|mode|activity)|question (?:bank|version)|official (?:score|exam|examination)|adaptive (?:scoring|test)|test environment|simulated microphone|saved (?:learning|progress)|exam(?:ination)? interface)\b/i.test(old.source);
 if(meta)metaQueue.push(key);
 reviewRows.push({form:f+1,pos,sourceHash:sourceKey,type:old.type,question:item.ask,answer:item.answer,options:item.options,explanation:item.why,evidence:l.evidence,textScreen:l.decision,redesign:!!patch,audioAcceptance:'pending',independentSemanticAcceptance:'pending',topicReviewFlag:meta});
}
assert.equal(reviewRows.length,720);
assert.equal(counts['screened-with-overlay'],overrides.length);
const origMetrics=analyze(original),finalMetrics=analyze(candidate),metrics={};
for(const type of ['Listen to a Conversation','Listen to an Announcement','Listen to an Academic Talk']){
 const b=origMetrics.byType[type],a=finalMetrics.byType[type];assert.deepEqual(a.positions,b.positions);assert.equal(a.total,b.total);assert(Math.max(...a.lengthRankGuess)<=40);
 metrics[type]={items:a.total,originalLengthRankPercent:b.lengthRankGuess,candidateLengthRankPercent:a.lengthRankGuess,answerPositions:a.positions};
}
assert(!finalMetrics.queue.some(x=>x.kind==='normalized_duplicate_option'));
const report={schema:1,baseBankVersion:'20261128-speaking29',candidateVersion:version,sourceCommit:cp.execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),candidateSourceHash:sha(generated),forms:24,comprehensionItems:720,ledgerCounts:counts,semanticOverlays:overrides.length,excludedOriginalAlternatives:exclusions.length,questionRedesigns:patches.size,changedItems:changed,changedOptionSets:changedOptions,otherBankItemsUnchanged:2160,uniqueTranscriptTexts:sourceGroups.size,topicReviewFlaggedItems:metaQueue.length,topicReviewQueue:metaQueue,metrics,textScreenComplete:true,independentSemanticAcceptance:'pending',audioAcceptance:'pending',topicDiversityReview:'pending',difficultyCalibration:'not established',active:false,activationAllowed:false,reviewRows,sourceGroups:[...sourceGroups.values()]};
fs.writeFileSync(dest,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({...report,reviewRows:undefined,sourceGroups:undefined,topicReviewQueue:undefined},null,2));
