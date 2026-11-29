// Original oral section practice, seven repetitions and four interview questions per form.
const oralPracticeForms = [
 [
  "Visitor centre",
  "Welcome to the visitor centre.",
  "Pick up a map by the door.",
  "The blue trail starts behind the fountain.",
  "Children must stay with an adult near the river.",
  "If you spot a heron, watch it from the bridge.",
  "Please leave fallen branches where you find them along the trail.",
  "Before you head back, check the board for changes to the closing time.",
  "What do you usually do when you visit a new park?",
  "Tell me about a place outdoors where you felt comfortable.",
  "Would you prefer a guided walk or a map? Why?",
  "Should popular parks limit visitor numbers? Explain a possible consequence."
 ],
 [
  "Pottery workshop",
  "This is our pottery studio.",
  "Leave your coat on the hook.",
  "Each table has a bowl of water.",
  "Keep unused clay inside the sealed bag.",
  "Before starting the wheel, tie back any loose hair.",
  "Pots thicker than your thumb may crack as they dry.",
  "When your finished bowl is ready to collect, we will send you a message.",
  "What do you enjoy making with your hands?",
  "Describe a time you learned something by watching someone.",
  "What could a teacher do for beginners who feel embarrassed?",
  "Would you fund craft classes if few students attended? Why?"
 ],
 [
  "Night trains",
  "The sleeper train is ready.",
  "Your berth is on the left.",
  "Store heavy bags beneath the lower bed.",
  "Breakfast is available after we cross the border.",
  "Please keep the corridor lights off while passengers are sleeping.",
  "If you leave your compartment, take the key card with you.",
  "Passengers changing trains at dawn can request a wake-up call from the attendant.",
  "How do you prefer to spend a long journey?",
  "Describe a journey that went differently from what you expected.",
  "Would you pay extra for a sleeper compartment? Why?",
  "How could a town benefit if its night train returned?"
 ],
 [
  "Food cooperative",
  "Welcome to our food shop.",
  "Bring an empty jar next time.",
  "Weigh the jar before you fill it.",
  "Write the product number on the paper label.",
  "The scales by the window also print a receipt.",
  "If the dispenser is empty, ask a volunteer to refill it.",
  "Members who help to unpack deliveries can choose an earlier shopping slot on Saturdays.",
  "How do you decide what food to buy?",
  "Describe a change that made shopping easier for you.",
  "Would you volunteer in return for cheaper groceries?",
  "How could a shop reduce packaging without excluding customers?"
 ],
 [
  "Campus radio",
  "The red light means silence.",
  "Slide the headphones over your ears.",
  "Read the weather update after the song.",
  "Keep the microphone slightly below your mouth.",
  "If the caller drops out, play the recorded introduction.",
  "Our producer will signal when the final minute begins.",
  "Before going live, check that every guest knows how we pronounce the programme title.",
  "What do you listen to while travelling?",
  "Which person would you invite onto a radio programme?",
  "Would you prefer a live interview or an edited recording?",
  "How could a student station earn the trust of its listeners?"
 ],
 [
  "Bicycle repair",
  "Park your bicycle on the stand.",
  "The pump is beside the bench.",
  "Check both tyres before adjusting the brakes.",
  "A volunteer can show you the correct tool.",
  "Please replace the cap after you finish inflating the tyre.",
  "If the gears still slip, book a longer appointment online.",
  "Riders who borrow our repair kits should return them before the workshop closes on Friday.",
  "How do you usually travel short distances?",
  "Describe something you managed to fix or maintain.",
  "Would you repair an old bicycle or replace it?",
  "What should a city change first to encourage cycling?"
 ],
 [
  "Local archive",
  "These drawers hold old postcards.",
  "Use a pencil for your notes.",
  "Keep each envelope beside its original folder.",
  "Some photographs have no date on the back.",
  "The catalogue lists the donor as well as the location.",
  "If a name looks unfamiliar, compare it with the street directory.",
  "Researchers who want a digital copy should write down the reference number before leaving.",
  "What objects help you remember the past?",
  "Describe a photograph whose meaning you understand well.",
  "Should archives collect ordinary shopping receipts? Why?",
  "How should an archive handle pictures that families consider private?"
 ],
 [
  "Community orchestra",
  "Rehearsal begins in ten minutes.",
  "Leave the front row for strings.",
  "The conductor will start with the final movement.",
  "Mark the change in tempo on your copy.",
  "Players who need a stand can borrow one downstairs.",
  "Please wait for the clarinet solo to finish before tuning.",
  "Because the concert hall is being painted, our next rehearsal will take place at the school.",
  "What kinds of music do you enjoy hearing live?",
  "Describe an occasion when practising with others helped you.",
  "Should a beginner learn alone before joining a group?",
  "How could an orchestra attract people who have never attended a concert?"
 ],
 [
  "Weather station",
  "This shelter contains our thermometer.",
  "Read the scale at eye level.",
  "Record the temperature in the blue column.",
  "The rain gauge stands beyond the low fence.",
  "Take your reading before emptying the container into the drain.",
  "During a storm, observers stay indoors until the supervisor gives permission.",
  "Even if the sky looks clear, enter a zero so we know the reading was taken.",
  "How often do you check the weather?",
  "Describe a plan you changed because of a forecast.",
  "Would you trust a local observer or an app more? Why?",
  "Should schools involve students in long-term weather records?"
 ],
 [
  "Community kitchen",
  "Wash your hands at this sink.",
  "Collect an apron from the shelf.",
  "The green board is for fresh vegetables.",
  "Label each container with the date and ingredients.",
  "Leave a clear path between the ovens and the door.",
  "If a guest mentions an allergy, consult the kitchen coordinator.",
  "Once all the meals have cooled, volunteers can pack them for delivery to nearby homes.",
  "When do you enjoy cooking with others?",
  "Tell me how you learned to prepare one meal.",
  "Would you rather follow a recipe or improvise?",
  "How could a community kitchen make newcomers feel welcome?"
 ],
 [
  "Astronomy club",
  "Let your eyes adjust first.",
  "Keep the white flashlight switched off.",
  "The telescope is pointing towards the moon.",
  "Turn this small wheel until the image sharpens.",
  "Move aside slowly so the next observer can approach.",
  "If clouds cover the sky, we will compare our sketches indoors.",
  "Visitors who wear glasses may need to change the focus after someone else uses the telescope.",
  "What do you notice when you look at the night sky?",
  "Describe a scientific idea that surprised you.",
  "Would you attend an outdoor event with uncertain weather?",
  "Should cities change street lighting to improve views of the stars?"
 ],
 [
  "Theatre backstage",
  "Enter through the stage door.",
  "Hang the costume on its rail.",
  "The labels show the order of scenes.",
  "Never leave loose cables across the marked route.",
  "Wait for the stage manager before moving the painted screen.",
  "If a prop breaks, bring it straight to the repair table.",
  "Actors waiting behind the curtain should listen carefully because the musical cue has changed.",
  "Which part of a performance draws your attention first?",
  "Describe a time when a group worked well behind the scenes.",
  "Would you prefer a visible role or a supporting one?",
  "What should a small theatre spend extra funding on?"
 ],
 [
  "Seed library",
  "Choose a packet from the drawer.",
  "Check the planting month on the label.",
  "Keep young seedlings away from cold windows.",
  "You can borrow up to three varieties today.",
  "After harvesting, set aside a few seeds for next season.",
  "If you cannot return seeds, tell us what happened to your plants.",
  "Gardeners who record the first flowering date help others choose varieties for our short summers.",
  "What would you grow if you had a small garden?",
  "Describe something you learned by caring for a living thing.",
  "Would you try an unfamiliar vegetable if seeds were free?",
  "How could a seed exchange help a neighbourhood during a drought?"
 ],
 [
  "Ferry terminal",
  "The ferry boards at noon.",
  "Keep your ticket near the gate.",
  "Bicycles board after passengers travelling on foot.",
  "The upper deck is closed in strong winds.",
  "Place large cases in the racks beside the stairs.",
  "If you need assistance, let the crew know before boarding starts.",
  "Passengers continuing to the island village can buy a bus ticket from the kiosk on arrival.",
  "What matters most when you choose public transport?",
  "Describe a crossing or journey you remember clearly.",
  "Would you choose a faster route with a transfer?",
  "How should an island balance tourist travel with residents' needs?"
 ],
 [
  "Textile gallery",
  "This cloth was woven locally.",
  "Look closely at the blue border.",
  "The pattern repeats every six threads.",
  "The faded patch once lay beside a window.",
  "Please touch only the sample attached to the display rail.",
  "If you compare both edges, you can see how the loom worked.",
  "Although the original dye has faded, the protected folds still show how bright it once was.",
  "What do you notice first about clothing or fabric?",
  "Describe an object whose design serves a practical purpose.",
  "Would you learn more from touching a sample or seeing a diagram?",
  "How could a museum display fragile objects while protecting them?"
 ],
 [
  "Volunteer dispatch",
  "Sign in at the front desk.",
  "Your route begins at the pharmacy.",
  "Deliver the insulated parcels before the envelopes.",
  "The blue sheet lists customers who need a call.",
  "If nobody answers, bring the parcel back to the office.",
  "Please report blocked roads so the coordinator can update other drivers.",
  "Before setting off on a second round, check whether any urgent deliveries have been added.",
  "What kinds of volunteer work interest you?",
  "Describe a time you arranged something for another person.",
  "Would you prefer a fixed route or different duties each week?",
  "How could a volunteer service stay dependable during a busy winter?"
 ],
 [
  "Coastal survey",
  "Meet beside the harbour wall.",
  "Carry the measuring tape in pairs.",
  "Mark the highest line of seaweed first.",
  "Record the distance before the next wave arrives.",
  "The orange flags show where last month's survey ended.",
  "If the water rises quickly, move inland and inform the team.",
  "Comparing measurements taken at similar tides helps us judge whether the beach itself has changed.",
  "What would you like to learn about the coast?",
  "Describe a time when you had to measure something carefully.",
  "Would one long survey or several short visits be more helpful?",
  "How should communities decide which parts of a coastline to protect?"
 ],
 [
  "Language exchange",
  "Choose a seat at any table.",
  "Write your first name on a badge.",
  "The blue cards contain questions for beginners.",
  "Switch languages when you hear the small bell.",
  "If a partner hesitates, give them time to finish.",
  "People who arrive late can join the table beside the window.",
  "At the end of the evening, share one expression that you expect to use again.",
  "What makes a new expression easy to remember?",
  "Describe a conversation that taught you something.",
  "Do corrections help more during a conversation or afterwards?",
  "How could a language exchange include people with very different abilities?"
 ],
 [
  "Climbing centre",
  "Collect your helmet from reception.",
  "Keep the landing mats completely clear.",
  "Your instructor will check every safety knot.",
  "The coloured tags indicate a route's difficulty.",
  "Wait until the previous climber has reached the marked platform.",
  "If your hands feel tired, tell your partner before starting again.",
  "Anyone trying the higher wall for the first time must attend the short afternoon briefing.",
  "What physical activity would you like to try?",
  "Describe how you approach a challenge that feels difficult.",
  "Would you rather practise frequently or take one long lesson?",
  "How can instructors encourage confidence while keeping beginners safe?"
 ],
 [
  "Print studio",
  "This tray holds the letters.",
  "Read the sample in the mirror.",
  "Space the blocks evenly across the frame.",
  "Roll a thin layer of ink onto the plate.",
  "Lift the corner gently to check the first impression.",
  "If a letter looks faint, adjust the pressure before adding more ink.",
  "Once the prints are dry, place a sheet of clean paper between each pair of copies.",
  "What printed object do you find especially useful?",
  "Describe something you checked carefully before sharing.",
  "Would you keep a handwritten invitation or a printed one?",
  "Should design students learn older printing techniques? Explain your view."
 ],
 [
  "Repair café",
  "Choose a number at reception.",
  "Write the fault on this slip.",
  "Bring the broken item to the marked table.",
  "The electrician will test the cable before opening the case.",
  "Visitors can observe the repair from behind the yellow line.",
  "If a part needs replacing, the volunteer will discuss the cost first.",
  "Before taking the device home, ask how you can prevent the same problem from happening again.",
  "What influences your decision to keep an old device?",
  "Describe a time somebody showed you how something worked.",
  "Should volunteers fix things for people or teach them to do it?",
  "What would make repair services a practical option for more households?"
 ],
 [
  "Bird observatory",
  "Close the hide door quietly.",
  "Keep binoculars away from the rain.",
  "The reeds shelter birds during windy weather.",
  "Sketch the outline before you look for colour.",
  "Write down the time whenever a new flock arrives.",
  "If a bird leaves your view, record only what you actually saw.",
  "Observations from quiet mornings help us compare changes that might otherwise go unnoticed along the shore.",
  "Which animals do you notice in your neighbourhood?",
  "Describe something you discovered by watching patiently.",
  "Would a sketch or a photograph help you remember more?",
  "How could towns protect wildlife while offering people access to nature?"
 ],
 [
  "Film festival",
  "Collect your pass at the counter.",
  "The short films start at six.",
  "Subtitles are available at the second screening.",
  "The director will answer questions after the credits.",
  "Leave a few seats near the aisle for late arrivals.",
  "If the main hall fills up, volunteers will direct you upstairs.",
  "Anyone attending both screenings should keep the same ticket because the evening session is already sold out.",
  "How do you choose a film to watch?",
  "Describe a story that changed your opinion about something.",
  "Would you like to discuss a film straight after watching it?",
  "Should public festivals reserve some places for first-time filmmakers?"
 ],
 [
  "Mountain hostel",
  "Leave wet boots by the entrance.",
  "The drying room is downstairs.",
  "Fill your bottle before the morning briefing.",
  "The western path is slippery after heavy rain.",
  "Tell the desk which route you intend to take.",
  "If you turn back early, cross your name off the board.",
  "Walkers setting out before sunrise should collect their packed breakfast in the kitchen the night before.",
  "What makes a place comfortable to stay in?",
  "Describe an occasion when you prepared for a day outside.",
  "Do you prefer planning a route yourself or following advice?",
  "How should popular hiking areas manage crowds at peak times?"
 ]
];

