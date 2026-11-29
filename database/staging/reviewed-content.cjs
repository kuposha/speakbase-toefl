'use strict';
// A reviewed package is a local release candidate, NOT a signature, a database
// grant or permission to publish. The operator must independently approve it.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SpeakBaseReviewedContent=api})(globalThis,function(){
 const skills=['reading','listening','writing','speaking'];
 const target=/^form-([1-9]|1[0-9]|2[0-4])-(reading|listening|writing|speaking)-([1-9][0-9]{0,2})$/;
 const text=v=>typeof v==='string'&&v.trim().length>0&&new TextEncoder().encode(v).length<=100000;
 const hash=async v=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(v))))).map(n=>n.toString(16).padStart(2,'0')).join('');
 const grammarTarget=/^[ABC][12]-[0-9]{2}$/;
 function grammarTheory(config){
  if(!config||typeof config.theory==='function'||typeof config.markdown!=='string')return null;
  const start=config.theoryStart||'## 4. Полный конспект',end=config.theoryEnd||'## 7. Практика';
  const a=config.markdown.indexOf(start),b=config.markdown.indexOf(end);
  if(a<0||b<=a)return null;
  return {text:config.markdown.slice(a,b),start,end};
 }
 function supported(d){return d?.kind==='exam'&&d.field==='explanation'&&target.test(d.target_key)||d?.kind==='grammar'&&d.field==='theory'&&grammarTarget.test(d.target_key)}
 function safeTheory(value,source){
  return text(value)&&source&&value.startsWith(source.start)&&!value.includes(source.end)&&!/<\/?(?:script|iframe|object|embed|style)\b/i.test(value);
 }
 async function compile(catalog,selected){
  if(!Array.isArray(selected)||selected.length<1||selected.length>100)throw Error('Выбери от 1 до 100 проверенных пояснений.');
  const patches=[],keys=new Set(),ids=new Set(),mixed=selected.some(x=>x?.draft?.kind==='grammar');
  for(const entry of selected){
   const d=entry?.draft,note=entry?.reviewNote;
   if(!supported(d)||entry.reviewed!==true||!text(note)||note.length>2000)throw Error('Нужна методическая проверка поддерживаемой правки.');
   if(typeof d.id!=='string'||!d.id||d.id.length>128||ids.has(d.id)||keys.has(d.target_key))throw Error('Дублирующая или конфликтующая правка.');
   if(!text(d.original_text)||!text(d.proposed_text)||d.original_text===d.proposed_text||!text(d.reason))throw Error('Некорректный текст правки.');
   const live=await catalog.read(d.kind,d.target_key);
   if(live.base_revision!==d.base_revision||live.fields[d.field]!==d.original_text)throw Error('Конфликт исходной версии: '+d.target_key);
   if(d.kind==='grammar'&&!safeTheory(d.proposed_text,live.theoryBoundary))throw Error('Сохрани начало конспекта и не включай раздел упражнений.');
   keys.add(d.target_key);ids.add(d.id);
   patches.push({...(mixed?{kind:d.kind,field:d.field}:{}),draftId:d.id,targetKey:d.target_key,baseRevision:d.base_revision,original:d.original_text,replacement:d.proposed_text,reason:d.reason,reviewNote:note});
  }
  patches.sort((a,b)=>a.targetKey.localeCompare(b.targetKey));
  if(new TextEncoder().encode(JSON.stringify(patches)).length>512000)throw Error('Пакет слишком большой.');
  const version=mixed?2:1,releaseId=await hash({version,patches});
  return {kind:mixed?'speakbase-reviewed-content':'speakbase-reviewed-explanations',version,releaseId,patches,publicationAuthorized:false};
 }
 async function verify(catalog,bundle){
  if(!bundle||!((bundle.kind==='speakbase-reviewed-explanations'&&bundle.version===1)||(bundle.kind==='speakbase-reviewed-content'&&bundle.version===2))||bundle.publicationAuthorized!==false||!Array.isArray(bundle.patches)||bundle.patches.length>100)throw Error('Некорректный пакет кандидата.');
  const rebuilt=await compile(catalog,bundle.patches.map(p=>({reviewed:true,reviewNote:p.reviewNote,draft:{id:p.draftId,kind:bundle.version===2?p.kind:'exam',target_key:p.targetKey,field:bundle.version===2?p.field:'explanation',base_revision:p.baseRevision,original_text:p.original,proposed_text:p.replacement,reason:p.reason}})));
  if(rebuilt.version!==bundle.version||rebuilt.releaseId!==bundle.releaseId)throw Error('Контрольная сумма пакета не совпадает.');
  return rebuilt;
 }
 function stamp(attempt,bundle){
  if(!bundle)return;
  if(Object.hasOwn(attempt,'editorialSnapshot'))throw Error('Редакция попытки уже закреплена.');
  if(Object.keys(attempt.answers||{}).length)throw Error('Нельзя изменить начатую попытку.');
  // Freeze relevant forms for ordinary attempts, all potential route forms
  // for adaptive Reading/Listening. Only explanatory text is captured.
  const relevant=bundle.patches.filter(p=>{
   const m=target.exec(p.targetKey);if(!m)return false;const s=skills.indexOf(m[2]),form=Number(m[1])-1;
   return attempt.sections.includes(s)&&(form===attempt.form||(attempt.runnerVersion===32&&s<2));
  }).map(p=>({key:p.targetKey,original:p.original,replacement:p.replacement}));
  attempt.editorialSnapshot={version:1,releaseId:bundle.releaseId,patches:relevant};
 }
 function apply(attempt,section,items,{adaptive=false,routerSize=0,route=null}={}){
  const snapshot=attempt.editorialSnapshot;
  if(snapshot===undefined)return items; // all historic attempts untouched
  if(snapshot?.version!==1||!Array.isArray(snapshot.patches)||snapshot.patches.length>100||!/^[a-f0-9]{64}$/.test(snapshot.releaseId)||new TextEncoder().encode(JSON.stringify(snapshot)).length>512000)throw Error('Повреждена редакция попытки.');
  const map=new Map();
  for(const p of snapshot.patches){if(!target.test(p.key)||!text(p.original)||!text(p.replacement)||map.has(p.key))throw Error('Повреждена редакция попытки.');map.set(p.key,p)}
  return items.map((item,i)=>{
   const form=adaptive&&route&&i>=routerSize?route.form:attempt.form;
   const key='form-'+(form+1)+'-'+skills[section]+'-'+(i+1),p=map.get(key);
   if(!p)return item;
   if(item.why!==p.original)throw Error('Исходное пояснение редакции недоступно.');
   return {...item,why:p.replacement};
  });
 }
 // Existing bank remains authoritative for questions, answers, audio and
 // routing. Only versioned explanation text is overlaid on attempt reads.
 function install({catalog,bundle,engine,onVerified=()=>{}}){
  let ready=false,verified=null,failure=null;
  const start=engine.start,read=engine.read,begin=engine.begin;
  let starting=false;
  engine.setRead((attempt,s)=>{
   const items=read(attempt,s);
   try{return apply(attempt,s,items,engine.route(attempt,s))}
   catch(error){error.code='EXAM_BANK_UNAVAILABLE';throw error}
  });
  engine.setBegin(function(...args){
   if(starting){const a=engine.active();if(a&&verified)stamp(a,verified)}
   return begin(...args);
  });
  engine.setStart(function(...args){
   if(!ready){engine.notice(failure||'Редакция проверяется.');return}
   starting=true;try{return start(...args)}finally{starting=false}
  });
  const result=bundle?verify(catalog,bundle):Promise.resolve(null);
  return result.then(b=>{verified=b;onVerified(b);ready=true;return b},e=>{failure=e?.message||'Проверка редакции не пройдена.';return null});
 }
 // Capture revised theory only in a freshly created daily session. The
 // existing capture function sanitizes and archives its HTML. No config,
 // question, key, report or already-captured session is rewritten.
 function installDaily({bundle,engine}){
  const patches=new Map((bundle?.patches||[]).filter(p=>p.kind==='grammar'&&p.field==='theory').map(p=>[p.targetKey,p]));
  const capture=engine.capture;
  engine.setCapture(function(session){
   const patch=patches.get(session.grammarId);
   if(!patch||session.theorySnapshot||session.replay||session.answers?.length)return capture(session);
   const config=engine.config(session.grammarId),source=grammarTheory(config);
   if(!source||source.text!==patch.original||!safeTheory(patch.replacement,source))throw Error('Исходная теория редакции недоступна.');
   const originalTheory=engine.getTheory();
   engine.setTheory(function(id,daily){return id===session.grammarId&&daily===true?engine.render(id,patch.replacement,daily):originalTheory(id,daily)});
   try{const html=capture(session);session.editorialTheory={version:1,releaseId:bundle.releaseId,targetKey:session.grammarId};return html}
   finally{engine.setTheory(originalTheory)}
  });
 }
 // Pin a library lesson's explanation at first explicit opening. Legacy
 // attempts without a marker keep the original theory. No grading mutation.
 function library({bundle,render}){
  const patches=new Map((bundle?.patches||[]).filter(p=>p.kind==='grammar'&&p.field==='theory').map(p=>[p.targetKey,p]));
  function pin(id,state,config){
   if(Object.hasOwn(state,'editorialTheory'))return false;
   const source=grammarTheory(config);if(!source)return false;
   const patch=patches.get(id),pristine=state.mode==='catalog'&&!Object.keys(state.answers||{}).length&&!Object.keys(state.drafts||{}).length;
   if(patch&&pristine){
    if(source.text!==patch.original||!safeTheory(patch.replacement,source))throw Error('Исходная теория редакции недоступна.');
    state.editorialTheory={version:1,releaseId:bundle.releaseId,targetKey:id,markdown:patch.replacement};
   }else state.editorialTheory={version:1,releaseId:null,targetKey:id,markdown:null};
   return true;
  }
  function html(id,state,config){
   if(!Object.hasOwn(state,'editorialTheory'))return undefined;
   const s=state.editorialTheory,source=grammarTheory(config);
   if(s?.version!==1||s.targetKey!==id)return '<p>Сохранённая редакция конспекта недоступна.</p>';
   if(s.releaseId===null&&s.markdown===null)return undefined;
   if(!/^[a-f0-9]{64}$/.test(s.releaseId)||!safeTheory(s.markdown,source))return '<p>Сохранённая редакция конспекта недоступна.</p>';
   return render(id,s.markdown,false);
  }
  return {pin,html};
 }
 return {supported,compile,verify,stamp,apply,install,grammarTheory,installDaily,library};
});
