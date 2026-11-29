'use strict';
// Integration bridge for the real lesson engine. Loaded ONLY by local staging
// host/QA; no auth or cloud identity is created here.
(function(){
 const VERSION='personal-plan-1';
 function install({now=()=>new Date()}={}){
  if(window.SpeakBasePersonalCourse)throw Error('Personal course bridge already installed');
  const old={dayProgram,plan,lessonHero,extended,startScheduledLesson,resumeCurrentSession,pick,refreshStudyDate,goalProgress,examPlanSummary,lessonEnd};
  const ids=window.grammarBulkCurriculumIds;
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
    if(existing.key!==null)return resumeCourseSession(existing.key);
    return lessonScreen();
   }
   const completed=report(e);
   if(completed)return modal('<h2>Тема завершена</h2><p>'+esc(completed.name)+'</p><p>Повторное открытие дня продолжения не создаёт ещё один результат.</p>'+btn('Повторить ошибки','startLearningReview()')+btn('Назад','closeModal()'));
   if(cs.session)parkCourseSession(cs);
   const config=dailyGrammarConfig(e.grammarId);if(!config)throw Error('Учебная тема отсутствует: '+e.grammarId);
   const first=row(key),s={id:crypto.randomUUID(),unit:ids.indexOf(e.grammarId)%units.length,lessonDate:key,grammarId:e.grammarId,grammarTitle:config.title,lessonNumber:first.studyNumber,diag:false,last:first.studyNumber%2?'Reading':'Writing',pos:0,answers:[],draft:'',heard:false,played:false,started:Date.now(),minutes:e.minutes,planVersion:COURSE_PLAN_VERSION,personalRouteVersion:VERSION,personalAnchor:key};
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
   return '<section class="hero study-hero"><div class="hero-content"><div class="hero-status">'+esc(rowStatus(e))+' · '+esc(fmt(day,{day:'numeric',month:'long'}))+'</div><h2>'+esc(title(e))+'</h2><p>'+esc(e?.kind==='continuation'?'Продолжение той же темы · часть '+e.part+' из '+e.parts:e?.kind==='lesson'?'Новая тема · часть '+e.part+' из '+e.parts:e?.kind==='review'?'День закрепления':title(e))+'</p><div class="actions">'+btn(action,'startScheduledLesson()','primary')+btn('Мой курс','go(8)')+'</div><div class="meta">'+(e?.minutes||0)+' мин планового времени</div></div></section>';
  }
  lessonHero=function(){return route()?card(row(day)):old.lessonHero()};
  extended=function(){
   if(!route()||page!==1)return old.extended();
   const p=route(),month=calendarMonth.slice(0,7),visible=p.entries.filter(e=>e.date.slice(0,7)===month),months=[...new Set(p.entries.map(e=>e.date.slice(0,7)))],index=months.indexOf(month);
   const nav='<div class="actions">'+btn('Предыдущий месяц','SpeakBasePersonalCourse.month(-1)')+btn('Следующий месяц','SpeakBasePersonalCourse.month(1)')+'</div>';
   const days='<div class="week calendar-grid">'+visible.map(e=>'<button type="button" class="day calendar-day '+(e.date===day?'active ':'')+(e.date===today?'is-today':'')+'" aria-pressed="'+(e.date===day)+'" aria-label="'+esc(e.date+' — '+rowStatus(e))+'" onclick="pick(\''+e.date+'\')">'+Number(e.date.slice(-2))+'</button>').join('')+'</div>';
   return intro('План занятий','Личный маршрут от '+p.settings.startDate)+section('Календарь · '+esc(month),nav+days)+card(row(day))+section('Объём программы','<p>'+p.summary.scheduledTopics+' / '+p.summary.targetTopics+' тем запланировано. '+p.summary.remainingTopics+' не помещается до цели.</p><p class="note">Завершёнными считаются только реально пройденные темы.</p>');
  };
  function month(delta){const p=route();if(!p)return;const months=[...new Set(p.entries.map(e=>e.date.slice(0,7)))],i=months.indexOf(calendarMonth.slice(0,7)),next=months[i+delta];if(next){calendarMonth=next+'-01';render()}}
  // Saved lessons keep their original anchor even when opened on a later
  // continuation date. Existing engine owns grading, draft and archival.
  window.SpeakBasePersonalCourse={initialize:initialState,row,anchor,saved,report,month};
  if(route()){const p=route();today=window.SpeakBaseOnboarding.dayInZone(p.settings.timezone,now());day=row(today)?today:p.entries[0].date;calendarMonth=day.slice(0,7)+'-01';render()}
 }
 window.installSpeakBasePersonalCourse=install;
})();
