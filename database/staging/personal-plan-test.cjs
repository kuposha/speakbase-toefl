'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),p=require('./personal-plan.cjs');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'../../grammar-curriculum-bulk-data.js'),'utf8'),ctx);
const ids=Array.from(ctx.window.grammarBulkCurriculumIds);assert.equal(ids.length,94);
const base={version:1,goal:'general',level:'A1',targetLevel:'C1',minutes:90,days:6,timezone:'Europe/Helsinki',startDate:'2026-12-01',examDate:null};
const a=p.schedule(base,ids);
assert.equal(a.summary.calendarDays,404);assert.equal(a.summary.targetTopics,94);assert.equal(a.summary.scheduledTopics,94);
assert.deepEqual(a.entries.filter(x=>x.kind==='lesson').map(x=>x.grammarId),ids);
assert.equal(a.entries[0].grammarId,'A1-01');assert.equal(a.entries[0].date,base.startDate);
assert.equal(a.entries.filter(x=>x.date==='2026-12-01').length,1);assert.deepEqual(p.schedule(base,ids),a);
for(const level of ['A1','A2','B1','B2','C1'])for(const minutes of [15,30,45,60,90,120])for(const days of [3,4,5,6,7]){
 const plan=p.schedule({...base,level,minutes,days},ids);assert.equal(plan.summary.remainingTopics,0);
 assert.equal(plan.entries[0].grammarId,level+'-01');assert.ok(plan.entries.every(x=>x.minutes===0||x.minutes===minutes));
 assert.equal(new Set(plan.entries.map(x=>x.id)).size,plan.entries.length);
 for(let i=0;i+7<=plan.entries.length;i+=7)assert.equal(plan.entries.slice(i,i+7).filter(x=>x.minutes>0).length,days);
 for(const id of ids.filter(id=>id>=level+'-01')){
  const slots=plan.entries.filter(x=>x.grammarId===id&&['lesson','continuation'].includes(x.kind));
  assert.equal(slots.length,Math.ceil(90/minutes));assert.deepEqual(slots.map(x=>x.part),Array.from({length:slots.length},(_,i)=>i+1));
 }
}
const short=p.schedule({...base,goal:'exam',minutes:15,days:3,examDate:'2027-01-15'},ids);
assert.ok(short.summary.remainingTopics>0);assert.equal(short.summary.completeSchedule,false);
assert.equal(short.entries.find(x=>x.date==='2027-01-13').kind,'readiness');assert.equal(short.entries.find(x=>x.date==='2027-01-14').kind,'rest');assert.equal(short.entries.find(x=>x.date==='2027-01-15').kind,'exam');
assert.ok(short.entries.filter(x=>x.date>'2027-01-15').every(x=>x.kind==='after_exam'));
const b=p.schedule({...base,level:'B1',targetLevel:'B2',startDate:'2027-03-05'},ids);assert.equal(b.summary.targetTopics,43);assert.equal(b.entries[0].grammarId,'B1-01');
assert.throws(()=>p.catalog(ids.slice().reverse()));assert.throws(()=>p.schedule({...base,startDate:'2026-02-31'},ids));const revised=p.revise(a,{...base,minutes:30,days:4},ids,{today:'2026-12-03',protectedDates:['2026-12-06']});
assert.deepEqual(revised.entries.filter(x=>x.date<='2026-12-06'),a.entries.filter(x=>x.date<='2026-12-06'));
assert.ok(revised.entries.filter(x=>x.date>'2026-12-06'&&x.minutes>0).every(x=>x.minutes===30));
assert.equal(revised.summary.remainingTopics,0);assert.equal(new Set(revised.entries.filter(x=>x.kind==='lesson').map(x=>x.grammarId)).size,94);
const slow=p.schedule({...base,minutes:15},ids),changed=p.revise(slow,{...base,minutes:60},ids,{today:base.startDate});
assert.deepEqual(changed.entries[0],slow.entries[0]);assert.equal(changed.entries[1].grammarId,'A1-01');assert.equal(changed.entries[1].part,2);
assert.equal(changed.summary.remainingTopics,0);
const again=p.revise(changed,{...base,minutes:90},ids,{today:'2026-12-03'});assert.deepEqual(again.entries.slice(0,3),changed.entries.slice(0,3));assert.equal(again.summary.remainingTopics,0);
assert.throws(()=>p.revise(short,{...short.settings,examDate:'2026-12-04'},ids,{today:'2026-12-03'}),/conflicts/);
assert.deepEqual(p.revise(a,base,ids,{today:base.startDate}),a);
console.log('PASS 150 combinations of actual 94-topic curriculum, 404-day baseline, independent dates, budget continuation, explicit exam shortfall, protected dates');
