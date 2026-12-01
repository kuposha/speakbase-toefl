'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('cloud.js','utf8'),part=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b));
function fixture(mark=null){
 const user={id:'A'},state={forms:[],enters:[],reloaded:0,locked:0};
 let authCallback,resolve;
 const store=new Map(mark?[['speakbase.password-recovery-owner',mark]]:[]);
 const c=vm.createContext({cloudUser:null,recovery:false,sessionStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},cloud:{auth:{onAuthStateChange:fn=>{authCallback=fn},getSession:()=>new Promise(r=>resolve=r)}},location:{reload(){state.reloaded++}},endMediaView(){},lock(){state.locked++},form(recover){vm.runInContext('++authGeneration',c);state.forms.push(recover)},enter(user,allowed){state.enters.push({user,allowed});return Promise.resolve()},gate:{querySelector:()=>({textContent:''})},offerRecoveryExport(){}});
 vm.runInContext(part('let authGeneration=0','const gate=document.createElement')+part('const bootGeneration=authGeneration','const saveLocalBlob=blobPut'),c);
 return {c,state,store,send:(event,session)=>authCallback(event,session),resolve:(id='A')=>resolve({data:{session:id?{user:{id}}:null}}),flush:()=>new Promise(setImmediate)};
}
(async()=>{
 let f=fixture();f.send('PASSWORD_RECOVERY',{user:{id:'A'}});f.resolve();await f.flush();
 assert.deepEqual(f.state.forms,[true]);assert.equal(f.state.enters.length,0);assert.equal(f.store.get('speakbase.password-recovery-owner'),'A');
 f=fixture();f.resolve();await f.flush();assert.equal(f.state.enters.length,1);assert.equal(f.state.enters[0].allowed(),true);
 f.send('PASSWORD_RECOVERY',{user:{id:'A'}});assert.equal(f.state.enters[0].allowed(),false);
 f=fixture('A');f.resolve();await f.flush();assert.deepEqual(f.state.forms,[true]);assert.equal(f.state.enters.length,0);
 f=fixture('A');f.resolve('B');await f.flush();assert.equal(f.state.enters.length,1);assert.equal(f.store.size,0);
 f=fixture();f.send('SIGNED_OUT',null);f.resolve();await f.flush();assert.deepEqual(f.state.forms,[false]);assert.equal(f.state.enters.length,0);
 f=fixture();f.c.cloudUser={id:'A'};f.send('PASSWORD_RECOVERY',{user:{id:'B'}});assert.equal(f.c.cloudUser,null);assert.equal(f.state.reloaded,1);
 f=fixture();f.c.recovery=true;f.resolve(null);await f.flush();
 assert.deepEqual(f.state.forms,[false]);assert.equal(f.c.recovery,false);assert.equal(f.state.enters.length,0);
 console.log('PASS 7 auth event scenarios: expired recovery link, delayed initial session, pending identity, recovery reload, owner mismatch, logout, cross-account recovery');
})().catch(e=>{console.error(e);process.exitCode=1});
