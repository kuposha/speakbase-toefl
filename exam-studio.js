'use strict';
// The legacy simulation and its history continue to use their original schema.
const examSections = [
  {name:'Reading', minutes:30, size:50, skill:3},
  {name:'Listening', minutes:29, size:47, skill:1},
  {name:'Writing', minutes:23, size:12, skill:2},
  {name:'Speaking', minutes:8, size:11, skill:0}
];
function examSpeaking29Items(form, sectionIndex, legacySpeaking=false) {
  if(sectionIndex===3) return (oralPracticeForms[form]||[]).slice(1).map((sentence,index)=>{
    const base={
    type:index<7?'Listen and Repeat':'Take an Interview',
    source:sentence, ask:index<7?'Repeat what you heard.':'Answer the interviewer.',
    audio:'audio/exam-speaking/'+(form+1)+'-'+(index+1)+'.wav',
    why:index<7?'Сравни запись с исходной фразой. Проверь порядок слов, окончания и смысловые ударения.':'Проверь, есть ли прямой ответ, причина и конкретный пример. Объясни, как пример подтверждает твою мысль.'
    };
    if(legacySpeaking===true)return base;
    if(index<7){
      const words=sentence.trim().split(/\s+/);
      const tail=words.slice(-Math.min(4,words.length)).join(' ');
      const focus=['Сохрани короткую фразу целиком, не добавляй слова.','Проверь служебные слова и окончания.','Сохрани порядок слов и смысловые группы.','Проверь все слова, включая короткие предлоги и артикли.','Произнеси обе части фразы без перестановок.','Не пропускай слова при переходе между смысловыми группами.','Сохрани длинную фразу целиком, включая её заключительную часть.'][index];
      const review={...base,why:focus+' Особое внимание окончанию: «'+tail+'». Сравни запись с исходным текстом: полнота, точность слов и разборчивость речи. Это учебная самопроверка, не оценка ETS.'};
      return legacySpeaking==='package28'?review:{...review,difficulty:{band:words.length<=7?1:words.length<=12?2:3,wordCount:words.length,basis:'editorial_sentence_length'},speakingRubricVersion:'speaking-practice-2'};
    }
    const historical=legacySpeaking==='package28';
    const guide=(historical?speakingInterviewPackage28:speakingInterviewPackage29)[form][index-7];
    const review={...base,sampleAnswer:guide.sampleAnswer,why:guide.focus+' Проверь, соответствует ли ответ вопросу, связно ли развита мысль, понятны ли речь, грамматика и лексика. Пример — один из возможных ответов, а не ключ или оценка ETS.'};
    return historical?review:{...review,source:guide.source,audio:guide.audio,difficulty:guide.difficulty,interviewFunction:guide.function,assessmentFocus:guide.focus,speakingRubricVersion:'speaking-practice-2'};
  });
  const banks=[
    typeof readingPracticeForms==='undefined'?[]:readingPracticeForms,
    typeof listeningPracticeForms==='undefined'?[]:listeningPracticeForms,
    typeof writingPracticeForms==='undefined'?[]:writingPracticeForms
  ];
  return banks[sectionIndex][form]||[];
}
// The first adaptive-capable bank is a historical contract, not an alias
// to the newest bank. Future editorial revisions MUST add an immutable
// resolver based on these snapshots; never mutate the original source arrays.
const examSpeaking29BankVersion='20261128-speaking29';
const examBankVersion=examSpeaking29BankVersion;

 // QA-only immutable pilot. The normal examStart path still uses speaking29.
 // No partial bank fallback: unsupported forms/sections are refused.
