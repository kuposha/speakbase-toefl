'use strict';
// Candidate-only orchestration for a verified Supabase session. Access checks
// use the existing protected account-access SDK adapter, never auth metadata.
// No side effects on a production entry point; no direct persistence here.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SpeakBaseCloudEntry=api})(typeof globalThis==='object'?globalThis:this,function(){
 function create({auth,access,loadProgress,activate,showEnrollment,lock,clear}){
  let generation=0,owner=null,entered=false;
  const invalidate=()=>{++generation;owner=null;entered=false;lock();clear()};
  async function check(id,current){
   if(!current())return null;
   const response=await auth.getUser();
   if(!current())return null;
   if(response?.error)throw response.error;
   const user=response?.data?.user;
   if(!user?.id||user.id!==id||!user.email_confirmed_at||user.is_anonymous===true)throw Error('Сессия или подтверждение email изменились.');
   const info=await access.status();
   if(!current())return null;
   if(info.id!==id)throw Error('Ответ относится к другому аккаунту.');
   return {user,info};
  }
  async function enter(user,allowed=()=>true){
   const ticket=++generation;
   owner=user?.id||null;entered=false;lock();clear();
   const current=()=>ticket===generation&&allowed();
   if(!owner)throw Error('Требуется подтверждённый аккаунт.');
   const id=owner,identity=await check(id,current);
   if(!identity)return false;
   // First-run UI can request access, then save onboarding. No learning
   // progress, audio or cache adoption before an entitlement is confirmed.
   showEnrollment({identity:identity.info,current,onReady:async payload=>{
    if(!current())return false;
    const verified=await check(id,current);
    if(!verified)return false;
    if(verified.info.access!=='lifetime'||payload?.identity?.id!==id)throw Error('Доступ не подтверждён.');
    const settings=await access.readSetup();
    if(!current())return false;
    if(!settings||JSON.stringify(settings)!==JSON.stringify(payload.settings))throw Error('Настройки изменились. Повтори вход.');
    const loaded=await loadProgress(id);
    if(!current())return false;
    const latest=await check(id,current);
    if(!latest)return false;
    if(latest.info.access!=='lifetime')throw Error('Доступ изменился.');
    if(loaded!==null&&loaded?.owner!==id)throw Error('Копия принадлежит другому аккаунту.');
    if(entered)return false;
    // Activation is synchronous and must keep the shell locked on error.
    activate({user:latest.user,identity:latest.info,settings,loaded,current});
    entered=true;return true;
   }});
   return true;
  }
  function authEvent(event,session){
   const id=session?.user?.id;
   if(event==='SIGNED_OUT'||event==='PASSWORD_RECOVERY'||(event==='SIGNED_IN'&&owner&&id!==owner)){invalidate();return true}
   return false;
  }
  return {enter,invalidate,authEvent,owner:()=>owner,entered:()=>entered};
 }
 return {create};
});
