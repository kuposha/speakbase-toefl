'use strict';
// Actual browser adapter functions, synthetic local server replies. Not model inference.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const storage=new Map([['speakbase.ai.endpoint','http://127.0.0.1:8765'],['speakbase.ai.token','synthetic-only']]);
let forms=[],currentItem=null,expectedAudio=false,mode='ok',calls=0,saved=0,scheduled=new Set();
const sandbox={console,Blob,FormData,URL,AbortController,setTimeout,clearTimeout,Date,Number,String,Math,Object,Array,Set,Map,JSON,
 localStorage:{getItem:k=>storage.get(k)||null},location:{protocol:'http:'},document:{querySelectorAll:()=>forms,getElementById:()=>null},alert:()=>{},
 db:{h:[],examStudio:{history:[]}},activeProfile:'test-a',selfReviewMarkup:()=>'<form></form>',persist:()=>saved++,updateReviewSchedule:item=>scheduled.add(item.reviewKey),
 blobGet:async()=>new Blob(['synthetic test bytes'],{type:'audio/webm'})};
sandbox.window=sandbox;const c=vm.createContext(sandbox);
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);vm.runInContext(fs.readFileSync('ai-review.js','utf8'),c);
const get=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',c));
const makeForm=(record,pos)=>{const output={innerHTML:'',isConnected:true},details={open:false};let button;
 const form={dataset:{source:'exam',record:String(record),key:'3-'+pos},isConnected:true,closest:()=>details,querySelector:s=>s==='.ai-review-output'?output:s==='.ai-review-controls button'?button:null};
 button={disabled:false,closest:()=>form};return {form,button,output,details};};
const criteria={task_response:4,elaboration:4,coherence:4,grammar:3,vocabulary:4};
const server=async(url,opt)=>{
 calls++;if(mode==='offline')throw Error('offline synthetic');
 const audio=url.endsWith('/api/speaking');assert.equal(audio,expectedAudio);const payload=audio?Object.fromEntries(opt.body.entries()):JSON.parse(opt.body);assert.equal(payload.rubric_version,'speaking-practice-2');assert.ok(payload.prompt.includes(currentItem.source));assert.equal(opt.headers['X-Speakbase-Token'],'synthetic-only');
 const repeat=currentItem.type==='Listen and Repeat';assert.equal(payload.task_type,repeat?'listen_repeat':'interview');assert.equal(payload.expected_text,repeat?currentItem.source:'');
 if(!repeat){assert.ok(payload.prompt.includes(currentItem.assessmentFocus));assert.ok(!payload.prompt.includes(currentItem.sampleAnswer));}
 const common={rubric_version:mode==='stale'?'old':'speaking-practice-2',pronunciation_assessed:audio,practice_estimate:4,task_type:repeat?'listen_repeat':audio?'interview':'interview_text'};
 const pronunciation=audio?{transcript:'Synthetic response',reliable:true,pronunciation:{scores:{accuracy:80,fluency:70,prosodic:65}}}:{};
 let result=repeat?{...common,...pronunciation,exactness_percent:80,word_error_rate:.2,word_alignment:[]}:{...common,...pronunciation,criteria:{...criteria},strengths:[],issues:[],next_steps:[]};
 if(mode==='bad-score')result.practice_estimate=5;
 if(mode==='unreliable')result={task_type:repeat?'listen_repeat':'interview',practice_estimate:null,reliable:false,pronunciation:{scores:{},reasons:['Noise']}};
 if(mode==='switch')sandbox.activeProfile='test-b';
 return {ok:true,json:async()=>result};
};sandbox.fetch=server;
(async()=>{
 let reviewCount=0;
 for(let f=0;f<24;f++){
  const items=get(`examItems(${f},3)`),attempt={form:f,bankVersion:'20261128-speaking29',answers:{}};sandbox.db.examStudio.history.push(attempt);
  for(let p=0;p<11;p++){
   currentItem=items[p];const {form,button,output}=makeForm(f,p),answer=attempt.answers['3-'+p]={text:'Synthetic response',audioId:null,correct:null};
   for(const audio of [false,true]){
    expectedAudio=audio;answer.audioId=audio?'test-recording':null;
    assert.equal(await sandbox.runAutomaticReview(button),'reviewed');assert.equal(answer.aiReview.rubric_version,'speaking-practice-2');assert.equal(answer.aiReview.pronunciation_assessed,audio);assert.equal(answer.text,'Synthetic response');assert.equal(answer.correct,null);assert.equal(answer.audioId,audio?'test-recording':null);assert.ok(output.innerHTML.includes('4/5'));assert.equal(button.disabled,false);
    if(p>=7){assert.equal(answer.aiReview.criteria.grammar,3);assert.equal(answer.aiReview.criteria.vocabulary,4);}reviewCount++;
   }
  }
 }
 assert.equal(reviewCount,528);assert.equal(scheduled.size,264);
 currentItem=get('examItems(0,3)[7]');expectedAudio=true;const x=makeForm(0,7),target=sandbox.db.examStudio.history[0].answers['3-7'],prior=target.aiReview,before=saved;
 for(const scenario of ['offline','stale','bad-score','switch']){mode=scenario;assert.equal(await sandbox.runAutomaticReview(x.button),undefined);assert.equal(target.aiReview,prior);assert.equal(saved,before);sandbox.activeProfile='test-a';}
 mode='unreliable';assert.equal(await sandbox.runAutomaticReview(x.button),'unreliable');assert.equal(target.aiReview,prior);
 // Batch excludes accepted results and stops after the first failed request.
 const a=sandbox.db.examStudio.history[0],z=makeForm(0,8),y=makeForm(0,9);delete a.answers['3-8'].aiReview;delete a.answers['3-9'].aiReview;
 forms=[x.form,z.form,y.form];let status={textContent:''},batch={disabled:false,isConnected:true,parentElement:{querySelector:()=>status}};
 currentItem=get('examItems(0,3)[8]');mode='offline';const count=calls;await sandbox.runExamSpeakingReviews(batch,0);assert.equal(calls,count+1);assert.match(status.textContent,/остановлена/);assert.equal(batch.disabled,false);assert.equal(a.answers['3-9'].aiReview,undefined);
 mode='ok';sandbox.fetch=async(url,opt)=>{const payload=Object.fromEntries(opt.body.entries());currentItem=get('examItems(0,3)').find(q=>payload.prompt.startsWith(q.source));return server(url,opt)};
 await sandbox.runExamSpeakingReviews(batch,0);assert.match(status.textContent,/2 оценено/);assert.ok(a.answers['3-8'].aiReview);assert.ok(a.answers['3-9'].aiReview);assert.equal(z.details.open,true);assert.equal(y.details.open,true);assert.equal(batch.disabled,false);
 console.log('PASS 528 actual client review routes (264 tasks x audio/text), distinct review keys, answer preservation, 5 failure/reliability scenarios, sequential bulk stop/retry. All AI replies and recording bytes synthetic.');
})().catch(error=>{console.error(error);process.exitCode=1;});
