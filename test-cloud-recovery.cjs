'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('cloud.js','utf8');
const segment=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b));
function fixture(profile,raw,dirty,row,opts={}){
 const id='fixture-'+profile,key='account.'+id,store=new Map();
 if(raw!==null)store.set(key,raw);if(dirty)store.set(key+'.pending','1');
 if(opts.stamp)store.set(key+'.base',opts.stamp);
 const calls={persist:0,render:0,write:0,adopt:0};
 const user={id,app_metadata:{speakbase_profile:profile}};
 const c=vm.createContext({local:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},cacheRead:null,memoryUnsaved:false,recoveryOwner:null,baseSnapshotKey:i=>'account.'+i+'.baseSnapshot',accountKey:i=>'account.'+i,dirtyKey:i=>'account.'+i+'.pending',stampKey:i=>'account.'+i+'.base',emptyState:()=>({h:[],plans:{},topics:[],materials:[],tests:[],draft:null,exam:null}),cloud:{auth:{getUser:async()=>({data:{user}})},from:()=>{calls.write++;throw Error('Unexpected remote write')}},remoteState:async()=>row,activeProfile:null,conflict:false,db:null,cloudUser:null,render:()=>calls.render++,gate:{remove(){}},document:{querySelector:()=>({inert:true})},persist:()=>calls.persist++,status:()=>{},retryUploads:async()=>{},syncFailure:()=>{}});
 vm.runInContext(segment('function parseAccountSnapshot','async function remoteState')+segment('function rememberBase','async function saveChanges')+segment('async function saveChanges','function syncNow')+segment('async function enter','async function pull'),c);
 c.user=user;return {c,calls,store,key};
}
(async()=>{
 const remote={state:{topics:['remote']},updated_at:'2026-11-25T10:00:00Z'};
 for(const profile of ['marina','vladlen']){
  const pending=JSON.stringify({topics:['local-'+profile]});
  let f=fixture(profile,pending,true,remote);await vm.runInContext('enter(user)',f.c);assert.equal(f.c.db.topics[0],'local-'+profile);assert.equal(f.store.get(f.key+'.pending'),'1');assert.equal(f.calls.persist,1);
  f=fixture(profile,pending,false,null);await vm.runInContext('enter(user)',f.c);assert.equal(f.c.db.topics[0],'local-'+profile);
  f=fixture(profile,pending,false,remote);await vm.runInContext('enter(user)',f.c);assert.equal(f.c.db.topics[0],'remote');assert.equal(f.calls.persist,0);
  for(const broken of ['{broken','null','[]','{"h":{}}','{"plans":[]}']){
   f=fixture(profile,broken,true,remote);await assert.rejects(vm.runInContext('enter(user)',f.c),/локальн/i);assert.equal(f.store.get(f.key),broken);assert.equal(f.calls.persist,0);assert.equal(f.calls.render,0);
  }
  f=fixture(profile,'{broken',true,remote);f.c.cloudUser=f.c.user;await assert.rejects(vm.runInContext('saveChanges(user.id)',f.c),/повреждены/);assert.equal(f.calls.write,0);assert.equal(f.store.get(f.key),'{broken');
  f=fixture(profile,null,true,remote);await assert.rejects(vm.runInContext('enter(user)',f.c),/отсутствует/);assert.equal(f.calls.persist,0);
  f=fixture(profile,null,true,remote);f.c.cloudUser=f.c.user;await assert.rejects(vm.runInContext('saveChanges(user.id)',f.c),/отсутствует/);assert.equal(f.calls.write,0);
 }
 // A recovery or logout event invalidates a delayed login before any adoption.
 let f=fixture('marina',null,false,remote),allowed=true;
 let release;f.c.cloud.auth.getUser=()=>new Promise(resolve=>{release=resolve});
 let pending=f.c.enter(f.c.user,()=>allowed);allowed=false;release({data:{user:f.c.user}});
 assert.equal(await pending,false);assert.equal(f.calls.render,0);assert.equal(f.store.size,0);
 f=fixture('vladlen',null,false,remote);allowed=true;
 f.c.remoteState=()=>new Promise(resolve=>{release=resolve});
 pending=f.c.enter(f.c.user,()=>allowed);await new Promise(setImmediate);allowed=false;release(remote);
 assert.equal(await pending,false);assert.equal(f.calls.render,0);assert.equal(f.store.size,0);
 assert.equal(await f.c.enter(f.c.user,()=>false),false);
 console.log('PASS 3 obsolete-authentication guards: before identity, during identity and during cloud read');
 assert.ok(!source.includes('reset-seen'));assert.ok(!source.includes('resetAt='));assert.ok(source.includes('Восстановление сессии…'));assert.ok(source.includes('Не удалось сохранить данные на устройстве'));
 console.log('PASS 22 modeled recovery scenarios: 2 profiles; pending local data, absent remote row, clean cloud adoption, malformed snapshots and missing snapshot; no remote writes on invalid state. Startup and quota messages checked statically.');
})().catch(e=>{console.error(e);process.exitCode=1});
