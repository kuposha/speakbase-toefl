/* Full A1-C1 curriculum catalogue and route for all permanent lesson IDs. */
(function(){
  const previousGrammarLibraryView = window.grammarLibraryView;
  const bulkLessons = Array.isArray(window.grammarBulkLessons) ? window.grammarBulkLessons : [];
  const byId = new Map(bulkLessons.map(lesson => [lesson.id, lesson]));
  const curriculumIds = window.grammarBulkCurriculumIds || [];

  bulkLessons.forEach(lesson => window.GrammarLessonEngine.register(lesson));

  function esc(value){
    return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }
  function a101Card(){
    const state=courseState().grammarLessons?.['A1-01']?window.grammarPilotState('A1-01'):null;
    const answered=Object.keys(state?.answers||{}).length;
    const label=state?.mode==='results'?'Повторить урок':answered?'Продолжить ('+answered+'/27)':'Начать урок';
    return '<section class="panel a105-launch"><div><div class="eyebrow">A1</div><h3>Sentence building and basic word order</h3><p>Подлежащее, глагол, модели простого предложения и базовый порядок слов.</p></div><button class="primary" onclick="openGrammarA101()">'+label+'</button></section>';
  }
  function a105Card(){
    return '<section class="panel a105-launch"><div><div class="eyebrow">A1</div><h3>Present Simple — affirmative</h3><p>Утвердительные предложения, формы глагола и согласование подлежащего со сказуемым.</p></div><button class="primary" onclick="openGrammarA105()">Открыть урок</button></section>';
  }
  function cardFor(id){
    if(id==='A1-01')return a101Card();
    if(id==='A1-02')return window.GrammarLessonEngine.card('A1-02');
    if(id==='A1-05')return a105Card();
    return window.GrammarLessonEngine.card(id);
  }
  function catalog(){
    const levels=['A1','A2','B1','B2','C1'];
    const blocks=levels.map((level,index)=>{
      const ids=curriculumIds.filter(id=>id.startsWith(level+'-'));
      const title=level+' · '+ids.length+' тем';
      return '<details class="grammar-curriculum-level" '+(index===0?'open':'')+'><summary>'+title+'</summary><div class="grammar-curriculum-grid">'+ids.map(cardFor).join('')+'</div></details>';
    }).join('');
    return '<section class="panel a105-hero"><div class="eyebrow">Полная программа A1–C1</div><h2>Мой курс</h2><p>Последовательно изучай темы от базовых конструкций до академической грамматики. Можно вернуться к любому уроку и закрепить материал.</p><div class="a105-meta"><span>5 уровней</span><span>94 темы</span><span>Теория и практика</span></div></section>'+blocks;
  }
  window.grammarBulkCurriculumView = catalog;
  window.grammarLibraryView = function(){
    const cs=courseState();
    const active=cs.activeGrammarLessonId;
    if(active && window.GrammarLessonEngine.has(active))return window.GrammarLessonEngine.view(active);
    if(active==='A1-01' || (!active && cs.grammarA105?.mode && cs.grammarA105.mode!=='catalog'))return previousGrammarLibraryView();
    return catalog();
  };
})();
