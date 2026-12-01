'use strict';
const data=globalThis.SPEAKBASE_REVIEW_DATA,L=globalThis.ReviewLedger,$=id=>document.getElementById(id);
let log=L.empty(data,''),cursor=0,dirty=false;
const msg=s=>{$('message').textContent=s;};
const el=(tag,text,parent)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(parent)parent.append(e);return e;};
const btn=(parent,text,action)=>{const e=el('button',text,parent);e.type='button';e.addEventListener('click',action);return e;};
function labelInput(parent,label,type,value){const l=el('label',label+' ',parent),i=el('input',undefined,l);i.type=type;if(value!==undefined)i.value=value;return i;}
function details(parent,title,value){const d=el('details',undefined,parent);el('summary',title,d);el('pre',typeof value==='string'?value:JSON.stringify(value,null,2),d);return d;}
function audioPlayer(parent,a){const p=el('audio',undefined,parent);p.controls=true;p.preload='none';p.src=a.path;}
function summary(){const v=log.reviewer.trim()?L.validate(data,log):{itemReviewed:log.items.length,audioReviewed:log.audio.length,itemIssues:0,audioIssues:0};$('progress').textContent='Задания: '+v.itemReviewed+'/'+data.items.length+' · аудио: '+v.audioReviewed+'/'+data.audio.length+' · замечания: '+(v.itemIssues+v.audioIssues)+' · релиз не разрешён';}
function filtered(){const mode=$('mode').value,s=$('section').value,f=Number($('form').value),pending=$('pending').checked,changed=$('changed').checked;const seen=new Set(log[mode].map(x=>x.id));if(mode==='items')return data.items.filter(x=>(!s||x.section===s)&&(!f||x.form===f)&&(!pending||!seen.has(x.id))&&(!changed||x.changed));const ids=new Set(data.items.filter(x=>(!s||x.section===s)&&(!f||x.form===f)).map(x=>x.id));return data.audio.filter(x=>x.uses.some(id=>ids.has(id))&&(!pending||!seen.has(x.id))&&(!changed||x.priority));}
function save(mode,d){const next={...log,[mode]:log[mode].filter(x=>x.id!==d.id).concat(d)};next.reviewer=$('reviewer').value.trim();try{L.validate(data,next);log=next;dirty=true;msg('Решение сохранено в текущем сеансе. Скачай JSON перед закрытием.');render();}catch(e){msg(e.message);}}
function noteBox(parent,old){el('label','Обоснование (обязательно)',parent);const n=el('textarea',undefined,parent);n.maxLength=4000;n.value=old?.note||'';return n;}
function task(parent,x){
 const old=log.items.find(d=>d.id===x.id);
 el('h2',x.id+' · '+x.type,parent);el('p',x.changed?'Изменённый кандидат':'Без изменений относительно действующего банка',parent).className='meta';
 el('p',x.item.source,parent).className='source';el('p',x.item.ask,parent);
 if(x.audioId)audioPlayer(parent,data.audio.find(a=>a.id===x.audioId));
 let choice=old?.choice??null,revealed=false,typed=null;const mode=L.mode(x);const answer=el('div',undefined,parent);answer.id='choices';
 if(x.item.options)x.item.options.forEach((v,i)=>{const l=el('label',undefined,answer);l.className='choice';const radio=el('input',undefined,l);radio.type='radio';radio.name='review-choice';radio.checked=choice===i;radio.addEventListener('change',()=>choice=i);l.append(document.createTextNode(' '+v));});
 if(mode==='sentence'){
  el('p','Слова в исходном порядке карточек (используй каждое ровно один раз):',answer);
  const tokens=el('div',undefined,answer);tokens.className='tokens';x.item.tokens.forEach(v=>el('span',v,tokens));
 }
 if(mode==='gap'||mode==='sentence'){typed=labelInput(answer,mode==='gap'?'Введи недостающие буквы':'Составь предложение','text',old?.response||'');typed.maxLength=2000;typed.id='typed-answer';}
 const area=el('div',undefined,parent);area.hidden=true;
 const reveal=btn(parent,'Показать ключ и материалы для сверки',()=>{if(x.item.options&&choice===null){msg('Сначала выбери свой ответ, не глядя на ключ.');return;}if(typed&&!typed.value.trim()){msg('Сначала введи свой ответ, не глядя на ключ.');return;}revealed=true;area.hidden=false;reveal.disabled=true;answer.querySelectorAll('input').forEach(i=>i.disabled=true);});
 const key=x.item.answer!==undefined?x.item.answer:x.item.sampleAnswer!==undefined?x.item.sampleAnswer:x.item.model!==undefined?x.item.model:'Открытое задание: проверяй корректность инструкции и критериев, а не один обязательный ответ.';
 el('h3','Ключ / образец',area);el('p',typeof key==='string'?key:JSON.stringify(key),area);if(x.item.acceptedAnswers)details(area,'Все принимаемые варианты',x.item.acceptedAnswers);
 el('p',x.item.why||'Нет отдельного объяснения в банке.',area);if(x.evidence)el('p','Фрагмент источника: '+x.evidence,area);
 details(area,'Полные параметры задания',x.item);if(x.previous)details(area,'Предыдущая версия',x.previous);
 const n=noteBox(area,old),actions=el('div',undefined,area);actions.className='controls';
 for(const [status,label] of [['pass','Принять задание'],['issue','Есть замечание']])btn(actions,label,()=>{if(!revealed)return;save('items',{id:x.id,itemHash:x.itemHash,choice,response:typed?typed.value.trim():null,status,note:n.value.trim()});});
}
function sound(parent,x){
 const old=log.audio.find(d=>d.id===x.id);
 el('h2',x.id,parent);el('p',x.priority?'Приоритетная новая озвучка':'Исходная озвучка',parent).className='meta';el('p','Задания: '+x.uses.join(', '),parent);
 audioPlayer(parent,x);details(parent,'Точный текст записи',x.source);
 const listened=labelInput(parent,'Подтверждаю, что прослушал(а) запись целиком','checkbox');listened.checked=old?.listened===true;
 function selector(label,value){const l=el('label',label+' ',parent),s=el('select',undefined,l);for(const [v,t] of [['','Выбрать'],['pass','Соответствует'],['issue','Есть проблема']]){const o=el('option',t,s);o.value=v;}s.value=value||'';return s;}
 const transcript=selector('Точность произнесённого текста',old?.transcript),naturalness=selector('Разборчивость и естественность',old?.naturalness),n=noteBox(parent,old);
 btn(parent,'Сохранить проверку аудио',()=>save('audio',{id:x.id,audioHash:x.audioHash,sourceHash:x.sourceHash,transcript:transcript.value,naturalness:naturalness.value,listened:listened.checked,note:n.value.trim()}));
}
function render(){const rows=filtered(),parent=$('card');cursor=Math.max(0,Math.min(cursor,rows.length-1));parent.replaceChildren();$('position').textContent=rows.length?(cursor+1)+' / '+rows.length:'0 / 0';$('prev').disabled=!rows.length||cursor===0;$('next').disabled=!rows.length||cursor===rows.length-1;if(!rows.length)el('p','Нет записей по выбранным фильтрам.',parent);else ($('mode').value==='items'?task:sound)(parent,rows[cursor]);summary();}
$('version').textContent=data.bankVersion+' · '+data.kitId;
for(let f=1;f<=24;f++){const o=el('option',String(f),$('form'));o.value=String(f);}
for(const id of ['mode','section','form','pending','changed'])$(id).addEventListener('change',()=>{cursor=0;render();});
$('reviewer').addEventListener('change',()=>{if(log.items.length||log.audio.length){$('reviewer').value=log.reviewer;msg('Для другого проверяющего открой новый сеанс; автор сохранённых решений не меняется.');}else log.reviewer=$('reviewer').value.trim();summary();});
$('prev').onclick=()=>{cursor--;render();};$('next').onclick=()=>{cursor++;render();};
$('export').onclick=()=>{try{const next={...log,reviewer:$('reviewer').value.trim()};L.validate(data,next);const url=URL.createObjectURL(new Blob([JSON.stringify(next,null,2)+'\n'],{type:'application/json'})),a=el('a');a.href=url;a.download='speakbase-review-'+data.kitId.slice(0,12)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);dirty=false;msg('Журнал подготовлен к скачиванию.');}catch(e){msg(e.message);}};
$('import').onchange=async()=>{try{const f=$('import').files[0];if(!f)return;if(f.size>20*1024*1024)throw Error('Слишком большой журнал.');if(dirty&&!confirm('Заменить текущий несохранённый журнал?'))return;const next=JSON.parse(await f.text());L.validate(data,next);log=next;$('reviewer').value=log.reviewer;dirty=false;cursor=0;render();msg('Журнал проверен и загружен.');}catch(e){msg(e.message);}finally{$('import').value='';}};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
render();
