const APP_URL=new URL('./',location.href).href;
const cloud = supabase.createClient('https://arkxkmeqrmtgzkbomdmd.supabase.co','sb_publishable_FVDwXlJF5EPTd0KHMTiHRA_pH9L_ATN');
const accountKey=id=>'speakbase.account.'+id;
const stampKey=id=>accountKey(id)+'.base';
const dirtyKey=id=>accountKey(id)+'.pending';
const baseSnapshotKey=id=>accountKey(id)+'.baseSnapshot';
const uploadKey=id=>accountKey(id)+'.uploads';
const emptyState=()=>({h:[],plans:{},topics:[],materials:[],tests:[],draft:null,exam:null});
let cloudUser=null, queue=Promise.resolve(), pullQueue=Promise.resolve(), timer, recovery=location.hash.includes('type=recovery'), conflict=false;
// Invalidate delayed authentication responses when the form changes.
let authGeneration=0,recoveryAccount=null;
const recoveryMarker='speakbase.password-recovery-owner';
function readRecoveryMarker(){try{return sessionStorage.getItem(recoveryMarker)}catch{return null}}
function markRecovery(id){recoveryAccount=id;try{if(id)sessionStorage.setItem(recoveryMarker,id);else sessionStorage.removeItem(recoveryMarker)}catch{}}
const gate=document.createElement('div');
gate.className='auth-gate';
document.body.append(gate);
const syncLabel=document.createElement('small');
syncLabel.setAttribute('role','status');
syncLabel.className='sync-status';
document.querySelector('#profileSelect').before(syncLabel);
function status(message){syncLabel.textContent=message}
function lock(){document.querySelector('main').inert=true;document.querySelector('aside').inert=true;document.body.append(gate)}
function form(recover=false){
 const generation=++authGeneration;
 lock();
 gate.innerHTML='<div class="v5-auth-layout">'+`<div class="v5-auth-art"><div><div class="eyebrow">English for your future</div><h2>Твой английский.<br>Твой путь.</h2><p>Готовься к экзамену и развивай все языковые навыки в своём темпе.</p></div><svg viewBox="0 0 320 210" aria-hidden="true"><rect x="65" y="25" width="155" height="155" rx="25" fill="#b7eaff" transform="rotate(-8 143 103)"/><rect x="80" y="39" width="123" height="125" rx="17" fill="#fff" transform="rotate(-8 143 103)"/><text x="142" y="112" text-anchor="middle" font-size="54" font-weight="800" fill="#2563df" transform="rotate(-8 142 112)">Aa</text><rect x="166" y="132" width="125" height="57" rx="16" fill="#8cf0cd"/><text x="229" y="167" text-anchor="middle" fill="#075c49" font-size="20" font-weight="750">You can!</text><path d="M242 29v34m-17-17h34" stroke="#bcecff" stroke-width="5" stroke-linecap="round"/></svg><p><strong>Один шаг каждый день.</strong></p></div>`+'<form class="panel stack v5-auth-form"><h1>SpeakBase</h1><p>'+(recover?'Создай новый пароль для личного аккаунта.':'Вход в личную студию TOEFL')+'</p>'+
 (recover?'':'<label>Email<input name="email" type="email" inputmode="email" autocapitalize="none" spellcheck="false" autocomplete="username" required></label>')+
 '<label>Пароль<input name="password" type="password" autocomplete="'+(recover?'new-password':'current-password')+'" '+(recover?'minlength="8"':'')+' required></label><button class="primary">'+(recover?'Сохранить новый пароль':'Войти')+'</button>'+
 (recover?'':'<button type="button" id="resetPassword">Восстановить пароль</button>')+
 '<p role="status" id="authStatus"></p></form></div>';
 const f=gate.querySelector('form');
 const current=()=>generation===authGeneration&&f.isConnected;
 const hint=t=>{if(current())f.querySelector('#authStatus').textContent=t};
 if(!recover)gate.querySelector('#resetPassword').onclick=async()=>{
  const button=f.querySelector('#resetPassword');if(!current()||button.disabled||!f.elements.email.reportValidity())return;
  button.disabled=true;
  try{
   const {error}=await cloud.auth.resetPasswordForEmail(f.elements.email.value.trim(),{redirectTo:APP_URL});
   if(error)throw error;
   hint('Если аккаунт зарегистрирован, на почту придёт ссылка для восстановления.');
  }catch(error){hint(error.message)}finally{button.disabled=false}
 };
 f.onsubmit=async event=>{
  event.preventDefault();
  const submit=f.querySelector('.primary');if(!current()||submit.disabled)return;submit.disabled=true;hint('Подключение…');
  try{
   if(recover){
    const owner=recoveryAccount;
    if(!owner)throw Error('Ссылка восстановления не подтверждена. Открой новую ссылку из письма.');
    const {data:identity,error:identityError}=await cloud.auth.getUser();
    if(!current())return;
    if(identityError||identity?.user?.id!==owner)throw Error('Сессия восстановления изменилась. Открой новую ссылку из письма.');
    const {data,error}=await cloud.auth.updateUser({password:f.elements.password.value});
    if(!current())return;
    if(error)throw error;
    if(data?.user?.id!==owner)throw Error('Сессия восстановления изменилась. Войди заново.');
    recovery=false;markRecovery(null);await enter(data.user,current);
   }else{
    const {data,error}=await cloud.auth.signInWithPassword({email:f.elements.email.value.trim(),password:f.elements.password.value});
    if(error)throw error;
    if(!current())return;
    await enter(data.user,current);
   }
  }catch(error){
   if(!current())return;
   const message=error?.message||'Не удалось выполнить вход.';
   hint(error?.code==='invalid_credentials'?'Email или пароль не совпадают. Если пароль забыт, нажми «Восстановить пароль».':/network|fetch|load failed/i.test(message)?'Не удалось подключиться к серверу. Проверь интернет и попробуй ещё раз.':message);
   offerRecoveryExport();
  }finally{submit.disabled=false}
 };
}
const local=localStorage;
let cacheRead=null, memoryUnsaved=false, recoveryOwner=null;
window.addEventListener('beforeunload',event=>{if(memoryUnsaved){event.preventDefault();event.returnValue='';}});
function parseAccountSnapshot(raw){
 if(raw===null)return emptyState();
 let value;
 try{value=JSON.parse(raw,(key,v)=>{if(['__proto__','prototype','constructor'].includes(key))throw Error('Недопустимый ключ');return v;})}catch{throw Error('Локальные данные повреждены. Исходная копия сохранена; синхронизация остановлена.')}
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Неверный формат локальных данных. Исходная копия сохранена; синхронизация остановлена.');
 for(const field of ['h','topics','materials','tests','vocabulary','customVocabularyCategories'])if(field in value&&!Array.isArray(value[field]))throw Error('Неверный формат локальных данных: '+field+'. Исходная копия сохранена.');
 if('plans' in value&&(!value.plans||typeof value.plans!=='object'||Array.isArray(value.plans)))throw Error('Неверный формат локального плана. Исходная копия сохранена.');
 if('practiceDrafts' in value&&(!Array.isArray(value.practiceDrafts)||value.practiceDrafts.some(d=>!d||typeof d!=='object'||Array.isArray(d)||typeof d.id!=='string'||!d.q)))throw Error('Неверный формат черновиков. Исходные данные сохранены.');
 for(const field of ['draft','exam','course','examStudio','reviewSchedule'])if(field in value&&value[field]!==null&&(!value[field]||typeof value[field]!=='object'||Array.isArray(value[field])))throw Error('Неверный формат локальных данных: '+field+'. Исходная копия сохранена.');
 return Object.assign(emptyState(),value);
}
function cached(id){const raw=local.getItem(accountKey(id));if(raw===null&&local.getItem(dirtyKey(id)))throw Error('Локальная копия отсутствует; синхронизация остановлена.');return parseAccountSnapshot(raw)}
async function remoteState(id){
 const {data,error}=await cloud.from('learning_progress').select('state,updated_at').eq('user_id',id).maybeSingle();
 if(error)throw error;
 return data;
}
function rememberBase(id,revision,snapshot){
 // Optional merge ancestor; failure to cache it must never authorize an unsafe merge.
 try{local.setItem(baseSnapshotKey(id),JSON.stringify({revision,snapshot}));}catch{try{local.removeItem(baseSnapshotKey(id))}catch{}}
}
function adopt(id,row){
 const value=row?parseAccountSnapshot(JSON.stringify(row.state)):emptyState();
 const raw=JSON.stringify(value);
 // Set pending first: a partial storage write cannot silently look synchronized.
 local.setItem(dirtyKey(id),'1');
 local.setItem(accountKey(id),raw);
 if(row)local.setItem(stampKey(id),row.updated_at);else local.removeItem(stampKey(id));
 rememberBase(id,row?.updated_at??null,value);
 local.removeItem(dirtyKey(id));cacheRead=raw;memoryUnsaved=false;conflict=false;db=value;
}

