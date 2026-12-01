'use strict';
const fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process'),assert=require('node:assert/strict');
const baseline='eae3152fbd10674e7b65be68845050fd6d993df7';
const paths=['grammar-lesson-engine.js','grammar-a1-02-ui.js','grammar-a1-05-ui.js','grammar-curriculum-bulk-data.js','grammar-curriculum-bulk-ui.js'];
function readCatalog(read){
 const ctx=vm.createContext({window:{}});
 for(const p of paths)vm.runInContext(read(p),ctx,{filename:p});
 const w=ctx.window;
 return new Map(w.grammarBulkCurriculumIds.map(id=>[id,w.grammarPilotLessons[id]||w.GrammarLessonEngine.config(id)]));
}
const old=readCatalog(p=>cp.execFileSync('git',['show',baseline+':'+p],{encoding:'utf8',maxBuffer:32*1024*1024}));
const now=readCatalog(p=>fs.readFileSync(p,'utf8'));
assert.equal(old.size,94);assert.deepEqual([...old.keys()],[...now.keys()]);
const canonical=x=>JSON.stringify(x),sort=x=>[].concat(x||[]).slice().sort();
const contract=x=>({prompt:x.prompt,answer:x.answer,accepted:sort(x.accepted||[x.answer]),options:sort(x.options),open:!!x.open,rubric:x.open?x.rubric:undefined});
const changed=[],openChanges=[];let closed=0,open=0;
for(const [id,before] of old){
 const after=now.get(id),items=new Map(after.items.map(x=>[x.id,x]));
 assert.deepEqual(Array.from(before.items,x=>x.id),Array.from(after.items,x=>x.id),id+' stable ordered IDs');
 for(const item of before.items){
  const next=items.get(item.id),a=contract(item),b=contract(next),fields=Object.keys(a).filter(k=>canonical(a[k])!==canonical(b[k]));
  if(item.open){open++;if(fields.length)openChanges.push({lesson:id,item:item.id,fields});}
  else {closed++;if(fields.length)changed.push({lesson:id,item:item.id,fields});}
 }
}
assert.deepEqual(openChanges,[],'open assessment contracts must be unchanged');
for(const [lesson,item] of [['B2-04','E3'],['B2-10','I6']])assert(changed.some(x=>x.lesson===lesson&&x.item===item&&x.fields.includes('answer')),lesson+'/'+item);
const report={baseline,lessons:now.size,closed,open,changed,openChanges};
fs.writeFileSync(process.argv[2]||'grammar-contract-audit.json',JSON.stringify(report,null,2)+'\n');
console.log('GRAMMAR_CONTRACT_AUDIT '+JSON.stringify(report));
