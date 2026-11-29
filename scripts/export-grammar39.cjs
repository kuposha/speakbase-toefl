'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const context=vm.createContext({window:{}});vm.runInContext(read('grammar-curriculum-bulk-data.js'),context);
const lessons=JSON.parse(JSON.stringify(context.window.grammarBulkLessons)).map(({id,title,items})=>({id,title,items}));
function extract(file,variable){const src=read(file),match=src.match(new RegExp('const '+variable+'\\s*=\\s*(\\[[\\s\\S]*?\\n\\s*\\]);'));assert(match,variable);return JSON.parse(JSON.stringify(vm.runInNewContext('('+match[1]+')')));}
for(const [id,title,file,variable] of [['A1-01','Sentence building and basic word order','grammar-a1-05-ui.js','a101Items'],['A1-02','Subject pronouns and verb be — affirmative','grammar-a1-02-ui.js','items'],['A1-05','Present Simple: affirmative','grammar-a1-05-ui.js','a105Items']])lessons.push({id,title,items:extract(file,variable)});
lessons.sort((a,b)=>a.id.localeCompare(b.id));assert.equal(lessons.length,94);assert.equal(new Set(lessons.map(x=>x.id)).size,94);
for(const lesson of lessons){assert.equal(new Set(lesson.items.map(x=>x.id)).size,lesson.items.length);for(const q of lesson.items){assert.ok(q.prompt&&q.group,lesson.id+' '+q.id);if(q.open){assert.ok(q.rubric?.length);continue}assert.ok(q.answer&&q.why,lesson.id+' '+q.id);if(q.options)assert.ok(q.options.includes(q.answer),lesson.id+' '+q.id);if(q.accepted)assert.ok(q.accepted.includes(q.answer),lesson.id+' '+q.id);}}
process.stdout.write(JSON.stringify(lessons));
