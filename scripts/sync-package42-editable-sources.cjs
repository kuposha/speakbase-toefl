'use strict';
// Reconstruct editable representations from the exact recovered package 42 runtime.
// This does NOT claim new editorial or source-page verification.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p)),write=(p,data)=>fs.writeFileSync(path.join(root,p),data);
const runtime=read('grammar-curriculum-bulk-data.js');
const digest=crypto.createHash('sha1').update('blob '+runtime.length+'\0').update(runtime).digest('hex');
assert.equal(digest,'08156e33fd5298d4b93ac8a45c0168740b098c6a','Runtime must be exact package42 source');
const context=vm.createContext({window:{}});vm.runInContext(runtime.toString('utf8'),context,{timeout:10000});
const lessons=JSON.parse(JSON.stringify(context.window.grammarBulkLessons));
const ids=JSON.parse(JSON.stringify(context.window.grammarBulkCurriculumIds));
assert.equal(ids.length,94);assert.equal(new Set(ids).size,94);assert.equal(lessons.length,91);
const expected=ids.filter(id=>!['A1-01','A1-02','A1-05'].includes(id)).sort();
assert.deepEqual(lessons.map(l=>l.id).sort(),expected);
for(const [dir,ext] of [['materials/grammar-reviewed','.json'],['materials/grammar-lessons','.md']]){
 assert.deepEqual(fs.readdirSync(path.join(root,dir)).filter(x=>x.endsWith(ext)).sort(),expected.map(id=>id+ext).sort());
}
const pending=[];const changes=[];
const matrixPath='materials/source/LESSON-SOURCE-MATRIX.json',matrix=JSON.parse(read(matrixPath));
assert.deepEqual(matrix.lessons.map(l=>l.id).sort(),expected);
for(const lesson of lessons){
 const id=lesson.id,base='materials/grammar-reviewed/'+id+'.json',md='materials/grammar-lessons/'+id+'.md',old=JSON.parse(read(base));
 assert.equal(old.id,id);assert.equal(lesson.contentVersion,'1.1-draft',id);
 assert.ok(lesson.markdown?.trim()&&Array.isArray(lesson.items)&&lesson.items.length>=25,id);
 if(JSON.stringify(old)!==JSON.stringify(lesson))changes.push(id);
 const row=matrix.lessons.find(x=>x.id===id);
 const oldRefs=row.sourceRefs.map(x=>x.ref).sort(),newRefs=[...lesson.sourceRefs].sort();
 if(JSON.stringify(oldRefs)!==JSON.stringify(newRefs))pending.push({id,matrix:oldRefs,runtime:newRefs});
}
// Preserve existing source evidence; grouped or widened runtime references must be reconciled separately.
const report={runtimeBlob:digest,lessonCount:lessons.length,changedSnapshots:changes,sourceReferenceDifferences:pending,sourcePageReview:'pending'};
// Keep the initial recovery audit as evidence on subsequent idempotent runs.
if(changes.length||!fs.existsSync(path.join(root,'qa/package42-source-recovery.json')))write('qa/package42-source-recovery.json',JSON.stringify(report,null,2)+'\n');
for(const lesson of lessons){
 const id=lesson.id,base='materials/grammar-reviewed/'+id+'.json',md='materials/grammar-lessons/'+id+'.md';
 if(JSON.stringify(JSON.parse(read(base)))!==JSON.stringify(lesson))write(base,JSON.stringify(lesson,null,2)+'\n');
 if(read(md).toString('utf8').replace(/\r\n/g,'\n')!==lesson.markdown.replace(/\r\n/g,'\n'))write(md,lesson.markdown);
}
console.log(JSON.stringify(report,null,2));
