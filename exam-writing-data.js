/* Original fixed-route writing practice. Open answers require self-review. */
const writingExamSources = [
  [
    "Library research",
    [
      "The librarian showed us where the archived newspapers were kept.",
      "Could you tell me whether this journal is available online?",
      "We have already requested the articles that you recommended.",
      "Neither of the computers in the reading room is working.",
      "The documents must be returned before the archive closes.",
      "I would have reserved a desk if I had known about the event.",
      "The catalogue contains fewer errors than it did last year.",
      "Although the book was old, its pages were in excellent condition.",
      "Please let me know when the revised schedule becomes available.",
      "What surprised me most was how quickly the staff found the record."
    ],
    "You reserved an archive appointment for Tuesday, but your research supervisor can only accompany you on Thursday. Write to the archivist. Explain the conflict, request a new appointment and ask whether your reserved materials can be held.",
    "Professor Ellis: Should university libraries prioritise digital access or continue investing in printed collections? Nina: Digital resources are easier to access from home. Omar: Printed books help me concentrate and some material is not digitised. Contribute your own position and supporting example."
  ],
  [
    "Campus transport",
    [
      "The shuttle leaves from the entrance opposite the sports centre.",
      "How long have you been waiting for the next bus?",
      "The driver asked us not to leave bags in the aisle.",
      "Several students would cycle if the campus had safer paths.",
      "The route was changed because the bridge was being repaired.",
      "By the time we arrived, the last train had already departed.",
      "It takes less time to walk than to wait for a taxi.",
      "Passengers whose cards have expired must renew them at reception.",
      "Not until the rain stopped did the group continue its journey.",
      "I am looking forward to trying the new express service."
    ],
    "The campus shuttle repeatedly arrives after your first class begins. Email the transport coordinator. Describe the problem, explain its effect on students and suggest a practical adjustment.",
    "Professor Reed: Should universities provide free public transport passes instead of building more parking? Maya: Passes could reduce congestion. Leo: Some commuters live far from transit routes. Add a reasoned contribution."
  ],
  [
    "Food and nutrition",
    [
      "The restaurant offers several dishes that contain no dairy products.",
      "We decided to cook at home rather than order another meal.",
      "She has been preparing lunches for the entire week.",
      "The vegetables should be washed before they are chopped.",
      "I wish I had checked the ingredients more carefully.",
      "There is not enough flour left to make another loaf.",
      "The recipe would be easier to follow with a few photographs.",
      "Having tasted the soup, he decided to add less salt.",
      "The more varied the menu is, the more people it can serve.",
      "Would you mind showing me how to use this kitchen scale?"
    ],
    "A catering service delivered meals that do not match the dietary information you submitted. Email the organiser. Explain what was wrong, request a replacement and ask how future orders can be corrected.",
    "Professor Diaz: Should colleges offer subsidised healthy meals? Ava: Affordable meals help students on tight budgets. Ben: Subsidies might limit other services. Contribute your perspective."
  ],
  [
    "Environment",
    [
      "The volunteers collected litter along the banks of the river.",
      "If everyone brought a reusable bottle, less plastic would be wasted.",
      "Researchers are measuring how much water the new garden saves.",
      "The seedlings were damaged by an unusually cold night.",
      "We ought to replace the broken containers before the next collection.",
      "The park has become considerably quieter since the road was closed.",
      "People who visit the reserve are asked to stay on marked paths.",
      "Only after reviewing the data did the team revise its conclusion.",
      "The amount of waste produced this month was lower than expected.",
      "I suggested that the committee organise another repair workshop."
    ],
    "Your community garden's recycling bins have disappeared during renovation. Email the project manager. Explain why they are needed, suggest a temporary arrangement and ask when permanent bins will return.",
    "Professor Park: Should cities invest in public gardens or focus on improving existing parks? Ana: New gardens provide local opportunities. Sam: Maintaining parks benefits many residents. Share your view."
  ],
  [
    "Technology",
    [
      "The application will notify you when a new update is ready.",
      "I cannot remember which password I used for this account.",
      "The files were being transferred when the connection failed.",
      "You should back up your work before installing the software.",
      "If the battery had been charged, the device would have started.",
      "The team has fixed most of the problems reported by users.",
      "The equipment is designed to be repaired rather than replaced.",
      "The website that we built loads more quickly on mobile devices.",
      "Rarely have I seen an interface that is so easy to use.",
      "We are trying to find out why the service keeps restarting."
    ],
    "You cannot access an online course because its password reset page fails. Email the technical support team. Describe the error, explain the urgency and ask for a secure way to regain access.",
    "Professor Chen: Should students be allowed to use AI tools when drafting coursework? Lina: They can support revision. Tom: Excessive reliance can weaken independent thinking. Discuss how universities should approach the issue."
  ],
  [
    "Work and careers",
    [
      "The company is looking for someone who can manage small projects.",
      "I have been working here since the beginning of September.",
      "The interview would have gone better if I had prepared more examples.",
      "She was offered a position in a different department.",
      "Could you explain what the training programme involves?",
      "The supervisor encouraged us to ask questions during the meeting.",
      "The report needs to be finished by the end of the day.",
      "We were not told that the office would be closed on Friday.",
      "What matters most is whether the applicant can learn quickly.",
      "Despite having little experience, he completed the task successfully."
    ],
    "Your internship supervisor has scheduled two training sessions that conflict with your college timetable. Email them, explain the overlap, propose alternatives and express your interest in attending.",
    "Professor Morgan: Should students work part-time during their studies? Alex: Employment builds practical skills. Mia: Work may reduce study time. Add a balanced argument."
  ],
  [
    "Health and activity",
    [
      "The instructor recommended that beginners start with lighter weights.",
      "I have not been sleeping as well as I usually do.",
      "The new walking route is shorter than the one we used before.",
      "You should stop exercising if you feel unusually dizzy.",
      "The sports hall will be closed while the floor is being replaced.",
      "My friend asked whether I wanted to join the swimming club.",
      "If the weather improves, we will train outside tomorrow.",
      "The class was cancelled because the instructor had fallen ill.",
      "Regular breaks make it easier to concentrate for long periods.",
      "It is important to choose a routine that fits your schedule."
    ],
    "You booked a beginner exercise class, but the confirmation lists an advanced session. Email the fitness centre. Explain the mistake, ask to transfer to the correct group and confirm whether your payment can be used.",
    "Professor Allen: Should universities require students to take a physical education course? Erin: It encourages activity. Kai: Mandatory classes may not suit every student's needs. Explain your position."
  ],
  [
    "Travel",
    [
      "The hotel confirmed that our room would be ready by noon.",
      "We had been travelling for six hours before we stopped for lunch.",
      "Could you tell me where the luggage storage area is?",
      "The tickets can be exchanged if the request is made in advance.",
      "I would rather take a direct flight than change planes twice.",
      "The guide advised us to carry a copy of the booking confirmation.",
      "By next Friday, they will have visited three different cities.",
      "The museum was more crowded than we had anticipated.",
      "It was the unexpected delay that caused us to miss the tour.",
      "Having checked the departure board, we went to the correct gate."
    ],
    "You booked a guided city tour, but the organiser changed the departure time without notifying you. Email the company. Describe the missed tour, ask for an alternative and request confirmation of the new arrangements.",
    "Professor Brooks: Is independent travel more educational than organised tours? Josh: Travelling alone requires problem-solving. Sara: Guides provide historical context. Contribute a supported view."
  ],
  [
    "Science education",
    [
      "The experiment was repeated to check whether the result was reliable.",
      "The students are learning how to interpret the measurements.",
      "If we change two variables at once, the results may be misleading.",
      "All samples must be labelled before they are placed in storage.",
      "The researcher explained why the original hypothesis had been rejected.",
      "There were fewer participants in the second trial than expected.",
      "The equipment should have been calibrated before the first measurement.",
      "What we observed was consistent with the earlier prediction.",
      "Only when the experiment ended were the results compared.",
      "The findings suggest that additional research may be necessary."
    ],
    "You missed a laboratory demonstration because the timetable was updated after you checked it. Email your instructor. Explain the situation, ask how to catch up and suggest a way to receive future updates.",
    "Professor Singh: Should universities devote more introductory science time to experiments rather than lectures? Eva: Experiments make concepts tangible. Ryan: Lectures establish essential theory. Offer your view."
  ],
  [
    "Art and culture",
    [
      "The exhibition includes paintings that have never been shown publicly.",
      "The artist has been working on the sculpture for several months.",
      "We were asked not to touch the objects on display.",
      "I would have enjoyed the performance more if the seats had been better.",
      "The gallery is expected to reopen at the beginning of spring.",
      "The film was not nearly as predictable as I had imagined.",
      "Could you recommend a book about the history of this building?",
      "The curator explained how the collection had been assembled.",
      "Although the tickets were expensive, the concert was worth attending.",
      "It was the lighting that made the installation particularly effective."
    ],
    "Your student art group has been assigned a small exhibition area that cannot accommodate its planned works. Email the gallery coordinator. Explain the issue, propose an alternative layout and request a meeting.",
    "Professor James: Should museums make their collections available online for free? Rose: It expands access. Daniel: Digital displays require funding and maintenance. Develop your own argument."
  ],
  [
    "Community projects",
    [
      "The organisers have invited residents to attend a planning meeting.",
      "We need to decide how the remaining funds should be spent.",
      "Anyone who wants to volunteer can complete the form online.",
      "The hall would be available if the previous event were cancelled.",
      "Several neighbours complained that they had not received the notice.",
      "The committee has been discussing the proposal since last month.",
      "The equipment must not be left outside overnight.",
      "By sharing resources, the groups were able to reduce their costs.",
      "What began as a small project eventually attracted dozens of volunteers.",
      "I would appreciate it if you could send me the updated list."
    ],
    "You volunteered for a community repair event, but the organiser assigned you a task you have not been trained to do. Email them, describe your concern, offer a suitable alternative and ask about training.",
    "Professor Patel: Should local governments fund volunteer-led projects? Finn: Volunteers understand local needs. June: Public funds need consistent accountability. Contribute your reasoning."
  ],
  [
    "Housing",
    [
      "The apartment that we viewed yesterday is close to the station.",
      "The heating had stopped working before the technician arrived.",
      "Residents are expected to keep the shared entrance clear.",
      "We would prefer a room with enough space for two desks.",
      "I asked the landlord whether the rent included electricity.",
      "The furniture will be delivered as soon as the payment is confirmed.",
      "If the window were properly sealed, the room would be warmer.",
      "The building has been inspected twice since the renovation began.",
      "There is little point in replacing the lock without notifying the residents.",
      "The sooner the leak is repaired, the less damage it will cause."
    ],
    "The heating in your student accommodation has been unreliable for several days. Email the accommodation office. Describe the problem, explain its effect and request a repair appointment.",
    "Professor Wilson: Should student residences offer more shared facilities or more private space? Julia: Shared areas encourage friendships. Mark: Private space helps students rest and study. Add your position."
  ],
  [
    "Academic writing",
    [
      "The introduction should explain why the research question is important.",
      "I have not yet decided which argument to develop first.",
      "The sources cited in the paper must be listed accurately.",
      "The tutor suggested that I remove the unnecessary repetition.",
      "Having read the feedback, I rewrote the final paragraph.",
      "The conclusion was clearer than the one in my first draft.",
      "If the evidence were stronger, the claim would be more convincing.",
      "We were advised to distinguish observations from interpretations.",
      "What the author means by this term is not entirely clear.",
      "The essay would have been stronger if it had included a counterargument."
    ],
    "You received feedback on an essay but cannot understand two comments. Email your instructor. Identify the confusing points, describe what you have tried and request a short meeting or clarification.",
    "Professor Grant: Should first-year courses emphasise writing across all subjects or leave writing instruction to specialised classes? Alice: Subject-specific practice helps. Noah: Specialists can teach transferable techniques. Explain your view."
  ],
  [
    "Weather",
    [
      "The outdoor event will take place unless the weather becomes dangerous.",
      "The forecast predicted that temperatures would fall during the night.",
      "We have been experiencing unusually strong winds this week.",
      "The paths were slippery because the rain had turned to ice.",
      "Had we checked the forecast, we would have brought waterproof coats.",
      "The organisers are considering whether to postpone the competition.",
      "There was less snow in the mountains than the report had suggested.",
      "The storm caused the electricity supply to be interrupted.",
      "It is unlikely that the fog will clear before sunrise.",
      "The students waited indoors until it was safe to leave."
    ],
    "A field trip was cancelled due to severe weather, but you already paid for transport. Email the trip coordinator. Ask about rescheduling, the payment and how students will receive updates.",
    "Professor Foster: Should universities cancel classes more readily during severe weather? Ella: Safety should come first. Adam: Frequent cancellations disrupt learning. Explain how you would balance these concerns."
  ],
  [
    "Money and planning",
    [
      "The total cost was higher than we had originally estimated.",
      "We have saved enough money to replace the broken printer.",
      "The students were asked to submit their expense forms by Monday.",
      "If we bought the materials in bulk, we could reduce the cost.",
      "The refund should appear in your account within five working days.",
      "I would like to know whether the price includes delivery.",
      "The committee has approved the revised budget for the next semester.",
      "Not all of the equipment purchased last year is still in use.",
      "The project cannot begin until the necessary funding has been secured.",
      "We decided against buying the more expensive model."
    ],
    "A student organisation charged you twice for the same event. Email its treasurer. Explain what you noticed, mention the evidence you can provide and ask for a refund timeline.",
    "Professor Wright: Should colleges teach personal budgeting as part of orientation? Lily: Financial literacy supports independence. Eric: Students have different needs and schedules. Contribute a reasoned opinion."
  ],
  [
    "Communication",
    [
      "The speaker asked us to write down our questions before the discussion.",
      "I am not sure whether my previous message reached the organiser.",
      "The instructions could have been explained more clearly.",
      "She has become much more confident since joining the debate club.",
      "We agreed to meet again once everyone had reviewed the proposal.",
      "Would you mind repeating the last part of your explanation?",
      "The announcement was sent to everyone who had registered.",
      "If the message had included a date, we would not have been confused.",
      "What made the presentation effective was the use of concrete examples.",
      "The more carefully you listen, the easier it becomes to respond."
    ],
    "Your group received conflicting instructions about a presentation deadline. Email the course coordinator. Explain the discrepancy, ask for the correct deadline and request that the entire group be notified.",
    "Professor Hall: Should group projects assess communication skills separately from the final product? Zoe: Communication shapes teamwork. Max: Assessment can become subjective. State and support your position."
  ],
  [
    "Research ethics",
    [
      "Participants must understand how their personal information will be used.",
      "The survey was designed to collect answers without identifying respondents.",
      "The team decided not to publish the photographs without permission.",
      "Had the consent form been clearer, fewer questions would have arisen.",
      "The results should be reported even when they contradict expectations.",
      "Researchers who collect sensitive data need appropriate safeguards.",
      "The information will be deleted once the analysis has been completed.",
      "We asked whether the interviews could be recorded anonymously.",
      "It is essential that participants be allowed to withdraw voluntarily.",
      "The study was revised after the reviewers raised ethical concerns."
    ],
    "You received a survey invitation that does not explain how your responses will be stored. Email the research coordinator. Ask about anonymity, data retention and your ability to withdraw.",
    "Professor Ahmed: Should universities require students to complete a research ethics module before collecting any participant data? Rita: It prevents avoidable mistakes. Luke: Requirements should reflect the level of risk. Contribute your view."
  ],
  [
    "Education",
    [
      "The course is designed for students who have never studied economics.",
      "I have been trying to improve my pronunciation through daily practice.",
      "The assignments should be submitted before the platform closes.",
      "The lesson would have been easier if we had reviewed the vocabulary first.",
      "Our teacher explained how the final grade would be calculated.",
      "There are fewer students in the evening group than in the morning group.",
      "The resources that you recommended have been particularly useful.",
      "Only after completing the exercise did I understand the rule.",
      "We would like to know whether the sessions will be recorded.",
      "Students are encouraged to revise the areas they find most difficult."
    ],
    "A class you enrolled in has changed from an evening to a morning schedule. Email the academic office. Explain your conflict, ask about another group and request confirmation of whether your registration can be transferred.",
    "Professor Scott: Should students be allowed to choose more elective courses in their first year? Helen: Choice increases motivation. Jack: A common foundation can prevent gaps. Add your perspective."
  ],
  [
    "Engineering design",
    [
      "The prototype was tested under several different operating conditions.",
      "The engineers are trying to determine why the component failed.",
      "If the material were lighter, the device would be easier to carry.",
      "The safety checks must be completed before the machine is switched on.",
      "We have already replaced the parts that were damaged during transport.",
      "The report explains how the design could be improved.",
      "The new model consumes less energy than its predecessor.",
      "Had the measurements been more accurate, the assembly would have fitted.",
      "The team is considering whether to change the shape of the housing.",
      "What matters is that the final device performs reliably."
    ],
    "You discovered that the materials ordered for your engineering project do not match the specification. Email the workshop manager. Describe the mismatch, explain the effect on testing and ask how replacements can be arranged.",
    "Professor Lee: Should engineering courses focus on physical prototypes or computer simulations? Nina: Building reveals practical constraints. Victor: Simulations enable rapid iteration. Contribute a supported argument."
  ],
  [
    "Events",
    [
      "The organisers have arranged for extra seating near the entrance.",
      "Guests who arrive after the performance begins must wait outside.",
      "The venue would have been too small without the additional room.",
      "I asked whether the registration fee included lunch.",
      "The speakers were informed that the schedule had been changed.",
      "The final programme will be available as soon as it is approved.",
      "There were not enough microphones for all the panel members.",
      "Having completed the registration, we collected our name badges.",
      "It was the unexpected number of visitors that caused the delay.",
      "We look forward to welcoming everyone to the conference."
    ],
    "You registered as a volunteer for an academic conference but have not received your assignment. Email the organiser. Mention your availability, ask what your duties will be and request arrival instructions.",
    "Professor Young: Should universities host more public academic events? Carla: They connect research with communities. Peter: Organising them requires staff time and funding. Offer your opinion."
  ],
  [
    "Personal organisation",
    [
      "I have been using a calendar to keep track of my deadlines.",
      "The tasks that take the longest should be scheduled first.",
      "If I had checked my timetable, I would not have missed the meeting.",
      "The notes need to be organised before we begin revising.",
      "She suggested setting aside time for unexpected problems.",
      "We are trying to find a routine that suits everyone.",
      "The appointment was moved because the original time was inconvenient.",
      "It is easier to concentrate when unnecessary notifications are disabled.",
      "What I find most difficult is estimating how long tasks will take.",
      "The earlier we start, the more time we will have to revise."
    ],
    "Your project team needs a shared timetable, but several members cannot access the current scheduling tool. Email the team leader. Describe the accessibility issue, propose a replacement and suggest a deadline for confirming availability.",
    "Professor Green: Should students be taught time management explicitly during their first semester? Rosa: Planning reduces stress. Ian: Students should develop individual methods. Add your view."
  ],
  [
    "Digital media",
    [
      "The video was edited to remove sections that repeated earlier points.",
      "The photographer asked us not to share the unapproved images.",
      "I have been following the podcast since its first episode.",
      "The file would be smaller if the resolution were reduced.",
      "Could you explain why the captions are missing from this recording?",
      "The report was published before all the figures had been checked.",
      "The website allows visitors to adjust the size of the text.",
      "Not until I watched the recording did I notice the missing detail.",
      "We should verify the source before sharing the article.",
      "The clearer the audio is, the easier it is to follow the discussion."
    ],
    "A lecture recording is missing captions and has distorted audio. Email the media support team. Describe the problem, explain why access matters and request a corrected version or transcript.",
    "Professor King: Should universities record every lecture? Bea: Recordings improve accessibility. Chris: Some students may skip live sessions. Discuss how recordings could be used responsibly."
  ],
  [
    "Relationships and teamwork",
    [
      "The group has agreed to divide the work according to individual strengths.",
      "We need to make sure that everyone understands the final decision.",
      "The disagreement could have been resolved with clearer communication.",
      "My colleague offered to help when she realised I was falling behind.",
      "If we had discussed the problem earlier, we might have avoided the delay.",
      "The person responsible for the design was absent from the meeting.",
      "Everyone was encouraged to contribute before the vote was taken.",
      "Although the deadline was close, the team remained well organised.",
      "What helped the group most was agreeing on specific responsibilities.",
      "I appreciate being given enough time to explain my point of view."
    ],
    "Two members of your project group have completed the same task while another task remains unfinished. Email the group leader. Explain the duplication, propose a redistribution of work and ask for a revised task list.",
    "Professor Stone: Should students choose their own project groups or be assigned to mixed groups? Fiona: Friends may communicate more easily. Raj: Mixed groups expose students to different working styles. Contribute your own position."
  ],
  [
    "Future plans",
    [
      "I hope to have completed the application by the end of this month.",
      "The university offers a programme that matches my interests.",
      "If I were accepted, I would need to arrange accommodation.",
      "The documents must be translated before they can be submitted.",
      "I have been researching scholarship opportunities for several weeks.",
      "Could you tell me when the next application period begins?",
      "The interview was scheduled after the admissions team had reviewed my file.",
      "The course would allow me to develop both theoretical and practical skills.",
      "What concerns me most is whether the qualification will be recognised.",
      "By this time next year, I will have made a decision about my studies."
    ],
    "You plan to apply for a university programme but the admissions page gives unclear information about a required document. Email the admissions office. Describe your situation, ask for clarification and request the relevant deadline.",
    "Professor Martin: Should students choose a degree primarily for career prospects or personal interest? Iris: Employment opportunities matter. Dan: Interest sustains motivation and learning. Add a reasoned contribution."
  ]
];
const discussionElaborations = [
  {context:'Libraries must balance limited budgets with the needs of readers who study in different ways and have unequal access to technology.',first:'Digital collections let students consult sources outside opening hours, and searchable files can make research faster. They can also be updated without replacing a physical copy.',second:'Printed materials remain useful when internet access is unreliable or when a book’s layout supports understanding. Some older works may also be unavailable in licensed digital formats.'},
  {context:'The decision affects both the cost of commuting and the practical distance between students’ homes and campus.',first:'A pass can make daily travel more affordable and may encourage students to leave their cars at home. This could reduce congestion around lecture buildings.',second:'Students who live far from reliable routes may still need another form of transport. A pass is less useful if buses do not run when classes begin.'},
  {context:'Food policy can influence students’ health, budgets and the range of services available on campus.',first:'Lower prices may help students choose balanced meals instead of relying on inexpensive snacks. Better access can also support concentration during long study days.',second:'Subsidies require funding that could otherwise support other student services. Colleges should check whether the programme reaches those who need it most.'},
  {context:'The choice raises questions about neighbourhood access, maintenance costs and how public space is shared.',first:'New gardens can bring green space to districts that have few outdoor facilities. They may also give residents opportunities to grow food and meet neighbours.',second:'Existing parks already serve many people and may need safer paths or better equipment. Creating more sites without a maintenance plan could waste public money.'},
  {context:'Universities must balance academic integrity with the ways students already use digital tools in everyday study.',first:'AI tools can help learners identify unclear sentences, generate practice questions and organise early ideas. Used carefully, they may make feedback available between classes.',second:'Submitting generated work can hide gaps in a student’s understanding. Clear rules should require students to explain their process and take responsibility for the final argument.'},
  {context:'The issue is especially important for students who need income while managing demanding course schedules.',first:'Employment can build communication skills and give students experience with deadlines and teamwork. A relevant job may also help them understand their future profession.',second:'Long shifts can leave less time for reading, assignments and rest. The value of work depends on whether students can keep a manageable schedule.'},
  {context:'Institutions need to consider whether one requirement can accommodate students with different abilities and circumstances.',first:'A shared course can introduce basic health knowledge and encourage students to develop regular activity. Some learners may discover an exercise they continue after graduation.',second:'A compulsory class may not suit people with health conditions, disabilities or demanding work schedules. Flexible alternatives would make the requirement fairer.'},
  {context:'The value of each approach depends on the traveller’s goals, experience and the time available.',first:'Independent travel requires people to solve problems when transport or plans change. It can also encourage them to speak with residents and make their own discoveries.',second:'A knowledgeable guide can explain historical details that visitors might overlook. Organised tours may also help people use limited time more effectively.'},
  {context:'The balance affects how well students connect theoretical knowledge with the methods used by scientists.',first:'Experiments allow students to observe results and notice unexpected patterns. Practical work can make abstract concepts easier to remember and discuss.',second:'Lectures provide the background needed to interpret results accurately. Without that foundation, students may complete an experiment without understanding what it demonstrates.'},
  {context:'The choice influences who can access collections and how museums preserve the experience of original objects.',first:'Online collections allow people in distant places to explore items without paying for travel. Digital access can also support teachers preparing lessons.',second:'Physical displays show scale, texture and relationships between objects in a shared space. Maintaining digital collections also requires staff time and technical support.'},
  {context:'The debate concerns both the local knowledge volunteers contribute and the responsibility attached to public money.',first:'Volunteers often understand local problems and can respond quickly. Small projects may test practical solutions before a larger programme is created.',second:'Public funding should include transparent budgets and clear measures of benefit. Without oversight, even well-intentioned projects may become difficult to evaluate.'},
  {context:'The design of student housing can influence daily routines, social contact and the ability to study privately.',first:'Shared kitchens and lounges create chances to meet people outside class. They may also help residents exchange information and support one another.',second:'Private areas are important for concentration, rest and personal routines. Some students need quiet space to manage work or study at unusual hours.'},
  {context:'Writing is used in many subjects, even when it is not the main learning objective.',first:'Regular practice across subjects helps students explain evidence and organise complex ideas. It also gives them chances to apply feedback in different contexts.',second:'Specialist classes can teach detailed techniques and provide focused instruction. However, students may not transfer those skills to other courses without guided practice.'},
  {context:'Universities must balance student safety with the disruption that changes to teaching schedules can cause.',first:'Cancelling classes early may prevent students and staff from travelling during dangerous conditions. Safety should take priority when reliable warnings are available.',second:'Frequent cancellations can delay projects and create problems for students with limited flexibility. Clear communication and alternative online work can reduce disruption.'},
  {context:'Students often make financial decisions before gaining experience with rent, bills and irregular income.',first:'A budgeting session can explain recurring costs and help students avoid common mistakes. Practical examples may make the information easier to use.',second:'Students have different financial situations and may not all need the same advice. Orientation time is limited, so optional workshops could be more suitable.'},
  {context:'Group assessment can shape how students divide work and respond when members contribute in different ways.',first:'Communication affects whether a group shares information, resolves problems and meets deadlines. Assessing it may encourage students to reflect on how they work together.',second:'Communication scores can become subjective if expectations are unclear. Instructors need observable criteria so that confident speakers are not automatically rewarded.'},
  {context:'Research involving people requires trust, even when the questions appear simple or the project carries little risk.',first:'A short module can introduce consent, confidentiality and the right to withdraw. Students may then recognise problems before collecting information.',second:'The amount of training should reflect the risk and complexity of a project. A brief survey may not require the same preparation as sensitive interviews.'},
  {context:'The first year is when students build foundations while beginning to identify their academic interests.',first:'Electives let learners explore subjects before choosing a specialisation. Early choice can increase motivation when students see a connection to their goals.',second:'A common foundation helps ensure that everyone develops essential knowledge. Too many early options may leave gaps that become difficult to address later.'},
  {context:'The choice can influence the skills students practise and the resources needed to complete a project.',first:'Physical prototypes reveal problems with materials, assembly and user handling. Building an object can expose constraints that are difficult to represent on a screen.',second:'Computer simulations allow teams to test many alternatives quickly and safely. They are especially useful when physical models are expensive or time-consuming.'},
  {context:'Public events may strengthen the relationship between universities and the communities that support them.',first:'Open events let residents learn how research affects everyday decisions. They can also give researchers feedback from people outside their academic field.',second:'Organising events requires staff time, suitable spaces and accessible communication. Universities should consider whether the expected public benefit justifies those costs.'},
  {context:'The transition to university often requires students to manage several deadlines without the structure of school.',first:'Planning strategies can help students divide large assignments into smaller steps. This may reduce last-minute pressure and make progress easier to monitor.',second:'People use different methods to organise their time, and one system will not suit everyone. Teaching should offer practical options rather than a rigid schedule.'},
  {context:'Lecture access is connected to inclusion, attendance and the ways students review complex information.',first:'Recordings help students who are ill, studying in another language or reviewing difficult explanations. Captions and transcripts can make them more accessible.',second:'Some students may rely on recordings instead of joining discussions in person. Teachers can explain how recordings support revision while keeping live participation meaningful.'},
  {context:'Group composition influences how ideas are shared, how conflict is resolved and how responsibilities are divided.',first:'Friends may communicate quickly because they already understand one another’s working habits. This can help a group begin a project with confidence.',second:'Mixed groups expose students to different perspectives and approaches. Clear roles and agreed deadlines can help prevent unequal participation.'},
  {context:'The decision can shape future opportunities as well as a student’s willingness to keep developing in a chosen field.',first:'Career prospects matter because graduates need stable work and may have financial responsibilities. Researching employment outcomes can make a choice more realistic.',second:'Personal interest can sustain effort when a subject becomes difficult. A programme that matches a student’s curiosity may support deeper learning over time.'}
];
function expandDiscussionPrompt(source,form){
  const extra=discussionElaborations[form],questionEnd=source.indexOf('?'),instructionStart=source.lastIndexOf('. ')+2;
  if(!extra||questionEnd<0||instructionStart<=questionEnd)return source;
  const professor=source.slice(0,questionEnd+1),core=source.slice(questionEnd+1,instructionStart-2).trim(),instruction=source.slice(instructionStart);
  const firstColon=core.indexOf(':'),secondColon=core.indexOf(':',firstColon+1);
  if(firstColon<0||secondColon<0)return source;
  const secondSpeakerStart=core.lastIndexOf('. ',secondColon)+2;
  const firstSpeaker=core.slice(0,firstColon+1),firstText=core.slice(firstColon+1,secondSpeakerStart).trim();
  const secondSpeaker=core.slice(secondSpeakerStart,secondColon+1),secondText=core.slice(secondColon+1).trim();
  const ensureEnd=text=>/[.!?]$/.test(text)?text:text+'.';
  return [professor,extra.context,firstSpeaker,ensureEnd(firstText),extra.first,secondSpeaker,ensureEnd(secondText),extra.second,instruction].join(' ');
}
const writingPracticeForms = writingExamSources.map(([topic,sentences,email,discussion],form)=>{
  const questions = sentences.map((answer,i)=>{
    const words=answer.replace(/[.!?]$/,'').split(' '), order=words.map((word,index)=>({word,index}));
    let seed=(form+1)*937+(i+1)*37;
    for(let j=order.length-1;j>0;j--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const k=seed%(j+1);[order[j],order[k]]=[order[k],order[j]];}
    if(order.every((x,j)=>x.index===j))order.reverse();
    const tokens=order.map(x=>x.word);
    return {type:'Build a Sentence',source:'Topic: '+topic,ask:'Arrange the words into a grammatical sentence.',tokens,answer,why:'Model sentence: '+answer+' Check subject–verb agreement, word order and clause structure.'};
  });
  questions.push({type:'Write an Email',source:email,ask:'Write your email. Address all requested points and use an appropriate tone.',why:'Self-review: clear purpose, appropriate greeting and closing, all requested details, logical organisation, accurate grammar and tone.'});
  questions.push({type:'Write for an Academic Discussion',source:expandDiscussionPrompt(discussion,form),ask:'Write a contribution to the discussion. Explain your position and support it with a specific reason or example.',why:'Self-review: relevant position, developed reasoning, specific support, connection to the discussion, coherent and accurate language.'});
  return questions;
});

