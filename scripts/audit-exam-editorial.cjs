'use strict';
// Read-only editorial screening of the actual active exam bank. Not ETS calibration.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim();
const words=s=>normalize(s).split(/\s+/).filter(Boolean);
const overlap=(a,b)=>{const x=new Set(words(a)),y=new Set(words(b)),u=new Set([...x,...y]);return u.size?[...x].filter(w=>y.has(w)).length/u.size:0;};
// Expected success of picking a specified length rank; ties are broken
// uniformly, so the four probabilities sum to one per question.
function lengthRanks(lengths,key){
 const n=lengths[key],less=lengths.filter(x=>x<n).length,tied=lengths.filter(x=>x===n).length;
 return Array.from({length:4},(_,i)=>i>=less&&i<less+tied?1/tied:0);
}
function analyze(forms){
 const byType={},byForm=[],queue=[],duplicateItems=new Map(),lengthStats={};
 function flag(kind,loc,details){queue.push({kind,...loc,...details});}
 for(const [f,sections] of forms.entries())for(const [s,items] of sections.entries()){
  const counts=[0,0,0,0];let prev=-1,run=0,start=0;
  function flush(){if(run>=5)flag('same_key_run',{form:f+1,section:s+1,item:start+1},{option:prev+1,run});}
  for(const [i,item] of items.entries()){
   if(!item.options){flush();run=0;prev=-1;continue;}
   const loc={form:f+1,section:s+1,item:i+1,type:item.type},opts=item.options;
   assert.equal(opts.length,4);const key=opts.indexOf(item.answer);assert.ok(key>=0);
   const bucket=byType[item.type]??={total:0,positions:[0,0,0,0],uniqueLongest:0,uniqueShortest:0,lengthRankHits:[0,0,0,0]};
   bucket.total++;bucket.positions[key]++;counts[key]++;
   if(key===prev)run++;else{flush();prev=key;run=1;start=i;}
   const canon=opts.map(normalize);
   if(new Set(canon).size!==4)flag('normalized_duplicate_option',loc,{options:opts});
   const lengths=opts.map(v=>words(v).length),others=lengths.filter((_,k)=>k!==key);
   lengthRanks(lengths,key).forEach((v,i)=>bucket.lengthRankHits[i]+=v);
   if(lengths[key]>Math.max(...others))bucket.uniqueLongest++;
   if(lengths[key]<Math.min(...others)){
    bucket.uniqueShortest++;
    if(['Listen to a Conversation','Listen to an Announcement','Listen to an Academic Talk'].includes(item.type))flag('correct_option_uniquely_shortest',loc,{wordCounts:lengths,correctPosition:key+1});
   }
   if(lengths[key]>=8&&lengths[key]>=2*Math.max(1,...others))flag('correct_option_length_outlier',loc,{wordCounts:lengths,correctPosition:key+1});
   for(let j=0;j<4;j++)for(let k=j+1;k<4;k++)if(canon[j]!==canon[k]&&words(opts[j]).length>=5&&words(opts[k]).length>=5&&overlap(opts[j],opts[k])>=.85)flag('near_duplicate_options',loc,{positions:[j+1,k+1],options:[opts[j],opts[k]]});
   const identity=JSON.stringify([item.type,normalize(item.source),normalize(item.ask)]);
   if(duplicateItems.has(identity))flag('normalized_duplicate_item',loc,{other:duplicateItems.get(identity)});
   else duplicateItems.set(identity,loc);
  }
  flush();
  if(counts.some(Boolean))byForm.push({form:f+1,section:s+1,total:counts.reduce((a,b)=>a+b,0),positions:counts});
 }
 for(const [type,b] of Object.entries(byType)){
  const fractions=b.positions.map(n=>n/b.total);
  b.lengthRankGuess=b.lengthRankHits.map(n=>Math.round(1000*n/b.total)/10);
  if(b.total>=40&&Math.max(...b.lengthRankGuess)>40)flag('length_rank_concentration',{type},{total:b.total,rankGuessPercent:b.lengthRankGuess});
  if(b.total>=40&&Math.max(...fractions)>.4)flag('answer_position_concentration',{type},{total:b.total,positions:b.positions});
  if(b.total>=40&&b.uniqueLongest/b.total>.55)flag('answer_length_concentration',{type},{total:b.total,uniqueLongest:b.uniqueLongest});
  if(b.total>=40&&b.uniqueShortest/b.total>.55)flag('shortest_answer_concentration',{type},{total:b.total,uniqueShortest:b.uniqueShortest});
 }
 return {byType,byForm,queue,summary:Object.fromEntries([...new Set(queue.map(x=>x.kind))].sort().map(k=>[k,queue.filter(x=>x.kind===k).length]))};
}
function selfTest(){
 assert.deepEqual(lengthRanks([2,4,4,7],1),[0,.5,.5,0]);
 assert.deepEqual(lengthRanks([3,3,3,3],0),[.25,.25,.25,.25]);
 assert.deepEqual(lengthRanks([2,3,4,5],2),[0,0,1,0]);
 const mk=(i,answer=0)=>({type:'synthetic',source:'Text '+i,ask:'Which option?',options:['A distinct answer','A different answer','The third choice','The last choice'],answer:['A distinct answer','A different answer','The third choice','The last choice'][answer]});
 const a=analyze([[Array.from({length:6},(_,i)=>mk(i))]]);
 assert.deepEqual(a.byType.synthetic.positions,[6,0,0,0]);assert.equal(a.summary.same_key_run,1);
 const bad=mk(1);bad.options[1]='A DISTINCT ANSWER!';assert.equal(analyze([[[bad]]]).summary.normalized_duplicate_option,1);
 assert.equal(analyze([[[mk(1),mk(1,1)]]]).summary.normalized_duplicate_item,1);
 assert.ok(!analyze([[Array.from({length:8},(_,i)=>mk(i,i%4))]]).queue.length);
}
function reviewPilot(forms,filename){
 const pilot=JSON.parse(fs.readFileSync(path.join(root,'qa/'+filename),'utf8'));
 assert.equal(pilot.baseBankVersion,'20261128-speaking29');assert.equal(pilot.items.length,30);
 assert.deepEqual(pilot.items.map(r=>r.pos),Array.from({length:30},(_,i)=>i+17));
 assert.ok(Number.isInteger(pilot.form)&&pilot.form>=1&&pilot.form<=24);
 const before=forms[pilot.form-1][1].slice(17),after=pilot.items.map((row,i)=>{
  const old=before[i];assert.equal(row.form,pilot.form-1);assert.equal(row.source,old.source);assert.equal(row.ask,old.ask);assert.equal(row.answer,old.answer);
  assert.deepEqual([...row.originalDistractors].sort(),old.options.filter(x=>x!==old.answer).sort());
  assert.equal(row.distractors.length,3);assert.ok(row.rationale.trim());
  let n=0;const options=old.options.map(x=>x===old.answer?x:row.distractors[n++]);
  assert.equal(new Set(options.map(normalize)).size,4);
  return {...old,options};
 });
 const metric=items=>analyze([[items]]).byType;
 const prev=metric(before),next=metric(after);
 const total=(m,k)=>Object.values(m).reduce((a,b)=>a+b[k],0);
 assert.ok(total(next,'uniqueShortest')<total(prev,'uniqueShortest'),'Pilot did not reduce shortest-answer cue');
 assert.ok(total(next,'uniqueShortest')<=9&&total(next,'uniqueLongest')<=9,'Pilot must not exchange a shortest cue for a longest cue');
 for(const k of Object.keys(prev)){assert.deepEqual(next[k].positions,prev[k].positions);assert.equal(next[k].total,prev[k].total);}
 return {form:pilot.form,status:pilot.status,items:30,before:prev,after:next,shortestBefore:total(prev,'uniqueShortest'),shortestAfter:total(next,'uniqueShortest'),longestBefore:total(prev,'uniqueLongest'),longestAfter:total(next,'uniqueLongest')};
}
function main(){
 selfTest();
 const c=vm.createContext({});
 for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
 const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
 const forms=JSON.parse(vm.runInContext('JSON.stringify(Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examItems(f,s))))',c));
 assert.equal(forms.length,24);assert.equal(forms.flat(2).length,2880);
 const report={bankVersion:vm.runInContext('examBankVersion',c),forms:24,items:2880,scope:'Active fixed bank; adaptive tails reuse these items. Heuristic signals only, not verified errors or calibration.',...analyze(forms)};
 const filenames=['listening-distractor-pilot.json',...fs.readdirSync(path.join(root,'qa')).filter(name=>/^listening-distractor-form-\d{2}\.json$/.test(name)).sort()];
 report.pilots=filenames.map(filename=>reviewPilot(forms,filename));
 assert.equal(new Set(report.pilots.map(p=>p.form)).size,report.pilots.length);
 report.pilot=report.pilots[0];
 report.pilotTotals={forms:report.pilots.length,items:report.pilots.length*30,shortestBefore:report.pilots.reduce((n,p)=>n+p.shortestBefore,0),shortestAfter:report.pilots.reduce((n,p)=>n+p.shortestAfter,0),longestBefore:report.pilots.reduce((n,p)=>n+p.longestBefore,0),longestAfter:report.pilots.reduce((n,p)=>n+p.longestAfter,0)};
 // A review-only proposal is never allowed to imply methodological approval.
 const rankSummary={};
 for(const p of report.pilots)for(const type of Object.keys(p.before)){
  const b=rankSummary[type]??={total:0,before:[0,0,0,0],after:[0,0,0,0]};
  b.total+=p.before[type].total;
  for(let i=0;i<4;i++){b.before[i]+=p.before[type].lengthRankHits[i];b.after[i]+=p.after[type].lengthRankHits[i];}
 }
 report.pilotRankRisk=Object.fromEntries(Object.entries(rankSummary).map(([type,b])=>{
  const pct=arr=>arr.map(n=>Math.round(n*1000/b.total)/10);
  return [type,{total:b.total,before:pct(b.before),after:pct(b.after),needsRebalance:Math.max(...pct(b.after))>40}];
 }));
 report.pilotReadyForActivation=false;
 report.choiceItems=Object.values(report.byType).reduce((n,b)=>n+b.total,0);
 const dest=process.env.QA_EXAM_REPORT||path.join(root,'qa-exam-editorial.json');
 fs.writeFileSync(dest,JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({bankVersion:report.bankVersion,choiceItems:report.choiceItems,byType:report.byType,summary:report.summary,pilotTotals:report.pilotTotals,pilotRankRisk:report.pilotRankRisk,pilotReadyForActivation:report.pilotReadyForActivation,pilots:report.pilots,firstFlags:report.queue.filter(x=>x.kind!=='correct_option_uniquely_shortest').slice(0,12)},null,2));
}
if(require.main===module)main();
module.exports={analyze,normalize,overlap,lengthRanks,selfTest};
