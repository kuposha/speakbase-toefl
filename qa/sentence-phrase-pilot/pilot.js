'use strict';
const L=globalThis.SpeakBasePhraseLayout,data=globalThis.SB_PHRASE_PILOT,$=id=>document.getElementById(id);
let index=0,layout,saved;
function render(){
 $('context').textContent=data[index].source;$('target').replaceChildren();$('tiles').replaceChildren();let i=0;
 for(const p of layout.parts){
  if(p.fixed!==undefined){const span=document.createElement('span');span.className='fixed';span.textContent=p.fixed;$('target').append(span);continue;}
  const pos=i++,id=saved.slots[pos],b=document.createElement('button');b.type='button';b.className='slot';b.dataset.slot=String(pos);b.textContent=id?layout.tiles.find(t=>t.id===id).text:'…';b.setAttribute('aria-label','Пропуск '+(pos+1)+': '+b.textContent);b.disabled=id===null;b.onclick=()=>{saved=L.remove(layout,saved,pos);render()};$('target').append(b);
 }
 const end=document.createElement('span');end.textContent=layout.end;$('target').append(end);
 for(const t of layout.tiles){const b=document.createElement('button');b.type='button';b.dataset.tile=t.id;b.textContent=t.text;b.disabled=saved.slots.includes(t.id)||saved.slots.every(Boolean);b.onclick=()=>{const pos=saved.slots.indexOf(null);if(pos!==-1)saved=L.place(layout,saved,t.id,pos);render()};$('tiles').append(b);}
 $('check').disabled=!saved.slots.every(Boolean);$('status').textContent='Заполнено: '+saved.slots.filter(Boolean).length+' / '+saved.slots.length;
}
function load(){index=Number($('item').value);layout=data[index].layout;saved=L.state(layout);render();}
data.forEach((r,i)=>{const o=document.createElement('option');o.value=i;o.textContent=r.layout.id;$('item').append(o);});$('item').onchange=load;$('clear').onclick=()=>{saved=L.state(layout);render()};$('check').onclick=()=>{$('status').textContent=L.assess(layout,saved,data[index].keys).correct?'Верно.':'Проверь порядок и выбранные карточки.'};load();