/* Original worked responses. These illustrate one defensible approach. */
Object.assign(writingPracticeForms[0][10], {
 model: "Dear Archivist,\n\nI have an appointment to consult the local newspaper collection on Tuesday. Unfortunately, my research supervisor, who needs to help me assess the material, is available only on Thursday. Would it be possible to move our appointment to Thursday afternoon? We could arrive any time after one o'clock.\n\nI have already requested several newspaper volumes for Tuesday. Could you keep those materials reserved until our new appointment? If the volumes must be returned to storage, please let me know whether I should submit another request.\n\nThank you for helping us arrange the visit. I can send my booking reference if needed.\n\nBest regards,\nAlex",
 why: "The response identifies the existing appointment, explains why it must change, proposes a workable alternative and asks explicitly about the reserved volumes. The follow-up question anticipates a practical problem without assuming permission. The greeting, requests and closing fit correspondence with an archivist. This is an original example, not a scored ETS response."
});
Object.assign(writingPracticeForms[0][11], {
 model: "I would prioritise digital access for frequently used research materials while protecting the library's distinctive printed collections. Nina is right that remote access matters: a commuter should not have to travel to campus simply to check a citation. However, Omar's point about undigitised material suggests a useful way to allocate the remaining budget. Instead of buying printed copies of resources already available online, libraries could preserve local newspapers and other collections that students cannot consult elsewhere. For example, digitising an index to a fragile newspaper collection could help students identify relevant issues before requesting the originals. This approach improves access while preserving the evidence that makes the library valuable.",
 why: "The writer gives a specific spending priority, engages with both students and extends their ideas through an example involving an index and original documents. The example explains how digital access and physical preservation can complement each other. The position is qualified and developed through connected reasoning. This is one original response, not an official benchmark or guaranteed score."
});

// Original email examples in exam form order, starting with form 2.
const additionalExamEmailExamples = [
  [
    "Transport Team",
    "The 8:20 shuttle from West Hall reached campus after nine on three mornings this week. Several of us take the same chemistry class, and by the time we get to the lab we have missed the instructions for setting up our equipment.\n\nCould you try moving that departure fifteen minutes earlier for a week? I would be happy to record our arrival times so you can see whether the change helps before revising the printed timetable.",
    "Arrival times establish a recurring problem. Missing setup instructions gives the delay a concrete consequence, and the proposed trial can be evaluated."
  ],
  [
    "Ms Patel",
    "Thank you for arranging lunch for the workshop. Our order confirmation lists six dairy-free lunches, but the six boxes marked for our table all contain cheese sandwiches. We have set them aside with their labels attached.\n\nCould the caterer bring six suitable replacements to Room 12 before the lunch break ends at one? For our next workshop, should I confirm the dietary list directly with the caterer or send it to you for a final check?",
    "The writer identifies the discrepancy using the confirmation and labels, gives a delivery location and time, and asks who should verify the next order."
  ],
  [
    "Mr Chen",
    "Since the renovation crew fenced off the garden entrance, our recycling bins have been gone. Volunteers now have nowhere to put the cardboard trays from plant deliveries. Leaving them beside the shed makes it difficult to move wheelbarrows through the gate.\n\nCould we keep a covered collection bin by the side entrance while the work continues? Our Saturday volunteers can empty it. Do you know when the permanent bins will be accessible again?",
    "The example explains why the bins matter. The suggested location and collection arrangement make the temporary solution workable."
  ],
  [
    "Support Team",
    "When I follow the reset link for my course account, I see a blank page as soon as I select a new password. I requested a fresh link and tried a second browser, with the same result.\n\nMy first assignment is due tonight, and the submission page is inside the course. Could you tell me how to verify my identity and obtain a working reset link? I can stop by the help desk this afternoon if verification needs to be done in person.",
    "The sequence describes a reproducible error and prior troubleshooting. The deadline explains the urgency and the request leaves identity verification with support."
  ],
  [
    "Dr Lewis",
    "I am looking forward to the training on equipment booking and lab records. Unfortunately, Tuesday's booking session overlaps with my statistics exam, and Thursday's records session falls during a compulsory lab.\n\nI saw that the booking demonstration runs again on Friday. Could I join that group? For the records session, I could come in early on Wednesday and work through a sample entry with a supervisor. I would like to practise both procedures before my first shift.",
    "Each conflict has its own alternative. The final sentence ties the requests to preparation for the internship."
  ],
  [
    "Fitness Centre Team",
    "I selected the beginner swimming class on Saturday mornings, but my confirmation places me in the advanced group on Friday evening. I have only recently started swimming and still need help with basic breathing technique.\n\nCould you move my booking to the Saturday beginner group? The fee has already been charged to my card. Please let me know whether that payment can be transferred with the booking and whether I need to complete another form.",
    "The two class descriptions identify the booking error. The writer asks about both the transfer and the existing payment."
  ],
  [
    "Tour Team",
    "My confirmation for yesterday's walking tour said to meet at the station at ten. When I arrived at 9:45, the guide had already left. The ticket office told me the departure had been moved to nine, but I could find no update in my email.\n\nWould it be possible to use my ticket for the Sunday tour instead? If there is space, please send me the confirmed departure time and meeting point so I can arrive before the group leaves.",
    "The timeline explains the missed departure. The writer proposes a specific replacement and asks for the two details needed to attend."
  ],
  [
    "Professor Hall",
    "I missed the microscope demonstration on Monday. I had checked the timetable on Sunday evening and written down two o'clock. When I arrived, I learned the session had been moved to the morning.\n\nCould I attend the other lab group's demonstration or practise the setup during office hours? I want to be ready before we prepare our slides. Would it be possible to post future timetable changes as course announcements so students receive an alert?",
    "The account takes responsibility for catching up. It proposes two ways to learn the procedure and a practical channel for future changes."
  ],
  [
    "Gallery Team",
    "Our group measured the wall assigned to us yesterday. The three framed landscapes fit, but the two sculptures would block the walkway if we placed them in front as planned.\n\nCould we hang the landscapes together and move the sculptures to the alcove beside the entrance? We can bring a scale drawing showing the space around each piece. Would you have fifteen minutes on Thursday afternoon to look at the layout with us before we start installing?",
    "The physical constraint motivates a specific layout change. Offering a drawing gives the requested meeting a clear purpose."
  ],
  [
    "Repair Day Team",
    "I noticed that the rota lists me at the electrical repair table. I volunteered to help with bicycle maintenance and have never been trained to assess electrical equipment. I would feel comfortable checking tyre pressure and helping visitors register their bikes instead.\n\nCould I move to the bicycle table for this event? I would also like to learn how the electrical team works. Is there a supervised training session volunteers can attend before taking on that assignment?",
    "The writer describes the skills gap, offers an immediately useful role and asks about supervised preparation for future work."
  ],
  [
    "Accommodation Team",
    "The radiator in Room 214 has stopped heating several evenings this week. It warms up briefly in the afternoon but is cold again by bedtime. My roommate and I have been studying in the common room because our desks are beside the cold window.\n\nCould someone inspect the radiator this week? One of us will be home on Wednesday between two and five. If that time is already booked, please suggest another appointment so we can arrange access.",
    "The pattern of the fault and room number help staff arrange service. Its impact and a realistic access window support the request."
  ],
  [
    "Professor Reed",
    "I am revising my essay and would appreciate help with two margin comments. Where you wrote “scope” beside my introduction, do you mean I should focus on one city? I tried narrowing the title, but the examples still cover three regions.\n\nI am also unsure what “link back” means after my second quotation. I added a sentence explaining the quotation, but I cannot tell whether it connects clearly to my claim. Could I bring both revisions to office hours on Friday?",
    "The writer identifies each comment and describes a distinct revision attempt, giving the instructor specific material to discuss."
  ],
  [
    "Field Trip Team",
    "Thank you for letting us know about the cancellation before we travelled to the station. Is the department considering a replacement date for the coastal survey? I work on weekends and would like to arrange cover if the trip moves to Saturday.\n\nI have already paid the transport fee. Will it carry over to the new date, and what should I do if I cannot attend? Please let me know whether updates will come by email or through the course page.",
    "The email asks separately about rescheduling, treatment of the fee and the update channel. The work commitment explains why advance notice matters."
  ],
  [
    "Treasurer",
    "I bought one ticket for Friday's student concert. My bank statement now shows two completed charges of twelve pounds from the society on the same day, although I received only one ticket confirmation.\n\nI can send the booking reference and a copy of the two entries with unrelated details covered. Could you check the payment record and let me know when I should expect the extra charge to be refunded? Please tell me where to send the supporting documents.",
    "The amount, status and single confirmation clarify the discrepancy. The writer offers relevant evidence and asks for a refund timeline."
  ],
  [
    "Dr Evans",
    "Our presentation group is working from two different deadlines. The course page says slides are due on Monday at noon, while the handout distributed yesterday asks us to upload them by Friday evening. Two members are already rearranging work shifts to meet the earlier date.\n\nCould you confirm which deadline applies to our group? Once you have checked, would you post the date and time in the group announcement channel so everyone plans around the same instructions?",
    "Quoting both instructions makes the discrepancy easy to check. A group announcement would reach members who did not write the email."
  ],
  [
    "Research Team",
    "I am interested in your student travel survey. Before I decide whether to take part, could you clarify whether the survey records my university login or any other identifier alongside my answers?\n\nI would also like to know how long individual responses will be kept. If I change my mind after submitting the survey, is there a way to withdraw my response, and is there a deadline for doing so? Knowing this will help me decide what information I am comfortable sharing.",
    "The questions distinguish identification, retention and withdrawal. The writer asks whether removal is possible without assuming that anonymous responses can be traced."
  ],
  [
    "Academic Office",
    "I registered for evening statistics because I work at the campus café until noon. The updated timetable places my class at nine in the morning, when I am scheduled to open the café.\n\nIs there another statistics group meeting after one o'clock that still has space? If so, could you confirm whether my existing registration can be moved to it and whether the coursework I have submitted will follow me? I can provide my current group number if needed.",
    "The time constraint defines which groups would work. The request covers both availability and the practical effect of transferring registration."
  ],
  [
    "Workshop Team",
    "The aluminium strips delivered for our project are two millimetres thick. Our order specifies three millimetres, and our test compares strips of the same thickness under different loads. Using this batch would introduce a second difference and make the comparison hard to interpret.\n\nCould you tell us how to exchange the unopened pack for the specified stock? We can bring the delivery label and order sheet to the workshop tomorrow. Please let us know whether replacement strips are available before Friday's test.",
    "The explanation connects the material discrepancy to the validity of the test. The proposed exchange includes evidence and the relevant deadline."
  ],
  [
    "Conference Team",
    "I registered to volunteer at the education conference and am available on Saturday from eight in the morning until two. I received the registration receipt but have yet to receive a shift assignment.\n\nCould you tell me which duties I should prepare for? I would be happy to help with check-in or guide visitors between sessions. Please also confirm which entrance volunteers should use, when I should arrive and whom I should report to when I get there.",
    "The availability window helps the organiser allocate a shift. The email separates the role request from arrival logistics."
  ],
  [
    "Maya",
    "Three team members can open our scheduling link, but the others get a message asking for a paid account before they can enter their hours. The current grid therefore makes it look as though half the team is unavailable all week.\n\nCould we use a table in our shared course document instead? Everyone has already edited that file. I can add a row for each person today. Could we ask everyone to mark their available times by Thursday at six so we can book a room on Friday?",
    "The writer distinguishes missing entries from actual unavailability, proposes a tool the team can access and gives the deadline a purpose."
  ],
  [
    "Media Support Team",
    "In the recording of Monday's economics lecture, the sound breaks up during the explanation of the demand graph, and the caption menu has no English track. I can see the lines move but cannot work out which change the lecturer is describing.\n\nCould you upload a corrected recording with captions? If that will take time, a transcript of the graph explanation would help me complete this week's problem set. I can send the time stamps for the affected section.",
    "The example identifies precisely what information is inaccessible. The request gives support a primary remedy and a useful interim option."
  ],
  [
    "Sam",
    "When we combined our files today, I noticed that Lee and I had both produced the same interview summary. The results table is still empty, so we are missing the evidence the presentation depends on.\n\nCould Lee combine the best parts of our summaries while I prepare the table from the interview notes? That would give us one clear account and cover the missing task. If that works, could you circulate a revised list with one person responsible for each remaining item?",
    "The writer identifies both the duplicated and missing work. The redistribution gives each person a concrete responsibility and the revised list can prevent a repeat."
  ],
  [
    "Admissions Team",
    "I am finishing a technical college diploma in June and would like to apply for your computing programme. The application page asks for a final transcript, but my college can issue only a current transcript until my course ends.\n\nMay I upload the current transcript with a letter stating my expected graduation date? If that is acceptable, please confirm the deadline for sending the final document and whether it should be uploaded through the same portal. I would like to request the correct paperwork from my college in time.",
    "The applicant explains why the requested document is unavailable, proposes a specific substitute and asks for the final submission deadline."
  ]
];
additionalExamEmailExamples.forEach(([recipient, body, why], index) => {
  Object.assign(writingPracticeForms[index + 1][10], {
    model: `Dear ${recipient},\n\n${body}\n\nBest regards,\nAlex`,
    why
  });
});

// Original discussion contributions and commentary for forms 2 through 24.
const additionalExamDiscussionExamples = [
  [
    "Before the university buys either parking spaces or passes, I would ask commuters to map the last leg of their journey. Leo's concern might have an inexpensive solution. Suppose several students drive twenty miles but all pass the same railway station. A free rail pass and a morning shuttle from the station could let them leave their cars there. A bus pass on its own would sit unused if the first bus arrived halfway through a lecture. I would try the station connection for one semester and count how many former drivers actually use it before committing money to a new car park.",
    "The station example explains how route design affects whether a pass changes travel behaviour. Actual use provides a basis for the spending decision."
  ],
  [
    "I would subsidise one filling lunch each day and make it available to anyone with a student card. A special queue for students who qualify for assistance might discourage the very people Ava wants to reach. Imagine having to explain your family's finances to a cashier while your classmates wait behind you. A single advertised price avoids that problem. Ben raises a fair question about cost, so I would start with one dish in the busiest dining hall. The college could track how many portions sell and how much food is left before deciding whether a second location is worth funding.",
    "The writer adds a concern about privacy at the point of sale. A limited trial addresses cost while retaining broad access."
  ],
  [
    "I would give priority to neighbourhoods where residents cannot reach any usable green space on foot. That rule might sometimes favour an old park. A playground on the other side of a busy road may look close on a map, yet a safer entrance could make it available to dozens of families for the first time. Elsewhere, Ana's proposal for a small garden on an empty lot could be the better investment. I would ask residents to walk the suggested routes with planners before the city spends the money. Their experience could reveal barriers that a simple count of parks misses.",
    "A walking-access criterion resolves the choice in different neighbourhoods. The road example shows why counting sites alone gives incomplete evidence."
  ],
  [
    "I would allow an AI tool during revision if students first produce a draft that expresses their own argument. In my history class, for example, a tool could flag a paragraph where the connection between a quotation and my conclusion was hard to follow. I would still have to reread the source and decide what the quotation actually supports. That distinction matters to me because a polished paragraph can conceal an interpretation I cannot defend. To address Tom's concern, the instructor could ask us to submit one suggested change we rejected and explain why. That would make our judgment visible in the final assignment.",
    "The history example distinguishes feedback from responsibility for interpretation. Explaining a rejected suggestion gives the teacher evidence of independent judgment."
  ],
  [
    "I think the most important feature of a student job is whether the hours are predictable. Two short shifts that finish at six can fit around a course much more easily than one shift that might end at six or at midnight. In the second case, even the evening before work becomes difficult to plan. Mia is right to worry about study time, but simply counting hours misses that uncertainty. If my university wanted to encourage part-time work, I would ask campus employers to publish shifts before students choose their lab groups. Students could then decide whether a particular job fits their actual week.",
    "The response develops predictability as a separate consideration and shows how two nominally manageable schedules can have different consequences."
  ],
  [
    "I would require universities to offer a range of activity courses and leave participation voluntary. My concern is that a compulsory course could measure a student's timetable more accurately than their willingness to exercise. A commuter who cycles to campus and cares for a child after class might already be active but unable to attend a scheduled session. Erin's point about discovering an enjoyable activity still deserves attention. I would offer short introductory sessions during the first few weeks and allow students to borrow equipment afterwards. That would help a beginner turn a good first experience into a habit without adding a graduation requirement.",
    "A commuter example tests the fairness of a requirement. Equipment loans extend the benefit of introductory sessions beyond orientation."
  ],
  [
    "For a first visit to a historic city, I would choose a short guided walk followed by time on my own. A guide might show me how to recognise the outline of a former city wall in a modern street. The educational part would continue after the tour if I tried to trace the wall through another neighbourhood and checked my guess against a map. Sara's historical context would give me a question worth investigating, while independent travel would let me discover where my first explanation failed. With only a guided itinerary I might remember the route but never practise making that judgment myself.",
    "The city-wall example gives the guided and independent phases different learning purposes and connects them in a single investigation."
  ],
  [
    "I would replace part of one lecture each week with a short experiment built around a prediction. Before seeing two paper shapes fall, students could write down which one they expect to reach the floor first and explain why. After the demonstration, the instructor could ask which part of their explanation still fits what they saw. That last step matters as much as handling the materials. Ryan is right that observations need interpretation, but a prediction gives students a reason to listen closely to the theory that follows. I would keep lecture time for that explanation and spend less of it presenting examples students never get to test.",
    "The proposed sequence links prediction, observation and interpretation. It also identifies which existing class time would be reallocated."
  ],
  [
    "I favour free online access, particularly to objects museums rarely have room to display. For a student researching household tools, six photographs of ordinary kitchen implements might be more useful than a virtual tour of the museum's most famous room. That student could compare wear marks and handles across objects that would otherwise stay in storage. Daniel's concern about cost suggests starting with small groups of related objects, each photographed beside a scale and accompanied by a brief description. A coherent group would let people investigate a question immediately while the museum learns how much staff time a larger collection would require.",
    "The response identifies a distinctive benefit of access to stored objects. A phased collection answers the cost concern and still supports meaningful comparison."
  ],
  [
    "I would fund volunteer projects in stages. A neighbourhood group that wants to repair bicycles could receive enough for tools and one trial afternoon. Before a second grant, the group could show how many bicycles were repaired, what kinds of repairs volunteers had to turn away and what the next grant would pay for. June is right that residents deserve an account of public spending. However, asking volunteers to predict a year's demand before they have held a single event could reward people who write convincing applications rather than people who understand the neighbourhood. A small first grant would give both sides better evidence.",
    "The bicycle event illustrates what a trial can establish. The writer also explains how imposing a large application burden could distort funding decisions."
  ],
  [
    "I would protect quiet sleeping space first and then spend the remaining budget on a shared kitchen that residents actually need to use. An elaborate lounge might stay empty because entering it can feel like announcing that you want company. Preparing dinner gives people a reason to be there even when they know nobody. Someone can ask to borrow a pan, have a short conversation and leave without feeling awkward. That seems a more reliable route to the friendships Julia describes. Keeping the kitchen away from bedroom doors would also allow someone coming off a late shift to cook without waking the whole floor.",
    "The kitchen example explains how routine activity creates low-pressure social contact. Its location accounts for residents with different schedules."
  ],
  [
    "I would teach writing in first-year subject courses, with a writing specialist helping instructors design the assignments. A biology student and a history student may both hear that a paragraph needs more evidence, yet the next step is quite different. One may need to report variation across measurements, while the other may need to ask who produced a letter and for what audience. A general writing class can introduce the principle, but it cannot anticipate every decision a beginner will face. I would have students revise a short passage after feedback from their subject instructor so they can see exactly how stronger evidence changes a conclusion.",
    "The paired examples explain why general advice needs disciplinary application. Revision makes the proposed teaching approach concrete."
  ],
  [
    "A university should decide early enough to protect the people with the longest journeys. An announcement at eight might be timely for someone in a residence hall and arrive an hour too late for a commuter. I would set an evening review time when severe weather is forecast and publish the next decision time even if conditions remain uncertain. Adam's concern about disruption matters especially for labs, where an online worksheet cannot replace using the equipment. Departments could reserve a make-up period for those sessions. That way the university could suspend travel promptly without asking students to choose between a safe journey and essential practical work.",
    "The commuter example adds a timing issue. A reserved lab period addresses a specific educational cost of cancellation."
  ],
  [
    "I would include a brief budgeting exercise in orientation and make follow-up advice optional. The exercise I would have liked as a new student is a calendar showing when money arrives and when bills are due. A month's income can cover a month's costs on paper and still leave you unable to pay rent on the first day if your wages arrive on the fifth. Working through that example would take little time and would apply to students with very different incomes. Eric's concern becomes more important when people discuss their own circumstances. Private appointments would let them do that without sharing personal numbers with strangers.",
    "The timing example adds a concept beyond listing expenses. The distinction between a common exercise and private advice addresses differing needs."
  ],
  [
    "I would assess communication separately, using decisions the team can document. A classmate of mine rarely spoke first in meetings, but she noticed that two people were analysing different versions of the same dataset. Her short message saved the group from combining incompatible results. If an instructor judged communication by time spent speaking, her contribution would almost disappear. I would ask each team to submit one example of a misunderstanding it resolved and identify what each member did to resolve it. That gives the instructor something concrete to evaluate while leaving room for effective communication through writing, listening or asking one well-timed question.",
    "A quiet teammate's intervention exposes a weakness in participation counts. The proposed evidence captures the effect of communication on the work."
  ],
  [
    "I would require a short common module before students contact participants. The hardest part for a beginner may be realising that a seemingly ordinary question could identify someone. For example, a class survey might omit names but ask for both degree programme and year of study. In a small department, one combination could point to a single person. Students should encounter that possibility while they can still change their questions. Luke's proposal makes sense for the next stage. A class counting anonymous preferences might proceed after a brief check, while a project collecting personal accounts would need further preparation tailored to the interviews.",
    "The example explains why a minimum requirement matters even for simple surveys. The second stage connects training intensity to project risk."
  ],
  [
    "I would reserve one place in a first-year timetable for an elective and protect that place from being filled by extra compulsory work. A student considering engineering might try drawing and discover an interest in communicating how a machine fits together. That experience could help the student choose a later design course without delaying mathematics or physics. Jack's concern would persuade me to limit particular combinations if they block a prerequisite, but it would not persuade me to postpone all exploration. Asking students to choose a specialisation before they have tried anything outside the core makes that decision depend too heavily on what they happened to study at school.",
    "The engineering example connects exploration with a later choice. The prerequisite condition gives the policy a clear limit."
  ],
  [
    "I would organise a design course around a disagreement between a simulation and a prototype. Students could simulate several shelf brackets and build the one their model predicts will bend least. If the bracket twists at its mounting point, the interesting question is which assumption allowed the model to overlook that movement. Students could revise the model and compare its new prediction with another measurement. Victor's rapid iteration then serves a precise purpose, and the workshop session does more than confirm a result already shown on screen. I would assess the explanation of the discrepancy because it reveals what students understand about both methods.",
    "A bracket test gives simulation and construction complementary roles. Assessing the discrepancy targets the reasoning the proposed course should develop."
  ],
  [
    "I would support more public events if community groups helped choose the questions. A lecture on urban heat might attract specialists, while a session built around a neighbourhood association's question about an unshaded bus stop could bring in residents who seldom visit campus. Researchers could explain what their temperature measurements show, and residents could point out that the stop is busiest after the measurement team leaves. Both groups would have something to contribute. To address Peter's concern about staff time, I would try one partnership for a semester and ask whether the participants used anything they learned before adding more events.",
    "The bus-stop scenario shows two-way exchange and gives a concrete test of whether another event is worth organising."
  ],
  [
    "I would teach time management once students have received their first real assignments. During orientation, a sample calendar can look perfectly sensible because none of its deadlines feel urgent yet. Two weeks later, a student might have a lab report and an essay due on consecutive days. Working backwards from those dates could reveal that the library visit for the essay needs to happen before the lab results are available. Ian is right that students need their own methods. I would let them use paper, a phone or a spreadsheet and ask only that they identify one conflict and schedule a realistic first step.",
    "The timing of instruction is justified through overlapping deadlines. A common outcome leaves the choice of planning tool to the student."
  ],
  [
    "I would record the explanation portion of most lectures and give instructors a clear way to pause recording during sensitive discussions. A student reviewing a complicated proof could replay the moment a new assumption is introduced. That benefit does not require permanently capturing a classmate's personal example in the conversation afterwards. Bea's point about access also matters when recording is paused. I would ask the instructor to post a short summary of the concepts raised in discussion without attributing comments to individuals. Students who miss the session could follow the reasoning, while those in the room could participate without worrying about where their words might circulate.",
    "The proposed pause distinguishes instructional access from recording personal contributions. A concept summary addresses the gap created by the pause."
  ],
  [
    "I would assign groups after asking students when they can meet and which skills they want to practise. A mixed group has little chance to benefit from its differences if its members never share an available hour. Once schedules are compatible, an instructor could put an experienced editor with someone who wants to learn editing and have them exchange roles halfway through the project. That would give Raj's argument about different working styles a practical consequence. I understand why friends might start faster, but a group that always relies on the same friend to edit every report can finish efficiently while only one person learns the skill.",
    "The response supplies two grouping criteria and explains why rotating roles can spread learning beyond the strongest contributor."
  ],
  [
    "I would use career prospects to identify several financially realistic options and then let interest guide my final choice. A salary figure tells me little about whether I can tolerate the work required to qualify for a job. If I were choosing between two computing degrees, I would try a small task from each, such as debugging a program or analysing survey data. The task I willingly returned to after getting stuck would tell me something a programme brochure could not. Iris is right that employment matters, but curiosity can affect whether I build the skills and portfolio that make those employment opportunities attainable.",
    "The writer turns two competing priorities into a decision process. The trial tasks explain how interest could affect eventual employability."
  ]
];
additionalExamDiscussionExamples.forEach(([model, why], index) => {
  Object.assign(writingPracticeForms[index + 1][11], { model, why });
});

