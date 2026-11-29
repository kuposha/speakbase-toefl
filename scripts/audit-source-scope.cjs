'use strict';
// Compare grouped references semantically without claiming the referenced pages were read.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const matrix=read('materials/source/LESSON-SOURCE-MATRIX.json'),locators=read('materials/grammar-source-locators.json');
function atoms(refs){
 const result=new Set();
 for(const ref of refs){
  const u=/^(GR-0[123]) U(\d+)(?:-(\d+))?$/.exec(ref),p=/^GR-05 ([A-Z]\d) p(\d+)(?:-(\d+))?$/.exec(ref);
  if(u||p){const m=u||p,start=Number(m[2]),end=Number(m[3]||m[2]);assert.ok(start>0&&end>=start&&end-start<400,ref);
   for(let n=start;n<=end;n++){if(u){assert.ok(locators[m[1]]?.units?.[n],ref+' missing unit '+n);result.add(m[1]+' U'+n)}else{assert.ok(n<=locators[m[1]].pages,ref);result.add('GR-05 '+m[1]+' p'+n)}}}
  else result.add(ref);
 }return result;
}
const rows=matrix.lessons.map(row=>{
 const lesson=read('materials/grammar-reviewed/'+row.id+'.json');
 const a=atoms(row.sourceRefs.map(x=>x.ref)),b=atoms(lesson.sourceRefs);
 return {id:row.id,matrixOnly:[...a].filter(x=>!b.has(x)),runtimeOnly:[...b].filter(x=>!a.has(x)),exactText:JSON.stringify(row.sourceRefs.map(x=>x.ref).sort())===JSON.stringify([...lesson.sourceRefs].sort())};
});
assert.equal(rows.length,91);
const report={lessonCount:rows.length,exactText:rows.filter(r=>r.exactText).length,groupingOnly:rows.filter(r=>!r.exactText&&!r.matrixOnly.length&&!r.runtimeOnly.length).length,scopeDifferences:rows.filter(r=>r.matrixOnly.length||r.runtimeOnly.length),pageReview:'pending; no new content verification'};
const dest=process.env.QA_SOURCE_REPORT||path.join(root,'qa-source-scope.json');fs.writeFileSync(dest,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
