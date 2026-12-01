'use strict';
// Reproducible, review-only option selection. Never changes the active bank.
// Choose only alternatives written in the original or editorial proposal.
// The probability of guessing by length rank uses uniform tie-breaking.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {normalize,overlap,lengthRanks}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..'),qa=path.join(root,'qa');
const count=s=>normalize(s).split(/\s+/).filter(Boolean).length;
const kind=r=>r.pos<27?'Conversation':r.pos<35?'Announcement':'Academic Talk';
const keys=r=>[kind(r),'Form '+(r.form+1)];
const ranks=(r,ds)=>lengthRanks([r.answer,...ds].map(count),0);
function validOptions(answer,ds){
 const all=[answer,...ds];
 return ds.length===3&&all.every(x=>typeof x==='string'&&normalize(x))&&new Set(all.map(normalize)).size===4&&!all.some((s,i)=>all.slice(i+1).some(t=>overlap(s,t)>=.8));
}
function permitted(r,ds){
 const banned=(r.excludedAlternatives||[]).map(normalize);
 return !ds.some(x=>banned.includes(normalize(x)));
}
function candidates(r){
 return Array.from({length:8},(_,mask)=>{
  const selected=r.originalDistractors.map((s,i)=>mask&(1<<i)?r.distractors[i]:s);
  return validOptions(r.answer,selected)&&permitted(r,selected)?{mask,selected,rank:ranks(r,selected)}:null;
 }).filter(Boolean);
}
function inputRows(){
 const names=['listening-distractor-pilot.json',...fs.readdirSync(qa).filter(s=>/^listening-distractor-form-\d{2}\.json$/.test(s)).sort()];
 const forms=new Set(),rows=[];
 for(const file of names){
  const p=JSON.parse(fs.readFileSync(path.join(qa,file),'utf8'));
  assert.equal(p.baseBankVersion,'20261128-speaking29');assert.equal(p.items.length,30);
  assert.ok(Number.isInteger(p.form)&&p.form>=1&&p.form<=24&&!forms.has(p.form));
  assert.deepEqual(p.items.map(r=>r.pos),Array.from({length:30},(_,i)=>i+17));
  forms.add(p.form);
  for(const row of p.items){
   assert.equal(row.form,p.form-1);assert.ok(row.source.trim()&&row.ask.trim()&&row.answer.trim()&&row.rationale.trim());
   assert.equal(row.originalDistractors.length,3);assert.equal(row.distractors.length,3);
   rows.push(row);
  }
 }
 // Preserve the first-pass proposal files and historical six-form selection.
 // Corrections are explicit, provenance-checked overlays, not in-place edits.
 const revised=JSON.parse(fs.readFileSync(path.join(qa,'listening-semantic-overrides.json'),'utf8'));
 assert.equal(revised.baseBankVersion,'20261128-speaking29');
 const edited=new Set();
 for(const entry of revised.items){
  const row=rows.find(r=>r.form+1===entry.form&&r.pos===entry.pos);
  assert.ok(row,'Unknown semantic override');
  const id=entry.form+':'+entry.pos;assert.ok(!edited.has(id),'Duplicate semantic override');edited.add(id);
  for(const field of ['source','ask','answer'])assert.equal(entry[field],row[field],id+' '+field);
  assert.deepEqual(entry.previousDistractors,row.distractors);
  assert.ok(typeof entry.reason==='string'&&entry.reason.trim());
  assert.ok(validOptions(row.answer,entry.distractors),id+' invalid replacement set');
  row.distractors=entry.distractors.slice();
 }
 const exclusions=JSON.parse(fs.readFileSync(path.join(qa,'listening-semantic-exclusions.json'),'utf8'));
 assert.equal(exclusions.baseBankVersion,'20261128-speaking29');
 const seen=new Set();
 for(const entry of exclusions.items){
  const row=rows.find(r=>r.form+1===entry.form&&r.pos===entry.pos);
  assert.ok(row,'Semantic exclusion refers to an unknown question');
  assert.ok(entry.reason.trim()&&row.originalDistractors.includes(entry.original),'Exclusion must identify an exact original alternative');
  const id=entry.form+':'+entry.pos+':'+normalize(entry.original);
  assert.ok(!seen.has(id),'Duplicate semantic exclusion');seen.add(id);
  (row.excludedAlternatives??=[]).push(entry.original);
 }
 return rows.sort((a,b)=>a.form-b.form||a.pos-b.pos);
}
function balance(rows){
 assert.ok(rows.length>0&&rows.length<=720);
 const g=rows.map(r=>({r,opts:candidates(r),keys:keys(r)}));
 for(const x of g)assert.ok(x.opts.length,'No duplicate-free permitted option combination: form '+(x.r.form+1)+' position '+x.r.pos);
 const counts=new Map();
 for(const x of g)for(const k of x.keys)counts.set(k,(counts.get(k)||0)+1);
 const score=(a,k)=>{
  const n=counts.get(k);
  return a.reduce((s,v)=>s+(v-n/4)**2,0)/n*(k.startsWith('Form ')?1:2);
 };
 let best=null;
 // Eight deterministic starts, bounded coordinate descent. No answer edits,
 // no synthetic padding and no random seed dependency.
 for(let start=0;start<8;start++){
  let pick=g.map(x=>x.opts.find(c=>c.mask===start)||x.opts[0]);
  const sum=new Map([...counts.keys()].map(k=>[k,[0,0,0,0]]));
  g.forEach((x,i)=>x.keys.forEach(k=>pick[i].rank.forEach((v,j)=>sum.get(k)[j]+=v)));
  for(let pass=0;pass<70;pass++){
   let changed=false;
   for(let j=0;j<g.length;j++){
    const i=pass%2===0?j:g.length-j-1,x=g[i],current=pick[i];
    const bases=x.keys.map(k=>sum.get(k).map((v,t)=>v-current.rank[t]));
    let chosen=current,lowest=x.keys.reduce((s,k)=>s+score(sum.get(k),k),0);
    for(const c of x.opts){
     const val=x.keys.reduce((s,k,b)=>s+score(bases[b].map((v,t)=>v+c.rank[t]),k),0);
     if(val<lowest-1e-10){chosen=c;lowest=val;}
    }
    if(chosen!==current){changed=true;pick[i]=chosen;x.keys.forEach((k,b)=>sum.set(k,bases[b].map((v,t)=>v+chosen.rank[t])));}
   }
   if(!changed)break;
  }
  const total=[...sum].reduce((s,[k,v])=>s+score(v,k),0);
  if(!best||total<best.score)best={score:total,pick};
 }
 return rows.map((r,i)=>({form:r.form+1,pos:r.pos,source:r.source,ask:r.ask,answer:r.answer,originalDistractors:r.originalDistractors,reviewedDistractors:r.distractors,selectedDistractors:best.pick[i].selected,mask:best.pick[i].mask}));
}
// Independently re-derive every chosen string and all metrics from raw inputs.
function verify(rows,selection){
 assert.equal(rows.length,selection.length);
 const groups=new Map();
 for(const [i,row] of selection.entries()){
  const raw=rows[i];
  for(const k of ['pos','source','ask','answer','originalDistractors'])assert.deepEqual(row[k],raw[k],k+' / '+i);
  assert.equal(row.form,raw.form+1);assert.deepEqual(row.reviewedDistractors,raw.distractors);
  assert.ok(Number.isInteger(row.mask)&&row.mask>=0&&row.mask<=7);
  assert.deepEqual(row.selectedDistractors,raw.originalDistractors.map((s,k)=>row.mask&(1<<k)?raw.distractors[k]:s));
  assert.ok(validOptions(raw.answer,row.selectedDistractors),'Duplicate options / '+i);
 assert.ok(permitted(raw,row.selectedDistractors),'Excluded ambiguous alternative / '+i);
  for(const k of keys(raw)){
   if(!groups.has(k))groups.set(k,{total:0,before:[0,0,0,0],after:[0,0,0,0]});
   const b=groups.get(k);b.total++;
   for(const [name,ds] of [['before',raw.originalDistractors],['after',row.selectedDistractors]])ranks(raw,ds).forEach((v,j)=>b[name][j]+=v);
  }
 }
 return Object.fromEntries([...groups].map(([k,b])=>{
  const pct=a=>a.map(v=>Math.round(v*1000/b.total)/10);
  return [k,{total:b.total,before:pct(b.before),after:pct(b.after),lengthScreenPass:Math.max(...b.after)/b.total<=.4}];
 }));
}
function selfTest(){
 const row={form:0,pos:17,source:'A source',ask:'A question?',answer:'The correct answer.',originalDistractors:['A different long answer.','An unrelated long statement.','Another possible answer.'],distractors:['Another option.','Different wording.','An unrelated long statement.']};
 const rows=[row,{...row,pos:18}];
 assert.deepEqual(balance(rows),balance(rows));
 const pick=balance(rows);
 assert.equal(Object.keys(verify(rows,pick)).length,2);
 assert.throws(()=>verify(rows,[{...pick[0],answer:'Changed'},pick[1]]));
 assert.throws(()=>verify(rows,[{...pick[0],selectedDistractors:['A','B','C']},pick[1]]));
 assert.equal(validOptions('An answer.',['An answer!','B','C']),false);
 const excluded={...row,excludedAlternatives:[row.originalDistractors[0]]};
 const adjusted=balance([excluded]);verify([excluded],adjusted);
 assert.ok(!adjusted[0].selectedDistractors.includes(excluded.originalDistractors[0]));
 assert.throws(()=>verify([excluded],[{...adjusted[0],mask:0,selectedDistractors:row.originalDistractors}]));

}
function main(){
 selfTest();const rows=inputRows(),selection=balance(rows),groups=verify(rows,selection);
 const report={baseBankVersion:'20261128-speaking29',forms:[...new Set(selection.map(r=>r.form))],items:selection.length,lengthScreenPass:Object.values(groups).every(g=>g.lengthScreenPass),semanticAcceptance:'pending',excludedAlternatives:rows.reduce((n,r)=>n+(r.excludedAlternatives||[]).length,0),active:false,activationAllowed:false,groups,selection};
 const dest=process.env.QA_LISTENING_BALANCED_REPORT;
 assert.ok(dest,'Set QA_LISTENING_BALANCED_REPORT to a review-only output path');
 assert.ok(path.resolve(dest)!==path.join(qa,'listening-balanced-selection.json'),'Historical six-form proposal is immutable');
 fs.writeFileSync(dest,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify({forms:report.forms,items:report.items,lengthScreenPass:report.lengthScreenPass,semanticAcceptance:report.semanticAcceptance,excludedAlternatives:report.excludedAlternatives,activationAllowed:false,groups},null,2));
 if(!report.lengthScreenPass)process.exitCode=1;
}
if(require.main===module)main();
module.exports={balance,verify,validOptions,selfTest,inputRows};
