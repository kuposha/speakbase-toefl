'use strict';
(function(global){
 const validStatus=s=>['pass','issue'].includes(s);
 const text=(x,max)=>typeof x==='string'&&x.trim().length>0&&x.length<=max;
 function validate(data,log){
  if(!log||log.schema!==1||log.kitId!==data.kitId||log.sourceHash!==data.sourceHash||log.bankVersion!==data.bankVersion||log.activationAllowed!==false||!text(log.reviewer,100))throw Error('Журнал относится к другой версии или не указан проверяющий.');
  if(!Array.isArray(log.items)||!Array.isArray(log.audio))throw Error('Некорректный формат журнала.');
  const known=new Map(data.items.map(x=>[x.id,x])),sound=new Map(data.audio.map(x=>[x.id,x])),seen=new Set();
  for(const d of log.items){
   const x=known.get(d.id);if(!x||seen.has(d.id)||d.itemHash!==x.itemHash||!validStatus(d.status)||!text(d.note,4000))throw Error('Некорректное решение по заданию: '+d.id);
   seen.add(d.id);
   if(x.item.options){if(!Number.isInteger(d.choice)||d.choice<0||d.choice>=x.item.options.length)throw Error('Не выбран независимый ответ: '+d.id);if(d.status==='pass'&&x.item.options[d.choice]!==x.item.answer)throw Error('Ответ проверяющего не совпадает с ключом: '+d.id);}
   else if(d.choice!==null)throw Error('Лишний ответ для открытого задания: '+d.id);
  }
  seen.clear();
  for(const d of log.audio){const x=sound.get(d.id);if(!x||seen.has(d.id)||d.audioHash!==x.audioHash||d.sourceHash!==x.sourceHash||!validStatus(d.transcript)||!validStatus(d.naturalness)||d.listened!==true||!text(d.note,4000))throw Error('Некорректное решение по аудио: '+d.id);seen.add(d.id);}
  return {itemReviewed:log.items.length,itemIssues:log.items.filter(x=>x.status==='issue').length,audioReviewed:log.audio.length,audioIssues:log.audio.filter(x=>x.transcript==='issue'||x.naturalness==='issue').length,coverageComplete:log.items.length===data.items.length&&log.audio.length===data.audio.length,activationAllowed:false};
 }
 const empty=(data,reviewer)=>({schema:1,kitId:data.kitId,sourceHash:data.sourceHash,bankVersion:data.bankVersion,reviewer,items:[],audio:[],activationAllowed:false});
 const api={validate,empty};if(typeof module==='object'&&module.exports)module.exports=api;else global.ReviewLedger=api;
})(globalThis);