// Original educational examples; never used as answer keys. Existing audio text is immutable.
const speakingInterviewPackage28 = [
  [
    {
      "sampleAnswer": "When I visit a new park, I usually look at the map first and choose a short route. I like to find a quiet place to sit, especially if there is a pond or a view of the trees.",
      "focus": "Назови обычное действие и поясни, зачем оно тебе нужно."
    },
    {
      "sampleAnswer": "I felt comfortable in a small garden near my school. It had benches under large trees, so I could read without being disturbed. Even when the streets nearby were busy, the garden felt peaceful.",
      "focus": "Опиши место, одну заметную деталь и причину своего ощущения."
    },
    {
      "sampleAnswer": "I would choose a guided walk because a guide can explain things I would otherwise overlook. A map gives me more freedom, but on my first visit I would rather learn about the area from someone who knows it.",
      "focus": "Сравни возможности гида и карты, обоснуй свой выбор."
    },
    {
      "sampleAnswer": "I think crowded parks should sometimes limit entry. For instance, a narrow trail can become damaged if too many people use it at once. A reservation system could protect the trail, although it might make spontaneous visits harder.",
      "focus": "Сформулируй позицию, назови конкретное последствие и возможный компромисс."
    }
  ],
  [
    {
      "sampleAnswer": "I enjoy making small decorations out of paper. I can try different shapes and colours without buying expensive tools. It is also relaxing to make something with my hands after spending hours at a computer.",
      "focus": "Назови изделие и объясни, что привлекает в процессе."
    },
    {
      "sampleAnswer": "My neighbour once showed me how to mend a torn shirt. I watched her make a few stitches and then tried the same technique myself. Seeing the movements was much more helpful than reading a set of instructions.",
      "focus": "Расскажи о конкретном навыке: наблюдение, попытка и результат."
    },
    {
      "sampleAnswer": "A teacher could demonstrate a simple technique to everyone and let students practise in pairs. That would make mistakes feel less public. I would also give specific encouragement, such as pointing out a well-shaped part of a first pot.",
      "focus": "Предложи действие преподавателя и объясни, как оно уменьшит смущение."
    },
    {
      "sampleAnswer": "I would fund a small craft class if students benefited from it. Not every useful activity needs a large audience. However, I would review attendance after a few months and combine groups if the cost per student became too high.",
      "focus": "Обоснуй решение о финансировании с учётом пользы и ограничений."
    }
  ],
  [
    {
      "sampleAnswer": "On a long journey, I usually read for a while and then look out of the window. I also download a podcast before leaving because the internet connection may be unreliable. Changing activities helps the time pass more quickly.",
      "focus": "Назови предпочтение и поясни, почему оно удобно в долгой дороге."
    },
    {
      "sampleAnswer": "Once my train was delayed and I missed a connection. Instead of waiting at the station all afternoon, I took a local bus and arrived only an hour late. The experience taught me to leave more time between journeys.",
      "focus": "Передай ожидание, неожиданное событие и итог в прошедшем времени."
    },
    {
      "sampleAnswer": "I would pay extra for a sleeper if the trip lasted all night. Being able to lie down would help me arrive rested and ready to work. For a shorter journey, though, an ordinary seat would be enough.",
      "focus": "Объясни, при каком условии дополнительная стоимость оправдана."
    },
    {
      "sampleAnswer": "A returning night train could bring more visitors to local hotels and restaurants. It might also help residents reach jobs or family members without driving. The service would be most useful if the timetable matched other transport connections.",
      "focus": "Назови выгоду для города и условие, которое усилит эффект."
    }
  ],
  [
    {
      "sampleAnswer": "I usually plan a few meals before shopping and check what I already have at home. That helps me avoid buying food I will not use. I also compare prices when choosing ingredients that I buy regularly.",
      "focus": "Опиши последовательность решений при покупке продуктов."
    },
    {
      "sampleAnswer": "I started keeping a shared shopping list on my phone. Whenever we ran out of something, anyone at home could add it. We stopped making unnecessary trips to the shop and bought fewer duplicate items.",
      "focus": "Опиши одно изменение и его конкретный результат."
    },
    {
      "sampleAnswer": "I would volunteer for a grocery discount if the shifts were flexible. Helping unpack deliveries for an hour would be reasonable for me. But I would not want people who cannot volunteer to lose access to affordable food.",
      "focus": "Ответь на предложение обмена труда на скидку и учти ограничения."
    },
    {
      "sampleAnswer": "A shop could offer reusable containers on a deposit system while keeping affordable paper bags available. Customers without jars would still be able to shop. Clear signs explaining the refill process would also help people who had never used it before.",
      "focus": "Предложи способ уменьшить упаковку без исключения части покупателей."
    }
  ],
  [
    {
      "sampleAnswer": "I often listen to podcasts on the bus because I can learn something without looking at a screen. When I am tired, I prefer familiar music. It depends on whether I want to concentrate or simply relax.",
      "focus": "Назови то, что слушаешь в дороге, и различия между ситуациями."
    },
    {
      "sampleAnswer": "I would invite a librarian who organises community events. Many students know where to borrow books but do not realise what else the library offers. An interview could introduce free workshops and explain how students can join them.",
      "focus": "Назови гостя и объясни, чем интервью заинтересует слушателей."
    },
    {
      "sampleAnswer": "I would prefer an edited recording. It gives the guest time to correct a mistake and lets the producer remove unnecessary pauses. A live interview may feel more exciting, but editing can make a complicated topic easier to follow.",
      "focus": "Сравни прямой эфир и запись с точки зрения слушателя."
    },
    {
      "sampleAnswer": "A student station could earn trust by checking facts before broadcasting and correcting errors openly. It should also distinguish news from personal opinions. For example, an announcement about a campus event should include a reliable source and a confirmed date.",
      "focus": "Предложи конкретные меры, укрепляющие доверие к станции."
    }
  ],
  [
    {
      "sampleAnswer": "For short distances, I usually walk. I do not have to wait for a bus, and I can stop at a shop on the way. If I have several errands in different places, cycling is sometimes more efficient.",
      "focus": "Назови обычный способ передвижения и случай, когда выбираешь другой."
    },
    {
      "sampleAnswer": "I once repaired a loose handle on my desk drawer. I found that the screws had become loose, so I tightened them and tested the handle. It was a small repair, but it saved me from buying a replacement.",
      "focus": "Опиши неисправность, действие и результат ремонта."
    },
    {
      "sampleAnswer": "I would repair an old bicycle if its frame was sound and the parts were available. Replacing a worn chain is much cheaper than buying a new bike. If the frame were damaged, however, I would consider a replacement for safety reasons.",
      "focus": "Обоснуй выбор ремонта или замены с учётом состояния велосипеда."
    },
    {
      "sampleAnswer": "I would first improve the connection between existing cycle paths. A safe route is not very useful if it suddenly ends at a busy junction. Connecting the gaps would make cycling a realistic option for more everyday journeys.",
      "focus": "Назови первоочередное изменение и объясни его влияние на поездки."
    }
  ],
  [
    {
      "sampleAnswer": "Old notebooks help me remember the past because they contain small details I would otherwise forget. A timetable or a short note can remind me what my life was like at a particular age. Photographs alone do not always show that.",
      "focus": "Назови предмет и объясни, что именно он помогает вспомнить."
    },
    {
      "sampleAnswer": "One photograph shows my family sitting at a kitchen table after moving house. There are boxes everywhere, and everyone is eating from paper plates. I understand the picture because I remember how exciting and chaotic that day felt.",
      "focus": "Опиши содержание фотографии и её личное значение."
    },
    {
      "sampleAnswer": "I think archives could collect selected receipts rather than every receipt. They can show how prices and shopping habits changed over time. A few well-documented examples from different periods would be more useful than thousands of nearly identical records.",
      "focus": "Объясни историческую ценность чеков и принцип отбора."
    },
    {
      "sampleAnswer": "An archive should ask families for permission before publishing sensitive photographs. If a picture has historical value, it could be stored with restricted access until the family agrees to release it. That protects privacy without automatically losing the record.",
      "focus": "Предложи решение конфликта между приватностью и сохранением истории."
    }
  ],
  [
    {
      "sampleAnswer": "I enjoy hearing small acoustic groups live. I can notice how the instruments respond to each other, which is less obvious in a recording. I especially like performances in small rooms where the audience can hear the details.",
      "focus": "Назови вид живой музыки и объясни, что даёт живое исполнение."
    },
    {
      "sampleAnswer": "When I practised a presentation with classmates, one of them noticed that I was speaking too quickly. We rehearsed the transitions together, and I became more comfortable with my part. Their feedback made the final presentation clearer.",
      "focus": "Расскажи, как именно совместная практика помогла тебе."
    },
    {
      "sampleAnswer": "A beginner can learn a few basic skills alone, but I would encourage them to join a supportive group fairly early. Playing with others teaches timing and listening. A beginner-friendly ensemble could choose simple pieces so that nobody feels left behind.",
      "focus": "Взвесь пользу самостоятельной и групповой практики."
    },
    {
      "sampleAnswer": "An orchestra could organise short informal concerts with explanations of the instruments. First-time visitors might feel more comfortable if they knew what to expect. Affordable tickets and performances in familiar community spaces would also remove some barriers.",
      "focus": "Предложи способы привлечения новой аудитории и объясни их эффект."
    }
  ],
  [
    {
      "sampleAnswer": "I check the weather most mornings because I walk to class. I mainly look at the temperature and whether rain is expected. If I am planning to spend the day outside, I check the forecast again before leaving.",
      "focus": "Укажи частоту и конкретную причину проверки погоды."
    },
    {
      "sampleAnswer": "Last spring, I planned to meet friends in a park, but the forecast showed heavy rain in the afternoon. We moved our meeting to a café near the park. The change meant everyone could still come without getting soaked.",
      "focus": "Опиши первоначальный план, прогноз и принятое решение."
    },
    {
      "sampleAnswer": "For a general forecast I would trust an app, but for very local conditions I might ask someone who lives nearby. An app has access to wider weather data, while an observer may know that a particular hillside gets unusually windy.",
      "focus": "Сопоставь источники информации по масштабу и ситуации использования."
    },
    {
      "sampleAnswer": "Schools could let students record temperature and rainfall at the same time each day. Comparing records over months would show why a single cold day does not tell us much about long-term conditions. It would also teach students to collect data consistently.",
      "focus": "Предложи учебную деятельность и объясни, какой навык она формирует."
    }
  ],
  [
    {
      "sampleAnswer": "I enjoy cooking with others when we are preparing a meal for several people. One person can chop vegetables while another looks after the stove. Sharing the tasks makes cooking less stressful and gives us time to talk.",
      "focus": "Укажи ситуацию совместной готовки и пользу распределения задач."
    },
    {
      "sampleAnswer": "I learned to make vegetable soup by helping my father in the kitchen. At first I only prepared the ingredients, but later I watched how he adjusted the seasoning. After making it myself a few times, I could cook it without help.",
      "focus": "Опиши этапы освоения блюда и переход к самостоятельности."
    },
    {
      "sampleAnswer": "I usually follow a recipe the first time I make a dish. Once I know the basic method, I feel comfortable replacing ingredients or changing the seasoning. That gives me room to experiment without wasting food on a completely unfamiliar technique.",
      "focus": "Объясни, как опыт влияет на выбор рецепта или импровизации."
    },
    {
      "sampleAnswer": "A community kitchen could give newcomers a simple task and pair them with an experienced volunteer. They would have a reason to talk without needing to introduce themselves to a whole room. Shared meals could then help people form connections naturally.",
      "focus": "Предложи первый шаг для новичка и объясни социальный эффект."
    }
  ],
  [
    {
      "sampleAnswer": "When I look at the night sky, I notice how different it looks away from city lights. On clear nights I can see many more stars. I also like finding the same bright objects on several evenings and watching their positions change.",
      "focus": "Назови наблюдаемую деталь и условия, при которых она заметна."
    },
    {
      "sampleAnswer": "I was surprised to learn that we see many stars as they looked in the past. Their light takes time to reach us. It changed how I thought about looking at the sky, because observing a distant object also means seeing an earlier moment.",
      "focus": "Опиши научную идею и объясни, почему она удивила."
    },
    {
      "sampleAnswer": "I would attend if there were an indoor backup activity. Even if clouds prevented us from seeing stars, I could learn how telescopes work. If the event offered nothing except outdoor observation, I would probably wait for a clearer night.",
      "focus": "Прими решение с учётом неопределённости погоды и запасного плана."
    },
    {
      "sampleAnswer": "Cities could use lighting that directs light towards the ground instead of the sky. That would reduce glare while keeping paths visible. I would avoid simply switching off all streetlights, because people also need to feel safe when travelling at night.",
      "focus": "Предложи компромисс между наблюдением звёзд и безопасностью."
    }
  ],
  [
    {
      "sampleAnswer": "The lighting usually catches my attention first. It can tell me where to look even before an actor speaks. A sudden change from warm to cold light can also change the mood of a scene without changing the set.",
      "focus": "Назови элемент спектакля и приведи пример его влияния."
    },
    {
      "sampleAnswer": "During a school event, several classmates organised equipment while others rehearsed on stage. We made a checklist and assigned someone to each task. As a result, the performance started on time even though the audience never saw most of our work.",
      "focus": "Опиши незаметную групповую работу, организацию и результат."
    },
    {
      "sampleAnswer": "I would prefer a supporting role because I enjoy organising things and solving problems. For example, managing props would let me contribute to every scene without having to perform in front of an audience. I would still feel involved in the production.",
      "focus": "Выбери роль и поясни, какой вклад тебе подходит."
    },
    {
      "sampleAnswer": "A small theatre should first spend extra funding on reliable equipment and basic maintenance. Better microphones or lighting could improve every production. After that, I would consider expanding the programme, especially if the theatre could offer affordable performances for local schools.",
      "focus": "Назови приоритет расходования денег и обоснуй его долгосрочную пользу."
    }
  ],
  [
    {
      "sampleAnswer": "I would grow herbs and a few tomatoes in a small garden. Herbs do not need much space, and I could use them in everyday meals. Tomatoes would be rewarding because I could watch the fruit develop over the summer.",
      "focus": "Назови растения и объясни выбор с учётом маленького участка."
    },
    {
      "sampleAnswer": "I learned that plants do not always need more water when their leaves look unhealthy. I once watered a plant too often, and the soil stayed wet for days. After checking its needs, I changed my routine and the plant recovered.",
      "focus": "Расскажи о наблюдении, ошибке и изменении ухода."
    },
    {
      "sampleAnswer": "I would try unfamiliar seeds if they suited the local growing season. It would be a low-cost way to discover a new vegetable. I would plant only a small amount at first, so that a failed experiment would not take up the entire garden.",
      "focus": "Вырази готовность попробовать и назови разумное ограничение."
    },
    {
      "sampleAnswer": "A seed exchange could help neighbours share varieties that cope well with dry conditions. Members could also exchange information about which plants survived previous summers. Seeds alone would not solve a drought, but combined with careful watering practices they could make gardens more resilient.",
      "focus": "Объясни, как обмен семенами и опытом помогает при засухе."
    }
  ],
  [
    {
      "sampleAnswer": "Reliability matters most to me when choosing public transport. A slightly slower bus is often better if it arrives when expected. I also consider the cost and how far I have to walk from the final stop to my destination.",
      "focus": "Назови главный критерий и другие факторы выбора транспорта."
    },
    {
      "sampleAnswer": "I remember taking a ferry on a windy afternoon. The crossing took longer than expected, but I enjoyed looking at the coast from the deck. When we arrived, the town looked completely different from the way it appeared on a map.",
      "focus": "Расскажи о конкретной поездке, обстоятельстве и запомнившейся детали."
    },
    {
      "sampleAnswer": "I would choose the faster route if the transfer allowed enough time to change vehicles. A short connection can be risky if the first service is late. For an important appointment, I would choose a direct route even if it took longer.",
      "focus": "Объясни, когда выигрыш во времени оправдывает пересадку."
    },
    {
      "sampleAnswer": "An island could reserve some ferry capacity for residents during peak tourist periods. Visitors would still have regular services, but residents could travel for work or appointments. Publishing a clear booking policy would make the system more predictable for both groups.",
      "focus": "Предложи баланс интересов туристов и жителей с конкретной мерой."
    }
  ],
  [
    {
      "sampleAnswer": "I usually notice the texture of a fabric before its colour. A soft material may look very different from a stiff one even if both are the same shade. I also think about whether it would be comfortable to wear for a long time.",
      "focus": "Назови характеристику ткани и поясни, почему обращаешь на неё внимание."
    },
    {
      "sampleAnswer": "A backpack with a wide padded strap is a good example of practical design. The padding distributes pressure across the shoulder, and the strap can be adjusted. It is a small detail, but it makes carrying books much more comfortable.",
      "focus": "Опиши предмет, элемент конструкции и его практическую функцию."
    },
    {
      "sampleAnswer": "I would learn more from touching a sample if I wanted to understand the fabric itself. A diagram might explain how it was woven, but touching it shows thickness and flexibility. Ideally, a museum would provide both for visitors.",
      "focus": "Сравни, какую информацию даёт образец, а какую схема."
    },
    {
      "sampleAnswer": "A museum could display fragile textiles in cases with controlled lighting and provide replicas for visitors to handle. This would protect the originals while making the exhibition more engaging. Detailed photographs could also reveal features that are difficult to see through glass.",
      "focus": "Предложи защиту оригинала и альтернативный способ изучения."
    }
  ],
  [
    {
      "sampleAnswer": "I am interested in volunteer work that helps people access education. For instance, I could help organise books or show someone how to use a computer. I like tasks where a small amount of practical help can make someone more independent.",
      "focus": "Назови интересующий вид помощи и объясни его значение."
    },
    {
      "sampleAnswer": "I once arranged a collection time for a friend who could not pick up a package. I checked when the shop was open, agreed on a suitable time and sent clear directions. That saved my friend from making an unnecessary journey.",
      "focus": "Расскажи о задаче, своих действиях и пользе для другого человека."
    },
    {
      "sampleAnswer": "I would prefer a fixed route at first because it would help me learn the area and become more efficient. Once I felt confident, I would be happy to take on different duties. Variety can be useful after a volunteer understands the basic routine.",
      "focus": "Обоснуй выбор стабильных или меняющихся обязанностей."
    },
    {
      "sampleAnswer": "A volunteer service could keep a list of trained backup volunteers and confirm shifts in advance. During severe weather, it could prioritise urgent deliveries and communicate delays clearly. That would help people receive essential support even when fewer volunteers were available.",
      "focus": "Предложи меры устойчивой работы при зимней нагрузке."
    }
  ],
  [
    {
      "sampleAnswer": "I would like to learn how the shape of the coast changes after storms. I often see photographs of beaches but do not know why some sections lose more sand than others. Comparing measurements over time would help me understand the process.",
      "focus": "Назови конкретный вопрос о побережье и способ его изучения."
    },
    {
      "sampleAnswer": "I once measured a room before buying a desk. I checked both the wall length and the space needed to open the door. Measuring twice helped me avoid choosing furniture that fitted against the wall but blocked the entrance.",
      "focus": "Расскажи, что измерял, как проверял точность и зачем."
    },
    {
      "sampleAnswer": "Several short visits would be more helpful if we wanted to observe changes over time. A single long survey could give us detailed information on one day, but it might miss changes caused by weather or tides. Repeated visits would provide a broader picture.",
      "focus": "Сравни методы по типу данных, которые они дают."
    },
    {
      "sampleAnswer": "Communities should consider both the ecological value of an area and the risks to nearby homes. They could use survey data to identify vulnerable sites and consult residents before deciding. A transparent decision process would help explain why some areas receive protection first.",
      "focus": "Назови критерии выбора защищаемого участка и способ согласования."
    }
  ],
  [
    {
      "sampleAnswer": "A new expression is easier to remember when I hear it in a meaningful situation. I try to use it in a sentence about my own life. That way, I remember both the words and the context in which they are natural.",
      "focus": "Объясни способ запоминания выражений с примером применения."
    },
    {
      "sampleAnswer": "During a language exchange, someone explained that a phrase I had learned from a textbook sounded too formal among friends. They gave me a more natural alternative, and we practised it in a short conversation. I learned that context matters as much as grammar.",
      "focus": "Опиши конкретное языковое открытие и чему оно научило."
    },
    {
      "sampleAnswer": "I prefer corrections after a conversation because constant interruptions make it difficult for me to finish my thoughts. However, if a mistake prevents the other person from understanding me, immediate clarification is helpful. A short review afterwards can cover the remaining errors.",
      "focus": "Сравни момент исправления с точки зрения беглости и понимания."
    },
    {
      "sampleAnswer": "A language exchange could pair people according to their goals rather than only their levels. Beginners might receive topic cards and extra time, while advanced speakers could discuss more complex questions. Changing partners occasionally would give everyone opportunities to practise different skills.",
      "focus": "Предложи организацию обмена для участников разных уровней."
    }
  ],
  [
    {
      "sampleAnswer": "I would like to try indoor climbing because it combines physical effort with problem solving. You have to decide which holds to use instead of simply moving upwards. I would start with an introductory class to learn the basic techniques safely.",
      "focus": "Назови активность, мотив и первый шаг."
    },
    {
      "sampleAnswer": "When a challenge feels difficult, I divide it into smaller tasks. For example, before giving a presentation, I practise the introduction separately and then add the remaining sections. Completing one part gives me confidence to continue with the next.",
      "focus": "Опиши свой подход к сложной задаче и приведи пример."
    },
    {
      "sampleAnswer": "I would rather practise frequently in shorter sessions. Regular practice gives me time to recover and lets me remember what I learned the previous day. A longer lesson can introduce new techniques, but I need repetition to become comfortable using them.",
      "focus": "Сравни короткие регулярные занятия и один длинный урок."
    },
    {
      "sampleAnswer": "Instructors can start with manageable routes and demonstrate how to use equipment before students attempt anything difficult. They should praise careful technique rather than speed. Beginners can gradually try harder tasks once they show that they understand the safety procedures.",
      "focus": "Объясни, как постепенное усложнение и обратная связь поддерживают безопасность."
    }
  ],
  [
    {
      "sampleAnswer": "I find printed maps useful when visiting unfamiliar places. I can see the entire route without zooming in and out on a screen. A paper map also works when my phone battery is low, so I sometimes carry one on longer trips.",
      "focus": "Назови печатный предмет и конкретные преимущества."
    },
    {
      "sampleAnswer": "Before sharing a group presentation, I checked that the figures matched our original data and that every image had a clear label. I also asked a classmate to read the slides. We found two mistakes that would have confused the audience.",
      "focus": "Опиши объект проверки, способы контроля и найденный результат."
    },
    {
      "sampleAnswer": "I would keep a handwritten invitation because it feels more personal. The handwriting can remind me of the person who made it. A printed invitation may look more polished, but I value the individual effort when the occasion is important to me.",
      "focus": "Обоснуй выбор приглашения через личную или практическую ценность."
    },
    {
      "sampleAnswer": "Design students should learn at least one older printing technique. Working with physical materials can help them understand spacing, colour and the limits of a process. They do not need to use those techniques professionally, but the experience can influence their digital work.",
      "focus": "Вырази позицию и объясни связь старых техник с современным дизайном."
    }
  ],
  [
    {
      "sampleAnswer": "I consider whether the device still does what I need and whether it can be repaired affordably. An old laptop that works well for basic tasks may be worth keeping. I would replace it if it could no longer be used reliably or safely.",
      "focus": "Назови условия, при которых сохраняешь старое устройство."
    },
    {
      "sampleAnswer": "A friend once showed me how to clean the filter in a vacuum cleaner. We looked at the instructions and removed the filter together. After seeing how the parts fitted, I could clean it myself without worrying that I would damage it.",
      "focus": "Расскажи о демонстрации, полученном навыке и самостоятельном результате."
    },
    {
      "sampleAnswer": "I think volunteers should teach people whenever a repair is simple and safe. Learning to tighten a loose part can prevent future problems. For complicated electrical repairs, however, an experienced volunteer should do the work while explaining the process from a safe distance.",
      "focus": "Разграничь обучение простому ремонту и работу специалиста."
    },
    {
      "sampleAnswer": "Repair services could offer evening sessions and publish approximate costs before people bring items in. That would make them easier to use for working households. A network of parts suppliers could also prevent minor repairs from becoming unnecessarily expensive.",
      "focus": "Предложи конкретные способы сделать ремонт доступнее."
    }
  ],
  [
    {
      "sampleAnswer": "I often notice pigeons and small songbirds near my home. In the morning, they gather around trees and buildings before the streets become busy. Watching them regularly has helped me recognise some differences in their behaviour.",
      "focus": "Назови животных и конкретное наблюдение за ними."
    },
    {
      "sampleAnswer": "I once watched birds near a pond and noticed that they returned to the same sheltered area whenever the wind grew stronger. At first I thought they were moving randomly. After waiting for a while, I could see a repeated pattern.",
      "focus": "Передай наблюдение, первоначальное предположение и открытие."
    },
    {
      "sampleAnswer": "A photograph would help me remember colours and shapes accurately, but a sketch might make me pay closer attention while observing. I would probably take a photograph and then sketch the main features later. Combining the methods could help me notice details.",
      "focus": "Сравни фотографию и рисунок как способы запоминания."
    },
    {
      "sampleAnswer": "Towns could create marked walking paths that avoid sensitive nesting areas. People would still enjoy nature, but wildlife would have quieter places to rest and breed. Signs explaining the reasons for seasonal restrictions could make visitors more willing to respect them.",
      "focus": "Предложи баланс доступности природы и защиты животных."
    }
  ],
  [
    {
      "sampleAnswer": "I usually choose a film according to my mood and the kind of story I want to watch. I sometimes read a short description, but I avoid detailed reviews before seeing it. I prefer discovering the main events without knowing the ending.",
      "focus": "Опиши критерии выбора фильма и причину своего подхода."
    },
    {
      "sampleAnswer": "A story about a person who returned to education later in life changed how I thought about career decisions. I had assumed people needed a clear plan from the beginning. The story reminded me that changing direction can be a thoughtful choice rather than a failure.",
      "focus": "Назови идею произведения и объясни изменение своего мнения."
    },
    {
      "sampleAnswer": "I would enjoy a short discussion after a film if other viewers were interested. Hearing different interpretations can reveal details that I missed. For a particularly emotional film, though, I might prefer some time to think before discussing it with a group.",
      "focus": "Обоснуй предпочтение, учитывая разные типы впечатлений от фильма."
    },
    {
      "sampleAnswer": "Festivals should reserve some places for first-time filmmakers because established directors often have more resources and contacts. A separate selection category could help new voices reach an audience. I would still expect the chosen films to meet clear quality standards.",
      "focus": "Предложи меру поддержки новых авторов с сохранением критериев качества."
    }
  ],
  [
    {
      "sampleAnswer": "A comfortable place to stay needs to be quiet, clean and easy to navigate. I appreciate a clear explanation of where things are, especially when arriving late. Friendly staff can also make an unfamiliar place feel welcoming without needing expensive facilities.",
      "focus": "Назови важные характеристики жилья и объясни их практическую ценность."
    },
    {
      "sampleAnswer": "Before a day trip last summer, I checked the forecast and packed water, snacks and a light jacket. I also saved an offline map. The weather changed during the afternoon, so I was glad I had prepared for more than one possibility.",
      "focus": "Опиши подготовку, конкретные действия и пользу одного из них."
    },
    {
      "sampleAnswer": "I prefer planning the general route myself and asking local people about unfamiliar sections. A map helps me decide how far I can walk, while local advice may reveal temporary closures or difficult paths. Using both makes me feel more confident.",
      "focus": "Сравни самостоятельное планирование и местные советы."
    },
    {
      "sampleAnswer": "Popular hiking areas could encourage visitors to arrive at different times and promote less crowded routes. Clear information about transport and trail capacity would help people choose alternatives. If a sensitive area became overcrowded, temporary access limits might be necessary to protect it.",
      "focus": "Предложи меры распределения потока и условие для ограничений."
    }
  ]
];

