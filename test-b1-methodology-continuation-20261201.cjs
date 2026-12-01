'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={
  "B1-09": {
    "E1": {
      "why": "Didn't have to + V1 обозначает отсутствие обязанности в прошлом. Само предложение не говорит, заплатили ли мы добровольно. После didn't нужна форма have, а не had.",
      "prompt": "Choose the correct absence of obligation in the past.",
      "answer": "We didn't have to pay yesterday."
    },
    "E4": {
      "why": "No, you don't have to — печатать необязательно, но можно. No, you mustn't означало бы запрет на печать и изменило бы смысл.",
      "prompt": "Choose the natural answer to 'Must I print it?' when printing is optional.",
      "answer": "No, you don't have to."
    }
  },
  "B1-10": {
    "I9": {
      "why": "Might be due to traffic представляет пробку как одну из возможных причин. Must be — сильный вывод, definitely — заявление об уверенности. Модальный вывод всё равно не равен непосредственно проверенному факту.",
      "prompt": "Which is the least committal claim among these alternatives?",
      "answer": "The delay might be due to traffic."
    },
    "E3": {
      "why": "Could have helped в сочетании с but nobody asked her указывает на неиспользованную возможность. В другом контексте could have + V3 может выражать предположение о прошлом: She could have left already.",
      "prompt": "'She could have helped, but nobody asked her.' What does could have mean here?",
      "answer": "An unrealised past opportunity."
    }
  },
  "B1-11": {
    "G3": {
      "why": "Moves сохраняет настоящее время для устойчивого факта и согласуется с the Earth. Backshift moved также возможен в подходящем пересказе, но здесь требуется сохранение настоящего.",
      "prompt": "The teacher explained an enduring scientific fact. Which report preserves the present tense?",
      "answer": "The teacher said the Earth moves around the Sun."
    },
    "E3": {
      "why": "Backshift обычен при прошлом reporting verb, но не абсолютно обязателен. Если информация всё ещё верна или актуальна, настоящее может сохраниться. Местоимения и указатели времени меняются по реальной перспективе, а не автоматически.",
      "prompt": "Which statement about backshift is accurate?",
      "answer": "Present tense may remain when information is still true."
    }
  },
  "B1-12": {
    "G2": {
      "why": "При просьбе can you help me? передаётся её коммуникативная функция: ask + recipient + to-infinitive. Me в исходной реплике относится к женщине, поэтому в отчёте становится her. Если это вопрос о способности, возможна другая модель: She asked whether I could help her.",
      "prompt": "'Can you help me?' she asked as a request. Choose the request report.",
      "answer": "She asked me to help her."
    },
    "I6": {
      "why": "Всё предложение She asked where the library was — сообщение о вопросе, а не прямой вопрос. Поэтому точка и обычный порядок subject + verb. Could you tell me where the library is? — внешний вопрос, поэтому знак вопроса нужен.",
      "prompt": "Which punctuation is correct for a statement reporting a question?",
      "answer": "She asked where the library was."
    }
  },
  "B1-13": {
    "G1": {
      "why": "Try clearing означает попробовать очистку как способ решения проблемы. Try to clear обозначало бы попытку выполнить действие, возможно с трудностями. В данном вопросе прямо задан смысл испытания способа.",
      "prompt": "The app is slow. Try ___ the cache as a possible solution.",
      "answer": "clearing"
    },
    "I9": {
      "why": "The windows need cleaning имеет пассивный смысл: окна нужно помыть. Возможна эквивалентная модель The windows need to be cleaned. Подлежащее windows не выполняет действие cleaning.",
      "prompt": "Choose the passive meaning of need + -ing.",
      "answer": "The windows need cleaning."
    }
  },
  "B1-14": {
    "I6": {
      "why": "Без запятых who passed ограничивает группу получателей сертификатов. С запятыми придаточное добавляет информацию о всей уже обозначенной группе студентов: предполагается, что они сдали экзамен. Это изменение смысла, а не только пунктуации.",
      "prompt": "What changes when commas are added to 'The students who passed received certificates'?",
      "answer": "The clause becomes additional information about the identified students."
    },
    "E4": {
      "why": "В defining clause The book I borrowed объектное which/that опущено, поскольку подлежащее I уже есть. В non-defining clause с запятыми относительное слово сохраняется: This book, which I borrowed yesterday, is on the desk.",
      "prompt": "Which sentence correctly leaves out a relative pronoun in a defining object clause?",
      "answer": "The book I borrowed is on the desk."
    }
  },
  "B1-15": {
    "G1": {
      "why": "После вспомогательного did в стандартном письменном английском используется use to + V1: Did you use to ride a bike? Аналогично didn't use to. В разговорной речи различие use/used перед to может быть трудно услышать.",
      "prompt": "Choose the standard written question about a former habit.",
      "answer": "Did you use to ride a bike?"
    },
    "I4": {
      "why": "This tool is used to cut paper — обычный пассив глагола use с инфинитивом цели. I'm used to cutting paper означает привычность, где to — предлог, поэтому после него V-ing или существительное.",
      "prompt": "Choose the passive purpose construction, not accustomed-to.",
      "answer": "This tool is used to cut paper."
    }
  },
  "B1-16": {
    "G3": {
      "why": "Everyone в основной части грамматически единственное число, но в tag обычно используется they. Enjoyed — Past Simple, поэтому отрицательный tag didn't they. Weren't не подходит к обычному смысловому глаголу enjoyed.",
      "prompt": "Everyone enjoyed the lecture, ___?",
      "answer": "didn't they"
    },
    "E4": {
      "why": "Восходящая интонация часто означает реальный запрос подтверждения, нисходящая — ожидание согласия. Это типичные функции, а не неизменные правила: контекст и акцент тоже влияют на интерпретацию.",
      "prompt": "Which intonation commonly asks for genuine information in a tag?",
      "answer": "Rising intonation."
    }
  },
  "B1-17": {
    "I2": {
      "why": "In order not to + V1 выражает цель избежать действия. В данном примере цель тихого ухода — не разбудить ребёнка; это не доказывает, что ребёнок действительно не проснулся.",
      "prompt": "Choose the correct negative purpose.",
      "answer": "We left quietly in order not to wake the baby."
    },
    "E2": {
      "why": "So that we could rest later обозначает намерение или цель раннего повторения. Форма could здесь показывает возможность в рамках цели, а не подтверждённый результат отдыха.",
      "prompt": "What is expressed by 'We revised early so that we could rest later'?",
      "answer": "The intended purpose of revising early."
    }
  },
  "B1-18": {
    "G2": {
      "why": "However — связующее наречие, а не сочинительный союз. Самостоятельные части можно разделить точкой с запятой: The method is fast; however, it is expensive. Также возможны два отдельных предложения. Одной запятой недостаточно.",
      "prompt": "Choose the correct punctuation for two independent clauses with however.",
      "answer": "The method is fast; however, it is expensive."
    },
    "E2": {
      "why": "Afterwards устанавливает последовательность событий во времени. Это не доказывает причинную связь. Для therefore/consequently нужна обоснованная связь между утверждениями, а не просто последовательность.",
      "prompt": "What does 'afterwards' normally signal?",
      "answer": "Temporal sequence, not necessarily causation."
    }
  },
  "B1-19": {
    "D2": {
      "why": "A number of students означает несколько студентов и обычно требует множественного согласования: have applied. The number of students означает число студентов, поэтому the number has increased.",
      "prompt": "A number of students ___ applied for the scholarship.",
      "answer": "have"
    },
    "E4": {
      "why": "Collective nouns могут согласовываться по-разному: The team is ready часто обозначает команду как единое целое; The team are ready встречается прежде всего в британском английском, когда акцент на участниках. Сохраняй последовательность выбора.",
      "prompt": "Choose the accurate statement about collective-noun agreement.",
      "answer": "Team can take singular or plural agreement depending on variety and meaning."
    }
  },
  "B1-20": {
    "D4": {
      "why": "В look forward to слово to является предлогом. После него требуется noun или V-ing: I look forward to your reply / to receiving your reply. Это не показатель инфинитива.",
      "prompt": "Choose the correct closing phrase in a formal email.",
      "answer": "I look forward to receiving your reply."
    },
    "I7": {
      "why": "Discuss — переходный глагол: discuss the issue, без about. Смысловая альтернатива talk about the issue требует предлога, поскольку это другая модель.",
      "prompt": "Choose the verb without an unnecessary preposition.",
      "answer": "We discussed the issue."
    }
  },
  "B1-21": {
    "G6": {
      "why": "While I was reading явно называет I как исполнителя чтения. В Reading the book, the lights went out начальная participle clause ошибочно приписывает чтение lights.",
      "prompt": "Choose the grammatical correction of a dangling modifier about reading.",
      "answer": "While I was reading, the lights went out."
    },
    "E4": {
      "why": "Не все relative clauses можно сократить без потери смысла. The students who will present tomorrow содержит будущую перспективу; students presenting tomorrow может описывать план или текущую характеристику, поэтому проверяй контекст. Сохраняй полную форму, если важны модальность или время.",
      "prompt": "Which statement about shortening relative clauses is accurate?",
      "answer": "Some clauses should remain full to preserve tense, modality or meaning."
    }
  },
  "B1-22": {
    "I3": {
      "why": "No faster than означает, что модель не быстрее старой: скорость может быть равной или меньшей. Это не утверждение точного равенства и не показатель преимущества.",
      "prompt": "Choose the accurate meaning of 'This model is no faster than the old one'.",
      "answer": "It does not have a speed advantage over the old model."
    },
    "E4": {
      "why": "The better of the two — традиционная сравнительная модель выбора из двух. The best of the two также встречается в реальной речи; задание проверяет именно comparative. More better и bestest не являются стандартными формами.",
      "prompt": "Choose the grammatical comparative expression selecting the better of two options.",
      "answer": "This is the better of the two options."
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
console.log('PASS 14 B1 lessons, 28 revised rationales, one clarified prompt; draft status retained.');
