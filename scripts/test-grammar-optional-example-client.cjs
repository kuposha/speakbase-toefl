'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('ai-review.js','utf8'),start=src.indexOf('function normalizeGrammarReview('),end=src.indexOf('  function validateOpenReview(',start);
assert.ok(start>0&&end>start);
const c=vm.createContext({});vm.runInContext(src.slice(start,end),c);
const result=vm.runInContext(`(()=>{
const item={grammarId:'C1-12',grammarItemId:'W1'};
const raw={lesson_id:'C1-12',item_id:'W1',task_type:'guided_production',rubric_version:'grammar-curriculum-1',model:'synthetic',task_relevance:'none',task_fulfilment:0,grammar_accuracy:5,target_control:0,naturalness:5,overall_feedback:'Ответ не по теме.',next_step:'Ответь на вопрос.',strengths:[],issues:[],improved_version:''};
const normal=normalizeGrammarReview(raw,'Water freezes.',item);
let refused=0;
for(const bad of [{...raw,task_relevance:'partial'},{...raw,task_fulfilment:1},{...raw,improved_version:' '},{...raw,improved_version:undefined},{...raw,issues:[{quote:'not present',rule:'Grammar',correction:'English',explanation:'Ошибка',severity:'major'}]},{...raw,naturalness:6}]){
 try{normalizeGrammarReview(bad,'Water freezes.',item)}catch{refused++}
}
const old=normalizeGrammarReview({...raw,improved_version:'I remember reading the note.'},'Water freezes.',item);
return JSON.stringify({normal,refused,legacy:old.improved_version});
})()`,c);
const x=JSON.parse(result);assert.equal(x.normal.practice_estimate,0);assert.equal(x.normal.improved_version,'');assert.equal(x.refused,6);assert.equal(x.legacy,'I remember reading the note.');
console.log('PASS client optional off-topic example, zero grade, six invalid reviews rejected, historical example preserved');
