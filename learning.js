/* Personalised feedback, self-review and adaptive revision. All ratings are learner self-assessments, not ETS scores. */
const reviewLevels = ['Нужно поработать','Частично получается','Уверенно'];
function reviewRubric(item,skill){
  if(item?.topicProduction&&Array.isArray(item.rubric)&&item.rubric.length===5)return item.rubric;
  const type=[item?.type,item?.title,item?.topic,item?.ask].filter(Boolean).join(' ').toLowerCase();
  if(skill===2){
    if(type.includes('email')||/email|письм/.test(type))return [
      'Выполнены все пункты задания','Цель письма и организация','Тон и формат обращения','Грамматика и точность форм','Точность и разнообразие словаря'
    ];
    return ['Ответ по теме и позиция','Аргументация и конкретный пример','Связность и логика','Грамматика и точность форм','Точность и разнообразие словаря'];
  }
  if(item?.repeat||type.includes('listen and repeat')||type.includes('repeat what')){
    return ['Сохранены все слова и смысл','Точность окончаний и форм','Разборчивость речи','Ударение и ритм','Темп и плавность'];
  }
  return ['Прямой ответ на вопрос','Развитие мысли и пример','Связность и беглость','Грамматика и словарь','Произношение и разборчивость'];
}
function automaticReviewEligible(item,result){return !!result&&item?.answer==null&&!item?.tokens&&!item?.options&&!item?.opts&&!item?.exact&&result.correct!==true&&result.correct!==false&&(item?.skill===0||item?.skill===2||(item?.skill===4&&item.grammarId&&item.grammarItemId));}
// Keep the historic function name for compatibility with the AI adapter. The current UI does not ask the learner to grade themselves.
function selfReviewMarkup(source,record,key,item,result){
 if(!automaticReviewEligible(item,result))return '';
 return '<section class="self-review ai-only-review"><h4>AI-разбор ответа</h4><p class="note">Ответ сохранён. Пока нет надёжной AI-оценки, он не считается правильным или неправильным.</p><form class="self-review-form" data-source="'+esc(source)+'" data-record="'+esc(record)+'" data-key="'+esc(key||'')+'"></form></section>';
}
function selfReviewAverage(review){
  const values=Object.values(review?.criteria||{});
  return values.length===5&&values.every(value=>Number.isInteger(value)&&value>=0&&value<=2)?values.reduce((sum,value)=>sum+value,0)/5:null;
}
function validAiScore(result){const value=result?.aiReview?.practice_estimate;return result?.aiReview?.reliable!==false&&Number.isInteger(value)&&value>=0&&value<=5?value:null;}
// Historical attempts remain in the raw history. Only exact current grammar contracts feed active scoring and review.
function grammarQuestionCurrent(item){
 if(!item?.grammarId||!item.grammarItemId)return true;
 const config=window.GrammarLessonEngine?.config?.(item.grammarId)||window.grammarPilotLessons?.[item.grammarId];
 const current=config?.items?.find(x=>x.id===item.grammarItemId);
 if(!current||current.prompt!==item.ask)return false;
 if(current.open)return true;
 const sorted=x=>JSON.stringify([].concat(x||[]).slice().sort());
 return current.answer===item.model&&sorted(current.options)===sorted(item.opts??item.choices)&&sorted(current.accepted||[current.answer])===sorted(item.accepted||[item.model]);
}
// Convert closed exam positions to ordinary guided practice without changing the historical item.
function reviewPracticeItem(item){
 if(!item||!Number.isInteger(item.skill)||item.skill<0||item.skill>4||!item.ask||!grammarQuestionCurrent(item))return null;
 const {plan,index,planItemId,mock,retryOf,audioId,reviewKey,...base}=item;
 if(item.type&&item.answer!=null){
  const accepted=[].concat(item.acceptedAnswers||item.answer).filter(x=>typeof x==='string'&&x.trim());
  if(!accepted.length)return null;
  const choices=Array.isArray(item.options)?item.options.slice():null;
  return {skill:item.skill,topic:item.type,ask:item.ask+(Array.isArray(item.tokens)?'\nWords: '+item.tokens.join(' / '):''),source:item.source,model:accepted[0],accepted,opts:choices||undefined,exact:true,examReviewType:item.type,tip:item.why||'',level:'Повторение',min:4};
 }
 // Open exam items have different audio/AI contracts. Keep them in the exam review instead.
 if(item.type&&item.answer==null)return null;
 if(!item.model&&!item.opts&&!item.topicProduction&&!item.grammarItemId&&![0,2].includes(item.skill))return null;
 // Old lesson rows sometimes lack alternative keys. Only recover from the current
 // catalog when the exact prompt and original primary answer still match.
 if(item.grammarId&&item.grammarItemId&&!Array.isArray(item.accepted)){
  const cfg=window.GrammarLessonEngine?.config(item.grammarId)||window.grammarPilotLessons?.[item.grammarId];
  const current=cfg?.items?.find(x=>x.id===item.grammarItemId);
  if(current&&!current.open&&current.prompt===item.ask&&current.answer===item.model&&Array.isArray(current.accepted))base.accepted=current.accepted.slice();
 }
 return {...base,audioId:null,mock:false};
}
function learningQuestionKey(item){
 if(item?.grammarId&&item?.grammarItemId)return ['grammar',item.grammarId,item.grammarItemId].join('::');
 const q=reviewPracticeItem(item)||item||{};
 if(q.source||q.model||q.opts||q.topicTaskId||q.interviewQuestion){
  return 'task::'+JSON.stringify([q.skill,q.topicTaskId||'',q.examReviewType||'',q.ask||'',q.source||'',q.interviewQuestion||'',q.model||'',Array.isArray(q.opts)?q.opts.slice().sort():[],Array.isArray(q.accepted)?q.accepted.slice().sort():[]]);
 }
 return item?.reviewKey||[q.skill,String(q.topic||q.title||'').replace(/\s+·\s+\d+\/\d+$/,''),q.ask||''].join('::').toLowerCase();
}
function scheduledReviewEntries(){
 const unique=new Map();
 for(const [storedKey,entry] of Object.entries(db.reviewSchedule||{})){
  if(!entry||!Number.isFinite(entry.nextDue))continue;
  const question=reviewPracticeItem(entry.question);if(!question)continue;
  const key=learningQuestionKey(question),previous=unique.get(key);
  if(!previous||Number(entry.eventAt||0)>=Number(previous.eventAt||0))unique.set(key,{...entry,key,storedKey,question});
 }
 return [...unique.values()];
}
function dueLearningReviews(){return scheduledReviewEntries().filter(item=>item.nextDue<=Date.now()).sort((a,b)=>a.nextDue-b.nextDue)}
function updateReviewSchedule(item,result){
  if(!item||!result||!grammarQuestionCurrent(item))return;
  if(item.grammarId&&item.grammarItemId){const cfg=window.GrammarLessonEngine?.config(item.grammarId)||window.grammarPilotLessons?.[item.grammarId];const current=cfg?.items.find(x=>x.id===item.grammarItemId);if(!current||(current.open&&validAiScore(result)===null)||current.prompt!==item.ask)return;}
  const score=selfReviewAverage(result.selfReview),aiScore=validAiScore(result);
  const reviewScore=score!==null&&aiScore!==null?(score+aiScore/2.5)/2:score!==null?score:aiScore!==null?aiScore/2.5:null;
  const hasIssues=!!((result.issues||[]).length||(aiScore!==null&&(result.aiReview?.issues||[]).length));
  const wrong=result.correct===false||hasIssues||(reviewScore!==null&&reviewScore<1.4);
  if(typeof result.correct!=='boolean'&&reviewScore===null&&!hasIssues)return;
  db.reviewSchedule=db.reviewSchedule||{};
  const key=learningQuestionKey(item),matches=Object.entries(db.reviewSchedule).filter(([storedKey,entry])=>storedKey===key||entry?.question&&learningQuestionKey(entry.question)===key);
  const compatible=matches.filter(([,entry])=>grammarQuestionCurrent(entry?.question));
  const previous=compatible.sort((a,b)=>Number(b[1]?.eventAt||0)-Number(a[1]?.eventAt||0))[0]?.[1]||{repetitions:0,lapses:0,intervalDays:1};
  if(!result.reviewEvent){db.reviewClock=Math.max(Date.now(),(Number(db.reviewClock)||0)+1);result.reviewEvent={id:String(db.reviewClock)+'-'+Math.random().toString(36).slice(2),at:db.reviewClock};}
  const event=result.reviewEvent,same=previous.eventId===event.id;
  if(!same&&Number(previous.eventAt)>event.at)return;
  const base=same&&previous.eventBase?previous.eventBase:{repetitions:previous.repetitions||0,lapses:previous.lapses||0,intervalDays:previous.intervalDays||1};
  const interval=reviewScore!==null?(reviewScore<.8?1:reviewScore<1.4?3:7):wrong?1:Math.min(21,base.intervalDays*(base.repetitions?2:1));
  // Remove only aliases proven to refer to this exact question. Other legacy cards are retained.
  for(const [storedKey] of compatible)if(storedKey!==key)delete db.reviewSchedule[storedKey];
  db.reviewSchedule[key]={key,skill:item.skill,topic:item.topic||item.title||'Повторение',ask:item.ask||'',question:{...item,audioId:null},repetitions:wrong?0:base.repetitions+1,lapses:base.lapses+(wrong?1:0),intervalDays:interval,nextDue:event.at+interval*86400000,lastScore:score,lastAiScore:aiScore,lastCorrect:result.correct,updatedAt:new Date().toISOString(),eventId:event.id,eventAt:event.at,eventBase:base};
  persist();
}
window.recordGrammarReview=function(config,item,result){
  if(!config||!item||!result||result.open||typeof result.ok!=='boolean')return;
  updateReviewSchedule({skill:4,topic:config.title,ask:item.prompt,model:item.answer,opts:item.options,exact:true,accepted:item.accepted,tip:item.why,level:config.level,levelSource:'marked',grammarId:config.id,grammarItemId:item.id,min:4},{correct:result.ok});
};
function mirrorGrammarAnswer(saved){const q=saved&&saved.q;if(q?.grammarId&&q?.grammarItemId&&typeof saved.correct==='boolean'&&grammarQuestionCurrent(q))window.GrammarLessonEngine?.record?.(q.grammarId,q.grammarItemId,saved.a,saved.correct,'review',q.ask)}
// Unknown bank versions remain available in the raw history, never in scored analytics.
function historicalExamItem(attempt,section,pos){
 if(!attempt||attempt.incompleteVersion)return null;
 try{return examAttemptItems(attempt,section)[pos]||null}catch(error){if(error.code==='EXAM_BANK_UNAVAILABLE')return null;throw error}
}
// Closed library lesson answers already update reviewSchedule, but historically
// were absent from db.h. Read the latest verified schedule snapshot without
// manufacturing historical attempts or mutating the profile.
function grammarLessonEvidence(history=db.h||[]){
 const practice=new Map();
 for(const row of history){
  const q=row?.q;
  if(q?.skill!==4||!q.grammarId||!q.grammarItemId||typeof row.correct!=='boolean'||!grammarQuestionCurrent(q))continue;
  const key=learningQuestionKey(q);
  const eventAt=Number(row.reviewEvent?.at);
  const at=Number.isFinite(eventAt)&&eventAt>0?eventAt:Date.parse(row.day||'');
  const previous=practice.get(key);
  if(!previous||(!Number.isFinite(previous.at)&&Number.isFinite(at))||at>=previous.at)practice.set(key,{at,eventId:row.reviewEvent?.id,dated:!!row.reviewEvent?.at,day:row.day});
 }
 const rows=[];
 for(const entry of scheduledReviewEntries()){
  const q=entry.question,at=Number(entry.eventAt);
  if(q?.skill!==4||!q.grammarId||!q.grammarItemId||typeof entry.lastCorrect!=='boolean'||!Number.isFinite(at)||at<=0||at>8640000000000000)continue;
  const config=window.GrammarLessonEngine?.config?.(q.grammarId)||window.grammarPilotLessons?.[q.grammarId];
  const item=config?.items?.find(x=>x.id===q.grammarItemId);
  if(!item||item.open||item.prompt!==q.ask||item.answer!==q.model)continue;
  const options=x=>JSON.stringify([].concat(x||[]).slice().sort());
  if(options(item.options)!==options(q.opts)||options(item.accepted||[item.answer])!==options(q.accepted||[q.model]))continue;
  const previous=practice.get(entry.key),date=new Date(at).toISOString().slice(0,10);
  // Same event = a practice/daily answer already counted. For legacy history
  // with day-only timestamps, same-day ordering is unknowable: omit rather
  // than risk double counting or overriding that answer.
  if(previous&&(previous.eventId&&previous.eventId===entry.eventId||!Number.isFinite(previous.at)||previous.dated&&previous.at>=at||!previous.dated&&date<=String(previous.day||'')))continue;
  rows.push({source:'grammar-lesson',record:entry.key,skill:4,item:q,result:{correct:entry.lastCorrect,issues:[],reviewEvent:{id:entry.eventId,at}},date,at});
 }
 return rows;
}
function learningRecords(){
 const practice=(db.h||[]).map((item,index)=>({source:'practice',record:index,skill:item.q?.skill,item:item.q||{},result:item,date:item.day||'',at:Number(item.reviewEvent?.at)||0})).filter(row=>grammarQuestionCurrent(row.item));
 const sectionSkills=[3,1,2,0],catalogCache=new Map();
 const exams=(db.examStudio?.history||[]).flatMap((attempt,attemptIndex)=>{
  if(attempt.incompleteVersion)return [];
  const banks=new Map();
  return Object.entries(attempt.answers||{}).flatMap(([key,result])=>{
   if(!/^([0-3])-\d+$/.test(key)||!result)return [];
   const [section,pos]=key.split('-').map(Number),skill=sectionSkills[section];
   if(!banks.has(section)){
    const cacheKey=Number.isInteger(attempt.form)?JSON.stringify([attempt.bankVersion??null,attempt.form,section,attempt.runnerVersion===32?attempt.adaptiveRoutes?.[section]||'router-only':null]):null;
    if(cacheKey!==null&&catalogCache.has(cacheKey))banks.set(section,catalogCache.get(cacheKey));
    else{try{banks.set(section,examAttemptItems(attempt,section));}catch(error){if(error.code!=='EXAM_BANK_UNAVAILABLE')throw error;banks.set(section,[]);}
      if(cacheKey!==null)catalogCache.set(cacheKey,banks.get(section));}
   }
   const item=banks.get(section)?.[pos];if(!item)return [];
   return [{source:'exam',record:attemptIndex,key,skill,item:{...item,skill},result,date:attempt.date||''}];
  });
 });
 return [...practice,...exams,...grammarLessonEvidence()].filter(row=>Number.isInteger(row.skill)&&row.skill>=0&&row.skill<5).sort((a,b)=>String(a.date).localeCompare(String(b.date))||(a.at||0)-(b.at||0));
}
function mistakeQuestionKey(q){
 // The same generic Listening/Reading prompt can refer to completely different texts.
 return JSON.stringify([q.skill,q.grammarId||'',q.grammarItemId||'',q.topicTaskId||'',q.ask||'',q.source||'',q.interviewQuestion||'',q.model||'',q.opts?[...q.opts].sort():[]]);
}
function answerNeedsReview(result){
 const self=selfReviewAverage(result.selfReview),ai=validAiScore(result);
 return result.correct===false||!!result.issues?.length||(self!==null&&self<1.4)||(ai!==null&&(ai<3||!!result.aiReview?.issues?.length));
}
function activePracticeMistakes(history=db.h||[]){
 const entries=new Map();
 history.forEach((result,index)=>{
  if(!result?.q?.ask||!grammarQuestionCurrent(result.q))return;
  const key=mistakeQuestionKey(result.q);
  if(answerNeedsReview(result)){
   const previous=entries.get(key);entries.set(key,{result,index,count:(previous?.count||0)+1});
  }else if(result.correct===true)entries.delete(key);
  // Unrated free answers are not evidence that an earlier error was fixed.
 });
 return [...entries.values()].sort((a,b)=>b.index-a.index);
}
function mistakeRows(){
 const entries=activePracticeMistakes();
 return entries.map(({result,index,count})=>'<div class="task"><span>'+tile(result.q.skill)+'</span><span><b>'+esc(result.q.ask)+'</b><small>'+esc(result.q.topic||skills[result.q.skill])+' · '+count+' неудачных попыток с последнего исправления</small></span><div>'+btn('Разбор','review('+index+')')+btn('Повторить','retry('+index+')')+'</div></div>').join('')||'<p class="empty">Нет ошибок, ожидающих исправления. Все попытки остаются в истории.</p>';
}
// Recommendations use the latest assessed answer to each distinct question, not repeat volume.
function learningEvidenceKey(row){return row.item?.ask?learningQuestionKey(row.item):null;}
function recentDistinctEvidence(rows,scoreOf,limit=30){
 const seen=new Set(),values=[];
 for(let i=rows.length-1;i>=0&&values.length<limit;i--){
  const row=rows[i],score=scoreOf(row.result);if(score===null)continue;
  const key=learningEvidenceKey(row);if(key===null||seen.has(key))continue;
  seen.add(key);values.push({row,score,key});
 }
 return values;
}
function learningTopicKey(item){
 if(/^[ABC][12]-\d{2}$/.test(String(item?.grammarId||'')))return 'grammar:'+item.grammarId;
 const type=item?.examReviewType||item?.type;
 return Number.isInteger(item?.skill)&&typeof type==='string'&&/^[A-Za-z][A-Za-z ]{2,55}$/.test(type)?'exam:'+item.skill+':'+type:null;
}
function learningTopicEvidence(records){
 const groups=new Map();
 for(const row of records){const key=learningTopicKey(row.item);if(!key||typeof row.result.correct!=='boolean')continue;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row);}
 return [...groups].map(([key,rows])=>{
  const sample=recentDistinctEvidence(rows,r=>typeof r.correct==='boolean'?Number(r.correct):null),count=sample.length,wrong=sample.filter(x=>x.score===0).length;
  const latest=rows.at(-1).item,grammarId=key.startsWith('grammar:')?key.slice(8):null;
  const label=grammarId?(window.GrammarLessonEngine?.config?.(grammarId)?.title||window.grammarPilotLessons?.[grammarId]?.title||grammarId):latest.examReviewType||latest.type;
  return {key,label,grammarId,count,wrong,accuracy:count?(count-wrong)/count:null};
 }).filter(x=>x.count>=3&&x.wrong>=2&&x.accuracy<.7).sort((a,b)=>a.accuracy-b.accuracy||b.wrong-a.wrong||a.key.localeCompare(b.key));
}
function learningPriorityEvidence(rows){
 const modes=[['по ключам',r=>typeof r.correct==='boolean'?Number(r.correct):null,3],['AI',r=>{const x=validAiScore(r);return x===null?null:x/5},3],['исторические самооценки',r=>{const x=selfReviewAverage(r.selfReview);return x===null?null:x/2},2]];
 return modes.map(([basis,score,min])=>{const sample=recentDistinctEvidence(rows,score);return {basis,count:sample.length,score:sample.length?sample.reduce((sum,x)=>sum+x.score,0)/sample.length:null,min};}).filter(x=>x.count>=x.min&&x.score<.7).sort((a,b)=>a.score-b.score)[0]||null;
}
function learningInsights(){
  const labels=['Speaking','Listening','Writing','Reading','Grammar'];
  const records=learningRecords();
  const skills=labels.map((label,skill)=>{
    const rows=records.filter(row=>row.skill===skill);
    const objective=rows.filter(row=>row.result.correct===true||row.result.correct===false);
    const reviews=rows.map(row=>selfReviewAverage(row.result.selfReview)).filter(value=>value!==null);
    const accuracy=objective.length?objective.filter(row=>row.result.correct===true).length/objective.length:null;
    const selfScore=reviews.length?reviews.reduce((sum,value)=>sum+value,0)/reviews.length:null;
    const aiScores=rows.map(row=>validAiScore(row.result)).filter(value=>value!==null);
    const aiAverage=aiScores.length?aiScores.reduce((sum,value)=>sum+value,0)/aiScores.length:null;
    // Compare like with like; unanswered/unrated items and mixed measures cannot create a trend.
    const historyObjective=objective.filter(row=>row.source!=='grammar-lesson');
    const comparable=historyObjective.length>=10?historyObjective.map(row=>Number(row.result.correct)):aiScores.length>=10?aiScores.map(x=>x/5):reviews.length>=10?reviews.map(x=>x/2):[];
    const mean=group=>group.reduce((sum,value)=>sum+value,0)/group.length;
    const current=comparable.length>=10?mean(comparable.slice(-5)):null,before=comparable.length>=10?mean(comparable.slice(-10,-5)):null;
    const trendBasis=historyObjective.length>=10?'по ключам':aiScores.length>=10?'AI':reviews.length>=10?'исторические самооценки':null;
    return {skill,label,count:rows.length,lessonEvidenceCount:rows.filter(row=>row.source==='grammar-lesson').length,objectiveCount:objective.length,selfReviewCount:reviews.length,aiReviewCount:aiScores.length,accuracy,selfScore,aiAverage,priorityEvidence:learningPriorityEvidence(rows),trendBasis,trend:current!==null&&before!==null?Math.round((current-before)*100):null,rows};
  });
  const weak=skills.filter(row=>row.priorityEvidence).sort((a,b)=>a.priorityEvidence.score-b.priorityEvidence.score);
  const activeMistakes=new Set(activePracticeMistakes().map(entry=>entry.index));
  const examMistakes=new Map(),schedule=new Map(scheduledReviewEntries().map(entry=>[entry.key,entry]));
  for(const row of records.filter(row=>row.source==='exam')){
    const q=reviewPracticeItem(row.item);if(!q)continue;
    const key=learningQuestionKey(q);
    if(row.result.correct===false)examMistakes.set(key,row);
    else if(row.result.correct===true)examMistakes.delete(key);
  }
  for(const [key,row] of examMistakes){
    const reviewed=schedule.get(key),attempt=db.examStudio?.history?.[row.record];
    const finished=Date.parse(attempt?.finishedAt||'');
    if(reviewed?.lastCorrect===true&&Number.isFinite(finished)&&Number(reviewed.eventAt)>finished)examMistakes.delete(key);
  }
  const activeExamRows=new Set(examMistakes.values());
  const lessonEvidence=new Map(records.filter(row=>row.source==='grammar-lesson').map(row=>[learningQuestionKey(row.item),row]));
  const isActive=row=>row.source==='practice'?activeMistakes.has(row.record)&&!(row.skill===4&&lessonEvidence.has(learningQuestionKey(row.item))):row.source==='grammar-lesson'?row.result.correct===false:activeExamRows.has(row);
  const recentErrors=records.filter(isActive).slice(-30);
  const topics=[...new Set(recentErrors.map(row=>row.item.topic||row.item.title).filter(Boolean))].slice(-4).reverse();
  const issueCounts=new Map();records.slice(-30).forEach(row=>{const labels=[...(row.result.issues||[]).map(issue=>String(issue).split(' → ')[0].split(' — ')[0].trim()),...(validAiScore(row.result)!==null?(row.result.aiReview?.issues||[]):[]).map(issue=>String(issue.issue||issue.quote||'').trim())];labels.forEach(label=>{if(label)issueCounts.set(label,(issueCounts.get(label)||0)+1)})});
  const commonIssues=[...issueCounts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,3);
  const openExamPending=records.filter(row=>row.source==='exam'&&row.result.correct==null&&validAiScore(row.result)===null);
  return {skills,weak,recentErrors,topics,commonIssues,records,topicEvidence:learningTopicEvidence(records),examMistakeCount:examMistakes.size,openExamPending,activeErrorRows:records.filter(isActive)};
}
// Fresh adaptive practice: separate from due reviews and immutable exam attempts.
function adaptivePracticeEvidence(topicKey,records=learningRecords()){
 const rows=records.filter(row=>learningTopicKey(row.item)===topicKey&&(!topicKey.startsWith('grammar:')||row.skill===4));
 const sample=recentDistinctEvidence(rows,r=>typeof r.correct==='boolean'?Number(r.correct):null,10);
 const count=sample.length,score=count?sample.reduce((n,x)=>n+x.score,0)/count:null;
 return {count,score,band:count<3?'mixed':score<.5?'foundation':score>=.8?'challenge':'mixed'};
}
function adaptivePracticeCandidates(topicKey){
 const grammar=/^grammar:([ABC][12]-\d{2})$/.exec(topicKey);
 if(grammar){
  const id=grammar[1],config=window.GrammarLessonEngine?.config?.(id)||window.grammarPilotLessons?.[id];
  return (config?.items||[]).filter(x=>!x.open&&typeof x.answer==='string').map(x=>({skill:4,grammarId:id,grammarItemId:x.id,topic:config.title||id,ask:x.prompt,source:x.source||'',model:x.answer,opts:x.options,accepted:x.accepted,exact:true,tip:x.why||'',level:config.level||id.split('-')[0],levelSource:'marked',adaptiveLoad:({D:0,G:1,I:2,E:3}[String(x.id||'').charAt(0)]??1)*100+(String(x.prompt).split(/\s+/).length)}));
 }
 const exam=/^exam:([123]):([A-Za-z][A-Za-z ]{2,55})$/.exec(topicKey);
 if(!exam||typeof examItems!=='function')return [];
 const skill=Number(exam[1]),section={1:1,2:2,3:0}[skill],type=exam[2],items=[];
 for(let form=0;form<24;form++)for(const raw of examItems(form,section)){
  if(raw.type!==type||raw.answer==null)continue;
  const item=reviewPracticeItem({...raw,skill});if(!item)continue;
  // Lexical load is only an editorial selection proxy within a task type.
  const text=String(raw.source||'')+' '+String(raw.ask||'');
  const words=text.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g)||[];
  const load=words.length+4*words.filter(w=>w.length>=8).length+(raw.tokens?.length||0)*4+(/infer|imply|purpose|most likely|suggest/i.test(raw.ask)?10:0);
  items.push({...item,adaptiveLoad:load});
 }
 return items;
}
function adaptivePracticePlan(topicKey,records=learningRecords()){
 const evidence=adaptivePracticeEvidence(topicKey,records),seen=new Set(records.map(learningEvidenceKey).filter(Boolean));
 const seenSources=new Set(records.filter(r=>learningTopicKey(r.item)===topicKey&&r.item.source).map(r=>r.item.source));
 const unique=new Map();
 for(const q of adaptivePracticeCandidates(topicKey)){
  const key=learningQuestionKey(q);
  if(seen.has(key)||(!q.grammarId&&q.source&&seenSources.has(q.source))||unique.has(key))continue;
  unique.set(key,q);
 }
 const ranked=[...unique.values()].sort((a,b)=>a.adaptiveLoad-b.adaptiveLoad||learningQuestionKey(a).localeCompare(learningQuestionKey(b)));
 const size=ranked.length,items=[],sources=new Set();
 const middle=(size-1)/2;
 const mixed=ranked.map((q,i)=>({q,i})).sort((a,b)=>Math.abs(a.i-middle)-Math.abs(b.i-middle)||a.i-b.i).map(x=>x.q);
 const order=evidence.band==='foundation'?ranked:evidence.band==='challenge'?ranked.slice().reverse():mixed;
 for(const q of order){
  const source=q.grammarId?'':q.source;
  if(source&&sources.has(source))continue;
  if(source)sources.add(source);
  items.push(q);if(items.length===5)break;
 }
 return {topicKey,evidence,available:size,items};
}
function adaptivePracticeLabel(band){return band==='foundation'?'базовая нагрузка':band==='challenge'?'повышенная нагрузка':'смешанная нагрузка'}
function startAdaptiveTopic(topicKey){
 if(db.draft){if(typeof offerNewPractice==='function')return offerNewPractice(()=>startAdaptiveTopic(topicKey));return modal('<h2>Есть незавершённая тренировка</h2>'+btn('Продолжить','resume()','primary'))}
 if(db.examStudio?.active||(typeof courseState==='function'&&courseState().session))return modal('<h2>Сначала заверши текущее занятие</h2><p>Новые задания не заменяют незавершённый урок или пробник.</p>');
 const plan=adaptivePracticePlan(topicKey),e=plan.evidence;
 if(!plan.items.length)return modal('<h2>Новых заданий по этой теме нет</h2><p>Уже встречавшиеся вопросы не подставляются под видом новых. Можно повторить ошибки или выбрать другую тему.</p>'+btn('Повторить ошибки','startLearningReview('+esc(JSON.stringify(topicKey))+')','primary'));
 const items=plan.items.map((q,i)=>({...q,topic:(q.topic||'Целевая практика')+' · '+(i+1)+'/'+plan.items.length,min:4,adaptivePractice:true,adaptiveBand:e.band}));
 db.draft={id:crypto.randomUUID(),multi:true,items,index:0,answers:[],q:items[0],answer:'',listened:false,end:Date.now()+25*60000,adaptivePractice:{topicKey,band:e.band,evidenceCount:e.count,evidenceScore:e.score}};
 persist();
 modal('<h2>Новые задания по теме</h2><p>'+esc(adaptivePracticeLabel(e.band))+' · '+items.length+' новых заданий'+(e.count>=3?' · '+Math.round(e.score*100)+'% верных среди '+e.count+' разных заданий':' · пока мало данных для изменения сложности')+'.</p><p class="note">Нагрузка определяется учебными признаками текста и структуры, не шкалой CEFR/ETS. Для Listening используется учебное озвучивание браузером. Старые ошибки доступны отдельно.</p>'+btn('Начать тренировку','resume()','primary'));
}
function startLearningReview(topicKey=null){
  if(db.draft){if(typeof offerNewPractice==='function')return offerNewPractice(()=>startLearningReview(topicKey));modal('<h2>Есть незавершённая тренировка</h2><p>Продолжи её, чтобы не потерять ответ.</p>'+btn('Продолжить','resume()','primary'));return;}
  if(db.examStudio?.active||(typeof courseState==='function'&&courseState().session)){modal('<h2>Сначала заверши текущее занятие</h2><p>Повторение станет доступно после завершения урока или пробника.</p>');return;}
  const insights=learningInsights();
  const rows=(topicKey?insights.activeErrorRows.filter(row=>learningTopicKey(row.item)===topicKey):insights.recentErrors).slice().reverse();
  const due=dueLearningReviews().filter(entry=>!topicKey||learningTopicKey(entry.question)===topicKey);
  let items=due.slice(0,5).map(entry=>({...entry.question,reviewKey:entry.key,skill:entry.skill,topic:entry.topic,min:4,level:'Повторение',levelSource:'review',audioId:null,drill:true}));
  if(items.length<5){const used=new Set(items.map(item=>item.reviewKey));items=items.concat(rows.map(row=>reviewPracticeItem(row.item)).filter(item=>item&&(item.model||item.opts)).filter(item=>{const key=learningQuestionKey(item);if(used.has(key))return false;used.add(key);return true;}).map(item=>({...item,reviewKey:learningQuestionKey(item),topic:item.topic||item.title||'Повторение слабого места',min:4,level:item.level||'Повторение',levelSource:'review',audioId:null,drill:true})).slice(0,5-items.length));}
  if(items.length<3&&!topicKey){
    const skill=insights.weak[0]?.skill??(insights.skills.filter(row=>row.count).sort((a,b)=>a.count-b.count)[0]?.skill??0);
    const bankName={0:'Speaking',1:'Listening',2:'Writing',3:'Reading'}[skill];
    const bank=skill===4?[]:(practiceBooks?.[bankName]||[]);
    const recent=new Set(rows.filter(row=>row.skill===skill).map(row=>row.item.ask));
    const extras=bank.filter(item=>!recent.has(item.ask)).slice(0,5-items.length).map(item=>({...item,skill,topic:item.title||'Целевая практика',min:4,level:item.level||'Повторение',levelSource:'review',drill:true}));
    items=items.concat(extras);
    if(skill===4&&!items.length){
      const entry=grammarPractice.flatMap((bank,unit)=>bank.map(([ask,answer,wrong])=>({ask,model:answer,opts:[answer,wrong],skill:4,topic:units[unit][0],level:'Повторение',min:4,tip:grammarNotes[unit]}))).slice(0,5);
      items=entry;
    }
  }
  if(!items.length){modal('<h2>Пока нет материала для повтора</h2><p>Сначала выполни несколько упражнений. После ответов Speakbase сможет выделить слабые темы.</p>');return}
  items=items.slice(0,5).map((item,index)=>({...item,topic:(item.topic||item.title||'Повторение')+' · '+(index+1)+'/'+Math.min(5,items.length)}));
  db.draft={multi:true,items,index:0,answers:[],q:items[0],answer:'',listened:false,end:Date.now()+25*60000,reviewMode:true};
  persist();resume();
}
function learningPlanMarkup(){
  const insights=learningInsights(),top=insights.weak[0],trends=insights.skills.filter(row=>row.trend!==null&&row.trend>0&&row.count>=10).sort((a,b)=>b.trend-a.trend);
  const lessonCount=insights.skills[4].lessonEvidenceCount;
  const lessonNote=lessonCount?'<p class="note">Дополнительно учтено '+lessonCount+' последних проверенных заданий из уроков грамматики. Это текущие результаты, а не восстановленная история всех попыток.</p>':'';
  const summary=insights.skills.map(row=>{
    const trend=row.trend===null?'':row.trend>0?' · рост +'+row.trend+' п.п. ('+row.trendBasis+')':row.trend<0?' · снижение '+row.trend+' п.п. ('+row.trendBasis+')':' · без изменений ('+row.trendBasis+')';
    const accuracy=row.objectiveCount>=3?Math.round(row.accuracy*100)+'% \u043f\u043e \u0437\u0430\u043a\u0440\u044b\u0442\u044b\u043c \u0437\u0430\u0434\u0430\u043d\u0438\u044f\u043c':row.objectiveCount?row.objectiveCount+' \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u043c\u044b\u0445 \u043e\u0442\u0432\u0435\u0442\u043e\u0432; \u043c\u0430\u043b\u043e \u0434\u0430\u043d\u043d\u044b\u0445':'';
    const self=row.selfReviewCount>=2?'\u0441\u0430\u043c\u043e\u043e\u0446\u0435\u043d\u043a\u0430 '+row.selfScore.toFixed(1)+'/2':row.selfReviewCount?'1 \u0441\u0430\u043c\u043e\u043e\u0446\u0435\u043d\u043a\u0430; \u043c\u0430\u043b\u043e \u0434\u0430\u043d\u043d\u044b\u0445':'';
    const ai=row.aiReviewCount>=3?'AI '+row.aiAverage.toFixed(1)+'/5':row.aiReviewCount?row.aiReviewCount+' AI-\u0440\u0430\u0437\u0431\u043e\u0440\u043e\u0432; \u043c\u0430\u043b\u043e \u0434\u0430\u043d\u043d\u044b\u0445':'';
    return '<div class="learning-skill"><span>'+row.label+'</span><small>'+([accuracy,self,ai].filter(Boolean).join(' · ')||row.count+' ответов')+trend+'</small></div>';
  }).join('');
  const recommendation=top?'<p><b>\u041f\u0440\u0438\u043e\u0440\u0438\u0442\u0435\u0442 \u0441\u0435\u0439\u0447\u0430\u0441: '+top.label+'.</b> '+(top.objectiveCount>=3?'\u0422\u043e\u0447\u043d\u043e\u0441\u0442\u044c \u0437\u0430\u043a\u0440\u044b\u0442\u044b\u0445 \u0437\u0430\u0434\u0430\u043d\u0438\u0439: '+Math.round(top.accuracy*100)+'%. ':'')+(top.selfReviewCount>=2?'\u0421\u0440\u0435\u0434\u043d\u044f\u044f \u0441\u0430\u043c\u043e\u043e\u0446\u0435\u043d\u043a\u0430: '+top.selfScore.toFixed(1)+'/2. ':'')+(top.aiReviewCount>=3?'\u0421\u0440\u0435\u0434\u043d\u044f\u044f AI-\u043e\u0446\u0435\u043d\u043a\u0430 \u043e\u0442\u043a\u0440\u044b\u0442\u044b\u0445 \u043e\u0442\u0432\u0435\u0442\u043e\u0432: '+top.aiAverage.toFixed(1)+'/5. ':'')+'\u041d\u0430\u0447\u043d\u0438 \u0441 \u043a\u043e\u0440\u043e\u0442\u043a\u043e\u0439 \u0446\u0435\u043b\u0435\u0432\u043e\u0439 \u0442\u0440\u0435\u043d\u0438\u0440\u043e\u0432\u043a\u0438.</p>':insights.records.length<5?'<p>\u041f\u043e\u043a\u0430 \u043c\u0430\u043b\u043e \u0434\u0430\u043d\u043d\u044b\u0445 \u0434\u043b\u044f \u043d\u0430\u0434\u0451\u0436\u043d\u043e\u0433\u043e \u0432\u044b\u0432\u043e\u0434\u0430. \u0412\u044b\u043f\u043e\u043b\u043d\u0438 \u0435\u0449\u0451 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0437\u0430\u0434\u0430\u043d\u0438\u0439 \u0432 \u0440\u0430\u0437\u043d\u044b\u0445 \u043d\u0430\u0432\u044b\u043a\u0430\u0445; \u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u0438 \u0441\u0442\u0430\u043d\u0443\u0442 \u0442\u043e\u0447\u043d\u0435\u0435.</p>':'<p>\u041f\u043e \u0442\u0435\u043a\u0443\u0449\u0438\u043c \u0434\u0430\u043d\u043d\u044b\u043c \u043d\u0435\u0442 \u0432\u044b\u0440\u0430\u0436\u0435\u043d\u043d\u043e\u0433\u043e \u0441\u043b\u0430\u0431\u043e\u0433\u043e \u043d\u0430\u0432\u044b\u043a\u0430. \u041f\u0440\u043e\u0434\u043e\u043b\u0436\u0430\u0439 \u0441\u043c\u0435\u0448\u0430\u043d\u043d\u0443\u044e \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0443 \u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0439 \u0434\u0438\u043d\u0430\u043c\u0438\u043a\u0443.</p>';
  const topics=insights.topics.length?'<p class="note">Темы, к которым стоит вернуться: '+insights.topics.map(esc).join(' · ')+'.</p>':'';
  const topicDetails=insights.topicEvidence.length?'<div class="study-topic-evidence"><h4>Темы с повторяющимися ошибками</h4><p class="note">Последние ответы на разные задания (до 30 на тему). Не оценка уровня CEFR.</p>'+insights.topicEvidence.slice(0,4).map(t=>'<div class="study-next-row"><div><b>'+esc(t.label)+'</b><p class="note">'+t.wrong+' ошибок из '+t.count+' разных проверенных заданий.</p></div>'+'<div class="actions">'+btn('Повторить тему','startLearningReview('+esc(JSON.stringify(t.key))+')')+btn('Новые задания','startAdaptiveTopic('+esc(JSON.stringify(t.key))+')')+'</div></div>').join('')+'</div>':'';
  const assessedTopics=[...new Set(insights.records.map(r=>learningTopicKey(r.item)).filter(Boolean))].map(key=>({key,...adaptivePracticeEvidence(key,insights.records)})).filter(t=>t.count>=3&&!insights.topicEvidence.some(x=>x.key===t.key)).sort((a,b)=>b.score-a.score).slice(0,3);
  const challenge=assessedTopics.length?'<div class="study-topic-evidence"><h4>Закрепление и новый уровень нагрузки</h4>'+assessedTopics.map(t=>'<div class="study-next-row"><div><b>'+esc(t.key.startsWith('grammar:')?t.key.slice(8):t.key.split(':').slice(2).join(':'))+'</b><p class="note">'+Math.round(t.score*100)+'% · '+t.count+' разных заданий · '+esc(adaptivePracticeLabel(t.band))+'</p></div>'+btn('Новые задания','startAdaptiveTopic('+esc(JSON.stringify(t.key))+')')+'</div>').join('')+'</div>':'';
  const due=dueLearningReviews().length;
  const dueNote=due?'<p><b>Пора повторить:</b> '+due+' заданий по твоему расписанию интервального повторения.</p>':'';
  const issueNote=insights.commonIssues.length?'<p class="note">Повторяющиеся ошибки: '+insights.commonIssues.map(([issue,count])=>esc(issue)+' ('+count+')').join(' · ')+'.</p>':'';
  const trendNote=trends.length?'<p class="note">Лучше всего растёт: '+trends[0].label+' ('+(trends[0].trend>0?'+':'')+trends[0].trend+' п.п., '+trends[0].trendBasis+', последние пять оценённых ответов против предыдущих пяти).</p>':'';
  return '<section class="learning-plan"><div class="head"><h3>Персональный план повторения</h3><span class="chip">по твоим ответам</span></div>'+recommendation+(top?'<p class="note">Основание приоритета: '+top.priorityEvidence.count+' разных заданий; '+Math.round(top.priorityEvidence.score*100)+'% ('+esc(top.priorityEvidence.basis)+'). Ниже — статистика сохранённых ответов и последних проверок уроков.</p>':'')+'<div class="learning-skills">'+summary+'</div>'+lessonNote+dueNote+topics+topicDetails+challenge+issueNote+trendNote+'<button class="primary" type="button" onclick="startLearningReview()">Повторить слабые места</button><button class="secondary" type="button" onclick="configureAI()">Настроить бесплатную AI-проверку</button><p class="note">Динамика учитывает закрытые ответы, исторические самооценки и доступные локальные AI-разборы; это учебная аналитика, не прогноз результата ETS.</p></section>';
}
const originalProgress=progress;
progress=function(){return originalProgress()+learningPlanMarkup()};
const originalSubmitAnswer=submitAnswer;
submitAnswer=function(answer){const before=db.h.length;originalSubmitAnswer(answer);const saved=db.h[before];if(saved){updateReviewSchedule(saved.q,saved);mirrorGrammarAnswer(saved);if(saved.correct===null&&(saved.q.grammarItemId||saved.q.topicProduction))window.startSavedGrammarReview?.(before)}};
const originalCheckLesson=checkLesson;
checkLesson=function(){const before=db.h.length;originalCheckLesson();const saved=db.h[before];if(saved)updateReviewSchedule(saved.q,saved)};
// Historical answers stay viewable, but do not launch obsolete questions as a fresh review.
if(typeof retry==='function'){
 const originalRetry=retry;
 retry=function(index){
  const item=db.h?.[index]?.q;
  if(item&&!grammarQuestionCurrent(item))return modal('<h2>Задание обновлено</h2><p>Старый ответ остаётся в истории. Открой актуальный урок грамматики, чтобы выполнить новую версию задания.</p>');
  return originalRetry(index);
 };
}
const originalPracticeReview=review;
review=function(index){
  originalPracticeReview(index);
  const row=db.h[index],item=row?.q;
  if(item&&!grammarQuestionCurrent(item)){
    if(typeof $==='function')$('#box')?.insertAdjacentHTML?.('beforeend','<p class="note">Историческая попытка: условие или ключ задания изменились. Эта оценка не используется для актуального повторения.</p>');
    return;
  }
  if(automaticReviewEligible(item,row)){
    $('#box')?.insertAdjacentHTML('beforeend',selfReviewMarkup('practice',index,'',item,row));
  }
};
const originalExamReview=examReview;
examReview=function(index){
  const attempt=examStudioState().history[index];if(!attempt||attempt.incompleteVersion)return originalExamReview(index);
  try{for(const section of attempt.sections)examAttemptItems(attempt,section)}catch(error){if(error.code!=='EXAM_BANK_UNAVAILABLE')throw error;return originalExamReview(index);}
  const results=Object.values(attempt.answers||{}),right=results.filter(item=>item.correct===true).length;
  const closed=attempt.sections.reduce((sum,section)=>sum+examAttemptItems(attempt,section).filter(item=>item.answer!=null).length,0);
  const total=attempt.sections.reduce((sum,section)=>sum+examAttemptItems(attempt,section).length,0);
  let html='<h2>'+esc(attempt.title)+'</h2><p>Ответов сохранено: '+results.length+' из '+total+'. Пропущено: '+(total-results.length)+'. Задания с ключом: '+right+' из '+closed+' верно. Это тренировочный результат, не балл ETS.</p><p class="note">Открытые ответы сохраняются и ожидают AI-разбора. Build a Sentence учитывает предусмотренные варианты; иной допустимый ответ может потребовать ручной проверки. Результаты помогают отслеживать динамику, но не являются официальной оценкой ETS.</p>'+examSummaryMarkup(attempt);
  attempt.sections.forEach(section=>{
    html+='<h3>'+examSections[section].name+'</h3>'+(examAdaptiveEnabled(attempt,section)?'<p class="note">'+esc(examAdaptiveLabel(attempt,section))+'</p>':'');
    if(section===3&&Object.keys(attempt.answers||{}).some(key=>key.startsWith('3-')))html+='<div class="row"><button class="btn" type="button" onclick="runExamSpeakingReviews(this,'+index+')">Проверить все неоценённые ответы Speaking</button><span class="note" role="status" data-speaking-review-status></span></div>';
    examAttemptItems(attempt,section).forEach((item,pos)=>{
      const key=examKey(section,pos),result=attempt.answers[key],skill=examSections[section].skill,scoredItem={...item,skill};
      html+='<details><summary>'+(pos+1)+'. '+esc(item.type)+' · '+(!result?'Пропуск':result.correct===true?'Верно':result.correct===false?'Исправить':'Открытый ответ')+'</summary><blockquote lang="en" style="white-space:pre-line">'+esc(item.source||'')+'</blockquote><p>'+esc(item.ask)+'</p>'+(result?.text?'<p>Твой ответ: '+esc(result.text)+'</p>':'')+(result?.audioId?btn('Моя запись','examReviewAudio(this,'+index+','+section+','+pos+')'):'')+(item.answer!=null?'<p>Ответ: '+esc([].concat(item.answer).join(' / '))+'</p>':'')+(item.sampleAnswer?'<p><b>Пример ответа (один из возможных)</b></p><blockquote lang="en">'+esc(item.sampleAnswer)+'</blockquote>':'')+'<p>'+esc(String(item.why||''))+'</p>'+selfReviewMarkup('exam',index,key,scoredItem,result)+'</details>';
    });
  });
  modal(html);
};
document.addEventListener('submit',event=>{
  const form=event.target.closest?.('.self-review-form');if(!form)return;
  event.preventDefault();
  const source=form.dataset.source,record=Number(form.dataset.record),key=form.dataset.key;
  const attempt=source==='exam'?examStudioState().history[record]:null;
  const [section,position]=String(key||'').split('-').map(Number);
  const historical=source==='exam'?historicalExamItem(attempt,section,position):null;
  const target=source==='exam'?(historical?attempt.answers?.[key]:null):db.h[record];
  if(!target)return;
  const criteria={};
  for(let i=0;i<5;i++){const value=form.elements['criterion-'+i]?.value;if(value===''||value==null||!['0','1','2'].includes(String(value))){form.querySelector('.self-review-status').textContent='Оцени все пять критериев.';return}criteria[i]=Number(value)}
  const values=Object.values(criteria),score=values.reduce((sum,value)=>sum+value,0);
  target.selfReview={criteria,notes:form.elements.notes.value.trim(),score,max:10,updatedAt:new Date().toISOString()};
  const sectionSkill=[3,1,2,0][section];
  const reviewItem=source==='exam'?{...historical,skill:sectionSkill}:target.q;
  updateReviewSchedule(reviewItem,target);
  persist();
  form.querySelector('.self-review-score')?.remove();
  form.insertAdjacentHTML('beforeend','<p class="self-review-score">Твоя самооценка: <b>'+score+'/10</b> · сохранено</p>');
  form.querySelector('.self-review-status').textContent='Сохранено в твоём профиле. Рекомендации обновятся на главной.';
});

