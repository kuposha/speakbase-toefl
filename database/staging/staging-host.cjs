'use strict';
// Staging host only. The caller must bind the engine to a verified account
// before mounting; never select a legacy profile from role or display name.
(function(){
 function mount({access,ownerId,engineOwner,onLogin,onSignOut}){
  if(typeof ownerId!=='string'||!ownerId||typeof engineOwner!=='function'||engineOwner()!==ownerId)throw Error('Engine identity not bound');
  if(window.SpeakBaseStagingHost)throw Error('Host already mounted');
  const main=document.querySelector('main'),aside=document.querySelector('body > aside'),root=document.createElement('div');
  if(!main||!aside)throw Error('Missing application shell');
  root.id='sb-staging-host';root.style.cssText='position:fixed;inset:0;z-index:9999;overflow:auto;background:var(--bg,#f3f7fd)';
  document.body.append(root);
  let gen=0,disposed=false,component=null,entered=false,identity=null;
  function clear(){++gen;component?.dispose();component=null;root.replaceChildren()}
  function cover(){if(document.querySelector('#modal')?.open)closeModal();main.inert=true;aside.inert=true;root.hidden=false;root.style.display='block'}
  function reveal(){root.hidden=true;root.style.display='none';main.inert=false;aside.inert=false}
  function error(e){clear();cover();root.classList.add('sb-first-run');const h=document.createElement('h1'),p=document.createElement('p'),b=document.createElement('button');h.textContent='Не удалось открыть кабинет';p.textContent=e?.message||'Проверь доступ.';b.textContent='Повторить';b.onclick=()=>setup();root.append(h,p,b)}
  async function verified(expected,admin=false){
   const info=await access.status();
   if(disposed||engineOwner()!==ownerId||info.id!==ownerId||(expected&&info.id!==expected)||info.access!=='lifetime'||(admin&&info.role!=='admin'))throw Error('Сессия или права доступа изменились.');
   return info;
  }
  async function enter(payload){
   const ticket=++gen;
   try{
    const info=await verified(payload.identity.id);if(ticket!==gen||disposed)return;
    const saved=await access.readSetup();if(ticket!==gen||disposed)return;
    if(!saved||JSON.stringify(saved)!==JSON.stringify(payload.settings))throw Error('Настройки изменились. Повтори вход.');
    identity=await verified(info.id);if(ticket!==gen||disposed)return;
    SpeakBasePersonalCourse.initialize(saved);
    entered=true;clear();reveal();render();
   }catch(e){if(ticket===gen&&!disposed)error(e)}
  }
  async function admin(expected=ownerId){
   const ticket=++gen;cover();
   try{
    identity=await verified(expected,true);if(ticket!==gen||disposed)return;
    clear();component=SpeakBaseAdminStudio.mount(root,{access,catalog:SpeakBaseAdminStudio.actualCatalog({ids:grammarBulkCurriculumIds,grammar:dailyGrammarConfig,exam:examItems}),onExit:()=>{if(entered)resume();else setup()}});
    await component.home();
   }catch(e){if(ticket===gen&&!disposed)error(e)}
  }
  async function resume(){
   if(!entered||disposed){if(!disposed)setup();return}
   const ticket=++gen;cover();
   try{identity=await verified(ownerId);if(ticket!==gen||disposed)return;clear();reveal();render()}
   catch(e){if(ticket===gen&&!disposed)error(e)}
  }
  function setup(register=false){
   clear();cover();
   component=SpeakBaseFirstRun.mount(root,{access,curriculumIds:grammarBulkCurriculumIds,onReady:enter,onAdmin:x=>admin(x.identity.id),onLogin:()=>{clear();onLogin()},onSignOut:signOut});
   if(register)component.registration();else component.start();
  }
  function signOut(){entered=false;identity=null;clear();cover();onSignOut()}
  // The legacy synthetic switcher is replaced only for this staging host.
  switcher=function(){
   if(!entered||disposed||engineOwner()!==ownerId)return;
   modal('<h2>Мой аккаунт</h2>'+profileStudySummary()+(identity?.role==='admin'?btn('Админ-панель','SpeakBaseStagingHost.admin()','primary'):'')+btn('Выйти','SpeakBaseStagingHost.signOut()'));
  };
  window.SpeakBaseStagingHost={setup,admin,signOut,dispose(){disposed=true;clear();cover();root.remove()}};
  cover();return window.SpeakBaseStagingHost;
 }
 window.mountSpeakBaseStagingHost=mount;
})();
