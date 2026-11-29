'use strict';
// Read-only editorial screening of the actual active exam bank. Not ETS calibration.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim();
const words=s=>normalize(s).split(/\s+/).filter(Boolean);
const overlap=(a,b)=>{const x=new Set(words(a)),y=new Set(words(b)),u=new Set([...x,...y]);return u.size?[...x].filter(w=>y.has(w)).length/u.size:0;};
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
   const bucket=byType[item.type]??={total:0,positions:[0,0,0,0],uniqueLongest:0,uniqueShortest:0};
   bucket.total++;bucket.positions[key]++;counts[key]++;
   if(key===prev)run++;else{flush();prev=key;run=1;start=i;}
   const canon=opts.map(normalize);
   if(new Set(canon).size!==4)flag('normalized_duplicate_option',loc,{options:opts});
   const lengths=opts.map(v=>words(v).length),others=lengths.filter((_,k)=>k!==key);
   if(lengths[key]>Math.max(...others))bucket.uniqueLongest++;
   if(lengths[key]<Math.min(...others))bucket.uniqueShortest++;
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
  if(b.total>=40&&Math.max(...fractions)>.4)flag('answer_position_concentration',{type},{total:b.total,positions:b.positions});
  if(b.total>=40&&b.uniqueLongest/b.total>.55)flag('answer_length_concentration',{type},{total:b.total,uniqueLongest:b.uniqueLongest});
 }
 return {byType,byForm,queue,summary:Object.fromEntries([...new Set(queue.map(x=>x.kind))].sort().map(k=>[k,queue.filter(x=>x.kind===k).length]))};
}
function selfTest(){
 const mk=(i,answer=0)=>({type:'synthetic',source:'Text '+i,ask:'Which option?',options:['A distinct answer','A different answer','The third choice','The last choice'],answer:['A distinct answer','A different answer','The third choice','The last choice'][answer]});
 const a=analyze([[Array.from({length:6},(_,i)=>mk(i))]]);
 assert.deepEqual(a.byType.synthetic.positions,[6,0,0,0]);assert.equal(a.summary.same_key_run,1);
 const bad=mk(1);bad.options[1]='A DISTINCT ANSWER!';assert.equal(analyze([[[bad]]]).summary.normalized_duplicate_option,1);
 assert.equal(analyze([[[mk(1),mk(1,1)]]]).summary.normalized_duplicate_item,1);
 assert.ok(!analyze([[Array.from({length:8},(_,i)=>mk(i,i%4))]]).queue.length);
}
function main(){
 selfTest();
 const c=vm.createContext({});
 for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
 const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
 const forms=JSON.parse(vm.runInContext('JSON.stringify(Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examItems(f,s))))',c));
 assert.equal(forms.length,24);assert.equal(forms.flat(2).length,2880);
 const report={bankVersion:vm.runInContext('examBankVersion',c),forms:24,items:2880,scope:'Active fixed bank; adaptive tails reuse these items. Heuristic signals only, not verified errors or calibration.',...analyze(forms)};
 report.choiceItems=Object.values(report.byType).reduce((n,b)=>n+b.total,0);
 const dest=process.env.QA_EXAM_REPORT||path.join(root,'qa-exam-editorial.json');
 fs.writeFileSync(dest,JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({bankVersion:report.bankVersion,choiceItems:report.choiceItems,byType:report.byType,summary:report.summary,firstFlags:report.queue.slice(0,12)},null,2));
}
if(require.main===module)main();
module.exports={analyze,normalize,overlap,selfTest};
