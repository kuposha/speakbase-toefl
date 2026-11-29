'use strict';
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SpeakBaseOnboarding=api})(typeof globalThis==='object'?globalThis:this,function(){
 const levels=['A1','A2','B1','B2','C1'],goals=['exam','general','study','work'],minutes=[15,30,45,60,90,120],days=[3,4,5,6,7];
 // Original short placement screener: three independently keyed questions per band.
 // This is a conservative grammar/reading starting-point suggestion, not a CEFR certificate.
 const version='placement-1';
 const questions=[
 ['A1','My sister ___ in a small town.',['live','lives','living'],1],
 ['A1','There ___ two chairs in the room.',['is','are','be'],1],
 ['A1','I usually leave home at eight. What does usually mean?',['Every time without exception','On most days','Only yesterday'],1],
 ['A2','We ___ the museum last Saturday.',['visit','visited','have visit'],1],
 ['A2','I have not finished the report ___.',['yet','ago','last week'],0],
 ['A2','The bus leaves at 9:15. It takes ten minutes to walk to the stop. When should you leave home at the latest?',['9:20','9:10','9:05'],2],
 ['B1','If it rains tomorrow, we ___ indoors.',['will stay','stayed','would stayed'],0],
 ['B1','The documents ___ before the meeting began.',['had been printed','have printing','were print'],0],
 ['B1','The shop reduced its prices, yet fewer customers came. What does yet signal?',['A result','A contrast','An example'],1],
 ['B2','I wish I ___ more carefully before signing the contract.',['had read','have read','would reading'],0],
 ['B2','Not until the end of the lecture ___ the significance of the result.',['we understood','did we understand','we did understand'],1],
 ['B2','The survey suggests a link between sleep and concentration, but does not establish causation. What can be concluded?',['Sleep definitely causes better concentration','A relationship may exist; cause is uncertain','No relationship can exist'],1],
 ['C1','Had the researchers accounted for seasonal variation, the estimates ___ less biased.',['would have been','will have been','had being'],0],
 ['C1','The proposal is not without merit. What is implied?',['It has no merit','It has some merit','It is beyond criticism'],1],
 ['C1','Although the evidence is consistent with the theory, it is equally compatible with a rival explanation. Which claim is justified?',['The theory is proven','The rival is disproven','The evidence does not distinguish the explanations'],2]
 ].map((q,i)=>Object.freeze({id:'p'+(i+1),level:q[0],prompt:q[1],options:Object.freeze(q[2]),answer:q[3]}));
 Object.freeze(questions);
 function diagnose(answers){
  if(!Array.isArray(answers)||answers.length!==questions.length||answers.some((x,i)=>!Number.isInteger(x)||x<0||x>=questions[i].options.length)||Object.keys(answers).length!==questions.length)throw Error('Ответьте на все вопросы диагностики.');
  const scores=levels.map(level=>questions.reduce((n,q,i)=>n+(q.level===level&&q.answer===answers[i]?1:0),0));
  let mastered=0;while(mastered<scores.length&&scores[mastered]>=2)mastered++;
  // Start at the highest contiguous demonstrated band, never infer C1 from one lucky higher item.
  const level=levels[Math.max(0,mastered-1)];
  return {version,answers:answers.slice(),scores,level,total:scores.reduce((a,b)=>a+b,0),method:'screening'};
 }
 function date(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s}
 function dayInZone(zone,now=new Date()){
  try{const p=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-')}catch{throw Error('Выберите действительный часовой пояс.')}
 }
 function validate(input,now=new Date()){
  if(!input||!goals.includes(input.goal))throw Error('Выберите цель.');
  if(!levels.includes(input.level)||!levels.includes(input.targetLevel)||levels.indexOf(input.targetLevel)<levels.indexOf(input.level))throw Error('Проверьте начальный и целевой уровни.');
  if(!minutes.includes(input.minutes)||!days.includes(input.days))throw Error('Выберите темп занятий.');
  if(typeof input.timezone!=='string'||input.timezone.length>100)throw Error('Укажите часовой пояс.');
  const today=dayInZone(input.timezone,now);
  if(!date(input.startDate)||input.startDate!==today)throw Error('Дата старта должна соответствовать сегодняшнему дню в выбранном часовом поясе.');
  const examDate=input.goal==='exam'?input.examDate:null;
  if(input.goal==='exam'&&(!date(examDate)||examDate<=today))throw Error('Укажите будущую дату TOEFL.');
  let diagnostic=null;
  if(input.diagnostic){diagnostic=diagnose(input.diagnostic.answers);if(diagnostic.level!==input.level)throw Error('Результат диагностики изменён.')}
  return {version:1,goal:input.goal,level:input.level,targetLevel:input.targetLevel,minutes:input.minutes,days:input.days,timezone:input.timezone,startDate:today,examDate,diagnostic};
 }
 return {levels,goals,minutes,days,questions,diagnose,dayInZone,validate};
});
