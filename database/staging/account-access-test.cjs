'use strict';
const assert=require('node:assert/strict'),{create}=require('./account-access.cjs');
const A='00000000-0000-4000-8000-000000000001',B='00000000-0000-4000-8000-000000000002';
function fixture(){
 let user={id:B,email_confirmed_at:'2026-11-29T00:00:00Z',user_metadata:{role:'admin',plan:'lifetime'}};
 const tables={speakbase_admin_memberships:new Map([[A,{user_id:A}]]),speakbase_access_requests:new Map([[A,{user_id:A,display_name:'Admin'}]]),speakbase_lifetime_grants:new Map([[A,{user_id:A,access_kind:'lifetime'}]])};
 let signup=null,immediate=false,signouts=0,insertCalls=0,fail=null;
 const admin=()=>tables.speakbase_admin_memberships.has(user.id);
 const client={auth:{getUser:async()=>({data:{user}}),signUp:async payload=>{signup=payload;return {data:{session:immediate?{}:null}}},signOut:async()=>{signouts++;return {data:null}}},from(table){
  const selected={id:null,select(){return this},eq(k,v){assert.equal(k,'user_id');this.id=v;return this},async maybeSingle(){if(fail)return {error:fail};return {data:this.id===user.id||admin()?tables[table].get(this.id)||null:null}},order(){return this},async limit(){return {data:[...tables[table].values()].filter(r=>r.user_id===user.id||admin())}},async insert(row){insertCalls++;if(table==='speakbase_lifetime_grants'&&!admin())return {error:{code:'42501'}};if(tables[table].has(row.user_id))return {error:{code:'23505'}};tables[table].set(row.user_id,{...row,...(table==='speakbase_lifetime_grants'?{access_kind:'lifetime'}:{})});return {data:null}}};
  return selected;
 }};
 return {client,tables,user:v=>user=v,immediate:()=>immediate=true,fail:v=>fail=v,stats:()=>({signup,signouts,insertCalls})};
}
(async()=>{
 const f=fixture(),api=create(f.client,'https://example.test/preview/');
 assert.throws(()=>create(f.client,'http://example.test/'),/Небезопасный/);
 assert.equal((await api.status()).role,'student');assert.equal((await api.status()).access,'request_required');
 await assert.rejects(api.grantLifetime(B),/Нет административного/);
 await assert.rejects(api.listRequests(),/Нет административного/);
 await assert.rejects(api.productMetrics(),/Нет административного/);
 assert.deepEqual(await api.register({email:'student@example.test',password:'fake-password',displayName:'  Learner  '}),{state:'check_email'});
 assert.deepEqual(f.stats().signup.options.data,{display_name:'Learner'});
 assert.equal(f.stats().signup.options.emailRedirectTo,'https://example.test/preview/');
 f.immediate();await assert.rejects(api.register({email:'student@example.test',password:'fake-password',displayName:'Learner'}),/подтверждение email/);assert.equal(f.stats().signouts,1);
 f.user({id:B,email_confirmed_at:null});await assert.rejects(api.requestAccess('Learner'),/Подтвердите/);
 f.user({id:B,email_confirmed_at:'verified'});assert.equal((await api.requestAccess('Learner')).access,'pending');
 assert.equal((await api.requestAccess('Learner')).access,'pending');assert.equal(f.stats().insertCalls,1);
 f.user({id:A,email_confirmed_at:'verified'});const requests=await api.listRequests();assert.equal(requests.length,2);assert.equal(requests.find(x=>x.user_id===B).access,'pending');
 assert.deepEqual(await api.grantLifetime(B),{id:B,access:'lifetime'});assert.deepEqual(await api.grantLifetime(B),{id:B,access:'lifetime'});
 f.client.rpc=async name=>{assert.equal(name,'speakbase_product_metrics');return {data:{version:1,requests:2,lifetime:2,pending:0,configured:1,editorialDrafts:0,learningSuppressed:true,learning:null,private:'must not propagate'}}};
 assert.deepEqual(await api.productMetrics(),{requests:2,lifetime:2,pending:0,configured:1,editorialDrafts:0,learningSuppressed:true,learning:null});
 f.client.rpc=async()=>({data:{version:1,requests:-1}});await assert.rejects(api.productMetrics(),/Некорректный/);
 f.user({id:B,email_confirmed_at:'verified'});assert.equal((await api.status()).access,'lifetime');assert.equal((await api.status()).role,'student');
 f.fail(Error('Network error'));await assert.rejects(api.status(),/Network error/);
 console.log('PASS registration client contract: verified identity, email confirmation, pending request, duplicate request, protected admin action, lifetime grant, network failure (mock SDK only)');
})().catch(e=>{console.error(e);process.exitCode=1});
