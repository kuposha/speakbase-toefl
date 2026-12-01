'use strict';
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SpeakBasePhraseLayout=api;})(globalThis,function(){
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
});