// Dialogue cues and feedback for the 24 sentence-building sets.
const sentencePracticeNotes = [
  [
    "I need old newspapers for my history project. Did anyone help you find them?",
    "After showed us, the embedded question uses statement order: the archived newspapers were kept. The passive focuses on their location."
  ],
  [
    "I am trying to read this journal from home. Ask the librarian a polite question about access.",
    "Could you tell me introduces the question. After whether, keep the subject this journal before is."
  ],
  [
    "Should I send the library another request for those articles?",
    "Have already requested reports a completed action relevant now. That you recommended identifies the articles.",
    "We already have requested the articles that you recommended."
  ],
  [
    "Can I use either computer in the reading room?",
    "Neither of the computers is the subject. Is working agrees with neither in this formal model."
  ],
  [
    "Can I keep the documents until tomorrow?",
    "Must be returned is a modal passive. Before the archive closes gives the deadline."
  ],
  [
    "Why didn't you book a desk for the event?",
    "Would have reserved describes an unreal past result. Had known states the missing condition."
  ],
  [
    "Has the quality of the catalogue improved?",
    "Errors are countable, so fewer is appropriate. Did stands for contained in the comparison with last year."
  ],
  [
    "Were the pages damaged because the book was old? Begin by acknowledging its age.",
    "Although introduces a concession. The main clause reports the unexpectedly good condition of the pages."
  ],
  [
    "What would you like me to do about the schedule?",
    "After let me, use the bare verb know. The clause beginning with when describes the point at which notification is wanted."
  ],
  [
    "Was anything about the search for the record unexpected?",
    "What surprised me most functions as the subject of was. How quickly introduces the detail that caused the surprise."
  ],
  [
    "Where should we go to catch the shuttle?",
    "Leaves from introduces the departure point. Opposite the sports centre identifies which entrance."
  ],
  [
    "Someone is standing at the bus stop. Ask about the duration of their wait.",
    "Place have before you in the direct question. Been waiting describes an activity continuing up to now."
  ],
  [
    "What instruction did the driver give you about your bags?",
    "Asked us takes an infinitive. Not to leave states what passengers were asked to avoid."
  ],
  [
    "Would safer paths change how anyone travels to campus?",
    "Would cycle describes a possible result. Had in the if-clause presents the safer paths as hypothetical."
  ],
  [
    "Why did our bus take a different route?",
    "Was changed reports the decision. Was being repaired describes work in progress that caused it."
  ],
  [
    "Did you manage to catch the last train? Start with the time of your arrival.",
    "By the time introduces the later event. Had already departed locates the departure earlier."
  ],
  [
    "Should we walk now or wait for a taxi? Compare the time involved.",
    "It takes less time introduces the comparison. The two alternatives are expressed with to walk and to wait."
  ],
  [
    "Which passengers have to renew their cards, and where?",
    "Whose connects passengers to their cards. Have expired agrees with cards, while must renew applies to passengers."
  ],
  [
    "When did the group set off again? Begin with the negative time expression.",
    "Fronted Not until the rain stopped triggers inversion in the main clause: did the group continue."
  ],
  [
    "Are you interested in using the new express service?",
    "The to in look forward to is a preposition. The next verb therefore takes the -ing form trying."
  ],
  [
    "Can someone avoiding dairy order anything at that restaurant?",
    "That contain modifies the plural dishes. No dairy products describes what those dishes exclude."
  ],
  [
    "Did you order another meal after all?",
    "Decided takes to cook. Rather than introduces the rejected alternative with the base form order."
  ],
  [
    "Why has she been so busy in the kitchen?",
    "Has been preparing connects earlier activity to the present. For the entire week can describe the period the lunches are intended to cover."
  ],
  [
    "Should I chop these vegetables straight away?",
    "Should be washed gives the first step in the passive. Before they are chopped establishes the order."
  ],
  [
    "You found an unwanted ingredient after buying the food. Express regret.",
    "After wish, had checked refers to a past action the speaker would now change. More carefully describes the checking."
  ],
  [
    "Can we make two loaves with the remaining flour?",
    "Enough comes before the noun flour. To make another loaf states the purpose for which the amount is insufficient."
  ],
  [
    "What would help a beginner follow this recipe?",
    "Easier to follow describes the recipe. With a few photographs supplies the hypothetical improvement."
  ],
  [
    "How did tasting the soup influence his decision? Start with the tasting.",
    "Having tasted places the tasting before the decision. The understood subject of tasted is he."
  ],
  [
    "What is the connection between menu variety and the number of people served?",
    "The paired comparatives relate two changes. The first clause describes increasing variety and the second describes the resulting reach."
  ],
  [
    "You have never used this kitchen scale. Ask politely for a demonstration.",
    "Would you mind takes an -ing form. Showing me is followed by how to use and the name of the device."
  ]
,

  [
    "Where did the volunteers do their cleanup?",
    "Collected takes litter as its object. Along the banks describes the route, and of the river identifies the banks."
  ],
  [
    "How could we reduce plastic waste at the event? Start with the proposed change.",
    "If everyone brought describes an imagined change. Would be wasted expresses its predicted effect in the passive."
  ],
  [
    "What do researchers want to know about the new garden?",
    "How much water introduces the quantity being measured. Inside that clause, the new garden is the subject of saves."
  ],
  [
    "What happened to the seedlings overnight?",
    "Were damaged puts the seedlings first. By introduces the cause, and unusually modifies cold."
  ],
  [
    "What should we do about the containers before collection day?",
    "Ought takes to replace. Before the next collection sets a deadline for that action."
  ],
  [
    "Has the road closure made any difference to the park?",
    "Has become describes a change up to now. Since introduces the past event that marks the start of that change."
  ],
  [
    "Do visitors have to follow a particular route through the reserve?",
    "Who visit the reserve identifies the people. Are asked to stay reports the instruction they receive."
  ],
  [
    "When did the team change its conclusion? Start with Only.",
    "After reviewing takes an -ing form. Fronted Only after requires did the team revise, with revise in the base form."
  ],
  [
    "Did we produce as much waste this month as we expected?",
    "Produced this month describes the waste. The singular head amount takes was, and lower compares amounts."
  ],
  [
    "What did you propose at the committee meeting?",
    "Suggested introduces a that-clause. Organise is the base form in a clause proposing an action."
  ],
  [
    "Do I need to keep checking for updates?",
    "Will notify states the future action. The time clause uses the present form is after when."
  ],
  [
    "Why can't you sign in to this account?",
    "Which password introduces an embedded question. Keep I before used inside it."
  ],
  [
    "Did the files finish transferring before the connection failed?",
    "Were being transferred describes an ongoing passive process. Failed marks the event that interrupted it."
  ],
  [
    "What should I do before I install the software?",
    "Back up is the two-word verb. Before installing refers to the same person who should make the backup."
  ],
  [
    "Why didn't the device start? Begin with the missing condition.",
    "Had been charged is a past perfect passive. Would have started describes the unreal past result."
  ],
  [
    "Have the developers dealt with the problems users mentioned?",
    "Reported by users modifies problems. Has fixed reports completed repairs relevant now."
  ],
  [
    "Do we have to replace the equipment whenever it breaks?",
    "Designed to be repaired expresses the intended treatment. Replaced shares the passive frame after rather than."
  ],
  [
    "How does the site your team built perform on phones?",
    "That we built identifies the website. Loads agrees with website, while more quickly describes its speed."
  ],
  [
    "Were you impressed by how easy the interface was? Start with Rarely.",
    "Fronted rarely triggers have I seen. The relative clause that is so easy to use describes the interface."
  ],
  [
    "What are you investigating about the service?",
    "Find out takes an embedded why-clause with statement word order. Keeps takes the -ing form restarting."
  ],
  [
    "What kind of person does the company want to hire?",
    "Look for means seek. Who can manage describes someone, and the modal can takes the base verb manage."
  ],
  [
    "How long have you worked here?",
    "Have been working links the starting point to the present. Since takes the starting point rather than a duration."
  ],
  [
    "What would have improved your interview?",
    "Would have gone better describes the unreal result. Had prepared identifies the past condition."
  ],
  [
    "Did the company offer her anything after the interview?",
    "She was offered makes the recipient the subject of the passive. A position is the thing offered."
  ],
  [
    "Ask the trainer politely about the content of the programme.",
    "Could you explain introduces the request. In the embedded question, the training programme comes before involves."
  ],
  [
    "Were questions welcome at the meeting?",
    "Encouraged takes an object followed by a to-infinitive: us to ask. During introduces the event."
  ],
  [
    "When does the report have to be ready?",
    "Needs to be finished describes a requirement in the passive. By the end of the day gives the latest completion time."
  ],
  [
    "Did anyone warn you about Friday's closure?",
    "Were not told reports missing information. Would be closed describes a future situation from a past viewpoint."
  ],
  [
    "What quality matters most when choosing an applicant?",
    "What matters most is the subject of is. Whether introduces the issue on which the decision depends."
  ],
  [
    "Did his limited experience stop him from finishing? Begin by acknowledging his experience.",
    "Despite is followed by having little experience. The subject he also identifies who had little experience."
  ],
  [
    "How did the instructor suggest beginners start weight training?",
    "Recommended takes a that-clause here. Start names the proposed action; with introduces the equipment."
  ],
  [
    "Have you been sleeping normally recently?",
    "Have not been sleeping describes a recent pattern. As well as compares the quality of sleep with the speaker's usual experience."
  ],
  [
    "How does our new walking route compare with the old one?",
    "Shorter than introduces the comparison. The one stands for the route, and we used before identifies it."
  ],
  [
    "What instruction did the class give about feeling unusually dizzy?",
    "Should stop is followed by exercising, the activity to discontinue. If introduces the condition for stopping."
  ],
  [
    "Can we use the sports hall during the floor work?",
    "Will be closed gives the hall's future status. Is being replaced describes work in progress during that period."
  ],
  [
    "What did your friend ask about the swimming club?",
    "Whether introduces a reported yes-or-no question. Use I wanted in statement order, followed by to join."
  ],
  [
    "What is tomorrow's training plan if the weather changes? Mention the condition first.",
    "The if-clause uses the present improves for a future possibility. Will train states the planned result."
  ],
  [
    "Why was the class cancelled?",
    "Had fallen ill places the illness before the cancellation. Because connects the cause to the decision."
  ],
  [
    "How do regular breaks help with a long study session?",
    "Make it easier to concentrate uses it before the adjective. For long periods describes the duration of concentration."
  ],
  [
    "What should I consider when choosing an exercise routine?",
    "It introduces the evaluation important to choose. That fits your schedule modifies the singular noun routine."
  ],
  [
    "What did the hotel say about our room?",
    "Confirmed introduces reported information. Would be ready looks forward from the time of confirmation; by noon sets a deadline."
  ],
  [
    "How long had you been on the road when you stopped for lunch?",
    "Had been travelling measures the duration leading up to the past stop. For introduces the six-hour duration."
  ],
  [
    "Ask a staff member politely for directions to luggage storage.",
    "Could you tell me introduces a request. In the embedded where-clause, the luggage storage area comes before is."
  ],
  [
    "Can I exchange these tickets?",
    "Can be exchanged is a modal passive. If introduces the condition, and in advance says when the request must be made."
  ],
  [
    "Would you prefer a direct flight or two changes?",
    "Would rather takes the base form take. Than introduces the alternative using the parallel base form change."
  ],
  [
    "Should we bring proof of our booking? What did the guide say?",
    "Advised takes an object and a to-infinitive: us to carry. Of the booking confirmation identifies the requested copy."
  ],
  [
    "How many cities will they have seen by Friday? Put the deadline first.",
    "By next Friday establishes a future reference point. Will have visited counts visits completed by then."
  ],
  [
    "Was the museum as busy as you expected?",
    "More crowded than makes the comparison. Had anticipated places the expectation before the visit."
  ],
  [
    "Was it a booking mistake that made you miss the tour? Emphasise the actual cause.",
    "Placing the unexpected delay between it was and that singles it out as the cause. Caused us to miss links the delay to its consequence."
  ],
  [
    "How did you find the correct gate? Begin with what you checked.",
    "Having checked marks the earlier action. The subject we performed both the check and the walk to the gate."
  ],
  [
    "Why did the researchers repeat the experiment?",
    "Was repeated puts the experiment first. To check expresses purpose, and whether introduces the uncertainty."
  ],
  [
    "What skill are the students developing in the lab?",
    "Are learning describes the ongoing activity. How to interpret names the skill and takes the measurements as its object."
  ],
  [
    "Why should we change only one variable at a time? State the condition first.",
    "If we change gives the condition. May be signals a possible consequence without claiming the results must be wrong."
  ],
  [
    "Can we put the samples straight into storage?",
    "Must be labelled gives the required passive action. Before fixes its order relative to storage."
  ],
  [
    "Did the researcher explain the rejection of the first hypothesis?",
    "Why introduces the reason. Had been rejected is passive and places the rejection before the explanation."
  ],
  [
    "Did as many people take part in the second trial as expected?",
    "There were agrees with plural participants. Fewer compares a count, and than expected supplies the benchmark."
  ],
  [
    "What preparation did the team overlook before measuring?",
    "Should have been calibrated expresses an unfulfilled past expectation in the passive. Before sets the intended sequence."
  ],
  [
    "Did your observations agree with the prediction?",
    "What we observed forms the subject of was. Consistent with expresses agreement between the observation and the prediction."
  ],
  [
    "Did anyone compare the results during the experiment? Begin with Only.",
    "Only when fronts a restrictive time clause. The main clause inverts were and the results while retaining the passive compared."
  ],
  [
    "Have these findings settled the question?",
    "Suggest introduces an interpretation. May be necessary qualifies the need for further research."
  ]
,

  [
    "Have visitors seen all these paintings before?",
    "Have never been shown is passive. Have agrees with paintings inside the relative clause."
  ],
  [
    "Did the sculptor begin recently?",
    "Has been working connects the start of the work to now. For introduces its duration."
  ],
  [
    "Could visitors handle the exhibits?",
    "Not to touch reports a negative instruction after were asked."
  ],
  [
    "How did the seats affect your evening?",
    "Would have enjoyed imagines a different past result. Had been describes the unreal condition."
  ],
  [
    "When do people think the gallery will open again?",
    "Is expected takes the infinitive to reopen. At the beginning identifies a point in time."
  ],
  [
    "Did you guess the ending as easily as you expected?",
    "Not nearly as predictable as indicates a substantial difference from the earlier expectation."
  ],
  [
    "I want to learn about this building. Ask for a reading suggestion.",
    "Recommend takes a book as its object. About introduces the requested subject."
  ],
  [
    "What did the curator tell you about the collection?",
    "How introduces an embedded clause. Had been assembled places the assembly before the explanation."
  ],
  [
    "Was the concert worth the ticket price? Mention the price first.",
    "Although introduces the concession. Worth takes attending rather than an infinitive."
  ],
  [
    "Which feature made the installation work so well? Emphasise it.",
    "It was the lighting that focuses the answer. Made takes the installation and the adjective effective."
  ],
  [
    "How are residents being involved in planning?",
    "Invite takes the person invited and a to-infinitive naming the activity."
  ],
  [
    "What budget question is still open?",
    "How introduces the unresolved issue. Should be spent is passive because the funds receive the action."
  ],
  [
    "Where can a prospective volunteer sign up?",
    "Who wants to volunteer identifies the people. Can complete gives their option."
  ],
  [
    "Under what circumstances could we use the hall?",
    "Would be available gives the hypothetical result. Were cancelled is a passive condition."
  ],
  [
    "Why were some neighbours unhappy about the notice?",
    "Had not received places the missing delivery before the complaints."
  ],
  [
    "How long has the committee been considering the idea?",
    "Has been discussing describes ongoing consideration. Since introduces its starting point."
  ],
  [
    "Can we store the equipment in the yard tonight?",
    "Must not be left expresses a prohibition in the passive."
  ],
  [
    "How did the groups save money? Start with their method.",
    "By takes the -ing form sharing. Were able to reports the result they achieved."
  ],
  [
    "Did the project stay small?",
    "What began as a small project acts as the subject of attracted."
  ],
  [
    "Ask politely for the revised list.",
    "Would appreciate it if introduces a courteous request. Send can take me before the item requested."
  ],
  [
    "Is the apartment you saw convenient for train travel?",
    "That we viewed yesterday identifies the apartment. Is close gives its location."
  ],
  [
    "Was the heating still working when help arrived?",
    "Had stopped places the failure first. Stop working means cease to function."
  ],
  [
    "What is the rule about the shared entrance?",
    "Are expected takes to keep. Keep the entrance clear describes its required condition."
  ],
  [
    "What sort of room would you prefer?",
    "Enough precedes the noun space. For two desks specifies the amount needed."
  ],
  [
    "Did you ask about electricity charges?",
    "Whether reports a yes-or-no question. The rent precedes included in reported order."
  ],
  [
    "When will the furniture arrive?",
    "As soon as takes the present passive is confirmed even though delivery is in the future."
  ],
  [
    "Would sealing the window help? Start with the condition.",
    "Were properly sealed describes a hypothetical improvement. Would be warmer gives its effect."
  ],
  [
    "Has anyone inspected the building recently?",
    "Has been inspected is present perfect passive. Twice counts inspections since renovation began."
  ],
  [
    "Should we replace the lock before telling anyone?",
    "Little point in takes replacing. Without also takes an -ing form, notifying."
  ],
  [
    "Does it matter how quickly we repair the leak?",
    "The sooner and the less link repair time to the amount of damage."
  ],
  [
    "What should our introduction tell the reader?",
    "Why introduces an embedded clause with the subject before is."
  ],
  [
    "Which argument are you going to develop first?",
    "Not yet marks a decision still open. Which argument to develop names the choice."
  ],
  [
    "Which sources belong in the list?",
    "Cited in the paper describes sources. Must be listed makes the requirement passive."
  ],
  [
    "What change did your tutor suggest?",
    "Suggested that introduces a proposed action. Remove takes the unnecessary repetition as its object."
  ],
  [
    "What did you do after reading the feedback? Start with the earlier action.",
    "Having read reports the completed step. I is the subject of both reading and rewriting."
  ],
  [
    "How did the new conclusion compare with your first one?",
    "Clearer than compares the conclusions. The one stands for the conclusion in the first draft."
  ],
  [
    "What would make this claim more convincing? State the condition first.",
    "Were stronger presents hypothetical evidence. Would be gives the resulting assessment."
  ],
  [
    "What distinction were you advised to make?",
    "Distinguish takes one category followed by from and the other category."
  ],
  [
    "Do you understand the author's use of this term?",
    "What the author means forms the subject. Is not entirely clear evaluates that meaning."
  ],
  [
    "What was missing from the essay?",
    "Would have been stronger evaluates an unreal past result. Had included supplies the condition."
  ],
  [
    "Will a change in the weather affect the outdoor event?",
    "Unless introduces the exception to the plan. Becomes is present tense after unless."
  ],
  [
    "What did the forecast say about overnight temperatures?",
    "Would fall looks ahead from the past prediction. During introduces the period."
  ],
  [
    "What has the wind been like this week?",
    "Have been experiencing describes recent conditions. Unusually modifies strong."
  ],
  [
    "Why were the paths slippery?",
    "Had turned marks the earlier change. Because introduces the cause of the slippery conditions."
  ],
  [
    "Would checking the forecast have changed what you packed? Start with Had.",
    "Had we checked is an inverted past condition. Would have brought expresses the missed consequence."
  ],
  [
    "Have the organisers made a decision about postponement?",
    "Considering whether to postpone presents a choice that is still open."
  ],
  [
    "Did the mountain report overestimate the snow?",
    "Less compares an amount of uncountable snow. Had suggested looks back to the report."
  ],
  [
    "What did the storm do to the electricity supply?",
    "Caused takes the affected supply followed by the passive infinitive to be interrupted."
  ],
  [
    "Do you expect the fog to lift before sunrise?",
    "It is unlikely introduces an assessment of the following that-clause."
  ],
  [
    "When did the students finally go outside?",
    "Until marks the endpoint of waited. Safe to leave states the condition at that point."
  ],
  [
    "Did the final cost match your estimate?",
    "Higher than compares actual and estimated cost. Had estimated places the estimate first."
  ],
  [
    "Can we afford a replacement printer now?",
    "Enough money is followed by an infinitive explaining what the savings can pay for."
  ],
  [
    "When did students have to send in their expense forms?",
    "Were asked takes to submit. By Monday gives the deadline."
  ],
  [
    "How could we spend less on materials? Begin with the buying decision.",
    "If we bought introduces a hypothetical purchase. Could reduce expresses a possible saving."
  ],
  [
    "How soon should I see the refund?",
    "Should appear expresses expectation. Within five working days sets the outer time limit."
  ],
  [
    "Ask whether delivery is covered by the price.",
    "Whether introduces the indirect question. The price comes before includes."
  ],
  [
    "Has the revised budget received approval?",
    "Has approved connects the decision to the present. Revised describes the budget."
  ],
  [
    "Is everything bought last year still being used?",
    "Not all allows that some equipment is still used. Equipment is singular and takes is."
  ],
  [
    "Can the project start while funding is uncertain?",
    "Cannot begin until gives a prerequisite. Has been secured describes completion in the passive."
  ],
  [
    "Which model did you decide against?",
    "Against is a preposition and takes buying. More expensive compares the model with another."
  ],
  [
    "How did the speaker want us to prepare for discussion?",
    "Asked us takes to write down. Before places the preparation ahead of the discussion."
  ],
  [
    "Did the organiser get your previous message?",
    "Not sure whether expresses uncertainty about receipt. Reached takes the organiser directly."
  ],
  [
    "Were the instructions as clear as they could have been?",
    "Could have been explained describes a possible improvement to a past explanation."
  ],
  [
    "Has the debate club made a difference to her confidence?",
    "Much intensifies the comparative more confident. Since joining marks the start of the change."
  ],
  [
    "When did everyone agree to meet again?",
    "Once introduces the prerequisite. Had reviewed places the review before the planned meeting."
  ],
  [
    "You missed the end of the explanation. Ask to hear it again.",
    "Would you mind takes repeating. Of your explanation identifies the part requested."
  ],
  [
    "Who received the announcement?",
    "Who had registered identifies recipients whose registration came before the announcement."
  ],
  [
    "Why was the undated message confusing? Begin with the missing condition.",
    "Had included imagines a different message. Would not have been confused gives the unreal result."
  ],
  [
    "Why did the presentation work so well? Emphasise the main reason.",
    "What made the presentation effective is the subject of was. The use of concrete examples supplies the reason."
  ],
  [
    "Does listening closely affect how easily you can respond?",
    "The more carefully and the easier form a pair linking the two changes."
  ],
  [
    "What should participants understand about their information?",
    "How introduces the embedded clause. Will be used describes the future handling of information in the passive."
  ],
  [
    "How did the survey protect respondents' identities?",
    "To collect states the purpose. Without identifying describes how the answers were collected."
  ],
  [
    "What decision did the team make about the photographs?",
    "Decided not to publish negates the infinitive. Without permission states the constraint."
  ],
  [
    "Could a clearer consent form have helped? Start with Had.",
    "Had the consent form been clearer is an inverted condition. Fewer modifies the countable noun questions."
  ],
  [
    "Should researchers report unexpected results?",
    "Should be reported is a passive recommendation. Even when extends it to surprising results."
  ],
  [
    "Who needs safeguards for sensitive data?",
    "Who collect sensitive data restricts researchers. The plural subject takes need."
  ],
  [
    "What will happen to the information after analysis?",
    "Once introduces the completion condition. Will be deleted gives the later action."
  ],
  [
    "Did you ask about anonymous recording?",
    "Whether reports the question. Could be recorded keeps the interviews as the passive subject."
  ],
  [
    "What freedom must participants have?",
    "Essential that introduces the base form be. Be allowed to withdraw describes the requirement."
  ],
  [
    "Why was the study revised?",
    "After places the review comments before the revision. Was revised keeps the study as the subject."
  ],
  [
    "Do I need previous economics experience for this course?",
    "Who have never studied identifies the intended students. Have agrees with students."
  ],
  [
    "What have you been doing about your pronunciation?",
    "Have been trying describes sustained effort. Through introduces the method."
  ],
  [
    "When should we submit the assignments?",
    "Should be submitted is passive. Before the platform closes supplies the deadline."
  ],
  [
    "Could preparation have made the lesson easier?",
    "Would have been easier describes an unreal past result. Had reviewed describes the missing preparation."
  ],
  [
    "Did the teacher explain the grading process?",
    "How introduces the reported explanation. Would be calculated is future in the past and passive."
  ],
  [
    "Which group has fewer students?",
    "Fewer compares countable students. Than introduces the second group."
  ],
  [
    "Were my recommendations useful?",
    "That you recommended identifies the resources. The plural subject takes have been."
  ],
  [
    "When did the rule finally make sense? Begin with Only.",
    "Only after takes completing. In the main clause, did precedes I and understand stays in the base form."
  ],
  [
    "Ask about the possibility of session recordings.",
    "Whether introduces a yes-or-no issue. Will be recorded describes a future passive action."
  ],
  [
    "What should students revise first?",
    "The areas they find most difficult contains a relative clause with the object pronoun omitted."
  ],
  [
    "Was the prototype tested in just one setting?",
    "Was tested makes the prototype the subject. Under introduces the conditions of the tests."
  ],
  [
    "Do engineers know why the component stopped working?",
    "Trying to determine presents an ongoing investigation. The embedded why-clause uses subject before verb."
  ],
  [
    "Would a lighter material help? State the condition first.",
    "Were lighter is hypothetical. Easier to carry describes the resulting advantage."
  ],
  [
    "Can we switch the machine on before the checks?",
    "Must be completed expresses a requirement. Before fixes the order of the two passive actions."
  ],
  [
    "What happened to the transport-damaged parts?",
    "Have already replaced reports completed work. That were damaged identifies the affected parts."
  ],
  [
    "Does the report describe possible design changes?",
    "How introduces an embedded clause. Could be improved presents a possible change in the passive."
  ],
  [
    "How does the new model compare with the old one on energy use?",
    "Less energy compares amounts. Its predecessor identifies the earlier model."
  ],
  [
    "Why didn't the assembly fit? Start with Had.",
    "Had the measurements been more accurate introduces an inverted past condition. Would have fitted gives the imagined outcome."
  ],
  [
    "Is a different housing shape under consideration?",
    "Considering whether to change describes an unresolved design choice."
  ],
  [
    "What is your priority for the finished device?",
    "What matters is the subject of is. The that-clause states the priority."
  ],
  [
    "Will there be somewhere to sit near the entrance?",
    "Have arranged for describes preparations. Extra seating is the provision made."
  ],
  [
    "Can late arrivals enter during the performance?",
    "Who arrive after the performance begins identifies the guests. Must wait gives the rule."
  ],
  [
    "Could the venue have accommodated everyone without the extra room?",
    "Would have been too small assesses an unreal past situation. Without identifies the missing resource."
  ],
  [
    "Did you ask if lunch was covered?",
    "Whether reports the yes-or-no question. Included follows the subject registration fee."
  ],
  [
    "Were the speakers told about the schedule change?",
    "Were informed reports the notification. Had been changed places the revision before it."
  ],
  [
    "When will the final programme be available?",
    "As soon as introduces the trigger. Is approved uses present tense for a future event in a time clause."
  ],
  [
    "Could every panel member have a microphone?",
    "Not enough modifies the plural microphones. For all the panel members sets the required quantity."
  ],
  [
    "What did you do after signing in? Mention registration first.",
    "Having completed states the earlier action. We performed both actions."
  ],
  [
    "Why was there a delay? Emphasise the cause.",
    "The cleft construction highlights the unexpected number. Caused agrees in meaning with that entire noun phrase."
  ],
  [
    "How would you close a welcome message to conference participants?",
    "In look forward to, to is a preposition. Welcoming follows it in the -ing form."
  ],
  [
    "How have you been keeping track of deadlines?",
    "Have been using describes an ongoing habit. To keep track gives its purpose."
  ],
  [
    "Which tasks should go into the schedule first?",
    "That take the longest identifies the tasks. Should be scheduled gives the recommended action."
  ],
  [
    "Would a timetable check have helped? Start with the condition.",
    "Had checked is a past perfect condition. Would not have missed describes the unreal outcome."
  ],
  [
    "Are our notes ready for revision?",
    "Need to be organised describes the prerequisite. Before we begin places revision later."
  ],
  [
    "What did she suggest doing about unexpected problems?",
    "Suggested takes setting aside. For introduces the purpose of the reserved time."
  ],
  [
    "Have you found a routine that works for the whole group?",
    "Trying to find describes the search. That suits everyone restricts routine."
  ],
  [
    "Why did the appointment time change?",
    "Was moved presents the appointment as affected. Because introduces the reason."
  ],
  [
    "What helps you concentrate when using your phone?",
    "It is easier introduces the evaluation. When describes the condition in which concentrating is easier."
  ],
  [
    "Which part of planning do you find hardest?",
    "Estimating names the difficult activity. How long tasks will take uses embedded question order."
  ],
  [
    "Why should we start early?",
    "The earlier and the more link start time to the amount of time available for revision."
  ],
  [
    "Why did the editor cut parts of the video?",
    "To remove expresses purpose. That repeated earlier points identifies the sections removed."
  ],
  [
    "What did the photographer say about the unapproved images?",
    "Asked us not to share places the negative before the infinitive."
  ],
  [
    "When did you start following the podcast?",
    "Since introduces a starting point. Have been following connects it to the present."
  ],
  [
    "How would lowering the resolution affect the file?",
    "Would be smaller gives a hypothetical result. Were reduced is a passive condition."
  ],
  [
    "Ask the media team about the missing captions.",
    "Could you explain introduces a polite question. Why the captions are missing uses statement order."
  ],
  [
    "Had every figure been checked when the report appeared?",
    "Before links publication to an incomplete checking process. Had been checked is past perfect passive."
  ],
  [
    "Can visitors change the text size?",
    "Allows takes visitors and the infinitive to adjust. Of the text specifies the size being changed."
  ],
  [
    "When did you notice the omission? Begin with Not until.",
    "Fronted Not until triggers did I notice in the main clause. Watched stays in normal order in the time clause."
  ],
  [
    "What should we do before we share the article?",
    "Should verify takes the source as its object. Before sharing places verification first."
  ],
  [
    "Does sound quality affect comprehension?",
    "The clearer and the easier introduce linked comparisons. To follow names the activity that becomes easier."
  ],
  [
    "How will the group assign tasks?",
    "Agreed takes to divide. According to introduces the basis for assigning work."
  ],
  [
    "What should we check after announcing the decision?",
    "Make sure takes a that-clause. Everyone is grammatically singular and takes understands."
  ],
  [
    "Could better communication have resolved the disagreement?",
    "Could have been resolved is a modal perfect passive describing a missed possibility."
  ],
  [
    "How did your colleague respond when you fell behind?",
    "Offered to help describes the response. Was falling behind describes the situation she noticed."
  ],
  [
    "Could an earlier discussion have prevented the delay? Begin with the condition.",
    "Had discussed describes the unreal past condition. Might have avoided presents the result as possible."
  ],
  [
    "Was the person handling design at the meeting?",
    "Responsible for the design identifies the person. Was absent states what was true of that person."
  ],
  [
    "Could everyone contribute before the vote?",
    "Was encouraged agrees with everyone. Before the vote was taken establishes the order."
  ],
  [
    "How organised was the team near the deadline? Mention the deadline first.",
    "Although introduces the difficulty. Remained takes the complement well organised."
  ],
  [
    "What helped your group most?",
    "What helped the group most forms the subject. Agreeing names the helpful action."
  ],
  [
    "Why did you appreciate having extra time?",
    "Appreciate takes being given. The passive -ing form presents the speaker as the recipient."
  ],
  [
    "How much progress do you hope to make by the end of the month?",
    "Hope to have completed looks ahead to a deadline by which the work should be finished."
  ],
  [
    "Why does this university appeal to you?",
    "That matches my interests describes programme. Matches agrees with its singular antecedent."
  ],
  [
    "What would acceptance mean for your living arrangements? Start with the condition.",
    "Were accepted is a hypothetical passive. Would need to arrange states the practical consequence."
  ],
  [
    "Can we submit these documents in their current language?",
    "Must be translated gives the requirement. Before introduces the next permissible step."
  ],
  [
    "How long have you been looking into scholarships?",
    "Have been researching describes ongoing work. For introduces the duration."
  ],
  [
    "Ask the admissions office about the next application period.",
    "Could you tell me introduces the request. In the when-clause, period precedes begins."
  ],
  [
    "Did the admissions team review your file before scheduling the interview?",
    "Had reviewed places the file review earlier. Was scheduled describes the later action."
  ],
  [
    "Which skills could you develop on the course?",
    "Allow takes me followed by to develop. Both and pairs the two kinds of skills."
  ],
  [
    "What is your biggest concern about the qualification?",
    "What concerns me most is the subject. Whether introduces uncertainty about recognition."
  ],
  [
    "How far will you have got with your plans a year from now? Begin with the future reference point.",
    "Will have made presents the decision as complete by a future time. About my studies identifies the decision's subject."
  ]
];
sentencePracticeNotes.forEach(([source, why, ...alternatives], index) => {
  const item = writingPracticeForms[Math.floor(index / 10)][index % 10];
  item.source = source;
  item.why = why;
  if (alternatives.length) item.answer = [item.answer, ...alternatives];
});

// The shared review screen displays the explanation field after submission.
for (const form of writingPracticeForms) {
  for (const item of form.filter(item => item.model)) {
    item.why += '\n\nSample response (Speakbase)\n' + item.model;
  }
}


