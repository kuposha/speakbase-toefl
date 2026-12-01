'use strict';
// A host supplies an actual verified account-access adapter. This isolated
// component never initializes progress or impersonates a role.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SpeakBaseFirstRun=api})(typeof globalThis==='object'?globalThis:this,function(){
 function mount(container,{access,onReady,onLogin,onSignOut,onAdmin,model=globalThis.SpeakBaseOnboarding,planner=globalThis.SpeakBasePersonalPlan,curriculumIds=null}){
  let generation=0,disposed=false,settings={},identity=null;
  const labels={exam:'Подготовка к TOEFL',general:'Общий английский',study:'Учёба',work:'Работа'};
  const descriptions={exam:'Четыре навыка, формат экзамена и пробные варианты',general:'Английский для повседневной жизни',study:'Академический и университетский английский',work:'Профессиональное общение'};
  function node(tag,txt='',cls=''){const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e}
  function button(txt,action,cls=''){const b=node('button',txt,cls);b.type='button';b.addEventListener('click',action);return b}
  function heading(title,desc,step,allowExit=true){
   const gen=++generation;container.replaceChildren();container.classList.add('sb-first-run');
   container.dataset.frScreen=step?'onboard':'auth';
   const layout=node('div','','sb-fr-layout'),art=node('div','','sb-fr-art'),panel=node('section','','sb-fr-panel');
   art.append(node('span','ENGLISH FOR YOUR FUTURE','sb-fr-eyebrow'),node('h2','Твой английский. Твой путь.'),node('p','Готовься к экзамену и развивай языковые навыки в своём темпе.'));
   const illustration=node('div','','sb-fr-illustration');illustration.setAttribute('aria-hidden','true');illustration.append(node('span','Aa','sb-fr-art-letter'),node('span','You can!','sb-fr-art-note'));art.append(illustration,node('p','Один шаг каждый день.','sb-fr-art-footer'));
   if(step){
    panel.append(node('p','Настройка обучения · '+step+' из 3','sb-fr-eyebrow'));
    const progress=node('div','','sb-fr-steps');progress.setAttribute('aria-hidden','true');for(let i=1;i<=3;i++)progress.append(node('span','','sb-fr-step'+(i<=Number(step)?' filled':'')));panel.append(progress);
   }
   const h=node('h1',title);h.tabIndex=-1;panel.append(h,node('p',desc,'sb-fr-muted'));if(!step)layout.append(art);layout.append(panel);container.append(chrome(allowExit?()=>{++generation;onSignOut()}:null),layout);h.focus();
   const status=node('p','','sb-fr-status');status.setAttribute('role','status');
   return {gen,panel,status,valid:()=>!disposed&&gen===generation&&container.isConnected};
  }
  function field(form,label,type,name,opts={}){
   const l=node('label',label),input=node('input');input.type=type;input.name=name;
   Object.entries(opts).forEach(([k,v])=>input[k]=v);
   l.append(input);form.append(l);return input;
  }
  function run(screen,button,action){
   if(!screen.valid()||button.disabled)return;
   button.disabled=true;screen.status.textContent='Подключение…';
   Promise.resolve().then(()=>{if(screen.valid())return action()}).catch(e=>{if(screen.valid())screen.status.textContent=e?.message||'Не удалось выполнить запрос. Повторите попытку.'}).finally(()=>{if(screen.valid())button.disabled=false});
  }
  function submit(screen,form,label,action){
   const b=node('button',label,'sb-fr-primary');b.type='submit';form.append(b,screen.status);
   form.addEventListener('submit',e=>{e.preventDefault();run(screen,b,()=>action(form))});screen.panel.append(form);return b;
  }
  function registration(){
   const screen=heading('Начни учиться','Создай аккаунт за минуту.',null,false),form=node('form');
   const name=field(form,'Имя','text','displayName',{required:true,maxLength:80,autocomplete:'name'}),email=field(form,'Электронная почта','email','email',{required:true,autocomplete:'email'}),password=field(form,'Пароль','password','password',{required:true,minLength:8,maxLength:128,autocomplete:'new-password'});
   submit(screen,form,'Создать аккаунт',async()=>{
    const result=await access.register({email:email.value,password:password.value,displayName:name.value});
    if(!screen.valid())return;password.value='';
    if(result.state!=='check_email')throw Error('Сервер не подтвердил регистрацию.');
    verify();
   });
   screen.panel.append(button('Уже есть аккаунт? Войти',()=>{++generation;onLogin()},'sb-fr-link'));
  }
  function verify(){
   const screen=heading('Проверь почту','Если регистрация доступна, на указанный email придёт ссылка. Подтверди адрес и вернись ко входу.',null,false);
   screen.panel.append(button('Вернуться ко входу',()=>{++generation;onLogin()},'sb-fr-primary'));
  }
  function request(){
   const screen=heading('Запрос доступа','Учебный доступ бесплатный и бессрочный. Администратор подтвердит твою заявку.'),form=node('form');
   const name=field(form,'Как тебя называть?','text','displayName',{required:true,maxLength:80});
   submit(screen,form,'Запросить доступ',async()=>{const info=await access.requestAccess(name.value);if(!screen.valid())return;if(info.id!==identity.id)throw Error('Сессия изменилась.');await start()});

  }
  function pending(){
   const screen=heading('Заявка на рассмотрении','После подтверждения администратором откроется настройка обучения. Платить не нужно.');
   const b=button('Проверить доступ',()=>run(screen,b,()=>start()),'sb-fr-primary');
   screen.panel.append(b,screen.status);
  }
  function choices(screen,label,values,current,changed){
   const fieldset=node('fieldset'),legend=node('legend',label),grid=node('div','','sb-fr-choices');fieldset.append(legend,grid);
   for(const [key,title,desc] of values){
    const b=button(title,()=>{changed(key);for(const child of grid.children)child.setAttribute('aria-pressed',String(child===b))},'sb-fr-choice');
    b.setAttribute('aria-pressed',String(current===key));if(desc)b.append(node('small',desc));grid.append(b);
   }
   screen.panel.append(fieldset);
  }
  function goal(){
   const screen=heading('Зачем ты учишь английский?','Подберём программу под твою цель.',1);
   choices(screen,'Цель',model.goals.map(k=>[k,labels[k],descriptions[k]]),settings.goal,k=>settings.goal=k);
   const b=button('Продолжить',()=>{if(!settings.goal){screen.status.textContent='Выбери цель.';return}level()},'sb-fr-primary');screen.panel.append(b,screen.status);
  }
  function level(){
   const screen=heading('Какой у тебя уровень английского?','Не страшно, если ты пока не знаешь.',2);
   choices(screen,'Начальный уровень',[...model.levels.map(k=>[k,k]),['unknown','Не знаю','Пройти короткую диагностику']],settings.level,k=>{settings.level=k;settings.diagnostic=null});
   screen.panel.append(button('Продолжить',()=>{if(!settings.level){screen.status.textContent='Выбери уровень.';return}if(settings.level==='unknown')diagnostic();else pace()},'sb-fr-primary'),screen.status,button('Назад',goal,'sb-fr-link'));
  }
  function diagnostic(){
   const answers=[];let index=0;
   function question(){
    const q=model.questions[index],screen=heading('Диагностика','Грамматика и понимание текста · '+(index+1)+' / '+model.questions.length,2);
    screen.panel.append(node('h2',q.prompt));let selected=answers[index];
    choices(screen,'Выбери один ответ',q.options.map((o,i)=>[i,o]),selected,k=>{selected=k});
    screen.panel.append(button(index===model.questions.length-1?'Получить результат':'Далее',()=>{
     if(!Number.isInteger(selected)){screen.status.textContent='Выбери ответ.';return}
     answers[index]=selected;
     if(index<model.questions.length-1){index++;question();return}
     settings.diagnostic=model.diagnose(answers);settings.level=settings.diagnostic.level;diagnosticResult();
    },'sb-fr-primary'),screen.status,button('Назад',()=>{if(index){index--;question()}else level()},'sb-fr-link'));
   }question();
  }
  function diagnosticResult(){
   const d=settings.diagnostic,screen=heading('Рекомендуемый старт: '+d.level,'Верно '+d.total+' из '+model.questions.length+'. Короткая проверка грамматики и понимания текста, не подтверждение уровня CEFR.',2);
   screen.panel.append(button('Настроить темп',pace,'sb-fr-primary'),button('Выбрать уровень самостоятельно',()=>{settings.diagnostic=null;level()},'sb-fr-link'));
  }
  function pace(){
   const screen=heading('Твой темп обучения','Выбери удобную нагрузку. Всё можно изменить позже после интеграции настроек.',3);
   choices(screen,'Желаемый уровень',model.levels.filter(k=>model.levels.indexOf(k)>=model.levels.indexOf(settings.level)).map(k=>[k,k]),settings.targetLevel,k=>settings.targetLevel=k);
   choices(screen,'Время на занятие',model.minutes.map(k=>[k,k+' мин']),settings.minutes,k=>settings.minutes=k);
   choices(screen,'Дней занятий в неделю',model.days.map(k=>[k,k+' дн.']),settings.days,k=>settings.days=k);
   const form=node('form'),zone=field(form,'Часовой пояс','text','timezone',{required:true,value:settings.timezone||Intl.DateTimeFormat().resolvedOptions().timeZone});
   const exam=settings.goal==='exam'?field(form,'Планируемая дата TOEFL','date','examDate',{required:true,value:settings.examDate||''}):null;
   submit(screen,form,'Сохранить настройки',async()=>{
    const candidate=model.validate({...settings,timezone:zone.value,startDate:model.dayInZone(zone.value),examDate:exam?.value});
    const saved=await access.saveSetup(candidate);
    if(!screen.valid())return;
    if(saved.version!==1)throw Error('Неизвестная версия программы.');
    ready(saved);
   });
   screen.panel.append(button('Назад',level,'sb-fr-link'));
  }
  function ready(saved){
   const screen=heading('Настройки сохранены','Начальная позиция: '+saved.level+'. Учебный прогресс не создаётся до первого занятия.');
   const plan=planner&&curriculumIds?planner.schedule(saved,curriculumIds):null;
   if(plan){
    const summary=node('div','','sb-fr-user'),s=plan.summary;
    summary.append(node('strong','Твоя программа'),node('p',s.targetTopics+' тем · '+s.calendarDays+' календарных дней · '+saved.minutes+' мин. на занятие'),node('p','Запланировано до цели: '+s.scheduledTopics+' из '+s.targetTopics+' тем.'));
    if(s.remainingTopics)summary.append(node('p','До экзамена не помещается '+s.remainingTopics+' тем. Измени нагрузку или срок после настройки программы.','sb-fr-status'));
    summary.append(node('p','Оценка времени предварительная. Пройденными считаются только реальные завершённые уроки.','sb-fr-muted'));screen.panel.append(summary);
   }
   screen.panel.append(button('Перейти к обучению',()=>{if(screen.valid()){++generation;onReady({identity,settings:saved,plan})}},'sb-fr-primary'));
   if(identity.role==='admin'){
    const b=button(typeof onAdmin==='function'?'Админ-панель':'Управление доступом',()=>run(screen,b,async()=>{
     const verified=await access.status();if(!screen.valid())return;
     if(verified.id!==identity.id||verified.role!=='admin'||verified.access!=='lifetime')throw Error('Нет административного доступа.');
     if(typeof onAdmin==='function'){++generation;onAdmin({identity:verified,returnToSetup:()=>start()})}else await admin();
    }),'sb-fr-link');screen.panel.append(b,screen.status);
   }
  }
  async function admin(){
   const screen=heading('Управление пользователями','Бессрочный доступ без оплаты. Личные учебные данные других учеников недоступны.');
   try{
    const rows=await access.listRequests();if(!screen.valid())return;
    for(const row of rows){
     const card=node('div','','sb-fr-user');card.append(node('strong',row.display_name),node('p',row.access==='lifetime'?'Бессрочный доступ':'Ожидает подтверждения'));
     if(row.access!=='lifetime'){
      const b=button('Выдать бессрочный доступ',()=>{if(!confirm('Подтвердить бесплатный бессрочный доступ для '+row.display_name+'?'))return;run(screen,b,async()=>{await access.grantLifetime(row.user_id);if(screen.valid())await admin()})},'sb-fr-primary');card.append(b);
     }screen.panel.append(card);
    }
    screen.panel.append(screen.status,button('Назад',()=>start(),'sb-fr-link'));
   }catch(e){if(screen.valid()){screen.status.textContent=e?.message||'Доступ запрещён.';screen.panel.append(screen.status,button('Назад',()=>start(),'sb-fr-link'))}}
  }
  async function start(){
   const screen=heading('SpeakBase','Проверяем доступ к учебному кабинету…');
   try{
    const next=await access.status();if(!screen.valid())return;
    if(identity?.id!==next.id)settings={};
    identity=next;
    if(next.access==='request_required')return request();
    if(next.access==='pending')return pending();
    if(next.access!=='lifetime')throw Error('Доступ не подтверждён.');
    const saved=await access.readSetup();if(!screen.valid())return;
    if(saved)return ready(saved);
    goal();
   }catch(e){if(screen.valid()){screen.status.textContent=e?.message||'Не удалось проверить доступ.';screen.panel.append(screen.status,button('Повторить',()=>start(),'sb-fr-primary'),button('Войти',()=>{++generation;onLogin()},'sb-fr-link'))}}
  }
  return {registration,start,dispose(){disposed=true;++generation;container.replaceChildren()}};
 }
 function chrome(onSignOut=null){
  const bar=document.createElement('div');bar.className='sb-fr-top';
  const brand=document.createElement('div');brand.className='sb-fr-brand';
  const mark=document.createElement('span');mark.className='sb-fr-mark';mark.setAttribute('aria-hidden','true');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 32 32');
  for(const [d,fill,stroke] of [['M5 6h22v16H15l-7 5v-5H5z','white','none'],['M10 12h12m-12 5h8','none','#215bd5']]){const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);p.setAttribute('fill',fill);p.setAttribute('stroke',stroke);p.setAttribute('stroke-width','2.7');p.setAttribute('stroke-linecap','round');svg.append(p)}
  mark.append(svg);const text=document.createElement('span');text.textContent='Speak';const accent=document.createElement('em');accent.textContent='Base';text.append(accent);brand.append(mark,text);
  const theme=document.createElement('button');theme.type='button';theme.className='sb-fr-theme';
  const update=()=>{const dark=document.documentElement.dataset.theme==='dark';theme.textContent=dark?'☀ Светлая тема':'☾ Тёмная тема';theme.setAttribute('aria-label',dark?'Включить светлую тему':'Включить тёмную тему')};
  theme.onclick=()=>{const value=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('sb.theme',value)}catch{}if(typeof globalThis.applyTheme==='function')globalThis.applyTheme(value);else document.documentElement.dataset.theme=value;update()};update();
  bar.append(brand);const actions=document.createElement('div');actions.style.cssText='display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;align-items:center';actions.append(theme);if(typeof onSignOut==='function'){const exit=document.createElement('button');exit.type='button';exit.className='sb-fr-theme';exit.textContent='Выйти из аккаунта';exit.onclick=()=>{exit.disabled=true;onSignOut()};actions.append(exit)}bar.append(actions);return bar;
 }
 return {mount,chrome};
});
