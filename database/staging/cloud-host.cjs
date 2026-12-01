'use strict';
// Inserted into a loopback-only candidate copy of cloud.js, before Auth boot.
// Reuses the existing account cache, CAS sync, media queue, recovery and backups.
// Bind the reviewed candidate before the first attempt. The original bank
// and historic attempts remain unchanged even when a newer bundle is supplied.
let stagedEditorialVerified=!window.SpeakBaseEditorialCandidate;
const stagedEditorialCheck=SpeakBaseReviewedContent.install({
 catalog:SpeakBaseAdminStudio.actualCatalog({ids:grammarBulkCurriculumIds,grammar:dailyGrammarConfig,exam:examItems}),
 bundle:window.SpeakBaseEditorialCandidate||null,
 onVerified:bundle=>{window.SpeakBaseLibraryEditorial=SpeakBaseReviewedContent.library({bundle,render:(id,text,daily)=>GrammarLessonEngine.renderReviewedTheory(id,text,daily)});SpeakBaseReviewedContent.installDaily({bundle,engine:{capture:captureLessonTheory,setCapture:f=>captureLessonTheory=f,config:dailyGrammarConfig,getTheory:()=>GrammarLessonEngine.theory,setTheory:f=>GrammarLessonEngine.theory=f,render:(id,text,daily)=>GrammarLessonEngine.renderReviewedTheory(id,text,daily)}})},
 engine:{start:examStart,read:examAttemptItems,begin:examBeginSection,
  setStart:f=>examStart=f,setRead:f=>examAttemptItems=f,setBegin:f=>examBeginSection=f,
  active:()=>examStudioState().active,route:(a,s)=>({adaptive:examAdaptiveEnabled(a,s),routerSize:examRouterSize(s),route:examAdaptiveRoute(a,s)}),
  notice:message=>alert(message)}
}).then(bundle=>{stagedEditorialVerified=!window.SpeakBaseEditorialCandidate||!!bundle;return stagedEditorialVerified});
const stagedAccess=SpeakBaseAccountAccess.create(cloud,APP_URL);
let stagedComponent=null,stagedRole=null,stagedAdminGeneration=0;
const originalForm=form,originalPersist=persist,originalSwitcher=switcher;
// The legacy helper aligned h1 to the viewport's absolute top, where the
// fixed header covered it. Preserve focus for keyboard users, but use the
// page's actual top (which already reserves space for the header).
focusPageContent=function(){
 const main=document.querySelector('main');
 if(!main||main.inert||document.querySelector('#modal')?.open)return;
 const target=document.querySelector('#app h1')||document.querySelector('#app');
 if(!target)return;
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
 window.scrollTo({top:0,behavior:'instant'});
};
function stageClear(){++stagedAdminGeneration;stagedComponent?.dispose();stagedComponent=null;gate.replaceChildren();gate.classList.remove('sb-first-run');delete gate.dataset.frScreen}
function stageLock(){if(document.querySelector('#modal')?.open)closeModal();endMediaView();lock()}
function stageReveal(){if(!cloudUser||!window.SpeakBaseBoundAccount||window.SpeakBaseBoundAccount.id!==cloudUser.id)throw Error('Сессия не подтверждена.');render();stageClear();document.querySelector('main').inert=false;document.querySelector('aside').inert=false;gate.remove()}
function stageError(error,retry){
 stageLock();stageClear();gate.classList.add('sb-first-run');
 const panel=document.createElement('section'),h=document.createElement('h1'),p=document.createElement('p'),b=document.createElement('button');
 panel.className='sb-fr-panel';h.textContent='Не удалось открыть кабинет';p.textContent=error?.message||'Проверь доступ.';b.textContent='Повторить';b.onclick=retry;panel.append(h,p,b);gate.append(panel);
}
function stageLogin(){stageEntry.invalidate();stagedRole=null;form(false)}
function stageSignOut(){if(cloudUser)return logoutCloud();cloud.auth.signOut({scope:'local'}).then(({error})=>{if(error)throw error;location.reload()}).catch(e=>stageError(e,stageSignOut))}
function stageRegistration(){
 ++authGeneration;stageEntry.invalidate();stageLock();gate.classList.add('sb-first-run');
 stagedComponent=SpeakBaseFirstRun.mount(gate,{access:stagedAccess,onLogin:stageLogin,onSignOut:stageSignOut,onReady:()=>{}});
 stagedComponent.registration();
}
form=function(recover=false){
 stageClear();gate.classList.remove('sb-first-run');originalForm(recover);
 if(!recover){const b=document.createElement('button');b.type='button';b.textContent='Создать аккаунт';b.onclick=stageRegistration;gate.querySelector('form').append(b)}
};
function stageActivate({user,identity,settings,loaded,current}){
 if(!stagedEditorialVerified)throw Error('Редакционный пакет не проверен. Проверь кандидат и повтори вход.');
 if(!current()||user.id!==identity.id||loaded?.owner!==user.id||cloudUser)throw Error('Сессия изменилась.');
 const id=user.id,row=loaded.row;
 recoveryOwner=null;
 try{if(local.getItem(accountKey(id))!==null||local.getItem(dirtyKey(id)))cached(id)}catch(e){recoveryOwner=id;throw e}
 conflict=false;memoryUnsaved=false;cacheRead=local.getItem(accountKey(id));
 if(local.getItem(dirtyKey(id))||(!row&&local.getItem(accountKey(id))))db=cached(id);else adopt(id,row);
 SpeakBaseIdentity.bindEngine(identity,{owner:id,state:db},{write:owner=>{if(cloudUser?.id!==owner)throw Error('Сессия изменилась.');originalPersist()}});
 cloudUser=user;stagedRole=identity.role;
 try{
  installSpeakBasePersonalCourse();
  SpeakBasePersonalCourse.initialize(settings);
  stageReveal();
  if(!row||local.getItem(dirtyKey(id)))persist();else status('Сохранено');
  retryUploads().catch(syncFailure);
 }catch(e){stageLock();throw e}
}
const stageEntry=SpeakBaseCloudEntry.create({
 auth:cloud.auth,access:stagedAccess,lock:stageLock,clear:stageClear,
 loadProgress:async id=>{if(!await stagedEditorialCheck)throw Error('Редакционный пакет не прошёл проверку.');return {owner:id,row:await remoteState(id)}},
 activate:stageActivate,
 showEnrollment:({current,onReady})=>{
  gate.classList.add('sb-first-run');
  stagedComponent=SpeakBaseFirstRun.mount(gate,{access:stagedAccess,curriculumIds:grammarBulkCurriculumIds,onLogin:stageLogin,onSignOut:stageSignOut,onReady:payload=>{
   Promise.resolve(onReady(payload)).catch(e=>{if(current())stageError(e,()=>location.reload())});
  }});
  stagedComponent.start();
 }
});
enter=function(user,allowed=()=>true){
 // The old form's guard includes f.isConnected. Check it before replacing
 // the form, then carry forward the auth generation (logout/recovery/login).
 if(!allowed())return Promise.resolve(false);
 const generation=authGeneration;
 return stageEntry.enter(user,()=>generation===authGeneration&&!recovery);
};
async function stageOpenAdmin(){
 const id=cloudUser?.id;if(!id)return;
 const generation=++stagedAdminGeneration;
 try{
  const verified=await stagedAccess.status();
  if(generation!==stagedAdminGeneration||cloudUser?.id!==id)return;
  if(verified.id!==id||verified.role!=='admin'||verified.access!=='lifetime')throw Error('Нет административного доступа.');
  stageLock();stageClear();gate.classList.add('sb-first-run');
  stagedComponent=SpeakBaseAdminStudio.mount(gate,{access:stagedAccess,catalog:SpeakBaseAdminStudio.actualCatalog({ids:grammarBulkCurriculumIds,grammar:dailyGrammarConfig,exam:examItems}),onExit:async()=>{
   const ticket=++stagedAdminGeneration;
   try{const info=await stagedAccess.status();if(ticket!==stagedAdminGeneration||cloudUser?.id!==id)return;if(info.id!==id||info.access!=='lifetime')throw Error('Доступ изменился.');stagedRole=info.role;stageReveal()}catch(e){stageError(e,()=>location.reload())}
  }});
  await stagedComponent.home();
 }catch(e){if(cloudUser?.id===id)stageError(e,()=>location.reload())}
}
switcher=function(){
 originalSwitcher();
 if(stagedRole==='admin'&&cloudUser){const b=document.createElement('button');b.type='button';b.textContent='Админ-панель';b.onclick=stageOpenAdmin;document.querySelector('#box').append(b)}
};
