/* Normalise first form to 17 responses, 10 conversation, 8 announcement, 12 academic items. */
(function(){
 const original=listeningPracticeForms[0], type='Listen and Choose a Response';
 const rows=[
 ["Could you confirm which entrance is open?","The courtyard entrance beside the bicycle racks.","The entrance closes at six.","The building is being renovated.","I entered the room yesterday."],
 ["Would you like me to send a copy to your supervisor?","Yes, please include her in the email.","The supervisor's office is upstairs.","I copied the document yesterday.","The email has three attachments."],
 ["Do you know how long the appointment will take?","About twenty minutes, including the initial questions.","It starts at three tomorrow.","The appointment is in room eight.","I booked a different appointment."],
 ["I don't think I've met your project partner.","Let me introduce you before we begin.","The project is due next month.","I met the lecturer yesterday.","We chose a different topic."],
 ["Can we rearrange the tables before the session?","Yes, let's put them in a semicircle.","The session lasts two hours.","The tables were delivered yesterday.","I arranged another meeting."]
 ];
 const extraConv=["Student: I printed my conference badge, but it shows the name of my previous department.\nAssistant: Your registration was created before you transferred. I can update the record and print a replacement badge now.\nStudent: Thank you. I need it before the opening session.",[
 ["Why does the student need help?","The badge shows an outdated department.","The registration was never submitted.","The opening session was cancelled.","The badge has been lost."],
 ["What will the assistant do?","Update the record and print a replacement.","Send the student to another conference.","Request a new registration fee.","Change the opening session time."]]];
 const extraAnn=["The campus lost-property office will be open on Saturday morning this month. Anyone collecting an item must describe it and provide identification. Items found after Friday afternoon will be processed on Monday rather than made available during the weekend.",[
 ["What is required to collect an item?","A description and identification.","A purchase receipt for every item.","A new campus card.","A written recommendation."],
 ["When will items found late on Friday be processed?","Monday.","Saturday morning.","Immediately on Friday night.","The following month."]]];
 let audioNo=22;
 function makeAudio(source){const audio='audio/exam-listening/1-'+(++audioNo)+'.mp3';listeningExamAudio.push({audio,source});return audio;}
 function makeItem(type,source,audio,ask,answer,wrong){const options=[answer,...wrong],rotation=audioNo%4;options.push(...options.splice(0,rotation));const reasons={'The courtyard entrance beside the bicycle racks.':'It identifies the open entrance and gives a clear landmark.','Yes, please include her in the email.':'It accepts the offer and clarifies that the supervisor should be included.','About twenty minutes, including the initial questions.':'It answers the duration question and explains what the estimate includes.','Let me introduce you before we begin.':'It responds to the unfamiliarity by offering an introduction.','Yes, let\'s put them in a semicircle.':'It agrees to rearrange the tables and proposes a specific layout.'};const clean=answer.replace(/[.!?]+$/,'');return {type,source,audio,ask,options,answer,why:'Correct answer: '+clean+'. '+(reasons[answer]||'The recording contains the detail that supports this choice.')}}
 const responses=original.filter(x=>x.type===type);
 rows.forEach(([source,answer,...wrong])=>responses.push(makeItem(type,source,makeAudio(source),'Choose the most appropriate response.',answer,wrong)));
 function trimmed(t,n){const groups=new Map();for(const x of original.filter(x=>x.type===t)){if(!groups.has(x.audio))groups.set(x.audio,[]);groups.get(x.audio).push(x)}return [...groups.values()].flatMap(g=>g.slice(0,n));}
 function extra(t,[source,qs]){const audio=makeAudio(source);return qs.map(([ask,answer,...wrong])=>makeItem(t,source,audio,ask,answer,wrong));}
 const conv='Listen to a Conversation',ann='Listen to an Announcement',talk='Listen to an Academic Talk';
 listeningPracticeForms[0]=[...responses,...trimmed(conv,2),...extra(conv,extraConv),...trimmed(ann,2),...extra(ann,extraAnn),...trimmed(talk,4)];
 if(listeningPracticeForms[0].length!==47)throw Error('First Listening form is incomplete');
})();
attachListeningForms();

(function improveListeningExplanations(){
 const stop=new Set('the a an and or but if then than this that these those with from into about after before when where which who what why how is are was were be been being to of in on at for by as it its they them their he she we you i does did do can could would should'.split(' '));
 const terms=text=>(String(text||'').toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[]).filter(word=>word.length>2&&!stop.has(word));
 const evidenceOverrides=new Map([
  ["Why does Maya speak to the clerk?|Her current reservation is too short.","Maya: Hi, I reserved a study room for our group tomorrow, but the confirmation says the room is only available for thirty minutes."],
  ["What distinction does the lecturer make?|Recognising material and recalling it independently.","A useful distinction in learning research is the difference between recognition and recall."],
  ["What does A suggest?|Use another recording room.","A: The microphone was next to the computer fan. Try the smaller studio upstairs; it has quieter equipment."],
  ["What prevents B from booking now?|The date is outside the booking window.","B: I tried, but the website only allows members to book seven days in advance. Our session is ten days away."],
  ["What is the student asked to do?|Describe when the problem appeared.","Student: It was loose when I first unfolded it. Shall I write that down?"],
  ["What should students with their own tickets bring?|Proof of payment.","If you have already purchased your own ticket, bring the receipt instead."],
  ["What is the visitor trying to find out?|Whether refreshments are available.","It serves drinks and sandwiches, not hot meals."],
  ["What does the lecturer suggest about geometry?|It is useful but not the only factor.","Biologists therefore combine geometry with information about an animal's environment and adaptations."],
  ["Why does the customer want to change the booking?|Bad weather is expected.","Customer: I booked a bicycle for Saturday morning, but the forecast is terrible."],
  ["What has changed?|Thursday closing time is later.","The design studio will remain open until eight on Thursdays during the final project period."],
  ["Why does the student need to change sessions?|Another examination now conflicts with it.","Student: I signed up for the afternoon speaking assessment, but my practical exam has just been moved to the same time."],
  ["Why might the headphones not work with the phone?|The connection type is different.","Assistant: Your phone doesn't have the same socket."],
  ["What is an advantage of the eastern entrance?|It is accessible by public transport.","B: The eastern entrance is open. It adds about fifteen minutes to the walk, but everyone can reach it by bus."],
  ["What is wrong with the rota?|It assigns two duties at once.","A: The volunteer rota shows me working at the information desk and the equipment table at the same time."],
  ["Why does the student contact the adviser?|The intended job has changed.","Student: My practice interview is booked for a marketing position, but I've decided to apply for an engineering placement."],
  ["What may explain the inconsistency?|The sensors were in different conditions.","B: I noticed we placed one sensor beside a sunny window and the other in shade."],
  ["How can the student borrow a book?|Show alternative photographic identification.","Librarian: Show another photo ID and I can access your record."],
  ["How can students obtain individual feedback?|Book a separate session.","Individual feedback sessions will be offered separately after the workshop through the booking system."],
  ["What should the student change?|The numerical format.","Tutor: The system expects the answer rounded to two decimal places."],
  ["Why mention a fish population?|To illustrate the balance between removal and reproduction.","A fish population may reproduce each year, but if people remove fish faster than the population can replace them, its size will decline."],
  ["Why is monitoring needed?|Recovery rates can change with environmental conditions.","Monitoring is important because changes in temperature, habitat or rainfall can affect the rate at which resources recover."],
  ["Does the technique require abandoning one's position?|No, it supports more accurate responses.","The technique does not require them to abandon their own view; it helps them respond to the actual argument rather than to an assumption."],
  ["Why mention that's interesting?|It can have different communicative meanings.","A phrase such as that's interesting can express genuine curiosity, polite acknowledgement or even uncertainty, depending on tone and context."],
  ["What must food providers display?|Ingredient and allergen information.","Anyone preparing food must list the main ingredients and possible allergens on a card beside their dish."],
  ["What restriction applies to the article?|It cannot normally be borrowed.","Librarian: You can read it here and make a permitted copy of the relevant pages."],
  ["Why does the student contact the teacher?|The booking description seems incorrect.","Student: I booked a study appointment for help with academic vocabulary, but the confirmation says grammar consultation."],
  ["What possibility does B suggest?|An assumption may fail under warmer conditions.","B: Perhaps one of our assumptions is no longer valid at higher temperatures."],
  ["How are seats allocated?|In order of arrival.","Seats are available on a first-come, first-served basis."],
  ["Is reading the background document compulsory?|No, it is recommended but optional.","Attendees are encouraged to read the short background document available on the course page, although reading it is not a condition of entry."],
  ["Is prior reading required for attendance?|No, it is helpful but not compulsory.","Lecturer: You can still attend. The speaker will introduce the central question, though reading the abstract beforehand will help you follow the discussion."],
  ["Why use different prototypes at different stages?|Different uncertainties require different kinds of evidence.","Designers therefore select a prototype according to the uncertainty they need to reduce at a particular stage."],
  ["What is missing from the current test?|Verification of the result after submission.","B: Add a check for the saved record and reload the page to see whether the data persist."],
  ["How should presenters address visitors?|Use explanations accessible to non-specialists.","Presenters should explain the research question and main findings without assuming that visitors have specialised knowledge."],
  ["Why provide a specific example?|It helps staff identify what can be improved.","Teacher: There is an optional comment field at the end. Mention a specific example, such as speech speed or unfamiliar vocabulary, so the feedback is actionable."],
  ["What problem is described?|Progress differs between devices.","Student: I completed an exercise on my laptop, but when I opened the application on my phone it was still marked unfinished."],
  ["Why might an overall total conceal weaknesses?|Performance can differ across question types.","For example, a learner may answer factual reading questions accurately but struggle with inference questions."]
 ]);
 function evidenceFor(item){
  const override=evidenceOverrides.get(item.ask+'|'+item.answer);
  if(override)return override;
  const answerTerms=[...new Set(terms(item.answer))];
  if(!answerTerms.length)return '';
  const askTerms=[...new Set(terms(item.ask))];
  const sentences=String(item.source||'').split(/(?<=[.!?])\s+|\n+/).map(value=>value.trim()).filter(value=>value.length>15);
  let best='',bestScore=0,bestHits=0;
  for(const sentence of sentences){
   const sentenceTerms=new Set(terms(sentence));
   const answerHits=answerTerms.filter(word=>sentenceTerms.has(word)).length;
   const askHits=askTerms.filter(word=>sentenceTerms.has(word)).length;
   const score=answerHits*3+askHits;
   if(score>bestScore){best=sentence;bestScore=score;bestHits=answerHits;}
  }
  return bestHits?best.slice(0,240):'';
 }
 for(const form of listeningPracticeForms)for(const item of form){
  if(typeof item.why==='string')item.why=item.why.replace(/([.!?])\1+/g,'$1');
  if(item.type==='Listen and Choose a Response'||!item.why||item.why.includes('Evidence:'))continue;
  const evidence=evidenceFor(item);
  if(evidence){
   item.why=item.why.replace(/\s*Review the (?:relevant part of the )?recording for the evidence\.?\s*$/i,'').trim();
   item.why+=' Evidence: "'+evidence.replace(/[.!?]+$/,'')+'".';
  }
 }
})();

/* Package 19: author-reviewed response choices; spoken prompts and audio paths unchanged. */
const listeningPracticeFormsDaily18=listeningPracticeForms.map(form=>form.slice());
const reviewedResponsesPackage19=[
  {
    "form": 0,
    "pos": 0,
    "source": "Do you know whether the library stays open during the holiday?",
    "answer": "Yes, but it closes at six instead of ten.",
    "distractors": [
      "The library closes at ten on weekdays.",
      "The holiday schedule was posted yesterday.",
      "Yes, I know where the library is."
    ],
    "why": "The question asks whether holiday access continues, not where the library is or when it normally closes. The answer confirms access and gives the changed closing time."
  },
  {
    "form": 0,
    "pos": 1,
    "source": "Would you mind moving your bag so I can sit down?",
    "answer": "Of course. I'll put it under the table.",
    "distractors": [
      "I'll be sitting here until noon.",
      "No, the seat next to mine is taken.",
      "I brought a bag for my books."
    ],
    "why": "Would you mind introduces a request to move the bag. The answer accepts and offers an immediate action, rather than describing the seat or bag."
  },
  {
    "form": 0,
    "pos": 2,
    "source": "I'm afraid I won't be able to finish the report by Thursday.",
    "answer": "Would Friday afternoon give you enough time?",
    "distractors": [
      "The report was due last Thursday.",
      "The first section is already on page two.",
      "Friday's meeting has been cancelled."
    ],
    "why": "The speaker signals difficulty meeting a deadline. Asking whether Friday would be enough time directly negotiates an extension."
  },
  {
    "form": 0,
    "pos": 3,
    "source": "How did you find the guest lecture yesterday?",
    "answer": "The examples made the topic much clearer.",
    "distractors": [
      "The lecture starts at half past two.",
      "The guest lecturer is from another university.",
      "I picked up the lecture notes at reception."
    ],
    "why": "How did you find asks for an opinion here, not a location. The answer evaluates the clarity of the examples."
  },
  {
    "form": 0,
    "pos": 4,
    "source": "Could you give me a hand with these boxes?",
    "answer": "Sure. Which ones should I carry first?",
    "distractors": [
      "The empty boxes belong to the office.",
      "I put the smaller box beside the door.",
      "The delivery should arrive after lunch."
    ],
    "why": "Give me a hand means help with a task. Offering to carry boxes and asking which ones to start with meets the request."
  },
  {
    "form": 0,
    "pos": 5,
    "source": "I thought the meeting was supposed to start at nine.",
    "answer": "It was moved to half past nine this morning.",
    "distractors": [
      "The last meeting finished at nine.",
      "Nine people have confirmed so far.",
      "The agenda is on the shared drive."
    ],
    "why": "The speaker expected a nine o'clock start. A revised start time explains why that expectation is no longer accurate."
  },
  {
    "form": 0,
    "pos": 6,
    "source": "Have you had a chance to look over my draft?",
    "answer": "Not yet, but I'll read it after lunch.",
    "distractors": [
      "The final report is due next week.",
      "I sent you the earlier version yesterday.",
      "My draft is still missing an introduction."
    ],
    "why": "Look over my draft means review the speaker's work. The answer gives the review status and a commitment to read it later."
  },
  {
    "form": 0,
    "pos": 7,
    "source": "You wouldn't happen to have a spare pen, would you?",
    "answer": "Here, you can borrow this one.",
    "distractors": [
      "I used the last page of my notebook.",
      "The pens are sold at the campus shop.",
      "I prefer writing in pencil during class."
    ],
    "why": "The negative question is a polite request for a spare pen. Offering a pen immediately fulfills that request."
  },
  {
    "form": 0,
    "pos": 8,
    "source": "I'm not sure which train will get us there before noon.",
    "answer": "Let's check the departure times together.",
    "distractors": [
      "The station is on the other side of town.",
      "The return fare is cheaper at weekends.",
      "The noon train leaves from platform three."
    ],
    "why": "The issue is arrival before noon, not station location or departure at noon. Checking departure times is the useful next step."
  },
  {
    "form": 0,
    "pos": 9,
    "source": "Why don't we ask our tutor to clarify the assignment?",
    "answer": "Good idea. We can email her this evening.",
    "distractors": [
      "She explained the previous assignment on Monday.",
      "The assignment is worth twenty percent.",
      "Our tutor's office is on the second floor."
    ],
    "why": "Why don't we proposes a joint action. Accepting and suggesting a way to contact the tutor directly responds to that suggestion."
  },
  {
    "form": 0,
    "pos": 10,
    "source": "Is there any way I could exchange these tickets?",
    "answer": "Yes, provided the performance hasn't sold out.",
    "distractors": [
      "The tickets were issued at the main entrance.",
      "The evening performance begins at seven.",
      "Yes, you can collect them from the box office."
    ],
    "why": "The speaker asks whether an exchange is possible. The answer confirms that it is subject to seat availability, not collection procedures."
  },
  {
    "form": 0,
    "pos": 11,
    "source": "I could hardly hear the speaker from the back of the room.",
    "answer": "Perhaps we should sit closer next time.",
    "distractors": [
      "The speaker was the last person to arrive.",
      "I left the room before the talk ended.",
      "The front row had six empty seats after the talk."
    ],
    "why": "The speaker reports a hearing problem. Sitting closer next time addresses the difficulty rather than merely describing the event."
  },
  {
    "form": 0,
    "pos": 12,
    "source": "Could you confirm which entrance is open?",
    "answer": "The courtyard entrance beside the bicycle racks.",
    "distractors": [
      "The courtyard entrance is being repainted.",
      "The bicycle racks are beside the main building.",
      "The entrance closes at six this evening."
    ],
    "why": "Which entrance requires identification of a particular access point. The answer names the courtyard entrance and gives a landmark."
  },
  {
    "form": 0,
    "pos": 13,
    "source": "Would you like me to send a copy to your supervisor?",
    "answer": "Yes, please include her in the email.",
    "distractors": [
      "The supervisor sent the original document.",
      "I'll ask her about the meeting tomorrow.",
      "The attachment is in the shared folder."
    ],
    "why": "The speaker offers to send a copy to an additional recipient. Accepting that offer and asking for the supervisor to be included is the direct response."
  },
  {
    "form": 0,
    "pos": 14,
    "source": "Do you know how long the appointment will take?",
    "answer": "About twenty minutes, including the initial questions.",
    "distractors": [
      "The appointment begins at three tomorrow.",
      "You'll need to book it by Friday.",
      "The waiting room is on the first floor."
    ],
    "why": "How long asks for duration, not a starting time, deadline or location. The answer supplies the expected length."
  },
  {
    "form": 0,
    "pos": 15,
    "source": "I don't think I've met your project partner.",
    "answer": "Let me introduce you before we begin.",
    "distractors": [
      "The project is due at the end of term.",
      "My partner finished the introduction yesterday.",
      "We haven't chosen a presentation room."
    ],
    "why": "The speaker indicates that an introduction is needed. Offering to introduce the partner before beginning resolves that social situation."
  },
  {
    "form": 0,
    "pos": 16,
    "source": "Can we rearrange the tables before the session?",
    "answer": "Yes, let's put them in a semicircle.",
    "distractors": [
      "The tables were moved here last week.",
      "The session is listed on the noticeboard.",
      "The chairs are being delivered tomorrow."
    ],
    "why": "Can we asks about the feasibility of rearranging the tables now. The answer agrees and proposes a specific arrangement."
  },
  {
    "form": 1,
    "pos": 0,
    "source": "Could you hold the door for a moment?",
    "answer": "Certainly, go ahead.",
    "distractors": [
      "The door is beside the reception desk.",
      "I held a meeting in this room yesterday.",
      "The entrance is locked after six."
    ],
    "why": "Holding the door is an immediate courtesy. Go ahead indicates that the other person may pass through."
  },
  {
    "form": 1,
    "pos": 1,
    "source": "Has the parcel arrived yet?",
    "answer": "Not yet, but it's due this afternoon.",
    "distractors": [
      "It was sent from the warehouse on Tuesday.",
      "The tracking number is on your receipt.",
      "The delivery address is on the order form."
    ],
    "why": "The word yet asks about present arrival status. Not yet followed by the expected arrival time answers it directly."
  },
  {
    "form": 1,
    "pos": 2,
    "source": "What did you think of the workshop?",
    "answer": "The practical exercises were especially useful.",
    "distractors": [
      "The next workshop starts on Tuesday.",
      "The exercises are available on the website.",
      "I registered for the workshop online."
    ],
    "why": "What did you think asks for an evaluation. Describing the exercises as useful gives an opinion based on attending."
  },
  {
    "form": 1,
    "pos": 3,
    "source": "I'd rather postpone the meeting.",
    "answer": "All right, let's find another time.",
    "distractors": [
      "The meeting room is available this afternoon.",
      "I printed the agenda before lunch.",
      "The previous meeting lasted an hour."
    ],
    "why": "Postpone means move the meeting to a later time. Agreeing to find another time accepts that proposal."
  },
  {
    "form": 1,
    "pos": 4,
    "source": "Do I need to bring my own laptop?",
    "answer": "No, computers are provided.",
    "distractors": [
      "The laptops are kept in the equipment room.",
      "I charged my laptop this morning.",
      "The session is about using spreadsheets."
    ],
    "why": "Do I need to bring asks about a requirement. The answer removes that requirement by explaining that computers are supplied."
  },
  {
    "form": 1,
    "pos": 5,
    "source": "I'm having trouble opening this file.",
    "answer": "Try downloading it before you open it.",
    "distractors": [
      "The file was saved in the project folder.",
      "The document contains last week's notes.",
      "The attachment was sent before noon."
    ],
    "why": "The speaker needs troubleshooting help, not a description of the file. Downloading before opening is a concrete action to try."
  },
  {
    "form": 1,
    "pos": 6,
    "source": "How far is the station from here?",
    "answer": "About ten minutes on foot.",
    "distractors": [
      "The station opens at six every morning.",
      "The train leaves in about ten minutes.",
      "The ticket office is next to platform two."
    ],
    "why": "How far is a question about distance. Walking time describes the distance in practical terms; a departure time does not."
  },
  {
    "form": 1,
    "pos": 7,
    "source": "Would you like a receipt?",
    "answer": "Yes, please. I need it for my expenses.",
    "distractors": [
      "The receipt was printed on recycled paper.",
      "I'll pay the next bill by card.",
      "The expenses form is due on Monday."
    ],
    "why": "The cashier offers a receipt. The answer accepts it and explains why it is needed."
  },
  {
    "form": 1,
    "pos": 8,
    "source": "Could we split the cost?",
    "answer": "Sure, let's each pay half.",
    "distractors": [
      "The total is printed at the bottom.",
      "The bill includes a service charge.",
      "I paid for the tickets last week."
    ],
    "why": "Split the cost means share payment. Paying half each directly agrees to that proposal."
  },
  {
    "form": 1,
    "pos": 9,
    "source": "I missed the last bus.",
    "answer": "Shall I call you a taxi?",
    "distractors": [
      "The next bus leaves tomorrow morning.",
      "The bus stop is across from the library.",
      "I bought a weekly travel pass."
    ],
    "why": "Missing the last bus creates a transport problem. Offering to call a taxi proposes an alternative rather than simply describing the bus service."
  },
  {
    "form": 1,
    "pos": 10,
    "source": "Where should I leave the keys?",
    "answer": "In the envelope at reception.",
    "distractors": [
      "The keys were copied yesterday.",
      "Reception closes at half past five.",
      "The envelope has your name on it."
    ],
    "why": "Where should I leave asks for a destination or location. The answer identifies both the container and its location."
  },
  {
    "form": 1,
    "pos": 11,
    "source": "Is the elevator out of order?",
    "answer": "Yes, we'll need to use the stairs.",
    "distractors": [
      "The elevator is next to reception.",
      "The stairs were painted last week.",
      "The repair company has an office here."
    ],
    "why": "Out of order means not functioning. The answer confirms the fault and tells the speaker how to reach another floor."
  },
  {
    "form": 1,
    "pos": 12,
    "source": "Would it be possible to change my appointment?",
    "answer": "Let me check which other times are available.",
    "distractors": [
      "The appointment usually takes half an hour.",
      "The clinic is closed on Sundays.",
      "I have your original appointment number."
    ],
    "why": "The speaker requests a change. Checking alternative times advances that request instead of merely discussing the existing booking."
  },
  {
    "form": 1,
    "pos": 13,
    "source": "I really appreciate your help.",
    "answer": "You're welcome; I'm glad it worked out.",
    "distractors": [
      "I sent the instructions this morning.",
      "The work took longer than expected.",
      "The next task is due on Friday."
    ],
    "why": "I appreciate your help expresses thanks. You're welcome acknowledges that gratitude naturally."
  },
  {
    "form": 1,
    "pos": 14,
    "source": "Do you happen to know her email address?",
    "answer": "Yes, I'll forward her contact details.",
    "distractors": [
      "She usually checks her inbox at lunchtime.",
      "Her office is on the third floor.",
      "I received her message last week."
    ],
    "why": "The speaker asks for a specific address. Offering the contact details supplies the requested information."
  },
  {
    "form": 1,
    "pos": 15,
    "source": "I've left my notebook at home.",
    "answer": "You can borrow some paper from me.",
    "distractors": [
      "The lecture notes will be available online tomorrow.",
      "I bought my notebook at the campus shop.",
      "The assignment is due at the end of class."
    ],
    "why": "The forgotten notebook creates an immediate need for something to write on. Offering paper solves that problem."
  },
  {
    "form": 1,
    "pos": 16,
    "source": "When is the report due?",
    "answer": "By the end of Friday.",
    "distractors": [
      "The report must include three sections.",
      "The last report was submitted on Friday.",
      "The tutor will read it next week."
    ],
    "why": "Due refers to the submission deadline. By the end of Friday supplies that deadline, not the content or marking date."
  },
  {
    "form": 2,
    "pos": 0,
    "source": "Did you manage to get a seat?",
    "answer": "Yes, there was one near the window.",
    "distractors": [
      "The seats near the window were recently repaired.",
      "I bought the ticket online yesterday.",
      "The train leaves from platform six."
    ],
    "why": "Manage to asks whether the speaker succeeded in finding a seat. The answer confirms success and describes where the seat was."
  },
  {
    "form": 2,
    "pos": 1,
    "source": "Could you turn the music down a little?",
    "answer": "Of course, is this better?",
    "distractors": [
      "The concert begins in ten minutes.",
      "This song is on their latest album.",
      "The speakers are beside the television."
    ],
    "why": "Turn down means reduce volume. Asking whether the adjusted volume is better indicates immediate compliance."
  },
  {
    "form": 2,
    "pos": 2,
    "source": "I'm not convinced this plan will work.",
    "answer": "Let's discuss what could go wrong.",
    "distractors": [
      "The plan was circulated on Monday.",
      "The first stage is shown on page two.",
      "We have already booked the meeting room."
    ],
    "why": "The speaker doubts the plan will succeed. Discussing possible failures addresses that concern before proceeding."
  },
  {
    "form": 2,
    "pos": 3,
    "source": "Are you free after class?",
    "answer": "Yes, I don't have anything scheduled.",
    "distractors": [
      "The class is free of charge.",
      "My next class is in the same room.",
      "I finished the homework before lunch."
    ],
    "why": "Free after class means available at that time, not exempt from payment. The answer confirms no other commitment."
  },
  {
    "form": 2,
    "pos": 4,
    "source": "The printer has run out of paper.",
    "answer": "I'll get a fresh pack from the cupboard.",
    "distractors": [
      "The printer is connected to the office network.",
      "The article has already been printed.",
      "The paper supplier opens at nine."
    ],
    "why": "Run out of means there is no supply left. Offering to fetch a new pack addresses the shortage."
  },
  {
    "form": 2,
    "pos": 5,
    "source": "Would you prefer to sit outside?",
    "answer": "Only if it isn't too windy.",
    "distractors": [
      "The outside tables were cleaned this morning.",
      "The door leads to the courtyard.",
      "The chairs inside are made of wood."
    ],
    "why": "The question asks for a seating preference. The answer expresses a conditional preference based on the weather."
  },
  {
    "form": 2,
    "pos": 6,
    "source": "How often do you use the gym?",
    "answer": "Usually twice a week.",
    "distractors": [
      "The gym opens at half past six.",
      "It's a fifteen-minute walk from home.",
      "I usually spend an hour there."
    ],
    "why": "How often asks for frequency, not opening time, distance or session length. Twice a week answers it."
  },
  {
    "form": 2,
    "pos": 7,
    "source": "I'm afraid there's been a misunderstanding.",
    "answer": "Let's go over the details together.",
    "distractors": [
      "The original agreement was sent yesterday.",
      "The meeting is in the smaller room.",
      "The final version has already been printed."
    ],
    "why": "A misunderstanding requires clarification. Going over the details together is an appropriate way to resolve it."
  },
  {
    "form": 2,
    "pos": 8,
    "source": "Is this seat taken?",
    "answer": "No, feel free to sit here.",
    "distractors": [
      "The ticket includes a reserved seat.",
      "The seats in the front row are wider.",
      "I took the earlier train this morning."
    ],
    "why": "Taken here means occupied or reserved. The answer says the seat is available and invites the speaker to use it."
  },
  {
    "form": 2,
    "pos": 9,
    "source": "Can I pay by card?",
    "answer": "Yes, just tap it here.",
    "distractors": [
      "The card machine is beside the receipt printer.",
      "The total is twelve dollars.",
      "The bank issued my card last month."
    ],
    "why": "The question asks whether card payment is accepted. The answer confirms the payment method and explains the next action."
  },
  {
    "form": 2,
    "pos": 10,
    "source": "I'd like to reserve a table for four.",
    "answer": "Certainly. What time would you like?",
    "distractors": [
      "The tables are cleaned between bookings.",
      "The restaurant has four private rooms.",
      "Our lunch menu is available until three."
    ],
    "why": "The speaker requests a reservation for four people. Asking for the desired time is necessary to complete the booking."
  },
  {
    "form": 2,
    "pos": 11,
    "source": "Have you seen my charger anywhere?",
    "answer": "I think I saw it next to the sofa.",
    "distractors": [
      "My phone is fully charged now.",
      "The charger I bought last week was inexpensive.",
      "The power outlet is behind the desk."
    ],
    "why": "Have you seen my charger asks about the whereabouts of a particular object. The answer gives its likely location."
  },
  {
    "form": 2,
    "pos": 12,
    "source": "Could you give me some feedback?",
    "answer": "Yes, I'll mark the sections that need work.",
    "distractors": [
      "The feedback form closes tomorrow.",
      "The document has five sections.",
      "I received feedback on my own report yesterday."
    ],
    "why": "The speaker asks for evaluative comments. Offering to identify sections needing work provides that kind of feedback."
  },
  {
    "form": 2,
    "pos": 13,
    "source": "Is there a fee for joining?",
    "answer": "No, membership is free for students.",
    "distractors": [
      "The membership form is available online.",
      "The club meets twice a month.",
      "New members receive a welcome email."
    ],
    "why": "The question is specifically about cost. The answer establishes that student membership is free."
  },
  {
    "form": 2,
    "pos": 14,
    "source": "I can't make sense of these instructions.",
    "answer": "Let me explain the first step.",
    "distractors": [
      "The instructions are attached to the package.",
      "I printed another copy this morning.",
      "The machine has three settings."
    ],
    "why": "Make sense of means understand. Explaining the first step helps resolve the speaker's confusion."
  },
  {
    "form": 2,
    "pos": 15,
    "source": "What time should we set off?",
    "answer": "Around seven, to avoid the traffic.",
    "distractors": [
      "The road is closed near the bridge.",
      "The journey takes about forty minutes.",
      "We should bring a map with us."
    ],
    "why": "What time should we set off asks for a departure time. The answer proposes seven and gives a reason."
  },
  {
    "form": 2,
    "pos": 16,
    "source": "Thanks for letting me know.",
    "answer": "No problem; I didn't want you to miss it.",
    "distractors": [
      "The notice was posted this morning.",
      "I'll check the timetable after lunch.",
      "The meeting takes place in room three."
    ],
    "why": "The speaker expresses gratitude for being informed. The answer acknowledges the thanks and explains the reason for sharing the information."
  }
];
for(const card of reviewedResponsesPackage19){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.answer!==card.answer||old.type!=="Listen and Choose a Response")throw Error("Response review source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}

// Preserve package 19 for historical attempts; spoken prompts and audio paths remain unchanged.
const listeningPracticeFormsResponse19=listeningPracticeForms.map(form=>form.slice());
const reviewedResponsesPackage20=[
  {
    "form": 3,
    "pos": 0,
    "source": "Did you catch the announcement?",
    "answer": "Only the last part. What did I miss?",
    "distractors": [
      "The speaker was standing near the back.",
      "The announcement is also on the website.",
      "I was waiting for the earlier session."
    ],
    "why": "Catch here means hear or understand, not physically catch. The reply acknowledges that only part was heard and asks for the missing information."
  },
  {
    "form": 3,
    "pos": 1,
    "source": "Could you put me through to reception?",
    "answer": "Certainly, hold the line.",
    "distractors": [
      "I'll ask reception to call the technician.",
      "The number is printed on your visitor pass.",
      "You can collect the keys from reception."
    ],
    "why": "Put me through is a request to connect a telephone call. Asking the caller to hold the line directly facilitates that connection."
  },
  {
    "form": 3,
    "pos": 2,
    "source": "I'm running a little late.",
    "answer": "Don't worry, we haven't started.",
    "distractors": [
      "The room is booked until noon.",
      "I'll be leaving a little early today.",
      "The session usually takes an hour."
    ],
    "why": "Running late means being behind schedule. Reassuring the speaker that the event has not started addresses the immediate concern."
  },
  {
    "form": 3,
    "pos": 3,
    "source": "Is there anything else I can help with?",
    "answer": "No, that's everything, thank you.",
    "distractors": [
      "I found the service desk near the entrance.",
      "I'll be helping with the next appointment.",
      "The other assistant is on a break."
    ],
    "why": "The speaker offers further assistance. The best reply politely declines additional help and thanks the person for what has already been done."
  },
  {
    "form": 3,
    "pos": 4,
    "source": "Would you recommend this course?",
    "answer": "Yes, especially if you enjoy practical work.",
    "distractors": [
      "The course has a different instructor this year.",
      "The registration form is available online.",
      "The lecture room holds about forty students."
    ],
    "why": "The question asks for an opinion and recommendation, not administrative facts. The reply endorses the course for a particular kind of learner."
  },
  {
    "form": 3,
    "pos": 5,
    "source": "How much longer will the repair take?",
    "answer": "We should be finished in about an hour.",
    "distractors": [
      "The replacement part arrived this morning.",
      "We'll send the invoice by email.",
      "The technician checked the wiring first."
    ],
    "why": "How much longer asks about the remaining duration. An estimate of one hour directly answers it, unlike the repair details or billing arrangements."
  },
  {
    "form": 3,
    "pos": 6,
    "source": "Shall we meet halfway?",
    "answer": "Sure, the café by the bridge is convenient.",
    "distractors": [
      "The café has a new menu this week.",
      "I usually take the bus across the bridge.",
      "The meeting is scheduled for Friday."
    ],
    "why": "Meeting halfway proposes a mutually convenient location. Agreeing and suggesting a specific café responds to that proposal."
  },
  {
    "form": 3,
    "pos": 7,
    "source": "I don't suppose you've seen my glasses?",
    "answer": "Yes, they're beside the kettle.",
    "distractors": [
      "I left my own pair at home.",
      "The kettle needs to be refilled.",
      "I have an appointment with the optician tomorrow."
    ],
    "why": "I don't suppose you've seen is a polite way of asking where a missing item is. The reply identifies the location of the speaker's glasses."
  },
  {
    "form": 3,
    "pos": 8,
    "source": "Are the results out yet?",
    "answer": "They'll be posted tomorrow morning.",
    "distractors": [
      "The marking criteria were published last week.",
      "The exam had two written sections.",
      "The results page requires your student number."
    ],
    "why": "Out means publicly available in this context. Saying when the results will be posted answers whether they are available yet."
  },
  {
    "form": 3,
    "pos": 9,
    "source": "I'd like to speak to the manager.",
    "answer": "I'll see whether she's available.",
    "distractors": [
      "The manager usually checks the stock in the morning.",
      "You'll find the price on the receipt.",
      "The customer service desk is on this floor."
    ],
    "why": "The speaker requests access to a person. Offering to check the manager's availability is a direct next step toward arranging the conversation."
  },
  {
    "form": 3,
    "pos": 10,
    "source": "Could you show me the way to the lecture hall?",
    "answer": "Go straight ahead and take the second left.",
    "distractors": [
      "The lecture is open to all departments.",
      "You can borrow the lecture notes afterwards.",
      "The hall has recently been renovated."
    ],
    "why": "The request is for walking directions. The reply supplies a route using a turn and a direction rather than facts about the lecture or venue."
  },
  {
    "form": 3,
    "pos": 11,
    "source": "How was your first day at work?",
    "answer": "Busy, but everyone was very welcoming.",
    "distractors": [
      "My next shift begins at nine.",
      "The office is close to the station.",
      "I was offered a contract last month."
    ],
    "why": "How was asks for an account of the experience. Busy and welcoming describe both the workload and the social atmosphere of the first day."
  },
  {
    "form": 3,
    "pos": 12,
    "source": "I think we've gone over budget.",
    "answer": "Then we should review our expenses.",
    "distractors": [
      "The next meeting is on the tenth.",
      "The spending report uses a new layout.",
      "We have already chosen the project topic."
    ],
    "why": "Going over budget means spending more than planned. Reviewing expenses addresses that specific financial problem."
  },
  {
    "form": 3,
    "pos": 13,
    "source": "Do you have change for a ten?",
    "answer": "Yes, would two fives be all right?",
    "distractors": [
      "The total comes to twelve pounds.",
      "The cash machine is outside the station.",
      "We accept contactless payments here."
    ],
    "why": "Change for a ten means smaller denominations with the same total value. Two fives add up to ten and directly satisfy the request."
  },
  {
    "form": 3,
    "pos": 14,
    "source": "I've been meaning to call you.",
    "answer": "I'm glad you got in touch.",
    "distractors": [
      "My phone number is still the same.",
      "The office usually closes at four.",
      "I'll send the address by email tomorrow."
    ],
    "why": "Been meaning to call means having intended to make contact for some time. The reply welcomes the contact that has finally occurred."
  },
  {
    "form": 3,
    "pos": 15,
    "source": "Would you mind if I opened the window?",
    "answer": "Not at all; it's rather warm in here.",
    "distractors": [
      "The window was cleaned this morning.",
      "The heating is controlled from the hallway.",
      "The blinds are a little dusty."
    ],
    "why": "Would you mind asks whether the listener objects to an action. Not at all grants permission, and the comment about warmth supports opening the window."
  },
  {
    "form": 3,
    "pos": 16,
    "source": "Can we take a short break?",
    "answer": "Absolutely, let's resume in ten minutes.",
    "distractors": [
      "We have two topics left on the agenda.",
      "The next session is in another room.",
      "The handouts are on the front table."
    ],
    "why": "The speaker asks to pause the activity. Agreeing and specifying when to resume gives a clear response to that request."
  },
  {
    "form": 4,
    "pos": 0,
    "source": "Would you like me to take a message?",
    "answer": "Yes, please tell him I'll call again tomorrow.",
    "distractors": [
      "He's been working on a new project.",
      "I'll be away from my desk this afternoon.",
      "The phone directory is being updated."
    ],
    "why": "The speaker offers to relay a message. The reply accepts and provides the precise information to pass on to the absent person."
  },
  {
    "form": 4,
    "pos": 1,
    "source": "Is the ticket still valid?",
    "answer": "Yes, until the end of the month.",
    "distractors": [
      "The ticket office opens at eight.",
      "The ticket includes a seat reservation.",
      "The return fare is more expensive."
    ],
    "why": "Still valid asks whether the ticket remains usable. The reply confirms validity and identifies its expiration point."
  },
  {
    "form": 4,
    "pos": 2,
    "source": "I'm struggling to keep up with the reading.",
    "answer": "Why not focus on the assigned chapters first?",
    "distractors": [
      "The reading list was posted on Monday.",
      "The lecturer uses the same textbook every year.",
      "The library has extended its opening hours."
    ],
    "why": "Keep up with means stay at the expected pace. The suggestion to prioritise assigned chapters offers a practical way to manage the workload."
  },
  {
    "form": 4,
    "pos": 3,
    "source": "Have you ever been to this exhibition?",
    "answer": "No, this is my first visit.",
    "distractors": [
      "The exhibition includes several local artists.",
      "The gallery is closed on Mondays.",
      "The admission price is lower for students."
    ],
    "why": "Have you ever asks about previous experience. The reply says no and confirms that this is the speaker's first visit to this exhibition."
  },
  {
    "form": 4,
    "pos": 4,
    "source": "May I borrow your dictionary?",
    "answer": "Of course, just return it before class.",
    "distractors": [
      "The dictionary has a section on pronunciation.",
      "The library keeps reference books upstairs.",
      "I'll need to look up that term later."
    ],
    "why": "The question seeks permission to borrow an object. The reply grants permission subject to a clear return deadline."
  },
  {
    "form": 4,
    "pos": 5,
    "source": "What seems to be the problem?",
    "answer": "The screen goes blank when I log in.",
    "distractors": [
      "I usually log in from my laptop.",
      "The account was created on Monday.",
      "The display is set to its default brightness."
    ],
    "why": "The question asks for a description of a fault. A screen that goes blank during login identifies both the symptom and its trigger."
  },
  {
    "form": 4,
    "pos": 6,
    "source": "Could we move on to the next item?",
    "answer": "Certainly, we've covered this one.",
    "distractors": [
      "The next item is printed on the reverse side.",
      "The agenda was sent out yesterday.",
      "We have copies of last week's minutes."
    ],
    "why": "Move on means proceed to the next topic. The reply agrees and indicates that the current topic has already been discussed sufficiently."
  },
  {
    "form": 4,
    "pos": 7,
    "source": "I've had a change of heart.",
    "answer": "All right, what would you prefer to do instead?",
    "distractors": [
      "The original plan was sent by email.",
      "We have already printed the invitations.",
      "The appointment is written in my diary."
    ],
    "why": "A change of heart is a change in opinion or intention. Asking what the person now prefers acknowledges the new decision and invites an alternative."
  },
  {
    "form": 4,
    "pos": 8,
    "source": "Who should I contact about the timetable?",
    "answer": "The department administrator deals with it.",
    "distractors": [
      "The timetable was revised last Friday.",
      "The lecture starts at half past nine.",
      "The department is moving to a new building."
    ],
    "why": "Who should I contact asks for the responsible person or role. Naming the department administrator supplies the requested contact."
  },
  {
    "form": 4,
    "pos": 9,
    "source": "Is it all right if I leave early?",
    "answer": "Yes, but please catch up on the final exercise.",
    "distractors": [
      "The exercise is on the final page.",
      "The classroom is booked until five.",
      "The attendance list is on the desk."
    ],
    "why": "The speaker asks permission to leave before the normal time. The reply grants it while specifying a condition concerning missed work."
  },
  {
    "form": 4,
    "pos": 10,
    "source": "How many copies do we need?",
    "answer": "Twenty should be enough for the group.",
    "distractors": [
      "The copies should be printed on both sides.",
      "The printer is next to the reception desk.",
      "The handout contains four pages."
    ],
    "why": "How many asks for a quantity of copies, not printing instructions or page count. Twenty is a direct estimate for the group."
  },
  {
    "form": 4,
    "pos": 11,
    "source": "I'm sorry I interrupted you.",
    "answer": "That's fine; go ahead with your question.",
    "distractors": [
      "I have another question on the same topic.",
      "The presentation began five minutes ago.",
      "I didn't hear the announcement clearly."
    ],
    "why": "The speaker apologises for interrupting. The reply accepts the apology and explicitly allows the speaker to continue with the question."
  },
  {
    "form": 4,
    "pos": 12,
    "source": "Would you be able to cover my shift?",
    "answer": "Let me check whether I'm free that evening.",
    "distractors": [
      "The rota was posted near the staff entrance.",
      "My usual shift starts in the morning.",
      "The supervisor has changed the break times."
    ],
    "why": "Cover a shift means work in somebody else's place. Checking personal availability is a relevant response before committing to that request."
  },
  {
    "form": 4,
    "pos": 13,
    "source": "Did the package come with instructions?",
    "answer": "Yes, they're inside the lid.",
    "distractors": [
      "The package arrived with the outer box damaged.",
      "The manufacturer updated the product design.",
      "I ordered it from the same supplier."
    ],
    "why": "The question asks whether instructions were included. The reply confirms their presence and gives their exact location inside the lid."
  },
  {
    "form": 4,
    "pos": 14,
    "source": "I think I'll pass on dessert.",
    "answer": "No problem, shall I bring the bill?",
    "distractors": [
      "The dessert menu is printed separately.",
      "The main course comes with a salad.",
      "The kitchen uses seasonal ingredients."
    ],
    "why": "Pass on means decline an offer, not transfer an object. Accepting the decision and offering the bill fits the restaurant context."
  },
  {
    "form": 4,
    "pos": 15,
    "source": "Can you keep an eye on my bag?",
    "answer": "Sure, I'll watch it while you're away.",
    "distractors": [
      "The bag has a label with your name.",
      "There is a luggage rack near the door.",
      "I brought a smaller bag today."
    ],
    "why": "Keep an eye on means watch or supervise something. The reply agrees to look after the bag during the speaker's absence."
  },
  {
    "form": 4,
    "pos": 16,
    "source": "When would suit you best?",
    "answer": "Tuesday afternoon would be ideal.",
    "distractors": [
      "The meeting usually lasts forty minutes.",
      "The appointment will be held upstairs.",
      "The calendar has been shared with everyone."
    ],
    "why": "When would suit you asks for a convenient time. The reply offers a particular day and part of the day rather than duration or location."
  },
  {
    "form": 5,
    "pos": 0,
    "source": "Could you remind me what we're supposed to read?",
    "answer": "Chapter four, especially the final section.",
    "distractors": [
      "The reading list is arranged by topic.",
      "The seminar notes are available online.",
      "The textbook is in its third edition."
    ],
    "why": "The speaker asks which material is required reading. Identifying chapter four and emphasising its final section gives the specific assignment."
  },
  {
    "form": 5,
    "pos": 1,
    "source": "I haven't made up my mind yet.",
    "answer": "Take your time; there's no rush.",
    "distractors": [
      "The options are listed in the brochure.",
      "The decision form has been updated.",
      "The meeting room is available all afternoon."
    ],
    "why": "Make up one's mind means decide. The reply reassures the speaker that there is time to consider the options before making a decision."
  },
  {
    "form": 5,
    "pos": 2,
    "source": "Do you know what the abbreviation stands for?",
    "answer": "It means electronic document management.",
    "distractors": [
      "It appears in the second paragraph.",
      "The document uses several technical terms.",
      "The letters are printed in capitals."
    ],
    "why": "Stand for asks what the abbreviated letters represent. The expansion electronic document management supplies that meaning, not the location or appearance of the abbreviation."
  },
  {
    "form": 5,
    "pos": 3,
    "source": "Would you like to join us for lunch?",
    "answer": "I'd love to, if you don't mind waiting five minutes.",
    "distractors": [
      "We usually have lunch in the cafeteria.",
      "The lunch menu changes each day.",
      "The others are sitting by the entrance."
    ],
    "why": "The question is an invitation to join a meal. The reply accepts it and politely asks whether a brief delay is acceptable."
  },
  {
    "form": 5,
    "pos": 4,
    "source": "I think I left my wallet in the taxi.",
    "answer": "You should contact the taxi company immediately.",
    "distractors": [
      "The taxi receipt includes the fare.",
      "The driver took the shortest route.",
      "The taxi rank is near the station."
    ],
    "why": "The speaker reports a potentially lost wallet. Contacting the taxi company immediately is a practical response aimed at recovering it."
  },
  {
    "form": 5,
    "pos": 5,
    "source": "Can you confirm the delivery date?",
    "answer": "Yes, it's scheduled for next Monday.",
    "distractors": [
      "The delivery requires a signature.",
      "The supplier has packed both items.",
      "The address has been updated in the system."
    ],
    "why": "Confirm the delivery date requests verification of the scheduled day. Next Monday provides that precise information, rather than other delivery arrangements."
  },
  {
    "form": 5,
    "pos": 6,
    "source": "Are you finding the course manageable?",
    "answer": "So far, yes, though the assignments take time.",
    "distractors": [
      "The course includes a final presentation.",
      "The assignments are submitted online.",
      "The course guide is available in print."
    ],
    "why": "Manageable asks whether the workload is within the learner's ability. The reply gives an assessment while acknowledging that assignments require effort."
  },
  {
    "form": 5,
    "pos": 7,
    "source": "I'm afraid the room is already booked.",
    "answer": "Could you check whether another one is free?",
    "distractors": [
      "The room contains a projector and a whiteboard.",
      "The booking system shows the room numbers.",
      "The building closes at six this evening."
    ],
    "why": "The speaker explains that the desired room is unavailable. Asking about another free room addresses the obstacle and keeps the original goal achievable."
  },
  {
    "form": 5,
    "pos": 8,
    "source": "How did you get on at the interview?",
    "answer": "Quite well, I think. They asked about my project.",
    "distractors": [
      "The interview was held on the second floor.",
      "The company advertises vacancies online.",
      "I sent my application two weeks ago."
    ],
    "why": "Get on at the interview asks how the experience went. The reply assesses performance and adds a relevant detail about the questions asked."
  },
  {
    "form": 5,
    "pos": 9,
    "source": "Would you like a hand assembling the shelf?",
    "answer": "That would be great; the instructions are confusing.",
    "distractors": [
      "The shelf fits against the far wall.",
      "The screws are supplied in a small bag.",
      "The shelf is part of a matching set."
    ],
    "why": "A hand means help in this context. The reply accepts the offer and explains that the assembly instructions are difficult to follow."
  },
  {
    "form": 5,
    "pos": 10,
    "source": "It's a shame the event was cancelled.",
    "answer": "Yes, I was really looking forward to it.",
    "distractors": [
      "The event was advertised on the campus website.",
      "The tickets were sent out last week.",
      "The venue normally opens at six."
    ],
    "why": "It's a shame expresses disappointment. The reply shares that feeling and explains that the speaker had been anticipating the event with pleasure."
  },
  {
    "form": 5,
    "pos": 11,
    "source": "Can you make it to the meeting on Thursday?",
    "answer": "Yes, if we start after two.",
    "distractors": [
      "The agenda has three main topics.",
      "The meeting room is on the first floor.",
      "The minutes will be circulated afterwards."
    ],
    "why": "Make it to means be able to attend. The reply confirms availability with a condition about the start time on Thursday."
  },
  {
    "form": 5,
    "pos": 12,
    "source": "Do you mind if I use this outlet?",
    "answer": "Go ahead, I'm not using it.",
    "distractors": [
      "The outlet was installed last month.",
      "The power cable reaches the desk.",
      "The sockets are labelled on the wall."
    ],
    "why": "Do you mind asks for permission. Go ahead explicitly grants it, and saying that the outlet is unused confirms there is no conflict."
  },
  {
    "form": 5,
    "pos": 13,
    "source": "I didn't quite follow your last point.",
    "answer": "Let me explain it another way.",
    "distractors": [
      "The last slide has a blue heading.",
      "The presentation notes are on the website.",
      "The discussion lasted about twenty minutes."
    ],
    "why": "Follow your point means understand the argument. Offering to explain it in a different way directly resolves the reported misunderstanding."
  },
  {
    "form": 5,
    "pos": 14,
    "source": "Could you check whether the lift is working?",
    "answer": "Sure, I'll try calling it now.",
    "distractors": [
      "The lift has a capacity of eight people.",
      "The maintenance office is on the first floor.",
      "The stairs are next to the reception desk."
    ],
    "why": "The speaker requests a check of the lift's operation. Trying to call the lift now is a concrete action to perform that check."
  },
  {
    "form": 5,
    "pos": 15,
    "source": "What does this course involve?",
    "answer": "Weekly seminars and a final research project.",
    "distractors": [
      "The course is offered in the spring term.",
      "The fee is payable in two instalments.",
      "The application deadline is next Friday."
    ],
    "why": "What does the course involve asks about its activities and requirements. Weekly seminars and a final project describe the work participants will actually do."
  },
  {
    "form": 5,
    "pos": 16,
    "source": "I hope I haven't kept you waiting.",
    "answer": "Not at all; I only arrived a moment ago.",
    "distractors": [
      "The waiting area has several empty chairs.",
      "The appointment was arranged last week.",
      "The entrance is through the courtyard."
    ],
    "why": "The speaker politely expresses concern about causing a delay. The reply reassures them that the listener has only just arrived and has not waited long."
  }
];
for(const card of reviewedResponsesPackage20){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.answer!==card.answer||old.type!=="Listen and Choose a Response")throw Error("Response review source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}

// Preserve package 20 before reviewing response forms 7–9.
const listeningPracticeFormsResponse20=listeningPracticeForms.map(form=>form.slice());
const reviewedResponsesPackage21=[
  {
    "form": 6,
    "pos": 0,
    "source": "Have you finished with the scanner?",
    "answer": "Yes, it's all yours.",
    "distractors": [
      "The scanner is beside the printer.",
      "It can scan both sides of a page.",
      "The technician installed it yesterday."
    ],
    "why": "All yours indicates that the speaker has finished using the scanner and is making it available to the other person."
  },
  {
    "form": 6,
    "pos": 1,
    "source": "Which platform does the train leave from?",
    "answer": "Platform six, I believe.",
    "distractors": [
      "The journey takes about forty minutes.",
      "The ticket includes a seat reservation.",
      "There is a café in the main station."
    ],
    "why": "Which platform asks for the specific boarding location; platform six supplies that information, even though the speaker is not completely certain."
  },
  {
    "form": 6,
    "pos": 2,
    "source": "Do you think we should ask for an extension?",
    "answer": "Yes, we're unlikely to finish by Monday.",
    "distractors": [
      "The assignment counts for half our grade.",
      "The instructions are on the course website.",
      "The last assignment was a group project."
    ],
    "why": "The reply supports requesting more time by explaining that the existing Monday deadline is unlikely to be met."
  },
  {
    "form": 6,
    "pos": 3,
    "source": "Is there a dress code for the interview?",
    "answer": "Smart casual should be fine.",
    "distractors": [
      "The interview will last half an hour.",
      "The panel consists of three people.",
      "The reception desk opens at eight."
    ],
    "why": "A dress code concerns clothing; smart casual specifies a suitable level of formality for the interview."
  },
  {
    "form": 6,
    "pos": 4,
    "source": "Would you mind signing here?",
    "answer": "Certainly. Do you need today's date too?",
    "distractors": [
      "The signature on this form is quite faint.",
      "The document contains three pages.",
      "The office keeps the original copy."
    ],
    "why": "Certainly accepts the request to sign, and the question about today's date clarifies another possible requirement."
  },
  {
    "form": 6,
    "pos": 5,
    "source": "I can't find the attachment.",
    "answer": "Sorry, I'll resend the email with the file.",
    "distractors": [
      "The subject line contains the project name.",
      "Your address is in my contact list.",
      "The email arrived this morning."
    ],
    "why": "The missing attachment is a file, so resending the email with the file directly addresses the problem."
  },
  {
    "form": 6,
    "pos": 6,
    "source": "What are you up to this weekend?",
    "answer": "I'm helping at the student fair.",
    "distractors": [
      "I usually work on the third floor.",
      "The fair took place last month.",
      "My weekend shifts ended yesterday."
    ],
    "why": "What are you up to asks about someone's plans; helping at the student fair is a specific planned activity."
  },
  {
    "form": 6,
    "pos": 7,
    "source": "Can we pick this up tomorrow?",
    "answer": "Sure, let's continue after lunch.",
    "distractors": [
      "The discussion started before lunch.",
      "The printed report is on the table.",
      "Tomorrow's agenda has already been circulated."
    ],
    "why": "Pick this up here means resume the discussion or work; the reply agrees and proposes a time tomorrow."
  },
  {
    "form": 6,
    "pos": 8,
    "source": "How did you hear about the vacancy?",
    "answer": "A colleague sent me the advertisement.",
    "distractors": [
      "The position requires some previous experience.",
      "The interview is scheduled for next week.",
      "The successful applicant will start in June."
    ],
    "why": "The question asks how the person learned of the vacancy, and a colleague forwarding the advertisement identifies that source."
  },
  {
    "form": 6,
    "pos": 9,
    "source": "The screen is too bright for me.",
    "answer": "You can adjust the brightness here.",
    "distractors": [
      "The display measures twenty-four inches.",
      "The screen was replaced last month.",
      "The keyboard has a backlight."
    ],
    "why": "Adjusting the brightness directly addresses the discomfort caused by the screen being too bright."
  },
  {
    "form": 6,
    "pos": 10,
    "source": "Do you want to come along?",
    "answer": "Yes, where are we meeting?",
    "distractors": [
      "The meeting lasted nearly an hour.",
      "The invitation was sent on Friday.",
      "The venue has recently been renovated."
    ],
    "why": "Come along is an invitation to join; the reply accepts and asks where the group will meet."
  },
  {
    "form": 6,
    "pos": 11,
    "source": "Could I get a refund for this?",
    "answer": "Certainly, may I see your receipt?",
    "distractors": [
      "The receipt shows the purchase date.",
      "The shop accepts contactless payments.",
      "The item was on the top shelf."
    ],
    "why": "The reply accepts the refund request and asks for proof of purchase, a relevant step in processing it."
  },
  {
    "form": 6,
    "pos": 12,
    "source": "I didn't expect to see you here.",
    "answer": "Neither did I! What brings you here?",
    "distractors": [
      "The event starts at half past six.",
      "The hall has two entrances.",
      "The invitation includes a map."
    ],
    "why": "Neither did I mirrors the speaker's surprise at the unexpected encounter, and the follow-up continues the conversation naturally."
  },
  {
    "form": 6,
    "pos": 13,
    "source": "Is there somewhere I can charge my phone?",
    "answer": "There's a socket next to that bench.",
    "distractors": [
      "The phone has a new battery.",
      "The bench was installed last week.",
      "The café sells phone cases."
    ],
    "why": "A socket provides a place to connect the charger; its location beside the bench answers the question."
  },
  {
    "form": 6,
    "pos": 14,
    "source": "Do you mind taking notes for me?",
    "answer": "Of course, I'll send them after class.",
    "distractors": [
      "The lecture notes cover three chapters.",
      "The classroom is on the ground floor.",
      "The class usually ends at four."
    ],
    "why": "The reply accepts the request to take notes and promises to send the notes after the class."
  },
  {
    "form": 6,
    "pos": 15,
    "source": "How soon can you deliver the desk?",
    "answer": "We can bring it on Wednesday.",
    "distractors": [
      "The desk is made from solid wood.",
      "The delivery charge depends on the distance.",
      "The showroom has several similar models."
    ],
    "why": "How soon asks about delivery timing; Wednesday gives the customer a concrete day on which the desk can arrive."
  },
  {
    "form": 6,
    "pos": 16,
    "source": "I owe you an apology.",
    "answer": "That's all right; let's forget about it.",
    "distractors": [
      "The meeting ended early yesterday.",
      "The original message is still in my inbox.",
      "The arrangements have been confirmed."
    ],
    "why": "I owe you an apology signals regret; the reply accepts the apology and suggests moving past the incident."
  },
  {
    "form": 7,
    "pos": 0,
    "source": "Could you spare a few minutes?",
    "answer": "Yes, what did you want to discuss?",
    "distractors": [
      "The discussion took place yesterday.",
      "The appointment is listed on the noticeboard.",
      "The meeting room seats six people."
    ],
    "why": "Spare a few minutes means make time for someone; the reply agrees and invites the speaker to explain the matter."
  },
  {
    "form": 7,
    "pos": 1,
    "source": "What's the catch?",
    "answer": "There isn't one, but you must register first.",
    "distractors": [
      "Registration opens on the first of May.",
      "The advertisement is on the front page.",
      "The offer was announced last week."
    ],
    "why": "What's the catch asks about a hidden disadvantage or condition; the reply denies a hidden drawback but discloses a registration requirement."
  },
  {
    "form": 7,
    "pos": 2,
    "source": "Are you coming to the rehearsal?",
    "answer": "Yes, I'll be there at six.",
    "distractors": [
      "The rehearsal room has excellent acoustics.",
      "The performance is on Saturday.",
      "The costumes are in the dressing room."
    ],
    "why": "The answer confirms attendance at the rehearsal and specifies the time of arrival."
  },
  {
    "form": 7,
    "pos": 3,
    "source": "Can you send it in a different format?",
    "answer": "Sure, would a PDF work?",
    "distractors": [
      "The file contains several large photographs.",
      "The original document was written yesterday.",
      "The folder is shared with the whole group."
    ],
    "why": "The reply agrees to change the file format and proposes PDF, which the recipient can accept or reject."
  },
  {
    "form": 7,
    "pos": 4,
    "source": "Would you like to go over the answers?",
    "answer": "Yes, especially the ones I got wrong.",
    "distractors": [
      "The answer sheet is printed on both sides.",
      "The results will be published next month.",
      "The exam contained four sections."
    ],
    "why": "Go over means review; the response accepts the offer and prioritises answers the learner got wrong."
  },
  {
    "form": 7,
    "pos": 5,
    "source": "How do I get to the student centre?",
    "answer": "Follow this path past the library.",
    "distractors": [
      "The student centre offers several services.",
      "The library is closed on Sundays.",
      "The path was repaired last summer."
    ],
    "why": "The directions identify a route to the student centre using the library as a landmark."
  },
  {
    "form": 7,
    "pos": 6,
    "source": "I'm afraid we're fully booked.",
    "answer": "Do you have a waiting list?",
    "distractors": [
      "The booking confirmation includes a reference number.",
      "The venue has recently changed its opening hours.",
      "The standard rate includes breakfast."
    ],
    "why": "Fully booked means no places are currently available; asking about a waiting list explores whether a place might become available."
  },
  {
    "form": 7,
    "pos": 7,
    "source": "Are we on the right track?",
    "answer": "I think so; our results match the prediction.",
    "distractors": [
      "The report contains three separate tables.",
      "The predicted values are written in the appendix.",
      "The equipment arrived this morning."
    ],
    "why": "On the right track means progressing in the correct direction; agreement between results and the prediction supports that judgement."
  },
  {
    "form": 7,
    "pos": 8,
    "source": "Could you check my pronunciation?",
    "answer": "Certainly, read the sentence aloud.",
    "distractors": [
      "The sentence contains eight words.",
      "The dictionary has a pronunciation guide.",
      "The recording is stored in the course folder."
    ],
    "why": "Reading the sentence aloud gives the listener a sample of the speaker's pronunciation to check."
  },
  {
    "form": 7,
    "pos": 9,
    "source": "It looks like rain.",
    "answer": "Let's bring an umbrella.",
    "distractors": [
      "The forecast is updated every morning.",
      "The umbrella stand is by the entrance.",
      "The garden was watered yesterday."
    ],
    "why": "The speaker predicts rain, and bringing an umbrella is a practical response to that possibility."
  },
  {
    "form": 7,
    "pos": 10,
    "source": "Does this bus stop near the museum?",
    "answer": "Yes, get off at the next stop.",
    "distractors": [
      "The museum has a new exhibition.",
      "The bus fare is two euros.",
      "The timetable changes every September."
    ],
    "why": "The answer confirms that the bus serves the museum area and tells the passenger where to get off."
  },
  {
    "form": 7,
    "pos": 11,
    "source": "How long is the warranty?",
    "answer": "Two years from the purchase date.",
    "distractors": [
      "The warranty covers manufacturing defects.",
      "The purchase receipt is in the box.",
      "The product is available in two colours."
    ],
    "why": "How long asks for duration; two years from the purchase date provides both the period and its starting point."
  },
  {
    "form": 7,
    "pos": 12,
    "source": "Would it be all right to use your desk?",
    "answer": "Of course, I won't need it until noon.",
    "distractors": [
      "The desk has two drawers.",
      "The office is on the second floor.",
      "The chair was replaced last week."
    ],
    "why": "The reply grants permission to use the desk and explains how long it will remain available."
  },
  {
    "form": 7,
    "pos": 13,
    "source": "I forgot to include the reference list.",
    "answer": "You should add it before submitting.",
    "distractors": [
      "The reference list is usually at the end.",
      "The submission portal uses a password.",
      "The assignment contains three sections."
    ],
    "why": "The speaker reports an omission, and adding the reference list before submitting remedies that specific problem."
  },
  {
    "form": 7,
    "pos": 14,
    "source": "Have you decided which module to take?",
    "answer": "Yes, I'm choosing applied statistics.",
    "distractors": [
      "The modules are taught in different rooms.",
      "The course guide is available online.",
      "The registration period lasts two weeks."
    ],
    "why": "The reply confirms that a decision has been made and names applied statistics as the selected module."
  },
  {
    "form": 7,
    "pos": 15,
    "source": "Could I try these shoes on?",
    "answer": "Certainly, there's a seat by the mirror.",
    "distractors": [
      "The shoes are made of leather.",
      "The mirror was moved this morning.",
      "The shop accepts gift cards."
    ],
    "why": "Try on means put on clothing or footwear to check the fit; the reply grants permission and points to a seat."
  },
  {
    "form": 7,
    "pos": 16,
    "source": "It's been ages since we last met.",
    "answer": "I know! How have you been?",
    "distractors": [
      "The meeting room is available this afternoon.",
      "The last bus leaves at eleven.",
      "The café opened two years ago."
    ],
    "why": "It's been ages describes a long time since the encounter; the reply recognises that interval and asks about the person's life since then."
  },
  {
    "form": 8,
    "pos": 0,
    "source": "Would you mind giving me a lift?",
    "answer": "Sure, where do you need to go?",
    "distractors": [
      "The lift in this building serves four floors.",
      "The car park closes at midnight.",
      "The fuel gauge shows half a tank."
    ],
    "why": "Give someone a lift means offer them a ride; agreeing and asking for the destination addresses that request."
  },
  {
    "form": 8,
    "pos": 1,
    "source": "Do you know how this works?",
    "answer": "Yes, let me demonstrate it.",
    "distractors": [
      "The instruction booklet has twelve pages.",
      "The device comes in a cardboard box.",
      "The equipment was purchased in March."
    ],
    "why": "The question asks about operation; offering a demonstration both confirms knowledge and provides practical help."
  },
  {
    "form": 8,
    "pos": 2,
    "source": "I'm going to have to reschedule.",
    "answer": "That's fine; which day is better?",
    "distractors": [
      "The original appointment lasted an hour.",
      "The booking reference is on the receipt.",
      "The calendar shows a public holiday next month."
    ],
    "why": "Reschedule means arrange a different time; the reply accepts the change and asks which day would suit the speaker."
  },
  {
    "form": 8,
    "pos": 3,
    "source": "Is the price negotiable?",
    "answer": "We might be able to offer a small discount.",
    "distractors": [
      "The price is displayed next to the item.",
      "The total includes the delivery fee.",
      "The shop accepts several payment methods."
    ],
    "why": "Negotiable means open to discussion or adjustment; offering a possible discount answers whether the stated price can change."
  },
  {
    "form": 8,
    "pos": 4,
    "source": "Could you save me a seat?",
    "answer": "Of course, I'll keep the chair next to me free.",
    "distractors": [
      "The room has sixty seats.",
      "The seat numbers appear on the tickets.",
      "The chairs were arranged this morning."
    ],
    "why": "Saving a seat means keeping it available for someone; the reply promises to reserve the adjacent chair."
  },
  {
    "form": 8,
    "pos": 5,
    "source": "What did you make of the news?",
    "answer": "I was surprised by the decision.",
    "distractors": [
      "The announcement appeared on the website.",
      "The article has a photograph at the top.",
      "The news bulletin starts at six."
    ],
    "why": "What did you make of asks for an interpretation or reaction; surprise at the decision expresses the listener's personal reaction."
  },
  {
    "form": 8,
    "pos": 6,
    "source": "Can I leave this here for a while?",
    "answer": "Yes, just collect it before we close.",
    "distractors": [
      "The storage shelf is made of metal.",
      "The opening hours are posted on the wall.",
      "The parcel was delivered this morning."
    ],
    "why": "The response grants temporary permission and sets a collection deadline, which addresses the request to leave the item."
  },
  {
    "form": 8,
    "pos": 7,
    "source": "I'd like to withdraw from the course.",
    "answer": "You'll need to complete a withdrawal form.",
    "distractors": [
      "The course includes a final project.",
      "The next lecture is in room twelve.",
      "The course handbook lists the assessment dates."
    ],
    "why": "Withdraw means formally leave the course; completing a withdrawal form is a relevant administrative step."
  },
  {
    "form": 8,
    "pos": 8,
    "source": "Are you familiar with this software?",
    "answer": "Yes, I used it during my internship.",
    "distractors": [
      "The software licence expires in December.",
      "The installer is stored on the shared drive.",
      "The latest version has a different logo."
    ],
    "why": "Being familiar with software means knowing it through experience; prior use during an internship establishes that experience."
  },
  {
    "form": 8,
    "pos": 9,
    "source": "Could you let me know when you're ready?",
    "answer": "Certainly, I'll send you a message.",
    "distractors": [
      "The message includes the meeting agenda.",
      "The preparation materials are on the desk.",
      "The notification settings changed yesterday."
    ],
    "why": "The reply promises to send a message once the listener is ready, satisfying the requested notification."
  },
  {
    "form": 8,
    "pos": 10,
    "source": "I have mixed feelings about the proposal.",
    "answer": "Which aspects concern you?",
    "distractors": [
      "The proposal is eight pages long.",
      "The committee met on Tuesday.",
      "The proposed budget is attached to the email."
    ],
    "why": "Mixed feelings means having both positive and negative reactions; asking which aspects cause concern invites the speaker to explain the reservations."
  },
  {
    "form": 8,
    "pos": 11,
    "source": "Is breakfast included in the room rate?",
    "answer": "Yes, it's served between seven and ten.",
    "distractors": [
      "Breakfast is served in the ground-floor restaurant.",
      "The room rate depends on the season.",
      "The bill is payable at checkout."
    ],
    "why": "The question is whether breakfast is included in the price; the explicit yes answers that, with serving hours as additional information."
  },
  {
    "form": 8,
    "pos": 12,
    "source": "What brings you to the library today?",
    "answer": "I'm looking for sources for my assignment.",
    "distractors": [
      "The library has three reading rooms.",
      "The nearest bus stop is outside the entrance.",
      "The study desks were replaced last month."
    ],
    "why": "What brings you here asks for the purpose of the visit; finding assignment sources explains why the person came to the library."
  },
  {
    "form": 8,
    "pos": 13,
    "source": "Could you speak a little more slowly?",
    "answer": "Of course, I'll repeat that last sentence.",
    "distractors": [
      "The sentence is printed on the board.",
      "The lecture was recorded yesterday.",
      "The speaker's microphone is wireless."
    ],
    "why": "The reply acknowledges the request for slower speech and offers to repeat the sentence so the listener can follow it."
  },
  {
    "form": 8,
    "pos": 14,
    "source": "I've got some good news.",
    "answer": "Really? Tell me what happened.",
    "distractors": [
      "The news site has a new design.",
      "The announcement is in the afternoon bulletin.",
      "The newspaper is delivered every morning."
    ],
    "why": "The speaker introduces positive personal news; expressing interest and inviting the details is an appropriate conversational reaction."
  },
  {
    "form": 8,
    "pos": 15,
    "source": "How can I reach customer support?",
    "answer": "Use the chat button on our website.",
    "distractors": [
      "The support team handles warranty claims.",
      "The website was redesigned last month.",
      "The customer account contains past orders."
    ],
    "why": "The question asks for a contact method; the website's chat button provides a concrete channel to reach customer support."
  },
  {
    "form": 8,
    "pos": 16,
    "source": "Do you want the window open or closed?",
    "answer": "Closed, please; it's getting cold.",
    "distractors": [
      "The window was cleaned this morning.",
      "The room faces the courtyard.",
      "The glass is double glazed."
    ],
    "why": "The question asks for a choice between open and closed; the reply chooses closed and explains that the temperature is falling."
  }
];
for(const card of reviewedResponsesPackage21){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.answer!==card.answer||old.type!=="Listen and Choose a Response")throw Error("Response review source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}

// Package 22: preserve response21 bank before reviewing forms 10–12.
const listeningPracticeFormsResponse21=listeningPracticeForms.map(form=>form.slice());
const reviewedResponsesPackage22=[
  {
    "form": 9,
    "pos": 0,
    "source": "Have you got a minute to spare?",
    "answer": "Sure. Is something wrong?",
    "distractors": [
      "I'll need about ten more minutes to finish this.",
      "The meeting is scheduled for a full hour.",
      "I've already used my break for today."
    ],
    "why": "A minute to spare is a request for brief attention; the reply makes time available and invites the speaker to explain what they need."
  },
  {
    "form": 9,
    "pos": 1,
    "source": "What did the lecturer mean by that?",
    "answer": "I think she was distinguishing the two methods.",
    "distractors": [
      "She explained it just before the break.",
      "I took notes on the previous example.",
      "The slide is available on the course website."
    ],
    "why": "The question asks for an interpretation of the lecturer's meaning, not when or where the explanation was given."
  },
  {
    "form": 9,
    "pos": 2,
    "source": "Could I take a rain check?",
    "answer": "Of course. Let's arrange it another day.",
    "distractors": [
      "The booking includes a second ticket.",
      "I haven't decided how to get there.",
      "The event was originally planned for Friday."
    ],
    "why": "Taking a rain check means postponing an invitation; arranging another day accepts that request."
  },
  {
    "form": 9,
    "pos": 3,
    "source": "Is this the queue for registration?",
    "answer": "Yes, the other line is for payments.",
    "distractors": [
      "Registration requires a photo ID.",
      "The payment desk accepts cards.",
      "I joined the queue about five minutes ago."
    ],
    "why": "The speaker wants to identify the correct queue; the reply confirms it and distinguishes it from the payment line."
  },
  {
    "form": 9,
    "pos": 4,
    "source": "How's your project coming along?",
    "answer": "We've finished the research and started writing.",
    "distractors": [
      "We're working with two other students.",
      "The project is about public transport.",
      "The final report will be marked by our tutor."
    ],
    "why": "Coming along asks about progress, and the reply identifies completed research and the current writing stage."
  },
  {
    "form": 9,
    "pos": 5,
    "source": "I think I'll give it a miss.",
    "answer": "That's fine; perhaps next time.",
    "distractors": [
      "The invitation came from my department.",
      "We usually meet in the main hall.",
      "I'll check how many people have signed up."
    ],
    "why": "To give something a miss means to decide not to participate; the reply accepts the decision without pressure."
  },
  {
    "form": 9,
    "pos": 6,
    "source": "Would you check these figures?",
    "answer": "Sure, I'll compare them with the source.",
    "distractors": [
      "The figures came from the annual report.",
      "I'll use a larger font in the chart.",
      "The total is printed at the bottom of the page."
    ],
    "why": "The speaker requests verification, so comparing the figures with their source is the response that offers to perform that check."
  },
  {
    "form": 9,
    "pos": 7,
    "source": "Can I get a word in?",
    "answer": "Of course, go ahead.",
    "distractors": [
      "I heard that part of the presentation.",
      "We've already introduced everyone.",
      "The discussion is about the budget."
    ],
    "why": "Getting a word in means having a chance to speak; go ahead explicitly yields the conversational turn."
  },
  {
    "form": 9,
    "pos": 8,
    "source": "Is there a deadline for applications?",
    "answer": "Yes, they must arrive by the fifteenth.",
    "distractors": [
      "Applications must include a reference.",
      "The application form is available online.",
      "The admissions office opens at nine."
    ],
    "why": "A deadline is the latest acceptable time for submission, and the fifteenth supplies that date directly."
  },
  {
    "form": 9,
    "pos": 9,
    "source": "What's holding things up?",
    "answer": "We're waiting for the replacement part.",
    "distractors": [
      "The delivery is for the main workshop.",
      "We ordered the original part online.",
      "The replacement comes with a warranty."
    ],
    "why": "Holding things up means delaying progress; waiting for a replacement part identifies the cause of the delay."
  },
  {
    "form": 9,
    "pos": 10,
    "source": "I haven't heard back from them.",
    "answer": "Perhaps send a polite follow-up.",
    "distractors": [
      "Their office is on the second floor.",
      "I received a message from another department.",
      "The original email included the attachment."
    ],
    "why": "Not hearing back means not receiving a reply; sending a polite follow-up is relevant advice for that situation."
  },
  {
    "form": 9,
    "pos": 11,
    "source": "Could you point me in the right direction?",
    "answer": "Certainly. The office is through that door.",
    "distractors": [
      "The office handles student records.",
      "I submitted my form there yesterday.",
      "The door needs to be kept unlocked."
    ],
    "why": "The speaker asks for guidance; indicating the door through which to reach the office supplies a usable direction."
  },
  {
    "form": 9,
    "pos": 12,
    "source": "Are you sure the figures add up?",
    "answer": "Let me check the totals again.",
    "distractors": [
      "The figures are expressed in percentages.",
      "I'll put the table in the appendix.",
      "The spreadsheet contains three worksheets."
    ],
    "why": "Add up refers to numerical accuracy or consistency; checking the totals addresses the doubt raised by the speaker."
  },
  {
    "form": 9,
    "pos": 13,
    "source": "I'm afraid I can't lend you my book.",
    "answer": "No worries, I'll try the library.",
    "distractors": [
      "The book has twelve chapters.",
      "I returned my own copy last week.",
      "The reading list includes another edition."
    ],
    "why": "The speaker apologetically refuses a loan; the reply accepts the refusal and proposes another way to obtain the book."
  },
  {
    "form": 9,
    "pos": 14,
    "source": "Do you want me to go first?",
    "answer": "Yes, please demonstrate the process.",
    "distractors": [
      "The demonstration usually takes five minutes.",
      "We have enough equipment for both groups.",
      "The instructions are on the first page."
    ],
    "why": "The question offers to act first; yes followed by a request to demonstrate accepts that offer."
  },
  {
    "form": 9,
    "pos": 15,
    "source": "How come you changed your topic?",
    "answer": "I found more useful sources for this one.",
    "distractors": [
      "Our tutor assigned the project in September.",
      "The new topic appears in the course outline.",
      "We have to submit the report on Friday."
    ],
    "why": "How come asks why a change was made; access to more useful sources provides the reason."
  },
  {
    "form": 9,
    "pos": 16,
    "source": "Thanks for bearing with me.",
    "answer": "No problem; these things take time.",
    "distractors": [
      "The appointment was booked online.",
      "I brought a copy of the receipt.",
      "The service desk closes at half past four."
    ],
    "why": "Bearing with someone means being patient; the reply acknowledges the thanks and reassures the speaker about the delay."
  },
  {
    "form": 10,
    "pos": 0,
    "source": "Did you get the gist of the article?",
    "answer": "Yes, it argues for a different approach.",
    "distractors": [
      "I read it on the train yesterday.",
      "The author teaches at a nearby university.",
      "The journal publishes four issues a year."
    ],
    "why": "Getting the gist means understanding the main idea; the reply identifies the article's central argument."
  },
  {
    "form": 10,
    "pos": 1,
    "source": "Could you keep me posted?",
    "answer": "Certainly, I'll let you know when we hear more.",
    "distractors": [
      "The contact list is in the shared folder.",
      "I received the previous announcement yesterday.",
      "The team meets every Thursday morning."
    ],
    "why": "Keep me posted asks for future updates; the reply promises to communicate when new information becomes available."
  },
  {
    "form": 10,
    "pos": 2,
    "source": "How much notice do you need?",
    "answer": "At least two days would be helpful.",
    "distractors": [
      "The work itself takes about two hours.",
      "I usually send the reminder by email.",
      "The appointment is in the afternoon."
    ],
    "why": "Notice here means advance warning, not the length of the work; two days answers how far in advance to inform the person."
  },
  {
    "form": 10,
    "pos": 3,
    "source": "Are you happy with the arrangement?",
    "answer": "Yes, the new timetable suits me.",
    "distractors": [
      "The arrangement was discussed at our last meeting.",
      "The timetable covers the whole semester.",
      "I printed a copy for each participant."
    ],
    "why": "The question asks whether the person is satisfied; the reply states satisfaction and explains why the timetable works."
  },
  {
    "form": 10,
    "pos": 4,
    "source": "I may have got the wrong end of the stick.",
    "answer": "Let's clarify what was actually agreed.",
    "distractors": [
      "The agreement was signed on Monday.",
      "We discussed the second proposal first.",
      "The meeting took place in the smaller room."
    ],
    "why": "The idiom means misunderstanding a situation; clarifying the agreement helps resolve the possible misunderstanding."
  },
  {
    "form": 10,
    "pos": 5,
    "source": "Would you be able to swap places with me?",
    "answer": "Sure, I'll move to your seat.",
    "distractors": [
      "My ticket includes a reserved seat.",
      "The seats are numbered from the front.",
      "I arrived with the first group of passengers."
    ],
    "why": "The request is to exchange seats; the reply agrees to move to the other person's seat."
  },
  {
    "form": 10,
    "pos": 6,
    "source": "Can you remind me how much I owe?",
    "answer": "Twelve euros for the tickets.",
    "distractors": [
      "The tickets were purchased yesterday.",
      "The receipt includes the booking reference.",
      "I paid for the tickets by card."
    ],
    "why": "The question asks for the amount of an outstanding debt; twelve euros states the amount and its purpose."
  },
  {
    "form": 10,
    "pos": 7,
    "source": "How did you find out about the change?",
    "answer": "The coordinator sent us an email.",
    "distractors": [
      "The change affects the afternoon session.",
      "The new schedule is effective next week.",
      "We need to inform the other students."
    ],
    "why": "The question asks how the speaker learned the news; an email from the coordinator identifies the information source."
  },
  {
    "form": 10,
    "pos": 8,
    "source": "Could you make a note of that?",
    "answer": "Yes, I'll add it to the minutes.",
    "distractors": [
      "The minutes are stored in the shared folder.",
      "I read the notes from the previous meeting.",
      "The agenda includes three main topics."
    ],
    "why": "Making a note means recording information; adding it to the minutes accepts the request and identifies how it will be recorded."
  },
  {
    "form": 10,
    "pos": 9,
    "source": "Would you mind giving me a moment?",
    "answer": "Of course, I'll wait here.",
    "distractors": [
      "The appointment is scheduled for tomorrow.",
      "I arrived a few minutes before you.",
      "The next customer is waiting outside."
    ],
    "why": "The polite question asks for a brief delay; agreeing to wait grants the requested time."
  },
  {
    "form": 10,
    "pos": 10,
    "source": "I think we've covered everything.",
    "answer": "Great, shall we finish the meeting?",
    "distractors": [
      "The agenda was sent out yesterday.",
      "We started the meeting at nine.",
      "The handouts are available at the door."
    ],
    "why": "Covering everything means discussing all necessary items; proposing to finish follows naturally once the agenda is complete."
  },
  {
    "form": 10,
    "pos": 11,
    "source": "Is there a way around this problem?",
    "answer": "We could use the alternative submission link.",
    "distractors": [
      "The submission instructions are on the website.",
      "The error appeared after the update.",
      "The problem affects several students."
    ],
    "why": "A way around a problem is a workaround; the alternative submission link offers a practical solution."
  },
  {
    "form": 10,
    "pos": 12,
    "source": "I've been looking forward to this.",
    "answer": "Me too; it should be really interesting.",
    "distractors": [
      "The event is listed in the programme.",
      "I booked the room last week.",
      "The speakers will arrive before lunch."
    ],
    "why": "Looking forward to something expresses positive anticipation; me too shares that feeling about the upcoming event."
  },
  {
    "form": 10,
    "pos": 13,
    "source": "What's the best way to get in touch?",
    "answer": "Email is easiest for me.",
    "distractors": [
      "My office is near the main entrance.",
      "I received your last message yesterday.",
      "The contact details were updated recently."
    ],
    "why": "Getting in touch means contacting someone; naming email as the easiest method answers the question."
  },
  {
    "form": 10,
    "pos": 14,
    "source": "Could I have a little more time?",
    "answer": "Yes, but please finish by five.",
    "distractors": [
      "The task was assigned yesterday.",
      "I finished the first section before lunch.",
      "The instructions mention two main steps."
    ],
    "why": "The request is for extra time; the reply grants it while setting a clear limit of five o'clock."
  },
  {
    "form": 10,
    "pos": 15,
    "source": "The deadline slipped my mind.",
    "answer": "You should contact the tutor as soon as possible.",
    "distractors": [
      "The assignment counts toward the final grade.",
      "The deadline was printed in the course guide.",
      "We submitted our previous assignment online."
    ],
    "why": "If a deadline slips your mind, you forget it; contacting the tutor promptly is relevant advice after that oversight."
  },
  {
    "form": 10,
    "pos": 16,
    "source": "Would you care to join the discussion?",
    "answer": "Certainly, I'd like to hear the other views.",
    "distractors": [
      "The discussion will be recorded for the group.",
      "The topic was introduced in the previous class.",
      "I read the background article yesterday."
    ],
    "why": "Would you care to is a polite invitation; certainly accepts it and expresses interest in participating."
  },
  {
    "form": 11,
    "pos": 0,
    "source": "What seems to have gone wrong?",
    "answer": "The payment was taken twice.",
    "distractors": [
      "The payment is listed on the bank statement.",
      "The receipt was emailed to the customer.",
      "The order was placed through the website."
    ],
    "why": "The question seeks the nature of the problem; a duplicate payment identifies the specific fault rather than routine transaction details."
  },
  {
    "form": 11,
    "pos": 1,
    "source": "Could you put that in writing?",
    "answer": "Certainly, I'll send a confirmation email.",
    "distractors": [
      "I have a copy of the earlier agreement.",
      "The details were discussed this morning.",
      "The printer is next to the reception desk."
    ],
    "why": "Putting something in writing means creating a written record; sending a confirmation email directly fulfils the request."
  },
  {
    "form": 11,
    "pos": 2,
    "source": "Have you made any progress?",
    "answer": "Yes, we've completed the first two stages.",
    "distractors": [
      "The work is divided into four stages.",
      "The final report is due next month.",
      "Our team meets twice a week."
    ],
    "why": "The question asks about achievements to date; completing the first two stages demonstrates actual progress."
  },
  {
    "form": 11,
    "pos": 3,
    "source": "Do you mind if I join you?",
    "answer": "Not at all, take a seat.",
    "distractors": [
      "The chair belongs to the university.",
      "We started the meeting at ten.",
      "I usually sit near the front of the room."
    ],
    "why": "Do you mind if asks for permission; not at all means there is no objection, and take a seat invites the person to join."
  },
  {
    "form": 11,
    "pos": 4,
    "source": "What are the chances of getting a place?",
    "answer": "Quite good; several seats are still free.",
    "distractors": [
      "The application requires a student number.",
      "The seats are allocated by the coordinator.",
      "The course takes place on Tuesdays."
    ],
    "why": "The question asks about likelihood of admission; the availability of several seats supports the positive assessment."
  },
  {
    "form": 11,
    "pos": 5,
    "source": "Would you prefer the original or the copy?",
    "answer": "The copy will be fine for my notes.",
    "distractors": [
      "The original is stored in the archive.",
      "The copy was made on Friday.",
      "Both documents have the same title."
    ],
    "why": "The question asks which version the person prefers; choosing the copy for note-taking supplies both the choice and its reason."
  },
  {
    "form": 11,
    "pos": 6,
    "source": "I'm not used to this timetable yet.",
    "answer": "It can take a while to adjust.",
    "distractors": [
      "The timetable includes an afternoon break.",
      "The new schedule was announced on Monday.",
      "I printed the schedule for the whole week."
    ],
    "why": "Not being used to something means not yet being accustomed to it; the reply acknowledges that adjustment takes time."
  },
  {
    "form": 11,
    "pos": 7,
    "source": "How do you feel about the new proposal?",
    "answer": "I like the idea, but the cost concerns me.",
    "distractors": [
      "The proposal will be discussed on Friday.",
      "The cost estimate is on the last page.",
      "Our committee received the proposal yesterday."
    ],
    "why": "The question requests a personal opinion; the reply expresses support while identifying a reservation about cost."
  },
  {
    "form": 11,
    "pos": 8,
    "source": "Is there any point in waiting?",
    "answer": "Probably not; the office has closed.",
    "distractors": [
      "The office normally opens at nine.",
      "The waiting area has several seats.",
      "I came here to collect a document."
    ],
    "why": "The speaker asks whether waiting would be worthwhile; the closed office explains why continuing to wait is unlikely to help."
  },
  {
    "form": 11,
    "pos": 9,
    "source": "Can you take over for a moment?",
    "answer": "Sure, I'll handle this until you return.",
    "distractors": [
      "The next shift starts at four.",
      "The instructions are beside the equipment.",
      "I completed the previous task yesterday."
    ],
    "why": "Taking over means temporarily assuming responsibility; the reply agrees to handle the work until the person returns."
  },
  {
    "form": 11,
    "pos": 10,
    "source": "I couldn't agree more.",
    "answer": "I'm glad we're on the same page.",
    "distractors": [
      "The agreement is available in the shared folder.",
      "We discussed the issue at the last meeting.",
      "The proposal has been sent to the committee."
    ],
    "why": "Couldn't agree more expresses complete agreement; being on the same page acknowledges that shared view."
  },
  {
    "form": 11,
    "pos": 11,
    "source": "How did the demonstration go?",
    "answer": "It went smoothly, with no technical problems.",
    "distractors": [
      "The demonstration started at eleven.",
      "We used the equipment in the workshop.",
      "The audience consisted of twenty students."
    ],
    "why": "How did it go asks for an evaluation of the outcome; smoothly and without technical problems provides that assessment."
  },
  {
    "form": 11,
    "pos": 12,
    "source": "Could you tell me what this charge is for?",
    "answer": "It's the refundable equipment deposit.",
    "distractors": [
      "The charge appears on the final statement.",
      "The payment was processed this morning.",
      "The receipt includes our contact details."
    ],
    "why": "The question asks what the charge represents; identifying it as a refundable deposit explains its purpose."
  },
  {
    "form": 11,
    "pos": 13,
    "source": "Have we got enough time to finish?",
    "answer": "Just about, if we work without interruptions.",
    "distractors": [
      "We started the task after lunch.",
      "The deadline is printed on the instruction sheet.",
      "The project includes three separate sections."
    ],
    "why": "The question asks whether the remaining time is sufficient; the reply gives a conditional yes based on uninterrupted work."
  },
  {
    "form": 11,
    "pos": 14,
    "source": "I'd like to raise a concern.",
    "answer": "Of course, please explain what's bothering you.",
    "distractors": [
      "The meeting is in the conference room.",
      "The issue is listed on the agenda.",
      "I have a copy of the previous report."
    ],
    "why": "Raising a concern means bringing a worry up for discussion; the reply invites the speaker to explain that worry."
  },
  {
    "form": 11,
    "pos": 15,
    "source": "Can we leave the final decision until tomorrow?",
    "answer": "Yes, that will give us time to compare the options.",
    "distractors": [
      "The options are listed in the report.",
      "The meeting began at ten this morning.",
      "The decision will be recorded in the minutes."
    ],
    "why": "The question proposes delaying the decision; the reply agrees and gives a reason why waiting until tomorrow would help."
  },
  {
    "form": 11,
    "pos": 16,
    "source": "How would you like the files organised?",
    "answer": "Please sort them into folders by date.",
    "distractors": [
      "The files are stored on the shared drive.",
      "There are twelve files in the main folder.",
      "I downloaded the files this morning."
    ],
    "why": "The question asks for a preferred organisation method; sorting into folders by date supplies a specific instruction."
  }
];
for(const card of reviewedResponsesPackage22){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.answer!==card.answer||old.type!=="Listen and Choose a Response")throw Error("Response review source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}


// Package 24: remaining Response forms 13–24; retain the Writing23 listening snapshot.
const listeningPracticeFormsWriting23=JSON.parse(JSON.stringify(listeningPracticeForms));
const reviewedResponsesPackage24=[
  {
    "form": 12,
    "pos": 0,
    "source": "Could you run that by me again?",
    "answer": "Sure, I'll explain it once more.",
    "distractors": [
      "I heard it for the first time yesterday.",
      "I'll run the figures after lunch.",
      "You can leave the notes on my desk."
    ],
    "why": "Run that by me again is a request to repeat or re-explain information, not to carry out another task."
  },
  {
    "form": 12,
    "pos": 1,
    "source": "How are you getting on with the assignment?",
    "answer": "I've written the outline but need more sources.",
    "distractors": [
      "The assignment is due next Wednesday.",
      "I chose the topic from the list.",
      "The tutor posted the instructions online."
    ],
    "why": "Getting on with asks about progress; the completed outline and outstanding research describe the current stage."
  },
  {
    "form": 12,
    "pos": 2,
    "source": "I'd like to make a complaint.",
    "answer": "I'm sorry to hear that. What happened?",
    "distractors": [
      "The complaints desk closes at five.",
      "Your order was processed this morning.",
      "I'll print a copy of the receipt."
    ],
    "why": "The speaker wants to raise a complaint; acknowledging the concern and inviting details is the appropriate next step."
  },
  {
    "form": 12,
    "pos": 3,
    "source": "Can I take this out on loan?",
    "answer": "Yes, if your library card is active.",
    "distractors": [
      "The book was returned this morning.",
      "The card is in the front pocket.",
      "The loan period ends on Tuesday."
    ],
    "why": "Take this out on loan asks for permission to borrow; the reply grants it subject to an active card."
  },
  {
    "form": 12,
    "pos": 4,
    "source": "What's the matter with the printer?",
    "answer": "It keeps jamming when I use thick paper.",
    "distractors": [
      "It's on the second floor by the stairs.",
      "I sent the document to it just now.",
      "The paper tray holds a hundred sheets."
    ],
    "why": "What's the matter asks what is wrong; repeated paper jams explain the malfunction."
  },
  {
    "form": 12,
    "pos": 5,
    "source": "Would you consider moving the deadline?",
    "answer": "I could give the group two extra days.",
    "distractors": [
      "The original deadline was posted yesterday.",
      "The group has submitted its outline.",
      "The final report is worth ten marks."
    ],
    "why": "Moving a deadline means changing its due date; two extra days directly offer an extension."
  },
  {
    "form": 12,
    "pos": 6,
    "source": "How long have you been on the waiting list?",
    "answer": "Since the beginning of October.",
    "distractors": [
      "The list is updated every morning.",
      "There are six names ahead of mine.",
      "I applied through the online form."
    ],
    "why": "How long have you been asks for the duration up to now; since October gives the starting point."
  },
  {
    "form": 12,
    "pos": 7,
    "source": "Are there any seats left at the front?",
    "answer": "Two are still available near the aisle.",
    "distractors": [
      "The front entrance opens at seven.",
      "The seats are numbered from left to right.",
      "The first performance lasted an hour."
    ],
    "why": "The question asks whether front seats remain; two available near the aisle gives both availability and location."
  },
  {
    "form": 12,
    "pos": 8,
    "source": "Do you want me to double-check?",
    "answer": "Yes, especially the final calculation.",
    "distractors": [
      "I checked the first draft yesterday.",
      "The total is printed at the bottom.",
      "I've saved a second copy of the report."
    ],
    "why": "The speaker offers to verify the work; accepting and naming the calculation identifies what to check."
  },
  {
    "form": 12,
    "pos": 9,
    "source": "I don't quite see your point.",
    "answer": "Let me give a concrete example.",
    "distractors": [
      "I saw the diagram on page three.",
      "The example was in yesterday's handout.",
      "The meeting is about the final report."
    ],
    "why": "Not seeing someone's point signals difficulty understanding an argument; a concrete example can clarify it."
  },
  {
    "form": 12,
    "pos": 10,
    "source": "Would you mind taking a photo for us?",
    "answer": "Of course, stand a little closer together.",
    "distractors": [
      "The photos were taken near the entrance.",
      "The camera has a spare battery.",
      "The picture on the wall is quite old."
    ],
    "why": "The speaker requests help taking a group photo; agreeing and directing the group responds to that request."
  },
  {
    "form": 12,
    "pos": 11,
    "source": "What should I do with the empty boxes?",
    "answer": "Leave them beside the recycling bin.",
    "distractors": [
      "They held the equipment for the workshop.",
      "The recycling collection was yesterday.",
      "There are more boxes in the storeroom."
    ],
    "why": "What should I do with asks for an action; leaving the boxes beside the bin provides a specific instruction."
  },
  {
    "form": 12,
    "pos": 12,
    "source": "I think the instructions need revising.",
    "answer": "Which part is unclear?",
    "distractors": [
      "The instructions are on the last page.",
      "I printed them before the lesson.",
      "The new version has four pages."
    ],
    "why": "The speaker proposes revising the instructions; asking which part is unclear identifies what needs improvement."
  },
  {
    "form": 12,
    "pos": 13,
    "source": "Could you pass on the information?",
    "answer": "Certainly, I'll tell the rest of the group.",
    "distractors": [
      "The group received the first message yesterday.",
      "The information is on the noticeboard.",
      "I took notes during the meeting."
    ],
    "why": "Pass on means relay information to someone else; the response explicitly promises to tell the group."
  },
  {
    "form": 12,
    "pos": 14,
    "source": "How much luggage can I take?",
    "answer": "One large suitcase and a small bag.",
    "distractors": [
      "The luggage desk is beside the entrance.",
      "My suitcase arrived on the next flight.",
      "The ticket includes a return journey."
    ],
    "why": "How much luggage asks about the permitted allowance, which is given as one large suitcase and one small bag."
  },
  {
    "form": 12,
    "pos": 15,
    "source": "Is there a more convenient option?",
    "answer": "Yes, you can submit the form online.",
    "distractors": [
      "The form was issued last month.",
      "The office is on the ground floor.",
      "The appointment lasts twenty minutes."
    ],
    "why": "The speaker seeks a more convenient method; online submission offers an alternative to an in-person process."
  },
  {
    "form": 12,
    "pos": 16,
    "source": "I'm glad we sorted that out.",
    "answer": "Me too; now we can move on.",
    "distractors": [
      "The issue came up last week.",
      "I kept the original document.",
      "The next meeting is on Monday."
    ],
    "why": "Sorted that out means resolved the problem; the reply shares the relief and suggests moving forward."
  },
  {
    "form": 13,
    "pos": 0,
    "source": "Can you make yourself available on Friday?",
    "answer": "Yes, I can keep the afternoon free.",
    "distractors": [
      "The meeting was moved from Friday.",
      "I'm free for the next hour.",
      "The office opens at nine on Friday."
    ],
    "why": "Make yourself available asks someone to reserve time; keeping Friday afternoon free answers directly."
  },
  {
    "form": 13,
    "pos": 1,
    "source": "What's your take on this idea?",
    "answer": "It seems promising, but we need more evidence.",
    "distractors": [
      "The idea was suggested at the last meeting.",
      "The proposal is attached to the email.",
      "I took notes during the presentation."
    ],
    "why": "What's your take means asking for an opinion; the response evaluates the idea while noting the need for evidence."
  },
  {
    "form": 13,
    "pos": 2,
    "source": "Could you fill me in on what I missed?",
    "answer": "Sure, we agreed to change the delivery date.",
    "distractors": [
      "The meeting lasted about forty minutes.",
      "I missed the first bus as well.",
      "The delivery arrived in the morning."
    ],
    "why": "Fill me in means provide missing information; the response reports the decision made in the speaker's absence."
  },
  {
    "form": 13,
    "pos": 3,
    "source": "Is there a minimum age for this activity?",
    "answer": "Yes, participants must be at least sixteen.",
    "distractors": [
      "The activity lasts two hours.",
      "Children can register online.",
      "The fee is the same for everyone."
    ],
    "why": "A minimum age is the youngest permitted age; at least sixteen gives the eligibility threshold."
  },
  {
    "form": 13,
    "pos": 4,
    "source": "I can't seem to get through to them.",
    "answer": "Try calling during office hours.",
    "distractors": [
      "Their office is across the road.",
      "The line was installed last month.",
      "I received their letter yesterday."
    ],
    "why": "Get through to them refers to making contact; trying at office hours is a relevant suggestion when calls are unsuccessful."
  },
  {
    "form": 13,
    "pos": 5,
    "source": "Would you be interested in helping out?",
    "answer": "Yes, what would I need to do?",
    "distractors": [
      "I helped with the event last year.",
      "The equipment is already in place.",
      "The event starts at six."
    ],
    "why": "The speaker invites the listener to assist; expressing interest and asking about responsibilities accepts the invitation."
  },
  {
    "form": 13,
    "pos": 6,
    "source": "Which entrance should we use?",
    "answer": "The side door beside the car park.",
    "distractors": [
      "The entrance closes at eight.",
      "The main building is three storeys high.",
      "We parked there yesterday."
    ],
    "why": "Which entrance asks for identification of a particular door; the reply specifies the side door and its landmark."
  },
  {
    "form": 13,
    "pos": 7,
    "source": "I don't think we'll have time for both.",
    "answer": "Then let's prioritise the more urgent task.",
    "distractors": [
      "Both tasks are listed in the plan.",
      "We finished the first task yesterday.",
      "The meeting will take place upstairs."
    ],
    "why": "The speaker points out a time constraint; prioritising the urgent task addresses the need to choose."
  },
  {
    "form": 13,
    "pos": 8,
    "source": "Could you make room for one more?",
    "answer": "Sure, we can move these chairs.",
    "distractors": [
      "There are twelve chairs in the storeroom.",
      "The room was cleaned this morning.",
      "The reservation is under my name."
    ],
    "why": "Make room for one more requests additional space; rearranging chairs is a practical way to accommodate someone."
  },
  {
    "form": 13,
    "pos": 9,
    "source": "How come the meeting ended so early?",
    "answer": "We reached an agreement sooner than expected.",
    "distractors": [
      "The meeting began at ten.",
      "The next meeting is on Thursday.",
      "We used the smaller conference room."
    ],
    "why": "How come asks for the reason; reaching agreement sooner than expected explains the early finish."
  },
  {
    "form": 13,
    "pos": 10,
    "source": "Would you be able to give a brief overview?",
    "answer": "Certainly, I'll summarise the main findings.",
    "distractors": [
      "The report is twelve pages long.",
      "I attended the full presentation.",
      "The findings were published last month."
    ],
    "why": "A brief overview is a concise summary; offering to summarise the main findings meets the request."
  },
  {
    "form": 13,
    "pos": 11,
    "source": "I've just realised I sent the wrong version.",
    "answer": "Resend the corrected file and explain the mistake.",
    "distractors": [
      "The file was saved in the project folder.",
      "The attachment is about two megabytes.",
      "The first version was completed on Monday."
    ],
    "why": "The speaker has discovered an error; resending the corrected file and explaining it addresses the mistaken submission."
  },
  {
    "form": 13,
    "pos": 12,
    "source": "Could you recommend a quieter place to study?",
    "answer": "Try the small reading room upstairs.",
    "distractors": [
      "The study period ends at six.",
      "The library issued my card yesterday.",
      "The main hall has new desks."
    ],
    "why": "The speaker wants a quieter location; the small upstairs reading room is a specific recommendation."
  },
  {
    "form": 13,
    "pos": 13,
    "source": "Is there a chance of an earlier appointment?",
    "answer": "I can check for cancellations tomorrow.",
    "distractors": [
      "Your current appointment is on Thursday.",
      "The clinic is near the bus station.",
      "The consultation usually takes half an hour."
    ],
    "why": "The speaker asks whether an earlier time is possible; checking for cancellations could make an earlier slot available."
  },
  {
    "form": 13,
    "pos": 14,
    "source": "We're running low on supplies.",
    "answer": "I'll order more before we run out.",
    "distractors": [
      "The supplies arrived last Tuesday.",
      "The delivery note is in the folder.",
      "The storage shelves have been labelled."
    ],
    "why": "Running low means the stock is nearly depleted; ordering more before it runs out addresses that risk."
  },
  {
    "form": 13,
    "pos": 15,
    "source": "Are you still going ahead with the trip?",
    "answer": "Yes, unless the weather gets worse.",
    "distractors": [
      "The trip was advertised last month.",
      "We booked two rooms near the station.",
      "The weather report is on the website."
    ],
    "why": "Going ahead asks whether a planned trip will still happen; the answer confirms it subject to weather conditions."
  },
  {
    "form": 13,
    "pos": 16,
    "source": "I didn't realise the form was compulsory.",
    "answer": "You still have time to complete it.",
    "distractors": [
      "The form is available on the website.",
      "I printed two copies yesterday.",
      "The instructions are on the back."
    ],
    "why": "Compulsory means required; the reply reassures the speaker that the requirement can still be met on time."
  },
  {
    "form": 14,
    "pos": 0,
    "source": "Could you let me have the figures by noon?",
    "answer": "Yes, I'll send the spreadsheet before then.",
    "distractors": [
      "The figures are for the previous quarter.",
      "The spreadsheet has four columns.",
      "I received the revised estimates yesterday."
    ],
    "why": "Let me have the figures by noon is a request with a deadline; sending the spreadsheet before noon fulfils it."
  },
  {
    "form": 14,
    "pos": 1,
    "source": "What have you been working on lately?",
    "answer": "A small project about campus transport.",
    "distractors": [
      "I usually work in the library.",
      "The project meeting is on Friday.",
      "The transport office closes at six."
    ],
    "why": "What have you been working on lately asks about recent work; the campus transport project identifies it."
  },
  {
    "form": 14,
    "pos": 2,
    "source": "Is there anything I should be aware of?",
    "answer": "Yes, the entrance closes earlier today.",
    "distractors": [
      "The entrance was renovated last year.",
      "I read the notice this morning.",
      "The ticket includes admission to the exhibition."
    ],
    "why": "The speaker asks for important information or warnings; the earlier closing time is something they need to know."
  },
  {
    "form": 14,
    "pos": 3,
    "source": "Would you mind if we switched seats?",
    "answer": "Not at all; I'd prefer the aisle anyway.",
    "distractors": [
      "The seats were booked online.",
      "I sat near the aisle last time.",
      "The row has six seats."
    ],
    "why": "Would you mind if asks permission; not at all means the listener has no objection to exchanging seats."
  },
  {
    "form": 14,
    "pos": 4,
    "source": "I'm sorry, that's not what I meant.",
    "answer": "No problem, could you clarify your meaning?",
    "distractors": [
      "I understood the first question.",
      "The message was sent yesterday.",
      "The discussion starts in ten minutes."
    ],
    "why": "The speaker corrects a misunderstanding; requesting clarification allows them to express the intended meaning."
  },
  {
    "form": 14,
    "pos": 5,
    "source": "How did you get around the problem?",
    "answer": "We used a backup copy of the file.",
    "distractors": [
      "The problem occurred on Wednesday.",
      "I saved the original file in a folder.",
      "The error message was quite long."
    ],
    "why": "Get around a problem means overcome it; using a backup copy describes the workaround."
  },
  {
    "form": 14,
    "pos": 6,
    "source": "Do you want me to book the room?",
    "answer": "Yes, please reserve it for two hours.",
    "distractors": [
      "The room is on the ground floor.",
      "The booking system was updated yesterday.",
      "The previous reservation was for one hour."
    ],
    "why": "The speaker offers to book a room; accepting and specifying a two-hour duration gives the needed instruction."
  },
  {
    "form": 14,
    "pos": 7,
    "source": "Can you account for this difference?",
    "answer": "It comes from using two different measurement units.",
    "distractors": [
      "The figures are in the second table.",
      "We measured the sample twice.",
      "The two reports were submitted together."
    ],
    "why": "Account for means explain; the difference is explained by the use of distinct measurement units."
  },
  {
    "form": 14,
    "pos": 8,
    "source": "Are you satisfied with the replacement?",
    "answer": "Yes, it works much better than the original.",
    "distractors": [
      "The original arrived last week.",
      "The replacement is under warranty.",
      "The receipt is in the box."
    ],
    "why": "The question asks for an evaluation of the replacement; saying it works better expresses satisfaction."
  },
  {
    "form": 14,
    "pos": 9,
    "source": "How far along are you with the application?",
    "answer": "I've completed the form and requested my reference.",
    "distractors": [
      "The application deadline is next month.",
      "The reference comes from my tutor.",
      "I downloaded the form on Monday."
    ],
    "why": "How far along asks about progress, and the reply identifies the form and reference request already completed."
  },
  {
    "form": 14,
    "pos": 10,
    "source": "Could you give me a second opinion?",
    "answer": "Certainly, let me look at your draft.",
    "distractors": [
      "I sent my own draft yesterday.",
      "The first opinion came from the tutor.",
      "The document contains three sections."
    ],
    "why": "A second opinion is an additional independent assessment; offering to examine the draft responds to the request."
  },
  {
    "form": 14,
    "pos": 11,
    "source": "I don't want to jump to conclusions.",
    "answer": "Agreed; let's collect more evidence first.",
    "distractors": [
      "The conclusion is on the last page.",
      "I recorded the results in the table.",
      "The evidence is stored in the shared folder."
    ],
    "why": "Jump to conclusions means decide too quickly; collecting more evidence is an appropriate precaution."
  },
  {
    "form": 14,
    "pos": 12,
    "source": "Is the workshop aimed at beginners?",
    "answer": "Yes, no previous experience is required.",
    "distractors": [
      "The workshop starts after lunch.",
      "The instructor has taught for years.",
      "The course materials are available online."
    ],
    "why": "The question asks about the target skill level; no prior experience confirms that beginners are welcome."
  },
  {
    "form": 14,
    "pos": 13,
    "source": "Would you like me to forward the invitation?",
    "answer": "Please do; I haven't received it.",
    "distractors": [
      "The invitation includes a map.",
      "The event was announced last week.",
      "I sent my reply to the organiser."
    ],
    "why": "Forward means send a received message onward; the reply accepts because the invitation has not arrived."
  },
  {
    "form": 14,
    "pos": 14,
    "source": "I've had second thoughts about the purchase.",
    "answer": "Would you like to cancel the order?",
    "distractors": [
      "The purchase was made online.",
      "The package arrived on Tuesday.",
      "The price includes delivery."
    ],
    "why": "Having second thoughts means reconsidering a decision; asking whether to cancel addresses the possible change of mind."
  },
  {
    "form": 14,
    "pos": 15,
    "source": "What can we do to make up for lost time?",
    "answer": "Let's divide the remaining tasks between us.",
    "distractors": [
      "We started later than planned.",
      "The original schedule is on the board.",
      "The remaining tasks are listed below."
    ],
    "why": "Make up for lost time means recover progress; dividing the tasks allows work to proceed in parallel."
  },
  {
    "form": 14,
    "pos": 16,
    "source": "Could you clarify what you mean by that?",
    "answer": "Of course, I meant the date rather than the price.",
    "distractors": [
      "The date is on the first page.",
      "The price includes the service fee.",
      "I mentioned that during the meeting."
    ],
    "why": "Clarify asks for a more precise meaning; distinguishing the date from the price resolves the ambiguity."
  },
  {
    "form": 15,
    "pos": 0,
    "source": "Will the deadline be extended?",
    "answer": "Only if the department approves our request.",
    "distractors": [
      "The request was submitted on Monday.",
      "The current deadline is in the calendar.",
      "The department is on the second floor."
    ],
    "why": "The question asks whether more time will be granted; the answer makes extension conditional on approval."
  },
  {
    "form": 15,
    "pos": 1,
    "source": "Can you make do with the smaller room?",
    "answer": "Yes, if we arrange the chairs differently.",
    "distractors": [
      "The larger room has twenty chairs.",
      "The room was booked last week.",
      "The chairs are stored downstairs."
    ],
    "why": "Make do with means manage with what is available; rearranging chairs makes the smaller room workable."
  },
  {
    "form": 15,
    "pos": 2,
    "source": "What led you to that conclusion?",
    "answer": "The results were consistent across three trials.",
    "distractors": [
      "The conclusion is in the last paragraph.",
      "We ran the trials in the laboratory.",
      "The results will be published next month."
    ],
    "why": "What led you to asks for the evidence or reasoning behind the conclusion; consistency across trials supplies that basis."
  },
  {
    "form": 15,
    "pos": 3,
    "source": "Would you prefer to resit the test?",
    "answer": "Yes, I'd like a chance to improve my result.",
    "distractors": [
      "The test took forty minutes.",
      "The results were sent by email.",
      "The next course starts in September."
    ],
    "why": "Resit means take an exam again; the reply expresses a preference to retry and improve the result."
  },
  {
    "form": 15,
    "pos": 4,
    "source": "How did the equipment hold up?",
    "answer": "It worked reliably throughout the trial.",
    "distractors": [
      "The equipment was delivered yesterday.",
      "The trial lasted three hours.",
      "The manual is in the equipment case."
    ],
    "why": "Hold up asks how well something performed under use; reliable operation throughout the trial describes its performance."
  },
  {
    "form": 15,
    "pos": 5,
    "source": "Could you walk me through the procedure?",
    "answer": "Certainly, let's start with the preparation step.",
    "distractors": [
      "The procedure was revised last month.",
      "I read the instructions yesterday.",
      "The preparation area is next door."
    ],
    "why": "Walk me through means explain step by step; starting with preparation begins that explanation."
  },
  {
    "form": 15,
    "pos": 6,
    "source": "Is the offer still on the table?",
    "answer": "Yes, but we need your decision by Friday.",
    "distractors": [
      "The offer was discussed at the meeting.",
      "The table is near the entrance.",
      "The price was listed in the first email."
    ],
    "why": "On the table means still open for consideration; the answer confirms availability with a decision deadline."
  },
  {
    "form": 15,
    "pos": 7,
    "source": "Are you expecting anyone else?",
    "answer": "Yes, two colleagues should arrive shortly.",
    "distractors": [
      "I invited them on Monday.",
      "The room seats twelve people.",
      "Everyone signed the attendance sheet."
    ],
    "why": "Expecting anyone else asks if more people are likely to arrive; the reply identifies two upcoming arrivals."
  },
  {
    "form": 15,
    "pos": 8,
    "source": "I thought the fee was waived.",
    "answer": "It is, provided you show your student card.",
    "distractors": [
      "The fee is printed on the form.",
      "The card was issued in September.",
      "I paid the deposit yesterday."
    ],
    "why": "Waived means not required to be paid; the student card is the condition for the exemption."
  },
  {
    "form": 15,
    "pos": 9,
    "source": "Do you know when the results are due?",
    "answer": "They should be available by the end of next week.",
    "distractors": [
      "The tests were marked on Monday.",
      "The results include a written report.",
      "I submitted my work last Friday."
    ],
    "why": "When the results are due asks for an expected release date; the end of next week supplies it."
  },
  {
    "form": 15,
    "pos": 10,
    "source": "Could you give me an estimate?",
    "answer": "Certainly, the repair should cost around forty euros.",
    "distractors": [
      "The repair shop is near the station.",
      "The engineer inspected it yesterday.",
      "The replacement part has arrived."
    ],
    "why": "An estimate is an approximate amount; around forty euros answers the cost request."
  },
  {
    "form": 15,
    "pos": 11,
    "source": "I've been having doubts about my approach.",
    "answer": "Why not discuss your alternatives with the supervisor?",
    "distractors": [
      "I used the same approach yesterday.",
      "The supervisor's office is upstairs.",
      "The draft is saved on the computer."
    ],
    "why": "The speaker expresses uncertainty about a method; discussing alternatives with the supervisor may help resolve it."
  },
  {
    "form": 15,
    "pos": 12,
    "source": "Would it make sense to combine the two tasks?",
    "answer": "Possibly, as long as we keep the results separate.",
    "distractors": [
      "The two tasks were assigned yesterday.",
      "The first task takes an hour.",
      "The results are in separate files."
    ],
    "why": "The question seeks an assessment of combining tasks; the answer allows it conditionally while preserving distinct results."
  },
  {
    "form": 15,
    "pos": 13,
    "source": "Have you had any luck finding accommodation?",
    "answer": "Yes, I've found a room near campus.",
    "distractors": [
      "The campus is near the station.",
      "The accommodation office closes at four.",
      "I submitted my housing form in June."
    ],
    "why": "Have you had any luck asks whether the search succeeded; finding a room gives a positive outcome."
  },
  {
    "form": 15,
    "pos": 14,
    "source": "Can I count on you to check the final version?",
    "answer": "Absolutely, I'll read it this evening.",
    "distractors": [
      "The final version has six pages.",
      "I read the earlier version yesterday.",
      "The document is in the shared folder."
    ],
    "why": "Can I count on you asks for a reliable commitment; the reply promises to check the document that evening."
  },
  {
    "form": 15,
    "pos": 15,
    "source": "What if the supplier can't deliver on time?",
    "answer": "We could borrow equipment from the other department.",
    "distractors": [
      "The supplier is based in town.",
      "The order was placed last week.",
      "The equipment comes with instructions."
    ],
    "why": "What if introduces a possible problem; borrowing equipment elsewhere provides a contingency if delivery is late."
  },
  {
    "form": 15,
    "pos": 16,
    "source": "I'm not sure that's within our budget.",
    "answer": "Let's compare the price with a cheaper alternative.",
    "distractors": [
      "The budget was approved last month.",
      "The invoice includes the tax.",
      "The price was quoted in euros."
    ],
    "why": "The speaker worries about affordability; comparing a cheaper option directly addresses the budget constraint."
  },
  {
    "form": 16,
    "pos": 0,
    "source": "Do you think it's worth applying?",
    "answer": "Yes, your experience matches most of the requirements.",
    "distractors": [
      "The application form has three sections.",
      "The position was advertised last month.",
      "I applied for a similar job last year."
    ],
    "why": "The speaker asks whether applying is worthwhile; matching most requirements is a reason to recommend it."
  },
  {
    "form": 16,
    "pos": 1,
    "source": "Could we settle this now?",
    "answer": "Yes, let's agree on a solution before we leave.",
    "distractors": [
      "The issue was raised yesterday.",
      "The meeting ends at five.",
      "The proposal is in the shared folder."
    ],
    "why": "Settle this means resolve the matter; agreeing on a solution before leaving meets that request."
  },
  {
    "form": 16,
    "pos": 2,
    "source": "What would happen if we reduced the sample size?",
    "answer": "The estimates might become less precise.",
    "distractors": [
      "The sample was collected in April.",
      "We used the same questionnaire.",
      "The original study involved sixty people."
    ],
    "why": "The hypothetical asks about the effect of a smaller sample; reduced statistical precision is a possible consequence."
  },
  {
    "form": 16,
    "pos": 3,
    "source": "I won't be able to stay for the whole session.",
    "answer": "That's fine; we'll share the remaining materials afterwards.",
    "distractors": [
      "The session started ten minutes ago.",
      "There are three topics on the agenda.",
      "I brought a copy of the handout."
    ],
    "why": "The speaker cannot attend the whole session; offering the remaining materials accommodates the early departure."
  },
  {
    "form": 16,
    "pos": 4,
    "source": "Would you mind checking that I've understood correctly?",
    "answer": "Go ahead and explain it in your own words.",
    "distractors": [
      "The explanation is on page six.",
      "I understood the previous example.",
      "The instructions were updated recently."
    ],
    "why": "The speaker requests a comprehension check; asking them to explain in their own words lets the listener assess understanding."
  },
  {
    "form": 16,
    "pos": 5,
    "source": "Is there any flexibility in the schedule?",
    "answer": "We can move the afternoon appointment by an hour.",
    "distractors": [
      "The afternoon appointment is with the coordinator.",
      "The schedule was published last week.",
      "The morning session lasts two hours."
    ],
    "why": "Flexibility means whether timing can be changed; moving an appointment by an hour demonstrates that it can."
  },
  {
    "form": 16,
    "pos": 6,
    "source": "What are you hoping to achieve with the project?",
    "answer": "I'd like to make the existing process easier to use.",
    "distractors": [
      "The project began in January.",
      "I am working with two classmates.",
      "We meet on Thursdays after class."
    ],
    "why": "The question asks for the project's objective; making a process easier to use states the desired outcome."
  },
  {
    "form": 16,
    "pos": 7,
    "source": "Do you think we need another trial?",
    "answer": "Yes, one result isn't enough to establish a pattern.",
    "distractors": [
      "The first trial was on Monday.",
      "The equipment is in the laboratory.",
      "The pattern is shown in the report."
    ],
    "why": "The speaker asks whether more testing is needed; one observation is insufficient evidence of a repeatable pattern."
  },
  {
    "form": 16,
    "pos": 8,
    "source": "Could you explain the difference between these terms?",
    "answer": "Certainly, they refer to different stages of the process.",
    "distractors": [
      "The terms appear in chapter two.",
      "I wrote them down in the margin.",
      "The process takes several hours."
    ],
    "why": "Explaining the difference requires a distinction in meaning; the reply identifies that the terms refer to separate stages."
  },
  {
    "form": 16,
    "pos": 9,
    "source": "I'm concerned about the amount of work left.",
    "answer": "Let's identify the essential tasks and divide them fairly.",
    "distractors": [
      "The final report is due next week.",
      "I finished the introduction yesterday.",
      "There are six people in our group."
    ],
    "why": "The speaker is worried about workload; identifying priorities and distributing work addresses the concern."
  },
  {
    "form": 16,
    "pos": 10,
    "source": "How much of the reading have you completed?",
    "answer": "About half, including the first two chapters.",
    "distractors": [
      "I borrowed the book from the library.",
      "The reading list includes three books.",
      "The first chapter has twenty pages."
    ],
    "why": "How much have you completed asks for the amount already read; about half and two chapters quantify progress."
  },
  {
    "form": 16,
    "pos": 11,
    "source": "Are there any restrictions on using the equipment?",
    "answer": "Yes, you must complete the safety training first.",
    "distractors": [
      "The equipment was purchased last year.",
      "The training room is beside the laboratory.",
      "The manual comes with the equipment."
    ],
    "why": "Restrictions are conditions limiting access; completing safety training is a prerequisite for use."
  },
  {
    "form": 16,
    "pos": 12,
    "source": "Would you consider a different approach?",
    "answer": "Yes, if we can show that it addresses the problem.",
    "distractors": [
      "The current approach was proposed in June.",
      "The results are in the first table.",
      "I discussed the problem yesterday."
    ],
    "why": "The question invites considering an alternative method; the answer accepts if its effectiveness can be demonstrated."
  },
  {
    "form": 16,
    "pos": 13,
    "source": "I think the figures need putting into context.",
    "answer": "Agreed; let's include the earlier measurements for comparison.",
    "distractors": [
      "The figures are rounded to two decimal places.",
      "The previous report is in the folder.",
      "The chart was produced this morning."
    ],
    "why": "Putting figures into context means adding a meaningful comparison; earlier measurements provide a reference point."
  },
  {
    "form": 16,
    "pos": 14,
    "source": "Could you give me a rough idea of the cost?",
    "answer": "It will probably be between thirty and forty euros.",
    "distractors": [
      "The invoice will arrive by email.",
      "The repair is booked for Tuesday.",
      "The shop accepts cash or cards."
    ],
    "why": "A rough idea of cost is an approximate price; a range of thirty to forty euros supplies one."
  },
  {
    "form": 16,
    "pos": 15,
    "source": "Have you reached a decision yet?",
    "answer": "Not yet; I'm still comparing the two options.",
    "distractors": [
      "I received both proposals yesterday.",
      "The options are listed in the email.",
      "The meeting has been postponed."
    ],
    "why": "Yet asks whether a decision has already been made; not yet explains that comparison is ongoing."
  },
  {
    "form": 16,
    "pos": 16,
    "source": "What makes you say that?",
    "answer": "The latest data support that interpretation.",
    "distractors": [
      "I made the same comment yesterday.",
      "The data are saved in the spreadsheet.",
      "The interpretation appears in the summary."
    ],
    "why": "What makes you say that asks for a reason supporting a statement; the reply identifies recent data as the evidence."
  },
  {
    "form": 17,
    "pos": 0,
    "source": "Is there a particular reason you chose that option?",
    "answer": "Yes, it's compatible with the equipment we already have.",
    "distractors": [
      "The options were listed alphabetically.",
      "We bought the equipment last year.",
      "I received the quote yesterday."
    ],
    "why": "The speaker wants a specific reason for the choice; compatibility with existing equipment supplies it."
  },
  {
    "form": 17,
    "pos": 1,
    "source": "Could you shed some light on this result?",
    "answer": "Certainly, the change reflects the revised calculation.",
    "distractors": [
      "The result is shown in the graph.",
      "I recalculated the totals yesterday.",
      "The calculation is on the last page."
    ],
    "why": "Shed light on means explain something unclear; the revised calculation accounts for the changed result."
  },
  {
    "form": 17,
    "pos": 2,
    "source": "Would you be willing to take responsibility for this part?",
    "answer": "Yes, I'll handle the data analysis.",
    "distractors": [
      "The task has three parts.",
      "The analysis will be ready on Monday.",
      "The data are stored on the shared drive."
    ],
    "why": "The speaker asks someone to accept responsibility; committing to handle the analysis establishes ownership of that task."
  },
  {
    "form": 17,
    "pos": 3,
    "source": "I don't want to hold everyone up.",
    "answer": "Don't worry, we can start while you finish preparing.",
    "distractors": [
      "The group arrived ten minutes ago.",
      "I prepared the materials yesterday.",
      "The session ends at four."
    ],
    "why": "Hold everyone up means delay other people; beginning while the speaker finishes preparing avoids making the group wait."
  },
  {
    "form": 17,
    "pos": 4,
    "source": "Are the instructions open to interpretation?",
    "answer": "Somewhat, so we should ask the instructor to clarify.",
    "distractors": [
      "The instructions are written in English.",
      "I received the handout yesterday.",
      "The instructor's office is upstairs."
    ],
    "why": "Open to interpretation means allowing more than one reading; seeking clarification is appropriate when wording is ambiguous."
  },
  {
    "form": 17,
    "pos": 5,
    "source": "How much time should we allow for testing?",
    "answer": "At least an hour, including possible adjustments.",
    "distractors": [
      "The testing will take place upstairs.",
      "We booked the equipment yesterday.",
      "The adjustments are listed in the plan."
    ],
    "why": "How much time should we allow asks for a planning estimate; at least an hour includes time for adjustments."
  },
  {
    "form": 17,
    "pos": 6,
    "source": "Can we rule out that explanation?",
    "answer": "Not yet; we need to check another measurement.",
    "distractors": [
      "The explanation is in the first report.",
      "The measurement was taken on Tuesday.",
      "I have a copy of the calculations."
    ],
    "why": "Rule out means eliminate a possible explanation; not yet and a further check show that elimination is premature."
  },
  {
    "form": 17,
    "pos": 7,
    "source": "I think we're overlooking something important.",
    "answer": "Let's review the assumptions one by one.",
    "distractors": [
      "The assumptions are listed on page two.",
      "I saved a copy of the report.",
      "The project is in its final stage."
    ],
    "why": "Overlooking means failing to notice a relevant factor; reviewing the assumptions systematically can reveal an omission."
  },
  {
    "form": 17,
    "pos": 8,
    "source": "Would you mind if I asked for clarification?",
    "answer": "Of course not; that's a good idea.",
    "distractors": [
      "The clarification was sent yesterday.",
      "The question appears in the notes.",
      "I asked the same thing last week."
    ],
    "why": "Would you mind if asks permission; of course not indicates that asking for clarification is welcome."
  },
  {
    "form": 17,
    "pos": 9,
    "source": "How did you narrow down the choices?",
    "answer": "I eliminated the options that exceeded the budget.",
    "distractors": [
      "The choices are shown in the table.",
      "The budget was approved last month.",
      "I received three proposals on Friday."
    ],
    "why": "Narrow down means reduce the number of alternatives; rejecting those above budget describes the selection method."
  },
  {
    "form": 17,
    "pos": 10,
    "source": "Do you have any objections to this plan?",
    "answer": "Only one: the proposed times may be difficult for commuters.",
    "distractors": [
      "The plan was proposed at the meeting.",
      "The timetable is on the noticeboard.",
      "The commuters usually arrive by bus."
    ],
    "why": "The question asks whether anyone opposes part of the plan; the response identifies a concrete concern about timing."
  },
  {
    "form": 17,
    "pos": 11,
    "source": "What's preventing you from getting started?",
    "answer": "I'm still waiting for access to the necessary files.",
    "distractors": [
      "The files were created yesterday.",
      "The task is due on Monday.",
      "I have read the instructions already."
    ],
    "why": "What's preventing you asks what obstacle blocks a start; missing file access explains why work cannot begin."
  },
  {
    "form": 17,
    "pos": 12,
    "source": "Would you be able to provide some evidence?",
    "answer": "Yes, I'll attach the original measurements.",
    "distractors": [
      "The report contains an appendix.",
      "I collected the measurements on Tuesday.",
      "The results have been discussed already."
    ],
    "why": "The request is for supporting evidence; promising to attach the original measurements provides a concrete way to substantiate the claim."
  },
  {
    "form": 17,
    "pos": 13,
    "source": "I think we should take a step back.",
    "answer": "Agreed; let's review the overall objective.",
    "distractors": [
      "The objective appears in the introduction.",
      "We finished the first task this morning.",
      "The next meeting is on Friday."
    ],
    "why": "In this context, taking a step back means reassessing the bigger picture; revisiting the overall objective does that."
  },
  {
    "form": 17,
    "pos": 14,
    "source": "How reliable is that source?",
    "answer": "It is a peer-reviewed study, but its sample is small.",
    "distractors": [
      "The study was published last year.",
      "The source is in the reference list.",
      "I downloaded the article yesterday."
    ],
    "why": "Reliability asks about trustworthiness; peer review is a positive indicator, while a small sample limits the strength of the evidence."
  },
  {
    "form": 17,
    "pos": 15,
    "source": "Could you give the group a heads-up?",
    "answer": "Sure, I'll let everyone know about the change.",
    "distractors": [
      "The group meets on Wednesdays.",
      "The change was approved yesterday.",
      "I saved the updated timetable."
    ],
    "why": "A heads-up is advance notice or warning; telling everyone about the change fulfils the request."
  },
  {
    "form": 17,
    "pos": 16,
    "source": "What are the alternatives if this doesn't work?",
    "answer": "We can restore the previous version or try the backup process.",
    "distractors": [
      "The previous version was saved last week.",
      "The backup is stored on the server.",
      "The process takes about an hour."
    ],
    "why": "The speaker asks for contingency options; restoring the earlier version or using a backup process gives two alternatives."
  },
  {
    "form": 18,
    "pos": 0,
    "source": "What would you suggest as a starting point?",
    "answer": "Begin with the introductory chapter before attempting the exercises.",
    "distractors": [
      "The exercises are at the end of the book.",
      "The chapter is twenty pages long.",
      "I completed the course last year."
    ],
    "why": "A starting point asks where to begin; reading the introductory chapter before attempting exercises establishes an initial sequence."
  },
  {
    "form": 18,
    "pos": 1,
    "source": "Could you give me some background on this issue?",
    "answer": "Certainly, the problem first arose when the timetable changed.",
    "distractors": [
      "The new timetable is attached to the email.",
      "The issue is listed in the report.",
      "I attended the last meeting."
    ],
    "why": "Background means relevant earlier circumstances; identifying when the problem began provides historical context."
  },
  {
    "form": 18,
    "pos": 2,
    "source": "Are you sure we have the latest version?",
    "answer": "Let's compare the revision dates before we proceed.",
    "distractors": [
      "I downloaded the file this morning.",
      "The document is stored in the shared folder.",
      "The previous version has twelve pages."
    ],
    "why": "The question concerns whether the version is the newest; comparing revision dates is a way to verify that fact."
  },
  {
    "form": 18,
    "pos": 3,
    "source": "Would you mind checking in with the other team?",
    "answer": "Of course, I'll ask how their work is progressing.",
    "distractors": [
      "The other team works on the third floor.",
      "I received their report yesterday.",
      "The teams use the same equipment."
    ],
    "why": "Checking in with someone means contacting them for an update; asking about progress fulfils the request."
  },
  {
    "form": 18,
    "pos": 4,
    "source": "How did you arrive at that estimate?",
    "answer": "I multiplied the unit cost by the expected quantity.",
    "distractors": [
      "The estimate is shown in the spreadsheet.",
      "The order was submitted on Monday.",
      "We obtained the prices from a supplier."
    ],
    "why": "Arrive at an estimate asks how it was calculated; multiplication of unit cost by quantity describes the method."
  },
  {
    "form": 18,
    "pos": 5,
    "source": "I think this needs further investigation.",
    "answer": "Agreed; we should collect some additional evidence.",
    "distractors": [
      "The investigation began last month.",
      "The evidence is in the project folder.",
      "The results were presented yesterday."
    ],
    "why": "The speaker suggests a deeper investigation; agreement and gathering further evidence advance that aim."
  },
  {
    "form": 18,
    "pos": 6,
    "source": "Could we put this discussion on hold?",
    "answer": "Yes, let's return to it after the urgent issue is resolved.",
    "distractors": [
      "The discussion started at ten.",
      "I took notes during the discussion.",
      "The urgent issue was raised yesterday."
    ],
    "why": "Put on hold means temporarily suspend; returning to the discussion after the urgent issue is resolved implements the suggestion."
  },
  {
    "form": 18,
    "pos": 7,
    "source": "Do you have a backup plan?",
    "answer": "Yes, we can use the other workshop if this one is unavailable.",
    "distractors": [
      "The workshop is in the main building.",
      "We booked the room last week.",
      "The plan is in the shared document."
    ],
    "why": "A backup plan is an alternative if the original fails; using another workshop supplies a practical contingency."
  },
  {
    "form": 18,
    "pos": 8,
    "source": "What are the implications of this change?",
    "answer": "It may increase the time needed for each test.",
    "distractors": [
      "The change was approved yesterday.",
      "We run the tests on Tuesdays.",
      "The new procedure has four stages."
    ],
    "why": "Implications are possible effects or consequences; an increase in testing time is one such effect."
  },
  {
    "form": 18,
    "pos": 9,
    "source": "Would you be able to look into this?",
    "answer": "Certainly, I'll investigate and report back.",
    "distractors": [
      "The problem was reported on Monday.",
      "The report is on my desk.",
      "I attended the previous discussion."
    ],
    "why": "Look into means investigate; promising to examine the matter and report back accepts the request."
  },
  {
    "form": 18,
    "pos": 10,
    "source": "Have you taken the additional costs into account?",
    "answer": "Yes, I've included transport and installation in the total.",
    "distractors": [
      "The invoice is in euros.",
      "The transport company sent its quote yesterday.",
      "The equipment was installed last month."
    ],
    "why": "Taking costs into account means including them in the estimate; the reply confirms that transport and installation are in the total."
  },
  {
    "form": 18,
    "pos": 11,
    "source": "I don't think we should rush the decision.",
    "answer": "Agreed; let's compare the alternatives carefully.",
    "distractors": [
      "The alternatives are listed on the first page.",
      "The decision is recorded in the minutes.",
      "We discussed the matter yesterday."
    ],
    "why": "The speaker advises against haste; carefully comparing alternatives responds to the concern about a rushed choice."
  },
  {
    "form": 18,
    "pos": 12,
    "source": "What would be the most practical solution?",
    "answer": "Use the existing equipment with a compatible adapter.",
    "distractors": [
      "The equipment was purchased last year.",
      "The adapter comes in two sizes.",
      "The previous solution was discussed on Friday."
    ],
    "why": "The speaker wants a feasible solution; adapting existing equipment is a concrete practical suggestion."
  },
  {
    "form": 18,
    "pos": 13,
    "source": "Could you be a bit more specific?",
    "answer": "Of course, I mean the readings taken after the second trial.",
    "distractors": [
      "The readings were taken in the laboratory.",
      "The results are stored on the computer.",
      "The second trial lasted longer."
    ],
    "why": "Being more specific means narrowing a vague reference; identifying readings after the second trial supplies the requested detail."
  },
  {
    "form": 18,
    "pos": 14,
    "source": "Do you think the result is representative?",
    "answer": "It's difficult to say because we tested only a small group.",
    "distractors": [
      "The group met last Thursday.",
      "The result is in the final column.",
      "The test took forty minutes."
    ],
    "why": "A representative result should reflect the wider population or conditions; a small tested group makes that uncertain."
  },
  {
    "form": 18,
    "pos": 15,
    "source": "Would you be willing to revise your proposal?",
    "answer": "Yes, I'll adjust it in light of the feedback.",
    "distractors": [
      "The proposal is attached to the message.",
      "The feedback arrived yesterday.",
      "I submitted the original on Monday."
    ],
    "why": "Would you be willing asks about readiness to act; agreeing to adjust the proposal in response to feedback accepts it."
  },
  {
    "form": 18,
    "pos": 16,
    "source": "What's the main obstacle at the moment?",
    "answer": "We haven't received permission to use the required data.",
    "distractors": [
      "The data are stored in the database.",
      "The request was sent last week.",
      "The current stage is described in the plan."
    ],
    "why": "An obstacle is something preventing progress; lack of permission to use data explains the present barrier."
  },
  {
    "form": 19,
    "pos": 0,
    "source": "What prompted you to reconsider?",
    "answer": "The new evidence contradicted our initial assumption.",
    "distractors": [
      "The original decision was made last month.",
      "I reviewed the proposal on Tuesday.",
      "The new evidence is in the appendix."
    ],
    "why": "Prompted you to reconsider asks what caused a change of mind; evidence contradicting the original assumption explains it."
  },
  {
    "form": 19,
    "pos": 1,
    "source": "Could we establish some ground rules first?",
    "answer": "Yes, let's agree on how decisions will be made.",
    "distractors": [
      "The first meeting is at nine.",
      "The rules are printed on page three.",
      "The committee has six members."
    ],
    "why": "Ground rules are shared basic procedures; agreeing how decisions will be made establishes one before discussion."
  },
  {
    "form": 19,
    "pos": 2,
    "source": "Is this interpretation consistent with the data?",
    "answer": "Mostly, although it doesn't explain the final two observations.",
    "distractors": [
      "The data are in the shared spreadsheet.",
      "The interpretation appears in the final report.",
      "We collected the observations in May."
    ],
    "why": "Consistent with asks whether the explanation fits the evidence; the response identifies broad agreement and two exceptions."
  },
  {
    "form": 19,
    "pos": 3,
    "source": "Would you object to a trial period?",
    "answer": "No, testing it for a month seems reasonable.",
    "distractors": [
      "The trial begins on Monday.",
      "The original contract lasts a year.",
      "The equipment is available next month."
    ],
    "why": "Would you object asks about opposition; saying no and calling a one-month test reasonable indicates acceptance."
  },
  {
    "form": 19,
    "pos": 4,
    "source": "How should we handle the remaining uncertainty?",
    "answer": "Report it clearly and identify what needs further testing.",
    "distractors": [
      "The uncertainty appeared in the second trial.",
      "I recorded the values to two decimal places.",
      "The previous report has been approved."
    ],
    "why": "The question asks how to manage unresolved uncertainty; disclosing it and identifying further tests is a specific course of action."
  },
  {
    "form": 19,
    "pos": 5,
    "source": "Can you verify that the link works?",
    "answer": "Yes, I'll open it from another browser.",
    "distractors": [
      "The link was sent this morning.",
      "The browser is installed on my laptop.",
      "The website contains several pages."
    ],
    "why": "Verify means confirm by checking; opening the link from another browser directly tests whether it works."
  },
  {
    "form": 19,
    "pos": 6,
    "source": "I think we're talking at cross purposes.",
    "answer": "Let's clarify what each of us means.",
    "distractors": [
      "We started the conversation at ten.",
      "I understood the first example.",
      "The discussion is about the final report."
    ],
    "why": "Talking at cross purposes means misunderstanding each other's intended meaning; clarifying terms can resolve that misunderstanding."
  },
  {
    "form": 19,
    "pos": 7,
    "source": "What would you need to make that decision?",
    "answer": "A clearer estimate of the cost and expected benefit.",
    "distractors": [
      "The decision is due next Friday.",
      "I received the proposal yesterday.",
      "The budget is recorded in the spreadsheet."
    ],
    "why": "What would you need asks about missing information; the cost and benefit estimates are the necessary inputs."
  },
  {
    "form": 19,
    "pos": 8,
    "source": "Could you draw my attention to the main changes?",
    "answer": "Certainly, I'll highlight the revised sections.",
    "distractors": [
      "The changes were approved on Monday.",
      "I downloaded the document this morning.",
      "The new report has twelve pages."
    ],
    "why": "Draw my attention to means point out something important; highlighting revised sections fulfils that request."
  },
  {
    "form": 19,
    "pos": 9,
    "source": "Do the advantages outweigh the drawbacks?",
    "answer": "In this case, I think the long-term savings justify the cost.",
    "distractors": [
      "The costs are listed on page two.",
      "The advantages were discussed yesterday.",
      "The trial will last a month."
    ],
    "why": "Outweigh asks whether the benefits are greater than the disadvantages; long-term savings justifying the cost gives a comparative judgment."
  },
  {
    "form": 19,
    "pos": 10,
    "source": "I'm not sure our findings support that claim.",
    "answer": "Then let's limit the conclusion to what the evidence shows.",
    "distractors": [
      "The claim appears in the introduction.",
      "We collected the data on Monday.",
      "The report is ready for formatting."
    ],
    "why": "The speaker doubts the evidential basis of a claim; narrowing the conclusion to what the evidence establishes addresses that concern."
  },
  {
    "form": 19,
    "pos": 11,
    "source": "Could we revisit that assumption?",
    "answer": "Yes, it may no longer apply under these conditions.",
    "distractors": [
      "The assumption was made in March.",
      "The conditions are listed in the protocol.",
      "The original report is in the folder."
    ],
    "why": "Revisit an assumption means reconsider its validity; changed conditions give a reason to do so."
  },
  {
    "form": 19,
    "pos": 12,
    "source": "What was the reasoning behind your choice?",
    "answer": "It minimised the risk of delaying the whole project.",
    "distractors": [
      "The choice was recorded in the minutes.",
      "We reviewed three proposals.",
      "The project is due in June."
    ],
    "why": "Reasoning behind a choice asks for its justification; reducing the risk of delay explains why it was chosen."
  },
  {
    "form": 19,
    "pos": 13,
    "source": "Have we allowed for unexpected delays?",
    "answer": "Yes, the schedule includes two spare days.",
    "distractors": [
      "The original schedule was approved yesterday.",
      "The delay occurred during the first trial.",
      "The timetable is in the shared folder."
    ],
    "why": "Allow for means make provision for a possibility; two spare days provide a buffer against unexpected delays."
  },
  {
    "form": 19,
    "pos": 14,
    "source": "Could you distinguish between the two outcomes?",
    "answer": "Certainly, one concerns accuracy and the other concerns speed.",
    "distractors": [
      "The two outcomes are listed on page four.",
      "I recorded the measurements separately.",
      "The trial lasted twenty minutes."
    ],
    "why": "Distinguish between asks for a meaningful difference; accuracy and speed identify what each outcome measures."
  },
  {
    "form": 19,
    "pos": 15,
    "source": "I'd like to follow up on our earlier discussion.",
    "answer": "Of course, what questions remain unresolved?",
    "distractors": [
      "The earlier discussion lasted an hour.",
      "I saved a copy of the agenda.",
      "The next meeting will be on Tuesday."
    ],
    "why": "Follow up means continue dealing with a previous matter; asking which questions remain invites the next stage of discussion."
  },
  {
    "form": 19,
    "pos": 16,
    "source": "How confident are you in that conclusion?",
    "answer": "Fairly confident, but I'd like to repeat the test.",
    "distractors": [
      "The conclusion is on the last page.",
      "The test was performed on Tuesday.",
      "The results have been entered in the table."
    ],
    "why": "How confident asks about degree of certainty; fairly confident plus a desire to repeat the test describes qualified confidence."
  },
  {
    "form": 20,
    "pos": 0,
    "source": "What do you make of the discrepancy?",
    "answer": "It may be due to the different test conditions.",
    "distractors": [
      "The discrepancy appears in the second column.",
      "I copied both sets of results yesterday.",
      "The test was run twice last week."
    ],
    "why": "What do you make of asks how the discrepancy is interpreted; different test conditions suggest a possible explanation."
  },
  {
    "form": 20,
    "pos": 1,
    "source": "Could you get the ball rolling?",
    "answer": "Sure, I'll send the initial request today.",
    "distractors": [
      "The request was discussed last Friday.",
      "The project has a three-month schedule.",
      "I received the final approval yesterday."
    ],
    "why": "Get the ball rolling means initiate a process; sending the first request is a concrete starting action."
  },
  {
    "form": 20,
    "pos": 2,
    "source": "How did you come across this source?",
    "answer": "I found it while searching the library database.",
    "distractors": [
      "The article was published in 2024.",
      "The source is listed in my bibliography.",
      "I read the article yesterday afternoon."
    ],
    "why": "Come across asks how something was discovered; searching the library database describes the discovery."
  },
  {
    "form": 20,
    "pos": 3,
    "source": "Would you be open to making some adjustments?",
    "answer": "Yes, especially if they improve accessibility.",
    "distractors": [
      "The adjustments were listed in the proposal.",
      "I saw the updated design yesterday.",
      "The original version is still available."
    ],
    "why": "Being open to adjustments means being willing to consider changes; the reply accepts especially accessibility improvements."
  },
  {
    "form": 20,
    "pos": 4,
    "source": "I think the schedule is a little optimistic.",
    "answer": "Let's add some extra time for unexpected problems.",
    "distractors": [
      "The schedule begins next Monday.",
      "The meeting lasts thirty minutes.",
      "I printed the timetable yesterday."
    ],
    "why": "An optimistic schedule may underestimate time; extra allowance for unexpected problems addresses that risk."
  },
  {
    "form": 20,
    "pos": 5,
    "source": "Can you confirm that this has been dealt with?",
    "answer": "Yes, the corrected record is now saved.",
    "distractors": [
      "The record contains two entries.",
      "I received the request this morning.",
      "The file is in the archive."
    ],
    "why": "Dealt with means resolved or handled; saving the corrected record confirms completion of the required action."
  },
  {
    "form": 20,
    "pos": 6,
    "source": "What's your impression of the new system?",
    "answer": "It's easier to navigate, although the search could improve.",
    "distractors": [
      "The system was introduced last month.",
      "The search button is in the header.",
      "We received our login details yesterday."
    ],
    "why": "An impression is an overall evaluation; the reply describes a strength and an area for improvement."
  },
  {
    "form": 20,
    "pos": 7,
    "source": "Would you mind expanding on that point?",
    "answer": "Of course, I'll explain how it affects the results.",
    "distractors": [
      "The point is mentioned in section two.",
      "I noted it during the discussion.",
      "The results are displayed in a graph."
    ],
    "why": "Expand on a point means explain it in more detail; explaining its effect on results supplies that elaboration."
  },
  {
    "form": 20,
    "pos": 8,
    "source": "Are there any grounds for an appeal?",
    "answer": "Possibly, if the documented procedure wasn't followed.",
    "distractors": [
      "The decision was sent by email.",
      "The appeal form has two pages.",
      "The office closes at five."
    ],
    "why": "Grounds for an appeal are reasons that could justify challenging a decision; failure to follow procedure may be such a reason."
  },
  {
    "form": 20,
    "pos": 9,
    "source": "I think we need to get to the bottom of this.",
    "answer": "Agreed; let's trace the error back to its source.",
    "distractors": [
      "The error is displayed on the screen.",
      "The report contains three sections.",
      "The source file was saved yesterday."
    ],
    "why": "Get to the bottom of means discover the underlying cause; tracing the error to its source directly serves that aim."
  },
  {
    "form": 20,
    "pos": 10,
    "source": "Could you leave that with me for now?",
    "answer": "Certainly, I'll let you review it before we decide.",
    "distractors": [
      "I reviewed it before the meeting.",
      "The document is in the shared folder.",
      "The decision is listed on the agenda."
    ],
    "why": "Leave that with me means let the speaker handle or consider it; allowing review before deciding respects the request."
  },
  {
    "form": 20,
    "pos": 11,
    "source": "What do you propose we do instead?",
    "answer": "Use a smaller pilot study before committing to the full project.",
    "distractors": [
      "The original study involved sixty people.",
      "The proposal was submitted yesterday.",
      "The full project begins next year."
    ],
    "why": "Instead asks for a replacement course of action; a smaller preliminary study offers an alternative to immediate full commitment."
  },
  {
    "form": 20,
    "pos": 12,
    "source": "Would you mind if I challenged that assumption?",
    "answer": "Not at all; let's examine whether it's justified.",
    "distractors": [
      "The assumption appears in the first paragraph.",
      "I checked the calculation yesterday.",
      "The results will be published next month."
    ],
    "why": "Would you mind if requests permission; not at all welcomes questioning whether the assumption is justified."
  },
  {
    "form": 20,
    "pos": 13,
    "source": "Have you checked the figures against the original data?",
    "answer": "Yes, the totals now match the source file.",
    "distractors": [
      "The figures are rounded to whole numbers.",
      "The source file is on the server.",
      "I entered the figures this morning."
    ],
    "why": "Checking against original data means comparing for accuracy; matching totals confirms that comparison's result."
  },
  {
    "form": 20,
    "pos": 14,
    "source": "Can we avoid drawing a premature conclusion?",
    "answer": "Yes, we should wait for the remaining observations.",
    "distractors": [
      "The conclusion is on page six.",
      "The first observations were recorded on Tuesday.",
      "The remaining data are in the laboratory."
    ],
    "why": "Premature means made before sufficient evidence is available; waiting for outstanding observations prevents a premature conclusion."
  },
  {
    "form": 20,
    "pos": 15,
    "source": "How would you go about resolving this?",
    "answer": "I'd identify the cause first and then test a targeted correction.",
    "distractors": [
      "The problem was reported yesterday.",
      "I saved the error message in the folder.",
      "The correction was discussed last week."
    ],
    "why": "Go about resolving asks for an approach; finding the cause and testing a targeted fix describes a sequence of actions."
  },
  {
    "form": 20,
    "pos": 16,
    "source": "I appreciate you taking the time to explain.",
    "answer": "You're welcome; let me know if anything remains unclear.",
    "distractors": [
      "I explained the same issue yesterday.",
      "The explanation is on the second page.",
      "The meeting is about to finish."
    ],
    "why": "The speaker expresses gratitude; acknowledging thanks and offering further clarification is an appropriate social response."
  },
  {
    "form": 21,
    "pos": 0,
    "source": "Could you send me the updated itinerary?",
    "answer": "Certainly, I'll include the revised departure time.",
    "distractors": [
      "The itinerary includes three destinations.",
      "The original departure was at nine.",
      "The tickets were booked last week."
    ],
    "why": "The speaker requests the revised travel plan; sending it with the updated departure time fulfils the request."
  },
  {
    "form": 21,
    "pos": 1,
    "source": "What do you think is causing the delay?",
    "answer": "The supplier is still waiting for a replacement part.",
    "distractors": [
      "The supplier is based in the city.",
      "The delivery was expected yesterday.",
      "I placed the order last Monday."
    ],
    "why": "The question asks for the cause of the delay; a missing replacement part explains why the supplier cannot proceed."
  },
  {
    "form": 21,
    "pos": 2,
    "source": "Can I use the same reference for both applications?",
    "answer": "Check whether each programme requires a separate submission.",
    "distractors": [
      "The application form includes two sections.",
      "I requested a reference last week.",
      "Both programmes begin in September."
    ],
    "why": "The question concerns whether one reference can serve two applications; checking each programme's submission rule addresses that uncertainty."
  },
  {
    "form": 21,
    "pos": 3,
    "source": "Would you mind keeping this confidential?",
    "answer": "Of course, I won't share it without permission.",
    "distractors": [
      "The document has four pages.",
      "I read the message this morning.",
      "The file is in the project folder."
    ],
    "why": "Keeping something confidential means restricting disclosure; promising not to share without permission directly accepts the request."
  },
  {
    "form": 21,
    "pos": 4,
    "source": "Have you had a chance to test the new layout?",
    "answer": "Yes, it is easier to navigate on a smaller screen.",
    "distractors": [
      "The layout was revised last month.",
      "I received the link yesterday.",
      "The screen is six inches wide."
    ],
    "why": "Have you had a chance asks whether testing has occurred; the reply confirms it and reports a specific usability finding."
  },
  {
    "form": 21,
    "pos": 5,
    "source": "What's the procedure for reporting a fault?",
    "answer": "Fill in the maintenance form with a description of the problem.",
    "distractors": [
      "The fault occurred during the morning session.",
      "The maintenance office is downstairs.",
      "I recorded the equipment serial number."
    ],
    "why": "Procedure asks which steps to follow; completing the maintenance form with a description specifies how to report a fault."
  },
  {
    "form": 21,
    "pos": 6,
    "source": "Do you think we should seek another opinion?",
    "answer": "Yes, particularly because the two reports disagree.",
    "distractors": [
      "The reports were submitted on Friday.",
      "I read both reports yesterday.",
      "The second report is longer than the first."
    ],
    "why": "Seeking another opinion means consulting an additional source; disagreement between existing reports gives a reason to do so."
  },
  {
    "form": 21,
    "pos": 7,
    "source": "I'd prefer to discuss this in person.",
    "answer": "Certainly, let's arrange a time to meet.",
    "distractors": [
      "The discussion started at ten.",
      "I saved the notes from our call.",
      "The office has a conference room."
    ],
    "why": "In person means face to face rather than remotely; arranging a meeting accommodates the preference."
  },
  {
    "form": 21,
    "pos": 8,
    "source": "Can you give me a clearer indication of the timeline?",
    "answer": "We expect the first review to take about two weeks.",
    "distractors": [
      "The review team has four members.",
      "The plan was approved yesterday.",
      "The first report has six sections."
    ],
    "why": "A timeline asks for an expected sequence or duration; approximately two weeks gives a clearer time estimate for the first review."
  },
  {
    "form": 21,
    "pos": 9,
    "source": "I don't think the instructions cover this situation.",
    "answer": "Then let's ask the coordinator before proceeding.",
    "distractors": [
      "The instructions are in the handbook.",
      "I printed the latest version yesterday.",
      "The coordinator's office is on the first floor."
    ],
    "why": "The speaker has identified a gap in guidance; consulting the coordinator before acting avoids guessing at the correct procedure."
  },
  {
    "form": 21,
    "pos": 10,
    "source": "Could you check that the document is legible?",
    "answer": "Certainly, I'll open the scan at full size.",
    "distractors": [
      "The document was scanned yesterday.",
      "The scan is attached to the email.",
      "The original has three pages."
    ],
    "why": "Legible means easy to read; inspecting the scan at full size can reveal whether the text is readable."
  },
  {
    "form": 21,
    "pos": 11,
    "source": "How did you establish the priorities?",
    "answer": "I considered which tasks the others depend on.",
    "distractors": [
      "The priorities are listed in the plan.",
      "We completed the first task yesterday.",
      "The deadline is next month."
    ],
    "why": "How did you establish asks for the method used; considering task dependencies explains how priorities were set."
  },
  {
    "form": 21,
    "pos": 12,
    "source": "Would you be able to assist with the setup?",
    "answer": "Yes, I'll arrive early to help arrange the equipment.",
    "distractors": [
      "The equipment arrived this morning.",
      "The setup will take place in the main hall.",
      "I attended the previous session."
    ],
    "why": "Assist with setup is a request for practical help; agreeing to arrive early and arrange equipment accepts the task."
  },
  {
    "form": 21,
    "pos": 13,
    "source": "Is there scope for a smaller pilot?",
    "answer": "Yes, we could test the method with five participants first.",
    "distractors": [
      "The original pilot lasted two weeks.",
      "The participants were recruited last month.",
      "The full study is described in the proposal."
    ],
    "why": "Scope for a smaller pilot means room to reduce its scale; testing with five participants is a feasible suggestion."
  },
  {
    "form": 21,
    "pos": 14,
    "source": "Could you confirm receipt of my application?",
    "answer": "Yes, it arrived this morning and is awaiting review.",
    "distractors": [
      "The application deadline is next Tuesday.",
      "The review usually takes two weeks.",
      "The application form is available online."
    ],
    "why": "Confirm receipt asks whether a submission arrived; the reply confirms its arrival and states that review is pending."
  },
  {
    "form": 21,
    "pos": 15,
    "source": "What do you suggest we do about the remaining errors?",
    "answer": "Fix the ones affecting functionality, then review the rest.",
    "distractors": [
      "The errors are listed in the test report.",
      "I noticed the first error yesterday.",
      "The latest version is in the shared folder."
    ],
    "why": "The speaker asks for a repair strategy; fixing errors that impair functionality before reviewing the others gives a prioritised plan."
  },
  {
    "form": 21,
    "pos": 16,
    "source": "I'm glad you brought that to my attention.",
    "answer": "I thought it was important to clarify before we continued.",
    "distractors": [
      "The issue was raised at the last meeting.",
      "I recorded the changes in the notes.",
      "The discussion lasted thirty minutes."
    ],
    "why": "Bringing something to someone's attention means making them aware of it; explaining why it was worth clarifying acknowledges their appreciation."
  },
  {
    "form": 22,
    "pos": 0,
    "source": "Could you tell me whether the course has prerequisites?",
    "answer": "Yes, you need to have completed introductory statistics.",
    "distractors": [
      "The course starts in September.",
      "The statistics classroom is upstairs.",
      "The registration form has three pages."
    ],
    "why": "Prerequisites are conditions that must be met before enrolment; completing introductory statistics is the specified requirement."
  },
  {
    "form": 22,
    "pos": 1,
    "source": "What would you do differently next time?",
    "answer": "I'd test the equipment before inviting participants.",
    "distractors": [
      "The last session lasted two hours.",
      "The participants arrived at nine.",
      "I used the same equipment last time."
    ],
    "why": "What would you do differently asks for a future change in approach; testing equipment before inviting participants identifies one improvement."
  },
  {
    "form": 22,
    "pos": 2,
    "source": "Can you clarify the scope of this task?",
    "answer": "It covers the first stage only, not the final implementation.",
    "distractors": [
      "The task was assigned yesterday.",
      "The document is in the shared folder.",
      "The final report is due next month."
    ],
    "why": "Scope defines what is included and excluded; specifying the first stage only sets the boundaries of the task."
  },
  {
    "form": 22,
    "pos": 3,
    "source": "I think we're making an assumption here.",
    "answer": "You're right; let's check whether the evidence supports it.",
    "distractors": [
      "The assumption appears in the report.",
      "We collected the observations on Monday.",
      "I attended the discussion yesterday."
    ],
    "why": "The speaker points out an unverified assumption; examining supporting evidence is a way to test it rather than accept it automatically."
  },
  {
    "form": 22,
    "pos": 4,
    "source": "Would you be able to adapt this for beginners?",
    "answer": "Yes, I'll simplify the instructions and include an example.",
    "distractors": [
      "The beginners' class starts on Monday.",
      "I received the instructions yesterday.",
      "The example is on the last page."
    ],
    "why": "The speaker requests adaptation for less experienced users; simplifying instructions and adding an example addresses their needs."
  },
  {
    "form": 22,
    "pos": 5,
    "source": "How can we make the process more efficient?",
    "answer": "We could remove the duplicate data-entry step.",
    "distractors": [
      "The process was introduced last year.",
      "The data are saved in two folders.",
      "The report is due at the end of the month."
    ],
    "why": "Efficiency concerns achieving the result with less wasted effort; eliminating duplicate data entry reduces unnecessary work."
  },
  {
    "form": 22,
    "pos": 6,
    "source": "Are there any outstanding issues?",
    "answer": "Yes, we still need to resolve the login problem.",
    "distractors": [
      "The issues were discussed yesterday.",
      "The login form is on the homepage.",
      "I saved a copy of the test report."
    ],
    "why": "Outstanding issues are unresolved problems; the remaining login problem confirms that work is still needed."
  },
  {
    "form": 22,
    "pos": 7,
    "source": "Could you document the changes you've made?",
    "answer": "Of course, I'll update the revision log.",
    "distractors": [
      "The revision log contains five entries.",
      "The changes were made yesterday.",
      "I received the document on Monday."
    ],
    "why": "Documenting changes means making a record of what was altered; updating the revision log directly meets the request."
  },
  {
    "form": 22,
    "pos": 8,
    "source": "What is the basis for your recommendation?",
    "answer": "The results of the trial and the participants' feedback.",
    "distractors": [
      "The recommendation was sent by email.",
      "The trial lasted a week.",
      "The feedback is stored in the project folder."
    ],
    "why": "The basis for a recommendation is its supporting reason or evidence; trial results and feedback provide that support."
  },
  {
    "form": 22,
    "pos": 9,
    "source": "I don't think we've considered the users' perspective.",
    "answer": "Let's ask them to try the new design and describe their experience.",
    "distractors": [
      "The users registered last month.",
      "The design was updated yesterday.",
      "I reviewed the first prototype."
    ],
    "why": "The speaker notes missing user input; asking users to try the design and report their experience addresses that omission."
  },
  {
    "form": 22,
    "pos": 10,
    "source": "Would you be willing to test a second version?",
    "answer": "Yes, I'd like to compare it with the first.",
    "distractors": [
      "The second version has a different layout.",
      "The first version was published in June.",
      "I saved the test results yesterday."
    ],
    "why": "Willing to test asks for agreement to participate; the reply accepts and explains the value of comparison."
  },
  {
    "form": 22,
    "pos": 11,
    "source": "How does this fit into the overall plan?",
    "answer": "It completes the preparation needed for the next stage.",
    "distractors": [
      "The overall plan has four sections.",
      "The preparation started last week.",
      "The next stage is scheduled for June."
    ],
    "why": "The question asks how a task relates to the larger project; completing preparation for the next stage explains its function."
  },
  {
    "form": 22,
    "pos": 12,
    "source": "Could we establish a clear criterion for success?",
    "answer": "Yes, let's define what the finished result must demonstrate.",
    "distractors": [
      "The criteria were discussed last Tuesday.",
      "The result is shown in the final report.",
      "The project is due next month."
    ],
    "why": "A criterion for success specifies what counts as a successful outcome; defining what the result must demonstrate sets that standard."
  },
  {
    "form": 22,
    "pos": 13,
    "source": "Is there a reason we cannot proceed today?",
    "answer": "We're still waiting for permission to access the test environment.",
    "distractors": [
      "The test environment was set up last week.",
      "The permission form has two pages.",
      "The meeting is scheduled for this afternoon."
    ],
    "why": "The question asks what prevents immediate progress; waiting for access permission explains why work cannot proceed today."
  },
  {
    "form": 22,
    "pos": 14,
    "source": "Have you considered the possible side effects?",
    "answer": "Yes, the change may affect existing saved records.",
    "distractors": [
      "The change is listed in the revision log.",
      "The records were saved yesterday.",
      "I reviewed the updated form."
    ],
    "why": "Side effects are unintended consequences; the possible effect on saved records identifies a risk beyond the intended change."
  },
  {
    "form": 22,
    "pos": 15,
    "source": "I think we should retain the previous version.",
    "answer": "Agreed; it will give us a recovery option if the update fails.",
    "distractors": [
      "The previous version was published in May.",
      "I downloaded the update yesterday.",
      "The new version has several improvements."
    ],
    "why": "Retaining the previous version means keeping it available; recovery if the update fails gives a practical reason to do so."
  },
  {
    "form": 22,
    "pos": 16,
    "source": "Could you summarise the remaining work?",
    "answer": "We need to finish the content, run the tests and publish the update.",
    "distractors": [
      "The content is stored in the shared folder.",
      "The tests were run on Monday.",
      "The update was announced last week."
    ],
    "why": "Summarising remaining work requires a concise list of outstanding tasks; content completion, testing and publication provide that list."
  },
  {
    "form": 23,
    "pos": 0,
    "source": "Could you check whether everyone has received the update?",
    "answer": "Yes, I'll confirm with the group and resend it if necessary.",
    "distractors": [
      "The update was announced yesterday.",
      "The group has six members.",
      "I saved a copy of the message."
    ],
    "why": "The speaker asks for confirmation that the message reached everyone; contacting the group and resending if necessary fulfils that request."
  },
  {
    "form": 23,
    "pos": 1,
    "source": "What needs to happen before we can release it?",
    "answer": "We need to finish the regression tests and resolve any major defects.",
    "distractors": [
      "The release was originally planned for Friday.",
      "The test report has six sections.",
      "The current version is on the server."
    ],
    "why": "Before we can release asks for remaining prerequisites; completing tests and fixing major defects states what is still required."
  },
  {
    "form": 23,
    "pos": 2,
    "source": "Would you be able to reproduce the problem?",
    "answer": "Yes, it occurs when I reload the page during an unfinished task.",
    "distractors": [
      "The page was redesigned last month.",
      "The unfinished task is in the history.",
      "I received the error report yesterday."
    ],
    "why": "Reproducing a problem means making it occur again; reloading the page during an unfinished task specifies the triggering scenario."
  },
  {
    "form": 23,
    "pos": 3,
    "source": "How do we know the recording was saved correctly?",
    "answer": "We can reopen it in a new session and play it back.",
    "distractors": [
      "The recording lasts thirty seconds.",
      "The audio file is in the recordings folder.",
      "The microphone was connected before the test."
    ],
    "why": "The question asks how to verify successful saving; reopening and playing the recording in a new session tests persistence and usability."
  },
  {
    "form": 23,
    "pos": 4,
    "source": "Do you think this is enough evidence?",
    "answer": "It confirms one scenario, but we should test the other account too.",
    "distractors": [
      "The evidence was collected on Tuesday.",
      "The account was created last month.",
      "I read the test report yesterday."
    ],
    "why": "Enough evidence asks whether the available checks justify a conclusion; one scenario is insufficient to establish behaviour across accounts."
  },
  {
    "form": 23,
    "pos": 5,
    "source": "Could you tell me what remains unresolved?",
    "answer": "The connection works locally, but remote synchronisation still needs checking.",
    "distractors": [
      "The connection was configured last week.",
      "The test report is in the shared folder.",
      "The local server starts automatically."
    ],
    "why": "What remains unresolved asks for outstanding problems; remote synchronisation is identified as the unverified component."
  },
  {
    "form": 23,
    "pos": 6,
    "source": "What should we do if a test fails?",
    "answer": "Identify the cause, correct it and rerun the affected checks.",
    "distractors": [
      "The test was added last month.",
      "The error message is in the log.",
      "The checks take several minutes."
    ],
    "why": "The question seeks a procedure after failure; diagnosing, correcting and rerunning the affected checks provides a sequence."
  },
  {
    "form": 23,
    "pos": 7,
    "source": "I think the result should be labelled more clearly.",
    "answer": "Agreed; it is a practice result, not an official score.",
    "distractors": [
      "The result appears on the final screen.",
      "The official exam takes longer.",
      "I saved the practice report yesterday."
    ],
    "why": "The speaker wants a clearer distinction; explicitly labelling a practice result as unofficial avoids misleading users."
  },
  {
    "form": 23,
    "pos": 8,
    "source": "Can we confirm the data stay separate?",
    "answer": "We should check that one account cannot access the other's records.",
    "distractors": [
      "The records are stored in the database.",
      "Each account has a profile page.",
      "The test accounts were created yesterday."
    ],
    "why": "Data separation must be verified by checking that one account cannot access another's records, not by merely observing separate profile pages."
  },
  {
    "form": 23,
    "pos": 9,
    "source": "Would you mind checking the published version as well?",
    "answer": "Of course, I'll verify it rather than assume the deployment succeeded.",
    "distractors": [
      "The published site has a new homepage.",
      "The deployment started at noon.",
      "I downloaded the source archive yesterday."
    ],
    "why": "The request is to verify the deployed version as well as local work; explicitly checking it answers that request."
  },
  {
    "form": 23,
    "pos": 10,
    "source": "What is your assessment of the current state?",
    "answer": "Most features work, but the unresolved tests prevent a final release claim.",
    "distractors": [
      "The current version was built yesterday.",
      "The release notes have four sections.",
      "We tested the login page on Monday."
    ],
    "why": "An assessment calls for a judgment of readiness; distinguishing working features from unresolved checks provides a qualified evaluation."
  },
  {
    "form": 23,
    "pos": 11,
    "source": "Could you distinguish what was tested from what was inferred?",
    "answer": "Certainly, I'll list the observed results separately from assumptions.",
    "distractors": [
      "The test report was written yesterday.",
      "The assumptions are listed in the appendix.",
      "I saved the observations in a table."
    ],
    "why": "Distinguishing tested facts from inferences requires separating direct observations from assumptions; the reply promises that distinction."
  },
  {
    "form": 23,
    "pos": 12,
    "source": "Have we checked the recovery procedure?",
    "answer": "Not yet; let's verify that a previous version can be restored.",
    "distractors": [
      "The recovery file is in the archive.",
      "The previous version is dated Monday.",
      "I read the recovery instructions yesterday."
    ],
    "why": "Have we checked asks whether verification is complete; not yet followed by a restoration test identifies the outstanding action."
  },
  {
    "form": 23,
    "pos": 13,
    "source": "What would make this ready for users?",
    "answer": "Complete the required features and verify realistic user journeys.",
    "distractors": [
      "The users registered last month.",
      "The project was started in October.",
      "The required features are listed in the plan."
    ],
    "why": "Readiness asks for conditions needed before use; completing requirements and testing realistic journeys specifies those conditions."
  },
  {
    "form": 23,
    "pos": 14,
    "source": "Could you avoid exposing sensitive information in the report?",
    "answer": "Certainly, I'll report the outcome without including credentials.",
    "distractors": [
      "The report contains five sections.",
      "The credentials were created last week.",
      "I saved the test log in the folder."
    ],
    "why": "The request is to protect sensitive information in reporting; omitting credentials while describing the outcome respects it."
  },
  {
    "form": 23,
    "pos": 15,
    "source": "How should we deal with a check we cannot perform?",
    "answer": "Record the reason and avoid marking it as passed.",
    "distractors": [
      "The check appears on the test list.",
      "The report will be ready on Friday.",
      "I ran the other checks yesterday."
    ],
    "why": "An unperformable check has no verified result; recording the blocker without marking it as passed preserves accurate reporting."
  },
  {
    "form": 23,
    "pos": 16,
    "source": "Are you happy to proceed with the release?",
    "answer": "Only once the required checks have been completed successfully.",
    "distractors": [
      "The release notes have been drafted.",
      "The new version is on the test server.",
      "The team met about the release yesterday."
    ],
    "why": "Happy to proceed asks for consent to release; only after required checks pass makes that consent explicitly conditional."
  }
];
for(const card of reviewedResponsesPackage24){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.answer!==card.answer||old.type!=="Listen and Choose a Response")throw Error("Response review source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}


// Package 24: conversation questions, forms 1–6. Preserve spoken material and key positions.
const listeningPracticeFormsResponse24Only=JSON.parse(JSON.stringify(listeningPracticeForms));
const reviewedConversationsPackage24=[
  {
    "form": 0,
    "pos": 17,
    "source": "Maya: Hi, I reserved a study room for our group tomorrow, but the confirmation says the room is only available for thirty minutes.\nClerk: That's the default booking length. How many people are in your group?\nMaya: Four. We need about two hours to practise our presentation.\nClerk: The smaller rooms can be extended if nobody has booked the next slot. Room eight is free for the whole afternoon, though it doesn't have a projector.\nMaya: That's fine. We can bring a laptop. Could you transfer the booking to room eight?\nClerk: Certainly. I'll send an updated confirmation.",
    "ask": "Why does Maya speak to the clerk?",
    "answer": "Her current reservation is too short.",
    "distractors": [
      "She needs a projector for the rehearsal.",
      "She wants to add another person to the group.",
      "She has not received a booking confirmation."
    ],
    "why": "Maya already has a confirmation, but its thirty-minute slot is insufficient for the two-hour rehearsal. The lack of a projector concerns the alternative room, not her initial problem."
  },
  {
    "form": 0,
    "pos": 18,
    "source": "Maya: Hi, I reserved a study room for our group tomorrow, but the confirmation says the room is only available for thirty minutes.\nClerk: That's the default booking length. How many people are in your group?\nMaya: Four. We need about two hours to practise our presentation.\nClerk: The smaller rooms can be extended if nobody has booked the next slot. Room eight is free for the whole afternoon, though it doesn't have a projector.\nMaya: That's fine. We can bring a laptop. Could you transfer the booking to room eight?\nClerk: Certainly. I'll send an updated confirmation.",
    "ask": "What limitation does room eight have?",
    "answer": "It has no projector.",
    "distractors": [
      "It is only available for thirty minutes.",
      "It is reserved for individual study.",
      "It is too small for Maya's group."
    ],
    "why": "The clerk offers room eight for the entire afternoon but warns that it has no projector. Maya can work around this by bringing a laptop."
  },
  {
    "form": 0,
    "pos": 19,
    "source": "Student: Professor, we collected responses for our project, but almost everyone who answered was from the same department.\nProfessor: Then you should be careful about saying the results represent the entire college. How did you recruit people?\nStudent: We shared the survey in our department's group chat.\nProfessor: Try posting it through the student association, which reaches several departments. Keep a record of where responses come from.\nStudent: Should we delete the first responses?\nProfessor: No. Include them, but describe the recruitment method and report the limitation in your paper.",
    "ask": "What problem does the student identify?",
    "answer": "The respondents mainly come from one department.",
    "distractors": [
      "Most respondents did not finish the survey.",
      "The survey was distributed before the questions were finalised.",
      "The student cannot identify how people were recruited."
    ],
    "why": "The student reports that almost all respondents belong to the same department. Recruitment through that department's chat explains the narrow sample."
  },
  {
    "form": 0,
    "pos": 20,
    "source": "Student: Professor, we collected responses for our project, but almost everyone who answered was from the same department.\nProfessor: Then you should be careful about saying the results represent the entire college. How did you recruit people?\nStudent: We shared the survey in our department's group chat.\nProfessor: Try posting it through the student association, which reaches several departments. Keep a record of where responses come from.\nStudent: Should we delete the first responses?\nProfessor: No. Include them, but describe the recruitment method and report the limitation in your paper.",
    "ask": "Why does the professor mention the student association?",
    "answer": "It can help reach a broader group.",
    "distractors": [
      "It can help the student revise the survey questions.",
      "It can confirm the identities of the first respondents.",
      "It can decide which responses should be excluded."
    ],
    "why": "The professor recommends the association because it reaches several departments, giving the survey a wider recruitment channel. The existing responses should be retained, not deleted."
  },
  {
    "form": 0,
    "pos": 21,
    "source": "Jon: I came to pick up a camera for the documentary workshop. I booked one for the weekend.\nAssistant: I see your reservation. Have you completed the equipment induction?\nJon: I did the online safety module yesterday.\nAssistant: That covers general rules, but you also need a brief in-person demonstration. We have one at eleven today. It lasts fifteen minutes.\nJon: I have class until eleven twenty. Is there another option?\nAssistant: There's a demonstration at two. I'll hold your camera until then.\nJon: Great. I'll come back after lunch.",
    "ask": "Why can't Jon collect the camera immediately?",
    "answer": "He has not completed the in-person demonstration.",
    "distractors": [
      "He has not completed the online safety module.",
      "His reservation starts at eleven o'clock.",
      "The camera needs to be inspected before use."
    ],
    "why": "Jon has finished the general online module, but a separate in-person equipment demonstration is required before collection."
  },
  {
    "form": 0,
    "pos": 22,
    "source": "Jon: I came to pick up a camera for the documentary workshop. I booked one for the weekend.\nAssistant: I see your reservation. Have you completed the equipment induction?\nJon: I did the online safety module yesterday.\nAssistant: That covers general rules, but you also need a brief in-person demonstration. We have one at eleven today. It lasts fifteen minutes.\nJon: I have class until eleven twenty. Is there another option?\nAssistant: There's a demonstration at two. I'll hold your camera until then.\nJon: Great. I'll come back after lunch.",
    "ask": "Why does Jon reject the eleven o'clock session?",
    "answer": "He has a class at that time.",
    "distractors": [
      "He needs more time to complete the online module.",
      "He has reserved the camera for two o'clock.",
      "He wants to attend a longer demonstration."
    ],
    "why": "Jon says his class continues until eleven twenty, so he cannot attend the fifteen-minute demonstration beginning at eleven. The two o'clock session solves this conflict."
  },
  {
    "form": 0,
    "pos": 23,
    "source": "Leah: Are you still coming to the language exchange on Wednesday?\nMateo: I want to, but I'm worried my English isn't good enough for the discussion group.\nLeah: The first thirty minutes are organised in pairs. The host gives you question cards, so you don't have to invent a topic.\nMateo: That sounds manageable. What happens afterwards?\nLeah: There's an informal group conversation, but you can stay with a partner if you prefer.\nMateo: In that case, I'll join the paired session and decide later whether to stay.",
    "ask": "Why is Mateo hesitant about attending?",
    "answer": "He doubts his ability to participate in English.",
    "distractors": [
      "He prefers an individual language lesson.",
      "He has not chosen a discussion topic.",
      "He thinks the event requires everyone to stay for both parts."
    ],
    "why": "Mateo explicitly worries that his English is not good enough for the group discussion. Learning about the supported paired activity makes him more comfortable attending."
  },
  {
    "form": 0,
    "pos": 24,
    "source": "Leah: Are you still coming to the language exchange on Wednesday?\nMateo: I want to, but I'm worried my English isn't good enough for the discussion group.\nLeah: The first thirty minutes are organised in pairs. The host gives you question cards, so you don't have to invent a topic.\nMateo: That sounds manageable. What happens afterwards?\nLeah: There's an informal group conversation, but you can stay with a partner if you prefer.\nMateo: In that case, I'll join the paired session and decide later whether to stay.",
    "ask": "How do question cards help participants?",
    "answer": "They provide topics for the paired conversation.",
    "distractors": [
      "They indicate when participants should change partners.",
      "They explain the rules of the later group session.",
      "They let the host select participants by proficiency."
    ],
    "why": "Leah says that the cards supply questions so participants do not have to invent topics during the paired conversation."
  },
  {
    "form": 0,
    "pos": 25,
    "source": "Student: I printed my conference badge, but it shows the name of my previous department.\nAssistant: Your registration was created before you transferred. I can update the record and print a replacement badge now.\nStudent: Thank you. I need it before the opening session.",
    "ask": "Why does the student need help?",
    "answer": "The badge shows an outdated department.",
    "distractors": [
      "The badge has been issued for the wrong conference.",
      "The student wants to change the opening session registration.",
      "The student's name is missing from the badge."
    ],
    "why": "The student already printed a badge, but it contains the former department. The assistant explains that the record predates the transfer."
  },
  {
    "form": 0,
    "pos": 26,
    "source": "Student: I printed my conference badge, but it shows the name of my previous department.\nAssistant: Your registration was created before you transferred. I can update the record and print a replacement badge now.\nStudent: Thank you. I need it before the opening session.",
    "ask": "What will the assistant do?",
    "answer": "Update the record and print a replacement.",
    "distractors": [
      "Print another badge using the original registration details.",
      "Ask the student to request an update from the former department.",
      "Reserve a place in a later opening session."
    ],
    "why": "The assistant offers to correct the registration record and immediately print a replacement badge, allowing the student to attend the opening session."
  },
  {
    "form": 1,
    "pos": 17,
    "source": "Student: I need a copy of my enrollment certificate, but the online system says it is unavailable.\nAdministrator: We are updating the records this week. I can print a temporary certificate today, though the official digital copy won't be available until Monday.\nStudent: A printed one will do for my visa appointment. Thanks.",
    "ask": "Why is the digital certificate unavailable?",
    "answer": "Records are being updated.",
    "distractors": [
      "The official copy is waiting for the student's approval.",
      "The request must be made again on Monday.",
      "The system has no record of the certificate request."
    ],
    "why": "The administrator says the records are being updated this week. Monday is the expected availability date, not an instruction to submit a new request."
  },
  {
    "form": 1,
    "pos": 18,
    "source": "Student: I need a copy of my enrollment certificate, but the online system says it is unavailable.\nAdministrator: We are updating the records this week. I can print a temporary certificate today, though the official digital copy won't be available until Monday.\nStudent: A printed one will do for my visa appointment. Thanks.",
    "ask": "What will the student obtain today?",
    "answer": "A temporary printed certificate.",
    "distractors": [
      "A confirmation of the Monday release date instead of a certificate.",
      "A printed version of the official digital certificate.",
      "A certificate showing a revised enrolment status."
    ],
    "why": "The administrator offers a temporary printed certificate today; the official digital copy will only be available on Monday. The temporary version meets the student's immediate need."
  },
  {
    "form": 1,
    "pos": 19,
    "source": "A: Have you finished the introduction to our podcast?\nB: Almost. I recorded it twice, but there is a constant hum in the background.\nA: The microphone was next to the computer fan. Try the smaller studio upstairs; it has quieter equipment.\nB: I'll reserve it for tomorrow.",
    "ask": "What is wrong with the recording?",
    "answer": "Background noise is audible.",
    "distractors": [
      "The introduction was recorded in the wrong order.",
      "The microphone cuts out during the speaker's pauses.",
      "The second recording contains only part of the introduction."
    ],
    "why": "B describes a constant hum; A connects it to the computer fan beside the microphone. The issue is unwanted background noise rather than missing speech."
  },
  {
    "form": 1,
    "pos": 20,
    "source": "A: Have you finished the introduction to our podcast?\nB: Almost. I recorded it twice, but there is a constant hum in the background.\nA: The microphone was next to the computer fan. Try the smaller studio upstairs; it has quieter equipment.\nB: I'll reserve it for tomorrow.",
    "ask": "What does A suggest?",
    "answer": "Use another recording room.",
    "distractors": [
      "Repeat the recording in the same room with the computer switched off.",
      "Move the microphone farther away from the speaker.",
      "Edit the hum out of the existing recordings."
    ],
    "why": "A explicitly recommends the smaller upstairs studio because its equipment is quieter. B plans to reserve that room for the next day."
  },
  {
    "form": 1,
    "pos": 21,
    "source": "Student: I ordered the recommended textbook, but the supplier says it will arrive in three weeks.\nTutor: You only need chapters two and three for the next seminar. I have put those chapters on reserve in the library. You can read them there until your copy arrives.\nStudent: That's a relief.",
    "ask": "Why does the student speak to the tutor?",
    "answer": "The textbook delivery is delayed.",
    "distractors": [
      "The next seminar requires chapters not in the recommended edition.",
      "The supplier sent the wrong textbook.",
      "The student cannot borrow the book for the required period."
    ],
    "why": "The student says the supplier will deliver the textbook in three weeks. The tutor provides interim access to the relevant chapters before that delivery."
  },
  {
    "form": 1,
    "pos": 22,
    "source": "Student: I ordered the recommended textbook, but the supplier says it will arrive in three weeks.\nTutor: You only need chapters two and three for the next seminar. I have put those chapters on reserve in the library. You can read them there until your copy arrives.\nStudent: That's a relief.",
    "ask": "How can the student prepare now?",
    "answer": "Read the reserved chapters.",
    "distractors": [
      "Request the chapters directly from the supplier.",
      "Use a summary of the chapters during the seminar.",
      "Wait for the next seminar after the book arrives."
    ],
    "why": "The tutor has put chapters two and three on reserve at the library. Reading them there lets the student prepare without waiting for the purchased textbook."
  },
  {
    "form": 1,
    "pos": 23,
    "source": "A: Did you book the sports hall for our training?\nB: I tried, but the website only allows members to book seven days in advance. Our session is ten days away.\nA: Then set a reminder for Thursday. The hall usually fills up quickly.\nB: I'll do that.",
    "ask": "What prevents B from booking now?",
    "answer": "The date is outside the booking window.",
    "distractors": [
      "The booking requires a separate training membership.",
      "The website has no record of the group's usual session.",
      "The sports hall has not released any dates for the month."
    ],
    "why": "The booking system opens seven days in advance, but the desired session is ten days away. The problem is timing, not a confirmed lack of available slots."
  },
  {
    "form": 1,
    "pos": 24,
    "source": "A: Did you book the sports hall for our training?\nB: I tried, but the website only allows members to book seven days in advance. Our session is ten days away.\nA: Then set a reminder for Thursday. The hall usually fills up quickly.\nB: I'll do that.",
    "ask": "What will B probably do?",
    "answer": "Try again on Thursday.",
    "distractors": [
      "Ask staff to make an exception to the seven-day rule.",
      "Book the same time for a week earlier.",
      "Wait until the day of the training session."
    ],
    "why": "A recommends setting a reminder for Thursday because the hall fills quickly, and B agrees to do so. This indicates another booking attempt then."
  },
  {
    "form": 1,
    "pos": 25,
    "source": "Student: I'm returning this tripod. One of the clips became loose while I was using it.\nAssistant: Thanks for telling me. I'll mark it for inspection. You won't be charged unless the damage was caused by misuse.\nStudent: It was loose when I first unfolded it. Shall I write that down?\nAssistant: Yes, please.",
    "ask": "Why will the assistant mark the tripod?",
    "answer": "It needs inspection.",
    "distractors": [
      "It needs to be checked for late return.",
      "It will be prepared for another booking immediately.",
      "It needs a new equipment induction label."
    ],
    "why": "The loose clip is a reported defect. The assistant marks the tripod for inspection and explains that any charge depends on whether misuse caused the damage."
  },
  {
    "form": 1,
    "pos": 26,
    "source": "Student: I'm returning this tripod. One of the clips became loose while I was using it.\nAssistant: Thanks for telling me. I'll mark it for inspection. You won't be charged unless the damage was caused by misuse.\nStudent: It was loose when I first unfolded it. Shall I write that down?\nAssistant: Yes, please.",
    "ask": "What is the student asked to do?",
    "answer": "Describe when the problem appeared.",
    "distractors": [
      "Explain how long the tripod was borrowed.",
      "Report the clip's current position in a photograph.",
      "Confirm that the tripod was damaged during transport."
    ],
    "why": "The student says the clip was already loose when first unfolded and offers to record that fact. The assistant accepts, so the onset of the defect is the requested information."
  },
  {
    "form": 2,
    "pos": 17,
    "source": "Student: I'd like to join the photography course, but I've never used a manual camera.\nInstructor: That's all right. The first two sessions cover the basic controls. You can borrow a camera from us, but you must reserve it before class.\nStudent: Perfect. I'll make a reservation today.",
    "ask": "What is the student's concern?",
    "answer": "Lack of experience with a manual camera.",
    "distractors": [
      "Uncertainty about reserving a camera for every session.",
      "Concern that the first two sessions use digital editing tools.",
      "Difficulty choosing between the course's two levels."
    ],
    "why": "The student says they have never used a manual camera. The instructor reassures them that the opening sessions teach basic controls."
  },
  {
    "form": 2,
    "pos": 18,
    "source": "Student: I'd like to join the photography course, but I've never used a manual camera.\nInstructor: That's all right. The first two sessions cover the basic controls. You can borrow a camera from us, but you must reserve it before class.\nStudent: Perfect. I'll make a reservation today.",
    "ask": "What must the student do before class?",
    "answer": "Reserve a camera.",
    "distractors": [
      "Attend the first two sessions before borrowing equipment.",
      "Demonstrate the camera controls to the instructor.",
      "Reserve a place in the advanced photography group."
    ],
    "why": "The instructor permits borrowing a camera but specifies that it must be reserved before class. The student agrees to arrange the reservation today."
  },
  {
    "form": 2,
    "pos": 19,
    "source": "A: We have twenty people registered for the discussion, but only twelve chairs.\nB: The room across the corridor has spare chairs. I'll ask its supervisor before moving them.\nA: Good. Please leave enough space near the entrance for anyone who uses a wheelchair.",
    "ask": "What problem do the speakers face?",
    "answer": "There are too few chairs.",
    "distractors": [
      "The registered participants cannot use the assigned room.",
      "The discussion requires a supervisor who is unavailable.",
      "The spare chairs have already been reserved for another event."
    ],
    "why": "There are twenty registered participants but only twelve chairs. The mismatch creates a seating shortage, which B proposes solving with spare chairs."
  },
  {
    "form": 2,
    "pos": 20,
    "source": "A: We have twenty people registered for the discussion, but only twelve chairs.\nB: The room across the corridor has spare chairs. I'll ask its supervisor before moving them.\nA: Good. Please leave enough space near the entrance for anyone who uses a wheelchair.",
    "ask": "What does A ask B to consider?",
    "answer": "Keeping the entrance accessible.",
    "distractors": [
      "Keeping the extra chairs close to the entrance.",
      "Leaving the original twelve chairs in the other room.",
      "Asking participants who need assistance to arrive earlier."
    ],
    "why": "A asks B to leave sufficient space near the entrance for wheelchair users, meaning the seating arrangement must preserve access."
  },
  {
    "form": 2,
    "pos": 21,
    "source": "Student: I submitted my essay last night, but the system shows the wrong filename.\nTutor: The upload history records the file size and submission time. Send me the correct filename and a screenshot of the confirmation. I'll check whether it is the right document.\nStudent: I'll email those now.",
    "ask": "Why is the student worried?",
    "answer": "The submission displays an unexpected filename.",
    "distractors": [
      "The confirmation displays an unexpected submission time.",
      "The system reports a missing file instead of an upload.",
      "The file size shown in the history is incorrect."
    ],
    "why": "The student says the system displays the wrong filename. The tutor suggests checking the upload history to determine whether the document itself is correct."
  },
  {
    "form": 2,
    "pos": 22,
    "source": "Student: I submitted my essay last night, but the system shows the wrong filename.\nTutor: The upload history records the file size and submission time. Send me the correct filename and a screenshot of the confirmation. I'll check whether it is the right document.\nStudent: I'll email those now.",
    "ask": "What does the tutor request?",
    "answer": "Information identifying the upload.",
    "distractors": [
      "A complete new submission through the system.",
      "A screenshot of the essay's first page only.",
      "A list of the files submitted by other students."
    ],
    "why": "The tutor requests the correct filename and a screenshot of the confirmation, which together help identify and check the existing upload."
  },
  {
    "form": 2,
    "pos": 23,
    "source": "Visitor: Is the museum café open during the renovation?\nEmployee: The main café is closed, but there's a temporary kiosk in the courtyard. It serves drinks and sandwiches, not hot meals.\nVisitor: That's fine. We just need something light before the tour.",
    "ask": "What is the visitor trying to find out?",
    "answer": "Whether refreshments are available.",
    "distractors": [
      "Whether the café renovation is complete.",
      "Whether the tour includes a meal.",
      "Whether visitors may eat inside the exhibition rooms."
    ],
    "why": "The visitor asks if the museum café is open. The employee explains the alternative refreshments available from a courtyard kiosk."
  },
  {
    "form": 2,
    "pos": 24,
    "source": "Visitor: Is the museum café open during the renovation?\nEmployee: The main café is closed, but there's a temporary kiosk in the courtyard. It serves drinks and sandwiches, not hot meals.\nVisitor: That's fine. We just need something light before the tour.",
    "ask": "What can the visitor purchase?",
    "answer": "A sandwich at the courtyard kiosk.",
    "distractors": [
      "A hot lunch in the renovated main café.",
      "A cooked meal at the courtyard kiosk.",
      "A sandwich inside the closed main café."
    ],
    "why": "The temporary courtyard kiosk offers drinks and sandwiches but no hot meals. The visitor only needs a light refreshment before the tour."
  },
  {
    "form": 2,
    "pos": 25,
    "source": "A: I thought we agreed to use the blue design for the poster.\nB: The printer said its contrast is too low for the small lettering. I made a lighter version, but we haven't chosen it yet.\nA: Let's print a small sample before we decide.",
    "ask": "Why did B revise the design?",
    "answer": "The lettering may be difficult to read.",
    "distractors": [
      "The printer cannot reproduce the blue colour.",
      "The poster needs more information in the small lettering.",
      "The original design uses the wrong paper size."
    ],
    "why": "The printer identifies low contrast for the small lettering. B creates a lighter version to improve readability rather than to address paper size or content."
  },
  {
    "form": 2,
    "pos": 26,
    "source": "A: I thought we agreed to use the blue design for the poster.\nB: The printer said its contrast is too low for the small lettering. I made a lighter version, but we haven't chosen it yet.\nA: Let's print a small sample before we decide.",
    "ask": "What do they decide to do?",
    "answer": "Test a printed sample.",
    "distractors": [
      "Approve the lighter design immediately.",
      "Ask the printer to choose the final design.",
      "Increase the text size without testing either design."
    ],
    "why": "A proposes printing a small sample before making the decision. A test print will allow the speakers to evaluate readability rather than select a design immediately."
  },
  {
    "form": 3,
    "pos": 17,
    "source": "Student: My project partner has moved to another seminar group, but our report is due next week.\nTutor: You can continue working together if your schedules permit. Just submit one report and list both groups on the cover.\nStudent: Good. We've already divided the research.",
    "ask": "What change concerns the student?",
    "answer": "The partner has joined another group.",
    "distractors": [
      "The two partners have been assigned different research topics.",
      "Their report deadline has been changed.",
      "The partner has not completed the assigned research."
    ],
    "why": "The partner transferred to another seminar group while the joint report is still due. The tutor confirms that they can continue collaborating."
  },
  {
    "form": 3,
    "pos": 18,
    "source": "Student: My project partner has moved to another seminar group, but our report is due next week.\nTutor: You can continue working together if your schedules permit. Just submit one report and list both groups on the cover.\nStudent: Good. We've already divided the research.",
    "ask": "What should appear on the report cover?",
    "answer": "Both seminar groups.",
    "distractors": [
      "The name of the original seminar group only.",
      "A separate report title for each partner.",
      "The dates on which both partners conducted research."
    ],
    "why": "The tutor explicitly says to submit one report and list both seminar groups on its cover, even though the partners now attend different sessions."
  },
  {
    "form": 3,
    "pos": 19,
    "source": "Customer: I booked a bicycle for Saturday morning, but the forecast is terrible.\nAssistant: You can move the booking without charge if you do so before Friday noon. Sunday afternoon is still available.\nCustomer: That works. I'll change it online tonight.",
    "ask": "Why does the customer want to change the booking?",
    "answer": "Bad weather is expected.",
    "distractors": [
      "The customer cannot collect the bicycle on Saturday morning.",
      "Sunday's booking is cheaper than Saturday's.",
      "The customer needs a different bicycle for the same day."
    ],
    "why": "The customer mentions a terrible forecast for Saturday. The change to Sunday is motivated by expected bad weather rather than a different bicycle or price."
  },
  {
    "form": 3,
    "pos": 20,
    "source": "Customer: I booked a bicycle for Saturday morning, but the forecast is terrible.\nAssistant: You can move the booking without charge if you do so before Friday noon. Sunday afternoon is still available.\nCustomer: That works. I'll change it online tonight.",
    "ask": "What condition allows a free change?",
    "answer": "Make it before Friday noon.",
    "distractors": [
      "Make it through the online system regardless of the time.",
      "Change to an afternoon rather than a morning slot.",
      "Wait until the shop confirms the Saturday weather."
    ],
    "why": "The assistant specifies that changes are free only before Friday noon. The customer intends to change the booking online that evening, ahead of the cutoff."
  },
  {
    "form": 3,
    "pos": 21,
    "source": "A: The figures on slide six look different from those in our report.\nB: That's because I used the older spreadsheet by mistake. I'll replace the chart with the final version.\nA: Please check the source label too; we don't want anyone using outdated data.",
    "ask": "What caused the discrepancy?",
    "answer": "An outdated spreadsheet was used.",
    "distractors": [
      "The final report uses the older spreadsheet.",
      "The chart displays a different measurement unit.",
      "The source label refers to a different presentation."
    ],
    "why": "B admits using the old spreadsheet on slide six. Replacing the chart with the final version addresses the discrepancy between slide and report."
  },
  {
    "form": 3,
    "pos": 22,
    "source": "A: The figures on slide six look different from those in our report.\nB: That's because I used the older spreadsheet by mistake. I'll replace the chart with the final version.\nA: Please check the source label too; we don't want anyone using outdated data.",
    "ask": "What else should B check?",
    "answer": "The chart's source label.",
    "distractors": [
      "The calculation used to produce every report figure.",
      "The page number where the final chart will appear.",
      "The spreadsheet's file name in the shared folder."
    ],
    "why": "A specifically asks B to check the source label as well as replacing the chart, to avoid encouraging use of outdated data."
  },
  {
    "form": 3,
    "pos": 23,
    "source": "Student: I need to print a booklet with pages in a particular order.\nAssistant: The printer has a booklet setting that arranges the pages automatically. But you need to select double-sided printing first.\nStudent: Could you show me where that option is?",
    "ask": "What is the student trying to produce?",
    "answer": "A correctly arranged booklet.",
    "distractors": [
      "A set of individual copies for different readers.",
      "A booklet with the pages printed in their original file order only.",
      "A document enlarged to fit a larger paper size."
    ],
    "why": "The student needs pages in a particular order for a booklet. The printer's booklet setting automatically arranges them in the required layout."
  },
  {
    "form": 3,
    "pos": 24,
    "source": "Student: I need to print a booklet with pages in a particular order.\nAssistant: The printer has a booklet setting that arranges the pages automatically. But you need to select double-sided printing first.\nStudent: Could you show me where that option is?",
    "ask": "Which option must be selected first?",
    "answer": "Double-sided printing.",
    "distractors": [
      "The booklet arrangement setting before all other options.",
      "A setting that prints pages in reverse order.",
      "A manual page-order option in the document."
    ],
    "why": "The assistant says double-sided printing must be selected first, before using the printer's automatic booklet arrangement."
  },
  {
    "form": 3,
    "pos": 25,
    "source": "Resident: The kitchen tap keeps dripping even when I turn it firmly.\nCaretaker: It sounds like the washer may need replacing. I can come tomorrow morning, but someone must let me into the apartment.\nResident: I'll be at home until eleven.",
    "ask": "What problem is reported?",
    "answer": "A leaking tap.",
    "distractors": [
      "A tap that cannot be turned at all.",
      "A kitchen tap that has stopped supplying water.",
      "A leak from the pipe underneath the sink."
    ],
    "why": "The resident describes water continuing to drip from the tap despite turning it firmly. The caretaker suggests that the washer may need replacement."
  },
  {
    "form": 3,
    "pos": 26,
    "source": "Resident: The kitchen tap keeps dripping even when I turn it firmly.\nCaretaker: It sounds like the washer may need replacing. I can come tomorrow morning, but someone must let me into the apartment.\nResident: I'll be at home until eleven.",
    "ask": "Why does the caretaker mention access?",
    "answer": "Someone needs to admit them to the apartment.",
    "distractors": [
      "The caretaker needs the resident to collect the spare part first.",
      "The apartment must be left unlocked for the entire day.",
      "The repair requires an appointment at the caretaker's office."
    ],
    "why": "The caretaker can come tomorrow morning but needs someone to let them in. The resident confirms availability until eleven."
  },
  {
    "form": 4,
    "pos": 17,
    "source": "Student: I signed up for the afternoon speaking assessment, but my practical exam has just been moved to the same time.\nTeacher: There is one space in the morning session. I'll transfer you if you can arrive by nine fifteen.\nStudent: That's possible. I'll take the earlier bus.",
    "ask": "Why does the student need to change sessions?",
    "answer": "Another examination now conflicts with it.",
    "distractors": [
      "The student has been assigned to the wrong speaking level.",
      "The morning assessment has been moved to the afternoon.",
      "The student needs more time to prepare for the speaking assessment."
    ],
    "why": "The practical examination has been moved to the same time as the scheduled speaking assessment. This conflict prompts the request to transfer to the morning session."
  },
  {
    "form": 4,
    "pos": 18,
    "source": "Student: I signed up for the afternoon speaking assessment, but my practical exam has just been moved to the same time.\nTeacher: There is one space in the morning session. I'll transfer you if you can arrive by nine fifteen.\nStudent: That's possible. I'll take the earlier bus.",
    "ask": "What condition must the student meet?",
    "answer": "Arrive by nine fifteen.",
    "distractors": [
      "Contact the practical examiner to cancel the other test.",
      "Arrive before the start of the original afternoon session.",
      "Wait for a confirmation that another morning place has opened."
    ],
    "why": "The teacher can transfer the student into the one available morning space if the student arrives by nine fifteen. The student plans to take an earlier bus to meet that condition."
  },
  {
    "form": 4,
    "pos": 19,
    "source": "A: I noticed the shared folder contains three copies of the final report.\nB: I uploaded a backup before making corrections. The file marked revised is the one we should submit.\nA: Let's move the older versions into a separate archive folder so nobody selects the wrong file.",
    "ask": "What caused the multiple copies?",
    "answer": "A backup was saved before revisions.",
    "distractors": [
      "Each speaker uploaded a final version independently.",
      "The original file was automatically duplicated during submission.",
      "The file marked revised was copied into multiple folders by mistake."
    ],
    "why": "B deliberately uploaded a backup before editing. The older copy therefore reflects a backup stage rather than another separate final submission."
  },
  {
    "form": 4,
    "pos": 20,
    "source": "A: I noticed the shared folder contains three copies of the final report.\nB: I uploaded a backup before making corrections. The file marked revised is the one we should submit.\nA: Let's move the older versions into a separate archive folder so nobody selects the wrong file.",
    "ask": "What do the speakers plan to do?",
    "answer": "Separate older versions from the final file.",
    "distractors": [
      "Rename all three copies as final versions.",
      "Replace the archive with the file marked revised.",
      "Send the previous versions to the tutor for approval."
    ],
    "why": "A proposes moving the older copies into a separate archive folder so nobody selects the wrong version. The revised file remains the one for submission."
  },
  {
    "form": 4,
    "pos": 21,
    "source": "Customer: The headphones I bought yesterday work on my computer but not on my phone.\nAssistant: Your phone doesn't have the same socket. We have an adapter, but first check whether it supports your particular model.\nCustomer: I'll show you the model number.",
    "ask": "Why might the headphones not work with the phone?",
    "answer": "The connection type is different.",
    "distractors": [
      "The headphones are only designed to operate with computers.",
      "The adapter has already been tested and found faulty.",
      "The phone's audio settings need to match those of the computer."
    ],
    "why": "The assistant explains that the phone has a different socket. An appropriate adapter may solve the compatibility problem, but it must suit the particular model."
  },
  {
    "form": 4,
    "pos": 22,
    "source": "Customer: The headphones I bought yesterday work on my computer but not on my phone.\nAssistant: Your phone doesn't have the same socket. We have an adapter, but first check whether it supports your particular model.\nCustomer: I'll show you the model number.",
    "ask": "What will the customer provide?",
    "answer": "The phone's model number.",
    "distractors": [
      "The model number of the computer used for testing.",
      "The order number from the headphone purchase.",
      "The manufacturer's instructions for the headphones."
    ],
    "why": "The assistant needs to check whether the adapter supports the particular phone model; the customer offers to show that model number."
  },
  {
    "form": 4,
    "pos": 23,
    "source": "Student: I want to use a historical photograph in my presentation, but I can't find the photographer's name.\nLibrarian: Look at the catalogue record rather than the image itself. If the creator is unknown, cite the archive and its reference number. Don't invent a name.\nStudent: I'll check that record.",
    "ask": "Where should the student look for the name?",
    "answer": "In the catalogue record.",
    "distractors": [
      "The identification details printed on the image itself.",
      "A list of photographers in the presentation notes.",
      "The image's original location in the exhibition."
    ],
    "why": "The librarian explicitly recommends consulting the catalogue record rather than the photograph itself to find the creator's information."
  },
  {
    "form": 4,
    "pos": 24,
    "source": "Student: I want to use a historical photograph in my presentation, but I can't find the photographer's name.\nLibrarian: Look at the catalogue record rather than the image itself. If the creator is unknown, cite the archive and its reference number. Don't invent a name.\nStudent: I'll check that record.",
    "ask": "What should the student do if the name remains unknown?",
    "answer": "Cite the archive and reference number.",
    "distractors": [
      "Cite the catalogue without the individual item's reference number.",
      "Attribute the image to the organisation that requested the presentation.",
      "Use the name of the person who added the image to the catalogue."
    ],
    "why": "If no creator is known, the librarian says to cite the archive and its reference number. This preserves a traceable source without inventing authorship."
  },
  {
    "form": 4,
    "pos": 25,
    "source": "A: Our hiking group was supposed to meet at the northern car park, but the access road has flooded.\nB: The eastern entrance is open. It adds about fifteen minutes to the walk, but everyone can reach it by bus.\nA: I'll send a new meeting point to the group.",
    "ask": "Why must the group change its meeting point?",
    "answer": "The road to the original location is flooded.",
    "distractors": [
      "The original entrance has no bus service for the group.",
      "The walking route from the original entrance is fifteen minutes longer.",
      "The group has been asked to avoid the northern car park during an event."
    ],
    "why": "A explains that the access road to the northern car park has flooded. The eastern entrance is open, so the group changes its meeting point."
  },
  {
    "form": 4,
    "pos": 26,
    "source": "A: Our hiking group was supposed to meet at the northern car park, but the access road has flooded.\nB: The eastern entrance is open. It adds about fifteen minutes to the walk, but everyone can reach it by bus.\nA: I'll send a new meeting point to the group.",
    "ask": "What is an advantage of the eastern entrance?",
    "answer": "It is accessible by public transport.",
    "distractors": [
      "It is fifteen minutes closer to the group by foot.",
      "It is served by a private shuttle arranged by the organisers.",
      "It is the original starting point of the planned walk."
    ],
    "why": "B says everyone can reach the eastern entrance by bus. Its drawback is the additional fifteen minutes of walking, not a shorter route."
  },
  {
    "form": 5,
    "pos": 17,
    "source": "Student: I've been assigned a research topic that overlaps with a project I completed last semester.\nSupervisor: You can build on your earlier work, but this report must investigate a new question. Send me a revised proposal showing what you intend to add.\nStudent: I'll focus on a different group of participants.",
    "ask": "What concern does the student have?",
    "answer": "The new topic overlaps earlier work.",
    "distractors": [
      "The new topic requires evidence that cannot be collected.",
      "The new project must be finished before the semester begins.",
      "The student is unsure which supervisor is responsible for the topic."
    ],
    "why": "The student notices that the assigned topic overlaps a previous project. The supervisor permits building on it only if the new report investigates a different question."
  },
  {
    "form": 5,
    "pos": 18,
    "source": "Student: I've been assigned a research topic that overlaps with a project I completed last semester.\nSupervisor: You can build on your earlier work, but this report must investigate a new question. Send me a revised proposal showing what you intend to add.\nStudent: I'll focus on a different group of participants.",
    "ask": "What does the supervisor request?",
    "answer": "A proposal explaining the new contribution.",
    "distractors": [
      "A report containing only the results from last semester.",
      "A proposal that removes every reference to earlier research.",
      "A list of alternative topics without a proposed research question."
    ],
    "why": "The supervisor requests a revised proposal showing the new contribution. The student plans to investigate a different participant group."
  },
  {
    "form": 5,
    "pos": 19,
    "source": "A: The volunteer rota shows me working at the information desk and the equipment table at the same time.\nB: That's a copying error. You are assigned to the information desk until noon, and then you can help with equipment.\nA: I'll make sure the other volunteer knows.",
    "ask": "What is wrong with the rota?",
    "answer": "It assigns two duties at once.",
    "distractors": [
      "One volunteer is assigned to a desk that has been removed.",
      "The rota gives different start times for the same duty.",
      "The equipment duty has been assigned to no one."
    ],
    "why": "A finds that the rota assigns both the information desk and the equipment table at the same time. B identifies this as a copying error."
  },
  {
    "form": 5,
    "pos": 20,
    "source": "A: The volunteer rota shows me working at the information desk and the equipment table at the same time.\nB: That's a copying error. You are assigned to the information desk until noon, and then you can help with equipment.\nA: I'll make sure the other volunteer knows.",
    "ask": "What should A do before noon?",
    "answer": "Work at the information desk.",
    "distractors": [
      "Help at both desks until the afternoon changeover.",
      "Work at the equipment table until the information desk opens.",
      "Ask the other volunteer to cover the information desk for the morning."
    ],
    "why": "B clarifies that A should work at the information desk until noon, then help with equipment. The sequence replaces the overlapping assignments."
  },
  {
    "form": 5,
    "pos": 21,
    "source": "Student: The online map says my seminar is in building D, but my confirmation says building B.\nAdministrator: Building D is the old location. The department moved last week, so follow the confirmation. We'll update the map this afternoon.\nStudent: Thanks. I would have gone to the wrong place.",
    "ask": "Which location is correct?",
    "answer": "Building B.",
    "distractors": [
      "Building B until noon, then building D.",
      "Building D until the map is updated.",
      "The location that appeared on the map before the move."
    ],
    "why": "The administrator identifies building D as the former location and tells the student to follow the confirmation, which lists building B."
  },
  {
    "form": 5,
    "pos": 22,
    "source": "Student: The online map says my seminar is in building D, but my confirmation says building B.\nAdministrator: Building D is the old location. The department moved last week, so follow the confirmation. We'll update the map this afternoon.\nStudent: Thanks. I would have gone to the wrong place.",
    "ask": "What needs updating?",
    "answer": "The online map.",
    "distractors": [
      "The confirmation sent to the student.",
      "The department's relocation schedule.",
      "The signs for the seminar in building B."
    ],
    "why": "The confirmation already identifies the correct location. The map still shows the old building and is scheduled to be updated that afternoon."
  },
  {
    "form": 5,
    "pos": 23,
    "source": "A: I can't hear the audio in the interview clip you shared.\nB: Strange, it plays on my computer. I exported the video with two audio channels; perhaps your player is using the empty one.\nA: Could you export a version with only the recorded channel?\nB: I'll do that now.",
    "ask": "What problem does A report?",
    "answer": "No audible sound in the clip.",
    "distractors": [
      "The recording plays with sound in only certain sections.",
      "The clip contains a different interview than expected.",
      "The sound is audible but the speaker's words are unclear."
    ],
    "why": "A says they cannot hear the audio at all, while B can play it locally. B suspects that A's player may be using the empty audio channel."
  },
  {
    "form": 5,
    "pos": 24,
    "source": "A: I can't hear the audio in the interview clip you shared.\nB: Strange, it plays on my computer. I exported the video with two audio channels; perhaps your player is using the empty one.\nA: Could you export a version with only the recorded channel?\nB: I'll do that now.",
    "ask": "What does A request?",
    "answer": "An export using the channel with sound.",
    "distractors": [
      "An export containing both channels at higher volume.",
      "A copy of the interview in a different video resolution.",
      "A separate file containing the unused audio channel."
    ],
    "why": "A asks for a new export using only the channel that contains the recording. B agrees, addressing the possible channel selection issue."
  },
  {
    "form": 5,
    "pos": 25,
    "source": "Student: I'd like to join the field trip, but I have a part-time shift that ends at eight.\nCoordinator: The bus leaves at seven thirty. You can meet us at the site, provided you arrive before the safety briefing at ten.\nStudent: I'll arrange a train and check the walking route from the station.",
    "ask": "Why cannot the student take the group bus?",
    "answer": "A work shift ends after departure.",
    "distractors": [
      "The bus leaves before the student's work shift begins.",
      "The group bus does not stop at the student's workplace.",
      "The student must attend the safety briefing before boarding the bus."
    ],
    "why": "The student works until eight, but the group bus leaves at seven thirty. The timing makes the bus impossible to catch after work."
  },
  {
    "form": 5,
    "pos": 26,
    "source": "Student: I'd like to join the field trip, but I have a part-time shift that ends at eight.\nCoordinator: The bus leaves at seven thirty. You can meet us at the site, provided you arrive before the safety briefing at ten.\nStudent: I'll arrange a train and check the walking route from the station.",
    "ask": "When must the student reach the site?",
    "answer": "Before the ten o'clock briefing.",
    "distractors": [
      "At the station by eight o'clock.",
      "At the bus departure point before seven thirty.",
      "Any time after the group finishes the safety briefing."
    ],
    "why": "The coordinator permits independent travel only if the student reaches the site before the ten o'clock safety briefing. The student plans a train journey and checks the walking route."
  }
];
for(const card of reviewedConversationsPackage24){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.ask!==card.ask||old.answer!==card.answer||old.type!=="Listen to a Conversation")throw Error("Conversation review source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}

// Preserve package 24 before revising remaining conversations.
const listeningPracticeFormsResponse24=JSON.parse(JSON.stringify(listeningPracticeForms));
const reviewedConversationsPackage25=[
  {
    "form": 6,
    "pos": 17,
    "source": "Student: My practice interview is booked for a marketing position, but I've decided to apply for an engineering placement.\nAdviser: Send the new advertisement tonight and I'll adapt our questions.\nStudent: Great, the appointment time is still suitable.",
    "ask": "Why does the student contact the adviser?",
    "answer": "The intended job has changed.",
    "distractors": [
      "The student needs a later appointment.",
      "The original advertisement has been withdrawn.",
      "The adviser suggested applying for two placements."
    ],
    "why": "The student is now targeting engineering rather than marketing and needs the practice interview to reflect that change."
  },
  {
    "form": 6,
    "pos": 18,
    "source": "Student: My practice interview is booked for a marketing position, but I've decided to apply for an engineering placement.\nAdviser: Send the new advertisement tonight and I'll adapt our questions.\nStudent: Great, the appointment time is still suitable.",
    "ask": "What will the adviser modify?",
    "answer": "The practice questions.",
    "distractors": [
      "The scheduled interview time.",
      "The engineering application itself.",
      "The list of available placements."
    ],
    "why": "The adviser asks for the new advertisement so that the interview questions can be tailored to the engineering role; the appointment time stays the same."
  },
  {
    "form": 6,
    "pos": 19,
    "source": "A: The thermometer readings seem inconsistent.\nB: I noticed we placed one sensor beside a sunny window and the other in shade. Let's move both to the same location for comparison.\nA: Good idea, then we can repeat the trial.",
    "ask": "What may explain the inconsistency?",
    "answer": "The sensors were in different conditions.",
    "distractors": [
      "One sensor was recording at a later time.",
      "The sensors had been set to different temperature scales.",
      "The readings were taken after the sensors had been moved."
    ],
    "why": "B identifies the sunny window and the shaded location as different exposure conditions, which may account for the difference between readings."
  },
  {
    "form": 6,
    "pos": 20,
    "source": "A: The thermometer readings seem inconsistent.\nB: I noticed we placed one sensor beside a sunny window and the other in shade. Let's move both to the same location for comparison.\nA: Good idea, then we can repeat the trial.",
    "ask": "What will they do next?",
    "answer": "Test the sensors in the same place.",
    "distractors": [
      "Move only the sensor in the shade.",
      "Compare each sensor with an earlier reading.",
      "Record readings at the window and in the shade again."
    ],
    "why": "They decide to place both sensors together and repeat the trial to remove the difference in exposure before comparing them."
  },
  {
    "form": 6,
    "pos": 21,
    "source": "Student: I lost my campus card, but I need to borrow a book today.\nLibrarian: Show another photo ID and I can access your record. Report the missing card to security so nobody else can use it.\nStudent: I'll do both.",
    "ask": "How can the student borrow a book?",
    "answer": "Show alternative photographic identification.",
    "distractors": [
      "Present the security report instead of ID.",
      "Ask security to issue a temporary borrowing pass.",
      "Have the librarian look up the record without any ID."
    ],
    "why": "The librarian can retrieve the student's account if the student presents another form of photo identification, despite the missing campus card."
  },
  {
    "form": 6,
    "pos": 22,
    "source": "Student: I lost my campus card, but I need to borrow a book today.\nLibrarian: Show another photo ID and I can access your record. Report the missing card to security so nobody else can use it.\nStudent: I'll do both.",
    "ask": "Why contact security?",
    "answer": "To prevent misuse of the lost card.",
    "distractors": [
      "To arrange a replacement book loan.",
      "To obtain permission to use another photo ID.",
      "To confirm the student's library membership."
    ],
    "why": "The librarian asks the student to report the missing card so it cannot be used by another person; borrowing is handled separately by the librarian."
  },
  {
    "form": 6,
    "pos": 23,
    "source": "A: Our presentation is fourteen minutes and the limit is ten.\nB: The background section takes five minutes. We could summarise it in two, then cut one example from the conclusion.\nA: Let's practise the revised version.",
    "ask": "What is the problem?",
    "answer": "The presentation exceeds the time limit.",
    "distractors": [
      "The background section needs more detail.",
      "The presentation slot has been moved.",
      "The conclusion contains fewer examples than required."
    ],
    "why": "Their talk lasts fourteen minutes although they have only ten, so the existing presentation must be shortened."
  },
  {
    "form": 6,
    "pos": 24,
    "source": "A: Our presentation is fourteen minutes and the limit is ten.\nB: The background section takes five minutes. We could summarise it in two, then cut one example from the conclusion.\nA: Let's practise the revised version.",
    "ask": "Which part will be shortened most?",
    "answer": "The background section.",
    "distractors": [
      "The conclusion.",
      "The examples in the main section.",
      "The transition into the background."
    ],
    "why": "B proposes reducing the five-minute background to two minutes and removing just one concluding example, so the larger planned cut is in the background."
  },
  {
    "form": 6,
    "pos": 25,
    "source": "Customer: I ordered a desk with drawers, but the delivered model has shelves instead.\nEmployee: The order number matches the drawer model. I'll arrange an exchange. Please keep the packaging so the driver can collect it safely.\nCustomer: That's fine.",
    "ask": "What mistake occurred?",
    "answer": "The wrong desk model arrived.",
    "distractors": [
      "The drawer model was ordered but not yet dispatched.",
      "The desk arrived with a missing shelf.",
      "The order record specifies a different model from the customer's request."
    ],
    "why": "The employee confirms the order number belongs to the drawer model, but the desk delivered has shelves, so the mistake occurred in fulfillment."
  },
  {
    "form": 6,
    "pos": 26,
    "source": "Customer: I ordered a desk with drawers, but the delivered model has shelves instead.\nEmployee: The order number matches the drawer model. I'll arrange an exchange. Please keep the packaging so the driver can collect it safely.\nCustomer: That's fine.",
    "ask": "What should the customer keep?",
    "answer": "The packaging.",
    "distractors": [
      "The assembly instructions.",
      "The desk's removable shelves.",
      "The order confirmation for the driver."
    ],
    "why": "The employee specifically asks the customer to retain the packaging so the driver can collect the wrong desk safely during the exchange."
  },
  {
    "form": 7,
    "pos": 17,
    "source": "Student: The online exercise says my answer is incorrect, but the textbook gives the same result.\nTutor: The system expects the answer rounded to two decimal places. Try entering three point one four rather than the longer value.\nStudent: I see; the method was correct.",
    "ask": "Why was the answer rejected?",
    "answer": "It was not rounded as required.",
    "distractors": [
      "The system expects more decimal places.",
      "The textbook uses a different formula.",
      "The result was entered as a fraction instead of a decimal."
    ],
    "why": "The tutor confirms that the exercise requires two decimal places. The longer numerical answer is rejected because of precision, not the calculation method."
  },
  {
    "form": 7,
    "pos": 18,
    "source": "Student: The online exercise says my answer is incorrect, but the textbook gives the same result.\nTutor: The system expects the answer rounded to two decimal places. Try entering three point one four rather than the longer value.\nStudent: I see; the method was correct.",
    "ask": "What should the student change?",
    "answer": "The numerical format.",
    "distractors": [
      "The calculation procedure.",
      "The target value in the textbook.",
      "The unit of measurement."
    ],
    "why": "Entering 3.14 rather than the longer value changes the presentation of the answer to meet the required precision."
  },
  {
    "form": 7,
    "pos": 19,
    "source": "A: The guests arrive in forty minutes, but the projector won't connect to my laptop.\nB: We can use the room's desktop computer. Send me the slides and I'll test them there.\nA: I'll also bring a PDF copy in case the formatting changes.",
    "ask": "What is the immediate difficulty?",
    "answer": "The laptop cannot connect to the projector.",
    "distractors": [
      "The room computer cannot open the slides.",
      "The guest arrival time has changed.",
      "The projector displays the slides with altered formatting."
    ],
    "why": "A reports the laptop cannot connect to the projector. The desktop is a workaround, and the PDF addresses a separate potential formatting problem."
  },
  {
    "form": 7,
    "pos": 20,
    "source": "A: The guests arrive in forty minutes, but the projector won't connect to my laptop.\nB: We can use the room's desktop computer. Send me the slides and I'll test them there.\nA: I'll also bring a PDF copy in case the formatting changes.",
    "ask": "Why bring a PDF?",
    "answer": "To have a backup if formatting changes.",
    "distractors": [
      "To check the projector's connection settings.",
      "To send an editable version to B.",
      "To have a version suitable for updating slides at the last minute."
    ],
    "why": "A explicitly wants a PDF as a fallback if the slide formatting changes on the alternative computer, not because the content needs editing."
  },
  {
    "form": 7,
    "pos": 21,
    "source": "Student: I volunteered to help with the festival, but I'm only free on Sunday.\nOrganiser: Most setup happens Saturday, but we need people to clear the hall on Sunday afternoon. Would that work?\nStudent: Yes, I can stay until five.",
    "ask": "Which task is available on Sunday?",
    "answer": "Clearing the hall.",
    "distractors": [
      "Preparing the hall before the opening.",
      "Welcoming visitors at the entrance.",
      "Helping the Saturday setup team."
    ],
    "why": "The organiser explains that most setup is on Saturday and offers the Sunday afternoon hall clearance instead."
  },
  {
    "form": 7,
    "pos": 22,
    "source": "Student: I volunteered to help with the festival, but I'm only free on Sunday.\nOrganiser: Most setup happens Saturday, but we need people to clear the hall on Sunday afternoon. Would that work?\nStudent: Yes, I can stay until five.",
    "ask": "What restriction does the student have?",
    "answer": "Availability ends at five.",
    "distractors": [
      "The student can only work on Saturday morning.",
      "The student must leave before the hall clearance begins.",
      "The student is available for the entire Sunday evening."
    ],
    "why": "The student agrees to Sunday clearance but can remain only until five, establishing the end of their availability."
  },
  {
    "form": 7,
    "pos": 23,
    "source": "A: I copied the figures from the graph into our table.\nB: Did you notice the vertical scale is in thousands? The table header says individual units.\nA: Good catch. I'll multiply the values and add the correct label.",
    "ask": "What error did B notice?",
    "answer": "The units in the table do not match the graph.",
    "distractors": [
      "The graph's vertical scale was copied into the table header.",
      "The figures were rounded to the nearest thousand.",
      "The table combines figures from two different graphs."
    ],
    "why": "The graph expresses values in thousands while the table labels them as individual units. The numbers therefore need conversion and the units need clarification."
  },
  {
    "form": 7,
    "pos": 24,
    "source": "A: I copied the figures from the graph into our table.\nB: Did you notice the vertical scale is in thousands? The table header says individual units.\nA: Good catch. I'll multiply the values and add the correct label.",
    "ask": "What will A change?",
    "answer": "The values and unit label.",
    "distractors": [
      "The graph's scale without changing the table.",
      "The table heading without adjusting the values.",
      "The table's row order and rounding method."
    ],
    "why": "A plans to multiply the copied numbers and correct the label, addressing both the numerical conversion and the description of units."
  },
  {
    "form": 7,
    "pos": 25,
    "source": "Student: Can I collect my certificate on behalf of my classmate?\nAdministrator: Only if she sends written authorisation and you show your identification. Otherwise she must collect it herself.\nStudent: I'll ask her to email you before I return.",
    "ask": "What is required to collect another person's certificate?",
    "answer": "Written permission and identification.",
    "distractors": [
      "A certificate number and a copy of the classmate's ID.",
      "The classmate's spoken permission and the original application.",
      "Written permission without identification from the collector."
    ],
    "why": "The administrator specifies two conditions for collection on behalf of someone else: written authorization from the classmate and identification from the collector."
  },
  {
    "form": 7,
    "pos": 26,
    "source": "Student: Can I collect my certificate on behalf of my classmate?\nAdministrator: Only if she sends written authorisation and you show your identification. Otherwise she must collect it herself.\nStudent: I'll ask her to email you before I return.",
    "ask": "What will the student do first?",
    "answer": "Ask the classmate to send permission.",
    "distractors": [
      "Show the administrator the classmate's certificate number.",
      "Ask the administrator to mail both certificates.",
      "Return with identification before contacting the classmate."
    ],
    "why": "The student says they will ask the classmate to email the administrator before returning, so arranging permission comes first."
  },
  {
    "form": 8,
    "pos": 17,
    "source": "Student: I registered for a ceramics class, but the confirmation shows a different level.\nCoordinator: The beginner class was full when you applied. I can put you on its waiting list, or move you to next month's beginner group now.\nStudent: I'll take the confirmed place next month.",
    "ask": "What is the difficulty?",
    "answer": "The student's current booking is at the wrong level.",
    "distractors": [
      "The preferred class has moved to another room.",
      "The confirmation has not been sent.",
      "The beginner class begins earlier than expected."
    ],
    "why": "The student registered for ceramics and received confirmation at another level because the beginner class was full when the application arrived."
  },
  {
    "form": 8,
    "pos": 18,
    "source": "Student: I registered for a ceramics class, but the confirmation shows a different level.\nCoordinator: The beginner class was full when you applied. I can put you on its waiting list, or move you to next month's beginner group now.\nStudent: I'll take the confirmed place next month.",
    "ask": "What option does the student select?",
    "answer": "A beginner place next month.",
    "distractors": [
      "A place in the present class until next month.",
      "A waiting-list place for the current beginner class.",
      "A confirmed place in a different level next month."
    ],
    "why": "The coordinator offers a waiting list or a confirmed beginner place next month. The student explicitly chooses the latter rather than waiting."
  },
  {
    "form": 8,
    "pos": 19,
    "source": "A: The online meeting recording ends before the final decision.\nB: My connection dropped, but I took notes. We agreed to keep the current design and test a second version next week.\nA: Could you add that decision to the shared minutes?",
    "ask": "What is missing from the recording?",
    "answer": "The final decision.",
    "distractors": [
      "The details of the earlier design discussion.",
      "The reason the connection dropped.",
      "The date when the meeting began."
    ],
    "why": "A notes that the recording stops before the last decision. B's notes supply the agreement that was omitted from the recording."
  },
  {
    "form": 8,
    "pos": 20,
    "source": "A: The online meeting recording ends before the final decision.\nB: My connection dropped, but I took notes. We agreed to keep the current design and test a second version next week.\nA: Could you add that decision to the shared minutes?",
    "ask": "What does A request?",
    "answer": "Add the decision to the written minutes.",
    "distractors": [
      "Attach the recording to the minutes.",
      "Arrange a new vote on the existing design.",
      "Add a summary of the technical connection problem."
    ],
    "why": "A wants the agreement to retain the current design and test another version recorded in the shared written minutes, rather than reopening the decision."
  },
  {
    "form": 8,
    "pos": 21,
    "source": "Visitor: I'm looking for the exhibition on local architecture.\nGuide: That exhibition ended yesterday. The permanent collection upstairs has a section on historic buildings, and the catalogue from the temporary show is still available.\nVisitor: I'll look upstairs first.",
    "ask": "What has happened to the temporary exhibition?",
    "answer": "It has ended.",
    "distractors": [
      "It is temporarily closed for the day.",
      "It has become part of the permanent collection.",
      "It is being prepared for reopening tomorrow."
    ],
    "why": "The guide says the temporary exhibition ended yesterday, so it is no longer available as a live exhibition."
  },
  {
    "form": 8,
    "pos": 22,
    "source": "Visitor: I'm looking for the exhibition on local architecture.\nGuide: That exhibition ended yesterday. The permanent collection upstairs has a section on historic buildings, and the catalogue from the temporary show is still available.\nVisitor: I'll look upstairs first.",
    "ask": "What alternative does the guide offer?",
    "answer": "A permanent collection section and catalogue.",
    "distractors": [
      "A guided visit to the temporary show's storage area.",
      "A catalogue of unrelated exhibits and a tour downstairs.",
      "A new temporary exhibition on modern architecture."
    ],
    "why": "The guide offers the historic-buildings section of the permanent collection upstairs and the catalogue from the completed temporary show."
  },
  {
    "form": 8,
    "pos": 23,
    "source": "Student: I don't understand why my practical mark is lower than my report mark.\nInstructor: Your measurements were accurate, but you omitted two safety checks. The practical assessment includes the procedure as well as the outcome.\nStudent: I'll practise the checklist before the next session.",
    "ask": "Why was the practical mark lower?",
    "answer": "Some safety checks were omitted.",
    "distractors": [
      "The report did not explain how the measurements were taken.",
      "The student used the wrong measuring instrument.",
      "Some of the recorded values were inaccurate."
    ],
    "why": "The instructor explicitly acknowledges the accuracy of the measurements but deducts marks for two omitted safety checks in the practical procedure."
  },
  {
    "form": 8,
    "pos": 24,
    "source": "Student: I don't understand why my practical mark is lower than my report mark.\nInstructor: Your measurements were accurate, but you omitted two safety checks. The practical assessment includes the procedure as well as the outcome.\nStudent: I'll practise the checklist before the next session.",
    "ask": "What does the assessment include?",
    "answer": "Both procedure and outcome.",
    "distractors": [
      "The accuracy of the outcome without considering the procedure.",
      "The written report and attendance at the next session.",
      "The safety checklist without considering the result."
    ],
    "why": "The instructor explains that the practical assessment evaluates how the work is performed as well as the result; accurate measurements alone are insufficient."
  },
  {
    "form": 8,
    "pos": 25,
    "source": "A: The rain has damaged several labels on our outdoor display.\nB: I saved the original files. We can print them again and put them in waterproof sleeves instead of attaching bare paper.\nA: Let's do that before the next visitor group arrives.",
    "ask": "What was damaged?",
    "answer": "The outdoor labels.",
    "distractors": [
      "The display's supporting frame.",
      "The protective sleeves already fitted to the display.",
      "The printed visitor handouts kept indoors."
    ],
    "why": "A says rain has damaged several outdoor labels. The original digital files survive and can be used to replace them."
  },
  {
    "form": 8,
    "pos": 26,
    "source": "A: The rain has damaged several labels on our outdoor display.\nB: I saved the original files. We can print them again and put them in waterproof sleeves instead of attaching bare paper.\nA: Let's do that before the next visitor group arrives.",
    "ask": "What improvement do they plan?",
    "answer": "Protect replacement labels in waterproof sleeves.",
    "distractors": [
      "Laminate the original labels without reprinting.",
      "Print replacements and attach them directly to the display again.",
      "Keep the replacement labels indoors for visitors to collect."
    ],
    "why": "They plan to reprint the labels using the saved files and protect them with waterproof sleeves, unlike the bare paper used before."
  },
  {
    "form": 9,
    "pos": 17,
    "source": "Student: The language placement results put me in the intermediate group, but I struggled with the first class.\nTeacher: Attend one more session, then we can discuss moving you. The lower group uses a different timetable, so check that first.\nStudent: I'll do that.",
    "ask": "Why is the student concerned?",
    "answer": "The class may be too difficult.",
    "distractors": [
      "The student expected a more challenging group.",
      "The placement result was sent to the wrong class.",
      "The intermediate group meets at an inconvenient time."
    ],
    "why": "The first intermediate lesson was difficult for the student, so they question whether the level assigned by the placement test suits them."
  },
  {
    "form": 9,
    "pos": 18,
    "source": "Student: The language placement results put me in the intermediate group, but I struggled with the first class.\nTeacher: Attend one more session, then we can discuss moving you. The lower group uses a different timetable, so check that first.\nStudent: I'll do that.",
    "ask": "What should the student check?",
    "answer": "The lower group's schedule.",
    "distractors": [
      "The timetable of the present intermediate group.",
      "The date of the next placement test.",
      "The transfer deadline before attending another class."
    ],
    "why": "The teacher suggests trying one more session and checking the lower group's different timetable before discussing a possible transfer."
  },
  {
    "form": 9,
    "pos": 19,
    "source": "A: The prototype works, but the switch is difficult to reach when the cover is attached.\nB: We could move it to the side. That would avoid opening the cover every time.\nA: Let's check whether the wiring is long enough.",
    "ask": "What problem is identified?",
    "answer": "The switch is hard to access.",
    "distractors": [
      "The switch cannot control the prototype's power.",
      "The cover interferes with the internal wiring.",
      "The side panel is difficult to attach."
    ],
    "why": "A says the prototype works, but reaching the switch requires opening the cover. The proposed relocation would make the control accessible."
  },
  {
    "form": 9,
    "pos": 20,
    "source": "A: The prototype works, but the switch is difficult to reach when the cover is attached.\nB: We could move it to the side. That would avoid opening the cover every time.\nA: Let's check whether the wiring is long enough.",
    "ask": "What should they check before moving the switch?",
    "answer": "Whether the wires are long enough.",
    "distractors": [
      "Whether the new switch has the correct voltage rating.",
      "Whether the cover can be replaced without moving the switch.",
      "Whether there is room for a second power supply."
    ],
    "why": "A specifically proposes checking whether the existing wiring can reach the new switch position before relocating it."
  },
  {
    "form": 9,
    "pos": 21,
    "source": "Student: The book on the reading list is an older edition. I have the new one.\nTutor: Most chapters are unchanged, but the chapter on statistics was reorganised. Compare the section headings rather than relying on page numbers.\nStudent: That makes sense.",
    "ask": "What difference is mentioned?",
    "answer": "One chapter has been reorganised.",
    "distractors": [
      "The new edition uses different statistics throughout.",
      "The reading list has been updated to the newer edition.",
      "Several chapters have been removed from the book."
    ],
    "why": "The tutor says most chapters are unchanged, but the statistics chapter has been reorganized, which makes the old page numbers unreliable there."
  },
  {
    "form": 9,
    "pos": 22,
    "source": "Student: The book on the reading list is an older edition. I have the new one.\nTutor: Most chapters are unchanged, but the chapter on statistics was reorganised. Compare the section headings rather than relying on page numbers.\nStudent: That makes sense.",
    "ask": "How should the student find the assigned material?",
    "answer": "Use section headings.",
    "distractors": [
      "Follow the chapter numbers without checking headings.",
      "Use the page references from the older edition.",
      "Ask for a different book on statistics."
    ],
    "why": "The tutor recommends matching the section headings between editions because page numbers may no longer correspond after the reorganization."
  },
  {
    "form": 9,
    "pos": 23,
    "source": "A: Our club's room is available, but another event finishes there just five minutes before ours starts.\nB: We could prepare the materials in the corridor and carry them in once the room is cleared.\nA: I'll ask two volunteers to arrive early.",
    "ask": "Why is preparation time limited?",
    "answer": "A previous event ends shortly before theirs.",
    "distractors": [
      "The club has booked a shorter session than planned.",
      "The room must be prepared before the previous event starts.",
      "The materials will not arrive until after the event begins."
    ],
    "why": "The preceding event ends only five minutes before theirs, leaving little time to prepare inside the room."
  },
  {
    "form": 9,
    "pos": 24,
    "source": "A: Our club's room is available, but another event finishes there just five minutes before ours starts.\nB: We could prepare the materials in the corridor and carry them in once the room is cleared.\nA: I'll ask two volunteers to arrive early.",
    "ask": "What do they plan to prepare outside?",
    "answer": "The materials for their event.",
    "distractors": [
      "The registration desk for the earlier event.",
      "The chairs and equipment already installed inside the room.",
      "The volunteers' arrival schedule."
    ],
    "why": "B suggests preparing their event materials in the corridor and carrying them in as soon as the preceding event clears the room."
  },
  {
    "form": 9,
    "pos": 25,
    "source": "Student: I'd like to attend the advanced drawing class, although I've never taken the introductory course.\nInstructor: You can show me a portfolio instead. If it demonstrates the necessary skills, I'll approve your registration.\nStudent: I'll bring examples on Monday.",
    "ask": "What alternative is offered?",
    "answer": "A portfolio review.",
    "distractors": [
      "An interview about the introductory course.",
      "A trial lesson before registering for the introductory course.",
      "A reference from an earlier drawing instructor."
    ],
    "why": "The instructor offers a portfolio as evidence of the prerequisite skills, rather than requiring completion of the introductory course."
  },
  {
    "form": 9,
    "pos": 26,
    "source": "Student: I'd like to attend the advanced drawing class, although I've never taken the introductory course.\nInstructor: You can show me a portfolio instead. If it demonstrates the necessary skills, I'll approve your registration.\nStudent: I'll bring examples on Monday.",
    "ask": "What will the student do on Monday?",
    "answer": "Bring examples of previous work.",
    "distractors": [
      "Attend the introductory class to demonstrate his skills.",
      "Submit the advanced class registration without review.",
      "Bring the course syllabus for approval."
    ],
    "why": "The student agrees to bring samples of previous work on Monday so the instructor can assess whether the required drawing skills are present."
  },
  {
    "form": 10,
    "pos": 17,
    "source": "Student: I sent my reference request two weeks ago, but the teacher hasn't responded.\nAdviser: Check that you used the correct address. If the deadline is close, send a short reminder with the submission link.\nStudent: I'll include the exact date.",
    "ask": "What has the student not received?",
    "answer": "A response to a reference request.",
    "distractors": [
      "Confirmation that the reference was submitted.",
      "A copy of the application form.",
      "A reminder of the application deadline."
    ],
    "why": "The student sent the reference request two weeks earlier but has not received a reply from the teacher, which is why they seek advice."
  },
  {
    "form": 10,
    "pos": 18,
    "source": "Student: I sent my reference request two weeks ago, but the teacher hasn't responded.\nAdviser: Check that you used the correct address. If the deadline is close, send a short reminder with the submission link.\nStudent: I'll include the exact date.",
    "ask": "What should the reminder contain?",
    "answer": "The submission link and deadline.",
    "distractors": [
      "The teacher's address and a copy of the course timetable.",
      "The original request without a submission link.",
      "The application decision and the teacher's reference text."
    ],
    "why": "The adviser suggests including the submission link in a brief reminder if the deadline is near, and the student adds that they will include the exact date."
  },
  {
    "form": 10,
    "pos": 19,
    "source": "A: The results table has a missing value in row seven.\nB: That participant didn't answer the question. We shouldn't invent a value. Let's mark it as missing and exclude it from that particular calculation.\nA: Agreed.",
    "ask": "Why is a value missing?",
    "answer": "A participant did not answer.",
    "distractors": [
      "The participant withdrew before the entire survey.",
      "The question was not included in the original survey.",
      "A recorded answer was removed during data entry."
    ],
    "why": "B says the participant left that question unanswered, so the blank reflects an absent response rather than an error in the formula or the table."
  },
  {
    "form": 10,
    "pos": 20,
    "source": "A: The results table has a missing value in row seven.\nB: That participant didn't answer the question. We shouldn't invent a value. Let's mark it as missing and exclude it from that particular calculation.\nA: Agreed.",
    "ask": "How will they handle it?",
    "answer": "Mark it missing and omit it from that calculation.",
    "distractors": [
      "Estimate a value from the participant's other responses.",
      "Remove the participant's responses from every calculation.",
      "Leave the cell blank and include it as zero in the calculation."
    ],
    "why": "They agree to mark the value as missing and exclude it from the particular calculation, not fabricate a response or discard the participant entirely."
  },
  {
    "form": 10,
    "pos": 21,
    "source": "Student: I want to reserve a recording booth, but the calendar says every slot is booked.\nTechnician: Some bookings are for equipment only. Click the room filter to see which booths are actually occupied.\nStudent: Oh, there's a space at three.",
    "ask": "Why did the calendar appear full?",
    "answer": "It included equipment bookings.",
    "distractors": [
      "The calendar showed booth maintenance slots as bookings.",
      "The room filter included only the largest booths.",
      "The calendar was showing the previous day's reservations."
    ],
    "why": "The technician explains that equipment-only bookings appear alongside room bookings. Filtering for rooms reveals actual booth availability."
  },
  {
    "form": 10,
    "pos": 22,
    "source": "Student: I want to reserve a recording booth, but the calendar says every slot is booked.\nTechnician: Some bookings are for equipment only. Click the room filter to see which booths are actually occupied.\nStudent: Oh, there's a space at three.",
    "ask": "What can the student now do?",
    "answer": "Reserve an available booth at three.",
    "distractors": [
      "Reserve equipment at three without a room.",
      "Join a waiting list for a booth at three.",
      "Use a booth after the final booking ends."
    ],
    "why": "After applying the room filter, the student finds a free slot at three, so a booth reservation is possible then."
  },
  {
    "form": 10,
    "pos": 23,
    "source": "A: The audience couldn't read the small text on the last slide.\nB: I'll replace the paragraph with three keywords and explain the detail aloud.\nA: Good. We can put the full explanation in the handout.",
    "ask": "What difficulty did the audience have?",
    "answer": "Reading the slide text.",
    "distractors": [
      "Reading the handout while listening to the talk.",
      "Understanding the explanation on the first slide.",
      "Recognizing which speaker was presenting."
    ],
    "why": "A reports that the audience could not read the small text on the last slide, which motivates B's proposal to simplify it."
  },
  {
    "form": 10,
    "pos": 24,
    "source": "A: The audience couldn't read the small text on the last slide.\nB: I'll replace the paragraph with three keywords and explain the detail aloud.\nA: Good. We can put the full explanation in the handout.",
    "ask": "Where will the full explanation be available?",
    "answer": "In the handout.",
    "distractors": [
      "In the revised slide's three keywords.",
      "In a separate follow-up presentation.",
      "Only in the speaker's spoken explanation."
    ],
    "why": "The slide will contain only keywords and B will explain the details aloud, but the full written explanation is specifically planned for the handout."
  },
  {
    "form": 10,
    "pos": 25,
    "source": "Student: The exchange programme requires a language certificate by March, but my test results won't arrive until April.\nCoordinator: You can submit the application in March with proof of your test registration. The certificate must arrive before final selection in May.\nStudent: I'll upload my registration confirmation.",
    "ask": "What causes the difficulty?",
    "answer": "The certificate will arrive after the application deadline.",
    "distractors": [
      "The student registered for a test after final selection.",
      "The certificate will be issued before the programme opens.",
      "The application deadline is later than the final selection date."
    ],
    "why": "The programme requests the certificate in March, but the student's results will arrive in April, creating a mismatch at the application deadline."
  },
  {
    "form": 10,
    "pos": 26,
    "source": "Student: The exchange programme requires a language certificate by March, but my test results won't arrive until April.\nCoordinator: You can submit the application in March with proof of your test registration. The certificate must arrive before final selection in May.\nStudent: I'll upload my registration confirmation.",
    "ask": "What can the student submit in March?",
    "answer": "Proof of test registration.",
    "distractors": [
      "A letter promising to take a test in April.",
      "A provisional certificate issued by the exchange coordinator.",
      "The language test result without registration evidence."
    ],
    "why": "The coordinator allows a March application with evidence of test registration, provided the actual certificate arrives before final selection in May."
  },
  {
    "form": 11,
    "pos": 17,
    "source": "Student: I received a message saying my payment is overdue, although my bank shows it went through.\nAdministrator: The system matches payments using a reference number. Send the transaction confirmation, and we'll check whether the payment was assigned to your account.\nStudent: I'll send it now.",
    "ask": "What is the discrepancy?",
    "answer": "A payment is shown as overdue despite being made.",
    "distractors": [
      "The fee was deducted twice from the bank account.",
      "The bank has not yet processed the transfer.",
      "The system assigned a reduced fee to the student's account."
    ],
    "why": "The student's bank indicates payment was completed, while the university message still says it is overdue; the administrator suspects a matching problem."
  },
  {
    "form": 11,
    "pos": 18,
    "source": "Student: I received a message saying my payment is overdue, although my bank shows it went through.\nAdministrator: The system matches payments using a reference number. Send the transaction confirmation, and we'll check whether the payment was assigned to your account.\nStudent: I'll send it now.",
    "ask": "What does the administrator need?",
    "answer": "A transaction confirmation.",
    "distractors": [
      "A new payment reference generated by the student.",
      "The original overdue message alone.",
      "A copy of the student's course registration."
    ],
    "why": "The administrator requests confirmation of the transaction to investigate whether the system associated the payment with the correct account."
  },
  {
    "form": 11,
    "pos": 19,
    "source": "A: The sensor worked indoors, but outside it stopped sending readings after ten minutes.\nB: The battery may not be the issue. The receiver was still inside the building, behind a thick wall.\nA: Let's test the connection at different distances.",
    "ask": "What possible cause is suggested?",
    "answer": "Poor signal transmission through the wall.",
    "distractors": [
      "The sensor's battery ran out after ten minutes.",
      "The receiver was exposed to outdoor temperatures.",
      "The indoor readings were stored at the wrong interval."
    ],
    "why": "B points out that the receiver remained indoors behind a thick wall and suggests the wireless connection, rather than the battery, may be responsible."
  },
  {
    "form": 11,
    "pos": 20,
    "source": "A: The sensor worked indoors, but outside it stopped sending readings after ten minutes.\nB: The battery may not be the issue. The receiver was still inside the building, behind a thick wall.\nA: Let's test the connection at different distances.",
    "ask": "What will they investigate?",
    "answer": "Signal performance at various distances.",
    "distractors": [
      "Battery life with the receiver kept indoors.",
      "The effect of outdoor temperature on the sensor's display.",
      "The number of readings stored before the sensor stops."
    ],
    "why": "A proposes testing at different distances to see how the connection behaves, following B's suggestion about the receiver location."
  },
  {
    "form": 11,
    "pos": 21,
    "source": "Student: I'd like to borrow the language course's audio discs, but I don't have a disc drive.\nLibrarian: The publisher provides the same recordings through an access code. You can obtain a temporary code from the course desk.\nStudent: That's much more convenient.",
    "ask": "What is the student's difficulty?",
    "answer": "No device for playing discs.",
    "distractors": [
      "The library lends the course only to enrolled students.",
      "The student's discs contain a different course.",
      "The student cannot obtain the recordings through a website."
    ],
    "why": "The student wants to borrow the discs but lacks a disc drive, so the problem is the playback hardware rather than the availability of the content."
  },
  {
    "form": 11,
    "pos": 22,
    "source": "Student: I'd like to borrow the language course's audio discs, but I don't have a disc drive.\nLibrarian: The publisher provides the same recordings through an access code. You can obtain a temporary code from the course desk.\nStudent: That's much more convenient.",
    "ask": "What alternative is offered?",
    "answer": "Online recordings using a temporary code.",
    "distractors": [
      "A loan of an external disc drive from the course desk.",
      "A permanent subscription to another publisher's course.",
      "A set of newly issued discs with a different recording."
    ],
    "why": "The librarian says the publisher offers the same recordings using an access code and that the course desk supplies a temporary one."
  },
  {
    "form": 11,
    "pos": 23,
    "source": "A: The participants' names appear in the spreadsheet we're about to share.\nB: We only need the response numbers. I'll make a separate copy without the names and check the hidden columns too.\nA: Good, then share that version.",
    "ask": "What concern is raised?",
    "answer": "Personal names are present in shared data.",
    "distractors": [
      "Some response numbers are duplicated.",
      "The spreadsheet's hidden columns are preventing it from opening.",
      "The participants' names were omitted from the original survey."
    ],
    "why": "A notices that names remain in the spreadsheet intended for sharing. Since response numbers are sufficient, identifiable information should be removed."
  },
  {
    "form": 11,
    "pos": 24,
    "source": "A: The participants' names appear in the spreadsheet we're about to share.\nB: We only need the response numbers. I'll make a separate copy without the names and check the hidden columns too.\nA: Good, then share that version.",
    "ask": "What does B plan to inspect?",
    "answer": "Hidden columns for identifying information.",
    "distractors": [
      "Whether the response numbers follow the correct sequence.",
      "Whether the shared version has the same formatting as the original.",
      "Whether the spreadsheet contains every survey question."
    ],
    "why": "B plans to check hidden columns as well as visible names to make sure identifying information is not inadvertently retained in the copy."
  },
  {
    "form": 11,
    "pos": 25,
    "source": "Visitor: Is there a guided tour of the science exhibition this afternoon?\nGuide: The two o'clock tour is full, but you can use the free audio guide. There's another live tour at four if you prefer.\nVisitor: I'll use the audio guide because I leave at three.",
    "ask": "Why does the visitor choose the audio guide?",
    "answer": "The later tour is too late for them.",
    "distractors": [
      "The visitor prefers a live tour at two to a recorded guide.",
      "The free guide covers a different exhibition than the live tours.",
      "The visitor has already attended the four o'clock tour."
    ],
    "why": "The two o'clock live tour is full and the visitor leaves at three, before the next live tour at four, so the audio guide fits the available time."
  },
  {
    "form": 11,
    "pos": 26,
    "source": "Visitor: Is there a guided tour of the science exhibition this afternoon?\nGuide: The two o'clock tour is full, but you can use the free audio guide. There's another live tour at four if you prefer.\nVisitor: I'll use the audio guide because I leave at three.",
    "ask": "What alternative live tour exists?",
    "answer": "A four o'clock tour.",
    "distractors": [
      "A second two o'clock tour if a place opens.",
      "A live tour at three when the visitor leaves.",
      "A guided tour immediately after the exhibition closes."
    ],
    "why": "The guide explicitly offers another live tour at four as an alternative to the free audio guide."
  },
  {
    "form": 12,
    "pos": 17,
    "source": "Student: The seminar requires us to discuss a current news article, but mine was published two years ago.\nTutor: It can be useful as background, but find a recent report on the same issue. Bring both so you can compare what has changed.\nStudent: I'll look for one today.",
    "ask": "Why is the student's article insufficient?",
    "answer": "It is not recent enough for the task.",
    "distractors": [
      "It deals with a different issue from the seminar topic.",
      "It contains too much background information for the discussion.",
      "It is a recent opinion piece rather than a news report."
    ],
    "why": "The seminar requires current news, but the student's article is two years old; it remains useful as background rather than as the main current source."
  },
  {
    "form": 12,
    "pos": 18,
    "source": "Student: The seminar requires us to discuss a current news article, but mine was published two years ago.\nTutor: It can be useful as background, but find a recent report on the same issue. Bring both so you can compare what has changed.\nStudent: I'll look for one today.",
    "ask": "What does the tutor recommend?",
    "answer": "Find a newer article and compare the two.",
    "distractors": [
      "Compare two older reports on different issues.",
      "Replace the old article with a recent one without using it again.",
      "Use the older article to predict future developments."
    ],
    "why": "The tutor asks the student to bring the older article and a recent report about the same issue so they can compare developments over time."
  },
  {
    "form": 12,
    "pos": 19,
    "source": "A: The workshop registration page shows a fee, but our invitation says students attend free.\nB: There is a student code in the invitation. Enter it before the payment step, and the charge disappears.\nA: I overlooked the code. Thanks.",
    "ask": "Why does the page show a fee?",
    "answer": "The student code has not been entered.",
    "distractors": [
      "The student selected a paid workshop instead of the invited event.",
      "The registration fee will be reimbursed only after attendance.",
      "The invitation provides a discount rather than free attendance."
    ],
    "why": "B explains that entering the student code from the invitation removes the charge; A admits overlooking it."
  },
  {
    "form": 12,
    "pos": 20,
    "source": "A: The workshop registration page shows a fee, but our invitation says students attend free.\nB: There is a student code in the invitation. Enter it before the payment step, and the charge disappears.\nA: I overlooked the code. Thanks.",
    "ask": "When should the code be entered?",
    "answer": "Before payment.",
    "distractors": [
      "When the registration confirmation arrives.",
      "On the day of the workshop at the entrance.",
      "After selecting a payment method and completing the transaction."
    ],
    "why": "The code must be entered before the payment step so that the fee is removed rather than charged and refunded later."
  },
  {
    "form": 12,
    "pos": 21,
    "source": "Student: The audio in my presentation is much louder than my speaking voice.\nTechnician: Reduce the clip's volume in the presentation settings. Also test both sources using the actual room speakers, not just your headphones.\nStudent: Can I come in fifteen minutes early?",
    "ask": "What problem is reported?",
    "answer": "An imbalance between recorded audio and speech.",
    "distractors": [
      "The speaking voice is distorted through the room speakers.",
      "The recorded clip cannot be heard through headphones.",
      "The recording begins before the student finishes speaking."
    ],
    "why": "The student reports that the recorded sound is much louder than their own voice, so the two audio sources need balancing."
  },
  {
    "form": 12,
    "pos": 22,
    "source": "Student: The audio in my presentation is much louder than my speaking voice.\nTechnician: Reduce the clip's volume in the presentation settings. Also test both sources using the actual room speakers, not just your headphones.\nStudent: Can I come in fifteen minutes early?",
    "ask": "Where should the student test the sound?",
    "answer": "Through the room's speakers.",
    "distractors": [
      "Through the laptop's built-in speakers in a quiet room.",
      "Using the presentation headphones at home.",
      "Through the microphone without playing the recorded clip."
    ],
    "why": "The technician specifically recommends testing both audio sources through the actual presentation room's speakers rather than relying on headphones."
  },
  {
    "form": 12,
    "pos": 23,
    "source": "A: The experiment instructions say to wait for a stable temperature, but our reading keeps changing slowly.\nB: Let's record several readings at one-minute intervals. If the variation becomes small enough, we can proceed.\nA: I'll make a table for the readings.",
    "ask": "Why have they not proceeded?",
    "answer": "The temperature has not stabilised.",
    "distractors": [
      "The temperature has reached a stable but incorrect value.",
      "They have not agreed on the recording interval.",
      "The temperature has changed too quickly for the sensor to register."
    ],
    "why": "The procedure requires a stable temperature, but A observes that the reading still changes slowly. They must establish stability before proceeding."
  },
  {
    "form": 12,
    "pos": 24,
    "source": "A: The experiment instructions say to wait for a stable temperature, but our reading keeps changing slowly.\nB: Let's record several readings at one-minute intervals. If the variation becomes small enough, we can proceed.\nA: I'll make a table for the readings.",
    "ask": "What will they do next?",
    "answer": "Record readings over time.",
    "distractors": [
      "Adjust the temperature until it reaches the first recorded value.",
      "Take a single reading after a fixed one-minute delay.",
      "Repeat the entire experiment at a different temperature."
    ],
    "why": "B suggests taking several readings at one-minute intervals to determine whether variation becomes sufficiently small; A will prepare a recording table."
  },
  {
    "form": 12,
    "pos": 25,
    "source": "Student: I want to join the evening conversation class, but my speaking level is lower than the recommended level.\nTeacher: Try the afternoon foundation group first. It focuses on everyday exchanges and you'll be able to transfer when you're comfortable.\nStudent: I'll ask about its timetable.",
    "ask": "Which group is recommended?",
    "answer": "The afternoon foundation group.",
    "distractors": [
      "The evening foundation group.",
      "An afternoon class for advanced speakers.",
      "A private version of the evening conversation course."
    ],
    "why": "The teacher recommends starting with the afternoon foundation group, whose everyday exchanges are better suited to the student's current speaking level."
  },
  {
    "form": 12,
    "pos": 26,
    "source": "Student: I want to join the evening conversation class, but my speaking level is lower than the recommended level.\nTeacher: Try the afternoon foundation group first. It focuses on everyday exchanges and you'll be able to transfer when you're comfortable.\nStudent: I'll ask about its timetable.",
    "ask": "When may the student transfer?",
    "answer": "When ready for more demanding conversation.",
    "distractors": [
      "Once the afternoon timetable matches the evening schedule.",
      "After completing a specified number of foundation classes.",
      "As soon as a place becomes vacant in the evening group, regardless of level."
    ],
    "why": "The teacher says the student can transfer when comfortable with everyday exchanges, making readiness rather than a fixed date the condition."
  },
  {
    "form": 13,
    "pos": 17,
    "source": "Student: I have two courses with similar names, and I accidentally submitted the assignment to the wrong one.\nTutor: Send the confirmation showing the original submission time. We'll verify the file before moving it to the correct course.\nStudent: I can forward the email.",
    "ask": "What mistake occurred?",
    "answer": "The assignment was uploaded to the wrong course.",
    "distractors": [
      "The student uploaded the wrong assignment to the correct course.",
      "The assignment was uploaded twice to the same course.",
      "The student selected the right course but the wrong submission deadline."
    ],
    "why": "The student confused two similarly named courses and uploaded the assignment under the wrong course rather than failing to complete it."
  },
  {
    "form": 13,
    "pos": 18,
    "source": "Student: I have two courses with similar names, and I accidentally submitted the assignment to the wrong one.\nTutor: Send the confirmation showing the original submission time. We'll verify the file before moving it to the correct course.\nStudent: I can forward the email.",
    "ask": "What evidence does the tutor request?",
    "answer": "The original submission confirmation.",
    "distractors": [
      "A fresh submission timestamp from the correct course.",
      "A copy of the assignment feedback from the other course.",
      "An email explaining the mistake without the upload record."
    ],
    "why": "The tutor requests the confirmation showing the original submission time, which can establish when the file was actually submitted before it is moved."
  },
  {
    "form": 13,
    "pos": 19,
    "source": "A: The instructions for assembling the display show the old frame design.\nB: The supplier sent updated diagrams yesterday. We should download them before attaching the panels.\nA: I'll check the model number to make sure they're the right diagrams.",
    "ask": "Why should they not use the current instructions?",
    "answer": "They refer to an older design.",
    "distractors": [
      "They describe a frame that has not yet been delivered.",
      "The current instructions omit the model number of the panels.",
      "They are the supplier's updated diagrams for a different product."
    ],
    "why": "A identifies the instructions as belonging to the old frame design, and B confirms that updated diagrams have since been supplied."
  },
  {
    "form": 13,
    "pos": 20,
    "source": "A: The instructions for assembling the display show the old frame design.\nB: The supplier sent updated diagrams yesterday. We should download them before attaching the panels.\nA: I'll check the model number to make sure they're the right diagrams.",
    "ask": "What will A verify?",
    "answer": "That the diagrams match the model.",
    "distractors": [
      "That the supplier received the correct number of panels.",
      "That the diagrams were sent before the frame was delivered.",
      "That the updated diagrams contain the same steps as the old ones."
    ],
    "why": "A plans to compare the model number to ensure the replacement instructions apply to their particular display frame."
  },
  {
    "form": 13,
    "pos": 21,
    "source": "Student: I'm working on a group essay, but one member edits the document while I'm writing in the same section.\nTutor: Agree on which sections each person will draft, then use comments for suggestions rather than rewriting each other's work immediately.\nStudent: I'll propose that at our next meeting.",
    "ask": "What problem does the student describe?",
    "answer": "Simultaneous conflicting edits.",
    "distractors": [
      "Group members are drafting different sections without agreement on the topic.",
      "A group member is refusing to share their written section.",
      "The student cannot view changes made to the document."
    ],
    "why": "The student describes another member editing the same section at the same time, creating interfering changes while the student drafts."
  },
  {
    "form": 13,
    "pos": 22,
    "source": "Student: I'm working on a group essay, but one member edits the document while I'm writing in the same section.\nTutor: Agree on which sections each person will draft, then use comments for suggestions rather than rewriting each other's work immediately.\nStudent: I'll propose that at our next meeting.",
    "ask": "What does the tutor suggest?",
    "answer": "Divide drafting responsibilities and use comments.",
    "distractors": [
      "Assign a single person to draft the entire essay and accept all suggestions.",
      "Have everyone submit a complete version before choosing one.",
      "Divide the sections but let members directly rewrite each other's drafts."
    ],
    "why": "The tutor advises allocating sections to individual drafters and using comments for suggested revisions instead of immediately editing the same text."
  },
  {
    "form": 13,
    "pos": 23,
    "source": "Customer: I bought a lamp last week, but the light flickers even with a new bulb.\nEmployee: It may be a faulty connection. Don't keep using it. Bring it back with your receipt and we'll inspect it.\nCustomer: I'll do that today.",
    "ask": "What has the customer already tried?",
    "answer": "Replacing the bulb.",
    "distractors": [
      "Returning the lamp for a new one.",
      "Testing the lamp with a different electrical connection.",
      "Taking the lamp to the shop for inspection."
    ],
    "why": "The customer says the lamp flickers even with a new bulb, indicating that replacing the bulb has already failed to resolve the problem."
  },
  {
    "form": 13,
    "pos": 24,
    "source": "Customer: I bought a lamp last week, but the light flickers even with a new bulb.\nEmployee: It may be a faulty connection. Don't keep using it. Bring it back with your receipt and we'll inspect it.\nCustomer: I'll do that today.",
    "ask": "What does the employee advise?",
    "answer": "Stop using it and return it for inspection.",
    "distractors": [
      "Bring in the old bulb to check whether it is defective.",
      "Request a replacement without bringing the lamp back.",
      "Arrange a home inspection before returning the lamp."
    ],
    "why": "The employee says to stop using the flickering lamp and return it with the receipt so the suspected faulty connection can be inspected."
  },
  {
    "form": 13,
    "pos": 25,
    "source": "A: The audience survey asks people to rate the event and its refreshments in a single question.\nB: Those are separate issues. Someone might enjoy the talk but dislike the refreshments.\nA: I'll split the question into two.",
    "ask": "Why is the original question problematic?",
    "answer": "It combines two different aspects.",
    "distractors": [
      "It treats everyone as having attended the refreshments only.",
      "It asks respondents to explain rather than rate their experience.",
      "It uses different rating scales for the two aspects."
    ],
    "why": "The survey combines the event and refreshments in one rating, although a respondent may have very different opinions about them."
  },
  {
    "form": 13,
    "pos": 26,
    "source": "A: The audience survey asks people to rate the event and its refreshments in a single question.\nB: Those are separate issues. Someone might enjoy the talk but dislike the refreshments.\nA: I'll split the question into two.",
    "ask": "How will A revise it?",
    "answer": "Create separate questions.",
    "distractors": [
      "Keep one question and add a single overall rating.",
      "Provide examples of how respondents should rate the refreshments.",
      "Replace the two topics with a question about attendance."
    ],
    "why": "A agrees to split the combined rating into two separate questions so the event and refreshments can be assessed independently."
  },
  {
    "form": 14,
    "pos": 17,
    "source": "Student: My tutor's feedback mentions weak evidence, although I included eight references.\nAdviser: The number of references is less important than how they support your claims. Pick one paragraph and explain exactly which finding supports its main point.\nStudent: I'll start with the paragraph about survey results.",
    "ask": "What distinction does the adviser make?",
    "answer": "Quantity of sources versus their relevance to claims.",
    "distractors": [
      "The reliability of survey findings versus the reliability of interviews.",
      "The number of claims versus the length of the reference list.",
      "The use of direct quotations versus paraphrased references."
    ],
    "why": "The adviser distinguishes having many sources from actually connecting their findings to the claims in the report; eight references alone do not ensure strong evidence."
  },
  {
    "form": 14,
    "pos": 18,
    "source": "Student: My tutor's feedback mentions weak evidence, although I included eight references.\nAdviser: The number of references is less important than how they support your claims. Pick one paragraph and explain exactly which finding supports its main point.\nStudent: I'll start with the paragraph about survey results.",
    "ask": "What will the student do first?",
    "answer": "Review one paragraph's use of evidence.",
    "distractors": [
      "Check the formatting of all eight references.",
      "Collect additional survey responses for every paragraph.",
      "Choose a new main point for the entire report."
    ],
    "why": "The student will start with the paragraph about survey results and explain which specific finding supports its main claim."
  },
  {
    "form": 14,
    "pos": 19,
    "source": "A: I measured the distance with a ruler, but the scale begins a few millimetres from the edge.\nB: Align the object's end with the zero mark, not the ruler's edge. Alternatively, subtract the starting reading from the ending reading.\nA: That explains my earlier results.",
    "ask": "What caused the measurement error?",
    "answer": "The object was aligned with the ruler's edge rather than zero.",
    "distractors": [
      "The object was aligned with the zero mark at both ends.",
      "The starting reading was subtracted from the ending reading twice.",
      "The ruler was read from its opposite side."
    ],
    "why": "A notes that the ruler's scale begins away from its physical edge. B explains that using the edge as zero adds an unintended offset."
  },
  {
    "form": 14,
    "pos": 20,
    "source": "A: I measured the distance with a ruler, but the scale begins a few millimetres from the edge.\nB: Align the object's end with the zero mark, not the ruler's edge. Alternatively, subtract the starting reading from the ending reading.\nA: That explains my earlier results.",
    "ask": "What alternative method is described?",
    "answer": "Subtract the starting reading from the ending reading.",
    "distractors": [
      "Subtract the ending reading from the ruler's total length.",
      "Measure the offset and add it to the ending reading.",
      "Take the average of the readings at both ends."
    ],
    "why": "Instead of aligning exactly with zero, B suggests noting the starting and ending readings and taking their difference to obtain the object's length."
  },
  {
    "form": 14,
    "pos": 21,
    "source": "Student: The accommodation application asks for my preferred room type, but I don't know whether choosing a cheaper room affects my chances.\nOfficer: Preferences are considered after eligibility. List several options in order, and we'll offer the highest available one.\nStudent: I'll include both shared and private rooms.",
    "ask": "How are room preferences considered?",
    "answer": "After eligibility is established.",
    "distractors": [
      "They determine eligibility when a lower-cost room is selected.",
      "They are considered only if the cheapest room is available.",
      "They have priority over the eligibility requirements."
    ],
    "why": "The officer explicitly says eligibility is considered first; preferences affect which available room may be offered after that stage."
  },
  {
    "form": 14,
    "pos": 22,
    "source": "Student: The accommodation application asks for my preferred room type, but I don't know whether choosing a cheaper room affects my chances.\nOfficer: Preferences are considered after eligibility. List several options in order, and we'll offer the highest available one.\nStudent: I'll include both shared and private rooms.",
    "ask": "What does the officer suggest?",
    "answer": "Rank several room options.",
    "distractors": [
      "Rank only the private rooms in different buildings.",
      "Choose the cheapest room without listing alternatives.",
      "List several rooms without indicating any order of preference."
    ],
    "why": "The officer encourages listing several room choices in priority order, so the highest available preference can be offered after eligibility is established."
  },
  {
    "form": 14,
    "pos": 23,
    "source": "A: Our video demonstration looks too complicated for a two-minute introduction.\nB: We can show the final result first, then explain only the essential steps. The full technical process can be linked separately.\nA: That should keep the introduction focused.",
    "ask": "What is the concern?",
    "answer": "The demonstration contains too much detail for the introduction.",
    "distractors": [
      "The finished result is not visible in the demonstration.",
      "The video needs more examples of the technical process.",
      "The two-minute introduction contains too little explanation of the process."
    ],
    "why": "A says the video is too complicated for a two-minute introduction, so the issue is the amount of technical detail relative to the available time."
  },
  {
    "form": 14,
    "pos": 24,
    "source": "A: Our video demonstration looks too complicated for a two-minute introduction.\nB: We can show the final result first, then explain only the essential steps. The full technical process can be linked separately.\nA: That should keep the introduction focused.",
    "ask": "What solution is proposed?",
    "answer": "Show the result and key steps, link the full process separately.",
    "distractors": [
      "Show the full process first and leave the result for a separate link.",
      "Keep every step but remove the final demonstration.",
      "Show only the final result and omit access to the technical process."
    ],
    "why": "B proposes leading with the result, explaining only essential steps during the introduction, and providing the complete process separately."
  },
  {
    "form": 14,
    "pos": 25,
    "source": "Student: I tried to join the online consultation, but the meeting link took me to last week's room.\nTutor: The recurring event uses the same calendar entry, but the link was updated yesterday. Use the link in the most recent announcement.\nStudent: I'll open that one.",
    "ask": "What prevented access?",
    "answer": "The student used an outdated meeting link.",
    "distractors": [
      "The student's calendar event was deleted.",
      "The consultation was moved to a different week.",
      "The link was changed after the student joined the correct room."
    ],
    "why": "The recurring calendar entry still exists, but its meeting link was updated yesterday. The student followed an older link to last week's room."
  },
  {
    "form": 14,
    "pos": 26,
    "source": "Student: I tried to join the online consultation, but the meeting link took me to last week's room.\nTutor: The recurring event uses the same calendar entry, but the link was updated yesterday. Use the link in the most recent announcement.\nStudent: I'll open that one.",
    "ask": "Where is the correct link?",
    "answer": "In the latest announcement.",
    "distractors": [
      "In the original recurring calendar invitation.",
      "In an email sent before yesterday's update.",
      "In the consultation room from last week."
    ],
    "why": "The tutor directs the student to the newest announcement, where the updated meeting link is available."
  },
  {
    "form": 15,
    "pos": 17,
    "source": "Student: I need to submit two recommendations, but both teachers want to upload theirs directly.\nCoordinator: That's fine. Enter each teacher's email address in your application. The system will send them individual links, and you'll see when each recommendation arrives.\nStudent: I won't have to upload their letters myself, then.",
    "ask": "How will the teachers submit the recommendations?",
    "answer": "Through individual links sent by the system.",
    "distractors": [
      "Through the student's own application upload field.",
      "Through a shared link sent to both teachers.",
      "By emailing the letters to the coordinator without using the application."
    ],
    "why": "The application system sends a separate submission link to each teacher after the student enters their email addresses."
  },
  {
    "form": 15,
    "pos": 18,
    "source": "Student: I need to submit two recommendations, but both teachers want to upload theirs directly.\nCoordinator: That's fine. Enter each teacher's email address in your application. The system will send them individual links, and you'll see when each recommendation arrives.\nStudent: I won't have to upload their letters myself, then.",
    "ask": "What can the student monitor?",
    "answer": "Whether each recommendation has arrived.",
    "distractors": [
      "The full text of each submitted recommendation.",
      "Whether each teacher has opened the link but not submitted anything.",
      "The order in which the admission committee reads the letters."
    ],
    "why": "The coordinator explains that the application shows when each recommendation arrives; the student does not need to upload or read the letters."
  },
  {
    "form": 15,
    "pos": 19,
    "source": "A: Our software worked on my laptop, but it failed on the presentation computer.\nB: The presentation computer has an older version of the runtime. We can package the compatible version and test it there before tomorrow.\nA: Let's also keep a recording of the demonstration as a backup.",
    "ask": "What caused the problem?",
    "answer": "A difference in runtime versions.",
    "distractors": [
      "The presentation computer has a newer runtime than the laptop.",
      "The presentation computer cannot access the demonstration recording.",
      "The software was packaged for a different presentation topic."
    ],
    "why": "B identifies the older runtime on the presentation computer as the difference that caused failure, and suggests packaging a compatible version."
  },
  {
    "form": 15,
    "pos": 20,
    "source": "A: Our software worked on my laptop, but it failed on the presentation computer.\nB: The presentation computer has an older version of the runtime. We can package the compatible version and test it there before tomorrow.\nA: Let's also keep a recording of the demonstration as a backup.",
    "ask": "What backup does A propose?",
    "answer": "A recorded demonstration.",
    "distractors": [
      "A written walkthrough of the demonstration's code.",
      "A copy of the older runtime for the laptop.",
      "A duplicate live demonstration on a second presentation computer."
    ],
    "why": "A proposes retaining a recording of the demonstration as a backup if the live software cannot be made to run on the presentation computer."
  },
  {
    "form": 15,
    "pos": 21,
    "source": "Student: I want to use the laboratory during the break, but I won't have a partner.\nSupervisor: Some activities can be done alone, but the procedure you proposed requires another trained person present. We can arrange a technician for Tuesday morning.\nStudent: I'll move my booking to Tuesday.",
    "ask": "Why can't the student perform the proposed activity alone?",
    "answer": "It requires a second trained person.",
    "distractors": [
      "All laboratory activities require pairs during the break.",
      "The student's booking permits only supervised observation.",
      "The student lacks permission to use the laboratory at any time."
    ],
    "why": "The supervisor says some activities can be done alone, but this particular procedure requires the presence of another trained person."
  },
  {
    "form": 15,
    "pos": 22,
    "source": "Student: I want to use the laboratory during the break, but I won't have a partner.\nSupervisor: Some activities can be done alone, but the procedure you proposed requires another trained person present. We can arrange a technician for Tuesday morning.\nStudent: I'll move my booking to Tuesday.",
    "ask": "What solution is offered?",
    "answer": "A technician can be present on Tuesday.",
    "distractors": [
      "Reschedule to Tuesday when the student can work alone.",
      "Replace the procedure with a different one that requires no partner.",
      "Have the supervisor approve the original booking without a second person."
    ],
    "why": "The supervisor offers to arrange a technician on Tuesday morning, allowing the student to fulfill the second-person requirement by moving the booking."
  },
  {
    "form": 15,
    "pos": 23,
    "source": "A: Our survey link was shared with two classes, but the response rates are very different.\nB: One teacher gave students time to complete it during class, while the other only emailed the link.\nA: We should mention that recruitment difference in our report.",
    "ask": "What may explain the response-rate difference?",
    "answer": "Students had different opportunities to complete the survey.",
    "distractors": [
      "One teacher gave students a different survey topic.",
      "The survey link reached one class after its deadline.",
      "One class was asked to complete the survey several times."
    ],
    "why": "One class was given class time to respond, whereas the other received only an emailed link. That difference in opportunity may affect participation."
  },
  {
    "form": 15,
    "pos": 24,
    "source": "A: Our survey link was shared with two classes, but the response rates are very different.\nB: One teacher gave students time to complete it during class, while the other only emailed the link.\nA: We should mention that recruitment difference in our report.",
    "ask": "How will they address the issue?",
    "answer": "Describe the difference in recruitment conditions.",
    "distractors": [
      "Combine the response rates without distinguishing the two classes.",
      "Send both classes a new survey and discard the first results.",
      "Compare only the classes with identical response rates."
    ],
    "why": "A proposes documenting the difference in recruitment conditions in the report so readers can interpret the unequal response rates appropriately."
  },
  {
    "form": 15,
    "pos": 25,
    "source": "Student: The library has a copy of the article, but it is listed as reference only.\nLibrarian: You can read it here and make a permitted copy of the relevant pages. If you need extended access, we can check whether another library offers a loanable copy.\nStudent: I'll read it here first.",
    "ask": "What restriction applies to the article?",
    "answer": "It cannot normally be borrowed.",
    "distractors": [
      "It can be borrowed only by students in a specific programme.",
      "It can be borrowed for a shorter period than other articles.",
      "It can only be accessed through another library."
    ],
    "why": "The copy is classified as reference only, so the student may read it in the library but cannot normally take it out on loan."
  },
  {
    "form": 15,
    "pos": 26,
    "source": "Student: The library has a copy of the article, but it is listed as reference only.\nLibrarian: You can read it here and make a permitted copy of the relevant pages. If you need extended access, we can check whether another library offers a loanable copy.\nStudent: I'll read it here first.",
    "ask": "What further option is offered?",
    "answer": "Check another library for a loanable copy.",
    "distractors": [
      "Arrange a longer loan of the reference-only copy directly.",
      "Request an unrestricted copy of every page from the current library.",
      "Ask the library to move the article to a different shelf."
    ],
    "why": "The librarian offers to investigate whether another library has a copy that can be borrowed if the student needs access beyond reading it on site."
  },
  {
    "form": 16,
    "pos": 17,
    "source": "Student: My research report has reached the word limit, but I haven't discussed the limitations yet.\nTutor: The method section includes some detail that could go into an appendix. Keep the key steps in the main text, then use the space you save to evaluate the limitations.\nStudent: I'll revise the structure.",
    "ask": "What does the student still need to include?",
    "answer": "A discussion of limitations.",
    "distractors": [
      "A more detailed description of the method.",
      "A summary of the key experimental steps.",
      "An appendix containing the study's limitations instead of discussion."
    ],
    "why": "The student has reached the word limit before addressing limitations, and the tutor recommends finding space in the main report for that evaluation."
  },
  {
    "form": 16,
    "pos": 18,
    "source": "Student: My research report has reached the word limit, but I haven't discussed the limitations yet.\nTutor: The method section includes some detail that could go into an appendix. Keep the key steps in the main text, then use the space you save to evaluate the limitations.\nStudent: I'll revise the structure.",
    "ask": "How can space be saved?",
    "answer": "Move nonessential methodological detail to an appendix.",
    "distractors": [
      "Move the evaluation of limitations to an appendix.",
      "Remove the key method steps from the main text.",
      "Keep the detailed method and shorten the discussion instead."
    ],
    "why": "The tutor suggests relocating some methodological detail to an appendix while preserving the essential steps in the main text and freeing room for limitations."
  },
  {
    "form": 16,
    "pos": 19,
    "source": "A: We interviewed three people with very similar backgrounds.\nB: That may explain why their views were so consistent. We should interview someone with a different experience before drawing a broad conclusion.\nA: I'll contact another participant.",
    "ask": "Why might the interviews show similar views?",
    "answer": "Participants have similar backgrounds.",
    "distractors": [
      "They were interviewed using different sets of questions.",
      "Their responses were selected from a larger varied sample.",
      "The interviewer deliberately asked them to reach the same conclusion."
    ],
    "why": "B notes that the three interviewees have similar backgrounds, which may explain their consistent views and limits the breadth of the conclusion."
  },
  {
    "form": 16,
    "pos": 20,
    "source": "A: We interviewed three people with very similar backgrounds.\nB: That may explain why their views were so consistent. We should interview someone with a different experience before drawing a broad conclusion.\nA: I'll contact another participant.",
    "ask": "What do they plan to do?",
    "answer": "Interview someone with a different experience.",
    "distractors": [
      "Interview a fourth person from the same background to confirm the pattern.",
      "Compare the existing responses without gathering further evidence.",
      "Ask the original interviewees to agree on a single shared response."
    ],
    "why": "They plan to seek an additional participant with a different experience before generalizing from the existing three similar interviews."
  },
  {
    "form": 16,
    "pos": 21,
    "source": "Student: I booked a study appointment for help with academic vocabulary, but the confirmation says grammar consultation.\nTeacher: The same tutor covers both areas. Send a short list of the words you struggle with so she can prepare vocabulary activities.\nStudent: I'll send some examples from my reading.",
    "ask": "Why does the student contact the teacher?",
    "answer": "The booking description seems incorrect.",
    "distractors": [
      "The appointment is scheduled with the wrong tutor.",
      "The student has requested a new appointment time.",
      "The tutor has asked the student to study grammar instead of vocabulary."
    ],
    "why": "The student expected vocabulary help but received a confirmation labelled grammar consultation; the teacher explains the same tutor handles both."
  },
  {
    "form": 16,
    "pos": 22,
    "source": "Student: I booked a study appointment for help with academic vocabulary, but the confirmation says grammar consultation.\nTeacher: The same tutor covers both areas. Send a short list of the words you struggle with so she can prepare vocabulary activities.\nStudent: I'll send some examples from my reading.",
    "ask": "What should be sent before the appointment?",
    "answer": "Examples of difficult vocabulary.",
    "distractors": [
      "A list of sections the student has already mastered.",
      "A copy of the booking confirmation with a new appointment time.",
      "A completed grammar worksheet for the tutor to mark."
    ],
    "why": "The teacher asks for a short list of difficult words so the tutor can prepare vocabulary practice tailored to the student's needs."
  },
  {
    "form": 16,
    "pos": 23,
    "source": "A: The model is accurate when we test it at room temperature, but not when the temperature rises.\nB: Perhaps one of our assumptions is no longer valid at higher temperatures. Let's examine which material properties change significantly.\nA: I'll start by reviewing the measurements.",
    "ask": "What is the problem?",
    "answer": "Model performance worsens at higher temperatures.",
    "distractors": [
      "The model works only after the temperature rises.",
      "The model's predictions are equally inaccurate at both temperatures.",
      "The test results at room temperature are missing."
    ],
    "why": "A reports acceptable accuracy at room temperature but poorer accuracy at higher temperatures, indicating a condition-dependent limitation."
  },
  {
    "form": 16,
    "pos": 24,
    "source": "A: The model is accurate when we test it at room temperature, but not when the temperature rises.\nB: Perhaps one of our assumptions is no longer valid at higher temperatures. Let's examine which material properties change significantly.\nA: I'll start by reviewing the measurements.",
    "ask": "What possibility does B suggest?",
    "answer": "An assumption may fail under warmer conditions.",
    "distractors": [
      "The room-temperature measurements may have used the wrong unit.",
      "The higher-temperature test should use the same material properties without review.",
      "The model may need more measurements at room temperature only."
    ],
    "why": "B suggests a model assumption may cease to hold when temperature rises and recommends examining material properties that change significantly."
  },
  {
    "form": 16,
    "pos": 25,
    "source": "Student: I want to submit my portfolio as a website, but the assessment instructions require a PDF.\nTutor: Submit the required PDF with screenshots and brief explanations. You can include a website link as additional evidence, but the assessors must be able to evaluate the PDF on its own.\nStudent: I'll prepare both.",
    "ask": "Which format is required?",
    "answer": "PDF.",
    "distractors": [
      "An online portfolio with a downloadable link.",
      "A collection of separate image files.",
      "A website with a written introduction but no PDF."
    ],
    "why": "The tutor confirms that the assessment requires a PDF containing screenshots and explanations, even if the student also produces a website."
  },
  {
    "form": 16,
    "pos": 26,
    "source": "Student: I want to submit my portfolio as a website, but the assessment instructions require a PDF.\nTutor: Submit the required PDF with screenshots and brief explanations. You can include a website link as additional evidence, but the assessors must be able to evaluate the PDF on its own.\nStudent: I'll prepare both.",
    "ask": "What role can the website play?",
    "answer": "Additional evidence.",
    "distractors": [
      "A mandatory first step before the PDF can be assessed.",
      "A place to store explanations that the PDF omits.",
      "A substitute if the student cannot export a readable PDF."
    ],
    "why": "The website may be linked as supplementary evidence, but the PDF must independently contain sufficient material for the assessors to evaluate it."
  },
  {
    "form": 17,
    "pos": 17,
    "source": "Student: I calculated the average from all the values, but one reading is much higher than the rest.\nSupervisor: Don't remove it just because it is unusual. First check whether the instrument or recording process failed. If it is a valid measurement, report it and explain how it affects the average.\nStudent: I'll review the original log.",
    "ask": "What does the supervisor advise against?",
    "answer": "Discarding an unusual result without investigation.",
    "distractors": [
      "Keeping the reading before checking whether it is valid.",
      "Recalculating the mean after reviewing the data log.",
      "Noting the unusual measurement separately in the report."
    ],
    "why": "The supervisor warns against deleting a value solely because it is unusual; the instrument and recording process should first be investigated."
  },
  {
    "form": 17,
    "pos": 18,
    "source": "Student: I calculated the average from all the values, but one reading is much higher than the rest.\nSupervisor: Don't remove it just because it is unusual. First check whether the instrument or recording process failed. If it is a valid measurement, report it and explain how it affects the average.\nStudent: I'll review the original log.",
    "ask": "What should happen if the reading is valid?",
    "answer": "Report it and explain its effect.",
    "distractors": [
      "Report only the mean calculated without the unusual value.",
      "Repeat the measurement and report only a more typical result.",
      "Keep the value in the data but omit discussion of its effect."
    ],
    "why": "If the unusually high measurement is valid, the supervisor says to report it and explain its influence on the average rather than suppress it."
  },
  {
    "form": 17,
    "pos": 19,
    "source": "A: The club is considering a cheaper venue, but it is farther from public transport.\nB: We should ask members how they would travel there before booking. A lower hire cost might not be worthwhile if attendance drops.\nA: I'll send a short survey.",
    "ask": "What trade-off concerns B?",
    "answer": "Lower venue cost versus accessibility.",
    "distractors": [
      "Lower transport costs versus higher venue hire fees.",
      "Convenient transport versus the cost of surveying members.",
      "A more accessible venue versus fewer available dates."
    ],
    "why": "B worries that the cheaper venue is less accessible by public transport and that any savings may be offset by a fall in attendance."
  },
  {
    "form": 17,
    "pos": 20,
    "source": "A: The club is considering a cheaper venue, but it is farther from public transport.\nB: We should ask members how they would travel there before booking. A lower hire cost might not be worthwhile if attendance drops.\nA: I'll send a short survey.",
    "ask": "What will A do?",
    "answer": "Survey members about travel.",
    "distractors": [
      "Ask the venue to lower its hire fee before consulting members.",
      "Survey members about the event's programme rather than travel.",
      "Find out how much equipment the venue can supply."
    ],
    "why": "A agrees to send a short survey about how members would travel to the proposed venue, before a booking decision is made."
  },
  {
    "form": 17,
    "pos": 21,
    "source": "Student: The application asks for evidence of English proficiency, but my test report uses a new scoring scale.\nOfficer: We accept that test, but the published requirement refers to the older scale. Send the official score report rather than converting it yourself; admissions will apply the approved comparison.\nStudent: I'll attach the original report.",
    "ask": "What causes uncertainty?",
    "answer": "The requirement uses an older scoring scale.",
    "distractors": [
      "The score report has been converted into the older scale by the test provider.",
      "The admissions office accepts only the newer version of the test.",
      "The official report does not identify which test was taken."
    ],
    "why": "The test report uses a new scoring scale while the published requirement refers to the previous one; the officer confirms the test itself is accepted."
  },
  {
    "form": 17,
    "pos": 22,
    "source": "Student: The application asks for evidence of English proficiency, but my test report uses a new scoring scale.\nOfficer: We accept that test, but the published requirement refers to the older scale. Send the official score report rather than converting it yourself; admissions will apply the approved comparison.\nStudent: I'll attach the original report.",
    "ask": "What should the student submit?",
    "answer": "The original official score report.",
    "distractors": [
      "The original report together with a self-calculated replacement score.",
      "A letter from the test centre estimating the old-scale result.",
      "A summary of the requirement instead of the test report."
    ],
    "why": "The officer asks for the original official score report and says admissions will perform its approved comparison rather than relying on a student's own conversion."
  },
  {
    "form": 17,
    "pos": 23,
    "source": "A: Our test cases pass separately, but when we run them together the second one fails.\nB: One test may be leaving data that affects the next. Make sure each test starts with a clean environment and doesn't depend on previous results.\nA: I'll check the setup and cleanup steps.",
    "ask": "What is the suspected problem?",
    "answer": "State left by one test interferes with another.",
    "distractors": [
      "One test takes too long even when it runs alone.",
      "The second test uses an invalid expected result in every run.",
      "The two tests require a different application version to run separately."
    ],
    "why": "Because both tests pass alone but fail in sequence, B suspects that data left by one test changes the environment of the next."
  },
  {
    "form": 17,
    "pos": 24,
    "source": "A: Our test cases pass separately, but when we run them together the second one fails.\nB: One test may be leaving data that affects the next. Make sure each test starts with a clean environment and doesn't depend on previous results.\nA: I'll check the setup and cleanup steps.",
    "ask": "What does B recommend?",
    "answer": "Isolate the test environments.",
    "distractors": [
      "Run the tests in a fixed order so that they can share the previous state.",
      "Save all data from the first test for the second one to reuse.",
      "Check the test assertions but leave the setup unchanged."
    ],
    "why": "B recommends clean starting environments and independent test results; A will inspect both setup and cleanup to remove unwanted dependencies."
  },
  {
    "form": 17,
    "pos": 25,
    "source": "Student: I tried to reserve an appointment for individual feedback, but the calendar has no free times.\nCoordinator: The lecturer has added a group feedback session tomorrow. You can attend that and request an individual follow-up if your question remains unresolved.\nStudent: I'll try the group session first.",
    "ask": "Why is the student unable to book?",
    "answer": "No individual times are available.",
    "distractors": [
      "The lecturer requires students to attend group feedback before making a booking.",
      "The student has missed the deadline for requesting all feedback.",
      "The calendar lists only individual appointments for a different lecturer."
    ],
    "why": "The student wants individual feedback but finds no free times in the appointment calendar, prompting the coordinator to suggest another route."
  },
  {
    "form": 17,
    "pos": 26,
    "source": "Student: I tried to reserve an appointment for individual feedback, but the calendar has no free times.\nCoordinator: The lecturer has added a group feedback session tomorrow. You can attend that and request an individual follow-up if your question remains unresolved.\nStudent: I'll try the group session first.",
    "ask": "What option is offered first?",
    "answer": "A group feedback session.",
    "distractors": [
      "An individual appointment after attending a different course.",
      "A written response instead of any feedback session.",
      "A group session only if an individual follow-up has already taken place."
    ],
    "why": "The coordinator offers the newly added group feedback session tomorrow first, with a possible individual follow-up if the question is still unresolved."
  },
  {
    "form": 18,
    "pos": 17,
    "source": "Student: My report compares the performance of two devices, but they were tested using different loads.\nTutor: Then the comparison may be misleading. Try to repeat both tests under the same load, or clearly explain why the conditions differ.\nStudent: I'll check whether the equipment is available.",
    "ask": "What makes the comparison problematic?",
    "answer": "The devices were tested under different loads.",
    "distractors": [
      "The two devices were compared at different stages of their development.",
      "The report compares the same device under identical conditions.",
      "The student recorded performance using incompatible measurement units."
    ],
    "why": "The loads differed between the device tests, so the resulting performance differences may reflect the test conditions rather than the devices themselves."
  },
  {
    "form": 18,
    "pos": 18,
    "source": "Student: My report compares the performance of two devices, but they were tested using different loads.\nTutor: Then the comparison may be misleading. Try to repeat both tests under the same load, or clearly explain why the conditions differ.\nStudent: I'll check whether the equipment is available.",
    "ask": "What does the tutor recommend?",
    "answer": "Use comparable conditions or explain the difference.",
    "distractors": [
      "Repeat both tests using the original different loads without explanation.",
      "Report only the test with the lower load.",
      "Compare the devices' specifications instead of discussing the tests."
    ],
    "why": "The tutor recommends repeating the tests under a common load where possible, or explaining the difference in conditions explicitly if repetition is impractical."
  },
  {
    "form": 18,
    "pos": 19,
    "source": "A: The meeting agenda includes three decisions, but one requires information we won't receive until next week.\nB: We can discuss the first two now and postpone the third rather than guess.\nA: I'll mark that item as pending in the minutes.",
    "ask": "Why can't they make one decision?",
    "answer": "Required information is not yet available.",
    "distractors": [
      "The participants disagree about which of the three items is most important.",
      "The minutes from the previous meeting have not been approved.",
      "The information required for all three decisions has arrived too late."
    ],
    "why": "One of the three decisions depends on information that will not arrive until next week, so that decision cannot responsibly be made now."
  },
  {
    "form": 18,
    "pos": 20,
    "source": "A: The meeting agenda includes three decisions, but one requires information we won't receive until next week.\nB: We can discuss the first two now and postpone the third rather than guess.\nA: I'll mark that item as pending in the minutes.",
    "ask": "How will they handle the item?",
    "answer": "Postpone it and record its status.",
    "distractors": [
      "Make a provisional decision and record it as final.",
      "Discuss the third item now and postpone both of the others.",
      "Leave the item out of the minutes until next week's meeting."
    ],
    "why": "B proposes postponing the third decision while discussing the other two, and A will record the undecided item as pending in the minutes."
  },
  {
    "form": 18,
    "pos": 21,
    "source": "Student: I received an invitation to a research seminar, but it refers to a paper I haven't read.\nLecturer: You can still attend. The speaker will introduce the central question, though reading the abstract beforehand will help you follow the discussion.\nStudent: I'll read the abstract on the way.",
    "ask": "Is prior reading required for attendance?",
    "answer": "No, it is helpful but not compulsory.",
    "distractors": [
      "Yes, but reading the abstract alone is sufficient to qualify.",
      "Only if the student has previously attended a seminar on the topic.",
      "No, because the speaker will distribute the entire paper during the session."
    ],
    "why": "The lecturer says the student may attend without reading the paper. Reading its abstract beforehand is recommended to make the discussion easier to follow, not required."
  },
  {
    "form": 18,
    "pos": 22,
    "source": "Student: I received an invitation to a research seminar, but it refers to a paper I haven't read.\nLecturer: You can still attend. The speaker will introduce the central question, though reading the abstract beforehand will help you follow the discussion.\nStudent: I'll read the abstract on the way.",
    "ask": "What does the lecturer suggest reading?",
    "answer": "The abstract.",
    "distractors": [
      "The paper's methodology section.",
      "The speaker's publication list.",
      "The seminar's written transcript."
    ],
    "why": "The lecturer recommends reading the abstract because it provides a brief overview of the paper before the speaker introduces the central question."
  },
  {
    "form": 18,
    "pos": 23,
    "source": "A: We bought enough materials for ten prototypes, but the first design uses more material than expected.\nB: Let's estimate the amount for a revised design before cutting anything else. We may be able to reduce waste by rearranging the pieces.\nA: I'll draw a cutting plan.",
    "ask": "Why is material availability a concern?",
    "answer": "The design consumes more than expected.",
    "distractors": [
      "The materials are suitable only for the revised design.",
      "There is enough material but the cutting equipment is unavailable.",
      "The first prototype was cut using the wrong measurements."
    ],
    "why": "The initial material estimate was for ten prototypes, but the first design requires more material than anticipated, putting the remaining supply under pressure."
  },
  {
    "form": 18,
    "pos": 24,
    "source": "A: We bought enough materials for ten prototypes, but the first design uses more material than expected.\nB: Let's estimate the amount for a revised design before cutting anything else. We may be able to reduce waste by rearranging the pieces.\nA: I'll draw a cutting plan.",
    "ask": "What will A prepare?",
    "answer": "A plan for arranging the cuts.",
    "distractors": [
      "An estimate of the cost of ordering more materials.",
      "A revised schedule for assembling all ten prototypes.",
      "A diagram showing the finished prototype without the individual pieces."
    ],
    "why": "A agrees to draw a cutting plan, supporting B's suggestion that arranging the pieces more efficiently could reduce material waste."
  },
  {
    "form": 18,
    "pos": 25,
    "source": "Student: I signed the attendance sheet, but the portal marks me absent.\nAdministrator: The sheet was entered manually, and a few names may have been missed. Send the date and the seminar leader's name so we can confirm the record.\nStudent: I'll do that.",
    "ask": "What may explain the attendance error?",
    "answer": "A name was missed during manual entry.",
    "distractors": [
      "The attendance sheet was completed for a different seminar date.",
      "The student's signature was added after the seminar.",
      "The portal automatically marked all participants absent before the seminar."
    ],
    "why": "The administrator explains that the sheet was entered manually and some names might have been overlooked, which could account for the missing attendance record."
  },
  {
    "form": 18,
    "pos": 26,
    "source": "Student: I signed the attendance sheet, but the portal marks me absent.\nAdministrator: The sheet was entered manually, and a few names may have been missed. Send the date and the seminar leader's name so we can confirm the record.\nStudent: I'll do that.",
    "ask": "What information should the student send?",
    "answer": "The session date and seminar leader's name.",
    "distractors": [
      "The seminar topic and the student's current attendance percentage.",
      "A photograph of the portal and the seminar room number.",
      "The submission date of the course assignment and the tutor's email."
    ],
    "why": "The administrator requests the session date and the name of its leader to verify the attendance entry against the original record."
  },
  {
    "form": 19,
    "pos": 17,
    "source": "Student: I wrote the discussion section using the results from our pilot study.\nSupervisor: Make sure you distinguish pilot findings from the main study. The pilot was intended to test the procedure, not to establish the final effect.\nStudent: I'll label the two sets of results separately.",
    "ask": "What distinction is important?",
    "answer": "Pilot findings and main study findings.",
    "distractors": [
      "The methods used in the pilot versus the methods used in the final report's conclusion.",
      "The pilot's numerical results versus its written observations.",
      "The discussion of the findings versus the description of the procedure."
    ],
    "why": "The supervisor asks the student to label pilot results separately from main-study results because the pilot served a different purpose and cannot establish the final effect."
  },
  {
    "form": 19,
    "pos": 18,
    "source": "Student: I wrote the discussion section using the results from our pilot study.\nSupervisor: Make sure you distinguish pilot findings from the main study. The pilot was intended to test the procedure, not to establish the final effect.\nStudent: I'll label the two sets of results separately.",
    "ask": "What was the pilot designed to test?",
    "answer": "The procedure.",
    "distractors": [
      "The final study's main hypothesis under all conditions.",
      "Whether the report's discussion was long enough.",
      "How representative the final sample was of the entire population."
    ],
    "why": "The supervisor says the pilot was intended to test how the procedure worked rather than demonstrate the final effect of the study."
  },
  {
    "form": 19,
    "pos": 19,
    "source": "A: The volunteer schedule assumes everyone can arrive before the first bus runs.\nB: That may exclude people who depend on public transport. Let's move the briefing twenty minutes later and check that the setup can still be completed.\nA: I'll update the draft schedule.",
    "ask": "Why might the original schedule be unfair?",
    "answer": "Some volunteers may not have transport at that time.",
    "distractors": [
      "Some volunteers must leave before the briefing finishes.",
      "The briefing overlaps with the arrival of the first bus at the venue.",
      "The setup schedule depends on buses that stop running after the event."
    ],
    "why": "The current briefing requires arrival before the first bus runs, which may exclude volunteers who rely on public transport to reach the venue."
  },
  {
    "form": 19,
    "pos": 20,
    "source": "A: The volunteer schedule assumes everyone can arrive before the first bus runs.\nB: That may exclude people who depend on public transport. Let's move the briefing twenty minutes later and check that the setup can still be completed.\nA: I'll update the draft schedule.",
    "ask": "What change is proposed?",
    "answer": "Delay the briefing slightly.",
    "distractors": [
      "Move the setup to an earlier time than the original briefing.",
      "Keep the briefing time but shorten the event itself.",
      "Delay the entire event until the following day."
    ],
    "why": "B suggests moving the briefing twenty minutes later and checking whether the necessary setup can still be completed on time."
  },
  {
    "form": 19,
    "pos": 21,
    "source": "Student: The tutorial feedback recommends comparing sources, but most of my references describe the same conclusion.\nTutor: Look for a study that uses a different method or examines a different population. Agreement is useful, but your discussion should show whether the evidence has comparable strengths and limitations.\nStudent: I'll expand my search.",
    "ask": "What does the tutor recommend?",
    "answer": "Find evidence using a different method or population.",
    "distractors": [
      "Find a larger number of studies using the same research method.",
      "Select a source only if it contradicts the present conclusion.",
      "Compare the dates of the existing references without examining their findings."
    ],
    "why": "The tutor suggests broadening the search to a study with a different method or population, so the discussion can compare more than just similar conclusions."
  },
  {
    "form": 19,
    "pos": 22,
    "source": "Student: The tutorial feedback recommends comparing sources, but most of my references describe the same conclusion.\nTutor: Look for a study that uses a different method or examines a different population. Agreement is useful, but your discussion should show whether the evidence has comparable strengths and limitations.\nStudent: I'll expand my search.",
    "ask": "Why compare different studies?",
    "answer": "To evaluate the strength and limitations of their evidence.",
    "distractors": [
      "To decide which study has the most participants regardless of its method.",
      "To establish that agreement proves every study is equally reliable.",
      "To exclude evidence that has a different conclusion from the others."
    ],
    "why": "The tutor explains that comparing studies helps assess whether their evidence has similar strengths and limitations, even when the studies reach the same conclusion."
  },
  {
    "form": 19,
    "pos": 23,
    "source": "A: The automatic test checks whether a form can be submitted, but it doesn't verify what happens afterwards.\nB: Add a check for the saved record and reload the page to see whether the data persist.\nA: That should catch failures the current test misses.",
    "ask": "What is missing from the current test?",
    "answer": "Verification of the result after submission.",
    "distractors": [
      "Confirmation that the form accepts input before submission.",
      "A check that the user can navigate to the form from the home page.",
      "Verification that the form displays its required fields."
    ],
    "why": "The existing test confirms submission but does not check whether that action produced the intended saved result or whether it survives a page reload."
  },
  {
    "form": 19,
    "pos": 24,
    "source": "A: The automatic test checks whether a form can be submitted, but it doesn't verify what happens afterwards.\nB: Add a check for the saved record and reload the page to see whether the data persist.\nA: That should catch failures the current test misses.",
    "ask": "What further action does B suggest?",
    "answer": "Check the saved record and reload.",
    "distractors": [
      "Submit a different form after changing all its field values.",
      "Inspect the submit button's appearance and confirm it is enabled.",
      "Reload the form before entering any information."
    ],
    "why": "B recommends checking the saved record and reloading the page to verify persistence, thereby testing the consequences of submission rather than the click alone."
  },
  {
    "form": 19,
    "pos": 25,
    "source": "Student: My accommodation offer expires tomorrow, but the scholarship decision isn't due until next week.\nOfficer: Contact housing today to ask whether they can extend the acceptance deadline. Don't assume the offer will remain open automatically.\nStudent: I'll explain that my funding decision is pending.",
    "ask": "What is the problem?",
    "answer": "The housing deadline comes before the funding decision.",
    "distractors": [
      "The scholarship decision arrives before housing applications open.",
      "The student's funding will expire before the accommodation becomes available.",
      "The housing offer requires a funding decision that has already been made."
    ],
    "why": "The housing offer expires tomorrow, whereas the funding decision is expected next week, so the student cannot wait for the scholarship result under the current deadline."
  },
  {
    "form": 19,
    "pos": 26,
    "source": "Student: My accommodation offer expires tomorrow, but the scholarship decision isn't due until next week.\nOfficer: Contact housing today to ask whether they can extend the acceptance deadline. Don't assume the offer will remain open automatically.\nStudent: I'll explain that my funding decision is pending.",
    "ask": "What should the student do?",
    "answer": "Ask housing about an extension promptly.",
    "distractors": [
      "Ask the scholarship office to extend the housing offer directly.",
      "Accept a different room without contacting the housing office.",
      "Wait for the funding result and then ask whether the old offer can be restored."
    ],
    "why": "The officer advises contacting housing today about an extension rather than assuming the offer remains open; the student will explain the pending funding decision."
  },
  {
    "form": 20,
    "pos": 17,
    "source": "Student: My university application includes a scanned document, but the upload system rejects files larger than five megabytes.\nAdviser: Reduce the file size while keeping all text legible. Avoid cropping out any stamps or margins that form part of the document.\nStudent: I'll check the compressed version before uploading.",
    "ask": "Why is the file rejected?",
    "answer": "It exceeds the size limit.",
    "distractors": [
      "The system accepts only documents with fewer than five pages.",
      "The scanned text is too small to meet the application requirements.",
      "The system requires the document to be uploaded in several separate files."
    ],
    "why": "The system rejects files above five megabytes, and the adviser recommends compressing the scan to bring it within that file-size limit."
  },
  {
    "form": 20,
    "pos": 18,
    "source": "Student: My university application includes a scanned document, but the upload system rejects files larger than five megabytes.\nAdviser: Reduce the file size while keeping all text legible. Avoid cropping out any stamps or margins that form part of the document.\nStudent: I'll check the compressed version before uploading.",
    "ask": "What should be preserved when reducing size?",
    "answer": "Legibility and all relevant document details.",
    "distractors": [
      "The original resolution even if the file remains too large.",
      "The page count but not the stamps on the margins.",
      "Only the central text and the document title."
    ],
    "why": "The adviser says all text must remain readable and stamps or relevant margins must not be cropped, so compression must preserve the document's substantive details."
  },
  {
    "form": 20,
    "pos": 19,
    "source": "A: The practice examination reports every unanswered question as incorrect, but the review does not distinguish skipped questions from wrong answers.\nB: Let's add a separate status for skipped questions so learners can identify time-management problems as well as knowledge gaps.\nA: I'll update the results screen.",
    "ask": "What distinction is missing?",
    "answer": "Skipped questions versus incorrect answers.",
    "distractors": [
      "Questions attempted before the deadline versus after it.",
      "Questions answered correctly versus questions answered incorrectly.",
      "Questions marked for later review versus questions already graded."
    ],
    "why": "The review currently reports unanswered and incorrectly answered questions alike. B proposes identifying skipped questions separately in the results."
  },
  {
    "form": 20,
    "pos": 20,
    "source": "A: The practice examination reports every unanswered question as incorrect, but the review does not distinguish skipped questions from wrong answers.\nB: Let's add a separate status for skipped questions so learners can identify time-management problems as well as knowledge gaps.\nA: I'll update the results screen.",
    "ask": "Why add a skipped status?",
    "answer": "It can help identify time-management issues.",
    "distractors": [
      "It allows skipped questions to receive partial credit.",
      "It indicates which questions were hardest based solely on answer accuracy.",
      "It prevents learners from returning to earlier questions during practice."
    ],
    "why": "B explains that a separate skipped status may reveal time-management problems in addition to knowledge gaps, without implying a change to the scoring rule."
  },
  {
    "form": 20,
    "pos": 21,
    "source": "Student: I completed today's lesson yesterday because I have an appointment today, but the history shows yesterday's date only.\nTutor: Keep the actual completion date, but also save the scheduled lesson date. That way the calendar can mark the correct planned lesson as complete.\nStudent: I'll report both dates in the issue.",
    "ask": "What information is missing from history?",
    "answer": "The scheduled date of the completed lesson.",
    "distractors": [
      "The date on which the student actually completed the lesson.",
      "The scheduled date of the student's appointment.",
      "The duration of the study session."
    ],
    "why": "History shows the actual completion date but not the date originally assigned to the lesson, so the calendar may not mark the intended planned lesson complete."
  },
  {
    "form": 20,
    "pos": 22,
    "source": "Student: I completed today's lesson yesterday because I have an appointment today, but the history shows yesterday's date only.\nTutor: Keep the actual completion date, but also save the scheduled lesson date. That way the calendar can mark the correct planned lesson as complete.\nStudent: I'll report both dates in the issue.",
    "ask": "Why keep both dates?",
    "answer": "They describe completion time and the planned lesson separately.",
    "distractors": [
      "To replace the actual completion date with the schedule date.",
      "To count both the original and the rescheduled date as separate completed lessons.",
      "To automatically move every future lesson to an earlier date."
    ],
    "why": "The tutor recommends retaining actual completion time while also recording the planned lesson date; each serves a different purpose in history and the calendar."
  },
  {
    "form": 20,
    "pos": 23,
    "source": "A: We changed the question order, but the answer key still refers to the original order.\nB: Match each answer to a stable question identifier rather than its position in the list. Then the key will remain correct even when questions move.\nA: I'll update the data structure.",
    "ask": "Why is the current key incorrect?",
    "answer": "Question positions changed.",
    "distractors": [
      "The order of answers was changed but the question order was retained.",
      "The question identifiers were changed while the key was updated.",
      "The correct answers were removed during the revision."
    ],
    "why": "The questions were reordered while the answer key still points to their old positions, so position-based matching can associate a key with the wrong question."
  },
  {
    "form": 20,
    "pos": 24,
    "source": "A: We changed the question order, but the answer key still refers to the original order.\nB: Match each answer to a stable question identifier rather than its position in the list. Then the key will remain correct even when questions move.\nA: I'll update the data structure.",
    "ask": "What solution does B propose?",
    "answer": "Associate answers with stable identifiers.",
    "distractors": [
      "Regenerate the key from the display order after every page load.",
      "Use the question wording as an unchangeable position label.",
      "Save a second copy of the key for every possible ordering."
    ],
    "why": "B suggests linking each answer to a stable identifier that stays with its question even when the displayed order changes."
  },
  {
    "form": 20,
    "pos": 25,
    "source": "Student: The feedback form asks whether the course was useful, but I want to explain why the listening tasks were difficult.\nTeacher: There is an optional comment field at the end. Mention a specific example, such as speech speed or unfamiliar vocabulary, so the feedback is actionable.\nStudent: I'll describe one recording.",
    "ask": "Where can the student explain the issue?",
    "answer": "In the optional comment field.",
    "distractors": [
      "In a separate rating for speech speed at the start of the form.",
      "In a required written explanation attached to every listening answer.",
      "In a request to change the overall course usefulness rating."
    ],
    "why": "The teacher directs the student to the optional comment field at the end of the feedback form, where a particular listening difficulty can be explained."
  },
  {
    "form": 20,
    "pos": 26,
    "source": "Student: The feedback form asks whether the course was useful, but I want to explain why the listening tasks were difficult.\nTeacher: There is an optional comment field at the end. Mention a specific example, such as speech speed or unfamiliar vocabulary, so the feedback is actionable.\nStudent: I'll describe one recording.",
    "ask": "Why provide a specific example?",
    "answer": "It helps staff identify what can be improved.",
    "distractors": [
      "It helps the teacher decide the student's individual grade from the survey.",
      "It allows the student to replace the course rating with a single recording score.",
      "It establishes that every learner experienced the same difficulty."
    ],
    "why": "A concrete example such as unfamiliar vocabulary or speech speed makes feedback actionable because it helps staff identify the specific aspect needing attention."
  },
  {
    "form": 21,
    "pos": 17,
    "source": "Student: The application form allows only one document upload, but the instructions mention both a transcript and a certificate.\nOfficer: Combine both documents into one PDF in the specified order. Make sure each page remains readable before submitting.\nStudent: I'll check the preview first.",
    "ask": "Why is the student confused?",
    "answer": "Two documents are required but only one upload is allowed.",
    "distractors": [
      "The transcript and certificate must be submitted to different application systems.",
      "The form requires two separate uploads but lists only one required document.",
      "The application requires a certificate in a format different from the transcript."
    ],
    "why": "The instructions require both a transcript and a certificate, but the form offers just one upload field. The officer explains how to submit them together."
  },
  {
    "form": 21,
    "pos": 18,
    "source": "Student: The application form allows only one document upload, but the instructions mention both a transcript and a certificate.\nOfficer: Combine both documents into one PDF in the specified order. Make sure each page remains readable before submitting.\nStudent: I'll check the preview first.",
    "ask": "What should the student do?",
    "answer": "Combine the documents into a readable PDF.",
    "distractors": [
      "Submit the transcript and email the certificate separately without checking instructions.",
      "Put both documents in a compressed archive instead of a PDF.",
      "Merge the pages in any order even if some text becomes unreadable."
    ],
    "why": "The officer says to combine the documents into one PDF in the specified order and check that all pages are legible before submission."
  },
  {
    "form": 21,
    "pos": 19,
    "source": "A: The mobile page looks fine on my phone, but the same buttons overlap on a smaller device.\nB: The layout uses fixed widths. We should allow the cards to wrap and test a range of screen sizes.\nA: I'll add those cases to our test list.",
    "ask": "What causes the suspected problem?",
    "answer": "The layout uses fixed widths.",
    "distractors": [
      "The button labels become longer on the smaller device.",
      "The page uses different content on the two phones.",
      "The small screen changes the order of the application's cards."
    ],
    "why": "B identifies fixed layout widths as a likely cause because the same buttons fit on a larger phone but overlap when less horizontal space is available."
  },
  {
    "form": 21,
    "pos": 20,
    "source": "A: The mobile page looks fine on my phone, but the same buttons overlap on a smaller device.\nB: The layout uses fixed widths. We should allow the cards to wrap and test a range of screen sizes.\nA: I'll add those cases to our test list.",
    "ask": "What does B recommend?",
    "answer": "Use flexible layout and test different widths.",
    "distractors": [
      "Keep the cards at fixed widths and test only a desktop viewport.",
      "Reduce the text size without changing how cards are arranged.",
      "Use a separate fixed layout for the one phone where the issue occurs."
    ],
    "why": "B recommends allowing cards to wrap and testing a range of screen widths instead of assuming the layout that works on one device will work everywhere."
  },
  {
    "form": 21,
    "pos": 21,
    "source": "Student: I want to cite a report I found through a search engine, but I cannot identify its author.\nLibrarian: Follow the link to the organisation's original publication. Search results can provide incomplete descriptions, so check the source page and its publication date.\nStudent: I'll use the original report if I find it.",
    "ask": "Where should the student look?",
    "answer": "The organisation's original publication.",
    "distractors": [
      "A cached copy of the search result's short description.",
      "The bibliography of any later article mentioning the topic.",
      "The search engine's list of related queries."
    ],
    "why": "The librarian advises following the result to the issuing organization's original publication, where authorship or institutional attribution can be checked directly."
  },
  {
    "form": 21,
    "pos": 22,
    "source": "Student: I want to cite a report I found through a search engine, but I cannot identify its author.\nLibrarian: Follow the link to the organisation's original publication. Search results can provide incomplete descriptions, so check the source page and its publication date.\nStudent: I'll use the original report if I find it.",
    "ask": "Why check the source page?",
    "answer": "Search descriptions may be incomplete.",
    "distractors": [
      "To verify that the report is the most frequently cited search result.",
      "To determine whether the search engine has placed the newest result first.",
      "To find a personal author even if the organization issued the report itself."
    ],
    "why": "Search results may show incomplete descriptions. The original source page is a better place to verify publication information and the date."
  },
  {
    "form": 21,
    "pos": 23,
    "source": "A: Our team has spent most of the budget on equipment, leaving little for testing materials.\nB: We can borrow some equipment for the second phase and redirect the remaining funds to consumables.\nA: I'll update the budget before making further purchases.",
    "ask": "What is the budget concern?",
    "answer": "Too little money remains for testing materials.",
    "distractors": [
      "The equipment costs less than anticipated but supplies have already been ordered.",
      "There is no money available to purchase the initial equipment.",
      "The testing materials account for most of the money already spent."
    ],
    "why": "The team has allocated most of its funds to equipment, leaving too little for the materials needed to conduct the second phase of testing."
  },
  {
    "form": 21,
    "pos": 24,
    "source": "A: Our team has spent most of the budget on equipment, leaving little for testing materials.\nB: We can borrow some equipment for the second phase and redirect the remaining funds to consumables.\nA: I'll update the budget before making further purchases.",
    "ask": "What solution is proposed?",
    "answer": "Borrow equipment and use funds for consumables.",
    "distractors": [
      "Purchase the remaining equipment and borrow the consumables instead.",
      "Divide the remaining funds equally without considering testing needs.",
      "Postpone all testing until every equipment purchase has been completed."
    ],
    "why": "B proposes borrowing some equipment for phase two so the remaining funds can be spent on consumable testing materials; A will revise the budget accordingly."
  },
  {
    "form": 21,
    "pos": 25,
    "source": "Student: The recorded lecture pauses every few minutes when I watch it from home.\nTechnician: Try selecting a lower video quality. The audio and slides will still be available, and it should require less bandwidth.\nStudent: I'll see whether that stops the interruptions.",
    "ask": "What problem occurs?",
    "answer": "The recording repeatedly pauses.",
    "distractors": [
      "The lecturer's audio is out of sync with the slides throughout the recording.",
      "The recording stops at the same point and cannot be restarted.",
      "The video plays continuously but with insufficient image detail."
    ],
    "why": "The student reports playback interruptions every few minutes while watching from home, which the technician addresses by suggesting a lower video quality."
  },
  {
    "form": 21,
    "pos": 26,
    "source": "Student: The recorded lecture pauses every few minutes when I watch it from home.\nTechnician: Try selecting a lower video quality. The audio and slides will still be available, and it should require less bandwidth.\nStudent: I'll see whether that stops the interruptions.",
    "ask": "Why select lower video quality?",
    "answer": "It requires less bandwidth.",
    "distractors": [
      "It allows the video to download higher-resolution slides separately.",
      "It increases the amount of data that can be stored in the account.",
      "It reduces the amount of course content that must be watched."
    ],
    "why": "A lower video quality needs less bandwidth, which may improve streaming continuity while retaining the lecture's audio and slides."
  },
  {
    "form": 22,
    "pos": 17,
    "source": "Student: I found an online practice test with the same number of questions as the official exam. Does that mean its scores are equivalent?\nTeacher: Not necessarily. Question difficulty and scoring methods also matter. Use it to practise the format, but rely on official materials for score interpretation.\nStudent: I'll treat the result as a progress indicator.",
    "ask": "What does the student assume might establish equivalence?",
    "answer": "Matching question counts.",
    "distractors": [
      "Matching the official test's total duration.",
      "Using the same scoring scale as the official test.",
      "Covering identical difficulty levels in both tests."
    ],
    "why": "The student asks whether an identical number of questions implies equivalent scores. The teacher explains that difficulty and scoring methods also matter."
  },
  {
    "form": 22,
    "pos": 18,
    "source": "Student: I found an online practice test with the same number of questions as the official exam. Does that mean its scores are equivalent?\nTeacher: Not necessarily. Question difficulty and scoring methods also matter. Use it to practise the format, but rely on official materials for score interpretation.\nStudent: I'll treat the result as a progress indicator.",
    "ask": "How should the practice score be used?",
    "answer": "As an informal progress indicator.",
    "distractors": [
      "As a directly interchangeable estimate of the official scaled score.",
      "As a measure of admission eligibility using the practice provider's conversion.",
      "As the only criterion for choosing which official test date to book."
    ],
    "why": "The teacher recommends using the practice test for format familiarity and unofficial progress monitoring while relying on official materials for score interpretation."
  },
  {
    "form": 22,
    "pos": 19,
    "source": "A: Our lesson schedule introduces new vocabulary every day, but there is no time set aside for older words.\nB: We should include short retrieval exercises on later dates. Otherwise students may recognise words during the lesson but forget them before they need to use them.\nA: I'll add spaced review sessions.",
    "ask": "What is missing from the schedule?",
    "answer": "Review of previously learned vocabulary.",
    "distractors": [
      "A schedule for introducing the next set of new words.",
      "A way to identify vocabulary at the start of each new lesson.",
      "A final review of only the words introduced on the same day."
    ],
    "why": "A observes that new vocabulary is introduced daily but there is no scheduled time for revisiting older items, which may undermine retention."
  },
  {
    "form": 22,
    "pos": 20,
    "source": "A: Our lesson schedule introduces new vocabulary every day, but there is no time set aside for older words.\nB: We should include short retrieval exercises on later dates. Otherwise students may recognise words during the lesson but forget them before they need to use them.\nA: I'll add spaced review sessions.",
    "ask": "What does B propose?",
    "answer": "Spaced retrieval practice.",
    "distractors": [
      "Reread the vocabulary list immediately after every introduction and never revisit it.",
      "Introduce fewer words without adding practice on later dates.",
      "Review all the words in one long session at the end of the course."
    ],
    "why": "B proposes brief retrieval exercises on later dates, allowing learners to recall vocabulary after a delay instead of relying on immediate recognition."
  },
  {
    "form": 22,
    "pos": 21,
    "source": "Student: The speaking exercise gives me a model answer before I record mine, and I tend to copy it.\nTutor: Try recording an independent response first. Then compare it with the model and produce a second answer using a different example.\nStudent: That should help me develop my own ideas.",
    "ask": "What difficulty does the student report?",
    "answer": "Reliance on the model response.",
    "distractors": [
      "The student can only speak when reading directly from the question.",
      "The model is unavailable for comparison after recording.",
      "The model uses vocabulary that the student cannot recognize."
    ],
    "why": "The student says seeing the model before recording encourages copying it, making it difficult to generate an independent response."
  },
  {
    "form": 22,
    "pos": 22,
    "source": "Student: The speaking exercise gives me a model answer before I record mine, and I tend to copy it.\nTutor: Try recording an independent response first. Then compare it with the model and produce a second answer using a different example.\nStudent: That should help me develop my own ideas.",
    "ask": "When should the model be reviewed?",
    "answer": "After an independent attempt.",
    "distractors": [
      "During the first recording to supply examples as the student speaks.",
      "Immediately before composing the independent response.",
      "Only after the second attempt, without comparing the first one."
    ],
    "why": "The tutor advises recording an independent answer first, then comparing it with the model and creating a second answer using a different example."
  },
  {
    "form": 22,
    "pos": 23,
    "source": "A: The dashboard shows how many exercises were completed, but a repeated easy exercise increases the total just like a difficult one.\nB: We should also show performance by skill and recurring error types. The count is useful, but it cannot represent progress on its own.\nA: I'll propose those additional measures.",
    "ask": "What limitation is identified?",
    "answer": "Completion count alone cannot show skill development.",
    "distractors": [
      "The completion total cannot count a repeated exercise at all.",
      "The dashboard assigns different completion values to easy and difficult exercises.",
      "The dashboard can measure skill improvement but cannot count finished exercises."
    ],
    "why": "A points out that repeated easy tasks increase the total just like difficult ones, so the completion count alone cannot describe actual skill development."
  },
  {
    "form": 22,
    "pos": 24,
    "source": "A: The dashboard shows how many exercises were completed, but a repeated easy exercise increases the total just like a difficult one.\nB: We should also show performance by skill and recurring error types. The count is useful, but it cannot represent progress on its own.\nA: I'll propose those additional measures.",
    "ask": "What additional information is proposed?",
    "answer": "Performance by skill and recurring errors.",
    "distractors": [
      "Time spent on the dashboard and the number of repeated exercises.",
      "A single completion percentage for all skills combined.",
      "The total number of exercises available and the dates they were released."
    ],
    "why": "B suggests displaying performance separately by skill and recurring error patterns, complementing the raw completion count with information about learning needs."
  },
  {
    "form": 22,
    "pos": 25,
    "source": "Student: I have ninety minutes for studying today, but the full lesson is scheduled for two hours.\nTeacher: Complete the core activities first, then save the optional extension for a later session. The important thing is to practise the main objective without rushing through every exercise.\nStudent: I'll prioritise the core work.",
    "ask": "What is the student's constraint?",
    "answer": "Less available study time than scheduled.",
    "distractors": [
      "The planned lesson is shorter than the student's available study period.",
      "The student is required to complete two lessons within ninety minutes.",
      "The optional extension is the only activity available today."
    ],
    "why": "The student has ninety minutes rather than the two hours scheduled for the full lesson, requiring a choice about which activities to complete first."
  },
  {
    "form": 22,
    "pos": 26,
    "source": "Student: I have ninety minutes for studying today, but the full lesson is scheduled for two hours.\nTeacher: Complete the core activities first, then save the optional extension for a later session. The important thing is to practise the main objective without rushing through every exercise.\nStudent: I'll prioritise the core work.",
    "ask": "What should be prioritised?",
    "answer": "The core activities and main objective.",
    "distractors": [
      "The optional extension before attempting the core practice.",
      "An equal amount of time for every activity regardless of its importance.",
      "Only the theory while leaving all core practice for another day."
    ],
    "why": "The teacher recommends completing the core activities that address the main objective, then postponing optional extension work rather than rushing through everything."
  },
  {
    "form": 23,
    "pos": 17,
    "source": "Student: I completed an exercise on my laptop, but when I opened the application on my phone it was still marked unfinished.\nSupport: Check whether the laptop showed a successful sync before you closed it. If not, reopen the application on that device and allow it to finish uploading.\nStudent: I'll check the status rather than repeat the exercise.",
    "ask": "What problem is described?",
    "answer": "Progress differs between devices.",
    "distractors": [
      "Both devices show the lesson unfinished despite a completed sync.",
      "The phone marks an exercise complete that was never attempted.",
      "The laptop and phone display different lesson content but identical progress."
    ],
    "why": "The student completed the exercise on a laptop, yet the phone shows it unfinished; the discrepancy concerns the progress state across devices."
  },
  {
    "form": 23,
    "pos": 18,
    "source": "Student: I completed an exercise on my laptop, but when I opened the application on my phone it was still marked unfinished.\nSupport: Check whether the laptop showed a successful sync before you closed it. If not, reopen the application on that device and allow it to finish uploading.\nStudent: I'll check the status rather than repeat the exercise.",
    "ask": "What should the student check?",
    "answer": "Whether the original device finished synchronising.",
    "distractors": [
      "Whether the phone was connected before the exercise started on the laptop.",
      "Whether the lesson can be repeated to overwrite the previous result.",
      "Whether the phone has downloaded a newer copy of the lesson content."
    ],
    "why": "Support asks the student to check successful synchronization on the laptop, the device where the exercise was completed, and let it upload if necessary."
  },
  {
    "form": 23,
    "pos": 19,
    "source": "A: The audio test passed with a simulated microphone, but we haven't tried the actual device.\nB: Those are separate checks. The simulation verifies the recording logic; a physical-device check is needed to confirm permissions and input on the computer.\nA: I'll record the two results separately.",
    "ask": "What does the simulated test verify?",
    "answer": "The recording logic under test conditions.",
    "distractors": [
      "Whether recording permissions have been granted on the actual device.",
      "Whether the physical microphone captures clear pronunciation.",
      "Whether audio from the student's computer is uploaded without delay."
    ],
    "why": "B explains that the simulated microphone verifies the recording logic in controlled conditions but does not establish that the real hardware and permissions work."
  },
  {
    "form": 23,
    "pos": 20,
    "source": "A: The audio test passed with a simulated microphone, but we haven't tried the actual device.\nB: Those are separate checks. The simulation verifies the recording logic; a physical-device check is needed to confirm permissions and input on the computer.\nA: I'll record the two results separately.",
    "ask": "What additional check is needed?",
    "answer": "Access to a real microphone and recording input.",
    "distractors": [
      "Compare the simulated recording with another simulation using the same virtual input.",
      "Verify only that the microphone permission message is displayed in the interface.",
      "Test whether a previously recorded audio file can be played through the speakers."
    ],
    "why": "B distinguishes the simulation from a physical-device check, which must confirm microphone permission and actual audio input on the computer."
  },
  {
    "form": 23,
    "pos": 21,
    "source": "Student: The review shows that my sentence differs from the model, even though a teacher says it is also grammatically correct.\nTutor: An exact-answer system may reject valid alternatives. Compare your sentence with the model and report the alternative so the accepted answer set can be improved.\nStudent: I'll include the whole sentence.",
    "ask": "What limitation is identified?",
    "answer": "Exact matching may reject a valid alternative.",
    "distractors": [
      "The exact-answer system recognizes alternative wording but displays the wrong model.",
      "The model was changed after the student submitted the same answer.",
      "The system accepts every grammatical sentence even when it uses different words."
    ],
    "why": "The tutor notes that an exact-match checker can reject a grammatically valid alternative if that wording is not among the accepted answers."
  },
  {
    "form": 23,
    "pos": 22,
    "source": "Student: The review shows that my sentence differs from the model, even though a teacher says it is also grammatically correct.\nTutor: An exact-answer system may reject valid alternatives. Compare your sentence with the model and report the alternative so the accepted answer set can be improved.\nStudent: I'll include the whole sentence.",
    "ask": "What should the student report?",
    "answer": "The full valid alternative sentence.",
    "distractors": [
      "A shortened version showing only the words shared with the model.",
      "A list of words without their original order.",
      "The model answer copied into the feedback report."
    ],
    "why": "The tutor requests the alternative itself so it can be evaluated and added to the accepted-answer set; the student agrees to include the whole sentence."
  },
  {
    "form": 23,
    "pos": 23,
    "source": "A: Our reading passage has five questions, but three simply repeat phrases from the same sentence.\nB: Let's replace some with questions about the main idea, a relationship between paragraphs, or an inference supported by the passage.\nA: That would assess more than word matching.",
    "ask": "What weakness is identified?",
    "answer": "Several questions test the same literal detail.",
    "distractors": [
      "The five questions are distributed across paragraphs but have similar answer lengths.",
      "Most questions assess the main idea without checking any supporting detail.",
      "The questions require comparing information from several unrelated passages."
    ],
    "why": "A says three questions simply repeat phrases from the same sentence, so they disproportionately test literal detail rather than broader comprehension."
  },
  {
    "form": 23,
    "pos": 24,
    "source": "A: Our reading passage has five questions, but three simply repeat phrases from the same sentence.\nB: Let's replace some with questions about the main idea, a relationship between paragraphs, or an inference supported by the passage.\nA: That would assess more than word matching.",
    "ask": "What improvement is suggested?",
    "answer": "Assess different comprehension skills.",
    "distractors": [
      "Replace all the detail questions with unsupported opinion questions.",
      "Ask five questions about the main idea of the same paragraph.",
      "Increase the number of questions that use phrases copied directly from the text."
    ],
    "why": "B suggests including main-idea, paragraph-relationship and supported-inference questions, diversifying the comprehension processes being assessed."
  },
  {
    "form": 23,
    "pos": 25,
    "source": "Student: I want to practise listening under examination conditions, but I can currently replay each recording as often as I like.\nTeacher: Repeated playback is helpful during learning. For timed practice, use a mode that limits playback and saves transcripts for the review.\nStudent: I'll use the two modes for different purposes.",
    "ask": "What distinction is made?",
    "answer": "Learning practice versus timed examination practice.",
    "distractors": [
      "Practice with the transcript versus practice using only written questions.",
      "Learning a new vocabulary list versus reviewing previously learned vocabulary.",
      "Using recordings of conversations versus academic lectures."
    ],
    "why": "The teacher distinguishes repeated playback for learning from timed practice that limits playback to approximate examination conditions."
  },
  {
    "form": 23,
    "pos": 26,
    "source": "Student: I want to practise listening under examination conditions, but I can currently replay each recording as often as I like.\nTeacher: Repeated playback is helpful during learning. For timed practice, use a mode that limits playback and saves transcripts for the review.\nStudent: I'll use the two modes for different purposes.",
    "ask": "What restriction is suggested for timed practice?",
    "answer": "Limit playback and delay transcripts until review.",
    "distractors": [
      "Limit playback while displaying the transcript during the recording.",
      "Allow unlimited playback until the timer runs out, but hide the transcript.",
      "Delay the recording itself until after the answer review."
    ],
    "why": "For timed practice, the teacher recommends restricted playback and making transcripts available at the review stage, so the learner cannot rely on them while answering."
  }
];
for(const card of reviewedConversationsPackage25){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.ask!==card.ask||old.answer!==card.answer||old.type!=="Listen to a Conversation")throw Error("Conversation review source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}

// Internal snapshot for targeted conversation regression.
const listeningPracticeFormsConversation25Only=JSON.parse(JSON.stringify(listeningPracticeForms));
const reviewedAnnouncementsPackage25=[
  {
    "form": 0,
    "pos": 27,
    "source": "Attention, students using the science building. On Monday morning the main entrance will be closed while the automatic doors are replaced. Please enter through the courtyard door beside the bicycle racks. The laboratory timetable will remain unchanged. Anyone who needs step-free access should contact reception before arriving so staff can direct them to the accessible side entrance. The main entrance is expected to reopen by Tuesday afternoon.",
    "ask": "What is the announcement mainly about?",
    "answer": "A temporary change to building access.",
    "distractors": [
      "A change to the laboratory timetable during maintenance.",
      "A permanent relocation of the science building's reception.",
      "New accessibility requirements for all campus buildings."
    ],
    "why": "The announcement closes the main entrance for door replacement and directs users to alternative entrances while laboratory classes continue unchanged."
  },
  {
    "form": 0,
    "pos": 28,
    "source": "Attention, students using the science building. On Monday morning the main entrance will be closed while the automatic doors are replaced. Please enter through the courtyard door beside the bicycle racks. The laboratory timetable will remain unchanged. Anyone who needs step-free access should contact reception before arriving so staff can direct them to the accessible side entrance. The main entrance is expected to reopen by Tuesday afternoon.",
    "ask": "Which entrance should most students use on Monday morning?",
    "answer": "The courtyard door near the bicycle racks.",
    "distractors": [
      "The accessible side entrance after contacting reception.",
      "The main entrance after the morning laboratories begin.",
      "The door beside the building's reception desk."
    ],
    "why": "Most students are directed to the courtyard door near the bicycle racks; the side entrance is specifically offered to those requiring step-free access."
  },
  {
    "form": 0,
    "pos": 29,
    "source": "This is a reminder for students presenting at Friday's research conference. Please send your presentation slides to the organising team by Wednesday evening, even if you plan to bring your own laptop. We will test all files on the venue computers. Posters can be delivered to the registration desk from eight o'clock on Friday morning. Presenters who need extra setup time should email us before Thursday so we can arrange early access.",
    "ask": "Why must presenters send slides in advance?",
    "answer": "The organisers need to test the files on venue computers.",
    "distractors": [
      "To allow the organisers to review the research findings.",
      "To determine which presenters need extra setup time.",
      "To convert every presentation into a poster."
    ],
    "why": "Even presenters with their own laptops must send slides beforehand so the organising team can test all files on the venue computers."
  },
  {
    "form": 0,
    "pos": 30,
    "source": "This is a reminder for students presenting at Friday's research conference. Please send your presentation slides to the organising team by Wednesday evening, even if you plan to bring your own laptop. We will test all files on the venue computers. Posters can be delivered to the registration desk from eight o'clock on Friday morning. Presenters who need extra setup time should email us before Thursday so we can arrange early access.",
    "ask": "When can posters be delivered?",
    "answer": "From eight on Friday morning.",
    "distractors": [
      "On Wednesday evening with the presentation slides.",
      "On Thursday after requesting early access.",
      "On Friday after the first presentation has ended."
    ],
    "why": "The Wednesday deadline applies to slides, whereas posters may be delivered to the registration desk beginning at eight on Friday morning."
  },
  {
    "form": 0,
    "pos": 31,
    "source": "The campus garden's Saturday workshop has been moved indoors because heavy rain is forecast. Instead of planting seedlings, participants will learn how to plan a small growing area and prepare seed labels. Please meet in room fourteen of the community centre at ten, as originally scheduled. Gardening gloves will not be necessary, but bring a notebook if you have one. The outdoor planting session will be rearranged for a later date.",
    "ask": "Why has the workshop changed?",
    "answer": "Heavy rain is expected.",
    "distractors": [
      "The outdoor growing area is not ready for planting.",
      "The community centre is unavailable at the original time.",
      "The organisers have decided to change the workshop's theme permanently."
    ],
    "why": "The workshop is moved indoors because heavy rain is forecast. The original meeting time is retained and outdoor planting will be rescheduled."
  },
  {
    "form": 0,
    "pos": 32,
    "source": "The campus garden's Saturday workshop has been moved indoors because heavy rain is forecast. Instead of planting seedlings, participants will learn how to plan a small growing area and prepare seed labels. Please meet in room fourteen of the community centre at ten, as originally scheduled. Gardening gloves will not be necessary, but bring a notebook if you have one. The outdoor planting session will be rearranged for a later date.",
    "ask": "What activity will participants do instead of planting?",
    "answer": "Plan a growing area and prepare labels.",
    "distractors": [
      "Prepare the outdoor soil and plant seedlings under cover.",
      "Learn to use gardening gloves and outdoor equipment.",
      "Design a planting area and transplant seedlings immediately."
    ],
    "why": "Participants will plan a small growing area and prepare seed labels indoors; planting seedlings is reserved for a later outdoor session."
  },
  {
    "form": 0,
    "pos": 33,
    "source": "The campus lost-property office will be open on Saturday morning this month. Anyone collecting an item must describe it and provide identification. Items found after Friday afternoon will be processed on Monday rather than made available during the weekend.",
    "ask": "What is required to collect an item?",
    "answer": "A description and identification.",
    "distractors": [
      "A receipt and the date the item was lost.",
      "A description and the name of the person who found it.",
      "Identification and an appointment made on Friday."
    ],
    "why": "The lost-property office requires both a description of the item and identification from the claimant; no purchase receipt or appointment is specified."
  },
  {
    "form": 0,
    "pos": 34,
    "source": "The campus lost-property office will be open on Saturday morning this month. Anyone collecting an item must describe it and provide identification. Items found after Friday afternoon will be processed on Monday rather than made available during the weekend.",
    "ask": "When will items found late on Friday be processed?",
    "answer": "Monday.",
    "distractors": [
      "Saturday during the additional opening hours.",
      "Friday evening before the office closes.",
      "The following Saturday morning."
    ],
    "why": "Although the office opens on Saturdays this month, items found after Friday afternoon are not processed until Monday."
  },
  {
    "form": 1,
    "pos": 27,
    "source": "The language centre will offer additional pronunciation sessions next week. Beginners should register for the Monday group, while intermediate students can attend on Wednesday. Both groups meet in room nine at four in the afternoon. Registration closes on Friday because the centre must prepare individual materials.",
    "ask": "Why is registration required by Friday?",
    "answer": "To prepare materials for participants.",
    "distractors": [
      "To determine which level should meet in room nine.",
      "To confirm the centre's revised opening hours.",
      "To distribute materials before the Friday registration period ends."
    ],
    "why": "The centre must prepare individual materials for those registered, so it closes registration on Friday before the additional sessions take place."
  },
  {
    "form": 1,
    "pos": 28,
    "source": "The language centre will offer additional pronunciation sessions next week. Beginners should register for the Monday group, while intermediate students can attend on Wednesday. Both groups meet in room nine at four in the afternoon. Registration closes on Friday because the centre must prepare individual materials.",
    "ask": "When should intermediate learners attend?",
    "answer": "Wednesday at four.",
    "distractors": [
      "Monday at four.",
      "Wednesday at nine.",
      "Friday at four."
    ],
    "why": "Beginners meet Monday; intermediate students attend Wednesday. Both sessions use room nine at four in the afternoon."
  },
  {
    "form": 1,
    "pos": 29,
    "source": "Students travelling to the regional exhibition should collect their train tickets from the department office on Thursday. If you have already purchased your own ticket, bring the receipt instead. The department will reimburse the standard fare, but cannot cover first-class upgrades.",
    "ask": "What should students with their own tickets bring?",
    "answer": "Proof of payment.",
    "distractors": [
      "The original train ticket without a payment record.",
      "A replacement ticket collected from the department.",
      "A receipt for the department's ticket purchase."
    ],
    "why": "Students who have already bought their own ticket should bring its receipt rather than collecting a second ticket from the department."
  },
  {
    "form": 1,
    "pos": 30,
    "source": "Students travelling to the regional exhibition should collect their train tickets from the department office on Thursday. If you have already purchased your own ticket, bring the receipt instead. The department will reimburse the standard fare, but cannot cover first-class upgrades.",
    "ask": "Which expense will not be reimbursed?",
    "answer": "A first-class upgrade.",
    "distractors": [
      "The standard fare paid by a student directly.",
      "The standard portion of a first-class ticket.",
      "The fare of a ticket purchased before Thursday."
    ],
    "why": "The department reimburses the standard fare but explicitly excludes the additional cost of first-class upgrades."
  },
  {
    "form": 1,
    "pos": 31,
    "source": "Please note that the bicycle parking area near the west gate will be closed this weekend. A temporary rack has been installed behind the gym. Security staff will remove any bicycles left in the closed area before maintenance begins on Saturday morning.",
    "ask": "Where can bicycles be parked during the closure?",
    "answer": "Behind the gym.",
    "distractors": [
      "Near the west gate outside the closed rack.",
      "Beside the security office at the main entrance.",
      "In the regular parking area until maintenance finishes."
    ],
    "why": "The normal west-gate bicycle area is closed; the announcement names the temporary rack behind the gym as the alternative."
  },
  {
    "form": 1,
    "pos": 32,
    "source": "Please note that the bicycle parking area near the west gate will be closed this weekend. A temporary rack has been installed behind the gym. Security staff will remove any bicycles left in the closed area before maintenance begins on Saturday morning.",
    "ask": "Why must bicycles be removed by Saturday?",
    "answer": "Maintenance is about to begin.",
    "distractors": [
      "Security is moving bicycles to the temporary rack permanently.",
      "The west gate will reopen for a special event on Saturday.",
      "The temporary rack will be removed on Saturday morning."
    ],
    "why": "Maintenance begins Saturday morning and security will remove bicycles remaining in the closed area beforehand, so owners need to relocate them."
  },
  {
    "form": 1,
    "pos": 33,
    "source": "The student film society will screen its documentary twice on Friday. The earlier screening at two is reserved for school groups. Members and other visitors should attend the seven o'clock screening. Please reserve a free seat online because the screening room has limited capacity.",
    "ask": "Who is the afternoon screening intended for?",
    "answer": "School groups.",
    "distractors": [
      "Film society members who have reserved seats.",
      "Visitors who cannot attend at seven.",
      "Students helping to organise the documentary screening."
    ],
    "why": "The two o'clock screening is reserved specifically for school groups; members and other visitors are directed to the evening showing."
  },
  {
    "form": 1,
    "pos": 34,
    "source": "The student film society will screen its documentary twice on Friday. The earlier screening at two is reserved for school groups. Members and other visitors should attend the seven o'clock screening. Please reserve a free seat online because the screening room has limited capacity.",
    "ask": "Why should visitors reserve a seat?",
    "answer": "Space in the room is limited.",
    "distractors": [
      "Only society members can obtain a seat at the evening screening.",
      "The organisers need to determine whether to charge for admission.",
      "Seats are assigned according to the order in which visitors arrive."
    ],
    "why": "Although admission is free, the room has limited capacity, so advance online seat reservations help manage the number of attendees."
  },
  {
    "form": 2,
    "pos": 27,
    "source": "The library is introducing a quiet study floor during examination week. On the fourth floor, phone calls and group discussions will not be permitted. Collaborative workspaces on the ground floor will remain available without reservation. Students who need to attend online meetings should use the small booths near reception.",
    "ask": "Where should students hold group discussions?",
    "answer": "On the ground floor.",
    "distractors": [
      "On the fourth floor during examination week.",
      "In the small booths near reception.",
      "In a reserved room upstairs."
    ],
    "why": "The fourth floor is designated quiet; collaborative workspaces on the ground floor remain available without requiring a reservation."
  },
  {
    "form": 2,
    "pos": 28,
    "source": "The library is introducing a quiet study floor during examination week. On the fourth floor, phone calls and group discussions will not be permitted. Collaborative workspaces on the ground floor will remain available without reservation. Students who need to attend online meetings should use the small booths near reception.",
    "ask": "Who should use the small booths?",
    "answer": "Students attending online meetings.",
    "distractors": [
      "Students working on group projects in person.",
      "Students making silent individual study plans.",
      "Students who need a collaborative workspace for several people."
    ],
    "why": "The library identifies the booths near reception as the appropriate place for students who must participate in online meetings."
  },
  {
    "form": 2,
    "pos": 29,
    "source": "The engineering department is holding a demonstration of its new testing equipment on Wednesday. The demonstration will start at eleven, but anyone who wants to handle the equipment must attend a short safety briefing at ten thirty. Visitors who only wish to watch may arrive at eleven.",
    "ask": "Who needs to arrive early?",
    "answer": "People intending to use the equipment.",
    "distractors": [
      "Everyone attending the demonstration, including spectators.",
      "Only visitors who have used the equipment before.",
      "People who will observe the demonstration without handling anything."
    ],
    "why": "Those intending to handle the equipment must arrive for the 10:30 safety briefing. Spectators can arrive when the demonstration starts at eleven."
  },
  {
    "form": 2,
    "pos": 30,
    "source": "The engineering department is holding a demonstration of its new testing equipment on Wednesday. The demonstration will start at eleven, but anyone who wants to handle the equipment must attend a short safety briefing at ten thirty. Visitors who only wish to watch may arrive at eleven.",
    "ask": "What takes place at ten thirty?",
    "answer": "A safety briefing.",
    "distractors": [
      "The demonstration of the new testing equipment.",
      "A practice period for all spectators.",
      "Registration for a later equipment demonstration."
    ],
    "why": "The safety briefing begins at ten thirty and precedes the eleven o'clock demonstration; it is required for hands-on participants."
  },
  {
    "form": 2,
    "pos": 31,
    "source": "The university swimming pool will reopen on Monday after maintenance. The deep end will remain closed for another week while the final checks are completed. Swimming lessons for beginners will resume as normal in the shallow end. Advanced diving sessions will be rescheduled.",
    "ask": "Which activity is still affected?",
    "answer": "Advanced diving.",
    "distractors": [
      "Beginner swimming lessons.",
      "Recreational swimming in the shallow end.",
      "Swimming lessons scheduled after the final checks."
    ],
    "why": "The pool reopens and beginner lessons resume in the shallow end, but the deep end stays closed and advanced diving must be rescheduled."
  },
  {
    "form": 2,
    "pos": 32,
    "source": "The university swimming pool will reopen on Monday after maintenance. The deep end will remain closed for another week while the final checks are completed. Swimming lessons for beginners will resume as normal in the shallow end. Advanced diving sessions will be rescheduled.",
    "ask": "Why is the deep end unavailable?",
    "answer": "Final maintenance checks are pending.",
    "distractors": [
      "The deep end is reserved for beginner classes.",
      "Advanced diving instructors are unavailable for a week.",
      "The pool is waiting for new class registrations."
    ],
    "why": "The final maintenance checks have not yet been completed in the deep end, so that part remains unavailable for another week."
  },
  {
    "form": 2,
    "pos": 33,
    "source": "Applications for the summer volunteering programme close on the fifteenth. Please submit one reference from a teacher or employer together with your application. If the reference is delayed, submit the application on time and ask the referee to send the document separately within five days.",
    "ask": "What should applicants include?",
    "answer": "A reference.",
    "distractors": [
      "A list of every previous volunteer activity.",
      "A reference from both a teacher and an employer.",
      "A separate reference submitted five days before applying."
    ],
    "why": "The application must include one reference from a teacher or an employer, not one from each, with a specific exception for delayed references."
  },
  {
    "form": 2,
    "pos": 34,
    "source": "Applications for the summer volunteering programme close on the fifteenth. Please submit one reference from a teacher or employer together with your application. If the reference is delayed, submit the application on time and ask the referee to send the document separately within five days.",
    "ask": "What should someone do if a reference is delayed?",
    "answer": "Apply on time and arrange later delivery.",
    "distractors": [
      "Wait for the reference and submit the application five days late.",
      "Submit only the reference by the fifteenth and apply later.",
      "Submit the application on time and provide the reference at any future date."
    ],
    "why": "The applicant should meet the original application deadline even without the reference, then arrange separate delivery of the document within five days."
  },
  {
    "form": 3,
    "pos": 27,
    "source": "The design studio will remain open until eight on Thursdays during the final project period. Students using the cutting tools after five must sign in with the evening supervisor. Other workspaces remain available without additional registration. The new opening hours begin next week.",
    "ask": "What has changed?",
    "answer": "Thursday closing time is later.",
    "distractors": [
      "The studio will open later on Thursdays.",
      "Thursday cutting-tool sessions will end at five.",
      "All studio workspaces now require evening registration."
    ],
    "why": "During the final project period, Thursday opening hours extend until eight. The additional sign-in rule applies to cutting tools rather than every workspace."
  },
  {
    "form": 3,
    "pos": 28,
    "source": "The design studio will remain open until eight on Thursdays during the final project period. Students using the cutting tools after five must sign in with the evening supervisor. Other workspaces remain available without additional registration. The new opening hours begin next week.",
    "ask": "Who must sign in after five?",
    "answer": "Students using cutting tools.",
    "distractors": [
      "Everyone entering the studio after five.",
      "Students using ordinary workspaces after five.",
      "Students using the cutting tools before five only."
    ],
    "why": "Students using cutting tools after five must sign in with the evening supervisor; other workspaces require no extra registration."
  },
  {
    "form": 3,
    "pos": 29,
    "source": "A reminder to participants in the campus book exchange: bring your books to the collection table on Wednesday, even if you cannot attend the exchange itself. Books should be in readable condition. Any unclaimed items will be donated to the community library on Friday.",
    "ask": "What can people do if they cannot attend?",
    "answer": "Drop off books in advance.",
    "distractors": [
      "Ask the library to collect their books on Friday.",
      "Bring the books directly to the exchange after it finishes.",
      "Reserve books online instead of bringing their own."
    ],
    "why": "Participants may bring books to the Wednesday collection table in advance even if they cannot attend the exchange itself."
  },
  {
    "form": 3,
    "pos": 30,
    "source": "A reminder to participants in the campus book exchange: bring your books to the collection table on Wednesday, even if you cannot attend the exchange itself. Books should be in readable condition. Any unclaimed items will be donated to the community library on Friday.",
    "ask": "What will happen to unclaimed books?",
    "answer": "They will be donated.",
    "distractors": [
      "They will be returned to their original owners on Friday.",
      "They will be sold to support the exchange.",
      "They will be saved for the next campus book exchange."
    ],
    "why": "Unclaimed books will be donated to the community library on Friday, rather than being returned or retained for another exchange."
  },
  {
    "form": 3,
    "pos": 31,
    "source": "The careers office is offering twenty-minute practice interviews on Monday and Tuesday. Students should choose a job advertisement and send it to the adviser at least one day before their appointment. This allows the adviser to prepare relevant questions rather than use the same interview for everyone.",
    "ask": "Why submit an advertisement beforehand?",
    "answer": "To help the adviser tailor questions.",
    "distractors": [
      "To check whether the advertised job is still available.",
      "To decide whether the student is eligible for the job.",
      "To prepare a single standard interview for all participants."
    ],
    "why": "The adviser needs the chosen job advertisement at least a day early to prepare questions relevant to that particular role rather than using a generic interview."
  },
  {
    "form": 3,
    "pos": 32,
    "source": "The careers office is offering twenty-minute practice interviews on Monday and Tuesday. Students should choose a job advertisement and send it to the adviser at least one day before their appointment. This allows the adviser to prepare relevant questions rather than use the same interview for everyone.",
    "ask": "How long are the sessions?",
    "answer": "Twenty minutes.",
    "distractors": [
      "One hour.",
      "Ten minutes.",
      "Thirty minutes."
    ],
    "why": "The careers office explicitly offers twenty-minute practice interviews on Monday and Tuesday; the advance deadline for sending advertisements is separate."
  },
  {
    "form": 3,
    "pos": 33,
    "source": "The pedestrian bridge near the music building will be closed from six this evening for an inspection. Use the path beside the administration building as an alternative. The bridge is expected to reopen tomorrow, but further updates will be posted if repairs are required.",
    "ask": "What is the reason for the closure?",
    "answer": "An inspection.",
    "distractors": [
      "A repair has already been confirmed after an earlier inspection.",
      "A new pedestrian route is being constructed across the bridge.",
      "An event at the music building requires closing the bridge."
    ],
    "why": "The bridge closes at six for an inspection; repairs may be needed later, but their necessity has not yet been established."
  },
  {
    "form": 3,
    "pos": 34,
    "source": "The pedestrian bridge near the music building will be closed from six this evening for an inspection. Use the path beside the administration building as an alternative. The bridge is expected to reopen tomorrow, but further updates will be posted if repairs are required.",
    "ask": "Where should pedestrians go instead?",
    "answer": "Along the administration building.",
    "distractors": [
      "Beside the music building across the closed bridge.",
      "Through the administration building's main reception.",
      "Along the bridge until the inspection begins tomorrow."
    ],
    "why": "The notice directs pedestrians to the path beside the administration building as the alternative to the closed bridge."
  },
  {
    "form": 4,
    "pos": 27,
    "source": "The mathematics support centre has added a drop-in session on Friday afternoon. Students do not need to book, but should bring a question or an attempted solution. Staff can explain a method and help identify errors; they will not complete graded assignments on a student's behalf.",
    "ask": "What should students bring?",
    "answer": "A question or attempted solution.",
    "distractors": [
      "A completed graded assignment for staff to mark.",
      "A booking confirmation and a list of topics.",
      "A textbook chapter without a specific problem to discuss."
    ],
    "why": "The drop-in requires no booking, but students should arrive with a question or their own attempted solution so staff can help with the difficulty."
  },
  {
    "form": 4,
    "pos": 28,
    "source": "The mathematics support centre has added a drop-in session on Friday afternoon. Students do not need to book, but should bring a question or an attempted solution. Staff can explain a method and help identify errors; they will not complete graded assignments on a student's behalf.",
    "ask": "What will staff not do?",
    "answer": "Complete assessed work for students.",
    "distractors": [
      "Explain the method used to solve a problem.",
      "Identify errors in the student's own attempt.",
      "Offer guidance on an attempted solution."
    ],
    "why": "The centre offers explanations and error identification but will not do graded assignments on behalf of students, preserving responsibility for assessed work."
  },
  {
    "form": 4,
    "pos": 29,
    "source": "All participants in the campus photography competition must submit their images by Sunday evening. Each person may enter up to three photographs. Please include a short caption explaining where each image was taken. Images showing identifiable people require permission from those people before submission.",
    "ask": "How many photographs can each participant enter?",
    "answer": "Up to three.",
    "distractors": [
      "One photograph per location without an overall limit.",
      "Exactly three photographs.",
      "Two photographs and one caption."
    ],
    "why": "Each entrant may submit a maximum of three photographs. The announcement does not require every participant to submit all three."
  },
  {
    "form": 4,
    "pos": 30,
    "source": "All participants in the campus photography competition must submit their images by Sunday evening. Each person may enter up to three photographs. Please include a short caption explaining where each image was taken. Images showing identifiable people require permission from those people before submission.",
    "ask": "When is additional permission needed?",
    "answer": "When identifiable people appear in an image.",
    "distractors": [
      "When an image was taken away from campus.",
      "When a participant submits three photographs.",
      "When the caption identifies where an image was taken."
    ],
    "why": "Extra permission is required from people who can be identified in a photograph, not simply because of its location, caption or submission count."
  },
  {
    "form": 4,
    "pos": 31,
    "source": "The campus café will introduce a reusable cup scheme on Monday. Customers pay a small deposit when borrowing a cup and receive the deposit back when returning it to any participating café. Cups can be returned without buying another drink. Personal reusable cups are also welcome.",
    "ask": "How can customers recover their deposit?",
    "answer": "Return the borrowed cup.",
    "distractors": [
      "Buy another drink using the same borrowed cup.",
      "Exchange the borrowed cup for a personal reusable cup.",
      "Present the original purchase receipt without returning the cup."
    ],
    "why": "The deposit is refunded on return of the borrowed cup, and another drink purchase is not necessary to recover it."
  },
  {
    "form": 4,
    "pos": 32,
    "source": "The campus café will introduce a reusable cup scheme on Monday. Customers pay a small deposit when borrowing a cup and receive the deposit back when returning it to any participating café. Cups can be returned without buying another drink. Personal reusable cups are also welcome.",
    "ask": "Where may they return a borrowed cup?",
    "answer": "At any participating café.",
    "distractors": [
      "Only at the café where the cup was borrowed.",
      "At any campus outlet, whether or not it joins the scheme.",
      "Only at a café when buying another drink."
    ],
    "why": "The notice allows return to any café participating in the scheme, regardless of the original borrowing location or whether another drink is purchased."
  },
  {
    "form": 4,
    "pos": 33,
    "source": "The archive's reading room will open two hours later than usual on Tuesday because of staff training. Researchers with morning bookings may keep their reserved documents until the following day. Please contact the archive if the revised hours prevent you from visiting.",
    "ask": "Why is the opening time changing?",
    "answer": "Staff training is scheduled.",
    "distractors": [
      "The archive is carrying out building maintenance.",
      "Morning document reservations are being reorganised.",
      "Staff will be attending a public research workshop."
    ],
    "why": "The reading room opens two hours late on Tuesday because staff training is scheduled, not because researchers' bookings have been cancelled."
  },
  {
    "form": 4,
    "pos": 34,
    "source": "The archive's reading room will open two hours later than usual on Tuesday because of staff training. Researchers with morning bookings may keep their reserved documents until the following day. Please contact the archive if the revised hours prevent you from visiting.",
    "ask": "What accommodation is offered to morning visitors?",
    "answer": "Their documents can remain reserved until the next day.",
    "distractors": [
      "They may enter the reading room before it officially opens.",
      "They may take reserved documents home overnight.",
      "Their documents will automatically be transferred to a different archive."
    ],
    "why": "Researchers with morning bookings can keep their documents reserved until the following day if the later opening affects their visit."
  },
  {
    "form": 5,
    "pos": 27,
    "source": "The student health centre will run an information session on managing examination stress next Tuesday. It is an educational workshop rather than an individual counselling appointment. Students seeking personal support can book a separate appointment through the centre's website.",
    "ask": "What kind of event is advertised?",
    "answer": "An educational group workshop.",
    "distractors": [
      "A series of private counselling appointments.",
      "A workshop for training new health-centre counsellors.",
      "An individual assessment followed by a group consultation."
    ],
    "why": "The health centre advertises an educational session about examination stress, explicitly distinguishing it from an individual counselling appointment."
  },
  {
    "form": 5,
    "pos": 28,
    "source": "The student health centre will run an information session on managing examination stress next Tuesday. It is an educational workshop rather than an individual counselling appointment. Students seeking personal support can book a separate appointment through the centre's website.",
    "ask": "How can someone seek individual support?",
    "answer": "Book a separate appointment online.",
    "distractors": [
      "Attend the group session and wait for an individual assessment afterward.",
      "Ask the workshop organiser to convert the group session into a private appointment.",
      "Register for the workshop twice through the website."
    ],
    "why": "Students wanting personal support are directed to book a separate appointment via the health centre's website instead of relying on the educational group session."
  },
  {
    "form": 5,
    "pos": 29,
    "source": "A collection point for used electronic devices will be available outside the engineering building on Friday. Please remove personal information from devices before bringing them. The collection team accepts small computers, phones and cables, but cannot take large household appliances.",
    "ask": "What should people do before donating a device?",
    "answer": "Remove personal data.",
    "distractors": [
      "Separate the device from its cables before arrival.",
      "Register each device at the engineering office in advance.",
      "Remove the device's battery regardless of its condition."
    ],
    "why": "The notice specifically requests removal of personal information from devices before donation; the collection point is outside the engineering building on Friday."
  },
  {
    "form": 5,
    "pos": 30,
    "source": "A collection point for used electronic devices will be available outside the engineering building on Friday. Please remove personal information from devices before bringing them. The collection team accepts small computers, phones and cables, but cannot take large household appliances.",
    "ask": "Which item is not accepted?",
    "answer": "A large household appliance.",
    "distractors": [
      "A small desktop computer.",
      "A phone with its personal data removed.",
      "An electronic device cable."
    ],
    "why": "The team accepts small computers, phones and cables but excludes large household appliances from this collection."
  },
  {
    "form": 5,
    "pos": 31,
    "source": "The theatre group is looking for volunteers to help with costumes for its winter production. Sewing experience is helpful but not essential. A short introductory session will take place on Wednesday, where volunteers can choose tasks that suit their skills. Sign up at the arts office.",
    "ask": "What experience is required?",
    "answer": "No prior sewing experience is essential.",
    "distractors": [
      "Previous sewing experience in a theatre production.",
      "Completion of a costume-design course.",
      "Experience with at least one specific costume task."
    ],
    "why": "Sewing experience is described as helpful but not essential, so volunteers without previous sewing experience may sign up."
  },
  {
    "form": 5,
    "pos": 32,
    "source": "The theatre group is looking for volunteers to help with costumes for its winter production. Sewing experience is helpful but not essential. A short introductory session will take place on Wednesday, where volunteers can choose tasks that suit their skills. Sign up at the arts office.",
    "ask": "What happens at the introductory session?",
    "answer": "Volunteers choose suitable tasks.",
    "distractors": [
      "Volunteers must demonstrate their sewing skills before they can join.",
      "Volunteers receive their final costume assignments without choosing.",
      "Volunteers will register for a separate winter production."
    ],
    "why": "The introductory session allows volunteers to select costume tasks suited to their individual skills rather than requiring everyone to perform the same work."
  },
  {
    "form": 5,
    "pos": 33,
    "source": "Students who wish to attend the visiting researcher's seminar should register by Tuesday. The talk will be streamed for people who cannot attend in person, but questions from online participants must be submitted through the moderator. The recording will be available for one week afterwards.",
    "ask": "How can online participants ask questions?",
    "answer": "Through the moderator.",
    "distractors": [
      "By asking the visiting researcher directly during the stream.",
      "By emailing questions only after the recording has expired.",
      "By submitting questions to the registration office before Tuesday."
    ],
    "why": "The announcement says online participants must submit questions through the moderator, while the talk itself is streamed for remote access."
  },
  {
    "form": 5,
    "pos": 34,
    "source": "Students who wish to attend the visiting researcher's seminar should register by Tuesday. The talk will be streamed for people who cannot attend in person, but questions from online participants must be submitted through the moderator. The recording will be available for one week afterwards.",
    "ask": "How long will the recording remain available?",
    "answer": "One week.",
    "distractors": [
      "Until the end of the seminar day.",
      "Until the registration deadline on Tuesday.",
      "For one month after the seminar."
    ],
    "why": "The seminar recording remains available for one week after the event; registration by Tuesday is a separate deadline."
  },
  {
    "form": 6,
    "pos": 27,
    "source": "The sports centre will host a beginner climbing session on Saturday. All necessary equipment is provided, but participants should wear flexible clothing and arrive fifteen minutes early for a safety introduction. Anyone under eighteen must bring the required guardian permission form.",
    "ask": "What is provided?",
    "answer": "Climbing equipment.",
    "distractors": [
      "Flexible clothing for every participant.",
      "Guardian permission forms for all participants.",
      "Transportation to the sports centre."
    ],
    "why": "The sports centre supplies all climbing equipment, while participants are responsible for suitable clothing and any required guardian permission form."
  },
  {
    "form": 6,
    "pos": 28,
    "source": "The sports centre will host a beginner climbing session on Saturday. All necessary equipment is provided, but participants should wear flexible clothing and arrive fifteen minutes early for a safety introduction. Anyone under eighteen must bring the required guardian permission form.",
    "ask": "Why arrive early?",
    "answer": "For a safety introduction.",
    "distractors": [
      "To collect clothing from the sports centre.",
      "To complete a preliminary climbing exercise without instruction.",
      "To reserve equipment before the main session begins."
    ],
    "why": "Participants must arrive fifteen minutes before the beginner climbing session for a safety introduction, not to obtain equipment independently."
  },
  {
    "form": 6,
    "pos": 29,
    "source": "The language laboratory computers will be unavailable on Friday morning for an update. Students can still access the online exercises from their own devices. Headsets may be borrowed from reception, but must be returned before closing time.",
    "ask": "What remains accessible?",
    "answer": "Online exercises from personal devices.",
    "distractors": [
      "The laboratory computers through a remote connection.",
      "The laboratory computers during the update if students bring headsets.",
      "Only previously downloaded exercises without internet access."
    ],
    "why": "Although the laboratory computers will be unavailable Friday morning, students can access the online exercises using their own devices."
  },
  {
    "form": 6,
    "pos": 30,
    "source": "The language laboratory computers will be unavailable on Friday morning for an update. Students can still access the online exercises from their own devices. Headsets may be borrowed from reception, but must be returned before closing time.",
    "ask": "What condition applies to headsets?",
    "answer": "Return them before closing.",
    "distractors": [
      "They must be reserved before Friday morning.",
      "They can only be used with laboratory computers.",
      "They must be returned before the next day's opening time."
    ],
    "why": "Students may borrow headsets from reception, provided they return them before closing time that day."
  },
  {
    "form": 6,
    "pos": 31,
    "source": "A careers workshop next Wednesday will focus on writing a concise CV. Bring a draft if you have one, but attendance is open to students who have not started. Individual feedback sessions will be offered separately after the workshop through the booking system.",
    "ask": "Who can attend?",
    "answer": "Students with or without a draft.",
    "distractors": [
      "Only students who have finished their CV draft.",
      "Only students with an individual consultation booking.",
      "Students who have already received feedback on a CV."
    ],
    "why": "The careers workshop is open even to students who have not started a CV; a draft is useful to bring but is not an admission requirement."
  },
  {
    "form": 6,
    "pos": 32,
    "source": "A careers workshop next Wednesday will focus on writing a concise CV. Bring a draft if you have one, but attendance is open to students who have not started. Individual feedback sessions will be offered separately after the workshop through the booking system.",
    "ask": "How can students obtain individual feedback?",
    "answer": "Book a separate session.",
    "distractors": [
      "Ask the workshop leader to review each draft during the group workshop.",
      "Submit a draft with the workshop registration form.",
      "Wait for written comments to be sent to every attendee automatically."
    ],
    "why": "The announcement says individual feedback will be offered separately and must be arranged through the booking system after the workshop."
  },
  {
    "form": 6,
    "pos": 33,
    "source": "The main entrance to the exhibition closes at seven tonight, one hour before the exhibition itself ends. Visitors already inside may stay until eight. Anyone arriving after seven should return during tomorrow's opening hours rather than use the staff entrance.",
    "ask": "When does the exhibition end?",
    "answer": "Eight tonight.",
    "distractors": [
      "Seven tonight.",
      "Seven tomorrow evening.",
      "One hour after tomorrow's opening time."
    ],
    "why": "The main entrance closes at seven, but the exhibition continues for another hour until eight for visitors who have already entered."
  },
  {
    "form": 6,
    "pos": 34,
    "source": "The main entrance to the exhibition closes at seven tonight, one hour before the exhibition itself ends. Visitors already inside may stay until eight. Anyone arriving after seven should return during tomorrow's opening hours rather than use the staff entrance.",
    "ask": "Who can remain after seven?",
    "answer": "Visitors already inside.",
    "distractors": [
      "Visitors who arrive at the main entrance between seven and eight.",
      "Visitors who have permission to enter through the staff door.",
      "Visitors with an advance booking for tomorrow."
    ],
    "why": "People already inside when the main entrance closes at seven may stay until eight; new arrivals after seven must return another day."
  },
  {
    "form": 7,
    "pos": 27,
    "source": "The workshop on repairing household items starts at eleven in the community centre. Participants may bring one small non-electrical item, such as a torn bag or loose chair joint. Please do not bring appliances requiring mains electricity; the workshop is not equipped for electrical repairs.",
    "ask": "What can participants bring?",
    "answer": "A small non-electrical item.",
    "distractors": [
      "Several small electrical appliances needing simple repairs.",
      "One large piece of furniture needing a structural repair.",
      "One small appliance that requires mains electricity."
    ],
    "why": "Participants may bring one small non-electrical object, such as a torn bag or loose chair joint; mains-powered appliances are explicitly excluded."
  },
  {
    "form": 7,
    "pos": 28,
    "source": "The workshop on repairing household items starts at eleven in the community centre. Participants may bring one small non-electrical item, such as a torn bag or loose chair joint. Please do not bring appliances requiring mains electricity; the workshop is not equipped for electrical repairs.",
    "ask": "Why are electrical appliances excluded?",
    "answer": "The workshop lacks suitable repair facilities.",
    "distractors": [
      "Electrical repairs take longer than all non-electrical repairs.",
      "The centre is reserved for electrical training on a different day.",
      "Participants are expected to bring their own electrical testing equipment."
    ],
    "why": "The workshop is not equipped to undertake electrical repairs, so it only accepts suitable non-electrical household items."
  },
  {
    "form": 7,
    "pos": 29,
    "source": "The university bus service will operate an additional departure at seven thirty on Monday mornings this month. It is intended to reduce crowding on the eight o'clock bus. No extra ticket is required, and the new departure follows the normal route.",
    "ask": "Why add a departure?",
    "answer": "To reduce crowding.",
    "distractors": [
      "To shorten the journey along the usual bus route.",
      "To provide a new service to an area without public transport.",
      "To replace the eight o'clock departure for the whole month."
    ],
    "why": "The additional seven-thirty bus is intended to relieve crowding on the existing eight o'clock departure, not replace that service."
  },
  {
    "form": 7,
    "pos": 30,
    "source": "The university bus service will operate an additional departure at seven thirty on Monday mornings this month. It is intended to reduce crowding on the eight o'clock bus. No extra ticket is required, and the new departure follows the normal route.",
    "ask": "What remains unchanged?",
    "answer": "The usual route and ticket arrangements.",
    "distractors": [
      "The departure times of every service on Monday mornings.",
      "The number of passengers on the eight o'clock departure.",
      "The number of buses in service this month."
    ],
    "why": "The new bus follows the normal route and requires no extra ticket; the departure timetable changes by adding another service."
  },
  {
    "form": 7,
    "pos": 31,
    "source": "The writing centre has introduced a group session on organising research essays. Participants should bring an outline or a research question. The session focuses on planning rather than grammar correction, so students seeking sentence-level feedback should book an individual consultation.",
    "ask": "What is the group's focus?",
    "answer": "Organising and planning essays.",
    "distractors": [
      "Correcting grammatical errors in finished essays.",
      "Evaluating completed research projects against marking criteria.",
      "Finding and formatting references for research reports."
    ],
    "why": "The writing-centre group session helps organise research essays and develop plans from outlines or research questions, rather than correcting sentences."
  },
  {
    "form": 7,
    "pos": 32,
    "source": "The writing centre has introduced a group session on organising research essays. Participants should bring an outline or a research question. The session focuses on planning rather than grammar correction, so students seeking sentence-level feedback should book an individual consultation.",
    "ask": "Who should book an individual consultation?",
    "answer": "Students needing sentence-level feedback.",
    "distractors": [
      "Students who have not yet written a research essay outline.",
      "Students who want help choosing a research question.",
      "Students who need advice on the overall organisation of an essay."
    ],
    "why": "Students seeking feedback on individual sentences should book a separate consultation, because the group session concentrates on planning and organisation."
  },
  {
    "form": 7,
    "pos": 33,
    "source": "A notice for residents of the north accommodation block: water will be unavailable from nine until eleven on Thursday while a valve is replaced. Please fill drinking water containers beforehand. The laundry room in the south block will remain open during the work.",
    "ask": "When is water unavailable?",
    "answer": "Thursday from nine to eleven.",
    "distractors": [
      "Wednesday from nine to eleven.",
      "Thursday from eleven until one.",
      "Thursday from seven until nine."
    ],
    "why": "The north accommodation block will have no water from nine to eleven on Thursday while the valve is replaced."
  },
  {
    "form": 7,
    "pos": 34,
    "source": "A notice for residents of the north accommodation block: water will be unavailable from nine until eleven on Thursday while a valve is replaced. Please fill drinking water containers beforehand. The laundry room in the south block will remain open during the work.",
    "ask": "What should residents do in advance?",
    "answer": "Store drinking water.",
    "distractors": [
      "Move their laundry to the south block the day before.",
      "Collect drinking water from the south laundry room during the closure.",
      "Arrange to have their water containers filled after eleven."
    ],
    "why": "Residents are asked to fill drinking-water containers beforehand so they have a supply during the two-hour interruption."
  },
  {
    "form": 8,
    "pos": 27,
    "source": "The central computer room will remain open until ten during the final assessment week. Students working after eight should enter through the side door and show their campus cards. The main entrance will close at its regular time, and visitors without university identification cannot enter after eight.",
    "ask": "How can students enter after eight?",
    "answer": "Use the side door and show a campus card.",
    "distractors": [
      "Use the main entrance and present a campus card.",
      "Use the side door with any form of personal identification.",
      "Enter through the main entrance before it closes at ten."
    ],
    "why": "After eight, students must use the side door and show their campus cards because the main entrance closes at its regular time."
  },
  {
    "form": 8,
    "pos": 28,
    "source": "The central computer room will remain open until ten during the final assessment week. Students working after eight should enter through the side door and show their campus cards. The main entrance will close at its regular time, and visitors without university identification cannot enter after eight.",
    "ask": "Who cannot enter late?",
    "answer": "Visitors without university identification.",
    "distractors": [
      "Students whose classes finish after eight.",
      "Students who have not reserved a computer in advance.",
      "University students using the computer room for final assessments."
    ],
    "why": "The notice bars visitors without university identification after eight; students who present their campus cards may still use the side entrance."
  },
  {
    "form": 8,
    "pos": 29,
    "source": "The campus orchestra invites students to an open rehearsal on Friday. You do not need to play an instrument to attend. Visitors may observe the first hour, after which the musicians will continue working privately on the final programme.",
    "ask": "Who may attend the open session?",
    "answer": "Students regardless of musical experience.",
    "distractors": [
      "Students who have played in an orchestra before.",
      "Only students enrolled in a music course.",
      "Students who plan to join the orchestra as performers."
    ],
    "why": "The open rehearsal is available to students even if they do not play an instrument, so musical experience is not a requirement for attendance."
  },
  {
    "form": 8,
    "pos": 30,
    "source": "The campus orchestra invites students to an open rehearsal on Friday. You do not need to play an instrument to attend. Visitors may observe the first hour, after which the musicians will continue working privately on the final programme.",
    "ask": "Why must visitors leave after an hour?",
    "answer": "The orchestra will continue private rehearsal.",
    "distractors": [
      "The musicians need the room for a different public event.",
      "The rehearsal ends completely after the first hour.",
      "Visitors must take part in an instrument lesson in another room."
    ],
    "why": "Visitors can watch the first hour, after which the orchestra rehearses the final programme privately, so the open portion ends earlier than the rehearsal itself."
  },
  {
    "form": 8,
    "pos": 31,
    "source": "Applications for the student innovation fund must include a one-page description of the problem and an estimated budget. A complete prototype is not required. Shortlisted applicants will be invited to explain their ideas in person the following month.",
    "ask": "What is not required at application?",
    "answer": "A complete prototype.",
    "distractors": [
      "An estimated budget for the proposed project.",
      "A description of the problem the project addresses.",
      "A one-page summary submitted with the application."
    ],
    "why": "The application requires a one-page problem description and estimated budget, but a completed prototype is explicitly unnecessary at that stage."
  },
  {
    "form": 8,
    "pos": 32,
    "source": "Applications for the student innovation fund must include a one-page description of the problem and an estimated budget. A complete prototype is not required. Shortlisted applicants will be invited to explain their ideas in person the following month.",
    "ask": "What happens to shortlisted applicants?",
    "answer": "They present their ideas in person.",
    "distractors": [
      "They receive funding automatically the following month.",
      "They submit a complete prototype before being contacted.",
      "They must rewrite the proposal in a longer document immediately."
    ],
    "why": "Shortlisted applicants will be invited the following month to explain their ideas in person; being shortlisted does not itself guarantee funding."
  },
  {
    "form": 8,
    "pos": 33,
    "source": "The campus mailroom will close early on Friday for an inventory check. Parcels that arrive after three will be available on Monday. If you receive an urgent delivery notification, contact the mailroom before travelling there, because collection outside opening hours is not guaranteed.",
    "ask": "When can late Friday parcels usually be collected?",
    "answer": "Monday.",
    "distractors": [
      "Friday after the inventory check.",
      "Saturday morning during special collection hours.",
      "Tuesday after the inventory is completed."
    ],
    "why": "Parcels arriving after three on Friday become available on Monday because of the early mailroom closure for inventory."
  },
  {
    "form": 8,
    "pos": 34,
    "source": "The campus mailroom will close early on Friday for an inventory check. Parcels that arrive after three will be available on Monday. If you receive an urgent delivery notification, contact the mailroom before travelling there, because collection outside opening hours is not guaranteed.",
    "ask": "What should urgent recipients do?",
    "answer": "Contact the mailroom first.",
    "distractors": [
      "Travel to the mailroom as soon as the notification arrives.",
      "Wait outside until staff can release the parcel.",
      "Ask the delivery company to arrange collection from the mailroom."
    ],
    "why": "The notice advises contacting the mailroom before travelling there if an urgent notification arrives, since collection outside opening hours is not guaranteed."
  },
  {
    "form": 9,
    "pos": 27,
    "source": "The student union is replacing its online membership system this weekend. Existing members will keep their accounts, but the first time they sign in next week they will be asked to create a new password. No new registration is necessary.",
    "ask": "What should existing members expect?",
    "answer": "A password change on their first sign-in.",
    "distractors": [
      "They must submit a new membership application.",
      "They must use their current password without changing it.",
      "They will receive a new membership account automatically."
    ],
    "why": "Existing accounts are retained, but members must create a new password the first time they sign into the replacement system next week."
  },
  {
    "form": 9,
    "pos": 28,
    "source": "The student union is replacing its online membership system this weekend. Existing members will keep their accounts, but the first time they sign in next week they will be asked to create a new password. No new registration is necessary.",
    "ask": "When will the replacement happen?",
    "answer": "This weekend.",
    "distractors": [
      "During the first sign-in next week.",
      "At the end of next month.",
      "During the first new member registration."
    ],
    "why": "The system replacement itself takes place this weekend; the password-change requirement applies when existing members sign in next week."
  },
  {
    "form": 9,
    "pos": 29,
    "source": "The campus garden will distribute seedlings on Friday from noon. The plants are free, but each student may collect only two so that supplies reach more people. Please bring a container to carry the seedlings, as the organisers have limited packaging.",
    "ask": "Why is there a limit of two?",
    "answer": "To share the plants among more students.",
    "distractors": [
      "To ensure that each student receives two different varieties.",
      "To fit every student's plants into the available packaging.",
      "To reserve all remaining seedlings for a later event."
    ],
    "why": "The organisers limit each student to two free seedlings so the available supply can be distributed among a greater number of people."
  },
  {
    "form": 9,
    "pos": 30,
    "source": "The campus garden will distribute seedlings on Friday from noon. The plants are free, but each student may collect only two so that supplies reach more people. Please bring a container to carry the seedlings, as the organisers have limited packaging.",
    "ask": "What should students bring?",
    "answer": "A container for carrying plants.",
    "distractors": [
      "A receipt proving their eligibility for free plants.",
      "A gardening tool to help remove the seedlings.",
      "A label explaining where the plants will be grown."
    ],
    "why": "Students should provide their own carrying container because the organisers have only a limited supply of packaging for the seedlings."
  },
  {
    "form": 9,
    "pos": 31,
    "source": "The sociology seminar will begin with a short discussion of the assigned article. Students who cannot access the article should contact the lecturer before Wednesday. A printed copy is also available at the library's reserve desk; it cannot be borrowed overnight.",
    "ask": "What happens at the beginning of the seminar?",
    "answer": "Discussion of the article.",
    "distractors": [
      "A lecture introducing the next assigned article.",
      "A check of whether every student has borrowed the library copy.",
      "An individual written assessment of the assigned reading."
    ],
    "why": "The seminar opens with a short discussion of the assigned article; students who cannot access it are asked to contact the lecturer in advance."
  },
  {
    "form": 9,
    "pos": 32,
    "source": "The sociology seminar will begin with a short discussion of the assigned article. Students who cannot access the article should contact the lecturer before Wednesday. A printed copy is also available at the library's reserve desk; it cannot be borrowed overnight.",
    "ask": "What restriction applies to the library copy?",
    "answer": "It cannot be taken overnight.",
    "distractors": [
      "It can only be read during the seminar.",
      "It must be collected from the lecturer by Wednesday.",
      "It is available only through an online library account."
    ],
    "why": "The printed article is available at the library's reserve desk, but students cannot borrow that copy overnight."
  },
  {
    "form": 9,
    "pos": 33,
    "source": "The cycle repair station outside the student centre will be staffed on Monday and Thursday afternoons. Staff can demonstrate simple adjustments, but major mechanical repairs should be taken to a professional shop. You do not need an appointment for the demonstrations.",
    "ask": "What service is offered?",
    "answer": "Demonstrations of simple adjustments.",
    "distractors": [
      "Major mechanical repairs to damaged bicycles.",
      "A booking service for appointments at professional repair shops.",
      "A complete inspection of every bicycle brought to the station."
    ],
    "why": "The staff can demonstrate simple bicycle adjustments, while major mechanical repairs should be handled by a professional shop."
  },
  {
    "form": 9,
    "pos": 34,
    "source": "The cycle repair station outside the student centre will be staffed on Monday and Thursday afternoons. Staff can demonstrate simple adjustments, but major mechanical repairs should be taken to a professional shop. You do not need an appointment for the demonstrations.",
    "ask": "What is unnecessary for demonstrations?",
    "answer": "An appointment.",
    "distractors": [
      "Bringing a bicycle if a demonstration involves an adjustment.",
      "Attending during one of the staffed afternoon sessions.",
      "Using the repair station outside the student centre."
    ],
    "why": "No appointment is needed for the simple adjustment demonstrations, although staff are present only on Monday and Thursday afternoons."
  },
  {
    "form": 10,
    "pos": 27,
    "source": "The campus shop will stop providing disposable bags next month. Customers may bring their own bags or purchase a reusable one at the till. The change applies to all departments, including the stationery section, but does not affect online delivery packaging.",
    "ask": "What will change?",
    "answer": "Disposable bags will no longer be supplied in the shop.",
    "distractors": [
      "Reusable bags will no longer be sold at the till.",
      "Customers must use disposable bags for stationery purchases.",
      "All packaging for online deliveries will become reusable."
    ],
    "why": "From next month, the shop stops supplying disposable bags in all departments; customers can bring bags or buy a reusable one."
  },
  {
    "form": 10,
    "pos": 28,
    "source": "The campus shop will stop providing disposable bags next month. Customers may bring their own bags or purchase a reusable one at the till. The change applies to all departments, including the stationery section, but does not affect online delivery packaging.",
    "ask": "What is unaffected?",
    "answer": "Online delivery packaging.",
    "distractors": [
      "The supply of disposable bags in the stationery section.",
      "The availability of disposable bags at the till.",
      "The requirement to bring a bag when shopping in person."
    ],
    "why": "The policy applies to the physical shop, including stationery, but the announcement explicitly exempts online delivery packaging."
  },
  {
    "form": 10,
    "pos": 29,
    "source": "Students participating in the debate tournament should arrive by nine to confirm their teams. The first round begins at ten. Team members who cannot arrive by nine must notify the organiser in advance so their team can still be included in the schedule.",
    "ask": "Why arrive at nine?",
    "answer": "To confirm teams.",
    "distractors": [
      "To begin the first round of debates.",
      "To attend an hour-long practice debate before the tournament.",
      "To receive the results of the first round."
    ],
    "why": "Participants should arrive by nine for team confirmation; the first debate round begins separately at ten."
  },
  {
    "form": 10,
    "pos": 30,
    "source": "Students participating in the debate tournament should arrive by nine to confirm their teams. The first round begins at ten. Team members who cannot arrive by nine must notify the organiser in advance so their team can still be included in the schedule.",
    "ask": "What should late team members do?",
    "answer": "Notify the organiser beforehand.",
    "distractors": [
      "Arrive at ten without contacting anyone.",
      "Ask another team to register on their behalf after the first round.",
      "Withdraw from the tournament and join a later competition."
    ],
    "why": "Team members unable to arrive by nine must notify the organiser in advance so the team can still be included in the schedule."
  },
  {
    "form": 10,
    "pos": 31,
    "source": "The repair workshop is moving from the basement to the ground-floor studio this week. The new studio has more natural light, but fewer storage lockers. Participants should take unfinished projects home after each session unless they have arranged storage with the instructor.",
    "ask": "What advantage has the new room?",
    "answer": "More natural light.",
    "distractors": [
      "More lockers for unfinished projects.",
      "A larger selection of repair equipment.",
      "More space for storing personal belongings."
    ],
    "why": "The ground-floor studio offers more natural light than the basement, but storage is actually reduced because there are fewer lockers."
  },
  {
    "form": 10,
    "pos": 32,
    "source": "The repair workshop is moving from the basement to the ground-floor studio this week. The new studio has more natural light, but fewer storage lockers. Participants should take unfinished projects home after each session unless they have arranged storage with the instructor.",
    "ask": "What should participants normally do with unfinished projects?",
    "answer": "Take them home after class.",
    "distractors": [
      "Leave them in any available locker in the studio.",
      "Move them back to the basement after each session.",
      "Finish them before the end of every class."
    ],
    "why": "Participants normally take unfinished projects home after class because storage is limited; exceptions require an arrangement with the instructor."
  },
  {
    "form": 10,
    "pos": 33,
    "source": "The academic skills office has published a set of practice tasks for the forthcoming assessment. The tasks are intended to illustrate the question types, not predict the exact examination questions. Answers and explanations will be released after Friday's review session.",
    "ask": "What is the purpose of the practice tasks?",
    "answer": "Illustrate question types.",
    "distractors": [
      "Predict the topics that will appear on the exact assessment.",
      "Provide answers to questions from the forthcoming examination.",
      "Rank students before the review session based on practice results."
    ],
    "why": "The office publishes practice tasks to demonstrate the question types, not to forecast the precise questions that will appear in the assessment."
  },
  {
    "form": 10,
    "pos": 34,
    "source": "The academic skills office has published a set of practice tasks for the forthcoming assessment. The tasks are intended to illustrate the question types, not predict the exact examination questions. Answers and explanations will be released after Friday's review session.",
    "ask": "When are explanations released?",
    "answer": "After Friday's review session.",
    "distractors": [
      "When the practice tasks are first published.",
      "Before Friday's review session begins.",
      "Only after the forthcoming assessment has ended."
    ],
    "why": "The answers and explanations are held until after the Friday review session; students can use the tasks beforehand without seeing the solutions."
  },
  {
    "form": 11,
    "pos": 27,
    "source": "The campus employment office will hold a session explaining part-time work regulations for international students. The adviser can explain general requirements but cannot decide individual immigration cases. Students with specific questions should arrange an appointment with the appropriate specialist.",
    "ask": "What is the session about?",
    "answer": "General part-time work requirements.",
    "distractors": [
      "Decisions on individual immigration applications for part-time workers.",
      "Vacancies available to international students on campus.",
      "A review of each student's employment contract."
    ],
    "why": "The employment-office session explains general part-time work requirements for international students, rather than deciding individual immigration cases."
  },
  {
    "form": 11,
    "pos": 28,
    "source": "The campus employment office will hold a session explaining part-time work regulations for international students. The adviser can explain general requirements but cannot decide individual immigration cases. Students with specific questions should arrange an appointment with the appropriate specialist.",
    "ask": "What should students with individual cases do?",
    "answer": "Arrange a specialist appointment.",
    "distractors": [
      "Ask the group adviser to issue an individual decision during the session.",
      "Wait for general written instructions to resolve their specific case automatically.",
      "Arrange a meeting with the employment office to apply for a campus job."
    ],
    "why": "Students with individual questions are directed to an appropriate specialist for an appointment, since the general adviser cannot decide their immigration cases."
  },
  {
    "form": 11,
    "pos": 29,
    "source": "The library's self-service return machine is currently out of order. Books may be returned to the staffed desk during normal opening hours. An outside return box is also available after closing, but returned items will not be processed until the next working day.",
    "ask": "What is unavailable?",
    "answer": "The self-service machine.",
    "distractors": [
      "The staffed desk during the library's regular opening hours.",
      "The outside return box after closing.",
      "All book-return facilities until the next working day."
    ],
    "why": "The self-service return machine is out of order, but both the staffed desk and the outside return box remain available under their stated conditions."
  },
  {
    "form": 11,
    "pos": 30,
    "source": "The library's self-service return machine is currently out of order. Books may be returned to the staffed desk during normal opening hours. An outside return box is also available after closing, but returned items will not be processed until the next working day.",
    "ask": "When are after-hours returns processed?",
    "answer": "The next working day.",
    "distractors": [
      "Immediately when a book is placed in the outside box.",
      "At the regular closing time that evening.",
      "As soon as the self-service machine is repaired."
    ],
    "why": "Books returned through the outside box after closing are not processed until the next working day, even though the box itself is available overnight."
  },
  {
    "form": 11,
    "pos": 31,
    "source": "The engineering workshop is offering a basic soldering demonstration next Thursday. Places are limited to eight participants at a time. A second session will be arranged if registrations exceed eight. Please select your preferred time on the online form.",
    "ask": "Why limit the group size?",
    "answer": "The session has capacity for eight at a time.",
    "distractors": [
      "The instructor wants to offer exactly eight sessions.",
      "Only eight registrations are permitted for the entire course.",
      "The demonstration requires a minimum of eight people before it can begin."
    ],
    "why": "The announcement says there are only eight places at a time, so registration demand above eight must be accommodated by another session."
  },
  {
    "form": 11,
    "pos": 32,
    "source": "The engineering workshop is offering a basic soldering demonstration next Thursday. Places are limited to eight participants at a time. A second session will be arranged if registrations exceed eight. Please select your preferred time on the online form.",
    "ask": "What will happen if demand is higher?",
    "answer": "A second session will be arranged.",
    "distractors": [
      "Extra participants will be placed in the same session.",
      "The demonstration will be cancelled and held the following month.",
      "Only the first eight participants will be allowed to attend."
    ],
    "why": "If more than eight people register, a second demonstration session will be arranged; applicants are asked to indicate their preferred time."
  },
  {
    "form": 11,
    "pos": 33,
    "source": "The university café is trialling an earlier opening time during the winter. From Monday it will open at seven thirty instead of eight. Closing time will remain unchanged. The trial will last four weeks, after which staff will review customer demand.",
    "ask": "What is being tested?",
    "answer": "An earlier opening time.",
    "distractors": [
      "A later closing time during winter evenings.",
      "Earlier opening and earlier closing together.",
      "A permanent change to the café's entire weekly schedule."
    ],
    "why": "The café will open at seven thirty instead of eight during a four-week winter trial, while its closing time remains unchanged."
  },
  {
    "form": 11,
    "pos": 34,
    "source": "The university café is trialling an earlier opening time during the winter. From Monday it will open at seven thirty instead of eight. Closing time will remain unchanged. The trial will last four weeks, after which staff will review customer demand.",
    "ask": "How will staff evaluate the change?",
    "answer": "Review customer demand after four weeks.",
    "distractors": [
      "Count demand only during the first morning of the trial.",
      "Compare the café's closing times at the end of the month.",
      "Ask customers to choose a new closing time before the trial begins."
    ],
    "why": "At the end of the four-week trial, staff will review customer demand to determine how the earlier opening arrangement has worked."
  }
];
for(const card of reviewedAnnouncementsPackage25){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.ask!==card.ask||old.answer!==card.answer||old.type!=="Listen to an Announcement")throw Error("Announcement review source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}

// Package 26 preserves the entire published candidate 25 for historical attempts.
const listeningPracticeFormsConversation25=JSON.parse(JSON.stringify(listeningPracticeForms));
const reviewedAnnouncementsPackage26=[
  {
    "form": 12,
    "pos": 27,
    "source": "The student centre will host an international food evening next month. Anyone preparing food must list the main ingredients and possible allergens on a card beside their dish. The organisers will supply plates, but participants should bring any special serving utensils they need.",
    "ask": "What must food providers display?",
    "answer": "Ingredient and allergen information.",
    "distractors": [
      "The names of the cooks and their departments.",
      "A list of utensils supplied by the organisers.",
      "The number of servings and suggested serving temperature."
    ],
    "why": "The card beside each dish must name its main ingredients and possible allergens, not just identify the person who prepared it."
  },
  {
    "form": 12,
    "pos": 28,
    "source": "The student centre will host an international food evening next month. Anyone preparing food must list the main ingredients and possible allergens on a card beside their dish. The organisers will supply plates, but participants should bring any special serving utensils they need.",
    "ask": "What should providers bring if necessary?",
    "answer": "Special serving utensils.",
    "distractors": [
      "Plates for every guest.",
      "Printed copies of the event programme.",
      "A card listing the ingredients of every other dish."
    ],
    "why": "The organisers provide plates, but each participant is responsible for any special utensils needed to serve their own food."
  },
  {
    "form": 12,
    "pos": 29,
    "source": "The department will offer a mock examination on Saturday. The practice paper will use the same question types as the assessment, but the results will not count toward final grades. Students should arrive fifteen minutes before the start to receive instructions.",
    "ask": "What is true of the result?",
    "answer": "It does not affect the final grade.",
    "distractors": [
      "It replaces the next graded assessment.",
      "It contributes to the final grade only if it is higher.",
      "It determines who can sit the final examination."
    ],
    "why": "Although the mock paper uses the same question types, its results are explicitly excluded from final grades."
  },
  {
    "form": 12,
    "pos": 30,
    "source": "The department will offer a mock examination on Saturday. The practice paper will use the same question types as the assessment, but the results will not count toward final grades. Students should arrive fifteen minutes before the start to receive instructions.",
    "ask": "Why arrive early?",
    "answer": "To receive instructions.",
    "distractors": [
      "To complete the first section before others arrive.",
      "To collect their graded practice papers.",
      "To choose which assessment questions to attempt."
    ],
    "why": "Students should be present fifteen minutes before the start so the instructions can be given before the practice paper begins."
  },
  {
    "form": 12,
    "pos": 31,
    "source": "The campus's south car park will become a temporary delivery area on Monday. Permit holders can use the east car park without an additional charge that day. Please do not leave vehicles in the south area overnight on Sunday.",
    "ask": "Where may permit holders park on Monday?",
    "answer": "The east car park.",
    "distractors": [
      "The south car park after the deliveries finish.",
      "The east car park only with a new permit.",
      "The delivery area beside the south entrance."
    ],
    "why": "On Monday the south car park is reserved for deliveries; existing permit holders may use the east car park without paying extra."
  },
  {
    "form": 12,
    "pos": 32,
    "source": "The campus's south car park will become a temporary delivery area on Monday. Permit holders can use the east car park without an additional charge that day. Please do not leave vehicles in the south area overnight on Sunday.",
    "ask": "What should drivers avoid on Sunday?",
    "answer": "Leaving vehicles in the south car park overnight.",
    "distractors": [
      "Parking in the east area during the afternoon.",
      "Moving vehicles from the south area before Monday.",
      "Leaving their permit in the car overnight."
    ],
    "why": "The south area must be clear for deliveries on Monday, so the notice specifically prohibits leaving cars there overnight on Sunday."
  },
  {
    "form": 12,
    "pos": 33,
    "source": "The media centre has extended the loan period for microphones from one day to three. The change applies to microphones only; cameras and tripods must still be returned by the original deadline shown on each reservation.",
    "ask": "What loan period has changed?",
    "answer": "Microphones may be kept for three days.",
    "distractors": [
      "All media equipment may be kept for three days.",
      "Microphones may now be kept for one day only.",
      "Cameras may be kept for three days instead of one."
    ],
    "why": "Only the microphone loan has been extended, from one day to three; the other equipment keeps its existing return conditions."
  },
  {
    "form": 12,
    "pos": 34,
    "source": "The media centre has extended the loan period for microphones from one day to three. The change applies to microphones only; cameras and tripods must still be returned by the original deadline shown on each reservation.",
    "ask": "What should camera borrowers follow?",
    "answer": "The original reservation deadline.",
    "distractors": [
      "The new three-day microphone loan period.",
      "A revised deadline to be issued by the media centre.",
      "A deadline chosen when the camera is collected."
    ],
    "why": "The change is restricted to microphones, so the deadline printed on an existing camera reservation is still applicable."
  },
  {
    "form": 13,
    "pos": 27,
    "source": "The language centre will run a special session on understanding connected speech. It is intended for students who can read English fairly well but find everyday conversations difficult to follow. Please bring headphones and a device that can open the online exercises.",
    "ask": "Who is the session intended for?",
    "answer": "Students struggling to understand spoken conversations.",
    "distractors": [
      "Students who can converse but have difficulty reading.",
      "Students preparing written academic essays.",
      "Students practising how to produce individual sounds clearly."
    ],
    "why": "The session targets learners whose reading is fairly strong but who struggle to follow everyday speech, especially connected speech."
  },
  {
    "form": 13,
    "pos": 28,
    "source": "The language centre will run a special session on understanding connected speech. It is intended for students who can read English fairly well but find everyday conversations difficult to follow. Please bring headphones and a device that can open the online exercises.",
    "ask": "What should participants bring?",
    "answer": "Headphones and a suitable device.",
    "distractors": [
      "A printed transcript and a dictionary.",
      "A microphone and a completed writing exercise.",
      "A notebook and a copy of the course textbook."
    ],
    "why": "The notice asks learners to bring headphones and a device capable of opening the online exercises used in the session."
  },
  {
    "form": 13,
    "pos": 29,
    "source": "The central library's newspaper archive will move to a new digital platform next week. Saved searches from the previous platform will not transfer automatically. Users should export any search lists they wish to keep before Friday evening.",
    "ask": "What will not transfer automatically?",
    "answer": "Saved searches.",
    "distractors": [
      "Digitised newspaper articles.",
      "The names of the publications in the archive.",
      "The newspaper archive's main catalogue."
    ],
    "why": "Saved searches belong to the previous platform and are specifically excluded from automatic transfer to the new one."
  },
  {
    "form": 13,
    "pos": 30,
    "source": "The central library's newspaper archive will move to a new digital platform next week. Saved searches from the previous platform will not transfer automatically. Users should export any search lists they wish to keep before Friday evening.",
    "ask": "What should users do before Friday?",
    "answer": "Export search lists they want to retain.",
    "distractors": [
      "Create a new account on the replacement platform.",
      "Print the articles returned by every search.",
      "Wait until the new platform imports their lists."
    ],
    "why": "Users who want to retain saved search lists must export them before Friday evening, ahead of the platform move."
  },
  {
    "form": 13,
    "pos": 31,
    "source": "The campus food market will be held indoors this Sunday due to planned roadworks near its usual site. Stallholders should use the loading entrance from eight in the morning. Visitors may enter through the main doors from ten.",
    "ask": "Why has the location changed?",
    "answer": "Roadworks are planned near the usual site.",
    "distractors": [
      "The usual site has insufficient space for visitors.",
      "The market's loading entrance is being repaired.",
      "Stallholders requested an earlier opening indoors."
    ],
    "why": "The market is moving indoors because planned roadworks are near its normal location, not because of a change in visitor demand."
  },
  {
    "form": 13,
    "pos": 32,
    "source": "The campus food market will be held indoors this Sunday due to planned roadworks near its usual site. Stallholders should use the loading entrance from eight in the morning. Visitors may enter through the main doors from ten.",
    "ask": "When may visitors enter?",
    "answer": "From ten.",
    "distractors": [
      "From eight, through the loading entrance.",
      "From eight, through the main doors.",
      "From ten, through the loading entrance."
    ],
    "why": "The eight o'clock access applies to stallholders using the loading entrance; visitors use the main doors starting at ten."
  },
  {
    "form": 13,
    "pos": 33,
    "source": "The department is replacing old laboratory coats. Students should return their previous coats to the equipment desk before collecting new ones. If a coat has been lost, inform the equipment manager rather than borrowing another student's coat.",
    "ask": "What should most students do first?",
    "answer": "Return their old coat.",
    "distractors": [
      "Collect a replacement and return the old coat later.",
      "Borrow a coat from a classmate to exchange.",
      "Register their new coat before visiting the desk."
    ],
    "why": "Students normally have to hand in their previous coat at the equipment desk before receiving a replacement."
  },
  {
    "form": 13,
    "pos": 34,
    "source": "The department is replacing old laboratory coats. Students should return their previous coats to the equipment desk before collecting new ones. If a coat has been lost, inform the equipment manager rather than borrowing another student's coat.",
    "ask": "What should someone with a lost coat do?",
    "answer": "Tell the equipment manager.",
    "distractors": [
      "Exchange a classmate's coat temporarily.",
      "Submit a replacement request to another department.",
      "Wait until the new coats have all been distributed."
    ],
    "why": "The notice gives a specific exception for a lost coat: contact the equipment manager instead of borrowing another student's coat."
  },
  {
    "form": 14,
    "pos": 27,
    "source": "The university will hold an open day for prospective students next Saturday. Current students who volunteer as guides should attend a briefing at eight thirty. The first visitor groups arrive at ten. Guides will receive a route map and information about accessible entrances during the briefing.",
    "ask": "Who must attend the early briefing?",
    "answer": "Volunteer guides.",
    "distractors": [
      "Prospective students arriving in the first group.",
      "All students visiting the open day.",
      "Staff responsible for preparing the visitor displays."
    ],
    "why": "The eight-thirty briefing is for current students volunteering as guides; the first prospective students arrive at ten."
  },
  {
    "form": 14,
    "pos": 28,
    "source": "The university will hold an open day for prospective students next Saturday. Current students who volunteer as guides should attend a briefing at eight thirty. The first visitor groups arrive at ten. Guides will receive a route map and information about accessible entrances during the briefing.",
    "ask": "What will guides receive?",
    "answer": "Route and accessibility information.",
    "distractors": [
      "A list of prospective students and their grades.",
      "A schedule of lectures and application deadlines.",
      "Instructions for applying to become a guide."
    ],
    "why": "Guides receive both a route map and information about accessible entrances so they can direct visitors appropriately."
  },
  {
    "form": 14,
    "pos": 29,
    "source": "The student association's small grants programme has opened for applications. Proposals may request funds for materials, venue hire or publicity. Applications for personal living expenses are not eligible. Decisions will be announced within three weeks of the deadline.",
    "ask": "Which request is ineligible?",
    "answer": "Personal living expenses.",
    "distractors": [
      "Materials for an association event.",
      "Hire of a venue for a proposed project.",
      "Publicity for a student activity."
    ],
    "why": "The grant covers project costs such as materials, venue hire and publicity, but excludes personal living expenses."
  },
  {
    "form": 14,
    "pos": 30,
    "source": "The student association's small grants programme has opened for applications. Proposals may request funds for materials, venue hire or publicity. Applications for personal living expenses are not eligible. Decisions will be announced within three weeks of the deadline.",
    "ask": "When will decisions be announced?",
    "answer": "Within three weeks after the deadline.",
    "distractors": [
      "Three weeks before the application deadline.",
      "On the day the application period closes.",
      "Within three weeks of each individual submission."
    ],
    "why": "The three-week period starts at the application deadline, not at the date on which a particular proposal is submitted."
  },
  {
    "form": 14,
    "pos": 31,
    "source": "The library will install new shelves in the history section from Tuesday to Thursday. Some books will be temporarily held in storage. If the catalogue shows a book as unavailable during this period, ask staff to reserve it for collection once the shelves are ready.",
    "ask": "Why may books be unavailable?",
    "answer": "They are in temporary storage during installation.",
    "distractors": [
      "They have been removed from the catalogue permanently.",
      "They are being loaned to a different library.",
      "They are reserved for a history course until Thursday."
    ],
    "why": "Some history books are held in temporary storage while shelves are installed, so availability in the catalogue may be affected."
  },
  {
    "form": 14,
    "pos": 32,
    "source": "The library will install new shelves in the history section from Tuesday to Thursday. Some books will be temporarily held in storage. If the catalogue shows a book as unavailable during this period, ask staff to reserve it for collection once the shelves are ready.",
    "ask": "What can readers request?",
    "answer": "A reservation for later collection.",
    "distractors": [
      "Delivery of the books to another library immediately.",
      "Access to the storage room during the installation.",
      "A replacement copy to be purchased by the library."
    ],
    "why": "Readers can ask staff to reserve an unavailable book for collection when the new shelves are ready."
  },
  {
    "form": 14,
    "pos": 33,
    "source": "The sports hall will introduce an online booking system for badminton courts. Existing paper reservations for next week will remain valid. For later dates, players should create an online booking rather than visit the reception desk in person.",
    "ask": "What happens to existing reservations?",
    "answer": "They remain valid.",
    "distractors": [
      "They must be entered again through the online system.",
      "They are valid only if confirmed at reception.",
      "They will be cancelled when online booking begins."
    ],
    "why": "Paper reservations already made for next week are explicitly protected by the transition to online booking."
  },
  {
    "form": 14,
    "pos": 34,
    "source": "The sports hall will introduce an online booking system for badminton courts. Existing paper reservations for next week will remain valid. For later dates, players should create an online booking rather than visit the reception desk in person.",
    "ask": "How should later bookings be made?",
    "answer": "Through the online system.",
    "distractors": [
      "By handing a new paper form to reception.",
      "By asking reception to transfer an old reservation.",
      "By reserving a court when arriving to play."
    ],
    "why": "For dates after next week, the notice directs players to create an online booking instead of visiting reception in person."
  },
  {
    "form": 15,
    "pos": 27,
    "source": "The academic writing competition accepts individual entries only. Students may discuss general ideas with classmates, but the submitted text must be their own work. Each entry must include a short statement describing any sources consulted. Entries will be reviewed anonymously, so do not put your name in the main document.",
    "ask": "Why should the main document omit the name?",
    "answer": "Entries will be reviewed anonymously.",
    "distractors": [
      "The competition accepts only group names.",
      "The name must appear in the source statement instead.",
      "The judges will select entries by topic alone."
    ],
    "why": "The judges will review entries anonymously, so identifying the writer in the main document would undermine that procedure."
  },
  {
    "form": 15,
    "pos": 28,
    "source": "The academic writing competition accepts individual entries only. Students may discuss general ideas with classmates, but the submitted text must be their own work. Each entry must include a short statement describing any sources consulted. Entries will be reviewed anonymously, so do not put your name in the main document.",
    "ask": "What must accompany each entry?",
    "answer": "A statement about sources consulted.",
    "distractors": [
      "A list of classmates who helped write the entry.",
      "A signed recommendation from a tutor.",
      "A copy of every source in its entirety."
    ],
    "why": "Each entry requires a short statement describing sources consulted, even though students must write the submission themselves."
  },
  {
    "form": 15,
    "pos": 29,
    "source": "The campus language laboratory is introducing a new headset booking procedure. Headsets can now be collected directly from the storage cabinet after scanning a student card. Students should report missing or damaged equipment through the online form before using another headset.",
    "ask": "How can students collect a headset?",
    "answer": "Scan a student card at the cabinet.",
    "distractors": [
      "Request permission from the instructor in advance.",
      "Scan their card at the reception desk and wait.",
      "Book a headset through the damage report form."
    ],
    "why": "The new procedure allows direct collection from the storage cabinet after scanning a student card."
  },
  {
    "form": 15,
    "pos": 30,
    "source": "The campus language laboratory is introducing a new headset booking procedure. Headsets can now be collected directly from the storage cabinet after scanning a student card. Students should report missing or damaged equipment through the online form before using another headset.",
    "ask": "What should they do if equipment is damaged?",
    "answer": "Report it through the online form.",
    "distractors": [
      "Return it to the cabinet without making a report.",
      "Borrow another headset and report it after the lesson.",
      "Bring it to the instructor for a replacement card."
    ],
    "why": "Missing or damaged equipment must be reported via the online form before the student uses another headset."
  },
  {
    "form": 15,
    "pos": 31,
    "source": "The regional science fair will use two halls this year. Projects involving live demonstrations will be located in hall A, while poster-only displays will be in hall B. Participants who intend to change their display format should contact the organisers before Friday so that space can be reassigned.",
    "ask": "Where will live demonstrations take place?",
    "answer": "Hall A.",
    "distractors": [
      "Hall B beside the poster displays.",
      "Either hall if the project includes a poster.",
      "A separate demonstration room outside both halls."
    ],
    "why": "Live demonstrations belong in hall A, whereas hall B is allocated to projects consisting only of posters."
  },
  {
    "form": 15,
    "pos": 32,
    "source": "The regional science fair will use two halls this year. Projects involving live demonstrations will be located in hall A, while poster-only displays will be in hall B. Participants who intend to change their display format should contact the organisers before Friday so that space can be reassigned.",
    "ask": "Why report format changes in advance?",
    "answer": "The organisers may need to reassign space.",
    "distractors": [
      "The project descriptions must be graded again.",
      "All demonstrations must be converted into posters.",
      "The fair's opening time depends on the display format."
    ],
    "why": "Organisers need advance notice of format changes so they can reassign space between the two halls when necessary."
  },
  {
    "form": 15,
    "pos": 33,
    "source": "The student finance office is extending telephone support until seven on Wednesday evenings during the application period. In-person appointments will continue to end at five. Students should have their application reference available when calling so staff can locate the correct record quickly.",
    "ask": "Which service will be available later?",
    "answer": "Telephone support on Wednesdays.",
    "distractors": [
      "In-person appointments every Wednesday.",
      "Telephone support every weekday evening.",
      "Both telephone and in-person appointments on Wednesdays."
    ],
    "why": "Only Wednesday telephone support is extended to seven; the face-to-face service still finishes at five."
  },
  {
    "form": 15,
    "pos": 34,
    "source": "The student finance office is extending telephone support until seven on Wednesday evenings during the application period. In-person appointments will continue to end at five. Students should have their application reference available when calling so staff can locate the correct record quickly.",
    "ask": "Why have the reference ready?",
    "answer": "It helps staff locate the application.",
    "distractors": [
      "It proves that the applicant has already been accepted.",
      "It replaces the need to book an in-person appointment.",
      "It determines whether the caller can use evening support."
    ],
    "why": "The reference allows staff to locate the caller's particular application record quickly during the telephone conversation."
  },
  {
    "form": 16,
    "pos": 27,
    "source": "The college will introduce a temporary study space in the old conference room during examination week. Seats are available on a first-come, first-served basis. Students may leave their belongings for short breaks, but desks left unattended for more than thirty minutes may be cleared by staff.",
    "ask": "How are seats allocated?",
    "answer": "In order of arrival.",
    "distractors": [
      "According to the student's examination timetable.",
      "Through advance online reservations.",
      "According to how long the student plans to study."
    ],
    "why": "The room operates on a first-come, first-served basis, so students obtain seats according to when they arrive."
  },
  {
    "form": 16,
    "pos": 28,
    "source": "The college will introduce a temporary study space in the old conference room during examination week. Seats are available on a first-come, first-served basis. Students may leave their belongings for short breaks, but desks left unattended for more than thirty minutes may be cleared by staff.",
    "ask": "When may a desk be cleared?",
    "answer": "After more than thirty minutes unattended.",
    "distractors": [
      "As soon as a student leaves for a short break.",
      "After thirty minutes of continuous study.",
      "At the end of each scheduled examination."
    ],
    "why": "Short breaks are allowed, but staff may clear desks that remain unattended for more than thirty minutes."
  },
  {
    "form": 16,
    "pos": 29,
    "source": "The campus printing service will suspend large-format printing for two days while a new machine is installed. Standard document printing will continue as usual. Students needing posters urgently may use the partner printing centre near the railway station at the usual student rate.",
    "ask": "What service is suspended?",
    "answer": "Large-format printing.",
    "distractors": [
      "Standard printing of ordinary documents.",
      "All printing at the campus centre.",
      "Printing at the partner centre near the station."
    ],
    "why": "The installation affects large-format printing for two days; standard document printing continues normally."
  },
  {
    "form": 16,
    "pos": 30,
    "source": "The campus printing service will suspend large-format printing for two days while a new machine is installed. Standard document printing will continue as usual. Students needing posters urgently may use the partner printing centre near the railway station at the usual student rate.",
    "ask": "What is the alternative for urgent posters?",
    "answer": "Use the partner printing centre.",
    "distractors": [
      "Submit posters through the standard document printers.",
      "Wait until the new campus machine is installed.",
      "Collect a large-format printer from the railway station."
    ],
    "why": "Students who cannot wait for the campus machine may use the partner centre near the railway station at the normal student rate."
  },
  {
    "form": 16,
    "pos": 31,
    "source": "The department's visiting speaker will discuss a current research project on Thursday. Attendees are encouraged to read the short background document available on the course page, although reading it is not a condition of entry. Questions will be collected at the end of the talk.",
    "ask": "Is reading the background document compulsory?",
    "answer": "No, it is recommended but optional.",
    "distractors": [
      "Yes, it must be completed before entering.",
      "Yes, but only for students wishing to ask questions.",
      "No, the document will not be available until afterwards."
    ],
    "why": "Attendees are encouraged to read the background material, but the speaker's event does not require that preparation for entry."
  },
  {
    "form": 16,
    "pos": 32,
    "source": "The department's visiting speaker will discuss a current research project on Thursday. Attendees are encouraged to read the short background document available on the course page, although reading it is not a condition of entry. Questions will be collected at the end of the talk.",
    "ask": "When will questions be collected?",
    "answer": "At the end of the talk.",
    "distractors": [
      "Before the speaker begins the presentation.",
      "While attendees read the background document.",
      "During a separate consultation on Friday."
    ],
    "why": "The announcement specifies that questions will be collected at the end of Thursday's talk."
  },
  {
    "form": 16,
    "pos": 33,
    "source": "The university's language exchange scheme will match new participants this month. To help organisers make suitable matches, applicants should indicate both the languages they can speak and those they want to practise. Participants may request a different partner if their original schedules cannot be coordinated.",
    "ask": "What information helps organisers match participants?",
    "answer": "Languages offered and languages to practise.",
    "distractors": [
      "Languages previously studied and examination scores.",
      "Preferred meeting locations and student numbers.",
      "Only the languages applicants wish to learn."
    ],
    "why": "Organisers need to know both what a participant can offer and what that participant wants to practise in order to form suitable pairs."
  },
  {
    "form": 16,
    "pos": 34,
    "source": "The university's language exchange scheme will match new participants this month. To help organisers make suitable matches, applicants should indicate both the languages they can speak and those they want to practise. Participants may request a different partner if their original schedules cannot be coordinated.",
    "ask": "When may a different partner be requested?",
    "answer": "If schedules cannot be coordinated.",
    "distractors": [
      "If the participant has not studied a language formally.",
      "Before the organisers make the first match.",
      "If both participants already speak the same language."
    ],
    "why": "A replacement partner can be requested when the schedules of the original partners cannot be coordinated."
  },
  {
    "form": 17,
    "pos": 27,
    "source": "The research methods workshop scheduled for Friday will include a demonstration using anonymised sample data. Participants who want to work with their own data should first ensure that identifying information has been removed. The instructor will not accept files containing confidential participant details.",
    "ask": "What kind of sample data will be used?",
    "answer": "Anonymised data.",
    "distractors": [
      "Confidential records from current participants.",
      "Identified responses from the instructor's research.",
      "Data submitted by students during the workshop."
    ],
    "why": "The demonstration uses anonymised sample data, which means identifying information is not included in the example."
  },
  {
    "form": 17,
    "pos": 28,
    "source": "The research methods workshop scheduled for Friday will include a demonstration using anonymised sample data. Participants who want to work with their own data should first ensure that identifying information has been removed. The instructor will not accept files containing confidential participant details.",
    "ask": "What should participants do before bringing their own data?",
    "answer": "Remove identifying information.",
    "distractors": [
      "Attach a list of the participants' contact details.",
      "Ask the instructor to remove identifiers during the session.",
      "Replace their data with the original confidential records."
    ],
    "why": "Participants bringing their own data must remove identifying information first; files with confidential participant details are not accepted."
  },
  {
    "form": 17,
    "pos": 29,
    "source": "The accommodation office is collecting preferences for next year's housing. Submitting a preference form does not guarantee a particular room. Formal offers will be issued after eligibility and availability have been assessed, and students will have seven days to accept or decline.",
    "ask": "What does the preference form not guarantee?",
    "answer": "A particular room allocation.",
    "distractors": [
      "The opportunity to state their preferences.",
      "A seven-day period for considering an offer.",
      "Consideration of eligibility and availability."
    ],
    "why": "Submitting a preference form indicates what housing a student wants, but does not guarantee assignment to a specific room."
  },
  {
    "form": 17,
    "pos": 30,
    "source": "The accommodation office is collecting preferences for next year's housing. Submitting a preference form does not guarantee a particular room. Formal offers will be issued after eligibility and availability have been assessed, and students will have seven days to accept or decline.",
    "ask": "How long will students have to respond to offers?",
    "answer": "Seven days.",
    "distractors": [
      "Seven days from submitting the preference form.",
      "Until the next year's housing period begins.",
      "Seven working days before offers are issued."
    ],
    "why": "After the formal offer is issued, students have seven days to decide whether to accept or decline it."
  },
  {
    "form": 17,
    "pos": 31,
    "source": "The campus maker space is updating its training records. Students who completed induction before September should bring their existing certificate to reception. They will not normally need to repeat the full course unless their certificate does not cover the equipment they wish to use.",
    "ask": "What should earlier trainees bring?",
    "answer": "Their existing certificate.",
    "distractors": [
      "A new certificate issued after September.",
      "A list of every tool in the maker space.",
      "A completed application for the full induction course."
    ],
    "why": "Students trained before September should present the certificate they already hold so reception can update their training record."
  },
  {
    "form": 17,
    "pos": 32,
    "source": "The campus maker space is updating its training records. Students who completed induction before September should bring their existing certificate to reception. They will not normally need to repeat the full course unless their certificate does not cover the equipment they wish to use.",
    "ask": "When might someone need additional training?",
    "answer": "If the certificate does not cover the intended equipment.",
    "distractors": [
      "Whenever the original certificate was issued before September.",
      "If they present the certificate at reception.",
      "Whenever they want to use equipment already covered."
    ],
    "why": "Repeating the full course is not normally required; further training may be necessary if the desired equipment is outside the certificate's coverage."
  },
  {
    "form": 17,
    "pos": 33,
    "source": "The student exhibition committee has released the final display schedule. Groups must set up their displays during the allocated hour because several events share the venue. If a group cannot meet its assigned time, it should contact the committee before making arrangements with another group.",
    "ask": "Why must groups follow their allocated hour?",
    "answer": "The venue is shared by several events.",
    "distractors": [
      "Displays must all be completed before the venue opens.",
      "Each group must attend every other group's setup.",
      "The committee has allocated only one hour for all events."
    ],
    "why": "Because multiple events use the venue, the committee has allocated specific setup times to avoid conflicts."
  },
  {
    "form": 17,
    "pos": 34,
    "source": "The student exhibition committee has released the final display schedule. Groups must set up their displays during the allocated hour because several events share the venue. If a group cannot meet its assigned time, it should contact the committee before making arrangements with another group.",
    "ask": "What should a group do if its time is unsuitable?",
    "answer": "Contact the committee first.",
    "distractors": [
      "Exchange hours directly with another group first.",
      "Set up whenever the venue appears to be empty.",
      "Wait until the exhibition opens to request a change."
    ],
    "why": "Groups must contact the committee about an unsuitable time before negotiating an alternative with another group."
  },
  {
    "form": 18,
    "pos": 27,
    "source": "The university's interdisciplinary project fair will take place next month. Teams from different departments may share a display space if their proposals concern a related problem. To request a shared space, both teams should submit their project descriptions and a joint layout before the registration deadline.",
    "ask": "Who may request a shared space?",
    "answer": "Teams addressing related problems.",
    "distractors": [
      "Teams belonging to the same department only.",
      "Teams that have identical project titles.",
      "Teams that have already submitted separate display layouts."
    ],
    "why": "Teams from different departments can share a display space when their proposals address a related problem."
  },
  {
    "form": 18,
    "pos": 28,
    "source": "The university's interdisciplinary project fair will take place next month. Teams from different departments may share a display space if their proposals concern a related problem. To request a shared space, both teams should submit their project descriptions and a joint layout before the registration deadline.",
    "ask": "What must the teams submit together?",
    "answer": "A joint layout and project descriptions.",
    "distractors": [
      "One project description without a layout.",
      "A list of team members and separate budgets.",
      "Two independent layouts without project descriptions."
    ],
    "why": "The shared-space request requires descriptions of both projects plus a joint layout submitted before registration closes."
  },
  {
    "form": 18,
    "pos": 29,
    "source": "The learning platform will undergo maintenance on Sunday evening. Students may download reading materials beforehand, but submissions and progress synchronisation will be unavailable during the maintenance period. Previously submitted work will remain stored, and the platform should return to service on Monday morning.",
    "ask": "What will be unavailable during maintenance?",
    "answer": "Submissions and synchronisation.",
    "distractors": [
      "Access to materials downloaded before maintenance.",
      "Work submitted before the maintenance begins.",
      "The ability to read an already downloaded document."
    ],
    "why": "Submissions and progress synchronisation are unavailable during maintenance, while previously stored work remains intact."
  },
  {
    "form": 18,
    "pos": 30,
    "source": "The learning platform will undergo maintenance on Sunday evening. Students may download reading materials beforehand, but submissions and progress synchronisation will be unavailable during the maintenance period. Previously submitted work will remain stored, and the platform should return to service on Monday morning.",
    "ask": "What can students do beforehand?",
    "answer": "Download materials for offline reading.",
    "distractors": [
      "Submit new work during the maintenance window.",
      "Synchronise their progress after the system goes offline.",
      "Delete their old submissions before Sunday evening."
    ],
    "why": "Students can download reading materials before Sunday evening and continue reading those files offline during maintenance."
  },
  {
    "form": 18,
    "pos": 31,
    "source": "The department's feedback consultation schedule is now available. Students should book only one initial appointment so that everyone has a chance to receive feedback. Additional appointments may be requested afterwards if a tutor recommends a follow-up.",
    "ask": "Why limit initial appointments?",
    "answer": "To give everyone an opportunity.",
    "distractors": [
      "To prevent tutors from recommending further feedback.",
      "To reduce the number of students receiving feedback.",
      "To ensure every student receives several appointments at once."
    ],
    "why": "Limiting initial bookings to one per student gives everyone a chance to receive feedback before follow-ups are arranged."
  },
  {
    "form": 18,
    "pos": 32,
    "source": "The department's feedback consultation schedule is now available. Students should book only one initial appointment so that everyone has a chance to receive feedback. Additional appointments may be requested afterwards if a tutor recommends a follow-up.",
    "ask": "When may additional appointments be requested?",
    "answer": "After an initial appointment when follow-up is recommended.",
    "distractors": [
      "Before the initial appointment if a student wants more time.",
      "As soon as the consultation schedule is published.",
      "Only when the original appointment is cancelled."
    ],
    "why": "Further appointments may be requested after the first consultation if a tutor recommends additional feedback."
  },
  {
    "form": 18,
    "pos": 33,
    "source": "The campus museum will loan selected replica objects to teaching groups. Original historical objects will remain in the museum, but replicas may be handled and used in classroom demonstrations. Lecturers should request the items at least five working days before the planned session.",
    "ask": "Which objects can be borrowed for handling?",
    "answer": "Selected replicas.",
    "distractors": [
      "Original objects approved for temporary handling.",
      "Any original object not currently on display.",
      "All items in the museum's historical collection."
    ],
    "why": "Selected replicas can be borrowed and handled in teaching demonstrations, but original historical objects remain in the museum."
  },
  {
    "form": 18,
    "pos": 34,
    "source": "The campus museum will loan selected replica objects to teaching groups. Original historical objects will remain in the museum, but replicas may be handled and used in classroom demonstrations. Lecturers should request the items at least five working days before the planned session.",
    "ask": "When should lecturers submit requests?",
    "answer": "At least five working days beforehand.",
    "distractors": [
      "Five calendar days after the planned session.",
      "On the day before the classroom demonstration.",
      "Within five working days of the loan being returned."
    ],
    "why": "Lecturers must allow at least five working days between submitting the request and the planned teaching session."
  },
  {
    "form": 19,
    "pos": 27,
    "source": "The university's research poster session will include a short public presentation by each team. Presenters should explain the research question and main findings without assuming that visitors have specialised knowledge. Detailed methods can be included on the poster for those who want to explore them further.",
    "ask": "How should presenters address visitors?",
    "answer": "Use explanations accessible to non-specialists.",
    "distractors": [
      "Assume every visitor understands the research methods.",
      "Present the technical methods without explaining findings.",
      "Avoid mentioning the research question in the presentation."
    ],
    "why": "The announcement asks teams to explain their question and main findings in a way that visitors without specialist knowledge can follow."
  },
  {
    "form": 19,
    "pos": 28,
    "source": "The university's research poster session will include a short public presentation by each team. Presenters should explain the research question and main findings without assuming that visitors have specialised knowledge. Detailed methods can be included on the poster for those who want to explore them further.",
    "ask": "Where can detailed methods be provided?",
    "answer": "On the poster.",
    "distractors": [
      "Only in a separate presentation for researchers.",
      "In a handout distributed before the event.",
      "In the spoken introduction instead of the findings."
    ],
    "why": "The poster can include detailed methods for interested visitors, while the short public presentation focuses on accessible explanations."
  },
  {
    "form": 19,
    "pos": 29,
    "source": "Students using the shared data laboratory should save personal project files in their assigned storage areas rather than on the public desktop. The desktop is cleared automatically each night. Files stored in assigned areas will remain available according to the usual retention policy.",
    "ask": "What happens to files on the public desktop?",
    "answer": "They are cleared each night.",
    "distractors": [
      "They are moved into each student's assigned area.",
      "They are retained until the end of the project.",
      "They are cleared only when the retention period expires."
    ],
    "why": "The public desktop is cleared automatically each night, unlike files saved in assigned storage areas."
  },
  {
    "form": 19,
    "pos": 30,
    "source": "Students using the shared data laboratory should save personal project files in their assigned storage areas rather than on the public desktop. The desktop is cleared automatically each night. Files stored in assigned areas will remain available according to the usual retention policy.",
    "ask": "Where should project files be kept?",
    "answer": "In assigned storage areas.",
    "distractors": [
      "On the desktop until the laboratory closes.",
      "In a shared folder on the public desktop.",
      "In the area assigned to another project team."
    ],
    "why": "Students should use their own assigned storage areas, where files are kept under the normal retention policy."
  },
  {
    "form": 19,
    "pos": 31,
    "source": "The academic adviser will hold two information sessions about study-abroad applications. The first covers eligibility and documentation, while the second focuses on financial planning and available support. Students may attend either session, but those preparing their first application are encouraged to attend both.",
    "ask": "What is the first session about?",
    "answer": "Eligibility and documents.",
    "distractors": [
      "Financial planning and available support.",
      "Comparing the costs of different study destinations.",
      "Individual feedback on completed applications."
    ],
    "why": "The first session addresses eligibility and documentation; financial planning is covered in the second session."
  },
  {
    "form": 19,
    "pos": 32,
    "source": "The academic adviser will hold two information sessions about study-abroad applications. The first covers eligibility and documentation, while the second focuses on financial planning and available support. Students may attend either session, but those preparing their first application are encouraged to attend both.",
    "ask": "Who is encouraged to attend both?",
    "answer": "First-time applicants.",
    "distractors": [
      "Only applicants who have already received an offer.",
      "Students who attended both sessions in a previous year.",
      "Applicants who need financial advice but not documentation."
    ],
    "why": "Students preparing their first application are encouraged to attend both sessions, although either session can be attended separately."
  },
  {
    "form": 19,
    "pos": 33,
    "source": "The campus project showcase will accept demonstrations in person or through a recorded video. Teams choosing video should submit a file no longer than three minutes, with subtitles if speech is essential. In-person teams should arrive early to test their equipment.",
    "ask": "What is required for videos involving essential speech?",
    "answer": "Subtitles.",
    "distractors": [
      "A written transcript submitted instead of the video.",
      "A voice-over explaining the entire demonstration.",
      "A video longer than three minutes to include explanations."
    ],
    "why": "When speech is essential in a recorded showcase demonstration, the video must include subtitles and still meet the duration limit."
  },
  {
    "form": 19,
    "pos": 34,
    "source": "The campus project showcase will accept demonstrations in person or through a recorded video. Teams choosing video should submit a file no longer than three minutes, with subtitles if speech is essential. In-person teams should arrive early to test their equipment.",
    "ask": "Why should in-person teams arrive early?",
    "answer": "To test their equipment.",
    "distractors": [
      "To convert their demonstration into a recorded video.",
      "To receive subtitles for their spoken presentation.",
      "To submit a three-minute video before demonstrating."
    ],
    "why": "Teams presenting in person are asked to arrive early so they can test their equipment before the showcase."
  },
  {
    "form": 20,
    "pos": 27,
    "source": "The campus technology team will provide support for students submitting digital portfolios next week. Staff can help with file formats, accessibility checks and publishing errors, but they will not redesign or complete assessed projects. Bring a copy of the assignment requirements so advice can be relevant to the assessment.",
    "ask": "What help will staff provide?",
    "answer": "Technical support for submission and publishing.",
    "distractors": [
      "Completing assessed projects on students' behalf.",
      "Redesigning portfolios to improve their marks.",
      "Choosing the content students must include for assessment."
    ],
    "why": "The team helps with technical issues such as file formats, accessibility and publishing errors, not with completing or redesigning assessed work."
  },
  {
    "form": 20,
    "pos": 28,
    "source": "The campus technology team will provide support for students submitting digital portfolios next week. Staff can help with file formats, accessibility checks and publishing errors, but they will not redesign or complete assessed projects. Bring a copy of the assignment requirements so advice can be relevant to the assessment.",
    "ask": "Why bring assignment requirements?",
    "answer": "To receive advice suited to the assessment.",
    "distractors": [
      "To allow staff to mark the project during the session.",
      "To replace the portfolio files that cannot be published.",
      "To obtain permission for staff to complete the assignment."
    ],
    "why": "Staff need the assignment requirements to make their technical advice relevant to the specific assessment."
  },
  {
    "form": 20,
    "pos": 29,
    "source": "The university is inviting students to test a revised course calendar. Testers should use the designated practice accounts rather than their personal accounts, because practice data may be cleared after the trial. Please report steps needed to reproduce any problem, including the date selected and the action attempted.",
    "ask": "Why use practice accounts?",
    "answer": "Their data may be cleared after testing.",
    "distractors": [
      "They provide permanent storage for personal coursework.",
      "They are linked automatically to the student's real grades.",
      "They prevent the need to report calendar problems."
    ],
    "why": "Practice data may be cleared after the trial, so testers are instructed to use the designated practice accounts rather than personal ones."
  },
  {
    "form": 20,
    "pos": 30,
    "source": "The university is inviting students to test a revised course calendar. Testers should use the designated practice accounts rather than their personal accounts, because practice data may be cleared after the trial. Please report steps needed to reproduce any problem, including the date selected and the action attempted.",
    "ask": "What should a bug report include?",
    "answer": "The selected date and steps that reproduce the problem.",
    "distractors": [
      "The tester's personal login details and final course grade.",
      "Only the date on which the trial ends.",
      "A list of features the tester has not used."
    ],
    "why": "The report should identify the selected date and attempted action as part of the steps needed to reproduce the problem."
  },
  {
    "form": 20,
    "pos": 31,
    "source": "The language studio has added a self-review feature for recorded answers. Students may replay their recordings and compare them with the suggested criteria. The feature does not provide an official proficiency score, and students seeking individual assessment should arrange feedback with a qualified teacher.",
    "ask": "What does the feature allow?",
    "answer": "Replay and review recorded answers.",
    "distractors": [
      "Receive an official proficiency score automatically.",
      "Send all recordings directly to a qualified teacher.",
      "Replace recordings with model answers."
    ],
    "why": "The feature lets learners replay their own recordings and compare them with suggested self-review criteria; it is not an official scoring service."
  },
  {
    "form": 20,
    "pos": 32,
    "source": "The language studio has added a self-review feature for recorded answers. Students may replay their recordings and compare them with the suggested criteria. The feature does not provide an official proficiency score, and students seeking individual assessment should arrange feedback with a qualified teacher.",
    "ask": "How can students obtain individual assessment?",
    "answer": "Arrange feedback with a qualified teacher.",
    "distractors": [
      "Repeat the recordings until the feature issues a score.",
      "Request the official score from the studio software.",
      "Compare recordings with other students' results."
    ],
    "why": "For individual assessment, the announcement directs students to arrange feedback with a qualified teacher rather than rely on self-review alone."
  },
  {
    "form": 20,
    "pos": 33,
    "source": "The student support office is trialling longer opening hours during application season. The additional evening appointments will be offered online only, while face-to-face appointments remain available during the day. Students who need to submit original paper documents should arrange a daytime visit.",
    "ask": "What format will evening appointments use?",
    "answer": "Online meetings.",
    "distractors": [
      "Face-to-face appointments in the office.",
      "Either format, depending on the student's documents.",
      "Telephone appointments for submitting paper records."
    ],
    "why": "The extended evening service is online only; face-to-face appointments continue during the day."
  },
  {
    "form": 20,
    "pos": 34,
    "source": "The student support office is trialling longer opening hours during application season. The additional evening appointments will be offered online only, while face-to-face appointments remain available during the day. Students who need to submit original paper documents should arrange a daytime visit.",
    "ask": "Who should arrange a daytime visit?",
    "answer": "Students needing to submit original paper documents.",
    "distractors": [
      "Students who only need general application advice.",
      "Students who prefer an online evening appointment.",
      "All students attending during the application season."
    ],
    "why": "Anyone needing to hand over original paper documents should book a daytime visit, when face-to-face appointments are available."
  },
  {
    "form": 21,
    "pos": 27,
    "source": "The library's interlibrary loan service is experiencing longer delivery times this month. Requests for printed books may take up to two weeks. Electronic article requests are unaffected. Students with urgent deadlines should check whether an electronic alternative exists before requesting a printed book.",
    "ask": "Which requests are delayed?",
    "answer": "Printed book requests.",
    "distractors": [
      "Electronic article requests.",
      "All requests for both printed and digital materials.",
      "Only urgent requests for electronic articles."
    ],
    "why": "Printed interlibrary loan books may take up to two weeks, whereas electronic article requests are unaffected by the delay."
  },
  {
    "form": 21,
    "pos": 28,
    "source": "The library's interlibrary loan service is experiencing longer delivery times this month. Requests for printed books may take up to two weeks. Electronic article requests are unaffected. Students with urgent deadlines should check whether an electronic alternative exists before requesting a printed book.",
    "ask": "What should students with urgent deadlines do?",
    "answer": "Look for an electronic alternative.",
    "distractors": [
      "Submit a second printed-book request immediately.",
      "Wait two weeks before checking the electronic catalogue.",
      "Cancel all outstanding electronic article requests."
    ],
    "why": "Students facing urgent deadlines should check whether a digital alternative exists before requesting a printed book."
  },
  {
    "form": 21,
    "pos": 29,
    "source": "The academic skills office is offering a workshop on planning oral presentations. Participants will practise a short introduction in small groups. You do not need finished slides, but bring a topic you can explain in a few sentences.",
    "ask": "What will participants practise?",
    "answer": "A short spoken introduction.",
    "distractors": [
      "Designing a complete slide presentation.",
      "Delivering a full-length research lecture.",
      "Writing a detailed conclusion for an essay."
    ],
    "why": "Participants practise a short oral introduction in small groups; the workshop does not require finished presentation slides."
  },
  {
    "form": 21,
    "pos": 30,
    "source": "The academic skills office is offering a workshop on planning oral presentations. Participants will practise a short introduction in small groups. You do not need finished slides, but bring a topic you can explain in a few sentences.",
    "ask": "What should they bring?",
    "answer": "A topic they can briefly explain.",
    "distractors": [
      "A complete set of finished slides.",
      "A written transcript of an entire lecture.",
      "A list of feedback from previous presentations."
    ],
    "why": "Each participant needs a topic that can be described in a few sentences, rather than a finished slide deck."
  },
  {
    "form": 21,
    "pos": 31,
    "source": "The student residences will carry out scheduled internet maintenance on Thursday evening. Access may be interrupted between seven and nine. Students taking an online assessment during that period should contact the accommodation office to arrange use of an alternative study space.",
    "ask": "When is internet access likely to be interrupted?",
    "answer": "Thursday from seven to nine in the evening.",
    "distractors": [
      "Thursday from seven to nine in the morning.",
      "Wednesday from seven to nine in the evening.",
      "Throughout the entire day on Thursday."
    ],
    "why": "The scheduled maintenance may interrupt residence internet access between seven and nine on Thursday evening."
  },
  {
    "form": 21,
    "pos": 32,
    "source": "The student residences will carry out scheduled internet maintenance on Thursday evening. Access may be interrupted between seven and nine. Students taking an online assessment during that period should contact the accommodation office to arrange use of an alternative study space.",
    "ask": "Who should contact the accommodation office?",
    "answer": "Students with online assessments during maintenance.",
    "distractors": [
      "All residents who use the internet after nine.",
      "Students with assessments on a different day.",
      "Students who want faster internet for downloading files."
    ],
    "why": "Students taking an online assessment during the interruption should arrange an alternative study space through the accommodation office."
  },
  {
    "form": 21,
    "pos": 33,
    "source": "The university bookshop is accepting used textbooks for its resale programme. Staff will assess their condition and current edition before making an offer. Books with missing pages cannot be accepted. The amount offered may vary according to demand.",
    "ask": "What affects whether a book is accepted?",
    "answer": "Condition and edition.",
    "distractors": [
      "The original purchase price alone.",
      "The number of books the seller brings.",
      "The date the seller last used the book."
    ],
    "why": "Staff assess both condition and current edition; books missing pages cannot be accepted for resale."
  },
  {
    "form": 21,
    "pos": 34,
    "source": "The university bookshop is accepting used textbooks for its resale programme. Staff will assess their condition and current edition before making an offer. Books with missing pages cannot be accepted. The amount offered may vary according to demand.",
    "ask": "Why may offers vary?",
    "answer": "Demand for particular books differs.",
    "distractors": [
      "Every book receives a fixed percentage of its price.",
      "The amount depends only on the seller's year of study.",
      "All books in the same edition receive identical offers."
    ],
    "why": "The amount offered may vary with demand for particular books, even when their condition and edition meet the requirements."
  },
  {
    "form": 22,
    "pos": 27,
    "source": "The language studio will hold a review session on Saturday covering the grammar topics that students found most difficult this month. Bring notes about recurring errors rather than every completed exercise. The instructor will use examples to explain how to apply the relevant rules in new contexts.",
    "ask": "What should students bring?",
    "answer": "Notes about recurring errors.",
    "distractors": [
      "Every completed grammar exercise from the month.",
      "A new list of vocabulary to memorise.",
      "Only notes about rules they already find easy."
    ],
    "why": "The session is designed around recurring difficulties, so students should bring notes on repeated errors instead of every completed exercise."
  },
  {
    "form": 22,
    "pos": 28,
    "source": "The language studio will hold a review session on Saturday covering the grammar topics that students found most difficult this month. Bring notes about recurring errors rather than every completed exercise. The instructor will use examples to explain how to apply the relevant rules in new contexts.",
    "ask": "What will the instructor focus on?",
    "answer": "Applying difficult rules in new contexts.",
    "distractors": [
      "Rechecking every student's completed exercises individually.",
      "Introducing grammar topics not covered during the month.",
      "Memorising the exact answers to previous exercises."
    ],
    "why": "The instructor will use examples to explain applying difficult grammar rules in unfamiliar contexts rather than simply repeating old answers."
  },
  {
    "form": 22,
    "pos": 29,
    "source": "The academic practice centre has added a timed listening activity. During the activity, recordings will be available once and transcripts will appear in the review afterwards. Students who need to practise with repeated playback can use the separate untimed learning mode.",
    "ask": "When are transcripts available in timed mode?",
    "answer": "During the review after the activity.",
    "distractors": [
      "Before each recording is played.",
      "During the first playback of each recording.",
      "Only when the student switches to the untimed mode."
    ],
    "why": "In timed practice, the audio is available once and the transcript is withheld until the review after the activity."
  },
  {
    "form": 22,
    "pos": 30,
    "source": "The academic practice centre has added a timed listening activity. During the activity, recordings will be available once and transcripts will appear in the review afterwards. Students who need to practise with repeated playback can use the separate untimed learning mode.",
    "ask": "Which mode supports repeated playback?",
    "answer": "The separate untimed learning mode.",
    "distractors": [
      "The timed activity during its first playback.",
      "The review screen before the timed activity begins.",
      "An official examination mode with adaptive scoring."
    ],
    "why": "The separate untimed learning mode is intended for students who need to listen repeatedly while practising."
  },
  {
    "form": 22,
    "pos": 31,
    "source": "The student writing programme will offer feedback on short academic discussion responses. Feedback will focus on relevance, reasoning and language use. It is intended for learning purposes and does not represent an official examination score. Participants should submit one original response before the session.",
    "ask": "What will feedback cover?",
    "answer": "Relevance, reasoning and language use.",
    "distractors": [
      "Only the length and formatting of each response.",
      "The student's official examination score.",
      "Only grammatical accuracy, regardless of the argument."
    ],
    "why": "The feedback covers relevance, reasoning and language use, and is intended to support learning rather than award an official examination score."
  },
  {
    "form": 22,
    "pos": 32,
    "source": "The student writing programme will offer feedback on short academic discussion responses. Feedback will focus on relevance, reasoning and language use. It is intended for learning purposes and does not represent an official examination score. Participants should submit one original response before the session.",
    "ask": "What should participants submit?",
    "answer": "One original discussion response.",
    "distractors": [
      "A rewritten model answer from the programme.",
      "Several responses written by other students.",
      "A list of questions without a discussion response."
    ],
    "why": "Participants should submit one response of their own before the session so it can be used for feedback."
  },
  {
    "form": 22,
    "pos": 33,
    "source": "The university's language resource page has been reorganised into sections for grammar, vocabulary and the four communication skills. Existing bookmarks to the old page may no longer work. Use the main resource menu to find the updated links, and report broken links to the support team.",
    "ask": "What may no longer work?",
    "answer": "Bookmarks pointing to the old page.",
    "distractors": [
      "All saved grammar and vocabulary materials.",
      "The new resource menu itself.",
      "All links to the four communication skills."
    ],
    "why": "Bookmarks to the previous resource page may no longer lead to the reorganised material after the update."
  },
  {
    "form": 22,
    "pos": 34,
    "source": "The university's language resource page has been reorganised into sections for grammar, vocabulary and the four communication skills. Existing bookmarks to the old page may no longer work. Use the main resource menu to find the updated links, and report broken links to the support team.",
    "ask": "How should users find resources now?",
    "answer": "Use the updated main menu.",
    "distractors": [
      "Keep following the old bookmarks until they are repaired.",
      "Search only the grammar section for every resource.",
      "Ask the support team to send a separate link for each page."
    ],
    "why": "The updated main resource menu provides access to the reorganised sections; broken links should be reported to support."
  },
  {
    "form": 23,
    "pos": 27,
    "source": "The learning platform's next update will include new practice content and changes to the examination interface. Existing account progress will remain associated with the same accounts. Users should report any unexpected loss of progress before starting a new attempt so the support team can investigate.",
    "ask": "What should remain unchanged?",
    "answer": "Existing account progress.",
    "distractors": [
      "The appearance of the examination interface.",
      "The existing set of practice content.",
      "The order of all examination questions."
    ],
    "why": "Although practice content and the exam interface will change, progress should remain linked to the same user accounts."
  },
  {
    "form": 23,
    "pos": 28,
    "source": "The learning platform's next update will include new practice content and changes to the examination interface. Existing account progress will remain associated with the same accounts. Users should report any unexpected loss of progress before starting a new attempt so the support team can investigate.",
    "ask": "What should users do if progress unexpectedly disappears?",
    "answer": "Report the issue before starting another attempt.",
    "distractors": [
      "Begin a new attempt to rebuild the missing progress.",
      "Create another account before contacting support.",
      "Wait until completing the next examination to report it."
    ],
    "why": "The team asks users to report unexpected progress loss before beginning another attempt so it can investigate the original problem."
  },
  {
    "form": 23,
    "pos": 29,
    "source": "The quality assurance session will use sample accounts and fictional study records. Testers should not enter private student information into the test environment. When reporting a problem, include the relevant action and expected result, but omit passwords and personal contact details.",
    "ask": "What type of records will be used?",
    "answer": "Fictional study records.",
    "distractors": [
      "Actual coursework copied from student accounts.",
      "Private contact details with the names removed.",
      "Real examination results from the published site."
    ],
    "why": "Quality assurance uses sample accounts and fictional study records, not private records of actual students."
  },
  {
    "form": 23,
    "pos": 30,
    "source": "The quality assurance session will use sample accounts and fictional study records. Testers should not enter private student information into the test environment. When reporting a problem, include the relevant action and expected result, but omit passwords and personal contact details.",
    "ask": "What should be omitted from reports?",
    "answer": "Passwords and personal contact details.",
    "distractors": [
      "The action that produced the problem.",
      "The result the tester expected to see.",
      "The steps taken immediately before the error."
    ],
    "why": "Problem reports should include useful diagnostic information while excluding passwords and personal contact details."
  },
  {
    "form": 23,
    "pos": 31,
    "source": "The language centre has released a new practice examination with all four skill sections. It uses a fixed set of questions for familiarisation rather than an adaptive scoring system. Students can review objective answers after completion and use self-review guidance for written and spoken responses.",
    "ask": "What limitation is explained?",
    "answer": "The practice test is not adaptive.",
    "distractors": [
      "Only the Reading section is available.",
      "The test cannot display correct objective answers.",
      "The test changes question selection after each response."
    ],
    "why": "The announcement describes a fixed familiarisation set, not an adaptive scoring or question-selection system."
  },
  {
    "form": 23,
    "pos": 32,
    "source": "The language centre has released a new practice examination with all four skill sections. It uses a fixed set of questions for familiarisation rather than an adaptive scoring system. Students can review objective answers after completion and use self-review guidance for written and spoken responses.",
    "ask": "How can students review open responses?",
    "answer": "Use the self-review guidance.",
    "distractors": [
      "Request an official score from the fixed test.",
      "Compare open responses with the objective answer key.",
      "Repeat the test until every open response receives a mark."
    ],
    "why": "The practice test offers objective answer review and separate self-review guidance for written and spoken responses."
  },
  {
    "form": 23,
    "pos": 33,
    "source": "The support team will monitor the published learning site during its initial release. Users should describe any problem using the device type, the affected page and the steps taken before the issue appeared. Screenshots can be helpful, but please ensure they do not reveal personal information.",
    "ask": "What information is useful in a report?",
    "answer": "Device type, page and preceding steps.",
    "distractors": [
      "The student's password and account recovery address.",
      "Only a screenshot without a description of the problem.",
      "The student's overall score and study timetable."
    ],
    "why": "The support team needs the device type, affected page and preceding actions to reproduce an issue on the published site."
  },
  {
    "form": 23,
    "pos": 34,
    "source": "The support team will monitor the published learning site during its initial release. Users should describe any problem using the device type, the affected page and the steps taken before the issue appeared. Screenshots can be helpful, but please ensure they do not reveal personal information.",
    "ask": "What precaution applies to screenshots?",
    "answer": "Avoid exposing personal information.",
    "distractors": [
      "Include the user's full account information for identification.",
      "Show only the expected result, not the actual issue.",
      "Upload a screenshot before describing the problem."
    ],
    "why": "Screenshots can help support diagnose an issue, but they must not disclose personal information."
  }
];
for(const card of reviewedAnnouncementsPackage26){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.ask!==card.ask||old.answer!==card.answer||old.type!=="Listen to an Announcement")throw Error("Package 26 source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}

const listeningPracticeFormsAnnouncement26Only=JSON.parse(JSON.stringify(listeningPracticeForms));
const reviewedAcademicTalksPackage26=[
  {
    "form": 0,
    "pos": 35,
    "source": "Today I'd like to explain why two neighbourhoods in the same city can have different temperatures. Dark paved surfaces absorb solar energy during the day. Some of that energy is stored and released after sunset. In contrast, planted areas can cool their surroundings because water evaporates from leaves and soil. Building arrangement matters as well. A narrow street may receive less direct sunlight but also have less ventilation. This means that a single thermometer in the city centre cannot describe every local condition. In a research project, we might place sensors in several streets, record their surroundings, and compare temperatures at the same time of day. The goal is to separate the effects of materials, vegetation, and local airflow rather than attributing every difference to one cause.",
    "ask": "What is the main purpose of the talk?",
    "answer": "To explain factors that cause temperature differences within cities.",
    "distractors": [
      "To explain why average city temperatures rise over decades.",
      "To describe how researchers select sites for new buildings.",
      "To compare the advantages of different street paving materials."
    ],
    "why": "The lecturer connects paving, vegetation and building arrangement to temperature differences between neighbourhoods, then describes how to investigate them."
  },
  {
    "form": 0,
    "pos": 36,
    "source": "Today I'd like to explain why two neighbourhoods in the same city can have different temperatures. Dark paved surfaces absorb solar energy during the day. Some of that energy is stored and released after sunset. In contrast, planted areas can cool their surroundings because water evaporates from leaves and soil. Building arrangement matters as well. A narrow street may receive less direct sunlight but also have less ventilation. This means that a single thermometer in the city centre cannot describe every local condition. In a research project, we might place sensors in several streets, record their surroundings, and compare temperatures at the same time of day. The goal is to separate the effects of materials, vegetation, and local airflow rather than attributing every difference to one cause.",
    "ask": "Why can paved areas remain warm after sunset?",
    "answer": "They release energy stored during the day.",
    "distractors": [
      "They receive direct sunlight throughout the night.",
      "They cool more quickly because they contain no vegetation.",
      "They prevent warm air from moving between buildings."
    ],
    "why": "Dark paving stores solar energy during daylight and releases some of that energy after sunset, extending the warming effect."
  },
  {
    "form": 0,
    "pos": 37,
    "source": "Today I'd like to explain why two neighbourhoods in the same city can have different temperatures. Dark paved surfaces absorb solar energy during the day. Some of that energy is stored and released after sunset. In contrast, planted areas can cool their surroundings because water evaporates from leaves and soil. Building arrangement matters as well. A narrow street may receive less direct sunlight but also have less ventilation. This means that a single thermometer in the city centre cannot describe every local condition. In a research project, we might place sensors in several streets, record their surroundings, and compare temperatures at the same time of day. The goal is to separate the effects of materials, vegetation, and local airflow rather than attributing every difference to one cause.",
    "ask": "What is one possible disadvantage of a narrow street?",
    "answer": "Ventilation may be limited.",
    "distractors": [
      "It receives more direct sunlight than wider streets.",
      "It prevents paved surfaces from releasing stored heat.",
      "It exposes plants to greater evaporation from the soil."
    ],
    "why": "A narrow street may be shaded, but its restricted ventilation can limit the movement of air that would otherwise help cool it."
  },
  {
    "form": 0,
    "pos": 38,
    "source": "Today I'd like to explain why two neighbourhoods in the same city can have different temperatures. Dark paved surfaces absorb solar energy during the day. Some of that energy is stored and released after sunset. In contrast, planted areas can cool their surroundings because water evaporates from leaves and soil. Building arrangement matters as well. A narrow street may receive less direct sunlight but also have less ventilation. This means that a single thermometer in the city centre cannot describe every local condition. In a research project, we might place sensors in several streets, record their surroundings, and compare temperatures at the same time of day. The goal is to separate the effects of materials, vegetation, and local airflow rather than attributing every difference to one cause.",
    "ask": "Why does the lecturer recommend sensors in several streets?",
    "answer": "To compare local conditions and identify different influences.",
    "distractors": [
      "To determine the average temperature of every city in the region.",
      "To measure the same street at different stages of construction.",
      "To choose the street with the most accurate existing thermometer."
    ],
    "why": "Multiple sensors measured at the same time allow researchers to compare local materials, vegetation and airflow instead of relying on one central reading."
  },
  {
    "form": 0,
    "pos": 39,
    "source": "A useful distinction in learning research is the difference between recognition and recall. When students read a familiar page, the words may look recognisable, which creates a feeling of understanding. But during an exam they may need to produce the information without seeing it. This is where retrieval practice becomes useful. For example, after studying a short explanation, close the book and write down what you remember. Then reopen the book and check what was missing or inaccurate. The checking step matters because repeated mistakes can become familiar too. Another strategy is to space practice over several days rather than repeat the same exercise many times in one sitting. Spacing makes retrieval a little more demanding, but that demand can help strengthen memory. These techniques complement initial reading; they do not remove the need to understand the subject.",
    "ask": "What distinction does the lecturer make?",
    "answer": "Recognising material and recalling it independently.",
    "distractors": [
      "Understanding a topic and reading about it for the first time.",
      "Memorising a page and repeating it while looking at the text.",
      "Learning information in a classroom and learning it independently."
    ],
    "why": "The talk distinguishes familiarity when information is visible from the ability to retrieve that information without seeing it."
  },
  {
    "form": 0,
    "pos": 40,
    "source": "A useful distinction in learning research is the difference between recognition and recall. When students read a familiar page, the words may look recognisable, which creates a feeling of understanding. But during an exam they may need to produce the information without seeing it. This is where retrieval practice becomes useful. For example, after studying a short explanation, close the book and write down what you remember. Then reopen the book and check what was missing or inaccurate. The checking step matters because repeated mistakes can become familiar too. Another strategy is to space practice over several days rather than repeat the same exercise many times in one sitting. Spacing makes retrieval a little more demanding, but that demand can help strengthen memory. These techniques complement initial reading; they do not remove the need to understand the subject.",
    "ask": "What example of retrieval practice is given?",
    "answer": "Closing a book and writing down remembered information.",
    "distractors": [
      "Copying a familiar explanation into a notebook while reading it.",
      "Reading the same paragraph repeatedly until its words look familiar.",
      "Highlighting the information that seems most likely to appear on an exam."
    ],
    "why": "Retrieval practice involves closing the source and generating the remembered information without relying on cues from the page."
  },
  {
    "form": 0,
    "pos": 41,
    "source": "A useful distinction in learning research is the difference between recognition and recall. When students read a familiar page, the words may look recognisable, which creates a feeling of understanding. But during an exam they may need to produce the information without seeing it. This is where retrieval practice becomes useful. For example, after studying a short explanation, close the book and write down what you remember. Then reopen the book and check what was missing or inaccurate. The checking step matters because repeated mistakes can become familiar too. Another strategy is to space practice over several days rather than repeat the same exercise many times in one sitting. Spacing makes retrieval a little more demanding, but that demand can help strengthen memory. These techniques complement initial reading; they do not remove the need to understand the subject.",
    "ask": "Why is checking the recalled information important?",
    "answer": "It helps prevent repeated errors from becoming familiar.",
    "distractors": [
      "It makes the original passage look less familiar.",
      "It eliminates the need for initial reading.",
      "It allows students to skip material they cannot remember."
    ],
    "why": "The lecturer stresses reopening the book to identify inaccuracies because repeatedly retrieving an error can make that error familiar too."
  },
  {
    "form": 0,
    "pos": 42,
    "source": "A useful distinction in learning research is the difference between recognition and recall. When students read a familiar page, the words may look recognisable, which creates a feeling of understanding. But during an exam they may need to produce the information without seeing it. This is where retrieval practice becomes useful. For example, after studying a short explanation, close the book and write down what you remember. Then reopen the book and check what was missing or inaccurate. The checking step matters because repeated mistakes can become familiar too. Another strategy is to space practice over several days rather than repeat the same exercise many times in one sitting. Spacing makes retrieval a little more demanding, but that demand can help strengthen memory. These techniques complement initial reading; they do not remove the need to understand the subject.",
    "ask": "What is the benefit of spacing practice?",
    "answer": "More demanding retrieval can strengthen memory.",
    "distractors": [
      "It allows every retrieval attempt to feel easier than the last.",
      "It prevents students from needing to check their answers.",
      "It makes several repetitions in one sitting equally effective."
    ],
    "why": "Spacing attempts across days increases the challenge of retrieval, which can strengthen memory rather than merely increase familiarity."
  },
  {
    "form": 0,
    "pos": 43,
    "source": "Many rivers have been straightened to move water quickly through agricultural or urban areas. Straight channels can be efficient for transport or drainage, but they often reduce the variety of habitats. A restoration project may reconnect the channel with part of its floodplain, allowing high flows to spread over a wider area. It might also create shallow gravel beds and deeper pools, which support organisms with different requirements. However, a project cannot be evaluated just by looking at its appearance immediately after construction. Sediment arriving from upstream may fill new pools, and changing water levels can affect newly planted vegetation. Researchers therefore monitor the site over several seasons. They compare physical conditions, water quality, and the presence of aquatic organisms. The aim is not necessarily to recreate an exact historical river, but to restore processes that can support a functioning ecosystem under present conditions.",
    "ask": "What is the main subject of the talk?",
    "answer": "How river restoration projects work and are evaluated.",
    "distractors": [
      "How straight river channels improve agricultural drainage.",
      "How researchers identify the original course of a river.",
      "How aquatic organisms compete for food in restored pools."
    ],
    "why": "The talk describes restoration techniques and why researchers must evaluate the physical and ecological outcomes over several seasons."
  },
  {
    "form": 0,
    "pos": 44,
    "source": "Many rivers have been straightened to move water quickly through agricultural or urban areas. Straight channels can be efficient for transport or drainage, but they often reduce the variety of habitats. A restoration project may reconnect the channel with part of its floodplain, allowing high flows to spread over a wider area. It might also create shallow gravel beds and deeper pools, which support organisms with different requirements. However, a project cannot be evaluated just by looking at its appearance immediately after construction. Sediment arriving from upstream may fill new pools, and changing water levels can affect newly planted vegetation. Researchers therefore monitor the site over several seasons. They compare physical conditions, water quality, and the presence of aquatic organisms. The aim is not necessarily to recreate an exact historical river, but to restore processes that can support a functioning ecosystem under present conditions.",
    "ask": "What is a possible benefit of reconnecting a floodplain?",
    "answer": "High water can spread across a wider area.",
    "distractors": [
      "Water flows faster through a narrower channel.",
      "Sediment is prevented from entering from upstream.",
      "All newly planted vegetation remains above floodwater."
    ],
    "why": "Reconnecting the channel to its floodplain gives high flows more room to spread, rather than confining them to a straight channel."
  },
  {
    "form": 0,
    "pos": 45,
    "source": "Many rivers have been straightened to move water quickly through agricultural or urban areas. Straight channels can be efficient for transport or drainage, but they often reduce the variety of habitats. A restoration project may reconnect the channel with part of its floodplain, allowing high flows to spread over a wider area. It might also create shallow gravel beds and deeper pools, which support organisms with different requirements. However, a project cannot be evaluated just by looking at its appearance immediately after construction. Sediment arriving from upstream may fill new pools, and changing water levels can affect newly planted vegetation. Researchers therefore monitor the site over several seasons. They compare physical conditions, water quality, and the presence of aquatic organisms. The aim is not necessarily to recreate an exact historical river, but to restore processes that can support a functioning ecosystem under present conditions.",
    "ask": "Why does the lecturer mention gravel beds and pools?",
    "answer": "They illustrate habitat variety for different organisms.",
    "distractors": [
      "They show how to improve transport through a channel.",
      "They are examples of features that reduce the need for monitoring.",
      "They demonstrate how to reproduce a river's exact historical course."
    ],
    "why": "Shallow gravel beds and deeper pools provide distinct conditions that can support organisms with different habitat requirements."
  },
  {
    "form": 0,
    "pos": 46,
    "source": "Many rivers have been straightened to move water quickly through agricultural or urban areas. Straight channels can be efficient for transport or drainage, but they often reduce the variety of habitats. A restoration project may reconnect the channel with part of its floodplain, allowing high flows to spread over a wider area. It might also create shallow gravel beds and deeper pools, which support organisms with different requirements. However, a project cannot be evaluated just by looking at its appearance immediately after construction. Sediment arriving from upstream may fill new pools, and changing water levels can affect newly planted vegetation. Researchers therefore monitor the site over several seasons. They compare physical conditions, water quality, and the presence of aquatic organisms. The aim is not necessarily to recreate an exact historical river, but to restore processes that can support a functioning ecosystem under present conditions.",
    "ask": "Why is long-term monitoring needed?",
    "answer": "Conditions can change after construction.",
    "distractors": [
      "The original construction plans may be unavailable.",
      "Water quality must be measured only before planting begins.",
      "The restored river must eventually match its historical appearance."
    ],
    "why": "Sediment may fill pools and changing water levels may affect plants, so an attractive appearance just after construction cannot establish success."
  },
  {
    "form": 1,
    "pos": 35,
    "source": "In today's geology class, we'll look at why a rock can tell us more than its appearance suggests. Some rocks form when molten material cools. If cooling takes place underground, crystals often have enough time to grow relatively large. Near the surface, rapid cooling can produce smaller crystals. Geologists use texture as one clue to a rock's formation history. However, texture alone cannot always identify its mineral composition, so they may also examine colour, hardness and chemical properties. The important point is that several observations are needed to reconstruct a rock's history reliably.",
    "ask": "What is the main purpose of the talk?",
    "answer": "To explain how rock properties reveal formation history.",
    "distractors": [
      "To compare the hardness of minerals found underground.",
      "To explain why rocks of different colours have identical compositions.",
      "To describe how geologists measure the depth of molten material."
    ],
    "why": "The lecture explains how cooling produces different crystal textures and why additional observations are needed to reconstruct formation history."
  },
  {
    "form": 1,
    "pos": 36,
    "source": "In today's geology class, we'll look at why a rock can tell us more than its appearance suggests. Some rocks form when molten material cools. If cooling takes place underground, crystals often have enough time to grow relatively large. Near the surface, rapid cooling can produce smaller crystals. Geologists use texture as one clue to a rock's formation history. However, texture alone cannot always identify its mineral composition, so they may also examine colour, hardness and chemical properties. The important point is that several observations are needed to reconstruct a rock's history reliably.",
    "ask": "Why can underground cooling produce larger crystals?",
    "answer": "Crystals have more time to grow.",
    "distractors": [
      "Molten material contains larger crystals before it cools.",
      "Underground rocks contain fewer mineral types.",
      "Rapid cooling near the surface increases crystal growth."
    ],
    "why": "Cooling underground is typically slower, giving crystals a longer period in which to grow than during rapid surface cooling."
  },
  {
    "form": 1,
    "pos": 37,
    "source": "In today's geology class, we'll look at why a rock can tell us more than its appearance suggests. Some rocks form when molten material cools. If cooling takes place underground, crystals often have enough time to grow relatively large. Near the surface, rapid cooling can produce smaller crystals. Geologists use texture as one clue to a rock's formation history. However, texture alone cannot always identify its mineral composition, so they may also examine colour, hardness and chemical properties. The important point is that several observations are needed to reconstruct a rock's history reliably.",
    "ask": "What limitation of texture is mentioned?",
    "answer": "It may not establish mineral composition.",
    "distractors": [
      "It cannot provide any clues about cooling conditions.",
      "It reveals chemical properties but not crystal size.",
      "It can identify composition only when the rock has small crystals."
    ],
    "why": "Texture can offer clues about formation history, but it does not necessarily reveal which minerals the rock contains."
  },
  {
    "form": 1,
    "pos": 38,
    "source": "In today's geology class, we'll look at why a rock can tell us more than its appearance suggests. Some rocks form when molten material cools. If cooling takes place underground, crystals often have enough time to grow relatively large. Near the surface, rapid cooling can produce smaller crystals. Geologists use texture as one clue to a rock's formation history. However, texture alone cannot always identify its mineral composition, so they may also examine colour, hardness and chemical properties. The important point is that several observations are needed to reconstruct a rock's history reliably.",
    "ask": "What approach does the lecturer recommend?",
    "answer": "Use several observations together.",
    "distractors": [
      "Identify rocks using their colour alone.",
      "Determine hardness before examining any other property.",
      "Compare only rocks that cooled at the same depth."
    ],
    "why": "The lecturer recommends combining texture with observations such as colour, hardness and chemical properties to improve the reliability of the interpretation."
  },
  {
    "form": 1,
    "pos": 39,
    "source": "When people hear a word in a crowded room, they may not hear every sound clearly. The brain uses context to fill in some missing information. For example, if someone says, Please pass me the salt, a partially obscured final word may be predictable from the situation. This process is useful, but it can also introduce mistakes when an unexpected word is spoken. Researchers test this effect by presenting sentences with different levels of background noise. They compare familiar and unfamiliar contexts to see how expectations influence recognition. The findings help explain why listening comprehension involves more than simply detecting sounds.",
    "ask": "What is the main topic?",
    "answer": "The role of context in understanding speech.",
    "distractors": [
      "How background noise changes the physical production of words.",
      "Why listeners remember familiar words longer than unfamiliar words.",
      "How people adjust their speaking volume in crowded rooms."
    ],
    "why": "The talk explains how context and expectations contribute to speech recognition when some of the acoustic information is missing."
  },
  {
    "form": 1,
    "pos": 40,
    "source": "When people hear a word in a crowded room, they may not hear every sound clearly. The brain uses context to fill in some missing information. For example, if someone says, Please pass me the salt, a partially obscured final word may be predictable from the situation. This process is useful, but it can also introduce mistakes when an unexpected word is spoken. Researchers test this effect by presenting sentences with different levels of background noise. They compare familiar and unfamiliar contexts to see how expectations influence recognition. The findings help explain why listening comprehension involves more than simply detecting sounds.",
    "ask": "Why does the lecturer mention salt?",
    "answer": "To illustrate how context can help predict a word.",
    "distractors": [
      "To demonstrate that short words are always easier to hear.",
      "To show that familiar words eliminate background noise.",
      "To explain why requests are spoken more clearly than statements."
    ],
    "why": "The familiar request to pass the salt makes its final word predictable even if that part of the recording is partially obscured."
  },
  {
    "form": 1,
    "pos": 41,
    "source": "When people hear a word in a crowded room, they may not hear every sound clearly. The brain uses context to fill in some missing information. For example, if someone says, Please pass me the salt, a partially obscured final word may be predictable from the situation. This process is useful, but it can also introduce mistakes when an unexpected word is spoken. Researchers test this effect by presenting sentences with different levels of background noise. They compare familiar and unfamiliar contexts to see how expectations influence recognition. The findings help explain why listening comprehension involves more than simply detecting sounds.",
    "ask": "What possible disadvantage of expectations is described?",
    "answer": "They can lead listeners to misidentify unexpected words.",
    "distractors": [
      "Listeners may stop using context when a sentence is familiar.",
      "Listeners may become more sensitive to unexpected sounds.",
      "Listeners may recognise an unfamiliar context without hearing a word."
    ],
    "why": "Expectations help fill gaps, but they can cause a listener to substitute an expected word for a different word actually spoken."
  },
  {
    "form": 1,
    "pos": 42,
    "source": "When people hear a word in a crowded room, they may not hear every sound clearly. The brain uses context to fill in some missing information. For example, if someone says, Please pass me the salt, a partially obscured final word may be predictable from the situation. This process is useful, but it can also introduce mistakes when an unexpected word is spoken. Researchers test this effect by presenting sentences with different levels of background noise. They compare familiar and unfamiliar contexts to see how expectations influence recognition. The findings help explain why listening comprehension involves more than simply detecting sounds.",
    "ask": "How do researchers investigate this phenomenon?",
    "answer": "Compare recognition under different contexts and noise levels.",
    "distractors": [
      "Measure the speaking volume of people in crowded rooms.",
      "Compare how frequently familiar words occur in written texts.",
      "Ask listeners to repeat sentences only in a quiet environment."
    ],
    "why": "Researchers vary both the noise level and the familiarity of the context, then compare how accurately people recognise the speech."
  },
  {
    "form": 1,
    "pos": 43,
    "source": "Consider the difference between a natural forest and a plantation with trees of the same age. In a natural forest, dead branches and fallen trunks provide shelter and food for many organisms. As these materials decay, nutrients gradually return to the soil. A plantation managed for timber may remove much of this dead wood to simplify harvesting. Such management can increase the amount of usable timber, but may reduce certain habitats. Forest managers increasingly consider leaving selected fallen material in appropriate locations. The goal is to balance production with ecological functions rather than assuming that all dead wood is waste.",
    "ask": "What is the central idea?",
    "answer": "Dead wood can have valuable ecological functions.",
    "distractors": [
      "Plantations reproduce the habitat conditions of natural forests.",
      "Dead wood reduces the supply of nutrients to living trees.",
      "Timber production requires removing every fallen branch."
    ],
    "why": "The lecturer argues that dead material provides habitats and returns nutrients to the soil, so selected material can be worth retaining."
  },
  {
    "form": 1,
    "pos": 44,
    "source": "Consider the difference between a natural forest and a plantation with trees of the same age. In a natural forest, dead branches and fallen trunks provide shelter and food for many organisms. As these materials decay, nutrients gradually return to the soil. A plantation managed for timber may remove much of this dead wood to simplify harvesting. Such management can increase the amount of usable timber, but may reduce certain habitats. Forest managers increasingly consider leaving selected fallen material in appropriate locations. The goal is to balance production with ecological functions rather than assuming that all dead wood is waste.",
    "ask": "What happens as fallen wood decomposes?",
    "answer": "Nutrients return to the soil.",
    "distractors": [
      "The material becomes unavailable to other organisms.",
      "Nutrients remain permanently stored inside the fallen trunks.",
      "The soil loses nutrients as the wood breaks down."
    ],
    "why": "As branches and trunks decompose, nutrients are gradually released back into the forest soil."
  },
  {
    "form": 1,
    "pos": 45,
    "source": "Consider the difference between a natural forest and a plantation with trees of the same age. In a natural forest, dead branches and fallen trunks provide shelter and food for many organisms. As these materials decay, nutrients gradually return to the soil. A plantation managed for timber may remove much of this dead wood to simplify harvesting. Such management can increase the amount of usable timber, but may reduce certain habitats. Forest managers increasingly consider leaving selected fallen material in appropriate locations. The goal is to balance production with ecological functions rather than assuming that all dead wood is waste.",
    "ask": "Why may timber plantations remove dead wood?",
    "answer": "To simplify harvesting operations.",
    "distractors": [
      "To increase the number of habitats for decomposers.",
      "To accelerate the return of nutrients to the soil.",
      "To reproduce the variety of conditions in natural forests."
    ],
    "why": "Removing dead material may make harvesting operations simpler, although the lecturer notes that this can reduce certain ecological habitats."
  },
  {
    "form": 1,
    "pos": 46,
    "source": "Consider the difference between a natural forest and a plantation with trees of the same age. In a natural forest, dead branches and fallen trunks provide shelter and food for many organisms. As these materials decay, nutrients gradually return to the soil. A plantation managed for timber may remove much of this dead wood to simplify harvesting. Such management can increase the amount of usable timber, but may reduce certain habitats. Forest managers increasingly consider leaving selected fallen material in appropriate locations. The goal is to balance production with ecological functions rather than assuming that all dead wood is waste.",
    "ask": "What practice does the lecturer describe?",
    "answer": "Retaining some dead material where appropriate.",
    "distractors": [
      "Retaining all dead trees regardless of location.",
      "Replacing fallen wood with trees of the same age.",
      "Removing fallen material only after all nutrients have returned to soil."
    ],
    "why": "Managers can leave selected fallen material at suitable sites as a compromise between timber production and ecological functions."
  },
  {
    "form": 2,
    "pos": 35,
    "source": "Many people assume that a larger animal must have a proportionally larger surface area. In fact, when an object increases in size, its volume grows more rapidly than its surface area. This relationship affects how animals exchange heat with their environment. Smaller mammals tend to lose heat relatively quickly because they have more surface area for each unit of body volume. Larger animals may retain heat more easily, although insulation and behaviour also matter. For example, a small mammal can reduce heat loss by sheltering in a burrow. Biologists therefore combine geometry with information about an animal's environment and adaptations.",
    "ask": "What relationship is discussed?",
    "answer": "Surface area and volume as size changes.",
    "distractors": [
      "How the mass of an animal affects its ability to move.",
      "How insulation changes the absolute volume of an animal.",
      "How an animal's shape determines its preferred habitat."
    ],
    "why": "The lecture explains that volume increases faster than surface area as size increases and links that relationship to heat exchange."
  },
  {
    "form": 2,
    "pos": 36,
    "source": "Many people assume that a larger animal must have a proportionally larger surface area. In fact, when an object increases in size, its volume grows more rapidly than its surface area. This relationship affects how animals exchange heat with their environment. Smaller mammals tend to lose heat relatively quickly because they have more surface area for each unit of body volume. Larger animals may retain heat more easily, although insulation and behaviour also matter. For example, a small mammal can reduce heat loss by sheltering in a burrow. Biologists therefore combine geometry with information about an animal's environment and adaptations.",
    "ask": "Why do small mammals tend to lose heat relatively quickly?",
    "answer": "Their surface area is large relative to volume.",
    "distractors": [
      "They have greater total surface area than larger mammals.",
      "They have a higher body volume for each unit of surface area.",
      "They always have less effective insulation than large mammals."
    ],
    "why": "Small mammals have more surface area per unit of volume, allowing relatively rapid heat exchange with the surroundings."
  },
  {
    "form": 2,
    "pos": 37,
    "source": "Many people assume that a larger animal must have a proportionally larger surface area. In fact, when an object increases in size, its volume grows more rapidly than its surface area. This relationship affects how animals exchange heat with their environment. Smaller mammals tend to lose heat relatively quickly because they have more surface area for each unit of body volume. Larger animals may retain heat more easily, although insulation and behaviour also matter. For example, a small mammal can reduce heat loss by sheltering in a burrow. Biologists therefore combine geometry with information about an animal's environment and adaptations.",
    "ask": "Why mention a burrow?",
    "answer": "To illustrate a behavioural way to reduce heat loss.",
    "distractors": [
      "To demonstrate that small mammals have greater body volume underground.",
      "To explain why insulation is irrelevant to animals living underground.",
      "To compare the size of burrows used by different species."
    ],
    "why": "Sheltering in a burrow illustrates how behaviour can reduce heat loss even when a small animal has an unfavourable surface-to-volume ratio."
  },
  {
    "form": 2,
    "pos": 38,
    "source": "Many people assume that a larger animal must have a proportionally larger surface area. In fact, when an object increases in size, its volume grows more rapidly than its surface area. This relationship affects how animals exchange heat with their environment. Smaller mammals tend to lose heat relatively quickly because they have more surface area for each unit of body volume. Larger animals may retain heat more easily, although insulation and behaviour also matter. For example, a small mammal can reduce heat loss by sheltering in a burrow. Biologists therefore combine geometry with information about an animal's environment and adaptations.",
    "ask": "What does the lecturer suggest about geometry?",
    "answer": "It is useful but not the only factor.",
    "distractors": [
      "It predicts every animal's heat loss without other information.",
      "It is relevant only when comparing animals of identical size.",
      "It should be replaced entirely by observations of behaviour."
    ],
    "why": "Geometry explains a general tendency, but the lecturer also considers insulation, behaviour, environment and other adaptations."
  },
  {
    "form": 2,
    "pos": 39,
    "source": "When a sound reaches a person, it may travel directly from its source or reflect from surrounding surfaces. A large hall with hard walls can produce many reflections that continue after the original sound stops. This persistence is known as reverberation. A certain amount of reverberation may enrich music, but too much can make speech difficult to understand because successive sounds overlap. Designers use absorbent panels, curtains and other materials to control reflections. The ideal acoustic environment depends on whether the space is intended for a concert, a classroom or another activity.",
    "ask": "What is the talk about?",
    "answer": "How reflected sound affects room acoustics.",
    "distractors": [
      "How to measure the distance between a speaker and listener.",
      "How sound volume changes as musical instruments age.",
      "How different materials generate sound in a room."
    ],
    "why": "The lecture concerns sound reflections, their persistence, and the way acoustic design balances those effects for different uses."
  },
  {
    "form": 2,
    "pos": 40,
    "source": "When a sound reaches a person, it may travel directly from its source or reflect from surrounding surfaces. A large hall with hard walls can produce many reflections that continue after the original sound stops. This persistence is known as reverberation. A certain amount of reverberation may enrich music, but too much can make speech difficult to understand because successive sounds overlap. Designers use absorbent panels, curtains and other materials to control reflections. The ideal acoustic environment depends on whether the space is intended for a concert, a classroom or another activity.",
    "ask": "What is reverberation?",
    "answer": "Sound that persists because of reflections.",
    "distractors": [
      "An increase in the frequency of a sound after it stops.",
      "A direct sound that reaches a listener before its reflections.",
      "The absorption of sound by curtains and panels."
    ],
    "why": "Reverberation is the continued presence of reflected sound after the original source stops producing it."
  },
  {
    "form": 2,
    "pos": 41,
    "source": "When a sound reaches a person, it may travel directly from its source or reflect from surrounding surfaces. A large hall with hard walls can produce many reflections that continue after the original sound stops. This persistence is known as reverberation. A certain amount of reverberation may enrich music, but too much can make speech difficult to understand because successive sounds overlap. Designers use absorbent panels, curtains and other materials to control reflections. The ideal acoustic environment depends on whether the space is intended for a concert, a classroom or another activity.",
    "ask": "Why can excessive reverberation reduce speech clarity?",
    "answer": "Successive sounds overlap.",
    "distractors": [
      "Reflections remove the original sound before it reaches listeners.",
      "Hard surfaces prevent any sound from reaching the back of a hall.",
      "The reflected sound always has a lower pitch than the speaker."
    ],
    "why": "Excessive reflections persist long enough to overlap successive sounds, making separate parts of speech harder to distinguish."
  },
  {
    "form": 2,
    "pos": 42,
    "source": "When a sound reaches a person, it may travel directly from its source or reflect from surrounding surfaces. A large hall with hard walls can produce many reflections that continue after the original sound stops. This persistence is known as reverberation. A certain amount of reverberation may enrich music, but too much can make speech difficult to understand because successive sounds overlap. Designers use absorbent panels, curtains and other materials to control reflections. The ideal acoustic environment depends on whether the space is intended for a concert, a classroom or another activity.",
    "ask": "How do designers choose acoustic treatments?",
    "answer": "According to the intended use of the space.",
    "distractors": [
      "Use the same amount of absorption in every room.",
      "Maximise reverberation regardless of the activity.",
      "Choose treatments solely by the size of the room."
    ],
    "why": "The desired amount of reflection depends on whether the room is used for music, classroom speech or another activity."
  },
  {
    "form": 2,
    "pos": 43,
    "source": "A city's street network can influence the movement of people as well as the movement of emergency vehicles. A network with several alternative routes is often more resilient when one road becomes blocked. However, building additional roads is expensive and can create other problems, such as more space being occupied by traffic infrastructure. Planners sometimes improve resilience by connecting existing streets, supporting cycling routes or providing public transport alternatives. The objective is to ensure that essential journeys can continue even when one part of the network fails. This approach differs from simply increasing the speed of travel under ideal conditions.",
    "ask": "What is the lecturer's main focus?",
    "answer": "Resilience of urban travel networks.",
    "distractors": [
      "Increasing the maximum travel speed on urban roads.",
      "Reducing construction costs by removing alternative routes.",
      "Estimating traffic volume when all roads are open."
    ],
    "why": "The talk focuses on how a network can maintain important journeys when some of its routes become unavailable."
  },
  {
    "form": 2,
    "pos": 44,
    "source": "A city's street network can influence the movement of people as well as the movement of emergency vehicles. A network with several alternative routes is often more resilient when one road becomes blocked. However, building additional roads is expensive and can create other problems, such as more space being occupied by traffic infrastructure. Planners sometimes improve resilience by connecting existing streets, supporting cycling routes or providing public transport alternatives. The objective is to ensure that essential journeys can continue even when one part of the network fails. This approach differs from simply increasing the speed of travel under ideal conditions.",
    "ask": "What benefit do alternative routes offer?",
    "answer": "Journeys can continue when a route is blocked.",
    "distractors": [
      "They ensure every journey has the same travel time.",
      "They remove the need for public transport.",
      "They allow road construction to continue without extra costs."
    ],
    "why": "When a road is blocked, alternative routes allow people and emergency vehicles to reach destinations by another path."
  },
  {
    "form": 2,
    "pos": 45,
    "source": "A city's street network can influence the movement of people as well as the movement of emergency vehicles. A network with several alternative routes is often more resilient when one road becomes blocked. However, building additional roads is expensive and can create other problems, such as more space being occupied by traffic infrastructure. Planners sometimes improve resilience by connecting existing streets, supporting cycling routes or providing public transport alternatives. The objective is to ensure that essential journeys can continue even when one part of the network fails. This approach differs from simply increasing the speed of travel under ideal conditions.",
    "ask": "Why does the lecturer mention the cost of roads?",
    "answer": "To explain a trade-off in adding infrastructure.",
    "distractors": [
      "To argue that new roads are the only way to improve travel.",
      "To explain why traffic infrastructure occupies no valuable space.",
      "To show that connecting existing streets always costs more."
    ],
    "why": "Additional roads may provide resilience but require money and space; the lecturer contrasts those costs with other ways to improve connections."
  },
  {
    "form": 2,
    "pos": 46,
    "source": "A city's street network can influence the movement of people as well as the movement of emergency vehicles. A network with several alternative routes is often more resilient when one road becomes blocked. However, building additional roads is expensive and can create other problems, such as more space being occupied by traffic infrastructure. Planners sometimes improve resilience by connecting existing streets, supporting cycling routes or providing public transport alternatives. The objective is to ensure that essential journeys can continue even when one part of the network fails. This approach differs from simply increasing the speed of travel under ideal conditions.",
    "ask": "What is the goal of resilience planning?",
    "answer": "Maintain essential journeys during disruptions.",
    "distractors": [
      "Maximise travel speed when every route is open.",
      "Make every road equally busy throughout the day.",
      "Eliminate the use of alternative transport during disruptions."
    ],
    "why": "Resilience planning prioritises maintaining essential journeys when part of the transport network fails, not just speed in normal conditions."
  },
  {
    "form": 3,
    "pos": 35,
    "source": "In many experiments, researchers measure a change rather than simply record a final value. Imagine two plants that end at the same height. If one was initially much shorter, it grew more during the experiment. Comparing only their final heights would hide this difference. For that reason, researchers record measurements before and after a treatment. They may also calculate the proportional change when initial values differ considerably. These comparisons help distinguish the effect being studied from differences that were present before the experiment began.",
    "ask": "What is the talk mainly about?",
    "answer": "Why initial measurements matter in experiments.",
    "distractors": [
      "Why researchers should use identical treatments for every plant.",
      "How to select the tallest plants for an experiment.",
      "Why final measurements are more reliable than initial observations."
    ],
    "why": "The talk explains why measuring a starting value is necessary to distinguish actual changes from differences that existed beforehand."
  },
  {
    "form": 3,
    "pos": 36,
    "source": "In many experiments, researchers measure a change rather than simply record a final value. Imagine two plants that end at the same height. If one was initially much shorter, it grew more during the experiment. Comparing only their final heights would hide this difference. For that reason, researchers record measurements before and after a treatment. They may also calculate the proportional change when initial values differ considerably. These comparisons help distinguish the effect being studied from differences that were present before the experiment began.",
    "ask": "Why mention two plants of equal final height?",
    "answer": "To show that equal outcomes can hide different changes.",
    "distractors": [
      "To show why taller plants always grow more slowly.",
      "To show that identical treatments produce identical growth.",
      "To illustrate that proportional change requires different final heights."
    ],
    "why": "Two plants can end at the same height yet have grown different amounts if they started at different heights."
  },
  {
    "form": 3,
    "pos": 37,
    "source": "In many experiments, researchers measure a change rather than simply record a final value. Imagine two plants that end at the same height. If one was initially much shorter, it grew more during the experiment. Comparing only their final heights would hide this difference. For that reason, researchers record measurements before and after a treatment. They may also calculate the proportional change when initial values differ considerably. These comparisons help distinguish the effect being studied from differences that were present before the experiment began.",
    "ask": "When may proportional change be useful?",
    "answer": "When initial values differ substantially.",
    "distractors": [
      "When all plants have identical starting values.",
      "When the treatment produces no measurable outcome.",
      "When only final measurements have been recorded."
    ],
    "why": "Comparing proportional changes may be useful when initial measurements differ considerably, because absolute changes can have different meanings."
  },
  {
    "form": 3,
    "pos": 38,
    "source": "In many experiments, researchers measure a change rather than simply record a final value. Imagine two plants that end at the same height. If one was initially much shorter, it grew more during the experiment. Comparing only their final heights would hide this difference. For that reason, researchers record measurements before and after a treatment. They may also calculate the proportional change when initial values differ considerably. These comparisons help distinguish the effect being studied from differences that were present before the experiment began.",
    "ask": "What does recording before and after help distinguish?",
    "answer": "Treatment-related change from pre-existing differences.",
    "distractors": [
      "Differences in the instruments used to measure final heights.",
      "The difference between absolute and proportional final values.",
      "The effect of selecting plants with identical final heights."
    ],
    "why": "Comparing measurements before and after a treatment helps distinguish the observed change from pre-existing differences between the subjects."
  },
  {
    "form": 3,
    "pos": 39,
    "source": "A written language often uses spaces to show where one word ends and another begins. Spoken language does not usually contain an equally clear pause between every word. Learners may hear a familiar sequence as one long unit, especially when speakers connect sounds. Experience helps listeners identify likely word boundaries through rhythm, familiar combinations and grammatical expectations. This is why listening to individual words is useful but insufficient. Practising phrases and short conversations can make connected speech easier to understand. Learners gradually recognise how words behave together rather than expecting each one to sound exactly as it does in isolation.",
    "ask": "What is the main challenge discussed?",
    "answer": "Identifying word boundaries in connected speech.",
    "distractors": [
      "Identifying grammatical errors in written sentences.",
      "Recognising the meaning of words that are never used in isolation.",
      "Learning to pronounce every word with an equal pause."
    ],
    "why": "Spoken words often run together without clear pauses, so the lecture focuses on recognising their boundaries in connected speech."
  },
  {
    "form": 3,
    "pos": 40,
    "source": "A written language often uses spaces to show where one word ends and another begins. Spoken language does not usually contain an equally clear pause between every word. Learners may hear a familiar sequence as one long unit, especially when speakers connect sounds. Experience helps listeners identify likely word boundaries through rhythm, familiar combinations and grammatical expectations. This is why listening to individual words is useful but insufficient. Practising phrases and short conversations can make connected speech easier to understand. Learners gradually recognise how words behave together rather than expecting each one to sound exactly as it does in isolation.",
    "ask": "What can help listeners find word boundaries?",
    "answer": "Familiar combinations and rhythm.",
    "distractors": [
      "A pause of equal duration after each spoken word.",
      "A written translation of every individual sound.",
      "The expectation that spoken words always match their isolated pronunciation."
    ],
    "why": "Listeners use rhythm, familiar combinations of words and grammatical expectations to infer likely boundaries in continuous speech."
  },
  {
    "form": 3,
    "pos": 41,
    "source": "A written language often uses spaces to show where one word ends and another begins. Spoken language does not usually contain an equally clear pause between every word. Learners may hear a familiar sequence as one long unit, especially when speakers connect sounds. Experience helps listeners identify likely word boundaries through rhythm, familiar combinations and grammatical expectations. This is why listening to individual words is useful but insufficient. Practising phrases and short conversations can make connected speech easier to understand. Learners gradually recognise how words behave together rather than expecting each one to sound exactly as it does in isolation.",
    "ask": "Why does the lecturer recommend phrases?",
    "answer": "They show how words sound together.",
    "distractors": [
      "They help learners replace listening practice with reading practice.",
      "They allow learners to avoid hearing unfamiliar combinations.",
      "They teach speakers to insert longer pauses between words."
    ],
    "why": "Phrases and conversations expose learners to the way sounds connect, which isolated word practice cannot fully demonstrate."
  },
  {
    "form": 3,
    "pos": 42,
    "source": "A written language often uses spaces to show where one word ends and another begins. Spoken language does not usually contain an equally clear pause between every word. Learners may hear a familiar sequence as one long unit, especially when speakers connect sounds. Experience helps listeners identify likely word boundaries through rhythm, familiar combinations and grammatical expectations. This is why listening to individual words is useful but insufficient. Practising phrases and short conversations can make connected speech easier to understand. Learners gradually recognise how words behave together rather than expecting each one to sound exactly as it does in isolation.",
    "ask": "What difference is described between written and spoken language?",
    "answer": "Writing often marks boundaries more explicitly.",
    "distractors": [
      "Speech always marks boundaries with pauses, while writing does not.",
      "Writing and speech both use identical boundary signals.",
      "Written words have fewer grammatical cues than spoken ones."
    ],
    "why": "Writing often separates words with spaces; spoken language does not normally provide an equivalent pause between each pair of words."
  },
  {
    "form": 3,
    "pos": 43,
    "source": "In a market, information about product quality is not always equally available to sellers and buyers. A seller may know whether a used machine has been maintained, while a buyer sees only its appearance. This difference can discourage purchases even when the product is reliable. Sellers can reduce uncertainty by providing service records, independent inspection reports or guarantees. Such evidence does not make every purchase risk-free, but it gives buyers more reason to trust claims that would otherwise be difficult to verify. Economists study these situations because information influences both prices and the willingness of people to trade.",
    "ask": "What is the topic?",
    "answer": "Unequal access to information in markets.",
    "distractors": [
      "How sellers determine the maintenance costs of machines.",
      "How buyers compare prices when product quality is known.",
      "Why guarantees make every transaction risk-free."
    ],
    "why": "The talk discusses how differences in access to information about quality affect trust, pricing and willingness to trade."
  },
  {
    "form": 3,
    "pos": 44,
    "source": "In a market, information about product quality is not always equally available to sellers and buyers. A seller may know whether a used machine has been maintained, while a buyer sees only its appearance. This difference can discourage purchases even when the product is reliable. Sellers can reduce uncertainty by providing service records, independent inspection reports or guarantees. Such evidence does not make every purchase risk-free, but it gives buyers more reason to trust claims that would otherwise be difficult to verify. Economists study these situations because information influences both prices and the willingness of people to trade.",
    "ask": "Why may buyers hesitate?",
    "answer": "They lack reliable information about quality.",
    "distractors": [
      "They have more information about maintenance than sellers do.",
      "They cannot compare prices even when products are identical.",
      "They must obtain a guarantee before they can inspect a product."
    ],
    "why": "A buyer may see a machine's appearance but lack the seller's knowledge of maintenance, creating uncertainty even for reliable goods."
  },
  {
    "form": 3,
    "pos": 45,
    "source": "In a market, information about product quality is not always equally available to sellers and buyers. A seller may know whether a used machine has been maintained, while a buyer sees only its appearance. This difference can discourage purchases even when the product is reliable. Sellers can reduce uncertainty by providing service records, independent inspection reports or guarantees. Such evidence does not make every purchase risk-free, but it gives buyers more reason to trust claims that would otherwise be difficult to verify. Economists study these situations because information influences both prices and the willingness of people to trade.",
    "ask": "What purpose does a service record serve?",
    "answer": "It provides evidence of past maintenance.",
    "distractors": [
      "It sets a guaranteed selling price for the machine.",
      "It replaces the need for a buyer to consider product quality.",
      "It identifies the cost of all future repairs."
    ],
    "why": "A service record documents past maintenance and makes the seller's claims about the machine easier for a buyer to verify."
  },
  {
    "form": 3,
    "pos": 46,
    "source": "In a market, information about product quality is not always equally available to sellers and buyers. A seller may know whether a used machine has been maintained, while a buyer sees only its appearance. This difference can discourage purchases even when the product is reliable. Sellers can reduce uncertainty by providing service records, independent inspection reports or guarantees. Such evidence does not make every purchase risk-free, but it gives buyers more reason to trust claims that would otherwise be difficult to verify. Economists study these situations because information influences both prices and the willingness of people to trade.",
    "ask": "What is the lecturer's conclusion?",
    "answer": "Information can affect whether trade occurs.",
    "distractors": [
      "Only product appearance affects willingness to buy.",
      "Equal access to information guarantees that all goods will sell.",
      "Information influences prices but has no effect on purchasing decisions."
    ],
    "why": "The lecturer concludes that information affects both prices and people's willingness to enter into a transaction."
  },
  {
    "form": 4,
    "pos": 35,
    "source": "A common misconception about evaporation is that water must reach its boiling point before it can become vapour. In fact, molecules at a liquid's surface have a range of energies. Some have sufficient energy to escape even when the liquid is far below boiling temperature. This is why wet clothes can dry on a cool day. Evaporation tends to become faster when air movement carries moist air away from the surface. High humidity can slow it because the surrounding air already contains considerable water vapour. These factors explain why drying depends on more than temperature alone.",
    "ask": "What misconception does the lecturer correct?",
    "answer": "Evaporation requires boiling.",
    "distractors": [
      "Water evaporates at the same rate in all weather conditions.",
      "Evaporation can occur only when air is moving.",
      "Water molecules at the surface all possess identical energy."
    ],
    "why": "Some surface molecules can escape below the boiling point, so the lecture corrects the belief that boiling is required for evaporation."
  },
  {
    "form": 4,
    "pos": 36,
    "source": "A common misconception about evaporation is that water must reach its boiling point before it can become vapour. In fact, molecules at a liquid's surface have a range of energies. Some have sufficient energy to escape even when the liquid is far below boiling temperature. This is why wet clothes can dry on a cool day. Evaporation tends to become faster when air movement carries moist air away from the surface. High humidity can slow it because the surrounding air already contains considerable water vapour. These factors explain why drying depends on more than temperature alone.",
    "ask": "Why mention wet clothes?",
    "answer": "To illustrate evaporation below boiling temperature.",
    "distractors": [
      "To show how fabric raises water to its boiling point.",
      "To demonstrate that cool air prevents evaporation.",
      "To compare the drying temperatures of different materials."
    ],
    "why": "Wet clothes drying on a cool day provide a familiar example of liquid water becoming vapour without reaching boiling temperature."
  },
  {
    "form": 4,
    "pos": 37,
    "source": "A common misconception about evaporation is that water must reach its boiling point before it can become vapour. In fact, molecules at a liquid's surface have a range of energies. Some have sufficient energy to escape even when the liquid is far below boiling temperature. This is why wet clothes can dry on a cool day. Evaporation tends to become faster when air movement carries moist air away from the surface. High humidity can slow it because the surrounding air already contains considerable water vapour. These factors explain why drying depends on more than temperature alone.",
    "ask": "How can air movement speed drying?",
    "answer": "It carries moist air away.",
    "distractors": [
      "It increases the humidity of the air at the wet surface.",
      "It prevents energetic molecules from escaping the liquid.",
      "It raises the boiling point of the water in the clothes."
    ],
    "why": "Air movement removes moisture-rich air near the surface, allowing evaporation to proceed more rapidly."
  },
  {
    "form": 4,
    "pos": 38,
    "source": "A common misconception about evaporation is that water must reach its boiling point before it can become vapour. In fact, molecules at a liquid's surface have a range of energies. Some have sufficient energy to escape even when the liquid is far below boiling temperature. This is why wet clothes can dry on a cool day. Evaporation tends to become faster when air movement carries moist air away from the surface. High humidity can slow it because the surrounding air already contains considerable water vapour. These factors explain why drying depends on more than temperature alone.",
    "ask": "Why does high humidity slow evaporation?",
    "answer": "The surrounding air already contains much water vapour.",
    "distractors": [
      "Humid air increases the energy required for water to boil.",
      "Humid air prevents the surrounding air from moving.",
      "Humidity reduces the amount of liquid water on the surface."
    ],
    "why": "When the surrounding air already contains considerable water vapour, evaporation tends to proceed more slowly."
  },
  {
    "form": 4,
    "pos": 39,
    "source": "The way a question is phrased can affect the answers people give in a survey. Suppose one questionnaire asks whether a new park is worth its cost, while another asks whether residents support creating more green space. Both questions relate to the same proposal, but they direct attention to different considerations. Survey designers try to use neutral wording and test questions with a small group before collecting data widely. They also avoid combining two issues in one question, because respondents may agree with one part and disagree with the other. Clear wording helps make results easier to interpret.",
    "ask": "What is the main topic?",
    "answer": "How question wording can influence survey results.",
    "distractors": [
      "How survey designers select the size of a representative sample.",
      "How public parks influence the cost of local services.",
      "Why people with similar opinions respond at different speeds."
    ],
    "why": "The lecture shows how framing and combining questions can influence survey responses and make results harder to interpret."
  },
  {
    "form": 4,
    "pos": 40,
    "source": "The way a question is phrased can affect the answers people give in a survey. Suppose one questionnaire asks whether a new park is worth its cost, while another asks whether residents support creating more green space. Both questions relate to the same proposal, but they direct attention to different considerations. Survey designers try to use neutral wording and test questions with a small group before collecting data widely. They also avoid combining two issues in one question, because respondents may agree with one part and disagree with the other. Clear wording helps make results easier to interpret.",
    "ask": "Why compare the two park questions?",
    "answer": "They emphasise different aspects of the proposal.",
    "distractors": [
      "They measure support for two unrelated park projects.",
      "They show that the cost and benefits of a park are identical issues.",
      "They demonstrate that changing wording cannot affect an answer."
    ],
    "why": "One version draws attention to cost and the other to green space, so respondents may consider different aspects of the same proposal."
  },
  {
    "form": 4,
    "pos": 41,
    "source": "The way a question is phrased can affect the answers people give in a survey. Suppose one questionnaire asks whether a new park is worth its cost, while another asks whether residents support creating more green space. Both questions relate to the same proposal, but they direct attention to different considerations. Survey designers try to use neutral wording and test questions with a small group before collecting data widely. They also avoid combining two issues in one question, because respondents may agree with one part and disagree with the other. Clear wording helps make results easier to interpret.",
    "ask": "Why avoid combining two issues in one question?",
    "answer": "Respondents may have different views on the two issues.",
    "distractors": [
      "It makes each survey unnecessarily short.",
      "It requires respondents to provide more demographic information.",
      "It prevents respondents from understanding either issue separately."
    ],
    "why": "A respondent could agree with one proposition but disagree with the other, making a single answer difficult to interpret."
  },
  {
    "form": 4,
    "pos": 42,
    "source": "The way a question is phrased can affect the answers people give in a survey. Suppose one questionnaire asks whether a new park is worth its cost, while another asks whether residents support creating more green space. Both questions relate to the same proposal, but they direct attention to different considerations. Survey designers try to use neutral wording and test questions with a small group before collecting data widely. They also avoid combining two issues in one question, because respondents may agree with one part and disagree with the other. Clear wording helps make results easier to interpret.",
    "ask": "What is the purpose of a small preliminary test?",
    "answer": "Identify problems with questions before wide distribution.",
    "distractors": [
      "Determine the final results without surveying more people.",
      "Persuade respondents to support the proposed project.",
      "Choose the opinions that should be included in the survey."
    ],
    "why": "Testing questions with a small group helps designers detect wording problems before distributing the survey widely."
  },
  {
    "form": 4,
    "pos": 43,
    "source": "When an electrical device operates, some energy may be converted into forms that are not useful for its intended purpose. An electric motor, for instance, produces motion, but it may also become warm because of electrical resistance and friction. The useful output is only part of the total energy supplied. Engineers calculate efficiency by comparing useful output with input. Improving efficiency can reduce the energy required to perform the same task. However, the definition of useful output depends on the device: heat is unwanted in many motors but is the intended output of an electric heater.",
    "ask": "What concept is explained?",
    "answer": "Energy efficiency.",
    "distractors": [
      "How electrical devices store energy after being switched off.",
      "How engineers calculate the temperature of a motor.",
      "How different devices produce identical useful outputs."
    ],
    "why": "The talk explains efficiency as the relationship between the useful energy output of a device and the energy supplied to it."
  },
  {
    "form": 4,
    "pos": 44,
    "source": "When an electrical device operates, some energy may be converted into forms that are not useful for its intended purpose. An electric motor, for instance, produces motion, but it may also become warm because of electrical resistance and friction. The useful output is only part of the total energy supplied. Engineers calculate efficiency by comparing useful output with input. Improving efficiency can reduce the energy required to perform the same task. However, the definition of useful output depends on the device: heat is unwanted in many motors but is the intended output of an electric heater.",
    "ask": "Why does the lecturer mention a warm motor?",
    "answer": "To illustrate energy transferred into an unwanted form.",
    "distractors": [
      "To show that heat is the motor's intended output.",
      "To explain why warmer motors always produce more motion.",
      "To illustrate a device that converts all input into useful work."
    ],
    "why": "The motor's warmth illustrates energy transferred through resistance and friction into a form that is not its intended useful output."
  },
  {
    "form": 4,
    "pos": 45,
    "source": "When an electrical device operates, some energy may be converted into forms that are not useful for its intended purpose. An electric motor, for instance, produces motion, but it may also become warm because of electrical resistance and friction. The useful output is only part of the total energy supplied. Engineers calculate efficiency by comparing useful output with input. Improving efficiency can reduce the energy required to perform the same task. However, the definition of useful output depends on the device: heat is unwanted in many motors but is the intended output of an electric heater.",
    "ask": "How is efficiency evaluated?",
    "answer": "Compare useful output with energy input.",
    "distractors": [
      "Compare the device's temperature before and after operation.",
      "Compare the energy input of two devices regardless of their output.",
      "Measure only the total energy that the device consumes."
    ],
    "why": "Efficiency compares useful output with energy input, rather than treating every form of output as equally useful."
  },
  {
    "form": 4,
    "pos": 46,
    "source": "When an electrical device operates, some energy may be converted into forms that are not useful for its intended purpose. An electric motor, for instance, produces motion, but it may also become warm because of electrical resistance and friction. The useful output is only part of the total energy supplied. Engineers calculate efficiency by comparing useful output with input. Improving efficiency can reduce the energy required to perform the same task. However, the definition of useful output depends on the device: heat is unwanted in many motors but is the intended output of an electric heater.",
    "ask": "Why is an electric heater mentioned?",
    "answer": "Heat can be useful output in another device.",
    "distractors": [
      "To show that heating devices do not require electrical input.",
      "To demonstrate that heat is always wasted energy.",
      "To explain why all motors should be replaced by heaters."
    ],
    "why": "An electric heater illustrates that usefulness depends on purpose: heat is the desired output for a heater, unlike many motors."
  },
  {
    "form": 5,
    "pos": 35,
    "source": "When engineers evaluate the reliability of a component, they often distinguish between a single large force and many smaller forces applied repeatedly. A metal part may survive one load without visible damage, yet develop tiny cracks after thousands of repeated loading cycles. This process is known as fatigue. The cracks may grow gradually until the part can no longer support its usual load. Engineers investigate fatigue by testing specimens under controlled repeated forces and examining where cracks begin. Regular inspection is also important because a component that looks intact from a distance may already contain small defects.",
    "ask": "What is the topic?",
    "answer": "Damage caused by repeated loading.",
    "distractors": [
      "The effects of a single maximum force on a new component.",
      "How engineers select materials based only on visible defects.",
      "How the weight of a metal component determines its reliability."
    ],
    "why": "The lecture explains fatigue, in which repeated loading can create and enlarge cracks even when a single load causes no visible damage."
  },
  {
    "form": 5,
    "pos": 36,
    "source": "When engineers evaluate the reliability of a component, they often distinguish between a single large force and many smaller forces applied repeatedly. A metal part may survive one load without visible damage, yet develop tiny cracks after thousands of repeated loading cycles. This process is known as fatigue. The cracks may grow gradually until the part can no longer support its usual load. Engineers investigate fatigue by testing specimens under controlled repeated forces and examining where cracks begin. Regular inspection is also important because a component that looks intact from a distance may already contain small defects.",
    "ask": "How does fatigue differ from a single overload?",
    "answer": "Damage can accumulate over many cycles.",
    "distractors": [
      "It occurs only when a force exceeds the maximum load at once.",
      "It immediately produces a large visible fracture.",
      "It is measured by the weight of an unloaded specimen."
    ],
    "why": "Fatigue differs from a single overload because repeated smaller forces can gradually accumulate damage over many loading cycles."
  },
  {
    "form": 5,
    "pos": 37,
    "source": "When engineers evaluate the reliability of a component, they often distinguish between a single large force and many smaller forces applied repeatedly. A metal part may survive one load without visible damage, yet develop tiny cracks after thousands of repeated loading cycles. This process is known as fatigue. The cracks may grow gradually until the part can no longer support its usual load. Engineers investigate fatigue by testing specimens under controlled repeated forces and examining where cracks begin. Regular inspection is also important because a component that looks intact from a distance may already contain small defects.",
    "ask": "Why might a component appear intact?",
    "answer": "Early cracks can be very small.",
    "distractors": [
      "Repeated forces remove small cracks from the metal.",
      "Fatigue occurs only on surfaces that cannot be inspected.",
      "A component without visible damage cannot experience fatigue."
    ],
    "why": "Cracks at an early stage can be too small to notice from a distance, even though the component is already damaged."
  },
  {
    "form": 5,
    "pos": 38,
    "source": "When engineers evaluate the reliability of a component, they often distinguish between a single large force and many smaller forces applied repeatedly. A metal part may survive one load without visible damage, yet develop tiny cracks after thousands of repeated loading cycles. This process is known as fatigue. The cracks may grow gradually until the part can no longer support its usual load. Engineers investigate fatigue by testing specimens under controlled repeated forces and examining where cracks begin. Regular inspection is also important because a component that looks intact from a distance may already contain small defects.",
    "ask": "What method is mentioned for investigating fatigue?",
    "answer": "Apply controlled repeated forces.",
    "distractors": [
      "Apply one large force until a specimen breaks.",
      "Examine specimens without applying any load.",
      "Compare the mass of components after removing visible cracks."
    ],
    "why": "Engineers apply repeated forces under controlled conditions and examine where cracks begin to investigate the fatigue process."
  },
  {
    "form": 5,
    "pos": 39,
    "source": "A museum visitor may encounter an object displayed far from the place where it was originally used. Its appearance can be interesting, but without context the visitor may misunderstand its function. Curators use photographs, maps or descriptions of ordinary activities to help reconstruct that context. For example, a simple wooden tool may become more meaningful when visitors see how it was held and what material it shaped. However, reconstructions should distinguish evidence from educated guesses. A display that appears convincing is not necessarily historically accurate unless its interpretation is supported by records or research.",
    "ask": "What is the main idea?",
    "answer": "Context and evidence help visitors interpret objects.",
    "distractors": [
      "Attractive displays are sufficient to explain historical objects.",
      "Museum visitors learn best when all reconstruction is avoided.",
      "Curators should rely on an object's appearance rather than external records."
    ],
    "why": "The lecturer emphasises using contextual material and supported interpretations to help visitors understand objects accurately."
  },
  {
    "form": 5,
    "pos": 40,
    "source": "A museum visitor may encounter an object displayed far from the place where it was originally used. Its appearance can be interesting, but without context the visitor may misunderstand its function. Curators use photographs, maps or descriptions of ordinary activities to help reconstruct that context. For example, a simple wooden tool may become more meaningful when visitors see how it was held and what material it shaped. However, reconstructions should distinguish evidence from educated guesses. A display that appears convincing is not necessarily historically accurate unless its interpretation is supported by records or research.",
    "ask": "Why mention a wooden tool?",
    "answer": "To show how use can be clarified by context.",
    "distractors": [
      "To show that wooden objects are easier to preserve than metal ones.",
      "To demonstrate that a tool's original material reveals its exact age.",
      "To explain why every museum needs a reconstruction of a workshop."
    ],
    "why": "Showing how the wooden tool was held and what it shaped helps visitors understand its function beyond its appearance alone."
  },
  {
    "form": 5,
    "pos": 41,
    "source": "A museum visitor may encounter an object displayed far from the place where it was originally used. Its appearance can be interesting, but without context the visitor may misunderstand its function. Curators use photographs, maps or descriptions of ordinary activities to help reconstruct that context. For example, a simple wooden tool may become more meaningful when visitors see how it was held and what material it shaped. However, reconstructions should distinguish evidence from educated guesses. A display that appears convincing is not necessarily historically accurate unless its interpretation is supported by records or research.",
    "ask": "What distinction should reconstructions make?",
    "answer": "Evidence versus informed speculation.",
    "distractors": [
      "The object's original location versus its current display location.",
      "Photographs taken indoors versus photographs taken outdoors.",
      "Visually convincing displays versus unattractive displays."
    ],
    "why": "Reconstructions should distinguish claims supported by evidence from informed guesses, even if both look convincing to visitors."
  },
  {
    "form": 5,
    "pos": 42,
    "source": "A museum visitor may encounter an object displayed far from the place where it was originally used. Its appearance can be interesting, but without context the visitor may misunderstand its function. Curators use photographs, maps or descriptions of ordinary activities to help reconstruct that context. For example, a simple wooden tool may become more meaningful when visitors see how it was held and what material it shaped. However, reconstructions should distinguish evidence from educated guesses. A display that appears convincing is not necessarily historically accurate unless its interpretation is supported by records or research.",
    "ask": "What makes an interpretation trustworthy?",
    "answer": "Support from records or research.",
    "distractors": [
      "A realistic appearance without supporting documentation.",
      "The number of visitors who agree with the interpretation.",
      "The object's placement next to other visually similar objects."
    ],
    "why": "The lecturer says historical accuracy depends on support from records or research, not simply how persuasive a display appears."
  },
  {
    "form": 5,
    "pos": 43,
    "source": "Imagine a team developing a new navigation application. During early testing, users may complete a task successfully but take several unnecessary steps. If the team records only whether the task was completed, these difficulties remain hidden. Usability researchers also observe the route users follow, the time they spend, and points at which they hesitate or ask for help. These observations can reveal problems that users do not mention in a questionnaire. The team can then redesign the interface and repeat the test to see whether the change reduces confusion. Successful completion is important, but it is only one indicator of usability.",
    "ask": "What is the lecturer's main point?",
    "answer": "Usability requires more evidence than task completion.",
    "distractors": [
      "Usability can be measured by the total number of completed tasks.",
      "Usability researchers should rely primarily on questionnaires.",
      "Redesigning an interface eliminates the need for further testing."
    ],
    "why": "Completion indicates whether users achieved a goal, but observations of their steps, time and hesitation reveal additional usability issues."
  },
  {
    "form": 5,
    "pos": 44,
    "source": "Imagine a team developing a new navigation application. During early testing, users may complete a task successfully but take several unnecessary steps. If the team records only whether the task was completed, these difficulties remain hidden. Usability researchers also observe the route users follow, the time they spend, and points at which they hesitate or ask for help. These observations can reveal problems that users do not mention in a questionnaire. The team can then redesign the interface and repeat the test to see whether the change reduces confusion. Successful completion is important, but it is only one indicator of usability.",
    "ask": "What could be hidden by a completion-only measure?",
    "answer": "Unnecessary steps and confusion.",
    "distractors": [
      "The overall proportion of participants who finish a task.",
      "Whether the navigation application can open at all.",
      "The number of tasks originally included in the test."
    ],
    "why": "Users may finish despite taking unnecessary steps or experiencing confusion, so a completion-only measure can hide those difficulties."
  },
  {
    "form": 5,
    "pos": 45,
    "source": "Imagine a team developing a new navigation application. During early testing, users may complete a task successfully but take several unnecessary steps. If the team records only whether the task was completed, these difficulties remain hidden. Usability researchers also observe the route users follow, the time they spend, and points at which they hesitate or ask for help. These observations can reveal problems that users do not mention in a questionnaire. The team can then redesign the interface and repeat the test to see whether the change reduces confusion. Successful completion is important, but it is only one indicator of usability.",
    "ask": "Why observe hesitation?",
    "answer": "It can reveal difficulties users may not report.",
    "distractors": [
      "It shows that every slow user has misunderstood the same feature.",
      "It eliminates the need to examine the route a user follows.",
      "It allows researchers to replace all other measures of usability."
    ],
    "why": "Observing hesitation can reveal difficulties that a user does not mention in a questionnaire or cannot easily describe afterwards."
  },
  {
    "form": 5,
    "pos": 46,
    "source": "Imagine a team developing a new navigation application. During early testing, users may complete a task successfully but take several unnecessary steps. If the team records only whether the task was completed, these difficulties remain hidden. Usability researchers also observe the route users follow, the time they spend, and points at which they hesitate or ask for help. These observations can reveal problems that users do not mention in a questionnaire. The team can then redesign the interface and repeat the test to see whether the change reduces confusion. Successful completion is important, but it is only one indicator of usability.",
    "ask": "Why repeat a test after redesign?",
    "answer": "To check whether confusion has decreased.",
    "distractors": [
      "To ensure that participants remember the original interface.",
      "To record completion rates without considering user behaviour.",
      "To confirm that every redesigned screen looks different."
    ],
    "why": "Repeating the test after a change lets the team assess whether that redesign actually reduced confusion rather than merely changed the interface."
  },
  {
    "form": 6,
    "pos": 35,
    "source": "An object floating in water pushes some water aside. The weight of the displaced water corresponds to the upward force acting on the object. A steel ship can float even though solid steel is denser than water, because its shape encloses a large volume of air. The average density of the ship and its contents can be low enough for it to displace the required amount of water before sinking. Loading additional cargo makes the ship sit lower. Designers calculate safe loading limits to leave sufficient space between the water and the deck.",
    "ask": "Why can a steel ship float?",
    "answer": "Its overall shape and air-filled volume reduce average density.",
    "distractors": [
      "Steel becomes less dense when it is placed in water.",
      "The cargo inside a steel ship exerts an upward force.",
      "The ship's steel hull does not displace any water."
    ],
    "why": "The hull encloses a large air-filled volume, reducing the average density enough to displace the water needed for flotation."
  },
  {
    "form": 6,
    "pos": 36,
    "source": "An object floating in water pushes some water aside. The weight of the displaced water corresponds to the upward force acting on the object. A steel ship can float even though solid steel is denser than water, because its shape encloses a large volume of air. The average density of the ship and its contents can be low enough for it to displace the required amount of water before sinking. Loading additional cargo makes the ship sit lower. Designers calculate safe loading limits to leave sufficient space between the water and the deck.",
    "ask": "What happens when cargo is added?",
    "answer": "The ship displaces more water and sits lower.",
    "distractors": [
      "It displaces less water and rises higher.",
      "It sits at the same height but displaces heavier water.",
      "It rises because the average density decreases."
    ],
    "why": "Adding cargo increases the weight to be supported, so the ship sits lower and displaces more water."
  },
  {
    "form": 6,
    "pos": 37,
    "source": "An object floating in water pushes some water aside. The weight of the displaced water corresponds to the upward force acting on the object. A steel ship can float even though solid steel is denser than water, because its shape encloses a large volume of air. The average density of the ship and its contents can be low enough for it to displace the required amount of water before sinking. Loading additional cargo makes the ship sit lower. Designers calculate safe loading limits to leave sufficient space between the water and the deck.",
    "ask": "What does the lecturer say about displaced water?",
    "answer": "Its weight relates to the upward force.",
    "distractors": [
      "Its volume alone determines the ship's total weight.",
      "Its weight is unrelated to the force acting on the hull.",
      "Its weight decreases whenever the ship is loaded."
    ],
    "why": "The lecturer relates the weight of the displaced water to the upward force supporting the floating object."
  },
  {
    "form": 6,
    "pos": 38,
    "source": "An object floating in water pushes some water aside. The weight of the displaced water corresponds to the upward force acting on the object. A steel ship can float even though solid steel is denser than water, because its shape encloses a large volume of air. The average density of the ship and its contents can be low enough for it to displace the required amount of water before sinking. Loading additional cargo makes the ship sit lower. Designers calculate safe loading limits to leave sufficient space between the water and the deck.",
    "ask": "Why calculate loading limits?",
    "answer": "To maintain a safe margin above the water.",
    "distractors": [
      "To maximise cargo weight without considering deck height.",
      "To ensure the ship displaces the smallest volume of water possible.",
      "To keep the ship at the same depth regardless of cargo."
    ],
    "why": "Safe loading limits preserve sufficient clearance between the water and deck when additional weight makes the vessel sit lower."
  },
  {
    "form": 6,
    "pos": 39,
    "source": "A newspaper's headline and its article serve different purposes. A headline must convey a topic quickly within a limited space, while the article can explain qualifications and context. Readers who rely only on headlines may form conclusions that the full article does not support. For instance, a headline describing a study as a breakthrough may omit that the experiment involved a small sample. Media researchers examine how presentation influences readers' interpretation. They may compare reactions to the same article with different headlines to isolate the effect of wording.",
    "ask": "What distinction is made?",
    "answer": "A headline summarises briefly while an article supplies context.",
    "distractors": [
      "A headline gives detailed context while the article states a topic briefly.",
      "A headline and its article must provide exactly the same information.",
      "An article is mainly intended to repeat the headline in different words."
    ],
    "why": "The headline communicates a topic quickly within limited space, whereas the article can provide qualifications and additional context."
  },
  {
    "form": 6,
    "pos": 40,
    "source": "A newspaper's headline and its article serve different purposes. A headline must convey a topic quickly within a limited space, while the article can explain qualifications and context. Readers who rely only on headlines may form conclusions that the full article does not support. For instance, a headline describing a study as a breakthrough may omit that the experiment involved a small sample. Media researchers examine how presentation influences readers' interpretation. They may compare reactions to the same article with different headlines to isolate the effect of wording.",
    "ask": "Why mention a small sample?",
    "answer": "To illustrate an important qualification a headline may omit.",
    "distractors": [
      "To argue that a small experiment can never produce useful findings.",
      "To show how readers calculate a study's sample size from its headline.",
      "To illustrate why headline length determines study quality."
    ],
    "why": "A headline calling a study a breakthrough may omit that it involved few participants, an important qualification provided by the article."
  },
  {
    "form": 6,
    "pos": 41,
    "source": "A newspaper's headline and its article serve different purposes. A headline must convey a topic quickly within a limited space, while the article can explain qualifications and context. Readers who rely only on headlines may form conclusions that the full article does not support. For instance, a headline describing a study as a breakthrough may omit that the experiment involved a small sample. Media researchers examine how presentation influences readers' interpretation. They may compare reactions to the same article with different headlines to isolate the effect of wording.",
    "ask": "How can researchers isolate headline effects?",
    "answer": "Vary the headline while keeping the article constant.",
    "distractors": [
      "Vary both the article and headline for every participant.",
      "Compare readers' reactions to articles on unrelated subjects.",
      "Keep the headline unchanged and vary the sample size of the study."
    ],
    "why": "Keeping the article constant while changing only the headline allows researchers to attribute differences in reactions to headline wording."
  },
  {
    "form": 6,
    "pos": 42,
    "source": "A newspaper's headline and its article serve different purposes. A headline must convey a topic quickly within a limited space, while the article can explain qualifications and context. Readers who rely only on headlines may form conclusions that the full article does not support. For instance, a headline describing a study as a breakthrough may omit that the experiment involved a small sample. Media researchers examine how presentation influences readers' interpretation. They may compare reactions to the same article with different headlines to isolate the effect of wording.",
    "ask": "What risk does relying on headlines create?",
    "answer": "Readers may draw unsupported conclusions.",
    "distractors": [
      "Readers may learn more qualifications than the article contains.",
      "Readers may become unable to recognise the topic of an article.",
      "Readers may automatically consult every source before forming an opinion."
    ],
    "why": "If a headline omits important context, readers may reach conclusions that the full article does not actually justify."
  },
  {
    "form": 6,
    "pos": 43,
    "source": "A plant growing near a window may gradually bend toward the light. This response is known as phototropism. It involves differences in growth on opposite sides of the stem, rather than the plant moving its roots to a new location. Bending can improve a plant's access to light needed for photosynthesis. Researchers can investigate the response by changing the direction of illumination and recording stem growth over time. Rotating a pot every few days may produce a more even shape in a household plant, although different species respond at different rates.",
    "ask": "What is phototropism?",
    "answer": "Growth in response to directional light.",
    "distractors": [
      "The movement of a plant's roots toward water.",
      "The production of energy from light in a leaf.",
      "The growth of stems at identical rates on both sides."
    ],
    "why": "Phototropism is a directional growth response to light, illustrated by a plant bending toward a window."
  },
  {
    "form": 6,
    "pos": 44,
    "source": "A plant growing near a window may gradually bend toward the light. This response is known as phototropism. It involves differences in growth on opposite sides of the stem, rather than the plant moving its roots to a new location. Bending can improve a plant's access to light needed for photosynthesis. Researchers can investigate the response by changing the direction of illumination and recording stem growth over time. Rotating a pot every few days may produce a more even shape in a household plant, although different species respond at different rates.",
    "ask": "What produces the bending described?",
    "answer": "Unequal growth on opposite sides of the stem.",
    "distractors": [
      "Movement of the roots toward the light source.",
      "Equal growth on both sides of the stem.",
      "A change in leaf colour without a change in growth."
    ],
    "why": "The stem bends because its opposite sides grow at different rates, not because the whole plant moves its roots."
  },
  {
    "form": 6,
    "pos": 45,
    "source": "A plant growing near a window may gradually bend toward the light. This response is known as phototropism. It involves differences in growth on opposite sides of the stem, rather than the plant moving its roots to a new location. Bending can improve a plant's access to light needed for photosynthesis. Researchers can investigate the response by changing the direction of illumination and recording stem growth over time. Rotating a pot every few days may produce a more even shape in a household plant, although different species respond at different rates.",
    "ask": "How can researchers test the response?",
    "answer": "Change light direction and observe growth.",
    "distractors": [
      "Keep illumination constant and measure the depth of roots.",
      "Change the pot size without altering illumination.",
      "Compare the colour of leaves before moving the roots."
    ],
    "why": "Researchers manipulate the direction of illumination and observe changes in stem growth over time to study the response."
  },
  {
    "form": 6,
    "pos": 46,
    "source": "A plant growing near a window may gradually bend toward the light. This response is known as phototropism. It involves differences in growth on opposite sides of the stem, rather than the plant moving its roots to a new location. Bending can improve a plant's access to light needed for photosynthesis. Researchers can investigate the response by changing the direction of illumination and recording stem growth over time. Rotating a pot every few days may produce a more even shape in a household plant, although different species respond at different rates.",
    "ask": "Why might someone rotate a household plant?",
    "answer": "To encourage more even growth.",
    "distractors": [
      "To make the plant stop responding to light.",
      "To increase the rate of root movement toward the window.",
      "To ensure every species grows at an identical speed."
    ],
    "why": "Rotating a pot changes which side receives light, potentially producing a more even shape, although species respond at different rates."
  },
  {
    "form": 7,
    "pos": 35,
    "source": "Scientists use the term renewable resource to describe something that can be replenished over a relevant period. This does not mean the resource is unlimited. A fish population may reproduce each year, but if people remove fish faster than the population can replace them, its size will decline. Sustainable management therefore considers both the rate of extraction and the rate of regeneration. The same principle applies to forests and groundwater, though their replenishment times differ. Monitoring is important because changes in temperature, habitat or rainfall can affect the rate at which resources recover.",
    "ask": "What is the central idea?",
    "answer": "Renewable resources can be depleted if use exceeds recovery.",
    "distractors": [
      "Renewable resources recover at a fixed rate regardless of use.",
      "Renewable resources can be used without monitoring extraction.",
      "A resource is renewable only if it recovers within one year."
    ],
    "why": "A resource may regenerate, but its available quantity declines when extraction exceeds the rate at which it is replenished."
  },
  {
    "form": 7,
    "pos": 36,
    "source": "Scientists use the term renewable resource to describe something that can be replenished over a relevant period. This does not mean the resource is unlimited. A fish population may reproduce each year, but if people remove fish faster than the population can replace them, its size will decline. Sustainable management therefore considers both the rate of extraction and the rate of regeneration. The same principle applies to forests and groundwater, though their replenishment times differ. Monitoring is important because changes in temperature, habitat or rainfall can affect the rate at which resources recover.",
    "ask": "Why mention a fish population?",
    "answer": "To illustrate the balance between removal and reproduction.",
    "distractors": [
      "To show that all renewable resources recover annually.",
      "To compare the recovery times of fish and groundwater directly.",
      "To demonstrate that environmental conditions do not affect reproduction."
    ],
    "why": "Fish reproduce, but a population shrinks when removal exceeds replacement; this illustrates the need to balance use and recovery."
  },
  {
    "form": 7,
    "pos": 37,
    "source": "Scientists use the term renewable resource to describe something that can be replenished over a relevant period. This does not mean the resource is unlimited. A fish population may reproduce each year, but if people remove fish faster than the population can replace them, its size will decline. Sustainable management therefore considers both the rate of extraction and the rate of regeneration. The same principle applies to forests and groundwater, though their replenishment times differ. Monitoring is important because changes in temperature, habitat or rainfall can affect the rate at which resources recover.",
    "ask": "What does sustainable management compare?",
    "answer": "Extraction and regeneration rates.",
    "distractors": [
      "The market prices of renewable and nonrenewable resources.",
      "The total quantity of resources extracted in different countries.",
      "The time required for all resources to recover at an identical rate."
    ],
    "why": "Sustainable management compares the rate of removal with the rate of regeneration, rather than assuming that a renewable supply is unlimited."
  },
  {
    "form": 7,
    "pos": 38,
    "source": "Scientists use the term renewable resource to describe something that can be replenished over a relevant period. This does not mean the resource is unlimited. A fish population may reproduce each year, but if people remove fish faster than the population can replace them, its size will decline. Sustainable management therefore considers both the rate of extraction and the rate of regeneration. The same principle applies to forests and groundwater, though their replenishment times differ. Monitoring is important because changes in temperature, habitat or rainfall can affect the rate at which resources recover.",
    "ask": "Why is monitoring needed?",
    "answer": "Recovery rates can change with environmental conditions.",
    "distractors": [
      "Resource extraction is independent of environmental conditions.",
      "All renewable resources recover at the same speed.",
      "Monitoring can prevent every change in temperature and rainfall."
    ],
    "why": "Environmental changes such as rainfall or habitat conditions can alter replenishment rates, so managers need updated observations."
  },
  {
    "form": 7,
    "pos": 39,
    "source": "When a photographer adjusts an aperture, they change the size of the opening through which light enters a camera. A larger opening allows more light to reach the sensor, which can be useful in dim conditions. It can also reduce the range of distances that appear sharply focused. A smaller opening generally increases that range but admits less light, so a longer exposure or other adjustment may be necessary. Photographers select aperture according to both lighting and the visual result they want. A portrait and a landscape may therefore require different choices even on the same day.",
    "ask": "What control is explained?",
    "answer": "Camera aperture.",
    "distractors": [
      "Camera shutter speed.",
      "Camera sensor size.",
      "Camera focal length."
    ],
    "why": "The aperture is the opening that controls how much light reaches the camera sensor and affects the range of sharp focus."
  },
  {
    "form": 7,
    "pos": 40,
    "source": "When a photographer adjusts an aperture, they change the size of the opening through which light enters a camera. A larger opening allows more light to reach the sensor, which can be useful in dim conditions. It can also reduce the range of distances that appear sharply focused. A smaller opening generally increases that range but admits less light, so a longer exposure or other adjustment may be necessary. Photographers select aperture according to both lighting and the visual result they want. A portrait and a landscape may therefore require different choices even on the same day.",
    "ask": "Why use a larger aperture in dim conditions?",
    "answer": "It allows more light to enter.",
    "distractors": [
      "It makes more distances appear sharply focused.",
      "It automatically increases exposure time.",
      "It reduces the amount of light reaching the sensor."
    ],
    "why": "A larger aperture admits more light, which helps when illumination is limited, although the range of sharp focus can be reduced."
  },
  {
    "form": 7,
    "pos": 41,
    "source": "When a photographer adjusts an aperture, they change the size of the opening through which light enters a camera. A larger opening allows more light to reach the sensor, which can be useful in dim conditions. It can also reduce the range of distances that appear sharply focused. A smaller opening generally increases that range but admits less light, so a longer exposure or other adjustment may be necessary. Photographers select aperture according to both lighting and the visual result they want. A portrait and a landscape may therefore require different choices even on the same day.",
    "ask": "What trade-off accompanies a smaller opening?",
    "answer": "Greater depth of focus but less incoming light.",
    "distractors": [
      "Less depth of focus and more incoming light.",
      "Greater depth of focus and more incoming light.",
      "Less depth of focus without a change in incoming light."
    ],
    "why": "A smaller opening generally increases the range of distances in focus but allows less light through, potentially requiring a longer exposure."
  },
  {
    "form": 7,
    "pos": 42,
    "source": "When a photographer adjusts an aperture, they change the size of the opening through which light enters a camera. A larger opening allows more light to reach the sensor, which can be useful in dim conditions. It can also reduce the range of distances that appear sharply focused. A smaller opening generally increases that range but admits less light, so a longer exposure or other adjustment may be necessary. Photographers select aperture according to both lighting and the visual result they want. A portrait and a landscape may therefore require different choices even on the same day.",
    "ask": "Why mention portraits and landscapes?",
    "answer": "They may require different focus and lighting choices.",
    "distractors": [
      "They demonstrate that identical lighting always requires identical apertures.",
      "They illustrate that every photographer should use a smaller aperture.",
      "They show how sensor size changes between photographic subjects."
    ],
    "why": "Portraits and landscapes can have different desired focus ranges, so the aperture choice depends on the visual goal as well as available light."
  },
  {
    "form": 7,
    "pos": 43,
    "source": "In a discussion, disagreement can be useful when participants explain the reasons behind their positions. Simply repeating an opinion, however, rarely helps the group identify the source of conflict. One technique is to restate another person's argument before responding to it. This makes misunderstandings easier to identify and gives the other speaker a chance to correct the interpretation. Participants may then discover that they agree on the goal but disagree about the method. The technique does not require them to abandon their own view; it helps them respond to the actual argument rather than to an assumption.",
    "ask": "What is the lecturer's recommendation?",
    "answer": "Restate another person's argument before responding.",
    "distractors": [
      "Repeat one's own position until the other speaker agrees.",
      "Avoid discussing the reasons behind disagreements.",
      "Respond immediately without checking one's interpretation."
    ],
    "why": "The proposed technique is to restate the other participant's argument before responding, allowing the speaker to correct a misunderstanding."
  },
  {
    "form": 7,
    "pos": 44,
    "source": "In a discussion, disagreement can be useful when participants explain the reasons behind their positions. Simply repeating an opinion, however, rarely helps the group identify the source of conflict. One technique is to restate another person's argument before responding to it. This makes misunderstandings easier to identify and gives the other speaker a chance to correct the interpretation. Participants may then discover that they agree on the goal but disagree about the method. The technique does not require them to abandon their own view; it helps them respond to the actual argument rather than to an assumption.",
    "ask": "What benefit does restating provide?",
    "answer": "Misunderstandings can be identified and corrected.",
    "distractors": [
      "It guarantees that both participants will adopt the same method.",
      "It allows people to avoid explaining their reasoning.",
      "It eliminates every disagreement about the group's goals."
    ],
    "why": "Restating an argument makes misunderstandings visible and gives its original speaker an opportunity to correct the interpretation."
  },
  {
    "form": 7,
    "pos": 45,
    "source": "In a discussion, disagreement can be useful when participants explain the reasons behind their positions. Simply repeating an opinion, however, rarely helps the group identify the source of conflict. One technique is to restate another person's argument before responding to it. This makes misunderstandings easier to identify and gives the other speaker a chance to correct the interpretation. Participants may then discover that they agree on the goal but disagree about the method. The technique does not require them to abandon their own view; it helps them respond to the actual argument rather than to an assumption.",
    "ask": "What may participants discover?",
    "answer": "They share a goal but prefer different methods.",
    "distractors": [
      "They disagree about their goal but have identical methods.",
      "They must abandon their original goal to continue discussing.",
      "They have no reason to explain their different positions."
    ],
    "why": "Participants may realise that they want the same outcome but disagree about how to achieve it, clarifying the actual source of conflict."
  },
  {
    "form": 7,
    "pos": 46,
    "source": "In a discussion, disagreement can be useful when participants explain the reasons behind their positions. Simply repeating an opinion, however, rarely helps the group identify the source of conflict. One technique is to restate another person's argument before responding to it. This makes misunderstandings easier to identify and gives the other speaker a chance to correct the interpretation. Participants may then discover that they agree on the goal but disagree about the method. The technique does not require them to abandon their own view; it helps them respond to the actual argument rather than to an assumption.",
    "ask": "Does the technique require abandoning one's position?",
    "answer": "No, it supports more accurate responses.",
    "distractors": [
      "Yes, because the technique requires accepting the other argument.",
      "Yes, because participants must reach complete agreement before responding.",
      "No, because participants need not listen to opposing reasoning."
    ],
    "why": "Restating does not require surrendering one's opinion; its purpose is to make the subsequent response address the actual argument."
  },
  {
    "form": 8,
    "pos": 35,
    "source": "When metal bridges become warmer, their components tend to expand. If a long bridge were built without room for this movement, expansion could create stress in its structure. Engineers often include joints that allow neighbouring sections to move a small distance relative to each other. These joints must accommodate temperature changes while still providing a suitable surface for traffic. Maintenance teams inspect them because debris or corrosion can interfere with movement. The visible gap in a bridge is therefore not necessarily a defect; it may be a deliberate feature that protects the structure.",
    "ask": "What is the purpose of the talk?",
    "answer": "Explain why bridges need expansion joints.",
    "distractors": [
      "Explain how bridge decks are chosen for different traffic volumes.",
      "Describe how corrosion affects the foundations of bridges.",
      "Compare the properties of metals used in bridge construction."
    ],
    "why": "The talk explains why engineers leave movable joints in metal bridges to accommodate thermal expansion and protect the structure."
  },
  {
    "form": 8,
    "pos": 36,
    "source": "When metal bridges become warmer, their components tend to expand. If a long bridge were built without room for this movement, expansion could create stress in its structure. Engineers often include joints that allow neighbouring sections to move a small distance relative to each other. These joints must accommodate temperature changes while still providing a suitable surface for traffic. Maintenance teams inspect them because debris or corrosion can interfere with movement. The visible gap in a bridge is therefore not necessarily a defect; it may be a deliberate feature that protects the structure.",
    "ask": "What can occur if expansion is prevented?",
    "answer": "Stress may develop in the structure.",
    "distractors": [
      "Neighbouring bridge sections become more flexible without changing size.",
      "The material cools down as traffic passes over it.",
      "Gaps between the sections increase as the metal becomes warmer."
    ],
    "why": "If the metal cannot expand freely when heated, the restriction may generate stresses within the bridge structure."
  },
  {
    "form": 8,
    "pos": 37,
    "source": "When metal bridges become warmer, their components tend to expand. If a long bridge were built without room for this movement, expansion could create stress in its structure. Engineers often include joints that allow neighbouring sections to move a small distance relative to each other. These joints must accommodate temperature changes while still providing a suitable surface for traffic. Maintenance teams inspect them because debris or corrosion can interfere with movement. The visible gap in a bridge is therefore not necessarily a defect; it may be a deliberate feature that protects the structure.",
    "ask": "What role do the joints play?",
    "answer": "Allow limited movement between sections.",
    "distractors": [
      "Prevent the metal from changing temperature.",
      "Join all sections into a completely rigid surface.",
      "Allow sections to be removed during normal traffic."
    ],
    "why": "The joints accommodate a small amount of relative movement between adjacent sections while maintaining a usable traffic surface."
  },
  {
    "form": 8,
    "pos": 38,
    "source": "When metal bridges become warmer, their components tend to expand. If a long bridge were built without room for this movement, expansion could create stress in its structure. Engineers often include joints that allow neighbouring sections to move a small distance relative to each other. These joints must accommodate temperature changes while still providing a suitable surface for traffic. Maintenance teams inspect them because debris or corrosion can interfere with movement. The visible gap in a bridge is therefore not necessarily a defect; it may be a deliberate feature that protects the structure.",
    "ask": "Why inspect the joints?",
    "answer": "Obstructions or corrosion may prevent movement.",
    "distractors": [
      "They determine how many vehicles can use the bridge each day.",
      "They reveal whether metal expansion has stopped permanently.",
      "They show which sections should be joined into a rigid surface."
    ],
    "why": "Debris or corrosion can obstruct the movement the joints are designed to allow, so maintenance teams inspect them regularly."
  },
  {
    "form": 8,
    "pos": 39,
    "source": "People often remember the general meaning of a story more accurately than its exact wording. This ability helps them retain useful information without storing every sentence. However, when they later reconstruct a story, they may include details that fit its meaning even though those details were never presented. Psychologists investigate such errors by asking participants to recall passages and then compare their recollections with the original text. The phenomenon illustrates that memory is an active reconstruction rather than a perfect recording of experience. Familiar expectations can support comprehension but also influence what is later remembered.",
    "ask": "What is the lecturer discussing?",
    "answer": "Memory as an active reconstruction.",
    "distractors": [
      "The relationship between story length and reading speed.",
      "The way exact wording is stored permanently in memory.",
      "The effect of reading a story aloud on its meaning."
    ],
    "why": "The lecturer describes recall as reconstruction: people often remember meaning and may supply plausible details that were absent from the original."
  },
  {
    "form": 8,
    "pos": 40,
    "source": "People often remember the general meaning of a story more accurately than its exact wording. This ability helps them retain useful information without storing every sentence. However, when they later reconstruct a story, they may include details that fit its meaning even though those details were never presented. Psychologists investigate such errors by asking participants to recall passages and then compare their recollections with the original text. The phenomenon illustrates that memory is an active reconstruction rather than a perfect recording of experience. Familiar expectations can support comprehension but also influence what is later remembered.",
    "ask": "What tends to be retained well?",
    "answer": "The overall meaning of a story.",
    "distractors": [
      "The order of every word in the passage.",
      "The exact sentences containing unfamiliar details.",
      "The length of every paragraph in the original text."
    ],
    "why": "People tend to retain the general meaning more accurately than exact wording, even though reconstructing that meaning can introduce details."
  },
  {
    "form": 8,
    "pos": 41,
    "source": "People often remember the general meaning of a story more accurately than its exact wording. This ability helps them retain useful information without storing every sentence. However, when they later reconstruct a story, they may include details that fit its meaning even though those details were never presented. Psychologists investigate such errors by asking participants to recall passages and then compare their recollections with the original text. The phenomenon illustrates that memory is an active reconstruction rather than a perfect recording of experience. Familiar expectations can support comprehension but also influence what is later remembered.",
    "ask": "Why might people remember an unpresented detail?",
    "answer": "It fits their understanding of the story.",
    "distractors": [
      "They recall the wording of every sentence accurately.",
      "They deliberately decide to replace the original story.",
      "They forget the general meaning but retain all minor facts."
    ],
    "why": "A detail that fits the remembered meaning may be incorporated during reconstruction even if it did not appear in the passage."
  },
  {
    "form": 8,
    "pos": 42,
    "source": "People often remember the general meaning of a story more accurately than its exact wording. This ability helps them retain useful information without storing every sentence. However, when they later reconstruct a story, they may include details that fit its meaning even though those details were never presented. Psychologists investigate such errors by asking participants to recall passages and then compare their recollections with the original text. The phenomenon illustrates that memory is an active reconstruction rather than a perfect recording of experience. Familiar expectations can support comprehension but also influence what is later remembered.",
    "ask": "How do psychologists study the errors?",
    "answer": "Compare recall with the original passage.",
    "distractors": [
      "Compare the time needed to read two unrelated stories.",
      "Compare recall scores without checking the actual passages.",
      "Ask participants to identify only the longest sentence in a story."
    ],
    "why": "Psychologists compare what participants recall with the original passage to detect details that were altered or added."
  },
  {
    "form": 8,
    "pos": 43,
    "source": "Some materials are selected because they resist the flow of heat, while others are chosen because they transfer it readily. A cooking pan benefits from a conductive base that distributes heat, but its handle may be made of an insulating material so it can be held safely. The two parts have different functions even though they belong to the same object. Engineers regularly choose materials by considering the role of each component rather than seeking one material that is best in every respect. Cost, strength and durability may also influence the final decision.",
    "ask": "What is the main point?",
    "answer": "Material selection depends on the function of each component.",
    "distractors": [
      "The most conductive material is ideal for every part of a product.",
      "Heat resistance is the only factor in selecting materials.",
      "Components made of different materials cannot perform related functions."
    ],
    "why": "The pan illustrates how components of one object may need different properties because they perform different functions."
  },
  {
    "form": 8,
    "pos": 44,
    "source": "Some materials are selected because they resist the flow of heat, while others are chosen because they transfer it readily. A cooking pan benefits from a conductive base that distributes heat, but its handle may be made of an insulating material so it can be held safely. The two parts have different functions even though they belong to the same object. Engineers regularly choose materials by considering the role of each component rather than seeking one material that is best in every respect. Cost, strength and durability may also influence the final decision.",
    "ask": "Why use a conductive pan base?",
    "answer": "To distribute heat effectively.",
    "distractors": [
      "To prevent heat from spreading to the cooking surface.",
      "To make the entire pan act as an insulator.",
      "To reduce the transfer of heat from the stove to the base."
    ],
    "why": "A conductive base transfers and distributes heat to the cooking surface, making that property useful for the base's function."
  },
  {
    "form": 8,
    "pos": 45,
    "source": "Some materials are selected because they resist the flow of heat, while others are chosen because they transfer it readily. A cooking pan benefits from a conductive base that distributes heat, but its handle may be made of an insulating material so it can be held safely. The two parts have different functions even though they belong to the same object. Engineers regularly choose materials by considering the role of each component rather than seeking one material that is best in every respect. Cost, strength and durability may also influence the final decision.",
    "ask": "Why might a handle be insulating?",
    "answer": "To limit heat reaching the user's hand.",
    "distractors": [
      "To spread heat from the base toward the user's fingers.",
      "To make the handle transfer heat at the same rate as the base.",
      "To ensure the handle becomes hot before the cooking surface."
    ],
    "why": "An insulating handle limits heat transfer toward the hand, unlike the conductive base that is intended to distribute heat."
  },
  {
    "form": 8,
    "pos": 46,
    "source": "Some materials are selected because they resist the flow of heat, while others are chosen because they transfer it readily. A cooking pan benefits from a conductive base that distributes heat, but its handle may be made of an insulating material so it can be held safely. The two parts have different functions even though they belong to the same object. Engineers regularly choose materials by considering the role of each component rather than seeking one material that is best in every respect. Cost, strength and durability may also influence the final decision.",
    "ask": "What other considerations are mentioned?",
    "answer": "Cost, strength and durability.",
    "distractors": [
      "Colour, appearance and packaging.",
      "Only thermal conductivity and resistance.",
      "The temperature of the food and length of cooking."
    ],
    "why": "The lecturer notes that practical considerations beyond heat transfer include cost, strength and how durable the material will be."
  },
  {
    "form": 9,
    "pos": 35,
    "source": "When people compare the prices of products, the largest package may appear expensive because its total price is higher. A unit price allows a fairer comparison by expressing cost for a standard quantity, such as one kilogram. However, a lower unit price does not always make a purchase better. A person who buys more food than they can use may waste part of the package, reducing the expected savings. Shoppers therefore benefit from considering both unit cost and likely use. The cheapest amount per kilogram can be misleading when the actual consumption is small.",
    "ask": "What is the main point?",
    "answer": "Unit prices help comparisons but expected use also matters.",
    "distractors": [
      "Larger packages always offer the greatest savings.",
      "Total prices are more useful than prices for equal quantities.",
      "Consumers should compare only the weight of each package."
    ],
    "why": "Unit prices standardise the comparison, but expected consumption and waste also determine whether a bulk purchase offers value."
  },
  {
    "form": 9,
    "pos": 36,
    "source": "When people compare the prices of products, the largest package may appear expensive because its total price is higher. A unit price allows a fairer comparison by expressing cost for a standard quantity, such as one kilogram. However, a lower unit price does not always make a purchase better. A person who buys more food than they can use may waste part of the package, reducing the expected savings. Shoppers therefore benefit from considering both unit cost and likely use. The cheapest amount per kilogram can be misleading when the actual consumption is small.",
    "ask": "What does a unit price express?",
    "answer": "Cost per standard quantity.",
    "distractors": [
      "The total cost of the largest package available.",
      "The amount of product a customer uses in a week.",
      "The saving achieved by purchasing two packages together."
    ],
    "why": "A unit price expresses cost for a common amount such as one kilogram, allowing packages of different sizes to be compared."
  },
  {
    "form": 9,
    "pos": 37,
    "source": "When people compare the prices of products, the largest package may appear expensive because its total price is higher. A unit price allows a fairer comparison by expressing cost for a standard quantity, such as one kilogram. However, a lower unit price does not always make a purchase better. A person who buys more food than they can use may waste part of the package, reducing the expected savings. Shoppers therefore benefit from considering both unit cost and likely use. The cheapest amount per kilogram can be misleading when the actual consumption is small.",
    "ask": "Why mention wasted food?",
    "answer": "Unused contents can reduce the benefit of bulk buying.",
    "distractors": [
      "To explain why larger packages always have higher unit prices.",
      "To show that the printed unit price changes after purchase.",
      "To argue that consumers should never purchase larger packages."
    ],
    "why": "If some of the food is discarded, the lower unit price may not produce the anticipated savings on the quantity actually consumed."
  },
  {
    "form": 9,
    "pos": 38,
    "source": "When people compare the prices of products, the largest package may appear expensive because its total price is higher. A unit price allows a fairer comparison by expressing cost for a standard quantity, such as one kilogram. However, a lower unit price does not always make a purchase better. A person who buys more food than they can use may waste part of the package, reducing the expected savings. Shoppers therefore benefit from considering both unit cost and likely use. The cheapest amount per kilogram can be misleading when the actual consumption is small.",
    "ask": "What should consumers consider besides unit cost?",
    "answer": "How much they are likely to use.",
    "distractors": [
      "Whether the largest package has the lowest total price.",
      "Whether the standard unit can be changed to another unit.",
      "Whether every package contains the same amount."
    ],
    "why": "The lecturer recommends considering how much of the purchased product will actually be used alongside its standardised cost."
  },
  {
    "form": 9,
    "pos": 39,
    "source": "A common feature of effective teams is that members understand who is responsible for particular decisions. Without such clarity, several people may work on the same task while another task remains unfinished. Assigning responsibilities does not mean that members must work in isolation. They can still discuss problems and help each other. A shared task record makes progress visible and allows the team to redistribute work when unexpected difficulties arise. This kind of coordination is especially important when tasks depend on the completion of earlier tasks.",
    "ask": "What is the central idea?",
    "answer": "Clear responsibilities support teamwork.",
    "distractors": [
      "Teams work best when members make every decision independently.",
      "Team members should avoid helping outside their assigned tasks.",
      "A shared record removes the need to identify responsibilities."
    ],
    "why": "Clear assignments help coordinate work, but team members can still cooperate and redistribute tasks when difficulties arise."
  },
  {
    "form": 9,
    "pos": 40,
    "source": "A common feature of effective teams is that members understand who is responsible for particular decisions. Without such clarity, several people may work on the same task while another task remains unfinished. Assigning responsibilities does not mean that members must work in isolation. They can still discuss problems and help each other. A shared task record makes progress visible and allows the team to redistribute work when unexpected difficulties arise. This kind of coordination is especially important when tasks depend on the completion of earlier tasks.",
    "ask": "What problem can unclear roles cause?",
    "answer": "Duplicated effort and neglected tasks.",
    "distractors": [
      "Every task is completed independently and on time.",
      "All members discover that their work is equally demanding.",
      "The team loses the ability to assign any new task."
    ],
    "why": "Unclear responsibilities may cause several members to duplicate the same task while a different responsibility remains unfulfilled."
  },
  {
    "form": 9,
    "pos": 41,
    "source": "A common feature of effective teams is that members understand who is responsible for particular decisions. Without such clarity, several people may work on the same task while another task remains unfinished. Assigning responsibilities does not mean that members must work in isolation. They can still discuss problems and help each other. A shared task record makes progress visible and allows the team to redistribute work when unexpected difficulties arise. This kind of coordination is especially important when tasks depend on the completion of earlier tasks.",
    "ask": "Why maintain a shared task record?",
    "answer": "To make progress visible and adapt assignments.",
    "distractors": [
      "To prevent members from changing their original responsibilities.",
      "To replace discussions among team members.",
      "To identify which member has completed the greatest number of unrelated tasks."
    ],
    "why": "A shared record shows progress to the whole team, helping members redistribute responsibilities when unexpected problems occur."
  },
  {
    "form": 9,
    "pos": 42,
    "source": "A common feature of effective teams is that members understand who is responsible for particular decisions. Without such clarity, several people may work on the same task while another task remains unfinished. Assigning responsibilities does not mean that members must work in isolation. They can still discuss problems and help each other. A shared task record makes progress visible and allows the team to redistribute work when unexpected difficulties arise. This kind of coordination is especially important when tasks depend on the completion of earlier tasks.",
    "ask": "When is coordination particularly important?",
    "answer": "When tasks depend on one another.",
    "distractors": [
      "When each member's task can be completed in any order.",
      "When all decisions are assigned to a single member.",
      "When every team member performs exactly the same activity."
    ],
    "why": "Coordination is particularly important when later work depends on earlier tasks being finished, since delays can affect subsequent activities."
  },
  {
    "form": 9,
    "pos": 43,
    "source": "A protective coating on metal can reduce corrosion by separating the surface from moisture and oxygen. The coating's effectiveness depends not only on its chemical composition but also on how well it covers the surface. A small scratch may expose metal and allow corrosion to begin locally. In some cases, rust can spread beneath a coating that looks intact from a distance. Maintenance therefore includes checking damaged areas and repairing the protective layer before deterioration becomes extensive. The coating is a barrier, not a guarantee that the metal will remain unchanged forever.",
    "ask": "How does the coating protect metal?",
    "answer": "It limits contact with moisture and oxygen.",
    "distractors": [
      "It changes the metal into a material that cannot corrode.",
      "It removes all oxygen from the environment around the object.",
      "It reduces the temperature of the metal permanently."
    ],
    "why": "A protective coating separates the metal surface from moisture and oxygen, reducing opportunities for corrosion to begin."
  },
  {
    "form": 9,
    "pos": 44,
    "source": "A protective coating on metal can reduce corrosion by separating the surface from moisture and oxygen. The coating's effectiveness depends not only on its chemical composition but also on how well it covers the surface. A small scratch may expose metal and allow corrosion to begin locally. In some cases, rust can spread beneath a coating that looks intact from a distance. Maintenance therefore includes checking damaged areas and repairing the protective layer before deterioration becomes extensive. The coating is a barrier, not a guarantee that the metal will remain unchanged forever.",
    "ask": "Why is a scratch important?",
    "answer": "It may expose the metal to corrosion.",
    "distractors": [
      "It changes the chemical composition of the entire metal component.",
      "It shows that the coating is already fully effective.",
      "It prevents corrosion from spreading beyond the scratch."
    ],
    "why": "A scratch can break the protective barrier and expose a small area of metal to moisture and oxygen, allowing local corrosion."
  },
  {
    "form": 9,
    "pos": 45,
    "source": "A protective coating on metal can reduce corrosion by separating the surface from moisture and oxygen. The coating's effectiveness depends not only on its chemical composition but also on how well it covers the surface. A small scratch may expose metal and allow corrosion to begin locally. In some cases, rust can spread beneath a coating that looks intact from a distance. Maintenance therefore includes checking damaged areas and repairing the protective layer before deterioration becomes extensive. The coating is a barrier, not a guarantee that the metal will remain unchanged forever.",
    "ask": "What can happen beneath a coating?",
    "answer": "Corrosion can spread unnoticed.",
    "distractors": [
      "The coating can remove rust without any repair.",
      "Corrosion can occur only where the coating is visibly missing.",
      "The protective layer automatically thickens over damaged areas."
    ],
    "why": "Rust may spread beneath a coating even when the surface appears intact from a distance, making deterioration hard to notice."
  },
  {
    "form": 9,
    "pos": 46,
    "source": "A protective coating on metal can reduce corrosion by separating the surface from moisture and oxygen. The coating's effectiveness depends not only on its chemical composition but also on how well it covers the surface. A small scratch may expose metal and allow corrosion to begin locally. In some cases, rust can spread beneath a coating that looks intact from a distance. Maintenance therefore includes checking damaged areas and repairing the protective layer before deterioration becomes extensive. The coating is a barrier, not a guarantee that the metal will remain unchanged forever.",
    "ask": "Why inspect the coating regularly?",
    "answer": "To repair defects before deterioration spreads.",
    "distractors": [
      "To remove intact coatings before any corrosion can occur.",
      "To determine which areas can be left exposed to moisture.",
      "To measure the object's appearance without assessing damage."
    ],
    "why": "Inspecting and repairing damaged parts of the protective layer helps prevent corrosion from becoming more extensive."
  },
  {
    "form": 10,
    "pos": 35,
    "source": "A material's stiffness and strength are related but different properties. Stiffness describes how much a material deforms under a given load, while strength concerns the stress it can withstand before failing. A component can be quite stiff yet fail suddenly when a limit is exceeded. Another component may bend noticeably without breaking. Designers must decide which behaviour is acceptable for a particular application. A measuring instrument may require very little deformation for accuracy, whereas a flexible protective component may need to absorb movement. Selecting materials requires understanding both properties rather than using the terms interchangeably.",
    "ask": "What distinction is explained?",
    "answer": "Stiffness versus strength.",
    "distractors": [
      "Hardness versus the cost of a material.",
      "Flexibility versus the weight of a component.",
      "The strength of a load versus its duration."
    ],
    "why": "The talk distinguishes resistance to deformation under load (stiffness) from the stress a material can withstand before failure (strength)."
  },
  {
    "form": 10,
    "pos": 36,
    "source": "A material's stiffness and strength are related but different properties. Stiffness describes how much a material deforms under a given load, while strength concerns the stress it can withstand before failing. A component can be quite stiff yet fail suddenly when a limit is exceeded. Another component may bend noticeably without breaking. Designers must decide which behaviour is acceptable for a particular application. A measuring instrument may require very little deformation for accuracy, whereas a flexible protective component may need to absorb movement. Selecting materials requires understanding both properties rather than using the terms interchangeably.",
    "ask": "What can a stiff component still do?",
    "answer": "Fail if its strength limit is exceeded.",
    "distractors": [
      "Deform without limit under any load.",
      "Become stronger every time a load is applied.",
      "Resist failure regardless of the stress imposed."
    ],
    "why": "A stiff component may deform very little yet fail suddenly when the stress exceeds its strength limit."
  },
  {
    "form": 10,
    "pos": 37,
    "source": "A material's stiffness and strength are related but different properties. Stiffness describes how much a material deforms under a given load, while strength concerns the stress it can withstand before failing. A component can be quite stiff yet fail suddenly when a limit is exceeded. Another component may bend noticeably without breaking. Designers must decide which behaviour is acceptable for a particular application. A measuring instrument may require very little deformation for accuracy, whereas a flexible protective component may need to absorb movement. Selecting materials requires understanding both properties rather than using the terms interchangeably.",
    "ask": "Why mention a measuring instrument?",
    "answer": "Low deformation can be important for accuracy.",
    "distractors": [
      "Its accuracy improves when components bend substantially.",
      "Its strength must be measured only after it breaks.",
      "It demonstrates why low stiffness is always desirable."
    ],
    "why": "A measuring instrument may need to maintain its shape under load so that deformation does not interfere with measurement accuracy."
  },
  {
    "form": 10,
    "pos": 38,
    "source": "A material's stiffness and strength are related but different properties. Stiffness describes how much a material deforms under a given load, while strength concerns the stress it can withstand before failing. A component can be quite stiff yet fail suddenly when a limit is exceeded. Another component may bend noticeably without breaking. Designers must decide which behaviour is acceptable for a particular application. A measuring instrument may require very little deformation for accuracy, whereas a flexible protective component may need to absorb movement. Selecting materials requires understanding both properties rather than using the terms interchangeably.",
    "ask": "What does the lecturer recommend?",
    "answer": "Consider both properties for the intended use.",
    "distractors": [
      "Select the stiffest material regardless of failure behaviour.",
      "Consider strength only for components that are designed to bend.",
      "Assume stiffness and strength describe the same property."
    ],
    "why": "The required behaviour differs by application, so designers must consider both resistance to deformation and the limit before failure."
  },
  {
    "form": 10,
    "pos": 39,
    "source": "When urban planners estimate demand for a new park, they may count residents within a certain distance. However, distance measured in a straight line may not reflect the actual journey. A railway, busy road or river can make a nearby park difficult to reach. Mapping walking routes gives a more realistic picture of accessibility. Planners may also consider whether entrances are accessible to people with different mobility needs. This approach shifts attention from simply providing green space to ensuring that people can actually use it. Two neighbourhoods with similar amounts of park area may therefore have very different access.",
    "ask": "What is the central issue?",
    "answer": "Actual accessibility of urban parks.",
    "distractors": [
      "The total amount of land covered by urban parks.",
      "How to calculate straight-line distances between buildings.",
      "The effect of parks on the value of nearby property."
    ],
    "why": "The lecture focuses on whether residents can actually reach and use parks, rather than judging provision solely by distance or total area."
  },
  {
    "form": 10,
    "pos": 40,
    "source": "When urban planners estimate demand for a new park, they may count residents within a certain distance. However, distance measured in a straight line may not reflect the actual journey. A railway, busy road or river can make a nearby park difficult to reach. Mapping walking routes gives a more realistic picture of accessibility. Planners may also consider whether entrances are accessible to people with different mobility needs. This approach shifts attention from simply providing green space to ensuring that people can actually use it. Two neighbourhoods with similar amounts of park area may therefore have very different access.",
    "ask": "Why is straight-line distance limited?",
    "answer": "Physical barriers may lengthen the actual route.",
    "distractors": [
      "It counts residents who travel more slowly than others.",
      "It gives a longer distance than every available walking route.",
      "It takes into account the location of every accessible entrance."
    ],
    "why": "Railways, roads and rivers can obstruct a direct journey, so the distance on a map may underestimate the actual walking route."
  },
  {
    "form": 10,
    "pos": 41,
    "source": "When urban planners estimate demand for a new park, they may count residents within a certain distance. However, distance measured in a straight line may not reflect the actual journey. A railway, busy road or river can make a nearby park difficult to reach. Mapping walking routes gives a more realistic picture of accessibility. Planners may also consider whether entrances are accessible to people with different mobility needs. This approach shifts attention from simply providing green space to ensuring that people can actually use it. Two neighbourhoods with similar amounts of park area may therefore have very different access.",
    "ask": "What additional factor is mentioned?",
    "answer": "Accessibility of entrances for different users.",
    "distractors": [
      "The number of trees planted within each park.",
      "The total area of playgrounds in a neighbourhood.",
      "The cost of maintaining paths that run through a park."
    ],
    "why": "Planners may assess whether park entrances are usable by people with different mobility needs, in addition to mapping routes."
  },
  {
    "form": 10,
    "pos": 42,
    "source": "When urban planners estimate demand for a new park, they may count residents within a certain distance. However, distance measured in a straight line may not reflect the actual journey. A railway, busy road or river can make a nearby park difficult to reach. Mapping walking routes gives a more realistic picture of accessibility. Planners may also consider whether entrances are accessible to people with different mobility needs. This approach shifts attention from simply providing green space to ensuring that people can actually use it. Two neighbourhoods with similar amounts of park area may therefore have very different access.",
    "ask": "What can differ between neighbourhoods with equal park area?",
    "answer": "How easily residents can reach and use parks.",
    "distractors": [
      "The area occupied by parks in each neighbourhood.",
      "The definition of a straight-line distance.",
      "The total distance across the city as measured on a map."
    ],
    "why": "Equal park area does not ensure equal access because barriers, walking routes and entrance design may differ."
  },
  {
    "form": 10,
    "pos": 43,
    "source": "A scientific explanation is more useful when it can be tested against observations. Consider a claim that a particular condition causes a material to deteriorate faster. Researchers can examine samples under that condition and compare them with samples kept under different conditions. If the expected difference does not appear, they must consider whether their explanation is incomplete or whether the test was unsuitable. A result that challenges an expectation can therefore contribute to knowledge. Scientists do not simply collect observations that support their original idea; they also investigate evidence that might require it to be revised.",
    "ask": "What is the main idea?",
    "answer": "Scientific explanations should be testable and open to revision.",
    "distractors": [
      "Scientific explanations are established by collecting only confirming observations.",
      "A scientific claim becomes reliable once its prediction is stated.",
      "Scientists should keep an explanation unchanged if an experiment fails."
    ],
    "why": "Testable explanations allow evidence to support or challenge predictions; unexpected results can lead to reconsideration of a claim or method."
  },
  {
    "form": 10,
    "pos": 44,
    "source": "A scientific explanation is more useful when it can be tested against observations. Consider a claim that a particular condition causes a material to deteriorate faster. Researchers can examine samples under that condition and compare them with samples kept under different conditions. If the expected difference does not appear, they must consider whether their explanation is incomplete or whether the test was unsuitable. A result that challenges an expectation can therefore contribute to knowledge. Scientists do not simply collect observations that support their original idea; they also investigate evidence that might require it to be revised.",
    "ask": "Why compare samples under different conditions?",
    "answer": "To investigate whether the condition affects deterioration.",
    "distractors": [
      "To ensure that both groups deteriorate at exactly the same rate.",
      "To make every sample experience the same conditions.",
      "To determine the expected result without observing deterioration."
    ],
    "why": "Comparing samples exposed to different conditions tests whether the proposed condition is associated with a change in deterioration."
  },
  {
    "form": 10,
    "pos": 45,
    "source": "A scientific explanation is more useful when it can be tested against observations. Consider a claim that a particular condition causes a material to deteriorate faster. Researchers can examine samples under that condition and compare them with samples kept under different conditions. If the expected difference does not appear, they must consider whether their explanation is incomplete or whether the test was unsuitable. A result that challenges an expectation can therefore contribute to knowledge. Scientists do not simply collect observations that support their original idea; they also investigate evidence that might require it to be revised.",
    "ask": "What can an unexpected result indicate?",
    "answer": "The explanation or test may need reconsideration.",
    "distractors": [
      "The original explanation has necessarily been proven false.",
      "The samples must have been identical in all respects.",
      "The experiment should be discarded without considering its design."
    ],
    "why": "A missing expected difference might mean the explanation is incomplete or that the test was unsuitable, so both possibilities need examination."
  },
  {
    "form": 10,
    "pos": 46,
    "source": "A scientific explanation is more useful when it can be tested against observations. Consider a claim that a particular condition causes a material to deteriorate faster. Researchers can examine samples under that condition and compare them with samples kept under different conditions. If the expected difference does not appear, they must consider whether their explanation is incomplete or whether the test was unsuitable. A result that challenges an expectation can therefore contribute to knowledge. Scientists do not simply collect observations that support their original idea; they also investigate evidence that might require it to be revised.",
    "ask": "How does contrary evidence contribute?",
    "answer": "It can reveal the need to revise an explanation.",
    "distractors": [
      "It establishes that every part of the original idea is correct.",
      "It shows that observations are unnecessary when testing a claim.",
      "It allows scientists to ignore the conditions used in the test."
    ],
    "why": "Evidence contrary to a prediction can reveal where an explanation needs revision, making it a useful contribution to knowledge."
  },
  {
    "form": 11,
    "pos": 35,
    "source": "A bridge can be evaluated by considering both its normal operation and how it behaves during unusual conditions. Under ordinary traffic, engineers may monitor movement and strain within expected limits. During very strong winds or heavy loads, the forces acting on the structure can be different. Sensors can provide early evidence of changes, but a single unusual reading does not always indicate damage. It may reflect temperature, a temporary load or a measurement problem. Engineers compare patterns across several sensors and periods before drawing conclusions. Monitoring supports maintenance decisions rather than replacing professional inspection.",
    "ask": "What is the purpose of structural monitoring?",
    "answer": "Provide evidence to guide inspection and maintenance.",
    "distractors": [
      "Replace routine physical inspection with automated decisions.",
      "Determine the maximum speed of vehicles using a bridge.",
      "Measure the temperature of a bridge without assessing its condition."
    ],
    "why": "Monitoring gathers evidence about behaviour under different conditions, helping engineers decide where maintenance or inspection is needed."
  },
  {
    "form": 11,
    "pos": 36,
    "source": "A bridge can be evaluated by considering both its normal operation and how it behaves during unusual conditions. Under ordinary traffic, engineers may monitor movement and strain within expected limits. During very strong winds or heavy loads, the forces acting on the structure can be different. Sensors can provide early evidence of changes, but a single unusual reading does not always indicate damage. It may reflect temperature, a temporary load or a measurement problem. Engineers compare patterns across several sensors and periods before drawing conclusions. Monitoring supports maintenance decisions rather than replacing professional inspection.",
    "ask": "Why might one unusual reading be misleading?",
    "answer": "Several factors besides damage can affect it.",
    "distractors": [
      "Every sensor measures exactly the same physical quantity.",
      "Damage always creates a visible change before sensors detect it.",
      "An unusual reading always means that the load has decreased."
    ],
    "why": "A single reading can reflect temperature, temporary loading or a measurement problem as well as possible structural damage."
  },
  {
    "form": 11,
    "pos": 37,
    "source": "A bridge can be evaluated by considering both its normal operation and how it behaves during unusual conditions. Under ordinary traffic, engineers may monitor movement and strain within expected limits. During very strong winds or heavy loads, the forces acting on the structure can be different. Sensors can provide early evidence of changes, but a single unusual reading does not always indicate damage. It may reflect temperature, a temporary load or a measurement problem. Engineers compare patterns across several sensors and periods before drawing conclusions. Monitoring supports maintenance decisions rather than replacing professional inspection.",
    "ask": "What do engineers compare?",
    "answer": "Patterns across sensors and time periods.",
    "distractors": [
      "The readings of one sensor during a single unusual event.",
      "The designs of bridges without examining sensor data.",
      "The maximum recorded load without considering other readings."
    ],
    "why": "Patterns across multiple sensors and different periods are compared to assess whether a change is consistent rather than isolated."
  },
  {
    "form": 11,
    "pos": 38,
    "source": "A bridge can be evaluated by considering both its normal operation and how it behaves during unusual conditions. Under ordinary traffic, engineers may monitor movement and strain within expected limits. During very strong winds or heavy loads, the forces acting on the structure can be different. Sensors can provide early evidence of changes, but a single unusual reading does not always indicate damage. It may reflect temperature, a temporary load or a measurement problem. Engineers compare patterns across several sensors and periods before drawing conclusions. Monitoring supports maintenance decisions rather than replacing professional inspection.",
    "ask": "What role does monitoring play?",
    "answer": "It supports rather than replaces inspection.",
    "distractors": [
      "It determines maintenance actions without expert judgement.",
      "It makes professional inspection unnecessary when sensors are installed.",
      "It is used instead of maintenance during heavy traffic."
    ],
    "why": "The lecturer explicitly presents monitoring as a source of evidence that supports professional inspection, rather than replacing it."
  },
  {
    "form": 11,
    "pos": 39,
    "source": "The meaning of a word can vary according to the situation in which it is used. A phrase such as that's interesting can express genuine curiosity, polite acknowledgement or even uncertainty, depending on tone and context. Understanding the dictionary definition is therefore only part of communication. Listeners also consider intonation, the relationship between speakers and what has been said previously. These contextual clues are especially important when people communicate indirectly to avoid sounding too abrupt. Language learners benefit from observing whole conversations rather than studying isolated phrases alone.",
    "ask": "What is the topic?",
    "answer": "How context affects the meaning of expressions.",
    "distractors": [
      "How dictionaries choose the spelling of new expressions.",
      "Why everyday expressions always have a single meaning.",
      "How speakers communicate by avoiding all contextual clues."
    ],
    "why": "The talk explains how tone, relationships and surrounding conversation shape the meaning of expressions beyond dictionary definitions."
  },
  {
    "form": 11,
    "pos": 40,
    "source": "The meaning of a word can vary according to the situation in which it is used. A phrase such as that's interesting can express genuine curiosity, polite acknowledgement or even uncertainty, depending on tone and context. Understanding the dictionary definition is therefore only part of communication. Listeners also consider intonation, the relationship between speakers and what has been said previously. These contextual clues are especially important when people communicate indirectly to avoid sounding too abrupt. Language learners benefit from observing whole conversations rather than studying isolated phrases alone.",
    "ask": "Why mention that's interesting?",
    "answer": "It can have different communicative meanings.",
    "distractors": [
      "It expresses uncertainty regardless of tone.",
      "It has a dictionary meaning that never changes with situation.",
      "It is used only when people have no genuine interest."
    ],
    "why": "The phrase can signal curiosity, polite acknowledgement or uncertainty, depending on how and in what context it is used."
  },
  {
    "form": 11,
    "pos": 41,
    "source": "The meaning of a word can vary according to the situation in which it is used. A phrase such as that's interesting can express genuine curiosity, polite acknowledgement or even uncertainty, depending on tone and context. Understanding the dictionary definition is therefore only part of communication. Listeners also consider intonation, the relationship between speakers and what has been said previously. These contextual clues are especially important when people communicate indirectly to avoid sounding too abrupt. Language learners benefit from observing whole conversations rather than studying isolated phrases alone.",
    "ask": "What clues help listeners interpret meaning?",
    "answer": "Intonation, relationships and previous speech.",
    "distractors": [
      "Only the length of an expression and its spelling.",
      "The speaker's vocabulary size and reading speed.",
      "The dictionary definition alone, regardless of earlier remarks."
    ],
    "why": "The lecturer identifies intonation, the relationship of the speakers and prior speech as contextual evidence for interpretation."
  },
  {
    "form": 11,
    "pos": 42,
    "source": "The meaning of a word can vary according to the situation in which it is used. A phrase such as that's interesting can express genuine curiosity, polite acknowledgement or even uncertainty, depending on tone and context. Understanding the dictionary definition is therefore only part of communication. Listeners also consider intonation, the relationship between speakers and what has been said previously. These contextual clues are especially important when people communicate indirectly to avoid sounding too abrupt. Language learners benefit from observing whole conversations rather than studying isolated phrases alone.",
    "ask": "Why observe entire conversations?",
    "answer": "To understand how expressions function in context.",
    "distractors": [
      "To memorise the dictionary meanings of every word spoken.",
      "To learn that isolated expressions always carry the same intention.",
      "To avoid paying attention to indirect language."
    ],
    "why": "Whole conversations reveal the situations, tone and preceding remarks that help listeners interpret the intended function of an expression."
  },
  {
    "form": 11,
    "pos": 43,
    "source": "Many ecosystems contain organisms that perform similar functions. Several insect species may pollinate the same plants, or different microorganisms may contribute to decomposition. This overlap can sometimes make an ecosystem more resilient. If one species becomes less abundant, another may partly maintain the same process. However, species are rarely completely interchangeable. They may operate at different temperatures, visit different flowers or respond differently to disturbances. Researchers therefore examine both diversity and the specific functions of species when evaluating ecological resilience.",
    "ask": "What is the main subject?",
    "answer": "Functional overlap and resilience in ecosystems.",
    "distractors": [
      "The complete interchangeability of species within ecosystems.",
      "The relationship between species size and decomposition speed.",
      "How to identify every insect that pollinates a particular plant."
    ],
    "why": "The lecture describes how overlapping ecological functions can help resilience while recognising that species are not perfect substitutes."
  },
  {
    "form": 11,
    "pos": 44,
    "source": "Many ecosystems contain organisms that perform similar functions. Several insect species may pollinate the same plants, or different microorganisms may contribute to decomposition. This overlap can sometimes make an ecosystem more resilient. If one species becomes less abundant, another may partly maintain the same process. However, species are rarely completely interchangeable. They may operate at different temperatures, visit different flowers or respond differently to disturbances. Researchers therefore examine both diversity and the specific functions of species when evaluating ecological resilience.",
    "ask": "How can overlapping functions increase resilience?",
    "answer": "Another species may partly maintain a process.",
    "distractors": [
      "Every species performs all ecological functions equally.",
      "A decline in one species always increases the number of others.",
      "An ecosystem stops needing the process when a species declines."
    ],
    "why": "When one species becomes less abundant, another with a similar function may help sustain part of the same ecological process."
  },
  {
    "form": 11,
    "pos": 45,
    "source": "Many ecosystems contain organisms that perform similar functions. Several insect species may pollinate the same plants, or different microorganisms may contribute to decomposition. This overlap can sometimes make an ecosystem more resilient. If one species becomes less abundant, another may partly maintain the same process. However, species are rarely completely interchangeable. They may operate at different temperatures, visit different flowers or respond differently to disturbances. Researchers therefore examine both diversity and the specific functions of species when evaluating ecological resilience.",
    "ask": "Why are species not fully interchangeable?",
    "answer": "They may function under different conditions.",
    "distractors": [
      "They always compete for exactly the same resources.",
      "Their ecological functions are identical in all environments.",
      "They can carry out their functions only when other species disappear."
    ],
    "why": "Species may work at different temperatures, visit different flowers or respond differently to disturbance, limiting their ability to substitute for one another."
  },
  {
    "form": 11,
    "pos": 46,
    "source": "Many ecosystems contain organisms that perform similar functions. Several insect species may pollinate the same plants, or different microorganisms may contribute to decomposition. This overlap can sometimes make an ecosystem more resilient. If one species becomes less abundant, another may partly maintain the same process. However, species are rarely completely interchangeable. They may operate at different temperatures, visit different flowers or respond differently to disturbances. Researchers therefore examine both diversity and the specific functions of species when evaluating ecological resilience.",
    "ask": "What should researchers examine?",
    "answer": "Both diversity and species functions.",
    "distractors": [
      "Only the total number of species, regardless of their roles.",
      "Only the most abundant species and its population size.",
      "The average temperature without assessing ecological processes."
    ],
    "why": "Researchers need both information about diversity and knowledge of the particular functions species perform to assess ecological resilience."
  },
  {
    "form": 12,
    "pos": 35,
    "source": "When people learn a physical skill, they often improve rapidly during the first few practice sessions and then progress more slowly. Early gains may come from understanding the basic movement and avoiding obvious errors. Later improvement requires refining timing, coordination and consistency. A slower rate of progress does not necessarily mean practice has stopped working. Coaches may vary exercises to target specific weaknesses and use measurements over several sessions rather than judge a learner by one attempt. The pattern of improvement is therefore often uneven, especially as a skill becomes more demanding.",
    "ask": "What is the central topic?",
    "answer": "Why progress in skill learning can slow over time.",
    "distractors": [
      "Why physical skills are learned at a constant rate.",
      "Why coaches should measure progress only during the first session.",
      "How to compare learning a physical skill with memorising information."
    ],
    "why": "The lecturer explains why early progress is often rapid and subsequent gains become more gradual as refinement and consistency become important."
  },
  {
    "form": 12,
    "pos": 36,
    "source": "When people learn a physical skill, they often improve rapidly during the first few practice sessions and then progress more slowly. Early gains may come from understanding the basic movement and avoiding obvious errors. Later improvement requires refining timing, coordination and consistency. A slower rate of progress does not necessarily mean practice has stopped working. Coaches may vary exercises to target specific weaknesses and use measurements over several sessions rather than judge a learner by one attempt. The pattern of improvement is therefore often uneven, especially as a skill becomes more demanding.",
    "ask": "What often explains early improvement?",
    "answer": "Learning basic movements and correcting obvious errors.",
    "distractors": [
      "Repeating a complex movement without understanding its basics.",
      "Perfecting every aspect of timing before learning the movement.",
      "Avoiding any correction of errors during early sessions."
    ],
    "why": "Early improvements often follow from grasping the basic movement and correcting obvious errors, before more difficult refinements are needed."
  },
  {
    "form": 12,
    "pos": 37,
    "source": "When people learn a physical skill, they often improve rapidly during the first few practice sessions and then progress more slowly. Early gains may come from understanding the basic movement and avoiding obvious errors. Later improvement requires refining timing, coordination and consistency. A slower rate of progress does not necessarily mean practice has stopped working. Coaches may vary exercises to target specific weaknesses and use measurements over several sessions rather than judge a learner by one attempt. The pattern of improvement is therefore often uneven, especially as a skill becomes more demanding.",
    "ask": "What should a coach do when progress slows?",
    "answer": "Target specific weaknesses and observe several sessions.",
    "distractors": [
      "Return permanently to the earliest and simplest exercises.",
      "Judge improvement from the single most recent attempt.",
      "Stop practising because additional improvement is impossible."
    ],
    "why": "The coach can adjust exercises to specific weaknesses and evaluate improvement across several sessions rather than overreact to one attempt."
  },
  {
    "form": 12,
    "pos": 38,
    "source": "When people learn a physical skill, they often improve rapidly during the first few practice sessions and then progress more slowly. Early gains may come from understanding the basic movement and avoiding obvious errors. Later improvement requires refining timing, coordination and consistency. A slower rate of progress does not necessarily mean practice has stopped working. Coaches may vary exercises to target specific weaknesses and use measurements over several sessions rather than judge a learner by one attempt. The pattern of improvement is therefore often uneven, especially as a skill becomes more demanding.",
    "ask": "What does the lecturer imply?",
    "answer": "Slower progress can still represent useful learning.",
    "distractors": [
      "Practice has become ineffective whenever progress slows.",
      "Only large improvements should count as successful learning.",
      "A learner who improves slowly must have forgotten the basic movement."
    ],
    "why": "Later gains may be smaller because refinement is more demanding; a slower improvement rate does not establish that learning has stopped."
  },
  {
    "form": 12,
    "pos": 39,
    "source": "An organism's colour can serve different functions depending on its habitat. Some animals have patterns that blend into the background, reducing the chance of detection. Others use conspicuous colours as signals, for example to warn potential predators that they are unpleasant to eat. In some cases, harmless species resemble warningly coloured species and gain protection from predators that avoid the pattern. The effectiveness of each strategy depends on how relevant observers perceive the signal. Biologists therefore study coloration together with behaviour, habitat and the responses of other organisms.",
    "ask": "What is the main topic?",
    "answer": "Different functions of animal coloration.",
    "distractors": [
      "Why all animal colours make organisms difficult to detect.",
      "How predators learn to distinguish animals by their body size.",
      "How animals acquire identical colour patterns in every habitat."
    ],
    "why": "Animal coloration may provide camouflage or function as a warning signal, and its effectiveness depends on the surrounding habitat and observers."
  },
  {
    "form": 12,
    "pos": 40,
    "source": "An organism's colour can serve different functions depending on its habitat. Some animals have patterns that blend into the background, reducing the chance of detection. Others use conspicuous colours as signals, for example to warn potential predators that they are unpleasant to eat. In some cases, harmless species resemble warningly coloured species and gain protection from predators that avoid the pattern. The effectiveness of each strategy depends on how relevant observers perceive the signal. Biologists therefore study coloration together with behaviour, habitat and the responses of other organisms.",
    "ask": "What is a function of conspicuous warning colours?",
    "answer": "Discourage predators from attacking.",
    "distractors": [
      "Make the animal blend into every background.",
      "Make a predator less likely to recognise a familiar pattern.",
      "Show that the animal is suitable food for predators."
    ],
    "why": "Conspicuous colours can warn predators that an organism may be unpleasant to eat and thereby discourage an attack."
  },
  {
    "form": 12,
    "pos": 41,
    "source": "An organism's colour can serve different functions depending on its habitat. Some animals have patterns that blend into the background, reducing the chance of detection. Others use conspicuous colours as signals, for example to warn potential predators that they are unpleasant to eat. In some cases, harmless species resemble warningly coloured species and gain protection from predators that avoid the pattern. The effectiveness of each strategy depends on how relevant observers perceive the signal. Biologists therefore study coloration together with behaviour, habitat and the responses of other organisms.",
    "ask": "How may a harmless species benefit from resemblance?",
    "answer": "Predators may avoid the familiar warning pattern.",
    "distractors": [
      "Predators become unable to perceive any bright colours.",
      "The harmless species acquires the same unpleasant taste.",
      "The resemblance prevents the animal from being seen at all."
    ],
    "why": "A harmless species that resembles a warningly coloured species may gain protection if predators avoid the familiar pattern."
  },
  {
    "form": 12,
    "pos": 42,
    "source": "An organism's colour can serve different functions depending on its habitat. Some animals have patterns that blend into the background, reducing the chance of detection. Others use conspicuous colours as signals, for example to warn potential predators that they are unpleasant to eat. In some cases, harmless species resemble warningly coloured species and gain protection from predators that avoid the pattern. The effectiveness of each strategy depends on how relevant observers perceive the signal. Biologists therefore study coloration together with behaviour, habitat and the responses of other organisms.",
    "ask": "Why study the observers' responses?",
    "answer": "Signal effectiveness depends on how they interpret it.",
    "distractors": [
      "The same colour always produces an identical response in all species.",
      "Observers determine the colour of an animal through their own actions.",
      "Warning colours are effective independently of whether predators notice them."
    ],
    "why": "Coloration is a signal only in relation to how relevant observers perceive and respond to it, so biologists examine those responses."
  },
  {
    "form": 12,
    "pos": 43,
    "source": "The cost of a machine includes more than its purchase price. Equipment may require energy, replacement parts and maintenance throughout its working life. A cheaper machine that consumes significantly more electricity can eventually cost more than a higher-priced alternative. The comparison depends on how often the equipment is used, energy prices and expected lifetime. Engineers and managers sometimes calculate total cost of ownership to include these factors. Such analysis is especially useful when evaluating equipment that will operate for many hours each day.",
    "ask": "What is the talk about?",
    "answer": "Costs across the working life of equipment.",
    "distractors": [
      "How to reduce the initial price paid for industrial machines.",
      "Why energy prices remain unchanged during equipment use.",
      "How to select replacement parts without considering maintenance."
    ],
    "why": "The talk explains total cost of ownership, which includes relevant expenditures over the equipment's working life as well as its purchase price."
  },
  {
    "form": 12,
    "pos": 44,
    "source": "The cost of a machine includes more than its purchase price. Equipment may require energy, replacement parts and maintenance throughout its working life. A cheaper machine that consumes significantly more electricity can eventually cost more than a higher-priced alternative. The comparison depends on how often the equipment is used, energy prices and expected lifetime. Engineers and managers sometimes calculate total cost of ownership to include these factors. Such analysis is especially useful when evaluating equipment that will operate for many hours each day.",
    "ask": "Why might a cheaper machine become more expensive overall?",
    "answer": "Its running costs may be higher.",
    "distractors": [
      "Its purchase price increases after the machine has been installed.",
      "Its lower initial price guarantees a longer service life.",
      "Its replacement parts always cost less than those of expensive machines."
    ],
    "why": "A low purchase price can be outweighed by greater electricity, maintenance or other operating expenses accumulated during use."
  },
  {
    "form": 12,
    "pos": 45,
    "source": "The cost of a machine includes more than its purchase price. Equipment may require energy, replacement parts and maintenance throughout its working life. A cheaper machine that consumes significantly more electricity can eventually cost more than a higher-priced alternative. The comparison depends on how often the equipment is used, energy prices and expected lifetime. Engineers and managers sometimes calculate total cost of ownership to include these factors. Such analysis is especially useful when evaluating equipment that will operate for many hours each day.",
    "ask": "What does total cost of ownership include?",
    "answer": "Purchase and relevant operating costs.",
    "distractors": [
      "Only the price of the machine at the time of purchase.",
      "Only electricity costs after the machine's warranty expires.",
      "The initial price minus the amount of energy the machine consumes."
    ],
    "why": "Total cost of ownership combines acquisition cost with relevant running expenses such as energy, replacement parts and maintenance."
  },
  {
    "form": 12,
    "pos": 46,
    "source": "The cost of a machine includes more than its purchase price. Equipment may require energy, replacement parts and maintenance throughout its working life. A cheaper machine that consumes significantly more electricity can eventually cost more than a higher-priced alternative. The comparison depends on how often the equipment is used, energy prices and expected lifetime. Engineers and managers sometimes calculate total cost of ownership to include these factors. Such analysis is especially useful when evaluating equipment that will operate for many hours each day.",
    "ask": "When is this analysis especially useful?",
    "answer": "For equipment used frequently over time.",
    "distractors": [
      "For machines that will be purchased but never operated.",
      "When two products have exactly identical costs over their entire lives.",
      "When initial price is the only factor that can be compared."
    ],
    "why": "Frequent use over a long period can make operating expenses a substantial part of total cost, making lifecycle analysis particularly valuable."
  },
  {
    "form": 13,
    "pos": 35,
    "source": "One way to assess whether a communication channel is reliable is to examine what happens when information is lost. In a digital system, a message can be divided into smaller units and transmitted separately. If a unit is damaged or missing, the receiver may request that particular part again rather than repeat the entire transfer. Additional information can also help the receiver detect errors. These features improve reliability, but they require some extra time and data. Designers balance the cost of checking with the consequences of undetected mistakes. A system sending a photograph may tolerate different errors from one transmitting critical measurements.",
    "ask": "What is the main topic?",
    "answer": "Trade-offs in reliable digital communication.",
    "distractors": [
      "Increasing the speed of a digital transfer regardless of accuracy.",
      "How to choose the image resolution of a photograph.",
      "The physical construction of devices used to transmit messages."
    ],
    "why": "The lecture describes reliability techniques such as retransmission and error detection, together with the time and data costs they introduce."
  },
  {
    "form": 13,
    "pos": 36,
    "source": "One way to assess whether a communication channel is reliable is to examine what happens when information is lost. In a digital system, a message can be divided into smaller units and transmitted separately. If a unit is damaged or missing, the receiver may request that particular part again rather than repeat the entire transfer. Additional information can also help the receiver detect errors. These features improve reliability, but they require some extra time and data. Designers balance the cost of checking with the consequences of undetected mistakes. A system sending a photograph may tolerate different errors from one transmitting critical measurements.",
    "ask": "Why divide a message into smaller units?",
    "answer": "Missing parts can be retransmitted separately.",
    "distractors": [
      "Each unit can be transmitted without any possibility of error.",
      "The receiver can reconstruct any missing unit without information.",
      "A message no longer needs to be checked after being received."
    ],
    "why": "Dividing a message into units allows a receiver to request a particular missing or damaged part rather than repeat the whole transfer."
  },
  {
    "form": 13,
    "pos": 37,
    "source": "One way to assess whether a communication channel is reliable is to examine what happens when information is lost. In a digital system, a message can be divided into smaller units and transmitted separately. If a unit is damaged or missing, the receiver may request that particular part again rather than repeat the entire transfer. Additional information can also help the receiver detect errors. These features improve reliability, but they require some extra time and data. Designers balance the cost of checking with the consequences of undetected mistakes. A system sending a photograph may tolerate different errors from one transmitting critical measurements.",
    "ask": "What is a cost of additional error checking?",
    "answer": "Extra time and data.",
    "distractors": [
      "It eliminates the receiver's ability to detect damaged units.",
      "It reduces the amount of data required for every transmission.",
      "It prevents the sender from retransmitting individual units."
    ],
    "why": "Information used for error detection and requests for retransmission can increase the time and amount of data needed for reliable communication."
  },
  {
    "form": 13,
    "pos": 38,
    "source": "One way to assess whether a communication channel is reliable is to examine what happens when information is lost. In a digital system, a message can be divided into smaller units and transmitted separately. If a unit is damaged or missing, the receiver may request that particular part again rather than repeat the entire transfer. Additional information can also help the receiver detect errors. These features improve reliability, but they require some extra time and data. Designers balance the cost of checking with the consequences of undetected mistakes. A system sending a photograph may tolerate different errors from one transmitting critical measurements.",
    "ask": "Why mention photographs and measurements?",
    "answer": "Different applications have different error tolerances.",
    "distractors": [
      "Photographs and critical measurements use identical error requirements.",
      "Photographs always contain more units than critical measurements.",
      "The two applications cannot be transmitted by the same kind of channel."
    ],
    "why": "The lecturer uses the examples to show that acceptable errors and the consequences of undetected mistakes differ across applications."
  },
  {
    "form": 13,
    "pos": 39,
    "source": "Some coastal communities build structures to protect buildings from waves. A barrier can reduce wave energy immediately behind it, but it may also affect the movement of sediment along the coast. In some places, this change leads to erosion farther along the shoreline. Alternative approaches use vegetation, dunes or beach nourishment to reduce wave impacts while preserving more natural processes. No single method suits every site. Coastal engineers consider local wave conditions, sediment movement, available space and the assets that need protection before recommending an approach.",
    "ask": "What is the main idea?",
    "answer": "Coastal protection requires consideration of wider shoreline effects.",
    "distractors": [
      "Every coastline can be protected using the same kind of barrier.",
      "Reducing wave energy at one location necessarily prevents all nearby erosion.",
      "Beach nourishment removes the need to study local conditions."
    ],
    "why": "Coastal protection can affect sediment movement beyond the protected area, so engineers must consider the wider shoreline and local conditions."
  },
  {
    "form": 13,
    "pos": 40,
    "source": "Some coastal communities build structures to protect buildings from waves. A barrier can reduce wave energy immediately behind it, but it may also affect the movement of sediment along the coast. In some places, this change leads to erosion farther along the shoreline. Alternative approaches use vegetation, dunes or beach nourishment to reduce wave impacts while preserving more natural processes. No single method suits every site. Coastal engineers consider local wave conditions, sediment movement, available space and the assets that need protection before recommending an approach.",
    "ask": "What unintended effect can a barrier have?",
    "answer": "Alter sediment movement and erosion elsewhere.",
    "distractors": [
      "Increase the amount of sediment everywhere along the coast.",
      "Prevent waves from reaching every part of the shoreline.",
      "Change the location of nearby buildings without affecting sediment."
    ],
    "why": "A barrier can alter sediment transport, potentially producing erosion farther along the coastline even as it reduces wave impacts locally."
  },
  {
    "form": 13,
    "pos": 41,
    "source": "Some coastal communities build structures to protect buildings from waves. A barrier can reduce wave energy immediately behind it, but it may also affect the movement of sediment along the coast. In some places, this change leads to erosion farther along the shoreline. Alternative approaches use vegetation, dunes or beach nourishment to reduce wave impacts while preserving more natural processes. No single method suits every site. Coastal engineers consider local wave conditions, sediment movement, available space and the assets that need protection before recommending an approach.",
    "ask": "Which alternative is mentioned?",
    "answer": "Use dunes or beach nourishment.",
    "distractors": [
      "Build a continuous rigid barrier along every section of shore.",
      "Remove dunes so that waves reach the buildings directly.",
      "Redirect all sediment away from the protected beach."
    ],
    "why": "Vegetation, dunes and beach nourishment are mentioned as approaches that can reduce wave impacts while preserving more natural processes."
  },
  {
    "form": 13,
    "pos": 42,
    "source": "Some coastal communities build structures to protect buildings from waves. A barrier can reduce wave energy immediately behind it, but it may also affect the movement of sediment along the coast. In some places, this change leads to erosion farther along the shoreline. Alternative approaches use vegetation, dunes or beach nourishment to reduce wave impacts while preserving more natural processes. No single method suits every site. Coastal engineers consider local wave conditions, sediment movement, available space and the assets that need protection before recommending an approach.",
    "ask": "Why evaluate each site separately?",
    "answer": "Local waves, sediment and space differ.",
    "distractors": [
      "The same wave conditions exist at all sites, but buildings differ in colour.",
      "All protective methods have identical effects on sediment.",
      "Engineers can determine the solution from the length of the coastline alone."
    ],
    "why": "Wave conditions, sediment transport, available space and assets to protect vary from site to site, influencing the most suitable approach."
  },
  {
    "form": 13,
    "pos": 43,
    "source": "A study of human behaviour may use self-reported information, such as the amount of time participants say they spend studying. These reports are convenient to collect, but people may forget details or estimate inaccurately. Direct observations and digital records can provide additional evidence, although they also have limitations. A device might record that a document was open without showing whether the user was paying attention. Researchers often combine methods to build a more complete picture. Agreement among different measurements can increase confidence, while disagreement can reveal a limitation that needs investigation.",
    "ask": "What is the central point?",
    "answer": "Different measures of behaviour can complement each other.",
    "distractors": [
      "Digital records always provide an exact measure of human attention.",
      "Self-reported information should be discarded in every behavioural study.",
      "Behaviour can be measured accurately using a single convenient method."
    ],
    "why": "The talk recommends combining methods such as self-report, observation and digital records because each offers evidence with different limitations."
  },
  {
    "form": 13,
    "pos": 44,
    "source": "A study of human behaviour may use self-reported information, such as the amount of time participants say they spend studying. These reports are convenient to collect, but people may forget details or estimate inaccurately. Direct observations and digital records can provide additional evidence, although they also have limitations. A device might record that a document was open without showing whether the user was paying attention. Researchers often combine methods to build a more complete picture. Agreement among different measurements can increase confidence, while disagreement can reveal a limitation that needs investigation.",
    "ask": "Why may self-reports be inaccurate?",
    "answer": "People may forget or misestimate behaviour.",
    "distractors": [
      "People always describe more information than researchers request.",
      "Participants can never remember any of their past actions.",
      "Self-reports record only behaviour that is directly observed by a device."
    ],
    "why": "Participants may forget or inaccurately estimate their behaviour, so the time they report studying may differ from actual study time."
  },
  {
    "form": 13,
    "pos": 45,
    "source": "A study of human behaviour may use self-reported information, such as the amount of time participants say they spend studying. These reports are convenient to collect, but people may forget details or estimate inaccurately. Direct observations and digital records can provide additional evidence, although they also have limitations. A device might record that a document was open without showing whether the user was paying attention. Researchers often combine methods to build a more complete picture. Agreement among different measurements can increase confidence, while disagreement can reveal a limitation that needs investigation.",
    "ask": "Why mention an open document?",
    "answer": "It illustrates a limitation of digital records.",
    "distractors": [
      "To show that opening a document proves active studying.",
      "To demonstrate that digital records are always less useful than surveys.",
      "To explain why researchers should measure only the number of documents."
    ],
    "why": "A digital record can show that a document was open without revealing whether the user was paying attention to its contents."
  },
  {
    "form": 13,
    "pos": 46,
    "source": "A study of human behaviour may use self-reported information, such as the amount of time participants say they spend studying. These reports are convenient to collect, but people may forget details or estimate inaccurately. Direct observations and digital records can provide additional evidence, although they also have limitations. A device might record that a document was open without showing whether the user was paying attention. Researchers often combine methods to build a more complete picture. Agreement among different measurements can increase confidence, while disagreement can reveal a limitation that needs investigation.",
    "ask": "What can disagreement between measures reveal?",
    "answer": "A limitation requiring further investigation.",
    "distractors": [
      "That one of the methods must be correct in every situation.",
      "That all the measurements should be averaged without examination.",
      "That the participant's behaviour necessarily changed during the study."
    ],
    "why": "Disagreement among measures can expose a limitation in the methods that researchers should investigate instead of accepting any single reading automatically."
  },
  {
    "form": 14,
    "pos": 35,
    "source": "In a well-designed experiment, measurements are repeated not simply to obtain more numbers, but to understand variability. If a person measures the same object several times, small differences may arise from positioning the instrument or reading its scale. Calculating an average can reduce the influence of some random errors. However, repetition does not correct a systematic error, such as a scale that consistently reads too high. That problem requires checking the instrument against a reference. Researchers therefore distinguish between variability in repeated readings and a consistent difference from the true value.",
    "ask": "What distinction is central to the talk?",
    "answer": "Random variability versus systematic error.",
    "distractors": [
      "The distinction between recording numbers and calculating their units.",
      "The difference between large objects and small objects in measurement.",
      "The contrast between measuring an object and replacing the instrument."
    ],
    "why": "The lecture distinguishes random variation across repeated measurements from a consistent systematic deviation that repetition alone cannot correct."
  },
  {
    "form": 14,
    "pos": 36,
    "source": "In a well-designed experiment, measurements are repeated not simply to obtain more numbers, but to understand variability. If a person measures the same object several times, small differences may arise from positioning the instrument or reading its scale. Calculating an average can reduce the influence of some random errors. However, repetition does not correct a systematic error, such as a scale that consistently reads too high. That problem requires checking the instrument against a reference. Researchers therefore distinguish between variability in repeated readings and a consistent difference from the true value.",
    "ask": "Why repeat measurements?",
    "answer": "To assess variability and reduce some random effects.",
    "distractors": [
      "To remove every consistent instrument error without calibration.",
      "To make each individual reading exactly the same.",
      "To increase the true size of the object being measured."
    ],
    "why": "Repeated readings reveal variability, and averaging can reduce the influence of some random errors caused by positioning or reading the instrument."
  },
  {
    "form": 14,
    "pos": 37,
    "source": "In a well-designed experiment, measurements are repeated not simply to obtain more numbers, but to understand variability. If a person measures the same object several times, small differences may arise from positioning the instrument or reading its scale. Calculating an average can reduce the influence of some random errors. However, repetition does not correct a systematic error, such as a scale that consistently reads too high. That problem requires checking the instrument against a reference. Researchers therefore distinguish between variability in repeated readings and a consistent difference from the true value.",
    "ask": "What example of systematic error is given?",
    "answer": "A scale that consistently reads too high.",
    "distractors": [
      "A reading that varies slightly whenever the instrument is positioned.",
      "An object whose size changes from one observation to another.",
      "A scale that gives readings distributed around the correct value."
    ],
    "why": "A scale consistently reading too high illustrates systematic error, because repeating the measurement does not remove its consistent bias."
  },
  {
    "form": 14,
    "pos": 38,
    "source": "In a well-designed experiment, measurements are repeated not simply to obtain more numbers, but to understand variability. If a person measures the same object several times, small differences may arise from positioning the instrument or reading its scale. Calculating an average can reduce the influence of some random errors. However, repetition does not correct a systematic error, such as a scale that consistently reads too high. That problem requires checking the instrument against a reference. Researchers therefore distinguish between variability in repeated readings and a consistent difference from the true value.",
    "ask": "How can a consistent instrument error be investigated?",
    "answer": "Check against a reference.",
    "distractors": [
      "Calculate an average of the same biased readings alone.",
      "Discard all readings that are close to the average.",
      "Change the object until the instrument shows the expected value."
    ],
    "why": "Checking the instrument against a known reference can reveal a persistent discrepancy that averaging repeated observations would not correct."
  },
  {
    "form": 14,
    "pos": 39,
    "source": "In some workplaces, a written procedure describes the steps required to complete a task safely and consistently. However, a procedure can become outdated when equipment or working conditions change. Workers who notice a mismatch should report it rather than silently developing their own incompatible routines. Reviewing the procedure with the people who actually perform the task can reveal practical difficulties that were not considered when it was written. After revision, training helps ensure that everyone understands the new version. A procedure is most useful when it reflects current practice and remains open to improvement.",
    "ask": "What is the main subject?",
    "answer": "Maintaining effective written work procedures.",
    "distractors": [
      "Why workers should memorise the original procedure without change.",
      "How to replace all written procedures with informal instructions.",
      "Why safe working depends only on the latest equipment."
    ],
    "why": "The lecturer describes keeping procedures effective through reporting mismatches, involving workers in revision and training them on the updated version."
  },
  {
    "form": 14,
    "pos": 40,
    "source": "In some workplaces, a written procedure describes the steps required to complete a task safely and consistently. However, a procedure can become outdated when equipment or working conditions change. Workers who notice a mismatch should report it rather than silently developing their own incompatible routines. Reviewing the procedure with the people who actually perform the task can reveal practical difficulties that were not considered when it was written. After revision, training helps ensure that everyone understands the new version. A procedure is most useful when it reflects current practice and remains open to improvement.",
    "ask": "Why might a procedure become unsuitable?",
    "answer": "Equipment or conditions can change.",
    "distractors": [
      "The workers always forget how to follow a written document.",
      "New equipment always performs the original procedure identically.",
      "A procedure becomes unsuitable whenever it has been reviewed."
    ],
    "why": "Changes to equipment or conditions may mean the existing steps no longer reflect the way the task must be performed safely and consistently."
  },
  {
    "form": 14,
    "pos": 41,
    "source": "In some workplaces, a written procedure describes the steps required to complete a task safely and consistently. However, a procedure can become outdated when equipment or working conditions change. Workers who notice a mismatch should report it rather than silently developing their own incompatible routines. Reviewing the procedure with the people who actually perform the task can reveal practical difficulties that were not considered when it was written. After revision, training helps ensure that everyone understands the new version. A procedure is most useful when it reflects current practice and remains open to improvement.",
    "ask": "Why involve people who perform the task?",
    "answer": "They can identify practical difficulties.",
    "distractors": [
      "They can remove the need for any common procedure.",
      "They can approve equipment changes without reporting problems.",
      "They can ensure that every original instruction remains unchanged."
    ],
    "why": "People who perform the task can identify real practical difficulties that were overlooked when the procedure was originally written."
  },
  {
    "form": 14,
    "pos": 42,
    "source": "In some workplaces, a written procedure describes the steps required to complete a task safely and consistently. However, a procedure can become outdated when equipment or working conditions change. Workers who notice a mismatch should report it rather than silently developing their own incompatible routines. Reviewing the procedure with the people who actually perform the task can reveal practical difficulties that were not considered when it was written. After revision, training helps ensure that everyone understands the new version. A procedure is most useful when it reflects current practice and remains open to improvement.",
    "ask": "What supports implementation after revision?",
    "answer": "Training on the updated procedure.",
    "distractors": [
      "Keep the revised instructions unavailable until the next review.",
      "Allow each worker to interpret the revised steps independently.",
      "Retain training materials from the original procedure only."
    ],
    "why": "Training after revision helps workers understand the updated steps and apply the new version consistently."
  },
  {
    "form": 14,
    "pos": 43,
    "source": "When a language changes over time, new words may enter its vocabulary while existing words acquire new uses. This process can be especially visible when new technologies become common. A familiar word may be extended to describe an unfamiliar digital action because the two actions share some conceptual similarity. The original meaning does not necessarily disappear. Dictionaries record these developments by examining how words are actually used in texts and speech. Rather than creating changes in language, a descriptive dictionary usually documents changes that have already become established among speakers.",
    "ask": "What is the topic?",
    "answer": "How vocabulary develops new uses and how dictionaries record them.",
    "distractors": [
      "How dictionaries decide which technologies will become common.",
      "Why new technology removes every older meaning of a word.",
      "How pronunciation determines whether a word can enter a dictionary."
    ],
    "why": "The talk explains how words gain additional uses as language changes and how descriptive dictionaries document established usage."
  },
  {
    "form": 14,
    "pos": 44,
    "source": "When a language changes over time, new words may enter its vocabulary while existing words acquire new uses. This process can be especially visible when new technologies become common. A familiar word may be extended to describe an unfamiliar digital action because the two actions share some conceptual similarity. The original meaning does not necessarily disappear. Dictionaries record these developments by examining how words are actually used in texts and speech. Rather than creating changes in language, a descriptive dictionary usually documents changes that have already become established among speakers.",
    "ask": "Why can an existing word describe a new digital action?",
    "answer": "The actions may share a conceptual similarity.",
    "distractors": [
      "Every new digital action has exactly the same physical form as an old action.",
      "The original meaning must disappear before a word can be extended.",
      "A dictionary first requires all speakers to use the word in a new way."
    ],
    "why": "A familiar term can be extended to a new digital activity when speakers perceive a conceptual similarity between the actions."
  },
  {
    "form": 14,
    "pos": 45,
    "source": "When a language changes over time, new words may enter its vocabulary while existing words acquire new uses. This process can be especially visible when new technologies become common. A familiar word may be extended to describe an unfamiliar digital action because the two actions share some conceptual similarity. The original meaning does not necessarily disappear. Dictionaries record these developments by examining how words are actually used in texts and speech. Rather than creating changes in language, a descriptive dictionary usually documents changes that have already become established among speakers.",
    "ask": "What can happen to the original meaning?",
    "answer": "It may continue alongside the new one.",
    "distractors": [
      "It must disappear as soon as the newer meaning is introduced.",
      "It becomes a spelling error rather than a meaning.",
      "It can be retained only if the new meaning is removed."
    ],
    "why": "A new sense can coexist with the original sense; extending a word's use does not necessarily erase its previous meaning."
  },
  {
    "form": 14,
    "pos": 46,
    "source": "When a language changes over time, new words may enter its vocabulary while existing words acquire new uses. This process can be especially visible when new technologies become common. A familiar word may be extended to describe an unfamiliar digital action because the two actions share some conceptual similarity. The original meaning does not necessarily disappear. Dictionaries record these developments by examining how words are actually used in texts and speech. Rather than creating changes in language, a descriptive dictionary usually documents changes that have already become established among speakers.",
    "ask": "What role does a descriptive dictionary usually play?",
    "answer": "Document established patterns of use.",
    "distractors": [
      "Prescribe new meanings before speakers begin using them.",
      "Prevent existing words from acquiring additional senses.",
      "Record only meanings associated with the newest technologies."
    ],
    "why": "A descriptive dictionary examines actual usage in speech and texts and typically documents linguistic changes already established among speakers."
  },
  {
    "form": 15,
    "pos": 35,
    "source": "When a city collects data about traffic, it may use sensors that count vehicles passing a particular point. Such measurements are useful for estimating traffic volume, but they do not necessarily reveal the origins and destinations of travellers. A street with many vehicles may carry people passing through rather than residents making local journeys. Planners can supplement counts with surveys or aggregated journey information to understand these different patterns. The distinction matters because improving a local bus route may not affect through traffic in the same way as changing a regional connection.",
    "ask": "What is the main point?",
    "answer": "Traffic counts have limitations when explaining travel patterns.",
    "distractors": [
      "Vehicle counts provide complete information about every traveller's journey.",
      "Traffic planning should focus only on the busiest streets.",
      "Local bus routes and regional connections always have identical effects."
    ],
    "why": "The lecturer explains that roadside counts indicate traffic volume but cannot alone reveal where travellers are coming from or going to."
  },
  {
    "form": 15,
    "pos": 36,
    "source": "When a city collects data about traffic, it may use sensors that count vehicles passing a particular point. Such measurements are useful for estimating traffic volume, but they do not necessarily reveal the origins and destinations of travellers. A street with many vehicles may carry people passing through rather than residents making local journeys. Planners can supplement counts with surveys or aggregated journey information to understand these different patterns. The distinction matters because improving a local bus route may not affect through traffic in the same way as changing a regional connection.",
    "ask": "What does a roadside sensor commonly measure?",
    "answer": "The number of vehicles passing a location.",
    "distractors": [
      "The final destination of each individual traveller.",
      "The purpose of every journey through the area.",
      "The distance each vehicle has travelled since departure."
    ],
    "why": "A roadside counting sensor records how many vehicles pass a particular point, not necessarily their origins, destinations or journey purpose."
  },
  {
    "form": 15,
    "pos": 37,
    "source": "When a city collects data about traffic, it may use sensors that count vehicles passing a particular point. Such measurements are useful for estimating traffic volume, but they do not necessarily reveal the origins and destinations of travellers. A street with many vehicles may carry people passing through rather than residents making local journeys. Planners can supplement counts with surveys or aggregated journey information to understand these different patterns. The distinction matters because improving a local bus route may not affect through traffic in the same way as changing a regional connection.",
    "ask": "Why might high traffic volume be misleading?",
    "answer": "Many vehicles may be passing through the area.",
    "distractors": [
      "Every vehicle counted must belong to a resident of the street.",
      "High volume proves that public transport is unavailable.",
      "High volume always means a larger number of local journeys."
    ],
    "why": "Many counted vehicles may be travelling through the neighbourhood rather than making local trips, so volume alone can misrepresent local demand."
  },
  {
    "form": 15,
    "pos": 38,
    "source": "When a city collects data about traffic, it may use sensors that count vehicles passing a particular point. Such measurements are useful for estimating traffic volume, but they do not necessarily reveal the origins and destinations of travellers. A street with many vehicles may carry people passing through rather than residents making local journeys. Planners can supplement counts with surveys or aggregated journey information to understand these different patterns. The distinction matters because improving a local bus route may not affect through traffic in the same way as changing a regional connection.",
    "ask": "Why combine data sources?",
    "answer": "To understand origins, destinations and travel patterns.",
    "distractors": [
      "To ensure that every survey contains the same number of observations.",
      "To replace the need to distinguish local traffic from through traffic.",
      "To determine only the number of vehicles at each sensor."
    ],
    "why": "Surveys and aggregated journey information supplement volume counts with information about routes, origins and destinations relevant to planning."
  },
  {
    "form": 15,
    "pos": 39,
    "source": "A plant's ability to survive cold weather depends partly on changes that occur before winter. As days become shorter and temperatures fall, some species adjust their tissues in ways that reduce damage from freezing. A sudden cold spell after an unusually warm autumn can be particularly harmful because these adjustments may not yet be complete. The same minimum temperature may therefore cause different levels of damage at different times of year. Researchers studying cold tolerance consider not only the temperature reached but also the sequence of conditions preceding it.",
    "ask": "What is the talk mainly about?",
    "answer": "How prior conditions affect plant cold tolerance.",
    "distractors": [
      "The way plants respond to freezing regardless of earlier weather.",
      "How plant size determines the minimum winter temperature.",
      "The relationship between leaf colour and winter rainfall."
    ],
    "why": "The lecture explains that a plant's cold tolerance is influenced by protective adjustments triggered by conditions before the cold period."
  },
  {
    "form": 15,
    "pos": 40,
    "source": "A plant's ability to survive cold weather depends partly on changes that occur before winter. As days become shorter and temperatures fall, some species adjust their tissues in ways that reduce damage from freezing. A sudden cold spell after an unusually warm autumn can be particularly harmful because these adjustments may not yet be complete. The same minimum temperature may therefore cause different levels of damage at different times of year. Researchers studying cold tolerance consider not only the temperature reached but also the sequence of conditions preceding it.",
    "ask": "When do some plants begin protective adjustments?",
    "answer": "As days shorten and temperatures fall.",
    "distractors": [
      "Only after the plant has already suffered freezing damage.",
      "As days lengthen and autumn temperatures rise.",
      "Whenever the minimum temperature is identical to the previous year's."
    ],
    "why": "Some species begin adjusting tissues as daylight shortens and temperatures fall, preparing for potentially damaging winter conditions."
  },
  {
    "form": 15,
    "pos": 41,
    "source": "A plant's ability to survive cold weather depends partly on changes that occur before winter. As days become shorter and temperatures fall, some species adjust their tissues in ways that reduce damage from freezing. A sudden cold spell after an unusually warm autumn can be particularly harmful because these adjustments may not yet be complete. The same minimum temperature may therefore cause different levels of damage at different times of year. Researchers studying cold tolerance consider not only the temperature reached but also the sequence of conditions preceding it.",
    "ask": "Why can sudden cold after warm weather be damaging?",
    "answer": "Protective adjustments may be incomplete.",
    "distractors": [
      "Warm autumns necessarily cause plants to lose all protective tissues.",
      "The same minimum temperature always damages every species equally.",
      "Plants have completed their winter adjustments too early."
    ],
    "why": "After an unusually warm autumn, a sudden cold spell can occur before protective changes are complete, increasing the likelihood of damage."
  },
  {
    "form": 15,
    "pos": 42,
    "source": "A plant's ability to survive cold weather depends partly on changes that occur before winter. As days become shorter and temperatures fall, some species adjust their tissues in ways that reduce damage from freezing. A sudden cold spell after an unusually warm autumn can be particularly harmful because these adjustments may not yet be complete. The same minimum temperature may therefore cause different levels of damage at different times of year. Researchers studying cold tolerance consider not only the temperature reached but also the sequence of conditions preceding it.",
    "ask": "What should researchers consider besides minimum temperature?",
    "answer": "The preceding sequence of conditions.",
    "distractors": [
      "Only the total number of plants in the experiment.",
      "Only the time at which the lowest temperature was recorded.",
      "The average summer temperature regardless of recent changes."
    ],
    "why": "The sequence of earlier conditions influences acclimation, so researchers must consider it alongside the minimum temperature reached."
  },
  {
    "form": 15,
    "pos": 43,
    "source": "In language teaching, a mistake can sometimes provide more useful information than a correct answer. A learner who writes he go every day may understand the meaning and basic word order but has not consistently applied the third-person ending. Correcting the sentence alone gives the learner a model, but asking them to produce several new examples can reveal whether they understand the rule. Teachers distinguish between an occasional slip and a recurring pattern. Repeated errors across different tasks are more informative when deciding which part of grammar requires additional practice.",
    "ask": "What is the main idea?",
    "answer": "Errors can reveal specific learning needs.",
    "distractors": [
      "Why teachers should count every mistake as evidence of poor understanding.",
      "Why model sentences eliminate the need for independent practice.",
      "How learners can avoid errors by using only familiar sentences."
    ],
    "why": "The lecturer describes how specific recurring errors can reveal which grammatical rule needs more practice, even when other parts of a sentence are correct."
  },
  {
    "form": 15,
    "pos": 44,
    "source": "In language teaching, a mistake can sometimes provide more useful information than a correct answer. A learner who writes he go every day may understand the meaning and basic word order but has not consistently applied the third-person ending. Correcting the sentence alone gives the learner a model, but asking them to produce several new examples can reveal whether they understand the rule. Teachers distinguish between an occasional slip and a recurring pattern. Repeated errors across different tasks are more informative when deciding which part of grammar requires additional practice.",
    "ask": "What does the example he go show?",
    "answer": "The learner may need practice with the third-person ending.",
    "distractors": [
      "The learner does not understand the meaning of the verb go.",
      "The learner cannot identify the subject of the sentence.",
      "The learner uses the third-person ending in every relevant context."
    ],
    "why": "The example shows understandable meaning and basic word order but omits the third-person singular ending required by the present simple."
  },
  {
    "form": 15,
    "pos": 45,
    "source": "In language teaching, a mistake can sometimes provide more useful information than a correct answer. A learner who writes he go every day may understand the meaning and basic word order but has not consistently applied the third-person ending. Correcting the sentence alone gives the learner a model, but asking them to produce several new examples can reveal whether they understand the rule. Teachers distinguish between an occasional slip and a recurring pattern. Repeated errors across different tasks are more informative when deciding which part of grammar requires additional practice.",
    "ask": "Why ask for new examples after correction?",
    "answer": "To see whether the rule can be applied independently.",
    "distractors": [
      "To make the learner repeat the exact corrected sentence indefinitely.",
      "To check whether the learner can copy a model accurately.",
      "To prevent the learner from using the construction in another context."
    ],
    "why": "Producing new examples tests whether the learner can apply the rule independently rather than simply imitate the corrected sentence."
  },
  {
    "form": 15,
    "pos": 46,
    "source": "In language teaching, a mistake can sometimes provide more useful information than a correct answer. A learner who writes he go every day may understand the meaning and basic word order but has not consistently applied the third-person ending. Correcting the sentence alone gives the learner a model, but asking them to produce several new examples can reveal whether they understand the rule. Teachers distinguish between an occasional slip and a recurring pattern. Repeated errors across different tasks are more informative when deciding which part of grammar requires additional practice.",
    "ask": "What suggests a persistent learning need?",
    "answer": "A recurring error across different tasks.",
    "distractors": [
      "An isolated error never repeated in any other exercise.",
      "A single correct example following a teacher's model.",
      "A change in the learner's preferred topic of conversation."
    ],
    "why": "A recurring error across multiple tasks provides stronger evidence of a learning need than an occasional slip in one answer."
  },
  {
    "form": 16,
    "pos": 35,
    "source": "When a researcher selects examples to illustrate a broad claim, the examples should represent more than the most convenient cases. Consider an investigation of a new teaching method. If the only students observed are those who volunteered because they already enjoy the subject, the findings may not apply to students with different motivations. A broader sample can help identify where a method succeeds and where it requires adaptation. This does not mean every investigation must include every possible learner. It means that conclusions should reflect the actual population studied and that important sampling limitations should be made explicit.",
    "ask": "What is the central issue?",
    "answer": "How the selection of participants affects conclusions.",
    "distractors": [
      "How to select the most convenient examples for a research report.",
      "How individual students choose a teaching method.",
      "How to increase motivation by changing an academic subject."
    ],
    "why": "The talk explains how participant selection limits the conclusions that can be drawn from a study and why those limits should be stated explicitly."
  },
  {
    "form": 16,
    "pos": 36,
    "source": "When a researcher selects examples to illustrate a broad claim, the examples should represent more than the most convenient cases. Consider an investigation of a new teaching method. If the only students observed are those who volunteered because they already enjoy the subject, the findings may not apply to students with different motivations. A broader sample can help identify where a method succeeds and where it requires adaptation. This does not mean every investigation must include every possible learner. It means that conclusions should reflect the actual population studied and that important sampling limitations should be made explicit.",
    "ask": "Why may enthusiastic volunteers limit the findings?",
    "answer": "They may differ from students with other motivations.",
    "distractors": [
      "Their enthusiasm prevents them from learning the new method.",
      "Their participation guarantees that they represent other learners.",
      "Their performance can only be compared with previous volunteers."
    ],
    "why": "Volunteers who already enjoy a subject may respond differently from learners with other motivations, reducing the generalisability of the findings."
  },
  {
    "form": 16,
    "pos": 37,
    "source": "When a researcher selects examples to illustrate a broad claim, the examples should represent more than the most convenient cases. Consider an investigation of a new teaching method. If the only students observed are those who volunteered because they already enjoy the subject, the findings may not apply to students with different motivations. A broader sample can help identify where a method succeeds and where it requires adaptation. This does not mean every investigation must include every possible learner. It means that conclusions should reflect the actual population studied and that important sampling limitations should be made explicit.",
    "ask": "What can a broader sample reveal?",
    "answer": "Where a method works or needs adaptation.",
    "distractors": [
      "The exact number of students who enjoy every subject.",
      "Whether the original volunteers have identical study habits.",
      "Which participants are most convenient to recruit."
    ],
    "why": "Including learners with different motivations can reveal which groups benefit from the method and which may require adaptations."
  },
  {
    "form": 16,
    "pos": 38,
    "source": "When a researcher selects examples to illustrate a broad claim, the examples should represent more than the most convenient cases. Consider an investigation of a new teaching method. If the only students observed are those who volunteered because they already enjoy the subject, the findings may not apply to students with different motivations. A broader sample can help identify where a method succeeds and where it requires adaptation. This does not mean every investigation must include every possible learner. It means that conclusions should reflect the actual population studied and that important sampling limitations should be made explicit.",
    "ask": "How should conclusions be framed?",
    "answer": "In relation to the population actually studied.",
    "distractors": [
      "In relation to all learners regardless of who took part.",
      "By describing only the most successful participants.",
      "By omitting limitations if the study includes enough observations."
    ],
    "why": "Conclusions should reflect the actual population examined, and important limits arising from the sampling method should be explained."
  },
  {
    "form": 16,
    "pos": 39,
    "source": "An electric power network must maintain a balance between the supply of electricity and the demand placed on it. Demand may rise sharply when many people use appliances at similar times. Some generators can increase output quickly, while others take longer to adjust. Operators use forecasts, flexible generation and other measures to maintain the balance. Energy storage can also help by taking in energy during periods of surplus and releasing it when needed. The challenge is not merely producing enough energy over a year; it is making energy available at the times when consumers require it.",
    "ask": "What is the main challenge described?",
    "answer": "Matching electricity supply to demand over time.",
    "distractors": [
      "Estimating total electricity production over a calendar year.",
      "Choosing appliances that consume an identical amount of power.",
      "Comparing the construction costs of different generators."
    ],
    "why": "The network must keep supply and demand in balance as they change over time, not merely produce enough energy in total."
  },
  {
    "form": 16,
    "pos": 40,
    "source": "An electric power network must maintain a balance between the supply of electricity and the demand placed on it. Demand may rise sharply when many people use appliances at similar times. Some generators can increase output quickly, while others take longer to adjust. Operators use forecasts, flexible generation and other measures to maintain the balance. Energy storage can also help by taking in energy during periods of surplus and releasing it when needed. The challenge is not merely producing enough energy over a year; it is making energy available at the times when consumers require it.",
    "ask": "Why can demand rise sharply?",
    "answer": "Many consumers may use appliances simultaneously.",
    "distractors": [
      "Generators may take different amounts of time to start.",
      "Consumers may distribute appliance use evenly throughout the day.",
      "Stored energy may be released during a surplus."
    ],
    "why": "Demand can increase quickly when many people operate electrical appliances at the same time, concentrating their consumption in one period."
  },
  {
    "form": 16,
    "pos": 41,
    "source": "An electric power network must maintain a balance between the supply of electricity and the demand placed on it. Demand may rise sharply when many people use appliances at similar times. Some generators can increase output quickly, while others take longer to adjust. Operators use forecasts, flexible generation and other measures to maintain the balance. Energy storage can also help by taking in energy during periods of surplus and releasing it when needed. The challenge is not merely producing enough energy over a year; it is making energy available at the times when consumers require it.",
    "ask": "How can storage help?",
    "answer": "Shift available energy from surplus periods to demand periods.",
    "distractors": [
      "Increase consumer demand whenever generation is low.",
      "Make all generators adjust their output at the same rate.",
      "Replace forecasting with a fixed annual supply estimate."
    ],
    "why": "Storage takes in surplus energy and makes it available later when demand is greater, helping the network balance supply over time."
  },
  {
    "form": 16,
    "pos": 42,
    "source": "An electric power network must maintain a balance between the supply of electricity and the demand placed on it. Demand may rise sharply when many people use appliances at similar times. Some generators can increase output quickly, while others take longer to adjust. Operators use forecasts, flexible generation and other measures to maintain the balance. Energy storage can also help by taking in energy during periods of surplus and releasing it when needed. The challenge is not merely producing enough energy over a year; it is making energy available at the times when consumers require it.",
    "ask": "Why is annual production alone insufficient?",
    "answer": "Energy must also be available when demanded.",
    "distractors": [
      "Annual production measures only the speed of generator adjustment.",
      "Annual production excludes the energy consumed by appliances.",
      "Annual production is useful only when no storage is available."
    ],
    "why": "A sufficient yearly total does not ensure that power is available at the particular moments when consumers need it."
  },
  {
    "form": 16,
    "pos": 43,
    "source": "The word feedback is often used to describe comments that follow an assessment. However, useful feedback should help a learner decide what to do next, not merely explain what went wrong. A comment such as unclear argument may identify a problem without showing how to improve it. More specific guidance could point out that a paragraph presents a conclusion before establishing its supporting evidence. The learner can then revise the order and test whether the argument becomes easier to follow. Feedback is therefore most useful when it links an observed issue to an action the learner can take.",
    "ask": "What is the main idea?",
    "answer": "Effective feedback identifies an actionable way to improve.",
    "distractors": [
      "Feedback is useful mainly when it identifies a learner's overall grade.",
      "Feedback should list every mistake without suggesting revisions.",
      "Feedback is more effective when learners receive identical comments."
    ],
    "why": "The lecturer argues that feedback should link a specific observed problem to an action that can help the learner improve."
  },
  {
    "form": 16,
    "pos": 44,
    "source": "The word feedback is often used to describe comments that follow an assessment. However, useful feedback should help a learner decide what to do next, not merely explain what went wrong. A comment such as unclear argument may identify a problem without showing how to improve it. More specific guidance could point out that a paragraph presents a conclusion before establishing its supporting evidence. The learner can then revise the order and test whether the argument becomes easier to follow. Feedback is therefore most useful when it links an observed issue to an action the learner can take.",
    "ask": "Why mention unclear argument?",
    "answer": "To illustrate a comment that lacks specific guidance.",
    "distractors": [
      "To show why an argument should never state a conclusion.",
      "To demonstrate that the learner has already been given a revision plan.",
      "To illustrate a comment that identifies the exact location of an error."
    ],
    "why": "The comment identifies a general problem but does not tell the learner what makes the argument unclear or how to revise it."
  },
  {
    "form": 16,
    "pos": 45,
    "source": "The word feedback is often used to describe comments that follow an assessment. However, useful feedback should help a learner decide what to do next, not merely explain what went wrong. A comment such as unclear argument may identify a problem without showing how to improve it. More specific guidance could point out that a paragraph presents a conclusion before establishing its supporting evidence. The learner can then revise the order and test whether the argument becomes easier to follow. Feedback is therefore most useful when it links an observed issue to an action the learner can take.",
    "ask": "What more useful guidance is suggested?",
    "answer": "Explain the problem with the order of evidence and conclusion.",
    "distractors": [
      "Tell the learner to write a longer conclusion without changing the argument.",
      "Ask the learner to collect a completely different set of evidence.",
      "Recommend removing all conclusions from the paragraph."
    ],
    "why": "The lecturer suggests identifying that a conclusion appears before its supporting evidence, so the learner can revise the order."
  },
  {
    "form": 16,
    "pos": 46,
    "source": "The word feedback is often used to describe comments that follow an assessment. However, useful feedback should help a learner decide what to do next, not merely explain what went wrong. A comment such as unclear argument may identify a problem without showing how to improve it. More specific guidance could point out that a paragraph presents a conclusion before establishing its supporting evidence. The learner can then revise the order and test whether the argument becomes easier to follow. Feedback is therefore most useful when it links an observed issue to an action the learner can take.",
    "ask": "What makes feedback useful?",
    "answer": "A connection between an issue and a possible action.",
    "distractors": [
      "A detailed grade with no explanation of the underlying issue.",
      "A comparison with another student's performance alone.",
      "A list of problems that the learner cannot act upon."
    ],
    "why": "The important link is between an observed difficulty and a practical next step the learner can take to address it."
  },
  {
    "form": 17,
    "pos": 35,
    "source": "When researchers describe a relationship between two variables, the direction of that relationship is only part of the interpretation. Suppose students who attend more tutorials tend to obtain higher grades. One possible explanation is that tutorials improve understanding. However, students who are already highly motivated may be more likely both to attend tutorials and to study independently. This third factor could influence both variables. To investigate causation, researchers may use controlled designs or collect additional information about plausible alternative explanations. An observed association can provide a useful starting point, but it does not automatically establish the mechanism responsible.",
    "ask": "What is the main issue?",
    "answer": "An association does not by itself establish causation.",
    "distractors": [
      "A positive association establishes which variable caused the other.",
      "Tutorial attendance can be assessed without considering students' motivation.",
      "A causal mechanism can be identified by measuring only one variable."
    ],
    "why": "The lecturer distinguishes an observed association from causation and explains how another factor may account for the relationship."
  },
  {
    "form": 17,
    "pos": 36,
    "source": "When researchers describe a relationship between two variables, the direction of that relationship is only part of the interpretation. Suppose students who attend more tutorials tend to obtain higher grades. One possible explanation is that tutorials improve understanding. However, students who are already highly motivated may be more likely both to attend tutorials and to study independently. This third factor could influence both variables. To investigate causation, researchers may use controlled designs or collect additional information about plausible alternative explanations. An observed association can provide a useful starting point, but it does not automatically establish the mechanism responsible.",
    "ask": "Why mention highly motivated students?",
    "answer": "Motivation might influence both attendance and grades.",
    "distractors": [
      "Motivated students necessarily receive lower grades when they attend tutorials.",
      "Motivation affects how researchers report grades but not how students study.",
      "Motivation can be measured by tutorial attendance alone."
    ],
    "why": "Highly motivated students may both attend tutorials and study independently, so motivation could help explain higher grades as well as attendance."
  },
  {
    "form": 17,
    "pos": 37,
    "source": "When researchers describe a relationship between two variables, the direction of that relationship is only part of the interpretation. Suppose students who attend more tutorials tend to obtain higher grades. One possible explanation is that tutorials improve understanding. However, students who are already highly motivated may be more likely both to attend tutorials and to study independently. This third factor could influence both variables. To investigate causation, researchers may use controlled designs or collect additional information about plausible alternative explanations. An observed association can provide a useful starting point, but it does not automatically establish the mechanism responsible.",
    "ask": "How can researchers investigate causation?",
    "answer": "Use controlled designs or additional relevant information.",
    "distractors": [
      "Compare tutorial attendance without measuring performance.",
      "Select only students whose grades support the initial explanation.",
      "Assume the most convenient explanation is correct."
    ],
    "why": "Controlled designs or further information about alternative explanations can help researchers investigate whether an observed association reflects causation."
  },
  {
    "form": 17,
    "pos": 38,
    "source": "When researchers describe a relationship between two variables, the direction of that relationship is only part of the interpretation. Suppose students who attend more tutorials tend to obtain higher grades. One possible explanation is that tutorials improve understanding. However, students who are already highly motivated may be more likely both to attend tutorials and to study independently. This third factor could influence both variables. To investigate causation, researchers may use controlled designs or collect additional information about plausible alternative explanations. An observed association can provide a useful starting point, but it does not automatically establish the mechanism responsible.",
    "ask": "What can an association provide?",
    "answer": "A starting point for further investigation.",
    "distractors": [
      "Proof of the exact mechanism linking the two variables.",
      "A reason to discard all alternative explanations.",
      "A guarantee that the same relationship occurs in every population."
    ],
    "why": "An observed association suggests a relationship worth investigating, but further evidence is needed before establishing the responsible mechanism."
  },
  {
    "form": 17,
    "pos": 39,
    "source": "The design of a storage system often involves a trade-off between the speed of access and the amount of space available. Frequently used items may be stored near the point where they are needed, even if the nearest area is relatively small. Less frequently used materials can be kept farther away in a larger storage area. However, patterns of use may change as a project develops. A storage arrangement that was efficient at the beginning of a semester may become inconvenient later. Monitoring actual use helps managers adjust locations rather than relying permanently on initial predictions.",
    "ask": "What is the main topic?",
    "answer": "Balancing accessibility and storage capacity.",
    "distractors": [
      "How to maximise storage capacity without considering access.",
      "How to predict the exact quantity of materials a project needs.",
      "How to place every item at the same distance from its point of use."
    ],
    "why": "The lecture explains the trade-off between storage space and convenient access, and why arrangements may need adjustment as usage changes."
  },
  {
    "form": 17,
    "pos": 40,
    "source": "The design of a storage system often involves a trade-off between the speed of access and the amount of space available. Frequently used items may be stored near the point where they are needed, even if the nearest area is relatively small. Less frequently used materials can be kept farther away in a larger storage area. However, patterns of use may change as a project develops. A storage arrangement that was efficient at the beginning of a semester may become inconvenient later. Monitoring actual use helps managers adjust locations rather than relying permanently on initial predictions.",
    "ask": "Where might frequently used items be stored?",
    "answer": "Near where they are needed.",
    "distractors": [
      "In the largest storage area regardless of its distance.",
      "In a distant location reserved for materials used occasionally.",
      "In locations chosen solely by the items' physical size."
    ],
    "why": "Frequently used items may be kept near the point where they are needed even if that convenient space is relatively limited."
  },
  {
    "form": 17,
    "pos": 41,
    "source": "The design of a storage system often involves a trade-off between the speed of access and the amount of space available. Frequently used items may be stored near the point where they are needed, even if the nearest area is relatively small. Less frequently used materials can be kept farther away in a larger storage area. However, patterns of use may change as a project develops. A storage arrangement that was efficient at the beginning of a semester may become inconvenient later. Monitoring actual use helps managers adjust locations rather than relying permanently on initial predictions.",
    "ask": "Why might an efficient arrangement become inconvenient?",
    "answer": "Patterns of use can change.",
    "distractors": [
      "The nearest storage space necessarily becomes larger over time.",
      "All projects use the same items with the same frequency.",
      "The original arrangement guarantees convenient access throughout the project."
    ],
    "why": "As a project develops, patterns of item use may change, making a layout based on early usage less convenient."
  },
  {
    "form": 17,
    "pos": 42,
    "source": "The design of a storage system often involves a trade-off between the speed of access and the amount of space available. Frequently used items may be stored near the point where they are needed, even if the nearest area is relatively small. Less frequently used materials can be kept farther away in a larger storage area. However, patterns of use may change as a project develops. A storage arrangement that was efficient at the beginning of a semester may become inconvenient later. Monitoring actual use helps managers adjust locations rather than relying permanently on initial predictions.",
    "ask": "What can help managers improve the arrangement?",
    "answer": "Monitor actual usage and adjust locations.",
    "distractors": [
      "Keep the original arrangement regardless of changes in demand.",
      "Move frequently used items farther away to increase walking distance.",
      "Reorganise all storage at fixed dates without examining usage."
    ],
    "why": "Monitoring how items are actually used allows managers to adjust their locations as needs change rather than depend only on initial predictions."
  },
  {
    "form": 17,
    "pos": 43,
    "source": "One challenge in interpreting historical accounts is that the author writes from a particular perspective. A report prepared by an institution may emphasise its achievements, while a personal diary may describe problems that the institution's report overlooks. Neither source should be accepted or rejected solely because of its form. Historians examine why it was created, who its intended audience was, and how its claims compare with other evidence. A difference between two accounts can itself be informative because it reveals how different participants understood an event. Historical interpretation often requires combining evidence rather than selecting one account as the entire story.",
    "ask": "What is the main point?",
    "answer": "Historical sources should be evaluated in relation to perspective and evidence.",
    "distractors": [
      "Institutional reports should be accepted in preference to diaries.",
      "Personal accounts are accurate because they were not written for institutions.",
      "Different historical sources cannot be evaluated against the same evidence."
    ],
    "why": "The lecturer recommends examining a source's purpose, audience and perspective and comparing its claims with other evidence."
  },
  {
    "form": 17,
    "pos": 44,
    "source": "One challenge in interpreting historical accounts is that the author writes from a particular perspective. A report prepared by an institution may emphasise its achievements, while a personal diary may describe problems that the institution's report overlooks. Neither source should be accepted or rejected solely because of its form. Historians examine why it was created, who its intended audience was, and how its claims compare with other evidence. A difference between two accounts can itself be informative because it reveals how different participants understood an event. Historical interpretation often requires combining evidence rather than selecting one account as the entire story.",
    "ask": "Why might an institutional report differ from a diary?",
    "answer": "The authors have different perspectives and purposes.",
    "distractors": [
      "The two documents necessarily describe unrelated events.",
      "Institutional reports and diaries use the same audience and purpose.",
      "A personal diary contains no author's perspective."
    ],
    "why": "The institution may emphasise achievements while the diary describes problems, reflecting different purposes and viewpoints rather than necessarily incompatible facts."
  },
  {
    "form": 17,
    "pos": 45,
    "source": "One challenge in interpreting historical accounts is that the author writes from a particular perspective. A report prepared by an institution may emphasise its achievements, while a personal diary may describe problems that the institution's report overlooks. Neither source should be accepted or rejected solely because of its form. Historians examine why it was created, who its intended audience was, and how its claims compare with other evidence. A difference between two accounts can itself be informative because it reveals how different participants understood an event. Historical interpretation often requires combining evidence rather than selecting one account as the entire story.",
    "ask": "What should historians examine?",
    "answer": "Purpose, audience and consistency with other evidence.",
    "distractors": [
      "The length of the account and the author's handwriting.",
      "Only the source's date, regardless of why it was written.",
      "Whether the account is more entertaining than other documents."
    ],
    "why": "Historians investigate why an account was created, its intended audience and how well its claims fit other available evidence."
  },
  {
    "form": 17,
    "pos": 46,
    "source": "One challenge in interpreting historical accounts is that the author writes from a particular perspective. A report prepared by an institution may emphasise its achievements, while a personal diary may describe problems that the institution's report overlooks. Neither source should be accepted or rejected solely because of its form. Historians examine why it was created, who its intended audience was, and how its claims compare with other evidence. A difference between two accounts can itself be informative because it reveals how different participants understood an event. Historical interpretation often requires combining evidence rather than selecting one account as the entire story.",
    "ask": "Why can differences between accounts be informative?",
    "answer": "They can reveal different understandings of an event.",
    "distractors": [
      "They show that one source must be completely accurate.",
      "They allow historians to discard both sources without further research.",
      "They establish that historical events never have a shared interpretation."
    ],
    "why": "Differences can show how participants understood the same event from distinct perspectives, which is itself useful historical information."
  },
  {
    "form": 18,
    "pos": 35,
    "source": "In many design projects, a prototype is built to answer a specific question rather than to reproduce the finished product in every detail. A paper model of an application interface, for example, can help researchers investigate whether users understand the navigation before any software has been developed. Such a model cannot reveal whether the eventual application will load quickly, but it can expose misunderstandings that are cheaper to correct early. Later prototypes may address technical performance or visual refinement. Designers therefore select a prototype according to the uncertainty they need to reduce at a particular stage.",
    "ask": "What is the central idea?",
    "answer": "Prototypes should address specific design uncertainties.",
    "distractors": [
      "A prototype should reproduce the final product as closely as possible at every stage.",
      "Designers should test visual details before examining any other feature.",
      "A paper prototype provides the same technical evidence as finished software."
    ],
    "why": "The lecture explains that prototypes should be chosen to investigate particular uncertainties rather than reproduce every aspect of a finished product."
  },
  {
    "form": 18,
    "pos": 36,
    "source": "In many design projects, a prototype is built to answer a specific question rather than to reproduce the finished product in every detail. A paper model of an application interface, for example, can help researchers investigate whether users understand the navigation before any software has been developed. Such a model cannot reveal whether the eventual application will load quickly, but it can expose misunderstandings that are cheaper to correct early. Later prototypes may address technical performance or visual refinement. Designers therefore select a prototype according to the uncertainty they need to reduce at a particular stage.",
    "ask": "What can a paper interface model help investigate?",
    "answer": "Whether users understand navigation.",
    "distractors": [
      "How quickly the finished application retrieves online data.",
      "How accurately the final code stores user records.",
      "How much memory the installed application consumes."
    ],
    "why": "A paper interface can help researchers see whether users understand how to navigate before developing the underlying software."
  },
  {
    "form": 18,
    "pos": 37,
    "source": "In many design projects, a prototype is built to answer a specific question rather than to reproduce the finished product in every detail. A paper model of an application interface, for example, can help researchers investigate whether users understand the navigation before any software has been developed. Such a model cannot reveal whether the eventual application will load quickly, but it can expose misunderstandings that are cheaper to correct early. Later prototypes may address technical performance or visual refinement. Designers therefore select a prototype according to the uncertainty they need to reduce at a particular stage.",
    "ask": "What limitation is mentioned?",
    "answer": "It cannot establish actual software performance.",
    "distractors": [
      "It cannot be changed until the application is finished.",
      "It cannot reveal whether users understand visual navigation.",
      "It cannot represent different possible screen layouts."
    ],
    "why": "The paper model can reveal navigation misunderstandings but cannot measure the loading speed or other actual software performance."
  },
  {
    "form": 18,
    "pos": 38,
    "source": "In many design projects, a prototype is built to answer a specific question rather than to reproduce the finished product in every detail. A paper model of an application interface, for example, can help researchers investigate whether users understand the navigation before any software has been developed. Such a model cannot reveal whether the eventual application will load quickly, but it can expose misunderstandings that are cheaper to correct early. Later prototypes may address technical performance or visual refinement. Designers therefore select a prototype according to the uncertainty they need to reduce at a particular stage.",
    "ask": "Why use different prototypes at different stages?",
    "answer": "Different uncertainties require different kinds of evidence.",
    "distractors": [
      "Every stage requires an identical level of visual refinement.",
      "All prototypes must be built using the same materials.",
      "Technical performance can be evaluated only before navigation is considered."
    ],
    "why": "Different stages bring different questions, such as navigation, technical performance and visual refinement, so appropriate prototypes gather different evidence."
  },
  {
    "form": 18,
    "pos": 39,
    "source": "A number displayed on a measuring device may appear very precise because it contains several decimal places. However, the number of digits does not automatically tell us how accurate the measurement is. A poorly calibrated instrument can display many digits while consistently giving an incorrect value. Researchers consider both the instrument's resolution, which describes the smallest change it can display, and its accuracy relative to an appropriate reference. Reporting more decimal places than the method can support may give readers a misleading impression. The way a measurement is presented should therefore reflect what is actually known about its reliability.",
    "ask": "What distinction is explained?",
    "answer": "Displayed resolution versus actual measurement accuracy.",
    "distractors": [
      "The relationship between an instrument's size and its display area.",
      "The difference between recording a measurement and converting its units.",
      "The effect of decimal notation on the cost of an instrument."
    ],
    "why": "The talk distinguishes the smallest displayed increment from the accuracy of the instrument relative to a suitable reference."
  },
  {
    "form": 18,
    "pos": 40,
    "source": "A number displayed on a measuring device may appear very precise because it contains several decimal places. However, the number of digits does not automatically tell us how accurate the measurement is. A poorly calibrated instrument can display many digits while consistently giving an incorrect value. Researchers consider both the instrument's resolution, which describes the smallest change it can display, and its accuracy relative to an appropriate reference. Reporting more decimal places than the method can support may give readers a misleading impression. The way a measurement is presented should therefore reflect what is actually known about its reliability.",
    "ask": "Why can many decimal places be misleading?",
    "answer": "They do not guarantee an accurate measurement.",
    "distractors": [
      "Each additional decimal place necessarily improves calibration.",
      "The display automatically corrects any systematic error.",
      "More decimal places show that the measured object is smaller."
    ],
    "why": "A poorly calibrated instrument can show many digits while consistently giving the wrong value, so display detail alone does not establish accuracy."
  },
  {
    "form": 18,
    "pos": 41,
    "source": "A number displayed on a measuring device may appear very precise because it contains several decimal places. However, the number of digits does not automatically tell us how accurate the measurement is. A poorly calibrated instrument can display many digits while consistently giving an incorrect value. Researchers consider both the instrument's resolution, which describes the smallest change it can display, and its accuracy relative to an appropriate reference. Reporting more decimal places than the method can support may give readers a misleading impression. The way a measurement is presented should therefore reflect what is actually known about its reliability.",
    "ask": "What does resolution describe?",
    "answer": "The smallest change the instrument can display.",
    "distractors": [
      "The maximum value the instrument can measure.",
      "The average difference between repeated measurements.",
      "The size of the instrument's calibration reference."
    ],
    "why": "Resolution describes the smallest change that the instrument can display, which is different from how close its reading is to a true value."
  },
  {
    "form": 18,
    "pos": 42,
    "source": "A number displayed on a measuring device may appear very precise because it contains several decimal places. However, the number of digits does not automatically tell us how accurate the measurement is. A poorly calibrated instrument can display many digits while consistently giving an incorrect value. Researchers consider both the instrument's resolution, which describes the smallest change it can display, and its accuracy relative to an appropriate reference. Reporting more decimal places than the method can support may give readers a misleading impression. The way a measurement is presented should therefore reflect what is actually known about its reliability.",
    "ask": "How should measurements be reported?",
    "answer": "With precision supported by the method.",
    "distractors": [
      "With as many decimal places as the display provides.",
      "With fewer digits than the method supports in every case.",
      "With identical precision regardless of the instrument used."
    ],
    "why": "Reported precision should be justified by the measurement method rather than imply more reliability than the evidence actually supports."
  },
  {
    "form": 18,
    "pos": 43,
    "source": "The effectiveness of an online educational resource depends partly on whether learners can use it when their circumstances change. A lesson designed only for a large desktop screen may be difficult to navigate on a phone. Similarly, an exercise that relies entirely on sound may exclude learners who need captions or transcripts. Accessible design often benefits a wider group than the one initially considered. Clear labels, flexible layouts and multiple ways of presenting essential information can support learners in different environments. Testing with varied devices and users helps identify barriers that may not be apparent to the people who created the resource.",
    "ask": "What is the topic?",
    "answer": "Accessibility and flexible design in online learning.",
    "distractors": [
      "How to design lessons exclusively for large displays.",
      "How the length of an audio recording determines learning outcomes.",
      "How to choose a single presentation format for every learner."
    ],
    "why": "The lecturer discusses flexible layouts and alternative information formats that help learners access online resources in different circumstances."
  },
  {
    "form": 18,
    "pos": 44,
    "source": "The effectiveness of an online educational resource depends partly on whether learners can use it when their circumstances change. A lesson designed only for a large desktop screen may be difficult to navigate on a phone. Similarly, an exercise that relies entirely on sound may exclude learners who need captions or transcripts. Accessible design often benefits a wider group than the one initially considered. Clear labels, flexible layouts and multiple ways of presenting essential information can support learners in different environments. Testing with varied devices and users helps identify barriers that may not be apparent to the people who created the resource.",
    "ask": "What problem can a desktop-only design create?",
    "answer": "It may be difficult to use on a phone.",
    "distractors": [
      "It may provide a larger range of information formats.",
      "It may automatically adapt to every small screen.",
      "It may require fewer navigation steps on every device."
    ],
    "why": "A layout designed only for a desktop screen can become difficult to navigate on a phone because the available space and interaction differ."
  },
  {
    "form": 18,
    "pos": 45,
    "source": "The effectiveness of an online educational resource depends partly on whether learners can use it when their circumstances change. A lesson designed only for a large desktop screen may be difficult to navigate on a phone. Similarly, an exercise that relies entirely on sound may exclude learners who need captions or transcripts. Accessible design often benefits a wider group than the one initially considered. Clear labels, flexible layouts and multiple ways of presenting essential information can support learners in different environments. Testing with varied devices and users helps identify barriers that may not be apparent to the people who created the resource.",
    "ask": "How can transcripts improve an audio resource?",
    "answer": "They provide another way to access information.",
    "distractors": [
      "They make all listening activities identical to speaking tasks.",
      "They prevent learners from using other presentation formats.",
      "They determine how accurately a learner can pronounce each word."
    ],
    "why": "A transcript offers another way to obtain essential information when a learner cannot access sound or needs written support."
  },
  {
    "form": 18,
    "pos": 46,
    "source": "The effectiveness of an online educational resource depends partly on whether learners can use it when their circumstances change. A lesson designed only for a large desktop screen may be difficult to navigate on a phone. Similarly, an exercise that relies entirely on sound may exclude learners who need captions or transcripts. Accessible design often benefits a wider group than the one initially considered. Clear labels, flexible layouts and multiple ways of presenting essential information can support learners in different environments. Testing with varied devices and users helps identify barriers that may not be apparent to the people who created the resource.",
    "ask": "Why test with varied users and devices?",
    "answer": "To identify barriers the creators may overlook.",
    "distractors": [
      "To establish that every learner uses resources in the same way.",
      "To ensure designers need not consider accessibility during development.",
      "To compare only the screen sizes used by the development team."
    ],
    "why": "Testing different devices and users helps reveal access barriers that may not be apparent to the people who created the resource."
  },
  {
    "form": 19,
    "pos": 35,
    "source": "When a programme is evaluated, a useful measure must correspond to the outcome that matters. For example, a language-learning application might record the number of exercises completed. That statistic describes activity, but it does not necessarily show whether learners can communicate more effectively in unfamiliar situations. To assess improvement, researchers may also include tasks that require learners to apply skills to new examples. They can compare performance over time while taking account of differences in starting ability. Activity measures are valuable for understanding engagement, but outcome measures are needed to evaluate learning itself.",
    "ask": "What distinction does the lecturer make?",
    "answer": "Activity measures versus learning outcome measures.",
    "distractors": [
      "The distinction between starting ability and the length of a lesson.",
      "The difference between recording an answer and storing a grade.",
      "The relationship between application usage and the cost of development."
    ],
    "why": "The lecturer distinguishes indicators of engagement, such as exercise counts, from measures of whether learners have actually developed usable skills."
  },
  {
    "form": 19,
    "pos": 36,
    "source": "When a programme is evaluated, a useful measure must correspond to the outcome that matters. For example, a language-learning application might record the number of exercises completed. That statistic describes activity, but it does not necessarily show whether learners can communicate more effectively in unfamiliar situations. To assess improvement, researchers may also include tasks that require learners to apply skills to new examples. They can compare performance over time while taking account of differences in starting ability. Activity measures are valuable for understanding engagement, but outcome measures are needed to evaluate learning itself.",
    "ask": "Why is exercise count alone insufficient?",
    "answer": "It does not necessarily show transfer of skills.",
    "distractors": [
      "It measures communication in unfamiliar situations directly.",
      "It reveals improvement without considering what was practised.",
      "It shows whether starting ability was equal across learners."
    ],
    "why": "The number completed shows activity but does not necessarily reveal whether a learner can apply the acquired skills outside familiar exercises."
  },
  {
    "form": 19,
    "pos": 37,
    "source": "When a programme is evaluated, a useful measure must correspond to the outcome that matters. For example, a language-learning application might record the number of exercises completed. That statistic describes activity, but it does not necessarily show whether learners can communicate more effectively in unfamiliar situations. To assess improvement, researchers may also include tasks that require learners to apply skills to new examples. They can compare performance over time while taking account of differences in starting ability. Activity measures are valuable for understanding engagement, but outcome measures are needed to evaluate learning itself.",
    "ask": "What additional assessment is suggested?",
    "answer": "Tasks using unfamiliar examples.",
    "distractors": [
      "Repeat exactly the same completed exercises without modification.",
      "Count how many times the learner opens the application.",
      "Measure the time each learner spends viewing instructions."
    ],
    "why": "New examples require learners to transfer their skills to unfamiliar situations, offering additional evidence of improvement."
  },
  {
    "form": 19,
    "pos": 38,
    "source": "When a programme is evaluated, a useful measure must correspond to the outcome that matters. For example, a language-learning application might record the number of exercises completed. That statistic describes activity, but it does not necessarily show whether learners can communicate more effectively in unfamiliar situations. To assess improvement, researchers may also include tasks that require learners to apply skills to new examples. They can compare performance over time while taking account of differences in starting ability. Activity measures are valuable for understanding engagement, but outcome measures are needed to evaluate learning itself.",
    "ask": "Why consider starting ability?",
    "answer": "To interpret changes in performance more meaningfully.",
    "distractors": [
      "To ensure that every learner receives the same final score.",
      "To replace measures of learning with measures of engagement.",
      "To determine which learner completed the largest number of exercises."
    ],
    "why": "Taking account of initial ability helps researchers interpret subsequent changes in performance rather than confuse existing differences with improvement."
  },
  {
    "form": 19,
    "pos": 39,
    "source": "A decision under uncertainty often depends on both the likelihood of an event and its possible consequences. Suppose a team is choosing between two ways of delivering a presentation. One method has a slightly higher chance of a technical failure, but the team can recover quickly using a backup file. Another method fails less frequently, yet a failure would prevent the presentation entirely. Comparing probabilities alone would miss the difference in consequences. Risk assessment considers the possible outcomes, their likelihood and the measures available to reduce their impact. This helps people choose safeguards proportionate to the situation.",
    "ask": "What is the main subject?",
    "answer": "Evaluating risks through likelihood and consequences.",
    "distractors": [
      "Choosing between methods according only to the frequency of failure.",
      "Preparing backup files without evaluating the original method.",
      "Estimating the duration of a presentation using technical data."
    ],
    "why": "Risk assessment considers how likely possible outcomes are, how serious they would be, and what measures could reduce their impact."
  },
  {
    "form": 19,
    "pos": 40,
    "source": "A decision under uncertainty often depends on both the likelihood of an event and its possible consequences. Suppose a team is choosing between two ways of delivering a presentation. One method has a slightly higher chance of a technical failure, but the team can recover quickly using a backup file. Another method fails less frequently, yet a failure would prevent the presentation entirely. Comparing probabilities alone would miss the difference in consequences. Risk assessment considers the possible outcomes, their likelihood and the measures available to reduce their impact. This helps people choose safeguards proportionate to the situation.",
    "ask": "Why is probability alone insufficient?",
    "answer": "Different failures may have different consequences.",
    "distractors": [
      "The two presentation methods have identical effects when they fail.",
      "Probability directly measures the duration of every failure.",
      "A less frequent failure necessarily costs less to recover from."
    ],
    "why": "A rare failure may prevent the presentation entirely, whereas a more frequent failure may be easy to recover from; their consequences matter as well."
  },
  {
    "form": 19,
    "pos": 41,
    "source": "A decision under uncertainty often depends on both the likelihood of an event and its possible consequences. Suppose a team is choosing between two ways of delivering a presentation. One method has a slightly higher chance of a technical failure, but the team can recover quickly using a backup file. Another method fails less frequently, yet a failure would prevent the presentation entirely. Comparing probabilities alone would miss the difference in consequences. Risk assessment considers the possible outcomes, their likelihood and the measures available to reduce their impact. This helps people choose safeguards proportionate to the situation.",
    "ask": "What role does the backup file play?",
    "answer": "It reduces the impact of a possible failure.",
    "distractors": [
      "It ensures that technical failure cannot occur.",
      "It increases the probability of failure in the original method.",
      "It allows the team to ignore the consequences of failure."
    ],
    "why": "The backup file enables quick recovery if the first method fails, reducing the consequence of failure rather than guaranteeing its prevention."
  },
  {
    "form": 19,
    "pos": 42,
    "source": "A decision under uncertainty often depends on both the likelihood of an event and its possible consequences. Suppose a team is choosing between two ways of delivering a presentation. One method has a slightly higher chance of a technical failure, but the team can recover quickly using a backup file. Another method fails less frequently, yet a failure would prevent the presentation entirely. Comparing probabilities alone would miss the difference in consequences. Risk assessment considers the possible outcomes, their likelihood and the measures available to reduce their impact. This helps people choose safeguards proportionate to the situation.",
    "ask": "How should safeguards be selected?",
    "answer": "In proportion to the likelihood and impact of possible outcomes.",
    "distractors": [
      "According to the likelihood of an event without considering its outcome.",
      "By using the same safeguards for every type of failure.",
      "According to consequences without considering how probable they are."
    ],
    "why": "Safeguards should be proportionate to both the likelihood and potential impact of the outcomes being assessed."
  },
  {
    "form": 19,
    "pos": 43,
    "source": "A map of a building can show all corridors and rooms accurately while still being difficult for a first-time visitor to use. Information that is sufficient for an architect may not be presented in a way that helps someone find a particular office. Wayfinding design therefore considers not only physical layout but also the information people need at decision points. Signs should be placed where visitors choose between directions, and their terminology should match the names used on maps and appointment notices. Observing actual visitors can reveal where they become uncertain. The effectiveness of a navigation system is judged partly by how easily people can complete their journeys.",
    "ask": "What is the main idea?",
    "answer": "Wayfinding depends on useful information at decision points.",
    "distractors": [
      "A building map is effective whenever every corridor is drawn accurately.",
      "Visitors should memorise the physical layout before entering a building.",
      "Wayfinding depends mainly on the total number of signs in a building."
    ],
    "why": "The talk emphasises providing clear, consistent information at the points where visitors must choose a direction, not merely mapping the physical layout."
  },
  {
    "form": 19,
    "pos": 44,
    "source": "A map of a building can show all corridors and rooms accurately while still being difficult for a first-time visitor to use. Information that is sufficient for an architect may not be presented in a way that helps someone find a particular office. Wayfinding design therefore considers not only physical layout but also the information people need at decision points. Signs should be placed where visitors choose between directions, and their terminology should match the names used on maps and appointment notices. Observing actual visitors can reveal where they become uncertain. The effectiveness of a navigation system is judged partly by how easily people can complete their journeys.",
    "ask": "Why can an accurate map still be difficult to use?",
    "answer": "Its presentation may not support a visitor's navigation needs.",
    "distractors": [
      "An accurate map cannot show the physical arrangement of rooms.",
      "It contains information useful to every first-time visitor by definition.",
      "Its accuracy depends entirely on the number of signs installed."
    ],
    "why": "A map can correctly show rooms yet present the information in a way that does not help an unfamiliar visitor find a specific destination."
  },
  {
    "form": 19,
    "pos": 45,
    "source": "A map of a building can show all corridors and rooms accurately while still being difficult for a first-time visitor to use. Information that is sufficient for an architect may not be presented in a way that helps someone find a particular office. Wayfinding design therefore considers not only physical layout but also the information people need at decision points. Signs should be placed where visitors choose between directions, and their terminology should match the names used on maps and appointment notices. Observing actual visitors can reveal where they become uncertain. The effectiveness of a navigation system is judged partly by how easily people can complete their journeys.",
    "ask": "Where should signs be placed?",
    "answer": "Where people make directional choices.",
    "distractors": [
      "Only at the entrance, regardless of subsequent route choices.",
      "In every room after visitors have reached their destination.",
      "At places where visitors do not need to choose a direction."
    ],
    "why": "Signs are most helpful at decision points, where people need information to select the next direction in their journey."
  },
  {
    "form": 19,
    "pos": 46,
    "source": "A map of a building can show all corridors and rooms accurately while still being difficult for a first-time visitor to use. Information that is sufficient for an architect may not be presented in a way that helps someone find a particular office. Wayfinding design therefore considers not only physical layout but also the information people need at decision points. Signs should be placed where visitors choose between directions, and their terminology should match the names used on maps and appointment notices. Observing actual visitors can reveal where they become uncertain. The effectiveness of a navigation system is judged partly by how easily people can complete their journeys.",
    "ask": "Why observe first-time visitors?",
    "answer": "To identify points where navigation becomes confusing.",
    "distractors": [
      "To measure the accuracy of an architect's construction drawings.",
      "To determine whether all visitors have identical appointments.",
      "To count how many people enter the building without using the map."
    ],
    "why": "Observing actual visitors reveals where they hesitate or become uncertain, helping designers identify navigation problems."
  },
  {
    "form": 20,
    "pos": 35,
    "source": "The concept of reliability in assessment concerns the consistency of results under comparable conditions. If two versions of a language test contain very different levels of difficulty, a learner's score may depend partly on which version they receive. Test developers use systematic reviews, trial administrations and statistical analysis to investigate such differences. Writing equal numbers of questions is not enough to establish equivalent difficulty. Practice tests can still be useful for familiarising learners with task types and timing, but their results should be interpreted cautiously unless evidence supports their comparability. A practice result and a formally validated examination score are not automatically interchangeable.",
    "ask": "What is the central distinction?",
    "answer": "Practice-test results versus validated comparable assessment scores.",
    "distractors": [
      "The difference between the number of questions and the length of an official examination.",
      "The distinction between written language tests and spoken interviews.",
      "The use of a single test result to select every future learning activity."
    ],
    "why": "The lecturer distinguishes useful practice-test results from scores supported by evidence of comparability and formal validation."
  },
  {
    "form": 20,
    "pos": 36,
    "source": "The concept of reliability in assessment concerns the consistency of results under comparable conditions. If two versions of a language test contain very different levels of difficulty, a learner's score may depend partly on which version they receive. Test developers use systematic reviews, trial administrations and statistical analysis to investigate such differences. Writing equal numbers of questions is not enough to establish equivalent difficulty. Practice tests can still be useful for familiarising learners with task types and timing, but their results should be interpreted cautiously unless evidence supports their comparability. A practice result and a formally validated examination score are not automatically interchangeable.",
    "ask": "Why might scores differ between versions?",
    "answer": "The versions may differ in difficulty.",
    "distractors": [
      "Every learner is assigned a different number of questions.",
      "The versions are equally difficult whenever they have equal question counts.",
      "Only differences in how often a learner practises can affect the result."
    ],
    "why": "If forms contain different difficulty levels, the form a learner receives can influence the score even under comparable conditions."
  },
  {
    "form": 20,
    "pos": 37,
    "source": "The concept of reliability in assessment concerns the consistency of results under comparable conditions. If two versions of a language test contain very different levels of difficulty, a learner's score may depend partly on which version they receive. Test developers use systematic reviews, trial administrations and statistical analysis to investigate such differences. Writing equal numbers of questions is not enough to establish equivalent difficulty. Practice tests can still be useful for familiarising learners with task types and timing, but their results should be interpreted cautiously unless evidence supports their comparability. A practice result and a formally validated examination score are not automatically interchangeable.",
    "ask": "What methods can help investigate comparability?",
    "answer": "Reviews, trial administrations and statistical analysis.",
    "distractors": [
      "Count questions and make their total numbers identical.",
      "Compare only the highest score from each version.",
      "Ask learners to choose their preferred version after seeing the answers."
    ],
    "why": "Systematic reviews, trial administrations and statistical analysis can reveal differences in form difficulty that equal item counts cannot establish."
  },
  {
    "form": 20,
    "pos": 38,
    "source": "The concept of reliability in assessment concerns the consistency of results under comparable conditions. If two versions of a language test contain very different levels of difficulty, a learner's score may depend partly on which version they receive. Test developers use systematic reviews, trial administrations and statistical analysis to investigate such differences. Writing equal numbers of questions is not enough to establish equivalent difficulty. Practice tests can still be useful for familiarising learners with task types and timing, but their results should be interpreted cautiously unless evidence supports their comparability. A practice result and a formally validated examination score are not automatically interchangeable.",
    "ask": "How should unvalidated practice scores be interpreted?",
    "answer": "As useful practice information, not official equivalent scores.",
    "distractors": [
      "As official scores whenever all questions have been answered.",
      "As direct evidence that every form has equivalent difficulty.",
      "As results that have no value for learning or familiarisation."
    ],
    "why": "Unvalidated practice results can support familiarisation and study decisions, but they should not be treated as automatically equivalent to a validated examination score."
  },
  {
    "form": 20,
    "pos": 39,
    "source": "When a software application stores information on a device and in an online database, the two copies may temporarily differ. A user might edit a record while offline, then reconnect after the online version has also changed. Simply replacing one copy with the other could lose information. Synchronisation systems need a strategy for detecting conflicts and deciding how changes should be combined or presented to the user. The appropriate strategy depends on the type of data. Independent notes may be merged, while two different edits to the same value may need a choice. Reliable synchronisation requires testing such cases rather than only checking that a normal upload succeeds.",
    "ask": "What is the main issue?",
    "answer": "Handling conflicting changes during data synchronisation.",
    "distractors": [
      "How to prevent users from editing records while offline.",
      "How to increase the speed of every normal upload.",
      "How to store two copies without ever reconnecting them."
    ],
    "why": "The lecture addresses conflicting local and online edits during synchronisation and the need for strategies suited to the data involved."
  },
  {
    "form": 20,
    "pos": 40,
    "source": "When a software application stores information on a device and in an online database, the two copies may temporarily differ. A user might edit a record while offline, then reconnect after the online version has also changed. Simply replacing one copy with the other could lose information. Synchronisation systems need a strategy for detecting conflicts and deciding how changes should be combined or presented to the user. The appropriate strategy depends on the type of data. Independent notes may be merged, while two different edits to the same value may need a choice. Reliable synchronisation requires testing such cases rather than only checking that a normal upload succeeds.",
    "ask": "What can happen when both copies change?",
    "answer": "Automatically replacing one may lose information.",
    "distractors": [
      "Both copies will necessarily become identical without intervention.",
      "The online copy will automatically contain every offline edit.",
      "Every edit can be retained simply by choosing the newest complete copy."
    ],
    "why": "If both copies have changed, replacing one whole copy with the other can discard edits that exist only in the overwritten version."
  },
  {
    "form": 20,
    "pos": 41,
    "source": "When a software application stores information on a device and in an online database, the two copies may temporarily differ. A user might edit a record while offline, then reconnect after the online version has also changed. Simply replacing one copy with the other could lose information. Synchronisation systems need a strategy for detecting conflicts and deciding how changes should be combined or presented to the user. The appropriate strategy depends on the type of data. Independent notes may be merged, while two different edits to the same value may need a choice. Reliable synchronisation requires testing such cases rather than only checking that a normal upload succeeds.",
    "ask": "Why may different data require different strategies?",
    "answer": "Some changes can be merged while others conflict directly.",
    "distractors": [
      "All records can be combined using an identical rule.",
      "Independent notes always create a conflict over one value.",
      "Edits to the same value can be stored as a single value without choosing."
    ],
    "why": "Independent changes may be mergeable, whereas two conflicting edits to the same value may require a decision about which to keep."
  },
  {
    "form": 20,
    "pos": 42,
    "source": "When a software application stores information on a device and in an online database, the two copies may temporarily differ. A user might edit a record while offline, then reconnect after the online version has also changed. Simply replacing one copy with the other could lose information. Synchronisation systems need a strategy for detecting conflicts and deciding how changes should be combined or presented to the user. The appropriate strategy depends on the type of data. Independent notes may be merged, while two different edits to the same value may need a choice. Reliable synchronisation requires testing such cases rather than only checking that a normal upload succeeds.",
    "ask": "What should developers test?",
    "answer": "Conflict scenarios as well as normal uploads.",
    "distractors": [
      "Only whether an ordinary upload completes successfully.",
      "Only the speed of downloading the initial online copy.",
      "Only whether the user can create a record while connected."
    ],
    "why": "Developers should test situations where local and online versions diverge as well as the ordinary case in which uploads succeed."
  },
  {
    "form": 20,
    "pos": 43,
    "source": "Learning to speak a second language often involves developing the ability to formulate ideas while managing grammar and vocabulary in real time. A learner may be able to recognise a correct sentence on paper but hesitate when producing a similar idea spontaneously. Structured practice can reduce this gap by beginning with a simple sentence and gradually adding a reason, detail or example. Repeating an answer with a different example encourages flexible use rather than memorisation of one fixed response. Feedback can focus on whether the message is clear and developed, alongside recurring language errors. The aim is to make accurate language increasingly available during meaningful communication.",
    "ask": "What is the topic?",
    "answer": "Developing spontaneous, meaningful second-language speech.",
    "distractors": [
      "Memorising fixed spoken answers for every possible conversation.",
      "Learning to recognise grammar without using it in communication.",
      "Replacing vocabulary practice with the study of written rules."
    ],
    "why": "The lecture describes developing the ability to formulate and expand ideas spontaneously while using grammar and vocabulary in real time."
  },
  {
    "form": 20,
    "pos": 44,
    "source": "Learning to speak a second language often involves developing the ability to formulate ideas while managing grammar and vocabulary in real time. A learner may be able to recognise a correct sentence on paper but hesitate when producing a similar idea spontaneously. Structured practice can reduce this gap by beginning with a simple sentence and gradually adding a reason, detail or example. Repeating an answer with a different example encourages flexible use rather than memorisation of one fixed response. Feedback can focus on whether the message is clear and developed, alongside recurring language errors. The aim is to make accurate language increasingly available during meaningful communication.",
    "ask": "Why may a learner hesitate despite recognising grammar?",
    "answer": "Producing language in real time requires additional skills.",
    "distractors": [
      "Recognising written grammar guarantees equally fluent spontaneous speech.",
      "The learner must forget a grammatical rule before using it orally.",
      "Written sentences require more real-time formulation than spoken responses."
    ],
    "why": "Recognising a correct written form does not automatically provide the ability to select and organise language while speaking spontaneously."
  },
  {
    "form": 20,
    "pos": 45,
    "source": "Learning to speak a second language often involves developing the ability to formulate ideas while managing grammar and vocabulary in real time. A learner may be able to recognise a correct sentence on paper but hesitate when producing a similar idea spontaneously. Structured practice can reduce this gap by beginning with a simple sentence and gradually adding a reason, detail or example. Repeating an answer with a different example encourages flexible use rather than memorisation of one fixed response. Feedback can focus on whether the message is clear and developed, alongside recurring language errors. The aim is to make accurate language increasingly available during meaningful communication.",
    "ask": "What structured technique is recommended?",
    "answer": "Expand a simple sentence with reasons and examples.",
    "distractors": [
      "Memorise a complete answer before attempting a new question.",
      "Begin with a long response and remove every supporting detail.",
      "Repeat isolated vocabulary without connecting it to an idea."
    ],
    "why": "The suggested practice begins with a simple sentence and gradually adds a reason, detail or example to develop the message."
  },
  {
    "form": 20,
    "pos": 46,
    "source": "Learning to speak a second language often involves developing the ability to formulate ideas while managing grammar and vocabulary in real time. A learner may be able to recognise a correct sentence on paper but hesitate when producing a similar idea spontaneously. Structured practice can reduce this gap by beginning with a simple sentence and gradually adding a reason, detail or example. Repeating an answer with a different example encourages flexible use rather than memorisation of one fixed response. Feedback can focus on whether the message is clear and developed, alongside recurring language errors. The aim is to make accurate language increasingly available during meaningful communication.",
    "ask": "Why repeat with a different example?",
    "answer": "To practise flexible language use.",
    "distractors": [
      "To make the learner reproduce the first answer word for word.",
      "To evaluate only the pronunciation of an identical passage.",
      "To replace the original grammatical construction with an unrelated rule."
    ],
    "why": "Changing the supporting example encourages flexible use of familiar language instead of memorisation of a fixed response."
  },
  {
    "form": 21,
    "pos": 35,
    "source": "When a learning resource includes examples, the selection of examples can influence whether students learn a general rule or merely remember a particular pattern. Consider a grammar exercise containing only sentences about routines. Students may learn the form in that familiar setting but struggle when the same rule appears in a different situation. Including examples across several contexts helps learners identify what remains constant. Contrasting correct and incorrect examples can also make important differences visible. The aim is not simply to increase the number of exercises but to create variation that supports transfer of learning to unfamiliar tasks.",
    "ask": "What is the main idea?",
    "answer": "Varied examples can help learners transfer knowledge.",
    "distractors": [
      "Increasing the number of routine exercises is sufficient for every learner.",
      "Grammar should be practised in only one familiar context at a time.",
      "Students learn general rules by memorising complete model sentences alone."
    ],
    "why": "The lecturer recommends varying contexts and contrasting examples so learners can identify the underlying rule and transfer it to new tasks."
  },
  {
    "form": 21,
    "pos": 36,
    "source": "When a learning resource includes examples, the selection of examples can influence whether students learn a general rule or merely remember a particular pattern. Consider a grammar exercise containing only sentences about routines. Students may learn the form in that familiar setting but struggle when the same rule appears in a different situation. Including examples across several contexts helps learners identify what remains constant. Contrasting correct and incorrect examples can also make important differences visible. The aim is not simply to increase the number of exercises but to create variation that supports transfer of learning to unfamiliar tasks.",
    "ask": "What limitation of routine-only examples is described?",
    "answer": "Learners may struggle to apply the rule elsewhere.",
    "distractors": [
      "Learners cannot recognise any pattern in familiar situations.",
      "Learners will automatically apply every rule in unfamiliar settings.",
      "Learners can understand only the vocabulary associated with a rule."
    ],
    "why": "A learner may master a grammatical form in routine-related sentences but fail to recognise that the same rule applies in a different context."
  },
  {
    "form": 21,
    "pos": 37,
    "source": "When a learning resource includes examples, the selection of examples can influence whether students learn a general rule or merely remember a particular pattern. Consider a grammar exercise containing only sentences about routines. Students may learn the form in that familiar setting but struggle when the same rule appears in a different situation. Including examples across several contexts helps learners identify what remains constant. Contrasting correct and incorrect examples can also make important differences visible. The aim is not simply to increase the number of exercises but to create variation that supports transfer of learning to unfamiliar tasks.",
    "ask": "Why contrast correct and incorrect examples?",
    "answer": "To make relevant differences more visible.",
    "distractors": [
      "To show that the same rule has no stable features.",
      "To increase the number of mistakes students are expected to reproduce.",
      "To encourage learners to memorise both examples as equally valid."
    ],
    "why": "Contrasting correct and incorrect forms makes the grammatical difference more visible and can help learners identify which feature is important."
  },
  {
    "form": 21,
    "pos": 38,
    "source": "When a learning resource includes examples, the selection of examples can influence whether students learn a general rule or merely remember a particular pattern. Consider a grammar exercise containing only sentences about routines. Students may learn the form in that familiar setting but struggle when the same rule appears in a different situation. Including examples across several contexts helps learners identify what remains constant. Contrasting correct and incorrect examples can also make important differences visible. The aim is not simply to increase the number of exercises but to create variation that supports transfer of learning to unfamiliar tasks.",
    "ask": "What is the educational goal?",
    "answer": "Apply knowledge to unfamiliar tasks.",
    "distractors": [
      "Recall the wording of examples used during the lesson.",
      "Complete more routine exercises without varying the situation.",
      "Identify the most frequently repeated example in a bank."
    ],
    "why": "The stated goal is transfer: applying learned knowledge to unfamiliar tasks rather than simply recognising patterns from previous exercises."
  },
  {
    "form": 21,
    "pos": 39,
    "source": "A building's energy use can be affected by the way its occupants operate it. A well-insulated room may still consume considerable energy if windows remain open while heating is running. Conversely, careful operation can reduce energy use even when major structural improvements are not immediately possible. Researchers studying building performance sometimes compare measured consumption with predicted consumption from a design model. Differences can reveal assumptions about occupancy or operation that were inaccurate. Energy efficiency therefore depends on both the physical building and the way people use its systems.",
    "ask": "What is the central topic?",
    "answer": "The relationship between building design and occupant behaviour.",
    "distractors": [
      "The relationship between insulation thickness and the age of a building.",
      "The use of design models without measuring actual consumption.",
      "The effect of heating systems independently of how occupants operate them."
    ],
    "why": "The lecturer explains that real building performance reflects both physical design and occupant behaviour, so predicted and measured use may differ."
  },
  {
    "form": 21,
    "pos": 40,
    "source": "A building's energy use can be affected by the way its occupants operate it. A well-insulated room may still consume considerable energy if windows remain open while heating is running. Conversely, careful operation can reduce energy use even when major structural improvements are not immediately possible. Researchers studying building performance sometimes compare measured consumption with predicted consumption from a design model. Differences can reveal assumptions about occupancy or operation that were inaccurate. Energy efficiency therefore depends on both the physical building and the way people use its systems.",
    "ask": "Why mention open windows during heating?",
    "answer": "To illustrate how operation can reduce efficiency.",
    "distractors": [
      "To show that heating a well-insulated room requires no energy.",
      "To demonstrate that open windows improve insulation.",
      "To explain why occupants cannot influence heating consumption."
    ],
    "why": "Leaving windows open while heating is operating can increase consumption despite good insulation, illustrating the importance of actual operation."
  },
  {
    "form": 21,
    "pos": 41,
    "source": "A building's energy use can be affected by the way its occupants operate it. A well-insulated room may still consume considerable energy if windows remain open while heating is running. Conversely, careful operation can reduce energy use even when major structural improvements are not immediately possible. Researchers studying building performance sometimes compare measured consumption with predicted consumption from a design model. Differences can reveal assumptions about occupancy or operation that were inaccurate. Energy efficiency therefore depends on both the physical building and the way people use its systems.",
    "ask": "What can a difference between predicted and measured use reveal?",
    "answer": "Incorrect assumptions about occupancy or operation.",
    "distractors": [
      "The design model necessarily predicts all occupant behaviour correctly.",
      "The building's physical characteristics cannot influence energy use.",
      "The energy meter must be inaccurate whenever predictions differ."
    ],
    "why": "Differences between measured and predicted consumption may expose inaccurate assumptions about occupancy or how building systems are operated."
  },
  {
    "form": 21,
    "pos": 42,
    "source": "A building's energy use can be affected by the way its occupants operate it. A well-insulated room may still consume considerable energy if windows remain open while heating is running. Conversely, careful operation can reduce energy use even when major structural improvements are not immediately possible. Researchers studying building performance sometimes compare measured consumption with predicted consumption from a design model. Differences can reveal assumptions about occupancy or operation that were inaccurate. Energy efficiency therefore depends on both the physical building and the way people use its systems.",
    "ask": "What influences real energy efficiency?",
    "answer": "Both physical design and actual use.",
    "distractors": [
      "Only the level of insulation in the original design.",
      "Only occupants' behaviour regardless of the building's structure.",
      "Only the amount of energy predicted by the design model."
    ],
    "why": "The physical properties of the building and the way its users operate heating and other systems both influence actual energy efficiency."
  },
  {
    "form": 21,
    "pos": 43,
    "source": "A city considering a new public service may begin with a limited trial in a few neighbourhoods. A trial allows planners to observe practical difficulties and estimate demand before committing resources to a wider rollout. However, results from one neighbourhood may not apply directly to another with different transport connections, population density or existing services. Planners should therefore choose trial locations carefully and record the conditions under which results were obtained. If the service is expanded, further monitoring can reveal whether adjustments are needed. A pilot is a way to learn, not a guarantee that the same design will succeed everywhere.",
    "ask": "What is the main purpose of a limited trial?",
    "answer": "Learn about practical difficulties and demand before expansion.",
    "distractors": [
      "Commit resources to a citywide service before collecting evidence.",
      "Choose the neighbourhood with the highest population as a permanent site.",
      "Establish a final service design that requires no later adjustment."
    ],
    "why": "A limited trial helps planners learn about demand and practical problems before deciding how to expand the service."
  },
  {
    "form": 21,
    "pos": 44,
    "source": "A city considering a new public service may begin with a limited trial in a few neighbourhoods. A trial allows planners to observe practical difficulties and estimate demand before committing resources to a wider rollout. However, results from one neighbourhood may not apply directly to another with different transport connections, population density or existing services. Planners should therefore choose trial locations carefully and record the conditions under which results were obtained. If the service is expanded, further monitoring can reveal whether adjustments are needed. A pilot is a way to learn, not a guarantee that the same design will succeed everywhere.",
    "ask": "Why may results not transfer directly?",
    "answer": "Neighbourhood conditions can differ.",
    "distractors": [
      "The initial trial necessarily uses more resources than any future service.",
      "All neighbourhoods have identical transport connections but different names.",
      "Results depend only on the date when the trial begins."
    ],
    "why": "Population density, transport connections and existing services can vary across neighbourhoods, limiting how directly results transfer."
  },
  {
    "form": 21,
    "pos": 45,
    "source": "A city considering a new public service may begin with a limited trial in a few neighbourhoods. A trial allows planners to observe practical difficulties and estimate demand before committing resources to a wider rollout. However, results from one neighbourhood may not apply directly to another with different transport connections, population density or existing services. Planners should therefore choose trial locations carefully and record the conditions under which results were obtained. If the service is expanded, further monitoring can reveal whether adjustments are needed. A pilot is a way to learn, not a guarantee that the same design will succeed everywhere.",
    "ask": "What should planners record?",
    "answer": "Conditions under which the results were obtained.",
    "distractors": [
      "Only the name of the trial location.",
      "The planned expansion date without recording local circumstances.",
      "Only the total budget spent during the trial."
    ],
    "why": "Planners should document the conditions of the trial locations to understand which contextual factors may have influenced the observed results."
  },
  {
    "form": 21,
    "pos": 46,
    "source": "A city considering a new public service may begin with a limited trial in a few neighbourhoods. A trial allows planners to observe practical difficulties and estimate demand before committing resources to a wider rollout. However, results from one neighbourhood may not apply directly to another with different transport connections, population density or existing services. Planners should therefore choose trial locations carefully and record the conditions under which results were obtained. If the service is expanded, further monitoring can reveal whether adjustments are needed. A pilot is a way to learn, not a guarantee that the same design will succeed everywhere.",
    "ask": "Why continue monitoring after expansion?",
    "answer": "To identify whether further adjustments are needed.",
    "distractors": [
      "To establish that the original trial results were necessarily incorrect.",
      "To avoid providing any services outside the original locations.",
      "To ensure that every neighbourhood uses exactly the original design."
    ],
    "why": "Monitoring after expansion helps planners detect new difficulties and determine whether adjustments are needed under different local conditions."
  },
  {
    "form": 22,
    "pos": 35,
    "source": "When learners practise speaking, the amount of time spent talking is important, but the type of practice also matters. A person who reads a prepared paragraph aloud can work on pronunciation and rhythm. Responding to an unfamiliar question requires additional skills, including selecting vocabulary and organising ideas without a script. Both activities can be valuable because they target different aspects of speech production. A balanced programme might begin with controlled practice, move to guided responses and then include more spontaneous tasks. The progression helps learners apply familiar language in increasingly demanding communication situations.",
    "ask": "What distinction is made?",
    "answer": "Reading prepared speech versus producing spontaneous responses.",
    "distractors": [
      "The distinction between reading silently and listening to recorded speech.",
      "The difference between learning vocabulary and studying written grammar.",
      "The relationship between the length of a speech and its accuracy."
    ],
    "why": "The lecturer distinguishes controlled reading of prepared text from producing responses independently, noting that both develop different aspects of speech."
  },
  {
    "form": 22,
    "pos": 36,
    "source": "When learners practise speaking, the amount of time spent talking is important, but the type of practice also matters. A person who reads a prepared paragraph aloud can work on pronunciation and rhythm. Responding to an unfamiliar question requires additional skills, including selecting vocabulary and organising ideas without a script. Both activities can be valuable because they target different aspects of speech production. A balanced programme might begin with controlled practice, move to guided responses and then include more spontaneous tasks. The progression helps learners apply familiar language in increasingly demanding communication situations.",
    "ask": "What can reading aloud help develop?",
    "answer": "Pronunciation and rhythm.",
    "distractors": [
      "Selecting vocabulary for a completely unfamiliar question.",
      "Developing ideas without access to any prepared text.",
      "Organising a new argument while deciding what to say."
    ],
    "why": "Reading a prepared passage aloud allows learners to concentrate on pronunciation and rhythm without formulating the entire message at the same time."
  },
  {
    "form": 22,
    "pos": 37,
    "source": "When learners practise speaking, the amount of time spent talking is important, but the type of practice also matters. A person who reads a prepared paragraph aloud can work on pronunciation and rhythm. Responding to an unfamiliar question requires additional skills, including selecting vocabulary and organising ideas without a script. Both activities can be valuable because they target different aspects of speech production. A balanced programme might begin with controlled practice, move to guided responses and then include more spontaneous tasks. The progression helps learners apply familiar language in increasingly demanding communication situations.",
    "ask": "What does an unfamiliar question require?",
    "answer": "Organising ideas and selecting language independently.",
    "distractors": [
      "Reading each sentence from an existing script accurately.",
      "Repeating a prepared paragraph with the same rhythm.",
      "Identifying the number of words in a recorded question."
    ],
    "why": "Answering an unfamiliar question requires selecting vocabulary and organising ideas without a script, in addition to producing understandable speech."
  },
  {
    "form": 22,
    "pos": 38,
    "source": "When learners practise speaking, the amount of time spent talking is important, but the type of practice also matters. A person who reads a prepared paragraph aloud can work on pronunciation and rhythm. Responding to an unfamiliar question requires additional skills, including selecting vocabulary and organising ideas without a script. Both activities can be valuable because they target different aspects of speech production. A balanced programme might begin with controlled practice, move to guided responses and then include more spontaneous tasks. The progression helps learners apply familiar language in increasingly demanding communication situations.",
    "ask": "What progression is suggested?",
    "answer": "Controlled, guided and then more spontaneous practice.",
    "distractors": [
      "Spontaneous practice followed by guided responses and only then controlled work.",
      "Controlled practice repeated indefinitely without unfamiliar questions.",
      "Prepared reading alone followed by a written vocabulary test."
    ],
    "why": "The lecture suggests progressing from controlled activities to guided responses and then more spontaneous tasks as demands increase."
  },
  {
    "form": 22,
    "pos": 39,
    "source": "In a digital learning environment, saving a student's answer is only one part of preserving progress. The system may also need to remember which activity the answer belongs to, whether the activity was completed and which version of the question was used. If these relationships are lost, a saved answer can become difficult to interpret later. Stable identifiers and clear records of completion help maintain consistency when content is updated. Developers can test this by beginning an activity, leaving the application and returning after a reload. The aim is not simply to store data but to restore the student's meaningful learning state.",
    "ask": "What is the main issue?",
    "answer": "Preserving the relationships that give saved learning data meaning.",
    "distractors": [
      "Reducing the storage required for a student's written answers.",
      "Recording only whether an application can open after an update.",
      "Replacing existing questions whenever a student returns to an activity."
    ],
    "why": "Saved answers are meaningful only if the system also preserves their relationships to activities, completion status and question versions."
  },
  {
    "form": 22,
    "pos": 40,
    "source": "In a digital learning environment, saving a student's answer is only one part of preserving progress. The system may also need to remember which activity the answer belongs to, whether the activity was completed and which version of the question was used. If these relationships are lost, a saved answer can become difficult to interpret later. Stable identifiers and clear records of completion help maintain consistency when content is updated. Developers can test this by beginning an activity, leaving the application and returning after a reload. The aim is not simply to store data but to restore the student's meaningful learning state.",
    "ask": "What additional information may be needed?",
    "answer": "Activity identity, completion and question version.",
    "distractors": [
      "Only the size of the file containing the response.",
      "The number of students using the same device.",
      "The current date without identifying the original question."
    ],
    "why": "The system may need to remember which activity and question version an answer belongs to and whether the activity has been completed."
  },
  {
    "form": 22,
    "pos": 41,
    "source": "In a digital learning environment, saving a student's answer is only one part of preserving progress. The system may also need to remember which activity the answer belongs to, whether the activity was completed and which version of the question was used. If these relationships are lost, a saved answer can become difficult to interpret later. Stable identifiers and clear records of completion help maintain consistency when content is updated. Developers can test this by beginning an activity, leaving the application and returning after a reload. The aim is not simply to store data but to restore the student's meaningful learning state.",
    "ask": "Why use stable identifiers?",
    "answer": "To maintain relationships when content changes.",
    "distractors": [
      "To ensure content can never be updated after publication.",
      "To allow answers to be assigned to any activity at random.",
      "To remove the need to retain question-version information."
    ],
    "why": "Stable identifiers help preserve associations between saved responses and the appropriate activities even when educational content is updated."
  },
  {
    "form": 22,
    "pos": 42,
    "source": "In a digital learning environment, saving a student's answer is only one part of preserving progress. The system may also need to remember which activity the answer belongs to, whether the activity was completed and which version of the question was used. If these relationships are lost, a saved answer can become difficult to interpret later. Stable identifiers and clear records of completion help maintain consistency when content is updated. Developers can test this by beginning an activity, leaving the application and returning after a reload. The aim is not simply to store data but to restore the student's meaningful learning state.",
    "ask": "What test is suggested?",
    "answer": "Leave an unfinished activity and restore it after reload.",
    "distractors": [
      "Complete a new activity without checking its saved state.",
      "Reload the application before entering any answer.",
      "Delete the original activity and verify that a new one opens."
    ],
    "why": "Starting an activity, leaving the application and returning after reload tests whether the meaningful unfinished learning state is restored."
  },
  {
    "form": 22,
    "pos": 43,
    "source": "A useful language-learning plan should contain a balance between introducing new material and revisiting previous material. If every session focuses on a new topic, learners may cover a large number of subjects without retaining them. If every session repeats the same material, they may have little opportunity to develop further. Spaced review schedules revisit selected items after intervals, with additional practice for items that remain difficult. The schedule can also include tasks that combine earlier grammar with newer vocabulary. This makes revision part of meaningful communication rather than a separate process of memorising isolated facts.",
    "ask": "What is the central idea?",
    "answer": "Balance new learning with planned review.",
    "distractors": [
      "Introduce new grammar in every session without revisiting it.",
      "Review only the items that learners already find easy.",
      "Separate all revision from meaningful language activities."
    ],
    "why": "The talk recommends balancing new material with spaced review of earlier topics, especially those that remain difficult."
  },
  {
    "form": 22,
    "pos": 44,
    "source": "A useful language-learning plan should contain a balance between introducing new material and revisiting previous material. If every session focuses on a new topic, learners may cover a large number of subjects without retaining them. If every session repeats the same material, they may have little opportunity to develop further. Spaced review schedules revisit selected items after intervals, with additional practice for items that remain difficult. The schedule can also include tasks that combine earlier grammar with newer vocabulary. This makes revision part of meaningful communication rather than a separate process of memorising isolated facts.",
    "ask": "What risk accompanies constant introduction of new topics?",
    "answer": "Weak retention of earlier material.",
    "distractors": [
      "Learners may retain earlier material without developing any new skills.",
      "Learners may receive too much practice applying earlier knowledge.",
      "Learners may spend every session repeating the same exercise."
    ],
    "why": "If every session introduces something new, learners may cover many topics but fail to retain previously studied material."
  },
  {
    "form": 22,
    "pos": 45,
    "source": "A useful language-learning plan should contain a balance between introducing new material and revisiting previous material. If every session focuses on a new topic, learners may cover a large number of subjects without retaining them. If every session repeats the same material, they may have little opportunity to develop further. Spaced review schedules revisit selected items after intervals, with additional practice for items that remain difficult. The schedule can also include tasks that combine earlier grammar with newer vocabulary. This makes revision part of meaningful communication rather than a separate process of memorising isolated facts.",
    "ask": "How can review be adapted?",
    "answer": "Give more practice to items that remain difficult.",
    "distractors": [
      "Give every item the same practice frequency regardless of difficulty.",
      "Remove difficult items from the review schedule.",
      "Revisit each topic only immediately after it is introduced."
    ],
    "why": "The schedule can assign more practice to items that remain difficult and revisit selected material after intervals."
  },
  {
    "form": 22,
    "pos": 46,
    "source": "A useful language-learning plan should contain a balance between introducing new material and revisiting previous material. If every session focuses on a new topic, learners may cover a large number of subjects without retaining them. If every session repeats the same material, they may have little opportunity to develop further. Spaced review schedules revisit selected items after intervals, with additional practice for items that remain difficult. The schedule can also include tasks that combine earlier grammar with newer vocabulary. This makes revision part of meaningful communication rather than a separate process of memorising isolated facts.",
    "ask": "Why combine earlier grammar with newer vocabulary?",
    "answer": "To practise retention in meaningful communication.",
    "distractors": [
      "To prevent learners from using earlier grammar outside isolated exercises.",
      "To avoid using newly learned vocabulary during communication.",
      "To measure the number of isolated facts memorised in one sitting."
    ],
    "why": "Combining familiar grammar with newer vocabulary makes review part of meaningful communication and gives learners a chance to apply retained knowledge."
  },
  {
    "form": 23,
    "pos": 35,
    "source": "A software release can be evaluated at several levels. A unit test may verify that a particular function returns the expected value, while an integration test examines whether several components work together. A browser test can investigate a more complete user journey, such as signing in, completing an activity and checking the saved result. Each level provides useful evidence, but no single test proves every feature works in all circumstances. Testing the published application is especially important because its network settings and deployment files may differ from those in development. A release report should distinguish completed checks from checks that remain unverified.",
    "ask": "What is the main idea?",
    "answer": "Different test levels provide complementary evidence.",
    "distractors": [
      "Unit tests establish that every user journey works after deployment.",
      "Browser tests make integration tests unnecessary in all circumstances.",
      "Release reports should list only tests that passed successfully."
    ],
    "why": "The lecturer describes complementary unit, integration and browser evidence while stressing that no single level proves every feature works."
  },
  {
    "form": 23,
    "pos": 36,
    "source": "A software release can be evaluated at several levels. A unit test may verify that a particular function returns the expected value, while an integration test examines whether several components work together. A browser test can investigate a more complete user journey, such as signing in, completing an activity and checking the saved result. Each level provides useful evidence, but no single test proves every feature works in all circumstances. Testing the published application is especially important because its network settings and deployment files may differ from those in development. A release report should distinguish completed checks from checks that remain unverified.",
    "ask": "What does an integration test examine?",
    "answer": "Whether multiple components work together.",
    "distractors": [
      "Whether one isolated function returns a particular value.",
      "Whether a complete user journey succeeds only in a live browser.",
      "Whether the deployment environment has the same network settings as development."
    ],
    "why": "An integration test examines how multiple components interact, rather than evaluating an isolated function alone."
  },
  {
    "form": 23,
    "pos": 37,
    "source": "A software release can be evaluated at several levels. A unit test may verify that a particular function returns the expected value, while an integration test examines whether several components work together. A browser test can investigate a more complete user journey, such as signing in, completing an activity and checking the saved result. Each level provides useful evidence, but no single test proves every feature works in all circumstances. Testing the published application is especially important because its network settings and deployment files may differ from those in development. A release report should distinguish completed checks from checks that remain unverified.",
    "ask": "Why test the published application?",
    "answer": "Its settings and deployment files may differ from development.",
    "distractors": [
      "Published applications necessarily contain identical files to development copies.",
      "Browser tests are meaningful only before any software is deployed.",
      "Network settings never influence whether a feature works."
    ],
    "why": "The deployed application may use different settings or files, so testing only the development copy can miss release-specific problems."
  },
  {
    "form": 23,
    "pos": 38,
    "source": "A software release can be evaluated at several levels. A unit test may verify that a particular function returns the expected value, while an integration test examines whether several components work together. A browser test can investigate a more complete user journey, such as signing in, completing an activity and checking the saved result. Each level provides useful evidence, but no single test proves every feature works in all circumstances. Testing the published application is especially important because its network settings and deployment files may differ from those in development. A release report should distinguish completed checks from checks that remain unverified.",
    "ask": "What should a release report distinguish?",
    "answer": "Completed checks and unverified checks.",
    "distractors": [
      "Tests that require different programming languages.",
      "Test results from development without mentioning deployment.",
      "Features with the greatest number of possible user actions."
    ],
    "why": "The lecturer explicitly calls for release reports to distinguish checks that have been completed from checks that remain unverified."
  },
  {
    "form": 23,
    "pos": 39,
    "source": "The purpose of a practice assessment is to help learners identify current abilities and plan further study. A well-designed assessment samples different skills and provides enough information to explain mistakes. For example, a learner may answer factual reading questions accurately but struggle with inference questions. Reporting only one overall total would conceal this difference. More detailed feedback can direct practice toward the weaker skill. However, the quality of this guidance depends on the quality of the questions and scoring rules. A large bank of poorly designed questions may offer less useful feedback than a smaller, carefully reviewed set.",
    "ask": "What is the central idea?",
    "answer": "Practice assessments should identify useful learning needs.",
    "distractors": [
      "The largest question bank always produces the most informative feedback.",
      "Practice assessments should report only one overall score.",
      "Learning needs can be inferred without considering the quality of questions."
    ],
    "why": "The talk argues that useful practice assessment samples skills and explains mistakes so learners can identify specific areas needing further study."
  },
  {
    "form": 23,
    "pos": 40,
    "source": "The purpose of a practice assessment is to help learners identify current abilities and plan further study. A well-designed assessment samples different skills and provides enough information to explain mistakes. For example, a learner may answer factual reading questions accurately but struggle with inference questions. Reporting only one overall total would conceal this difference. More detailed feedback can direct practice toward the weaker skill. However, the quality of this guidance depends on the quality of the questions and scoring rules. A large bank of poorly designed questions may offer less useful feedback than a smaller, carefully reviewed set.",
    "ask": "Why might an overall total conceal weaknesses?",
    "answer": "Performance can differ across question types.",
    "distractors": [
      "All question types necessarily measure the same skill.",
      "A total score provides a detailed explanation of every mistake.",
      "Learners with identical scores always have the same learning needs."
    ],
    "why": "A learner may perform well on factual reading questions while struggling with inference, a difference that one total can conceal."
  },
  {
    "form": 23,
    "pos": 41,
    "source": "The purpose of a practice assessment is to help learners identify current abilities and plan further study. A well-designed assessment samples different skills and provides enough information to explain mistakes. For example, a learner may answer factual reading questions accurately but struggle with inference questions. Reporting only one overall total would conceal this difference. More detailed feedback can direct practice toward the weaker skill. However, the quality of this guidance depends on the quality of the questions and scoring rules. A large bank of poorly designed questions may offer less useful feedback than a smaller, carefully reviewed set.",
    "ask": "What can detailed feedback help learners do?",
    "answer": "Target weaker skills.",
    "distractors": [
      "Ignore question types that were difficult during the assessment.",
      "Practise every skill equally regardless of the results.",
      "Replace further learning with a larger number of practice tests."
    ],
    "why": "Detailed results can reveal specific weaker skills and direct subsequent study toward them instead of relying solely on an overall total."
  },
  {
    "form": 23,
    "pos": 42,
    "source": "The purpose of a practice assessment is to help learners identify current abilities and plan further study. A well-designed assessment samples different skills and provides enough information to explain mistakes. For example, a learner may answer factual reading questions accurately but struggle with inference questions. Reporting only one overall total would conceal this difference. More detailed feedback can direct practice toward the weaker skill. However, the quality of this guidance depends on the quality of the questions and scoring rules. A large bank of poorly designed questions may offer less useful feedback than a smaller, carefully reviewed set.",
    "ask": "What affects the usefulness of the guidance?",
    "answer": "Question quality and scoring rules.",
    "distractors": [
      "Only the number of questions available for each examination.",
      "Only how long learners take to complete the assessment.",
      "Only how frequently learners view their overall results."
    ],
    "why": "Useful feedback depends on the quality of both questions and scoring rules, not merely on how large the bank is."
  },
  {
    "form": 23,
    "pos": 43,
    "source": "When people learn to communicate in an additional language, success involves more than the absence of errors. A response may contain accurate grammar but fail to answer the question fully. Conversely, a learner may express a relevant idea clearly despite a minor grammatical mistake. Assessment of open responses therefore often considers several dimensions, including relevance, development, organisation and language control. Learners can use these dimensions to guide self-review. For example, after recording an answer they can ask whether they stated a position, supported it with a reason and provided a specific detail. Such review encourages improvement in both meaning and accuracy.",
    "ask": "What is the central argument?",
    "answer": "Communication quality includes meaning and language accuracy.",
    "distractors": [
      "Communication should be assessed solely by counting grammatical mistakes.",
      "Relevant answers do not need organisation or development.",
      "Accurate grammar automatically ensures a complete response to any question."
    ],
    "why": "The talk explains that open responses require assessment of meaning and development as well as linguistic accuracy, because grammatical correctness alone is insufficient."
  },
  {
    "form": 23,
    "pos": 44,
    "source": "When people learn to communicate in an additional language, success involves more than the absence of errors. A response may contain accurate grammar but fail to answer the question fully. Conversely, a learner may express a relevant idea clearly despite a minor grammatical mistake. Assessment of open responses therefore often considers several dimensions, including relevance, development, organisation and language control. Learners can use these dimensions to guide self-review. For example, after recording an answer they can ask whether they stated a position, supported it with a reason and provided a specific detail. Such review encourages improvement in both meaning and accuracy.",
    "ask": "What problem can an accurate response still have?",
    "answer": "It may not answer the question fully.",
    "distractors": [
      "It necessarily contains more mistakes than a less accurate answer.",
      "It always provides too many supporting examples.",
      "It cannot communicate any relevant idea to the listener."
    ],
    "why": "An answer may use correct grammatical forms but fail to address the question completely, showing a weakness in task fulfilment."
  },
  {
    "form": 23,
    "pos": 45,
    "source": "When people learn to communicate in an additional language, success involves more than the absence of errors. A response may contain accurate grammar but fail to answer the question fully. Conversely, a learner may express a relevant idea clearly despite a minor grammatical mistake. Assessment of open responses therefore often considers several dimensions, including relevance, development, organisation and language control. Learners can use these dimensions to guide self-review. For example, after recording an answer they can ask whether they stated a position, supported it with a reason and provided a specific detail. Such review encourages improvement in both meaning and accuracy.",
    "ask": "What dimensions are mentioned?",
    "answer": "Relevance, development, organisation and language control.",
    "distractors": [
      "Length, speaking speed, number of pauses and response duration.",
      "Pronunciation alone, spelling, reading speed and number of words.",
      "Vocabulary frequency, sentence count, handwriting and presentation format."
    ],
    "why": "The lecturer identifies relevance, development, organisation and language control as dimensions for assessing open responses."
  },
  {
    "form": 23,
    "pos": 46,
    "source": "When people learn to communicate in an additional language, success involves more than the absence of errors. A response may contain accurate grammar but fail to answer the question fully. Conversely, a learner may express a relevant idea clearly despite a minor grammatical mistake. Assessment of open responses therefore often considers several dimensions, including relevance, development, organisation and language control. Learners can use these dimensions to guide self-review. For example, after recording an answer they can ask whether they stated a position, supported it with a reason and provided a specific detail. Such review encourages improvement in both meaning and accuracy.",
    "ask": "What can learners check after recording?",
    "answer": "Whether their answer includes a position, reason and specific detail.",
    "distractors": [
      "Whether they repeated the question without adding a personal response.",
      "Whether their answer has exactly the same words as a model.",
      "Whether they used every grammatical structure from their latest lesson."
    ],
    "why": "The proposed self-review checks whether the learner stated a position, supported it with a reason and included a specific detail."
  }
];
for(const card of reviewedAcademicTalksPackage26){const old=listeningPracticeForms[card.form][card.pos];if(old.source!==card.source||old.ask!==card.ask||old.answer!==card.answer||old.type!=="Listen to an Academic Talk")throw Error("Package 26 source mismatch");const distractors=card.distractors.slice();const options=old.options.map(option=>option===old.answer?option:distractors.shift());listeningPracticeForms[card.form][card.pos]={...old,options,why:card.why};}
