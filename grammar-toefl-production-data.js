/* Original guided productive practice, not ETS material. */
(function(root){const records={
  "A1-01": {
    "scene": "library orientation",
    "recipient": "library assistant",
    "goals": [
      "introduce yourself",
      "describe your study partner's activity",
      "say where you study"
    ],
    "question": "Should students study at home or in the library?",
    "peerA": "The library has useful books.",
    "peerB": "Home is quiet.",
    "interview": "Where do you study, and what do you do there?",
    "focus": "Use subject + verb (+ object) in neutral word order.",
    "emailModel": "Dear librarian,\n\nI am Alex. I study English with Ben. Ben reads books. We work at home on Fridays.\n\nThank you,\nAlex",
    "discussionModel": "I prefer the library. I read books there and my friend helps me. At home I watch videos.",
    "interviewModel": "I study at the library. I read English books and write notes."
  },
  "A1-02": {
    "scene": "new student group",
    "recipient": "club leader",
    "goals": [
      "introduce yourself",
      "describe your friend",
      "say when you are free"
    ],
    "question": "Is meeting classmates before class useful?",
    "peerA": "New classmates are helpful.",
    "peerB": "The first day is enough.",
    "interview": "Who are you and who is your study partner?",
    "focus": "Use am/is/are with subject pronouns.",
    "emailModel": "Dear club leader,\n\nI am Alex. My friend is Mia. We are free on Friday.\n\nBest wishes,\nAlex",
    "discussionModel": "I think it is useful. I am new, and my classmates are new too. We are more comfortable together.",
    "interviewModel": "I am a college student. My study partner is my friend. We are both interested in English."
  },
  "A1-03": {
    "scene": "room availability",
    "recipient": "receptionist",
    "goals": [
      "report a closed room",
      "ask where another room is",
      "ask whether it is free"
    ],
    "question": "Should study rooms be open in the evening?",
    "peerA": "Students are busy during the day.",
    "peerB": "Staff are not available at night.",
    "interview": "Is your study room quiet? Describe it.",
    "focus": "Use be negatives, questions and short answers.",
    "emailModel": "Dear receptionist,\n\nThe upstairs room is not open. Where is the other room? Is it free at six?\n\nThank you,\nAlex",
    "discussionModel": "Evening rooms are useful. Many students are not free in the morning. Is the library open at night? That is important.",
    "interviewModel": "My room is small. It is not noisy. Is it comfortable? Yes, it is."
  },
  "A1-04": {
    "scene": "class supplies",
    "recipient": "class representative",
    "goals": [
      "request a notebook and an eraser",
      "describe the supplies you have",
      "offer a pen"
    ],
    "question": "Should colleges provide basic supplies?",
    "peerA": "Some students need notebooks.",
    "peerB": "Students can buy their own pens.",
    "interview": "What objects do you carry to class?",
    "focus": "Use a/an and regular or irregular plurals.",
    "emailModel": "Hi Jo,\n\nI need a notebook and an eraser. I have two pencils and three pens. You can use a pen.\n\nThanks,\nAlex",
    "discussionModel": "Colleges should provide notebooks and pens. A notebook is useful every day. Students can buy other things.",
    "interviewModel": "I carry a laptop, an umbrella and two notebooks. I also have some pencils."
  },
  "A1-05": {
    "scene": "study timetable",
    "recipient": "tutor",
    "goals": [
      "describe your routine",
      "explain your friend's routine",
      "suggest a regular meeting time"
    ],
    "question": "Do daily routines help students learn?",
    "peerA": "Regular study helps memory.",
    "peerB": "Flexible study is easier.",
    "interview": "Describe your usual study routine.",
    "focus": "Use Present Simple and third-person -s.",
    "emailModel": "Dear tutor,\n\nI study every morning. My friend works in the afternoon. We meet at five on Mondays.\n\nBest wishes,\nAlex",
    "discussionModel": "Routines help. I study every evening. My friend studies in the morning because she works at night.",
    "interviewModel": "I read English every day. My partner studies with me on weekends. We practise at home."
  },
  "A1-06": {
    "scene": "class timetable",
    "recipient": "course secretary",
    "goals": [
      "say when you do not attend",
      "ask whether class meets on Friday",
      "ask when it starts"
    ],
    "question": "Should lessons take place on Fridays?",
    "peerA": "Friday classes help students revise.",
    "peerB": "Some students do not have time.",
    "interview": "What do you do after class, and what do you not do?",
    "focus": "Use do/does and don't/doesn't with base verbs.",
    "emailModel": "Dear secretary,\n\nI don't attend on Thursdays. Does the class meet on Friday? What time does it start?\n\nThank you,\nAlex",
    "discussionModel": "I do not like Friday classes. My friend doesn't work on Fridays, but I do. I prefer Monday.",
    "interviewModel": "I study after class. I don't play games until I finish. My friend doesn't study at night."
  },
  "A1-07": {
    "scene": "missing equipment",
    "recipient": "lab partner",
    "goals": [
      "say what you have",
      "ask if your partner has a charger",
      "say what is missing"
    ],
    "question": "Should students share equipment?",
    "peerA": "Sharing saves money.",
    "peerB": "Everyone needs their own equipment.",
    "interview": "What study equipment have you got?",
    "focus": "Use have/has or have got without mixing question patterns.",
    "emailModel": "Hi Jo,\n\nI've got a laptop, but I haven't got a charger. Have you got one? I have a spare pen for you.\n\nThanks,\nAlex",
    "discussionModel": "Sharing is useful. I have a laptop but my friend hasn't got one. We can work together.",
    "interviewModel": "I've got a laptop and headphones. My friend has a tablet."
  },
  "A1-08": {
    "scene": "study facilities",
    "recipient": "campus manager",
    "goals": [
      "describe available rooms",
      "report missing equipment",
      "ask about another facility"
    ],
    "question": "What should a good study room contain?",
    "peerA": "There should be many seats.",
    "peerB": "There should be a quiet area.",
    "interview": "What is there in your classroom?",
    "focus": "Use there is/are and questions about existence.",
    "emailModel": "Dear manager,\n\nThere are two study rooms, but there isn't a printer. Is there a computer room nearby?\n\nThank you,\nAlex",
    "discussionModel": "There should be tables and chairs. There is a quiet room in my college. Every college needs one.",
    "interviewModel": "There are twelve desks and a board. There is a computer. There aren't any sofas."
  },
  "A1-09": {
    "scene": "lost property",
    "recipient": "classmate",
    "goals": [
      "identify your bag",
      "describe your classmate's belongings",
      "ask whose notebook you found"
    ],
    "question": "Should classrooms have a lost-property box?",
    "peerA": "Students often lose things.",
    "peerB": "They should look after their things.",
    "interview": "Describe two possessions and say who owns them.",
    "focus": "Use demonstratives and possessive forms.",
    "emailModel": "Hi Mia,\n\nThis red bag is mine. Those blue pens are yours. Whose notebook is this?\n\nThanks,\nAlex",
    "discussionModel": "A lost-property box helps. Students can find their things. This is my friend's bag, but that notebook is mine.",
    "interviewModel": "This is my laptop. That tablet is my sister's. These headphones are hers."
  },
  "A1-10": {
    "scene": "group picnic",
    "recipient": "organiser",
    "goals": [
      "say which food you have",
      "ask for missing food",
      "ask about a drink quantity"
    ],
    "question": "Should students bring their own snacks?",
    "peerA": "Everyone can choose their food.",
    "peerB": "Sharing snacks is cheaper.",
    "interview": "What food do you buy for studying?",
    "focus": "Use countable and uncountable nouns, some/any, much/many.",
    "emailModel": "Hi Jo,\n\nWe have some bread and a few apples. We don't have any milk. How much juice do we need?\n\nThanks,\nAlex",
    "discussionModel": "I prefer my own snacks. I take some fruit and a bottle of water. We do not need much food.",
    "interviewModel": "I buy a few apples and some bread. I don't buy much sugar."
  },
  "A1-11": {
    "scene": "study space review",
    "recipient": "study centre manager",
    "goals": [
      "describe two features",
      "explain how staff help",
      "suggest a change"
    ],
    "question": "Which matters more, comfortable rooms or helpful staff?",
    "peerA": "Quiet rooms help people focus.",
    "peerB": "Staff can explain things clearly.",
    "interview": "Describe a good teacher and how they teach.",
    "focus": "Use adjectives with nouns/linking verbs and manner adverbs with actions.",
    "emailModel": "Dear manager,\n\nThe room is quiet and comfortable. The staff explain things clearly. Please add a comfortable chair.\n\nThank you,\nAlex",
    "discussionModel": "Helpful staff are important. A good tutor speaks slowly and explains clearly. A quiet room also helps.",
    "interviewModel": "My teacher is patient. She speaks clearly and listens carefully."
  },
  "A1-12": {
    "scene": "study habits",
    "recipient": "tutor",
    "goals": [
      "describe usual study frequency",
      "say what you rarely do",
      "ask how often sessions occur"
    ],
    "question": "Is it better to study daily or twice a week?",
    "peerA": "Daily practice builds habits.",
    "peerB": "Longer sessions are easier to plan.",
    "interview": "How often do you practise English?",
    "focus": "Place frequency adverbs naturally; include an exact frequency phrase.",
    "emailModel": "Dear tutor,\n\nI usually study after dinner. I rarely study on Sundays. How often do we meet?\n\nThank you,\nAlex",
    "discussionModel": "I prefer daily study. I always read a short text. I sometimes study with my friend.",
    "interviewModel": "I usually practise every day. I often listen to recordings. I meet my tutor once a week."
  },
  "A1-13": {
    "scene": "live project",
    "recipient": "project leader",
    "goals": [
      "report what you are doing now",
      "describe a teammate's action",
      "ask what the leader is doing"
    ],
    "question": "Is live group work useful?",
    "peerA": "Students are sharing ideas.",
    "peerB": "Some students are waiting for help.",
    "interview": "What are you and people around you doing right now?",
    "focus": "Use am/is/are + -ing for current actions.",
    "emailModel": "Hi Jo,\n\nI am writing the report. Mia is checking the numbers. Are you preparing the slides?\n\nThanks,\nAlex",
    "discussionModel": "Live group work is helpful. We are learning from each other. My group is working on a poster now.",
    "interviewModel": "I am studying English. My friend is reading a book. We are working at home."
  },
  "A1-14": {
    "scene": "temporary timetable",
    "recipient": "tutor",
    "goals": [
      "describe your usual routine",
      "explain this week's change",
      "ask about the next lesson"
    ],
    "question": "Should students change their study place sometimes?",
    "peerA": "A new place can be interesting.",
    "peerB": "A regular place is easier.",
    "interview": "How is your routine different today?",
    "focus": "Contrast Present Simple with Present Continuous.",
    "emailModel": "Dear tutor,\n\nI usually study at home, but this week I am studying at college. I am using the library today. When do we meet?\n\nBest wishes,\nAlex",
    "discussionModel": "A change is useful. I usually work at home, but today I am trying the library. It is quiet.",
    "interviewModel": "I normally walk to college. Today I am taking the bus. My friend is joining me."
  },
  "A1-15": {
    "scene": "lab access",
    "recipient": "lab supervisor",
    "goals": [
      "describe your ability",
      "ask permission to use a machine",
      "explain a limitation"
    ],
    "question": "Should students use laboratories alone?",
    "peerA": "They can practise more.",
    "peerB": "They need supervision.",
    "interview": "What can you do well, and what would you like to learn?",
    "focus": "Use can/can't + base verb and a polite request.",
    "emailModel": "Dear supervisor,\n\nI can use the computer, but I can't use the new printer. Can I try it with your help?\n\nThank you,\nAlex",
    "discussionModel": "Students can use simple tools alone. They must ask for help with difficult equipment.",
    "interviewModel": "I can write simple programs. I can't repair a computer yet. I would like to learn."
  },
  "A1-16": {
    "scene": "workshop setup",
    "recipient": "project group",
    "goals": [
      "give two instructions",
      "give a warning",
      "suggest a shared action"
    ],
    "question": "Are clear classroom instructions important?",
    "peerA": "They save time.",
    "peerB": "Too many rules are annoying.",
    "interview": "How would you help a new student use a study room?",
    "focus": "Use imperatives, don't and let's.",
    "emailModel": "Hi team,\n\nBring your notes. Put your bags on the chairs. Don't move the equipment. Let's check the files together before class.\n\nThanks,\nAlex",
    "discussionModel": "Clear instructions help. Put your bag here and don't block the door. Let's keep the room tidy.",
    "interviewModel": "Open the door and turn on the computer. Don't forget your password."
  },
  "A1-17": {
    "scene": "missed class",
    "recipient": "teacher",
    "goals": [
      "explain why you were absent",
      "describe what you did instead",
      "offer two ways to catch up"
    ],
    "question": "Should students study online when absent?",
    "peerA": "Online work is convenient.",
    "peerB": "Classroom help is important.",
    "interview": "Why do you enjoy a subject, and what do you do when it is difficult?",
    "focus": "Use because for reasons, so for results, but/or/and appropriately.",
    "emailModel": "Dear teacher,\n\nI missed class because I was ill, so I studied at home. I can send my work today or bring it tomorrow.\n\nThank you,\nAlex",
    "discussionModel": "Online work is useful because students can stay at home. But teachers can help more in class.",
    "interviewModel": "I enjoy English because it is useful. Some words are difficult, so I write them down."
  },
  "A1-18": {
    "scene": "meeting directions",
    "recipient": "new classmate",
    "goals": [
      "say when the meeting is",
      "describe its location",
      "give directions from the entrance"
    ],
    "question": "Should campuses have more signs?",
    "peerA": "Signs help new students.",
    "peerB": "Phone maps are enough.",
    "interview": "Where and when do you meet friends?",
    "focus": "Use at/on/in for time and location; to for movement.",
    "emailModel": "Hi Mia,\n\nWe meet at ten on Tuesday in the main hall. Go to the entrance and turn left. The hall is next to the office.\n\nSee you,\nAlex",
    "discussionModel": "Signs are helpful. New students can find the library on the first floor. A map is also useful.",
    "interviewModel": "I meet my friends at five on Friday. We go to a cafe near college."
  },
  "A1-19": {
    "scene": "past campus trip",
    "recipient": "tutor",
    "goals": [
      "describe yesterday's visit",
      "report a problem",
      "ask about photos"
    ],
    "question": "Should colleges organise more visits?",
    "peerA": "Visits make lessons interesting.",
    "peerB": "They take study time.",
    "interview": "Tell me about a place you visited last week.",
    "focus": "Use Past Simple, including regular and irregular forms.",
    "emailModel": "Dear tutor,\n\nYesterday we visited the museum. I lost my ticket, but the guide helped me. Did the class receive the photos?\n\nThank you,\nAlex",
    "discussionModel": "I liked our last visit. We saw interesting machines and asked questions. Visits help students learn.",
    "interviewModel": "Last week I went to the library. I found a useful book and studied there."
  },
  "A2-01": {
    "scene": "missed assignment",
    "recipient": "instructor",
    "goals": [
      "explain what happened",
      "describe your solution",
      "ask about the deadline"
    ],
    "question": "Should students have a second chance after missing a deadline?",
    "peerA": "Problems sometimes happen.",
    "peerB": "Deadlines should be fair to everyone.",
    "interview": "Tell me about a problem you solved last week.",
    "focus": "Use past forms, did + base verb and a clear sequence.",
    "emailModel": "Dear instructor,\n\nMy laptop stopped working last night. I borrowed a friend's computer and finished the file. Did the deadline change? Could I send it today?\n\nBest regards,\nAlex",
    "discussionModel": "Students deserve a second chance when there is a real problem. Last month I missed a class because the bus broke down. I explained the situation and completed the work later.",
    "interviewModel": "Last week I lost a file. I looked for a backup and found it on my phone. I saved a new copy."
  },
  "A2-02": {
    "scene": "interrupted online lesson",
    "recipient": "tutor",
    "goals": [
      "describe what you were doing",
      "describe classmates' activity",
      "ask for a recording"
    ],
    "question": "Should online classes always be recorded?",
    "peerA": "Students can review missed information.",
    "peerB": "Recordings may reduce participation.",
    "interview": "What were you doing yesterday at six?",
    "focus": "Use was/were + -ing for processes at a past time.",
    "emailModel": "Dear tutor,\n\nAt six yesterday I was attending your lesson, but my connection failed. My classmates were working on the exercise. Could you send the recording?\n\nThank you,\nAlex",
    "discussionModel": "Recordings help students. Yesterday I was taking notes while the tutor was explaining a difficult idea. I could review it later if a recording was available.",
    "interviewModel": "At six I was cooking dinner while my friend was doing homework. Later we studied together."
  },
  "A2-03": {
    "scene": "project interruption",
    "recipient": "project supervisor",
    "goals": [
      "describe the ongoing activity",
      "report the interruption",
      "explain the result"
    ],
    "question": "Should groups keep backup copies?",
    "peerA": "Backups protect files.",
    "peerB": "Saving many copies takes time.",
    "interview": "Describe an unexpected event that interrupted an activity.",
    "focus": "Use Past Continuous for background and Past Simple for the event.",
    "emailModel": "Dear supervisor,\n\nWe were editing the report when the electricity went out. While I was restarting the computer, Jo found a backup. We finished the work later.\n\nBest regards,\nAlex",
    "discussionModel": "Backups are important. We were working on a report when our computer stopped. Luckily, we had saved a copy, so we continued on another device.",
    "interviewModel": "I was walking to class when it started raining. I stopped at a shop and bought an umbrella."
  },
  "A2-04": {
    "scene": "future club event",
    "recipient": "club organiser",
    "goals": [
      "state an arrangement",
      "describe your intention",
      "offer help"
    ],
    "question": "Should clubs plan activities far in advance?",
    "peerA": "Plans help busy students.",
    "peerB": "Flexible dates are easier for groups.",
    "interview": "What are your plans for next weekend?",
    "focus": "Distinguish scheduled events, going to, Present Continuous and will.",
    "emailModel": "Dear organiser,\n\nWe are meeting on Saturday at ten. I am going to bring materials. If you need help, I'll set up the room.\n\nBest regards,\nAlex",
    "discussionModel": "Planning helps me. Our club meets on Fridays. We are visiting a museum next week, and I am going to book the tickets today.",
    "interviewModel": "I'm meeting a friend on Saturday. We're going to study together. If we finish early, I'll help with dinner."
  },
  "A2-05": {
    "scene": "research update",
    "recipient": "project tutor",
    "goals": [
      "say what you have finished",
      "say what you have not done yet",
      "ask about experience"
    ],
    "question": "Should students record completed work?",
    "peerA": "It helps show progress.",
    "peerB": "It takes extra time.",
    "interview": "What have you learned recently, and what haven't you tried yet?",
    "focus": "Use have/has + V3, just/already/yet/ever.",
    "emailModel": "Dear tutor,\n\nI have already completed the introduction and have just checked the references. I haven't finished the conclusion yet. Have you ever used this research tool?\n\nBest regards,\nAlex",
    "discussionModel": "A progress record helps. I have already finished two tasks this week, but I haven't started the third yet. A checklist makes this clear.",
    "interviewModel": "I have learned some new words. I have already practised listening, but I haven't tried a full interview yet."
  },
  "A2-06": {
    "scene": "application status",
    "recipient": "admissions assistant",
    "goals": [
      "describe current status",
      "give a past date",
      "ask about confirmation"
    ],
    "question": "Is it better to submit applications early?",
    "peerA": "Early submission reduces stress.",
    "peerB": "Waiting allows preparation.",
    "interview": "Tell me something you have achieved and when you did it.",
    "focus": "Contrast Present Perfect with Past Simple for dated events.",
    "emailModel": "Dear assistant,\n\nI have submitted my application. I sent the supporting documents last Tuesday. I haven't received confirmation yet. Could you check whether everything has arrived?\n\nBest regards,\nAlex",
    "discussionModel": "Early submission is helpful. I have completed my application, and I sent it yesterday. Last year I waited too long and felt stressed.",
    "interviewModel": "I have completed an English course. I finished it in October. I have started a new course since then."
  },
  "A2-07": {
    "scene": "lab rules",
    "recipient": "laboratory manager",
    "goals": [
      "ask permission",
      "clarify a compulsory action",
      "ask about an optional action"
    ],
    "question": "Should attendance be compulsory?",
    "peerA": "It builds regular habits.",
    "peerB": "Some students need flexibility.",
    "interview": "What rules should students follow in a laboratory?",
    "focus": "Distinguish can/may, must, should and don't have to.",
    "emailModel": "Dear manager,\n\nMay I use the lab after class? Do I have to book a computer? We must wear badges, but do we have to print the booking?\n\nThank you,\nAlex",
    "discussionModel": "Attendance should be regular, but students may have important reasons to miss a class. They must complete assignments even if they cannot attend.",
    "interviewModel": "Students must follow safety rules. They should ask for help. They don't have to bring their own equipment."
  },
  "A2-08": {
    "scene": "choosing a laptop",
    "recipient": "project partner",
    "goals": [
      "compare price and weight",
      "explain which is better for travel",
      "suggest a choice"
    ],
    "question": "Should students choose cheaper or faster computers?",
    "peerA": "Cheap computers are affordable.",
    "peerB": "Faster computers save time.",
    "interview": "Compare two places where you like to study.",
    "focus": "Use comparatives, than, as...as and degree modifiers.",
    "emailModel": "Hi Jo,\n\nLaptop A is lighter than B and a little cheaper. B is much faster, but A is as useful for our basic tasks. Let's choose A for travel.\n\nThanks,\nAlex",
    "discussionModel": "A cheaper computer is often better for a limited budget. However, a faster machine can be more useful for demanding projects. The choice depends on the work.",
    "interviewModel": "The library is quieter than the cafe. It is farther from home, but much better for reading."
  },
  "A2-09": {
    "scene": "choosing a course",
    "recipient": "academic adviser",
    "goals": [
      "compare three courses",
      "explain your best option",
      "ask for advice"
    ],
    "question": "What is the most important feature of a course?",
    "peerA": "Cost matters most.",
    "peerB": "Teaching quality matters most.",
    "interview": "Describe the best place you have studied in.",
    "focus": "Use superlatives and make the comparison group clear.",
    "emailModel": "Dear adviser,\n\nCourse A is the cheapest of the three, but B has the most useful timetable. C is the most expensive. B is the best choice for me. Do you agree?\n\nBest regards,\nAlex",
    "discussionModel": "Teaching quality is the most important feature. The cheapest course is not always the best. A helpful tutor makes a difficult course easier.",
    "interviewModel": "The city library is the quietest place I have studied in. It has the best lighting and the most comfortable chairs."
  },
  "A2-10": {
    "scene": "project supplies",
    "recipient": "group leader",
    "goals": [
      "describe what each member has",
      "explain shortages",
      "request supplies"
    ],
    "question": "Should groups share all their resources?",
    "peerA": "Sharing saves money.",
    "peerB": "Individual supplies prevent delays.",
    "interview": "How do you organise materials for a group task?",
    "focus": "Use quantifiers with count/mass nouns and all/each/every/both.",
    "emailModel": "Hi Jo,\n\nEach student has a notebook, and both teams have a few pens. We have little paper left, but plenty of time. Could you bring more paper?\n\nThanks,\nAlex",
    "discussionModel": "Sharing is useful if everyone has enough. Each member should have basic supplies, but the group can share expensive equipment. That saves money.",
    "interviewModel": "Each person brings a notebook. We share some tools, but we need enough paper for everybody."
  },
  "A2-11": {
    "scene": "workshop feedback",
    "recipient": "organiser",
    "goals": [
      "describe how the instructor explained things",
      "describe the sequence",
      "suggest an improvement"
    ],
    "question": "Should lectures be shorter and more interactive?",
    "peerA": "Short lectures are easier to follow.",
    "peerB": "Detailed lectures explain more.",
    "interview": "How do you prepare for a difficult lesson?",
    "focus": "Use manner, frequency, degree and sequence adverbs.",
    "emailModel": "Dear organiser,\n\nThe instructor explained the task clearly. First, we read the instructions; then, we worked in pairs. The room was quite noisy, so please choose a quieter room next time.\n\nThank you,\nAlex",
    "discussionModel": "Short lectures can help because students sometimes lose attention. However, a teacher should explain difficult ideas carefully. Finally, students need time to ask questions.",
    "interviewModel": "First, I read my notes carefully. Then I usually watch a short video. I practise slowly until I understand."
  },
  "A2-12": {
    "scene": "joining a study club",
    "recipient": "club leader",
    "goals": [
      "describe activities you enjoy",
      "explain what you hope to learn",
      "request a partner"
    ],
    "question": "Should students choose activities they enjoy or ones they need?",
    "peerA": "Enjoyment improves motivation.",
    "peerB": "Useful skills may be difficult.",
    "interview": "What do you enjoy learning, and what do you hope to learn?",
    "focus": "Use enjoy/avoid + -ing, decide/hope + to, and want + object + to.",
    "emailModel": "Dear club leader,\n\nI enjoy reading English texts, but I hope to improve my speaking. I would like to join the Thursday group. I want a partner to practise with me. Could you match us?\n\nBest regards,\nAlex",
    "discussionModel": "Students should enjoy learning, but they also need to develop difficult skills. I enjoy reading, and I have decided to practise speaking more often.",
    "interviewModel": "I enjoy learning words. I hope to speak English confidently. I avoid translating every sentence."
  },
  "A2-13": {
    "scene": "campus information",
    "recipient": "information desk",
    "goals": [
      "ask where the office is",
      "ask when it closes",
      "request a map"
    ],
    "question": "Should universities provide information through a website or help desk?",
    "peerA": "A website is available anytime.",
    "peerB": "A help desk answers individual questions.",
    "interview": "What would you ask at a new college?",
    "focus": "Use embedded questions with statement word order.",
    "emailModel": "Dear information desk,\n\nCould you tell me where the student office is? Do you know what time it closes? I would also appreciate a campus map.\n\nThank you,\nAlex",
    "discussionModel": "A website is convenient, but I prefer a help desk when I need specific information. I can ask where a building is or how I can register.",
    "interviewModel": "I would ask where the library is and what time lessons start. I would also ask if students can use the computer room."
  },
  "A2-14": {
    "scene": "finding a study partner",
    "recipient": "club coordinator",
    "goals": [
      "describe the partner you need",
      "describe your materials",
      "ask about matching"
    ],
    "question": "Should students work with partners who have similar skills?",
    "peerA": "Similar skills make tasks easier.",
    "peerB": "Different skills help partners learn.",
    "interview": "Describe a person who helps you study.",
    "focus": "Use defining relative clauses with who/which/that.",
    "emailModel": "Dear coordinator,\n\nI need a partner who enjoys speaking practice. I use an app that records answers. Could you match me with someone who is free on weekends?\n\nBest regards,\nAlex",
    "discussionModel": "Partners who have different skills can help each other. A student who reads well can help someone who is good at speaking. A shared goal is important.",
    "interviewModel": "I study with a friend who is patient. She uses a method that helps me remember words."
  },
  "A2-15": {
    "scene": "weather contingency",
    "recipient": "event organiser",
    "goals": [
      "state the plan if it rains",
      "state the plan if the room is full",
      "ask about a backup"
    ],
    "question": "Should outdoor events always have backup plans?",
    "peerA": "Weather can change.",
    "peerB": "Indoor alternatives can cost money.",
    "interview": "What will you do if your study plans change tomorrow?",
    "focus": "Use zero and first conditional and present after if.",
    "emailModel": "Dear organiser,\n\nIf it rains, we will move the event indoors. If the main room is full, we will use the small hall. Could you confirm the backup booking?\n\nThanks,\nAlex",
    "discussionModel": "Backup plans are useful. If the weather changes, students will still be able to join. If people get wet, they usually leave early.",
    "interviewModel": "If my library is closed, I will study at home. If I have a difficult question, I will message my tutor."
  },
  "A2-16": {
    "scene": "project schedule",
    "recipient": "group leader",
    "goals": [
      "state when you will send a file",
      "explain why you leave early",
      "ask for a reminder"
    ],
    "question": "Should students finish group tasks before deadlines?",
    "peerA": "Early completion leaves time to check.",
    "peerB": "Extra time may improve ideas.",
    "interview": "How do you plan tasks before an exam?",
    "focus": "Use time clauses with present for future and purpose clauses.",
    "emailModel": "Hi Jo,\n\nI will send the file as soon as I finish checking it. I am leaving early so that I can catch the bus. Please remind me before the meeting starts.\n\nThanks,\nAlex",
    "discussionModel": "Finishing early is useful because we can correct errors before the deadline. When the first draft is ready, the group can discuss it so that everyone understands.",
    "interviewModel": "I make a plan before I start. I will revise until I understand. I study early so that I have time to rest."
  },
  "A2-17": {
    "scene": "course interests",
    "recipient": "academic adviser",
    "goals": [
      "describe your interests",
      "explain your strengths",
      "ask about applying"
    ],
    "question": "Should students choose courses based on interests or strengths?",
    "peerA": "Interest gives motivation.",
    "peerB": "Strengths make success more likely.",
    "interview": "What are you interested in, and what are you good at?",
    "focus": "Use adjective and verb dependent prepositions.",
    "emailModel": "Dear adviser,\n\nI am interested in technology and good at maths. I would like to apply for an engineering course. Could you tell me how to prepare?\n\nThank you,\nAlex",
    "discussionModel": "Interests matter because students should enjoy their subject. However, being good at a related skill helps. Students can work on skills they are not confident about.",
    "interviewModel": "I am interested in design and good at organising information. I am working on my English."
  },
  "A2-18": {
    "scene": "assignment handover",
    "recipient": "classmate",
    "goals": [
      "explain how to look up a word",
      "ask them to hand in a file",
      "report a problem with equipment"
    ],
    "question": "Should students learn phrasal verbs in context?",
    "peerA": "Context helps memory.",
    "peerB": "Word lists are faster to review.",
    "interview": "Describe how you organise and submit assignments.",
    "focus": "Use phrasal verbs with correct particle position, especially pronouns.",
    "emailModel": "Hi Mia,\n\nPlease look the unfamiliar word up before class. Could you hand in my file if I am late? The printer has broken down, so I need another one.\n\nThanks,\nAlex",
    "discussionModel": "Context helps. When I come across a new phrase, I look it up and write down an example. Lists are useful, but examples show how to use phrases.",
    "interviewModel": "I write down my tasks and look up unfamiliar terms. When I finish an assignment, I check it and hand it in."
  },
  "B1-01": {
    "scene": "ongoing research",
    "recipient": "project supervisor",
    "goals": [
      "describe how long you have been collecting data",
      "explain a continuing problem",
      "request a meeting"
    ],
    "question": "Should students track the time they spend practising?",
    "peerA": "Time records reveal habits.",
    "peerB": "Results matter more than time.",
    "interview": "What have you been working on lately, and for how long?",
    "focus": "Use Present Perfect Continuous for continuing/recent activity and Perfect Simple for completed results.",
    "emailModel": "Dear supervisor,\n\nI have been collecting survey responses for two weeks. I have received 24 replies, but I have been having trouble reaching evening students. Could we discuss recruitment on Monday?\n\nBest regards,\nAlex",
    "discussionModel": "I think time records are useful when combined with results. I have been practising English for months, but tracking completed exercises helps me see whether the time is productive. I would record both activity and progress.",
    "interviewModel": "I've been preparing for a language exam since September. I've been studying most evenings and have completed several practice sets. I still need to improve speaking."
  },
  "B1-02": {
    "scene": "missing documents",
    "recipient": "department administrator",
    "goals": [
      "explain what happened before a deadline",
      "describe the later discovery",
      "request access to the backup"
    ],
    "question": "Should students keep earlier versions of their assignments?",
    "peerA": "Versions help recover mistakes.",
    "peerB": "Too many files cause confusion.",
    "interview": "Describe a situation in which something had happened before you arrived.",
    "focus": "Use Past Perfect to show an earlier past event; Past Simple for the later event.",
    "emailModel": "Dear administrator,\n\nWhen I arrived at the office, someone had already removed my folder. I later found the cover sheet, but the original had disappeared. Could you help me access a backup?\n\nBest regards,\nAlex",
    "discussionModel": "Earlier versions are helpful. Last semester I discovered that I had accidentally removed a useful paragraph before submitting my essay. Because I had saved a previous draft, I could restore it quickly.",
    "interviewModel": "When I reached the station, the train had already left. I had checked the wrong timetable. I called my friend and took the next train."
  },
  "B1-03": {
    "scene": "delayed project",
    "recipient": "project tutor",
    "goals": [
      "describe work in progress before a problem",
      "explain the effect",
      "propose a revised deadline"
    ],
    "question": "Should project schedules include time for unexpected delays?",
    "peerA": "Extra time reduces stress.",
    "peerB": "Short deadlines encourage focus.",
    "interview": "Tell me about a time you felt tired after working for a long time.",
    "focus": "Use Past Perfect Continuous for earlier duration, contrasting with completed events.",
    "emailModel": "Dear tutor,\n\nWe had been testing the device for three hours when the sensor stopped working. The team was tired, and we had not completed the final measurement. Could we submit the results on Tuesday instead?\n\nBest regards,\nAlex",
    "discussionModel": "Buffer time is useful. In one project, we had been collecting data all morning when our equipment failed. A flexible schedule let us finish the test without rushing. Short deadlines can encourage focus, but unexpected problems need to be considered.",
    "interviewModel": "I had been carrying boxes for two hours before the workshop opened. By lunchtime I was exhausted. I took a break and then returned to help."
  },
  "B1-04": {
    "scene": "changed workshop arrangements",
    "recipient": "event coordinator",
    "goals": [
      "report an earlier plan",
      "describe a future arrangement",
      "say what will be happening at a specific time"
    ],
    "question": "Should organisers announce schedules before all details are confirmed?",
    "peerA": "Early notices help planning.",
    "peerB": "Incorrect information can confuse people.",
    "interview": "Describe an event you planned in the past and what you will be doing next week.",
    "focus": "Use would/was going to for future in the past and future continuous for an ongoing future activity.",
    "emailModel": "Dear coordinator,\n\nWe were going to hold the workshop outdoors, and I told students it would start at ten. Next Saturday, we will be using the main hall instead. At nine I will be preparing the equipment. Please confirm the new notice.\n\nBest regards,\nAlex",
    "discussionModel": "Early information is useful if it is labelled provisional. A club once announced that an event would take place outside, but the weather changed. This time, organisers can explain that they will be using an indoor room if necessary.",
    "interviewModel": "I was going to visit a museum last weekend, but the bus was cancelled. Next Saturday I'll be studying in the library in the morning."
  },
  "B1-05": {
    "scene": "limited study resources",
    "recipient": "academic adviser",
    "goals": [
      "explain a current limitation",
      "suggest what you would do under different circumstances",
      "request advice"
    ],
    "question": "Would smaller classes improve learning?",
    "peerA": "Teachers could give more individual help.",
    "peerB": "Smaller classes would cost more.",
    "interview": "If you could change one thing about your college, what would you change?",
    "focus": "Use second conditional with a hypothetical present/future situation.",
    "emailModel": "Dear adviser,\n\nI currently share a computer with two classmates. If the lab had more computers, we would finish our assignments sooner. If I could reserve a separate session, I would work more effectively. Could you advise me?\n\nBest regards,\nAlex",
    "discussionModel": "If classes were smaller, teachers would have more time for questions. However, a college would need additional staff. I would begin with smaller groups for difficult practical tasks rather than every subject.",
    "interviewModel": "If I could change one thing, I would extend library hours. Students who work during the day would have a quiet place to study in the evening."
  },
  "B1-06": {
    "scene": "missed opportunity",
    "recipient": "programme coordinator",
    "goals": [
      "explain a missed deadline",
      "describe what would have happened with better preparation",
      "request another opportunity"
    ],
    "question": "Can mistakes be more valuable than success?",
    "peerA": "Mistakes teach students to plan.",
    "peerB": "Successful experience builds confidence.",
    "interview": "Describe a missed opportunity and what you would have done differently.",
    "focus": "Use third conditional for unreal past conditions and results.",
    "emailModel": "Dear coordinator,\n\nI missed the application deadline because I misunderstood the date. If I had checked the notice earlier, I would have submitted the form on time. Is there a waiting list for the next workshop?\n\nThank you,\nAlex",
    "discussionModel": "Mistakes can teach useful lessons. If I had checked my project instructions earlier, I would have avoided a late submission. I now read deadlines carefully, so the experience improved my planning.",
    "interviewModel": "I missed an early train. If I had left home ten minutes earlier, I would have caught it. I now check the route the night before."
  },
  "B1-07": {
    "scene": "processed applications",
    "recipient": "admissions assistant",
    "goals": [
      "describe how documents are processed",
      "ask whether yours have been checked",
      "request notification"
    ],
    "question": "Should colleges automate routine administrative tasks?",
    "peerA": "Automation saves staff time.",
    "peerB": "Personal checks prevent mistakes.",
    "interview": "Describe how an application or assignment is processed.",
    "focus": "Use be + past participle in different tenses; mention an agent only when useful.",
    "emailModel": "Dear assistant,\n\nI understand that applications are checked by two readers. Could you confirm whether my documents have been received? Please let me know when the decision is announced.\n\nBest regards,\nAlex",
    "discussionModel": "Automation can be useful for routine work. Forms can be sorted automatically, while unusual applications should be checked by staff. This way, time is saved without removing human judgement.",
    "interviewModel": "At my college, assignments are uploaded online. They are checked by the tutor, and feedback is sent later. Late work is marked separately."
  },
  "B1-08": {
    "scene": "equipment maintenance",
    "recipient": "lab manager",
    "goals": [
      "describe a fault",
      "report a service you arranged",
      "ask to arrange another repair"
    ],
    "question": "Should institutions outsource equipment maintenance?",
    "peerA": "Specialists have experience.",
    "peerB": "Internal teams respond faster.",
    "interview": "Describe a service you have arranged or would like to arrange.",
    "focus": "Use have/get + object + past participle for arranged services.",
    "emailModel": "Dear manager,\n\nThe projector lens was damaged during the workshop. We had the lens repaired at a specialist shop, but the remote still fails. Could we get it replaced before Friday?\n\nBest regards,\nAlex",
    "discussionModel": "Outsourcing works well for specialised equipment. A college can have a complex instrument repaired by an experienced technician. However, simple faults could be fixed internally to avoid delays.",
    "interviewModel": "I had my laptop repaired last year because the screen stopped working. I didn't repair it myself. I would like to get the battery replaced next."
  },
  "B1-09": {
    "scene": "library regulations",
    "recipient": "library manager",
    "goals": [
      "clarify an obligation",
      "ask about permitted materials",
      "explain something optional"
    ],
    "question": "Should libraries have strict rules on noise and devices?",
    "peerA": "Rules protect concentration.",
    "peerB": "Flexible areas support collaboration.",
    "interview": "What rules would you introduce in a shared study room?",
    "focus": "Use must/have to, mustn't, may and don't have to according to meaning.",
    "emailModel": "Dear manager,\n\nI understand that visitors must leave large bags outside. May I bring a laptop and a notebook? Do we have to print the reservation, or is a digital copy sufficient?\n\nThank you,\nAlex",
    "discussionModel": "Quiet areas need clear rules. Students mustn't disturb readers, but they should be allowed to discuss projects in separate rooms. They don't have to follow identical rules in every space.",
    "interviewModel": "Students must keep shared desks clean. They may use headphones, but they mustn't play loud music. They don't have to book an empty seat."
  },
  "B1-10": {
    "scene": "unexplained equipment failure",
    "recipient": "technical assistant",
    "goals": [
      "report two observations",
      "give a strong and a tentative explanation",
      "request inspection"
    ],
    "question": "Should students investigate problems before asking for help?",
    "peerA": "Initial checks develop independence.",
    "peerB": "Specialists avoid unnecessary mistakes.",
    "interview": "You find a locked classroom with the lights off. What might have happened?",
    "focus": "Use must/might/can't for deduction, distinguishing inference from proof.",
    "emailModel": "Dear assistant,\n\nThe monitor has no image, but its power light is on. The cable might be loose, or the input may be incorrect. It can't be completely without power. Could you inspect it?\n\nBest regards,\nAlex",
    "discussionModel": "A few safe checks can help. If the lights are off, the equipment might not be connected. However, students should not assume they know the cause; a technician may be needed.",
    "interviewModel": "The teacher must have left, given the locked door. The class might have been moved to another room. I would check the notice rather than assume it was cancelled."
  },
  "B1-11": {
    "scene": "reported schedule change",
    "recipient": "class representative",
    "goals": [
      "report what the teacher said",
      "describe a future action from the earlier perspective",
      "ask for confirmation"
    ],
    "question": "Should students receive important announcements directly?",
    "peerA": "Direct messages reduce misunderstandings.",
    "peerB": "Class representatives can answer questions.",
    "interview": "Tell me something a teacher recently told you.",
    "focus": "Use reported statements with appropriate backshift and reporting verbs.",
    "emailModel": "Dear representative,\n\nThe tutor said that the room had changed and that the workshop would begin later. She also told me that the new schedule was online. Could you confirm the time?\n\nBest regards,\nAlex",
    "discussionModel": "Direct messages are useful for important dates. A tutor once said that our lesson would start later, but a classmate reported a different time. An official message would have prevented confusion.",
    "interviewModel": "My teacher told me that I had improved my reading. She said that the next lesson would focus on speaking and suggested practising every day."
  },
  "B1-12": {
    "scene": "reported instructions",
    "recipient": "project leader",
    "goals": [
      "report a question",
      "report a positive instruction",
      "report a negative instruction"
    ],
    "question": "Should teachers give written instructions after explaining a task?",
    "peerA": "Written instructions prevent confusion.",
    "peerB": "Verbal explanations encourage questions.",
    "interview": "Describe a question or instruction someone gave you recently.",
    "focus": "Use reported questions and commands with statement order and to/not to.",
    "emailModel": "Hi Jo,\n\nThe tutor asked me whether we had finished the draft. She told us to check the sources and asked us not to delete the earlier file. Could you help with this?\n\nThanks,\nAlex",
    "discussionModel": "Written instructions help when tasks are complicated. Our tutor asked whether we understood the procedure and told us to check the guide. The written guide made it easier to remember each step.",
    "interviewModel": "My teacher asked me where I had saved my report. She told me to upload it again and asked me not to change the file name."
  },
  "B1-13": {
    "scene": "study strategies",
    "recipient": "study coach",
    "goals": [
      "describe a past experience you remember",
      "mention something you must remember to do",
      "explain a change in habit"
    ],
    "question": "Is it better to stop an inefficient habit immediately?",
    "peerA": "A quick change saves time.",
    "peerB": "Gradual changes are easier to maintain.",
    "interview": "Describe something you remember doing and something you need to remember to do.",
    "focus": "Use remember/stop/try + -ing or to-infinitive with correct meaning.",
    "emailModel": "Dear coach,\n\nI remember using flashcards at school, but I stopped reviewing them last month. I need to remember to bring my new notebook on Monday. Could we try studying in shorter sessions?\n\nBest regards,\nAlex",
    "discussionModel": "I think a gradual change can work. I stopped checking my phone during study time and started taking short breaks instead. I also tried using a timer, which helped me focus.",
    "interviewModel": "I remember visiting a science museum as a child. I must remember to book another visit this summer. I stopped reading during the trip to answer a phone call."
  },
  "B1-14": {
    "scene": "guest lecture",
    "recipient": "event organiser",
    "goals": [
      "describe a named speaker with extra information",
      "describe a building with extra information",
      "request a change"
    ],
    "question": "Should universities invite outside speakers?",
    "peerA": "They bring practical experience.",
    "peerB": "Regular teachers know the course better.",
    "interview": "Describe a person or place that influenced your education.",
    "focus": "Use non-defining relative clauses with commas, who/which/whose.",
    "emailModel": "Dear organiser,\n\nDr Lee, who works in renewable energy, has agreed to speak. The main hall, which was renovated last year, is available. Could we move the session there?\n\nBest regards,\nAlex",
    "discussionModel": "Outside speakers can add useful perspectives. Our last guest, who works in software design, explained how classroom skills are used in projects. Teachers can then connect those examples to the course.",
    "interviewModel": "My college library, which opened recently, is my favourite study place. My tutor, who recommended it, often gives me reading suggestions."
  },
  "B1-15": {
    "scene": "new routine",
    "recipient": "student support adviser",
    "goals": [
      "describe a former habit",
      "explain what you are getting used to",
      "ask for advice"
    ],
    "question": "Should students adapt their routines quickly after moving?",
    "peerA": "New routines help adjustment.",
    "peerB": "Gradual changes reduce stress.",
    "interview": "What did you use to do, and what are you getting used to now?",
    "focus": "Distinguish used to + base verb, be/get used to + noun/-ing.",
    "emailModel": "Dear adviser,\n\nI used to travel by bus, but now I cycle to campus. I am getting used to leaving earlier, although I am not used to studying at night. Could you suggest a timetable?\n\nBest regards,\nAlex",
    "discussionModel": "Gradual changes are useful. I used to study late, but I am getting used to morning sessions. A realistic routine makes it easier to adapt without becoming tired.",
    "interviewModel": "I used to study only before exams. Now I'm used to reviewing notes every day. I'm still getting used to speaking English aloud."
  },
  "B1-16": {
    "scene": "confirming arrangements",
    "recipient": "project partner",
    "goals": [
      "check a positive assumption",
      "check a negative assumption",
      "ask for confirmation politely"
    ],
    "question": "Are informal check-ins useful in group projects?",
    "peerA": "They prevent misunderstandings.",
    "peerB": "Too many messages interrupt work.",
    "interview": "How do you confirm arrangements with a teammate?",
    "focus": "Use question tags with matching auxiliaries, polarity and pronouns.",
    "emailModel": "Hi Jo,\n\nYou've booked the room, haven't you? We don't need a printed form, do we? The tutor is joining us at ten, isn't she? Please confirm when you can.\n\nThanks,\nAlex",
    "discussionModel": "Short check-ins prevent mistakes. If a teammate says, “You've sent the file, haven't you?”, everyone can confirm the status. However, important decisions should still be written clearly.",
    "interviewModel": "I ask simple confirmation questions: We're meeting at ten, aren't we? You haven't changed the room, have you? That helps us avoid confusion."
  },
  "B1-17": {
    "scene": "noisy workshop",
    "recipient": "workshop organiser",
    "goals": [
      "describe a problem despite an advantage",
      "explain a purpose",
      "state a result"
    ],
    "question": "Should group work take place in open spaces?",
    "peerA": "Open spaces encourage discussion.",
    "peerB": "Noise makes concentration difficult.",
    "interview": "Describe a difficulty you overcame and why you chose your solution.",
    "focus": "Use although/despite, so that and result clauses with appropriate forms.",
    "emailModel": "Dear organiser,\n\nAlthough the workshop was useful, the hall was noisy. We moved closer so that everyone could hear, but some students still missed instructions. Could we use a smaller room next time?\n\nThank you,\nAlex",
    "discussionModel": "Although open spaces encourage collaboration, they can make focused work difficult. Students could use separate areas so that discussions do not disturb others. Despite the extra organisation, this would help both groups.",
    "interviewModel": "Although I was tired, I finished my assignment. I turned off notifications so that I could focus. As a result, I finished earlier than expected."
  },
  "B1-18": {
    "scene": "proposed schedule",
    "recipient": "department coordinator",
    "goals": [
      "present an advantage",
      "add another benefit",
      "explain a drawback and propose a solution"
    ],
    "question": "Should colleges offer longer breaks between lectures?",
    "peerA": "Breaks allow rest.",
    "peerB": "Longer days may cause travel problems.",
    "interview": "Give two advantages and one disadvantage of studying online.",
    "focus": "Use moreover/however/nevertheless/therefore with clear clause punctuation.",
    "emailModel": "Dear coordinator,\n\nLonger breaks would give students time to eat. Moreover, they could review notes. However, a later finish would affect commuters. Therefore, I suggest adding one longer break at midday.\n\nBest regards,\nAlex",
    "discussionModel": "Longer breaks improve concentration. Moreover, they allow students to ask questions. Nevertheless, the total day should not become much longer. A single extended break could provide the benefits without delaying the final class.",
    "interviewModel": "Online study saves travel time. Moreover, students can revisit recordings. However, they may feel isolated, so regular discussion sessions are helpful."
  },
  "B1-19": {
    "scene": "resource inventory",
    "recipient": "lab supervisor",
    "goals": [
      "report a list and several sets of items",
      "identify a shortage",
      "ask for delivery"
    ],
    "question": "Should group leaders be responsible for shared resources?",
    "peerA": "One leader can organise supplies.",
    "peerB": "Everyone should help.",
    "interview": "Describe the supplies available in your classroom.",
    "focus": "Use subject-verb agreement with complex noun phrases and quantities.",
    "emailModel": "Dear supervisor,\n\nThe list of available tools is on the desk. Two sets of keys are missing, and a box of new folders is still unopened. Could you arrange a delivery of replacement keys?\n\nBest regards,\nAlex",
    "discussionModel": "A group leader can coordinate materials, but responsibility should be shared. The list of resources is easier to maintain when each member reports what they use. Several sets of tools are less likely to go missing.",
    "interviewModel": "A box of cables is in the cupboard. Several sets of headphones are on the table. The number of available laptops is limited."
  },
  "B1-20": {
    "scene": "service complaint",
    "recipient": "campus services",
    "goals": [
      "describe what you ran out of",
      "explain what you looked into",
      "ask someone to follow up"
    ],
    "question": "Should students report minor service problems?",
    "peerA": "Reports help improve facilities.",
    "peerB": "Too many reports create extra work.",
    "interview": "Tell me about a time you had to deal with a problem using phrasal verbs.",
    "focus": "Use multiword verbs with suitable particles and object position.",
    "emailModel": "Dear campus services,\n\nWe ran out of printer paper during the workshop. I looked into the issue and found that the delivery had been delayed. Could you follow it up and let us know when paper will arrive?\n\nThanks,\nAlex",
    "discussionModel": "Students should report recurring problems. If printers frequently break down, staff can look into the cause instead of dealing with each failure separately. Clear reports help them work out a solution.",
    "interviewModel": "I ran out of paper while printing an assignment. I asked for help, looked up another printer and picked up the document later."
  },
  "B1-21": {
    "scene": "applications for a workshop",
    "recipient": "event coordinator",
    "goals": [
      "identify people waiting for confirmation",
      "describe forms submitted before a deadline",
      "request clarification"
    ],
    "question": "Should workshops prioritise early applicants?",
    "peerA": "Early registration rewards planning.",
    "peerB": "Late applicants may have valid reasons.",
    "interview": "Describe people attending an event and the materials they received.",
    "focus": "Use reduced active/passive relative clauses with -ing and past participles.",
    "emailModel": "Dear coordinator,\n\nThe students waiting outside are asking about their tickets. The forms submitted before noon have been checked, but the later forms remain pending. Could you confirm when those applicants will be contacted?\n\nBest regards,\nAlex",
    "discussionModel": "Early registration makes planning easier. However, students applying late because of unexpected changes should not automatically be excluded. Places left after the deadline could be offered to them.",
    "interviewModel": "The students waiting near the door were excited. The materials printed the day before were distributed at the entrance. People arriving late collected their copies afterward."
  },
  "B1-22": {
    "scene": "comparing venues",
    "recipient": "event organiser",
    "goals": [
      "compare room size and price",
      "specify the size of differences",
      "recommend a venue"
    ],
    "question": "Should colleges choose affordable venues or more comfortable ones?",
    "peerA": "Lower costs benefit students.",
    "peerB": "Comfort improves concentration.",
    "interview": "Compare two courses or places using precise degrees of difference.",
    "focus": "Use far/much/considerably and slightly/almost as...as with comparatives.",
    "emailModel": "Dear organiser,\n\nThe new hall is considerably larger than the old one, while its price is only slightly higher. It is almost as close to the station as our current venue. I recommend booking it for the workshop.\n\nBest regards,\nAlex",
    "discussionModel": "Comfort matters when students spend several hours in a room. A slightly more expensive venue may be considerably quieter. However, if two rooms are almost as comfortable, the cheaper one is probably the better choice.",
    "interviewModel": "My local library is much quieter than the cafe. It is slightly farther away, but the desks are considerably more comfortable."
  },
  "B2-01": {
    "scene": "missed funding deadline",
    "recipient": "academic adviser",
    "goals": [
      "explain the past mistake",
      "describe its present consequence",
      "express a wish for change"
    ],
    "question": "Should schools provide more support with deadlines?",
    "peerA": "Reminders prevent costly errors.",
    "peerB": "Students need to develop independence.",
    "interview": "What past choice affects your situation today, and what do you wish were different?",
    "focus": "Use mixed conditionals and wish with appropriate time reference.",
    "emailModel": "Dear adviser,\n\nIf I had checked the funding deadline, I would be eligible for support now. I wish I had read the guidance sooner. If I were more organised, I would not have missed the date. Could we discuss other options?\n\nBest regards,\nAlex",
    "discussionModel": "Reminders can prevent errors without replacing responsibility. If students had clearer deadline information, fewer would be dealing with missed opportunities now. I wish institutions provided a single calendar, while still requiring students to manage their applications.",
    "interviewModel": "If I had started practising speaking earlier, I would feel more confident now. I wish I had made it a regular habit. I am trying to change that."
  },
  "B2-02": {
    "scene": "conditional room booking",
    "recipient": "campus manager",
    "goals": [
      "state conditions for access",
      "explain a precaution",
      "clarify an exception"
    ],
    "question": "Should access to shared equipment depend on prior training?",
    "peerA": "Training reduces damage.",
    "peerB": "Extra conditions restrict access.",
    "interview": "What conditions would you set for using shared study equipment?",
    "focus": "Use provided that/as long as/unless/in case with precise meanings.",
    "emailModel": "Dear manager,\n\nWe can use the room provided that everyone signs in. We'll bring a spare adapter in case the projector is unavailable. Unless the booking is cancelled, we plan to arrive at nine. Could you confirm these conditions?\n\nBest regards,\nAlex",
    "discussionModel": "Training should be required for complex equipment, as long as the course is accessible. Students could use basic devices without supervision provided that they follow written instructions. Extra checks should be reserved for situations where mistakes have significant consequences.",
    "interviewModel": "I would allow students to borrow laptops provided that they register. I'd keep a spare device in case one fails. Unless a student has overdue equipment, they should be able to borrow another."
  },
  "B2-03": {
    "scene": "unnecessary purchase",
    "recipient": "project coordinator",
    "goals": [
      "describe an unnecessary completed action",
      "acknowledge a missed action",
      "explain a possible alternative"
    ],
    "question": "Should projects include a review of mistakes after completion?",
    "peerA": "Reviews prevent repeated errors.",
    "peerB": "They can become blame sessions.",
    "interview": "Describe something you needn't have done or should have done differently.",
    "focus": "Use modal perfects without confusing actual events and possibilities.",
    "emailModel": "Dear coordinator,\n\nWe needn't have ordered extra folders because the existing ones were usable. I should have checked the inventory first. We could have borrowed supplies if spare ones had been available. Please advise on returns.\n\nBest regards,\nAlex",
    "discussionModel": "A review is useful if it focuses on choices rather than blame. We once bought materials we needn't have bought. We should have checked what was available first, and we could have avoided some expense. Documenting that lesson benefits the next team.",
    "interviewModel": "I needn't have printed the entire report because a digital copy was accepted. I should have read the instructions. I could have used the money for something more useful."
  },
  "B2-04": {
    "scene": "lost research file",
    "recipient": "department administrator",
    "goals": [
      "report a suspected earlier event",
      "describe an action that must be taken",
      "ask for verification"
    ],
    "question": "Should institutions use automated backups?",
    "peerA": "They protect important information.",
    "peerB": "They may create privacy concerns.",
    "interview": "Describe a problem that is believed to have occurred and how it could be resolved.",
    "focus": "Use reporting passives and perfect/modal passive infinitives.",
    "emailModel": "Dear administrator,\n\nThe file is believed to have been deleted before the backup ran. It may have been copied to another folder, but this has not been verified. A replacement must be obtained before Friday. Could you check the recovery logs?\n\nBest regards,\nAlex",
    "discussionModel": "Automated backups can reduce disruption. If a file is thought to have been lost, a previous version may be recovered quickly. However, access should be restricted, and sensitive records must not be retained longer than necessary.",
    "interviewModel": "A document in our project was believed to have been overwritten. It may have been saved under another name. We asked the administrator to check the backup."
  },
  "B2-05": {
    "scene": "proposal revision",
    "recipient": "committee secretary",
    "goals": [
      "report an admission",
      "report a recommendation",
      "describe a request for action"
    ],
    "question": "Should peer reviewers recommend specific improvements?",
    "peerA": "Specific suggestions are useful.",
    "peerB": "Reviewers should avoid controlling authors.",
    "interview": "Describe advice or criticism you received and how you responded.",
    "focus": "Use varied reporting verb complements: admit/deny/suggest + -ing, urge + object + to.",
    "emailModel": "Dear secretary,\n\nThe editor acknowledged using an outdated estimate and suggested postponing the vote. She urged us to revise the budget before resubmitting the proposal. Could you confirm the revised deadline?\n\nBest regards,\nAlex",
    "discussionModel": "Specific recommendations help authors understand problems. A reviewer can acknowledge the strengths of a proposal while suggesting revising unclear sections. However, they should avoid requiring changes unrelated to the study's aims.",
    "interviewModel": "My tutor suggested reducing the introduction and urged me to add examples. I acknowledged spending too much time on background information and revised the draft."
  },
  "B2-06": {
    "scene": "improving a notice",
    "recipient": "campus services",
    "goals": [
      "report an arranged service",
      "describe the result using a linking verb",
      "explain a remaining issue"
    ],
    "question": "Should public information be tested with users before release?",
    "peerA": "Testing reveals confusing wording.",
    "peerB": "It can delay publication.",
    "interview": "Describe a time you arranged for something to be improved.",
    "focus": "Use causative have/get and linking verb/object complement patterns.",
    "emailModel": "Dear services team,\n\nWe had the entrance notice replaced and got a technician to adjust the display. The text seems clearer, but some visitors still find the directions confusing. Could we test a larger version?\n\nBest regards,\nAlex",
    "discussionModel": "User testing is valuable. A college might have a sign redesigned and find the result clearer, while visitors still misunderstand it. A short test can reveal issues before the final version is published.",
    "interviewModel": "I had my computer checked by a technician. She got the software working again. It now seems faster, but I still find the settings confusing."
  },
  "B2-07": {
    "scene": "research participant selection",
    "recipient": "research coordinator",
    "goals": [
      "identify a person by ownership",
      "add extra information about documents",
      "describe selected applicants"
    ],
    "question": "Should selection criteria be made public?",
    "peerA": "Transparency supports fairness.",
    "peerB": "Too much detail can encourage strategic applications.",
    "interview": "Describe an event whose participants were selected through an application.",
    "focus": "Use whose, non-defining clauses and reduced passive relatives appropriately.",
    "emailModel": "Dear coordinator,\n\nThe student whose form was missing has contacted us. The applications, which were scanned last week, are now available. The candidates selected for interviews should receive confirmation today. Could you verify the list?\n\nBest regards,\nAlex",
    "discussionModel": "Public criteria help applicants understand decisions. Students whose applications meet the published requirements should have equal opportunities. The candidates selected for interviews can then receive feedback, which may help them prepare.",
    "interviewModel": "I joined a workshop whose organiser required a short statement. The applicants selected for the first group received emails. The workshop, which lasted two days, was useful."
  },
  "B2-08": {
    "scene": "completed inspection",
    "recipient": "lab supervisor",
    "goals": [
      "describe an earlier completed active action",
      "report an earlier passive action",
      "explain a result"
    ],
    "question": "Should quality checks be performed before every practical session?",
    "peerA": "Checks reduce mistakes.",
    "peerB": "Repeated checks take time.",
    "interview": "Describe a task you completed after preparing carefully.",
    "focus": "Use participle clauses, perfect participles and matching logical subjects.",
    "emailModel": "Dear supervisor,\n\nHaving checked the figures, we approved the draft. Having been inspected, the instruments were returned to the lab. We are now ready to start the trial. Please confirm the final schedule.\n\nBest regards,\nAlex",
    "discussionModel": "Having prepared equipment in advance, students can begin work efficiently. Devices inspected before use are less likely to fail unexpectedly. Nevertheless, routine checks should be proportionate to the complexity of the task.",
    "interviewModel": "Having reviewed the instructions, I prepared the materials. After checking the measurements, I submitted my report. The equipment, inspected by a tutor, was ready for the next group."
  },
  "B2-09": {
    "scene": "research placement",
    "recipient": "placement coordinator",
    "goals": [
      "describe the placement duration",
      "explain a self-service system",
      "ask about submission requirements"
    ],
    "question": "Should short research placements be part of technical courses?",
    "peerA": "They provide practical experience.",
    "peerB": "Short placements limit project depth.",
    "interview": "Describe a useful piece of technology using compound noun phrases.",
    "focus": "Use compound modifiers and correct hyphenation; identify the head noun.",
    "emailModel": "Dear coordinator,\n\nI am interested in the six-week research placement and its end-of-course presentation. Does the self-service booking system allow students to choose laboratory sessions? Could you confirm the project outline requirements?\n\nBest regards,\nAlex",
    "discussionModel": "A six-week placement can provide useful practical experience. A well-designed project-management system can help students organise tasks within the short period. Longer placements may be needed for complex research, but short ones can introduce workplace skills.",
    "interviewModel": "My college uses a self-service book-return system. It saves time and gives students an easy-to-use way to return materials outside normal desk hours."
  },
  "B2-10": {
    "scene": "application statistics",
    "recipient": "department manager",
    "goals": [
      "report the number of applications",
      "report several applicants' requests",
      "clarify conflicting results"
    ],
    "question": "Should universities publish detailed admission statistics?",
    "peerA": "Statistics help applicants make choices.",
    "peerB": "Numbers may be misleading without context.",
    "interview": "Describe a set of statistics and explain what the main numbers show.",
    "focus": "Use agreement with the number of/a number of, each of and complex noun phrases.",
    "emailModel": "Dear manager,\n\nThe number of applications has increased this month. A number of applicants have requested financial support, and each of the reports contains a summary. However, the figures for the two departments are inconsistent. Could you verify them?\n\nBest regards,\nAlex",
    "discussionModel": "Published statistics can be useful if their meaning is clear. The number of applications is not the same as the number of applicants, and a number of students may apply to several courses. Context prevents misleading conclusions.",
    "interviewModel": "The number of students in my class has increased. A number of them have joined the library group. Each of the new members receives a handbook."
  },
  "B2-11": {
    "scene": "identifying equipment",
    "recipient": "lab assistant",
    "goals": [
      "introduce two new items",
      "refer back to specific items",
      "distinguish general categories"
    ],
    "question": "Should colleges lend expensive equipment to students?",
    "peerA": "Loans improve access.",
    "peerB": "Equipment may be lost.",
    "interview": "Describe an item you borrowed and explain how it was identified.",
    "focus": "Use a/an, the, zero article and reference to previously introduced nouns.",
    "emailModel": "Dear assistant,\n\nI found a charger and a key in the lab. The charger belongs to the new laptop, but the key has no label. Chargers should be stored separately from keys. Could you identify the owner?\n\nThank you,\nAlex",
    "discussionModel": "Loans improve access to equipment. A student may need a laptop for a short project but cannot afford one. The laptop could be returned at the end of the week. Clear records help prevent loss.",
    "interviewModel": "I borrowed a microphone from the media room. The microphone had a number on it. Microphones are useful for interviews, so I returned it carefully."
  },
  "B2-12": {
    "scene": "limited pilot evidence",
    "recipient": "research supervisor",
    "goals": [
      "describe inadequate evidence",
      "identify a small number of usable samples",
      "request more data"
    ],
    "question": "Should small pilot studies guide policy?",
    "peerA": "They reveal early patterns.",
    "peerB": "Limited samples may mislead.",
    "interview": "Describe a situation where there was too little information to make a decision.",
    "focus": "Use few/a few, little/a little, hardly any and both/neither where relevant.",
    "emailModel": "Dear supervisor,\n\nWe have little evidence for a firm conclusion, although a few samples meet the criteria. Hardly any participants completed both questionnaires. Could we extend recruitment before publishing the results?\n\nBest regards,\nAlex",
    "discussionModel": "Pilot studies can guide the next stage, but they should not determine broad policy alone. A few useful observations may identify a problem, while too little evidence prevents a reliable estimate of its size.",
    "interviewModel": "We had little information about the new course. Only a few students had attended it, and hardly any had completed the final project. We asked for more details before deciding."
  },
  "B2-13": {
    "scene": "interpreting estimates",
    "recipient": "project supervisor",
    "goals": [
      "describe a small measured difference",
      "distinguish an unconfirmed assessment",
      "clarify who reviewed a draft"
    ],
    "question": "Should reports distinguish evidence from impressions?",
    "peerA": "Clear distinctions improve reliability.",
    "peerB": "Too many qualifications reduce readability.",
    "interview": "Describe an apparent difference between two options and explain how certain you are.",
    "focus": "Use focusing, stance and degree adverbs with clear scope.",
    "emailModel": "Dear supervisor,\n\nThe second estimate is only slightly higher than the first. Apparently, its method is more reliable, but this has not been confirmed. Only Mia has reviewed the full draft so far. Could we request another review?\n\nBest regards,\nAlex",
    "discussionModel": "Reports should clearly distinguish measured differences from impressions. A slightly lower price is observable, whereas an apparently better service may require further evidence. Careful wording helps readers understand what is established.",
    "interviewModel": "My new study room is considerably quieter. It is apparently better insulated, but I have not measured the sound levels. Only the evening sessions have been compared."
  },
  "B2-14": {
    "scene": "submission despite difficulties",
    "recipient": "project coordinator",
    "goals": [
      "explain an obstacle",
      "describe contrasting outcomes",
      "identify a remaining limitation"
    ],
    "question": "Should deadlines be extended for difficult projects?",
    "peerA": "Extensions improve quality.",
    "peerB": "Firm deadlines encourage planning.",
    "interview": "Describe a project that succeeded despite a limitation.",
    "focus": "Use although/despite, whereas/while, nevertheless and result markers accurately.",
    "emailModel": "Dear coordinator,\n\nDespite the short deadline, we submitted the proposal on Friday. The technical section is complete, whereas the budget needs further work. Nevertheless, we can provide a revised budget by Monday. Could you accept the update?\n\nBest regards,\nAlex",
    "discussionModel": "Although firm deadlines encourage planning, a short extension may improve a complex project. In contrast, routine tasks rarely need additional time. Nevertheless, extensions should be based on clear reasons rather than preference.",
    "interviewModel": "Despite limited equipment, our group completed the experiment. The measurements were reliable, whereas the presentation needed work. Nevertheless, we met the main objective."
  },
  "B2-15": {
    "scene": "identifying a delay",
    "recipient": "administrative assistant",
    "goals": [
      "clarify the true cause",
      "identify the priority",
      "request action"
    ],
    "question": "Should project reports emphasise causes or solutions?",
    "peerA": "Causes help prevent future problems.",
    "peerB": "Solutions are more immediately useful.",
    "interview": "Explain what really made a past project successful or difficult.",
    "focus": "Use it-clefts and what-clefts to focus relevant information.",
    "emailModel": "Dear assistant,\n\nIt was the missing signature that delayed the application, not the supporting documents. What we need is confirmation from the department. Could you contact the supervisor today?\n\nThank you,\nAlex",
    "discussionModel": "Both causes and solutions matter. It is the underlying cause that helps teams prevent repeated errors. However, what readers need first is a practical solution, especially when deadlines are close.",
    "interviewModel": "It was the clear division of responsibilities that made our project successful. What helped most was knowing exactly who would complete each task."
  },
  "B2-16": {
    "scene": "comparing team progress",
    "recipient": "project leader",
    "goals": [
      "report who has completed a task",
      "identify who has not",
      "express a planned action using substitution"
    ],
    "question": "Should teams share brief progress updates?",
    "peerA": "Short updates reduce duplication.",
    "peerB": "Detailed reports may be clearer.",
    "interview": "Describe how two teammates handled similar tasks.",
    "focus": "Use so/do so, one/ones, auxiliary ellipsis or retained to without ambiguous reference.",
    "emailModel": "Hi Jo,\n\nMia has booked a place, and Leo has too. Sam hasn't, although he intends to. We agreed to check the equipment and did so this morning. Could you contact Sam before the deadline?\n\nThanks,\nAlex",
    "discussionModel": "Brief updates work when references are clear. If one team has finished a report and another has too, a long explanation is unnecessary. However, a short update should still name the task so readers know what has been completed.",
    "interviewModel": "My partner finished the introduction, and I did so later. She had planned to review the budget, but she hasn't yet. I intend to help her."
  },
  "B2-17": {
    "scene": "late discovery",
    "recipient": "project supervisor",
    "goals": [
      "explain when a fault was detected",
      "emphasise a restriction",
      "recommend a further check"
    ],
    "question": "Should project teams require a final independent review?",
    "peerA": "Independent checks reveal overlooked faults.",
    "peerB": "Extra reviews delay delivery.",
    "interview": "Describe a surprising discovery or an important rule using emphasis.",
    "focus": "Use negative/restrictive inversion and distinguish it from ordinary subject focus.",
    "emailModel": "Dear supervisor,\n\nOnly after the second test did we notice the fault. Never before had the readings shown this pattern. Under no circumstances should the device be used until another inspection is complete. Could we arrange one?\n\nBest regards,\nAlex",
    "discussionModel": "An independent review can reveal errors that a familiar team overlooks. Only after a fresh reader examined our report did we notice an incorrect figure. Nevertheless, final reviews should be planned early enough to avoid delays.",
    "interviewModel": "Only after I reread the instructions did I notice that one document was missing. Rarely do I submit a task without checking it twice now."
  },
  "B2-18": {
    "scene": "interpreting survey results",
    "recipient": "research tutor",
    "goals": [
      "report a tentative association",
      "state a limitation",
      "suggest further research"
    ],
    "question": "Should colleges change policies based on student surveys?",
    "peerA": "Surveys show students' experiences.",
    "peerB": "Small samples may not represent everyone.",
    "interview": "Describe a possible explanation for an observed change without claiming certainty.",
    "focus": "Use hedging, attribution and scope restrictions; distinguish association from causation.",
    "emailModel": "Dear tutor,\n\nThe association may reflect differences in students' prior experience. Among our respondents, the revised schedule appears to be popular, but the sample is small. I suggest collecting additional responses before recommending a permanent change.\n\nBest regards,\nAlex",
    "discussionModel": "Surveys can inform policy, but their findings should be qualified. A rise in satisfaction may reflect a timetable change, although other explanations remain possible. A broader sample would make the recommendation more convincing.",
    "interviewModel": "Attendance appears to have improved after the new schedule was introduced. This may reflect greater convenience, but I cannot rule out seasonal changes."
  },
  "B2-19": {
    "scene": "representing classmates",
    "recipient": "department committee",
    "goals": [
      "explain whom you represent",
      "describe a rule",
      "propose a contingency"
    ],
    "question": "Should student representatives take part in timetable decisions?",
    "peerA": "They understand student needs.",
    "peerB": "Administrators must consider many constraints.",
    "interview": "Describe how you would represent a group in a meeting.",
    "focus": "Use dependent and complex prepositions, including on behalf of/in accordance with/in the event of.",
    "emailModel": "Dear committee,\n\nI am writing on behalf of the evening students. In accordance with the registration rules, we have submitted a written request. In the event of a room change, please notify us by email.\n\nBest regards,\nAlex",
    "discussionModel": "Student representatives can provide useful information about the impact of a timetable. On behalf of commuters, they may request earlier finishing times. Regardless of the preferred solution, decisions should be made in accordance with published rules.",
    "interviewModel": "I would speak on behalf of my group and present our reasons for the change. In response to questions, I would explain the practical difficulties and suggest a compromise."
  },
  "B2-20": {
    "scene": "service expansion",
    "recipient": "campus manager",
    "goals": [
      "describe a reduction or expansion",
      "explain its impact",
      "request a decision"
    ],
    "question": "Should universities prioritise expanding services or improving existing ones?",
    "peerA": "Expansion increases access.",
    "peerB": "Improvement may be cheaper.",
    "interview": "Describe a change at your college using nominalisations.",
    "focus": "Use nominalisations with accurate agency and prepositions.",
    "emailModel": "Dear manager,\n\nThe expansion of the study area has improved access, but the reduction in available staff has created delays. The committee's decision to extend opening hours was helpful. Could you consider additional staffing?\n\nBest regards,\nAlex",
    "discussionModel": "Expansion is useful when existing services cannot meet demand. However, improvement in the organisation of appointments may reduce waiting times without costly construction. The decision should reflect evidence about students' needs.",
    "interviewModel": "The introduction of online booking has reduced queues. The improvement in access is clear, although the expansion of the service has increased demand."
  },
  "B2-21": {
    "scene": "clear public notice",
    "recipient": "event coordinator",
    "goals": [
      "write a notice with a list",
      "contrast two arrangements",
      "give extra information about a room"
    ],
    "question": "Should colleges teach punctuation explicitly?",
    "peerA": "Punctuation clarifies meaning.",
    "peerB": "Students learn through reading and writing.",
    "interview": "Explain how you make written instructions easy to follow.",
    "focus": "Use colons, semicolons, comma-separated non-defining clauses and accurate sentence boundaries.",
    "emailModel": "Dear coordinator,\n\nPlease include three items in the notice: a badge, a notebook and a pen. The main hall will be open; the office, however, will be closed. The library, which has a printer, remains available.\n\nThank you,\nAlex",
    "discussionModel": "Explicit punctuation practice is helpful because marks guide readers through relationships between ideas. A colon introduces a list; a semicolon connects related independent clauses. Reading also provides examples, so the two approaches complement each other.",
    "interviewModel": "I use short sentences, clear headings and lists. For a list, I introduce the items with a colon. When two ideas are closely related, I sometimes use a semicolon in writing."
  },
  "C1-01": {
    "scene": "late identification of a defect",
    "recipient": "research supervisor",
    "goals": [
      "emphasise when a defect was found",
      "state a restriction",
      "recommend action"
    ],
    "question": "Should final checks be performed independently of the original team?",
    "peerA": "A fresh perspective reveals unnoticed problems.",
    "peerB": "Independent checks may duplicate effort.",
    "interview": "Describe an unexpected discovery and what it taught you.",
    "focus": "Use negative/restrictive inversion accurately and selectively.",
    "emailModel": "Dear supervisor,\n\nNot until the final inspection did the team identify the defect. Rarely have we encountered such inconsistent readings. Under no circumstances should the device be returned to service before a further review. Could you arrange one?\n\nBest regards,\nAlex",
    "discussionModel": "Only after an independent reviewer examines a familiar process may certain assumptions become visible. Nevertheless, repeated checks can consume scarce time. I would reserve independent review for decisions where an unnoticed error has substantial consequences.",
    "interviewModel": "Not until I compared the two versions did I realise that the instructions had changed. It taught me to check dates and not rely on familiarity."
  },
  "C1-02": {
    "scene": "grant contingency",
    "recipient": "programme director",
    "goals": [
      "describe an unreal past alternative",
      "state a future contingency",
      "clarify a hypothetical policy"
    ],
    "question": "Should institutions prepare contingency plans for uncertain funding?",
    "peerA": "Contingencies protect essential services.",
    "peerB": "Planning for every possibility wastes resources.",
    "interview": "What would have happened if an important opportunity had not been available to you?",
    "focus": "Use had/should/were inversion, maintaining the intended conditional meaning.",
    "emailModel": "Dear director,\n\nHad the grant been refused, the placement would have been cancelled. Should further funding become available, we could offer additional places. Were the budget to be reduced, we would prioritise existing participants. Please confirm the contingency plan.\n\nBest regards,\nAlex",
    "discussionModel": "Had the university failed to anticipate a funding shortage, some students might have lost access to essential services. Should resources become limited, a proportionate contingency plan would protect those most affected without requiring excessive preparation.",
    "interviewModel": "Had I not received advice from a tutor, I would have chosen a less suitable course. Were I to face the same decision again, I would compare the requirements more carefully."
  },
  "C1-03": {
    "scene": "clarifying a disputed result",
    "recipient": "project panel",
    "goals": [
      "correct a mistaken emphasis",
      "identify the real concern",
      "propose a solution"
    ],
    "question": "Should project reviews focus on the most consequential uncertainty?",
    "peerA": "Focus improves decisions.",
    "peerB": "A broad review identifies hidden issues.",
    "interview": "What mattered most in a successful project you completed?",
    "focus": "Use it/what-clefts, fronting or emphatic do without distorting the original meaning.",
    "emailModel": "Dear panel,\n\nIt was the accuracy of the estimate that we disputed, not the method itself. What we need is a transparent account of the assumptions. The calculation we do accept; the supporting evidence needs revision. Could we review it together?\n\nBest regards,\nAlex",
    "discussionModel": "What matters most is the uncertainty that could alter the decision. A broad review remains valuable, but it is the reliability of the underlying evidence that deserves particular attention when conclusions depend on it.",
    "interviewModel": "What made our project successful was communication. It was the regular exchange of draft results, rather than the software itself, that helped us identify errors early."
  },
  "C1-04": {
    "scene": "restricted archive access",
    "recipient": "research coordinator",
    "goals": [
      "describe an earlier passive event",
      "explain the method used",
      "propose a next step"
    ],
    "question": "Should researchers be allowed broader access to archives?",
    "peerA": "Access supports verification.",
    "peerB": "Restrictions protect sensitive material.",
    "interview": "Describe how you solved a problem using a particular method.",
    "focus": "Use non-finite clauses with clear logical subjects, voice and time relations.",
    "emailModel": "Dear coordinator,\n\nHaving been denied access to the archive, our team postponed the analysis. By comparing the remaining records, we identified several discrepancies. To complete the study, we need access to the original documents. Could you clarify the procedure?\n\nBest regards,\nAlex",
    "discussionModel": "Having considered the benefits of open archives, I would still distinguish between ordinary records and sensitive personal information. By allowing supervised access, institutions can support verification without making confidential material freely available.",
    "interviewModel": "By comparing two versions of my notes, I identified a missing section. Having checked the original document, I corrected the summary and shared it with my group."
  },
  "C1-05": {
    "scene": "rejected proposal",
    "recipient": "committee chair",
    "goals": [
      "identify the agent of a decision",
      "explain the effect of a failure",
      "suggest a revision"
    ],
    "question": "Should formal reports use nominalisations to convey complex processes?",
    "peerA": "Nominalisations make reports concise.",
    "peerB": "They can obscure responsibility.",
    "interview": "Describe a decision and its consequences while keeping responsibility clear.",
    "focus": "Use nominalisation with accurate agency, countability and semantic preservation.",
    "emailModel": "Dear chair,\n\nThe board's rejection of the proposal has delayed the trial. The team's failure to revise the budget contributed to the decision. A reassessment of the costs would allow us to submit a stronger application. Could the committee consider a revised version?\n\nBest regards,\nAlex",
    "discussionModel": "Nominalisation can make complex information easier to organise. However, describing the rejection of a proposal without identifying the decision-maker may obscure accountability. I would retain explicit agents whenever responsibility is relevant to the reader.",
    "interviewModel": "The college's introduction of online booking reduced queues. The administration's decision to extend access was also important. The improvement in availability has made independent study easier."
  },
  "C1-06": {
    "scene": "accessibility assessment",
    "recipient": "campus committee",
    "goals": [
      "identify the implications of a change",
      "describe a limitation",
      "propose a response"
    ],
    "question": "Should campus services be evaluated from the perspective of different users?",
    "peerA": "Different users face different barriers.",
    "peerB": "A common standard is easier to administer.",
    "interview": "Explain the implications of a timetable or policy for a particular group.",
    "focus": "Use complex noun phrases and dependent prepositions with clear relations.",
    "emailModel": "Dear committee,\n\nThe implications of the revised timetable for part-time students remain unclear. In the absence of reliable information about their travel arrangements, we cannot assess the impact accurately. A consultation with affected students would help address this limitation.\n\nBest regards,\nAlex",
    "discussionModel": "A common standard can simplify administration, but the consequences of a policy for different groups may vary considerably. An assessment of access should consider the constraints on commuters and students with work commitments rather than assume uniform needs.",
    "interviewModel": "The implications of longer evening hours for commuting students are significant. In the absence of reliable transport, improved library access may not translate into greater participation."
  },
  "C1-07": {
    "scene": "calibration and completion",
    "recipient": "research supervisor",
    "goals": [
      "report an unverified earlier completion",
      "describe a specialist service",
      "specify evidence needed"
    ],
    "question": "Should technical studies require external calibration?",
    "peerA": "External specialists may improve reliability.",
    "peerB": "External services increase cost.",
    "interview": "Describe a procedure you had performed and explain why it mattered.",
    "focus": "Use advanced passives, reporting infinitives and causatives with precise agency.",
    "emailModel": "Dear supervisor,\n\nThe initial measurements are thought to have been completed before the deadline, but the records are incomplete. We had our instruments calibrated by an external specialist last week. Could you confirm which documentation must be retained before the trial proceeds?\n\nBest regards,\nAlex",
    "discussionModel": "External calibration is valuable when measurements depend on specialised equipment. Instruments thought to have been calibrated correctly should not be treated as reliable without documentation. However, routine checks may be performed internally if staff have appropriate expertise.",
    "interviewModel": "We had our equipment checked by a specialist before the experiment. The earlier readings were believed to have been affected by a faulty sensor, so the service was important."
  },
  "C1-08": {
    "scene": "reviewing disputed findings",
    "recipient": "journal editor",
    "goals": [
      "report an acknowledged omission",
      "attribute an argument",
      "convey a warning without overstating it"
    ],
    "question": "Should researchers explicitly acknowledge weaknesses in their work?",
    "peerA": "Transparency supports trust.",
    "peerB": "Excessive qualification may obscure findings.",
    "interview": "Describe how you would report another person's claim and your own evaluation of it.",
    "focus": "Use advanced reporting verbs, perfect gerunds, stance and accurate attribution.",
    "emailModel": "Dear editor,\n\nThe author acknowledges having overlooked an earlier estimate but maintains that the main conclusion remains valid. The reviewer cautions against treating association as causation. I recommend requesting a clarification of the evidence supporting that claim.\n\nBest regards,\nAlex",
    "discussionModel": "Acknowledging weaknesses is essential when those limitations affect interpretation. Authors may maintain that a conclusion is plausible while conceding that an alternative explanation has not been excluded. Such reporting enables readers to evaluate the argument rather than simply accept it.",
    "interviewModel": "The researchers reported an improvement in participation. They acknowledged having used a small sample. I would describe the result as promising rather than established, because the evidence remains limited."
  },
  "C1-09": {
    "scene": "uncertain explanation",
    "recipient": "research adviser",
    "goals": [
      "state a plausible explanation",
      "offer a stronger inference with a caveat",
      "recommend verification"
    ],
    "question": "Should researchers make recommendations before all uncertainties are resolved?",
    "peerA": "Early recommendations may be useful.",
    "peerB": "Uncertainty can make recommendations premature.",
    "interview": "Describe a plausible explanation for a change and explain how you would test it.",
    "focus": "Use modal perfects, calibrated hedging and evidence limits.",
    "emailModel": "Dear adviser,\n\nThe change might well reflect variation in the sample, although alternative explanations cannot be ruled out. Given the readings, the device must have overheated, but this remains an inference. I recommend inspecting the logs before we make a firm claim.\n\nBest regards,\nAlex",
    "discussionModel": "Early recommendations can be reasonable if their limits are explicit. A pattern might well justify a small trial, but it should not be presented as proof of a general effect. Further evidence could either strengthen or undermine the initial explanation.",
    "interviewModel": "The improvement may reflect more convenient opening hours. It could also be due to increased demand. I would compare several months of attendance before attributing the change to one cause."
  },
  "C1-10": {
    "scene": "balanced evaluation",
    "recipient": "programme coordinator",
    "goals": [
      "describe two benefits",
      "concede a limitation",
      "identify a condition for endorsement"
    ],
    "question": "Should pilot projects be expanded after promising initial results?",
    "peerA": "Expansion may deliver benefits sooner.",
    "peerB": "Evidence from one site may be insufficient.",
    "interview": "Describe a proposal you support despite reservations.",
    "focus": "Use advanced concession and correlative parallelism, e.g. not only...but also, much as.",
    "emailModel": "Dear coordinator,\n\nNot only did the pilot reduce costs, but it also improved access. Even so, the evidence is limited to one site. Much as I appreciate the proposal, I cannot endorse expansion without a revised evaluation plan.\n\nBest regards,\nAlex",
    "discussionModel": "Promising pilots deserve attention, but their results may not generalise. Not only should an expansion preserve the benefits observed, but it should also account for differences between sites. Much as early action is desirable, a staged rollout would be safer.",
    "interviewModel": "Much as I value flexible study, I would not remove all deadlines. Not only do deadlines help me plan, but they also allow tutors to provide timely feedback."
  },
  "C1-11": {
    "scene": "cohesive comparison",
    "recipient": "project panel",
    "goals": [
      "compare two groups without repeating nouns",
      "refer back to an earlier finding",
      "report a repeated action"
    ],
    "question": "Should reports avoid repetition through reference and substitution?",
    "peerA": "Cohesion improves readability.",
    "peerB": "Overuse can make references unclear.",
    "interview": "Compare two sets of results using clear reference and substitution.",
    "focus": "Use those/one/so/did so, reference and ellipsis without ambiguity.",
    "emailModel": "Dear panel,\n\nRural rates are lower than those of urban centres. This difference is greatest among younger applicants. The first group completed the survey in May; the second did so in June. Could we verify whether timing affected the comparison?\n\nBest regards,\nAlex",
    "discussionModel": "Reference and substitution can improve readability when the antecedent is clear. If rural results differ from those of urban centres, repetition is unnecessary. However, when several measures are mentioned, a repeated noun may be preferable to an ambiguous pronoun.",
    "interviewModel": "My first course required weekly reports, whereas the second did not. The assignments in the latter were more practical than those in the former. This difference affected my study routine."
  },
  "C1-12": {
    "scene": "witness statement",
    "recipient": "administrative reviewer",
    "goals": [
      "report a recollection",
      "distinguish an admission or denial",
      "communicate unwelcome news"
    ],
    "question": "Should interviewers ask about memories before presenting evidence?",
    "peerA": "Open recollection may reduce influence.",
    "peerB": "Evidence helps clarify details.",
    "interview": "Describe a memory and explain how it affected a later decision.",
    "focus": "Use advanced verb complementation with perfect gerunds and meaning contrasts.",
    "emailModel": "Dear reviewer,\n\nThe witness remembers seeing the notice before the gate closed. She denies having entered the restricted area. I regret to inform you that the recording is unavailable, though I do not regret requesting it. Could we obtain another statement?\n\nBest regards,\nAlex",
    "discussionModel": "Interviewers should first allow witnesses to describe what they remember seeing. Presenting evidence too early may influence their account. Afterwards, asking them to explain discrepancies can clarify details without assuming that an imperfect memory is dishonest.",
    "interviewModel": "I remember attending a difficult lecture and struggling to follow the explanation. I regret not having asked questions at the time. I now remember to clarify unfamiliar ideas before leaving class."
  },
  "C1-13": {
    "scene": "evaluating estimates",
    "recipient": "department supervisor",
    "goals": [
      "describe a marginal difference",
      "emphasise the more important issue",
      "clarify the scope of a limitation"
    ],
    "question": "Should reports highlight the most important conclusion even if other details are uncertain?",
    "peerA": "Readers benefit from prioritisation.",
    "peerB": "Emphasis can conceal limitations.",
    "interview": "Describe an evaluation where one issue was more important than another.",
    "focus": "Use advanced adverbials for stance, degree and focus with clear scope.",
    "emailModel": "Dear supervisor,\n\nThe second estimate is only marginally higher than the first. More importantly, both rely on the same assumptions. Frankly, the new report only partly addresses our main concern. Could we request an independent sensitivity analysis?\n\nBest regards,\nAlex",
    "discussionModel": "Prioritisation is helpful provided that limitations are not hidden. A marginally better estimate may matter less than the assumptions on which both estimates depend. More importantly, readers need to understand how uncertainty could affect their decisions.",
    "interviewModel": "The new laptop is only slightly faster than the old one. More importantly, it is substantially easier to repair. Frankly, that matters more to me than the small difference in speed."
  },
  "C1-14": {
    "scene": "pilot report synthesis",
    "recipient": "research supervisor",
    "goals": [
      "state a limited finding",
      "acknowledge a caveat",
      "propose a follow-up"
    ],
    "question": "Should preliminary findings be made public before further studies?",
    "peerA": "Early sharing encourages feedback.",
    "peerB": "Tentative results may be misinterpreted.",
    "interview": "Summarise a preliminary finding and explain what can and cannot be concluded.",
    "focus": "Integrate hedging, reference, non-finite clauses and accurate academic grammar without changing the claim.",
    "emailModel": "Dear supervisor,\n\nAmong the respondents, longer waits were associated with lower satisfaction. Having reviewed the preliminary findings, we recommend a larger trial before making general claims. No causal conclusion can be drawn from the pilot alone. Could you approve the proposed follow-up?\n\nBest regards,\nAlex",
    "discussionModel": "Preliminary findings can be shared if clearly labelled. For example, an association observed in one group may help identify questions for future research, but it cannot establish a universal causal effect. Having explained the limits, researchers can invite useful feedback without overstating the evidence.",
    "interviewModel": "In a small group, students who studied regularly reported greater confidence. This association may reflect practice, but other factors cannot be ruled out. I would collect more evidence before recommending a universal policy."
  }
};
if(typeof module!=="undefined"&&module.exports)module.exports=records;else root.grammarToeflProduction=records;
})(typeof window!=="undefined"?window:globalThis);
