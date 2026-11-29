'use strict';
// Staging account binding for the existing lesson engine. No auth, storage
// or network access here: the host must supply a verified owner and its own
// snapshot (null ONLY when the authoritative store reports no row).
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SpeakBaseIdentity=api})(typeof globalThis==='object'?globalThis:this,function(){
 const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
 const record=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
 function normalize(info){
  if(!info||typeof info.id!=='string'||!uuid.test(info.id)||!['student','admin'].includes(info.role)||!['request_required','pending','lifetime'].includes(info.access))throw Error('Не подтверждена личность аккаунта.');
  const name=typeof info.displayName==='string'?info.displayName.trim().slice(0,80):'';
  return {id:info.id.toLowerCase(),displayName:name||'Ученик',role:info.role,access:info.access};
 }
 function empty(){return {h:[],plans:{},topics:[],materials:[],tests:[],draft:null,exam:null}}
 function snapshot(owner,row){
  if(!uuid.test(owner))throw Error('Некорректный владелец.');
  if(row===null)return empty();
  if(!record(row)||row.owner!==owner||!record(row.state))throw Error('Копия принадлежит другому аккаунту или повреждена.');
  const state=JSON.parse(JSON.stringify(row.state),(key,v)=>{if(['__proto__','prototype','constructor'].includes(key))throw Error('Недопустимый ключ');return v});
  if(!['h','topics','materials','tests'].every(k=>Array.isArray(state[k]))||!record(state.plans))throw Error('Некорректная структура прогресса.');
  for(const k of ['vocabulary','practiceDrafts','customVocabularyCategories'])if(k in state&&!Array.isArray(state[k]))throw Error('Некорректная структура '+k);
  for(const k of ['course','draft','exam','examStudio','personalPlan'])if(k in state&&state[k]!==null&&!record(state[k]))throw Error('Некорректная структура '+k);
  return state;
 }
 function bindEngine(info,row,{write}){
  if(typeof window==='undefined'||typeof write!=='function')throw Error('Требуется хост приложения.');
  if(window.SpeakBaseBoundAccount)throw Error('Смена пользователя требует нового сеанса.');
  const identity=normalize(info),state=snapshot(identity.id,row);
  // No legacy localStorage reads or name-based profile selection.
  // Existing HTML interpolates profileNames into markup; store a fixed safe
  // label there, render the actual display name only with textContent.
  activeProfile=identity.id;profileNames[identity.id]='Ученик';db=state;
  page=0;day=today;calendarMonth=today.slice(0,7)+'-01';
  const baseRender=render;
  render=function(){
   if(activeProfile!==identity.id)throw Error('Владелец кабинета изменился.');
   baseRender();
   const label=document.querySelector('#profileSelect .profile-label41'),header=document.querySelector('#profileSelect'),side=document.querySelector('body > aside .profile');
   if(label)label.textContent=identity.displayName;
   if(header){header.setAttribute('aria-label','Профиль: '+identity.displayName);header.dataset.initials=Array.from(identity.displayName)[0]?.toUpperCase()||'У'}
   if(side){const initial=side.querySelector('b'),name=side.querySelector('div');if(initial)initial.textContent=Array.from(identity.displayName)[0]?.toUpperCase()||'У';if(name){const small=document.createElement('small');small.textContent='Личный профиль';name.replaceChildren(document.createTextNode(identity.displayName),small)}}
  };
  // Only the owner-bound writer receives a cloned snapshot.
  persist=function(){if(activeProfile!==identity.id)throw Error('Владелец кабинета изменился.');write(identity.id,JSON.parse(JSON.stringify(db)))};
  switchProfile=function(){throw Error('Для смены аккаунта необходимо выйти.')};
  window.SpeakBaseBoundAccount=Object.freeze({id:identity.id});
  return identity;
 }
 return {normalize,snapshot,bindEngine};
});
