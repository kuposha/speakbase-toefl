'use strict';
// Review-only academic Reading pilot. Never edit the active bank.
// Select only existing authored alternatives; test all source identities
// and preserve exact key position. Length rank is a heuristic, not validity.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {normalize,overlap,lengthRanks}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..');
const count=s=>normalize(s).split(/\s+/).filter(Boolean).length;
const ranks=(answer,ds)=>lengthRanks([answer,...ds].map(count),0);
function choices(row){
 return Array.from({length:8},(_,mask)=>{
  const ds=row.originalDistractors.map((s,i)=>mask&(1<<i)?row.distractors[i]:s);
  const all=[row.answer,...ds];
  if(new Set(all.map(normalize)).size!==4||all.some((x,i)=>all.slice(i+1).some(y=>overlap(x,y)>=.8)))return null;
  return {mask,ds,rank:ranks(row.answer,ds)};
 }).filter(Boolean);
}
const groups=r=>['all',r.kind,'form-'+r.form];
function balance(rows){
 const data=rows.map(row=>({row,choices:choices(row),groups:groups(row)}));
 assert.ok(data.every(x=>x.choices.length),'No distinct options');
 const counts=new Map();
 for(const x of data)for(const k of x.groups)counts.set(k,(counts.get(k)||0)+1);
 const score=(k,v)=>v.reduce((n,x)=>n+(x-counts.get(k)/4)**2,0)/counts.get(k)*(k==='all'?4:k.startsWith('form-')?.15:1);
 let best;
 for(let seed=0;seed<8;seed++){
  const pick=data.map(x=>x.choices.find(c=>c.mask===seed)||x.choices[0]);
  const sum=new Map([...counts.keys()].map(k=>[k,[0,0,0,0]]));
  data.forEach((x,i)=>x.groups.forEach(k=>pick[i].rank.forEach((n,j)=>sum.get(k)[j]+=n)));
  for(let pass=0;pass<70;pass++){
   let changed=false;
   for(let j=0;j<data.length;j++){
    const i=pass%2?data.length-j-1:j,x=data[i],cur=pick[i];
    const residual=x.groups.map(k=>sum.get(k).map((v,n)=>v-cur.rank[n]));
    let next=cur,low=x.groups.reduce((n,k)=>n+score(k,sum.get(k)),0);
    for(const c of x.choices){
     const n=x.groups.reduce((v,k,b)=>v+score(k,residual[b].map((p,t)=>p+c.rank[t])),0);
     if(n<low-1e-10){low=n;next=c;}
    }
    if(next!==cur){changed=true;pick[i]=next;x.groups.forEach((k,b)=>sum.set(k,residual[b].map((v,j)=>v+next.rank[j])));}
   }
   if(!changed)break;
  }
  const total=[...sum].reduce((n,[k,v])=>n+score(k,v),0);
  if(!best||total<best.total)best={total,pick};
 }
 return best.pick.map(x=>({mask:x.mask,selectedDistractors:x.ds}));
}
function audit(rows,picks){
 assert.equal(rows.length,picks.length);
 const summary=new Map();
 for(const [i,row] of rows.entries()){
  const p=picks[i];assert.ok(Number.isInteger(p.mask)&&p.mask>=0&&p.mask<=7);
  const allowed=choices(row).find(x=>x.mask===p.mask);assert.ok(allowed,'invalid choice mask');
  assert.deepEqual(p.selectedDistractors,allowed.ds);
  for(const k of groups(row)){
   if(!summary.has(k))summary.set(k,{total:0,before:[0,0,0,0],raw:[0,0,0,0],selected:[0,0,0,0]});
   const b=summary.get(k);b.total++;
   for(const [field,ds] of [['before',row.originalDistractors],['raw',row.distractors],['selected',p.selectedDistractors]])ranks(row.answer,ds).forEach((v,j)=>b[field][j]+=v);
  }
 }
 return Object.fromEntries([...summary].map(([k,b])=>{const pct=a=>a.map(v=>Math.round(v*1000/b.total)/10);return [k,{total:b.total,before:pct(b.before),raw:pct(b.raw),selected:pct(b.selected),lengthScreenPass:Math.max(...b.selected)/b.total<=.4}]}));
}
const proposal=JSON.parse(fs.readFileSync(path.join(root,'qa/reading-academic-first-08-24.json'),'utf8'));
assert.equal(proposal.baseBankVersion,'20261128-speaking29');assert.equal(proposal.active,false);assert.equal(proposal.semanticAcceptance,'pending');
const rows=proposal.items;
assert.equal(rows.length,85);
const c=vm.createContext({});
for(const file of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c,{filename:file});
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
const forms=JSON.parse(vm.runInContext('JSON.stringify(Array.from({length:24},(_,f)=>examVersionedItems("20261128-speaking29",f,0)))',c));
const seen=new Set(),types=['detail','vocab','inference','purpose','main'];
for(const row of rows){
 assert.ok(Number.isInteger(row.form)&&row.form>=8&&row.form<=24);
 assert.ok(Number.isInteger(row.pos)&&row.pos>=35&&row.pos<=39);
 const id=row.form+':'+row.pos;assert.ok(!seen.has(id));seen.add(id);
 assert.equal(row.kind,types[row.pos-35]);assert.ok(row.rationale.trim());assert.ok(row.evidence&&row.source.includes(row.evidence));
 const item=forms[row.form-1][row.pos];
 assert.equal(item.type,'Read an Academic Passage');
 for(const k of ['source','ask','answer','why'])assert.equal(row[k],item[k],id+' '+k);
 assert.deepEqual([...row.originalDistractors].sort(),item.options.filter(x=>x!==item.answer).sort());
 assert.equal(row.distractors.length,3);assert.ok(row.distractors.every(x=>typeof x==='string'&&normalize(x)));
}
for(let f=8;f<=24;f++)for(let p=35;p<=39;p++)assert.ok(seen.has(f+':'+p));
const picks=balance(rows);
assert.deepEqual(picks,balance(rows),'Deterministic selection');
const report=audit(rows,picks);
const tampered=picks.map(x=>({...x}));tampered[0].selectedDistractors=['A','B','C'];assert.throws(()=>audit(rows,tampered));
const selection=rows.map((r,i)=>{
 const item=forms[r.form-1][r.pos],p=picks[i];
 const options=item.options.map(o=>o===item.answer?o:p.selectedDistractors[r.originalDistractors.indexOf(o)]);
 assert.equal(options.indexOf(item.answer),item.options.indexOf(item.answer));
 assert.equal(new Set(options.map(normalize)).size,4);
 return {...r,...p,options,semanticReview:'pending'};
});
const changed=selection.filter(x=>JSON.stringify(x.options)!==JSON.stringify(forms[x.form-1][x.pos].options)).length;
const lengthScreenPass=report.all.lengthScreenPass;
const result={baseBankVersion:proposal.baseBankVersion,items:rows.length,changed,groups:report,lengthScreenPass,semanticAcceptance:'pending',active:false,activationAllowed:false,selection};
const dest=process.env.QA_READING_FIRST_08_24_REPORT;assert.ok(dest,'Set a review-only output path');
fs.writeFileSync(dest,JSON.stringify(result,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({...result,selection:undefined},null,2));
// This is a screening threshold for the full pilot, not its semantic approval.
if(!lengthScreenPass)process.exitCode=1;
