'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const app=fs.readFileSync('app.js','utf8'),ai=fs.readFileSync('ai-review.js','utf8');
const media=app.slice(app.indexOf('// A single capture belongs'),app.indexOf('async function mic()'));
const defer=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject}};
let count=0;async function test(label,fn){await fn();count++;console.log('PASS '+label)}
function timerKit(){let id=0;const jobs=new Map();return {setTimeout(fn,ms){jobs.set(++id,{fn,ms});return id},clearTimeout(i){jobs.delete(i)},fire(ms){for(const [i,t] of [...jobs])if(t.ms===ms){jobs.delete(i);t.fn()}},jobs}}
function makeMedia(){
 const kit=timerKit(),calls={permissions:0,records:0,stops:0,stored:[],attached:[],revoked:[],persisted:0};
 const track=()=>({getTracks:()=>[{stop(){calls.stops++}}]});
 const button={isConnected:true,disabled:false},player={isConnected:true,hidden:true,pause(){},removeAttribute(){delete this.src},load(){}},message={};
 let permit=async()=>track(),put=async()=>{},get=async()=>new Blob(['old']);
 const ctx=vm.createContext({db:{},activeProfile:'marina',sessionToken:0,Blob,crypto:webcrypto,console,window:{speechSynthesis:{cancel(){}},addEventListener(){}},document:{querySelectorAll:()=>[player]},setTimeout:kit.setTimeout,clearTimeout:kit.clearTimeout,clearInterval(){},URL:{createObjectURL(){const url='blob:'+calls.attached.length;calls.attached.push(url);return url},revokeObjectURL(u){calls.revoked.push(u)}},navigator:{mediaDevices:{getUserMedia(){calls.permissions++;return permit()}}},MediaRecorder:class{constructor(){calls.records++;this.state='inactive';this.mimeType='audio/webm';ctx.lastRecorder=this}start(){this.state='recording'}stop(){this.state='inactive';queueMicrotask(()=>{this.ondataavailable?.({data:new Blob(['voice'])});this.onstop?.()})}},async blobPut(id,b){calls.stored.push(id);await put(id,b)},blobGet:id=>get(id),persist(){calls.persisted++}});
 vm.runInContext(media,ctx);let saved='previous';
 const begin=()=>ctx.beginMediaCapture({button,player,message,owner:ctx.mediaOwner(button),save:id=>saved=id});
 return {ctx,calls,kit,button,player,message,track,begin,saved:()=>saved,permit:fn=>permit=fn,put:fn=>put=fn,get:fn=>get=fn};
}
function makeAI(){
 const kit=timerKit(),value=new Map([['speakbase.ai.endpoint','http://localhost:8765'],['speakbase.ai.token','test']]);
 const form={dataset:{source:'practice',record:'0',key:''},isConnected:true};const output={innerHTML:'',isConnected:true},cancel={hidden:true},button={disabled:false,closest:()=>form};
 form.querySelector=s=>s==='.ai-review-output'?output:s==='.ai-cancel-review'?cancel:null;
 const result={task_type:"academic_discussion",practice_estimate:4,issues:[],strengths:[],next_steps:[],criteria:{relevance:4,elaboration:4,coherence:4,grammar:4,vocabulary:4}};
 const ctx=vm.createContext({db:{h:[{a:'test',q:{skill:2,ask:'write'}}]},activeProfile:'marina',localStorage:{getItem:k=>value.get(k)},document:{getElementById:()=>null},location:{protocol:'http:'},alert(){},selfReviewMarkup:()=>'<form></form>',fetch:async()=>({ok:true,json:async()=>result}),persist(){ctx.saved=(ctx.saved||0)+1},URL,AbortController,Blob,FormData,setTimeout:kit.setTimeout,clearTimeout:kit.clearTimeout,console});ctx.window=ctx;vm.runInContext(ai,ctx);
 return {ctx,kit,form,output,cancel,button,result,run:()=>ctx.runAutomaticReview(button)};
}
(async()=>{
 await test('double click during permission starts one permission request',async()=>{const m=makeMedia(),d=defer();m.permit(()=>d.promise);const pending=m.begin();assert.equal(await m.begin(),false);assert.equal(m.calls.permissions,1);d.resolve(m.track());assert.equal(await pending,true);assert.equal(m.calls.records,1);assert.equal(await m.ctx.finishMediaCapture(),true);assert.equal(m.calls.stored.length,1);assert.notEqual(m.saved(),'previous')});
 await test('unanswered permission releases button and ignores a late stream',async()=>{
  const m=makeMedia(),permission=defer();m.permit(()=>permission.promise);
  const old=m.begin();m.kit.fire(30000);assert.equal(m.button.disabled,false);
  m.permit(async()=>m.track());assert.equal(await m.begin(),true);
  permission.resolve(m.track());assert.equal(await old,false);
  assert.equal(m.calls.records,1);assert.ok(m.calls.stops);
  assert.equal(await m.ctx.finishMediaCapture(),true);
 });
 await test('late permission after navigation releases tracks without starting recorder',async()=>{const m=makeMedia(),d=defer();m.permit(()=>d.promise);const pending=m.begin();m.ctx.endMediaView();d.resolve(m.track());assert.equal(await pending,false);assert.equal(m.calls.records,0);assert.ok(m.calls.stops);assert.equal(m.saved(),'previous')});
 await test('permission denial releases lock and allows retry',async()=>{const m=makeMedia();m.permit(async()=>{throw Error('denied')});assert.equal(await m.begin(),false);assert.equal(m.button.disabled,false);assert.match(m.message.textContent,/Микрофон недоступен/);m.permit(async()=>m.track());assert.equal(await m.begin(),true);assert.equal(await m.ctx.finishMediaCapture(),true)});
 await test('duplicate stop shares a single save and publishes one audio ID',async()=>{const m=makeMedia();await m.begin();const a=m.ctx.finishMediaCapture(),b=m.ctx.finishMediaCapture();assert.equal(a,b);assert.equal(await a,true);assert.equal(m.calls.persisted,1);assert.equal(m.calls.stored.length,1);assert.ok(m.player.src)});
 await test('profile switch while storing cannot attach to a different question or account',async()=>{const m=makeMedia(),d=defer();m.put(()=>d.promise);await m.begin();const pending=m.ctx.finishMediaCapture();await Promise.resolve();m.ctx.activeProfile='vladlen';m.ctx.db={};d.resolve();assert.equal(await pending,false);assert.equal(m.saved(),'previous');assert.equal(m.calls.persisted,0);assert.equal(m.calls.attached.length,0)});
 await test('failed local save retains prior audio and enables retry',async()=>{const m=makeMedia();m.put(async()=>{throw Error('quota')});await m.begin();assert.equal(await m.ctx.finishMediaCapture(),false);assert.equal(m.saved(),'previous');assert.equal(m.button.disabled,false);assert.match(m.message.textContent,/Предыдущий ответ не изменён/)});
 await test('missing recorder completion cannot hang submission indefinitely',async()=>{const m=makeMedia();await m.begin();m.ctx.lastRecorder.stop=()=>{m.ctx.lastRecorder.state='inactive'};const pending=m.ctx.finishMediaCapture();m.kit.fire(15000);assert.equal(await pending,false);assert.equal(m.button.disabled,false);assert.equal(m.saved(),'previous')});
 await test('late old audio restoration cannot replace a new recording',async()=>{const m=makeMedia(),d=defer();m.get(()=>d.promise);const pending=m.ctx.restoreRecordedAudio(m.player,'old');m.ctx.setRecordedAudio(m.player,new Blob(['new']));const current=m.player.src;d.resolve(new Blob(['old']));assert.equal(await pending,false);assert.equal(m.player.src,current);m.ctx.endMediaView();assert.deepEqual(m.calls.revoked,[current]);assert.equal(m.player.src,undefined)});
 await test('playback replacement and screen exit revoke every allocated URL',async()=>{const m=makeMedia();m.ctx.setRecordedAudio(m.player,new Blob(['a']));m.ctx.setRecordedAudio(m.player,new Blob(['b']));m.ctx.endMediaView();assert.deepEqual(m.calls.revoked,m.calls.attached);assert.equal(m.player.hidden,true)});
 await test('AI cancellation aborts pending request and ignores late result',async()=>{const a=makeAI(),d=defer();let signal;a.ctx.fetch=(_u,opt)=>{signal=opt.signal;return d.promise};const pending=a.run();assert.equal(a.cancel.hidden,false);a.cancel.onclick();await pending;assert.equal(signal.aborted,true);assert.equal(a.ctx.db.h[0].aiReview,undefined);assert.equal(a.button.disabled,false);d.resolve({ok:true,json:async()=>a.result});assert.match(a.output.innerHTML,/отменена/)});
 await test('AI body timeout is bounded even when transport ignores AbortSignal',async()=>{const a=makeAI(),d=defer();a.ctx.fetch=async()=>({ok:true,json:()=>d.promise});const pending=a.run();await Promise.resolve();await Promise.resolve();assert.equal(a.kit.jobs.size,1);const deadline=[...a.kit.jobs.values()][0].ms;assert.equal(deadline,245000,'Client deadline must cover bounded model retry');a.kit.fire(deadline);await pending;assert.equal(a.ctx.db.h[0].aiReview,undefined);assert.match(a.output.innerHTML,/не ответил вовремя/);assert.equal(a.button.disabled,false);assert.equal(a.kit.jobs.size,0)});
 await test('changing answer or profile before AI result prevents saving',async()=>{const a=makeAI(),d=defer();a.ctx.fetch=()=>d.promise;const pending=a.run();a.ctx.db.h[0].a='different';a.ctx.activeProfile='vladlen';d.resolve({ok:true,json:async()=>a.result});await pending;assert.equal(a.ctx.db.h[0].aiReview,undefined);assert.match(a.output.innerHTML,/изменились/)});
 await test('navigation cancels all in-flight AI requests; next review succeeds',async()=>{const a=makeAI(),d=defer();a.ctx.fetch=()=>d.promise;const pending=a.run();a.ctx.cancelAIRequests();await pending;assert.equal(a.ctx.db.h[0].aiReview,undefined);a.ctx.fetch=async()=>({ok:true,json:async()=>a.result});await a.run();assert.equal(a.ctx.db.h[0].aiReview.practice_estimate,4);assert.equal(a.ctx.saved,1);assert.equal(a.kit.jobs.size,0)});
 await test('busy or unavailable service preserves prior score and never displays raw server details',async()=>{
   const a=makeAI();await a.run();const row=a.ctx.db.h[0],prior=row.aiReview,answer=row.a;
   for(const status of [401,403,413,422,429,502,503,504,500]){
     let read=0;a.ctx.fetch=async()=>({ok:false,status,json:async()=>{read++;return {detail:'private diagnostic https://example.test/secret'}}});
     await a.run();assert.equal(read,0);assert.equal(row.aiReview,prior);assert.equal(row.a,answer);assert.equal(a.ctx.saved,1);
     assert.match(a.output.innerHTML,/Ответ сохранён/);assert.match(a.output.innerHTML,/4\/5/);assert.doesNotMatch(a.output.innerHTML,/private diagnostic|example\.test/);
     assert.equal(a.button.disabled,false);assert.equal(a.kit.jobs.size,0);
   }
   a.ctx.fetch=async()=>{throw Error('private network address')};await a.run();assert.match(a.output.innerHTML,/Нет соединения/);assert.doesNotMatch(a.output.innerHTML,/private network/);
   a.ctx.fetch=async()=>({ok:true,json:async()=>{throw Error('HTML error page')}});await a.run();assert.match(a.output.innerHTML,/нечитаемый ответ/);assert.equal(row.aiReview,prior);
 });
 await test('one heavy review per tab and prior score visible until cancellation',async()=>{
   const a=makeAI();await a.run();const row=a.ctx.db.h[0],prior=row.aiReview,d=defer();let calls=0;
   a.ctx.db.h.push({a:'another response',q:{skill:2,ask:'write'}});
   const output={innerHTML:'',isConnected:true},form={dataset:{source:'practice',record:'1',key:''},isConnected:true,querySelector:s=>s==='.ai-review-output'?output:null},button={disabled:false,closest:()=>form};
   a.ctx.fetch=()=>{calls++;return d.promise};const pending=a.run();
   assert.match(a.output.innerHTML,/Предыдущий разбор/);assert.match(a.output.innerHTML,/4\/5/);
   await a.ctx.runAutomaticReview(button);assert.equal(calls,1);assert.match(output.innerHTML,/Другая AI-проверка/);assert.equal(a.ctx.db.h[1].aiReview,undefined);
   a.cancel.onclick();await pending;assert.equal(row.aiReview,prior);assert.equal(a.ctx.saved,1);
   a.ctx.fetch=async()=>({ok:true,json:async()=>a.result});await a.ctx.runAutomaticReview(button);
   assert.equal(a.ctx.db.h[1].aiReview.practice_estimate,4);assert.equal(a.ctx.saved,2);assert.equal(a.kit.jobs.size,0);
 });
 console.log('PASS '+count+' media / AI lifecycle scenarios; VM doubles, no microphone, browser or network.');
})().catch(error=>{console.error(error);process.exitCode=1});
