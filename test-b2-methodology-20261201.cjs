'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={
  "B2-01": {
    "I1": {
      "why": "Wish + Past Simple описывает желаемое настоящее, включая привычку: I wish she checked the screen regularly. Wish + would обычно выражает желание изменения поведения; оно тоже было бы естественно в другом контексте, но здесь запрошена именно форма Past Simple.",
      "prompt": "I wish the clerk ___ the screen before each announcement; she never does. Используй именно Past Simple для желаемой привычки, а не wish + would.",
      "answer": "checked"
    },
    "E4": {
      "why": "Checked представляет постоянную гипотетическую функцию, а might have been caught — возможный результат вчера. Had checked тоже грамматически возможно, если речь о конкретной прошлой проверке, но здесь задана постоянная функция.",
      "prompt": "If the app routinely ___ my spelling, yesterday's typo might have been caught. Представь постоянную функцию.",
      "answer": "checked"
    }
  },
  "B2-02": {
    "I5": {
      "why": "Only if вводит необходимое условие: выбор места возможен только при онлайн-бронировании. Само бронирование не гарантирует наличия мест. При вынесении only if в начало возникает инверсия в главной части: can you choose.",
      "prompt": "Only if you book online can you choose a seat. Какая связь установлена?",
      "answer": "Ограничение"
    },
    "E3": {
      "why": "Unless both reviewers agree означает if both reviewers do not agree: без согласия обоих изменения не примут. Согласие необходимо, но из предложения не следует, что его одного достаточно для принятия.",
      "prompt": "No changes will be accepted ___ both reviewers agree. Нужно согласие обоих.",
      "answer": "unless"
    }
  },
  "B2-03": {
    "G5": {
      "why": "Needn't have bought означает, что покупка состоялась, но была необязательной. Didn't need to buy обозначало бы отсутствие необходимости, не устанавливая однозначно, купили ли марки.",
      "prompt": "You bought two stamps, but I already had enough. You needn't have bought either. Что известно о покупке?",
      "answer": "Ненужное выполненное действие"
    },
    "I5": {
      "why": "Could have taken может описывать возможное прошлое событие, а не обязательно неиспользованный шанс. Здесь дальнейшая фраза явно оставляет выбранный маршрут неизвестным.",
      "prompt": "They could have taken the ferry; the records don't show which route they chose. Что установлено?",
      "answer": "Прошлая возможность без вывода о реализации"
    }
  },
  "B2-04": {
    "D3": {
      "why": "This species — единственное число, поэтому has + V3 become. Species имеет одинаковую форму в единственном и множественном числе; this явно указывает на единственное. It is believed that вводит сообщение, а не подтверждённый факт.",
      "prompt": "It is widely believed that this species ___ extinct.",
      "answer": "has become"
    },
    "E3": {
      "why": "The new figures — подлежащее во множественном числе, поэтому are expected to show. Пассив сообщает об ожидании, а не гарантированном росте. Безличная альтернатива: It is expected that the new figures will show a modest rise.",
      "prompt": "The new figures ___ show a modest rise.",
      "answer": "are expected to"
    }
  },
  "B2-05": {
    "G6": {
      "why": "Where I had put the folder сохраняет прямой порядок I + had + put; where обозначает место. Past Perfect передаёт действие, предшествующее прошлому вопросу. Ask + person + not to do — другая модель, для просьбы, а не вопроса о месте.",
      "prompt": "She asked me ___ the folder. Передай вопрос «куда».",
      "answer": "where I had put"
    },
    "I4": {
      "why": "Admit + V-ing: admitted sharing a password. Также возможна that-clause: admitted that they had shared a password. Deny допускает аналогичные модели; reporting verb передаёт позицию говорящего, а не независимое доказательство факта.",
      "prompt": "The student admitted ___ a password.",
      "answer": "sharing"
    }
  },
  "B2-06": {
    "D4": {
      "why": "В активном make + person + V1: They made the employees read. В пассивной модели возвращается to: The employees were made to read. Let не образует такой обычный пассив; для разрешения используй be allowed to.",
      "prompt": "The employees were made ___ the safety procedure again.",
      "answer": "to read"
    },
    "G5": {
      "why": "Had my glasses adjusted после booked an appointment означает организованную услугу, выполненную другим человеком. Само have + object + V3 может также описывать нежелательное событие, например had my wallet stolen.",
      "prompt": "I booked an appointment and had my glasses adjusted. Какой тип ситуации описан?",
      "answer": "Организованная услуга"
    }
  },
  "B2-07": {
    "I5": {
      "why": "Which относится ко всему событию the bus broke down, а не только к существительному bus: задержку вызвала поломка. Это sentential relative clause; она одновременно является дополнительным комментарием, поэтому здесь важно уточнить именно референт.",
      "prompt": "The bus broke down, which delayed the trip. К чему относится which?",
      "answer": "Отсылка ко всему факту"
    },
    "I6": {
      "why": "The first guest to arrive — инфинитив после порядкового определения first, обозначающий очередность прибытия. Waiting или selected могли бы описывать другие характеристики гостя, но не прямо первый факт прибытия.",
      "prompt": "Nora was the first guest ___ at the gate. Передай, что она прибыла первой, используя инфинитив.",
      "answer": "to arrive"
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
const corrected=context.window.grammarBulkLessons.find(x=>x.id==='B2-04').items.find(x=>x.id==='E3');assert(!corrected.options.includes('is expected to'));assert.equal(corrected.answer,'are expected to');
console.log('PASS 7 B2 lessons, 14 revised rationales, corrected plural agreement key; draft status retained.');
