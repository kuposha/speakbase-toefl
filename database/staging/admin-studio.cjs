'use strict';
// Local staging module. Never renders user-supplied strings as HTML.
(function(root){
 const sections=[['grammar','Учебные материалы','Редактура лекций'],['exam','Банк пробников','Редактура заданий'],['users','Пользователи','Заявки и доступ'],['plus','Подписки','Бессрочный доступ'],['stats','Аналитика продукта','Сводка управления'],['release','Публикация','Пакет редакторских предложений']];
 const skills=['reading','listening','writing','speaking'];
 async function fingerprint(value){const bytes=new TextEncoder().encode(JSON.stringify(value));const digest=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('')}
 function actualCatalog({ids,grammar,exam}){
  if(ids.length!==94||new Set(ids).size!==94)throw Error('Некорректный банк грамматики');
  return {
   grammar:()=>ids.map(id=>({key:id,label:id+' · '+grammar(id).title})),
   exam:(form,section)=>exam(form-1,skills.indexOf(section)).map((item,i)=>({key:'form-'+form+'-'+section+'-'+(i+1),label:(i+1)+'. '+(item.type||section)+' — '+String(item.ask||item.source||'').slice(0,100)})),
   async read(kind,key){
    let fields,theoryBoundary;
    if(kind==='grammar'){
     if(!ids.includes(key))throw Error('Неизвестный урок');
     const c=grammar(key);fields={title:c.title};
     // Only actual Markdown is editable, never an HTML rendering of a pilot.
     const theory=root.SpeakBaseReviewedContent?.grammarTheory(c);if(theory){fields.theory=theory.text;theoryBoundary={start:theory.start,end:theory.end}}
    }else if(kind==='exam'){
     const m=/^form-([1-9]|1[0-9]|2[0-4])-(reading|listening|writing|speaking)-([1-9][0-9]*)$/.exec(key);
     const item=m&&exam(Number(m[1])-1,skills.indexOf(m[2]))[Number(m[3])-1];if(!item)throw Error('Неизвестное задание');
     fields=Object.fromEntries([['prompt',item.ask],['source',item.source],['answer',item.answer],['explanation',item.why]].filter(([,v])=>typeof v==='string'&&v.length));
    }else throw Error('Неизвестный банк');
    return {key,fields,theoryBoundary,base_revision:await fingerprint({kind,key,fields,...(kind==='grammar'&&theoryBoundary?{practice:grammar(key).items,markdown:grammar(key).markdown}:{})})};
   }
  };
 }
 function mount(container,{access,catalog,onExit}){
  let generation=0,owner=null,disposed=false;
  const node=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
  const button=(label,fn)=>{const b=node('button',label,'sb-fr-primary');b.type='button';b.onclick=fn;return b};
  function render(title,desc){
   const gen=++generation;container.replaceChildren();container.classList.add('sb-first-run');container.dataset.frScreen='admin';
   const p=node('section','','sb-fr-panel sb-fr-admin-panel');const h=node('h1',title);h.tabIndex=-1;p.append(h,node('p',desc,'sb-fr-muted'));if(root.SpeakBaseFirstRun?.chrome)container.append(root.SpeakBaseFirstRun.chrome());container.append(p);h.focus();
   const status=node('p','','sb-fr-status');status.setAttribute('role','status');
   return {p,status,valid:()=>!disposed&&generation===gen&&container.isConnected};
  }
  async function authorize(s){
   const user=await access.status();if(!s.valid())return false;
   if(user.role!=='admin'||user.access!=='lifetime'||(owner&&owner!==user.id)){owner=null;s.p.replaceChildren(node('h1','Нет доступа'),button('Назад',onExit));return false}
   owner=user.id;return true;
  }
  async function run(s,fn){try{if(await authorize(s)&&s.valid())await fn()}catch(e){if(s.valid()){s.status.textContent=e?.message||'Операция не выполнена';if(!s.status.isConnected)s.p.append(s.status)}}}
  function back(s){s.p.append(s.status,button('В админ-панель',home))}
  async function home(){
   const s=render('Админ-панель','Управление общим контентом и доступом. Релиз только после отдельного разрешения.');
   await run(s,async()=>{const grid=node('div','','sb-fr-admin-grid');for(const [id,title,desc] of sections){const card=node('section','','sb-fr-admin-card');const symbol=node('span',({grammar:'Aa',exam:'✓',users:'◎',access:'∞',stats:'▥',release:'↗'})[id]||'◇','sb-fr-admin-icon');symbol.setAttribute('aria-hidden','true');card.append(symbol,node('h2',title),node('p',desc,'sb-fr-muted'));const b=button(title,()=>open(id));b.className='sb-fr-choice sb-fr-admin-action';b.setAttribute('aria-label',title);card.append(b);grid.append(card)}s.p.append(grid,button('В учебный кабинет',onExit))});
  }
  function select(parent,label,values){
   const l=node('label',label),el=node('select');el.setAttribute('aria-label',label);
   for(const [key,title] of values){const o=node('option',title);o.value=key;el.append(o)}l.append(el);parent.append(l);return el;
  }
  async function editorial(kind){
   const s=render(kind==='grammar'?'Учебные материалы':'Банк пробников','Сохраняются только редакторские предложения; действующие задания не изменяются.');
   await run(s,async()=>{
    const controls=node('div'),editor=node('div');s.p.append(controls,editor);
    const form=kind==='exam'?select(controls,'Вариант',Array.from({length:24},(_,i)=>[i+1,'Вариант '+(i+1)])):null;
    const skill=kind==='exam'?select(controls,'Раздел',skills.map(x=>[x,x])):null;
    const target=select(controls,'Материал',[]);let seq=0;
    async function load(){
     const stamp=++seq;editor.replaceChildren();const original=await catalog.read(kind,target.value);if(!s.valid()||stamp!==seq)return;
     const fields=Object.keys(original.fields);if(!fields.length)throw Error('Нет доступных полей');
     const field=select(editor,'Поле',fields.map(x=>[x,x])),old=node('textarea'),next=node('textarea'),reason=node('textarea');
     old.readOnly=true;old.setAttribute('aria-label','Исходный текст');next.setAttribute('aria-label','Предлагаемый текст');reason.setAttribute('aria-label','Причина правки');
     const refresh=()=>{old.value=original.fields[field.value];next.value=old.value;reason.value=''};field.onchange=refresh;refresh();
     editor.append(node('p','Исходный текст'),old,node('p','Предлагаемый текст'),next,node('p','Причина правки'),reason);
     const save=button('Сохранить редакторский черновик',async()=>{
      if(save.disabled||!s.valid()||stamp!==seq)return;save.disabled=true;
      const payload={kind,target_key:original.key,base_revision:original.base_revision,field:field.value,original_text:old.value,proposed_text:next.value,reason:reason.value};
      await run(s,async()=>{if(stamp!==seq)return;const result=await access.saveEditorialDraft(payload);if(s.valid()&&stamp===seq){s.status.textContent='Черновик сохранён: '+result.id;reason.value=''}});
      if(save.isConnected)save.disabled=false;
     });editor.append(save);
    }
    function refill(){target.replaceChildren();const rows=kind==='grammar'?catalog.grammar():catalog.exam(Number(form.value),skill.value);for(const r of rows){const o=node('option',r.label);o.value=r.key;target.append(o)}return load()}
    const safeLoad=fn=>()=>run(s,fn);target.onchange=safeLoad(load);if(form)form.onchange=safeLoad(refill);if(skill)skill.onchange=safeLoad(refill);await refill();back(s);
   });
  }
  async function users(plus){
   const s=render(plus?'Подписки':'Пользователи','Бесплатный бессрочный доступ. Платёжной системы нет.');
   await run(s,async()=>{const rows=await access.listRequests();if(!s.valid())return;
    if(!rows.length)s.p.append(node('p','Заявок пока нет.'));
    for(const row of rows){const card=node('div','','sb-fr-user');card.append(node('strong',row.display_name),node('p',row.access==='lifetime'?'Бессрочный доступ':'Ожидает подтверждения'));
     if(row.access!=='lifetime'){const b=button('Выдать бессрочный доступ',async()=>{if(b.disabled||!confirm('Выдать доступ для '+row.display_name+'?'))return;b.disabled=true;await run(s,async()=>{await access.grantLifetime(row.user_id);if(s.valid())await users(plus)});if(b.isConnected)b.disabled=false});card.append(b)}s.p.append(card)}
    back(s);
   });
  }
  async function stats(){
   const s=render('Аналитика продукта','Сводка административных записей, без доступа к персональному учебному прогрессу.');
   await run(s,async()=>{
    if(typeof access.productMetrics!=='function'){
     const [rows,drafts]=await Promise.all([access.listRequests(),access.listEditorialDrafts()]);if(!s.valid())return;
     s.p.append(node('p','Заявки (до 100): '+rows.length),node('p','Бессрочные доступы в списке: '+rows.filter(r=>r.access==='lifetime').length),node('p','Редакторские черновики (до 100): '+drafts.length),node('p','Агрегированная учебная активность пока не подключена.','sb-fr-muted'));back(s);return
    }
    const m=await access.productMetrics();if(!s.valid())return;
    const card=(title,value)=>{const c=node('div','','sb-fr-user');c.append(node('strong',String(value)),node('p',title));return c};
    const grid=node('div','','sb-fr-choices');grid.append(card('Заявки',m.requests),card('Бессрочные доступы',m.lifetime),card('Ожидают подтверждения',m.pending),card('Настроили обучение',m.configured),card('Редакторские черновики',m.editorialDrafts));s.p.append(grid);
    if(m.learningSuppressed)s.p.append(node('p','Учебные агрегаты скрыты для группы менее 3 аккаунтов с бессрочным доступом.','sb-fr-muted'));
    else {const learn=node('div','','sb-fr-choices');learn.append(card('Сохранённые ответы',m.learning.answers),card('Завершённые уроки',m.learning.lessons),card('Завершённые попытки пробников',m.learning.examAttempts),card('Активны за 7 дней',m.learning.active7d));s.p.append(learn,node('p','По сохранённому прогрессу, не статистика посещений или оценки ETS. Учитываются данные аккаунтов с бессрочным доступом.','sb-fr-muted'))}
    back(s)
   });
  }
  async function reviewDraft(d){
   try{
    const live=await catalog.read(d.kind,d.target_key);
    if(!Object.hasOwn(live.fields,d.field))return 'invalid_field';
    if(live.base_revision!==d.base_revision||live.fields[d.field]!==d.original_text)return 'stale';
    if(typeof d.proposed_text!=='string'||!d.proposed_text.trim()||d.original_text===d.proposed_text)return 'invalid_proposal';
    return 'source_matches';
   }catch{return 'missing_source'}
  }
  async function release(){
   const s=render('Публикация','Черновики для ручной проверки и подготовка кандидата. Сайт не публикуется.');
   await run(s,async()=>{const drafts=await access.listEditorialDrafts();if(!s.valid())return;
    const selections=[];
    for(const d of drafts){
     const result=await reviewDraft(d);if(!s.valid())return;
     const card=node('div','','sb-fr-user');card.append(node('strong',d.target_key+' · '+d.field),node('p',d.reason),node('p','Версия: '+d.base_revision.slice(0,12)),node('p',({source_matches:'Исходный текст совпадает; нужна методическая проверка',stale:'Конфликт версий: требуется новая правка',invalid_field:'Поле больше недоступно',invalid_proposal:'Некорректная правка',missing_source:'Исходный материал отсутствует'})[result]));
     const comparison=node('details');comparison.append(node('summary','Сравнить исходный и предлагаемый текст'));
     const display=(title,value)=>{const area=node('textarea');area.readOnly=true;area.setAttribute('aria-label',title);area.value=String(value??'');area.rows=4;comparison.append(node('p',title),area)};
     display('Исходное значение '+d.target_key,d.original_text);display('Предлагаемое значение '+d.target_key,d.proposed_text);
     if(result==='source_matches'){
      const current=await catalog.read(d.kind,d.target_key);if(!s.valid())return;
      // Only current bank context, never learner answers. Show the real task
      // and scalar key (when available) for review of an explanation.
      if(d.kind==='exam')for(const [field,title] of [['prompt','Задание'],['source','Исходный материал'],['answer','Ключ']])if(Object.hasOwn(current.fields,field)&&field!==d.field)display(title+' '+d.target_key,current.fields[field]);
     }
     card.append(comparison);
     if(result==='source_matches'&&root.SpeakBaseReviewedContent?.supported(d)){
      const label=node('label','Методически проверено: '+d.target_key),check=node('input');check.type='checkbox';label.prepend(check);
      const note=node('textarea');note.setAttribute('aria-label','Обоснование проверки '+d.target_key);note.placeholder='Почему пояснение корректно по исходному заданию и ключу';
      card.append(label,note);selections.push({d,check,note});
     }else if(result==='source_matches')card.append(node('p','Эта правка требует отдельной сборки и проверки зависимых заданий.','sb-fr-muted'));
     s.p.append(card)
    }
    if(selections.length)s.p.append(button('Собрать проверенный кандидат',()=>run(s,async()=>{
     const selected=selections.filter(x=>x.check.checked).map(x=>({draft:x.d,reviewed:true,reviewNote:x.note.value}));
     const bundle=await root.SpeakBaseReviewedContent.compile(catalog,selected);if(!s.valid())return;
     const blob=new Blob([JSON.stringify(bundle,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download=bundle.version===2?'speakbase-reviewed-content.json':'speakbase-reviewed-explanations.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);s.status.textContent='Кандидат '+bundle.releaseId.slice(0,12)+' подготовлен. Разрешение на публикацию не выдано.';
    })));
    if(!drafts.length)s.p.append(node('p','Нет редакторских черновиков.'));
    if(drafts.length)s.p.append(button('Скачать черновики JSON',()=>run(s,async()=>{const latest=await access.listEditorialDrafts();const sourceChecks=await Promise.all(latest.map(async d=>({id:d.id,status:await reviewDraft(d)})));if(!s.valid())return;const blob=new Blob([JSON.stringify({kind:'speakbase-editorial-proposals',version:1,drafts:latest,sourceChecks,publicationAuthorized:false},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='speakbase-editorial-proposals.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)})));
    s.p.append(node('p','Проверка соответствия исходной версии, методическая приёмка и разрешение владельца обязательны. Кнопки автоматического релиза нет.'));back(s)
   });
  }
  function open(id){if(id==='grammar'||id==='exam')return editorial(id);if(id==='users'||id==='plus')return users(id==='plus');if(id==='stats')return stats();if(id==='release')return release()}
  return {home,open,dispose(){disposed=true;++generation;container.replaceChildren()}};
 }
 root.SpeakBaseAdminStudio={actualCatalog,mount};
})(globalThis);