async function saveChanges(id){
 if(cloudUser?.id!==id||memoryUnsaved||!local.getItem(dirtyKey(id))||conflict)return;
 const snapshot=local.getItem(accountKey(id)), previous=local.getItem(stampKey(id));
 if(cacheRead!==null&&snapshot!==cacheRead){conflict=true;status('Изменения в другой вкладке · открой меню профиля');return;}
 const next=new Date(Math.max(Date.now(),(Date.parse(previous)||0)+1)).toISOString();
 if(snapshot===null)throw Error('Локальная копия отсутствует; синхронизация остановлена.');
 const entry={state:parseAccountSnapshot(snapshot),updated_at:next};
 const table=cloud.from('learning_progress');
 const result=previous?await table.update(entry).eq('user_id',id).eq('updated_at',previous).select('updated_at').maybeSingle():
 await table.insert({...entry,user_id:id}).select('updated_at').single();
 if(cloudUser?.id!==id)return;
 // A delayed acknowledgement must not mark another tab's snapshot as saved.
 if(local.getItem(accountKey(id))!==cacheRead||local.getItem(stampKey(id))!==previous||conflict){conflict=true;status('Изменения в другой вкладке · открой меню профиля');return;}
 if(result.error&&result.error.code!=='23505')throw result.error;
 if(!result.data||result.error){
  conflict=true;status('Изменения на двух устройствах · открой меню профиля');return;
 }
 try{local.setItem(stampKey(id),result.data.updated_at)}catch{status('Облачная копия сохранена, но локальная метка не записана. Освободи место.');return;}
 rememberBase(id,result.data.updated_at,entry.state);
 if(local.getItem(accountKey(id))===snapshot&&!memoryUnsaved){local.removeItem(dirtyKey(id));status('Сохранено')}else status('Есть новые изменения · ожидается синхронизация');
}
function syncNow(){
 const id=cloudUser?.id;
 queue=queue.catch(()=>{}).then(()=>id&&saveChanges(id));
 return queue;
}
function syncFailure(error){if(memoryUnsaved){status('Не удалось сохранить данные на устройстве. Не закрывай страницу; освободи место и повтори сохранение.');return;}const message=error?.message||'';status(/синхронизация остановлена|исходная копия сохранена/i.test(message)?message:'Сохранено на устройстве · ожидается синхронизация')}
persist=function(){
 if(!cloudUser)return;
 const id=cloudUser.id;
 try{
  const raw=JSON.stringify(db);
  if(cacheRead!==local.getItem(accountKey(id))){memoryUnsaved=true;conflict=true;status('Изменения в другой вкладке · открой меню профиля');return;}
  local.setItem(dirtyKey(id),'1');local.setItem(accountKey(id),raw);cacheRead=raw;memoryUnsaved=false;
 }catch(error){memoryUnsaved=true;status('Не удалось сохранить данные на устройстве. Не закрывай страницу; освободи место и повтори сохранение.');return}

 if(conflict)return;
 status('Сохранение…');clearTimeout(timer);timer=setTimeout(()=>syncNow().catch(syncFailure),350);
};
async function enter(user,allowed=()=>true){
 if(!allowed())return false;
 const {data:identity,error}=await cloud.auth.getUser();if(!allowed())return false;if(error)throw error;
 if(!identity?.user||!user||identity.user.id!==user.id)throw Error('Сессия изменилась. Войди ещё раз.');
 const profile=identity.user.app_metadata?.speakbase_profile;
 if(!['marina','vladlen'].includes(profile))throw Error('Для этого аккаунта не назначен учебный профиль.');
 const id=user.id,row=await remoteState(id);
 if(!allowed())return false;
 recoveryOwner=null;
 // A malformed clean cache is also a recovery case, not an invitation to erase it.
 try{if(local.getItem(accountKey(id))!==null||local.getItem(dirtyKey(id)))cached(id);}catch(error){recoveryOwner=id;throw error;}
 activeProfile=profile;conflict=false;memoryUnsaved=false;cacheRead=local.getItem(accountKey(id));
 // A pending local snapshot must never be discarded by a date-based reset.
 // If the server has no row, preserve any existing local snapshot as well.
 if(local.getItem(dirtyKey(id))||(!row&&local.getItem(accountKey(id))))db=cached(id);
 else adopt(id,row);
 cloudUser=user;render();gate.remove();document.querySelector('main').inert=false;document.querySelector('aside').inert=false;
 if(!row||local.getItem(dirtyKey(id)))persist();else status('Сохранено');
 retryUploads().catch(syncFailure);return true;
}
async function pull(){
 const id=cloudUser?.id;if(!id)return;
 await syncNow(); if(id!==cloudUser?.id||memoryUnsaved||conflict||local.getItem(dirtyKey(id))||document.querySelector('dialog[open]'))return;
 const raw=local.getItem(accountKey(id)),revision=local.getItem(stampKey(id));
 if(raw!==cacheRead){conflict=true;status('Изменения в другой вкладке · открой меню профиля');return;}
 const row=await remoteState(id);
 if(id!==cloudUser?.id||memoryUnsaved||conflict||local.getItem(dirtyKey(id))||document.querySelector('dialog[open]'))return;
 // A read started earlier may arrive after a complete save or another tab's adoption.
 // Do not replace a snapshot that changed while the request was in flight.
 if(local.getItem(accountKey(id))!==cacheRead){conflict=true;status('Изменения в другой вкладке · открой меню профиля');return;}
 if(raw!==cacheRead||revision!==local.getItem(stampKey(id)))return;
 if(row&&row.updated_at!==revision){adopt(id,row);render();status('Обновлено с другого устройства');}
 await retryUploads();
}
function refresh(){pullQueue=pullQueue.catch(()=>{}).then(pull).catch(syncFailure)}
window.addEventListener('online',refresh); window.addEventListener('focus',refresh);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){clearTimeout(timer);syncNow().catch(syncFailure)}else refresh()});
window.addEventListener('pagehide',()=>{clearTimeout(timer);syncNow().catch(syncFailure)});
setInterval(()=>{if(document.visibilityState==='visible')refresh()},30000);
function offerRecoveryExport(){
 if(!recoveryOwner||gate.querySelector('#exportDamaged'))return;
 const id=recoveryOwner,button=document.createElement('button');button.type='button';button.id='exportDamaged';button.textContent='Скачать сохранённую локальную копию';
 button.onclick=async()=>{try{const {data,error}=await cloud.auth.getUser();if(error||data?.user?.id!==id)throw Error('Сначала войди в этот аккаунт.');exportProgress({raw:local.getItem(accountKey(id)),revision:local.getItem(stampKey(id)),pending:local.getItem(dirtyKey(id))},'speakbase-local-recovery');}catch(error){const el=gate.querySelector('#authStatus');if(el)el.textContent=error.message;}};
 gate.querySelector('form')?.append(button);
}
function exportProgress(value,label='speakbase-progress'){
 const blob=new Blob([JSON.stringify(value,null,2)],{type:'application/json'}),a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=label+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
// Versioned progress-only backups. Owner metadata prevents accidental cross-account imports;
// it is not a signature. Only import a file that you personally exported and trust.
const progressBackupLimit=8*1024*1024;
const previousRestoreKey=id=>accountKey(id)+'.beforeRestore';
function makeProgressBackup(id,profile,state){
 return {format:'speakbase-progress',version:1,owner:id,profile,createdAt:new Date().toISOString(),state:JSON.parse(JSON.stringify(state))};
}
function readProgressBackup(raw,id,profile){
 if(typeof raw!=='string'||raw.length>progressBackupLimit)throw Error('Файл слишком большой.');
 let value;try{value=JSON.parse(raw,(key,v)=>{if(['__proto__','prototype','constructor'].includes(key))throw Error('Недопустимый ключ');return v;});}catch{throw Error('Некорректный JSON резервной копии.');}
 if(value?.format!=='speakbase-progress'||value.version!==1)throw Error('Нужна новая именная копия SpeakBase версии 1. Старые JSON и конфликтные копии не импортируются автоматически.');
 if(!id||value.owner!==id||value.profile!==profile)throw Error('Копия принадлежит другому аккаунту или профилю.');
 if(typeof value.createdAt!=='string'||!Number.isFinite(Date.parse(value.createdAt)))throw Error('Некорректная дата копии.');
 const s=value.state,record=x=>!!x&&typeof x==='object'&&!Array.isArray(x),fail=()=>{throw Error('Структура учебного прогресса не поддерживается.');};
 if(!record(s)||!['h','topics','materials','tests'].every(k=>Array.isArray(s[k]))||!record(s.plans))fail();
 const date=k=>typeof k==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isFinite(Date.parse(k+'T00:00:00Z'))&&new Date(k+'T00:00:00Z').toISOString().slice(0,10)===k;
 const question=q=>record(q)&&Number.isInteger(q.skill)&&q.skill>=0&&q.skill<=4;
 if(s.h.some(r=>!record(r)||!question(r.q)||!date(r.day)||typeof r.a!=='string'||!Array.isArray(r.issues)||![true,false,null].includes(r.correct)))fail();
 if(s.topics.some(x=>typeof x!=='string')||s.materials.some(x=>!record(x))||s.tests.some(x=>!record(x)))fail();
 if(Object.entries(s.plans).some(([k,rows])=>!date(k)||!Array.isArray(rows)||rows.some(p=>!question(p)||typeof p.topic!=='string'||typeof p.level!=='string'||!Number.isFinite(p.min)||p.min<=0)))fail();
 const state=parseAccountSnapshot(JSON.stringify(s));
 if(state.examTargetDate!=null&&state.examTargetDate!==''&&!date(state.examTargetDate))fail();
 if(state.vocabulary?.some(w=>!record(w)||typeof w.en!=='string'||!['string','number'].includes(typeof w.id)))fail();
 if(state.customVocabularyCategories?.some(x=>typeof x!=='string'))fail();
 const index=i=>Number.isInteger(i)&&i>=0&&i<state.h.length;
 const draft=d=>record(d)&&question(d.q)&&(!d.multi||(Array.isArray(d.items)&&d.items.every(question)&&Number.isInteger(d.index)&&d.index>=0&&d.index<d.items.length&&Array.isArray(d.answers)&&d.answers.every(index)&&(d.lastAnswer==null||index(d.lastAnswer))));
 if((state.draft&&!draft(state.draft))||state.practiceDrafts?.some(d=>!draft(d)))fail();
 const session=d=>record(d)&&Array.isArray(d.items)&&d.items.every(record)&&Array.isArray(d.answers)&&d.answers.every(a=>record(a)&&Number.isInteger(a.pos)&&a.pos>=0&&a.pos<d.items.length)&&Number.isInteger(d.pos)&&d.pos>=0&&d.pos<=d.items.length&&typeof d.draft==='string';
 if(state.course){const c=state.course;if(!Number.isInteger(c.unit)||c.unit<0||!Array.isArray(c.reports)||c.reports.some(r=>!record(r))||!Array.isArray(c.weak)||c.weak.some(r=>!record(r))||(c.session&&!session(c.session))||(c.calendarSessions!=null&&(!record(c.calendarSessions)||Object.values(c.calendarSessions).some(d=>!session(d))))||(c.lessonSnapshots!=null&&!record(c.lessonSnapshots)))fail();}
 if(state.examStudio&&(!Array.isArray(state.examStudio.history)||state.examStudio.history.some(r=>!record(r))||(state.examStudio.active!=null&&!record(state.examStudio.active))))fail();
 return {...value,state};
}
function progressBackupSummary(state){return {answers:state.h.length,lessons:state.course?.reports?.length||0,words:state.vocabulary?.length||0,materials:state.materials.length,exams:state.examStudio?.history?.length||0};}
function backupSummaryText(s){return `Ответы: ${s.answers}; отчёты уроков: ${s.lessons}; записи словаря: ${s.words}; материалы: ${s.materials}; пробники: ${s.exams}.`;}
function canonicalBackupState(value){return JSON.stringify(value,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);}
function restoreGuard(id,profile,expected){
 if(cloudUser?.id!==id||activeProfile!==profile||!expected.visible()||JSON.stringify(db)!==expected.current||local.getItem(accountKey(id))!==expected.raw||local.getItem(stampKey(id))!==expected.stamp||cacheRead!==expected.raw||conflict||memoryUnsaved||local.getItem(dirtyKey(id)))throw Error('Данные или экран изменились, либо есть несохранённый прогресс. Сначала заверши синхронизацию и открой восстановление заново.');
}
async function restoreProgressBackup(raw,id,profile,expected){
 const backup=readProgressBackup(raw,id,profile);
 // Serialize against other saves. The modal blocks ordinary pulls, and CAS protects remote writes.
 clearTimeout(timer);
 const work=queue.catch(()=>{}).then(async()=>{
  restoreGuard(id,profile,expected);
  const {data,error}=await cloud.auth.getUser();if(error)throw error;
  if(data?.user?.id!==id||data.user.app_metadata?.speakbase_profile!==profile)throw Error('Сессия не подтверждена.');
  const remote=await remoteState(id);
  restoreGuard(id,profile,expected);
  if(!remote||remote.updated_at!==expected.stamp||canonicalBackupState(parseAccountSnapshot(JSON.stringify(remote.state)))!==canonicalBackupState(parseAccountSnapshot(expected.raw)))throw Error('Облачная копия отличается. Сначала выполни обычную синхронизацию.');
  // Retain latest pre-restore snapshot before modifying current storage. Failure aborts restore.
  const previous=JSON.stringify(makeProgressBackup(id,profile,db));
  readProgressBackup(previous,id,profile);
  local.setItem(previousRestoreKey(id),previous);
  const next=JSON.stringify(backup.state);
  local.setItem(dirtyKey(id),'1');
  local.setItem(accountKey(id),next);
  cacheRead=next;db=backup.state;memoryUnsaved=false;
  // Existing revision is deliberately unchanged; saveChanges will use its CAS check.
  status('Восстановлено на устройстве · ожидается синхронизация');
 });
 queue=work.catch(()=>{});await work;
}
function openProgressRestore(id){
 const profile=activeProfile;
 modal('<h2>Восстановить прогресс</h2><p>Выбери только собственную именную копию SpeakBase. Восстановление заменяет учебное состояние на всех устройствах после синхронизации, а не объединяет его. Аудио и вложения в JSON не входят. Для восстановления нужен интернет и полностью сохранённый текущий прогресс.</p><label>Резервная копия JSON<input id="restoreFile" type="file" accept=".json,application/json"></label><p id="restorePreview" role="status">Выбери файл.</p><label><input id="restoreConsent" type="checkbox" disabled> Я понимаю, что текущий прогресс будет заменён. Последняя локальная копия до восстановления будет обновлена.</label><button class="primary" id="restoreApply" disabled>Заменить прогресс</button><button onclick="switcher()">Назад</button>');
 const file=document.querySelector('#restoreFile'),preview=document.querySelector('#restorePreview'),consent=document.querySelector('#restoreConsent'),apply=document.querySelector('#restoreApply');
 let selected=null,serial=0,busy=false;
 const visible=()=>file.isConnected&&document.querySelector('#modal')?.open&&cloudUser?.id===id&&activeProfile===profile;
 consent.onchange=()=>{apply.disabled=busy||!selected||!consent.checked;};
 file.onchange=async()=>{const token=++serial;selected=null;consent.checked=false;consent.disabled=true;apply.disabled=true;
  try{const f=file.files[0];if(!f)return;if(f.size>progressBackupLimit)throw Error('Файл больше 8 МБ.');const raw=await f.text();if(!visible()||serial!==token)return;
   const backup=readProgressBackup(raw,id,profile);selected={raw,visible,current:JSON.stringify(db),rawCache:local.getItem(accountKey(id)),stamp:local.getItem(stampKey(id))};
   preview.textContent='Дата копии: '+new Date(backup.createdAt).toLocaleString('ru-RU')+'\nСейчас: '+backupSummaryText(progressBackupSummary(db))+'\nВ копии: '+backupSummaryText(progressBackupSummary(backup.state));consent.disabled=false;
  }catch(error){if(visible()&&serial===token)preview.textContent=error.message;}
 };
 apply.onclick=async()=>{if(busy||!selected||!consent.checked||!visible())return;busy=true;apply.disabled=true;file.disabled=true;consent.disabled=true;const snapshot=selected;
  try{await restoreProgressBackup(snapshot.raw,id,profile,{visible,current:snapshot.current,raw:snapshot.rawCache,stamp:snapshot.stamp});if(!visible())return;closeModal();render();await syncNow().catch(syncFailure);}
  catch(error){if(visible()){preview.textContent=error.message;file.disabled=false;consent.disabled=false;apply.disabled=!consent.checked;}}
  finally{busy=false;}
 };
}
// Pure three-way merge. Indexed attempt history and draft references stay atomic as a group.
function mergeProgress(base,localValue,remoteValue){
 const equal=(a,b)=>{if(Object.is(a,b))return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));};
 const conflicts=[];
 const choose=(b,l,r,path)=>{if(equal(l,r))return l;if(equal(l,b))return r;if(equal(r,b))return l;conflicts.push(path);return l;};
 const own=(obj,k)=>Object.hasOwn(obj,k)?obj[k]:undefined;
 const mergeMap=(b,l,r,path)=>{const entries=[];for(const k of new Set([...Object.keys(b),...Object.keys(l),...Object.keys(r)])){const v=choose(own(b,k),own(l,k),own(r,k),path+'.'+k);if(v!==undefined)entries.push([k,v]);}return Object.fromEntries(entries);};
 const mapVocabulary=rows=>{const entries=rows.map(w=>[String(w.id),w]);if(rows.some(w=>w.id==null)||new Set(entries.map(([k])=>k)).size!==rows.length)throw Error('Нестабильные ID словаря');return Object.fromEntries(entries);};
 const separate=new Set(['plans','vocabulary','examTargetDate','materials']);
 const core=value=>Object.fromEntries(Object.entries(value).filter(([k])=>!separate.has(k)));
 const result={...choose(core(base),core(localValue),core(remoteValue),'История, уроки и черновики')};
 const target=choose(base.examTargetDate,localValue.examTargetDate,remoteValue.examTargetDate,'TOEFL date');if(target!==undefined)result.examTargetDate=target;
 result.plans=mergeMap(base.plans||{},localValue.plans||{},remoteValue.plans||{},'План');
 try{const b=mapVocabulary(base.vocabulary||[]),l=mapVocabulary(localValue.vocabulary||[]),r=mapVocabulary(remoteValue.vocabulary||[]),merged=mergeMap(b,l,r,'Словарь');result.vocabulary=[...new Set([...(localValue.vocabulary||[]),...(remoteValue.vocabulary||[])].map(w=>String(w.id)))].filter(k=>Object.hasOwn(merged,k)).map(k=>merged[k]);}catch{result.vocabulary=choose(base.vocabulary,localValue.vocabulary,remoteValue.vocabulary,'Словарь');}
 // Material metadata has no persisted positional references. Preserve legacy rows atomically when identities are absent or ambiguous.
 const mapMaterials=rows=>{if(!Array.isArray(rows)||rows.some(m=>!m||typeof m!=='object'||Array.isArray(m)||!((typeof m.id==='string'&&m.id.trim())||(typeof m.id==='number'&&Number.isFinite(m.id)))))throw Error('Нестабильные ID материалов');const entries=rows.map(m=>[String(m.id),m]);if(new Set(entries.map(([k])=>k)).size!==entries.length)throw Error('Повтор ID материала');return Object.fromEntries(entries);};
 try{const b=mapMaterials(base.materials||[]),l=mapMaterials(localValue.materials||[]),r=mapMaterials(remoteValue.materials||[]),merged=mergeMap(b,l,r,'Материалы');result.materials=[...new Set([...(localValue.materials||[]),...(remoteValue.materials||[])].map(m=>String(m.id)))].filter(k=>Object.hasOwn(merged,k)).map(k=>merged[k]);}catch{result.materials=choose(base.materials,localValue.materials,remoteValue.materials,'Материалы');}
 return {state:result,conflicts};
}
function conflictProgressBackup(id,profile,value){
 return readProgressBackup(JSON.stringify(makeProgressBackup(id,profile,value)),id,profile);
}
function mergeCandidate(id,row,localValue){
 try{const ancestor=JSON.parse(local.getItem(baseSnapshotKey(id))||'null');if(!row||!ancestor||!ancestor.revision||ancestor.revision!==local.getItem(stampKey(id)))return null;return mergeProgress(parseAccountSnapshot(JSON.stringify(ancestor.snapshot)),localValue,parseAccountSnapshot(JSON.stringify(row.state)));}catch{return null;}
}
switcher=function(){
 modal('<div class="v5-profile-card">'+profileAvatar41(activeAvatar41(),'large')+'<div><h2>Личный аккаунт</h2><p>'+esc(cloudUser?.email||'')+'</p></div></div>'+btn('Настройки и аватар','profileAppearance41()')+profileStudySummary()+'<div class="v5-profile-status"><h3>Синхронизация</h3><p id="syncDetail" role="status">'+esc(syncLabel.textContent)+'</p></div><button id="exportLocal">Скачать именную копию прогресса (JSON)</button><button id="importLocal">Восстановить из копии</button><button id="exportBeforeRestore">Скачать последнюю копию до восстановления</button><p class="note">JSON содержит учебный прогресс и ссылки на файлы, но не сами аудиозаписи и вложения. Храни копии приватно.</p><button id="retrySync">Повторить сохранение</button>'+(conflict?'<p>Найдены разные версии прогресса. Можно сравнить и сохранить обе копии перед выбором.</p><button id="resolveConflict">Посмотреть варианты восстановления</button>':'')+'<button class="primary" onclick="logoutCloud()">Выйти / сменить аккаунт</button>');
 const id=cloudUser?.id;
 document.querySelector('#exportLocal').onclick=()=>{if(id&&cloudUser?.id===id)exportProgress(makeProgressBackup(id,activeProfile,db));};
 document.querySelector('#importLocal').onclick=()=>{if(id&&cloudUser?.id===id)openProgressRestore(id);};
 const before=document.querySelector('#exportBeforeRestore');before.disabled=!id||!local.getItem(previousRestoreKey(id));before.onclick=()=>{if(id&&cloudUser?.id===id){try{const backup=readProgressBackup(local.getItem(previousRestoreKey(id)),id,activeProfile);exportProgress(backup,'speakbase-before-restore');}catch(error){status(error.message);}}};
 document.querySelector('#retrySync').onclick=async()=>{if(id!==cloudUser?.id)return;persist();await syncNow().catch(syncFailure);switcher();};
 const resolve=document.querySelector('#resolveConflict');
 if(resolve)resolve.onclick=async()=>{
  try{
   const row=await remoteState(id);if(id!==cloudUser?.id)return;
   if(!row)throw Error('Облачная копия недоступна. Локальные данные сохранены.');
   const raw=local.getItem(accountKey(id)),stamp=local.getItem(stampKey(id)),current=JSON.stringify(db),localValue=parseAccountSnapshot(current),remoteValue=parseAccountSnapshot(JSON.stringify(row.state));
   // A concurrent tab has a different local cache; do not merge against an unknown ancestor.
   const candidate=raw===cacheRead?mergeCandidate(id,row,localValue):null;
   modal('<h2>Восстановление прогресса</h2><p>Облачная версия: '+esc(row.updated_at)+'</p><p>'+(candidate&&!candidate.conflicts.length?'Изменения независимы. Можно объединить их.':candidate?'Пересечения: '+esc(candidate.conflicts.join(', ')):'Общая исходная версия не подтверждена. Автоматическое объединение недоступно.')+'</p><button id="downloadBoth">Скачать диагностическую копию обеих версий</button><button id="downloadLocalVersion">Скачать текущую версию (для восстановления)</button><button id="downloadRemoteVersion">Скачать облачную версию (для восстановления)</button><button id="downloadTabVersion">Скачать версию другой вкладки (если доступна)</button><p class="note">Именные копии можно восстановить через меню профиля. Аудио и вложения не входят.</p><label><input id="conflictConsent" type="checkbox"> Я проверил(а) версии и понимаю, что выбранная копия заменит текущий прогресс.</label>'+(candidate&&!candidate.conflicts.length?'<button id="mergeBoth" class="primary">Объединить изменения</button>':'')+'<button id="keepLocal">Оставить текущую версию</button><button id="keepRemote">Оставить облачную версию</button><button onclick="switcher()">Назад</button><p id="resolutionStatus" role="status"></p>');
   const profile=activeProfile,consent=document.querySelector('#conflictConsent'),detail=document.querySelector('#resolutionStatus');
    const visible=()=>consent.isConnected&&document.querySelector('#modal')?.open&&cloudUser?.id===id&&activeProfile===profile;
    const backup={local:localValue,remote:remoteValue,localCache:raw,revision:row.updated_at};
    document.querySelector('#downloadBoth').onclick=()=>{if(visible())exportProgress(backup,'speakbase-conflict-backup')};
    const exportSide=(selector,value,label)=>{const button=document.querySelector(selector);try{const named=conflictProgressBackup(id,profile,value);button.onclick=()=>{if(visible())exportProgress(named,label)}}catch{button.disabled=true;button.title='Эта версия не подходит для обычного восстановления; скачай диагностическую копию.'}};
    exportSide('#downloadLocalVersion',localValue,'speakbase-conflict-local');
    exportSide('#downloadRemoteVersion',remoteValue,'speakbase-conflict-cloud');
    try{if(raw===null||raw===current)throw Error('No separate tab copy');exportSide('#downloadTabVersion',parseAccountSnapshot(raw),'speakbase-conflict-tab')}catch{document.querySelector('#downloadTabVersion').disabled=true}
    const buttons=['#mergeBoth','#keepLocal','#keepRemote'].map(k=>document.querySelector(k)).filter(Boolean);
    let busy=false;const updateButtons=()=>buttons.forEach(b=>b.disabled=busy||!consent.checked);consent.onchange=updateButtons;updateButtons();
    async function resolveWith(value){
     if(!visible()||!consent.checked||busy)return;
     busy=true;updateButtons();
     try{
     const latest=await remoteState(id);
     if(!visible()||!consent.checked||latest?.updated_at!==row.updated_at||raw!==local.getItem(accountKey(id))||stamp!==local.getItem(stampKey(id))||current!==JSON.stringify(db))throw Error('Данные снова изменились. Открой сравнение заново.');
     // Do not discard either side if a backup cannot be stored.
     local.setItem(accountKey(id)+'.conflict.'+Date.now(),JSON.stringify(backup));
     adopt(id,row);
     if(value!==remoteValue){db=value;persist();}
     closeModal();render();if(value!==remoteValue)await syncNow().catch(syncFailure);else status('Загружено из облака');
    }catch(error){if(visible())detail.textContent=error.message;else syncFailure(error);}
     finally{busy=false;if(visible())updateButtons();}
   }
   document.querySelector('#keepLocal').onclick=()=>resolveWith(localValue);
   document.querySelector('#keepRemote').onclick=()=>resolveWith(remoteValue);
   if(candidate&&!candidate.conflicts.length)document.querySelector('#mergeBoth').onclick=()=>resolveWith(candidate.state);
  }catch(error){status(error.message);const el=document.querySelector('#syncDetail');if(el)el.textContent=error.message;}
 };
};
async function logoutCloud(){
 try{
  if(memoryUnsaved){status('Сначала скачай текущий прогресс или повтори сохранение.');switcher();return;}
  endMediaView();clearTimeout(timer);await syncNow().catch(syncFailure);if(memoryUnsaved){status('Сначала скачай текущий прогресс или повтори сохранение.');switcher();return;}const {error}=await cloud.auth.signOut({scope:'local'});if(error)throw error;
  location.reload();
 }catch(error){alert('Ошибка выхода: '+error.message)}
}
// Keep the app locked while restoring the existing session; do not flash the login form.
lock();gate.innerHTML='<div class="panel stack" role="status">Восстановление сессии…</div>';
const bootGeneration=authGeneration;
cloud.auth.onAuthStateChange((event,session)=>{
 if(event==='PASSWORD_RECOVERY'){
  const id=session?.user?.id;
  if(cloudUser){
   // Recovery events may be broadcast from another tab.
   if(id!==cloudUser.id){++authGeneration;endMediaView();cloudUser=null;lock();location.reload()}
   return;
  }
  if(id){recovery=true;markRecovery(id);form(true)}
 }
 if(event==='SIGNED_OUT'){
  ++authGeneration;recovery=false;markRecovery(null);
  if(cloudUser){endMediaView();cloudUser=null;lock();location.reload()}else form(false);
 }
 if(event==='SIGNED_IN'&&cloudUser&&session?.user?.id!==cloudUser.id){++authGeneration;endMediaView();cloudUser=null;lock();location.reload()}
});
cloud.auth.getSession().then(({data,error})=>{
 if(bootGeneration!==authGeneration)return;
 if(error)throw error;
 const session=data?.session,marked=readRecoveryMarker();
 if(session?.user?.id&&marked===session.user.id){recovery=true;recoveryAccount=marked;form(true);return}
 if(marked)markRecovery(null);
 if(recovery&&!session){
  recovery=false;form(false);
  gate.querySelector('#authStatus').textContent='Ссылка восстановления недействительна или устарела. Введи email и нажми «Восстановить пароль», чтобы получить новую.';
  return;
 }
 if(recovery){form(true);return}
 if(session)return enter(session.user,()=>bootGeneration===authGeneration&&!recovery);
 form(false);
}).catch(error=>{if(bootGeneration!==authGeneration)return;form(recovery);gate.querySelector('#authStatus').textContent=error.message||'Не удалось восстановить сессию.';offerRecoveryExport()});

