'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('cloud.js','utf8'),part=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b));
const deferred=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve}};
const id='A',key='account.A',revision='2026-11-28T00:00:00.000Z',next='2026-11-28T01:00:00.000Z';
const state=topic=>({h:[],plans:{},topics:topic?[topic]:[],materials:[],tests:[],draft:null,exam:null});
const raw=topic=>JSON.stringify(state(topic));
function fixture(){
 const store=new Map([[key,raw('base')],[key+'.base',revision]]),read=deferred(),write=deferred();let renders=0,writes=0,reads=0;
 const c=vm.createContext({local:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},accountKey:i=>'account.'+i,dirtyKey:i=>'account.'+i+'.pending',stampKey:i=>'account.'+i+'.base',baseSnapshotKey:i=>'account.'+i+'.baseSnapshot',emptyState:()=>state(),cacheRead:raw('base'),memoryUnsaved:false,conflict:false,cloudUser:{id},db:state('base'),timer:null,clearTimeout(){},setTimeout(){},status:s=>{c.message=s},queue:Promise.resolve(),syncNow:async()=>{},syncFailure(){},remoteState:()=>{reads++;return read.promise},document:{querySelector:()=>null},render(){renders++},retryUploads:async()=>{},cloud:{from:()=>({update:()=>({eq:()=>({eq:()=>({select:()=>({maybeSingle:()=>{writes++;return write.promise}})})})})})}});
 vm.runInContext(part('function parseAccountSnapshot','async function remoteState')+part('function rememberBase','function syncNow')+part('persist=function(){','async function enter')+part('async function pull(){','function refresh()'),c);
 return {c,store,read,write,get renders(){return renders},get reads(){return reads},get writes(){return writes}};
}
(async()=>{
 let f=fixture();let p=f.c.pull();await new Promise(setImmediate);assert.equal(f.reads,1);f.read.resolve({state:state('remote'),updated_at:next});await p;assert.equal(f.c.db.topics[0],'remote');assert.equal(f.renders,1);
 f=fixture();p=f.c.pull();await new Promise(setImmediate);f.c.db=state('newer-local');f.c.persist();f.store.set(key+'.base',next);f.store.delete(key+'.pending');f.read.resolve({state:state('stale'),updated_at:revision});await p;assert.equal(f.c.db.topics[0],'newer-local');assert.equal(f.store.get(key),raw('newer-local'));assert.equal(f.renders,0);
 f=fixture();p=f.c.pull();await new Promise(setImmediate);f.store.set(key,raw('other-tab'));f.store.set(key+'.base',next);f.read.resolve({state:state('stale'),updated_at:revision});await p;assert.equal(f.c.conflict,true);assert.equal(f.store.get(key),raw('other-tab'));assert.equal(f.renders,0);
 f=fixture();f.store.set(key,raw('other-tab'));await f.c.pull();assert.equal(f.reads,0);assert.equal(f.c.conflict,true);
 f=fixture();p=f.c.pull();await new Promise(setImmediate);f.c.cloudUser={id:'B'};f.read.resolve({state:state('remote'),updated_at:next});await p;assert.equal(f.renders,0);assert.equal(f.store.get(key),raw('base'));
 f=fixture();f.c.db=state('mine');f.c.persist();p=f.c.saveChanges(id);assert.equal(f.writes,1);f.store.set(key,raw('other-tab'));f.store.set(key+'.base','other-revision');f.write.resolve({data:{updated_at:next},error:null});await p;assert.equal(f.c.conflict,true);assert.equal(f.store.get(key+'.base'),'other-revision');assert.equal(f.store.get(key),raw('other-tab'));assert.equal(f.store.get(key+'.pending'),'1');
 f=fixture();f.c.db=state('mine');f.c.persist();p=f.c.saveChanges(id);f.c.db=state('mine-newer');f.c.persist();f.write.resolve({data:{updated_at:next},error:null});await p;assert.equal(f.store.get(key+'.base'),next);assert.equal(f.store.get(key+'.pending'),'1');assert.equal(f.store.get(key),raw('mine-newer'));assert.equal(f.c.conflict,false);
 f=fixture();assert.throws(()=>f.c.parseAccountSnapshot('{"__proto__":{"injected":true}}'),/повреждены/);assert.throws(()=>f.c.parseAccountSnapshot('{"topics":[{"constructor":{}}]}'),/повреждены/);
 // Owner switches while local IndexedDB read and remote upload are in flight.
 function audio(){const store=new Map([['A.queue','["voice"]'],['B.queue','["other"]']]),localRead=deferred(),remoteA=deferred(),remoteB=deferred(),requests=[];const c=vm.createContext({cloudUser:{id:'A'},local:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},uploadKey:i=>i+'.queue',blobPut:async()=>{},blobGet:k=>k.startsWith('A/')?localRead.promise:Promise.resolve(new Blob(['B'])),syncFailure(){},status(){},cloud:{storage:{from:()=>({upload(path){requests.push(path);return path.startsWith('A/')?remoteA.promise:remoteB.promise}})}}});vm.runInContext(source.slice(source.indexOf('const saveLocalBlob=blobPut')),c);return {c,store,localRead,remoteA,remoteB,requests};}
 let a=audio();p=a.c.retryUploads();a.c.cloudUser={id:'B'};a.localRead.resolve(new Blob(['A']));await p;assert.deepEqual(a.requests,[]);assert.equal(a.store.get('A.queue'),'["voice"]');
 a=audio();p=a.c.retryUploads();a.localRead.resolve(new Blob(['A']));await new Promise(setImmediate);assert.deepEqual(a.requests,['A/voice']);a.c.cloudUser={id:'B'};const bp=a.c.retryUploads();await new Promise(setImmediate);assert.deepEqual(a.requests,['A/voice','B/other']);a.remoteA.resolve({error:null});await p;assert.equal(a.store.get('A.queue'),'["voice"]');a.remoteB.resolve({error:null});await bp;assert.equal(a.store.get('B.queue'),'[]');
 console.log('PASS 9 synchronization/ownership scenarios and 2 prototype-key rejection checks. Synthetic state only.');
})().catch(e=>{console.error(e);process.exitCode=1});
