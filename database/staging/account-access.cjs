'use strict';
// Staging-only client contract. Never construct privileges from a profile name,
// URL, editable metadata, localStorage or the response of signUp alone.
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SpeakBaseAccountAccess=api;
})(typeof globalThis==='object'?globalThis:this,function(){
 function cleanName(value){const s=String(value??'').trim();if(!s||s.length>80)throw Error('Введите имя от 1 до 80 символов.');return s}
 function cleanEmail(value){const s=String(value??'').trim();if(s.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))throw Error('Введите корректный email.');return s}
 function cleanPassword(value){if(typeof value!=='string'||value.length<8||value.length>128)throw Error('Пароль должен содержать от 8 до 128 символов.');return value}
 function checked(result){if(!result||result.error)throw result?.error||Error('Не удалось получить ответ сервера.');return result.data}
 function create(client,redirect){
  const destination=new URL(redirect);
  if(destination.protocol!=='https:'&&!(destination.protocol==='http:'&&['127.0.0.1','localhost'].includes(destination.hostname)))throw Error('Небезопасный адрес подтверждения.');
  if(destination.username||destination.password||destination.hash||destination.search)throw Error('Адрес подтверждения должен быть чистым URL приложения.');
  let busy=false;
  async function single(action){if(busy)throw Error('Предыдущая операция ещё выполняется.');busy=true;try{return await action()}finally{busy=false}}
  async function verifiedUser(){
   const data=checked(await client.auth.getUser()),u=data?.user;
   if(!u?.id||!u.email_confirmed_at||u.is_anonymous===true)throw Error('Подтвердите email и войдите в аккаунт.');
   return u;
  }
  async function ownRow(table,id){
   const row=checked(await client.from(table).select('*').eq('user_id',id).maybeSingle());
   if(row&&row.user_id!==id)throw Error('Ответ относится к другой сессии.');
   return row;
  }
  async function status(){
   const user=await verifiedUser();
   const [admin,grant,request]=await Promise.all([
    ownRow('speakbase_admin_memberships',user.id),
    ownRow('speakbase_lifetime_grants',user.id),
    ownRow('speakbase_access_requests',user.id)
   ]);
   if((await verifiedUser()).id!==user.id)throw Error('Сессия изменилась. Войдите снова.');
   return {id:user.id,displayName:request?.display_name||null,role:admin?'admin':'student',access:grant?.access_kind==='lifetime'?'lifetime':request?'pending':'request_required'};
  }
  async function register({email,password,displayName}){
   return single(async()=>{
    const name=cleanName(displayName),address=cleanEmail(email),secret=cleanPassword(password);
    const data=checked(await client.auth.signUp({email:address,password:secret,options:{emailRedirectTo:destination.href,data:{display_name:name}}}));
    // If email confirmation is misconfigured, do not treat signup as a valid
    // session or proceed to enrollment. Operator must fix Auth config first.
    if(data?.session){
     checked(await client.auth.signOut({scope:'local'}));
     throw Error('Регистрация временно недоступна: требуется подтверждение email на сервере.');
    }
    return {state:'check_email'};
   });
  }
  async function requestAccess(displayName){
   return single(async()=>{
    const name=cleanName(displayName),user=await verifiedUser();
    const before=await status();if(before.id!==user.id)throw Error('Сессия изменилась.');
    if(before.access!=='request_required')return before;
    try{checked(await client.from('speakbase_access_requests').insert({user_id:user.id,display_name:name}))}
    catch(error){if(error?.code!=='23505')throw error} // concurrent tab submitted once
    const after=await status();if(after.id!==user.id||after.access==='request_required')throw Error('Запрос не подтверждён сервером.');
    return after;
   });
  }
  async function listRequests(){
   const before=await status();if(before.role!=='admin'||before.access!=='lifetime')throw Error('Нет административного доступа.');
   const rows=checked(await client.from('speakbase_access_requests').select('user_id,display_name,requested_at').order('requested_at',{ascending:true}).limit(100));
   const grants=checked(await client.from('speakbase_lifetime_grants').select('user_id,access_kind,granted_at').limit(100));
   const after=await status();if(after.id!==before.id||after.role!=='admin'||after.access!=='lifetime')throw Error('Сессия или роль изменилась.');
   const byId=new Map((grants||[]).map(g=>[g.user_id,g]));
   return (rows||[]).map(r=>({...r,access:byId.get(r.user_id)?.access_kind==='lifetime'?'lifetime':'pending'}));
  }
  async function grantLifetime(targetId){
   return single(async()=>{
    if(typeof targetId!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetId))throw Error('Некорректный ID пользователя.');
    const before=await status();if(before.role!=='admin'||before.access!=='lifetime')throw Error('Нет административного доступа.');
    const request=await ownRow('speakbase_access_requests',targetId);
    if(!request)throw Error('Нет заявки на доступ.');
    if((await verifiedUser()).id!==before.id)throw Error('Сессия изменилась.');
    try{checked(await client.from('speakbase_lifetime_grants').insert({user_id:targetId}))}
    catch(error){if(error?.code!=='23505')throw error}
    const after=await status();if(after.id!==before.id||after.role!=='admin'||after.access!=='lifetime')throw Error('Сессия или роль изменилась.');
    const grant=await ownRow('speakbase_lifetime_grants',targetId);
    if(grant?.access_kind!=='lifetime')throw Error('Право доступа не подтверждено сервером.');
    return {id:targetId,access:'lifetime'};
   });
  }
  async function readSetup(){
   const before=await status();if(before.access!=='lifetime')throw Error('Требуется подтверждённый доступ.');
   const row=await ownRow('speakbase_initial_setup',before.id);
   const after=await status();if(after.id!==before.id||after.access!=='lifetime')throw Error('Сессия или доступ изменились.');
   return row?.settings||null;
  }
  async function saveSetup(settings){
   return single(async()=>{
    const before=await status();if(before.access!=='lifetime')throw Error('Требуется подтверждённый доступ.');
    if(!settings||settings.version!==1)throw Error('Некорректная версия настроек.');
    const existing=await readSetup();if(existing)return existing;
    try{checked(await client.from('speakbase_initial_setup').insert({user_id:before.id,settings}))}
    catch(error){if(error?.code!=='23505')throw error}
    const after=await status();if(after.id!==before.id||after.access!=='lifetime')throw Error('Сессия или доступ изменились.');
    const saved=await readSetup();if(!saved)throw Error('Настройки не сохранены.');
    return saved;
   });
  }
  async function adminIdentity(expected){
   const info=await status();if(info.role!=='admin'||info.access!=='lifetime'||(expected&&info.id!==expected))throw Error('Нет административного доступа или сессия изменилась.');
   return info;
  }
  async function listEditorialDrafts(kind){
   const before=await adminIdentity();let query=client.from('speakbase_editorial_drafts').select('*');
   if(kind){if(!['grammar','exam'].includes(kind))throw Error('Неизвестный банк.');query=query.eq('kind',kind)}
   const rows=checked(await query.order('created_at',{ascending:false}).limit(100));
   await adminIdentity(before.id);return rows||[];
  }
  async function saveEditorialDraft(draft){
   return single(async()=>{
    const before=await adminIdentity();
    const keys=['kind','target_key','base_revision','field','original_text','proposed_text','reason'];
    if(!draft||keys.some(k=>typeof draft[k]!=='string')||!draft.proposed_text.trim()||draft.original_text===draft.proposed_text||!draft.reason.trim())throw Error('Заполни правку и причину.');
    const payload=Object.fromEntries(keys.map(k=>[k,draft[k]]));
    const saved=checked(await client.from('speakbase_editorial_drafts').insert(payload).select('*').single());
    await adminIdentity(before.id);
    if(!saved?.id||saved.author_id!==before.id||keys.some(k=>saved[k]!==payload[k]))throw Error('Сохранение не подтверждено сервером.');
    return saved;
   });
  }
  async function productMetrics(){
   const before=await adminIdentity(),data=checked(await client.rpc('speakbase_product_metrics'));
   await adminIdentity(before.id);
   const count=v=>Number.isSafeInteger(v)&&v>=0;
   const keys=['requests','lifetime','pending','configured','editorialDrafts'];
   if(!data||data.version!==1||keys.some(k=>!count(data[k]))||typeof data.learningSuppressed!=='boolean')throw Error('Некорректный ответ аналитики.');
   const metrics=Object.fromEntries(keys.map(k=>[k,data[k]]));
   const learningKeys=['answers','lessons','examAttempts','active7d'];
   if(data.learningSuppressed){if(data.learning!==null)throw Error('Некорректное ограничение аналитики.');return {...metrics,learningSuppressed:true,learning:null}}
   if(!data.learning||learningKeys.some(k=>!count(data.learning[k])))throw Error('Некорректные учебные показатели.');
   return {...metrics,learningSuppressed:false,learning:Object.fromEntries(learningKeys.map(k=>[k,data.learning[k]]))};
  }
  return {register,status,requestAccess,listRequests,grantLifetime,readSetup,saveSetup,listEditorialDrafts,saveEditorialDraft,productMetrics};
 }
 return {create};
});