const saveLocalBlob=blobPut,loadLocalBlob=blobGet;
function uploads(id){return JSON.parse(local.getItem(uploadKey(id))||'[]')}
const uploading=new Map();
async function uploadPending(id){
 for(const key of uploads(id)){
  if(cloudUser?.id!==id)return;
  const path=id+'/'+key,blob=await loadLocalBlob(path);
  if(cloudUser?.id!==id)return;
  if(!blob)throw Error('Локальный файл недоступен');
  const {error}=await cloud.storage.from('user-files').upload(path,blob,{upsert:true});
  if(error)throw error;
  if(cloudUser?.id!==id)return; // preserve pending queue for the original owner
  local.setItem(uploadKey(id),JSON.stringify(uploads(id).filter(k=>k!==key)));
 }
}
function retryUploads(){
 const id=cloudUser?.id;if(!id)return Promise.resolve();
 if(!uploading.has(id))uploading.set(id,uploadPending(id).finally(()=>{uploading.delete(id)}));
 return uploading.get(id);
}
blobPut=async function(key,blob){
 if(!cloudUser)throw Error('Требуется вход');
 const id=cloudUser.id;
 await saveLocalBlob(id+'/'+key,blob);
 local.setItem(uploadKey(id),JSON.stringify([...new Set([...uploads(id),key])]));
 if(cloudUser?.id===id)retryUploads().catch(syncFailure);
};
blobGet=async function(key){
 if(!cloudUser)return;
 const owner=cloudUser.id,path=owner+'/'+key,cachedBlob=await loadLocalBlob(path);
 if(cloudUser?.id!==owner)return;
 if(cachedBlob)return cachedBlob;
 const {data,error}=await cloud.storage.from('user-files').download(path);
 if(cloudUser?.id!==owner)return;
 if(error){status('Файл пока недоступен на этом устройстве');return}
 await saveLocalBlob(path,data);
 return cloudUser?.id===owner?data:undefined;
};
