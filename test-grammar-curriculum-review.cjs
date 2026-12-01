'use strict';
// Offline integration of real library submit handlers and the AI adapter, using a synthetic DOM.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const db={h:[]}, cs={}, field={value:'My own English answer.'};
let reviewButton=null;
const document={getElementById:()=>field,querySelector:()=>reviewButton};
const ctx=vm.createContext({db,document,crypto,dayKey:()=> '2026-11-28',courseState:()=>cs,
  persist(){},render(){},scrollTo(){},localStorage:{getItem:()=>null},console,
  selfReviewMarkup:()=>'<form></form>'});
ctx.window=ctx;
for(const name of ['grammar-lesson-engine','grammar-a1-02-ui','grammar-a1-05-ui','grammar-curriculum-bulk-data','grammar-curriculum-bulk-ui','ai-review'])
  vm.runInContext(fs.readFileSync(name+'.js','utf8'),ctx,{filename:name});
for(const id of ctx.grammarBulkCurriculumIds){
  const pilot=ctx.grammarPilotLessons[id];
  const lesson=pilot||ctx.GrammarLessonEngine.config(id);
  const state=pilot?ctx.grammarPilotState(id):ctx.GrammarLessonEngine.getState(id);
  const submit=id==='A1-01'?ctx.a101Submit:id==='A1-05'?ctx.a105Submit:()=>ctx.grammarLessonEngineSubmit(id);
  for(const [pos,item] of lesson.items.entries()){
    state.pos=pos;
    if(!item.open)continue;
    submit();
    const saved=state.answers[item.id],row=db.h[saved.historyIndex];
    assert.equal(row.a,field.value);assert.equal(row.q.ask,item.prompt);assert.equal(row.attemptId,saved.attemptId);
    assert.equal(row.correct,null);assert.equal(row.aiReview,undefined);
    assert.match(ctx.grammarAnswerFeedback(id,item,saved),/Ответить ещё раз/);
    ctx.retryGrammarAnswer(id);
    assert.equal(state.answers[item.id],undefined);assert.equal(state.drafts[item.id],row.a);
    assert.equal(db.h[saved.historyIndex],row);
  }
}
assert.equal(db.h.length,96);
console.log('PASS 96 actual library submissions and retries, including both pilot UIs, 94 topics; no model.');