// Package 23: reviewed Writing corrections; preserve the pre-update bank for historical attempts.
const writingPracticeFormsResponse22=JSON.parse(JSON.stringify(writingPracticeForms));
const reviewedWritingPackage23=[
  {
    "form": 0,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "Welcome to the library help desk. How can I help you today?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "you",
        "this",
        "available",
        "tell",
        "online",
        "could",
        "me",
        "journal",
        "is",
        "whether"
      ],
      "answer": [
        "Could you tell me whether this journal is available online?"
      ],
      "why": "A polite indirect question. After “Could you tell me”, the embedded clause keeps statement order (this journal is) and is introduced by “whether”.",
      "acceptedAnswers": [
        "Could you tell me whether this journal is available online?"
      ]
    }
  },
  {
    "form": 0,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Should I send the library another request for those articles?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "we",
        "every",
        "article",
        "you",
        "requested",
        "recommended",
        "that",
        "have"
      ],
      "answer": [
        "We have requested every article that you recommended."
      ],
      "why": "Present perfect describes an action completed before now. The relative clause “that you recommended” identifies the articles.",
      "acceptedAnswers": [
        "We have requested every article that you recommended."
      ]
    }
  },
  {
    "form": 0,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Can I use either computer in the reading room?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "in",
        "of",
        "the",
        "reading",
        "room",
        "computers",
        "working",
        "neither",
        "is"
      ],
      "answer": [
        "Neither of the computers in the reading room is working.",
        "Neither of the computers is working in the reading room."
      ],
      "why": "Neither of the computers is the subject. Is working agrees with neither in this formal model.",
      "acceptedAnswers": [
        "Neither of the computers in the reading room is working.",
        "Neither of the computers is working in the reading room."
      ]
    }
  },
  {
    "form": 0,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Why didn't you book a desk for the event?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "have",
        "would",
        "I",
        "the",
        "event",
        "had",
        "desk",
        "reserved",
        "if",
        "about",
        "known",
        "I",
        "a"
      ],
      "answer": [
        "I would have reserved a desk if I had known about the event.",
        "If I had known about the event, I would have reserved a desk."
      ],
      "why": "Would have reserved describes an unreal past result. Had known states the missing condition.",
      "acceptedAnswers": [
        "I would have reserved a desk if I had known about the event.",
        "If I had known about the event, I would have reserved a desk.",
        "If I had known about the event I would have reserved a desk."
      ]
    }
  },
  {
    "form": 0,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Was the old book in bad condition?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "although",
        "condition",
        "pages",
        "were",
        "in",
        "its",
        "old",
        "was",
        "the",
        "excellent",
        "book"
      ],
      "answer": [
        "Although the book was old, its pages were in excellent condition.",
        "Its pages were in excellent condition although the book was old."
      ],
      "why": "“Although” introduces a concession; the main clause gives the unexpected result. The two clauses can appear in either order.",
      "acceptedAnswers": [
        "Although the book was old, its pages were in excellent condition.",
        "Although the book was old its pages were in excellent condition.",
        "Its pages were in excellent condition although the book was old."
      ]
    }
  },
  {
    "form": 0,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "Was anything about the search for the record unexpected?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "found",
        "most",
        "quickly",
        "record",
        "surprised",
        "the",
        "how",
        "what",
        "the",
        "was",
        "me",
        "staff"
      ],
      "answer": [
        "What surprised me most was how quickly the staff found the record.",
        "How quickly the staff found the record was what surprised me most."
      ],
      "why": "What surprised me most functions as the subject of was. How quickly introduces the detail that caused the surprise.",
      "acceptedAnswers": [
        "What surprised me most was how quickly the staff found the record.",
        "How quickly the staff found the record was what surprised me most."
      ]
    }
  },
  {
    "form": 1,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "I have been standing at this bus stop for a while.",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "how",
        "you",
        "been",
        "waiting",
        "have",
        "for",
        "the",
        "bus",
        "next",
        "long"
      ],
      "answer": [
        "How long have you been waiting for the next bus?"
      ],
      "why": "In a present perfect continuous question, “have” comes before the subject (have you been waiting), and “for” introduces the length of time.",
      "acceptedAnswers": [
        "How long have you been waiting for the next bus?"
      ]
    }
  },
  {
    "form": 1,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Would safer paths change how anyone travels to campus?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "several",
        "would",
        "if",
        "had",
        "paths",
        "safer",
        "students",
        "cycle",
        "campus",
        "the"
      ],
      "answer": [
        "Several students would cycle if the campus had safer paths.",
        "If the campus had safer paths, several students would cycle."
      ],
      "why": "Would cycle describes a possible result. Had in the if-clause presents the safer paths as hypothetical.",
      "acceptedAnswers": [
        "Several students would cycle if the campus had safer paths.",
        "If the campus had safer paths, several students would cycle.",
        "If the campus had safer paths several students would cycle."
      ]
    }
  },
  {
    "form": 1,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Why did our bus take a different route?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "route",
        "was",
        "repaired",
        "the",
        "changed",
        "being",
        "bridge",
        "the",
        "was",
        "because"
      ],
      "answer": [
        "The route was changed because the bridge was being repaired.",
        "Because the bridge was being repaired, the route was changed."
      ],
      "why": "Was changed reports the decision. Was being repaired describes work in progress that caused it.",
      "acceptedAnswers": [
        "The route was changed because the bridge was being repaired.",
        "Because the bridge was being repaired, the route was changed.",
        "Because the bridge was being repaired the route was changed."
      ]
    }
  },
  {
    "form": 1,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Did you manage to catch the last train?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "last",
        "we",
        "time",
        "the",
        "by",
        "train",
        "arrived",
        "the",
        "had",
        "departed"
      ],
      "answer": [
        "By the time we arrived, the last train had departed.",
        "The last train had departed by the time we arrived."
      ],
      "why": "Past perfect (had departed) places the departure before the later past event (we arrived).",
      "acceptedAnswers": [
        "By the time we arrived, the last train had departed.",
        "By the time we arrived the last train had departed.",
        "The last train had departed by the time we arrived."
      ]
    }
  },
  {
    "form": 1,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "The walk takes twenty minutes, but a taxi would take an hour. Which should we choose?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "than",
        "a",
        "takes",
        "it",
        "walk",
        "for",
        "to",
        "to",
        "less",
        "taxi",
        "time",
        "wait"
      ],
      "answer": [
        "It takes less time to walk than to wait for a taxi."
      ],
      "why": "The context fixes the comparison: walking is the quicker option. “Less … than” compares two infinitive phrases (to walk, to wait for a taxi).",
      "acceptedAnswers": [
        "It takes less time to walk than to wait for a taxi."
      ]
    }
  },
  {
    "form": 1,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Did the group continue its journey during the rain?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "continue",
        "not",
        "its",
        "journey",
        "until",
        "stopped",
        "rain",
        "did",
        "group",
        "the"
      ],
      "answer": [
        "Not until the rain stopped did the group continue its journey.",
        "The group did not continue its journey until the rain stopped."
      ],
      "why": "A negative time expression at the start (“Not until …”) requires inversion: did the group continue. The ordinary order (did not continue … until) is equally correct.",
      "acceptedAnswers": [
        "Not until the rain stopped did the group continue its journey.",
        "The group did not continue its journey until the rain stopped."
      ]
    }
  },
  {
    "form": 2,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "Did you order another meal after all?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "at",
        "decided",
        "to",
        "than",
        "rather",
        "order",
        "we",
        "meal",
        "home",
        "another",
        "cook"
      ],
      "answer": [
        "We decided to cook at home rather than order another meal.",
        "Rather than order another meal, we decided to cook at home."
      ],
      "why": "Decided takes to cook. Rather than introduces the rejected alternative with the base form order.",
      "acceptedAnswers": [
        "We decided to cook at home rather than order another meal.",
        "Rather than order another meal, we decided to cook at home.",
        "Rather than order another meal we decided to cook at home."
      ]
    }
  },
  {
    "form": 2,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Should I chop these vegetables straight away?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "vegetables",
        "should",
        "washed",
        "chopped",
        "are",
        "they",
        "be",
        "before"
      ],
      "answer": [
        "The vegetables should be washed before they are chopped.",
        "Before they are chopped, the vegetables should be washed."
      ],
      "why": "Should be washed gives the first step in the passive. Before they are chopped establishes the order.",
      "acceptedAnswers": [
        "The vegetables should be washed before they are chopped.",
        "Before they are chopped, the vegetables should be washed.",
        "Before they are chopped the vegetables should be washed."
      ]
    }
  },
  {
    "form": 2,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Oh no, this soup has peanuts in it! Didn’t you read the label?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "wish",
        "I",
        "had",
        "the",
        "more",
        "ingredients",
        "I",
        "carefully",
        "checked"
      ],
      "answer": [
        "I wish I had checked the ingredients more carefully.",
        "I wish I had more carefully checked the ingredients."
      ],
      "why": "“Wish” + past perfect expresses regret about the past (I wish I had checked).",
      "acceptedAnswers": [
        "I wish I had checked the ingredients more carefully.",
        "I wish I had more carefully checked the ingredients."
      ]
    }
  },
  {
    "form": 2,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "What would help a beginner follow this recipe?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "recipe",
        "to",
        "follow",
        "with",
        "easier",
        "a",
        "be",
        "the",
        "few",
        "would",
        "photographs"
      ],
      "answer": [
        "The recipe would be easier to follow with a few photographs.",
        "With a few photographs, the recipe would be easier to follow."
      ],
      "why": "Easier to follow describes the recipe. With a few photographs supplies the hypothetical improvement.",
      "acceptedAnswers": [
        "The recipe would be easier to follow with a few photographs.",
        "With a few photographs, the recipe would be easier to follow.",
        "With a few photographs the recipe would be easier to follow."
      ]
    }
  },
  {
    "form": 2,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Why did he put less salt in the soup?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "soup",
        "decided",
        "salt",
        "to",
        "tasted",
        "having",
        "less",
        "the",
        "add",
        "he"
      ],
      "answer": [
        "Having tasted the soup, he decided to add less salt.",
        "He decided to add less salt, having tasted the soup."
      ],
      "why": "A perfect participle clause (having tasted) shows that the tasting came first. It can open the sentence or follow the main clause.",
      "acceptedAnswers": [
        "Having tasted the soup, he decided to add less salt.",
        "Having tasted the soup he decided to add less salt.",
        "He decided to add less salt, having tasted the soup.",
        "He decided to add less salt having tasted the soup."
      ]
    }
  },
  {
    "form": 2,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "Do you need anything before we start baking?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "to",
        "you",
        "me",
        "use",
        "mind",
        "how",
        "this",
        "showing",
        "would",
        "scale",
        "kitchen"
      ],
      "answer": [
        "Would you mind showing me how to use this kitchen scale?"
      ],
      "why": "“Would you mind” is followed by an -ing form (showing). “How to use” is an indirect question with an infinitive.",
      "acceptedAnswers": [
        "Would you mind showing me how to use this kitchen scale?"
      ]
    }
  },
  {
    "form": 3,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "How could we reduce plastic waste at the event?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "everyone",
        "a",
        "be",
        "less",
        "wasted",
        "reusable",
        "plastic",
        "brought",
        "bottle",
        "if",
        "would"
      ],
      "answer": [
        "If everyone brought a reusable bottle, less plastic would be wasted.",
        "Less plastic would be wasted if everyone brought a reusable bottle."
      ],
      "why": "If everyone brought describes an imagined change. Would be wasted expresses its predicted effect in the passive.",
      "acceptedAnswers": [
        "If everyone brought a reusable bottle, less plastic would be wasted.",
        "If everyone brought a reusable bottle less plastic would be wasted.",
        "Less plastic would be wasted if everyone brought a reusable bottle."
      ]
    }
  },
  {
    "form": 3,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "What should we do about the containers before collection day?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "should",
        "broken",
        "collection",
        "containers",
        "the",
        "the",
        "replace",
        "before",
        "we",
        "next"
      ],
      "answer": [
        "We should replace the broken containers before the next collection.",
        "Before the next collection, we should replace the broken containers."
      ],
      "why": "“Should” + base verb gives advice.",
      "acceptedAnswers": [
        "We should replace the broken containers before the next collection.",
        "Before the next collection, we should replace the broken containers.",
        "Before the next collection we should replace the broken containers."
      ]
    }
  },
  {
    "form": 3,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Has the road closure made any difference to the park?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "quieter",
        "the",
        "park",
        "has",
        "become",
        "closed",
        "considerably",
        "since",
        "the",
        "road",
        "was"
      ],
      "answer": [
        "The park has become considerably quieter since the road was closed.",
        "Since the road was closed, the park has become considerably quieter."
      ],
      "why": "Has become describes a change up to now. Since introduces the past event that marks the start of that change.",
      "acceptedAnswers": [
        "The park has become considerably quieter since the road was closed.",
        "Since the road was closed, the park has become considerably quieter.",
        "Since the road was closed the park has become considerably quieter."
      ]
    }
  },
  {
    "form": 3,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Why did the team change its conclusion?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "team",
        "after",
        "its",
        "conclusion",
        "revised",
        "data",
        "the",
        "reviewing",
        "the"
      ],
      "answer": [
        "The team revised its conclusion after reviewing the data.",
        "After reviewing the data, the team revised its conclusion."
      ],
      "why": "“After” + -ing links two actions by the same subject.",
      "acceptedAnswers": [
        "The team revised its conclusion after reviewing the data.",
        "After reviewing the data, the team revised its conclusion.",
        "After reviewing the data the team revised its conclusion."
      ]
    }
  },
  {
    "form": 4,
    "pos": 0,
    "item": {
      "type": "Build a Sentence",
      "source": "Do I need to keep checking for updates?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "will",
        "you",
        "update",
        "when",
        "is",
        "ready",
        "notify",
        "the",
        "application",
        "a",
        "new"
      ],
      "answer": [
        "The application will notify you when a new update is ready.",
        "When a new update is ready, the application will notify you."
      ],
      "why": "Will notify states the future action. The time clause uses the present form is after when.",
      "acceptedAnswers": [
        "The application will notify you when a new update is ready.",
        "When a new update is ready, the application will notify you.",
        "When a new update is ready the application will notify you."
      ]
    }
  },
  {
    "form": 4,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Did the files finish transferring before the connection failed?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "failed",
        "were",
        "being",
        "transferred",
        "when",
        "the",
        "connection",
        "the",
        "files"
      ],
      "answer": [
        "The files were being transferred when the connection failed.",
        "When the connection failed, the files were being transferred."
      ],
      "why": "Were being transferred describes an ongoing passive process. Failed marks the event that interrupted it.",
      "acceptedAnswers": [
        "The files were being transferred when the connection failed.",
        "When the connection failed, the files were being transferred.",
        "When the connection failed the files were being transferred."
      ]
    }
  },
  {
    "form": 4,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "What should I do before I install the software?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "software",
        "up",
        "should",
        "the",
        "installing",
        "back",
        "work",
        "your",
        "you",
        "before"
      ],
      "answer": [
        "You should back up your work before installing the software.",
        "Before installing the software, you should back up your work."
      ],
      "why": "Back up is the two-word verb. Before installing refers to the same person who should make the backup.",
      "acceptedAnswers": [
        "You should back up your work before installing the software.",
        "Before installing the software, you should back up your work.",
        "Before installing the software you should back up your work."
      ]
    }
  },
  {
    "form": 4,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Why didn’t the device start?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "device",
        "would",
        "started",
        "the",
        "battery",
        "if",
        "charged",
        "have",
        "had",
        "been",
        "the"
      ],
      "answer": [
        "If the battery had been charged, the device would have started.",
        "The device would have started if the battery had been charged."
      ],
      "why": "Had been charged is a past perfect passive. Would have started describes the unreal past result.",
      "acceptedAnswers": [
        "If the battery had been charged, the device would have started.",
        "If the battery had been charged the device would have started.",
        "The device would have started if the battery had been charged."
      ]
    }
  },
  {
    "form": 4,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "The manual says to fix broken components and keep the equipment in service. Is it meant to be thrown away?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "to",
        "is",
        "be",
        "repaired",
        "the",
        "equipment",
        "rather",
        "designed",
        "than",
        "replaced"
      ],
      "answer": [
        "The equipment is designed to be repaired rather than replaced."
      ],
      "why": "The context fixes the meaning: the equipment is meant to be repaired, not replaced. “Rather than” links two passive infinitives (to be repaired, replaced).",
      "acceptedAnswers": [
        "The equipment is designed to be repaired rather than replaced."
      ]
    }
  },
  {
    "form": 4,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "How does the site your team built perform on phones?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "built",
        "on",
        "mobile",
        "loads",
        "devices",
        "we",
        "that",
        "quickly",
        "more",
        "website",
        "the"
      ],
      "answer": [
        "The website that we built loads more quickly on mobile devices.",
        "The website that we built loads on mobile devices more quickly."
      ],
      "why": "That we built identifies the website. Loads agrees with website, while more quickly describes its speed.",
      "acceptedAnswers": [
        "The website that we built loads more quickly on mobile devices.",
        "The website that we built loads on mobile devices more quickly."
      ]
    }
  },
  {
    "form": 4,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Were you impressed by the new interface?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "I",
        "have",
        "an",
        "that",
        "to",
        "easy",
        "so",
        "use",
        "interface",
        "seen",
        "never",
        "is"
      ],
      "answer": [
        "I have never seen an interface that is so easy to use.",
        "Never have I seen an interface that is so easy to use."
      ],
      "why": "Present perfect with “never” describes experience up to now. The relative clause “that is so easy to use” describes the interface. Fronting “never” also permits subject–auxiliary inversion: Never have I seen.",
      "acceptedAnswers": [
        "I have never seen an interface that is so easy to use.",
        "Never have I seen an interface that is so easy to use."
      ]
    }
  },
  {
    "form": 5,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "How long have you worked here?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "here",
        "been",
        "have",
        "beginning",
        "working",
        "I",
        "since",
        "of",
        "September"
      ],
      "answer": [
        "I have been working here since the beginning of September.",
        "Since the beginning of September, I have been working here."
      ],
      "why": "Have been working links the starting point to the present. Since takes the starting point rather than a duration.",
      "acceptedAnswers": [
        "I have been working here since the beginning of September.",
        "Since the beginning of September, I have been working here.",
        "Since the beginning of September I have been working here."
      ]
    }
  },
  {
    "form": 5,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "What would have improved your interview?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "interview",
        "would",
        "I",
        "if",
        "have",
        "the",
        "examples",
        "prepared",
        "better",
        "gone",
        "more",
        "had"
      ],
      "answer": [
        "The interview would have gone better if I had prepared more examples.",
        "If I had prepared more examples, the interview would have gone better."
      ],
      "why": "Would have gone better describes the unreal result. Had prepared identifies the past condition.",
      "acceptedAnswers": [
        "The interview would have gone better if I had prepared more examples.",
        "If I had prepared more examples, the interview would have gone better.",
        "If I had prepared more examples the interview would have gone better."
      ]
    }
  },
  {
    "form": 5,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Do you have any questions about the training?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "could",
        "what",
        "training",
        "programme",
        "involves",
        "you",
        "explain"
      ],
      "answer": [
        "Could you explain what the training programme involves?"
      ],
      "why": "Could you explain introduces the request. In the embedded question, the training programme comes before involves.",
      "acceptedAnswers": [
        "Could you explain what the training programme involves?"
      ]
    }
  },
  {
    "form": 5,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Were questions welcome at the meeting?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "questions",
        "encouraged",
        "to",
        "ask",
        "during",
        "us",
        "meeting",
        "the",
        "supervisor"
      ],
      "answer": [
        "The supervisor encouraged us to ask questions during the meeting.",
        "During the meeting, the supervisor encouraged us to ask questions."
      ],
      "why": "Encouraged takes an object followed by a to-infinitive: us to ask. During introduces the event.",
      "acceptedAnswers": [
        "The supervisor encouraged us to ask questions during the meeting.",
        "During the meeting, the supervisor encouraged us to ask questions.",
        "During the meeting the supervisor encouraged us to ask questions."
      ]
    }
  },
  {
    "form": 5,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "When does the report have to be ready?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "be",
        "needs",
        "end",
        "finished",
        "report",
        "the",
        "of",
        "day",
        "to",
        "by",
        "the",
        "the"
      ],
      "answer": [
        "The report needs to be finished by the end of the day.",
        "By the end of the day, the report needs to be finished."
      ],
      "why": "Needs to be finished describes a requirement in the passive. By the end of the day gives the latest completion time.",
      "acceptedAnswers": [
        "The report needs to be finished by the end of the day.",
        "By the end of the day, the report needs to be finished.",
        "By the end of the day the report needs to be finished."
      ]
    }
  },
  {
    "form": 5,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "What quality matters most when choosing an applicant?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "applicant",
        "whether",
        "is",
        "the",
        "most",
        "learn",
        "matters",
        "quickly",
        "can",
        "what"
      ],
      "answer": [
        "What matters most is whether the applicant can learn quickly.",
        "Whether the applicant can learn quickly is what matters most."
      ],
      "why": "What matters most is the subject of is. Whether introduces the issue on which the decision depends.",
      "acceptedAnswers": [
        "What matters most is whether the applicant can learn quickly.",
        "Whether the applicant can learn quickly is what matters most."
      ]
    }
  },
  {
    "form": 5,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "Did he manage to finish the task?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "despite",
        "experience",
        "little",
        "task",
        "on",
        "having",
        "the",
        "completed",
        "he",
        "time"
      ],
      "answer": [
        "Despite having little experience, he completed the task on time.",
        "He completed the task on time despite having little experience."
      ],
      "why": "“Despite” is followed by an -ing form.",
      "acceptedAnswers": [
        "Despite having little experience, he completed the task on time.",
        "Despite having little experience he completed the task on time.",
        "He completed the task on time despite having little experience."
      ]
    }
  },
  {
    "form": 6,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "Have you been sleeping normally recently?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "I",
        "well",
        "not",
        "sleeping",
        "been",
        "used",
        "I",
        "as",
        "as",
        "to",
        "have"
      ],
      "answer": [
        "I have not been sleeping as well as I used to."
      ],
      "why": "“As well as” is a comparison of equality; “used to” refers to the earlier habit.",
      "acceptedAnswers": [
        "I have not been sleeping as well as I used to."
      ]
    }
  },
  {
    "form": 6,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "The new route is two kilometres and the old one is three. Why did we switch?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "walking",
        "new",
        "than",
        "used",
        "we",
        "before",
        "the",
        "is",
        "shorter",
        "one",
        "route"
      ],
      "answer": [
        "The new walking route is shorter than the one we used before."
      ],
      "why": "The context fixes the comparison: the new route is the shorter one. “The one we used before” stands for the old route.",
      "acceptedAnswers": [
        "The new walking route is shorter than the one we used before."
      ]
    }
  },
  {
    "form": 6,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "What should I do if I feel unusually dizzy during exercise?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "stop",
        "you",
        "feel",
        "exercising",
        "if",
        "should",
        "you",
        "unusually",
        "dizzy"
      ],
      "answer": [
        "You should stop exercising if you feel unusually dizzy.",
        "If you feel unusually dizzy, you should stop exercising."
      ],
      "why": "Should stop is followed by exercising, the activity to discontinue. If introduces the condition for stopping.",
      "acceptedAnswers": [
        "You should stop exercising if you feel unusually dizzy.",
        "If you feel unusually dizzy, you should stop exercising.",
        "If you feel unusually dizzy you should stop exercising."
      ]
    }
  },
  {
    "form": 6,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Can we use the sports hall next week?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "while",
        "hall",
        "is",
        "be",
        "being",
        "the",
        "the",
        "floor",
        "sports",
        "will",
        "replaced",
        "closed"
      ],
      "answer": [
        "The sports hall will be closed while the floor is being replaced.",
        "While the floor is being replaced, the sports hall will be closed."
      ],
      "why": "Will be closed gives the hall's future status. Is being replaced describes work in progress during that period.",
      "acceptedAnswers": [
        "The sports hall will be closed while the floor is being replaced.",
        "While the floor is being replaced, the sports hall will be closed.",
        "While the floor is being replaced the sports hall will be closed."
      ]
    }
  },
  {
    "form": 6,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "Will we train indoors again tomorrow?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "if",
        "train",
        "we",
        "improves",
        "the",
        "will",
        "weather",
        "outside"
      ],
      "answer": [
        "If the weather improves, we will train outside.",
        "We will train outside if the weather improves."
      ],
      "why": "First conditional: present simple in the if-clause, will in the main clause.",
      "acceptedAnswers": [
        "If the weather improves, we will train outside.",
        "If the weather improves we will train outside.",
        "We will train outside if the weather improves."
      ]
    }
  },
  {
    "form": 6,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Why was the class cancelled?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "class",
        "fallen",
        "the",
        "the",
        "cancelled",
        "ill",
        "because",
        "instructor",
        "had",
        "was"
      ],
      "answer": [
        "The class was cancelled because the instructor had fallen ill.",
        "Because the instructor had fallen ill, the class was cancelled."
      ],
      "why": "Had fallen ill places the illness before the cancellation. Because connects the cause to the decision.",
      "acceptedAnswers": [
        "The class was cancelled because the instructor had fallen ill.",
        "Because the instructor had fallen ill, the class was cancelled.",
        "Because the instructor had fallen ill the class was cancelled."
      ]
    }
  },
  {
    "form": 7,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "How long had you been on the road when you stopped for lunch?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "for",
        "travelling",
        "we",
        "before",
        "been",
        "stopped",
        "for",
        "we",
        "lunch",
        "had",
        "hours",
        "six"
      ],
      "answer": [
        "We had been travelling for six hours before we stopped for lunch.",
        "Before we stopped for lunch, we had been travelling for six hours."
      ],
      "why": "Had been travelling measures the duration leading up to the past stop. For introduces the six-hour duration.",
      "acceptedAnswers": [
        "We had been travelling for six hours before we stopped for lunch.",
        "Before we stopped for lunch, we had been travelling for six hours.",
        "Before we stopped for lunch we had been travelling for six hours."
      ]
    }
  },
  {
    "form": 7,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Excuse me, can I help you?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "is",
        "me",
        "the",
        "area",
        "luggage",
        "where",
        "you",
        "could",
        "storage",
        "tell"
      ],
      "answer": [
        "Could you tell me where the luggage storage area is?"
      ],
      "why": "Could you tell me introduces a request. In the embedded where-clause, the luggage storage area comes before is.",
      "acceptedAnswers": [
        "Could you tell me where the luggage storage area is?"
      ]
    }
  },
  {
    "form": 7,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Can I exchange these tickets?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "can",
        "tickets",
        "the",
        "made",
        "exchanged",
        "is",
        "in",
        "request",
        "the",
        "if",
        "advance",
        "be"
      ],
      "answer": [
        "The tickets can be exchanged if the request is made in advance.",
        "If the request is made in advance, the tickets can be exchanged."
      ],
      "why": "Can be exchanged is a modal passive. If introduces the condition, and in advance says when the request must be made.",
      "acceptedAnswers": [
        "The tickets can be exchanged if the request is made in advance.",
        "If the request is made in advance, the tickets can be exchanged.",
        "If the request is made in advance the tickets can be exchanged."
      ]
    }
  },
  {
    "form": 7,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Do we need to bring proof of our booking?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "advised",
        "the",
        "to",
        "of",
        "a",
        "confirmation",
        "the",
        "guide",
        "booking",
        "us",
        "copy",
        "carry"
      ],
      "answer": [
        "The guide advised us to carry a copy of the booking confirmation."
      ],
      "why": "Advised takes an object and a to-infinitive: us to carry. Of the booking confirmation identifies the requested copy.",
      "acceptedAnswers": [
        "The guide advised us to carry a copy of the booking confirmation."
      ]
    }
  },
  {
    "form": 7,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "How many cities will they have seen by Friday?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "have",
        "they",
        "next",
        "cities",
        "visited",
        "Friday",
        "different",
        "will",
        "three",
        "by"
      ],
      "answer": [
        "By next Friday, they will have visited three different cities.",
        "They will have visited three different cities by next Friday."
      ],
      "why": "By next Friday establishes a future reference point. Will have visited counts visits completed by then.",
      "acceptedAnswers": [
        "By next Friday, they will have visited three different cities.",
        "By next Friday they will have visited three different cities.",
        "They will have visited three different cities by next Friday."
      ]
    }
  },
  {
    "form": 7,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Did you miss the tour because of a booking mistake?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "was",
        "unexpected",
        "to",
        "that",
        "us",
        "the",
        "miss",
        "tour",
        "the",
        "caused",
        "delay",
        "it"
      ],
      "answer": [
        "It was the unexpected delay that caused us to miss the tour."
      ],
      "why": "A cleft sentence (It was … that …) gives focus to the real cause.",
      "acceptedAnswers": [
        "It was the unexpected delay that caused us to miss the tour."
      ]
    }
  },
  {
    "form": 7,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "How did you find the correct gate?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "departure",
        "to",
        "gate",
        "the",
        "correct",
        "having",
        "board",
        "went",
        "we",
        "the",
        "checked"
      ],
      "answer": [
        "Having checked the departure board, we went to the correct gate.",
        "We went to the correct gate, having checked the departure board."
      ],
      "why": "Having checked marks the earlier action. The subject we performed both the check and the walk to the gate.",
      "acceptedAnswers": [
        "Having checked the departure board, we went to the correct gate.",
        "Having checked the departure board we went to the correct gate.",
        "We went to the correct gate, having checked the departure board.",
        "We went to the correct gate having checked the departure board."
      ]
    }
  },
  {
    "form": 8,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Why should we change only one variable at a time?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "results",
        "two",
        "if",
        "variables",
        "the",
        "may",
        "once",
        "misleading",
        "change",
        "be",
        "we",
        "at"
      ],
      "answer": [
        "If we change two variables at once, the results may be misleading.",
        "The results may be misleading if we change two variables at once."
      ],
      "why": "If we change gives the condition. May be signals a possible consequence without claiming the results must be wrong.",
      "acceptedAnswers": [
        "If we change two variables at once, the results may be misleading.",
        "If we change two variables at once the results may be misleading.",
        "The results may be misleading if we change two variables at once."
      ]
    }
  },
  {
    "form": 8,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Can we put the samples straight into storage?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "must",
        "samples",
        "all",
        "be",
        "placed",
        "they",
        "in",
        "are",
        "storage",
        "before",
        "labelled"
      ],
      "answer": [
        "All samples must be labelled before they are placed in storage.",
        "Before they are placed in storage, all samples must be labelled."
      ],
      "why": "Must be labelled gives the required passive action. Before fixes its order relative to storage.",
      "acceptedAnswers": [
        "All samples must be labelled before they are placed in storage.",
        "Before they are placed in storage, all samples must be labelled.",
        "Before they are placed in storage all samples must be labelled."
      ]
    }
  },
  {
    "form": 8,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Did as many people take part in the second trial as expected?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "were",
        "the",
        "participants",
        "than",
        "there",
        "second",
        "in",
        "expected",
        "trial",
        "fewer"
      ],
      "answer": [
        "There were fewer participants in the second trial than expected.",
        "There were fewer participants than expected in the second trial."
      ],
      "why": "There were agrees with plural participants. Fewer compares a count, and than expected supplies the benchmark.",
      "acceptedAnswers": [
        "There were fewer participants in the second trial than expected.",
        "There were fewer participants than expected in the second trial."
      ]
    }
  },
  {
    "form": 8,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "What preparation did the team overlook before measuring?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "first",
        "equipment",
        "calibrated",
        "before",
        "have",
        "should",
        "measurement",
        "been",
        "the"
      ],
      "answer": [
        "The equipment should have been calibrated before the first measurement.",
        "Before the first measurement, the equipment should have been calibrated."
      ],
      "why": "Should have been calibrated expresses an unfulfilled past expectation in the passive. Before sets the intended sequence.",
      "acceptedAnswers": [
        "The equipment should have been calibrated before the first measurement.",
        "Before the first measurement, the equipment should have been calibrated.",
        "Before the first measurement the equipment should have been calibrated."
      ]
    }
  },
  {
    "form": 8,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "When did you compare the results?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "results",
        "the",
        "experiment",
        "had",
        "after",
        "we",
        "ended",
        "the",
        "compared"
      ],
      "answer": [
        "We compared the results after the experiment had ended.",
        "After the experiment had ended, we compared the results."
      ],
      "why": "Past perfect (had ended) marks the earlier event.",
      "acceptedAnswers": [
        "We compared the results after the experiment had ended.",
        "After the experiment had ended, we compared the results.",
        "After the experiment had ended we compared the results."
      ]
    }
  },
  {
    "form": 9,
    "pos": 0,
    "item": {
      "type": "Build a Sentence",
      "source": "Have visitors seen all these paintings before?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "exhibition",
        "publicly",
        "never",
        "have",
        "paintings",
        "the",
        "shown",
        "that",
        "been",
        "includes"
      ],
      "answer": [
        "The exhibition includes paintings that have never been shown publicly.",
        "The exhibition includes paintings that have never been publicly shown."
      ],
      "why": "Have never been shown is passive. Have agrees with paintings inside the relative clause.",
      "acceptedAnswers": [
        "The exhibition includes paintings that have never been shown publicly.",
        "The exhibition includes paintings that have never been publicly shown."
      ]
    }
  },
  {
    "form": 9,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "Did the sculptor begin recently?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "several",
        "on",
        "been",
        "the",
        "has",
        "sculpture",
        "for",
        "working",
        "months",
        "the",
        "artist"
      ],
      "answer": [
        "The artist has been working on the sculpture for several months.",
        "For several months, the artist has been working on the sculpture."
      ],
      "why": "Has been working connects the start of the work to now. For introduces its duration.",
      "acceptedAnswers": [
        "The artist has been working on the sculpture for several months.",
        "For several months, the artist has been working on the sculpture.",
        "For several months the artist has been working on the sculpture."
      ]
    }
  },
  {
    "form": 9,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "How did the seats affect your evening?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "more",
        "had",
        "would",
        "performance",
        "if",
        "the",
        "seats",
        "been",
        "the",
        "better",
        "enjoyed",
        "I",
        "have"
      ],
      "answer": [
        "I would have enjoyed the performance more if the seats had been better.",
        "If the seats had been better, I would have enjoyed the performance more."
      ],
      "why": "Would have enjoyed imagines a different past result. Had been describes the unreal condition.",
      "acceptedAnswers": [
        "I would have enjoyed the performance more if the seats had been better.",
        "If the seats had been better, I would have enjoyed the performance more.",
        "If the seats had been better I would have enjoyed the performance more."
      ]
    }
  },
  {
    "form": 9,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "When do people think the gallery will open again?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "is",
        "at",
        "spring",
        "of",
        "the",
        "gallery",
        "reopen",
        "the",
        "beginning",
        "expected",
        "to"
      ],
      "answer": [
        "The gallery is expected to reopen at the beginning of spring.",
        "At the beginning of spring, the gallery is expected to reopen."
      ],
      "why": "Is expected takes the infinitive to reopen. At the beginning identifies a point in time.",
      "acceptedAnswers": [
        "The gallery is expected to reopen at the beginning of spring.",
        "At the beginning of spring, the gallery is expected to reopen.",
        "At the beginning of spring the gallery is expected to reopen."
      ]
    }
  },
  {
    "form": 9,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "Is there anything else I can help you with?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "could",
        "the",
        "a",
        "about",
        "recommend",
        "building",
        "book",
        "you",
        "history",
        "this",
        "of"
      ],
      "answer": [
        "Could you recommend a book about the history of this building?"
      ],
      "why": "Recommend takes a book as its object. About introduces the requested subject.",
      "acceptedAnswers": [
        "Could you recommend a book about the history of this building?"
      ]
    }
  },
  {
    "form": 9,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Was the concert worth the ticket price?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "the",
        "concert",
        "although",
        "worth",
        "attending",
        "were",
        "expensive",
        "was",
        "tickets"
      ],
      "answer": [
        "Although the tickets were expensive, the concert was worth attending.",
        "The concert was worth attending although the tickets were expensive."
      ],
      "why": "Although introduces the concession. Worth takes attending rather than an infinitive.",
      "acceptedAnswers": [
        "Although the tickets were expensive, the concert was worth attending.",
        "Although the tickets were expensive the concert was worth attending.",
        "The concert was worth attending although the tickets were expensive."
      ]
    }
  },
  {
    "form": 9,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "Which feature made the installation work so well?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "it",
        "the",
        "the",
        "particularly",
        "effective",
        "lighting",
        "made",
        "was",
        "that",
        "installation"
      ],
      "answer": [
        "It was the lighting that made the installation particularly effective."
      ],
      "why": "It was the lighting that focuses the answer. Made takes the installation and the adjective effective.",
      "acceptedAnswers": [
        "It was the lighting that made the installation particularly effective."
      ]
    }
  },
  {
    "form": 10,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Under what circumstances could we use the hall?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "would",
        "cancelled",
        "event",
        "hall",
        "available",
        "previous",
        "the",
        "if",
        "the",
        "were",
        "be"
      ],
      "answer": [
        "The hall would be available if the previous event were cancelled.",
        "If the previous event were cancelled, the hall would be available."
      ],
      "why": "Would be available gives the hypothetical result. Were cancelled is a passive condition.",
      "acceptedAnswers": [
        "The hall would be available if the previous event were cancelled.",
        "If the previous event were cancelled, the hall would be available.",
        "If the previous event were cancelled the hall would be available."
      ]
    }
  },
  {
    "form": 10,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "How long has the committee been considering the idea?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "committee",
        "month",
        "has",
        "last",
        "since",
        "discussing",
        "been",
        "the",
        "the",
        "proposal"
      ],
      "answer": [
        "The committee has been discussing the proposal since last month.",
        "Since last month, the committee has been discussing the proposal."
      ],
      "why": "Has been discussing describes ongoing consideration. Since introduces its starting point.",
      "acceptedAnswers": [
        "The committee has been discussing the proposal since last month.",
        "Since last month, the committee has been discussing the proposal.",
        "Since last month the committee has been discussing the proposal."
      ]
    }
  },
  {
    "form": 10,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "Can we store the equipment in the yard tonight?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "outside",
        "left",
        "must",
        "overnight",
        "the",
        "equipment",
        "be",
        "not"
      ],
      "answer": [
        "The equipment must not be left outside overnight.",
        "The equipment must not be left overnight outside.",
        "Overnight, the equipment must not be left outside."
      ],
      "why": "Must not be left expresses a prohibition in the passive.",
      "acceptedAnswers": [
        "The equipment must not be left outside overnight.",
        "The equipment must not be left overnight outside.",
        "Overnight, the equipment must not be left outside.",
        "Overnight the equipment must not be left outside."
      ]
    }
  },
  {
    "form": 10,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "How did the groups save money?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "by",
        "able",
        "the",
        "their",
        "costs",
        "were",
        "groups",
        "sharing",
        "resources",
        "to",
        "reduce"
      ],
      "answer": [
        "By sharing resources, the groups were able to reduce their costs.",
        "The groups were able to reduce their costs by sharing resources."
      ],
      "why": "By takes the -ing form sharing. Were able to reports the result they achieved.",
      "acceptedAnswers": [
        "By sharing resources, the groups were able to reduce their costs.",
        "By sharing resources the groups were able to reduce their costs.",
        "The groups were able to reduce their costs by sharing resources."
      ]
    }
  },
  {
    "form": 10,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Did the project stay small?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "as",
        "of",
        "what",
        "project",
        "attracted",
        "a",
        "began",
        "dozens",
        "small",
        "volunteers"
      ],
      "answer": [
        "What began as a small project attracted dozens of volunteers."
      ],
      "why": "“What began as a small project” is a noun clause acting as the subject.",
      "acceptedAnswers": [
        "What began as a small project attracted dozens of volunteers."
      ]
    }
  },
  {
    "form": 10,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "The list you sent last week has several mistakes.",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "send",
        "it",
        "I",
        "me",
        "would",
        "if",
        "you",
        "list",
        "the",
        "appreciate",
        "updated",
        "could"
      ],
      "answer": [
        "I would appreciate it if you could send me the updated list."
      ],
      "why": "Would appreciate it if introduces a courteous request. Send can take me before the item requested.",
      "acceptedAnswers": [
        "I would appreciate it if you could send me the updated list."
      ]
    }
  },
  {
    "form": 11,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "Was the heating still working when help arrived?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "heating",
        "before",
        "the",
        "technician",
        "stopped",
        "working",
        "had",
        "the",
        "arrived"
      ],
      "answer": [
        "The heating had stopped working before the technician arrived.",
        "Before the technician arrived, the heating had stopped working."
      ],
      "why": "Had stopped places the failure first. Stop working means cease to function.",
      "acceptedAnswers": [
        "The heating had stopped working before the technician arrived.",
        "Before the technician arrived, the heating had stopped working.",
        "Before the technician arrived the heating had stopped working."
      ]
    }
  },
  {
    "form": 11,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "When will the furniture arrive?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "is",
        "as",
        "soon",
        "confirmed",
        "delivered",
        "be",
        "will",
        "as",
        "the",
        "furniture",
        "the",
        "payment"
      ],
      "answer": [
        "The furniture will be delivered as soon as the payment is confirmed.",
        "As soon as the payment is confirmed, the furniture will be delivered."
      ],
      "why": "As soon as takes the present passive is confirmed even though delivery is in the future.",
      "acceptedAnswers": [
        "The furniture will be delivered as soon as the payment is confirmed.",
        "As soon as the payment is confirmed, the furniture will be delivered.",
        "As soon as the payment is confirmed the furniture will be delivered."
      ]
    }
  },
  {
    "form": 11,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "Why is the room so cold?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "warmer",
        "were",
        "the",
        "the",
        "be",
        "sealed",
        "room",
        "if",
        "would",
        "window"
      ],
      "answer": [
        "If the window were sealed, the room would be warmer.",
        "The room would be warmer if the window were sealed."
      ],
      "why": "Second conditional: were in the if-clause, would + base verb in the result clause.",
      "acceptedAnswers": [
        "If the window were sealed, the room would be warmer.",
        "If the window were sealed the room would be warmer.",
        "The room would be warmer if the window were sealed."
      ]
    }
  },
  {
    "form": 11,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Has anyone inspected the building recently?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "renovation",
        "been",
        "the",
        "since",
        "has",
        "began",
        "building",
        "twice",
        "inspected",
        "the"
      ],
      "answer": [
        "The building has been inspected twice since the renovation began.",
        "Since the renovation began, the building has been inspected twice.",
        "The building has twice been inspected since the renovation began.",
        "The building has been twice inspected since the renovation began.",
        "Since the renovation began, the building has twice been inspected.",
        "Since the renovation began, the building has been twice inspected."
      ],
      "why": "Has been inspected is present perfect passive. Twice counts inspections since renovation began.",
      "acceptedAnswers": [
        "The building has been inspected twice since the renovation began.",
        "Since the renovation began, the building has been inspected twice.",
        "Since the renovation began the building has been inspected twice.",
        "The building has twice been inspected since the renovation began.",
        "The building has been twice inspected since the renovation began.",
        "Since the renovation began, the building has twice been inspected.",
        "Since the renovation began, the building has been twice inspected.",
        "Since the renovation began the building has twice been inspected.",
        "Since the renovation began the building has been twice inspected."
      ]
    }
  },
  {
    "form": 11,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Should we replace the lock before telling anyone?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "should",
        "the",
        "we",
        "replace",
        "the",
        "residents",
        "lock",
        "tell",
        "before",
        "we"
      ],
      "answer": [
        "We should tell the residents before we replace the lock.",
        "Before we replace the lock, we should tell the residents."
      ],
      "why": "“Should” gives advice; “before” links two actions with the same subject.",
      "acceptedAnswers": [
        "We should tell the residents before we replace the lock.",
        "Before we replace the lock, we should tell the residents.",
        "Before we replace the lock we should tell the residents."
      ]
    }
  },
  {
    "form": 12,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "Which argument are you going to develop first?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "which",
        "to",
        "not",
        "argument",
        "I",
        "first",
        "have",
        "develop",
        "decided"
      ],
      "answer": [
        "I have not decided which argument to develop first."
      ],
      "why": "“Which argument to develop” is an indirect question with an infinitive.",
      "acceptedAnswers": [
        "I have not decided which argument to develop first."
      ]
    }
  },
  {
    "form": 12,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Which sources belong in the list?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "every",
        "should",
        "source",
        "include",
        "the",
        "cited",
        "list",
        "paper",
        "the",
        "in"
      ],
      "answer": [
        "The list should include every source cited in the paper."
      ],
      "why": "“Cited in the paper” is a reduced relative clause after “source”.",
      "acceptedAnswers": [
        "The list should include every source cited in the paper."
      ]
    }
  },
  {
    "form": 12,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "What did you do after reading the feedback?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "after",
        "feedback",
        "rewrote",
        "final",
        "paragraph",
        "reading",
        "the",
        "I"
      ],
      "answer": [
        "After reading the feedback, I rewrote the final paragraph.",
        "I rewrote the final paragraph after reading the feedback."
      ],
      "why": "After + -ing introduces an earlier action with the same subject. Either clause order is possible.",
      "acceptedAnswers": [
        "After reading the feedback, I rewrote the final paragraph.",
        "After reading the feedback I rewrote the final paragraph.",
        "I rewrote the final paragraph after reading the feedback."
      ]
    }
  },
  {
    "form": 12,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Your first draft was confusing, but the revised conclusion is easy to understand. How do they compare?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "than",
        "in",
        "one",
        "conclusion",
        "the",
        "clearer",
        "was",
        "the",
        "my",
        "first",
        "draft"
      ],
      "answer": [
        "The conclusion was clearer than the one in my first draft."
      ],
      "why": "The context fixes the comparison: the new conclusion is the clearer one. “The one in my first draft” stands for the earlier conclusion.",
      "acceptedAnswers": [
        "The conclusion was clearer than the one in my first draft."
      ]
    }
  },
  {
    "form": 12,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "What would make this claim more convincing?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "more",
        "be",
        "the",
        "evidence",
        "convincing",
        "would",
        "if",
        "claim",
        "were",
        "stronger",
        "the"
      ],
      "answer": [
        "If the evidence were stronger, the claim would be more convincing.",
        "The claim would be more convincing if the evidence were stronger."
      ],
      "why": "Were stronger presents hypothetical evidence. Would be gives the resulting assessment.",
      "acceptedAnswers": [
        "If the evidence were stronger, the claim would be more convincing.",
        "If the evidence were stronger the claim would be more convincing.",
        "The claim would be more convincing if the evidence were stronger."
      ]
    }
  },
  {
    "form": 12,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "What was missing from the essay?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "if",
        "would",
        "it",
        "had",
        "have",
        "the",
        "essay",
        "included",
        "stronger",
        "counterargument",
        "a",
        "been"
      ],
      "answer": [
        "The essay would have been stronger if it had included a counterargument.",
        "If the essay had included a counterargument, it would have been stronger.",
        "If it had included a counterargument, the essay would have been stronger."
      ],
      "why": "Would have been stronger evaluates an unreal past result. Had included supplies the condition.",
      "acceptedAnswers": [
        "The essay would have been stronger if it had included a counterargument.",
        "If the essay had included a counterargument, it would have been stronger.",
        "If the essay had included a counterargument it would have been stronger.",
        "If it had included a counterargument, the essay would have been stronger.",
        "If it had included a counterargument the essay would have been stronger."
      ]
    }
  },
  {
    "form": 13,
    "pos": 0,
    "item": {
      "type": "Build a Sentence",
      "source": "Will a change in the weather affect the outdoor event?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "dangerous",
        "unless",
        "take",
        "will",
        "the",
        "place",
        "outdoor",
        "becomes",
        "event",
        "the",
        "weather"
      ],
      "answer": [
        "The outdoor event will take place unless the weather becomes dangerous.",
        "Unless the weather becomes dangerous, the outdoor event will take place."
      ],
      "why": "Unless introduces the exception to the plan. Becomes is present tense after unless.",
      "acceptedAnswers": [
        "The outdoor event will take place unless the weather becomes dangerous.",
        "Unless the weather becomes dangerous, the outdoor event will take place.",
        "Unless the weather becomes dangerous the outdoor event will take place."
      ]
    }
  },
  {
    "form": 13,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "What has the wind been like this week?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "unusually",
        "week",
        "we",
        "experiencing",
        "been",
        "winds",
        "strong",
        "this",
        "have"
      ],
      "answer": [
        "We have been experiencing unusually strong winds this week.",
        "This week, we have been experiencing unusually strong winds."
      ],
      "why": "Have been experiencing describes recent conditions. Unusually modifies strong.",
      "acceptedAnswers": [
        "We have been experiencing unusually strong winds this week.",
        "This week, we have been experiencing unusually strong winds.",
        "This week we have been experiencing unusually strong winds."
      ]
    }
  },
  {
    "form": 13,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Why were the paths slippery?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "paths",
        "turned",
        "slippery",
        "to",
        "rain",
        "ice",
        "the",
        "were",
        "the",
        "because",
        "had"
      ],
      "answer": [
        "The paths were slippery because the rain had turned to ice.",
        "Because the rain had turned to ice, the paths were slippery."
      ],
      "why": "Had turned marks the earlier change. Because introduces the cause of the slippery conditions.",
      "acceptedAnswers": [
        "The paths were slippery because the rain had turned to ice.",
        "Because the rain had turned to ice, the paths were slippery.",
        "Because the rain had turned to ice the paths were slippery."
      ]
    }
  },
  {
    "form": 13,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Would checking the forecast have changed what you packed?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "we",
        "waterproof",
        "forecast",
        "coats",
        "would",
        "brought",
        "have",
        "we",
        "checked",
        "the",
        "if",
        "had"
      ],
      "answer": [
        "If we had checked the forecast, we would have brought waterproof coats.",
        "We would have brought waterproof coats if we had checked the forecast."
      ],
      "why": "Third conditional: past perfect in the if-clause, would have + past participle in the result.",
      "acceptedAnswers": [
        "If we had checked the forecast, we would have brought waterproof coats.",
        "If we had checked the forecast we would have brought waterproof coats.",
        "We would have brought waterproof coats if we had checked the forecast."
      ]
    }
  },
  {
    "form": 14,
    "pos": 0,
    "item": {
      "type": "Build a Sentence",
      "source": "Did the final cost match your estimate?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "total",
        "had",
        "estimated",
        "than",
        "cost",
        "the",
        "we",
        "higher",
        "was"
      ],
      "answer": [
        "The total cost was higher than we had estimated."
      ],
      "why": "“Than we had estimated” compares the actual cost with an earlier estimate (past perfect).",
      "acceptedAnswers": [
        "The total cost was higher than we had estimated."
      ]
    }
  },
  {
    "form": 14,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "How could we spend less on materials?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "we",
        "the",
        "bought",
        "we",
        "in",
        "the",
        "bulk",
        "could",
        "cost",
        "if",
        "reduce",
        "materials"
      ],
      "answer": [
        "If we bought the materials in bulk, we could reduce the cost.",
        "We could reduce the cost if we bought the materials in bulk."
      ],
      "why": "If we bought introduces a hypothetical purchase. Could reduce expresses a possible saving.",
      "acceptedAnswers": [
        "If we bought the materials in bulk, we could reduce the cost.",
        "If we bought the materials in bulk we could reduce the cost.",
        "We could reduce the cost if we bought the materials in bulk."
      ]
    }
  },
  {
    "form": 14,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "How soon should I see the refund?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "working",
        "the",
        "refund",
        "within",
        "days",
        "five",
        "your",
        "should",
        "in",
        "account",
        "appear"
      ],
      "answer": [
        "The refund should appear in your account within five working days.",
        "Within five working days, the refund should appear in your account."
      ],
      "why": "Should appear expresses expectation. Within five working days sets the outer time limit.",
      "acceptedAnswers": [
        "The refund should appear in your account within five working days.",
        "Within five working days, the refund should appear in your account.",
        "Within five working days the refund should appear in your account."
      ]
    }
  },
  {
    "form": 14,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Is there anything you would like to check before you order?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "would",
        "to",
        "price",
        "includes",
        "the",
        "I",
        "like",
        "delivery",
        "whether",
        "know"
      ],
      "answer": [
        "I would like to know whether the price includes delivery."
      ],
      "why": "Whether introduces the indirect question. The price comes before includes.",
      "acceptedAnswers": [
        "I would like to know whether the price includes delivery."
      ]
    }
  },
  {
    "form": 14,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Can the project start while funding is uncertain?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "begin",
        "funding",
        "project",
        "the",
        "secured",
        "been",
        "the",
        "necessary",
        "cannot",
        "until",
        "has"
      ],
      "answer": [
        "The project cannot begin until the necessary funding has been secured.",
        "Until the necessary funding has been secured, the project cannot begin."
      ],
      "why": "Cannot begin until gives a prerequisite. Has been secured describes completion in the passive.",
      "acceptedAnswers": [
        "The project cannot begin until the necessary funding has been secured.",
        "Until the necessary funding has been secured, the project cannot begin.",
        "Until the necessary funding has been secured the project cannot begin."
      ]
    }
  },
  {
    "form": 15,
    "pos": 0,
    "item": {
      "type": "Build a Sentence",
      "source": "How did the speaker want us to prepare for discussion?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "before",
        "us",
        "speaker",
        "down",
        "asked",
        "our",
        "write",
        "the",
        "questions",
        "discussion",
        "the",
        "to"
      ],
      "answer": [
        "The speaker asked us to write down our questions before the discussion.",
        "Before the discussion, the speaker asked us to write down our questions.",
        "The speaker asked us to write our questions down before the discussion.",
        "Before the discussion, the speaker asked us to write our questions down."
      ],
      "why": "Asked us takes to write down. Before places the preparation ahead of the discussion.",
      "acceptedAnswers": [
        "The speaker asked us to write down our questions before the discussion.",
        "Before the discussion, the speaker asked us to write down our questions.",
        "Before the discussion the speaker asked us to write down our questions.",
        "The speaker asked us to write our questions down before the discussion.",
        "Before the discussion, the speaker asked us to write our questions down.",
        "Before the discussion the speaker asked us to write our questions down."
      ]
    }
  },
  {
    "form": 15,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Were the instructions as clear as they could have been?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "clearly",
        "have",
        "explained",
        "could",
        "the",
        "been",
        "instructions",
        "more"
      ],
      "answer": [
        "The instructions could have been explained more clearly.",
        "The instructions could have been more clearly explained."
      ],
      "why": "Could have been explained describes a possible improvement to a past explanation.",
      "acceptedAnswers": [
        "The instructions could have been explained more clearly.",
        "The instructions could have been more clearly explained."
      ]
    }
  },
  {
    "form": 15,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Has the debate club made a difference to her confidence?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "has",
        "much",
        "more",
        "the",
        "debate",
        "joining",
        "club",
        "she",
        "confident",
        "become",
        "since"
      ],
      "answer": [
        "She has become much more confident since joining the debate club.",
        "Since joining the debate club, she has become much more confident."
      ],
      "why": "Much intensifies the comparative more confident. Since joining marks the start of the change.",
      "acceptedAnswers": [
        "She has become much more confident since joining the debate club.",
        "Since joining the debate club, she has become much more confident.",
        "Since joining the debate club she has become much more confident."
      ]
    }
  },
  {
    "form": 15,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "When did everyone agree to meet again?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "to",
        "again",
        "everyone",
        "had",
        "once",
        "the",
        "proposal",
        "agreed",
        "we",
        "meet",
        "reviewed"
      ],
      "answer": [
        "We agreed to meet again once everyone had reviewed the proposal.",
        "Once everyone had reviewed the proposal, we agreed to meet again."
      ],
      "why": "Once introduces the prerequisite. Had reviewed places the review before the planned meeting.",
      "acceptedAnswers": [
        "We agreed to meet again once everyone had reviewed the proposal.",
        "Once everyone had reviewed the proposal, we agreed to meet again.",
        "Once everyone had reviewed the proposal we agreed to meet again."
      ]
    }
  },
  {
    "form": 15,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "That is the end of my explanation. Do you have any questions?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "last",
        "mind",
        "repeating",
        "your",
        "explanation",
        "would",
        "of",
        "part",
        "you"
      ],
      "answer": [
        "Would you mind repeating the last part of your explanation?"
      ],
      "why": "Would you mind takes repeating. Of your explanation identifies the part requested.",
      "acceptedAnswers": [
        "Would you mind repeating the last part of your explanation?"
      ]
    }
  },
  {
    "form": 15,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Why was the message confusing?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "had",
        "included",
        "the",
        "would",
        "a",
        "confused",
        "message",
        "been",
        "we",
        "date",
        "not",
        "have",
        "if"
      ],
      "answer": [
        "If the message had included a date, we would not have been confused.",
        "We would not have been confused if the message had included a date."
      ],
      "why": "Had included imagines a different message. Would not have been confused gives the unreal result.",
      "acceptedAnswers": [
        "If the message had included a date, we would not have been confused.",
        "If the message had included a date we would not have been confused.",
        "We would not have been confused if the message had included a date."
      ]
    }
  },
  {
    "form": 15,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Why did the presentation work so well?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "use",
        "what",
        "effective",
        "concrete",
        "presentation",
        "of",
        "was",
        "examples",
        "made",
        "the"
      ],
      "answer": [
        "What made the presentation effective was the use of concrete examples.",
        "The use of concrete examples was what made the presentation effective."
      ],
      "why": "What made the presentation effective is the subject of was. The use of concrete examples supplies the reason.",
      "acceptedAnswers": [
        "What made the presentation effective was the use of concrete examples.",
        "The use of concrete examples was what made the presentation effective."
      ]
    }
  },
  {
    "form": 16,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Could a clearer consent form have helped?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "form",
        "if",
        "the",
        "had",
        "been",
        "arisen",
        "fewer",
        "questions",
        "have",
        "consent",
        "would",
        "clearer"
      ],
      "answer": [
        "If the consent form had been clearer, fewer questions would have arisen.",
        "Fewer questions would have arisen if the consent form had been clearer."
      ],
      "why": "Third conditional: if + past perfect describes an unreal past condition; would have + past participle describes its hypothetical result.",
      "acceptedAnswers": [
        "If the consent form had been clearer, fewer questions would have arisen.",
        "If the consent form had been clearer fewer questions would have arisen.",
        "Fewer questions would have arisen if the consent form had been clearer."
      ]
    }
  },
  {
    "form": 16,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Should researchers report unexpected results?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "should",
        "contradict",
        "the",
        "reported",
        "they",
        "results",
        "expectations",
        "even",
        "when",
        "be"
      ],
      "answer": [
        "The results should be reported even when they contradict expectations.",
        "Even when they contradict expectations, the results should be reported."
      ],
      "why": "Should be reported is a passive recommendation. Even when extends it to surprising results.",
      "acceptedAnswers": [
        "The results should be reported even when they contradict expectations.",
        "Even when they contradict expectations, the results should be reported.",
        "Even when they contradict expectations the results should be reported."
      ]
    }
  },
  {
    "form": 16,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "What will happen to the information after analysis?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "information",
        "has",
        "the",
        "been",
        "deleted",
        "analysis",
        "once",
        "will",
        "be",
        "the",
        "completed"
      ],
      "answer": [
        "The information will be deleted once the analysis has been completed.",
        "Once the analysis has been completed, the information will be deleted."
      ],
      "why": "Once introduces the completion condition. Will be deleted gives the later action.",
      "acceptedAnswers": [
        "The information will be deleted once the analysis has been completed.",
        "Once the analysis has been completed, the information will be deleted.",
        "Once the analysis has been completed the information will be deleted."
      ]
    }
  },
  {
    "form": 16,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Did you ask about anonymous recording?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "be",
        "could",
        "we",
        "recorded",
        "interviews",
        "anonymously",
        "whether",
        "asked",
        "the"
      ],
      "answer": [
        "We asked whether the interviews could be recorded anonymously.",
        "We asked whether the interviews could be anonymously recorded."
      ],
      "why": "Whether reports the question. Could be recorded keeps the interviews as the passive subject.",
      "acceptedAnswers": [
        "We asked whether the interviews could be recorded anonymously.",
        "We asked whether the interviews could be anonymously recorded."
      ]
    }
  },
  {
    "form": 16,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "What rights must participants have?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "time",
        "withdraw",
        "must",
        "any",
        "to",
        "participants",
        "free",
        "be",
        "at"
      ],
      "answer": [
        "Participants must be free to withdraw at any time."
      ],
      "why": "“Be free to” + infinitive expresses permission.",
      "acceptedAnswers": [
        "Participants must be free to withdraw at any time."
      ]
    }
  },
  {
    "form": 16,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "Why was the study revised?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "after",
        "the",
        "ethical",
        "was",
        "raised",
        "concerns",
        "study",
        "reviewers",
        "revised",
        "the"
      ],
      "answer": [
        "The study was revised after the reviewers raised ethical concerns.",
        "After the reviewers raised ethical concerns, the study was revised."
      ],
      "why": "After places the review comments before the revision. Was revised keeps the study as the subject.",
      "acceptedAnswers": [
        "The study was revised after the reviewers raised ethical concerns.",
        "After the reviewers raised ethical concerns, the study was revised.",
        "After the reviewers raised ethical concerns the study was revised."
      ]
    }
  },
  {
    "form": 17,
    "pos": 1,
    "item": {
      "type": "Build a Sentence",
      "source": "What have you been doing about your pronunciation?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "have",
        "practice",
        "trying",
        "I",
        "improve",
        "my",
        "pronunciation",
        "daily",
        "been",
        "to",
        "through"
      ],
      "answer": [
        "I have been trying to improve my pronunciation through daily practice.",
        "Through daily practice, I have been trying to improve my pronunciation."
      ],
      "why": "Have been trying describes sustained effort. Through introduces the method.",
      "acceptedAnswers": [
        "I have been trying to improve my pronunciation through daily practice.",
        "Through daily practice, I have been trying to improve my pronunciation.",
        "Through daily practice I have been trying to improve my pronunciation."
      ]
    }
  },
  {
    "form": 17,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "When should we submit the assignments?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "closes",
        "assignments",
        "before",
        "should",
        "the",
        "platform",
        "be",
        "submitted"
      ],
      "answer": [
        "The assignments should be submitted before the platform closes.",
        "Before the platform closes, the assignments should be submitted."
      ],
      "why": "Should be submitted is passive. Before the platform closes supplies the deadline.",
      "acceptedAnswers": [
        "The assignments should be submitted before the platform closes.",
        "Before the platform closes, the assignments should be submitted.",
        "Before the platform closes the assignments should be submitted."
      ]
    }
  },
  {
    "form": 17,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Why was the lesson so difficult?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "if",
        "been",
        "would",
        "had",
        "reviewed",
        "we",
        "the",
        "easier",
        "vocabulary",
        "have",
        "the",
        "lesson"
      ],
      "answer": [
        "The lesson would have been easier if we had reviewed the vocabulary.",
        "If we had reviewed the vocabulary, the lesson would have been easier."
      ],
      "why": "Third conditional: if + past perfect describes an unreal past condition; would have + past participle describes its hypothetical result.",
      "acceptedAnswers": [
        "The lesson would have been easier if we had reviewed the vocabulary.",
        "If we had reviewed the vocabulary, the lesson would have been easier.",
        "If we had reviewed the vocabulary the lesson would have been easier."
      ]
    }
  },
  {
    "form": 17,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "The evening group has twenty students and the morning group has thirty. How do the groups compare?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "are",
        "there",
        "morning",
        "evening",
        "the",
        "group",
        "group",
        "fewer",
        "in",
        "than",
        "students",
        "the",
        "in"
      ],
      "answer": [
        "There are fewer students in the evening group than in the morning group."
      ],
      "why": "The context fixes the comparison: the evening group is the smaller one. “Fewer” goes with countable students.",
      "acceptedAnswers": [
        "There are fewer students in the evening group than in the morning group."
      ]
    }
  },
  {
    "form": 17,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "When did the rule finally make sense?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "I",
        "the",
        "after",
        "understood",
        "exercise",
        "the",
        "rule",
        "completing"
      ],
      "answer": [
        "I understood the rule after completing the exercise.",
        "After completing the exercise, I understood the rule."
      ],
      "why": "“After” + -ing links two actions by the same subject.",
      "acceptedAnswers": [
        "I understood the rule after completing the exercise.",
        "After completing the exercise, I understood the rule.",
        "After completing the exercise I understood the rule."
      ]
    }
  },
  {
    "form": 17,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Is there anything you would like to ask?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "will",
        "know",
        "we",
        "the",
        "whether",
        "recorded",
        "sessions",
        "to",
        "like",
        "be",
        "would"
      ],
      "answer": [
        "We would like to know whether the sessions will be recorded."
      ],
      "why": "Whether introduces a yes-or-no issue. Will be recorded describes a future passive action.",
      "acceptedAnswers": [
        "We would like to know whether the sessions will be recorded."
      ]
    }
  },
  {
    "form": 18,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "How could we make the device easier to carry?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "if",
        "lighter",
        "be",
        "device",
        "the",
        "the",
        "would",
        "were",
        "material",
        "to",
        "easier",
        "carry"
      ],
      "answer": [
        "If the material were lighter, the device would be easier to carry.",
        "The device would be easier to carry if the material were lighter."
      ],
      "why": "Were lighter is hypothetical. Easier to carry describes the resulting advantage.",
      "acceptedAnswers": [
        "If the material were lighter, the device would be easier to carry.",
        "If the material were lighter the device would be easier to carry.",
        "The device would be easier to carry if the material were lighter."
      ]
    }
  },
  {
    "form": 18,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Can we switch the machine on before the checks?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "safety",
        "before",
        "must",
        "the",
        "is",
        "switched",
        "completed",
        "on",
        "the",
        "be",
        "checks",
        "machine"
      ],
      "answer": [
        "The safety checks must be completed before the machine is switched on.",
        "Before the machine is switched on, the safety checks must be completed."
      ],
      "why": "Must be completed expresses a requirement. Before fixes the order of the two passive actions.",
      "acceptedAnswers": [
        "The safety checks must be completed before the machine is switched on.",
        "Before the machine is switched on, the safety checks must be completed.",
        "Before the machine is switched on the safety checks must be completed."
      ]
    }
  },
  {
    "form": 18,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "What happened to the transport-damaged parts?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "replaced",
        "during",
        "we",
        "that",
        "have",
        "transport",
        "were",
        "the",
        "parts",
        "damaged"
      ],
      "answer": [
        "We have replaced the parts that were damaged during transport."
      ],
      "why": "Present perfect for a completed action with present relevance; the relative clause identifies the parts.",
      "acceptedAnswers": [
        "We have replaced the parts that were damaged during transport."
      ]
    }
  },
  {
    "form": 18,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "The new model uses 80 watts and the old model uses 100. How do they compare?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "its",
        "the",
        "energy",
        "model",
        "new",
        "less",
        "predecessor",
        "than",
        "consumes"
      ],
      "answer": [
        "The new model consumes less energy than its predecessor."
      ],
      "why": "The context fixes the comparison: the new model uses less energy. “Its predecessor” stands for the old model.",
      "acceptedAnswers": [
        "The new model consumes less energy than its predecessor."
      ]
    }
  },
  {
    "form": 18,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Why didn’t the assembly fit?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "matched",
        "had",
        "would",
        "more",
        "accurate",
        "measurements",
        "been",
        "the",
        "if",
        "have",
        "parts"
      ],
      "answer": [
        "If the measurements had been more accurate, the parts would have matched.",
        "The parts would have matched if the measurements had been more accurate."
      ],
      "why": "Third conditional: if + past perfect describes an unreal past condition; would have + past participle describes its hypothetical result.",
      "acceptedAnswers": [
        "If the measurements had been more accurate, the parts would have matched.",
        "If the measurements had been more accurate the parts would have matched.",
        "The parts would have matched if the measurements had been more accurate."
      ]
    }
  },
  {
    "form": 19,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Could the venue have accommodated everyone without the extra room?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "would",
        "too",
        "without",
        "been",
        "venue",
        "the",
        "have",
        "small",
        "room",
        "additional"
      ],
      "answer": [
        "The venue would have been too small without the additional room.",
        "Without the additional room, the venue would have been too small."
      ],
      "why": "Would have been too small assesses an unreal past situation. Without identifies the missing resource.",
      "acceptedAnswers": [
        "The venue would have been too small without the additional room.",
        "Without the additional room, the venue would have been too small.",
        "Without the additional room the venue would have been too small."
      ]
    }
  },
  {
    "form": 19,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "When will the final programme be available?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "be",
        "soon",
        "approved",
        "programme",
        "as",
        "it",
        "is",
        "available",
        "will",
        "as",
        "final"
      ],
      "answer": [
        "The final programme will be available as soon as it is approved.",
        "As soon as it is approved, the final programme will be available."
      ],
      "why": "As soon as introduces the trigger. Is approved uses present tense for a future event in a time clause.",
      "acceptedAnswers": [
        "The final programme will be available as soon as it is approved.",
        "As soon as it is approved, the final programme will be available.",
        "As soon as it is approved the final programme will be available."
      ]
    }
  },
  {
    "form": 19,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "What did you do after signing in?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "completing",
        "collected",
        "registration",
        "we",
        "the",
        "name",
        "after",
        "badges",
        "our"
      ],
      "answer": [
        "After completing the registration, we collected our name badges.",
        "We collected our name badges after completing the registration."
      ],
      "why": "After + -ing introduces an earlier action with the same subject; it can come before or after the main clause.",
      "acceptedAnswers": [
        "After completing the registration, we collected our name badges.",
        "After completing the registration we collected our name badges.",
        "We collected our name badges after completing the registration."
      ]
    }
  },
  {
    "form": 19,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Why was there a delay?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "the",
        "number",
        "of",
        "visitors",
        "caused",
        "delay",
        "was",
        "that",
        "unexpected",
        "it"
      ],
      "answer": [
        "It was the unexpected number of visitors that caused the delay."
      ],
      "why": "The cleft construction highlights the unexpected number. Caused agrees in meaning with that entire noun phrase.",
      "acceptedAnswers": [
        "It was the unexpected number of visitors that caused the delay."
      ]
    }
  },
  {
    "form": 19,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "Do you have anything to add before we send the welcome email?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "to",
        "to",
        "look",
        "everyone",
        "welcoming",
        "the",
        "forward",
        "we",
        "conference"
      ],
      "answer": [
        "We look forward to welcoming everyone to the conference."
      ],
      "why": "In look forward to, to is a preposition. Welcoming follows it in the -ing form.",
      "acceptedAnswers": [
        "We look forward to welcoming everyone to the conference."
      ]
    }
  },
  {
    "form": 20,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Why did you miss the meeting?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "meeting",
        "had",
        "not",
        "if",
        "I",
        "missed",
        "checked",
        "have",
        "timetable",
        "the",
        "would",
        "my",
        "I"
      ],
      "answer": [
        "If I had checked my timetable, I would not have missed the meeting.",
        "I would not have missed the meeting if I had checked my timetable."
      ],
      "why": "Had checked is a past perfect condition. Would not have missed describes the unreal outcome.",
      "acceptedAnswers": [
        "If I had checked my timetable, I would not have missed the meeting.",
        "If I had checked my timetable I would not have missed the meeting.",
        "I would not have missed the meeting if I had checked my timetable."
      ]
    }
  },
  {
    "form": 20,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Are our notes ready for revision?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "notes",
        "need",
        "to",
        "begin",
        "revising",
        "we",
        "the",
        "be",
        "organised",
        "before"
      ],
      "answer": [
        "The notes need to be organised before we begin revising.",
        "Before we begin revising, the notes need to be organised."
      ],
      "why": "Need to be organised describes the prerequisite. Before we begin places revision later.",
      "acceptedAnswers": [
        "The notes need to be organised before we begin revising.",
        "Before we begin revising, the notes need to be organised.",
        "Before we begin revising the notes need to be organised."
      ]
    }
  },
  {
    "form": 20,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "What did she suggest doing about unexpected problems?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "setting",
        "suggested",
        "she",
        "aside",
        "unexpected",
        "for",
        "time",
        "problems"
      ],
      "answer": [
        "She suggested setting aside time for unexpected problems.",
        "She suggested setting time aside for unexpected problems."
      ],
      "why": "Suggested takes setting aside. For introduces the purpose of the reserved time.",
      "acceptedAnswers": [
        "She suggested setting aside time for unexpected problems.",
        "She suggested setting time aside for unexpected problems."
      ]
    }
  },
  {
    "form": 20,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "Why did the appointment time change?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "was",
        "was",
        "original",
        "appointment",
        "time",
        "inconvenient",
        "moved",
        "because",
        "the"
      ],
      "answer": [
        "The appointment was moved because the original time was inconvenient.",
        "Because the original time was inconvenient, the appointment was moved."
      ],
      "why": "Was moved presents the appointment as affected. Because introduces the reason.",
      "acceptedAnswers": [
        "The appointment was moved because the original time was inconvenient.",
        "Because the original time was inconvenient, the appointment was moved.",
        "Because the original time was inconvenient the appointment was moved."
      ]
    }
  },
  {
    "form": 20,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "What helps you concentrate when using your phone?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "is",
        "are",
        "disabled",
        "unnecessary",
        "to",
        "easier",
        "notifications",
        "it",
        "when",
        "concentrate"
      ],
      "answer": [
        "It is easier to concentrate when unnecessary notifications are disabled.",
        "When unnecessary notifications are disabled, it is easier to concentrate."
      ],
      "why": "It is easier introduces the evaluation. When describes the condition in which concentrating is easier.",
      "acceptedAnswers": [
        "It is easier to concentrate when unnecessary notifications are disabled.",
        "When unnecessary notifications are disabled, it is easier to concentrate.",
        "When unnecessary notifications are disabled it is easier to concentrate."
      ]
    }
  },
  {
    "form": 21,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "When did you start following the podcast?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "following",
        "since",
        "first",
        "its",
        "have",
        "episode",
        "I",
        "been",
        "podcast",
        "the"
      ],
      "answer": [
        "I have been following the podcast since its first episode.",
        "Since its first episode, I have been following the podcast."
      ],
      "why": "Since introduces a starting point. Have been following connects it to the present.",
      "acceptedAnswers": [
        "I have been following the podcast since its first episode.",
        "Since its first episode, I have been following the podcast.",
        "Since its first episode I have been following the podcast."
      ]
    }
  },
  {
    "form": 21,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "How would lowering the resolution affect the file?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "would",
        "file",
        "the",
        "smaller",
        "reduced",
        "were",
        "if",
        "resolution",
        "the",
        "be"
      ],
      "answer": [
        "The file would be smaller if the resolution were reduced.",
        "If the resolution were reduced, the file would be smaller."
      ],
      "why": "Would be smaller gives a hypothetical result. Were reduced is a passive condition.",
      "acceptedAnswers": [
        "The file would be smaller if the resolution were reduced.",
        "If the resolution were reduced, the file would be smaller.",
        "If the resolution were reduced the file would be smaller."
      ]
    }
  },
  {
    "form": 21,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Do you have a question about the recording?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "explain",
        "you",
        "the",
        "missing",
        "could",
        "from",
        "are",
        "this",
        "recording",
        "why",
        "captions"
      ],
      "answer": [
        "Could you explain why the captions are missing from this recording?"
      ],
      "why": "Could you explain introduces a polite question. Why the captions are missing uses statement order.",
      "acceptedAnswers": [
        "Could you explain why the captions are missing from this recording?"
      ]
    }
  },
  {
    "form": 21,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Had every figure been checked when the report appeared?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "all",
        "published",
        "had",
        "report",
        "was",
        "checked",
        "been",
        "the",
        "before",
        "figures"
      ],
      "answer": [
        "The report was published before all the figures had been checked.",
        "Before all the figures had been checked, the report was published."
      ],
      "why": "Before links publication to an incomplete checking process. Had been checked is past perfect passive.",
      "acceptedAnswers": [
        "The report was published before all the figures had been checked.",
        "Before all the figures had been checked, the report was published.",
        "Before all the figures had been checked the report was published."
      ]
    }
  },
  {
    "form": 21,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "When did you notice the omission?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "not",
        "detail",
        "the",
        "until",
        "I",
        "the",
        "watched",
        "recording",
        "I",
        "notice",
        "did",
        "missing"
      ],
      "answer": [
        "I did not notice the missing detail until I watched the recording.",
        "Not until I watched the recording did I notice the missing detail."
      ],
      "why": "“Did not … until” is the ordinary pattern.",
      "acceptedAnswers": [
        "I did not notice the missing detail until I watched the recording.",
        "Not until I watched the recording did I notice the missing detail."
      ]
    }
  },
  {
    "form": 21,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "What should we do before we share the article?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "sharing",
        "the",
        "verify",
        "article",
        "the",
        "should",
        "we",
        "before",
        "source"
      ],
      "answer": [
        "We should verify the source before sharing the article.",
        "Before sharing the article, we should verify the source."
      ],
      "why": "Should verify takes the source as its object. Before sharing places verification first.",
      "acceptedAnswers": [
        "We should verify the source before sharing the article.",
        "Before sharing the article, we should verify the source.",
        "Before sharing the article we should verify the source."
      ]
    }
  },
  {
    "form": 22,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "Could better communication have resolved the disagreement?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "disagreement",
        "clearer",
        "resolved",
        "could",
        "have",
        "been",
        "the",
        "communication",
        "with"
      ],
      "answer": [
        "The disagreement could have been resolved with clearer communication.",
        "With clearer communication, the disagreement could have been resolved."
      ],
      "why": "Could have been resolved is a modal perfect passive describing a missed possibility.",
      "acceptedAnswers": [
        "The disagreement could have been resolved with clearer communication.",
        "With clearer communication, the disagreement could have been resolved.",
        "With clearer communication the disagreement could have been resolved."
      ]
    }
  },
  {
    "form": 22,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "How did your colleague respond when you fell behind?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "was",
        "realised",
        "behind",
        "when",
        "to",
        "she",
        "my",
        "help",
        "colleague",
        "falling",
        "offered",
        "I"
      ],
      "answer": [
        "My colleague offered to help when she realised I was falling behind.",
        "When she realised I was falling behind, my colleague offered to help."
      ],
      "why": "Offered to help describes the response. Was falling behind describes the situation she noticed.",
      "acceptedAnswers": [
        "My colleague offered to help when she realised I was falling behind.",
        "When she realised I was falling behind, my colleague offered to help.",
        "When she realised I was falling behind my colleague offered to help."
      ]
    }
  },
  {
    "form": 22,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "Could an earlier discussion have prevented the delay?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "earlier",
        "we",
        "avoided",
        "might",
        "discussed",
        "have",
        "delay",
        "the",
        "problem",
        "if",
        "we",
        "the",
        "had"
      ],
      "answer": [
        "If we had discussed the problem earlier, we might have avoided the delay.",
        "We might have avoided the delay if we had discussed the problem earlier."
      ],
      "why": "Had discussed describes the unreal past condition. Might have avoided presents the result as possible.",
      "acceptedAnswers": [
        "If we had discussed the problem earlier, we might have avoided the delay.",
        "If we had discussed the problem earlier we might have avoided the delay.",
        "We might have avoided the delay if we had discussed the problem earlier."
      ]
    }
  },
  {
    "form": 22,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "Could everyone contribute before the vote?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "everyone",
        "contribute",
        "before",
        "was",
        "encouraged",
        "to",
        "vote",
        "was",
        "the",
        "taken"
      ],
      "answer": [
        "Everyone was encouraged to contribute before the vote was taken.",
        "Before the vote was taken, everyone was encouraged to contribute."
      ],
      "why": "Was encouraged agrees with everyone. Before the vote was taken establishes the order.",
      "acceptedAnswers": [
        "Everyone was encouraged to contribute before the vote was taken.",
        "Before the vote was taken, everyone was encouraged to contribute.",
        "Before the vote was taken everyone was encouraged to contribute."
      ]
    }
  },
  {
    "form": 22,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "How organised was the team near the deadline?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "organised",
        "although",
        "deadline",
        "the",
        "close",
        "remained",
        "team",
        "was",
        "well"
      ],
      "answer": [
        "Although the deadline was close, the team remained well organised.",
        "The team remained well organised although the deadline was close."
      ],
      "why": "Although introduces the difficulty. Remained takes the complement well organised.",
      "acceptedAnswers": [
        "Although the deadline was close, the team remained well organised.",
        "Although the deadline was close the team remained well organised.",
        "The team remained well organised although the deadline was close."
      ]
    }
  },
  {
    "form": 22,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "What helped your group most?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "what",
        "specific",
        "the",
        "was",
        "agreeing",
        "responsibilities",
        "helped",
        "group",
        "most",
        "on"
      ],
      "answer": [
        "What helped the group most was agreeing on specific responsibilities.",
        "Agreeing on specific responsibilities was what helped the group most."
      ],
      "why": "What helped the group most forms the subject. Agreeing names the helpful action.",
      "acceptedAnswers": [
        "What helped the group most was agreeing on specific responsibilities.",
        "Agreeing on specific responsibilities was what helped the group most."
      ]
    }
  },
  {
    "form": 23,
    "pos": 0,
    "item": {
      "type": "Build a Sentence",
      "source": "How much progress do you hope to make by the end of the month?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "I",
        "to",
        "the",
        "the",
        "hope",
        "have",
        "completed",
        "end",
        "month",
        "by",
        "of",
        "this",
        "application"
      ],
      "answer": [
        "I hope to have completed the application by the end of this month.",
        "By the end of this month, I hope to have completed the application."
      ],
      "why": "Hope to have completed looks ahead to a deadline by which the work should be finished.",
      "acceptedAnswers": [
        "I hope to have completed the application by the end of this month.",
        "By the end of this month, I hope to have completed the application.",
        "By the end of this month I hope to have completed the application."
      ]
    }
  },
  {
    "form": 23,
    "pos": 2,
    "item": {
      "type": "Build a Sentence",
      "source": "What would acceptance mean for your living arrangements?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "I",
        "need",
        "I",
        "would",
        "were",
        "to",
        "accommodation",
        "if",
        "accepted",
        "arrange"
      ],
      "answer": [
        "If I were accepted, I would need to arrange accommodation.",
        "I would need to arrange accommodation if I were accepted."
      ],
      "why": "Were accepted is a hypothetical passive. Would need to arrange states the practical consequence.",
      "acceptedAnswers": [
        "If I were accepted, I would need to arrange accommodation.",
        "If I were accepted I would need to arrange accommodation.",
        "I would need to arrange accommodation if I were accepted."
      ]
    }
  },
  {
    "form": 23,
    "pos": 3,
    "item": {
      "type": "Build a Sentence",
      "source": "Can we submit these documents in their current language?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "must",
        "be",
        "the",
        "they",
        "be",
        "submitted",
        "documents",
        "before",
        "translated",
        "can"
      ],
      "answer": [
        "The documents must be translated before they can be submitted.",
        "Before they can be submitted, the documents must be translated."
      ],
      "why": "Must be translated gives the requirement. Before introduces the next permissible step.",
      "acceptedAnswers": [
        "The documents must be translated before they can be submitted.",
        "Before they can be submitted, the documents must be translated.",
        "Before they can be submitted the documents must be translated."
      ]
    }
  },
  {
    "form": 23,
    "pos": 4,
    "item": {
      "type": "Build a Sentence",
      "source": "How long have you been looking into scholarships?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "scholarship",
        "been",
        "have",
        "for",
        "I",
        "weeks",
        "opportunities",
        "several",
        "researching"
      ],
      "answer": [
        "I have been researching scholarship opportunities for several weeks.",
        "For several weeks, I have been researching scholarship opportunities."
      ],
      "why": "Have been researching describes ongoing work. For introduces the duration.",
      "acceptedAnswers": [
        "I have been researching scholarship opportunities for several weeks.",
        "For several weeks, I have been researching scholarship opportunities.",
        "For several weeks I have been researching scholarship opportunities."
      ]
    }
  },
  {
    "form": 23,
    "pos": 5,
    "item": {
      "type": "Build a Sentence",
      "source": "Is there anything you would like to ask the admissions office?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "could",
        "period",
        "tell",
        "when",
        "me",
        "the",
        "begins",
        "application",
        "next",
        "you"
      ],
      "answer": [
        "Could you tell me when the next application period begins?"
      ],
      "why": "Could you tell me introduces the request. In the when-clause, period precedes begins.",
      "acceptedAnswers": [
        "Could you tell me when the next application period begins?"
      ]
    }
  },
  {
    "form": 23,
    "pos": 6,
    "item": {
      "type": "Build a Sentence",
      "source": "Did the admissions team review your file before scheduling the interview?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "scheduled",
        "reviewed",
        "file",
        "the",
        "team",
        "was",
        "had",
        "admissions",
        "after",
        "the",
        "interview",
        "my"
      ],
      "answer": [
        "The interview was scheduled after the admissions team had reviewed my file.",
        "After the admissions team had reviewed my file, the interview was scheduled."
      ],
      "why": "Had reviewed places the file review earlier. Was scheduled describes the later action.",
      "acceptedAnswers": [
        "The interview was scheduled after the admissions team had reviewed my file.",
        "After the admissions team had reviewed my file, the interview was scheduled.",
        "After the admissions team had reviewed my file the interview was scheduled."
      ]
    }
  },
  {
    "form": 23,
    "pos": 7,
    "item": {
      "type": "Build a Sentence",
      "source": "Which skills could you develop on the course?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "course",
        "me",
        "practical",
        "would",
        "theoretical",
        "develop",
        "allow",
        "skills",
        "and",
        "to",
        "both"
      ],
      "answer": [
        "The course would allow me to develop both theoretical and practical skills.",
        "The course would allow me to develop both practical and theoretical skills."
      ],
      "why": "Allow takes me followed by to develop. Both and pairs the two kinds of skills.",
      "acceptedAnswers": [
        "The course would allow me to develop both theoretical and practical skills.",
        "The course would allow me to develop both practical and theoretical skills."
      ]
    }
  },
  {
    "form": 23,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "How far will you have got with your plans a year from now?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "made",
        "time",
        "year",
        "will",
        "decision",
        "next",
        "my",
        "have",
        "by",
        "a",
        "studies",
        "about",
        "I",
        "this"
      ],
      "answer": [
        "By this time next year, I will have made a decision about my studies.",
        "I will have made a decision about my studies by this time next year."
      ],
      "why": "Will have made presents the decision as complete by a future time. About my studies identifies the decision's subject.",
      "acceptedAnswers": [
        "By this time next year, I will have made a decision about my studies.",
        "By this time next year I will have made a decision about my studies.",
        "I will have made a decision about my studies by this time next year."
      ]
    }
  },
  {
    "form": 2,
    "pos": 8,
    "item": {
      "type": "Build a Sentence",
      "source": "Offering more kinds of food helps us accommodate more guests. Why is variety useful?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "menu",
        "serve",
        "the",
        "people",
        "the",
        "the",
        "can",
        "more",
        "it",
        "more",
        "varied",
        "is"
      ],
      "answer": [
        "The more varied the menu is, the more people it can serve."
      ],
      "why": "Comparative correlative: “the + comparative …, the + comparative …”. The prompt fixes which factor is the cause (variety) and which is the result (people served).",
      "acceptedAnswers": [
        "The more varied the menu is, the more people it can serve.",
        "The more varied the menu is the more people it can serve."
      ]
    }
  },
  {
    "form": 11,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "The leaking pipe is causing damage every minute. Why should we repair it sooner?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "the",
        "is",
        "damage",
        "repaired",
        "the",
        "less",
        "it",
        "will",
        "the",
        "leak",
        "cause",
        "sooner"
      ],
      "answer": [
        "The sooner the leak is repaired, the less damage it will cause."
      ],
      "why": "Comparative correlative. The prompt fixes the direction: the speed of the repair determines the amount of damage, not the reverse.",
      "acceptedAnswers": [
        "The sooner the leak is repaired, the less damage it will cause.",
        "The sooner the leak is repaired the less damage it will cause."
      ]
    }
  },
  {
    "form": 15,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "Listening more carefully helps you understand a speaker and formulate your reply. How are these related?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "more",
        "you",
        "the",
        "respond",
        "to",
        "it",
        "the",
        "becomes",
        "easier",
        "carefully",
        "listen"
      ],
      "answer": [
        "The more carefully you listen, the easier it becomes to respond."
      ],
      "why": "Comparative correlative. The prompt fixes the direction: careful listening makes responding easier.",
      "acceptedAnswers": [
        "The more carefully you listen, the easier it becomes to respond.",
        "The more carefully you listen the easier it becomes to respond."
      ]
    }
  },
  {
    "form": 20,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "The exam date is fixed. What happens to our revision time if we start preparing earlier?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "to",
        "start",
        "time",
        "more",
        "earlier",
        "have",
        "will",
        "the",
        "we",
        "revise",
        "we",
        "the"
      ],
      "answer": [
        "The earlier we start, the more time we will have to revise."
      ],
      "why": "Comparative correlative. The prompt fixes the direction: starting early gives more time to revise.",
      "acceptedAnswers": [
        "The earlier we start, the more time we will have to revise.",
        "The earlier we start the more time we will have to revise."
      ]
    }
  },
  {
    "form": 21,
    "pos": 9,
    "item": {
      "type": "Build a Sentence",
      "source": "The recording is easier to understand when its sound quality improves. How does audio clarity affect comprehension?",
      "ask": "Arrange the words into a grammatical sentence.",
      "tokens": [
        "is",
        "is",
        "audio",
        "the",
        "clearer",
        "to",
        "it",
        "discussion",
        "the",
        "easier",
        "the",
        "follow",
        "the"
      ],
      "answer": [
        "The clearer the audio is, the easier it is to follow the discussion."
      ],
      "why": "Comparative correlative. The prompt fixes the direction: clearer audio makes the discussion easier to follow.",
      "acceptedAnswers": [
        "The clearer the audio is, the easier it is to follow the discussion.",
        "The clearer the audio is the easier it is to follow the discussion."
      ]
    }
  },
  {
    "form": 0,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You reserved an appointment at the university archive for Tuesday, but your research supervisor can only come with you on Thursday.\nWrite an email to the archivist. In your email, do the following:\n• Explain the scheduling conflict.\n• Request a new appointment.\n• Ask whether the materials you reserved can be held for you.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The response identifies the existing appointment, explains why it must change, proposes a workable alternative and asks explicitly about the reserved volumes. The follow-up question anticipates a practical problem without assuming permission. The greeting, requests and closing fit correspondence with an archivist. This is an original example, not a scored ETS response.\n\nSample response (Speakbase)\nDear Archivist,\n\nI have an appointment to consult the local newspaper collection on Tuesday. Unfortunately, my research supervisor, who needs to help me assess the material, is available only on Thursday. Would it be possible to move our appointment to Thursday afternoon? We could arrive any time after one o'clock.\n\nI have already requested several newspaper volumes for Tuesday. Could you keep those materials reserved until our new appointment? If the volumes must be returned to storage, please let me know whether I should submit another request.\n\nThank you for helping us arrange the visit. I can send my booking reference if needed.\n\nBest regards,\nAlex",
      "model": "Dear Archivist,\n\nI have an appointment to consult the local newspaper collection on Tuesday. Unfortunately, my research supervisor, who needs to help me assess the material, is available only on Thursday. Would it be possible to move our appointment to Thursday afternoon? We could arrive any time after one o'clock.\n\nI have already requested several newspaper volumes for Tuesday. Could you keep those materials reserved until our new appointment? If the volumes must be returned to storage, please let me know whether I should submit another request.\n\nThank you for helping us arrange the visit. I can send my booking reference if needed.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 1,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "The campus shuttle you take to your first class has repeatedly arrived after the class begins.\nWrite an email to the transport coordinator. In your email, do the following:\n• Describe the problem.\n• Explain how it affects students.\n• Suggest a practical change to the service.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "Arrival times establish a recurring problem. Missing setup instructions gives the delay a concrete consequence, and the proposed trial can be evaluated.\n\nSample response (Speakbase)\nDear Transport Team,\n\nThe 8:20 shuttle from West Hall reached campus after nine on three mornings this week. Several of us take the same chemistry class, and by the time we get to the lab we have missed the instructions for setting up our equipment.\n\nCould you try moving that departure fifteen minutes earlier for a week? I would be happy to record our arrival times so you can see whether the change helps before revising the printed timetable.\n\nBest regards,\nAlex",
      "model": "Dear Transport Team,\n\nThe 8:20 shuttle from West Hall reached campus after nine on three mornings this week. Several of us take the same chemistry class, and by the time we get to the lab we have missed the instructions for setting up our equipment.\n\nCould you try moving that departure fifteen minutes earlier for a week? I would be happy to record our arrival times so you can see whether the change helps before revising the printed timetable.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 2,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "A catering service delivered lunch for your workshop, but the meals do not match the dietary information you submitted.\nWrite an email to the event organiser. In your email, do the following:\n• Explain what was wrong with the order.\n• Request a replacement.\n• Ask how future orders can be corrected.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The writer identifies the discrepancy using the confirmation and labels, gives a delivery location and time, and asks who should verify the next order.\n\nSample response (Speakbase)\nDear Ms Patel,\n\nThank you for arranging lunch for the workshop. Our order confirmation lists six dairy-free lunches, but the six boxes marked for our table all contain cheese sandwiches. We have set them aside with their labels attached.\n\nCould the caterer bring six suitable replacements to Room 12 before the lunch break ends at one? For our next workshop, should I confirm the dietary list directly with the caterer or send it to you for a final check?\n\nBest regards,\nAlex",
      "model": "Dear Ms Patel,\n\nThank you for arranging lunch for the workshop. Our order confirmation lists six dairy-free lunches, but the six boxes marked for our table all contain cheese sandwiches. We have set them aside with their labels attached.\n\nCould the caterer bring six suitable replacements to Room 12 before the lunch break ends at one? For our next workshop, should I confirm the dietary list directly with the caterer or send it to you for a final check?\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 3,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "Your community garden’s recycling bins have disappeared while the entrance is being renovated.\nWrite an email to the project manager. In your email, do the following:\n• Explain why the bins are needed.\n• Suggest a temporary arrangement.\n• Ask when the permanent bins will return.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The example explains why the bins matter. The suggested location and collection arrangement make the temporary solution workable.\n\nSample response (Speakbase)\nDear Mr Chen,\n\nSince the renovation crew fenced off the garden entrance, our recycling bins have been gone. Volunteers now have nowhere to put the cardboard trays from plant deliveries. Leaving them beside the shed makes it difficult to move wheelbarrows through the gate.\n\nCould we keep a covered collection bin by the side entrance while the work continues? Our Saturday volunteers can empty it. Do you know when the permanent bins will be accessible again?\n\nBest regards,\nAlex",
      "model": "Dear Mr Chen,\n\nSince the renovation crew fenced off the garden entrance, our recycling bins have been gone. Volunteers now have nowhere to put the cardboard trays from plant deliveries. Leaving them beside the shed makes it difficult to move wheelbarrows through the gate.\n\nCould we keep a covered collection bin by the side entrance while the work continues? Our Saturday volunteers can empty it. Do you know when the permanent bins will be accessible again?\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 4,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You cannot enter an online course because its password-reset page fails.\nWrite an email to the technical support team. In your email, do the following:\n• Describe the error.\n• Explain why the problem is urgent.\n• Ask for a secure way to regain access.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The sequence describes a reproducible error and prior troubleshooting. The deadline explains the urgency and the request leaves identity verification with support.\n\nSample response (Speakbase)\nDear Support Team,\n\nWhen I follow the reset link for my course account, I see a blank page as soon as I select a new password. I requested a fresh link and tried a second browser, with the same result.\n\nMy first assignment is due tonight, and the submission page is inside the course. Could you tell me how to verify my identity and obtain a working reset link? I can stop by the help desk this afternoon if verification needs to be done in person.\n\nBest regards,\nAlex",
      "model": "Dear Support Team,\n\nWhen I follow the reset link for my course account, I see a blank page as soon as I select a new password. I requested a fresh link and tried a second browser, with the same result.\n\nMy first assignment is due tonight, and the submission page is inside the course. Could you tell me how to verify my identity and obtain a working reset link? I can stop by the help desk this afternoon if verification needs to be done in person.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 5,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "Your internship supervisor has scheduled two training sessions that overlap with your college classes.\nWrite an email to your supervisor. In your email, do the following:\n• Explain the overlap.\n• Propose alternatives.\n• Express your interest in attending the training.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "Each conflict has its own alternative. The final sentence ties the requests to preparation for the internship.\n\nSample response (Speakbase)\nDear Dr Lewis,\n\nI am looking forward to the training on equipment booking and lab records. Unfortunately, Tuesday's booking session overlaps with my statistics exam, and Thursday's records session falls during a compulsory lab.\n\nI saw that the booking demonstration runs again on Friday. Could I join that group? For the records session, I could come in early on Wednesday and work through a sample entry with a supervisor. I would like to practise both procedures before my first shift.\n\nBest regards,\nAlex",
      "model": "Dear Dr Lewis,\n\nI am looking forward to the training on equipment booking and lab records. Unfortunately, Tuesday's booking session overlaps with my statistics exam, and Thursday's records session falls during a compulsory lab.\n\nI saw that the booking demonstration runs again on Friday. Could I join that group? For the records session, I could come in early on Wednesday and work through a sample entry with a supervisor. I would like to practise both procedures before my first shift.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 6,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You booked a beginner exercise class, but your confirmation lists an advanced session.\nWrite an email to the fitness centre. In your email, do the following:\n• Explain the mistake.\n• Ask to be moved to the correct group.\n• Ask whether your payment can be used for the new booking.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The two class descriptions identify the booking error. The writer asks about both the transfer and the existing payment.\n\nSample response (Speakbase)\nDear Fitness Centre Team,\n\nI selected the beginner swimming class on Saturday mornings, but my confirmation places me in the advanced group on Friday evening. I have only recently started swimming and still need help with basic breathing technique.\n\nCould you move my booking to the Saturday beginner group? The fee has already been charged to my card. Please let me know whether that payment can be transferred with the booking and whether I need to complete another form.\n\nBest regards,\nAlex",
      "model": "Dear Fitness Centre Team,\n\nI selected the beginner swimming class on Saturday mornings, but my confirmation places me in the advanced group on Friday evening. I have only recently started swimming and still need help with basic breathing technique.\n\nCould you move my booking to the Saturday beginner group? The fee has already been charged to my card. Please let me know whether that payment can be transferred with the booking and whether I need to complete another form.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 7,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You booked a guided city tour, but the organiser moved the departure time without telling you, and you missed the tour.\nWrite an email to the tour company. In your email, do the following:\n• Describe what happened.\n• Ask for an alternative tour.\n• Request confirmation of the new arrangements.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The timeline explains the missed departure. The writer proposes a specific replacement and asks for the two details needed to attend.\n\nSample response (Speakbase)\nDear Tour Team,\n\nMy confirmation for yesterday's walking tour said to meet at the station at ten. When I arrived at 9:45, the guide had already left. The ticket office told me the departure had been moved to nine, but I could find no update in my email.\n\nWould it be possible to use my ticket for the Sunday tour instead? If there is space, please send me the confirmed departure time and meeting point so I can arrive before the group leaves.\n\nBest regards,\nAlex",
      "model": "Dear Tour Team,\n\nMy confirmation for yesterday's walking tour said to meet at the station at ten. When I arrived at 9:45, the guide had already left. The ticket office told me the departure had been moved to nine, but I could find no update in my email.\n\nWould it be possible to use my ticket for the Sunday tour instead? If there is space, please send me the confirmed departure time and meeting point so I can arrive before the group leaves.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 8,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You missed a laboratory demonstration because the timetable changed after you last checked it.\nWrite an email to your instructor. In your email, do the following:\n• Explain the situation.\n• Ask how you can catch up.\n• Suggest a way for students to receive future changes.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The account takes responsibility for catching up. It proposes two ways to learn the procedure and a practical channel for future changes.\n\nSample response (Speakbase)\nDear Professor Hall,\n\nI missed the microscope demonstration on Monday. I had checked the timetable on Sunday evening and written down two o'clock. When I arrived, I learned the session had been moved to the morning.\n\nCould I attend the other lab group's demonstration or practise the setup during office hours? I want to be ready before we prepare our slides. Would it be possible to post future timetable changes as course announcements so students receive an alert?\n\nBest regards,\nAlex",
      "model": "Dear Professor Hall,\n\nI missed the microscope demonstration on Monday. I had checked the timetable on Sunday evening and written down two o'clock. When I arrived, I learned the session had been moved to the morning.\n\nCould I attend the other lab group's demonstration or practise the setup during office hours? I want to be ready before we prepare our slides. Would it be possible to post future timetable changes as course announcements so students receive an alert?\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 9,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "Your student art group has been given an exhibition space that is too small for your planned works.\nWrite an email to the gallery coordinator. In your email, do the following:\n• Explain the problem.\n• Propose a different layout.\n• Request a meeting.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The physical constraint motivates a specific layout change. Offering a drawing gives the requested meeting a clear purpose.\n\nSample response (Speakbase)\nDear Gallery Team,\n\nOur group measured the wall assigned to us yesterday. The three framed landscapes fit, but the two sculptures would block the walkway if we placed them in front as planned.\n\nCould we hang the landscapes together and move the sculptures to the alcove beside the entrance? We can bring a scale drawing showing the space around each piece. Would you have fifteen minutes on Thursday afternoon to look at the layout with us before we start installing?\n\nBest regards,\nAlex",
      "model": "Dear Gallery Team,\n\nOur group measured the wall assigned to us yesterday. The three framed landscapes fit, but the two sculptures would block the walkway if we placed them in front as planned.\n\nCould we hang the landscapes together and move the sculptures to the alcove beside the entrance? We can bring a scale drawing showing the space around each piece. Would you have fifteen minutes on Thursday afternoon to look at the layout with us before we start installing?\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 10,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You volunteered for a community repair event, but the organiser assigned you a task you have not been trained to do.\nWrite an email to the organiser. In your email, do the following:\n• Describe your concern.\n• Offer a suitable alternative role.\n• Ask about training.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The writer describes the skills gap, offers an immediately useful role and asks about supervised preparation for future work.\n\nSample response (Speakbase)\nDear Repair Day Team,\n\nI noticed that the rota lists me at the electrical repair table. I volunteered to help with bicycle maintenance and have never been trained to assess electrical equipment. I would feel comfortable checking tyre pressure and helping visitors register their bikes instead.\n\nCould I move to the bicycle table for this event? I would also like to learn how the electrical team works. Is there a supervised training session volunteers can attend before taking on that assignment?\n\nBest regards,\nAlex",
      "model": "Dear Repair Day Team,\n\nI noticed that the rota lists me at the electrical repair table. I volunteered to help with bicycle maintenance and have never been trained to assess electrical equipment. I would feel comfortable checking tyre pressure and helping visitors register their bikes instead.\n\nCould I move to the bicycle table for this event? I would also like to learn how the electrical team works. Is there a supervised training session volunteers can attend before taking on that assignment?\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 11,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "The heating in your student accommodation has been unreliable for several days.\nWrite an email to the accommodation office. In your email, do the following:\n• Describe the problem.\n• Explain how it affects you.\n• Request a repair appointment.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The pattern of the fault and room number help staff arrange service. Its impact and a realistic access window support the request.\n\nSample response (Speakbase)\nDear Accommodation Team,\n\nThe radiator in Room 214 has stopped heating several evenings this week. It warms up briefly in the afternoon but is cold again by bedtime. My roommate and I have been studying in the common room because our desks are beside the cold window.\n\nCould someone inspect the radiator this week? One of us will be home on Wednesday between two and five. If that time is already booked, please suggest another appointment so we can arrange access.\n\nBest regards,\nAlex",
      "model": "Dear Accommodation Team,\n\nThe radiator in Room 214 has stopped heating several evenings this week. It warms up briefly in the afternoon but is cold again by bedtime. My roommate and I have been studying in the common room because our desks are beside the cold window.\n\nCould someone inspect the radiator this week? One of us will be home on Wednesday between two and five. If that time is already booked, please suggest another appointment so we can arrange access.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 12,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You received feedback on an essay but cannot understand two of the comments.\nWrite an email to your instructor. In your email, do the following:\n• Identify the comments that are unclear.\n• Describe what you have already tried.\n• Request a short meeting or a clarification.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The writer identifies each comment and describes a distinct revision attempt, giving the instructor specific material to discuss.\n\nSample response (Speakbase)\nDear Professor Reed,\n\nI am revising my essay and would appreciate help with two margin comments. Where you wrote “scope” beside my introduction, do you mean I should focus on one city? I tried narrowing the title, but the examples still cover three regions.\n\nI am also unsure what “link back” means after my second quotation. I added a sentence explaining the quotation, but I cannot tell whether it connects clearly to my claim. Could I bring both revisions to office hours on Friday?\n\nBest regards,\nAlex",
      "model": "Dear Professor Reed,\n\nI am revising my essay and would appreciate help with two margin comments. Where you wrote “scope” beside my introduction, do you mean I should focus on one city? I tried narrowing the title, but the examples still cover three regions.\n\nI am also unsure what “link back” means after my second quotation. I added a sentence explaining the quotation, but I cannot tell whether it connects clearly to my claim. Could I bring both revisions to office hours on Friday?\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 13,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "A field trip was cancelled because of severe weather, but you have already paid for transport.\nWrite an email to the trip coordinator. In your email, do the following:\n• Ask whether the trip will be rescheduled.\n• Ask what will happen to your payment.\n• Ask how students will receive updates.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The email asks separately about rescheduling, treatment of the fee and the update channel. The work commitment explains why advance notice matters.\n\nSample response (Speakbase)\nDear Field Trip Team,\n\nThank you for letting us know about the cancellation before we travelled to the station. Is the department considering a replacement date for the coastal survey? I work on weekends and would like to arrange cover if the trip moves to Saturday.\n\nI have already paid the transport fee. Will it carry over to the new date, and what should I do if I cannot attend? Please let me know whether updates will come by email or through the course page.\n\nBest regards,\nAlex",
      "model": "Dear Field Trip Team,\n\nThank you for letting us know about the cancellation before we travelled to the station. Is the department considering a replacement date for the coastal survey? I work on weekends and would like to arrange cover if the trip moves to Saturday.\n\nI have already paid the transport fee. Will it carry over to the new date, and what should I do if I cannot attend? Please let me know whether updates will come by email or through the course page.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 14,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "A student organisation charged you twice for the same event.\nWrite an email to its treasurer. In your email, do the following:\n• Explain what you noticed.\n• Mention the evidence you can provide.\n• Ask when you can expect a refund.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The amount, status and single confirmation clarify the discrepancy. The writer offers relevant evidence and asks for a refund timeline.\n\nSample response (Speakbase)\nDear Treasurer,\n\nI bought one ticket for Friday's student concert. My bank statement now shows two completed charges of twelve pounds from the society on the same day, although I received only one ticket confirmation.\n\nI can send the booking reference and a copy of the two entries with unrelated details covered. Could you check the payment record and let me know when I should expect the extra charge to be refunded? Please tell me where to send the supporting documents.\n\nBest regards,\nAlex",
      "model": "Dear Treasurer,\n\nI bought one ticket for Friday's student concert. My bank statement now shows two completed charges of twelve pounds from the society on the same day, although I received only one ticket confirmation.\n\nI can send the booking reference and a copy of the two entries with unrelated details covered. Could you check the payment record and let me know when I should expect the extra charge to be refunded? Please tell me where to send the supporting documents.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 15,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "A classmate, Priya, spent an evening helping you prepare for a presentation, and the presentation went well.\nWrite an email to Priya. In your email, do the following:\n• Thank her and mention one specific way she helped.\n• Tell her how the presentation went.\n• Invite her to have lunch with you.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The thanks is specific (the request to explain a slide without notes), which makes it credible. The second paragraph reports the result with one concrete detail. The register is friendly but still complete: greeting, three requested points in logical order, a concrete invitation (day and place) and a closing. This is an original example, not a scored ETS response.\n\nSample response (Speakbase)\nHi Priya,\n\nThank you again for spending Tuesday evening with me. When you asked me to explain my second slide without reading it, I realised that I did not really understand my own graph. After I rewrote that explanation, I felt much calmer.\n\nThe presentation went well this morning. Dr Moss asked about the graph, and I could answer without checking my notes.\n\nWould you like to have lunch with me on Friday? I would like to buy you a sandwich at the café by the library.\n\nBest wishes,\nAlex",
      "model": "Hi Priya,\n\nThank you again for spending Tuesday evening with me. When you asked me to explain my second slide without reading it, I realised that I did not really understand my own graph. After I rewrote that explanation, I felt much calmer.\n\nThe presentation went well this morning. Dr Moss asked about the graph, and I could answer without checking my notes.\n\nWould you like to have lunch with me on Friday? I would like to buy you a sandwich at the café by the library.\n\nBest wishes,\nAlex"
    }
  },
  {
    "form": 16,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You received a survey invitation that does not explain how your responses will be stored.\nWrite an email to the research coordinator. In your email, do the following:\n• Ask whether the survey is anonymous.\n• Ask how long responses will be kept.\n• Ask whether you can withdraw your answers later.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The questions distinguish identification, retention and withdrawal. The writer asks whether removal is possible without assuming that anonymous responses can be traced.\n\nSample response (Speakbase)\nDear Research Team,\n\nI am interested in your student travel survey. Before I decide whether to take part, could you clarify whether the survey records my university login or any other identifier alongside my answers?\n\nI would also like to know how long individual responses will be kept. If I change my mind after submitting the survey, is there a way to withdraw my response, and is there a deadline for doing so? Knowing this will help me decide what information I am comfortable sharing.\n\nBest regards,\nAlex",
      "model": "Dear Research Team,\n\nI am interested in your student travel survey. Before I decide whether to take part, could you clarify whether the survey records my university login or any other identifier alongside my answers?\n\nI would also like to know how long individual responses will be kept. If I change my mind after submitting the survey, is there a way to withdraw my response, and is there a deadline for doing so? Knowing this will help me decide what information I am comfortable sharing.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 17,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "A class you enrolled in has moved from the evening to the morning.\nWrite an email to the academic office. In your email, do the following:\n• Explain your scheduling conflict.\n• Ask about another group.\n• Ask whether your registration can be transferred.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The time constraint defines which groups would work. The request covers both availability and the practical effect of transferring registration.\n\nSample response (Speakbase)\nDear Academic Office,\n\nI registered for evening statistics because I work at the campus café until noon. The updated timetable places my class at nine in the morning, when I am scheduled to open the café.\n\nIs there another statistics group meeting after one o'clock that still has space? If so, could you confirm whether my existing registration can be moved to it and whether the coursework I have submitted will follow me? I can provide my current group number if needed.\n\nBest regards,\nAlex",
      "model": "Dear Academic Office,\n\nI registered for evening statistics because I work at the campus café until noon. The updated timetable places my class at nine in the morning, when I am scheduled to open the café.\n\nIs there another statistics group meeting after one o'clock that still has space? If so, could you confirm whether my existing registration can be moved to it and whether the coursework I have submitted will follow me? I can provide my current group number if needed.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 18,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "The materials delivered for your engineering project do not match the specification you ordered.\nWrite an email to the workshop manager. In your email, do the following:\n• Describe the mismatch.\n• Explain how it affects your testing.\n• Ask how replacements can be arranged.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The explanation connects the material discrepancy to the validity of the test. The proposed exchange includes evidence and the relevant deadline.\n\nSample response (Speakbase)\nDear Workshop Team,\n\nThe aluminium strips delivered for our project are two millimetres thick. Our order specifies three millimetres, and our test compares strips of the same thickness under different loads. Using this batch would introduce a second difference and make the comparison hard to interpret.\n\nCould you tell us how to exchange the unopened pack for the specified stock? We can bring the delivery label and order sheet to the workshop tomorrow. Please let us know whether replacement strips are available before Friday's test.\n\nBest regards,\nAlex",
      "model": "Dear Workshop Team,\n\nThe aluminium strips delivered for our project are two millimetres thick. Our order specifies three millimetres, and our test compares strips of the same thickness under different loads. Using this batch would introduce a second difference and make the comparison hard to interpret.\n\nCould you tell us how to exchange the unopened pack for the specified stock? We can bring the delivery label and order sheet to the workshop tomorrow. Please let us know whether replacement strips are available before Friday's test.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 19,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You registered as a volunteer for an academic conference but have not received your assignment.\nWrite an email to the organiser. In your email, do the following:\n• Mention your availability.\n• Ask what your duties will be.\n• Request arrival instructions.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The availability window helps the organiser allocate a shift. The email separates the role request from arrival logistics.\n\nSample response (Speakbase)\nDear Conference Team,\n\nI registered to volunteer at the education conference and am available on Saturday from eight in the morning until two. I received the registration receipt but have yet to receive a shift assignment.\n\nCould you tell me which duties I should prepare for? I would be happy to help with check-in or guide visitors between sessions. Please also confirm which entrance volunteers should use, when I should arrive and whom I should report to when I get there.\n\nBest regards,\nAlex",
      "model": "Dear Conference Team,\n\nI registered to volunteer at the education conference and am available on Saturday from eight in the morning until two. I received the registration receipt but have yet to receive a shift assignment.\n\nCould you tell me which duties I should prepare for? I would be happy to help with check-in or guide visitors between sessions. Please also confirm which entrance volunteers should use, when I should arrive and whom I should report to when I get there.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 20,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You are applying for a summer research scholarship and need a recommendation letter from a professor who taught you last year.\nWrite an email to Professor Okafor. In your email, do the following:\n• Ask whether she is willing to write the letter.\n• Give her the deadline and explain how the letter is submitted.\n• Offer to send materials that will help her.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The request comes first and names the scholarship and the course, so the professor can decide quickly. The deadline and submission method are separated from the request. The offer of documents is specific and reduces the professor's work. The tone is formal and courteous. This is an original example, not a scored ETS response.\n\nSample response (Speakbase)\nDear Professor Okafor,\n\nI am applying for the summer research scholarship in environmental science, and I would be grateful if you would consider writing a recommendation letter for me. I enjoyed your hydrology course last spring, especially the river-sampling project that I completed with a partner.\n\nThe letter is due on 14 March. After I enter your email address, the scholarship office will send you a link for uploading it.\n\nI can send you my CV, a draft of my personal statement and my project report so that you can refer to them. Please let me know if you need anything else.\n\nBest regards,\nAlex",
      "model": "Dear Professor Okafor,\n\nI am applying for the summer research scholarship in environmental science, and I would be grateful if you would consider writing a recommendation letter for me. I enjoyed your hydrology course last spring, especially the river-sampling project that I completed with a partner.\n\nThe letter is due on 14 March. After I enter your email address, the scholarship office will send you a link for uploading it.\n\nI can send you my CV, a draft of my personal statement and my project report so that you can refer to them. Please let me know if you need anything else.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 21,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "A lecture recording is missing captions and has distorted audio.\nWrite an email to the media support team. In your email, do the following:\n• Describe the problem.\n• Explain why access matters.\n• Request a corrected version or a transcript.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The example identifies precisely what information is inaccessible. The request gives support a primary remedy and a useful interim option.\n\nSample response (Speakbase)\nDear Media Support Team,\n\nIn the recording of Monday's economics lecture, the sound breaks up during the explanation of the demand graph, and the caption menu has no English track. I can see the lines move but cannot work out which change the lecturer is describing.\n\nCould you upload a corrected recording with captions? If that will take time, a transcript of the graph explanation would help me complete this week's problem set. I can send the time stamps for the affected section.\n\nBest regards,\nAlex",
      "model": "Dear Media Support Team,\n\nIn the recording of Monday's economics lecture, the sound breaks up during the explanation of the demand graph, and the caption menu has no English track. I can see the lines move but cannot work out which change the lecturer is describing.\n\nCould you upload a corrected recording with captions? If that will take time, a transcript of the graph explanation would help me complete this week's problem set. I can send the time stamps for the affected section.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 22,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "A friend who leads a student photography club has invited you to help at an exhibition on Saturday morning, but you have an exam that afternoon.\nWrite an email to your friend Marco. In your email, do the following:\n• Thank him and explain why you cannot take the morning shift.\n• Suggest another way to help.\n• Ask how he would like to arrange it.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The refusal is polite and gives a reason. The email immediately offers two alternatives, asks which one is useful and gives a deadline, so the reader knows what to do next. Informal but complete. This is an original example, not a scored ETS response.\n\nSample response (Speakbase)\nHi Marco,\n\nThank you for inviting me to help at the exhibition. Unfortunately, I cannot work the Saturday morning shift because my chemistry exam is that afternoon, and I need the morning to review my notes.\n\nI would still like to contribute. I could design the printed labels for the photographs this week, or I could help take the frames down on Sunday evening. Which would be more useful?\n\nIf you send me the photo titles by Wednesday, I can have the labels ready on Thursday.\n\nBest wishes,\nAlex",
      "model": "Hi Marco,\n\nThank you for inviting me to help at the exhibition. Unfortunately, I cannot work the Saturday morning shift because my chemistry exam is that afternoon, and I need the morning to review my notes.\n\nI would still like to contribute. I could design the printed labels for the photographs this week, or I could help take the frames down on Sunday evening. Which would be more useful?\n\nIf you send me the photo titles by Wednesday, I can have the labels ready on Thursday.\n\nBest wishes,\nAlex"
    }
  },
  {
    "form": 23,
    "pos": 10,
    "item": {
      "type": "Write an Email",
      "source": "You plan to apply for a university programme, but the admissions page gives unclear information about a required document.\nWrite an email to the admissions office. In your email, do the following:\n• Describe your situation.\n• Ask for clarification.\n• Request the relevant deadline.",
      "ask": "Write your email. Complete all three tasks, use complete sentences and write as much as you can.",
      "why": "The applicant explains why the requested document is unavailable, proposes a specific substitute and asks for the final submission deadline.\n\nSample response (Speakbase)\nDear Admissions Team,\n\nI am finishing a technical college diploma in June and would like to apply for your computing programme. The application page asks for a final transcript, but my college can issue only a current transcript until my course ends.\n\nMay I upload the current transcript with a letter stating my expected graduation date? If that is acceptable, please confirm the deadline for sending the final document and whether it should be uploaded through the same portal. I would like to request the correct paperwork from my college in time.\n\nBest regards,\nAlex",
      "model": "Dear Admissions Team,\n\nI am finishing a technical college diploma in June and would like to apply for your computing programme. The application page asks for a final transcript, but my college can issue only a current transcript until my course ends.\n\nMay I upload the current transcript with a letter stating my expected graduation date? If that is acceptable, please confirm the deadline for sending the final document and whether it should be uploaded through the same portal. I would like to request the correct paperwork from my college in time.\n\nBest regards,\nAlex"
    }
  },
  {
    "form": 0,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nEllis: This week we are discussing how libraries should spend limited budgets. Should university libraries prioritise digital access or continue investing in printed collections? Readers study in different ways and do not all have the same access to technology.\n\nNina: I would put the money into digital resources. I can read articles from home late at night, and searching a file is much faster than turning pages.\n\nOmar: I still need printed books. They help me concentrate, and some of the material I use has never been digitised.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The writer gives a specific spending priority, engages with both students and extends their ideas through an example involving an index and original documents. The example explains how digital access and physical preservation can complement each other. The position is qualified and developed through connected reasoning. This is one original response, not an official benchmark or guaranteed score.\n\nSample response (Speakbase)\nI would prioritise digital access for frequently used research materials while protecting the library's distinctive printed collections. Nina is right that remote access matters: a commuter should not have to travel to campus simply to check a citation. However, Omar's point about undigitised material suggests a useful way to allocate the remaining budget. Instead of buying printed copies of resources already available online, libraries could preserve local newspapers and other collections that students cannot consult elsewhere. For example, digitising an index to a fragile newspaper collection could help students identify relevant issues before requesting the originals. This approach improves access while preserving the evidence that makes the library valuable.",
      "model": "I would prioritise digital access for frequently used research materials while protecting the library's distinctive printed collections. Nina is right that remote access matters: a commuter should not have to travel to campus simply to check a citation. However, Omar's point about undigitised material suggests a useful way to allocate the remaining budget. Instead of buying printed copies of resources already available online, libraries could preserve local newspapers and other collections that students cannot consult elsewhere. For example, digitising an index to a fragile newspaper collection could help students identify relevant issues before requesting the originals. This approach improves access while preserving the evidence that makes the library valuable."
    }
  },
  {
    "form": 1,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nReed: Parking spaces are expensive to build and use land that could serve other purposes. Should universities provide free public transport passes instead of building more parking?\n\nMaya: Free passes would get more people out of their cars, so there would be less congestion around the lecture buildings.\n\nLeo: That would not help me. I live far from any transit route, and a pass is useless if the buses do not run when my classes begin.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The station example explains how route design affects whether a pass changes travel behaviour. Actual use provides a basis for the spending decision.\n\nSample response (Speakbase)\nBefore the university buys either parking spaces or passes, I would ask commuters to map the last leg of their journey. Leo's concern might have an inexpensive solution. Suppose several students drive twenty miles but all pass the same railway station. A free rail pass and a morning shuttle from the station could let them leave their cars there. A bus pass on its own would sit unused if the first bus arrived halfway through a lecture. I would try the station connection for one semester and count how many former drivers actually use it before committing money to a new car park.",
      "model": "Before the university buys either parking spaces or passes, I would ask commuters to map the last leg of their journey. Leo's concern might have an inexpensive solution. Suppose several students drive twenty miles but all pass the same railway station. A free rail pass and a morning shuttle from the station could let them leave their cars there. A bus pass on its own would sit unused if the first bus arrived halfway through a lecture. I would try the station connection for one semester and count how many former drivers actually use it before committing money to a new car park."
    }
  },
  {
    "form": 2,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nDiaz: Some colleges now sell meals at reduced prices to encourage healthier eating. Should colleges offer subsidised healthy meals?\n\nAva: Yes. When prices are low, students on tight budgets can eat a proper lunch instead of cheap snacks, and that helps them concentrate in the afternoon.\n\nBen: I am not sure. The money has to come from somewhere, and it might reduce funding for other student services. Colleges should check that the programme reaches the people who need it most.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The writer adds a concern about privacy at the point of sale. A limited trial addresses cost while retaining broad access.\n\nSample response (Speakbase)\nI would subsidise one filling lunch each day and make it available to anyone with a student card. A special queue for students who qualify for assistance might discourage the very people Ava wants to reach. Imagine having to explain your family's finances to a cashier while your classmates wait behind you. A single advertised price avoids that problem. Ben raises a fair question about cost, so I would start with one dish in the busiest dining hall. The college could track how many portions sell and how much food is left before deciding whether a second location is worth funding.",
      "model": "I would subsidise one filling lunch each day and make it available to anyone with a student card. A special queue for students who qualify for assistance might discourage the very people Ava wants to reach. Imagine having to explain your family's finances to a cashier while your classmates wait behind you. A single advertised price avoids that problem. Ben raises a fair question about cost, so I would start with one dish in the busiest dining hall. The college could track how many portions sell and how much food is left before deciding whether a second location is worth funding."
    }
  },
  {
    "form": 3,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nPark: A city has a limited budget for green space this year. Should cities invest in public gardens or focus on improving existing parks?\n\nAna: I would build new gardens. Several districts have almost no green space, and a community garden lets residents grow food and meet their neighbours.\n\nSam: I would improve the parks we already have. Many need safer paths or better equipment, and new sites without a maintenance plan could waste public money.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "A walking-access criterion resolves the choice in different neighbourhoods. The road example shows why counting sites alone gives incomplete evidence.\n\nSample response (Speakbase)\nI would give priority to neighbourhoods where residents cannot reach any usable green space on foot. That rule might sometimes favour an old park. A playground on the other side of a busy road may look close on a map, yet a safer entrance could make it available to dozens of families for the first time. Elsewhere, Ana's proposal for a small garden on an empty lot could be the better investment. I would ask residents to walk the suggested routes with planners before the city spends the money. Their experience could reveal barriers that a simple count of parks misses.",
      "model": "I would give priority to neighbourhoods where residents cannot reach any usable green space on foot. That rule might sometimes favour an old park. A playground on the other side of a busy road may look close on a map, yet a safer entrance could make it available to dozens of families for the first time. Elsewhere, Ana's proposal for a small garden on an empty lot could be the better investment. I would ask residents to walk the suggested routes with planners before the city spends the money. Their experience could reveal barriers that a simple count of parks misses."
    }
  },
  {
    "form": 4,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nChen: Many students already use AI tools when they study. Should students be allowed to use AI tools when drafting coursework, and how should universities approach the issue?\n\nLina: I think they should, carefully. A tool can point out unclear sentences or suggest practice questions, and it gives me feedback between classes.\n\nTom: I worry about students relying on it. If they submit generated work, nobody can see what they actually understand. Universities should require students to explain their process and take responsibility for their final argument.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The history example distinguishes feedback from responsibility for interpretation. Explaining a rejected suggestion gives the teacher evidence of independent judgment.\n\nSample response (Speakbase)\nI would allow an AI tool during revision if students first produce a draft that expresses their own argument. In my history class, for example, a tool could flag a paragraph where the connection between a quotation and my conclusion was hard to follow. I would still have to reread the source and decide what the quotation actually supports. That distinction matters to me because a polished paragraph can conceal an interpretation I cannot defend. To address Tom's concern, the instructor could ask us to submit one suggested change we rejected and explain why. That would make our judgment visible in the final assignment.",
      "model": "I would allow an AI tool during revision if students first produce a draft that expresses their own argument. In my history class, for example, a tool could flag a paragraph where the connection between a quotation and my conclusion was hard to follow. I would still have to reread the source and decide what the quotation actually supports. That distinction matters to me because a polished paragraph can conceal an interpretation I cannot defend. To address Tom's concern, the instructor could ask us to submit one suggested change we rejected and explain why. That would make our judgment visible in the final assignment."
    }
  },
  {
    "form": 5,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nMorgan: Many students need an income while they study. Should students work part-time during their studies?\n\nAlex: Yes. A job teaches communication, teamwork and deadlines, and a relevant one can show you what your future profession is really like.\n\nMia: I am not convinced. Long shifts leave less time for reading, assignments and rest. Whether work helps depends on whether a student can keep a manageable schedule.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The response develops predictability as a separate consideration and shows how two nominally manageable schedules can have different consequences.\n\nSample response (Speakbase)\nI think the most important feature of a student job is whether the hours are predictable. Two short shifts that finish at six can fit around a course much more easily than one shift that might end at six or at midnight. In the second case, even the evening before work becomes difficult to plan. Mia is right to worry about study time, but simply counting hours misses that uncertainty. If my university wanted to encourage part-time work, I would ask campus employers to publish shifts before students choose their lab groups. Students could then decide whether a particular job fits their actual week.",
      "model": "I think the most important feature of a student job is whether the hours are predictable. Two short shifts that finish at six can fit around a course much more easily than one shift that might end at six or at midnight. In the second case, even the evening before work becomes difficult to plan. Mia is right to worry about study time, but simply counting hours misses that uncertainty. If my university wanted to encourage part-time work, I would ask campus employers to publish shifts before students choose their lab groups. Students could then decide whether a particular job fits their actual week."
    }
  },
  {
    "form": 6,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nAllen: Some universities require every student to complete a physical education course before graduating. Should universities require students to take a physical education course?\n\nErin: I think they should. A shared course teaches basic health knowledge, and some students discover a type of exercise that they continue after graduation.\n\nKai: Not necessarily. A compulsory class may not suit students with health conditions, disabilities or demanding work schedules. Flexible alternatives would be fairer.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "A commuter example tests the fairness of a requirement. Equipment loans extend the benefit of introductory sessions beyond orientation.\n\nSample response (Speakbase)\nI would require universities to offer a range of activity courses and leave participation voluntary. My concern is that a compulsory course could measure a student's timetable more accurately than their willingness to exercise. A commuter who cycles to campus and cares for a child after class might already be active but unable to attend a scheduled session. Erin's point about discovering an enjoyable activity still deserves attention. I would offer short introductory sessions during the first few weeks and allow students to borrow equipment afterwards. That would help a beginner turn a good first experience into a habit without adding a graduation requirement.",
      "model": "I would require universities to offer a range of activity courses and leave participation voluntary. My concern is that a compulsory course could measure a student's timetable more accurately than their willingness to exercise. A commuter who cycles to campus and cares for a child after class might already be active but unable to attend a scheduled session. Erin's point about discovering an enjoyable activity still deserves attention. I would offer short introductory sessions during the first few weeks and allow students to borrow equipment afterwards. That would help a beginner turn a good first experience into a habit without adding a graduation requirement."
    }
  },
  {
    "form": 7,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nBrooks: Travel can teach us a great deal, whether we travel alone or with a group. Is independent travel more educational than organised tours? Think about the traveller’s goals and how much time is available.\n\nJosh: Travelling alone forces you to solve problems when transport or plans change, and you meet residents and make your own discoveries.\n\nSara: A good guide explains historical details that visitors would otherwise overlook, and a tour helps people use limited time effectively.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The city-wall example gives the guided and independent phases different learning purposes and connects them in a single investigation.\n\nSample response (Speakbase)\nFor a first visit to a historic city, I would choose a short guided walk followed by time on my own. A guide might show me how to recognise the outline of a former city wall in a modern street. The educational part would continue after the tour if I tried to trace the wall through another neighbourhood and checked my guess against a map. Sara's historical context would give me a question worth investigating, while independent travel would let me discover where my first explanation failed. With only a guided itinerary I might remember the route but never practise making that judgment myself.",
      "model": "For a first visit to a historic city, I would choose a short guided walk followed by time on my own. A guide might show me how to recognise the outline of a former city wall in a modern street. The educational part would continue after the tour if I tried to trace the wall through another neighbourhood and checked my guess against a map. Sara's historical context would give me a question worth investigating, while independent travel would let me discover where my first explanation failed. With only a guided itinerary I might remember the route but never practise making that judgment myself."
    }
  },
  {
    "form": 8,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nSingh: Introductory science courses usually combine lectures with practical work. Should universities devote more introductory science time to experiments rather than lectures?\n\nEva: Yes. When students run an experiment, they see the results themselves and notice unexpected patterns, and abstract ideas become easier to remember.\n\nRyan: I disagree. Lectures give students the theory they need to interpret results. Without it, they can complete an experiment and still not understand what it demonstrates.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The proposed sequence links prediction, observation and interpretation. It also identifies which existing class time would be reallocated.\n\nSample response (Speakbase)\nI would replace part of one lecture each week with a short experiment built around a prediction. Before seeing two paper shapes fall, students could write down which one they expect to reach the floor first and explain why. After the demonstration, the instructor could ask which part of their explanation still fits what they saw. That last step matters as much as handling the materials. Ryan is right that observations need interpretation, but a prediction gives students a reason to listen closely to the theory that follows. I would keep lecture time for that explanation and spend less of it presenting examples students never get to test.",
      "model": "I would replace part of one lecture each week with a short experiment built around a prediction. Before seeing two paper shapes fall, students could write down which one they expect to reach the floor first and explain why. After the demonstration, the instructor could ask which part of their explanation still fits what they saw. That last step matters as much as handling the materials. Ryan is right that observations need interpretation, but a prediction gives students a reason to listen closely to the theory that follows. I would keep lecture time for that explanation and spend less of it presenting examples students never get to test."
    }
  },
  {
    "form": 9,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nJames: Some museums now publish photographs of their collections online. Should museums make their collections available online for free?\n\nRose: They should. People who live far away could explore objects without paying for travel, and teachers could use the images to prepare lessons.\n\nDaniel: It is not that simple. Digital collections need funding, staff time and technical support, and a screen cannot show an object’s scale or texture the way a gallery can.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The response identifies a distinctive benefit of access to stored objects. A phased collection answers the cost concern and still supports meaningful comparison.\n\nSample response (Speakbase)\nI favour free online access, particularly to objects museums rarely have room to display. For a student researching household tools, six photographs of ordinary kitchen implements might be more useful than a virtual tour of the museum's most famous room. That student could compare wear marks and handles across objects that would otherwise stay in storage. Daniel's concern about cost suggests starting with small groups of related objects, each photographed beside a scale and accompanied by a brief description. A coherent group would let people investigate a question immediately while the museum learns how much staff time a larger collection would require.",
      "model": "I favour free online access, particularly to objects museums rarely have room to display. For a student researching household tools, six photographs of ordinary kitchen implements might be more useful than a virtual tour of the museum's most famous room. That student could compare wear marks and handles across objects that would otherwise stay in storage. Daniel's concern about cost suggests starting with small groups of related objects, each photographed beside a scale and accompanied by a brief description. A coherent group would let people investigate a question immediately while the museum learns how much staff time a larger collection would require."
    }
  },
  {
    "form": 10,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nPatel: Local governments sometimes give grants to groups of volunteers. Should local governments fund volunteer-led projects?\n\nFinn: Yes. Volunteers know what their neighbourhood needs and can respond quickly, and a small project can test a solution before the city commits to a larger programme.\n\nJune: Public money needs accountability. Budgets should be transparent and the benefits measurable, because even well-intentioned projects are hard to evaluate without oversight.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The bicycle event illustrates what a trial can establish. The writer also explains how imposing a large application burden could distort funding decisions.\n\nSample response (Speakbase)\nI would fund volunteer projects in stages. A neighbourhood group that wants to repair bicycles could receive enough for tools and one trial afternoon. Before a second grant, the group could show how many bicycles were repaired, what kinds of repairs volunteers had to turn away and what the next grant would pay for. June is right that residents deserve an account of public spending. However, asking volunteers to predict a year's demand before they have held a single event could reward people who write convincing applications rather than people who understand the neighbourhood. A small first grant would give both sides better evidence.",
      "model": "I would fund volunteer projects in stages. A neighbourhood group that wants to repair bicycles could receive enough for tools and one trial afternoon. Before a second grant, the group could show how many bicycles were repaired, what kinds of repairs volunteers had to turn away and what the next grant would pay for. June is right that residents deserve an account of public spending. However, asking volunteers to predict a year's demand before they have held a single event could reward people who write convincing applications rather than people who understand the neighbourhood. A small first grant would give both sides better evidence."
    }
  },
  {
    "form": 11,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nWilson: Universities are redesigning their student residences. Should student residences offer more shared facilities or more private space?\n\nJulia: More shared space. Kitchens and lounges give residents chances to meet people outside class, share information and support one another.\n\nMark: I would choose private space. I need quiet to rest and study, and sometimes that happens at unusual hours when shared areas are busy.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The kitchen example explains how routine activity creates low-pressure social contact. Its location accounts for residents with different schedules.\n\nSample response (Speakbase)\nI would protect quiet sleeping space first and then spend the remaining budget on a shared kitchen that residents actually need to use. An elaborate lounge might stay empty because entering it can feel like announcing that you want company. Preparing dinner gives people a reason to be there even when they know nobody. Someone can ask to borrow a pan, have a short conversation and leave without feeling awkward. That seems a more reliable route to the friendships Julia describes. Keeping the kitchen away from bedroom doors would also allow someone coming off a late shift to cook without waking the whole floor.",
      "model": "I would protect quiet sleeping space first and then spend the remaining budget on a shared kitchen that residents actually need to use. An elaborate lounge might stay empty because entering it can feel like announcing that you want company. Preparing dinner gives people a reason to be there even when they know nobody. Someone can ask to borrow a pan, have a short conversation and leave without feeling awkward. That seems a more reliable route to the friendships Julia describes. Keeping the kitchen away from bedroom doors would also allow someone coming off a late shift to cook without waking the whole floor."
    }
  },
  {
    "form": 12,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nGrant: Writing is used in almost every subject, even when it is not the main learning objective. Should first-year courses emphasise writing across all subjects or leave writing instruction to specialised classes?\n\nAlice: I would teach it in every subject. Regular practice helps students explain evidence and organise complex ideas, and they can use feedback in different contexts.\n\nNoah: Specialist classes can teach detailed techniques that apply to any subject. Without guided practice, though, students may not transfer those skills to their other courses.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The paired examples explain why general advice needs disciplinary application. Revision makes the proposed teaching approach concrete.\n\nSample response (Speakbase)\nI would teach writing in first-year subject courses, with a writing specialist helping instructors design the assignments. A biology student and a history student may both hear that a paragraph needs more evidence, yet the next step is quite different. One may need to report variation across measurements, while the other may need to ask who produced a letter and for what audience. A general writing class can introduce the principle, but it cannot anticipate every decision a beginner will face. I would have students revise a short passage after feedback from their subject instructor so they can see exactly how stronger evidence changes a conclusion.",
      "model": "I would teach writing in first-year subject courses, with a writing specialist helping instructors design the assignments. A biology student and a history student may both hear that a paragraph needs more evidence, yet the next step is quite different. One may need to report variation across measurements, while the other may need to ask who produced a letter and for what audience. A general writing class can introduce the principle, but it cannot anticipate every decision a beginner will face. I would have students revise a short passage after feedback from their subject instructor so they can see exactly how stronger evidence changes a conclusion."
    }
  },
  {
    "form": 13,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nFoster: Severe weather forces universities to decide whether to hold classes. Should universities cancel classes more readily, and how would you balance safety and disruption?\n\nElla: Safety comes first. When reliable warnings are available, cancelling early keeps students and staff off dangerous roads.\n\nAdam: Frequent cancellations delay projects and are hard for students with inflexible schedules. Clear communication and online alternatives can reduce the disruption.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The commuter example adds a timing issue. A reserved lab period addresses a specific educational cost of cancellation.\n\nSample response (Speakbase)\nA university should decide early enough to protect the people with the longest journeys. An announcement at eight might be timely for someone in a residence hall and arrive an hour too late for a commuter. I would set an evening review time when severe weather is forecast and publish the next decision time even if conditions remain uncertain. Adam's concern about disruption matters especially for labs, where an online worksheet cannot replace using the equipment. Departments could reserve a make-up period for those sessions. That way the university could suspend travel promptly without asking students to choose between a safe journey and essential practical work.",
      "model": "A university should decide early enough to protect the people with the longest journeys. An announcement at eight might be timely for someone in a residence hall and arrive an hour too late for a commuter. I would set an evening review time when severe weather is forecast and publish the next decision time even if conditions remain uncertain. Adam's concern about disruption matters especially for labs, where an online worksheet cannot replace using the equipment. Departments could reserve a make-up period for those sessions. That way the university could suspend travel promptly without asking students to choose between a safe journey and essential practical work."
    }
  },
  {
    "form": 14,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nWright: Many new students handle rent, bills and irregular income for the first time. Should colleges teach personal budgeting as part of orientation?\n\nLily: Yes. A budgeting session can explain recurring costs and help students avoid common mistakes, especially if it uses practical examples.\n\nEric: Students’ financial situations differ, so not everyone needs the same advice. Orientation time is limited, and optional workshops might suit people better.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The timing example adds a concept beyond listing expenses. The distinction between a common exercise and private advice addresses differing needs.\n\nSample response (Speakbase)\nI would include a brief budgeting exercise in orientation and make follow-up advice optional. The exercise I would have liked as a new student is a calendar showing when money arrives and when bills are due. A month's income can cover a month's costs on paper and still leave you unable to pay rent on the first day if your wages arrive on the fifth. Working through that example would take little time and would apply to students with very different incomes. Eric's concern becomes more important when people discuss their own circumstances. Private appointments would let them do that without sharing personal numbers with strangers.",
      "model": "I would include a brief budgeting exercise in orientation and make follow-up advice optional. The exercise I would have liked as a new student is a calendar showing when money arrives and when bills are due. A month's income can cover a month's costs on paper and still leave you unable to pay rent on the first day if your wages arrive on the fifth. Working through that example would take little time and would apply to students with very different incomes. Eric's concern becomes more important when people discuss their own circumstances. Private appointments would let them do that without sharing personal numbers with strangers."
    }
  },
  {
    "form": 15,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nHall: Group projects are usually graded on the final product. Should group projects assess communication skills separately from the final product?\n\nZoe: Yes. Communication decides whether a group shares information, solves problems and meets deadlines, and assessing it would make students reflect on how they work together.\n\nMax: I am worried about fairness. Communication scores can become subjective unless instructors use observable criteria. Otherwise, confident speakers are rewarded automatically.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "A quiet teammate's intervention exposes a weakness in participation counts. The proposed evidence captures the effect of communication on the work.\n\nSample response (Speakbase)\nI would assess communication separately, using decisions the team can document. A classmate of mine rarely spoke first in meetings, but she noticed that two people were analysing different versions of the same dataset. Her short message saved the group from combining incompatible results. If an instructor judged communication by time spent speaking, her contribution would almost disappear. I would ask each team to submit one example of a misunderstanding it resolved and identify what each member did to resolve it. That gives the instructor something concrete to evaluate while leaving room for effective communication through writing, listening or asking one well-timed question.",
      "model": "I would assess communication separately, using decisions the team can document. A classmate of mine rarely spoke first in meetings, but she noticed that two people were analysing different versions of the same dataset. Her short message saved the group from combining incompatible results. If an instructor judged communication by time spent speaking, her contribution would almost disappear. I would ask each team to submit one example of a misunderstanding it resolved and identify what each member did to resolve it. That gives the instructor something concrete to evaluate while leaving room for effective communication through writing, listening or asking one well-timed question."
    }
  },
  {
    "form": 16,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nAhmed: Research involving people depends on trust, even when the questions seem simple. Should universities require students to complete a research ethics module before collecting any participant data?\n\nRita: They should. A short module on consent, confidentiality and the right to withdraw helps students spot problems before they collect information.\n\nLuke: The amount of training should match the risk. A brief survey does not need the same preparation as sensitive interviews.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The example explains why a minimum requirement matters even for simple surveys. The second stage connects training intensity to project risk.\n\nSample response (Speakbase)\nI would require a short common module before students contact participants. The hardest part for a beginner may be realising that a seemingly ordinary question could identify someone. For example, a class survey might omit names but ask for both degree programme and year of study. In a small department, one combination could point to a single person. Students should encounter that possibility while they can still change their questions. Luke's proposal makes sense for the next stage. A class counting anonymous preferences might proceed after a brief check, while a project collecting personal accounts would need further preparation tailored to the interviews.",
      "model": "I would require a short common module before students contact participants. The hardest part for a beginner may be realising that a seemingly ordinary question could identify someone. For example, a class survey might omit names but ask for both degree programme and year of study. In a small department, one combination could point to a single person. Students should encounter that possibility while they can still change their questions. Luke's proposal makes sense for the next stage. A class counting anonymous preferences might proceed after a brief check, while a project collecting personal accounts would need further preparation tailored to the interviews."
    }
  },
  {
    "form": 17,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nScott: Students are still deciding what to study in their first year. Should students be allowed to choose more elective courses in their first year?\n\nHelen: Yes. Electives let us explore subjects before choosing a specialisation, and our motivation grows when we see a link to our goals.\n\nJack: A common foundation matters. It makes sure that everyone develops essential knowledge, and too many early options can leave gaps that are hard to fill later.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The engineering example connects exploration with a later choice. The prerequisite condition gives the policy a clear limit.\n\nSample response (Speakbase)\nI would reserve one place in a first-year timetable for an elective and protect that place from being filled by extra compulsory work. A student considering engineering might try drawing and discover an interest in communicating how a machine fits together. That experience could help the student choose a later design course without delaying mathematics or physics. Jack's concern would persuade me to limit particular combinations if they block a prerequisite, but it would not persuade me to postpone all exploration. Asking students to choose a specialisation before they have tried anything outside the core makes that decision depend too heavily on what they happened to study at school.",
      "model": "I would reserve one place in a first-year timetable for an elective and protect that place from being filled by extra compulsory work. A student considering engineering might try drawing and discover an interest in communicating how a machine fits together. That experience could help the student choose a later design course without delaying mathematics or physics. Jack's concern would persuade me to limit particular combinations if they block a prerequisite, but it would not persuade me to postpone all exploration. Asking students to choose a specialisation before they have tried anything outside the core makes that decision depend too heavily on what they happened to study at school."
    }
  },
  {
    "form": 18,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nLee: Engineering students can test ideas by building physical prototypes or by running computer simulations. Should engineering courses focus on physical prototypes or computer simulations?\n\nNina: Prototypes. Building something exposes problems with materials, assembly and handling that are hard to represent on a screen.\n\nVictor: Simulations let a team test many alternatives quickly and safely, which matters when physical models are expensive or slow to make.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "A bracket test gives simulation and construction complementary roles. Assessing the discrepancy targets the reasoning the proposed course should develop.\n\nSample response (Speakbase)\nI would organise a design course around a disagreement between a simulation and a prototype. Students could simulate several shelf brackets and build the one their model predicts will bend least. If the bracket twists at its mounting point, the interesting question is which assumption allowed the model to overlook that movement. Students could revise the model and compare its new prediction with another measurement. Victor's rapid iteration then serves a precise purpose, and the workshop session does more than confirm a result already shown on screen. I would assess the explanation of the discrepancy because it reveals what students understand about both methods.",
      "model": "I would organise a design course around a disagreement between a simulation and a prototype. Students could simulate several shelf brackets and build the one their model predicts will bend least. If the bracket twists at its mounting point, the interesting question is which assumption allowed the model to overlook that movement. Students could revise the model and compare its new prediction with another measurement. Victor's rapid iteration then serves a precise purpose, and the workshop session does more than confirm a result already shown on screen. I would assess the explanation of the discrepancy because it reveals what students understand about both methods."
    }
  },
  {
    "form": 19,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nYoung: Universities sometimes open their lectures and exhibitions to the public. Should universities host more public academic events?\n\nCarla: Yes. Residents learn how research affects everyday decisions, and researchers get feedback from people outside their own field.\n\nPeter: Events take staff time, suitable spaces and accessible communication. The expected benefit for the public should justify those costs.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The bus-stop scenario shows two-way exchange and gives a concrete test of whether another event is worth organising.\n\nSample response (Speakbase)\nI would support more public events if community groups helped choose the questions. A lecture on urban heat might attract specialists, while a session built around a neighbourhood association's question about an unshaded bus stop could bring in residents who seldom visit campus. Researchers could explain what their temperature measurements show, and residents could point out that the stop is busiest after the measurement team leaves. Both groups would have something to contribute. To address Peter's concern about staff time, I would try one partnership for a semester and ask whether the participants used anything they learned before adding more events.",
      "model": "I would support more public events if community groups helped choose the questions. A lecture on urban heat might attract specialists, while a session built around a neighbourhood association's question about an unshaded bus stop could bring in residents who seldom visit campus. Researchers could explain what their temperature measurements show, and residents could point out that the stop is busiest after the measurement team leaves. Both groups would have something to contribute. To address Peter's concern about staff time, I would try one partnership for a semester and ask whether the participants used anything they learned before adding more events."
    }
  },
  {
    "form": 20,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nGreen: Many first-semester students must manage several deadlines without the structure of school. Should students be taught time management explicitly during their first semester?\n\nRosa: Yes. Planning strategies help students break large assignments into smaller steps, which reduces last-minute stress and makes progress easier to track.\n\nIan: People organise their time in different ways, and no single system suits everyone. Teaching should offer practical options rather than a rigid schedule.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The timing of instruction is justified through overlapping deadlines. A common outcome leaves the choice of planning tool to the student.\n\nSample response (Speakbase)\nI would teach time management once students have received their first real assignments. During orientation, a sample calendar can look perfectly sensible because none of its deadlines feel urgent yet. Two weeks later, a student might have a lab report and an essay due on consecutive days. Working backwards from those dates could reveal that the library visit for the essay needs to happen before the lab results are available. Ian is right that students need their own methods. I would let them use paper, a phone or a spreadsheet and ask only that they identify one conflict and schedule a realistic first step.",
      "model": "I would teach time management once students have received their first real assignments. During orientation, a sample calendar can look perfectly sensible because none of its deadlines feel urgent yet. Two weeks later, a student might have a lab report and an essay due on consecutive days. Working backwards from those dates could reveal that the library visit for the essay needs to happen before the lab results are available. Ian is right that students need their own methods. I would let them use paper, a phone or a spreadsheet and ask only that they identify one conflict and schedule a realistic first step."
    }
  },
  {
    "form": 21,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nKing: Recording lectures raises questions about access and attendance. Should universities record every lecture, and how could recordings be used responsibly?\n\nBea: Recordings help students who are ill, studying in another language or reviewing difficult explanations, especially when captions and transcripts are included.\n\nChris: Some students may stop coming to class and rely on the recording instead of joining discussions. Teachers could explain how recordings support revision while keeping live participation meaningful.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The proposed pause distinguishes instructional access from recording personal contributions. A concept summary addresses the gap created by the pause.\n\nSample response (Speakbase)\nI would record the explanation portion of most lectures and give instructors a clear way to pause recording during sensitive discussions. A student reviewing a complicated proof could replay the moment a new assumption is introduced. That benefit does not require permanently capturing a classmate's personal example in the conversation afterwards. Bea's point about access also matters when recording is paused. I would ask the instructor to post a short summary of the concepts raised in discussion without attributing comments to individuals. Students who miss the session could follow the reasoning, while those in the room could participate without worrying about where their words might circulate.",
      "model": "I would record the explanation portion of most lectures and give instructors a clear way to pause recording during sensitive discussions. A student reviewing a complicated proof could replay the moment a new assumption is introduced. That benefit does not require permanently capturing a classmate's personal example in the conversation afterwards. Bea's point about access also matters when recording is paused. I would ask the instructor to post a short summary of the concepts raised in discussion without attributing comments to individuals. Students who miss the session could follow the reasoning, while those in the room could participate without worrying about where their words might circulate."
    }
  },
  {
    "form": 22,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nStone: The way a group is formed affects how ideas are shared and how responsibilities are divided. Should students choose their own project groups or be assigned to mixed groups?\n\nFiona: I would choose my own group. Friends already understand each other’s working habits, so we communicate quickly and start a project with confidence.\n\nRaj: Mixed groups expose students to different perspectives and approaches. Clear roles and agreed deadlines can prevent unequal participation.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The response supplies two grouping criteria and explains why rotating roles can spread learning beyond the strongest contributor.\n\nSample response (Speakbase)\nI would assign groups after asking students when they can meet and which skills they want to practise. A mixed group has little chance to benefit from its differences if its members never share an available hour. Once schedules are compatible, an instructor could put an experienced editor with someone who wants to learn editing and have them exchange roles halfway through the project. That would give Raj's argument about different working styles a practical consequence. I understand why friends might start faster, but a group that always relies on the same friend to edit every report can finish efficiently while only one person learns the skill.",
      "model": "I would assign groups after asking students when they can meet and which skills they want to practise. A mixed group has little chance to benefit from its differences if its members never share an available hour. Once schedules are compatible, an instructor could put an experienced editor with someone who wants to learn editing and have them exchange roles halfway through the project. That would give Raj's argument about different working styles a practical consequence. I understand why friends might start faster, but a group that always relies on the same friend to edit every report can finish efficiently while only one person learns the skill."
    }
  },
  {
    "form": 23,
    "pos": 11,
    "item": {
      "type": "Write for an Academic Discussion",
      "source": "Professor\n\nMartin: Choosing a degree can shape both your opportunities and your willingness to keep developing in a field. Should students choose a degree primarily for career prospects or personal interest?\n\nIris: Career prospects matter. Graduates need stable work and often have financial responsibilities, and researching employment outcomes makes a choice more realistic.\n\nDan: Interest keeps you going when a subject becomes difficult. A programme that matches your curiosity can support deeper learning over time.",
      "ask": "Write a post responding to the professor’s question. Express and support your opinion and make a contribution to the discussion. Write at least 100 words.",
      "why": "The writer turns two competing priorities into a decision process. The trial tasks explain how interest could affect eventual employability.\n\nSample response (Speakbase)\nI would use career prospects to identify several financially realistic options and then let interest guide my final choice. A salary figure tells me little about whether I can tolerate the work required to qualify for a job. If I were choosing between two computing degrees, I would try a small task from each, such as debugging a program or analysing survey data. The task I willingly returned to after getting stuck would tell me something a programme brochure could not. Iris is right that employment matters, but curiosity can affect whether I build the skills and portfolio that make those employment opportunities attainable.",
      "model": "I would use career prospects to identify several financially realistic options and then let interest guide my final choice. A salary figure tells me little about whether I can tolerate the work required to qualify for a job. If I were choosing between two computing degrees, I would try a small task from each, such as debugging a program or analysing survey data. The task I willingly returned to after getting stuck would tell me something a programme brochure could not. Iris is right that employment matters, but curiosity can affect whether I build the skills and portfolio that make those employment opportunities attainable."
    }
  }
];
for(const {form,pos,item} of reviewedWritingPackage23)writingPracticeForms[form][pos]=item;
