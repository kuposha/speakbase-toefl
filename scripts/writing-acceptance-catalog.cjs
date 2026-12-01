'use strict';
// Export current task/model pairs directly from the actual bank, not a second hand-maintained bank.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),ctx);
const tasks=JSON.parse(vm.runInContext('JSON.stringify(Array.from({length:24},(_,f)=>examItems(f,2).slice(10)))',ctx));
const cases=tasks.flatMap((form,i)=>form.map((item,j)=>{
 if(item.type!==['Write an Email','Write for an Academic Discussion'][j]||typeof item.model!=='string'||!item.model.trim())throw Error('Missing writing model '+(i+1)+'/'+j);
 return {id:`W${String(i+1).padStart(2,'0')}-${j===0?'email':'discussion'}-model`,form:i+1,position:j+10,expectation:'model',payload:{task_type:j===0?'write_email':'academic_discussion',prompt:[item.source,item.ask].join('\n\n'),response:item.model}};
}));
const data=JSON.stringify({version:'writing-practice-2',cases},null,2)+'\n',out=path.join(root,'ai-engine','writing-model-cases.json');
if(process.argv.includes('--check')){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==data)throw Error('Writing acceptance catalog is stale');console.log('PASS 48 actual Writing model cases');}
else{fs.writeFileSync(out,data);console.log('Exported '+cases.length+' cases');}