// Daily actions are derived from the active profile; nothing is marked complete by opening a card.
function dailyNextStepMarkup(){
 const due=dueLearningReviews().length,insights=learningInsights(),vocabDue=(db.vocabulary||[]).filter(w=>vocabularyDue(w)).length;
 const top=insights.weak[0],parts=[];
 if(due||insights.recentErrors.length)parts.push('<div class="study-next-row"><div><b>Закрепить ошибки</b><p class="note">'+due+' заданий по расписанию; '+insights.examMistakeCount+' актуальных ошибок в заданиях пробников с ключом.</p></div>'+btn('Повторить','startLearningReview()')+'</div>');
 if(insights.openExamPending.length)parts.push('<div class="study-next-row"><div><b>Открытые ответы пробников</b><p class="note">'+insights.openExamPending.length+' без надёжной AI-оценки. Они не считаются ошибками или верными ответами.</p></div>'+btn('Разбор пробника','examReview('+insights.openExamPending.at(-1).record+')')+'</div>');
 if(vocabDue)parts.push('<div class="study-next-row"><div><b>Вспомнить слова</b><p class="note">'+vocabDue+' карточек на сегодня.</p></div>'+btn('Карточки','startVocabularyRecall()')+'</div>');
 if(top)parts.push('<div class="study-next-row"><div><b>Приоритет: '+esc(top.label)+'</b><p class="note">'+top.priorityEvidence.count+' разных заданий; '+Math.round(top.priorityEvidence.score*100)+'% ('+esc(top.priorityEvidence.basis)+'). Не прогноз TOEFL.</p></div>'+btn('Тренировка','config('+top.skill+')')+'</div>');
 if(!parts.length)parts.push('<p class="note">Пока нет срочных повторений. После урока попробуй короткую практику или вспомни несколько новых слов.</p>'+btn('Карточки слов','startVocabularyRecall()'));
 return section('Следующий шаг',parts.join(''));
}
function lessonTransferMarkup(id){
 if(!/^[ABC][12]-\d{2}$/.test(String(id||''))||!window.GrammarToefl?.topicTask(id,3))return '';
 return '<section class="learning-plan"><h3>Примени грамматику в TOEFL</h3><p class="note">Дополнительная мини-практика по только что пройденной теме. Не изменяет завершённый урок и не засчитывается как пробник.</p><div class="actions study-transfer-actions">'+[0,1,2,3].map(skill=>btn(esc(skills[skill]),"GrammarToefl.startTopic('"+id+"',"+skill+")")).join('')+'</div>'+btn('Самостоятельный ответ: интервью',"GrammarToefl.startTopic('"+id+"',0,'interview')")+btn('Самостоятельный ответ: письмо',"GrammarToefl.startTopic('"+id+"',2,'email')")+btn('Самостоятельный ответ: дискуссия',"GrammarToefl.startTopic('"+id+"',2,'discussion')")+'</section>';
}
function vocabularyRecallCandidates(words,date,limit=10){
 const unique=new Set(),result=[];
 const usable=(words||[]).filter(w=>w&&Number.isSafeInteger(w.id)&&typeof w.en==='string'&&w.en.trim()&&typeof w.ru==='string'&&w.ru.trim());
 const due=usable.filter(w=>vocabularyDue(w,date)).sort((a,b)=>String(a.nextReview||'').localeCompare(String(b.nextReview||''))||Number(a.interval||0)-Number(b.interval||0)||a.id-b.id);
 const fresh=usable.filter(w=>w.status==='new');
 for(const w of [...due,...fresh]){if(unique.has(w.id))continue;unique.add(w.id);result.push(w.id);if(result.length>=limit)break;}
 return result;
}
let vocabularyRecall=null;
function vocabularyRecallMarkup(){const forgotten=(db.vocabulary||[]).filter(w=>w.forgotten===true).length;return '<section class="panel study-recall-panel"><div><h3>Активное вспоминание</h3><p class="note">Вспомни значение или английское выражение без подсказки, затем оцени себя. До 10 карточек; сначала просроченные. Оба направления используют одно расписание.</p></div>'+ '<div class="actions">'+btn('Начать повторение','startVocabularyRecall()','primary')+btn('Забытые слова ('+forgotten+')','startForgottenVocabularyRecall()')+btn('По выбранной категории','startVocabularyRecallForCategory()')+btn('Русский → английский','startProductiveVocabularyRecall()')+'</div></section>';}
function startProductiveVocabularyRecall(){return startVocabularyRecallForCategory('productive');}
function startVocabularyRecallForCategory(direction='receptive'){const category=document.getElementById?.('vocabCategory')?.value||'all';return startVocabularyRecall(category,direction);}
function startForgottenVocabularyRecall(){return startVocabularyRecall('all','receptive',true);}
function startVocabularyRecall(category='all',direction='receptive',forgottenOnly=false){
 if(db.examStudio?.active||db.exam?.active){modal('<h2>Сначала заверши пробник</h2><p class="note">Карточки не прерывают экзаменационный таймер.</p>');return;}
 const ids=forgottenOnly?(db.vocabulary||[]).filter(w=>w.forgotten===true&&Number.isSafeInteger(w.id)&&w.en&&w.ru).slice(0,10).map(w=>w.id):vocabularyRecallCandidates((db.vocabulary||[]).filter(w=>category==='all'||w.category===category),dayKey(new Date()));
 if(!ids.length){modal('<h2>Повторения выполнены</h2><p>Нет запланированных или новых карточек в выбранном наборе.</p>'+btn('Открыть словарь','go(9)'));return;}
 vocabularyRecall={owner:db,ids,pos:0,revealed:false,known:0,forgot:0,skipped:0,forgottenOnly,direction:direction==='productive'?'productive':'receptive'};showVocabularyRecall();
}
function showVocabularyRecall(){
 const s=vocabularyRecall;if(!s||s.owner!==db)return;
 while(s.pos<s.ids.length&&!db.vocabulary.some(w=>w.id===s.ids[s.pos])){s.pos++;s.skipped++;s.revealed=false;}
 if(s.pos>=s.ids.length){vocabularyRecall=null;modal('<h2>Карточки завершены</h2><p>Знаю: '+s.known+' · Нужно повторить: '+s.forgot+' · Пропущено: '+s.skipped+'</p><p class="note">Ответы — твоя самооценка, а не проверка TOEFL. Забытые слова доступны сразу в отдельной очереди; по обычному расписанию повторение назначено на завтра.</p>'+(s.forgot?btn('Повторить забытые слова','startForgottenVocabularyRecall()','primary'):'')+btn('К словарю','go(9)','primary')+btn('На главную','go(0)'));return;}
 const w=db.vocabulary.find(w=>w.id===s.ids[s.pos]),example=w.example||(typeof vocabularyExample==='function'?vocabularyExample(w.en,w.category):'');
 const pronunciation=typeof vocabularyPronunciation==='function'?vocabularyPronunciation(w):w.ipa||'';
 const productive=s.direction==='productive',meaningNote=s.revealed&&typeof vocabularyMeaningNote==='function'?vocabularyMeaningNote(w):'';
 modal('<div class="eyebrow">Карточка '+(s.pos+1)+' / '+s.ids.length+'</div><h2 lang="'+(productive?'ru':'en')+'">'+esc(productive?w.ru:w.en)+'</h2><p class="note">'+esc(w.category||'')+'</p>'+(s.revealed?'<div class="study-recall-answer"><h3 lang="'+(productive?'en':'ru')+'">'+esc(productive?w.en:w.ru)+'</h3>'+(pronunciation?'<p class="vocab-ipa" lang="en">'+esc(pronunciation)+'</p>':'')+(example?'<p lang="en">'+esc(example)+'</p>':'')+(meaningNote?'<p class="note" lang="ru">'+esc(meaningNote)+'</p>':'')+'</div><div class="actions">'+btn('Знаю','rateVocabularyRecall(true)','primary')+btn('Нужно повторить','rateVocabularyRecall(false)')+'</div>':'<p>'+(productive?'Вспомни английское слово или выражение и попробуй употребить его в своей фразе.':'Вспомни значение и произнеси собственный пример, прежде чем открыть ответ.')+'</p>'+btn(productive?'Показать английский вариант':'Показать перевод','revealVocabularyRecall()','primary'))+btn('Пропустить','skipVocabularyRecall()')+btn('Закончить','finishVocabularyRecall()','link'));
}
function revealVocabularyRecall(){const s=vocabularyRecall;if(!s||s.owner!==db||s.revealed)return;s.revealed=true;showVocabularyRecall();}
function rateVocabularyRecall(known){
 const s=vocabularyRecall;if(!s||s.owner!==db||!s.revealed||typeof known!=='boolean')return;
 const w=db.vocabulary.find(w=>w.id===s.ids[s.pos]);
 // Recheck eligibility in case the same card was reviewed elsewhere since this round began.
 if(w&&(w.status==='new'||vocabularyDue(w)||(s.forgottenOnly&&w.forgotten===true))&&reviewVocabulary(w.id,known,false)){if(known)s.known++;else s.forgot++;}else s.skipped++;
 s.pos++;s.revealed=false;showVocabularyRecall();
}
function skipVocabularyRecall(){const s=vocabularyRecall;if(!s||s.owner!==db)return;s.skipped++;s.pos++;s.revealed=false;showVocabularyRecall();}
function finishVocabularyRecall(){vocabularyRecall=null;closeModal();render();}
