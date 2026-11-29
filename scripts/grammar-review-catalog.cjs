// Rebuild the local review catalogue from the same registrations as the browser.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const ctx = vm.createContext({window: {}});
for (const file of ['grammar-lesson-engine','grammar-a1-02-ui','grammar-a1-05-ui','grammar-curriculum-bulk-data','grammar-curriculum-bulk-ui','grammar-toefl-production-data','grammar-toefl-links']) {
  vm.runInContext(fs.readFileSync(path.join(root,file+'.js'),'utf8'),ctx);
}
const app = ctx.window;
const catalog = {};
for (const id of app.grammarBulkCurriculumIds) {
  const lesson = app.grammarPilotLessons[id] || app.GrammarLessonEngine.config(id);
  const items = {};
  for (const item of lesson.items) {
    if (item.open) items[item.id] = {prompt:item.prompt, rubric:item.rubric};
    else if (!item.answer || !item.why) throw Error(id+'/'+item.id+' has no key or explanation');
  }
  if (!Object.keys(items).length) throw Error(id+' lacks open practice');
  for (const format of ['email','discussion','interview']) {
    const task = app.GrammarToefl.productionTask(id,format);
    items[format] = {prompt:task.ask, rubric:task.rubric, source:task.source || '', format};
  }
  catalog[id] = {title:lesson.title, goals:lesson.outcomes || [lesson.title], items};
}
const output = JSON.stringify(catalog,null,2)+'\n';
const dest = path.join(root,'ai-engine','grammar-catalog.json');
if (process.argv.includes('--check')) {
  if (output !== fs.readFileSync(dest,'utf8')) throw Error('Grammar catalogue is stale');
} else fs.writeFileSync(dest,output);
console.log(Object.keys(catalog).length+' lessons, '+Object.values(catalog).reduce((n,l)=>n+Object.keys(l.items).length,0)+' open items');
