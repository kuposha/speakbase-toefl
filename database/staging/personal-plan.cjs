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
 // Replan only the tail, keeping a contiguous immutable prefix through
 // today and through the latest protected future date. Existing scheduled
 // allocations are not evidence of mastery; actual progress lives elsewhere.
 function revise(previous,nextSettings,ids,{today,protectedDates=[]}){
  const current=date(today);
  if(previous.version!==VERSION||!Array.isArray(previous.entries)||!previous.entries.length)throw Error('Unknown plan version');
  const {start,exam,topics}=validate(nextSettings,ids);
  for(const key of ['startDate','level','targetLevel','goal','timezone'])if(previous.settings[key]!==nextSettings[key])throw Error('Changing '+key+' requires a separate route migration');
  const old=previous.entries,oldByDate=new Map(old.map(e=>[e.date,e]));
  if(old.some((e,i)=>date(e.date)!==start+i*DAY||e.id!==VERSION+':'+e.date))throw Error('Invalid previous schedule');
  let cut=current;
  for(const k of protectedDates){const t=date(k);if(t>=start&&!oldByDate.has(k))throw Error('Protected date outside schedule: '+k);cut=Math.max(cut,t)}
  if(cut<start)return schedule(nextSettings,ids);
  const prefix=old.filter(e=>date(e.date)<=cut);
  if(exam!==null&&date(nextSettings.examDate)<=cut+2*DAY&&nextSettings.examDate!==previous.settings.examDate)throw Error('New exam date conflicts with protected days');
  if(nextSettings.examDate!==previous.settings.examDate&&prefix.some(e=>['readiness','exam','after_exam'].includes(e.kind)))throw Error('Previous exam phase is protected');
  if(JSON.stringify(previous.settings)===JSON.stringify(nextSettings))return previous;
  let topic=0,part=0,spent=0,reviewDue=false,reviewIndex=0,studyNumber=0;
  for(const e of prefix){
   if(e.studyNumber)studyNumber=Math.max(studyNumber,e.studyNumber);
   if(e.kind==='review'){reviewDue=false;reviewIndex++}
   if(e.kind!=='lesson'&&e.kind!=='continuation')continue;
   if(e.grammarId!==topics[topic])throw Error('Prior topic sequence cannot be safely revised');
   spent+=e.minutes;part++;
   if(e.part===e.parts){topic++;spent=0;part=0;reviewDue=topic%5===0&&topic<topics.length}
  }
  const remaining=Math.max(0,topics.length-topic),parts=Math.ceil(90/nextSettings.minutes);
  const tailStart=prefix.length?date(prefix.at(-1).date)+DAY:start;
  // If all calendar dates have elapsed, preserve them and append from the
  // next future day, not from yesterday.
  const effective=Math.max(tailStart,current+DAY);
  const needed=Math.ceil((remaining*parts+Math.ceil(remaining/5))/nextSettings.days)*7+7;
  const end=exam===null?Math.max(start+403*DAY,date(old.at(-1).date),effective+needed*DAY):Math.max(start+403*DAY,exam,date(prefix.at(-1)?.date||nextSettings.startDate));
  if((end-start)/DAY>1834)throw Error('Revised plan horizon too long');
  const entries=prefix.slice();
  const row=(t,kind,fields={})=>({id:VERSION+':'+iso(t),date:iso(t),kind,minutes:0,...fields});
  for(let t=tailStart;t<=end;t+=DAY){
   if(t<effective){entries.push(row(t,'rest'));continue}
   if(exam!==null&&t>=exam-2*DAY){
    if(t===exam-2*DAY)entries.push(row(t,'readiness',{minutes:nextSettings.minutes}));
    else if(t===exam-DAY)entries.push(row(t,'rest'));
    else if(t===exam)entries.push(row(t,'exam'));
    else entries.push(row(t,'after_exam'));
    continue;
   }
   if(!studySlot(Math.round((t-effective)/DAY),nextSettings.days)){entries.push(row(t,'rest'));continue}
   studyNumber++;
   if(reviewDue||topic>=topics.length){
    const covered=topics.slice(0,topic),grammarId=covered.length?covered[reviewIndex++%covered.length]:topics[0];
    entries.push(row(t,'review',{grammarId,minutes:nextSettings.minutes,studyNumber}));reviewDue=false;continue;
   }
   const grammarId=topics[topic];
   // The old topic's elapsed budget is retained; the final future part has
   // the new duration, and past rows keep their original part metadata.
   const futureParts=Math.max(1,Math.ceil(Math.max(0,90-spent)/nextSettings.minutes)),plannedParts=part+futureParts;
   entries.push(row(t,part===0?'lesson':'continuation',{grammarId,part:part+1,parts:plannedParts,minutes:nextSettings.minutes,studyNumber}));
   part++;spent+=nextSettings.minutes;
   if(part>=plannedParts){topic++;part=0;spent=0;if(topic%5===0&&topic<topics.length)reviewDue=true}
  }
  return {version:VERSION,settings:{...nextSettings},entries,summary:{calendarDays:entries.length,studyDays:entries.filter(e=>e.minutes>0).length,minutes:entries.reduce((n,e)=>n+e.minutes,0),targetTopics:topics.length,scheduledTopics:topic,remainingTopics:topics.length-topic,estimatedMinutesPerTopic:90,firstTopic:topics[0],lastTopic:topics.at(-1),completeSchedule:topic===topics.length}};
 }
 return {VERSION,catalog,schedule,revise,studySlot};
});