// Package 29: original interview questions; historic scripts and audio paths remain intact.
const speakingInterviewPackage29 = [
  [
    {
      "source": "What kind of information do you look for before entering a park?",
      "sampleAnswer": "I look for a map, opening hours and information about paths. I also check whether there are places to refill a water bottle. That information helps me decide how much time I need and what to bring.",
      "focus": "Назови нужную информацию и объясни, как она помогает подготовиться.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/1-8.wav"
    },
    {
      "source": "Imagine that the map at a park is confusing. How would you find your way?",
      "sampleAnswer": "I would first look for a sign showing the nearest information point. If I could not find one, I would ask a member of staff rather than choose a random path. A clear photograph of the map might also help me check directions later.",
      "focus": "Предложи последовательные действия, не требующие знания конкретного парка.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/1-9.wav"
    },
    {
      "source": "How is visiting a park alone different from going with friends?",
      "sampleAnswer": "When I go alone, I can walk at my own speed and stop whenever something interests me. With friends, I enjoy talking and sharing discoveries, but we have to agree on a route. Both experiences are relaxing in different ways.",
      "focus": "Сопоставь два способа посещения по одному или двум критериям.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/1-10.wav"
    },
    {
      "source": "What makes an outdoor place a good setting for learning, rather than just recreation?",
      "sampleAnswer": "An outdoor place becomes educational when people can connect what they see with an explanation. For example, a short sign about a plant can encourage visitors to observe its leaves closely. Activities should invite questions without turning a relaxing visit into a formal lesson.",
      "focus": "Объясни признаки учебной среды и приведи связанный пример.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/1-11.wav"
    }
  ],
  [
    {
      "source": "What practical skill would you like to learn in a workshop?",
      "sampleAnswer": "I would like to learn how to make a simple ceramic cup. I have seen people shape clay, but I have never tried it myself. It would be interesting to understand how the shape changes during drying and how to avoid common mistakes.",
      "focus": "Назови желаемый навык и конкретную причину интереса.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/2-8.wav"
    },
    {
      "source": "Why might watching a demonstration be easier than reading instructions for a craft?",
      "sampleAnswer": "A demonstration shows details that written instructions can leave unclear, such as the pressure a person applies. When I watch a teacher, I can see the movement and imitate it. Instructions are still useful afterwards, when I want to remember the steps.",
      "focus": "Объясни преимущество демонстрации, желательно с примером.",
      "function": "explain",
      "difficulty": {
        "band": 2,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/2-9.wav"
    },
    {
      "source": "A beginner is unhappy with the first object they make. What advice would you give them?",
      "sampleAnswer": "I would suggest keeping the object as a record of the first attempt. Then I would ask them to choose one detail to improve, such as the shape of the handle. Focusing on a small change makes progress easier to notice.",
      "focus": "Дай конкретный совет и поясни, почему он поможет.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 16,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/2-10.wav"
    },
    {
      "source": "How could a craft course balance creative freedom with learning basic techniques?",
      "sampleAnswer": "The teacher could demonstrate one technique at the start and let students apply it to different designs. Everyone would practise the same essential skill without producing identical objects. Later, students could explain which choices worked and ask for advice on the difficulties they faced.",
      "focus": "Предложи способ совместить общую технику и индивидуальный выбор.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/2-11.wav"
    }
  ],
  [
    {
      "source": "What would you pack to make an overnight train journey more comfortable?",
      "sampleAnswer": "I would pack a light blanket, a bottle of water and headphones. I would also keep my ticket and phone within easy reach. Having a small bag for these things means I would not have to open my main luggage at night.",
      "focus": "Назови вещи и объясни их практическую пользу.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/3-8.wav"
    },
    {
      "source": "How might an overnight train journey differ from travelling by train during the day?",
      "sampleAnswer": "At night, the main advantage is that I can sleep while the train covers a long distance. During the day, I can enjoy the scenery and read without disturbing anyone. The best option depends on whether I need to arrive rested or want to enjoy the journey.",
      "focus": "Сравни две поездки, учитывая цель путешественника.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/3-9.wav"
    },
    {
      "source": "Suppose you arrive at a station and your connecting train has been cancelled. What would you do?",
      "sampleAnswer": "I would check the information board for another departure and ask the staff whether my ticket could be used on it. If the delay were long, I would contact anyone expecting me. I would avoid buying another ticket until I understood the available options.",
      "focus": "Опиши реалистичный план при отмене пересадки.",
      "function": "hypothetical",
      "difficulty": {
        "band": 2,
        "wordCount": 17,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/3-10.wav"
    },
    {
      "source": "Why might people choose a slower form of transport even when a faster one is available?",
      "sampleAnswer": "Speed is only one part of a journey. A slower train might take passengers directly to the centre of a city, while a flight requires extra transfers. People may also value the opportunity to rest, lower costs or a more predictable schedule.",
      "focus": "Объясни не менее двух факторов выбора кроме скорости.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 16,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/3-11.wav"
    }
  ],
  [
    {
      "source": "Have you ever found a useful way to reduce waste when shopping?",
      "sampleAnswer": "I started taking a small reusable bag to the shop and keeping it near my keys. Before that, I often forgot to bring one. The new habit was easy to maintain because I did not need to remember it separately every time.",
      "focus": "Расскажи о конкретном действии или предложи возможный личный пример.",
      "function": "experience",
      "difficulty": {
        "band": 1,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/4-8.wav"
    },
    {
      "source": "Why is it sometimes difficult for customers to buy exactly the amount of food they need?",
      "sampleAnswer": "Many products are sold in fixed packages, so a person cooking for one may have to buy more than necessary. It is also hard to predict how much food a household will use during a busy week. Smaller packages or loose products can help.",
      "focus": "Объясни причину трудности и возможное решение.",
      "function": "explain",
      "difficulty": {
        "band": 2,
        "wordCount": 16,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/4-9.wav"
    },
    {
      "source": "What are the advantages and disadvantages of a shop run partly by volunteers?",
      "sampleAnswer": "Volunteers can help keep costs low and make the shop feel connected to the neighbourhood. However, their availability may change, which can make opening hours less predictable. A small permanent team could provide stability while volunteers support extra activities.",
      "focus": "Назови пользу и ограничение волонтёрской модели.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/4-10.wav"
    },
    {
      "source": "How could a grocery shop help customers who want to buy loose food for the first time?",
      "sampleAnswer": "The shop could place simple instructions beside the scales and provide containers for people who forget their own. A staff member could demonstrate how to weigh an empty jar before filling it. Removing uncertainty would make the system easier for first-time customers.",
      "focus": "Предложи понятный способ помочь новичкам совершить покупку.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 17,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/4-11.wav"
    }
  ],
  [
    {
      "source": "What kind of information would you expect to hear on a student radio station?",
      "sampleAnswer": "I would expect news about campus events, changes to transport and interviews with students or teachers. Short announcements would be particularly useful between classes. I would also enjoy programmes about interesting projects that students might not hear about elsewhere.",
      "focus": "Назови уместные темы и объясни их ценность слушателю.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/5-8.wav"
    },
    {
      "source": "If you had to prepare a two-minute radio report, how would you organise it?",
      "sampleAnswer": "I would begin with the main point so listeners immediately understand the topic. Then I would include one or two relevant details and perhaps a short quotation. Finally, I would summarise the information or tell listeners where they can learn more.",
      "focus": "Опиши структуру короткого сообщения и её назначение.",
      "function": "hypothetical",
      "difficulty": {
        "band": 2,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/5-9.wav"
    },
    {
      "source": "A guest on a live programme is nervous and gives very short answers. How could the interviewer help?",
      "sampleAnswer": "The interviewer could start with a simple question about something familiar to the guest. They could then ask a specific follow-up instead of repeating a broad question. Giving the guest time to finish would make the conversation feel less like a test.",
      "focus": "Предложи конкретный приём интервьюирования и ожидаемый эффект.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 18,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/5-10.wav"
    },
    {
      "source": "What should a radio station do when it discovers that it has broadcast incorrect information?",
      "sampleAnswer": "It should correct the information clearly and as soon as possible. The correction should identify what was wrong and provide the accurate details without blaming listeners for misunderstanding. If the error affected an important decision, the station could also publish the correction online.",
      "focus": "Объясни, как исправление ошибки поддерживает доверие аудитории.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/5-11.wav"
    }
  ],
  [
    {
      "source": "When was the last time you needed help with a practical problem?",
      "sampleAnswer": "Recently, a wheel on my suitcase became loose. I could see that a screw was missing, but I did not know which replacement would fit. A friend helped me measure the opening, and we found a suitable screw instead of replacing the suitcase.",
      "focus": "Расскажи о проблеме, полученной помощи и результате.",
      "function": "experience",
      "difficulty": {
        "band": 1,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/6-8.wav"
    },
    {
      "source": "How might a shared repair workshop be different from repairing something at home?",
      "sampleAnswer": "At a shared workshop, I can borrow tools and ask someone to check my work. At home, I can choose a convenient time and work without interruption. A workshop is especially useful for an unfamiliar task that requires equipment I would not normally own.",
      "focus": "Сравни доступ к инструментам, помощи или удобству.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/6-9.wav"
    },
    {
      "source": "What makes instructions for a simple repair easy to follow?",
      "sampleAnswer": "Good instructions show which tools are needed and present the steps in the correct order. A picture can make it easier to identify a part. They should also explain when to stop and ask an experienced person for help rather than risk damaging the object.",
      "focus": "Назови характеристики понятной и безопасной инструкции.",
      "function": "explain",
      "difficulty": {
        "band": 2,
        "wordCount": 10,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/6-10.wav"
    },
    {
      "source": "Imagine that a bicycle path ends suddenly at a busy junction. What change would make the route more useful?",
      "sampleAnswer": "I would connect the path to a clearly marked crossing so cyclists would not have to guess where to go. Signs for both drivers and cyclists would make the change easier to understand. The route should be continuous rather than safe only in isolated sections.",
      "focus": "Предложи улучшение маршрута и обоснуй его.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 19,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/6-11.wav"
    }
  ],
  [
    {
      "source": "What would you like future students to know about daily life today?",
      "sampleAnswer": "I would like them to know how people combine studying, work and communication. Ordinary objects such as a transport card or a class timetable can show how daily routines are organised. Personal stories could explain why those objects were important at the time.",
      "focus": "Назови сведения о повседневности и объясни их историческую ценность.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/7-8.wav"
    },
    {
      "source": "How can a personal letter and a photograph tell different parts of the same story?",
      "sampleAnswer": "A photograph can show a place, the people present and details that the writer might not mention. A letter can explain feelings or events that are not visible in an image. Looking at both can provide a fuller account without assuming either one tells the whole story.",
      "focus": "Сопоставь виды информации, которые дают письмо и фотография.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/7-9.wav"
    },
    {
      "source": "Suppose your class is creating a small exhibition about the neighbourhood. What would you include?",
      "sampleAnswer": "I would include an old map, a few photographs and short interviews with residents. The map would show changes in streets and buildings, while the interviews would explain what those changes meant to people. I would label each item with its date and source.",
      "focus": "Предложи экспонаты и объясни их вклад в выставку.",
      "function": "hypothetical",
      "difficulty": {
        "band": 2,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/7-10.wav"
    },
    {
      "source": "How should an archive decide which everyday objects are worth keeping?",
      "sampleAnswer": "An archive could consider whether an object shows a common activity or an important change that is not well documented. It should also think about storage space and whether similar objects already exist. The value comes from the information an object carries, not just its age.",
      "focus": "Предложи критерии отбора и учти ограниченные ресурсы.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/7-11.wav"
    }
  ],
  [
    {
      "source": "What helps you concentrate when you practise a new skill?",
      "sampleAnswer": "A quiet place and a clear goal help me concentrate. Instead of trying to finish a whole difficult piece, I practise a small section until it becomes familiar. Short breaks also help because I notice mistakes more easily when I return with fresh attention.",
      "focus": "Назови условия концентрации и объясни действие одного из них.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 10,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/8-8.wav"
    },
    {
      "source": "Tell me about a time when you had to coordinate your work with other people.",
      "sampleAnswer": "In a class presentation, each person was responsible for a different section. We rehearsed together to check that our explanations did not repeat one another. We also agreed on signals for changing speakers. The rehearsal helped the final presentation feel like one connected talk.",
      "focus": "Расскажи о совместной задаче, координации и результате.",
      "function": "experience",
      "difficulty": {
        "band": 1,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/8-9.wav"
    },
    {
      "source": "An orchestra has a new member who cannot keep up with the group. How could the other musicians support them?",
      "sampleAnswer": "An experienced musician could practise the difficult sections with the new member before rehearsal. The conductor could also choose a suitable part and explain important signals. This support would let the beginner participate without requiring the whole group to stop repeatedly.",
      "focus": "Предложи помощь новичку с учётом интересов группы.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 20,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/8-10.wav"
    },
    {
      "source": "What can students learn from performing music together that individual practice may not teach?",
      "sampleAnswer": "Group performance teaches people to listen while concentrating on their own part. They must adjust their timing and volume in response to others. These skills are useful beyond music because they involve cooperation, attention and the ability to respond to unexpected changes.",
      "focus": "Объясни отличительные навыки коллективного исполнения.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/8-11.wav"
    }
  ],
  [
    {
      "source": "Which details of a weather forecast are most useful to you?",
      "sampleAnswer": "I usually look at the temperature, the chance of rain and the strength of the wind. These details help me decide what to wear and whether to walk or take transport. A forecast for the hours I will actually be outside is particularly helpful.",
      "focus": "Назови параметры прогноза и их связь с повседневным решением.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/9-8.wav"
    },
    {
      "source": "Your class plans an outdoor activity, but the weather forecast keeps changing. How would you prepare?",
      "sampleAnswer": "I would choose an indoor alternative in advance and agree on a time to make the final decision. I would tell everyone what to bring in either case. That way, the group could adapt without having to reorganise the entire activity at the last minute.",
      "focus": "Опиши гибкий план и способ проинформировать участников.",
      "function": "hypothetical",
      "difficulty": {
        "band": 2,
        "wordCount": 16,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/9-9.wav"
    },
    {
      "source": "How is checking a forecast different from observing the weather yourself?",
      "sampleAnswer": "A forecast tells me what may happen later and can cover a larger area. Looking outside gives me direct information about conditions at that moment. I use both when planning because the forecast may be uncertain and current conditions can change quickly.",
      "focus": "Сравни предсказание и непосредственное наблюдение.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/9-10.wav"
    },
    {
      "source": "Why might a school collect local weather observations even when national forecasts are available?",
      "sampleAnswer": "Local records let students see patterns in their own surroundings and compare measurements with forecasts. They can learn how instruments work and why consistent methods matter. Over time, the records may also reveal differences between the school grounds and nearby locations.",
      "focus": "Объясни учебную ценность собственных наблюдений.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/9-11.wav"
    }
  ],
  [
    {
      "source": "What is a meal you have enjoyed preparing for someone else?",
      "sampleAnswer": "I once made a simple pasta dish for a friend who was visiting. I chose a recipe that I knew well and prepared the ingredients before they arrived. Cooking for someone else made me pay more attention to timing and to their food preferences.",
      "focus": "Опиши блюдо, обстоятельства и действие, важное для другого человека.",
      "function": "experience",
      "difficulty": {
        "band": 1,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/10-8.wav"
    },
    {
      "source": "How does cooking for several people differ from cooking just for yourself?",
      "sampleAnswer": "When I cook alone, I can change the recipe and eat whenever I want. Cooking for a group requires more planning because the portions and timing matter, and people may have different preferences. Sharing the work can make a larger meal easier to prepare.",
      "focus": "Сравни планирование и свободу выбора в двух ситуациях.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/10-9.wav"
    },
    {
      "source": "A community cooking class has participants with very different skill levels. How could the teacher organise it?",
      "sampleAnswer": "The teacher could assign tasks of different difficulty within the same recipe. Beginners might prepare ingredients while experienced participants demonstrate a technique. Everyone could then try a new skill with guidance. This would give each person a useful role without separating the group entirely.",
      "focus": "Предложи организацию занятия, подходящую разным уровням.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 17,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/10-10.wav"
    },
    {
      "source": "What are the benefits of teaching students to cook affordable meals?",
      "sampleAnswer": "Students can become more independent and learn to plan their spending. Preparing basic meals also gives them more control over ingredients and portions. A practical class could show that cooking does not require expensive equipment, especially when people share simple recipes and compare costs.",
      "focus": "Раскрой практическую пользу навыка для студентов.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/10-11.wav"
    }
  ],
  [
    {
      "source": "What would you most like to see through a telescope?",
      "sampleAnswer": "I would like to see the surface of the Moon because I have only seen detailed pictures of it. Observing its shadows and craters directly would make those pictures feel more real. I would also like someone to explain why its appearance changes during the month.",
      "focus": "Назови объект наблюдения и объясни интерес к нему.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 10,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/11-8.wav"
    },
    {
      "source": "Why can a simple model help someone understand a difficult scientific idea?",
      "sampleAnswer": "A model removes details that are not necessary for the first explanation. For example, moving balls can illustrate the relative positions of objects in space. Once students understand that relationship, they can consider more complicated details and recognise where the model is limited.",
      "focus": "Объясни пользу модели и её возможное ограничение.",
      "function": "explain",
      "difficulty": {
        "band": 2,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/11-9.wav"
    },
    {
      "source": "An astronomy event is cancelled because the sky is cloudy. What alternative activity could the organisers offer?",
      "sampleAnswer": "They could show how a telescope works indoors and let visitors practise adjusting its controls. A presentation using previous photographs could also explain what people would have observed. The organisers could offer a later viewing date without making the current visit feel wasted.",
      "focus": "Предложи образовательную альтернативу наблюдению.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 17,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/11-10.wav"
    },
    {
      "source": "How can a science club make technical information interesting to people without specialist knowledge?",
      "sampleAnswer": "A club can begin with a question connected to everyday experience and then introduce technical terms only when needed. A demonstration or an image gives people something concrete to discuss. Members should welcome questions and avoid assuming that everyone already understands the basic ideas.",
      "focus": "Объясни способы подачи сложной информации неспециалистам.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/11-11.wav"
    }
  ],
  [
    {
      "source": "What job would you be interested in trying behind the scenes at a theatre?",
      "sampleAnswer": "I would like to help with lighting because it can change the atmosphere of a scene without moving the actors. I would enjoy learning how different colours and angles affect what the audience notices. It also seems like a role that requires careful planning and teamwork.",
      "focus": "Назови роль и объясни, чем она интересна.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/12-8.wav"
    },
    {
      "source": "Why is a rehearsal useful even when everyone already knows their own part?",
      "sampleAnswer": "A rehearsal shows how individual parts fit together. An actor may know their lines but still need to coordinate with lighting changes or sound effects. Practising as a group helps people notice timing problems before an audience arrives and agree on ways to solve them.",
      "focus": "Объясни отличие индивидуальной подготовки от общей репетиции.",
      "function": "explain",
      "difficulty": {
        "band": 2,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/12-9.wav"
    },
    {
      "source": "If a performer could not attend a rehearsal, how could the group continue preparing?",
      "sampleAnswer": "The group could rehearse the scenes that do not involve that person and ask someone to read their lines for the remaining scenes. They could record important timing changes and share notes afterwards. That would make the next rehearsal more productive for everyone.",
      "focus": "Предложи план продолжения работы при отсутствии участника.",
      "function": "hypothetical",
      "difficulty": {
        "band": 2,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/12-10.wav"
    },
    {
      "source": "Should a small theatre focus more on improving its performances or making them accessible to new audiences?",
      "sampleAnswer": "High-quality performances are important, but people cannot appreciate them if tickets or information are difficult to obtain. I would reserve some resources for outreach, affordable seats and clear information. Improving access can help a theatre build an audience that supports future artistic work.",
      "focus": "Сравни приоритеты и обоснуй выбранный баланс.",
      "function": "compare",
      "difficulty": {
        "band": 3,
        "wordCount": 17,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/12-11.wav"
    }
  ],
  [
    {
      "source": "What would make a plant a good choice for a beginner gardener?",
      "sampleAnswer": "I would choose a plant that can grow in the available light and does not need constant attention. Clear instructions about watering would also help. A plant that shows visible changes as it grows can encourage a beginner to keep learning and observing.",
      "focus": "Назови признаки растения, подходящего новичку.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/13-8.wav"
    },
    {
      "source": "A community seed exchange receives many seeds with no labels. What should the organisers do?",
      "sampleAnswer": "They should separate unlabelled seeds from the labelled collection and ask donors for information if possible. They could explain why accurate labels matter and provide simple forms for future donations. This would help people choose seeds that are suitable for their growing conditions.",
      "focus": "Предложи способ решить проблему информации и предотвратить её повторение.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/13-9.wav"
    },
    {
      "source": "How is growing something from a seed different from buying a mature plant?",
      "sampleAnswer": "Growing from a seed takes longer, but I can observe the entire process and learn how conditions affect growth. Buying a mature plant gives a quicker result and may be easier for someone with limited space. The choice depends on whether learning or convenience matters more.",
      "focus": "Сопоставь время, удобство и возможность наблюдения.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/13-10.wav"
    },
    {
      "source": "Why might a community garden grow several varieties of the same vegetable?",
      "sampleAnswer": "Different varieties may respond differently to weather, soil or disease, so growing several reduces dependence on one choice. They may also have different flavours and harvest times. A community garden can use these differences to learn which varieties work well in local conditions.",
      "focus": "Объясни несколько причин разнообразия посадок.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/13-11.wav"
    }
  ],
  [
    {
      "source": "What information do you check before taking a ferry or another form of public transport?",
      "sampleAnswer": "I check the departure time, the location of the terminal and whether I need to reserve a ticket. I also look for information about luggage or bicycles if I plan to bring them. Knowing those details in advance helps me avoid arriving at the wrong place.",
      "focus": "Назови важную информацию и её влияние на подготовку.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/14-8.wav"
    },
    {
      "source": "How might the needs of regular commuters differ from those of visitors using a ferry?",
      "sampleAnswer": "Commuters may care most about frequent departures and reliable arrival times because they travel to work or school. Visitors might need clearer directions and information about places to see. Both groups benefit from an easy ticket system, but their priorities are not always identical.",
      "focus": "Сравни потребности двух групп пассажиров.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/14-9.wav"
    },
    {
      "source": "Imagine that a ferry service has to reduce its departures for one week. How should it inform passengers?",
      "sampleAnswer": "It should publish the temporary timetable early and display the changes at ticket offices and terminals. Passengers who already booked should receive a direct message. The service could also explain alternatives, so people can change their plans before arriving at the terminal.",
      "focus": "Объясни, как заранее сообщить об изменениях разным пассажирам.",
      "function": "hypothetical",
      "difficulty": {
        "band": 2,
        "wordCount": 18,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/14-10.wav"
    },
    {
      "source": "What should transport planners consider when a small community becomes a popular tourist destination?",
      "sampleAnswer": "They should consider how visitors affect the transport that residents depend on for daily activities. Additional services during busy periods might help both groups, while clear information could spread travel across different times. Decisions should also take account of the community's budget and available infrastructure.",
      "focus": "Назови факторы планирования и способ учесть интересы жителей.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/14-11.wav"
    }
  ],
  [
    {
      "source": "What detail helps you decide whether a piece of clothing is well made?",
      "sampleAnswer": "I look at how the seams are finished and whether the fabric feels suitable for the intended use. A garment should also be comfortable when I move. These details often tell me more about its quality than a decorative feature or a brand name.",
      "focus": "Назови наблюдаемый признак качества и обоснуй его.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/15-8.wav"
    },
    {
      "source": "How can a photograph of a textile and a physical sample teach visitors different things?",
      "sampleAnswer": "A photograph can show the complete pattern and help visitors see how it was arranged. A sample can show texture, thickness and how the material behaves when handled. A museum could use both, especially if the original object is too fragile to touch.",
      "focus": "Сравни зрительную и тактильную информацию.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/15-9.wav"
    },
    {
      "source": "A museum wants visitors to understand an unfamiliar weaving technique. How could it explain the process?",
      "sampleAnswer": "It could display a small working model showing how threads pass over and under each other. Short labels could explain each stage, and visitors could try a simple version using inexpensive materials. This would connect the finished textile with the work required to make it.",
      "focus": "Предложи наглядный способ объяснить технику.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 16,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/15-10.wav"
    },
    {
      "source": "Why might learning about traditional materials be useful for modern designers?",
      "sampleAnswer": "Traditional materials often show how people solved practical problems with resources available locally. Designers can study those solutions and adapt the useful ideas to current needs. Understanding how older objects were made may also encourage designs that are easier to maintain or repair.",
      "focus": "Объясни связь традиционных решений с современным дизайном.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/15-11.wav"
    }
  ],
  [
    {
      "source": "What kind of task would you feel comfortable doing as a new volunteer?",
      "sampleAnswer": "I would feel comfortable sorting donations or helping to prepare materials for an event. These tasks have clear instructions and allow me to learn how the organisation works. After gaining experience, I would be more confident taking on responsibilities that involve direct contact with people.",
      "focus": "Назови доступную задачу и объясни выбор.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/16-8.wav"
    },
    {
      "source": "Tell me about a situation in which a clear schedule helped a group complete its work.",
      "sampleAnswer": "During a class project, we listed the tasks and agreed on a deadline for each one. The schedule helped us see which parts depended on earlier work. When one person needed extra time, we adjusted the plan before it became a problem for everyone.",
      "focus": "Опиши использование расписания и результат для группы.",
      "function": "experience",
      "difficulty": {
        "band": 1,
        "wordCount": 16,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/16-9.wav"
    },
    {
      "source": "A volunteer cannot complete an assigned delivery. How could the coordinator respond?",
      "sampleAnswer": "The coordinator could check which nearby volunteers are available and arrange a replacement. They should also inform the recipient about any delay. Afterwards, the team could keep a list of backup volunteers so a similar change can be handled more efficiently.",
      "focus": "Предложи действия для текущего сбоя и будущей профилактики.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/16-10.wav"
    },
    {
      "source": "How can an organisation remain reliable without expecting volunteers to be available all the time?",
      "sampleAnswer": "It can set realistic commitments and distribute important duties among several people. A coordinator should make it easy to report changes and arrange backups in advance. Volunteers are more likely to stay involved when the organisation respects their time rather than depending on constant availability.",
      "focus": "Объясни баланс надёжности сервиса и возможностей волонтёров.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/16-11.wav"
    }
  ],
  [
    {
      "source": "What would you record if you were observing a beach for the first time?",
      "sampleAnswer": "I would record the date, the weather and the types of material I could see along the shore. I would take photographs from identifiable locations if allowed. These details would help me compare the same area later instead of relying only on my memory.",
      "focus": "Назови наблюдения и объясни зачем фиксировать условия.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/17-8.wav"
    },
    {
      "source": "Two groups obtain different measurements at the same location. How would you investigate the difference?",
      "sampleAnswer": "I would ask both groups to explain how they measured and which starting point they used. Then I would check their equipment and repeat the measurement together. If the difference remained, I would record it rather than choose the result that seemed more convenient.",
      "focus": "Предложи проверку методики и способ обращения с расхождением.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/17-9.wav"
    },
    {
      "source": "How can making measurements add to what you learn from photographs?",
      "sampleAnswer": "Photographs provide a visual record, but it can be difficult to judge a small change just by looking at them. Measurements give a consistent way to compare sizes or distances. Using both makes the observations more useful, especially when different people collect the information.",
      "focus": "Сравни измерения и изображения как способы регистрации данных.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/17-10.wav"
    },
    {
      "source": "What information should a community collect before changing access to a coastal area?",
      "sampleAnswer": "It should collect observations about environmental conditions and how people currently use the area. Feedback from residents and visitors can reveal practical needs. The community could compare possible routes or access times before making changes and monitor the results afterwards.",
      "focus": "Назови данные для решения и объясни необходимость последующей проверки.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/17-11.wav"
    }
  ],
  [
    {
      "source": "What kind of conversation helps you practise a new language?",
      "sampleAnswer": "I find conversations about familiar activities useful because I can focus on expressing my ideas instead of searching for every word. A partner who asks simple follow-up questions helps me keep speaking. I also like talking about a topic that introduces a few new expressions.",
      "focus": "Назови свойства полезного разговора для практики языка.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 10,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/18-8.wav"
    },
    {
      "source": "Why might explaining a word in your own words help you remember it?",
      "sampleAnswer": "Explaining a word makes me connect it with a meaning rather than simply memorise a translation. I have to think of an example or a related idea, which gives me another way to recall it later. The explanation also shows whether I really understand the word.",
      "focus": "Объясни связь самостоятельного объяснения и запоминания.",
      "function": "explain",
      "difficulty": {
        "band": 2,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/18-9.wav"
    },
    {
      "source": "Two language partners have different goals: one wants accuracy and the other wants fluency. How could they plan their sessions?",
      "sampleAnswer": "They could divide the session into two parts. During the first part, they would keep the conversation moving without frequent interruptions. During the second, they would review a few mistakes and practise corrected expressions. Both partners could choose topics that suit their interests.",
      "focus": "Предложи формат, учитывающий обе цели.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 20,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/18-10.wav"
    },
    {
      "source": "What makes feedback in a language exchange helpful rather than discouraging?",
      "sampleAnswer": "Helpful feedback is specific and focuses on a manageable number of improvements. It explains a mistake without interrupting every sentence or treating an accent as a problem by itself. A partner should also recognise successful communication, so the learner knows which habits to continue.",
      "focus": "Назови признаки конструктивной обратной связи.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/18-11.wav"
    }
  ],
  [
    {
      "source": "What helps you feel ready to try an unfamiliar physical activity?",
      "sampleAnswer": "I like to know what equipment I need and what the first session will involve. A clear explanation from an instructor makes the activity less intimidating. Starting with a simple movement gives me confidence before I attempt something more challenging.",
      "focus": "Опиши условия, помогающие начать незнакомую активность.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/19-8.wav"
    },
    {
      "source": "Tell me about a time when you improved at something through regular practice.",
      "sampleAnswer": "I used to find a particular exercise difficult because I tried to do too much at once. I began practising a simpler version and recorded small improvements each week. Seeing that progress helped me continue, even though I was not immediately able to do the full exercise.",
      "focus": "Опиши первоначальную трудность, практику и изменение результата.",
      "function": "experience",
      "difficulty": {
        "band": 1,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/19-9.wav"
    },
    {
      "source": "What can a beginner learn from individual instruction that a group lesson may not provide?",
      "sampleAnswer": "Individual instruction allows the teacher to notice a person's particular difficulties and adapt the explanation. A group lesson offers examples from other learners and can be more motivating. I would choose individual guidance for a specific problem and group practice for familiar activities.",
      "focus": "Сравни индивидуальную помощь и преимущества группы.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/19-10.wav"
    },
    {
      "source": "How could an instructor help a learner who is afraid of making a mistake in front of others?",
      "sampleAnswer": "The instructor could offer an easier practice task and explain that mistakes are a normal part of learning. They might let the learner practise privately with supervision before joining the group. Feedback should recognise progress and focus on a clear next step rather than comparisons with others.",
      "focus": "Предложи поддерживающую организацию обучения без игнорирования безопасности.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 18,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/19-11.wav"
    }
  ],
  [
    {
      "source": "When do you find printed information more convenient than digital information?",
      "sampleAnswer": "I find a printed map convenient when I am visiting an unfamiliar building because I do not have to keep opening my phone. Printed notes can also be useful during a discussion. Digital documents are easier to update, so the choice depends on the situation.",
      "focus": "Назови ситуацию и объясни практическое преимущество печати.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/20-8.wav"
    },
    {
      "source": "How can the design of a poster affect the way people understand its message?",
      "sampleAnswer": "A poster with a clear heading and a few well-organised details allows people to find the main message quickly. A crowded design can make important information difficult to notice. Colour and images help when they support the message rather than compete with the text.",
      "focus": "Сравни особенности дизайна и их влияние на понимание.",
      "function": "explain",
      "difficulty": {
        "band": 2,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/20-9.wav"
    },
    {
      "source": "Suppose you have to print a flyer for an event but have space for only a few lines. What would you include?",
      "sampleAnswer": "I would include the event name, date, location and one short sentence explaining why people might attend. If more details were available online, I would add a short address or code. I would make the essential information easy to read from a distance.",
      "focus": "Выбери ключевую информацию и объясни её приоритет.",
      "function": "hypothetical",
      "difficulty": {
        "band": 2,
        "wordCount": 22,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/20-10.wav"
    },
    {
      "source": "What might modern designers gain from learning how traditional printing works?",
      "sampleAnswer": "Traditional printing can teach designers to think carefully about spacing, contrast and the limitations of materials. Because changes are less immediate than on a computer, they may plan a layout more deliberately. Those habits can also improve digital design, even when traditional equipment is not used.",
      "focus": "Свяжи особенности старой технологии с современными навыками.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/20-11.wav"
    }
  ],
  [
    {
      "source": "What would you check before deciding to replace a broken household item?",
      "sampleAnswer": "I would check whether the problem is simple to identify and whether replacement parts are available. I would also compare the likely repair cost with the item's value and condition. For anything that might be dangerous, I would ask a qualified person rather than attempt a repair myself.",
      "focus": "Назови факторы решения, учитывая безопасность.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 12,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/21-8.wav"
    },
    {
      "source": "A repair café has more visitors than it can serve in one afternoon. What could the organisers do?",
      "sampleAnswer": "They could ask visitors to describe the problem when registering and estimate which repairs require more time. Simple jobs might be handled separately from complex ones. A booking system and a list of alternative services could prevent people from waiting without knowing whether they will receive help.",
      "focus": "Предложи организационное решение с учётом времени посетителей.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 18,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/21-9.wav"
    },
    {
      "source": "How is learning a repair skill different from paying someone to repair an item?",
      "sampleAnswer": "Learning a skill can save time on similar problems later and help me understand how an object works. Paying a professional may be quicker and safer for a complex repair. I would learn simple maintenance tasks but leave unfamiliar electrical problems to someone qualified.",
      "focus": "Сравни долгосрочную пользу обучения и преимущества специалиста.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/21-10.wav"
    },
    {
      "source": "What can schools do to help students make thoughtful decisions about replacing or repairing things?",
      "sampleAnswer": "Schools could include simple activities that teach students how to identify a problem, compare costs and find reliable repair information. They should also explain which tasks require specialist help. This would encourage students to make informed choices rather than assume that every broken item must be replaced.",
      "focus": "Объясни образовательные меры и их ожидаемый результат.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/21-11.wav"
    }
  ],
  [
    {
      "source": "What makes a place suitable for watching birds or other wildlife?",
      "sampleAnswer": "A suitable place has areas where animals can feed or rest without being disturbed. It also needs a safe location for people to observe quietly. I would look for a marked path or viewing area so I could watch without moving too close to the animals.",
      "focus": "Назови признаки места и учти спокойствие животных.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 11,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/22-8.wav"
    },
    {
      "source": "Tell me about something you learned by observing the same place more than once.",
      "sampleAnswer": "I once walked past a small pond at different times of day. I noticed that some birds appeared in the morning but were rarely there in the afternoon. Repeated visits made me realise that a single observation would not have shown the daily pattern.",
      "focus": "Опиши повторное наблюдение и новое понимание.",
      "function": "experience",
      "difficulty": {
        "band": 1,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/22-9.wav"
    },
    {
      "source": "What are the benefits and limitations of using photographs to record wildlife observations?",
      "sampleAnswer": "Photographs can preserve details that are hard to remember and help identify an animal later. However, a picture may not show what happened before or after it was taken. Notes about the time, location and behaviour can provide context that the image alone cannot capture.",
      "focus": "Назови преимущества и ограничения фотофиксации.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/22-10.wav"
    },
    {
      "source": "How could a visitor centre encourage people to observe wildlife without disturbing it?",
      "sampleAnswer": "It could explain appropriate behaviour before visitors enter the area and provide viewing points at a suitable distance. Short signs could show why quiet movement matters. Staff could also recommend routes that avoid sensitive areas while still giving visitors a good chance to observe animals.",
      "focus": "Предложи меры информирования и организации маршрутов.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/22-11.wav"
    }
  ],
  [
    {
      "source": "What makes you interested in watching a film you have not heard of before?",
      "sampleAnswer": "A brief description of an interesting character or unusual situation can make me curious. I also like recommendations that explain the kind of story without revealing the ending. A short introduction at a festival might help me decide to watch something outside my usual preferences.",
      "focus": "Назови факторы интереса к незнакомому фильму.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/23-8.wav"
    },
    {
      "source": "How does watching a film with an audience differ from watching it at home?",
      "sampleAnswer": "An audience can make humorous or emotional scenes feel more powerful because people react together. At home, I can pause the film and watch without distractions from other viewers. Both experiences can be enjoyable, but a festival audience may also lead to interesting discussions afterwards.",
      "focus": "Сравни впечатления и условия просмотра.",
      "function": "compare",
      "difficulty": {
        "band": 2,
        "wordCount": 14,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/23-9.wav"
    },
    {
      "source": "If you had to introduce a short film to an audience, what would you tell them before it begins?",
      "sampleAnswer": "I would introduce the director and briefly explain the setting or theme. I would avoid revealing an important event in the story. If there were an unusual filming technique, I might invite viewers to notice it, giving them a useful way to engage with the film.",
      "focus": "Опиши вступление, которое помогает зрителю без спойлеров.",
      "function": "hypothetical",
      "difficulty": {
        "band": 2,
        "wordCount": 19,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/23-10.wav"
    },
    {
      "source": "How could a film festival introduce viewers to unfamiliar genres without making its programme less appealing?",
      "sampleAnswer": "It could pair familiar genres with shorter films from less familiar traditions and provide accessible introductions. Audience discussions could explain different storytelling approaches afterwards. A varied programme allows people to choose something they already enjoy while encouraging them to explore a new type of film.",
      "focus": "Предложи способ заинтересовать зрителей новыми жанрами.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 16,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/23-11.wav"
    }
  ],
  [
    {
      "source": "What facilities would you look for when choosing accommodation for a hiking trip?",
      "sampleAnswer": "I would look for a place with somewhere to dry wet clothes, access to drinking water and a kitchen or breakfast service. Clear information about nearby routes would also be useful. These facilities matter because they help hikers prepare for the following day comfortably.",
      "focus": "Назови нужные удобства и объясни их связь с походом.",
      "function": "identify",
      "difficulty": {
        "band": 1,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/24-8.wav"
    },
    {
      "source": "Why is it useful to leave extra time in a plan for a day outdoors?",
      "sampleAnswer": "Walking conditions can change because of weather, unfamiliar paths or unexpected delays. Extra time allows the group to rest, check directions and adapt without feeling rushed. It also makes it easier to turn back if the original plan no longer seems suitable.",
      "focus": "Объясни пользу временного запаса при изменении условий.",
      "function": "explain",
      "difficulty": {
        "band": 2,
        "wordCount": 15,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/24-9.wav"
    },
    {
      "source": "A group of hikers arrives at a hostel after the reception has closed. How could the hostel prepare for situations like this?",
      "sampleAnswer": "The hostel could provide clear late-arrival instructions when people book and ask guests to notify staff about delays. A secure check-in arrangement could allow authorised guests to enter without disturbing others. A contact number for genuine problems would make the procedure easier to follow.",
      "focus": "Предложи заранее организованный способ позднего заселения.",
      "function": "problem",
      "difficulty": {
        "band": 3,
        "wordCount": 22,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/24-10.wav"
    },
    {
      "source": "How can a hiking destination support local businesses while protecting its natural surroundings?",
      "sampleAnswer": "It could encourage visitors to use local accommodation and services while directing them towards routes that can handle more foot traffic. Businesses could share information about responsible behaviour and quieter travel periods. Monitoring the condition of paths would help the community adjust its approach when necessary.",
      "focus": "Объясни баланс экономической пользы и охраны природы.",
      "function": "evaluate",
      "difficulty": {
        "band": 3,
        "wordCount": 13,
        "basis": "editorial_task_demand"
      },
      "audio": "audio/exam-speaking-29/24-11.wav"
    }
  ]
];
