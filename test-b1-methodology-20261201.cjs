'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={
  "B1-01": {
    "D2": {
      "why": "Have you been washing the car? — вопрос о недавнем процессе, который может объяснить мокрые рукава. Процесс мог уже закончиться. Have + you + been + V-ing.",
      "prompt": "Why are your sleeves wet? ___ the car?",
      "answer": "Have you been washing"
    },
    "I9": {
      "why": "I have always lived in a small town — естественная форма для постоянного места жительства. Для временного или развивающегося периода возможно I have been living here for six months. Continuous не запрещён с live, выбор зависит от акцента.",
      "prompt": "Choose the natural sentence with always describing a lifelong residence.",
      "answer": "I have always lived in a small town."
    }
  },
  "B1-02": {
    "I3": {
      "why": "Проверка оборудования произошла раньше начала эксперимента. Past Perfect had checked подчёркивает эту последовательность. С before/after, которые уже показывают порядок, Past Simple тоже часто естественен.",
      "prompt": "The experiment began after we checked the equipment. Which sentence preserves the order?",
      "answer": "We had checked the equipment before the experiment began."
    },
    "I4": {
      "why": "Три последовательных события рассказа передаются Past Simple: opened, checked, sent. Past Perfect нужен прежде всего для возврата к событию до выбранной прошлой точки, а не для каждого первого события.",
      "prompt": "Choose the grammatical chronological narrative without an explicit flashback.",
      "answer": "I opened the file, checked the figures and sent the report."
    }
  },
  "B1-03": {
    "I6": {
      "why": "Had been writing указывает на процесс до звонка. Он мог закончиться, прерваться или продолжиться; сама форма не гарантирует ни готовность отчёта, ни то, что автор писал в момент звонка.",
      "prompt": "Which statement does 'She had been writing the report before the call' itself guarantee?",
      "answer": "Writing took place before the call."
    },
    "E3": {
      "why": "Had been translating for two hours выделяет длительность процесса до прерывания, не гарантируя завершение. Had translated the entire document явно сообщает о завершении всего перевода.",
      "prompt": "Choose the sentence emphasizing an earlier process rather than a finished result.",
      "answer": "He had been translating the document for two hours before the interruption."
    }
  },
  "B1-04": {
    "D1": {
      "why": "I'll carry it — спонтанное предложение помощи, принятое в момент речи. После will используется V1 carry. Going to тоже может описывать намерение, но здесь требуется предложение с will.",
      "prompt": "Your friend is struggling with a heavy bag. Choose the spontaneous offer to help using will.",
      "answer": "I'll carry it."
    },
    "G4": {
      "why": "Were going to leave сообщает о намерении в прошлом. Продолжение but the meeting ran late показывает препятствие, но не сообщает точно, когда они в итоге ушли. О нынешних планах также ничего не известно.",
      "prompt": "They were going to leave, but the meeting ran late. What is certain?",
      "answer": "They had intended to leave."
    }
  },
  "B1-05": {
    "D2": {
      "why": "If I were you, I'd check the timetable — стандартная формула гипотетического совета. Were здесь не указывает на прошлое время. Was встречается в некоторых неформальных гипотетических контекстах, но устойчивый совет обычно использует were.",
      "prompt": "Choose the standard written advice expression.",
      "answer": "If I were you, I'd check the timetable."
    },
    "G5": {
      "why": "Could выражает возможное или доступное действие при воображаемом условии. Оно не означает, что ещё один преподаватель обязательно будет нанят.",
      "prompt": "If we had a larger budget, we could hire another tutor. What does could express?",
      "answer": "A possibility under the imagined condition."
    }
  },
  "B1-06": {
    "I5": {
      "why": "If I'd slept more — воображаемая альтернатива прошлому (had slept); I would feel better now — результат в настоящем. Это mixed conditional, а не обычная третья модель с would have + V3.",
      "prompt": "Which sentence explicitly uses a past condition with a present result (mixed)?",
      "answer": "If I'd slept more, I would feel better now."
    },
    "I8": {
      "why": "Might have noticed обозначает возможный, но не гарантированный результат в воображаемом прошлом. Would have noticed выражало бы более определённый предполагаемый результат; could have noticed — возможность или способность в том контексте.",
      "prompt": "Which sentence expresses an uncertain past result with might?",
      "answer": "If the alarm had worked, the staff might have noticed the problem."
    }
  },
  "B1-07": {
    "G6": {
      "why": "Arrive в этом предложении непереходный: visitors — подлежащее, early — обстоятельство, прямого дополнения нет. Поэтому обычный пассив с arrive здесь невозможен. Sign the forms и check the timetable имеют прямые дополнения.",
      "prompt": "Which sentence cannot normally be changed into passive because the verb has no direct object?",
      "answer": "The visitors arrived early."
    },
    "E5": {
      "why": "Can be checked — modal passive: can + be + V3. Форма выражает возможность проверки, но сама по себе не задаёт будущее время. Для явно будущего пассива можно использовать will be checked или will be able to be checked в подходящем контексте.",
      "prompt": "Choose the grammatical passive sentence expressing possibility with can.",
      "answer": "The results can be checked online."
    }
  },
  "B1-08": {
    "G4": {
      "why": "Had her phone stolen описывает нежелательное событие, затронувшее её имущество. Have + object + V3 не всегда означает сознательно заказанную услугу; значение определяется контекстом.",
      "prompt": "She had her phone stolen while travelling. What does this describe?",
      "answer": "An unpleasant event affecting her phone."
    },
    "I5": {
      "why": "Has — личная форма глагола have в Present Simple; serviced остаётся V3. Every year уточняет частоту, но грамматическое время выражается формой has.",
      "prompt": "He has his car serviced every year. Which verb form carries the grammatical tense?",
      "answer": "The present form has."
    }
  }
};
for(const [id,items] of Object.entries(checks)){
 const j=JSON.parse(fs.readFileSync('materials/grammar-reviewed/'+id+'.json','utf8'));
 const live=context.window.grammarBulkLessons.find(x=>x.id===id);
 assert.equal(JSON.stringify(live),JSON.stringify(j),id);
 assert.equal(j.markdown,fs.readFileSync('materials/grammar-lessons/'+id+'.md','utf8'),id);
 assert.equal(j.items.length,25);assert.equal(j.status,'drafted');
 assert(j.markdown.includes('Дополнительное уточнение.'));
 for(const [key,expected] of Object.entries(items)){const item=j.items.find(x=>x.id===key);assert.equal(item.why,expected.why,id+'/'+key);assert.equal(item.prompt,expected.prompt);assert.equal(item.answer,expected.answer);assert(item.options.includes(item.answer));assert.deepEqual(item.accepted,[item.answer]);}
}
console.log('PASS 8 B1 lessons, 16 revised rationales, 3 clarified prompts; draft status retained.');
