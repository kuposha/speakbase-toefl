const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const name of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(name,'utf8'),c);
const runner=fs.readFileSync(process.env.SPEAKBASE_EXAM_RUNNER||'exam-studio.js','utf8');
const end=runner.indexOf('function examCounts');
assert.ok(end>0);
vm.runInContext(runner.slice(0,end),c);
const stats=vm.runInContext(`JSON.stringify((()=>{
 const revisions=[readingRevision20261126Packet2,readingRevision20261126Packet3,readingRevision20261126Packet4,readingRevision20261126Packet5,readingRevision20261126Packet6,readingRevision20261126Packet7,readingRevision20261126Packet8];
 const versions=revisions.map(r=>r.previousBankVersion).concat(revisions.at(-1).proposedBankVersion);
 if(new Set(versions).size!==8||examBankVersion!=='20261128-speaking29'||versions.at(-1)!=='20261126-academic8')throw Error('Version chain mismatch');
 let checked=0,archived=0,legacyCount=0;
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(let j=0;j<revisions.length;j++){
  const r=revisions[j];if(j&&revisions[j-1].proposedBankVersion!==r.previousBankVersion)throw Error('Broken revision chain');
  let count=0;
  for(const [form,slots] of Object.entries(r.slots))for(const [pos,item] of Object.entries(slots)){
   if(!(Number(form)>=0&&Number(form)<24&&Number(pos)>=0&&Number(pos)<50&&item.source&&item.ask&&item.why&&new Set(item.options).size===4&&item.options.includes(item.answer)))throw Error('Invalid archived item');
   count++;
  }
  if(count!==15)throw Error('Unexpected packet size');archived+=count;
 }
 for(let f=0;f<24;f++){
  const current=examAttemptItems({form:f,bankVersion:versions.at(-1)},0);
  if(current.length!==50)throw Error('Current bank size');
  for(let v=0;v<versions.length;v++){
   const actual=examAttemptItems({form:f,bankVersion:versions[v]},0);
   for(let p=0;p<50;p++){
    // Earliest subsequent change stores the requested historical item.
    const expected=revisions.slice(v).find(r=>r.slots[f]?.[p])?.slots[f][p]||current[p];
    if(!equal(actual[p],expected))throw Error('Version mismatch '+versions[v]+'/'+f+'/'+p);checked++;
   }
  }
  const legacy=examAttemptItems({form:f},0);
  const earliest=examAttemptItems({form:f,bankVersion:versions[0]},0);
  for(let p=0;p<50;p++){
   const old=legacyReading20261126.slots[f]?.[p];
   if(old){const {sourceIndex,...fields}=old; if(!equal(legacy[p],{...fields,source:legacyReading20261126.sources[sourceIndex]}))throw Error('Legacy slot mismatch');legacyCount++;}
   else if(!equal(legacy[p],earliest[p]))throw Error('Legacy fallback mismatch');
   checked++;
  }
 }
 let rejected=false;try{examAttemptItems({form:0,bankVersion:'unrecognised-test-version'},0)}catch(e){rejected=true}
 if(!rejected)throw Error('Unknown version silently regraded');
 return {checked,archived,legacyCount};
})())`,c);
const result=JSON.parse(stats);assert.equal(result.checked,10800);assert.equal(result.archived,105);assert.equal(result.legacyCount,222);
console.log('Reading history: '+result.checked+' versioned slot checks; '+result.archived+' revision items; '+result.legacyCount+' original slots; unknown version rejected.');
