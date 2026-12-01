'use strict';
// Integration bridge for the real lesson engine. Loaded ONLY by local staging
// host/QA; no auth or cloud identity is created here.
(function(){
 const VERSION='personal-plan-1';
 function install({now=()=>new Date()}={}){
  if(window.SpeakBasePersonalCourse)throw Error('Personal course bridge already installed');
  const old={dayProgram,plan,lessonHero,extended,startScheduledLesson,resumeCurrentSession,pick,refreshStudyDate,goalProgress,examPlanSummary,lessonEnd,lessonResultMetrics,lessonScreen,modal,closeModal,revisitDailyTheory,protectedPlanDates};
  const ids=window.grammarBulkCurriculumIds;
  // Only monotonic foreground time within the live lesson dialog counts.
  // Persist elapsed time periodically; a forced process kill may lose up
  // to the last five seconds, never adds overnight time.
  let running=null,interval=null;
  function personal(s){return s?.personalRouteVersion===VERSION}
  function flush(stop=false){
   if(!running)return;
   const {session,at,owner}=running,now=performance.now();
   if(db===owner&&courseState().session===session){
    const elapsed=Math.max(0,now-at);
    session.personalElapsedMs=(session.personalElapsedMs||0)+elapsed;
    session.personalSlotMs=(session.personalSlotMs||0)+elapsed;
    if(session.personalSlotDate)(session.personalSlotTimes??={})[session.personalSlotDate]=session.personalSlotMs;
    running.at=now;persist();
   }else stop=true;
   if(stop){running=null;clearInterval(interval);interval=null}
  }
  function timer(){
   const s=courseState().session,el=document.querySelector('#lessonTimer');
   if(!personal(s)||!el)return;
   const live=running?.session===s?Math.max(0,performance.now()-running.at):0;
   const minutes=row(s.personalSlotDate)?.minutes||s.minutes;
   const seconds=Math.max(0,Math.ceil(minutes*60-((s.personalSlotMs||0)+live)/1000));
   el.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' до конца планового времени';
  }
  function begin(){
   const s=courseState().session;
   if(!personal(s)||document.hidden||!document.querySelector('#modal')?.open)return;
   if(running?.session===s)return;
   flush(true);running={session:s,owner:db,at:performance.now()};
   let ticks=0;interval=setInterval(()=>{if(++ticks%5===0)flush();timer()},1000);timer();
  }
  function selectSlot(s,date){
   if(!personal(s))return;
   flush(true);
   const visited=s.personalVisitedDates??=[];
   if(!visited.includes(date))visited.push(date);
   if(s.personalSlotDate!==date){if(s.personalSlotDate)(s.personalSlotTimes??={})[s.personalSlotDate]=s.personalSlotMs||0;s.personalSlotDate=date;s.personalSlotMs=s.personalSlotTimes?.[date]||0}
   persist();
  }
  modal=function(html){flush(true);return old.modal(html)};
  closeModal=function(){flush(true);return old.closeModal()};
  lessonScreen=function(){
   flush(true);const s=courseState().session;
   const result=old.lessonScreen();
   if(personal(s)&&courseState().session===s){clearInterval(clock);begin()}
   return result;
  };
  revisitDailyTheory=function(){const result=old.revisitDailyTheory();if(personal(courseState().session))begin();return result};
  lessonEnd=function(){
   flush(true);const s=courseState().session,owner=db;
   const result=old.lessonEnd();
   if(personal(s)&&db===owner){
    const report=(courseState().reports||[]).find(r=>r.sessionId===s.id);
    if(report){report.personalVisitedDates=(s.personalVisitedDates||[]).slice();report.personalElapsedMs=s.personalElapsedMs||0;persist()}
   }
   return result;
  };
  lessonResultMetrics=function(s){const result=old.lessonResultMetrics(s);if(personal(s))result.minutes=Math.round((s.personalElapsedMs||0)/60000);return result};
  document.querySelector('#modal').addEventListener('close',()=>{if(!document.querySelector('#modal')?.open)flush(true)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush(true);else if(document.querySelector('#modal')?.classList.contains('v5-lesson-dialog'))begin()});
  window.addEventListener('pagehide',()=>flush(true));
  protectedPlanDates=function(state){
   const dates=old.protectedPlanDates(state);
   for(const s of [state.course?.session,...Object.values(state.course?.calendarSessions||{}),...(state.course?.reports||[])])for(const k of s?.personalVisitedDates||[])if(validExamDate(k))dates.add(k);
   return dates;
  };
  function route(){const p=db.personalPlan;return p?.version===VERSION&&Array.isArray(p.entries)&&p.entries.length?p:null}
  const entries=()=>route()?.entries||[];
  const row=k=>entries().find(x=>x.date===k)||null;
  const isTopic=e=>e&&['lesson','continuation','review'].includes(e.kind);
  function anchor(e){
   if(!isTopic(e))return null;
   if(e.kind==='review')return e.date;
   return entries().find(x=>x.kind==='lesson'&&x.grammarId===e.grammarId)?.date||null;
  }
  function report(e){const key=anchor(e);return key?(courseState().reports||[]).slice().reverse().find(r=>r.lessonDate===key&&r.grammarId===e.grammarId&&!r.diag&&!r.practice):null}
  function saved(e){
   const key=anchor(e),cs=courseState();
   if(!key)return null;
   if(cs.session?.lessonDate===key&&cs.session.grammarId===e.grammarId)return {session:cs.session,key:null};
   const pending=Object.entries(cs.calendarSessions||{}).find(([,x])=>x?.lessonDate===key&&x.grammarId===e.grammarId);
   return pending?{session:pending[1],key:pending[0]}:null;
  }
  const title=e=>isTopic(e)?dailyGrammarConfig(e.grammarId)?.title||e.grammarId:({rest:'День отдыха',readiness:'Проверка готовности к TOEFL',exam:'День экзамена',after_exam:'После экзамена'})[e?.kind]||'Вне учебного плана';
  function initialState(settings){
   // Only initialise a new empty course. Never migrate, clear or overwrite
   // historical data on an existing account automatically.
   if(route())return route();
   const c=db.course||{};
   if(db.h?.length||db.draft||db.practiceDrafts?.length||c.reports?.length||c.session||Object.keys(c.calendarSessions||{}).length||Object.keys(c.grammarLessons||{}).length||db.examStudio?.active||db.examStudio?.history?.length)throw Error('Существующий прогресс требует отдельной миграции.');
   const p=window.SpeakBasePersonalPlan.schedule(settings,ids);
   db.personalPlan=p;db.examTargetDate=settings.examDate||null;
   db.course={...c,unit:0,reports:[],weak:[],session:null,minutes:settings.minutes,skipDiagnostic:true};
   today=window.SpeakBaseOnboarding.dayInZone(settings.timezone,now());day=settings.startDate;calendarMonth=day.slice(0,7)+'-01';
   persist();render();return p;
  }
  dayProgram=function(k){
   if(!route())return old.dayProgram(k);
   const e=row(k),id=e?.grammarId,config=id&&dailyGrammarConfig(id);
   return {unit:id?ids.indexOf(id)%units.length:0,lessonNumber:e?.studyNumber||0,grammarId:id,grammarTitle:title(e),focus:e?.kind==='review'?'Повторение':isTopic(e)?'Грамматика и практика':title(e),minutes:e?.minutes||0,review:e?.kind==='review'};
  };
  plan=function(k){if(!route())return old.plan(k);return []}; // no double-counted legacy supplementary load
  refreshStudyDate=function(time){
   const p=route();if(!p)return old.refreshStudyDate(time);
   const next=window.SpeakBaseOnboarding.dayInZone(p.settings.timezone,time||now());if(next===today)return false;
   const prev=today;today=next;if(day===prev){day=next;calendarMonth=next.slice(0,7)+'-01'}return true;
  };
  pick=function(k){if(!route())return old.pick(k);if(!row(k))return;day=k;calendarMonth=k.slice(0,7)+'-01';render()};
  examPlanSummary=function(){
   if(!route())return old.examPlanSummary();
   const target=route().settings.examDate,upcoming=entries().filter(e=>e.date>=today&&e.minutes>0&&(!target||e.date<target));
   return {n:examCountdown(target),days:upcoming.length,minutes:upcoming.reduce((n,e)=>n+e.minutes,0)};
  };
  goalProgress=function(){
   if(!route())return old.goalProgress();
   const g=old.goalProgress(),topics=new Set(entries().filter(e=>e.kind==='lesson'||e.kind==='continuation').map(e=>e.grammarId)),done=new Set((db.course?.reports||[]).filter(r=>!r.diag&&!r.practice&&topics.has(r.grammarId)).map(r=>r.grammarId));
   const total=route().summary.targetTopics;return {...g,lessons:done.size,totalTopics:total,score:total?Math.round(done.size/total*100):0,stage:done.size===0?'Начни с первого урока':done.size===total?'Все темы пройдены':'Пройдено тем курса'};
  };
  function open(){
   if(!route())return old.startScheduledLesson();
   const e=row(day),cs=courseState(),key=anchor(e);
   if(!key){
    if(e?.kind==='readiness')return go(3);
    return modal('<h2>'+esc(title(e))+'</h2><p>На эту дату нет обязательного урока. Можно заниматься по желанию.</p>'+btn('Тренажёр','go(2)')+btn('Назад','closeModal()'));
   }
   const existing=saved(e);
   if(existing){
    if(existing.key!==null){const result=resumeCourseSession(existing.key);selectSlot(courseState().session,day);begin();return result}
    selectSlot(existing.session,day);return lessonScreen();
   }
   const completed=report(e);
   if(completed)return modal('<h2>Тема завершена</h2><p>'+esc(completed.name)+'</p><p>Повторное открытие дня продолжения не создаёт ещё один результат.</p>'+btn('Повторить ошибки','startLearningReview()')+btn('Назад','closeModal()'));
   if(cs.session)parkCourseSession(cs);
   const config=dailyGrammarConfig(e.grammarId);if(!config)throw Error('Учебная тема отсутствует: '+e.grammarId);
   const first=row(key),s={id:crypto.randomUUID(),unit:ids.indexOf(e.grammarId)%units.length,lessonDate:key,grammarId:e.grammarId,grammarTitle:config.title,lessonNumber:first.studyNumber,diag:false,last:first.studyNumber%2?'Reading':'Writing',pos:0,answers:[],draft:'',heard:false,played:false,started:Date.now(),minutes:e.minutes,planVersion:COURSE_PLAN_VERSION,personalRouteVersion:VERSION,personalAnchor:key,personalElapsedMs:0,personalSlotMs:0,personalSlotDate:day,personalVisitedDates:[day]};
   s.items=buildLesson(s);if(!s.items?.length||s.items[0].grammarId!==e.grammarId)throw Error('Неверная сборка урока');
   captureLessonTheory(s);cs.session=s;persist();lessonScreen();
  }
  startScheduledLesson=open;resumeCurrentSession=open;
  function rowStatus(e){
   if(!isTopic(e))return e?.kind==='rest'?'Отдых':title(e);
   if(report(e))return 'Тема завершена';
   if(saved(e))return 'Урок в процессе';
   return 'Не начат';
  }
  function card(e){
   const action=isTopic(e)?report(e)?'Тема завершена':saved(e)?'Продолжить урок':'Начать урок':e?.kind==='readiness'?'Открыть пробники':'Свободная практика';
   return '<section class="hero study-hero"><svg class="hero-decoration hero-art" viewBox="0 0 220 230" fill="none" aria-hidden="true"><rect x="19" y="21" width="142" height="177" rx="24" fill="#83d8ff"/><rect x="35" y="38" width="110" height="136" rx="15" fill="#f0fcff"/><text x="90" y="117" fill="#2563eb" font-size="58" font-weight="800" text-anchor="middle">Aa</text><path d="M55 139h70m-70 10h45" stroke="#a4c7f7" stroke-width="5" stroke-linecap="round"/><circle cx="164" cy="167" r="39" fill="#8cf0cd"/><path d="m146 166 12 12 24-26" stroke="#087455" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M179 35v24m-12-12h24" stroke="#d7faff" stroke-width="5" stroke-linecap="round"/></svg><div class="hero-content"><div class="hero-status">'+esc(rowStatus(e))+' · '+esc(fmt(day,{day:'numeric',month:'long'}))+'</div><h2>'+esc(title(e))+'</h2><p>'+esc(e?.kind==='continuation'?'Продолжение той же темы · часть '+e.part+' из '+e.parts:e?.kind==='lesson'?'Новая тема · часть '+e.part+' из '+e.parts:e?.kind==='review'?'День закрепления':title(e))+'</p><div class="actions">'+btn(action,'startScheduledLesson()','primary')+btn('Мой курс','go(8)')+'</div><div class="meta">'+(e?.minutes||0)+' мин планового времени</div></div></section>';
  }
  lessonHero=function(){return route()?card(row(day)):old.lessonHero()};
  extended=function(){
   if(!route()||page!==1)return old.extended();
   const p=route(),month=calendarMonth.slice(0,7),months=[...new Set(p.entries.map(e=>e.date.slice(0,7)))],index=months.indexOf(month);
   const first=dateObj(calendarMonth),offset=(first.getDay()+6)%7,daysInMonth=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),count=offset+daysInMonth>35?42:35,start=shift(calendarMonth,-offset);
   const nav='<div class="calendar-head"><button type="button" class="calendar-nav" onclick="SpeakBasePersonalCourse.month(-1)" '+(index<=0?'disabled':'')+' aria-label="Предыдущий месяц">‹</button><b>'+esc(fmt(calendarMonth,{month:'long',year:'numeric'}))+'</b><button type="button" class="calendar-nav" onclick="SpeakBasePersonalCourse.month(1)" '+(index<0||index>=months.length-1?'disabled':'')+' aria-label="Следующий месяц">›</button></div>';
   const weekdays='<div class="calendar-weekdays">'+['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'].map(x=>'<span>'+x+'</span>').join('')+'</div>';
   const days='<div class="week calendar-grid">'+Array.from({length:count},(_,i)=>{
    const k=shift(start,i),e=row(k),outside=k.slice(0,7)!==month,disabled=outside||!e;
    const status=!disabled&&isTopic(e)?report(e)?'status-complete':saved(e)?'status-partial':k<today?'status-missed':'':'';
    return '<button type="button" class="day calendar-day '+(k===day?'active ':'')+(k===today?'is-today ':'')+(outside?'outside ':'')+(e?.kind==='exam'?'exam-target ':'')+status+'" '+(disabled?'disabled ':'')+'aria-pressed="'+(k===day)+'" aria-label="'+esc(k+' — '+rowStatus(e))+'" onclick="pick(\''+k+'\')">'+Number(k.slice(-2))+'</button>';
   }).join('')+'</div>';
   return intro('План занятий','Личный маршрут от '+p.settings.startDate,btn('Изменить будущую нагрузку','SpeakBasePersonalCourse.edit()'))+'<div class="v5-calendar-layout personal-calendar-layout"><div class="personal-calendar-month">'+section('Календарь занятий','<div class="calendar">'+nav+weekdays+days+'<p class="note calendar-legend">✓ выполнено · ◐ черновик · ○ нет зачтённых занятий · рамка: экзамен</p><p class="note">Выбрано: '+esc(fmt(day,{day:'numeric',month:'long',year:'numeric'}))+'</p>'+btn('Сегодня','SpeakBasePersonalCourse.selectToday()','btn calendar-today')+(!row(today)?'<p class="note" role="status">Сегодня вне дат личного плана. Откроется ближайшая доступная дата.</p>':'')+'</div>')+'</div><div class="personal-calendar-detail">'+card(row(day))+'</div></div>'+section('Объём программы','<p>'+p.summary.scheduledTopics+' / '+p.summary.targetTopics+' тем запланировано. '+p.summary.remainingTopics+' не помещается до цели.</p><p class="note">Завершёнными считаются только реально пройденные темы.</p>');
  };
  function selectToday(){const p=route();if(!p||!p.entries.length)return;const exact=row(today),nearest=exact||p.entries.find(e=>e.date>=today)||p.entries.at(-1);pick(nearest.date)}
  function month(delta){const p=route();if(!p)return;const months=[...new Set(p.entries.map(e=>e.date.slice(0,7)))],i=months.indexOf(calendarMonth.slice(0,7)),next=months[i+delta];if(next){calendarMonth=next+'-01';render()}}
  function edit(){
   const p=route();if(!p)return;
   const owner=db,before=JSON.stringify(p);
   const options=(values,current,suffix)=>values.map(n=>'<option value="'+n+'" '+(n===current?'selected':'')+'>'+n+suffix+'</option>').join('');
   modal('<h2>Будущая нагрузка</h2><p>Прошедшие даты и дни начатых занятий не меняются.</p><form id="personalPlanForm" class="stack"><label>Минут на занятие<select name="minutes">'+options([15,30,45,60,90,120],p.settings.minutes,' мин')+'</select></label><label>Дней в неделю<select name="days">'+options([3,4,5,6,7],p.settings.days,' дн.')+'</select></label>'+(p.settings.goal==='exam'?'<label>Дата TOEFL<input type="date" name="examDate" required value="'+esc(p.settings.examDate)+'"></label>':'')+'<button class="primary">Предпросмотр</button><p role="status" id="personalPlanStatus"></p></form>');
   const f=document.querySelector('#personalPlanForm'),status=document.querySelector('#personalPlanStatus');
   f.onsubmit=event=>{
    event.preventDefault();
    if(db!==owner||JSON.stringify(route())!==before)return;
    const next={...p.settings,minutes:Number(f.elements.minutes.value),days:Number(f.elements.days.value),examDate:f.elements.examDate?.value||p.settings.examDate};
    try{
     const preview=window.SpeakBasePersonalPlan.revise(p,next,ids,{today,protectedDates:[...protectedPlanDates(db)]});
     modal('<h2>Предпросмотр программы</h2><p>Новая нагрузка: '+next.minutes+' мин. × '+next.days+' дн. в неделю.</p><p>Запланировано '+preview.summary.scheduledTopics+' из '+preview.summary.targetTopics+' тем. Не помещается: '+preview.summary.remainingTopics+'.</p><p>Даты завершённых и начатых занятий сохраняются.</p><button class="primary" id="personalPlanApply">Применить изменения</button>'+btn('Отмена','closeModal()')+'<p role="status" id="personalPlanApplyStatus"></p>');
     const b=document.querySelector('#personalPlanApply');
     b.onclick=()=>{
      if(!b.isConnected||db!==owner||JSON.stringify(route())!==before)return;
      try{
       const latest=window.SpeakBasePersonalPlan.revise(p,next,ids,{today,protectedDates:[...protectedPlanDates(db)]});
       if(JSON.stringify(latest)!==JSON.stringify(preview))throw Error('План или прогресс изменился. Открой настройки ещё раз.');
       db.personalPlan=latest;db.examTargetDate=latest.settings.examDate;persist();closeModal();render();
      }catch(error){document.querySelector('#personalPlanApplyStatus').textContent=error.message}
     };
    }catch(error){status.textContent=error.message}
   };
  }
  // Saved lessons keep their original anchor even when opened on a later
  // continuation date. Existing engine owns grading, draft and archival.
  window.SpeakBasePersonalCourse={initialize:initialState,row,anchor,saved,report,month,selectToday,edit};
  if(route()){const p=route();today=window.SpeakBaseOnboarding.dayInZone(p.settings.timezone,now());day=row(today)?today:p.entries[0].date;calendarMonth=day.slice(0,7)+'-01';render()}
 }
 window.installSpeakBasePersonalCourse=install;
})();
