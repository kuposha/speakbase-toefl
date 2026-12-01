(function(){
  const URL_KEY='speakbase.ai.endpoint',TOKEN_KEY='speakbase.ai.token';
  const labels={
    task_fulfilment:'Выполнение задания',elaboration:'Развитие ответа',organization_register:'Организация и тон',
    grammar:'Грамматика',vocabulary:'Словарь',relevance:'Релевантность теме',coherence:'Связность',
    task_response:'Ответ на вопрос',task_fulfilment:'Выполнение задания',grammar_accuracy:'Грамматическая точность',target_control:'Целевая конструкция',past_simple_control:'Владение Past Simple',naturalness:'Естественность формулировок',fluency_pace:'Беглость и темп',
    pronunciation_intelligibility:'Произношение и разборчивость',grammar_vocabulary:'Грамматика и словарь'
  };
  const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const config=()=>({url:(localStorage.getItem(URL_KEY)||'').replace(/\/+$/,''),token:localStorage.getItem(TOKEN_KEY)||''});
  // A token and learner content may only be sent to a plain loopback origin
  // or an explicitly configured encrypted origin. Never follow redirects.
  function aiOrigin(value){
    const raw=String(value||'').trim();
    if(!/^https?:\/\/[^\s\\/?#@]+\/*$/i.test(raw))return null;
    try{
      const u=new URL(raw);
      if(u.username||u.password||u.search||u.hash||u.pathname!=='/'||u.hostname.includes('*'))return null;
      if(u.protocol==='https:')return u.origin;
      if(u.protocol==='http:'&&['127.0.0.1','localhost','[::1]'].includes(u.hostname))return u.origin;
    }catch{}
    return null;
  }
  const invalidOriginMessage='Разрешён только HTTPS-адрес AI-сервиса или локальный HTTP (127.0.0.1, localhost). Укажи адрес без пути, параметров и логина.';
  const pendingRequests=new Set();
  const reviewing = new WeakSet();
  let activeReview=null; // One heavy review at a time per browser tab.
  function newAIRequest(timeout){
    const controller=new AbortController();let rejectAbort;
    const cancelled=new Promise((_,reject)=>{rejectAbort=reject});
    // A caller can cancel before the first network await.
    cancelled.catch(()=>{});
    const request={signal:controller.signal,wait:promise=>Promise.race([promise,cancelled]),cancel(message='Проверка отменена. Ответ сохранён.'){
      if(controller.signal.aborted)return;rejectAbort(new Error(message));controller.abort();
    },finish(){clearTimeout(timer);pendingRequests.delete(request)}};
    const timer=setTimeout(()=>request.cancel('AI-сервис не ответил вовремя. Ответ сохранён; можно повторить проверку.'),timeout);
    pendingRequests.add(request);return request;
  }
  window.cancelAIRequests=()=>{for(const r of pendingRequests)r.cancel()};
  function aiHTTPError(status){
    const messages={
      401:'AI-сервис отклонил токен. Проверь настройки подключения.',
      403:'AI-сервис не разрешил запрос. Проверь настройки подключения.',
      413:'Ответ или запись слишком велики для проверки.',
      422:'AI-сервис не принял формат задания или ответа. Проверь версию приложения.',
      429:'AI-сервис занят другой проверкой. Повтори вручную после её завершения.',
      502:'Модель не смогла подготовить корректный разбор. Оценка не выставлена.',
      503:'Модель недоступна или не успела ответить. Оценка не выставлена.',
      504:'Истекло время ожидания AI-сервиса. Оценка не выставлена.'
    };
    return Error((messages[status]||'AI-сервис не смог выполнить запрос.')+' Ответ сохранён.');
  }
  async function fetchAI(request,url,options){
    if(request.signal.aborted)throw Error('Проверка отменена.');
    let response;
    try{
      response=await request.wait(fetch(url,{...options,signal:request.signal,redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'}));
    }catch(error){
      if(request.signal.aborted)throw error;
      throw Error('Нет соединения с AI-сервисом. Проверь доступность сервиса и повтори вручную. Ответ сохранён.');
    }
    // Never render proxy error pages, arbitrary detail strings, or network
    // exceptions that may contain addresses or other sensitive information.
    if(!response.ok)throw aiHTTPError(response.status);
    let data;
    try{data=await request.wait(response.json())}
    catch(error){
      if(request.signal.aborted)throw error;
      throw Error('AI-сервис вернул нечитаемый ответ. Оценка не выставлена. Ответ сохранён.');
    }
    return {response,data};
  }
  function settingsMarkup(){
    const current=config();
    return '<div class="ai-settings"><h2>Бесплатная локальная AI-проверка</h2><p>Оценка Grammar, Writing и Speaking выполняется локальными моделями на компьютере. Платные API не используются.</p><label>Адрес AI-сервиса<input id="aiEndpoint" type="url" placeholder="https://...trycloudflare.com" value="'+escapeHTML(current.url)+'"></label><label>Локальный токен<input id="aiToken" type="password" autocomplete="off" placeholder="Скопируй из ai-engine/.env" value="'+escapeHTML(current.token)+'"></label><p class="note">Для локального preview адрес обычно http://127.0.0.1:8765. На GitHub Pages и телефоне нужен согласованный HTTPS-адрес AI, разрешённый в сборке. Не открывай порты 8765/11434 напрямую в интернет.</p><div class="ai-settings-actions"><button class="secondary" type="button" onclick="checkAIConnection()">Проверить соединение</button><button class="primary" type="button" onclick="saveAISettings()">Сохранить</button></div><p id="aiConnectionStatus" class="note" role="status"></p></div>';
  }
  window.configureAI=function(){if(typeof modal==='function')modal(settingsMarkup());else alert('Настройка AI недоступна в этой версии интерфейса.');};
  window.saveAISettings=function(){
    const url=aiOrigin(document.getElementById('aiEndpoint')?.value);
    const token=(document.getElementById('aiToken')?.value||'').trim();
    if(!url){alert(invalidOriginMessage);return}
    if(!token){alert('Вставь локальный токен из файла ai-engine/.env.');return}
    localStorage.setItem(URL_KEY,url);localStorage.setItem(TOKEN_KEY,token);
    const status=document.getElementById('aiConnectionStatus');if(status)status.textContent='Настройки сохранены на этом устройстве.';
  };
  window.checkAIConnection=async function(){
    const url=aiOrigin(document.getElementById('aiEndpoint')?.value??config().url);
    const status=document.getElementById('aiConnectionStatus');
    if(!url){if(status)status.textContent=invalidOriginMessage;return}
    if(location.protocol==='https:'&&url.startsWith('http://')){if(status)status.textContent='Страница открыта по HTTPS: браузер заблокирует HTTP-сервис. Нужен HTTPS-туннель.';return}
    if(status)status.textContent='Проверяю локальный сервис…';
    const token=(document.getElementById('aiToken')?.value||config().token).trim();
    const request=newAIRequest(10000);
    try{
      const {response,data}=await fetchAI(request,url+'/health',{method:'GET',headers:{'X-Speakbase-Token':token}});
      if(!response.ok)throw new Error('HTTP '+response.status);
      if(status)status.textContent='Сервис отвечает. Модель текста: '+(data.language_model_ready?'готова':'ещё не загружена')+'; токен: '+(data.token_configured?'настроен':'не найден на сервере')+'.';
    }catch(error){if(status&&status.isConnected!==false)status.textContent='Не удалось подключиться: '+error.message+'. Проверь, что Docker и AI-сервис запущены.'}finally{request.finish()}
  };
  function renderAIResult(result){
    if(!result)return '<p class="note">AI-\u0440\u0430\u0437\u0431\u043e\u0440 \u0435\u0449\u0451 \u043d\u0435 \u0432\u044b\u043f\u043e\u043b\u043d\u044f\u043b\u0441\u044f.</p>';
    const pron=result.pronunciation||{},pronScores=pron.scores||{},quality=pron.audio_quality||{};
    const wordErrors=(pron.word_errors||[]).map(value=>'<li>'+escapeHTML(value)+'</li>').join('');
    const unclearWords=(pron.unclear_words||[]).map(value=>'<li>'+escapeHTML(value)+'</li>').join('');
    const reasons=(pron.reasons||[]).map(value=>'<li>'+escapeHTML(value)+'</li>').join('');
    const transcript=result.transcript||pron.transcript;
    const transcriptBlock=transcript?'<details class="ai-transcript"><summary>\u0420\u0430\u0441\u043f\u043e\u0437\u043d\u0430\u043d\u043d\u0430\u044f \u0440\u0435\u0447\u044c</summary><p>'+escapeHTML(transcript)+'</p></details>':'';
    const qualityMetrics=Object.entries({duration:['\u0414\u043b\u0438\u0442\u0435\u043b\u044c\u043d\u043e\u0441\u0442\u044c','s'],snr_db:['\u0421\u0438\u0433\u043d\u0430\u043b / \u0448\u0443\u043c','dB'],level_db:['\u0423\u0440\u043e\u0432\u0435\u043d\u044c \u0437\u0430\u043f\u0438\u0441\u0438','dB']}).filter(([key])=>Number.isFinite(quality[key])).map(([key,meta])=>'<div class="ai-review-criterion"><span>'+meta[0]+'</span><b>'+Number(quality[key]).toFixed(1)+' '+meta[1]+'</b></div>').join('');
    const qualityIssues=(quality.issues||[]).map(value=>escapeHTML(value)).join('; ');
    const qualityBlock=qualityMetrics||qualityIssues?'<div class="ai-review-grid">'+qualityMetrics+'</div>'+(qualityIssues?'<p class="note">\u041a\u0430\u0447\u0435\u0441\u0442\u0432\u043e \u0437\u0430\u043f\u0438\u0441\u0438: '+qualityIssues+'</p>':''):'';
    const wordBlock=wordErrors?'<h5>\u0421\u043b\u043e\u0432\u0430 \u0434\u043b\u044f \u043f\u043e\u0432\u0442\u043e\u0440\u0435\u043d\u0438\u044f</h5><ul class="ai-review-issues">'+wordErrors+'</ul>':'';
    const unclearBlock=unclearWords?'<h5>\u041d\u0435\u0447\u0451\u0442\u043a\u043e \u0440\u0430\u0441\u043f\u043e\u0437\u043d\u0430\u043d\u043d\u044b\u0435 \u0441\u043b\u043e\u0432\u0430</h5><ul class="ai-review-issues">'+unclearWords+'</ul>':'';
    if(result.reliable===false){
      return '<div class="ai-review-warning"><b>\u0417\u0430\u043f\u0438\u0441\u044c \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043d\u0430\u0434\u0451\u0436\u043d\u043e \u043e\u0446\u0435\u043d\u0438\u0442\u044c. \u0411\u0430\u043b\u043b \u0441\u043a\u0440\u044b\u0442.</b>'+(reasons?'<ul>'+reasons+'</ul>':'')+'</div>'+wordBlock+unclearBlock+transcriptBlock+qualityBlock+'<p class="note">\u0417\u0430\u043f\u0438\u0448\u0438 \u043e\u0442\u0432\u0435\u0442 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0432 \u0431\u043e\u043b\u0435\u0435 \u0442\u0438\u0445\u043e\u043c \u043c\u0435\u0441\u0442\u0435 \u0438 \u0433\u043e\u0432\u043e\u0440\u0438 \u0432 \u043e\u0431\u044b\u0447\u043d\u043e\u043c \u0442\u0435\u043c\u043f\u0435. '+escapeHTML(result.disclaimer||'\u041d\u0435\u043d\u0430\u0434\u0451\u0436\u043d\u0430\u044f \u0437\u0430\u043f\u0438\u0441\u044c \u043d\u0435 \u043f\u043e\u043b\u0443\u0447\u0430\u0435\u0442 \u043e\u0446\u0435\u043d\u043a\u0443.')+'</p>';
    }
    const scoreLabel=/interview/.test(result.task_type||'')?'\u041e\u0446\u0435\u043d\u043a\u0430 \u0441\u043e\u0434\u0435\u0440\u0436\u0430\u043d\u0438\u044f \u0438 \u044f\u0437\u044b\u043a\u0430':'AI-\u043e\u0446\u0435\u043d\u043a\u0430 \u0434\u043b\u044f \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0438';
    const score=Number.isFinite(result.practice_estimate)?'<div class="ai-review-score"><b>'+result.practice_estimate+'/5</b><span>'+scoreLabel+'</span></div>':'';
    const alignment=Number.isInteger(result.exactness_percent)?'<div class="ai-review-criterion"><span>Совпадение слов (по тексту)</span><b>'+escapeHTML(result.exactness_percent)+'%</b></div><p class="note">Расхождения в распознанном тексте не доказывают ошибку произношения. Сверь с записью.</p>'+((result.word_alignment||[]).length?'<ul class="ai-review-issues">'+result.word_alignment.map(x=>'<li>'+escapeHTML(x.kind==='missing'?'Пропущено: '+x.expected:x.kind==='extra'?'Добавлено: '+x.heard:'Ожидалось: '+x.expected+'; получено: '+x.heard)+'</li>').join('')+'</ul>':''):'';
    const criteria=Object.entries(result.criteria||{}).map(([key,value])=>'<div class="ai-review-criterion"><span>'+escapeHTML(labels[key]||key)+'</span><b>'+escapeHTML(value)+'/5</b></div>').join('');
    const strengths=(result.strengths||[]).map(value=>'<li>'+escapeHTML(value)+'</li>').join('');
    const issues=(result.issues||[]).map(issue=>'<li><b>'+escapeHTML(issue.quote||'\u0424\u0440\u0430\u0433\u043c\u0435\u043d\u0442 \u043e\u0442\u0432\u0435\u0442\u0430')+'</b><span>'+escapeHTML(issue.issue||'')+'</span><small>'+escapeHTML(issue.suggestion||'')+(issue.rule?' · '+escapeHTML(issue.rule):'')+'</small></li>').join('');
    const next=(result.next_steps||[]).map(value=>'<li>'+escapeHTML(value)+'</li>').join('');
    const improved=result.improved_version?'<details><summary>Возможная улучшенная версия</summary><p lang="en">'+escapeHTML(result.improved_version)+'</p></details>':'';
    const pronunciationMetrics=Object.entries({accuracy:'\u0422\u043e\u0447\u043d\u043e\u0441\u0442\u044c \u0437\u0432\u0443\u043a\u043e\u0432',fluency:'\u0411\u0435\u0433\u043b\u043e\u0441\u0442\u044c',prosodic:'\u0423\u0434\u0430\u0440\u0435\u043d\u0438\u0435, \u0440\u0438\u0442\u043c \u0438 \u0438\u043d\u0442\u043e\u043d\u0430\u0446\u0438\u044f'}).filter(([key])=>Number.isFinite(pronScores[key])).map(([key,label])=>'<div class="ai-review-criterion"><span>'+label+'</span><b>'+Math.round(pronScores[key])+'/100</b></div>').join('');
    const pronunciationBlock=pronunciationMetrics?'<div class="ai-review-grid">'+pronunciationMetrics+'</div>':'';
    const deliveryNote=result.delivery_note||(result.pronunciation_assessed===false?'\u041f\u0440\u043e\u0438\u0437\u043d\u043e\u0448\u0435\u043d\u0438\u0435, \u0440\u0438\u0442\u043c \u0438 \u0442\u0435\u043c\u043f \u043d\u0435 \u043e\u0446\u0435\u043d\u0438\u0432\u0430\u043b\u0438\u0441\u044c \u0431\u0435\u0437 \u0430\u0443\u0434\u0438\u043e\u0437\u0430\u043f\u0438\u0441\u0438.':'');
    const pronunciationNote=result.pronunciation?'<p class="note">\u0410\u043a\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u043f\u043e\u043a\u0430\u0437\u0430\u0442\u0435\u043b\u0438 OpenPronounce &mdash; \u043e\u0440\u0438\u0435\u043d\u0442\u0438\u0440, \u0430 \u043d\u0435 \u043e\u0446\u0435\u043d\u043a\u0430 ETS. \u041c\u043e\u0434\u0435\u043b\u044c \u043e\u0431\u0443\u0447\u0430\u043b\u0430\u0441\u044c \u043f\u0440\u0435\u0438\u043c\u0443\u0449\u0435\u0441\u0442\u0432\u0435\u043d\u043d\u043e \u043d\u0430 \u0447\u0442\u0435\u043d\u0438\u0438 \u043a\u043e\u0440\u043e\u0442\u043a\u0438\u0445 \u0444\u0440\u0430\u0437; \u043f\u043e\u043a\u0430\u0437\u0430\u0442\u0435\u043b\u0438 \u0441\u043f\u043e\u043d\u0442\u0430\u043d\u043d\u043e\u0433\u043e \u0438\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u043e\u0441\u043e\u0431\u0435\u043d\u043d\u043e \u043f\u0440\u0438\u0431\u043b\u0438\u0437\u0438\u0442\u0435\u043b\u044c\u043d\u044b.</p>':'';
    return '<div class="ai-review-result">'+score+alignment+(criteria?'<div class="ai-review-grid">'+criteria+'</div>':'')+pronunciationBlock+qualityBlock+(strengths?'<h5>\u0427\u0442\u043e \u043f\u043e\u043b\u0443\u0447\u0438\u043b\u043e\u0441\u044c</h5><ul>'+strengths+'</ul>':'')+(issues?'<h5>\u0427\u0442\u043e \u0438\u0441\u043f\u0440\u0430\u0432\u0438\u0442\u044c</h5><ul class="ai-review-issues">'+issues+'</ul>':'')+wordBlock+unclearBlock+transcriptBlock+improved+(next?'<h5>\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0435 \u0448\u0430\u0433\u0438</h5><ul>'+next+'</ul>':'')+(deliveryNote?'<p class="note">'+escapeHTML(deliveryNote)+'</p>':'')+pronunciationNote+'<p class="note">'+escapeHTML(result.disclaimer||'\u042d\u0442\u043e \u0443\u0447\u0435\u0431\u043d\u0430\u044f AI-\u043e\u0446\u0435\u043d\u043a\u0430, \u043d\u0435 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u0431\u0430\u043b\u043b ETS.')+'</p></div>';
  }

  function getRecord(source,record,key){
    if(source==='exam'){
      const attempt=db.examStudio?.history?.[Number(record)];
      if(!attempt||attempt.incompleteVersion)return {};
      const parts=String(key||'').split('-').map(Number),section=parts[0],position=parts[1];
      const item=examAttemptItems(attempt,section)[position]||{};
      const context=section===3?{reviewKey:['exam-speaking',attempt.bankVersion||'legacy',attempt.form,position].join(':'),topic:'Speaking — вариант '+(attempt.form+1),title:item.type}:{};
      return {attempt,target:attempt.answers?.[key],item:{...item,...context,skill:examSections[section]?.skill}};
    }
    const target=db.h?.[Number(record)];
    return {target,item:target?.q||{}};
  }
  function responseText(target){return String(target?.text??target?.a??target?.answer??'').trim()}
  function isPlaceholder(value){return /^(recorded|recording saved|запись сохранена|сохранена голосовая запись|аудиозапись сохранена)$/i.test(String(value||'').trim())}
  async function requestJSON(request,url,token,payload){
    const {response,data}=await fetchAI(request,url,{method:'POST',headers:{'Content-Type':'application/json','X-Speakbase-Token':token},body:JSON.stringify(payload)});
    return data;
  }
  function normalizeGrammarReview(raw,response,item){
    const fields=['task_fulfilment','grammar_accuracy','target_control','naturalness'];
    const kind=item.topicProduction?'toefl_'+item.grammarItemId:'guided_production';
    // Only the guided-production protocol may omit an unrelated example.
    // Never accept a missing or blank example for relevant/unknown reviews.
    const omittedExample=kind==='guided_production'&&raw?.task_relevance==='none'&&raw?.task_fulfilment===0&&raw?.improved_version==='';
    const validIssue=i=>i && ['major','minor'].includes(i.severity) &&
      [i.quote,i.rule,i.correction,i.explanation].every(textOK) && response.includes(i.quote);
    if(!raw || raw.lesson_id!==item.grammarId || raw.item_id!==item.grammarItemId ||
       raw.task_type!==kind || raw.rubric_version!=='grammar-curriculum-1' ||
       !fields.every(k=>scoreOK(raw[k])) || !textList(raw.strengths,5) ||
       ![raw.overall_feedback,raw.next_step].every(textOK) || (!omittedExample&&!textOK(raw.improved_version)) ||
       !Array.isArray(raw.issues) || raw.issues.length>8 || !raw.issues.every(validIssue) ||
       (raw.issues.length && fields.every(k=>raw[k]===5))){
      throw Error('AI вернул неполный или неподтверждённый разбор. Оценка не сохранена.');
    }
    const criteria=Object.fromEntries(fields.map(k=>[k,raw[k]]));
    const average=Math.round(fields.reduce((sum,k)=>sum+raw[k],0)/fields.length);
    return {
      task_type:kind,lesson_id:raw.lesson_id,item_id:raw.item_id,model:raw.model,rubric_version:raw.rubric_version,
      criteria,practice_estimate:Math.min(raw.task_fulfilment,raw.target_control,average),reliable:true,
      strengths:raw.strengths,improved_version:raw.improved_version,
      issues:raw.issues.map(i=>({quote:i.quote,severity:i.severity,suggestion:i.correction,rule:i.rule,
        issue:(i.severity==='major'?'Существенная ошибка. ':'Небольшая ошибка. ')+i.explanation})),
      next_steps:[raw.overall_feedback,raw.next_step,'Конспект '+item.grammarId+' · '+(item.grammarFocus||item.topic||'Грамматика')],
      disclaimer:'Учебный AI-разбор грамматики SpeakBase по шкале от 0 до 5.'
    };
  }
  // Validate the response before rendering, persisting or feeding adaptive analytics.
  const scoreOK=n=>Number.isInteger(n)&&n>=0&&n<=5;
  const textOK=x=>typeof x==='string'&&x.trim().length>0&&x.length<=12000;
  const textList=(x,max)=>Array.isArray(x)&&x.length<=max&&x.every(textOK);
  function validateOpenReview(result,expected,learnerText,hasAudio,rubricVersion){
    const invalid=()=>{throw Error('AI вернул неполный или неподтверждённый разбор. Предыдущий результат и ответ сохранены.');};
    if(!result||typeof result!=='object'||Array.isArray(result)||result.task_type!==expected)invalid();
    const pronunciation=result.pronunciation;
    if(pronunciation!==undefined){
      if(!hasAudio||!pronunciation||typeof pronunciation!=='object'||Array.isArray(pronunciation))invalid();
      const scores=pronunciation.scores||{};
      if(typeof scores!=='object'||Array.isArray(scores)||Object.values(scores).some(v=>typeof v!=='number'||!Number.isFinite(v)||v<0||v>100))invalid();
      for(const field of ['reasons','word_errors','unclear_words'])if(pronunciation[field]!==undefined&&!textList(pronunciation[field],20))invalid();
      if(pronunciation.audio_quality?.issues!==undefined&&!textList(pronunciation.audio_quality.issues,20))invalid();
    }
    if(!hasAudio&&result.pronunciation_assessed===true)invalid();
    if(result.reliable===false){if(!hasAudio||result.practice_estimate!==null||!pronunciation)invalid();return result;}
    if(!scoreOK(result.practice_estimate))invalid();
    if(rubricVersion&&result.rubric_version!==rubricVersion)throw Error('Обнови локальный AI-сервис для новой рубрики Speaking. Ответ сохранён.');
    if(expected==='listen_repeat'){
      if(hasAudio&&(!pronunciation||!textOK(result.transcript)||!Number.isFinite(pronunciation.scores?.accuracy)||result.pronunciation_assessed!==true))invalid();
      if(!Number.isInteger(result.exactness_percent)||result.exactness_percent<0||result.exactness_percent>100||!Number.isFinite(result.word_error_rate)||result.word_error_rate<0)invalid();
      if(result.word_alignment!==undefined&&(!Array.isArray(result.word_alignment)||result.word_alignment.length>20||!result.word_alignment.every(x=>x&&['missing','extra','substituted'].includes(x.kind)&&typeof x.expected==='string'&&typeof x.heard==='string')))invalid();
      return result;
    }
    const criteriaByTask={write_email:['task_fulfilment','elaboration','organization_register','grammar','vocabulary'],academic_discussion:['relevance','elaboration','coherence','grammar','vocabulary'],interview:['task_response','elaboration','coherence','grammar_vocabulary'],interview_text:['task_response','elaboration','coherence','grammar_vocabulary']};
    const fields=rubricVersion==='speaking-practice-2'&&['interview','interview_text'].includes(expected)?['task_response','elaboration','coherence','grammar','vocabulary']:criteriaByTask[expected],criteria=result.criteria;
    const evidence=hasAudio?result.transcript:learnerText;
    if(!fields||!textOK(evidence)||!criteria||typeof criteria!=='object'||Array.isArray(criteria)||Object.keys(criteria).length!==fields.length||!fields.every(k=>scoreOK(criteria[k]))||!textList(result.strengths,4)||!textList(result.next_steps,4)||!Array.isArray(result.issues)||result.issues.length>6||!result.issues.every(x=>x&&textOK(x.quote)&&evidence.includes(x.quote)&&textOK(x.issue)&&textOK(x.suggestion)))invalid();
    if(criteria[fields[0]]===0&&result.practice_estimate!==0)invalid();
    if(result.rubric_version==='writing-practice-2'&&(['write_email','academic_discussion'].includes(expected))&&result.practice_estimate!==Math.min(criteria[fields[0]],Math.round(fields.reduce((n,k)=>n+criteria[k],0)/fields.length)))invalid();
    if(rubricVersion==='speaking-practice-2'&&['interview','interview_text'].includes(expected)&&result.practice_estimate!==Math.min(criteria.task_response,Math.round(fields.reduce((n,k)=>n+criteria[k],0)/fields.length)))invalid();
    return result;
  }
  async function reviewGrammarText(request,settings,item,response){
    const itemId=item.grammarItemId || (item.topicProduction && item.topicTaskId?.split(':')[1]);
    if(isPlaceholder(response)||!/[A-Za-z]/.test(response))throw Error('Для разбора нужен ответ на английском. Ответ сохранён без оценки.');
    if(item.exact||item.opts||!itemId)throw Error('Для этого задания используется ключ.');
    const payload={lesson_id:item.grammarId,item_id:itemId,prompt:item.ask,source:item.topicProduction?(item.source||''):'',response};
    const raw=await requestJSON(request,settings.url+'/api/grammar-review/item',settings.token,payload);
    return normalizeGrammarReview(raw,response,{...item,grammarItemId:itemId});
  }
  window.runAutomaticReview=async function(button){
    const form=button.closest('.self-review-form');
    if(!form||button.disabled)return;
    const source=form.dataset.source,record=form.dataset.record,key=form.dataset.key;
    let target,item;try{({target,item}=getRecord(source,record,key))}catch{alert('Версия задания недоступна для повторной оценки.');return}
    const originalText=responseText(target),originalAudio=target?.audioId||target?.q?.audioId||item?.audioId;
    const originalDb=db,originalProfile=typeof activeProfile==='undefined'?null:activeProfile;
    const owner=()=>{try{return db===originalDb&&(typeof activeProfile==='undefined'||activeProfile===originalProfile)&&form.isConnected!==false&&getRecord(source,record,key).target===target&&responseText(target)===originalText&&(target?.audioId||target?.q?.audioId||item?.audioId)===originalAudio}catch{return false}};
    if(target && reviewing.has(target))return;
    if(!target){alert('Не удалось найти сохранённый ответ.');return}
    const output=form.querySelector('.ai-review-output');
    if(activeReview){
      if(output)output.innerHTML='<p class="note">Другая AI-проверка уже выполняется. Дождись её завершения или отмени её. Ответ сохранён.</p>'+renderAIResult(target.aiReview);
      return;
    }
    const settings=config();
    if(!settings.url||!settings.token){if(output)output.innerHTML='<p class="note">AI-сервис пока не настроен. Ответ сохранён и доступен в истории.</p><button class="btn" type="button" onclick="configureAI()">Настроить локальный AI</button>'+renderAIResult(target.aiReview);return}
    settings.url=aiOrigin(settings.url);
    if(!settings.url){const output=form.querySelector('.ai-review-output');if(output)output.innerHTML='<div class="ai-review-warning">'+escapeHTML(invalidOriginMessage)+' Ответ сохранён.</div>'+renderAIResult(target.aiReview);return}
    if(location.protocol==='https:'&&settings.url.startsWith('http://')){alert('GitHub Pages блокирует HTTP-сервис. Укажи HTTPS-туннель в настройках AI.');return}
    reviewing.add(target);
    const request=newAIRequest(245000);
    activeReview=request;
    output?.setAttribute?.('aria-busy','true');
    const cancel=form.querySelector('.ai-cancel-review');if(cancel){cancel.hidden=false;cancel.onclick=()=>request.cancel()}
    button.disabled=true;button.textContent='AI анализирует…';
    if(output)output.innerHTML='<p class="note" role="status">Проверяю сохранённый ответ. Можно отменить проверку; ответ останется в истории.</p>'+(target.aiReview?'<p class="note">Предыдущий разбор:</p>'+renderAIResult(target.aiReview):'');
    try{
      const label=[item.type,item.title,item.topic,item.ask,item.source].filter(Boolean).join(' ').toLowerCase();
      const rubricVersion=item.speakingRubricVersion||'';
      const prompt=[item.source,item.ask,item.assessmentFocus?'Content focus (formative, not a mandatory answer): '+item.assessmentFocus:'',item.grammarFocus?'Target grammar: '+item.grammarFocus:'',item.topicProduction?'CEFR '+item.grammarId?.slice(0,2)+'; '+(item.rubric||[]).join(' / '):''].filter(Boolean).join('\n\n');
      let result,expectedType,hasAudio=false;
      if(item.skill===4 || (item.topicProduction && !originalAudio)){
        result=await reviewGrammarText(request,settings,item,originalText);
      }else if(item.skill===2||(item.skill!==0&&/write an email|academic discussion|writing/.test(label))){
        const taskType=item.taskFormat==='Write an Email'?'write_email':item.taskFormat==='Write for an Academic Discussion'?'academic_discussion':/email/.test(label)?'write_email':'academic_discussion';
        expectedType=taskType;
        const response=responseText(target);
        if(!response||isPlaceholder(response)||!/[A-Za-z]/.test(response))throw new Error('В сохранённом ответе нет текста для проверки.');
        result=await requestJSON(request,settings.url+'/api/writing',settings.token,{task_type:taskType,prompt,response});
      }else{
        const taskType=item.repeat===true||/listen and repeat|repeat the sentence/.test(label)?'listen_repeat':'interview';
        const audioId=target.audioId||target.q?.audioId||item.audioId||null;
        let audio=null;
        if(audioId&&typeof blobGet==='function')audio=await request.wait(blobGet(audioId));
        if(!owner()||request.signal.aborted)throw Error('Профиль или ответ изменились.');
        if(audio instanceof Blob&&audio.size>0){
          hasAudio=true;expectedType=taskType;
          const data=new FormData();const extension=audio.type.includes('ogg')?'ogg':audio.type.includes('mp4')?'m4a':'webm';data.append('file',audio,'speakbase-recording.'+extension);data.append('task_type',taskType);data.append('prompt',item.topicProduction?item.ask:prompt);if(item.topicProduction)data.append('grammar_lesson',item.grammarId);data.append('expected_text',taskType==='listen_repeat'?String(item.source||''):'');if(rubricVersion)data.append('rubric_version',rubricVersion);
          const reply=await fetchAI(request,settings.url+'/api/speaking',{method:'POST',headers:{'X-Speakbase-Token':settings.token},body:data});
          const response=reply.response;result=reply.data;
          if(item.topicProduction && result.reliable!==false){
            if(result.task_type!=='interview'||result.reliable!==true||!textOK(result.transcript))throw Error('Не удалось подтвердить расшифровку.');
            const transcript=result.transcript;
            result=normalizeGrammarReview(result.grammar,transcript,{...item,grammarItemId:'interview'});
            result.transcript=transcript;
            result.disclaimer='Грамматика оценена по автоматической расшифровке. Сверь её со своей записью.';
            expectedType=null;
          }
        }else{
          const transcript=responseText(target);
          expectedType=taskType==='interview'?'interview_text':taskType;
          if(!transcript||isPlaceholder(transcript)||!/[A-Za-z]/.test(transcript))throw new Error('Аудиозапись не найдена на этом устройстве. Запиши ответ здесь ещё раз.');
          if(item.topicProduction){
            result=await reviewGrammarText(request,settings,item,transcript);expectedType=null;
          }else result=await requestJSON(request,settings.url+'/api/speaking-text',settings.token,{task_type:taskType,prompt,transcript,expected_text:taskType==='listen_repeat'?String(item.source||''):'',...(rubricVersion?{rubric_version:rubricVersion}:{})});
        }
      }
      if(request.signal.aborted||!owner())throw new Error('Профиль или ответ изменились во время проверки. Повтори разбор в нужном профиле.');
      if(!result||typeof result!=='object'||(result.reliable!==false&&(!Number.isInteger(result.practice_estimate)||result.practice_estimate<0||result.practice_estimate>5)))throw new Error('AI-сервис вернул некорректную оценку. Результат не сохранён.');
      if(expectedType)validateOpenReview(result,expectedType,originalText,hasAudio,rubricVersion);
      if(result.reliable===false){
        result.practice_estimate=null;
        if(target.aiReview&&scoreOK(target.aiReview.practice_estimate)&&target.aiReview.reliable!==false){
          if(output)output.innerHTML=renderAIResult(result)+'<p class="note">Предыдущий разбор сохранён:</p>'+renderAIResult(target.aiReview);
          return 'unreliable';
        }
      }
      const rendered=renderAIResult(result);
      result.reviewed_at=new Date().toISOString();
      target.aiReview=result;
      if(result.rubric_version==='grammar-curriculum-1'){target.reviewStatus='reviewed';target.advice=result.next_steps.join(' ')}
      if(typeof updateReviewSchedule==='function'&&result.reliable!==false)updateReviewSchedule(item,target);
      if(typeof persist==='function')persist();
      if(output)output.innerHTML=rendered;
      return result.reliable===false?'unreliable':'reviewed';
    }catch(error){
      if(output&&output.isConnected!==false)output.innerHTML='<div class="ai-review-warning">'+escapeHTML(error.message||'Не удалось выполнить AI-разбор.')+'</div>'+(owner()?renderAIResult(target.aiReview):'');
    }finally{
      reviewing.delete(target);request.finish();if(activeReview===request)activeReview=null;
      output?.removeAttribute?.('aria-busy');if(cancel){cancel.hidden=true;cancel.onclick=null}
      button.disabled=false;button.textContent=target.aiReview?'Повторить AI-разбор':'Получить AI-разбор';
    }
  };

  // Sequential, explicit post-exam review. No batch request starts during the timed exam.
  window.runExamSpeakingReviews=async function(button,record){
    if(button.disabled||!Number.isInteger(record)||record<0)return;
    const originalDb=db, profile=typeof activeProfile==='undefined'?null:activeProfile;
    const attempt=db.examStudio?.history?.[record];if(!attempt)return;
    const status=button.parentElement?.querySelector('[data-speaking-review-status]');
    const owner=()=>button.isConnected!==false&&db===originalDb&&(typeof activeProfile==='undefined'||activeProfile===profile)&&db.examStudio?.history?.[record]===attempt;
    const forms=[...document.querySelectorAll('.self-review-form[data-source="exam"][data-record="'+record+'"]')].filter(f=>/^3-\d+$/.test(f.dataset.key));
    const pending=forms.filter(f=>{const r=attempt.answers?.[f.dataset.key]?.aiReview;return !r||r.reliable===false||!scoreOK(r.practice_estimate)});
    let completed=0,unreliable=0;button.disabled=true;
    try{
      for(const form of pending){
        if(!owner()||form.isConnected===false)break;
        const control=form.querySelector('.ai-review-controls button');
        if(!control||control.disabled){if(status&&owner())status.textContent='Другая проверка уже выполняется.';return;}
        if(status)status.textContent='Проверка '+(completed+unreliable+1)+' из '+pending.length+'…';
        const details=form.closest('details');if(details)details.open=true;
        const outcome=await window.runAutomaticReview(control);
        if(!owner())return;
        if(outcome==='reviewed')completed++;
        else if(outcome==='unreliable')unreliable++;
        else {if(status)status.textContent='Проверка остановлена. Успешные результаты сохранены; проверь сообщение задания и повтори запуск.';return;}
      }
      if(status&&owner())status.textContent=pending.length?'Готово: '+completed+' оценено, '+unreliable+' без надёжной оценки.':'Все сохранённые ответы уже имеют оценку.';
    }finally{button.disabled=false;}
  };

  // A submitted library answer uses the same profile history and review UI as a daily answer.
  window.saveGrammarAttempt=function(lesson,item,saved){
    const q={skill:4,min:5,levelSource:"marked",grammarId:lesson.id,grammarItemId:item.id,level:lesson.id.slice(0,2),
      topic:lesson.title,grammarFocus:lesson.title,ask:item.prompt,tip:item.rubric.join(' '),exact:false};
    const attemptId=crypto.randomUUID();
    saved.historyIndex=db.h.push({attemptId,q,reviewStatus:'pending',a:saved.value,correct:null,issues:[],edited:saved.value,
      day:dayKey(new Date()),advice:'Ответ ожидает AI-проверки.'})-1;
    saved.attemptId=attemptId;
  };
  window.startSavedGrammarReview=function(index){
    const button=document.querySelector('.self-review-form[data-source="practice"][data-record="'+index+'"] .ai-review-controls button');
    if(button)window.runAutomaticReview(button);
  };
  window.grammarAnswerFeedback=function(id,item,saved){
    const row=db.h[saved.historyIndex];
    const linked=row && row.attemptId===saved.attemptId && row.a===saved.value && row.q.ask===item.prompt;
    return '<blockquote class="answer-feedback" lang="en">'+escapeHTML(saved.value)+'</blockquote>'+
      (linked?window.selfReviewMarkup('practice',saved.historyIndex,'',row.q,row):'<p>Сохранённый ответ из предыдущей версии.</p>')+
      '<button type="button" class="btn" data-lesson="'+escapeHTML(id)+'" onclick="retryGrammarAnswer(this.dataset.lesson)">Ответить ещё раз</button>';
  };
  window.retryGrammarAnswer=function(id){
    const lesson=window.grammarPilotLessons?.[id]||window.GrammarLessonEngine.config(id);
    const state=window.grammarPilotState?.(id)||window.GrammarLessonEngine.getState(id);
    const item=lesson.items[state.pos],saved=state.answers[item.id];
    if(!item.open||!saved)return;
    if(!saved.attemptId)window.saveGrammarAttempt(lesson,item,saved);
    (state.drafts||={})[item.id]=saved.value;
    delete state.answers[item.id];
    persist();render();
  };
  const originalSelfReviewMarkup=window.selfReviewMarkup;
  if(typeof originalSelfReviewMarkup==='function'){
    window.selfReviewMarkup=function(source,record,key,item,result){
      const html=originalSelfReviewMarkup(source,record,key,item,result);
      if(!html)return html;
      const saved=result?.aiReview;
      const block='<div class="ai-review-controls"><button class="secondary" type="button" onclick="runAutomaticReview(this)">'+(saved?'Повторить AI-разбор':'Получить AI-разбор')+'</button><button class="secondary ai-cancel-review" type="button" hidden>Отменить проверку</button><div class="ai-review-output" aria-live="polite">'+renderAIResult(saved)+'</div></div>';
      return html.replace('</form>',block+'</form>');
    };
  }
})();