const examPhrasePilotBankVersion='20261201-phrase-pilot-f01-v1';
const examPhrasePilotRows=[{"id":"W01-01","changes":{},"layout":{"id":"W01-01","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"fixed":"where"},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"were kept"},{"id":"t2","text":"showed us"},{"id":"t3","text":"the archived newspapers"},{"id":"t4","text":"The librarian"},{"id":"t5","text":"was kept"}],"end":"."}},{"id":"W01-02","changes":{},"layout":{"id":"W01-02","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"fixed":"tell me"},{"slot":true},{"slot":true},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"is available"},{"id":"t2","text":"you"},{"id":"t3","text":"online"},{"id":"t4","text":"whether"},{"id":"t5","text":"Could"},{"id":"t6","text":"this journal"},{"id":"t7","text":"are available"}],"end":"?"}},{"id":"W01-03","changes":{},"layout":{"id":"W01-03","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"fixed":"every article"},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"that"},{"id":"t2","text":"We"},{"id":"t3","text":"you recommended"},{"id":"t4","text":"has requested"},{"id":"t5","text":"have requested"}],"end":"."}},{"id":"W01-04","changes":{},"layout":{"id":"W01-04","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"is working"},{"id":"t2","text":"of the computers"},{"id":"t3","text":"in the reading room"},{"id":"t4","text":"Neither"},{"id":"t5","text":"is work"}],"end":"."}},{"id":"W01-05","changes":{"answer":["The documents must be returned before the archive closes.","Before the archive closes, the documents must be returned."],"acceptedAnswers":["The documents must be returned before the archive closes.","Before the archive closes, the documents must be returned."]},"layout":{"id":"W01-05","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"must be returned"},{"id":"t2","text":"the archive closes"},{"id":"t3","text":"before"},{"id":"t4","text":"The documents"},{"id":"t5","text":"must returned"}],"end":"."}},{"id":"W01-06","changes":{},"layout":{"id":"W01-06","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"slot":true},{"slot":true},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"if"},{"id":"t2","text":"a desk"},{"id":"t3","text":"I had known"},{"id":"t4","text":"would have reserved"},{"id":"t5","text":"about the event"},{"id":"t6","text":"I"},{"id":"t7","text":"would have reserve"}],"end":"."}},{"id":"W01-07","changes":{},"layout":{"id":"W01-07","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"slot":true},{"fixed":"than"},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"it did"},{"id":"t2","text":"contains"},{"id":"t3","text":"last year"},{"id":"t4","text":"The catalogue"},{"id":"t5","text":"fewer errors"},{"id":"t6","text":"fewest errors"}],"end":"."}},{"id":"W01-08","changes":{},"layout":{"id":"W01-08","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"slot":true},{"slot":true},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"in excellent condition"},{"id":"t2","text":"was old"},{"id":"t3","text":"Although"},{"id":"t4","text":"were"},{"id":"t5","text":"its pages"},{"id":"t6","text":"the book"},{"id":"t7","text":"were be"}],"end":"."}},{"id":"W01-09","changes":{"answer":["Please let me know when the revised schedule becomes available.","When the revised schedule becomes available, please let me know."],"acceptedAnswers":["Please let me know when the revised schedule becomes available.","When the revised schedule becomes available, please let me know."]},"layout":{"id":"W01-09","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"slot":true},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"when"},{"id":"t2","text":"the revised schedule"},{"id":"t3","text":"let me know"},{"id":"t4","text":"becomes available"},{"id":"t5","text":"Please"},{"id":"t6","text":"become available"}],"end":"."}},{"id":"W01-10","changes":{},"layout":{"id":"W01-10","layoutVersion":"phrase-layout-1","parts":[{"slot":true},{"slot":true},{"slot":true},{"slot":true},{"slot":true}],"tiles":[{"id":"t1","text":"the staff"},{"id":"t2","text":"was"},{"id":"t3","text":"found the record"},{"id":"t4","text":"What surprised me most"},{"id":"t5","text":"how quickly"},{"id":"t6","text":"were"}],"end":"."}},{"id":"W01-11","changes":{},"layout":null},{"id":"W01-12","changes":{"ask":"Respond to the professor in your own words. State your view, support it, and add an idea to the discussion. Aim for at least 100 words in a well-developed post."},"layout":null}];
const examPhraseLayout=(()=>{
 const VERSION='phrase-layout-1';
 // Commas are not movable tokens in this specific experimental layout.
 // Do not change the historical runner's original comparison rules.
 const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[,]/g,'').replace(/[.!?]+$/,'').trim().replace(/\s+/g,' ');
 function validate(layout){
  if(!layout||layout.layoutVersion!==VERSION||typeof layout.id!=='string'||!Array.isArray(layout.parts)||!Array.isArray(layout.tiles)||!['.','?','!'].includes(layout.end))throw Error('Invalid layout version');
  let n=0;for(const p of layout.parts){if(!p||Object.keys(p).length!==1)throw Error('Invalid part');if(p.slot===true)n++;else if(typeof p.fixed!=='string'||!p.fixed.trim())throw Error('Invalid fixed text');}
  if(n<2||n>12||layout.tiles.length<n||layout.tiles.length>15)throw Error('Invalid slot/tile count');
  const ids=new Set();for(const t of layout.tiles){if(!t||!/^t[1-9][0-9]*$/.test(t.id)||ids.has(t.id)||typeof t.text!=='string'||!t.text.trim()||/[.!?]$/.test(t.text))throw Error('Invalid tile');ids.add(t.id);}
  return n;
 }
 function state(layout,saved=null){
  const n=validate(layout),slots=Array(n).fill(null);if(saved===null)return {layoutVersion:VERSION,itemId:layout.id,slots};
  if(saved.layoutVersion!==VERSION||saved.itemId!==layout.id||!Array.isArray(saved.slots)||saved.slots.length!==n)throw Error('Wrong saved layout');
  const ids=new Set(layout.tiles.map(t=>t.id)),seen=new Set();
  for(let i=0;i<n;i++){const id=saved.slots[i];if(id===null)continue;if(!ids.has(id)||seen.has(id))throw Error('Invalid saved tile');seen.add(id);slots[i]=id;}
  return {layoutVersion:VERSION,itemId:layout.id,slots};
 }
 function place(layout,saved,tile,slot){
  const s=state(layout,saved);if(!layout.tiles.some(t=>t.id===tile)||!Number.isInteger(slot)||slot<0||slot>=s.slots.length||s.slots.includes(tile)||s.slots[slot]!==null)throw Error('Invalid placement');s.slots[slot]=tile;return s;
 }
 function remove(layout,saved,slot){const s=state(layout,saved);if(!Number.isInteger(slot)||slot<0||slot>=s.slots.length)throw Error('Invalid slot');s.slots[slot]=null;return s;}
 function response(layout,saved){
  const s=state(layout,saved);let i=0;const words=layout.parts.map(p=>p.fixed??(s.slots[i++]===null?'':layout.tiles.find(t=>t.id===s.slots[i-1]).text));
  if(!s.slots.some(Boolean))return {text:'',complete:false};
  const complete=s.slots.every(Boolean);return {text:words.filter(Boolean).join(' ')+(complete?layout.end:''),complete};
 }
 function assess(layout,saved,keys){const r=response(layout,saved);return {...r,correct:r.complete&&keys.some(k=>norm(k)===norm(r.text))};}
 // Find an exact placement of each reviewed key, accounting for fixed spans,
 // surplus cards, multiword tiles and duplicate visible tokens by identity.
 function solve(layout,key){
  validate(layout);const words=norm(key).split(' '),used=new Set();
  function visit(i,j,slots){
   if(i===layout.parts.length)return j===words.length?slots:null;
   const p=layout.parts[i],options=p.fixed!==undefined?[{id:null,text:p.fixed}]:layout.tiles;
   for(const t of options){if(t.id!==null&&used.has(t.id))continue;const w=norm(t.text).split(' ');if(w.some((x,k)=>words[j+k]!==x))continue;
    if(t.id!==null)used.add(t.id);const r=visit(i+1,j+w.length,t.id===null?slots:[...slots,t.id]);if(t.id!==null)used.delete(t.id);if(r)return r;
   }return null;
  }const slots=visit(0,0,[]);return slots?state(layout,{layoutVersion:VERSION,itemId:layout.id,slots}):null;
 }
 return {VERSION,validate,state,place,remove,response,assess,solve,norm};
})();

function examPhrasePilotItems(form,section){
 if(form!==0||section!==2)throw examBankUnavailable(examPhrasePilotBankVersion,section);
 return examSpeaking29Items(form,section).map((old,p)=>{
  const row=examPhrasePilotRows[p],item={...old,...row.changes};
  if(p<10){
   if(row.layout.id!==row.id||item.type!=='Build a Sentence')throw examBankUnavailable(examPhrasePilotBankVersion,section);
   examPhraseLayout.validate(row.layout);
   return {...item,phraseLayout:row.layout};
  }
  return item;
 });
}
function examPhraseItem(a,item){return a.runnerVersion===33&&a.bankVersion===examPhrasePilotBankVersion&&!!item?.phraseLayout}
function examPhraseState(a,item){
 if(!examPhraseItem(a,item))throw examBankUnavailable(a.bankVersion,2);
 try{
  if(a.phraseDraft==null&&a.draft)throw Error('Missing layout state');
  const st=examPhraseLayout.state(item.phraseLayout,a.phraseDraft??null);
  return st;
 }catch{throw examBankUnavailable(a.bankVersion,2)}
}
function examPhraseKeys(item){return [].concat(item.acceptedAnswers||item.answer)}

const examVersionedBanks=Object.freeze({
 [examSpeaking29BankVersion]:examSpeaking29Items,
 [examPhrasePilotBankVersion]:examPhrasePilotItems
});
function examHasVersionedBank(version){return typeof version==='string'&&Object.hasOwn(examVersionedBanks,version);}
function examVersionedItems(version,form,section){
 if(!examHasVersionedBank(version))throw examBankUnavailable(version,section);
 return examVersionedBanks[version](form,section);
}
function examItems(form,sectionIndex,legacySpeaking=false){
 return legacySpeaking?examSpeaking29Items(form,sectionIndex,legacySpeaking):examVersionedItems(examBankVersion,form,sectionIndex);
}
function examBankUnavailable(version,section){const error=new Error('Unsupported exam bank version: '+String(version)+' / '+section);error.code='EXAM_BANK_UNAVAILABLE';return error}
function examOverlay(items,slots){const restored=items.slice();for(const [pos,item] of Object.entries(slots||{}))restored[Number(pos)]=item;return restored}
// SpeakBase adaptive practice v1. The bank is unchanged; stage-2 source form is frozen
// in the attempt. This is an editorial load proxy, not an ETS calibrated scale.
const examAdaptiveVersion='speakbase-adaptive-1';
function examAdaptiveEnabled(a,s){return a.runnerVersion===32&&(s===0||s===1)}
function examRouterSize(s){return s===0?35:27}
function examAdaptiveRoute(a,s){return a.adaptiveRoutes?.[s]||null}
function examAdaptiveLoad(items){
 const groups=[...new Set(items.map(x=>x.source))];
 const tokens=t=>String(t).toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[];
 const load=groups.map(t=>{const w=tokens(t);return w.length/40+4*w.filter(x=>x.length>=8).length/Math.max(1,w.length)+2*new Set(w).size/Math.max(1,w.length)});
 return Math.round(1000*(load.reduce((a,b)=>a+b,0)/Math.max(1,load.length)+items.filter(x=>/infer|imply|suggest|purpose|most likely|why does|reasonably conclude/i.test(x.ask)).length/items.length));
}
function examAdaptiveTail(form,s,version=examBankVersion){return examVersionedItems(version,form,s).slice(examRouterSize(s))}
function examAdaptiveSelect(a,s){
 if(!examAdaptiveEnabled(a,s))throw Error('Not adaptive');
 if(!examHasVersionedBank(a.bankVersion))throw examBankUnavailable(a.bankVersion,s);
 const existing=examAdaptiveRoute(a,s);
 if(existing){examAdaptiveItems(a,s,examVersionedItems(a.bankVersion,a.form,s));return existing;}
 const size=examRouterSize(s),right=Array.from({length:size},(_,p)=>a.answers?.[s+'-'+p]?.correct===true).filter(Boolean).length;
 const band=right*100>=size*70?'upper':'lower';
 const router=examVersionedItems(a.bankVersion,a.form,s).slice(0,size);
 const candidates=Array.from({length:24},(_,f)=>f).filter(f=>f!==a.form).map(form=>({form,items:examAdaptiveTail(form,s,a.bankVersion)})).filter(({items})=>items.length===examSections[s].size-size&&!items.some(x=>router.some(r=>r.source===x.source||(r.audio&&r.audio===x.audio))));
 const ranked=candidates.map(({form,items})=>({form,load:examAdaptiveLoad(items)})).sort((x,y)=>x.load-y.load||x.form-y.form);
 if(ranked.length<2||ranked[0].load===ranked.at(-1).load)throw Error('No distinct adaptive modules');
 const n=Math.min(4,Math.floor(ranked.length/2)),pool=band==='upper'?ranked.slice(-n).reverse():ranked.slice(0,n);
 const chosen=pool[a.form%n];
 const route={version:examAdaptiveVersion,band,form:chosen.form,load:chosen.load,right,total:size};
 (a.adaptiveRoutes??={})[s]=route;return route;
}
function examAdaptiveItems(a,s,base){
 const size=examRouterSize(s),route=examAdaptiveRoute(a,s);
 if(!route){
  if(Object.keys(a.answers||{}).some(k=>k.startsWith(s+'-')&&Number(k.split('-')[1])>=size))throw examBankUnavailable('adaptive route missing',s);
  return base.slice(0,size);
 }
 if(route.version!==examAdaptiveVersion||!['upper','lower'].includes(route.band)||!Number.isInteger(route.form)||route.form<0||route.form>=24||route.form===a.form||route.total!==size||!Number.isInteger(route.right)||route.right<0||route.right>size||(route.right*100>=size*70)!==(route.band==='upper'))throw examBankUnavailable('adaptive route invalid',s);
 const tail=examAdaptiveTail(route.form,s,a.bankVersion);
 if(tail.length!==examSections[s].size-size||examAdaptiveLoad(tail)!==route.load||tail.some(x=>base.slice(0,size).some(r=>r.source===x.source||(r.audio&&r.audio===x.audio))))throw examBankUnavailable('adaptive module changed',s);
 return base.slice(0,size).concat(tail);
}
function examAdaptiveMinutes(a,s){if(!examAdaptiveEnabled(a,s))return null;const route=examAdaptiveRoute(a,s);return s===0?(route?9:21):(route?(route.band==='upper'?11:7):18)}
function examAdaptiveLabel(a,s){
 if(!examAdaptiveEnabled(a,s))return '';
 const route=examAdaptiveRoute(a,s);
 return route?'Модуль 1: '+route.right+'/'+route.total+' · модуль 2: '+(route.band==='upper'?'повышенная':'базовая')+' учебная сложность · вариант '+(route.form+1):'Модуль 1 · второй модуль ещё не выбран';
}
function examAttemptItems(attempt,section){
  const version=attempt.bankVersion;
  if(version===examPhrasePilotBankVersion||attempt.runnerVersion===33){
   if(version!==examPhrasePilotBankVersion||attempt.runnerVersion!==33||!Array.isArray(attempt.sections)||attempt.sections.length!==1||attempt.sections[0]!==2)throw examBankUnavailable(version,section);
   return examVersionedItems(version,attempt.form,section);
  }
  if(examHasVersionedBank(version)){const base=examVersionedItems(version,attempt.form,section);return examAdaptiveEnabled(attempt,section)?examAdaptiveItems(attempt,section,base):base;}
  if(examAdaptiveEnabled(attempt,section))throw examBankUnavailable(version,section);
  if(version==='20261128-speaking28')return examItems(attempt.form,section,'package28');
  const previousItems=()=>examItems(attempt.form,section,true);
  if(version==='20261128-listening26')return previousItems();
  if(version==='20261128-conversation25')return section===1?listeningPracticeFormsConversation25[attempt.form]:previousItems();
  if(version==='20261128-response24')return section===1?listeningPracticeFormsResponse24[attempt.form]:previousItems();
  const writing23Items=()=>section===1?listeningPracticeFormsWriting23[attempt.form]:previousItems();
  if(version==='20261128-writing23')return writing23Items();
  const priorItems=()=>section===2?writingPracticeFormsResponse22[attempt.form]:writing23Items();
  const historicalItems=()=>section===1?listeningPracticeFormsDaily18[attempt.form]:priorItems();
  if(version==='20261128-response22')return priorItems();
  if(version==='20261128-response21')return section===1?listeningPracticeFormsResponse21[attempt.form]:priorItems();
  if(version==='20261128-response20')return section===1?listeningPracticeFormsResponse20[attempt.form]:priorItems();
  if(version==='20261128-response19')return section===1?listeningPracticeFormsResponse19[attempt.form]:priorItems();
  if(version==='20261128-daily18')return historicalItems();
  if(version==='20261128-academic16')return section===0?readingPracticeFormsAcademic16[attempt.form]:historicalItems();
  if(version==='20261128-academic15')return section===0?readingPracticeFormsAcademic15[attempt.form]:historicalItems();
  if(version==='20261128-academic14')return section===0?readingPracticeFormsAcademic14[attempt.form]:historicalItems();
  if(version==='20261128-cloze13')return section===0?readingPracticeFormsCloze13[attempt.form]:historicalItems();
  const items=section===0?readingPracticeFormsAcademic8[attempt.form]:historicalItems();
  if(version==='20261126-academic8')return items;
  const revisions=[readingRevision20261126Packet2,readingRevision20261126Packet3,
    readingRevision20261126Packet4,readingRevision20261126Packet5,
    readingRevision20261126Packet6,readingRevision20261126Packet7,readingRevision20261126Packet8];
  const legacy=version==null||version==='';
  const target=legacy?0:revisions.findIndex(r=>r.previousBankVersion===version);
  if(target<0)throw examBankUnavailable(version,section);
  if(section===1)return legacy?examOverlay(items,examHistoricalSlots.legacyListening.slots[attempt.form]):items;
  if(section===2){
    if(legacy)return examOverlay(items,examHistoricalSlots.legacyWriting.slots[attempt.form]);
    if(target===0)return examOverlay(items,examHistoricalSlots.academic1Writing.slots[attempt.form]);
    // Intermediate Reading labels do not identify the exact Writing revisions.
    throw examBankUnavailable(version,section);
  }
  if(section!==0)return items;
  const restored=items.slice();
  for(let i=revisions.length-1;i>=target;i--){
    const slots=revisions[i].slots[attempt.form]||{};
    for(const [pos,item] of Object.entries(slots))restored[Number(pos)]=item;
  }
  if(legacy){
    const slots=legacyReading20261126.slots[attempt.form]||{};
    for(const [pos,item] of Object.entries(slots)){
      const {sourceIndex,...fields}=item;
      restored[Number(pos)]={...fields,source:legacyReading20261126.sources[sourceIndex]};
    }
  }
  return restored;
}
function examCounts(form){return examSections.map((section,i)=>examItems(form,i).length)}
function examStudioState(){return db.examStudio||(db.examStudio={active:null,history:[]})}
const oldExamView=extended;
extended=function(){
  if(page!==3) return oldExamView();
  const state=examStudioState();
  const history=state.history.map((attempt,i)=>'<div class="exam-history-row"><div><h3>'+esc(attempt.title)+'</h3><small>'+esc(attempt.date)+' · '+Object.keys(attempt.answers||{}).length+' ответов</small></div><span class="chip exam-status">'+esc(examStatusLabel(attempt))+'</span>'+btn('Разбор','examReview('+i+')')+'</div>').reverse().join('');
  return intro('Полноценные пробники TOEFL iBT 2026','24 тренировочных варианта полного TOEFL iBT 2026. Выбирай отдельную секцию или проходи все четыре подряд в экзаменационном режиме.')+
    section('Экзаменационные варианты','<label>Вариант<select id="examVariant">'+oralPracticeForms.map((row,i)=>'<option value="'+i+'">'+(i+1)+' · '+esc(row[0])+'</option>').join('')+'</select></label><label>Режим Reading и Listening<select id="examMode"><option value="fixed">Фиксированный вариант</option><option value="adaptive">Адаптивная тренировка (2 модуля)</option></select></label><div id="examChoices">'+examChoices(0)+'</div>'+
    (state.active?btn('Продолжить сохранённую попытку','examShow()','primary'):'')+
    '<p class="note">Полный шаблон содержит 50 заданий Reading, 47 Listening, 12 Writing и 11 Speaking; ориентировочное время секций — 30, 29, 23 и 8 минут. Для Reading и Listening доступен адаптивный режим: после первого модуля выбирается новый базовый или повышенный модуль по результату. Порог 70% и сложность на основе языковой нагрузки — учебные, не алгоритм ETS. Фиксированный режим сохраняется для сравнения результатов. В новых попытках Writing разделён на блоки 6/7/10 минут (6 минут — учебный остаток общего времени). Для Speaking в полном варианте после записи вопроса включается учебный таймер ответа 8–12 или 45 секунд, запись голоса запускается вручную. В полном варианте аудиозапись звучит один раз; в отдельных секциях доступно повторное прослушивание. Проверка по ключам и разбор открытых ответов — учебные, не официальные баллы ETS.</p>')+
    (history?section('Результаты вариантов',history):'');
};
document.addEventListener('change',e=>{
  if(e.target.id==='examVariant') $('#examChoices').innerHTML=examChoices(Number(e.target.value));
});
function examChoices(form){
  const counts=examCounts(form);
  let html='<div class="v5-exam-grid">'+examSections.map((section,i)=>counts[i]?'<div class="v5-exam-card"><div class="v5-card-top">'+tile(section.skill)+'<h3>'+section.name+'</h3></div><p class="note">'+counts[i]+' заданий · '+section.minutes+' мин</p>'+btn(section.name+' — начать','examStart('+form+','+i+',examSelectedAdaptive())')+'</div>':'').join('')+'</div>';
  if(counts.every((count,i)=>count===examSections[i].size)) html+='<div class="v5-exam-full"><div><h3>Полный пробник</h3><p class="note">120 заданий · 90 мин · четыре секции</p></div>'+btn('Все четыре секции · 120 заданий','examStart('+form+',-1,examSelectedAdaptive())','primary')+'</div>';
  return html;
}
function examSelectedAdaptive(){return document.getElementById('examMode')?.value==='adaptive'}
function examStart(form,section,adaptive=false){
  if(!Number.isInteger(form)||form<0||form>=oralPracticeForms.length) return;
  const state=examStudioState();
  if(state.active){modal('<h2>Сохранённая попытка</h2><p>Сначала заверши текущую попытку. Все ответы уже сохранены.</p>'+btn('Продолжить','examShow()','primary')+btn('Завершить с текущими ответами','examConfirmFinish()'));return}
  const sections=section===-1?[0,1,2,3]:[section];
  if(sections.some(i=>!examSections[i]||!examItems(form,i).length) || section===-1&&examCounts(form).some((n,i)=>n!==examSections[i].size))return;
  state.active={id:crypto.randomUUID(),bankVersion:examBankVersion,runnerVersion:adaptive?32:31,form,sections,section:0,pos:0,answers:{},playedAudio:{},draft:'',audioId:null,date:today,title:'Вариант '+(form+1)+' · '+(section===-1?'Все секции':examSections[section].name)+(adaptive&&(section===-1||section<2)?' · адаптивный режим':'')};
  examBeginSection();
}
// Explicit local QA entry, never offered by examChoices or normal examStart.
function examStartPhrasePilot(){
 const state=examStudioState();if(state.active)return false;
 examPhrasePilotItems(0,2);
 state.active={id:crypto.randomUUID(),bankVersion:examPhrasePilotBankVersion,runnerVersion:33,form:0,sections:[2],section:0,pos:0,answers:{},playedAudio:{},draft:'',audioId:null,phraseDraft:null,date:today,title:'Вариант 1 · Writing · пилот карточек'};
 examBeginSection();return true;
}
function examBeginSection(){
  const a=examStudioState().active, s=a.sections[a.section];
  a.pos=0; a.draft=''; a.audioId=null; a.sentenceTiles=null; a.phraseDraft=null; a.clozeDraft=null; a.responseDeadline=null; examSetDeadline(a);
  persist();examShow();
}
let examClock=null, examAdvancing=false;
function examStopPlayback(){releaseMediaPlayback()}
async function examStopRecording(){return finishMediaCapture()}
function examAttemptMatches(id,section,pos){const a=examStudioState().active;return a?.id===id&&a.section===section&&a.pos===pos}
async function examMicrophone(){
 const a=examStudioState().active;if(!a)return;
 if(examResponseSeconds(a)&&(!a.responseDeadline||Date.now()>=a.responseDeadline))return;
 const {id,section,pos}=a,button=$('#examMic'),player=$('#examOwnAudio'),message=$('#examMessage');
 const owner=mediaOwner(button,()=>examStudioState().active===a&&examAttemptMatches(id,section,pos));
 return beginMediaCapture({button,player,message,owner,save:key=>{a.audioId=key}});
}
// Runner version is separate from the immutable content bank version.
function examWritingStage(a){
  if(!examUsesTiles(a)||a.sections[a.section]!==2)return null;
  return a.pos<10?{name:'Build a Sentence',minutes:6,end:10}:a.pos===10?{name:'Write an Email',minutes:7,end:11}:{name:'Academic Discussion',minutes:10,end:12};
}
function examUsesTiles(a){return a.runnerVersion===30||a.runnerVersion===31||a.runnerVersion===32||a.runnerVersion===33}
// Group ten existing immutable keys into one passage, without changing history IDs.
function examClozeGroup(a,items){
  if(![31,32].includes(a.runnerVersion)||a.sections[a.section]!==0)return null;
  const item=items[a.pos];if(item?.type!=='Complete the Words')return null;
  const start=a.pos-a.pos%10,group=items.slice(start,start+10);
  if(group.length!==10||group.some(x=>x.type!==item.type||x.source!==item.source))return null;
  const masks=[...item.source.matchAll(/\((\d+)\) ([A-Za-z]+)(_+)/g)];
  if(masks.length!==10||masks.some((m,i)=>Number(m[1])!==i+1||typeof group[i].answer!=='string'||group[i].answer.length!==m[3].length))return null;
  return {start,end:start+10,source:item.source,masks,items:group};
}
function examClozeValues(a,group){
  const saved=a.clozeDraft?.start===group.start?a.clozeDraft.values:null;
  return group.items.map((item,i)=>String(saved?.[i]??a.answers?.[examKey(0,group.start+i)]?.text??'').slice(0,item.answer.length));
}
function examClozeMarkup(a,group){
  const values=examClozeValues(a,group);a.clozeDraft={start:group.start,values};
  let end=0,html='';group.masks.forEach((m,i)=>{html+=esc(group.source.slice(end,m.index))+'<span class="exam-cloze-word"><span>'+esc(m[2])+'</span><input type="text" lang="en" data-exam-gap="'+i+'" aria-label="Пропуск '+(i+1)+', '+m[3].length+' букв, начало '+esc(m[2])+'" size="'+m[3].length+'" maxlength="'+m[3].length+'" style="width:'+Math.max(3,m[3].length+1)+'ch" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" value="'+esc(values[i])+'"></span>';end=m.index+m[0].length});
  return '<p class="note">Введи только недостающие буквы. Можно оставить отдельные пропуски пустыми.</p><div class="exam-cloze-passage" lang="en">'+html+esc(group.source.slice(end))+'</div><p class="note" role="status">Заполнено: <b id="examClozeCount">'+values.filter(v=>v.trim()).length+'</b> / 10</p>';
}
function examResponseSeconds(a){return examUsesTiles(a)&&a.sections.length===4&&a.sections[a.section]===3?(a.pos<7?[8,8,10,10,10,12,12][a.pos]:45):0}
function examSetDeadline(a,now=Date.now()){
  const stage=examWritingStage(a);
  a.deadline=now+(stage?.minutes||examAdaptiveMinutes(a,a.sections[a.section])||examSections[a.sections[a.section]].minutes)*60000;
}
function examTileWord(value){return String(value).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,;:]+$/,'')}
function examSentencePlan(item){
  const answers=[].concat(item.acceptedAnswers||item.answer||[]).map(x=>String(x).trim().split(/\s+/));
  const available=item.tokens.map((word,id)=>({word,id}));
  const anchors={first:null,last:null};
  if(answers.length&&available.length>=4){
    for(const [side,index] of [['first',0],['last',-1]]){
      const word=answers[0].at(index);
      if(answers.every(a=>examTileWord(a.at(index))===examTileWord(word))){
        const n=available.findIndex(t=>examTileWord(t.word)===examTileWord(word));
        if(n>=0){anchors[side]={...available[n],word};available.splice(n,1)}
      }
    }
  }
  return {...anchors,available};
}
function examSentenceState(a,plan){
  const ids=new Set(plan.available.map(t=>t.id)),old=Array.isArray(a.sentenceTiles)?a.sentenceTiles:[],seen=new Set();
  return plan.available.map((_,i)=>{const id=old[i];if(!ids.has(id)||seen.has(id))return null;seen.add(id);return id});
}
function examSentenceText(plan,slots){
  if(!slots.some(id=>id!==null))return '';
  const middle=slots.filter(id=>id!==null).map(id=>plan.available.find(t=>t.id===id).word);
  return [plan.first?.word,...middle,plan.last?.word].filter(Boolean).join(' ');
}
function examSentenceMarkup(item,a){
  const plan=examSentencePlan(item);a.sentenceTiles=examSentenceState(a,plan);
  return '<div class="exam-sentence" lang="en"><p class="note">Нажимай на слова, чтобы заполнить пропуски. Нажми на заполненный пропуск, чтобы вернуть слово.</p><div class="exam-sentence-target" aria-label="Собираемое предложение">'+(plan.first?'<span class="exam-fixed-word">'+esc(plan.first.word)+'</span>':'')+plan.available.map((_,i)=>'<button type="button" class="btn exam-slot" data-exam-slot="'+i+'" aria-label="Пропуск '+(i+1)+'">…</button>').join('')+(plan.last?'<span class="exam-fixed-word">'+esc(plan.last.word)+'</span>':'')+'</div><div class="exam-word-bank" aria-label="Доступные слова">'+plan.available.map(t=>'<button type="button" class="btn" data-exam-token="'+t.id+'">'+esc(t.word)+'</button>').join('')+'</div><div class="row"><button type="button" class="btn" id="examClearWords">Очистить</button><span id="examTileCount" class="note" role="status"></span></div><input id="examAnswer" type="hidden" value="'+esc(a.draft||'')+'"></div>';
}
function examWordCount(text){return (String(text).match(/[\p{L}\p{N}]+(?:[’'‑-][\p{L}\p{N}]+)*/gu)||[]).length}
function examSectionSummary(a,s){
  const items=examAttemptItems(a,s),results=items.map((_,i)=>a.answers?.[examKey(s,i)]);
  return {total:items.length,answered:results.filter(Boolean).length,closed:items.filter(i=>i.answer!=null).length,right:results.filter(r=>r?.correct===true).length,openAnswered:results.filter(r=>r&&r.correct===null).length,reviewed:results.filter(r=>r?.correct===null&&r.aiReview).length};
}
function examSummaryMarkup(a){return '<div class="exam-result-grid">'+a.sections.map(s=>{const x=examSectionSummary(a,s);return '<div class="exam-result-card"><h3>'+esc(examSections[s].name)+'</h3><b>'+x.answered+' / '+x.total+'</b><small>Сохранено ответов</small>'+(x.closed?'<p>По ключам: '+x.right+' / '+x.closed+'</p>':'')+(x.openAnswered?'<p>Открытых: '+x.openAnswered+' · AI-разборов: '+x.reviewed+'</p>':'')+'<p>Пропущено: '+(x.total-x.answered)+'</p></div>'}).join('')+'</div>'}
function examPhraseMarkup(item,a){
 const layout=item.phraseLayout,st=examPhraseState(a,item);a.phraseDraft=st;
 let i=0;
 const parts=layout.parts.map(p=>p.fixed!==undefined?'<span class="exam-fixed-word">'+esc(p.fixed)+'</span>':'<button type="button" class="btn exam-slot" data-exam-phrase-slot="'+(i++)+'" aria-label="Пропуск '+i+'">…</button>').join('');
 return '<div class="exam-sentence" lang="en"><p class="note">Заполни пропуски карточками. Некоторые карточки могут быть лишними. Нажми на заполненный пропуск, чтобы вернуть карточку.</p><div class="exam-sentence-target" aria-label="Собираемое предложение">'+parts+'<span class="exam-fixed-word">'+esc(layout.end)+'</span></div><div class="exam-word-bank" aria-label="Карточки">'+layout.tiles.map(t=>'<button type="button" class="btn" data-exam-phrase-token="'+esc(t.id)+'">'+esc(t.text)+'</button>').join('')+'</div><div class="row"><button type="button" class="btn" id="examClearWords">Очистить</button><span id="examTileCount" class="note" role="status"></span></div><input id="examAnswer" type="hidden" value="'+esc(a.draft||'')+'"></div>';
}
function examInput(item,a){
  if(examPhraseItem(a,item))return examPhraseMarkup(item,a);
  if(item.tokens&&examUsesTiles(a))return examSentenceMarkup(item,a);
  if(item.tokens) return '<div class="exam-word-bank">'+item.tokens.map((word,i)=>'<button type="button" class="btn" data-exam-token="'+i+'">'+esc(word)+'</button>').join(' ')+' <button type="button" class="btn" id="examClearWords">Очистить</button></div><label>Составь предложение, используя слова выше, или введи его вручную.<textarea id="examAnswer" lang="en">'+esc(a.draft)+'</textarea></label>';
  if(item.options) return '<fieldset><legend>Выбери ответ</legend>'+item.options.map((value,i)=>'<label><input name="examAnswer" type="radio" value="'+i+'" '+(a.draft===value?'checked':'')+'> '+esc(value)+'</label>').join('')+'</fieldset>';
  return '<label>'+ (a.sections[a.section]===3?'Расшифровка по желанию':'Твой ответ')+'<textarea id="examAnswer" lang="en" '+(a.sections[a.section]===2?'spellcheck="false" autocorrect="off" autocomplete="off"':'')+'>'+esc(a.draft)+'</textarea></label>'+(a.sections[a.section]===2?'<p class="exam-word-count" role="status">Слов: <b id="examWordCount">'+examWordCount(a.draft)+'</b></p>':'');
}
function examShow(){
  const a=examStudioState().active;if(!a)return;
  clearInterval(examClock);examStopPlayback();
  const s=a.sections[a.section];let items;try{items=examAttemptItems(a,s)}catch(error){if(error.code!=='EXAM_BANK_UNAVAILABLE')throw error;examUnavailableActive();return}const item=items[a.pos];
  if(!item){examUnavailableActive();return}
  if(examPhraseItem(a,item)){try{examPhraseState(a,item)}catch{examUnavailableActive();return}}
  if(Date.now()>=a.deadline){examAdvance(true);return}
  const adaptive=examAdaptiveEnabled(a,s),route=examAdaptiveRoute(a,s),moduleStart=adaptive&&route?examRouterSize(s):0;
  const listening=s===1||s===3, full=a.sections.length===4, onePlay=full||(adaptive&&s===1), stage=examWritingStage(a),cloze=examClozeGroup(a,items);
  a.playedAudio??={};
  const heard=!!a.playedAudio[item.audio],responseSeconds=examResponseSeconds(a);
  // Reopening an already played prompt cannot replay it. Resume the response window,
  // or start it if the previous view was closed during the prompt itself.
  if(responseSeconds&&heard&&!a.responseDeadline){a.responseDeadline=Date.now()+responseSeconds*1000;persist()}
  if(responseSeconds&&a.responseDeadline&&Date.now()>=a.responseDeadline){examAdvance(false,true,true);return}
  const audio=item.audio?(onePlay?'<audio id="examPromptAudio" preload="none" src="'+esc(item.audio)+'" hidden></audio><button class="btn" id="examPlayOnce" '+(heard?'disabled':'')+'>'+(heard?'Запись уже звучала':'Прослушать один раз')+'</button><p class="note" id="examAudioStatus"></p>':'<audio id="examPromptAudio" controls preload="metadata" src="'+esc(item.audio)+'"></audio><p class="note" id="examAudioStatus" role="status"></p>'):listening?btn('Прослушать','examSpeak()'):'';
  const oral=s===3?(responseSeconds?'<p class="exam-response-timer">Время ответа: <b id="examResponseClock" class="mono">'+(a.responseDeadline?'':'после записи')+'</b> · до '+responseSeconds+' сек. Нажми запись после окончания вопроса.</p>':'')+'<button class="btn" id="examMic" onclick="examMicrophone()" '+(responseSeconds&&!a.responseDeadline?'disabled':'')+'>Записать голос</button><audio id="examOwnAudio" controls hidden></audio>':'';
  modal('<div class="row"><span class="eyebrow">'+esc(a.title)+'</span><b id="examClock" class="mono"></b></div><h2>'+esc(item.type)+'</h2><div>'+examSections[s].name+' · '+(cloze?(cloze.start+1)+'–'+cloze.end:a.pos+1)+' / '+items.length+(adaptive?' · Модуль '+(route?2:1)+' из 2':stage?' · '+stage.minutes+' мин на блок':'')+'</div><progress class="exam-progress" value="'+(cloze?cloze.end:a.pos+1)+'" max="'+items.length+'" aria-label="Позиция в секции"></progress>'+
    (cloze?'':listening?audio:'<blockquote lang="en" style="white-space:pre-line">'+esc(item.source||'')+'</blockquote>')+
    '<h3 lang="en">'+esc(cloze?'Complete the missing letters in the text.':item.ask)+'</h3>'+oral+(cloze?examClozeMarkup(a,cloze):examInput(item,a))+'<p role="status" id="examMessage"></p>'+
    '<div class="exam-navigation">'+(examUsesTiles(a)&&s===0&&(!full||adaptive)&&a.pos>moduleStart?btn('Назад','examNavigateReading(-1)'):'')+btn('Сохранить и продолжить','examAdvance(false)','primary')+(examUsesTiles(a)?btn('Пропустить','examAdvance(false,true)'):'')+btn('Завершить попытку досрочно','examConfirmFinish()')+'</div>');
  const [ownerId,ownerSection,ownerPos]=[a.id,a.section,a.pos];
  const owner=mediaOwner($('#examClock'),()=>examStudioState().active===a&&examAttemptMatches(ownerId,ownerSection,ownerPos));
  const playOnce=$('#examPlayOnce');
  if(playOnce&&!heard){
    const player=$('#examPromptAudio'),status=$('#examAudioStatus');
    playOnce.onclick=async()=>{if(!owner()||Date.now()>=a.deadline||a.playedAudio[item.audio])return;playOnce.disabled=true;try{await player.play();if(!owner()){player.pause();return}a.playedAudio[item.audio]=true;persist();playOnce.textContent='Запись уже звучала';status.textContent='Воспроизведение';}catch{playOnce.disabled=false;status.textContent='Не удалось загрузить запись. Попробуй ещё раз.'}};
    player.onended=()=>{if(!owner())return;status.textContent='Запись завершена.';if(responseSeconds&&!a.responseDeadline){a.responseDeadline=Date.now()+responseSeconds*1000;persist();const mic=$('#examMic');if(mic)mic.disabled=false;tick()}};
  }
  const promptPlayer=$('#examPromptAudio');
  if(promptPlayer&&!onePlay){
    const status=$('#examAudioStatus');
    const onMissing=()=>{if(owner()&&status)status.textContent='Запись недоступна. Проверь комплект аудио для этой версии задания.'};
    promptPlayer.addEventListener('error',onMissing);if(promptPlayer.error)onMissing();
  }
  if(a.audioId)restoreRecordedAudio($('#examOwnAudio'),a.audioId);
  $('#box').oninput=e=>{
    if(!owner()||Date.now()>=a.deadline)return;
    if(cloze&&e.target.hasAttribute('data-exam-gap')){const i=Number(e.target.dataset.examGap);if(!Number.isInteger(i)||i<0||i>=10)return;a.clozeDraft.values[i]=e.target.value.slice(0,cloze.items[i].answer.length);$('#examClozeCount').textContent=a.clozeDraft.values.filter(v=>v.trim()).length;}
    else if(e.target.id==='examAnswer'){a.draft=e.target.value;const counter=$('#examWordCount');if(counter)counter.textContent=examWordCount(a.draft);}
    else if(e.target.name==='examAnswer') a.draft=item.options[Number(e.target.value)];
    else return;
    persist();
  };
  if(examPhraseItem(a,item)){
    const layout=item.phraseLayout,slotButtons=[...document.querySelectorAll('[data-exam-phrase-slot]')],tokenButtons=[...document.querySelectorAll('[data-exam-phrase-token]')];
    const refresh=()=>{
      const st=examPhraseState(a,item);
      slotButtons.forEach((b,i)=>{const t=layout.tiles.find(t=>t.id===st.slots[i]);b.textContent=t?.text||'…';b.classList.toggle('filled',!!t);b.setAttribute('aria-label','Пропуск '+(i+1)+(t?': '+t.text+', убрать карточку':', пустой'))});
      tokenButtons.forEach(b=>b.disabled=st.slots.includes(b.dataset.examPhraseToken)||st.slots.every(Boolean));
      a.draft=examPhraseLayout.response(layout,st).text;$('#examAnswer').value=a.draft;$('#examTileCount').textContent=st.slots.filter(Boolean).length+' / '+st.slots.length;
    };
    const edit=fn=>{if(!owner()||Date.now()>=a.deadline)return;a.phraseDraft=fn(examPhraseState(a,item));refresh();persist()};
    tokenButtons.forEach(b=>b.onclick=()=>edit(st=>{const n=st.slots.indexOf(null),id=b.dataset.examPhraseToken;return n>=0&&!st.slots.includes(id)?examPhraseLayout.place(layout,st,id,n):st}));
    slotButtons.forEach((b,i)=>b.onclick=()=>edit(st=>examPhraseLayout.remove(layout,st,i)));
    $('#examClearWords').onclick=()=>edit(()=>examPhraseLayout.state(layout));refresh();
  }else if(item.tokens&&examUsesTiles(a)){
    const plan=examSentencePlan(item),slots=a.sentenceTiles,slotButtons=[...document.querySelectorAll('[data-exam-slot]')],tokenButtons=[...document.querySelectorAll('[data-exam-token]')];
    const refresh=()=>{
      slotButtons.forEach((b,i)=>{const t=plan.available.find(t=>t.id===slots[i]);b.textContent=t?.word||'…';b.classList.toggle('filled',!!t);b.setAttribute('aria-label','Пропуск '+(i+1)+(t?': '+t.word+', убрать слово':', пустой'))});
      tokenButtons.forEach(b=>b.disabled=slots.includes(Number(b.dataset.examToken)));
      a.draft=examSentenceText(plan,slots);$('#examAnswer').value=a.draft;$('#examTileCount').textContent=slots.filter(id=>id!==null).length+' / '+slots.length;
    };
    const edit=fn=>{if(!owner()||Date.now()>=a.deadline)return;fn();refresh();persist()};
    tokenButtons.forEach(b=>b.onclick=()=>edit(()=>{const id=Number(b.dataset.examToken),n=slots.indexOf(null);if(n>=0&&!slots.includes(id))slots[n]=id}));
    slotButtons.forEach((b,i)=>b.onclick=()=>edit(()=>{slots[i]=null}));
    $('#examClearWords').onclick=()=>edit(()=>slots.fill(null));refresh();
  }else if(item.tokens){
    const input=$('#examAnswer'), tokens=[...document.querySelectorAll('[data-exam-token]')];
    const refresh=()=>{const used=input.value.trim().split(/\s+/).filter(Boolean);tokens.forEach(b=>{const word=item.tokens[Number(b.dataset.examToken)],n=used.indexOf(word);b.disabled=n>=0;if(n>=0)used.splice(n,1)})};
    tokens.forEach(b=>b.addEventListener('click',()=>{if(!owner()||Date.now()>=a.deadline)return;input.value=(input.value.trim()+' '+item.tokens[Number(b.dataset.examToken)]).trim();input.dispatchEvent(new Event('input',{bubbles:true}));refresh()}));
    $('#examClearWords').addEventListener('click',()=>{if(!owner()||Date.now()>=a.deadline)return;input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));refresh()});
    input.addEventListener('input',refresh);refresh();
  }
  function tick(){const clockEl=$('#examClock');if(!owner()||!clockEl?.isConnected||!$('#modal').open){clearInterval(examClock);return}const t=Math.max(0,Math.ceil((a.deadline-Date.now())/1000));clockEl.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');if(t===0){clearInterval(examClock);examAdvance(true);return}const response=$('#examResponseClock');if(response&&a.responseDeadline){const rt=Math.max(0,Math.ceil((a.responseDeadline-Date.now())/1000));response.textContent=String(rt)+' сек';if(rt===0){clearInterval(examClock);examAdvance(false,true,true)}}}
  examClock=setInterval(tick,250);tick();
}
function examSpeak(){const a=examStudioState().active,item=examAttemptItems(a,a.sections[a.section])[a.pos];if(!window.speechSynthesis){$('#examMessage').textContent='Синтез речи недоступен в этом браузере.';return}const voice=new SpeechSynthesisUtterance(item.source);voice.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(voice)}
function examKey(section,pos){return section+'-'+pos}
function examSaveDraft(a){
  const items=examAttemptItems(a,a.sections[a.section]),item=items[a.pos];
  if(examPhraseItem(a,item)){
    const st=examPhraseState(a,item),result=examPhraseLayout.assess(item.phraseLayout,st,examPhraseKeys(item)),key=examKey(2,a.pos);
    if(result.text)a.answers[key]={text:result.text,audioId:null,correct:result.correct,phraseState:st};
    else delete a.answers[key];
    return;
  }
  const cloze=[31,32].includes(a.runnerVersion)?examClozeGroup(a,items):null;
  if(cloze){const values=examClozeValues(a,cloze);values.forEach((value,i)=>{const key=examKey(0,cloze.start+i),text=value.trim();if(!text){delete a.answers[key];return}a.answers[key]={text,audioId:null,correct:text.toLowerCase()===cloze.items[i].answer.toLowerCase()}});return}
  if(a.draft.trim()||a.audioId){
    const clean=v=>String(v).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,]+$/,'').trim().replace(/\s+/g,' ');
    const keys=item.answer==null?[]:[].concat(item.acceptedAnswers||item.answer);
    a.answers[examKey(a.sections[a.section],a.pos)]={text:a.draft,audioId:a.audioId,correct:keys.length?keys.some(k=>item.options?String(k)===a.draft:clean(k)===clean(a.draft)):null};
  }else if([31,32].includes(a.runnerVersion)&&a.sections[a.section]===0)delete a.answers[examKey(0,a.pos)];
}
async function examAdvance(expired,skip=false,responseExpired=false){
  if(examAdvancing)return;const a=examStudioState().active;if(!a)return;
  const [id,section,pos]=[a.id,a.section,a.pos],token=sessionToken,originalDb=db;examAdvancing=true;
  try{
    const recorded=await examStopRecording();if(db!==originalDb||sessionToken!==token||(!recorded&&!expired&&!responseExpired&&Date.now()<a.deadline)||examStudioState().active!==a||!examAttemptMatches(id,section,pos))return;
    expired=expired||Date.now()>=a.deadline;
    let items;try{items=examAttemptItems(a,a.sections[a.section]);if(examPhraseItem(a,items[a.pos]))examPhraseState(a,items[a.pos]);}catch(error){if(error.code!=='EXAM_BANK_UNAVAILABLE')throw error;examUnavailableActive();return}
    const item=items[a.pos],cloze=examClozeGroup(a,items);
    if(!expired&&!skip&&examPhraseItem(a,item)&&!examPhraseLayout.response(item.phraseLayout,examPhraseState(a,item)).complete){if($('#examMessage'))$('#examMessage').textContent='Заполни все пропуски или пропусти задание.';return}
    if(!expired&&!skip&&!(cloze?examClozeValues(a,cloze).some(v=>v.trim()):a.draft.trim()||a.audioId)){if($('#examMessage'))$('#examMessage').textContent='Выбери, введи или запиши ответ.';return}
    const stage=examWritingStage(a);
    if(!expired&&!skip&&examUsesTiles(a)&&a.sentenceTiles?.some(id=>id===null)){if($('#examMessage'))$('#examMessage').textContent='Заполни все пропуски или пропусти задание.';return}
    examSaveDraft(a);a.draft='';a.audioId=null;a.sentenceTiles=null;a.phraseDraft=null;a.clozeDraft=null;a.responseDeadline=null;if(cloze)a.pos=cloze.end-1;
    const current=a.sections[a.section];
    if(examAdaptiveEnabled(a,current)&&!examAdaptiveRoute(a,current)&&(expired||a.pos+1>=examRouterSize(current))){
      examAdaptiveSelect(a,current);a.pos=examRouterSize(current);examSetDeadline(a);persist();examShow();return;
    }
    if(stage){
      a.pos=expired?stage.end:a.pos+1;
      if(a.pos<12){if(a.pos===stage.end)examSetDeadline(a);persist();examShow();return}
    }
    if(stage? a.pos>=12 : expired||++a.pos>=examAttemptItems(a,a.sections[a.section]).length){
      if(++a.section>=a.sections.length){examFinish();return}
      examBeginSection();
    }else{if(examUsesTiles(a)&&(a.sections.length===1||examAdaptiveEnabled(a,0))&&a.sections[a.section]===0)a.draft=a.answers[examKey(0,a.pos)]?.text||'';persist();examShow()}
  }finally{examAdvancing=false}
}
function examNavigateReading(delta){
  const a=examStudioState().active;
  if(!a||examAdvancing||!examUsesTiles(a)||(a.sections.length!==1&&!examAdaptiveEnabled(a,0))||a.sections[a.section]!==0||Date.now()>=a.deadline)return;
  const items=examAttemptItems(a,0),group=examClozeGroup(a,items);let next=(group?(delta<0?group.start:group.end-1):a.pos)+delta;if(next<(examAdaptiveEnabled(a,0)&&examAdaptiveRoute(a,0)?examRouterSize(0):0)||next>=items.length)return;
  const target=examClozeGroup({...a,pos:next},items);if(target)next=target.start;
  examSaveDraft(a);a.clozeDraft=null;a.pos=next;a.draft=a.answers[examKey(0,next)]?.text||'';a.audioId=null;persist();examShow();
}
async function examConfirmFinish(){
  const a=examStudioState().active;if(!a)return;const [id,section,pos]=[a.id,a.section,a.pos],token=sessionToken,originalDb=db;
  if(!await examStopRecording())return;if(db!==originalDb||sessionToken!==token||examStudioState().active!==a||!examAttemptMatches(id,section,pos))return;clearInterval(examClock);examStopPlayback();
  modal('<h2>Завершить попытку?</h2><p>В истории останутся ответы, которые ты уже дала или записала. Остальные вопросы будут отмечены как пропущенные.</p>'+btn('Вернуться','examShow()')+btn('Завершить и показать разбор','examEndEarly()','primary'));
}
function examEndEarly(){const a=examStudioState().active;if(!a)return;try{examSaveDraft(a)}catch(error){if(error.code!=='EXAM_BANK_UNAVAILABLE')throw error;examUnavailableActive();return}examFinish('interrupted')}
function examUnavailableActive(){
 clearInterval(examClock);examStopPlayback();
 modal('<h2>Версия задания недоступна</h2><p>Ответы и текущий черновик сохранены. Продолжение по другому ключу могло бы исказить результат.</p>'+btn('Оставить попытку сохранённой','closeModal()')+btn('Перенести в историю без перепроверки','examArchiveUnavailable()','primary'));
}
function examArchiveUnavailable(){const a=examStudioState().active;if(!a)return;a.incompleteVersion=true;examFinish('unavailable')}
function examUnavailableReview(a,i){
 const answers=Object.entries(a.answers||{}).map(([key,result])=>{
  const [section,pos]=key.split('-').map(Number);
  return '<p>'+esc(examSections[section]?.name||'Задание')+' '+(Number.isInteger(pos)?pos+1:'')+': '+esc(result.text||'')+(result.audioId&&Number.isInteger(section)&&Number.isInteger(pos)?btn('Моя запись','examReviewAudio(this,'+i+','+section+','+pos+')'):'')+'</p>';
 }).join('');
 modal('<h2>'+esc(a.title)+'</h2><p>Точная версия части заданий недоступна. Показываем сохранённые ответы без повторной оценки.</p>'+answers+(a.draft?'<p>Последний черновик: '+esc(a.draft)+'</p>':'')+(a.audioId?btn('Запись из последнего черновика','examReviewDraftAudio(this,'+i+')'):'')+btn('Закрыть','closeModal()'));
}
async function examReviewDraftAudio(button,i){const id=examStudioState().history[i]?.audioId;if(!id)return;const owner=mediaOwner(button);button.disabled=true;try{const blob=await blobGet(id);if(!owner())return;if(!blob){button.textContent='Запись недоступна';return}releaseMediaPlayback();let player=button.nextElementSibling;if(player?.tagName!=='AUDIO'){player=document.createElement('audio');player.controls=true;button.after(player)}setRecordedAudio(player,blob)}catch{if(owner())button.textContent='Запись недоступна'}finally{if(owner())button.disabled=false}}
function examFinish(reason='completed'){
  clearInterval(examClock);examStopPlayback();const state=examStudioState();if(!state.active)return;
  state.active.finishReason=reason;state.active.finishedAt=new Date().toISOString();state.history.push(state.active);state.active=null;persist();render();examReview(state.history.length-1);
}
function examReview(i){
  const a=examStudioState().history[i];if(!a)return;
  try{if(a.incompleteVersion){examUnavailableReview(a,i);return}for(const section of a.sections)examAttemptItems(a,section)}catch(error){if(error.code!=='EXAM_BANK_UNAVAILABLE')throw error;examUnavailableReview(a,i);return}
  const results=Object.values(a.answers),right=results.filter(x=>x.correct===true).length,closed=a.sections.reduce((sum,s)=>sum+examAttemptItems(a,s).filter(x=>x.answer!=null).length,0),total=a.sections.reduce((sum,s)=>sum+examAttemptItems(a,s).length,0);
  const answeredClosed=results.filter(x=>x.correct!=null).length;
  modal('<h2>'+esc(a.title)+'</h2><p>Ответов сохранено: '+results.length+' из '+total+'. Пропущено: '+(total-results.length)+'. Задания с ключом: '+right+' из '+closed+' верно; отвечено '+answeredClosed+'. Это тренировочный результат, не балл ETS.</p><p class="note">В Build a Sentence проверка сопоставляет ответ с образцом; возможны другие грамматически допустимые варианты. Для открытых ответов используй критерии самопроверки.</p>'+
  a.sections.map(s=>'<h3>'+examSections[s].name+'</h3>'+(s===3&&typeof selfReviewMarkup==='function'&&Object.keys(a.answers||{}).some(k=>k.startsWith('3-'))?'<div class="row"><button class="btn" type="button" onclick="runExamSpeakingReviews(this,'+i+')">Проверить все неоценённые ответы Speaking</button><span class="note" role="status" data-speaking-review-status></span></div>':'')+examAttemptItems(a,s).map((item,j)=>{
    const result=a.answers[examKey(s,j)];
    return '<details><summary>'+ (j+1)+'. '+esc(item.type)+' · '+(!result?'Пропуск':result.correct===true?'Верно':result.correct===false?'Исправить':'Самопроверка')+'</summary><blockquote lang="en" style="white-space:pre-line">'+esc(item.source||'')+'</blockquote><p>'+esc(item.ask)+'</p>'+
    (item.phraseLayout?'<p class="note">Карточки этой версии: '+esc(item.phraseLayout.tiles.map(t=>t.text).join(' · '))+'</p>':'')+
    (result?.text?'<p>Твой ответ: '+esc(result.text)+'</p>':'')+(result?.audioId?btn('Моя запись','examReviewAudio(this,'+i+','+s+','+j+')'):'')+
    (item.answer!=null?'<p>Ответ: '+esc([].concat(item.answer).join(' / '))+'</p>':'')+(item.sampleAnswer?'<p><b>Пример ответа (один из возможных)</b></p><blockquote lang="en">'+esc(item.sampleAnswer)+'</blockquote>':'')+'<p>'+esc(String(item.why||'').replace(/([.!?])\s*([.!?])+$/,'$1'))+'</p>'+(s===3&&result&&typeof selfReviewMarkup==='function'?selfReviewMarkup('exam',i,examKey(s,j),{...item,skill:0},result):'')+'</details>';
  }).join('')).join(''));
}
async function examReviewAudio(button,i,s,j){const id=examStudioState().history[i]?.answers[examKey(s,j)]?.audioId;if(!id)return;const owner=mediaOwner(button);button.disabled=true;try{const blob=await blobGet(id);if(!owner())return;if(!blob){button.textContent='Запись недоступна';return}releaseMediaPlayback();let player=button.nextElementSibling;if(player?.tagName!=='AUDIO'){player=document.createElement('audio');player.controls=true;button.after(player)}setRecordedAudio(player,blob)}catch{if(owner())button.textContent='Запись недоступна'}finally{if(owner())button.disabled=false}}
$('#modal').addEventListener('close',()=>{if($('#modal').open)return;clearInterval(examClock);examStopPlayback();cancelMediaCapture();$('#box').oninput=null});
