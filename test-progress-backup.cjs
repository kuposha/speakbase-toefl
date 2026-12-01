'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('cloud.js','utf8');
const part=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b));
const clone=x=>JSON.parse(JSON.stringify(x));
const id='account-A',profile='marina',key='account.'+id,stamp='2026-11-28T00:00:00.000Z';
const question={skill:4,topic:'Past Simple',level:'A2',min:10,ask:'I ___ yesterday.'};
const base={h:[{q:question,day:'2026-11-28',a:'worked',issues:[],correct:true}],plans:{'2026-11-29':[question]},topics:['Study'],materials:[{id:'m1',title:'Notes',file:'private-file'}],tests:[],draft:{q:question,multi:true,items:[question],index:0,answers:[0],lastAnswer:0},exam:null,vocabulary:[{id:1,en:'work',ru:'работать',category:'Study',status:'learned'}],course:{unit:1,reports:[],weak:[],session:{items:[{stage:1,ask:'Q'}],answers:[],pos:0,draft:'my answer'}},examStudio:{active:null,history:[]}};
function fixture(){
 const raw=JSON.stringify(base),store=new Map([[key,raw],[key+'.base',stamp]]);let fail=null,remote={state:clone(base),updated_at:stamp},auth={user:{id,app_metadata:{speakbase_profile:profile}}},visible=true;
 const c=vm.createContext({local:{getItem:k=>store.get(k)??null,setItem:(k,v)=>{if(k===fail)throw Error('QuotaExceeded');store.set(k,String(v));},removeItem:k=>store.delete(k)},accountKey:i=>'account.'+i,dirtyKey:i=>'account.'+i+'.pending',stampKey:i=>'account.'+i+'.base',emptyState:()=>({h:[],plans:{},topics:[],materials:[],tests:[],draft:null,exam:null}),cacheRead:raw,memoryUnsaved:false,conflict:false,cloudUser:{id},activeProfile:profile,db:clone(base),timer:null,clearTimeout(){},queue:Promise.resolve(),status(){},cloud:{auth:{getUser:async()=>({data:auth})}},remoteState:async()=>remote});
 vm.runInContext(part('function parseAccountSnapshot','function cached')+part('const progressBackupLimit','function openProgressRestore'),c);
 const state=clone(base);state.topics.push('restored');state.h[0].a='restored answer';const incoming=c.makeProgressBackup(id,profile,state);const expected={current:raw,raw,stamp,visible:()=>visible};
 return {c,store,raw,incoming,expected,restore:()=>c.restoreProgressBackup(JSON.stringify(incoming),id,profile,expected),fail:k=>fail=k,remote:r=>remote=r,auth:r=>auth=r,hide:()=>visible=false};
}
(async()=>{
 let f=fixture();assert.equal(f.c.readProgressBackup(JSON.stringify(f.incoming),id,profile).state.vocabulary[0].en,'work');
 assert.throws(()=>f.c.readProgressBackup(JSON.stringify(f.incoming),'account-B',profile),/другому/);
 assert.throws(()=>f.c.readProgressBackup(JSON.stringify(f.incoming),id,'vladlen'),/другому/);
 assert.throws(()=>f.c.readProgressBackup(JSON.stringify(base),id,profile),/именная/);
 assert.throws(()=>f.c.readProgressBackup('{broken',id,profile),/JSON/);
 assert.throws(()=>f.c.readProgressBackup(JSON.stringify(f.incoming).replace('"state":{','"state":{"__proto__":{},'),id,profile),/JSON/);
 for(const change of [s=>s.h[0].day='<bad>',s=>s.plans['2026-11-29']={},s=>s.draft.answers=[99],s=>s.course.session.pos=99,s=>s.vocabulary=[null],s=>s.examStudio.history={}]){const bad=clone(f.incoming);change(bad.state);assert.throws(()=>f.c.readProgressBackup(JSON.stringify(bad),id,profile),/Структура/);}
 vm.runInContext(part('function conflictProgressBackup','function mergeCandidate'),f.c);
 const named=f.c.conflictProgressBackup(id,profile,base);
 assert.equal(f.c.readProgressBackup(JSON.stringify(named),id,profile).state.h[0].a,'worked');
 assert.throws(()=>f.c.readProgressBackup(JSON.stringify(named),'account-B',profile),/другому/);
 assert.throws(()=>f.c.conflictProgressBackup(id,profile,{...base,h:[null]}),/Структура/);
 console.log('PASS owner-bound conflict export is importable; foreign and invalid copies rejected');
 await f.restore();assert.equal(f.c.db.h[0].a,'restored answer');assert.equal(f.store.get(key+'.pending'),'1');assert.equal(f.store.get(key+'.base'),stamp);assert.deepEqual(JSON.parse(f.store.get(key+'.beforeRestore')).state,base);assert.equal(JSON.parse(f.store.get(key)).materials[0].file,'private-file');
 // Reverse by importing saved pre-restore copy after simulated successful sync.
 f=fixture();const old=f.c.makeProgressBackup(id,profile,base);assert.equal(f.c.readProgressBackup(JSON.stringify(old),id,profile).state.h[0].a,'worked');
 f=fixture();f.fail(key+'.beforeRestore');await assert.rejects(f.restore(),/QuotaExceeded/);assert.equal(f.store.get(key),f.raw);assert.equal(f.store.has(key+'.pending'),false);
 f=fixture();f.fail(key);await assert.rejects(f.restore(),/QuotaExceeded/);assert.equal(f.store.get(key),f.raw);assert.equal(f.c.db.h[0].a,'worked');assert.equal(JSON.parse(f.store.get(key+'.beforeRestore')).state.h[0].a,'worked');
 f=fixture();f.remote({state:base,updated_at:'later'});await assert.rejects(f.restore(),/Облачная/);assert.equal(f.store.get(key),f.raw);
 f=fixture();f.remote({state:{...base,topics:['remote changed']},updated_at:stamp});await assert.rejects(f.restore(),/Облачная/);assert.equal(f.store.get(key),f.raw);
 f=fixture();f.remote({state:Object.fromEntries(Object.entries(base).reverse()),updated_at:stamp});await f.restore();assert.equal(f.c.db.h[0].a,'restored answer');
 f=fixture();f.c.db.topics.push('unsaved');await assert.rejects(f.restore(),/изменились/);assert.equal(f.store.get(key),f.raw);
 f=fixture();f.store.set(key,JSON.stringify({...base,topics:['other tab']}));await assert.rejects(f.restore(),/изменились/);assert.equal(JSON.parse(f.store.get(key)).topics[0],'other tab');
 f=fixture();f.store.set(key+'.pending','1');await assert.rejects(f.restore(),/изменились/);assert.equal(f.store.get(key),f.raw);
 f=fixture();f.auth({user:{id:'other',app_metadata:{speakbase_profile:profile}}});await assert.rejects(f.restore(),/Сессия/);assert.equal(f.store.get(key),f.raw);
 f=fixture();f.hide();await assert.rejects(f.restore(),/изменились/);assert.equal(f.store.get(key),f.raw);
 f=fixture();f.c.activeProfile='vladlen';await assert.rejects(f.restore(),/изменились/);assert.equal(f.store.get(key),f.raw);
 f=fixture();f.c.remoteState=async()=>{f.hide();return {state:base,updated_at:stamp}};await assert.rejects(f.restore(),/изменились/);assert.equal(f.store.get(key),f.raw);
 console.log('PASS progress backup: owner and profile, format, invalid fields, exact replacement and previous snapshot, quota, remote revision/content, ordering, unsaved edits, concurrent tab, wrong identity and stale dialog. VM only; no real cloud.');
})().catch(e=>{console.error(e);process.exitCode=1});
