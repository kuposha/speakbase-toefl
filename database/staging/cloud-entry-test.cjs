'use strict';
const assert=require('node:assert/strict'),{create}=require('./cloud-entry.cjs');
const A='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',B='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const config={version:1,level:'A1'},user=id=>({id,email_confirmed_at:'2026-11-29T00:00:00Z'});
function fixture(){
 const state={id:A,access:'pending',setup:config,loads:[],activated:[],locked:0,cleared:0};
 const auth={getUser:async()=>({data:{user:user(state.id)}})};
 const access={status:async()=>({id:state.id,access:state.access,role:'student'}),readSetup:async()=>state.setup};
 const flow=create({auth,access,loadProgress:async id=>{state.loads.push(id);return state.load?state.load(id):null},activate:x=>state.activated.push(x),showEnrollment:x=>state.screen=x,lock:()=>state.locked++,clear:()=>state.cleared++});
 return {state,flow,auth,access,ready:()=>state.screen.onReady({identity:{id:A},settings:config})};
}
(async()=>{
 let f=fixture();await f.flow.enter(user(A));assert.equal(f.state.loads.length,0);assert.equal(f.state.activated.length,0);
 await assert.rejects(f.ready(),/Доступ/);assert.equal(f.state.loads.length,0);
 f.state.access='lifetime';assert.equal(await f.ready(),true);assert.deepEqual(f.state.loads,[A]);assert.equal(f.state.activated[0].identity.id,A);assert.equal(f.state.activated[0].loaded,null);
 f=fixture();f.state.access='lifetime';await f.flow.enter(user(A));f.state.setup={version:1,level:'B1'};await assert.rejects(f.ready(),/Настройки/);assert.equal(f.state.loads.length,0);
 f=fixture();f.state.access='lifetime';await f.flow.enter(user(A));f.state.load=()=>({owner:B,state:{}});await assert.rejects(f.ready(),/другому аккаунту/);assert.equal(f.state.activated.length,0);
 f=fixture();f.state.access='lifetime';await f.flow.enter(user(A));f.state.load=()=>{f.state.access='pending';return null};await assert.rejects(f.ready(),/Доступ изменился/);assert.equal(f.state.activated.length,0);
 f=fixture();f.state.access='lifetime';await f.flow.enter(user(A));let release;f.state.load=()=>new Promise(r=>release=r);const attempt=f.ready();while(!release)await new Promise(setImmediate);f.flow.authEvent('SIGNED_OUT',null);release(null);assert.equal(await attempt,false);assert.equal(f.state.activated.length,0);
 f=fixture();f.state.access='lifetime';await f.flow.enter(user(A));f.flow.authEvent('SIGNED_IN',{user:user(B)});assert.equal(await f.ready(),false);assert.equal(f.state.loads.length,0);
 f=fixture();await f.flow.enter(user(A));f.flow.authEvent('PASSWORD_RECOVERY',{user:user(A)});assert.equal(await f.ready(),false);
 f=fixture();f.auth.getUser=async()=>({data:{user:{id:A}}});await assert.rejects(f.flow.enter(user(A)),/подтверждение/);assert.equal(f.state.loads.length,0);
 console.log('PASS cloud entry: pending gate, verified owner, settings, entitlement recheck, foreign snapshot denial, logout and recovery races');
})().catch(e=>{console.error(e);process.exitCode=1});
