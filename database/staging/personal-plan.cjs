'use strict';
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SpeakBasePersonalPlan=api})(typeof globalThis==='object'?globalThis:this,function(){
 const VERSION='personal-plan-1',DAY=86400000,levels=['A1','A2','B1','B2','C1'],expected=[19,18,22,21,14];
 function date(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))throw Error('Invalid date');const t=Date.parse(value+'T00:00:00Z');if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==value)throw Error('Invalid date');return t}
 function iso(t){return new Date(t).toISOString().slice(0,10)}
 function catalog(ids){
  if(!Array.isArray(ids)||ids.length!==94||new Set(ids).size!==94)throw Error('Expected canonical 94-topic curriculum');
  const required=levels.flatMap((l,i)=>Array.from({length:expected[i]},(_,n)=>l+'-'+String(n+1).padStart(2,'0')));
  if(ids.some((id,i)=>id!==required[i]))throw Error('Canonical lesson order changed; a new plan version is required');
  return ids.slice();
 }
 function validate(s,ids){
  const all=catalog(ids),start=date(s.startDate),li=levels.indexOf(s.level),ti=levels.indexOf(s.targetLevel);
  if(s.version!==1||li<0||ti<li||![15,30,45,60,90,120].includes(s.minutes)||![3,4,5,6,7].includes(s.days)||!['exam','general','study','work'].includes(s.goal))throw Error('Invalid initial setup');
  const exam=s.goal==='exam'?date(s.examDate):null;
  if(exam!==null&&(exam<=start||exam-start>DAY*1827))throw Error('Choose an exam date within five years of starting.');
  const topics=all.filter(id=>levels.indexOf(id.slice(0,2))>=li&&levels.indexOf(id.slice(0,2))<=ti);
  return {start,exam,topics};
 }
 // Anchor study weekdays to the selected start date. Evenly spaced slots
 // avoid concentrating a 3-day schedule at the start of each week.
 function studySlot(offset,days){const weekday=((offset%7)+7)%7;return Array.from({length:days},(_,i)=>Math.floor(i*7/days)).includes(weekday)}
 function schedule(s,ids){
  const {start,exam,topics}=validate(s,ids);
  // 90 minutes is an explicitly provisional scheduling estimate, not a
  // guarantee of completion. Short sessions reserve continuation slots.
  const parts=Math.ceil(90/s.minutes),required=topics.length*parts+Math.floor((topics.length-1)/5);
  const minimum=Math.ceil(required/s.days)*7+7;
  const horizon=exam===null?Math.max(404,minimum):Math.max(404,Math.round((exam-start)/DAY)+1);
  if(horizon>1835)throw Error('Plan horizon too long');
  let topic=0,part=0,reviewDue=false,reviewIndex=0,studyNumber=0,firstCoverage=0;
  const entries=[];
  const row=(t,kind,fields={})=>({id:VERSION+':'+iso(t),date:iso(t),kind,minutes:0,...fields});
  for(let offset=0;offset<horizon;offset++){
   const t=start+offset*DAY;
   if(exam!==null&&t>=exam-2*DAY){
    if(t===exam-2*DAY)entries.push(row(t,'readiness',{minutes:s.minutes}));
    else if(t===exam-DAY)entries.push(row(t,'rest'));
    else if(t===exam)entries.push(row(t,'exam'));
    else entries.push(row(t,'after_exam'));
    continue;
   }
   if(!studySlot(offset,s.days)){entries.push(row(t,'rest'));continue}
   studyNumber++;
   if(reviewDue||topic>=topics.length){
    const covered=topics.slice(0,topic),grammarId=covered.length?covered[reviewIndex++%covered.length]:topics[0];
    entries.push(row(t,'review',{grammarId,minutes:s.minutes,studyNumber}));reviewDue=false;continue;
   }
   const grammarId=topics[topic];
   entries.push(row(t,part===0?'lesson':'continuation',{grammarId,part:part+1,parts,minutes:s.minutes,studyNumber}));
   if(++part===parts){topic++;part=0;firstCoverage=topic;if(topic%5===0&&topic<topics.length)reviewDue=true}
  }
  return {version:VERSION,settings:{...s},entries,summary:{calendarDays:horizon,studyDays:entries.filter(e=>e.minutes>0).length,minutes:entries.reduce((n,e)=>n+e.minutes,0),targetTopics:topics.length,scheduledTopics:firstCoverage,remainingTopics:topics.length-firstCoverage,estimatedMinutesPerTopic:90,firstTopic:topics[0],lastTopic:topics.at(-1),completeSchedule:firstCoverage===topics.length}};
 }
 // Do not change any elapsed date or any date that has recorded activity.
 // A revised plan must be generated from the same start/level/target and
 // contain the exact same historical rows; otherwise require explicit
 // conflict resolution rather than replacing an in-progress lesson.
 function revise(previous,nextSettings,ids,{today,protectedDates=[]}){
  date(today);if(previous.version!==VERSION)throw Error('Unknown plan version');
  for(const key of ['startDate','level','targetLevel','goal','timezone'])if(previous.settings[key]!==nextSettings[key])throw Error('Changing '+key+' requires a separate route migration');
  const next=schedule(nextSettings,ids),protect=new Set(protectedDates),map=new Map(next.entries.map(e=>[e.date,e]));
  for(const old of previous.entries){
   if(old.date<=today||protect.has(old.date)){
    const n=map.get(old.date);
    if(!n||JSON.stringify(n)!==JSON.stringify(old))throw Error('Revision would alter a protected date: '+old.date);
   }
  }
  return next;
 }
 return {VERSION,catalog,schedule,revise,studySlot};
});
