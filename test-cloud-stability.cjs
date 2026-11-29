'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('cloud.js','utf8');
const segment=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i+1);assert.ok(i>=0&&j>i);return source.slice(i,j)};
function fixture(){
 const id='qa-user',base={h:[],plans:{},topics:[],materials:[],tests:[],draft:null,exam:null},raw=JSON.stringify(base),key='account.'+id,stamp='2026-11-28T00:00:00.000Z';
 const store=new Map([[key,raw],[key+'.base',stamp]]);let failKey=null,writes=[],result={data:{updated_at:'2026-11-28T01:00:00.000Z'},error:null};
 const c=vm.createContext({local:{getItem:k=>store.get(k)??null,setItem:(k,v)=>{if(k===failKey)throw Error('QuotaExceeded');store.set(k,String(v));},removeItem:k=>store.delete(k)},accountKey:i=>'account.'+i,dirtyKey:i=>'account.'+i+'.pending',stampKey:i=>'account.'+i+'.base',baseSnapshotKey:i=>'account.'+i+'.baseSnapshot',emptyState:()=>JSON.parse(raw),cacheRead:raw,memoryUnsaved:false,conflict:false,cloudUser:{id},db:JSON.parse(raw),timer:null,clearTimeout(){},setTimeout(){},status:s=>{c.message=s},syncNow:async()=>{},syncFailure(){},queue:Promise.resolve(),cloud:{from:()=>({update:entry=>({eq:()=>({eq:()=>({select:()=>({maybeSingle:async()=>{writes.push(entry);return result}})})})})})}});
 vm.runInContext(segment('function parseAccountSnapshot','async function remoteState')+segment('function rememberBase','function syncNow')+segment('persist=function(){','async function enter'),c);
 return {id,c,store,key,raw,writes,setFailure:k=>failKey=k,setResult:v=>result=v};
}
(async()=>{
 let f=fixture();f.c.db.topics.push('new');f.c.persist();assert.equal(f.store.get(f.key+'.pending'),'1');await f.c.saveChanges(f.id);assert.equal(f.writes.length,1);assert.equal(f.writes[0].state.topics[0],'new');assert.equal(f.store.get(f.key+'.pending'),undefined);assert.equal(JSON.parse(f.store.get(f.key+'.baseSnapshot')).snapshot.topics[0],'new');
 f=fixture();f.c.db.topics.push('unsaved');f.setFailure(f.key);f.c.persist();assert.equal(f.c.memoryUnsaved,true);assert.equal(f.store.get(f.key),f.raw);await f.c.saveChanges(f.id);assert.equal(f.writes.length,0);f.setFailure(null);f.c.persist();assert.equal(f.c.memoryUnsaved,false);await f.c.saveChanges(f.id);assert.equal(f.writes[0].state.topics[0],'unsaved');
 f=fixture();f.c.db.topics.push('mine');f.store.set(f.key,JSON.stringify({...f.c.db,topics:['other tab']}));f.c.persist();assert.equal(f.c.conflict,true);assert.equal(f.c.memoryUnsaved,true);assert.equal(JSON.parse(f.store.get(f.key)).topics[0],'other tab');await f.c.saveChanges(f.id);assert.equal(f.writes.length,0);
 f=fixture();f.c.db.topics.push('pending');f.c.persist();f.setResult({data:null,error:null});await f.c.saveChanges(f.id);assert.equal(f.c.conflict,true);assert.equal(f.store.get(f.key+'.pending'),'1');assert.equal(JSON.parse(f.store.get(f.key)).topics[0],'pending');
 f=fixture();f.c.db.topics.push('pending');f.c.persist();f.c.cloudUser={id:'someone-else'};await f.c.saveChanges(f.id);assert.equal(f.writes.length,0);
 f=fixture();assert.throws(()=>f.c.adopt(f.id,{state:{vocabulary:{}},updated_at:'new'}),/Неверный формат/);assert.equal(f.store.get(f.key),f.raw);
 f=fixture();f.c.db.topics.push('pending');f.c.persist();f.setFailure(f.key+'.base');await f.c.saveChanges(f.id);assert.equal(f.writes.length,1);assert.equal(f.store.get(f.key+'.pending'),'1');assert.match(f.c.message,/локальная метка/);
 console.log('PASS 7 modeled cloud stability scenarios: normal save, quota failure and retry, concurrent tab guard, remote CAS conflict, wrong session, invalid remote snapshot, failed local revision write. No live data changed.');
})().catch(e=>{console.error(e);process.exitCode=1});
