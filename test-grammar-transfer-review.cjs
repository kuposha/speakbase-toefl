'use strict';
// Verify the three textual transfer routes against actual lesson registrations.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const catalog=require('./ai-engine/grammar-catalog.json');
const row={a:'The student revised her notes.',attemptId:'test'};
const form={dataset:{source:'practice',record:'0'},querySelector:()=>null};
const button={closest:()=>form};
let calls=0;
const ctx=vm.createContext({db:{h:[row]},URL,AbortController,setTimeout,clearTimeout,Blob,FormData,blobGet:async()=>new Blob(["fixture"],{type:"audio/webm"}),
  localStorage:{getItem:key=>key==='speakbase.ai.endpoint'?'http://127.0.0.1:8765':'test'},location:{protocol:'http:'},document:{},alert:assert.fail,
  fetch:async(url,options)=>{
    if(options.body instanceof FormData){
      const data=options.body,lesson=data.get('grammar_lesson'),item=catalog[lesson].items.interview;
      assert.ok(url.endsWith('/api/speaking'));assert.equal(data.get('prompt'),item.prompt);
      return {ok:true,json:async()=>({task_type:'interview',reliable:true,transcript:'I study English.',
        grammar:{lesson_id:lesson,item_id:'interview',task_type:'toefl_interview',rubric_version:'grammar-curriculum-1',
          target_control:5,grammar_accuracy:5,naturalness:5,task_fulfilment:5,strengths:[],issues:[],
          overall_feedback:'Верно.',next_step:'Повтори правило.',improved_version:'I study English.'}})};
    }
    const p=JSON.parse(options.body),item=catalog[p.lesson_id].items[p.item_id];
    assert.ok(url.endsWith('/api/grammar-review/item'));assert.equal(p.prompt,item.prompt);assert.equal(p.source,item.source);
    calls++;
    return {ok:true,json:async()=>({lesson_id:p.lesson_id,item_id:p.item_id,task_type:'toefl_'+p.item_id,rubric_version:'grammar-curriculum-1',
      target_control:5,grammar_accuracy:5,naturalness:5,task_fulfilment:5,strengths:[],issues:[],overall_feedback:'Хорошо.',next_step:'Повтори правило.',improved_version:row.a})};
  }});
ctx.window=ctx;
vm.runInContext(fs.readFileSync('ai-review.js','utf8'),ctx);
(async()=>{
  for(const [id,lesson] of Object.entries(catalog)){
    for(const format of ['email','discussion','interview']){
      const item=lesson.items[format];delete row.aiReview;
      row.q={skill:format==='interview'?0:2,grammarId:id,topicTaskId:id+':'+format,topicProduction:true,ask:item.prompt,source:item.source};
      await ctx.runAutomaticReview(button);
      assert.equal(row.aiReview?.practice_estimate,5,id+'/'+format);assert.equal(row.reviewStatus,'reviewed');
    }
  }
  assert.equal(calls,282);
  row.audioId='local-test';delete row.aiReview;
  await ctx.runAutomaticReview(button);
  assert.equal(row.aiReview.transcript,'I study English.');
  assert.equal(row.aiReview.task_type,'toefl_interview');
  console.log('PASS 282 text transfer routes, validated synthetic scores, no inference.');
})().catch(e=>{console.error(e);process.exitCode=1});
