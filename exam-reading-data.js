/* Original fixed-route practice. Cloze answers contain only missing letters. */
const readingPracticeFormsAcademic8 = (() => {
  const output = Array.from({length: 24}, () => []);
  function cloze(form, text) {
    const words = [...text.matchAll(/[A-Za-z]+(?:'[A-Za-z]+)?/g)];
    const start = text.indexOf('.') + 1;
    const candidates = words.filter(word => word.index >= start && word[0].length >= 4);
    if (candidates.length < 10) throw Error('Short cloze passage: ' + text);
    const targets = Array.from({length: 10}, (_, i) => candidates[Math.floor(i * candidates.length / 10)]);
    const source = targets.reduceRight((passage, match, i) => {
      const word = match[0], split = Math.ceil(word.length / 2);
      return passage.slice(0, match.index) + '(' + (i + 1) + ') ' + word.slice(0, split) + '_'.repeat(word.length - split) + passage.slice(match.index + word.length);
    }, text);
    targets.forEach((match, i) => {
      const word = match[0], split = Math.ceil(word.length / 2);
      const left = text.lastIndexOf('.', match.index - 1) + 1;
      const right = text.indexOf('.', match.index);
      output[form].push({type:'Complete the Words', source, ask:'Gap ' + (i + 1) + ' · Type the missing letters of ' + word.slice(0,split) + '_'.repeat(word.length-split) + '.', answer:word.slice(split), why:'Complete word: ' + word + '. In context: ' + text.slice(left, right < 0 ? text.length : right + 1).trim()});
    });
  }
  const clozeTexts = [
`A map necessarily leaves things out. Designers choose details that serve the intended journey. A railway diagram can therefore distort distances while showing connections clearly enough for passengers to change trains with confidence.`,
`Many birds replace worn feathers gradually. During this period the remaining feathers continue to support flight. Growing an entire set at once might leave the bird unable to escape predators or travel between feeding places.`,
`A library catalogue separates titles from physical copies. Several readers may request the same title even when only one copy is available. Keeping these records separate makes it possible to order another copy without describing the book again.`,
`Old photographs can hide useful information at their edges. A shop sign might reveal the location of an otherwise anonymous street. Before cropping an image, archivists therefore keep a complete version that later researchers can inspect.`,
`A drummer can change a rhythm without changing its speed. Moving the emphasis from one beat to another alters what listeners expect next. This simple shift sometimes makes a familiar pattern sound surprisingly unfamiliar.`,
`Seeds do not all travel the same way. Some have thin wings that slow their fall from a tree. Others attach to passing animals and may reach distant ground before their tiny hooks finally come loose.`,
`A potter must allow clay to dry evenly. If the rim loses moisture faster than the base, the two parts shrink at different rates. Covering the rim loosely can reduce this difference and help prevent cracks.`,
`Exhibitions rarely contain everything a museum owns. Curators select objects that together answer a particular question. An ordinary household tool can thus deserve more space than a valuable ornament when the subject is daily work.`,
`Two clocks can agree and still be wrong. Comparing them with each other reveals whether their readings differ, but only an independent reference can show how closely either reading represents the actual time.`,
`A city pavement changes how rain reaches the soil. Water that would otherwise sink into open ground may instead flow rapidly toward a drain. Replacing selected paved areas with planted beds gives some of that water another route.`,
`Names of colours vary across languages. Speakers may use a single familiar term where another community normally chooses between two terms. Researchers therefore distinguish the labels people remember from the differences their eyes can detect.`,
`A theatre rehearsal tests more than the actors' memories. Lighting changes must happen while performers move between marked positions. Repeating a short scene allows the crew to adjust these separate actions until they work together.`,
`Researchers sometimes count bicycles rather than cyclists. A person who crosses a bridge twice will produce two observations. Whether that is a problem depends on whether the study concerns individual travellers or the total use of the bridge.`,
`Some leaves have a waxy surface. Water collects into drops on such leaves instead of spreading into a continuous film. The behaviour of the water depends both on its own properties and on the material it touches.`,
`A translator often faces several reasonable choices. A short expression can carry an attitude that a literal translation would miss. Reading the surrounding exchange helps the translator decide whether a remark is sincere, playful or deliberately rude.`,
`A dome carries weight differently from a flat roof. Its curved shape can direct forces toward the supporting walls. If those walls move outward, the structure may lose the balance that originally made it stable.`,
`Listeners use context when a recording is unclear. A missing word may be easy to reconstruct in a familiar sentence. The same damaged sound is much harder to identify when it appears alone, without clues on either side.`,
`An orchard contains more than fruit trees. Small flowering plants between rows can provide insects with food after the trees finish blooming. Removing every patch of other vegetation may therefore have consequences beyond the appearance of the orchard.`,
`A survey question can affect the answers it receives. Mentioning a recent complaint before asking about satisfaction may influence what people remember. To examine this possibility, researchers can compare groups that receive the questions in different orders.`,
`In a crowded room, soft materials can change what people hear. Curtains and cushions absorb some sound that would otherwise bounce off hard surfaces. They may make conversation clearer even when the speakers use exactly the same volume.`,
`Handwritten recipes often overlook steps familiar to the writer. Directions such as mix until ready assume that the cook recognizes a particular texture. Recording a demonstration can preserve details that never appear on the written page.`,
`A garden path can reveal visitor preferences. If many people repeatedly cross a corner of grass, their footsteps leave a visible line. Planners sometimes study these informal routes before deciding where a permanent path should go.`,
`A large collection of measurements may contain one unusual value. Simply deleting it could remove evidence of a real event. A careful investigator first checks the instrument, the original record and the circumstances of the measurement.`,
`A book cover is partly a practical device. It protects pages during handling and storage, yet it also communicates an expectation about the contents. A new edition may change the cover while preserving every word of the original text.`,
`Cooking changes the texture of many vegetables. Heat can soften the structures that help fresh plant tissue stay firm. Pieces cut to similar sizes tend to cook more evenly because heat travels a comparable distance through each piece.`,
`A river boundary may move over time. Maps drawn decades apart can show a channel in noticeably different positions. This difference does not necessarily indicate poor surveying, since flowing water can gradually reshape the banks themselves.`,
`Learning a melody involves remembering relationships between notes. A singer can begin higher than the original recording and still produce a recognizable tune. What remains similar is the sequence of movements between neighbouring pitches.`,
`Repair workers benefit from knowing how an object was assembled. Hidden clips may break if a cover is pulled in the wrong direction. A diagram showing the order of removal can prevent damage that would make a small repair more expensive.`,
`A walk through a neighbourhood provides a selective impression. Shops hidden behind other buildings may escape notice entirely. Interviewing residents can reveal gathering places that would never appear in an account based only on visible signs.`,
`A scientific drawing can show features that a photograph obscures. The illustrator can omit distracting shadows and emphasize important boundaries. Readers still need a scale, since a precise outline alone gives no reliable indication of actual size.`,
`Some tools are useful because they constrain movement. A simple guide keeps a saw moving along a chosen line. By reducing the number of movements a worker must control, the guide can improve precision without increasing physical effort.`,
`A ticket queue does more than arrange people in order. Its visible progress tells newcomers how long they may have to wait. A numbered system can free people to sit down, provided they can still hear or see their number being called.`,
`Two languages may borrow the same word independently. The shared spelling does not prove that one community borrowed directly from the other. Historical records can sometimes identify a third language through which both communities encountered the expression.`,
`The position of a shadow changes through the day. Measuring a tree from its shadow requires a comparison made at the same time. A reference stick measured hours earlier would form a different angle with the incoming sunlight.`,
`A printed pattern must survive being folded into a box. Words near an edge may disappear around a corner when the flat sheet is assembled. Designers test inexpensive paper models before committing to a large production run.`,
`Small ponds can differ even when they lie close together. A nearby tree may shade one pond while leaving another exposed to sunlight. Comparing their temperatures without recording the shade would make the results harder to explain.`,
`An editor checks how a reader moves through a paragraph. If a pronoun could refer to either of two people, adding a name may prevent confusion. The longer wording can therefore make the passage quicker to understand.`,
`At a busy crossing, a sound signal can provide information. The sound must be distinguishable from traffic without overwhelming nearby residents. Testing it at several times of day helps designers account for changes in background noise.`,
`A fossil footprint records a brief interaction with a surface. Its shape depends partly on the animal and partly on the softness of the ground. Comparing several prints can reveal features that a single mark would leave uncertain.`,
`A folding chair must be stable in two different situations. It needs to support a seated person, but it must also stay closed during transport. A design that solves only the first problem may be awkward for staff setting up a large event.`,
`Fruit sellers often group products by appearance. Researchers studying waste might instead group the same fruit by how long it remains edible. The two classifications can lead to different conclusions about which pieces should be used first.`,
`A newspaper archive preserves both reports and decisions about reporting. An event absent from its pages might still have taken place. Historians compare several sources before treating silence in one publication as evidence that nothing happened.`,
`A simple pulley changes the direction of a pull. A worker can pull down on a rope to raise an object above the ground. Changing the direction can be helpful even when the required pulling force does not become smaller.`,
`A public bench serves different purposes throughout the day. Morning travellers may pause briefly while waiting for transport, whereas afternoon visitors may remain much longer. Counting occupied seats once would hide these differences in use.`,
`Some stories are told through letters between characters. Each writer knows only part of what has happened. Readers must compare accounts and notice contradictions before they can reconstruct events that no single character describes completely.`,
`A list of popular songs depends on how popularity is measured. Counting purchases favours a different kind of activity from counting repeated plays. Changing the measure can alter the ranking even when listeners have not changed their tastes.`,
`A blanket slows the transfer of heat. Wrapping an object does not create warmth inside it, although the object may remain warmer than an uncovered one. The final temperature also depends on the surroundings and the length of observation.`,
`A public notice has to work for someone in a hurry. Placing the deadline near the beginning allows a reader to act before examining every detail. Important instructions buried in a long introduction may be overlooked entirely.`,
`River stones become smoother as they move. Repeated contact with other pieces can gradually wear away sharp edges. The final shape reflects many encounters, so it cannot reveal the exact distance that a particular stone has travelled.`,
`A village bell once carried information over a wide area. Distinct patterns could announce different events without the need for spoken words. The system depended on a shared understanding that a visitor might lack even while hearing every sound clearly.`,
`A film scene may be recorded out of order. A glass that was nearly empty in one shot must look similar in the next. Someone tracking these details helps separate recordings appear to belong to one continuous event.`,
`An index allows several routes to the same page. A passage about repairing a wooden boat might appear under both boats and woodwork. Multiple entries help readers whose first choice of search term differs from the author's own wording.`,
`A sample collected at a doorway represents people who use that entrance. It may miss workers who arrive through another door or work entirely from home. A larger count at the same doorway cannot by itself solve this problem.`,
`A spinning object may look still in a recorded video. The camera captures separate moments, and its timing can repeatedly show nearly the same position. Changing the recording rate can reveal motion that the first recording appeared to hide.`,
`A building model can serve several audiences. Engineers may need to inspect its supports, while visitors may care more about entrances and routes. A removable outer wall allows one model to show details that would otherwise remain hidden.`,
`People notice an unfamiliar smell when they enter a room. After a while they may become less aware of it even though its source remains present. Asking a newcomer provides a different observation from asking someone who has stayed all afternoon.`,
`A weaving pattern links individual threads into a surface. Changing which threads pass above their neighbours alters the pattern without changing the colours available. Small samples allow a weaver to test the result before beginning a larger piece.`,
`A useful museum label anticipates a visitor's question. Naming every material in an object may matter less than explaining why an unusual handle is bent. Observing visitors can show which features repeatedly attract attention but remain unexplained.`,
`A photograph of a landscape fixes a particular viewpoint. Two photographers can record the same field while showing very different proportions of sky and ground. Comparing the images requires attention to framing as well as to the landscape itself.`,
`A password reminder can create an unintended clue. A question whose answer is printed on a public profile gives little protection. Designers must consider what another person could learn, rather than only what the account owner can remember.`,
`A biographer chooses where a story begins. Starting with a person's childhood creates different expectations from opening with a late achievement. Both accounts might use the same evidence while directing attention toward different relationships between events.`,
`An envelope protects a letter during travel. Its marks can also become evidence about the journey itself. A historian examining only the message inside would miss dates, addresses and possible traces of earlier delivery systems.`,
`A glass of cold water may collect drops on its outside. The moisture comes from the surrounding air rather than through the glass. A nearby surface at room temperature offers a useful comparison when explaining where the drops appear.`,
`A play can suggest a crowded street with very few objects. A sign, a changing sound and the actors' movements may be enough for the audience to imagine a larger space. These cues work together because their details point toward the same setting.`,
`A scale drawing can be checked with one known length. Once the relation between drawing and object is established, other lengths can be estimated. This method fails if the image has been stretched differently in its two directions.`,
`A deck of picture cards can test recognition. Someone who selects a familiar image may still struggle to name the object without a hint. Recognition and independent recall place different demands on the learner, so teachers often test both.`,
`A town square may feel empty despite a high daily visitor count. If everyone crosses quickly, few people will be present at any one moment. Recording how long visitors remain can explain the difference between traffic and occupancy.`,
`A pot lid affects the water beneath it. Some water leaves the liquid as vapour and then collects on the cooler lid. Drops may fall back into the pot, returning part of the water that would otherwise escape into the room.`,
`A recipe translated between measuring systems may require rounding. A tiny difference in a single portion can grow when the recipe is multiplied for a large kitchen. Testing the larger batch checks whether the practical result is still acceptable.`,
`An interview transcript preserves words but can lose other information. A long pause before a reply may matter when interpreting the exchange. Researchers sometimes record pauses and laughter separately so that readers can distinguish these features from the spoken words.`,
`A staircase can guide movement without using signs. The width of its landing or the direction of its turn may make one exit easier to notice. Watching first-time visitors can reveal whether the intended route is actually clear.`,
`An artist working with transparent layers must plan their order. Earlier colours remain partly visible through later ones, so covering a mistake can change nearby tones. Trying combinations on a separate sheet helps predict the final effect.`
  ];
  const clozeExtensions = [
    'The outcome is easier to explain when the surrounding conditions are recorded as well. A comparison with another case can reveal whether the same factor is responsible or whether a different influence is involved.',
    'This distinction is useful beyond the example itself. Similar situations may look alike at first, yet small differences in timing, location, or available resources can lead to noticeably different results.',
    'Specialists therefore avoid drawing a broad conclusion from a single observation. They collect examples under different conditions and check whether the same relationship continues to appear.',
    'A practical decision often depends on recognising these limits. The method may be effective in one situation, but another setting can require a different approach or additional information.',
    'The wider context can change how the result should be interpreted. When several influences operate at once, separating them helps explain which part of the process has the greatest effect.',
    'Repeated observations are especially valuable when the process changes over time. They allow researchers to distinguish a lasting pattern from a temporary effect caused by unusual conditions.',
    'For this reason, a useful explanation includes both the main observation and the conditions in which it occurred. Leaving out the setting can make a limited result seem universal.',
    'The example also illustrates why careful records matter. When the original conditions are preserved, later investigators can compare results and decide whether an alternative explanation is more convincing.',
    'Although the process may appear straightforward, its outcome is influenced by more than one variable. A careful comparison helps identify which factors are central and which are secondary.',
    'These considerations are important when the same method is applied elsewhere. What works under one set of conditions may need to be adjusted when the purpose or environment changes.',
    'The observation is therefore best treated as evidence about a particular situation, not as a rule that applies without exception. Further examples are needed before the pattern can be generalised.',
    'By considering the process as a whole, researchers can avoid confusing a visible result with its underlying cause. This approach produces explanations that are more useful in new situations.'
  ];
  clozeTexts.forEach((text, i) => cloze(Math.floor(i / 3), text + ' ' + clozeExtensions[i % clozeExtensions.length] + ' This wider context helps readers understand why the process may differ when conditions change. Careful comparisons make it easier to separate the main cause from other influences.'));
  const academicExpansionSets = [
    [
      'The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change.',
      'For this reason, researchers compare locations rather than assuming that one observation describes an entire region.',
      'The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss.',
      'A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions.',
      'These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere.'
    ],
    [
      'The process depends on what a learner already knows, because new information is easier to organise when it has a meaningful connection.',
      'Researchers therefore distinguish between recognising something when it is presented and recalling it without an immediate prompt.',
      'Repeated observations can show whether the benefit lasts beyond the first attempt or disappears after a short period.',
      'The timing of practice also matters, since immediate repetition and delayed retrieval place different demands on memory.',
      'Together, these findings suggest that effective learning involves both the quality of information and the conditions under which it is used.'
    ],
    [
      'The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first.',
      'A small change in shape or material can alter the way forces, heat, or movement are distributed through the system.',
      'Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale.',
      'The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use.',
      'For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation.'
    ],
    [
      'People do not respond to an arrangement in exactly the same way, so patterns must be interpreted with attention to individual circumstances.',
      'Researchers often compare several groups to determine whether the result reflects a general tendency or a local situation.',
      'The information available to participants can influence their choices, even when the formal rules remain unchanged.',
      'Observations made at one moment may overlook changes that occur as people become familiar with a new system.',
      'This is why a useful explanation considers both the stated rules and the way people actually behave.'
    ],
    [
      'Meaning is shaped not only by individual words but also by the situation in which speakers choose and interpret them.',
      'A phrase that appears clear in isolation may carry a different implication when it is placed in a longer exchange.',
      'Comparing several examples helps distinguish a stable pattern from a choice that depends on a particular speaker or audience.',
      'Researchers also consider what the listener already knows, since shared knowledge can make an incomplete message understandable.',
      'These details show why communication is best studied in context rather than as a list of separate expressions.'
    ],
    [
      'The final impression depends on how individual elements work together, rather than on the presence of any single feature.',
      'A change that seems minor to the creator may influence how an audience understands the whole work.',
      'Comparing versions can reveal which features are essential and which can change without altering the central effect.',
      'The setting in which an object is displayed or performed may also influence the way people respond to it.',
      'This makes careful observation important, because interpretation involves both the material itself and the context around it.'
    ],
    [
      'A surviving record reflects the choices made when it was created, stored, and later selected for preservation.',
      'Historians therefore compare several kinds of evidence instead of treating one document as a complete account.',
      'Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective.',
      'The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred.',
      'By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities.'
    ],
    [
      'A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it.',
      'Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method.',
      'Repeating the observation can reveal whether the same pattern appears under comparable conditions.',
      'The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty.',
      'Careful methods do not remove every doubt, but they make the conclusions easier to test and revise.'
    ]
  ];
  const academicIntros = [
    'The topic of {title} illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process.',
    'The study of {title} helps explain how information is acquired, stored, or interpreted. Researchers look beyond immediate performance to understand what happens across repeated experiences.',
    'The subject of {title} shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates.',
    'Research into {title} often focuses on the relationship between individual decisions and the wider setting. Patterns become clearer when several groups or situations are compared.',
    'The study of {title} demonstrates that meaning depends on more than isolated words or signals. Context, shared knowledge, and the expectations of an audience all influence interpretation.',
    'The topic of {title} can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged.',
    'The subject of {title} offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record.',
    'The study of {title} depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed.'
  ];
  const academicConclusions = [
    'Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome.',
    'The evidence therefore supports a broader view in which understanding, timing, and repeated use all contribute to the final result.',
    'Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another.',
    'The examples demonstrate that general conclusions are strongest when they account for differences between people and circumstances.',
    'A contextual approach makes it easier to distinguish what a message says from what a listener or reader understands.',
    'The overall effect emerges from the relationship among the parts, not from any single detail considered on its own.',
    'This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear.',
    'Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work.'
  ];
  let academicPassageIndex = 0;
  const wordCount = text => (String(text).match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []).length;
  function academicDomain(title) {
    const value = title.toLowerCase();
    if (/tree|river|bird|seed|leaf|orchard|pond|fossil|bee|water|soil|climate|garden|coral|animal|plant/.test(value)) return 0;
    if (/memory|retrieval|learning|language|word|translation|melody|interview|story|song|reading|recall/.test(value)) return /language|word|translation|melody|story|song|interview/.test(value) ? 4 : 1;
    if (/map|clock|dome|pulley|tool|chair|camera|scale|building|design|bridge|pavement|machine|sensor|roof/.test(value)) return 2;
    if (/survey|neighbour|city|bench|queue|volunteer|library|community|market|campus|transport|visitor|group/.test(value)) return 3;
    if (/theatre|film|photograph|art|weav|recipe|museum|drawing|music|colour|color|pattern|painting/.test(value)) return 5;
    if (/archive|histor|newspaper|biograph|letter|record|fossil|document/.test(value)) return 6;
    return 7;
  }
  function buildAcademicPassage(title, rows) {
    const index = academicPassageIndex++, domain = academicDomain(title), shift = index % 5;
    const intro = academicIntros[domain].replace('{title}', title.toLowerCase());
    const body = rows.map((row, i) => row[0] + ' ' + academicExpansionSets[domain][(i + shift) % 5]).join(' ');
    let passage = intro + ' ' + body + ' ' + academicConclusions[domain] + ' The surrounding context influences how each factor should be interpreted.';
    const padding = [
      'This distinction becomes especially important when evidence is collected in more than one setting.',
      'The same principle can be tested by comparing examples that differ in only one relevant condition.',
      'Such comparisons help readers understand both the main idea and the limits of the explanation.'
    ];
    let pad = 0;
    while (wordCount(passage) < 185) passage += ' ' + padding[(index + pad++) % padding.length];
    return passage;
  }
  const academicVocabularyQuestions = [
    {word:'context',answer:'The circumstances surrounding an event or process.',wrong:['A result measured at the end of a process.','A tool used to record information.','A prediction about what may happen.']},
    {word:'factor',answer:'A condition or element that contributes to a result.',wrong:['A final conclusion without supporting evidence.','A tool used to record information.','A change that occurs by accident.']},
    {word:'influences',answer:'Affects or helps to shape something.',wrong:['Measures something with exact numbers.','Removes an element from a system.','Describes something without changing it.']},
    {word:'interpreted',answer:'Understood or explained.',wrong:['Measured with an instrument.','Repeated without any change.','Removed from a written record.']}
  ];
  const reviewedAcademicCards = {
  "Urban trees": {
    "source": "Trees can reduce heat in cities in two main ways. Their crowns intercept sunlight before it reaches roads, pavements and buildings, while water released by leaves can evaporate and draw heat from the surrounding air. The importance of these mechanisms varies from one street to another. A narrow street between tall buildings may already receive little direct sunlight, so additional shade may have a smaller effect there than in an exposed square.\n\nResearchers who compare streets with similar building layouts can more easily separate the influence of trees from shade provided by buildings. They also need to consider the age of the trees. Newly planted trees generally have smaller crowns than mature specimens, so a planting programme may take years to deliver its full shading benefit.\n\nWater availability presents another limitation. During drought, trees may release less water through their leaves, reducing cooling from evaporation even when their crowns still provide shade. A policy that counts the number of newly planted trees therefore gives only a partial picture of future cooling. It is also important to consider the locations of those trees, their expected growth, and their access to water. These considerations can help cities decide where planting is likely to make the greatest difference.",
    "questions": [
      [
        "How does evaporation from leaves affect the air nearby?",
        "It removes heat from the air.",
        "It blocks sunlight before it reaches buildings.",
        "It stores heat in the pavement.",
        "It increases the amount of shade cast by buildings.",
        "The first paragraph says that evaporation draws heat from the surrounding air."
      ],
      [
        "In the passage, the word \"intercept\" is closest in meaning to...",
        "Stop or catch before reaching a destination.",
        "Reflect in several directions.",
        "Measure at regular intervals.",
        "Release gradually.",
        "The crowns intercept sunlight before it reaches surfaces; they stop part of it from reaching those surfaces."
      ],
      [
        "What can be inferred about planting trees in a square with little existing shade?",
        "New trees may eventually provide a greater shading benefit there than on an already shaded street.",
        "New trees will immediately provide the same shade as mature trees.",
        "The square will need no other cooling measures.",
        "Trees in the square will always evaporate more water.",
        "The passage contrasts exposed squares with streets already shaded by buildings and notes that tree crowns grow over time."
      ],
      [
        "Why does the author mention drought?",
        "To show that the evaporative cooling benefit depends on water availability.",
        "To argue that trees cannot survive in cities.",
        "To explain how tall buildings provide shade.",
        "To show why young trees grow faster than mature ones.",
        "Drought may reduce water release from leaves while shade remains, demonstrating that one cooling mechanism depends on water."
      ],
      [
        "Which statement best summarizes the passage?",
        "The cooling benefits of urban trees depend on shade, evaporation, tree growth and local conditions.",
        "Planting as many trees as possible immediately eliminates urban heat.",
        "Building layout is the only meaningful factor in city temperatures.",
        "Mature trees cool urban areas exclusively through evaporation.",
        "The passage explains both cooling mechanisms and how street layout, tree age and water availability affect them."
      ]
    ]
  },
  "Glacier records": {
    "source": "Glaciers can preserve information about the environments in which their ice formed. In regions where snowfall accumulates year after year, older snow becomes compressed beneath newer layers and gradually turns into ice. Researchers collect cylinders of ice, known as ice cores, to examine this preserved material. The physical and chemical characteristics of different layers can offer clues about past conditions.\n\nOne particularly valuable source of information is air trapped within the ice. Tiny bubbles retain samples of earlier atmospheres, allowing scientists to investigate changes in the composition of the air. Dust and chemical traces can provide a different kind of evidence. For instance, particles deposited after a volcanic eruption may help researchers identify a period of volcanic activity. These indicators need not tell exactly the same story, because they represent different aspects of past environments.\n\nInterpreting a core requires care. Near the bottom of a glacier, movement and pressure may deform the layers, making their original arrangement harder to reconstruct. An unusually high concentration of a substance does not automatically reveal the cause of the change. Scientists compare several indicators and consider the condition of the ice before proposing an explanation. In this way, a glacier can provide a rich record of past environments without preserving every event in an equally clear form.",
    "questions": [
      [
        "How does accumulated snow gradually become ice in a glacier?",
        "Pressure from newer layers compresses the older snow.",
        "Volcanic particles dissolve the snow.",
        "Air bubbles prevent the snow from melting.",
        "Glacier movement removes the newer layers.",
        "The opening paragraph describes older snow becoming compressed beneath newer layers."
      ],
      [
        "In the passage, the word \"deform\" is closest in meaning to...",
        "Change the shape or arrangement of.",
        "Make easier to identify.",
        "Measure the chemical content of.",
        "Protect from movement.",
        "Deformation makes the original arrangement of layers harder to reconstruct."
      ],
      [
        "What can be inferred about interpreting an unusually dusty layer?",
        "Researchers should consider other indicators before deciding what caused it.",
        "It must represent a volcanic eruption.",
        "It cannot contain trapped atmospheric air.",
        "It is always younger than the ice above it.",
        "The final paragraph warns that an unusual concentration does not establish its cause and recommends comparing indicators."
      ],
      [
        "Why does the author mention air bubbles and volcanic particles?",
        "To illustrate different kinds of evidence preserved in ice.",
        "To explain how pressure turns snow into ice.",
        "To argue that atmospheric changes cause every eruption.",
        "To describe instruments for measuring glacier thickness.",
        "The second paragraph distinguishes atmospheric samples from particles that may indicate volcanic activity."
      ],
      [
        "Which statement best summarizes the passage?",
        "Glacier ice preserves several kinds of past environmental evidence, but interpreting that evidence requires careful comparison.",
        "Ice cores provide perfectly complete records of all past events.",
        "Scientists can identify every ancient eruption from air bubbles alone.",
        "Glacier layers are useful only when no pressure has affected them.",
        "The passage explains how ice records form, what they contain, and why their interpretation has limitations."
      ]
    ]
  },
  "Cloud formation": {
    "source": "Clouds form when water vapour in the atmosphere changes into tiny liquid droplets or ice crystals. Although invisible water vapour may be present in warm air, visible clouds usually appear only after the air has cooled sufficiently. A common way for this cooling to occur is through upward movement. As air rises into regions of lower atmospheric pressure, it expands, and its temperature generally decreases.\n\nCooling can bring moist air to saturation, a condition in which the air cannot maintain all its water in the form of vapour. Water then begins to condense. Small airborne particles, such as dust or sea salt, provide surfaces on which droplets can form. Without such surfaces, droplet formation is more difficult under ordinary atmospheric conditions. The presence of water vapour alone is therefore not a complete explanation for cloud development.\n\nCloud formation does not necessarily lead to rainfall. Newly formed droplets are very small and fall slowly, so air movements can keep them suspended for long periods. Precipitation becomes possible when droplets or ice particles grow large enough to fall through the air more effectively. Some clouds disappear before their particles reach this size. Understanding the distinction between condensation and precipitation helps explain why a cloudy sky does not always produce rain at ground level.",
    "questions": [
      [
        "Why does rising air often cool?",
        "It expands under lower pressure.",
        "Water droplets immediately fall out of it.",
        "Dust particles absorb all its heat.",
        "It mixes exclusively with warmer air.",
        "The first paragraph connects lower pressure, expansion and a decrease in temperature."
      ],
      [
        "In the passage, the word \"suspended\" is closest in meaning to...",
        "Held or remaining in the air.",
        "Frozen into solid particles.",
        "Falling rapidly to the ground.",
        "Separated into chemical elements.",
        "The third paragraph describes tiny droplets remaining in the air because they fall slowly."
      ],
      [
        "What can be inferred about a cloud whose droplets remain very small?",
        "It may disappear without producing rain at ground level.",
        "It must produce heavier rain than a cloud with large droplets.",
        "It cannot contain water vapour.",
        "It must be formed by warm air descending.",
        "The passage explains that precipitation requires sufficient particle growth and that some clouds disappear before that happens."
      ],
      [
        "Why does the author mention dust and sea salt?",
        "To provide examples of particles that support droplet formation.",
        "To identify the main source of atmospheric heat.",
        "To explain why all clouds contain ice.",
        "To show that rainfall always removes airborne particles.",
        "The second paragraph uses these examples to explain how airborne surfaces assist condensation."
      ],
      [
        "Which statement best summarizes the passage?",
        "Cooling and condensation can create clouds, while precipitation requires further growth of their particles.",
        "Clouds form solely because the air contains dust.",
        "Rising air always produces rain immediately.",
        "Clouds form when falling air becomes warmer and drier.",
        "The passage distinguishes the conditions for cloud formation from those needed for precipitation."
      ]
    ]
  }
};
  Object.assign(reviewedAcademicCards, {
  "Memory and retrieval": {
    "source": "A student can recognise every sentence on a page yet struggle to explain the same information with the book closed. Recognition supplies cues that are absent during independent recall. This distinction helps explain why rereading, although useful for initial understanding, can create an exaggerated impression of readiness for an examination.\n\nRetrieval practice changes what the learner does. Instead of looking at an answer again, the student tries to produce it from memory. The attempt can reveal gaps that familiar-looking notes conceal. Checking the answer afterwards is important because an incorrect response, if repeatedly practised without correction, may become easier to reproduce.\n\nTiming also matters. Answering the same question immediately after reading it may require little effort because its wording is still readily available. Returning to it on a later day creates an opportunity to recover information after some forgetting. The interval should nevertheless leave a reasonable chance of success; repeatedly failing to retrieve an unfamiliar concept is not the same as practising knowledge that has been understood.\n\nThese observations suggest a practical sequence: establish the meaning of new material, attempt to recall it without the original cues, and use feedback to correct the result. Retrieval complements comprehension rather than replacing it.",
    "questions": [
      [
        "What can rereading make a student overestimate?",
        "The ability to recall information without the text.",
        "The number of unfamiliar words in the text.",
        "The time needed to recognise printed sentences.",
        "The usefulness of receiving corrective feedback.",
        "Familiar sentences provide cues, so recognising them can create confidence that is not matched by independent recall."
      ],
      [
        "In the passage, the word \"conceal\" is closest in meaning to...",
        "Hide.",
        "Measure.",
        "Correct.",
        "Create.",
        "Familiar-looking notes conceal gaps by making the learner less aware of what cannot yet be recalled."
      ],
      [
        "What can be inferred about an unsuccessful retrieval attempt?",
        "It can be useful if the learner uses feedback to address the gap.",
        "It proves that the material should never be studied again.",
        "It has the same effect as correctly recalling an understood idea.",
        "It shows that all earlier comprehension was absent.",
        "The passage says retrieval reveals gaps and recommends checking answers. Failure can therefore guide correction, without itself demonstrating successful learning."
      ],
      [
        "Why does the author mention information remaining readily available immediately after reading?",
        "To explain why an immediate answer may demand less retrieval effort.",
        "To recommend eliminating all immediate practice.",
        "To argue that forgetting prevents later learning.",
        "To show that wording is more important than meaning.",
        "The comparison introduces the reason for returning later, when the answer is less accessible and recall requires more effort."
      ],
      [
        "Which statement best summarizes the passage?",
        "Recall attempts, feedback and appropriate spacing can supplement initial comprehension.",
        "Recognition and independent recall are interchangeable measures of understanding.",
        "Successful study depends on recalling concepts before understanding them.",
        "Longer delays always produce better learning regardless of success.",
        "The three paragraphs distinguish recognition from recall, explain corrective feedback and qualify the value of spacing."
      ]
    ]
  },
  "River sediment": {
    "source": "A river carries more than water. Its moving current transports particles ranging from sand to much finer material. When the river enters a lake, water can spread across a broader area and the current often slows. Particles that were carried by faster water may then settle onto the bottom.\n\nNot all particles settle at the same rate. Under similar conditions, sand generally falls out of suspension sooner than fine particles. Deposits close to the river mouth may consequently differ from those farther into the lake. A sample taken at one location therefore cannot automatically represent all the material delivered by the river.\n\nContinued deposition can build a delta, but delivery alone does not determine whether a delta grows. Waves may move recently deposited particles along the shore. Currents can also carry material away from the river mouth. If this removal exceeds the supply of new sediment over an extended period, parts of the delta can retreat even while the river continues to deliver particles.\n\nA delta is thus better understood as the outcome of competing movements than as a permanent pile of river-borne material. Researchers assessing its development need to consider both the incoming supply and the processes that redistribute or remove it.",
    "questions": [
      [
        "Why may particles settle when a river enters a lake?",
        "The current can slow as water spreads.",
        "The lake immediately dissolves all fine particles.",
        "The particles gain the ability to float.",
        "The river stops supplying material.",
        "Slower water may no longer keep the transported particles suspended."
      ],
      [
        "In the passage, \"redistribute\" is closest in meaning to...",
        "Move to different locations.",
        "Convert into water.",
        "Determine the original age of.",
        "Prevent from reaching any shoreline.",
        "Waves and currents move deposited material elsewhere, changing its distribution."
      ],
      [
        "What can be inferred if a river keeps delivering sediment while its delta retreats?",
        "Processes removing sediment may outweigh the incoming supply.",
        "The river must have stopped flowing into the lake.",
        "Every incoming particle must be dissolved immediately.",
        "The delta must contain only sand.",
        "The passage explicitly compares supply and removal; retreat can occur despite continued delivery when removal is greater."
      ],
      [
        "Why does the author mention samples collected at different locations?",
        "To show that one deposit may not represent the river's entire sediment load.",
        "To establish that sand is absent near river mouths.",
        "To argue that samples cannot provide any useful evidence.",
        "To demonstrate that particles always settle at identical rates.",
        "Different settling rates produce spatially different deposits, which limits inference from a single sample."
      ],
      [
        "Which statement best summarizes the passage?",
        "Delta development reflects sediment delivery, selective settling and subsequent removal or movement.",
        "A delta grows whenever a river delivers any amount of sand.",
        "All lake deposits accurately represent the same river material.",
        "Waves create sediment while rivers only remove it.",
        "The passage follows transport and deposition, then explains why removal and redistribution also determine growth."
      ]
    ]
  },
  "Borrowed words": {
    "source": "When a community adopts a word from another language, it does not necessarily adopt all the word's existing meanings. A term encountered in connection with one imported product may become the usual name for that product, even if speakers of the source language use it more broadly. Borrowing therefore involves interpretation as well as imitation.\n\nTrade offers one setting for this process. Merchants and customers may repeatedly hear a term while discussing a particular kind of cloth or food. The circumstances of those encounters help establish what local speakers think the term refers to. The same expression introduced elsewhere through a different activity may develop a different local meaning.\n\nPronunciation can change too. Speakers may substitute familiar sounds for unfamiliar ones or adjust the word's shape to patterns common in their own language. Such changes do not necessarily indicate that speakers misunderstood the object being named. The sound pattern and the range of meanings can develop partly independently.\n\nOver generations, repeated use can make an initially novel expression seem ordinary. A later speaker may know its local meaning without knowing where it originated. To explain the present form and meaning of a borrowed word, researchers therefore examine both its linguistic origins and the situations in which receiving communities used it.",
    "questions": [
      [
        "How can a borrowed word acquire a narrower meaning?",
        "It may become associated with one product from its original range of meanings.",
        "It must retain every meaning of the source word.",
        "It loses all connection with community activities.",
        "It can be used only by people fluent in both languages.",
        "Repeated encounters with one product can lead the receiving community to associate the term specifically with that product."
      ],
      [
        "In the passage, \"novel\" is closest in meaning to...",
        "New and unfamiliar.",
        "Written as fiction.",
        "Difficult to pronounce.",
        "Already forgotten.",
        "The contrast is between an initially unfamiliar expression and one that later becomes ordinary."
      ],
      [
        "What can be inferred about two communities borrowing the same expression?",
        "Their different circumstances may lead them to use it with different meanings.",
        "Both communities must borrow it during the same trade encounter.",
        "Their pronunciations must remain identical to the source language.",
        "One community's usage must prevent the other from adopting the word.",
        "The passage links local meaning to the activities through which each community encounters the expression."
      ],
      [
        "Why does the author mention substituting familiar sounds?",
        "To distinguish adaptation of pronunciation from misunderstanding what a word names.",
        "To show that adopted words cannot refer to imported products.",
        "To establish that all meaning changes originate in pronunciation.",
        "To argue that sound patterns never change after borrowing.",
        "The next sentence rejects the assumption that a changed sound necessarily reflects misunderstanding of the referent."
      ],
      [
        "Which statement best summarizes the passage?",
        "Borrowed words develop through local contexts of use as well as adaptation of language forms.",
        "Borrowing copies a source word's form and complete meaning without change.",
        "Trade prevents adopted expressions from becoming ordinary vocabulary.",
        "Knowing a word's origin is required to use its local meaning.",
        "The passage describes contextual narrowing, pronunciation changes and conventionalisation through repeated use."
      ]
    ]
  }
});
  Object.assign(reviewedAcademicCards, {
  "Passive cooling": {
    "source": "Keeping a building comfortable in summer does not always begin with removing heat from its rooms. Some designs first reduce the amount of heat that enters. Exterior shutters, for example, can intercept sunlight before it reaches windows and indoor surfaces. Their usefulness depends partly on when and where sunlight strikes the building.\n\nAnother approach takes advantage of differences between daytime and night-time temperatures. Walls and other substantial materials can absorb heat during the day. If outdoor air becomes cooler after sunset, ventilation can help carry some of that stored heat away. The building then begins the next day with less accumulated warmth. When nights remain hot, this opportunity is much smaller.\n\nInsulation serves a different function: it slows heat transfer. It can reduce incoming heat when the exterior is warmer, but it does not itself remove heat generated inside. A design that limits heat entry may therefore still need a way to release internal gains.\n\nThese measures also interact with the surroundings. Opening windows may introduce traffic noise or polluted air, making an otherwise promising ventilation strategy impractical. Designers consequently need to assess climate, orientation and local conditions together. A successful strategy in a place with cool, quiet nights cannot simply be transferred unchanged to every urban site.",
    "questions": [
      [
        "What is the immediate function of exterior shutters described in the passage?",
        "To prevent some sunlight from heating indoor surfaces.",
        "To extract stored heat directly from walls at night.",
        "To cool outdoor air before it enters through a window.",
        "To remove heat produced by indoor equipment.",
        "The first paragraph explains that shutters intercept sunlight before it reaches windows and surfaces."
      ],
      [
        "In the passage, the word \"accumulated\" is closest in meaning to...",
        "Built up over time.",
        "Distributed evenly.",
        "Generated outdoors.",
        "Removed completely.",
        "Accumulated warmth is heat retained from earlier periods, rather than heat that has already been removed."
      ],
      [
        "What can be inferred about insulation in a room with substantial internal heat gains?",
        "Slowing incoming heat alone may not keep the room comfortable.",
        "Insulation must actively lower the temperature of outdoor air.",
        "Internal heat production stops when the walls are insulated.",
        "Insulation works only when windows remain open.",
        "The third paragraph distinguishes reducing heat transfer from releasing heat produced indoors."
      ],
      [
        "Why does the author mention traffic noise and polluted air?",
        "To explain why a thermally useful measure may be unsuitable at a particular site.",
        "To claim that closed windows always make buildings hotter.",
        "To show that shutters remove all outdoor pollutants.",
        "To establish that urban nights are always warmer than days.",
        "The examples add practical constraints to the discussion of cooling potential."
      ],
      [
        "Which statement best summarizes the passage?",
        "Passive cooling combines measures whose effectiveness depends on both heat flows and local conditions.",
        "Exterior shutters alone provide the same cooling benefit in every climate.",
        "Insulation and night ventilation remove stored heat through identical processes.",
        "Noise is the main determinant of temperature inside all buildings.",
        "The passage differentiates shading, night ventilation and insulation before considering site-specific limits."
      ]
    ]
  },
  "Citizen science": {
    "source": "Volunteer observers can contribute records from places that a small professional research team could rarely visit. A bird-monitoring project, for instance, may receive reports from hundreds of neighbourhoods within a single morning. This coverage makes citizen science valuable, but the resulting map shows where people reported birds, not simply where birds existed.\n\nAccess influences that distinction. Observers may repeatedly visit familiar parks near roads while leaving remote areas poorly surveyed. A location with few reports might therefore have few birds, few observers, or both. The total number of records alone cannot resolve these possibilities.\n\nDetection introduces another complication. A conspicuous bird may attract attention more readily than a small, quiet species in dense vegetation. Search duration matters too: a person watching for an hour has more opportunities to notice birds than someone passing through briefly. Recording how and how long people searched helps researchers interpret differences between lists.\n\nThese limitations do not make volunteer observations useless. Instead, they shape the questions that can responsibly be asked of them. Researchers can compare records collected under similar conditions and check broad patterns against more systematic surveys. Agreement between methods can strengthen confidence, while disagreement provides a reason to investigate the observation process before concluding that the bird population has changed.",
    "questions": [
      [
        "Why might a remote location have few bird reports?",
        "It may receive little attention from observers.",
        "Its birds must all be quiet species.",
        "It must contain fewer birds than nearby parks.",
        "Professional teams must have excluded its records.",
        "The passage explicitly separates low reporting effort from low bird abundance."
      ],
      [
        "In the passage, the word \"conspicuous\" is closest in meaning to...",
        "Easy to notice.",
        "Difficult to identify scientifically.",
        "Common in remote regions.",
        "Unable to move quietly.",
        "The contrast with a small, quiet species explains that conspicuous birds attract attention more readily."
      ],
      [
        "What can be inferred about two lists containing the same number of birds?",
        "Their totals may be difficult to compare without information about search effort.",
        "They necessarily describe identical local populations.",
        "They must have been produced by equally experienced observers.",
        "Their similarity proves that access had no effect.",
        "Different search durations and conditions can produce totals that do not directly reflect population differences."
      ],
      [
        "Why does the author mention comparing volunteer records with systematic surveys?",
        "To describe a way of examining whether apparent patterns depend on observation methods.",
        "To argue that volunteer projects should stop collecting records.",
        "To establish that every systematic survey is error-free.",
        "To suggest that agreement proves every individual record correct.",
        "The comparison checks broad patterns and directs attention to the observation process when methods disagree."
      ],
      [
        "Which statement best summarizes the passage?",
        "Volunteer records extend coverage, but useful interpretation requires attention to access, detection and effort.",
        "Large numbers of volunteer reports automatically eliminate sampling problems.",
        "Bird-reporting maps show exact population sizes without further information.",
        "Only remote locations can provide reliable evidence about bird populations.",
        "The passage balances geographical coverage with specific limits and approaches to evaluating them."
      ]
    ]
  },
  "Musical expectation": {
    "source": "Music unfolds through time, so listeners continually encounter sounds in relation to what has already happened. A repeated rhythm can establish a pattern that makes a later beat seem predictable. When a composer delays or changes an expected event, the departure can become noticeable precisely because the earlier pattern was clear.\n\nHarmony can produce a similar effect. A sequence of chords may suggest that a particular resolution is approaching. Postponing that chord can sustain a sense of tension. The eventual arrival may then be experienced differently from the same chord heard without the preceding sequence. The effect depends on relationships between events rather than on an isolated sound alone.\n\nNot every listener forms identical expectations. Familiarity with a musical tradition can shape which sequences seem ordinary and which seem surprising. Two people hearing the same phrase may consequently anticipate different continuations. This does not require either person to describe those expectations using technical vocabulary.\n\nIndeed, a listener may follow a regular beat without reading musical notation or naming its metre. Formal instruction can supply ways to analyse a pattern, but recognition can also develop through repeated listening. When studying responses to a musical deviation, researchers therefore need to consider both the immediate pattern and the listening experience that participants bring to it.",
    "questions": [
      [
        "How can a composer sustain harmonic tension according to the passage?",
        "By postponing a chord that listeners expect to resolve a sequence.",
        "By removing every relationship between successive sounds.",
        "By requiring listeners to read notation before hearing the piece.",
        "By repeating the final chord before establishing any pattern.",
        "The second paragraph identifies delayed resolution as a way to maintain tension."
      ],
      [
        "In the passage, the word \"departure\" is closest in meaning to...",
        "A deviation from an established pattern.",
        "A musician leaving the performance.",
        "The beginning of a familiar melody.",
        "A reduction in the volume of a sound.",
        "The departure refers back to changing or delaying the event made predictable by repetition."
      ],
      [
        "What can be inferred about an unfamiliar musical sequence?",
        "It may surprise listeners differently depending on their prior experience.",
        "It must be incomprehensible to anyone without formal instruction.",
        "It has the same effect regardless of earlier sounds.",
        "It prevents every listener from recognising a beat.",
        "The third paragraph connects different expectations with familiarity with musical traditions."
      ],
      [
        "Why does the author mention following a beat without reading notation?",
        "To distinguish recognising a pattern from formally describing it.",
        "To establish that notation has no analytical value.",
        "To show that all listeners expect identical continuations.",
        "To explain why harmony depends entirely on written symbols.",
        "The example supports the distinction between learned perceptual recognition and explicit technical knowledge."
      ],
      [
        "Which statement best summarizes the passage?",
        "Musical expectations reflect developing sound patterns and listeners' prior experience.",
        "A chord creates the same response independently of its musical context.",
        "Only formally trained musicians can detect departures from regular rhythms.",
        "Musical surprise is determined solely by the loudness of a sound.",
        "The passage links rhythm and harmony to context, then qualifies these effects through familiarity and recognition."
      ]
    ]
  }
});
  Object.assign(reviewedAcademicCards, {
  "Decomposition": {
    "source": "A layer of fallen leaves does not disappear simply because winter has ended. Its breakdown depends on organisms, including bacteria and fungi, that use organic material and release nutrients as they do so. The conditions around those organisms influence how rapidly the leaf layer changes.\n\nMoisture illustrates why a single environmental factor cannot always be interpreted in a simple way. Very dry soil can restrict microbial activity because organisms lack the water they need. Yet adding water does not necessarily make decomposition progressively faster. When soil becomes waterlogged, spaces that otherwise contain air fill with water. Oxygen becomes less available, slowing the activity of decomposers that require it.\n\nTemperature can affect the rate of biological reactions as well. However, warmth alone does not guarantee rapid breakdown if moisture or oxygen is limiting. Two gardens receiving similar quantities of leaves may therefore show different rates of decay even during the same season.\n\nFor someone comparing those gardens, counting the leaves is only a starting point. Observations of soil conditions and changes through time are also needed. The important question is not merely how much material is present, but whether the local environment allows decomposing organisms to work effectively.",
    "questions": [
      [
        "Why can waterlogged soil slow some decomposition?",
        "It reduces the oxygen available to organisms that require it.",
        "It prevents all organic material from entering the soil.",
        "It raises the temperature beyond the range of every organism.",
        "It removes the need for microorganisms to obtain water.",
        "Water fills spaces that otherwise contain air, limiting oxygen for oxygen-dependent decomposers."
      ],
      [
        "In the passage, the word \"restrict\" is closest in meaning to...",
        "Limit.",
        "Predict.",
        "Replace.",
        "Measure.",
        "Dry conditions restrict activity by preventing organisms from obtaining enough water."
      ],
      [
        "What can be inferred about adding water to already saturated soil?",
        "It need not increase the rate of leaf breakdown.",
        "It must restore air to all spaces in the soil.",
        "It will necessarily overcome the effects of low oxygen.",
        "It guarantees that warmth becomes the only relevant factor.",
        "The passage rejects a continuously positive relationship between water supply and decomposition; saturation can limit oxygen."
      ],
      [
        "Why does the author mention two gardens receiving similar quantities of leaves?",
        "To show why material quantity alone cannot explain differences in decay.",
        "To demonstrate that every garden contains identical microorganisms.",
        "To establish that leaves break down independently of soil conditions.",
        "To suggest that seasonal observations should be avoided.",
        "The comparison holds input quantity broadly similar while directing attention to environmental conditions."
      ],
      [
        "Which statement best summarizes the passage?",
        "Decomposition depends on organisms whose activity is shaped by interacting environmental conditions.",
        "Leaf quantity alone determines how quickly nutrients are released.",
        "More water always causes faster decomposition regardless of oxygen.",
        "Warmth removes every constraint on microbial activity.",
        "The passage explains the biological process and then shows how moisture, oxygen and temperature constrain its rate."
      ]
    ]
  },
  "Historical maps": {
    "source": "Historical maps are often read as pictures of what a landscape once contained. They can provide such evidence, but every map also reflects decisions about what deserved to be shown. A map prepared for military movement might emphasise hills, bridges and routes. A commercial map might give greater prominence to ports and markets, even when both maps cover the same region.\n\nThese differences become important when historians compare maps made for different audiences. If a village appears on one map but not another, its omission need not mean that the settlement had disappeared. The mapmaker may have considered it irrelevant to the intended users, or may have lacked reliable information about it.\n\nBlank space requires similar caution. An unmarked area can indicate a limit in the maker's knowledge rather than an absence of inhabitants or activity. Treating every blank as empty land would turn a feature of the record into an unsupported claim about the landscape.\n\nIndependent evidence helps distinguish these possibilities. Written accounts, administrative records or other maps may show whether an apparent change involved the place itself or only its representation. Historical maps are therefore most informative when examined both as geographical records and as documents created for particular purposes.",
    "questions": [
      [
        "Why might a military map highlight hills and bridges?",
        "They may matter to the movement of its intended users.",
        "They necessarily contain more inhabitants than nearby villages.",
        "They are the only features that mapmakers can measure.",
        "They prove that commercial activity was absent.",
        "The example concerns a map designed for military movement, so terrain and routes serve that purpose."
      ],
      [
        "In the passage, the word \"omission\" is closest in meaning to...",
        "Failure to include something.",
        "Discovery of a location.",
        "Change in the size of a settlement.",
        "Agreement between separate records.",
        "Omission refers to a village being absent from a map."
      ],
      [
        "What can be inferred when a village is shown on an earlier map but absent from a later one?",
        "Further evidence is needed before concluding that it disappeared.",
        "Its disappearance is established by the later map alone.",
        "The earlier map must have been intended for merchants.",
        "The later map necessarily contains no accurate information.",
        "Differences in purpose or knowledge provide alternatives to an actual change in the settlement."
      ],
      [
        "Why does the author mention administrative records?",
        "To illustrate independent evidence that can help evaluate an apparent geographical change.",
        "To show that written documents always contain more detail than maps.",
        "To argue that maps cannot provide any geographical evidence.",
        "To identify the original audience for every commercial map.",
        "Administrative records are one way to check whether the landscape changed or only its depiction did."
      ],
      [
        "Which statement best summarizes the passage?",
        "Maps reveal past geography, but interpreting them requires attention to purpose, omissions and other evidence.",
        "Every missing feature demonstrates that a place was uninhabited.",
        "Military and commercial maps necessarily depict different regions.",
        "Historical maps should be interpreted without reference to written records.",
        "The passage balances maps' value with the selection and uncertainty involved in their production."
      ]
    ]
  },
  "Animal navigation": {
    "source": "Migrating birds may obtain directional information from several sources. The sun can provide one reference when visible, while other information, including the Earth's magnetic field, can remain available when direct views of the sky are limited. The contribution of each source can depend on the species and the circumstances.\n\nThis flexibility creates a challenge for experiments. Suppose researchers prevent birds from seeing a familiar visual reference and the birds still orient successfully. It is tempting to conclude that the blocked reference never mattered. However, the birds may have used a different source once the visual one became unavailable. Successful performance would then demonstrate compensation rather than prove the original reference irrelevant.\n\nThe reverse problem also deserves attention. Poor performance after a cue is altered does not by itself establish that the animal normally depends on that cue alone. The alteration might create conflicting information that is difficult to reconcile with the remaining references.\n\nResearchers therefore need to consider combinations of cues as well as individual sources. Comparing responses under different conditions can help reveal when birds switch between sources and when one influences the interpretation of another. Navigation is consequently better investigated as a coordinated use of information than as a search for a single reference that explains every successful journey.",
    "questions": [
      [
        "What alternative to a visible sky reference does the passage identify?",
        "Information from the Earth's magnetic field.",
        "An ability to remove all competing directional signals.",
        "A memory of every place along an unfamiliar route.",
        "A visual image that remains visible through any obstacle.",
        "The first paragraph explicitly names the magnetic field as a source available when direct sky views are limited."
      ],
      [
        "In the passage, the word \"reconcile\" is closest in meaning to...",
        "Bring into agreement.",
        "Remove from memory.",
        "Measure more rapidly.",
        "Repeat without modification.",
        "Reconciling conflicting information means finding a way to make the signals consistent."
      ],
      [
        "What can be inferred if a bird navigates successfully after a visual cue is blocked?",
        "The result alone does not establish that the blocked cue was normally unused.",
        "The bird must always ignore every visual reference.",
        "Only one directional cue can have been available.",
        "The experiment establishes that magnetic information was also absent.",
        "An alternative cue may compensate, so successful performance does not reveal the blocked cue's ordinary contribution by itself."
      ],
      [
        "Why does the author mention conflicting information?",
        "To offer another explanation for poor performance after a cue is changed.",
        "To show that all birds use the same reference in every situation.",
        "To prove that remaining references are always ignored.",
        "To argue that experiments should never alter directional cues.",
        "The third paragraph cautions that experimental failure can reflect disagreement between cues rather than exclusive dependence on one."
      ],
      [
        "Which statement best summarizes the passage?",
        "Understanding bird navigation requires examining how multiple directional cues interact and compensate.",
        "One successful journey reveals exactly which cue a bird always uses.",
        "Visual references alone explain navigation whenever birds migrate.",
        "Failure after altering a cue proves that no other information was available.",
        "The passage introduces multiple cues and explains why both successful and unsuccessful experimental outcomes need cautious interpretation."
      ]
    ]
  }
});
  Object.assign(reviewedAcademicCards, {
  "Digital archives": {
    "source": "Digitising an archive changes who can consult its materials. A researcher living far away may be able to examine a scanned page without travelling to the collection. However, making an image available and making its contents searchable are different achievements.\n\nSearch systems often rely on optical character recognition, which converts shapes on a page into machine-readable text. The resulting transcription allows a researcher to search thousands of pages for a name. Yet damaged print, unusual lettering or marks crossing a line can cause the software to interpret letters incorrectly. A relevant page may then fail to appear among the results even though the original clearly contains the name.\n\nKeeping the scanned image alongside the recognised text provides a way to investigate such problems. The transcription helps locate possible evidence quickly, while the image allows readers to inspect the passage and its layout. Neither function makes the other unnecessary.\n\nThis distinction affects conclusions drawn from searches. Finding a reference establishes that the system located a matching transcription; failing to find one does not establish that the reference is absent from every page. Researchers may need to try alternative spellings or inspect likely sections directly. Digital access can greatly extend an archive's usefulness while still requiring careful judgment about what a search has actually shown.",
    "questions": [
      [
        "What makes a collection of scanned pages searchable by name?",
        "Machine-readable text produced by character recognition.",
        "The physical distance between a researcher and the archive.",
        "The original order of the documents on storage shelves.",
        "A decision to discard images after scanning.",
        "The second paragraph explains that recognised text enables searches across pages."
      ],
      [
        "In the passage, the word \"transcription\" is closest in meaning to...",
        "A textual rendering of what appears on the page.",
        "A list of researchers who requested a document.",
        "A replacement spelling chosen by the original author.",
        "A summary of the archive's historical importance.",
        "Character recognition produces text representing the printed shapes; it does not summarise the document."
      ],
      [
        "What can be inferred from a search that returns no results for a name?",
        "The name might still occur on pages whose text was misrecognised.",
        "Every page in the archive has been checked accurately.",
        "The archive contains no document relating to that person.",
        "The scanned images must also have become unavailable.",
        "Recognition errors can prevent an existing name from matching the search."
      ],
      [
        "Why does the author mention retaining scanned images alongside recognised text?",
        "To explain how researchers can check potential transcription problems.",
        "To suggest that images enable faster keyword searches than text.",
        "To show that page layout is irrelevant to verification.",
        "To recommend replacing the original wording with modern spelling.",
        "The image provides evidence against which a questionable transcription can be inspected."
      ],
      [
        "Which statement best summarizes the passage?",
        "Digital archives improve access and searching, but search results require interpretation and verification.",
        "Digitisation ensures that every reference can be found through a single search.",
        "Scanned images are useful only before character recognition is completed.",
        "Remote access removes the need to examine the content of historical documents.",
        "The passage distinguishes access, search and verification and explains the limits of negative search results."
      ]
    ]
  },
  "Meadow competition": {
    "source": "The plants in a meadow share resources, but they do not all obtain them in the same way. Light, unlike water in the soil, reaches plants from above. A tall plant can spread its leaves over shorter neighbours, intercepting sunlight before it reaches their leaves. Height can therefore provide an advantage even when plants grow close together.\n\nShorter species are not necessarily eliminated. Some begin growing early in the season, before taller neighbours produce a dense canopy. They can capture light during a period when the space above them remains comparatively open. Other species can persist under lower light levels, following a different strategy.\n\nManagement can alter these relationships. Cutting vegetation reduces the canopy and temporarily allows more light to reach lower leaves. The timing of a cut matters, however, because plants differ in when they grow, flower and produce seeds. A schedule that opens space for one species may interrupt another's development.\n\nIt would therefore be misleading to describe mowing as uniformly beneficial or harmful to meadow diversity. Its effects depend on the plants present and the stage of growth at which cutting occurs. Understanding a meadow requires attention both to competition among neighbours and to the seasonal opportunities that allow different species to persist.",
    "questions": [
      [
        "How can taller plants gain an advantage over shorter neighbours?",
        "By intercepting sunlight above the shorter plants' leaves.",
        "By preventing any water from entering the surrounding soil.",
        "By ensuring that all neighbouring plants flower earlier.",
        "By making lower leaves require no light.",
        "The first paragraph explains the vertical interception of incoming sunlight."
      ],
      [
        "In the passage, the word \"persist\" is closest in meaning to...",
        "Continue to survive.",
        "Increase rapidly in height.",
        "Begin producing seeds.",
        "Avoid all contact with neighbours.",
        "The word describes species remaining present despite shade or competition."
      ],
      [
        "What can be inferred about an early-growing short species?",
        "It may use light before a taller species develops much of its canopy.",
        "It must eventually grow taller than all other plants.",
        "It can survive only if the meadow is cut every week.",
        "It cannot grow during the same year as taller species.",
        "Differences in timing provide access to light without requiring a final height advantage."
      ],
      [
        "Why does the author mention differences in flowering and seed production?",
        "To explain why the timing of mowing can affect species differently.",
        "To establish that flowering always occurs immediately after cutting.",
        "To argue that canopy height never affects competition.",
        "To show that all meadow species reproduce on one schedule.",
        "A cut can open the canopy yet interrupt a particular species at a vulnerable developmental stage."
      ],
      [
        "Which statement best summarizes the passage?",
        "Meadow plants coexist through differences in resource use and timing, while mowing changes those opportunities.",
        "The tallest plant inevitably eliminates every shorter species.",
        "Mowing affects every meadow species equally regardless of season.",
        "Light competition can be understood without considering plant development.",
        "The passage connects vertical competition, seasonal strategies and the timing-dependent effects of management."
      ]
    ]
  },
  "Museum interpretation": {
    "source": "A museum object may be easy to see without being easy to understand. A visitor looking at an unfamiliar tool might recognise its material but have little idea who used it or why its shape mattered. A label can supply that context, yet the space beside an object is too limited to contain everything a curator knows.\n\nSelecting information therefore involves a judgment about the audience. A description written for specialists may use terms that a casual visitor cannot interpret. Simply shortening the description does not necessarily solve that problem: a brief technical sentence can still depend on extensive prior knowledge.\n\nOne response is to organise information in layers. An introductory label can identify the object and explain its central significance in ordinary language. Visitors who want to explore further can consult an additional panel, a guide or another interpretive resource. These materials can develop a question that the short label introduces without requiring everyone to follow the same route.\n\nLayering does not mean that the shortest text must contain only an object's name and date. It still needs to give visitors a meaningful point of entry. The aim is to select a useful foundation and offer further depth, recognising that people differ in their interests, available time and previous experience.",
    "questions": [
      [
        "Why might a short technical label remain difficult for a casual visitor?",
        "It may assume knowledge the visitor does not already have.",
        "It necessarily omits the object's name and date.",
        "Its length guarantees that the language is ordinary.",
        "It requires the visitor to consult every additional panel.",
        "The second paragraph distinguishes brevity from accessibility: prior knowledge may still be required."
      ],
      [
        "In the passage, the word \"significance\" is closest in meaning to...",
        "Importance or meaning.",
        "Physical size.",
        "Condition of the material.",
        "Number of previous owners.",
        "The introductory label explains why the object matters, rather than merely describing its dimensions."
      ],
      [
        "What can be inferred about a layered exhibition?",
        "Visitors can gain a useful introduction without reading every detailed resource.",
        "All visitors must spend an equal amount of time on each object.",
        "Specialists are prevented from obtaining technical information.",
        "A label's only appropriate contents are its name and date.",
        "Layering provides a foundation while allowing interested visitors to choose additional depth."
      ],
      [
        "Why does the author mention a visitor recognising a tool's material?",
        "To illustrate the gap between seeing a feature and understanding an object's context.",
        "To argue that identifying materials is the only purpose of interpretation.",
        "To show that tools need less explanation than other exhibits.",
        "To establish that the object's original use is visually obvious.",
        "The example introduces why interpretation can be needed even when the object itself is clearly visible."
      ],
      [
        "Which statement best summarizes the passage?",
        "Layered interpretation can provide accessible context while offering further detail for visitors with different needs.",
        "Shortening every specialist description automatically makes it accessible.",
        "Objects communicate their historical context without any interpretive support.",
        "Every museum visitor should receive exactly the same amount of information.",
        "The passage develops the limits of labels, the problem of assumed knowledge and the rationale for offering several levels of explanation."
      ]
    ]
  }
});
  Object.assign(reviewedAcademicCards, {
  "Battery storage": {
    "source": "A town planning to store electricity from its solar panels receives two bids. Both suppliers promise enough usable energy to run the town library through an evening meeting. One system costs less, but it can deliver only half as much electricity per second as the other. The purchasing officer wonders why the town should pay for the higher rate when the amount stored is the same.\n\nThe answer depends on what happens inside the library. If people arrive gradually and use only reading lamps, demand may remain below the limit of either system. Suppose instead that a large ventilation unit starts just as the lights come on throughout the building. For a short interval the library may require more power than the cheaper system can supply. The battery could still be nearly full when the building has to draw electricity from the grid.\n\nTo choose between the bids, the officer therefore needs a record of demand at short intervals. A monthly electricity bill can establish that the library uses enough energy to justify investigating storage. It cannot reveal whether a brief surge in demand will exceed the delivery limit of a particular battery.",
    "questions": [
      [
        "Why might the library draw electricity from the grid while the battery is nearly full?",
        "Demand briefly exceeds the battery's delivery rate.",
        "The panels cannot charge a battery during meetings.",
        "The battery stores energy only for lighting.",
        "Grid electricity is required whenever a lamp is switched on.",
        "The example distinguishes having energy in reserve from supplying it rapidly enough."
      ],
      [
        "In the passage, “surge” is closest in meaning to which expression?",
        "Sudden increase",
        "Regular fluctuation",
        "Gradual decline",
        "Lasting shortage",
        "The ventilation unit starts as the lights come on, briefly pushing demand upward."
      ],
      [
        "What can be inferred about an evening when demand stays below both systems' limits?",
        "The higher delivery rate alone would offer no advantage for meeting that evening's demand.",
        "Both batteries would finish the evening completely empty.",
        "The library would have no use for stored energy.",
        "The cheaper battery would deliver electricity at twice the required rate.",
        "Both bids offer sufficient energy, and neither delivery limit would constrain supply that evening."
      ],
      [
        "Why does the author mention a monthly electricity bill?",
        "To show what is lost when consumption is reported only as a total.",
        "To identify the cheapest supplier of grid electricity.",
        "To establish how much solar energy the town produces.",
        "To estimate when visitors usually arrive at the library.",
        "The bill describes total use but conceals the short peaks that distinguish the bids."
      ],
      [
        "Which statement best summarizes the passage?",
        "Selecting a battery requires matching both stored energy and delivery rate to the building's demand.",
        "A battery with the highest delivery rate is usually the least expensive choice.",
        "The timing of meetings matters chiefly because it changes solar generation.",
        "Monthly consumption is sufficient for comparing batteries with equal storage.",
        "The contrasting evenings demonstrate why adequate storage alone cannot settle the purchasing decision."
      ]
    ]
  },
  "Coral bleaching": {
    "source": "After a period of unusually warm water, a reef survey records a sharp increase in the number of white coral colonies. A newspaper describes the figures as a count of dead colonies. The distinction matters because a survey of colour measures one stage of a process whose outcome can still change.\n\nMany corals house microscopic algae within their tissues. The algae use sunlight to produce sugars and share some of this food with their hosts. Under heat stress, corals can lose large numbers of these partners. Their tissues then allow the white skeleton underneath to show through. A colony can therefore appear white while its animals are still alive. If cooler conditions return soon enough, the partnership may become established again. Prolonged stress, however, leaves the animals with a diminished food supply and can lead to death.\n\nConsider two surveys that report equally widespread bleaching on neighbouring reefs. On one reef, temperatures fall shortly after the survey. On the other, warm conditions persist for weeks. The similar first reports give researchers a reason to revisit both sites. They do not establish that the reefs will ultimately lose the same proportion of living coral.",
    "questions": [
      [
        "What makes the skeleton visible during bleaching?",
        "Loss of algae changes what can be seen through the tissue.",
        "Warm water dissolves the skeleton's outer layer.",
        "The colony produces a new white layer over its tissue.",
        "Algae move to the surface and reflect more light.",
        "With many pigmented partners gone, the tissue reveals the pale skeleton beneath it."
      ],
      [
        "In the passage, “diminished” is closest in meaning to which word?",
        "Reduced",
        "Unstable",
        "Delayed",
        "Unfamiliar",
        "The algae normally supply food, so losing them leaves a smaller supply."
      ],
      [
        "What can be inferred about a colony that regains its algal partners after cooling?",
        "Its earlier white appearance was compatible with survival.",
        "It must have escaped the initial heat stress.",
        "Its skeleton must have disappeared during recovery.",
        "Its original appearance was unrelated to the algae.",
        "Bleaching can precede recovery because the animals may survive the temporary loss of partners."
      ],
      [
        "Why does the author mention two neighbouring reefs?",
        "To show how similar initial observations can lead to different outcomes.",
        "To show how currents carry algae from one reef to another.",
        "To argue that adjacent reefs should be surveyed on different days.",
        "To explain why one survey team counted fewer colonies.",
        "The initial bleaching is similar, but the duration of heat stress differs, making follow-up necessary."
      ],
      [
        "Which statement best summarizes the passage?",
        "Bleaching reveals a disrupted partnership, while later observations are needed to assess survival.",
        "The extent of bleaching immediately indicates how much coral a reef has lost.",
        "Corals obtain extra food from sunlight when their algae disappear.",
        "Differences in reef colour arise chiefly from differences in skeleton thickness.",
        "The passage connects a visible change to its cause and explains why a first survey cannot establish mortality."
      ]
    ]
  },
  "Experimental controls": {
    "source": "A school gardener tests a liquid plant food on a row of young bean plants. After a week their stems are longer, and she concludes that the liquid promoted growth. The measurements may be perfectly accurate. The difficulty lies in deciding how much the plants would have grown during the same week without the liquid.\n\nFor a second trial, she starts with seedlings of similar size and assigns them by chance to two groups. She mixes the plant food with water for one group and gives the other group the same volume of plain water. Both groups spend the week on the same bench, with their pots interspersed so that neither group occupies the sunny end by itself. At the end of the week she compares changes in height rather than simply selecting the tallest plant.\n\nThe untreated seedlings supply a reference for growth under the conditions of that particular week. Even a difference between the group averages calls for interpretation, however. A few unusually fast growing seedlings might affect the result in a small trial. Repeating the comparison with new groups would help the gardener judge whether the difference is consistent enough to guide her planting decisions.",
    "questions": [
      [
        "Why does the gardener give the second group plain water?",
        "To keep the amount of water comparable while varying the plant food.",
        "To prevent any growth in the untreated group.",
        "To reproduce the treatment at a lower concentration.",
        "To identify the seedlings that need the least light.",
        "Both groups receive equal volumes, so a difference in watering amount is not built into the comparison."
      ],
      [
        "In the passage, “interspersed” is closest in meaning to which expression?",
        "Mixed together in position",
        "Arranged by height",
        "Moved at intervals",
        "Set widely apart",
        "The pots are positioned so members of both groups share the sunnier part of the bench."
      ],
      [
        "What can be inferred if both groups grow substantially but by about the same amount?",
        "Growth in the treated group alone gives little evidence of an added benefit.",
        "The plants must have received identical liquids.",
        "The original measurements of stem length must be wrong.",
        "Water prevented both groups from responding to sunlight.",
        "The untreated group shows comparable growth under the same conditions, weakening the attribution to plant food."
      ],
      [
        "Why does the author mention a few unusually fast growing seedlings?",
        "To explain why a difference in one trial may need confirmation.",
        "To recommend discarding every plant taller than average.",
        "To identify which plants received the concentrated food.",
        "To explain why accurate height measurements are impossible.",
        "In a small group, unusual individuals can shift the average even when the measurements are accurate."
      ],
      [
        "Which statement best summarizes the passage?",
        "A comparable untreated group and repeated trials improve a test of whether plant food promotes growth.",
        "Careful measurement of a treated row eliminates the need to compare groups.",
        "Selecting the tallest plant is more informative than recording changes in height.",
        "Variation between seedlings prevents gardeners from testing plant food.",
        "The gardener first lacks a baseline, then designs a comparison and considers how to check its consistency."
      ]
    ]
  }
});
  Object.assign(reviewedAcademicCards, {
  "Sound transmission": {
    "source": "During a language examination in a converted office, students hear two distinct noises. They can follow a conversation in the corridor, and they can hear a dull thump whenever a cart crosses the floor upstairs. A caretaker suggests fitting a heavier door. Before ordering one, the examination supervisor arranges a simple trial.\n\nSomeone reads aloud outside while the caretaker temporarily seals a narrow gap beneath the existing door. Inside the room, the voice becomes difficult to understand. The thumps, however, remain just as noticeable. This difference suggests that an opening which admits speech is only part of the problem. The wheels of the cart set the floor above in motion. Vibration can travel through connected building elements and cause a surface in the examination room to radiate sound. Closing an air gap need not interrupt that route.\n\nThe supervisor asks for a second trial, this time placing a resilient mat across the section of floor where the cart passes. If the impacts become quieter, treating the floor at the point of contact may be more useful than replacing the door. By changing one feature at a time, the staff can connect an improvement with a particular path that sound takes.",
    "questions": [
      [
        "What happened when the gap below the door was sealed?",
        "The spoken words became harder to distinguish.",
        "The cart stopped setting the upper floor in motion.",
        "The thumps became quieter than the voice.",
        "The caretaker could no longer hear either source.",
        "Only speech intelligibility changed. The passage explicitly reports that the thumps remained noticeable."
      ],
      [
        "In this context, “radiate” is closest in meaning to which expression?",
        "Send out",
        "Take in",
        "Break up",
        "Track down",
        "The vibrating surface becomes a source of sound inside the examination room."
      ],
      [
        "What can be inferred about replacing the door alone?",
        "It could leave a significant disturbance during an examination.",
        "It would prevent vibration from reaching the floor above.",
        "It could eliminate the need to seal openings.",
        "It would make the cart strike the floor more forcefully.",
        "The impacts can reach the room through connected structures even if the door blocks corridor speech."
      ],
      [
        "Why does the author mention someone reading aloud?",
        "To show how the staff test a suspected route using an audible source.",
        "To explain how language examinations are normally administered.",
        "To compare the caretaker's hearing with that of the students.",
        "To identify the speaker whose conversation disrupted the examination.",
        "The reader supplies speech while the gap is sealed, allowing its effect on intelligibility to be observed."
      ],
      [
        "Which statement best summarizes the passage?",
        "Separate trials can identify how different noises enter a room and guide the choice of treatments.",
        "The noise easiest to recognise usually calls for the most costly repair.",
        "Sealing the largest opening reliably solves both speech and impact problems.",
        "Testing a floor covering tells staff whether a heavier door is needed.",
        "The trials target an air gap and a point of impact separately because the disturbances follow different routes."
      ]
    ]
  },
  "Seasonal wetlands": {
    "source": "In August a visitor walking through a woodland may cross a shallow hollow without noticing anything except a change in the slope. In spring the same hollow can hold a pool crowded with developing tadpoles. Its disappearance during the summer is one reason the pool can be a valuable breeding site.\n\nFish that feed on eggs and young amphibians cannot maintain a permanent population in an isolated basin that dries out. Frogs that arrive when the pool fills may therefore leave their eggs in water with fewer of those predators. The young still face a deadline. They must develop far enough to leave the water before it vanishes. A pool that dries unusually early may offer little protection in practice, even if no fish are present.\n\nThese competing effects complicate efforts to assess a pool from a single visit. Finding eggs in April shows that adults have used the site, but tells a surveyor little about whether their young will emerge. Returning periodically to record the water level and the stage of development would give a clearer picture. The most informative observation might be a group of young frogs leaving a nearly empty pool.",
    "questions": [
      [
        "Why can seasonal drying benefit frogs that lay eggs in the hollow?",
        "It prevents fish predators from remaining there year after year.",
        "It enables eggs to develop on dry ground throughout summer.",
        "It slows the development of predators more than that of tadpoles.",
        "It guarantees that the pool will fill before the adults arrive.",
        "The isolated basin loses its water, so it cannot sustain a permanent fish population."
      ],
      [
        "In the passage, “emerge” is closest in meaning to which expression?",
        "Come out of the pool",
        "Become visible inside an egg",
        "Reach the site to breed",
        "Appear in survey records",
        "The question concerns the fate of young already developing in the pool and whether they will leave it."
      ],
      [
        "What can be inferred about two fishless pools containing eggs in April?",
        "Their value for successful breeding may differ with how long each retains water.",
        "They must have offered equally favourable conditions the previous summer.",
        "The pool holding more eggs will necessarily produce more young frogs.",
        "Both pools must remain wet until adult frogs return the next year.",
        "Eggs show use of a site. The time available for development also affects whether young can leave it."
      ],
      [
        "Why does the author mention a visitor walking through the hollow in August?",
        "To introduce how differently one site can appear across seasons.",
        "To establish the best month for counting eggs in woodland pools.",
        "To explain how foot traffic changes the shape of a basin.",
        "To show why amphibians avoid depressions with sloping sides.",
        "The dry hollow contrasts with the spring pool and introduces the ecological importance of that change."
      ],
      [
        "Which statement best summarizes the passage?",
        "A seasonal pool's drying cycle can limit predators while also limiting the time young frogs have to develop.",
        "Spring egg counts reliably predict how many adults will return to a pool.",
        "Pools that keep water longest always provide the safest breeding conditions.",
        "The presence of amphibians depends mainly on how steep the hollow is.",
        "The text develops both consequences of drying and uses them to explain why surveys should span several visits."
      ]
    ]
  },
  "Price signals": {
    "source": "At a college market, a rise in the price of apples attracts attention from growers. One grower interprets it as evidence that students have developed a taste for local fruit and considers planting another row of trees. Her neighbour offers a different explanation. A late frost damaged the crop in a nearby valley, and fewer sellers than usual brought apples to market. Either explanation could account for a higher price, but they imply different prospects for an orchard that will take years to mature.\n\nThe growers consult the market records. On days when prices were high, the total weight of apples sold was lower than in the same weeks of the previous year. If buyers alone had become more eager to purchase apples and the conditions of supply had remained the same, one would ordinarily expect sales to rise along with the price. Falling sales make a shortage a more convincing explanation in this instance.\n\nThe records cannot settle every question. A shortage and a change in tastes might occur together. For the grower considering a lasting investment, the price is a reason to investigate rather than a complete account of what has changed.",
    "questions": [
      [
        "What evidence leads the growers to take the shortage explanation seriously?",
        "Less fruit changed hands in the high-price weeks than a year earlier.",
        "The price stayed high after the next harvest reached the market.",
        "Students reported buying apples from a different valley.",
        "Growers had recently expanded the number of trees in production.",
        "The records add a quantity comparison to the observed price rise. They do not document later harvests or student preferences."
      ],
      [
        "In the passage, “prospects” is closest in meaning to which expression?",
        "Future outlook",
        "Present expenses",
        "Alternative locations",
        "Recorded yields",
        "The growers are considering what conditions a newly planted orchard might face when it matures."
      ],
      [
        "What can be inferred if a smaller harvest coincided with stronger buyer interest?",
        "The reduced sales would not rule out some increase in demand.",
        "The market would necessarily sell more apples than a year earlier.",
        "The price increase could no longer reflect the smaller crop.",
        "The two changes would necessarily cancel each other's effect on price.",
        "The final paragraph allows both changes to operate together. The sales comparison tests what stronger demand alone would predict."
      ],
      [
        "Why does the author mention the years an orchard takes to mature?",
        "To explain why the cause of the price rise matters to the investment decision.",
        "To explain why older trees are more vulnerable to a late frost.",
        "To show why market records cover several decades.",
        "To suggest that buyers prefer apples from young trees.",
        "A temporary shortage offers a different basis for a long-term planting decision than a lasting shift in tastes."
      ],
      [
        "Which statement best summarizes the passage?",
        "Price and sales records together help evaluate competing explanations for a market change, though uncertainty remains.",
        "An increase in price provides sufficient evidence to expand production permanently.",
        "A fall in sales establishes that students have lost interest in local fruit.",
        "Weather records can replace information about quantities sold when planning an orchard.",
        "The records favour the shortage account without excluding simultaneous changes in buying preferences."
      ]
    ]
  }
});
  Object.assign(reviewedAcademicCards, {
  "Colour perception": {
    "source": "At a fabric shop a customer takes a grey scarf from a display beside the window to a counter under a yellowish lamp. The light reaching her eyes from the scarf has changed, yet she may still describe the cloth as grey. This relative stability, called colour constancy, presents a puzzle. The light reflected by a surface depends both on the surface itself and on the light that falls on it. A measurement taken from the scarf alone cannot uniquely identify the contribution of each.\n\nThe rest of the display offers clues. If a sheet of paper, the wooden counter and the scarf all take on a similar yellow cast, a change in illumination offers an economical explanation. The customer need not consciously compare these objects to make use of information from the surrounding scene.\n\nNow imagine a photograph cropped so tightly that only a patch of the cloth remains visible. The crop preserves the recorded colour of the patch but removes evidence about the lamp. One viewer might interpret the patch as yellowish cloth in neutral light, another as grey cloth under warm light. Their disagreement concerns what surface could have produced the image.",
    "questions": [
      [
        "What information is lost when the photograph is cropped?",
        "Evidence about illumination from nearby objects",
        "The recorded colour of the visible patch",
        "Information about the patch's position within each viewer's eye",
        "The ability to tell that any light reached the cloth",
        "The patch stays the same in the photograph. It is the surroundings that previously helped the viewer interpret the light."
      ],
      [
        "The word “cast” is closest in meaning to which word?",
        "Tint",
        "Shadow",
        "Outline",
        "Reflection pattern",
        "The yellow cast is a common colouring across different surfaces under the lamp."
      ],
      [
        "What can be inferred about the customer's description of the scarf?",
        "It may remain stable even when a device records different light from the scarf.",
        "It requires her to identify the exact kind of lamp above the counter.",
        "It should depend only on the light from a single thread.",
        "It will be more stable when no nearby objects are visible.",
        "Her description concerns the cloth, whereas the measured light depends on both the cloth and the illumination."
      ],
      [
        "Why does the author mention a sheet of paper and a wooden counter?",
        "To illustrate how a shared change across unlike surfaces provides a clue",
        "To identify two materials that reflect exactly the same light",
        "To explain why a customer must compare objects deliberately",
        "To suggest that grey fabric absorbs colour from nearby objects",
        "A common tint across the paper, wood and cloth makes a change in lighting a plausible explanation."
      ],
      [
        "Which statement best summarizes the passage?",
        "Context can help viewers distinguish surface colour from the effects of lighting.",
        "Changing the illumination usually leaves the light reflected from cloth unaltered.",
        "Photographs allow viewers to identify surface colour more precisely by removing distractions.",
        "Observers who use different colour names must have received different images.",
        "The shop and photograph illustrate how access to contextual evidence can affect the interpretation of light."
      ]
    ]
  },
  "Ocean circulation": {
    "source": "A floating instrument released near a coast may travel a long distance with the surface current. Its track tells researchers where water near the surface has carried it. Drawing an arrow along that track on a map is therefore reasonable. Extending the arrow down through the entire water column requires evidence the instrument cannot supply.\n\nWind can set surface water in motion, but differences in density also help move seawater. Consider a parcel of surface water in a region where the air has cooled it. At a given salt content, cooling ordinary seawater makes it denser. If the parcel becomes denser than the water immediately beneath it, it can sink and carry its dissolved substances to greater depths. Yet cooling alone does not settle the question. A substantial addition of fresh water can lower the parcel's salt content and oppose the density increase caused by cooling.\n\nTo investigate a possible sinking event, researchers can take temperature and salinity readings at several depths. These measurements let them compare the parcel with the water below. The floating instrument and the depth measurements thus answer different questions about the movement represented on the map.",
    "questions": [
      [
        "Under what condition can the cooled parcel sink in the example?",
        "It becomes denser than the water directly below it.",
        "It reaches the same temperature as the air above it.",
        "Its salt content falls below that of all nearby surface water.",
        "The wind changes direction along the instrument's track.",
        "Sinking depends on a density comparison with underlying water. Cooling is one influence on that comparison."
      ],
      [
        "In the passage, “oppose” is closest in meaning to which expression?",
        "Act against",
        "Occur before",
        "Give evidence of",
        "Set an upper speed for",
        "Freshening tends to lower density, acting against the increase linked to cooling."
      ],
      [
        "What can be inferred about two parcels cooled by the same amount?",
        "Temperature change alone cannot establish that both will sink.",
        "Their surface tracks must coincide until cooling stops.",
        "They will carry equal amounts of dissolved substances downward.",
        "The parcel receiving more fresh water must sink first.",
        "The passage requires information about salinity and the underlying water to assess the likelihood of sinking."
      ],
      [
        "Why does the author mention extending an arrow down through the water column?",
        "To illustrate an unsupported extension of a surface observation",
        "To explain the procedure for measuring salinity from a map",
        "To show that the instrument followed a sinking parcel",
        "To distinguish two symbols that both describe wind direction",
        "The instrument traces near-surface movement. Extending that result to depth would go beyond its observations."
      ],
      [
        "Which statement best summarizes the passage?",
        "Understanding circulation at different depths requires evidence beyond a surface track, including information about density.",
        "Mapping the surface gives a reliable picture of the direction of currents at every depth.",
        "Cooling determines whether seawater sinks regardless of local salt content.",
        "Depth readings are chiefly useful for correcting the position of a floating instrument.",
        "The track records surface transport, while temperature and salinity profiles help evaluate conditions for vertical movement."
      ]
    ]
  },
  "Transport networks": {
    "source": "A transport authority proposes moving a bus departure from ten minutes after the arrival of a regional train to just two minutes after it. On the printed timetable, passengers transferring from the train would reach the university eight minutes earlier. The bus travels the same route at the same speed under both schedules. The apparent improvement comes entirely from shortening the wait at the station.\n\nFor a passenger who can reach the bus stop in one minute, the new connection works when the train arrives on time. If the train arrives three minutes late, however, the bus has already gone. On a route served only once an hour, missing that departure adds much more time than the revised schedule saves on a successful transfer. A timetable with a longer interval can consequently yield an earlier arrival for some passengers.\n\nBefore adopting the change, planners could examine actual train arrival times and observe how long passengers need to reach the stop. Someone using the lift may take longer than someone using the stairs even when both step off the same train. These observations would allow planners to compare the journeys people could actually complete under each timetable.",
    "questions": [
      [
        "Where does the eight-minute saving on the revised timetable come from?",
        "Less time scheduled between the train and bus",
        "A shorter bus route to the university",
        "An earlier arrival by the regional train",
        "A reduction in the bus journey's running time",
        "The interval falls from ten minutes to two. Neither the bus route nor its speed changes."
      ],
      [
        "In this passage, “yield” is closest in meaning to which expression?",
        "Result in",
        "Give way to",
        "Be exchanged for",
        "Allow room for",
        "The longer interval can produce an earlier arrival by making a connection possible."
      ],
      [
        "What can be inferred about passengers who need four minutes to reach the stop?",
        "Even an on-time train would leave them too little time for the new connection.",
        "They could make the new connection whenever the train was three minutes late.",
        "They would reach the university eight minutes earlier under either schedule.",
        "They must miss the original connection whenever the lift is busy.",
        "Four minutes exceeds the proposed two-minute interval. Missing the original ten-minute connection is not inevitable."
      ],
      [
        "Why does the author mention the hourly bus service?",
        "To show how a failed transfer can outweigh the benefit of a successful one",
        "To explain why the authority intends to increase the frequency of trains",
        "To calculate the time passengers spend riding the bus",
        "To show that the train and bus follow identical schedules",
        "The long wait for another departure magnifies the consequence of a small train delay."
      ],
      [
        "Which statement best summarizes the passage?",
        "A shorter scheduled transfer can lengthen actual journeys, so planners need arrival and walking-time evidence.",
        "A slower bus can improve reliability even when the transfer interval stays fixed.",
        "A two-minute transfer is sufficient whenever passengers use the stairs.",
        "The best schedule is the one with the largest gap between services.",
        "The proposal saves time on successful transfers but can create costly misses. Actual conditions determine the trade-off."
      ]
    ]
  }
});
  function addAcademicQuestions(form,title,rows,source){
    const type='Read an Academic Passage',index=academicPassageIndex-1,vocab=academicVocabularyQuestions[index%academicVocabularyQuestions.length];
    const add=(ask,answer,options,why,slot)=>{
      const choices=options.slice(),rotation=(form+slot+title.length)%4;
      choices.push(...choices.splice(0,rotation));
      output[form].push({type,source,ask,options:choices,answer,why});
    };
    if(reviewedAcademicCards[title]){
      source=reviewedAcademicCards[title].source;
      reviewedAcademicCards[title].questions.forEach(([ask,answer,...rest],slot)=>add(ask,answer,[answer,...rest.slice(0,3)],rest[3],slot));
      return;
    }
    add(rows[0][1],rows[0][2],[rows[0][2],...rows.slice(1,4).map(row=>row[2])],rows[0][0]+' → '+rows[0][2],0);
    add('In the passage, the word "'+vocab.word+'" is closest in meaning to...',vocab.answer,[vocab.answer,...vocab.wrong],'In this context, "'+vocab.word+'" means '+vocab.answer.toLowerCase(),1);
    // Use the authored fact question rather than mislabelling it as inference.
    add(rows[2][1],rows[2][2],[rows[2][2],...rows.filter((_,i)=>i!==2).map(row=>row[2]).slice(0,3)],rows[2][0]+' → '+rows[2][2],2);
    // Until editorial review, retain the original question and grounded answer.
    add(rows[3][1],rows[3][2],[rows[3][2],...rows.filter((_,i)=>i!==3).map(row=>row[2]).slice(0,3)],rows[3][0]+' → '+rows[3][2],3);
    const mainIdea='It explains several factors relevant to '+title.toLowerCase()+' and why their context matters.';
    add('Which statement best summarizes the passage?',mainIdea,[mainIdea,'It claims that one measurement can explain every result.','It describes the subject without considering the conditions that affect it.','It argues that the topic has no practical applications.'],'The passage combines several related observations and explains why they should be considered together.',4);
  }
  // Daily-life texts are grouped into two or three questions per source, as in the test.
  // Academic texts combine linked facts into a longer passage with varied question types.
  function card(form, type, title, lines) {
    const rows = lines.trim().split('\n').map(line => line.split('|'));
    if (rows.length !== 5 || rows.some(row => row.length !== 3)) throw Error('Invalid card: ' + title);
    const addRows = (group, source, offset) => group.forEach(([evidence, ask, answer], i) => {
      const originalIndex = rows.findIndex(row => row[1] === ask);
      const options = [answer, ...rows.filter((_, rowIndex) => rowIndex !== originalIndex).map(row => row[2])].slice(0, 4);
      const rotation = (form + originalIndex + title.length + offset) % 4;
      options.push(...options.splice(0, rotation));
      output[form].push({type,source,ask,options,answer,why:evidence + ' → ' + answer});
    });
    if (type === 'Read in Daily Life') {
      [[rows.slice(0,3), 'Part 1'], [rows.slice(3), 'Part 2']].forEach(([group, label], part) => {
        const source = title + ' · ' + label + '\n\n' + group.map(row => row[0]).join(' ');
        addRows(group, source, part);
      });
      return;
    }
    const source = buildAcademicPassage(title, rows);
    addAcademicQuestions(form,title,rows,source);
  }
  const dailyCards = [
['Makerspace induction',`
New users should book the blue induction slot before reserving tools.|What must a first-time visitor do first?|Book an introductory session.
If you have already completed induction elsewhere, email your certificate for approval.|What can an experienced visitor do to avoid repeating training?|Submit proof of earlier training.
Collect safety glasses from the counter even if your project takes only a minute.|Which precaution applies to short jobs too?|Pick up protective eyewear.
Return unfinished wooden pieces to the numbered rack, not the workbench.|How should a visitor leave a partly finished project?|Move the piece to its storage rack.
Report a blunt blade on the yellow form so the next user will not try it.|What should a visitor do after noticing worn equipment?|Record the fault on a form.`],
['Messages about the river walk',`
Jo: The riverside gate is locked before nine, so meet by the bakery across the road.|Where should the group gather before the gate opens?|At the bakery.
Mina: The bus stop has moved around the corner because the bridge is being painted.|Where should people arriving by bus get off?|At the temporary stop around the corner.
Jo: At the first fork, take the narrow path with the heron sign.|Which route should the group follow after entering the park?|The path marked with a bird.
Mina: Anyone who wants to skip the steep section can wait at the picnic shelter.|Where can a participant avoid the climb?|At the picnic shelter.
Jo: We finish at the station café, where I have reserved the back table.|Where will the whole group meet again at the end?|At the café near the station.`],
['Community kitchen rota',`
Check the blue board for the dish assigned to your station because the printed menu is out of date.|How can a volunteer find the current assignment?|Consult the blue board.
If the portion count changes, tell Lea before measuring any rice.|What should happen before ingredients are measured for extra guests?|Notify the kitchen lead.
Place empty cardboard boxes beside the receiving door rather than in the food bin.|How should a volunteer handle delivery packaging?|Leave it by the receiving door.
Guests with food allergies should be referred to the cook with the ingredient folder.|How should a volunteer answer a question about allergens?|Direct the guest to the cook.
Before leaving, sign the closing sheet even if another team has already arrived.|What must a volunteer do at the end of a shift?|Record departure on the closing sheet.`],
['Return of the borrowed projector',`
Ali: I found the cable inside the black pouch, so leave the spare cable at home.|What should Jules do about the spare cable?|Leave it behind.
Jules: The side office is closed today; take the projector to the reception desk instead.|Where should the borrowed machine go?|To reception.
Ali: The receipt lists a case as well, so bring the grey one from the cupboard.|What else must be delivered with the projector?|The grey storage case.
Jules: Ask the receptionist to date the receipt before you leave.|What proof of return should Ali request?|A dated receipt.
Ali: I will send the receipt photo to the club treasurer tonight.|How will the treasurer learn that the return is complete?|From a photograph of the receipt.`],
['Pool timetable update',`
Lane swimmers should use the north entrance while the usual doors are being replaced.|How should regular swimmers enter the building?|Through the north entrance.
Parents collecting children after lessons should wait by the mural to keep the corridor clear.|Where should adults wait after a lesson?|Beside the mural.
Show your old membership card at the desk to exchange it free of charge.|How can a member obtain a replacement card?|Present the previous card.
The lift is available on request; press the bell below the timetable if assistance is needed.|How should a visitor request lift access?|Ring the bell near the timetable.
Lost property from last month will move to the town office on Friday.|Where should someone look for an older lost item after Friday?|At the town office.`],
['Garden meeting after the storm',`
Ruth: I photographed the fallen fence so the owner can see the damage before we move anything.|Why did Ruth take pictures?|To document the condition of the fence.
Pavel: I have marked the wettest path with cones so nobody slips during the meeting.|Why are there cones on one path?|To keep visitors away from slippery ground.
Ruth: Bring folding chairs because the benches are still wet.|Why should volunteers bring their own seats?|To avoid using damp benches.
Pavel: Please put names on the borrowed tools so we can return them correctly.|Why should tools be labelled?|To identify their owners later.
Ruth: I moved the meeting forward half an hour so we can finish in daylight.|Why will the discussion start earlier?|To have enough natural light.`],
['Archive reading room',`
Reserve maps under their catalogue numbers, since two maps may share a title.|How can a researcher request the correct map?|Use its catalogue identifier.
Leave coats in the lockers by the lift before entering the reading room.|Where should visitors put outdoor clothing?|In the lockers.
Place the supplied weights along curled edges; please do not flatten maps with your hands.|How should someone keep a rolled map open?|Use the provided weights.
If a page looks torn, alert the desk before turning it.|What should a reader do on finding damage?|Tell a staff member immediately.
For a reproduction suitable for printing, fill out the image request rather than photographing the page.|How can a reader obtain a high-quality copy?|Submit an image request.`],
['Choir rehearsal thread',`
Nina: The chapel is hosting a wedding, so Tuesday rehearsal is in the art room.|Why has the rehearsal venue changed?|Another event needs the usual room.
Omar: Bring the loose final page because the bound scores omit the ending.|Why does everyone need an extra sheet?|The printed score is incomplete.
Nina: We will practise quietly at first because the room next door is recording an interview.|Why keep the first part of rehearsal soft?|Noise could interrupt a recording.
Omar: I numbered the seats so singers can return to the same place after the break.|Why are the chairs numbered?|To preserve the arrangement after a pause.
Nina: Send me your travel plans so I can pair people for the late journey home.|Why does Nina want travel information?|To help singers find companions for the trip back.`],
['Bicycle workshop',`
Book a stand before bringing a bicycle, as the room holds only six bikes.|What should a rider do before arriving?|Reserve workspace.
Borrow a pressure gauge from the red drawer to check a tyre before adding air.|How should a rider decide whether a tyre needs air?|Measure the pressure.
For a loose brake cable, wait for the supervisor rather than riding home.|What should someone do if a brake is unsafe?|Ask the supervisor for help.
Put oily cloths in the metal bin beside the sink.|How should someone dispose of used cleaning cloths?|Use the designated metal container.
Take a photo of the job card if you want a record of the parts fitted.|How can a rider keep a list of replacements?|Photograph the work record.`],
['Setting up a book exchange',`
Eli: Use the windowsill for children's books; younger visitors can reach it.|Why was the low windowsill chosen?|Children can browse there independently.
Noor: Turn the tall shelf sideways to leave space for a wheelchair.|Why change the shelf's direction?|To keep the route accessible.
Eli: I put a pencil by the notebook so donors can list the books they bring.|Why is writing equipment provided?|To record incoming donations.
Noor: Keep one box empty because we may need to move books if it rains.|Why set a box aside?|To protect books quickly if the weather changes.
Eli: The final hour is open to everyone so the remaining books can find homes.|Why are restrictions lifted near closing time?|To distribute the books still on display.`],
['Theatre ticket exchange',`
For a different performance date, send your booking number before noon on the day before the show.|How should a customer begin a date change?|Send the booking reference in advance.
Customers needing step-free seats should telephone rather than use the seating map.|How should a customer arrange accessible seating?|Speak to the box office by phone.
Meet companions at the fountain, since the foyer must remain clear during entry.|Where should a group assemble before going in?|At the fountain outside.
Collect student-price tickets only after showing a current student card.|What should someone present for the reduced price?|Current proof of student status.
Late arrivals should follow the usher to the balcony until the first scene ends.|What should someone arriving after the curtain rises do?|Use temporary balcony seating.`],
['Planning a bird count',`
Tao: We will begin before the café opens, when there is less noise from customers.|Why start early?|To hear birds before the area gets busy.
Kim: Put the two counters on opposite banks so their views overlap less.|Why separate the observers?|To reduce repeated sightings of the same birds.
Tao: Record uncertain sightings with a question mark so we can review them later.|Why mark some entries differently?|To identify observations needing another check.
Kim: Note down the wind because it may affect how far calls carry.|Why record weather conditions?|To interpret differences in what observers hear.
Tao: Send the sheets as photographs so I can keep the original handwriting.|Why request pictures of the records?|To preserve how the notes were originally written.`],
['Ceramics pickup notice',`
Check the label colour on the shelf: orange labels identify pieces ready to take home.|How can a maker recognize a finished piece?|Look for an orange label.
If the base feels rough, ask staff for a pad before wrapping it.|What should a maker do about an uneven base?|Request a smoothing pad.
Mugs that belong to the group order go in the marked crate near the kiln.|Where should a maker leave a mug for the shared order?|In the marked crate.
A missing handle must be reported before the piece leaves the studio.|When should someone mention damage?|Before taking the piece away.
Bring an old towel for large bowls because thin tissue may tear.|What should someone use to transport a heavy bowl?|A towel from home.`],
['Host family arrangements',`
Ana: The afternoon train stops at Central, but please stay on until Meadow Road because our car is there.|Where should the guest leave the train?|At Meadow Road.
Leo: If the train is late, send a text after it leaves Central so we can time the pickup.|When should the guest report a delay?|After departing Central.
Ana: Supper is early tonight because Leo has a rehearsal at seven.|Why will the family eat earlier?|Someone has an evening commitment.
Leo: Bring indoor shoes; the hallway floor has just been painted.|Why pack another pair of shoes?|To protect a newly finished floor.
Ana: I left a spare key with our neighbour in case we miss each other.|How can the guest enter if the hosts are absent?|Collect the key next door.`],
['Photography club loan rules',`
Choose a camera by the colour on its strap because the two models look alike.|How can a member tell the models apart?|Check the strap colour.
A flashing orange light means the battery must stay on charge for longer.|What should a member do if the charger flashes orange?|Continue charging.
Use the club memory card only for the workshop, then copy your work before returning it.|How should a member preserve photographs from the workshop?|Make a personal copy.
Sign the lens out separately, even when it is already attached to the camera.|What extra action is needed for an attached lens?|Record it as a separate loan.
If rain enters the bag, bring it to the technician without switching the camera on.|What should a member do after water enters the equipment bag?|Take it to technical staff with the power off.`],
['Potluck arrangements',`
Meg: Please send the list of ingredients so guests can check what is safe for them to eat.|Why does Meg request ingredient lists?|To help guests make suitable food choices.
Ari: I will buy ice on the way because our freezer is too small for a whole bag.|Why wait until the journey to buy ice?|Storage at home is limited.
Meg: Put desserts on the side table to leave the long table free for hot dishes.|Why use a separate dessert table?|To reserve space for warm food.
Ari: Bring serving spoons; the hall supplies spoons for eating but no larger ones.|Why should guests bring utensils?|The hall lacks equipment for serving.
Meg: Claim your container before the music starts so we can clear the kitchen quietly.|Why collect containers early?|To avoid clearing up during the performance.`],
['Neighbourhood repair café',`
Describe the fault on the booking form so the coordinator can invite a suitable volunteer.|Why does the form ask for a description?|To match the fault with a volunteer.
Take a photograph before disassembling a large item so its original arrangement is recorded.|Why photograph the item first?|To remember how the parts were arranged.
Bring the instruction booklet if you have one; it may identify a hidden release catch.|Why bring the manual?|To help locate controls that are hard to see.
Leave a clear space around hot tools so other visitors can pass safely.|Why keep the bench area open?|To protect people moving nearby.
At the end, note any replacement still needed so the next session can begin without another diagnosis.|Why record unfinished work?|To avoid repeating the initial investigation.`],
['Ferry trip messages',`
Liv: Meet at Pier Three; Pier Two is reserved for deliveries until midday.|Where should the group wait for boarding?|At Pier Three.
Ivo: Keep the small paper stub because the return journey is printed on its back.|What should the group retain after boarding?|The ticket stub.
Liv: Bicycles go in the rear area, where there are straps for the crossing.|Where should a rider leave a bicycle?|In the rear storage area.
Ivo: If you feel cold, ask at the snack counter for one of the loan blankets.|How can a passenger get extra warmth?|Ask the counter staff for a blanket.
Liv: We have booked lunch for twelve, so take the direct path from the landing.|How should the group reach lunch on time?|Use the shortest route from the landing.`],
['Language exchange evening',`
Write the language you want to practise on the green side of your badge.|How should a visitor show a learning preference?|Mark the green side of the badge.
Move clockwise when the short bell rings, even if your conversation has not ended.|What should participants do at the short signal?|Change partners in the indicated direction.
Ask a host for a picture card if both speakers run out of ideas.|How can a pair restart a stalled conversation?|Request a visual prompt.
Use the small lounge for longer conversations once the timed rounds finish.|Where can participants continue talking freely?|In the smaller lounge.
Drop the badge in the tray at the exit because the holder will be reused next week.|What should participants return at the end?|The badge holder.`],
['Planning a charity run',`
Ada: Shift the water table past the bend so runners see it after the path widens.|Why move the water station?|To serve runners where there is more room.
Ben: I numbered each volunteer vest so we can tell who covered each station.|Why are the vests numbered?|To identify the volunteer assigned to a location.
Ada: Put the arrows low on the posts because the hanging branches cover the tops.|Why are signs being placed below eye level?|To keep them visible beneath the branches.
Ben: Save the spare cups for the final loop; the last group sometimes arrives after the first supplies run out.|Why reserve some cups?|To provide water for late finishers.
Ada: Bring the cash box indoors as soon as registration closes so it never stands unattended.|Why remove the cash box promptly?|To keep collected money supervised.`],
['Shared laundry notice',`
A blank screen means the washer is asleep; press the round button before choosing a programme.|How should a resident wake an idle machine?|Press the round button.
Add powder to the marked drawer, since the drum compartment is for liquid capsules.|Where should loose detergent go?|In the labelled drawer.
If the remaining time increases, leave the door shut while the load is balanced.|What should a resident do when the time display goes up?|Wait with the door closed.
Report a continuing leak using the number above the sink.|How should someone report water escaping from a machine?|Call the posted number.
Collect clean clothes within ten minutes so the next person can use the washer.|What should a resident do when the cycle finishes?|Remove the load promptly.`],
['Community mural thread',`
Mae: Bring colour samples to the actual wall because morning light changes their appearance.|Why compare colours outdoors?|To judge them under the conditions of the site.
Dan: Mark the drainpipe on the drawing so the lettering does not disappear behind it.|Why add the pipe to the plan?|To prevent a word from being partly hidden.
Mae: Use chalk for the first outline because neighbours may suggest changes.|Why draw in chalk initially?|To allow easy revision.
Dan: Keep the first row plain because bicycles usually cover that part of the wall.|Why avoid elaborate detail near the bottom?|It would often be blocked from view.
Mae: Photograph each stage so the school can show how the finished picture developed.|Why make a series of photographs?|To document the creative process.`],
['Farm produce collection',`
Use the collection code from your confirmation message to open the outer gate.|How should a customer enter the pickup area?|Enter the code from the confirmation.
Match the number on the crate to your order before taking any produce.|How can customers avoid taking another order?|Compare the two numbers.
Leave unwanted herbs on the swap shelf rather than opening a different crate.|How should a customer handle an unwanted bunch?|Place it on the exchange shelf.
Report bruised fruit that evening with a picture so staff can identify the affected batch.|How should a customer document damaged produce?|Send a photograph that day.
Flatten empty boxes and slide them under the bench during your next visit.|How should customers return packaging?|Fold it and put it beneath the bench.`],
['Preparing a film night',`
Sam: Test the film with the curtains open to find out whether late daylight hides the subtitles.|Why test the room before dark?|To check whether viewers can read the captions.
Iris: Leave the middle aisle free so the usher can reach both sides.|Why avoid seating people in the centre aisle?|To allow staff to move through the room.
Sam: Put the discussion cards on seats before the screening so handing them out will not interrupt the ending.|Why distribute the cards early?|To avoid disturbing the final moments.
Iris: Keep the receipt for the speaker cable because the society can refund it.|Why should Sam keep the receipt?|To claim the cost of an item.
Sam: Ask for programme ideas in the exit survey so even people leaving early can contribute.|Why collect suggestions at the door?|To include the views of people who leave before discussion.`],
  ];
  dailyCards.forEach(([title, rows], i) => card(i, 'Read in Daily Life', title, rows));
  academicReadingCards.forEach(([title, rows], i) => card(i, 'Read an Academic Passage', title, rows));
  academicReadingCards2.forEach(([title, rows], i) => card(i, 'Read an Academic Passage', title, rows));
  academicReadingCards3.forEach(([title, rows], i) => card(i, 'Read an Academic Passage', title, rows));
  return output;
})();

// Keep the previous published Reading slots available for unversioned attempts.
const legacyReading20261126 = {"sources":["The topic of urban trees illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Trees cool cities by blocking sunlight and releasing water vapour. Evaporation takes heat from surrounding air. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. A street between tall buildings may already receive little direct sunlight. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Researchers compare streets with similar building layouts to isolate the effect of vegetation. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. A newly planted tree has a smaller crown than a mature tree. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Cooling varies with local water availability because drought can reduce evaporation. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The subject of glacier records offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Snow accumulates in layers that gradually compress into ice. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. Air bubbles trapped in ice preserve samples of earlier atmospheres. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Dust and chemical traces can provide evidence of volcanic events. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. Ice near the bottom has often been deformed by movement and pressure. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Scientists compare several indicators rather than relying on one measurement. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","The study of cloud formation depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Warm moist air can rise and cool as pressure decreases. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. As air cools, it may reach conditions in which water vapour condenses. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Tiny particles in the atmosphere can provide surfaces for droplets to form. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Cloud droplets are initially too small to fall rapidly as precipitation. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Rain can develop when droplets or ice particles grow sufficiently large. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of memory and retrieval helps explain how information is acquired, stored, or interpreted. Researchers look beyond immediate performance to understand what happens across repeated experiences. Rereading can make sentences feel familiar without making their information easy to recall. Researchers therefore distinguish between recognising something when it is presented and recalling it without an immediate prompt. Students who retrieve facts from memory often retain them longer than those who only reread. Repeated observations can show whether the benefit lasts beyond the first attempt or disappears after a short period. Initial understanding remains important because learners need meaningful material to retrieve. The timing of practice also matters, since immediate repetition and delayed retrieval place different demands on memory. Feedback corrects errors that could otherwise be repeated. Together, these findings suggest that effective learning involves both the quality of information and the conditions under which it is used. Spacing retrieval attempts across several days increases the opportunity to practise after forgetting begins. The process depends on what a learner already knows, because new information is easier to organise when it has a meaningful connection. The evidence therefore supports a broader view in which understanding, timing, and repeated use all contribute to the final result. The surrounding context influences how each factor should be interpreted.","The study of insect pollination depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Many flowering plants transfer pollen through visiting animals. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. A flower's shape can make nectar easier for certain insects to reach. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Plants may flower at different times, reducing competition for pollinators. Repeating the observation can reveal whether the same pattern appears under comparable conditions. A visitor that collects nectar without touching reproductive structures may transfer little pollen. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Monitoring fruit production helps assess whether pollen transfer was sufficient. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of archaeological layers depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Sediments can accumulate over earlier human activity and preserve objects at different depths. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Undisturbed lower deposits are generally older than layers above them. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Later construction or animal burrows can move objects between layers. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Archaeologists record the relationships between finds and surrounding deposits. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Independent dating methods can test interpretations based on layering. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of river sediment illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. When a river enters a wide lake, its current often slows as water spreads. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Sand settles faster than fine suspended particles under similar conditions. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Accumulated deposits can gradually build a delta. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Waves can redistribute newly deposited particles along the shore. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Strong coastal currents may remove sediment faster than the river supplies it. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The subject of public clocks shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates. Before standard time, towns often set clocks according to local solar noon. A small change in shape or material can alter the way forces, heat, or movement are distributed through the system. Railway services connected towns and required reliable timetables. Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale. Adopting a common time reduced ambiguity for passengers. The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use. Local noon could then differ from the clock's noon. For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation. The transition required coordination among businesses and public institutions. The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first. Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another. The surrounding context influences how each factor should be interpreted.","The topic of wetland water treatment illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Water passing through wetlands can slow as it moves among plants. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Slower water allows some suspended particles to settle. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Plants and microorganisms can take up or transform certain nutrients. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Wetlands have limited capacity and may not handle every pollutant effectively. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Monitoring inflow and outflow helps determine actual treatment performance. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The study of borrowed words demonstrates that meaning depends on more than isolated words or signals. Context, shared knowledge, and the expectations of an audience all influence interpretation. A borrowed word can develop a narrower meaning in the receiving language. Researchers also consider what the listener already knows, since shared knowledge can make an incomplete message understandable. Words introduced through trade may become associated with particular imported goods. These details show why communication is best studied in context rather than as a list of separate expressions. Different communities sometimes adapt the same term in different ways. Meaning is shaped not only by individual words but also by the situation in which speakers choose and interpret them. Pronunciation may change to fit sounds familiar to speakers. A phrase that appears clear in isolation may carry a different implication when it is placed in a longer exchange. Repeated use over generations can establish the new meaning. Comparing several examples helps distinguish a stable pattern from a choice that depends on a particular speaker or audience. A contextual approach makes it easier to distinguish what a message says from what a listener or reader understands. The surrounding context influences how each factor should be interpreted.","The topic of water filtration illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. A coarse screen removes leaves and other large objects from water. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Fine sand filters can trap smaller suspended particles. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Some dissolved substances pass through ordinary particle filters. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Disinfection addresses microorganisms using a separate process. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Water quality testing determines whether the complete treatment meets its objective. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The study of visual attention depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. People cannot process every feature of a complex scene with equal detail. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. A sudden movement may attract attention even when unrelated to a task. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Knowledge of a task can guide observers toward relevant regions of a scene. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Focusing on one object can make a visible change elsewhere go unnoticed. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Experiments compare viewing behaviour under different instructions. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of passive cooling depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. During a hot afternoon, exterior shutters prevent sunlight from reaching indoor surfaces. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. In a climate with cool nights, ventilation can release heat stored in walls. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. If outdoor air stays warm, night ventilation offers little cooling. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Insulated walls slow heat transfer between inside and outside. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Designers must consider noise and pollution before relying on open windows. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of the printing process depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Movable type allowed individual characters to be rearranged for new pages. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Preparing a page still required careful alignment of the type. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Once a page was assembled, many impressions could be made. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Errors discovered late might affect several already printed sheets. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. The economic benefit increased when many copies shared the same setup cost. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of tidal energy depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Tides rise and fall partly because of gravitational interactions involving the Moon and Sun. Repeating the observation can reveal whether the same pattern appears under comparable conditions. A tidal turbine extracts energy from flowing water. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Tidal schedules are relatively predictable compared with many weather-driven processes. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. The speed and direction of currents can vary during the tidal cycle. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Installation sites must also be evaluated for effects on navigation and marine habitats. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of citizen science depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Volunteer observations can cover areas a small research team cannot visit frequently. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Observers often visit places near roads more frequently than remote locations. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Brightly coloured species may be reported more often than inconspicuous ones. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Recording search duration helps researchers interpret the number of observations. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Systematic surveys can provide an independent check on volunteer findings. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of coastal dunes depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Wind can carry dry sand from a beach inland. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Vegetation slows near-surface wind and traps moving grains. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Roots may help stabilise accumulated material. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Foot traffic can damage dune vegetation. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Raised paths allow access while limiting disturbance. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted. Such comparisons help readers understand both the main idea and the limits of the explanation.","The topic of plant dormancy illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Some seeds do not germinate immediately even when exposed to water. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Certain seeds require a period of cold before germination becomes possible. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. This requirement can reduce germination before an unfavourable winter. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Other species respond to heat, light or changes in the seed coat. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Dormancy spreads the risk that all seeds will germinate during a brief unsuitable period. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The topic of musical expectation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. Repeated rhythmic patterns lead listeners to expect certain events. A change that seems minor to the creator may influence how an audience understands the whole work. Composers can postpone an expected chord to sustain tension. Comparing versions can reveal which features are essential and which can change without altering the central effect. A surprising ending stands out when the preceding pattern is strong. The setting in which an object is displayed or performed may also influence the way people respond to it. Familiarity with a musical tradition shapes what listeners anticipate. This makes careful observation important, because interpretation involves both the material itself and the context around it. A listener can recognise a regular beat without knowing formal musical notation. The final impression depends on how individual elements work together, rather than on the presence of any single feature. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","The study of thermal mass depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Dense materials such as stone can absorb heat during a warm period. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Later, stored heat can be released as the surroundings cool. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. This effect delays temperature changes rather than eliminating heat transfer. Repeating the observation can reveal whether the same pattern appears under comparable conditions. In a building that never cools at night, stored heat may accumulate. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Designers combine thermal mass with shading and ventilation when appropriate. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of demand forecasting depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Retailers use past sales to estimate how many goods they will need. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Sales can rise predictably during holidays or particular seasons. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. A sudden promotion may change sales independently of usual seasonal trends. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Forecasts based only on average sales may miss temporary peaks. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Forecast errors should be measured and used to revise planning methods. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of decomposition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Bacteria and fungi break down organic matter, releasing nutrients. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Very dry soil can limit microbial activity. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Waterlogged soil may contain too little oxygen for some decomposers. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Temperature affects the rate of many biological reactions. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. The same quantity of leaves can decay at different rates in different gardens. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of learning a second language demonstrates that meaning depends on more than isolated words or signals. Context, shared knowledge, and the expectations of an audience all influence interpretation. Learners may understand a word before being able to produce it spontaneously. A phrase that appears clear in isolation may carry a different implication when it is placed in a longer exchange. Repeated encounters with words in meaningful contexts strengthen associations. Comparing several examples helps distinguish a stable pattern from a choice that depends on a particular speaker or audience. Speaking requires rapid access to vocabulary while organising grammar. Researchers also consider what the listener already knows, since shared knowledge can make an incomplete message understandable. Short repeated conversations allow familiar expressions to become easier to retrieve. These details show why communication is best studied in context rather than as a list of separate expressions. Feedback can help learners notice forms they repeatedly misuse. Meaning is shaped not only by individual words but also by the situation in which speakers choose and interpret them. A contextual approach makes it easier to distinguish what a message says from what a listener or reader understands. The surrounding context influences how each factor should be interpreted.","The topic of bird song learning illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Some birds develop their songs by listening to adult birds. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Young birds may practise incomplete versions before producing a stable pattern. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Song patterns can vary between populations of the same species. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Birds deprived of typical song exposure may develop altered vocalisations. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Inherited traits and experience can both influence the resulting song. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The subject of historical maps shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates. Maps are designed for particular purposes rather than recording every feature. The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use. Military maps may emphasise hills and routes important to movement. For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation. Commercial maps often give ports and markets greater prominence. The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first. Blank spaces may reflect incomplete knowledge rather than empty land. A small change in shape or material can alter the way forces, heat, or movement are distributed through the system. Comparing maps with written records can reveal whether a change was real or representational. Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale. Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another. The surrounding context influences how each factor should be interpreted.","The study of lichen communities depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Lichens consist of fungi associated with photosynthetic partners. Repeating the observation can reveal whether the same pattern appears under comparable conditions. The photosynthetic partner produces organic compounds using light. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. The fungus provides structure and helps retain moisture. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Some lichens grow on exposed rock with little soil. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Lichen sensitivity to air pollutants varies among species. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of recycling materials depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Collected recyclable materials are often separated according to composition. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Food residue can contaminate a batch of recyclable paper. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Some materials can lose useful properties during repeated processing. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Designing products with easily separated components can improve recovery. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. The environmental value of recycling also depends on transport and processing requirements. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of animal navigation illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Migrating animals may use several sources of directional information. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. A bird can orient by the sun when it is visible. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Clouds can prevent direct observation of the sun. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. An animal may still navigate after one cue is removed by relying on another. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Experiments should investigate how cues interact as well as their separate effects. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The study of mechanical gears depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Two meshing gears rotate as their teeth engage. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A smaller driving gear can turn a larger gear more slowly. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. The slower driven gear can provide greater torque in an ideal arrangement. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Friction and deformation cause some energy losses in real systems. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Engineers choose gear ratios to match a machine's load and operating speed. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of mountain climates illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Air temperature generally decreases with elevation in the lower atmosphere. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Moist air forced up a mountain can cool and produce precipitation. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Air descending on the opposite slope can warm and become relatively drier. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Slope orientation influences exposure to sunlight. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Mountain environments can vary considerably across short distances. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The subject of digital archives offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Digitisation allows people far from an archive to consult its documents. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Automated recognition makes large collections searchable. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. Damaged paper and irregular handwriting can produce recognition errors. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Images of original pages allow uncertain readings to be inspected. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. A search index is useful for locating evidence but cannot replace original documents entirely. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","The topic of tree rings illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Many trees in seasonal climates produce distinguishable growth rings. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Ring width can vary with water availability and other environmental factors. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Researchers compare overlapping ring patterns from different trees. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Local damage can alter growth independently of regional climate. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Combining multiple samples helps identify signals shared across a region. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The topic of textile weaving can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. Woven fabric contains lengthwise threads crossed by threads running across them. The setting in which an object is displayed or performed may also influence the way people respond to it. The tension of the lengthwise threads affects the regularity of the weave. This makes careful observation important, because interpretation involves both the material itself and the context around it. Changing the interlacing pattern can alter fabric strength and appearance. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Fibre choice influences moisture absorption and flexibility. A change that seems minor to the creator may influence how an audience understands the whole work. A designer chooses both fibre and pattern to suit the intended application. Comparing versions can reveal which features are essential and which can change without altering the central effect. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","The study of meadow competition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Plants in dense meadows compete for light, water and nutrients. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Tall plants may intercept sunlight before it reaches shorter plants. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Some short plants begin growing before taller neighbours develop a canopy. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Shade-tolerant species can persist beneath taller vegetation. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Changing mowing schedules alters the times when sunlight reaches different species. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of refrigeration cycles depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. A refrigerant evaporates at low pressure while absorbing heat from its surroundings. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. A compressor raises the pressure and temperature of the vapour. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. The hot refrigerant rejects heat in a condenser and becomes liquid. Repeating the observation can reveal whether the same pattern appears under comparable conditions. An expansion device lowers pressure before the evaporator. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Electrical input enables heat transfer from a cooler area to a warmer one. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of erosion and soil illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Rain striking bare soil can detach small particles. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Runoff can transport detached material downslope. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Plant cover reduces direct impact and can slow runoff. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Steep slopes can increase the speed of flowing water. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Land management can reduce loss by maintaining cover and interrupting flow paths. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The topic of museum interpretation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A museum label has limited space, so curators must select information. Comparing versions can reveal which features are essential and which can change without altering the central effect. Specialist labels can assume knowledge that casual visitors lack. The setting in which an object is displayed or performed may also influence the way people respond to it. A short introduction can present the essential context. This makes careful observation important, because interpretation involves both the material itself and the context around it. Optional panels or guides can provide more detailed explanations. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Layered information allows visitors to choose how deeply to explore a subject. A change that seems minor to the creator may influence how an audience understands the whole work. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","The study of population sampling depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers often cannot measure every individual in a large population. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Random selection can reduce systematic differences in who is included. Repeating the observation can reveal whether the same pattern appears under comparable conditions. A small sample may vary considerably by chance. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A large biased sample can still give misleading results. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Researchers report uncertainty and describe their selection method. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of museum object provenance can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. An object's provenance records its history of ownership and movement. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Receipts, inventories and correspondence may provide evidence of transfers. A change that seems minor to the creator may influence how an audience understands the whole work. A gap in the record can create uncertainty about a period of the object's history. Comparing versions can reveal which features are essential and which can change without altering the central effect. The same object may have different names in records from different periods. The setting in which an object is displayed or performed may also influence the way people respond to it. Researchers compare several identifying features to establish whether documents refer to the same object. This makes careful observation important, because interpretation involves both the material itself and the context around it. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","The study of battery storage depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Solar generation depends on sunlight, while electricity demand follows human activities. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Batteries can absorb surplus energy and release it later. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Capacity describes the amount of energy that can be stored. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Power describes the rate at which energy is delivered. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. A low-power battery may not meet a brief large load despite having sufficient stored energy. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of paper conservation depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Paper can become brittle as chemical reactions break down its fibres. Repeating the observation can reveal whether the same pattern appears under comparable conditions. High humidity may encourage mould growth. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Exposure to light can cause fading in sensitive pigments. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Handling fragile pages can produce tears even when the text remains legible. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Providing digital copies can reduce the need to consult originals repeatedly. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of urban heat islands depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Built surfaces can absorb sunlight and store heat during the day. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Some stored heat is released after sunset, keeping urban areas relatively warm. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Reduced vegetation can limit cooling from evaporation. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Wind and building arrangements influence local air movement. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Researchers use measurements at several sites to identify patterns rather than assuming one temperature represents a city. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of coral bleaching illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Many reef-building corals receive part of their energy from microscopic algae. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Unusually warm water can disrupt the relationship between coral and algae. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Loss of many algae causes the coral to become pale. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Corals can recover if stressful conditions end soon enough. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Prolonged heat can increase mortality by reducing the coral's energy supply. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The topic of animal communication illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Animals can communicate through sounds, scents and visual displays. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Sound can travel when vegetation blocks a direct view. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Chemical signals may persist after the animal has left. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Visual signals may be effective over short distances in good light. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Signal choice depends on the environment and the intended receiver. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The study of information compression depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Digital files can sometimes be represented using fewer bits by exploiting patterns. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Lossless compression allows the exact original data to be reconstructed. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Lossy compression may remove details that are less important for a particular purpose. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Different files compress to different degrees depending on their contents. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Selecting a method depends on whether exact reconstruction is required. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of experimental controls depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers may divide similar plants into a treated and untreated group. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Both groups receive comparable light and water. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. The untreated group provides a reference for normal development. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Without a control, favourable weather could be mistaken for a treatment effect. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A control improves inference but does not eliminate all uncertainty. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of composting heat depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Microorganisms release heat as they decompose organic material. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. A sufficiently large pile retains more generated heat than a thin layer. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Turning compost can introduce oxygen into compacted material. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Excess moisture can fill air spaces and limit oxygen movement. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Temperature gradually falls when readily decomposed material becomes scarce. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of flowering timing depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Many plants respond to the seasonal duration of daylight. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Temperature also affects the speed of development in many species. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Different species can respond to different combinations of cues. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Changes in flowering time can alter overlap with insect activity. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Long-term records allow researchers to separate seasonal variation from longer trends. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of sound transmission depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Sound passes between rooms through air gaps and solid structures. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Sealing gaps around a door reduces some airborne sound. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Footsteps may transmit vibration through floors despite a sealed door. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A resilient layer beneath flooring can reduce vibration transfer. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Diagnosing the source and pathway helps select an appropriate treatment. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of cartographic projections can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A flat map represents part or all of Earth's curved surface. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Every global projection introduces some distortion. A change that seems minor to the creator may influence how an audience understands the whole work. Some projections preserve relative areas while altering shapes. Comparing versions can reveal which features are essential and which can change without altering the central effect. Other designs favour accurate angles for particular navigation tasks. The setting in which an object is displayed or performed may also influence the way people respond to it. Users should consider the property relevant to the question they are asking. This makes careful observation important, because interpretation involves both the material itself and the context around it. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","The subject of building foundations shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates. A foundation distributes structural loads to the ground beneath a building. For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation. Soils vary in their ability to carry loads without excessive movement. The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first. Uneven settlement can distort a structure even when the total load is moderate. A small change in shape or material can alter the way forces, heat, or movement are distributed through the system. Deep foundations can transfer loads to more suitable layers below the surface. Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale. Foundation selection depends on ground conditions and the building's loads. The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use. Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another. The surrounding context influences how each factor should be interpreted.","The study of seasonal wetlands depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Some wetlands fill in rainy months and dry later in the year. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Fish may be unable to survive the dry period. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Reduced fish predation can benefit some amphibian larvae. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Permanent flooding may allow fish populations to establish. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Conservation may require protecting natural flooding and drying patterns. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of light and photosynthesis depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Plants use light energy to support the production of organic compounds. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. At low illumination, increasing light can increase photosynthetic rate. Repeating the observation can reveal whether the same pattern appears under comparable conditions. At higher illumination, another resource may become limiting. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Carbon dioxide availability and temperature can influence the process. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. A measured response must be interpreted in relation to the conditions of the experiment. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The subject of historical trade routes offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Traders often transported goods along routes shaped by geography and available infrastructure. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Ports could link maritime transport with inland routes. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. Some goods passed through several intermediaries before reaching buyers. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Trade routes could spread techniques and ideas as well as merchandise. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. Changes in political conditions or transport technology could redirect trade flows. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","The study of price signals depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Scarcity can raise a good's price when demand remains strong. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Higher prices may encourage buyers to consume less. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Producers may expand output when prices rise. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Capacity expansion takes time, so supply may not rise immediately. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Consumers with few alternatives may find it difficult to reduce use. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The subject of oral histories offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Interviews can record experiences that were not documented in official records. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Memory can change as people reinterpret events over time. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. Different participants may recall the same event from different perspectives. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. An interviewer's questions can influence which details are discussed. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Historians compare testimony with other evidence while preserving its personal meaning. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","The study of noise and wildlife depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Human activities introduce sound into many natural habitats. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Masking occurs when one sound makes another harder to detect. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Some animals adjust the timing or frequency of their calls. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Responses differ across species and noise conditions. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Researchers compare behaviour in quieter and noisier settings while considering habitat differences. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of colour perception can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A white object reflects different light under different lamps. This makes careful observation important, because interpretation involves both the material itself and the context around it. The visual system uses nearby surfaces as contextual clues. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Colour constancy helps objects look similar across lighting conditions. A change that seems minor to the creator may influence how an audience understands the whole work. When clues are absent, observers can disagree about the colour of an image. Comparing versions can reveal which features are essential and which can change without altering the central effect. Perceived colour reflects both incoming light and assumptions about the light source. The setting in which an object is displayed or performed may also influence the way people respond to it. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","The study of habitat corridors depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Roads and development can separate formerly connected habitats. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Small isolated populations may have limited opportunities to exchange genes. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Corridors can provide routes for movement between patches. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. A corridor must contain conditions suitable for the species using it. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Monitoring movement helps evaluate whether a connection works. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of optical lenses depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. A converging lens bends parallel light rays toward a focal region. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Focal length describes the distance associated with the lens's focusing power. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Changing object distance affects the location and size of an image. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Lens shape and refractive properties determine how light bends. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Multiple lenses can be combined to reduce some imaging imperfections. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of ocean circulation depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Winds, Earth's rotation and continent shapes influence surface currents. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Water density depends partly on salinity and temperature. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Cold salty water may sink when it is denser than surrounding water. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Currents transport heat and dissolved substances over large distances. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Several forces operate together, so responses to changes can be complex. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of ceramic materials depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Clay contains water that must leave during drying. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Uneven drying can cause different parts to shrink at different rates. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Firing causes changes that make ceramic pieces harder and more stable. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Glazes can change the appearance and surface properties of a piece. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Controlled heating and cooling reduce the risk of thermal stress. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of river restoration illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Straightened channels can carry water rapidly through a landscape. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Reconnecting a river with parts of its floodplain allows water to spread during high flows. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Channel features such as pools and gravel beds provide varied habitats. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Restoration outcomes depend on upstream conditions and sediment supply. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Monitoring over several seasons can reveal whether desired changes persist. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","Research into transport networks often focuses on the relationship between individual decisions and the wider setting. Patterns become clearer when several groups or situations are compared. A fast train can save little time if the connecting bus requires a long wait. Researchers often compare several groups to determine whether the result reflects a general tendency or a local situation. Coordinating departures can reduce waiting without changing vehicle speed. The information available to participants can influence their choices, even when the formal rules remain unchanged. Very tight transfers are vulnerable to late arrivals. Observations made at one moment may overlook changes that occur as people become familiar with a new system. Extra transfer time can absorb ordinary delays. This is why a useful explanation considers both the stated rules and the way people actually behave. Effective planning balances speed and reliability across the complete journey. People do not respond to an arrangement in exactly the same way, so patterns must be interpreted with attention to individual circumstances. The examples demonstrate that general conclusions are strongest when they account for differences between people and circumstances. The surrounding context influences how each factor should be interpreted.","The study of scientific models depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. A model simplifies a system to focus on selected relationships. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Assumptions determine which conditions the model represents. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Predictions can be compared with observations to evaluate performance. Repeating the observation can reveal whether the same pattern appears under comparable conditions. A useful model may be inaccurate outside the conditions for which it was designed. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Revising a model when new evidence appears is a normal scientific process. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of instrument calibration depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Measuring instruments can produce readings that differ from known reference values. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Calibration compares instrument readings with a suitable standard. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. A correction can account for a consistent difference. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Instrument behaviour can change with age or operating conditions. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Recording calibration results helps users judge measurement reliability. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The topic of seed preservation illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Seed banks store samples of plant diversity for possible future use. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Low temperature and controlled moisture can extend seed survival. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Different species vary in how long seeds remain viable. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Germination tests determine whether seeds can still begin growing. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Growing new plants to replace old seeds must be planned to retain rare genetic traits. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","The study of lake oxygen depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Surface water can exchange oxygen with the atmosphere. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. During warm periods, differences in water temperature can limit vertical mixing. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Decomposition consumes oxygen in deeper water. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Seasonal cooling may allow layers to mix again. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Fish distributions can change when oxygen levels become unsuitable. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of bookbinding depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Printed sheets can be folded and grouped into sections. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Sewing sections together can create a flexible book structure. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Adhesive binding can join page edges without sewing. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Paper stiffness and binding design affect how easily a book opens. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Bindings should suit the expected use and desired durability of a book. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","The study of scientific uncertainty depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers often report ranges instead of a single exact prediction. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A narrow estimate can imply more precision than the evidence allows. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. A central estimate communicates the most representative expectation. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Explaining sources of uncertainty helps readers understand limitations. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Uncertainty about an exact result is not the same as knowing nothing about a process. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","Research into library classification often focuses on the relationship between individual decisions and the wider setting. Patterns become clearer when several groups or situations are compared. Classification systems group resources by subject to support discovery. The information available to participants can influence their choices, even when the formal rules remain unchanged. A book covering several subjects may fit more than one category. Observations made at one moment may overlook changes that occur as people become familiar with a new system. A catalogue can record several subject terms for one physical item. This is why a useful explanation considers both the stated rules and the way people actually behave. Physical shelving still requires a chosen location. People do not respond to an arrangement in exactly the same way, so patterns must be interpreted with attention to individual circumstances. Search tools complement shelf arrangement by supporting alternative routes to the same resource. Researchers often compare several groups to determine whether the result reflects a general tendency or a local situation. The examples demonstrate that general conclusions are strongest when they account for differences between people and circumstances. The surrounding context influences how each factor should be interpreted.","The study of peer review depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers often submit manuscripts to journals for evaluation by specialists. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Reviewers can identify unclear methods, unsupported claims or missing context. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Authors may revise their work in response to criticism. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Reviewers do not normally repeat the entire study themselves. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Published findings remain open to further testing and debate. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted."],"slots":{"0":{"35":{"type":"Read an Academic Passage","ask":"How does evaporation affect nearby air?","options":["Young trees cast less shade.","It removes heat from the air.","The buildings already provide shade.","To reduce the influence of existing shade."],"answer":"It removes heat from the air.","why":"Trees cool cities by blocking sunlight and releasing water vapour. Evaporation takes heat from surrounding air. → It removes heat from the air.","sourceIndex":0},"36":{"type":"Read an Academic Passage","ask":"In the passage, the word \"context\" is closest in meaning to...","options":["The circumstances surrounding an event or process.","A result measured at the end of a process.","A tool used to record information.","A prediction about what may happen."],"answer":"The circumstances surrounding an event or process.","why":"In this context, \"context\" means the circumstances surrounding an event or process.","sourceIndex":0},"37":{"type":"Read an Academic Passage","ask":"What can be inferred about urban trees from the detail that researchers compare streets with similar building layouts to isolate the effect of vegetation.?","options":["It removes heat from the air.","The buildings already provide shade.","Young trees cast less shade.","To reduce the influence of existing shade."],"answer":"To reduce the influence of existing shade.","why":"Researchers compare streets with similar building layouts to isolate the effect of vegetation. This supports the inference: To reduce the influence of existing shade.","sourceIndex":0},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention a newly planted tree has a smaller crown than a mature tree?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":0},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how urban trees is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how urban trees is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":0},"40":{"type":"Read an Academic Passage","ask":"How do annual snow deposits become part of a glacier?","options":["Their original arrangement may be distorted.","Pressure compacts them.","The composition of past air.","Particles and chemical residues."],"answer":"Pressure compacts them.","why":"Snow accumulates in layers that gradually compress into ice. → Pressure compacts them.","sourceIndex":1},"41":{"type":"Read an Academic Passage","ask":"In the passage, the word \"context\" is closest in meaning to...","options":["The circumstances surrounding an event or process.","A result measured at the end of a process.","A tool used to record information.","A prediction about what may happen."],"answer":"The circumstances surrounding an event or process.","why":"In this context, \"context\" means the circumstances surrounding an event or process.","sourceIndex":1},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about glacier records from the detail that dust and chemical traces can provide evidence of volcanic events.?","options":["Pressure compacts them.","The composition of past air.","Their original arrangement may be distorted.","Particles and chemical residues."],"answer":"Particles and chemical residues.","why":"Dust and chemical traces can provide evidence of volcanic events. This supports the inference: Particles and chemical residues.","sourceIndex":1},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention ice near the bottom has often been deformed by movement and pressure?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":1},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how glacier records is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how glacier records is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":1},"45":{"type":"Read an Academic Passage","ask":"Why does rising air often cool?","options":["Their small size limits falling speed.","It expands under lower pressure.","Cooling to saturation.","They help initiate droplet formation."],"answer":"It expands under lower pressure.","why":"Warm moist air can rise and cool as pressure decreases. → It expands under lower pressure.","sourceIndex":2},"46":{"type":"Read an Academic Passage","ask":"In the passage, the word \"context\" is closest in meaning to...","options":["The circumstances surrounding an event or process.","A result measured at the end of a process.","A tool used to record information.","A prediction about what may happen."],"answer":"The circumstances surrounding an event or process.","why":"In this context, \"context\" means the circumstances surrounding an event or process.","sourceIndex":2},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about cloud formation from the detail that tiny particles in the atmosphere can provide surfaces for droplets to form.?","options":["It expands under lower pressure.","Cooling to saturation.","Their small size limits falling speed.","They help initiate droplet formation."],"answer":"They help initiate droplet formation.","why":"Tiny particles in the atmosphere can provide surfaces for droplets to form. This supports the inference: They help initiate droplet formation.","sourceIndex":2},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention cloud droplets are initially too small to fall rapidly as precipitation?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":2},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how cloud formation is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how cloud formation is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":2}},"1":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about memory and retrieval from the detail that initial understanding remains important because learners need meaningful material to retrieve.?","options":["To prevent errors from becoming established.","They need meaningful information to recall.","Recognition may be mistaken for independent recall.","Improved long-term retention."],"answer":"They need meaningful information to recall.","why":"Initial understanding remains important because learners need meaningful material to retrieve. This supports the inference: They need meaningful information to recall.","sourceIndex":3},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention feedback corrects errors that could otherwise be repeated?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":3},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how memory and retrieval is shaped by several connected factors and why context matters."],"answer":"It explains how memory and retrieval is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":3},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about insect pollination from the detail that plants may flower at different times, reducing competition for pollinators.?","options":["Moving pollen between flowers.","It favours insects with suitable bodies.","Contact with the relevant structures is needed.","Less overlap in demand for visitors."],"answer":"Less overlap in demand for visitors.","why":"Plants may flower at different times, reducing competition for pollinators. This supports the inference: Less overlap in demand for visitors.","sourceIndex":4},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention a visitor that collects nectar without touching reproductive structures may transfer little pollen?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":4},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how insect pollination is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how insect pollination is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":4},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about archaeological layers from the detail that later construction or animal burrows can move objects between layers.?","options":["Disturbance can relocate material.","Later deposits cover earlier remains.","The order of deposition.","It helps reconstruct how material accumulated."],"answer":"Disturbance can relocate material.","why":"Later construction or animal burrows can move objects between layers. This supports the inference: Disturbance can relocate material.","sourceIndex":5},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention archaeologists record the relationships between finds and surrounding deposits?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":5},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how archaeological layers is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how archaeological layers is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":5}},"2":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about river sediment from the detail that accumulated deposits can gradually build a delta.?","options":["Fine sediment.","Wave-driven movement.","Material collects over time.","The current loses speed."],"answer":"Material collects over time.","why":"Accumulated deposits can gradually build a delta. This supports the inference: Material collects over time.","sourceIndex":6},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention waves can redistribute newly deposited particles along the shore?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":6},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how river sediment is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how river sediment is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":6},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about public clocks from the detail that adopting a common time reduced ambiguity for passengers.?","options":["They used local observations.","Scheduled travel between places.","Clock time no longer exactly followed the local sun.","Consistent departure information."],"answer":"Consistent departure information.","why":"Adopting a common time reduced ambiguity for passengers. This supports the inference: Consistent departure information.","sourceIndex":7},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention local noon could then differ from the clock's noon?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":7},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how public clocks is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how public clocks is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":7},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about wetland water treatment from the detail that plants and microorganisms can take up or transform certain nutrients.?","options":["Its removal capacity is finite.","Biological uptake and transformation.","Its speed may decrease.","Solids can deposit."],"answer":"Biological uptake and transformation.","why":"Plants and microorganisms can take up or transform certain nutrients. This supports the inference: Biological uptake and transformation.","sourceIndex":8},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention wetlands have limited capacity and may not handle every pollutant effectively?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":8},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how wetland water treatment is shaped by several connected factors and why context matters."],"answer":"It explains how wetland water treatment is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":8}},"3":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about borrowed words from the detail that different communities sometimes adapt the same term in different ways.?","options":["Speakers adapt it to their sound system.","Local patterns of use.","A reduction in the range of meanings.","It provides a context for borrowing."],"answer":"Local patterns of use.","why":"Different communities sometimes adapt the same term in different ways. This supports the inference: Local patterns of use.","sourceIndex":9},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention pronunciation may change to fit sounds familiar to speakers?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":9},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how borrowed words is shaped by several connected factors and why context matters."],"answer":"It explains how borrowed words is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":9},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about water filtration from the detail that some dissolved substances pass through ordinary particle filters.?","options":["Large debris.","To capture smaller solids.","Particle removal alone may not make water microbiologically safe.","Dissolved contaminants may persist."],"answer":"Dissolved contaminants may persist.","why":"Some dissolved substances pass through ordinary particle filters. This supports the inference: Dissolved contaminants may persist.","sourceIndex":10},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention disinfection addresses microorganisms using a separate process?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":10},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how water filtration is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how water filtration is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":10},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about visual attention from the detail that knowledge of a task can guide observers toward relevant regions of a scene.?","options":["Processing resources are limited.","An abrupt visual change.","Other changes may be missed.","They direct attention to likely locations."],"answer":"They direct attention to likely locations.","why":"Knowledge of a task can guide observers toward relevant regions of a scene. This supports the inference: They direct attention to likely locations.","sourceIndex":11},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention focusing on one object can make a visible change elsewhere go unnoticed?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":11},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how visual attention is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how visual attention is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":11}},"4":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about passive cooling from the detail that if outdoor air stays warm, night ventilation offers little cooling.?","options":["They block solar heating.","To remove stored warmth.","To reduce heat flow.","When nights remain hot."],"answer":"When nights remain hot.","why":"If outdoor air stays warm, night ventilation offers little cooling. This supports the inference: When nights remain hot.","sourceIndex":12},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention insulated walls slow heat transfer between inside and outside?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":12},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how passive cooling is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how passive cooling is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":12},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about the printing process from the detail that once a page was assembled, many impressions could be made.?","options":["Characters had to be positioned accurately.","Mistakes could be reproduced many times.","Repeated copies could be produced.","Separate characters could be recombined."],"answer":"Repeated copies could be produced.","why":"Once a page was assembled, many impressions could be made. This supports the inference: Repeated copies could be produced.","sourceIndex":13},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention errors discovered late might affect several already printed sheets?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":13},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how the printing process is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how the printing process is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":13},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about tidal energy from the detail that tidal schedules are relatively predictable compared with many weather-driven processes.?","options":["From moving currents.","Water flow changes.","Their timing can be forecast.","Gravitational forces."],"answer":"Their timing can be forecast.","why":"Tidal schedules are relatively predictable compared with many weather-driven processes. This supports the inference: Their timing can be forecast.","sourceIndex":14},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention the speed and direction of currents can vary during the tidal cycle?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":14},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how tidal energy is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how tidal energy is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":14}},"5":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about citizen science from the detail that brightly coloured species may be reported more often than inconspicuous ones.?","options":["Uneven accessibility.","To compare reports more fairly.","How noticeable a species is.","Broad geographical coverage."],"answer":"How noticeable a species is.","why":"Brightly coloured species may be reported more often than inconspicuous ones. This supports the inference: How noticeable a species is.","sourceIndex":15},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention recording search duration helps researchers interpret the number of observations?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":15},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how citizen science is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how citizen science is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":15},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about coastal dunes from the detail that roots may help stabilise accumulated material.?","options":["Plant root systems.","It is transported by air.","They reduce wind speed and capture sand.","It destroys plants that hold sand."],"answer":"Plant root systems.","why":"Roots may help stabilise accumulated material. This supports the inference: Plant root systems.","sourceIndex":16},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention foot traffic can damage dune vegetation?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":16},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how coastal dunes is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how coastal dunes is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":16},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about plant dormancy from the detail that this requirement can reduce germination before an unfavourable winter.?","options":["Immediate germination.","Prolonged chilling.","Different species use different environmental cues.","It helps align growth with a suitable season."],"answer":"It helps align growth with a suitable season.","why":"This requirement can reduce germination before an unfavourable winter. This supports the inference: It helps align growth with a suitable season.","sourceIndex":17},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention other species respond to heat, light or changes in the seed coat?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":17},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how plant dormancy is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how plant dormancy is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":17}},"6":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about musical expectation from the detail that a surprising ending stands out when the preceding pattern is strong.?","options":["They have different musical experiences.","After a clear pattern has formed.","They create expectations.","By delaying an anticipated harmony."],"answer":"After a clear pattern has formed.","why":"A surprising ending stands out when the preceding pattern is strong. This supports the inference: After a clear pattern has formed.","sourceIndex":18},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention familiarity with a musical tradition shapes what listeners anticipate?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":18},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how musical expectation is shaped by several connected factors and why context matters."],"answer":"It explains how musical expectation is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":18},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about thermal mass from the detail that this effect delays temperature changes rather than eliminating heat transfer.?","options":["Temperature fluctuations are slowed.","It can store thermal energy.","It returns previously absorbed warmth.","When heat cannot be released sufficiently."],"answer":"Temperature fluctuations are slowed.","why":"This effect delays temperature changes rather than eliminating heat transfer. This supports the inference: Temperature fluctuations are slowed.","sourceIndex":19},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention in a building that never cools at night, stored heat may accumulate?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":19},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how thermal mass is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how thermal mass is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":19},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about demand forecasting from the detail that a sudden promotion may change sales independently of usual seasonal trends.?","options":["Seasonal patterns.","Short periods of unusually high demand.","It can alter demand.","To plan future inventory."],"answer":"It can alter demand.","why":"A sudden promotion may change sales independently of usual seasonal trends. This supports the inference: It can alter demand.","sourceIndex":20},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention forecasts based only on average sales may miss temporary peaks?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":20},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how demand forecasting is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how demand forecasting is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":20}},"7":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about decomposition from the detail that waterlogged soil may contain too little oxygen for some decomposers.?","options":["Microorganisms lack moisture.","Changes in temperature.","Oxygen becomes limited.","They recycle nutrients."],"answer":"Oxygen becomes limited.","why":"Waterlogged soil may contain too little oxygen for some decomposers. This supports the inference: Oxygen becomes limited.","sourceIndex":21},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention temperature affects the rate of many biological reactions?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":21},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how decomposition is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how decomposition is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":21},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about learning a second language from the detail that speaking requires rapid access to vocabulary while organising grammar.?","options":["Speed of access to useful phrases.","Several processes must occur in real time.","Receptive and productive knowledge.","Contextual exposure."],"answer":"Several processes must occur in real time.","why":"Speaking requires rapid access to vocabulary while organising grammar. This supports the inference: Several processes must occur in real time.","sourceIndex":22},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention short repeated conversations allow familiar expressions to become easier to retrieve?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":22},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how learning a second language is shaped by several connected factors and why context matters."],"answer":"It explains how learning a second language is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":22},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about bird song learning from the detail that song patterns can vary between populations of the same species.?","options":["To investigate the role of learning.","Regional song differences.","Exposure to experienced singers.","Through repeated vocal practice."],"answer":"Regional song differences.","why":"Song patterns can vary between populations of the same species. This supports the inference: Regional song differences.","sourceIndex":23},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention birds deprived of typical song exposure may develop altered vocalisations?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":23},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how bird song learning is shaped by several connected factors and why context matters."],"answer":"It explains how bird song learning is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":23}},"8":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about historical maps from the detail that commercial maps often give ports and markets greater prominence.?","options":["Their intended uses differ.","It matters for military planning.","That unmarked areas were uninhabited.","Economic activity."],"answer":"Economic activity.","why":"Commercial maps often give ports and markets greater prominence. This supports the inference: Economic activity.","sourceIndex":24},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention blank spaces may reflect incomplete knowledge rather than empty land?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":24},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how historical maps is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how historical maps is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":24},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about lichen communities from the detail that the fungus provides structure and helps retain moisture.?","options":["Physical support and water retention.","A partnership between different organisms.","Production of energy-rich substances.","On surfaces lacking developed soil."],"answer":"Physical support and water retention.","why":"The fungus provides structure and helps retain moisture. This supports the inference: Physical support and water retention.","sourceIndex":25},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention some lichens grow on exposed rock with little soil?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":25},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how lichen communities is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how lichen communities is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":25},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about recycling materials from the detail that some materials can lose useful properties during repeated processing.?","options":["Different materials need different processing.","Organic contamination.","It makes disassembly easier.","Material quality may decline."],"answer":"Material quality may decline.","why":"Some materials can lose useful properties during repeated processing. This supports the inference: Material quality may decline.","sourceIndex":26},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention designing products with easily separated components can improve recovery?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":26},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how recycling materials is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how recycling materials is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":26}},"9":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about animal navigation from the detail that clouds can prevent direct observation of the sun.?","options":["Weather can hide a visual reference.","The availability of multiple cues.","The position of the sun.","The animal may compensate."],"answer":"Weather can hide a visual reference.","why":"Clouds can prevent direct observation of the sun. This supports the inference: Weather can hide a visual reference.","sourceIndex":27},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention an animal may still navigate after one cue is removed by relying on another?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":27},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how animal navigation is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how animal navigation is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":27},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about mechanical gears from the detail that the slower driven gear can provide greater torque in an ideal arrangement.?","options":["Some energy is dissipated.","Increased turning force.","Through interacting teeth.","It can decrease."],"answer":"Increased turning force.","why":"The slower driven gear can provide greater torque in an ideal arrangement. This supports the inference: Increased turning force.","sourceIndex":28},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention friction and deformation cause some energy losses in real systems?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":28},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how mechanical gears is shaped by several connected factors and why context matters."],"answer":"It explains how mechanical gears is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":28},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about mountain climates from the detail that air descending on the opposite slope can warm and become relatively drier.?","options":["Descending air on the sheltered side.","It becomes cooler.","Rising air cools and condenses.","They receive different amounts of solar energy."],"answer":"Descending air on the sheltered side.","why":"Air descending on the opposite slope can warm and become relatively drier. This supports the inference: Descending air on the sheltered side.","sourceIndex":29},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention slope orientation influences exposure to sunlight?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":29},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how mountain climates is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how mountain climates is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":29}},"10":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about digital archives from the detail that damaged paper and irregular handwriting can produce recognition errors.?","options":["The software may misread it.","Remote access.","By searching recognised text.","To verify questionable transcriptions."],"answer":"The software may misread it.","why":"Damaged paper and irregular handwriting can produce recognition errors. This supports the inference: The software may misread it.","sourceIndex":30},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention images of original pages allow uncertain readings to be inspected?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":30},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how digital archives is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how digital archives is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":30},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about tree rings from the detail that researchers compare overlapping ring patterns from different trees.?","options":["Conditions during growth.","Individual events may distort its record.","By matching characteristic sequences.","Repeated annual growth patterns."],"answer":"By matching characteristic sequences.","why":"Researchers compare overlapping ring patterns from different trees. This supports the inference: By matching characteristic sequences.","sourceIndex":31},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention local damage can alter growth independently of regional climate?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":31},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how tree rings is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how tree rings is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":31},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about textile weaving from the detail that changing the interlacing pattern can alter fabric strength and appearance.?","options":["Material properties vary.","Mechanical and visual properties.","By interlacing two thread directions.","To produce a consistent structure."],"answer":"Mechanical and visual properties.","why":"Changing the interlacing pattern can alter fabric strength and appearance. This supports the inference: Mechanical and visual properties.","sourceIndex":32},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention fibre choice influences moisture absorption and flexibility?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":32},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how textile weaving is shaped by several connected factors and why context matters."],"answer":"It explains how textile weaving is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":32}},"11":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about meadow competition from the detail that some short plants begin growing before taller neighbours develop a canopy.?","options":["Tolerance of low light.","They grow earlier in the season.","Limited shared resources.","Greater access to light."],"answer":"They grow earlier in the season.","why":"Some short plants begin growing before taller neighbours develop a canopy. This supports the inference: They grow earlier in the season.","sourceIndex":33},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention shade-tolerant species can persist beneath taller vegetation?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":33},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how meadow competition is shaped by several connected factors and why context matters."],"answer":"It explains how meadow competition is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":33},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about refrigeration cycles from the detail that the hot refrigerant rejects heat in a condenser and becomes liquid.?","options":["Heat is taken from the cooled space.","Increasing vapour pressure.","To prepare refrigerant for low-pressure evaporation.","At the condenser."],"answer":"At the condenser.","why":"The hot refrigerant rejects heat in a condenser and becomes liquid. This supports the inference: At the condenser.","sourceIndex":34},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention an expansion device lowers pressure before the evaporator?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":34},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how refrigeration cycles is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how refrigeration cycles is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":34},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about erosion and soil from the detail that plant cover reduces direct impact and can slow runoff.?","options":["The impact of falling water.","They are carried by flowing water.","Runoff can gain speed.","It shields the surface and reduces water speed."],"answer":"It shields the surface and reduces water speed.","why":"Plant cover reduces direct impact and can slow runoff. This supports the inference: It shields the surface and reduces water speed.","sourceIndex":35},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention steep slopes can increase the speed of flowing water?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":35},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how erosion and soil is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how erosion and soil is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":35}},"12":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about museum interpretation from the detail that a short introduction can present the essential context.?","options":["Use additional interpretive materials.","To communicate key information quickly.","The available space is restricted.","They require prior knowledge."],"answer":"To communicate key information quickly.","why":"A short introduction can present the essential context. This supports the inference: To communicate key information quickly.","sourceIndex":36},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention optional panels or guides can provide more detailed explanations?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":36},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how museum interpretation is shaped by several connected factors and why context matters."],"answer":"It explains how museum interpretation is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":36},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about population sampling from the detail that a small sample may vary considerably by chance.?","options":["A complete survey may be impractical.","It limits selection bias.","Systematic bias can remain.","Random variation has greater influence."],"answer":"Random variation has greater influence.","why":"A small sample may vary considerably by chance. This supports the inference: Random variation has greater influence.","sourceIndex":37},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention a large biased sample can still give misleading results?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":37},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how population sampling is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how population sampling is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":37},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about museum object provenance from the detail that a gap in the record can create uncertainty about a period of the object's history.?","options":["Records of ownership changes.","Changes in terminology.","They leave part of the history unresolved.","Where an object has been and who owned it."],"answer":"They leave part of the history unresolved.","why":"A gap in the record can create uncertainty about a period of the object's history. This supports the inference: They leave part of the history unresolved.","sourceIndex":38},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention the same object may have different names in records from different periods?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":38},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how museum object provenance is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how museum object provenance is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":38}},"13":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about battery storage from the detail that capacity describes the amount of energy that can be stored.?","options":["It shifts energy use across time.","It measures delivery rate.","The total amount of stored energy.","They respond to different conditions."],"answer":"The total amount of stored energy.","why":"Capacity describes the amount of energy that can be stored. This supports the inference: The total amount of stored energy.","sourceIndex":39},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention power describes the rate at which energy is delivered?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":39},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how battery storage is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how battery storage is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":39},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about paper conservation from the detail that exposure to light can cause fading in sensitive pigments.?","options":["Degradation of fibres.","To limit biological damage.","Physical damage.","To protect colours."],"answer":"To protect colours.","why":"Exposure to light can cause fading in sensitive pigments. This supports the inference: To protect colours.","sourceIndex":40},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention handling fragile pages can produce tears even when the text remains legible?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":40},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how paper conservation is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how paper conservation is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":40},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about urban heat islands from the detail that reduced vegetation can limit cooling from evaporation.?","options":["They absorb and retain solar energy.","Surfaces release accumulated heat.","Local ventilation conditions differ.","Evaporative heat removal."],"answer":"Evaporative heat removal.","why":"Reduced vegetation can limit cooling from evaporation. This supports the inference: Evaporative heat removal.","sourceIndex":41},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention wind and building arrangements influence local air movement?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":41},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how urban heat islands is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how urban heat islands is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":41}},"14":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about coral bleaching from the detail that loss of many algae causes the coral to become pale.?","options":["The partnership may be restored.","The coral loses pigmented partners.","A contribution to the coral's energy supply.","Heat stress."],"answer":"The coral loses pigmented partners.","why":"Loss of many algae causes the coral to become pale. This supports the inference: The coral loses pigmented partners.","sourceIndex":42},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention corals can recover if stressful conditions end soon enough?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":42},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how coral bleaching is shaped by several connected factors and why context matters."],"answer":"It explains how coral bleaching is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":42},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about animal communication from the detail that chemical signals may persist after the animal has left.?","options":["Information remains available over time.","Several sensory channels.","It does not always require visual contact.","When recipients can see them clearly."],"answer":"Information remains available over time.","why":"Chemical signals may persist after the animal has left. This supports the inference: Information remains available over time.","sourceIndex":43},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention visual signals may be effective over short distances in good light?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":43},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how animal communication is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how animal communication is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":43},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about information compression from the detail that lossy compression may remove details that are less important for a particular purpose.?","options":["Patterns and redundancy vary.","Reduced detail in exchange for smaller size.","Redundancy in information.","No original information is discarded."],"answer":"Reduced detail in exchange for smaller size.","why":"Lossy compression may remove details that are less important for a particular purpose. This supports the inference: Reduced detail in exchange for smaller size.","sourceIndex":44},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention different files compress to different degrees depending on their contents?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":44},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how information compression is shaped by several connected factors and why context matters."],"answer":"It explains how information compression is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":44}},"15":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about experimental controls from the detail that the untreated group provides a reference for normal development.?","options":["To limit alternative explanations.","Growth may have other causes.","A baseline.","Plants receiving and not receiving the treatment."],"answer":"A baseline.","why":"The untreated group provides a reference for normal development. This supports the inference: A baseline.","sourceIndex":45},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention without a control, favourable weather could be mistaken for a treatment effect?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":45},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how experimental controls is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how experimental controls is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":45},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about composting heat from the detail that turning compost can introduce oxygen into compacted material.?","options":["Improving air supply.","Microbial metabolism.","Heat loss relative to volume changes.","Aeration decreases."],"answer":"Improving air supply.","why":"Turning compost can introduce oxygen into compacted material. This supports the inference: Improving air supply.","sourceIndex":46},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention excess moisture can fill air spaces and limit oxygen movement?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":46},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how composting heat is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how composting heat is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":46},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about flowering timing from the detail that different species can respond to different combinations of cues.?","options":["Day length.","Thermal conditions differ.","The timing of plant and pollinator interactions.","Their responses vary."],"answer":"Their responses vary.","why":"Different species can respond to different combinations of cues. This supports the inference: Their responses vary.","sourceIndex":47},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention changes in flowering time can alter overlap with insect activity?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":47},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how flowering timing is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how flowering timing is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":47}},"16":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about sound transmission from the detail that footsteps may transmit vibration through floors despite a sealed door.?","options":["They travel through the structure.","Airborne paths and structural vibration.","Noise passing through the air.","A layer that isolates movement."],"answer":"They travel through the structure.","why":"Footsteps may transmit vibration through floors despite a sealed door. This supports the inference: They travel through the structure.","sourceIndex":48},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention a resilient layer beneath flooring can reduce vibration transfer?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":48},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how sound transmission is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how sound transmission is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":48},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about cartographic projections from the detail that some projections preserve relative areas while altering shapes.?","options":["Flattening changes geometric relationships.","Maps serve different uses.","Accurate local shape.","Representing curvature on a plane."],"answer":"Accurate local shape.","why":"Some projections preserve relative areas while altering shapes. This supports the inference: Accurate local shape.","sourceIndex":49},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention other designs favour accurate angles for particular navigation tasks?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":49},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how cartographic projections is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how cartographic projections is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":49},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about building foundations from the detail that uneven settlement can distort a structure even when the total load is moderate.?","options":["Its bearing behaviour differs.","Stronger ground may lie farther down.","Structural deformation.","Transferring loads to the supporting soil."],"answer":"Structural deformation.","why":"Uneven settlement can distort a structure even when the total load is moderate. This supports the inference: Structural deformation.","sourceIndex":50},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention deep foundations can transfer loads to more suitable layers below the surface?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":50},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how building foundations is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how building foundations is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":50}},"17":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about seasonal wetlands from the detail that reduced fish predation can benefit some amphibian larvae.?","options":["It can reduce the risk of being eaten.","A recurring change in water availability.","The habitat periodically loses water.","New predators may survive there."],"answer":"It can reduce the risk of being eaten.","why":"Reduced fish predation can benefit some amphibian larvae. This supports the inference: It can reduce the risk of being eaten.","sourceIndex":51},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention permanent flooding may allow fish populations to establish?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":51},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how seasonal wetlands is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how seasonal wetlands is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":51},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about light and photosynthesis from the detail that at higher illumination, another resource may become limiting.?","options":["Gas supply and thermal conditions.","A different constraint becomes important.","It supplies energy.","When light is limiting."],"answer":"A different constraint becomes important.","why":"At higher illumination, another resource may become limiting. This supports the inference: A different constraint becomes important.","sourceIndex":52},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention carbon dioxide availability and temperature can influence the process?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":52},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how light and photosynthesis is shaped by several connected factors and why context matters."],"answer":"It explains how light and photosynthesis is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":52},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about historical trade routes from the detail that some goods passed through several intermediaries before reaching buyers.?","options":["Connections between transport networks.","The transmission of knowledge.","It was exchanged at successive stages.","Physical terrain and transport facilities."],"answer":"It was exchanged at successive stages.","why":"Some goods passed through several intermediaries before reaching buyers. This supports the inference: It was exchanged at successive stages.","sourceIndex":53},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention trade routes could spread techniques and ideas as well as merchandise?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":53},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how historical trade routes is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how historical trade routes is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":53}},"18":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about price signals from the detail that producers may expand output when prices rise.?","options":["Limited supply relative to demand.","By reducing purchases.","Additional capacity is not instant.","By increasing production."],"answer":"By increasing production.","why":"Producers may expand output when prices rise. This supports the inference: By increasing production.","sourceIndex":54},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention capacity expansion takes time, so supply may not rise immediately?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":54},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how price signals is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how price signals is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":54},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about oral histories from the detail that different participants may recall the same event from different perspectives.?","options":["Later understanding can influence memory.","The prompts used.","They reveal contrasting viewpoints.","Previously unrecorded personal accounts."],"answer":"They reveal contrasting viewpoints.","why":"Different participants may recall the same event from different perspectives. This supports the inference: They reveal contrasting viewpoints.","sourceIndex":55},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention an interviewer's questions can influence which details are discussed?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":55},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how oral histories is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how oral histories is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":55},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about noise and wildlife from the detail that some animals adjust the timing or frequency of their calls.?","options":["It obscures relevant signals.","Species have different sensitivities.","Modify how or when they signal.","Noise from human sources."],"answer":"Modify how or when they signal.","why":"Some animals adjust the timing or frequency of their calls. This supports the inference: Modify how or when they signal.","sourceIndex":56},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention responses differ across species and noise conditions?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":56},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how noise and wildlife is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how noise and wildlife is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":56}},"19":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about colour perception from the detail that colour constancy helps objects look similar across lighting conditions.?","options":["It considers surrounding information.","The lighting context is uncertain.","Relative stability in perceived colour.","Illumination changes."],"answer":"Relative stability in perceived colour.","why":"Colour constancy helps objects look similar across lighting conditions. This supports the inference: Relative stability in perceived colour.","sourceIndex":57},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention when clues are absent, observers can disagree about the colour of an image?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":57},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how colour perception is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how colour perception is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":57},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about habitat corridors from the detail that corridors can provide routes for movement between patches.?","options":["Reduced exchange between groups.","Animals need usable habitat along the route.","Restoring connectivity.","Physical barriers between areas."],"answer":"Restoring connectivity.","why":"Corridors can provide routes for movement between patches. This supports the inference: Restoring connectivity.","sourceIndex":58},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention a corridor must contain conditions suitable for the species using it?","options":["To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":58},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It explains how habitat corridors is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains how habitat corridors is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":58},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about optical lenses from the detail that changing object distance affects the location and size of an image.?","options":["Geometry and material.","Objects lie at different distances.","They are directed inward.","The strength and geometry of focusing."],"answer":"Objects lie at different distances.","why":"Changing object distance affects the location and size of an image. This supports the inference: Objects lie at different distances.","sourceIndex":59},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention lens shape and refractive properties determine how light bends?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":59},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how optical lenses is shaped by several connected factors and why context matters."],"answer":"It explains how optical lenses is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":59}},"20":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about ocean circulation from the detail that cold salty water may sink when it is denser than surrounding water.?","options":["Thermal energy and dissolved material.","A density difference.","Atmospheric and geographical forces.","Salt content and temperature."],"answer":"A density difference.","why":"Cold salty water may sink when it is denser than surrounding water. This supports the inference: A density difference.","sourceIndex":60},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention currents transport heat and dissolved substances over large distances?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":60},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how ocean circulation is shaped by several connected factors and why context matters."],"answer":"It explains how ocean circulation is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":60},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about ceramic materials from the detail that firing causes changes that make ceramic pieces harder and more stable.?","options":["Colour and surface behaviour.","Transforming the dried material.","Moisture is removed.","Unequal contraction creates stress."],"answer":"Transforming the dried material.","why":"Firing causes changes that make ceramic pieces harder and more stable. This supports the inference: Transforming the dried material.","sourceIndex":61},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention glazes can change the appearance and surface properties of a piece?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":61},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how ceramic materials is shaped by several connected factors and why context matters."],"answer":"It explains how ceramic materials is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":61},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about river restoration from the detail that channel features such as pools and gravel beds provide varied habitats.?","options":["Processes outside the site affect it.","It supports organisms with different needs.","It can increase conveyance speed.","Water can occupy a wider area."],"answer":"It supports organisms with different needs.","why":"Channel features such as pools and gravel beds provide varied habitats. This supports the inference: It supports organisms with different needs.","sourceIndex":62},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention restoration outcomes depend on upstream conditions and sediment supply?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":62},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how river restoration is shaped by several connected factors and why context matters."],"answer":"It explains how river restoration is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":62}},"21":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about transport networks from the detail that very tight transfers are vulnerable to late arrivals.?","options":["Transfer delays.","Align service timetables.","It provides flexibility.","Passengers may miss the next service."],"answer":"Passengers may miss the next service.","why":"Very tight transfers are vulnerable to late arrivals. This supports the inference: Passengers may miss the next service.","sourceIndex":63},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention extra transfer time can absorb ordinary delays?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":63},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how transport networks is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how transport networks is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":63},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about scientific models from the detail that predictions can be compared with observations to evaluate performance.?","options":["Check its predictions against evidence.","To concentrate on relevant mechanisms.","Its simplifying premises.","Validity can depend on context."],"answer":"Check its predictions against evidence.","why":"Predictions can be compared with observations to evaluate performance. This supports the inference: Check its predictions against evidence.","sourceIndex":64},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention a useful model may be inaccurate outside the conditions for which it was designed?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":64},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how scientific models is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how scientific models is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":64},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about instrument calibration from the detail that a correction can account for a consistent difference.?","options":["The instrument can have systematic error.","Checking readings against a reference.","Accuracy can drift.","Apply an appropriate adjustment."],"answer":"Apply an appropriate adjustment.","why":"A correction can account for a consistent difference. This supports the inference: Apply an appropriate adjustment.","sourceIndex":65},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention instrument behaviour can change with age or operating conditions?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":65},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how instrument calibration is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how instrument calibration is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":65}},"22":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about seed preservation from the detail that different species vary in how long seeds remain viable.?","options":["Preserving genetic resources.","They slow deterioration.","Remaining viability.","Survival differs among species."],"answer":"Survival differs among species.","why":"Different species vary in how long seeds remain viable. This supports the inference: Survival differs among species.","sourceIndex":66},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention germination tests determine whether seeds can still begin growing?","options":["To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":66},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains how seed preservation is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains how seed preservation is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":66},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about lake oxygen from the detail that decomposition consumes oxygen in deeper water.?","options":["Through renewed circulation.","Biological breakdown of organic matter.","Gas exchange with air.","Temperature-related stratification."],"answer":"Biological breakdown of organic matter.","why":"Decomposition consumes oxygen in deeper water. This supports the inference: Biological breakdown of organic matter.","sourceIndex":67},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention seasonal cooling may allow layers to mix again?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":67},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how lake oxygen is shaped by several connected factors and why context matters."],"answer":"It explains how lake oxygen is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":67},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about bookbinding from the detail that adhesive binding can join page edges without sewing.?","options":["The materials and construction.","Using adhesive.","Sheets form folded groups.","A connected but flexible assembly."],"answer":"Using adhesive.","why":"Adhesive binding can join page edges without sewing. This supports the inference: Using adhesive.","sourceIndex":68},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention paper stiffness and binding design affect how easily a book opens?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":68},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how bookbinding is shaped by several connected factors and why context matters."],"answer":"It explains how bookbinding is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":68}},"23":{"37":{"type":"Read an Academic Passage","ask":"What can be inferred about scientific uncertainty from the detail that a central estimate communicates the most representative expectation.?","options":["To clarify why outcomes may differ.","A typical or central value.","Evidence may support several plausible outcomes.","It can overstate certainty."],"answer":"A typical or central value.","why":"A central estimate communicates the most representative expectation. This supports the inference: A typical or central value.","sourceIndex":69},"38":{"type":"Read an Academic Passage","ask":"Why does the author mention explaining sources of uncertainty helps readers understand limitations?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":69},"39":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how scientific uncertainty is shaped by several connected factors and why context matters."],"answer":"It explains how scientific uncertainty is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":69},"42":{"type":"Read an Academic Passage","ask":"What can be inferred about library classification from the detail that a catalogue can record several subject terms for one physical item.?","options":["An item occupies a particular place.","Multiple descriptors can point to the same item.","Organising materials by topic.","Subjects can overlap."],"answer":"Multiple descriptors can point to the same item.","why":"A catalogue can record several subject terms for one physical item. This supports the inference: Multiple descriptors can point to the same item.","sourceIndex":70},"43":{"type":"Read an Academic Passage","ask":"Why does the author mention physical shelving still requires a chosen location?","options":["To illustrate how one part of the process can affect the wider outcome.","To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":70},"44":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how library classification is shaped by several connected factors and why context matters."],"answer":"It explains how library classification is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":70},"47":{"type":"Read an Academic Passage","ask":"What can be inferred about peer review from the detail that authors may revise their work in response to criticism.?","options":["It can lead to improvements.","To examine the quality of proposed research.","Weaknesses in methods and reasoning.","It is not complete independent replication."],"answer":"It can lead to improvements.","why":"Authors may revise their work in response to criticism. This supports the inference: It can lead to improvements.","sourceIndex":71},"48":{"type":"Read an Academic Passage","ask":"Why does the author mention reviewers do not normally repeat the entire study themselves?","options":["To provide a complete history of the subject.","To introduce an unrelated example.","To argue that the process cannot be studied.","To illustrate how one part of the process can affect the wider outcome."],"answer":"To illustrate how one part of the process can affect the wider outcome.","why":"The example supports the passage by illustrating how a particular condition affects the overall process.","sourceIndex":71},"49":{"type":"Read an Academic Passage","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains how peer review is shaped by several connected factors and why context matters.","It claims that one measurement can explain every result."],"answer":"It explains how peer review is shaped by several connected factors and why context matters.","why":"The passage combines several related observations and explains why they should be considered together.","sourceIndex":71}}}};

// Retained for coordination with version-aware exam runner.
const readingRevision20261126Packet2 = {"previousBankVersion":"20261126-academic1","proposedBankVersion":"20261126-academic2","slots":{"1":{"35":{"type":"Read an Academic Passage","source":"The study of memory and retrieval helps explain how information is acquired, stored, or interpreted. Researchers look beyond immediate performance to understand what happens across repeated experiences. Rereading can make sentences feel familiar without making their information easy to recall. Researchers therefore distinguish between recognising something when it is presented and recalling it without an immediate prompt. Students who retrieve facts from memory often retain them longer than those who only reread. Repeated observations can show whether the benefit lasts beyond the first attempt or disappears after a short period. Initial understanding remains important because learners need meaningful material to retrieve. The timing of practice also matters, since immediate repetition and delayed retrieval place different demands on memory. Feedback corrects errors that could otherwise be repeated. Together, these findings suggest that effective learning involves both the quality of information and the conditions under which it is used. Spacing retrieval attempts across several days increases the opportunity to practise after forgetting begins. The process depends on what a learner already knows, because new information is easier to organise when it has a meaningful connection. The evidence therefore supports a broader view in which understanding, timing, and repeated use all contribute to the final result. The surrounding context influences how each factor should be interpreted.","ask":"What is the limitation of rereading?","options":["Improved long-term retention.","They need meaningful information to recall.","To prevent errors from becoming established.","Recognition may be mistaken for independent recall."],"answer":"Recognition may be mistaken for independent recall.","why":"Rereading can make sentences feel familiar without making their information easy to recall. → Recognition may be mistaken for independent recall."},"36":{"type":"Read an Academic Passage","source":"The study of memory and retrieval helps explain how information is acquired, stored, or interpreted. Researchers look beyond immediate performance to understand what happens across repeated experiences. Rereading can make sentences feel familiar without making their information easy to recall. Researchers therefore distinguish between recognising something when it is presented and recalling it without an immediate prompt. Students who retrieve facts from memory often retain them longer than those who only reread. Repeated observations can show whether the benefit lasts beyond the first attempt or disappears after a short period. Initial understanding remains important because learners need meaningful material to retrieve. The timing of practice also matters, since immediate repetition and delayed retrieval place different demands on memory. Feedback corrects errors that could otherwise be repeated. Together, these findings suggest that effective learning involves both the quality of information and the conditions under which it is used. Spacing retrieval attempts across several days increases the opportunity to practise after forgetting begins. The process depends on what a learner already knows, because new information is easier to organise when it has a meaningful connection. The evidence therefore supports a broader view in which understanding, timing, and repeated use all contribute to the final result. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"factor\" is closest in meaning to...","options":["A tool used to record information.","A change that occurs by accident.","A condition or element that contributes to a result.","A final conclusion without supporting evidence."],"answer":"A condition or element that contributes to a result.","why":"In this context, \"factor\" means a condition or element that contributes to a result."},"37":{"type":"Read an Academic Passage","source":"The study of memory and retrieval helps explain how information is acquired, stored, or interpreted. Researchers look beyond immediate performance to understand what happens across repeated experiences. Rereading can make sentences feel familiar without making their information easy to recall. Researchers therefore distinguish between recognising something when it is presented and recalling it without an immediate prompt. Students who retrieve facts from memory often retain them longer than those who only reread. Repeated observations can show whether the benefit lasts beyond the first attempt or disappears after a short period. Initial understanding remains important because learners need meaningful material to retrieve. The timing of practice also matters, since immediate repetition and delayed retrieval place different demands on memory. Feedback corrects errors that could otherwise be repeated. Together, these findings suggest that effective learning involves both the quality of information and the conditions under which it is used. Spacing retrieval attempts across several days increases the opportunity to practise after forgetting begins. The process depends on what a learner already knows, because new information is easier to organise when it has a meaningful connection. The evidence therefore supports a broader view in which understanding, timing, and repeated use all contribute to the final result. The surrounding context influences how each factor should be interpreted.","ask":"Why should learners first understand a text?","options":["To prevent errors from becoming established.","They need meaningful information to recall.","Recognition may be mistaken for independent recall.","Improved long-term retention."],"answer":"They need meaningful information to recall.","why":"Initial understanding remains important because learners need meaningful material to retrieve. → They need meaningful information to recall."},"38":{"type":"Read an Academic Passage","source":"The study of memory and retrieval helps explain how information is acquired, stored, or interpreted. Researchers look beyond immediate performance to understand what happens across repeated experiences. Rereading can make sentences feel familiar without making their information easy to recall. Researchers therefore distinguish between recognising something when it is presented and recalling it without an immediate prompt. Students who retrieve facts from memory often retain them longer than those who only reread. Repeated observations can show whether the benefit lasts beyond the first attempt or disappears after a short period. Initial understanding remains important because learners need meaningful material to retrieve. The timing of practice also matters, since immediate repetition and delayed retrieval place different demands on memory. Feedback corrects errors that could otherwise be repeated. Together, these findings suggest that effective learning involves both the quality of information and the conditions under which it is used. Spacing retrieval attempts across several days increases the opportunity to practise after forgetting begins. The process depends on what a learner already knows, because new information is easier to organise when it has a meaningful connection. The evidence therefore supports a broader view in which understanding, timing, and repeated use all contribute to the final result. The surrounding context influences how each factor should be interpreted.","ask":"Why check answers after retrieval?","options":["To prevent errors from becoming established.","Recognition may be mistaken for independent recall.","Improved long-term retention.","They need meaningful information to recall."],"answer":"To prevent errors from becoming established.","why":"Feedback corrects errors that could otherwise be repeated. → To prevent errors from becoming established."},"39":{"type":"Read an Academic Passage","source":"The study of memory and retrieval helps explain how information is acquired, stored, or interpreted. Researchers look beyond immediate performance to understand what happens across repeated experiences. Rereading can make sentences feel familiar without making their information easy to recall. Researchers therefore distinguish between recognising something when it is presented and recalling it without an immediate prompt. Students who retrieve facts from memory often retain them longer than those who only reread. Repeated observations can show whether the benefit lasts beyond the first attempt or disappears after a short period. Initial understanding remains important because learners need meaningful material to retrieve. The timing of practice also matters, since immediate repetition and delayed retrieval place different demands on memory. Feedback corrects errors that could otherwise be repeated. Together, these findings suggest that effective learning involves both the quality of information and the conditions under which it is used. Spacing retrieval attempts across several days increases the opportunity to practise after forgetting begins. The process depends on what a learner already knows, because new information is easier to organise when it has a meaningful connection. The evidence therefore supports a broader view in which understanding, timing, and repeated use all contribute to the final result. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to memory and retrieval and why their context matters."],"answer":"It explains several factors relevant to memory and retrieval and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"2":{"35":{"type":"Read an Academic Passage","source":"The topic of river sediment illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. When a river enters a wide lake, its current often slows as water spreads. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Sand settles faster than fine suspended particles under similar conditions. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Accumulated deposits can gradually build a delta. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Waves can redistribute newly deposited particles along the shore. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Strong coastal currents may remove sediment faster than the river supplies it. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"Why can sediment settle near the river mouth?","options":["The current loses speed.","Fine sediment.","Material collects over time.","Wave-driven movement."],"answer":"The current loses speed.","why":"When a river enters a wide lake, its current often slows as water spreads. → The current loses speed."},"36":{"type":"Read an Academic Passage","source":"The topic of river sediment illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. When a river enters a wide lake, its current often slows as water spreads. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Sand settles faster than fine suspended particles under similar conditions. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Accumulated deposits can gradually build a delta. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Waves can redistribute newly deposited particles along the shore. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Strong coastal currents may remove sediment faster than the river supplies it. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"influences\" is closest in meaning to...","options":["Measures something with exact numbers.","Removes an element from a system.","Describes something without changing it.","Affects or helps to shape something."],"answer":"Affects or helps to shape something.","why":"In this context, \"influences\" means affects or helps to shape something."},"37":{"type":"Read an Academic Passage","source":"The topic of river sediment illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. When a river enters a wide lake, its current often slows as water spreads. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Sand settles faster than fine suspended particles under similar conditions. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Accumulated deposits can gradually build a delta. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Waves can redistribute newly deposited particles along the shore. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Strong coastal currents may remove sediment faster than the river supplies it. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"How does a delta form?","options":["Fine sediment.","Wave-driven movement.","Material collects over time.","The current loses speed."],"answer":"Material collects over time.","why":"Accumulated deposits can gradually build a delta. → Material collects over time."},"38":{"type":"Read an Academic Passage","source":"The topic of river sediment illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. When a river enters a wide lake, its current often slows as water spreads. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Sand settles faster than fine suspended particles under similar conditions. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Accumulated deposits can gradually build a delta. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Waves can redistribute newly deposited particles along the shore. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Strong coastal currents may remove sediment faster than the river supplies it. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"What can alter deposits after they settle?","options":["Material collects over time.","Wave-driven movement.","The current loses speed.","Fine sediment."],"answer":"Wave-driven movement.","why":"Waves can redistribute newly deposited particles along the shore. → Wave-driven movement."},"39":{"type":"Read an Academic Passage","source":"The topic of river sediment illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. When a river enters a wide lake, its current often slows as water spreads. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Sand settles faster than fine suspended particles under similar conditions. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Accumulated deposits can gradually build a delta. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Waves can redistribute newly deposited particles along the shore. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Strong coastal currents may remove sediment faster than the river supplies it. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It explains several factors relevant to river sediment and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains several factors relevant to river sediment and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"3":{"35":{"type":"Read an Academic Passage","source":"The study of borrowed words demonstrates that meaning depends on more than isolated words or signals. Context, shared knowledge, and the expectations of an audience all influence interpretation. A borrowed word can develop a narrower meaning in the receiving language. Researchers also consider what the listener already knows, since shared knowledge can make an incomplete message understandable. Words introduced through trade may become associated with particular imported goods. These details show why communication is best studied in context rather than as a list of separate expressions. Different communities sometimes adapt the same term in different ways. Meaning is shaped not only by individual words but also by the situation in which speakers choose and interpret them. Pronunciation may change to fit sounds familiar to speakers. A phrase that appears clear in isolation may carry a different implication when it is placed in a longer exchange. Repeated use over generations can establish the new meaning. Comparing several examples helps distinguish a stable pattern from a choice that depends on a particular speaker or audience. A contextual approach makes it easier to distinguish what a message says from what a listener or reader understands. The surrounding context influences how each factor should be interpreted.","ask":"What kind of change is described?","options":["It provides a context for borrowing.","Local patterns of use.","Speakers adapt it to their sound system.","A reduction in the range of meanings."],"answer":"A reduction in the range of meanings.","why":"A borrowed word can develop a narrower meaning in the receiving language. → A reduction in the range of meanings."},"36":{"type":"Read an Academic Passage","source":"The study of borrowed words demonstrates that meaning depends on more than isolated words or signals. Context, shared knowledge, and the expectations of an audience all influence interpretation. A borrowed word can develop a narrower meaning in the receiving language. Researchers also consider what the listener already knows, since shared knowledge can make an incomplete message understandable. Words introduced through trade may become associated with particular imported goods. These details show why communication is best studied in context rather than as a list of separate expressions. Different communities sometimes adapt the same term in different ways. Meaning is shaped not only by individual words but also by the situation in which speakers choose and interpret them. Pronunciation may change to fit sounds familiar to speakers. A phrase that appears clear in isolation may carry a different implication when it is placed in a longer exchange. Repeated use over generations can establish the new meaning. Comparing several examples helps distinguish a stable pattern from a choice that depends on a particular speaker or audience. A contextual approach makes it easier to distinguish what a message says from what a listener or reader understands. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"interpreted\" is closest in meaning to...","options":["Repeated without any change.","Removed from a written record.","Understood or explained.","Measured with an instrument."],"answer":"Understood or explained.","why":"In this context, \"interpreted\" means understood or explained."},"37":{"type":"Read an Academic Passage","source":"The study of borrowed words demonstrates that meaning depends on more than isolated words or signals. Context, shared knowledge, and the expectations of an audience all influence interpretation. A borrowed word can develop a narrower meaning in the receiving language. Researchers also consider what the listener already knows, since shared knowledge can make an incomplete message understandable. Words introduced through trade may become associated with particular imported goods. These details show why communication is best studied in context rather than as a list of separate expressions. Different communities sometimes adapt the same term in different ways. Meaning is shaped not only by individual words but also by the situation in which speakers choose and interpret them. Pronunciation may change to fit sounds familiar to speakers. A phrase that appears clear in isolation may carry a different implication when it is placed in a longer exchange. Repeated use over generations can establish the new meaning. Comparing several examples helps distinguish a stable pattern from a choice that depends on a particular speaker or audience. A contextual approach makes it easier to distinguish what a message says from what a listener or reader understands. The surrounding context influences how each factor should be interpreted.","ask":"What can explain variation in a borrowed term?","options":["Speakers adapt it to their sound system.","Local patterns of use.","A reduction in the range of meanings.","It provides a context for borrowing."],"answer":"Local patterns of use.","why":"Different communities sometimes adapt the same term in different ways. → Local patterns of use."},"38":{"type":"Read an Academic Passage","source":"The study of borrowed words demonstrates that meaning depends on more than isolated words or signals. Context, shared knowledge, and the expectations of an audience all influence interpretation. A borrowed word can develop a narrower meaning in the receiving language. Researchers also consider what the listener already knows, since shared knowledge can make an incomplete message understandable. Words introduced through trade may become associated with particular imported goods. These details show why communication is best studied in context rather than as a list of separate expressions. Different communities sometimes adapt the same term in different ways. Meaning is shaped not only by individual words but also by the situation in which speakers choose and interpret them. Pronunciation may change to fit sounds familiar to speakers. A phrase that appears clear in isolation may carry a different implication when it is placed in a longer exchange. Repeated use over generations can establish the new meaning. Comparing several examples helps distinguish a stable pattern from a choice that depends on a particular speaker or audience. A contextual approach makes it easier to distinguish what a message says from what a listener or reader understands. The surrounding context influences how each factor should be interpreted.","ask":"Why might the borrowed word sound different?","options":["Speakers adapt it to their sound system.","A reduction in the range of meanings.","It provides a context for borrowing.","Local patterns of use."],"answer":"Speakers adapt it to their sound system.","why":"Pronunciation may change to fit sounds familiar to speakers. → Speakers adapt it to their sound system."},"39":{"type":"Read an Academic Passage","source":"The study of borrowed words demonstrates that meaning depends on more than isolated words or signals. Context, shared knowledge, and the expectations of an audience all influence interpretation. A borrowed word can develop a narrower meaning in the receiving language. Researchers also consider what the listener already knows, since shared knowledge can make an incomplete message understandable. Words introduced through trade may become associated with particular imported goods. These details show why communication is best studied in context rather than as a list of separate expressions. Different communities sometimes adapt the same term in different ways. Meaning is shaped not only by individual words but also by the situation in which speakers choose and interpret them. Pronunciation may change to fit sounds familiar to speakers. A phrase that appears clear in isolation may carry a different implication when it is placed in a longer exchange. Repeated use over generations can establish the new meaning. Comparing several examples helps distinguish a stable pattern from a choice that depends on a particular speaker or audience. A contextual approach makes it easier to distinguish what a message says from what a listener or reader understands. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to borrowed words and why their context matters."],"answer":"It explains several factors relevant to borrowed words and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}}}};

const readingRevision20261126Packet3 = {"previousBankVersion":"20261126-academic2","proposedBankVersion":"20261126-academic3","slots":{"4":{"35":{"type":"Read an Academic Passage","source":"The study of passive cooling depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. During a hot afternoon, exterior shutters prevent sunlight from reaching indoor surfaces. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. In a climate with cool nights, ventilation can release heat stored in walls. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. If outdoor air stays warm, night ventilation offers little cooling. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Insulated walls slow heat transfer between inside and outside. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Designers must consider noise and pollution before relying on open windows. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"How can shutters reduce cooling demand?","options":["To reduce heat flow.","They block solar heating.","To remove stored warmth.","When nights remain hot."],"answer":"They block solar heating.","why":"During a hot afternoon, exterior shutters prevent sunlight from reaching indoor surfaces. → They block solar heating."},"36":{"type":"Read an Academic Passage","source":"The study of passive cooling depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. During a hot afternoon, exterior shutters prevent sunlight from reaching indoor surfaces. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. In a climate with cool nights, ventilation can release heat stored in walls. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. If outdoor air stays warm, night ventilation offers little cooling. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Insulated walls slow heat transfer between inside and outside. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Designers must consider noise and pollution before relying on open windows. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"context\" is closest in meaning to...","options":["The circumstances surrounding an event or process.","A result measured at the end of a process.","A tool used to record information.","A prediction about what may happen."],"answer":"The circumstances surrounding an event or process.","why":"In this context, \"context\" means the circumstances surrounding an event or process."},"37":{"type":"Read an Academic Passage","source":"The study of passive cooling depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. During a hot afternoon, exterior shutters prevent sunlight from reaching indoor surfaces. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. In a climate with cool nights, ventilation can release heat stored in walls. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. If outdoor air stays warm, night ventilation offers little cooling. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Insulated walls slow heat transfer between inside and outside. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Designers must consider noise and pollution before relying on open windows. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"When is night ventilation less effective?","options":["They block solar heating.","To remove stored warmth.","To reduce heat flow.","When nights remain hot."],"answer":"When nights remain hot.","why":"If outdoor air stays warm, night ventilation offers little cooling. → When nights remain hot."},"38":{"type":"Read an Academic Passage","source":"The study of passive cooling depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. During a hot afternoon, exterior shutters prevent sunlight from reaching indoor surfaces. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. In a climate with cool nights, ventilation can release heat stored in walls. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. If outdoor air stays warm, night ventilation offers little cooling. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Insulated walls slow heat transfer between inside and outside. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Designers must consider noise and pollution before relying on open windows. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What is the purpose of insulation?","options":["To remove stored warmth.","When nights remain hot.","To reduce heat flow.","They block solar heating."],"answer":"To reduce heat flow.","why":"Insulated walls slow heat transfer between inside and outside. → To reduce heat flow."},"39":{"type":"Read an Academic Passage","source":"The study of passive cooling depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. During a hot afternoon, exterior shutters prevent sunlight from reaching indoor surfaces. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. In a climate with cool nights, ventilation can release heat stored in walls. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. If outdoor air stays warm, night ventilation offers little cooling. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Insulated walls slow heat transfer between inside and outside. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Designers must consider noise and pollution before relying on open windows. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains several factors relevant to passive cooling and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains several factors relevant to passive cooling and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"5":{"35":{"type":"Read an Academic Passage","source":"The study of citizen science depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Volunteer observations can cover areas a small research team cannot visit frequently. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Observers often visit places near roads more frequently than remote locations. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Brightly coloured species may be reported more often than inconspicuous ones. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Recording search duration helps researchers interpret the number of observations. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Systematic surveys can provide an independent check on volunteer findings. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What is a strength of volunteer surveys?","options":["Broad geographical coverage.","Uneven accessibility.","How noticeable a species is.","To compare reports more fairly."],"answer":"Broad geographical coverage.","why":"Volunteer observations can cover areas a small research team cannot visit frequently. → Broad geographical coverage."},"36":{"type":"Read an Academic Passage","source":"The study of citizen science depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Volunteer observations can cover areas a small research team cannot visit frequently. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Observers often visit places near roads more frequently than remote locations. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Brightly coloured species may be reported more often than inconspicuous ones. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Recording search duration helps researchers interpret the number of observations. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Systematic surveys can provide an independent check on volunteer findings. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"factor\" is closest in meaning to...","options":["A final conclusion without supporting evidence.","A tool used to record information.","A change that occurs by accident.","A condition or element that contributes to a result."],"answer":"A condition or element that contributes to a result.","why":"In this context, \"factor\" means a condition or element that contributes to a result."},"37":{"type":"Read an Academic Passage","source":"The study of citizen science depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Volunteer observations can cover areas a small research team cannot visit frequently. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Observers often visit places near roads more frequently than remote locations. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Brightly coloured species may be reported more often than inconspicuous ones. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Recording search duration helps researchers interpret the number of observations. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Systematic surveys can provide an independent check on volunteer findings. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What can affect the likelihood of detection?","options":["Uneven accessibility.","To compare reports more fairly.","How noticeable a species is.","Broad geographical coverage."],"answer":"How noticeable a species is.","why":"Brightly coloured species may be reported more often than inconspicuous ones. → How noticeable a species is."},"38":{"type":"Read an Academic Passage","source":"The study of citizen science depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Volunteer observations can cover areas a small research team cannot visit frequently. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Observers often visit places near roads more frequently than remote locations. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Brightly coloured species may be reported more often than inconspicuous ones. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Recording search duration helps researchers interpret the number of observations. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Systematic surveys can provide an independent check on volunteer findings. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Why record effort?","options":["How noticeable a species is.","To compare reports more fairly.","Broad geographical coverage.","Uneven accessibility."],"answer":"To compare reports more fairly.","why":"Recording search duration helps researchers interpret the number of observations. → To compare reports more fairly."},"39":{"type":"Read an Academic Passage","source":"The study of citizen science depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Volunteer observations can cover areas a small research team cannot visit frequently. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Observers often visit places near roads more frequently than remote locations. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Brightly coloured species may be reported more often than inconspicuous ones. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Recording search duration helps researchers interpret the number of observations. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Systematic surveys can provide an independent check on volunteer findings. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It explains several factors relevant to citizen science and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains several factors relevant to citizen science and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"6":{"35":{"type":"Read an Academic Passage","source":"The topic of musical expectation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. Repeated rhythmic patterns lead listeners to expect certain events. A change that seems minor to the creator may influence how an audience understands the whole work. Composers can postpone an expected chord to sustain tension. Comparing versions can reveal which features are essential and which can change without altering the central effect. A surprising ending stands out when the preceding pattern is strong. The setting in which an object is displayed or performed may also influence the way people respond to it. Familiarity with a musical tradition shapes what listeners anticipate. This makes careful observation important, because interpretation involves both the material itself and the context around it. A listener can recognise a regular beat without knowing formal musical notation. The final impression depends on how individual elements work together, rather than on the presence of any single feature. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"How do patterns influence perception?","options":["By delaying an anticipated harmony.","After a clear pattern has formed.","They have different musical experiences.","They create expectations."],"answer":"They create expectations.","why":"Repeated rhythmic patterns lead listeners to expect certain events. → They create expectations."},"36":{"type":"Read an Academic Passage","source":"The topic of musical expectation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. Repeated rhythmic patterns lead listeners to expect certain events. A change that seems minor to the creator may influence how an audience understands the whole work. Composers can postpone an expected chord to sustain tension. Comparing versions can reveal which features are essential and which can change without altering the central effect. A surprising ending stands out when the preceding pattern is strong. The setting in which an object is displayed or performed may also influence the way people respond to it. Familiarity with a musical tradition shapes what listeners anticipate. This makes careful observation important, because interpretation involves both the material itself and the context around it. A listener can recognise a regular beat without knowing formal musical notation. The final impression depends on how individual elements work together, rather than on the presence of any single feature. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"influences\" is closest in meaning to...","options":["Removes an element from a system.","Describes something without changing it.","Affects or helps to shape something.","Measures something with exact numbers."],"answer":"Affects or helps to shape something.","why":"In this context, \"influences\" means affects or helps to shape something."},"37":{"type":"Read an Academic Passage","source":"The topic of musical expectation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. Repeated rhythmic patterns lead listeners to expect certain events. A change that seems minor to the creator may influence how an audience understands the whole work. Composers can postpone an expected chord to sustain tension. Comparing versions can reveal which features are essential and which can change without altering the central effect. A surprising ending stands out when the preceding pattern is strong. The setting in which an object is displayed or performed may also influence the way people respond to it. Familiarity with a musical tradition shapes what listeners anticipate. This makes careful observation important, because interpretation involves both the material itself and the context around it. A listener can recognise a regular beat without knowing formal musical notation. The final impression depends on how individual elements work together, rather than on the presence of any single feature. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"When is a deviation especially noticeable?","options":["They have different musical experiences.","After a clear pattern has formed.","They create expectations.","By delaying an anticipated harmony."],"answer":"After a clear pattern has formed.","why":"A surprising ending stands out when the preceding pattern is strong. → After a clear pattern has formed."},"38":{"type":"Read an Academic Passage","source":"The topic of musical expectation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. Repeated rhythmic patterns lead listeners to expect certain events. A change that seems minor to the creator may influence how an audience understands the whole work. Composers can postpone an expected chord to sustain tension. Comparing versions can reveal which features are essential and which can change without altering the central effect. A surprising ending stands out when the preceding pattern is strong. The setting in which an object is displayed or performed may also influence the way people respond to it. Familiarity with a musical tradition shapes what listeners anticipate. This makes careful observation important, because interpretation involves both the material itself and the context around it. A listener can recognise a regular beat without knowing formal musical notation. The final impression depends on how individual elements work together, rather than on the presence of any single feature. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"Why can people react differently to the same phrase?","options":["They have different musical experiences.","They create expectations.","By delaying an anticipated harmony.","After a clear pattern has formed."],"answer":"They have different musical experiences.","why":"Familiarity with a musical tradition shapes what listeners anticipate. → They have different musical experiences."},"39":{"type":"Read an Academic Passage","source":"The topic of musical expectation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. Repeated rhythmic patterns lead listeners to expect certain events. A change that seems minor to the creator may influence how an audience understands the whole work. Composers can postpone an expected chord to sustain tension. Comparing versions can reveal which features are essential and which can change without altering the central effect. A surprising ending stands out when the preceding pattern is strong. The setting in which an object is displayed or performed may also influence the way people respond to it. Familiarity with a musical tradition shapes what listeners anticipate. This makes careful observation important, because interpretation involves both the material itself and the context around it. A listener can recognise a regular beat without knowing formal musical notation. The final impression depends on how individual elements work together, rather than on the presence of any single feature. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to musical expectation and why their context matters."],"answer":"It explains several factors relevant to musical expectation and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}}}};

const readingRevision20261126Packet4 = {"previousBankVersion":"20261126-academic3","proposedBankVersion":"20261126-academic4","slots":{"7":{"35":{"type":"Read an Academic Passage","source":"The study of decomposition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Bacteria and fungi break down organic matter, releasing nutrients. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Very dry soil can limit microbial activity. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Waterlogged soil may contain too little oxygen for some decomposers. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Temperature affects the rate of many biological reactions. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. The same quantity of leaves can decay at different rates in different gardens. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What role do decomposers play?","options":["They recycle nutrients.","Microorganisms lack moisture.","Oxygen becomes limited.","Changes in temperature."],"answer":"They recycle nutrients.","why":"Bacteria and fungi break down organic matter, releasing nutrients. → They recycle nutrients."},"36":{"type":"Read an Academic Passage","source":"The study of decomposition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Bacteria and fungi break down organic matter, releasing nutrients. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Very dry soil can limit microbial activity. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Waterlogged soil may contain too little oxygen for some decomposers. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Temperature affects the rate of many biological reactions. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. The same quantity of leaves can decay at different rates in different gardens. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"interpreted\" is closest in meaning to...","options":["Measured with an instrument.","Repeated without any change.","Removed from a written record.","Understood or explained."],"answer":"Understood or explained.","why":"In this context, \"interpreted\" means understood or explained."},"37":{"type":"Read an Academic Passage","source":"The study of decomposition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Bacteria and fungi break down organic matter, releasing nutrients. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Very dry soil can limit microbial activity. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Waterlogged soil may contain too little oxygen for some decomposers. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Temperature affects the rate of many biological reactions. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. The same quantity of leaves can decay at different rates in different gardens. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Why can saturation slow decay?","options":["Microorganisms lack moisture.","Changes in temperature.","Oxygen becomes limited.","They recycle nutrients."],"answer":"Oxygen becomes limited.","why":"Waterlogged soil may contain too little oxygen for some decomposers. → Oxygen becomes limited."},"38":{"type":"Read an Academic Passage","source":"The study of decomposition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Bacteria and fungi break down organic matter, releasing nutrients. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Very dry soil can limit microbial activity. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Waterlogged soil may contain too little oxygen for some decomposers. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Temperature affects the rate of many biological reactions. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. The same quantity of leaves can decay at different rates in different gardens. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What can cause seasonal differences in decay?","options":["Oxygen becomes limited.","Changes in temperature.","They recycle nutrients.","Microorganisms lack moisture."],"answer":"Changes in temperature.","why":"Temperature affects the rate of many biological reactions. → Changes in temperature."},"39":{"type":"Read an Academic Passage","source":"The study of decomposition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Bacteria and fungi break down organic matter, releasing nutrients. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Very dry soil can limit microbial activity. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Waterlogged soil may contain too little oxygen for some decomposers. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Temperature affects the rate of many biological reactions. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. The same quantity of leaves can decay at different rates in different gardens. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It explains several factors relevant to decomposition and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains several factors relevant to decomposition and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"8":{"35":{"type":"Read an Academic Passage","source":"The subject of historical maps shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates. Maps are designed for particular purposes rather than recording every feature. The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use. Military maps may emphasise hills and routes important to movement. For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation. Commercial maps often give ports and markets greater prominence. The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first. Blank spaces may reflect incomplete knowledge rather than empty land. A small change in shape or material can alter the way forces, heat, or movement are distributed through the system. Comparing maps with written records can reveal whether a change was real or representational. Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale. Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another. The surrounding context influences how each factor should be interpreted.","ask":"Why are historical maps selective?","options":["That unmarked areas were uninhabited.","Their intended uses differ.","It matters for military planning.","Economic activity."],"answer":"Their intended uses differ.","why":"Maps are designed for particular purposes rather than recording every feature. → Their intended uses differ."},"36":{"type":"Read an Academic Passage","source":"The subject of historical maps shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates. Maps are designed for particular purposes rather than recording every feature. The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use. Military maps may emphasise hills and routes important to movement. For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation. Commercial maps often give ports and markets greater prominence. The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first. Blank spaces may reflect incomplete knowledge rather than empty land. A small change in shape or material can alter the way forces, heat, or movement are distributed through the system. Comparing maps with written records can reveal whether a change was real or representational. Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale. Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"context\" is closest in meaning to...","options":["The circumstances surrounding an event or process.","A result measured at the end of a process.","A tool used to record information.","A prediction about what may happen."],"answer":"The circumstances surrounding an event or process.","why":"In this context, \"context\" means the circumstances surrounding an event or process."},"37":{"type":"Read an Academic Passage","source":"The subject of historical maps shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates. Maps are designed for particular purposes rather than recording every feature. The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use. Military maps may emphasise hills and routes important to movement. For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation. Commercial maps often give ports and markets greater prominence. The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first. Blank spaces may reflect incomplete knowledge rather than empty land. A small change in shape or material can alter the way forces, heat, or movement are distributed through the system. Comparing maps with written records can reveal whether a change was real or representational. Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale. Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another. The surrounding context influences how each factor should be interpreted.","ask":"What shapes the priorities of a trade map?","options":["Their intended uses differ.","It matters for military planning.","That unmarked areas were uninhabited.","Economic activity."],"answer":"Economic activity.","why":"Commercial maps often give ports and markets greater prominence. → Economic activity."},"38":{"type":"Read an Academic Passage","source":"The subject of historical maps shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates. Maps are designed for particular purposes rather than recording every feature. The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use. Military maps may emphasise hills and routes important to movement. For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation. Commercial maps often give ports and markets greater prominence. The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first. Blank spaces may reflect incomplete knowledge rather than empty land. A small change in shape or material can alter the way forces, heat, or movement are distributed through the system. Comparing maps with written records can reveal whether a change was real or representational. Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale. Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another. The surrounding context influences how each factor should be interpreted.","ask":"What should historians avoid assuming?","options":["It matters for military planning.","Economic activity.","That unmarked areas were uninhabited.","Their intended uses differ."],"answer":"That unmarked areas were uninhabited.","why":"Blank spaces may reflect incomplete knowledge rather than empty land. → That unmarked areas were uninhabited."},"39":{"type":"Read an Academic Passage","source":"The subject of historical maps shows how design choices affect the behaviour of a system. A useful explanation considers the purpose of an object as well as the conditions in which it operates. Maps are designed for particular purposes rather than recording every feature. The same solution may not be suitable everywhere, because cost, access, and maintenance can place different limits on its use. Military maps may emphasise hills and routes important to movement. For that reason, engineers consider the whole process, including the conditions that exist before and after the main operation. Commercial maps often give ports and markets greater prominence. The design must be judged in relation to the task it is expected to perform, not simply by how it looks at first. Blank spaces may reflect incomplete knowledge rather than empty land. A small change in shape or material can alter the way forces, heat, or movement are distributed through the system. Comparing maps with written records can reveal whether a change was real or representational. Testing a model under controlled conditions helps identify weaknesses before the design is used on a larger scale. Considering these factors together helps explain why a solution that succeeds in one situation may need adjustment in another. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains several factors relevant to historical maps and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains several factors relevant to historical maps and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"9":{"35":{"type":"Read an Academic Passage","source":"The topic of animal navigation illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Migrating animals may use several sources of directional information. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. A bird can orient by the sun when it is visible. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Clouds can prevent direct observation of the sun. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. An animal may still navigate after one cue is removed by relying on another. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Experiments should investigate how cues interact as well as their separate effects. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"What makes navigation flexible?","options":["Weather can hide a visual reference.","The animal may compensate.","The availability of multiple cues.","The position of the sun."],"answer":"The availability of multiple cues.","why":"Migrating animals may use several sources of directional information. → The availability of multiple cues."},"36":{"type":"Read an Academic Passage","source":"The topic of animal navigation illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Migrating animals may use several sources of directional information. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. A bird can orient by the sun when it is visible. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Clouds can prevent direct observation of the sun. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. An animal may still navigate after one cue is removed by relying on another. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Experiments should investigate how cues interact as well as their separate effects. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"factor\" is closest in meaning to...","options":["A change that occurs by accident.","A condition or element that contributes to a result.","A final conclusion without supporting evidence.","A tool used to record information."],"answer":"A condition or element that contributes to a result.","why":"In this context, \"factor\" means a condition or element that contributes to a result."},"37":{"type":"Read an Academic Passage","source":"The topic of animal navigation illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Migrating animals may use several sources of directional information. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. A bird can orient by the sun when it is visible. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Clouds can prevent direct observation of the sun. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. An animal may still navigate after one cue is removed by relying on another. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Experiments should investigate how cues interact as well as their separate effects. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"Why might another cue be necessary?","options":["Weather can hide a visual reference.","The availability of multiple cues.","The position of the sun.","The animal may compensate."],"answer":"Weather can hide a visual reference.","why":"Clouds can prevent direct observation of the sun. → Weather can hide a visual reference."},"38":{"type":"Read an Academic Passage","source":"The topic of animal navigation illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Migrating animals may use several sources of directional information. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. A bird can orient by the sun when it is visible. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Clouds can prevent direct observation of the sun. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. An animal may still navigate after one cue is removed by relying on another. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Experiments should investigate how cues interact as well as their separate effects. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"Why does successful navigation not prove a removed cue was irrelevant?","options":["The availability of multiple cues.","The position of the sun.","Weather can hide a visual reference.","The animal may compensate."],"answer":"The animal may compensate.","why":"An animal may still navigate after one cue is removed by relying on another. → The animal may compensate."},"39":{"type":"Read an Academic Passage","source":"The topic of animal navigation illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Migrating animals may use several sources of directional information. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. A bird can orient by the sun when it is visible. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Clouds can prevent direct observation of the sun. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. An animal may still navigate after one cue is removed by relying on another. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Experiments should investigate how cues interact as well as their separate effects. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to animal navigation and why their context matters.","It claims that one measurement can explain every result."],"answer":"It explains several factors relevant to animal navigation and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}}}};

const readingRevision20261126Packet5 = {"previousBankVersion":"20261126-academic4","proposedBankVersion":"20261126-academic5","slots":{"10":{"35":{"type":"Read an Academic Passage","source":"The subject of digital archives offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Digitisation allows people far from an archive to consult its documents. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Automated recognition makes large collections searchable. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. Damaged paper and irregular handwriting can produce recognition errors. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Images of original pages allow uncertain readings to be inspected. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. A search index is useful for locating evidence but cannot replace original documents entirely. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","ask":"What is one benefit of digitisation?","options":["The software may misread it.","To verify questionable transcriptions.","Remote access.","By searching recognised text."],"answer":"Remote access.","why":"Digitisation allows people far from an archive to consult its documents. → Remote access."},"36":{"type":"Read an Academic Passage","source":"The subject of digital archives offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Digitisation allows people far from an archive to consult its documents. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Automated recognition makes large collections searchable. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. Damaged paper and irregular handwriting can produce recognition errors. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Images of original pages allow uncertain readings to be inspected. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. A search index is useful for locating evidence but cannot replace original documents entirely. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"influences\" is closest in meaning to...","options":["Describes something without changing it.","Affects or helps to shape something.","Measures something with exact numbers.","Removes an element from a system."],"answer":"Affects or helps to shape something.","why":"In this context, \"influences\" means affects or helps to shape something."},"37":{"type":"Read an Academic Passage","source":"The subject of digital archives offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Digitisation allows people far from an archive to consult its documents. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Automated recognition makes large collections searchable. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. Damaged paper and irregular handwriting can produce recognition errors. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Images of original pages allow uncertain readings to be inspected. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. A search index is useful for locating evidence but cannot replace original documents entirely. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","ask":"Why might a search miss a word?","options":["The software may misread it.","Remote access.","By searching recognised text.","To verify questionable transcriptions."],"answer":"The software may misread it.","why":"Damaged paper and irregular handwriting can produce recognition errors. → The software may misread it."},"38":{"type":"Read an Academic Passage","source":"The subject of digital archives offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Digitisation allows people far from an archive to consult its documents. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Automated recognition makes large collections searchable. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. Damaged paper and irregular handwriting can produce recognition errors. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Images of original pages allow uncertain readings to be inspected. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. A search index is useful for locating evidence but cannot replace original documents entirely. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","ask":"Why preserve images alongside text?","options":["Remote access.","By searching recognised text.","The software may misread it.","To verify questionable transcriptions."],"answer":"To verify questionable transcriptions.","why":"Images of original pages allow uncertain readings to be inspected. → To verify questionable transcriptions."},"39":{"type":"Read an Academic Passage","source":"The subject of digital archives offers a useful example of how evidence survives and is interpreted. Researchers must consider both the information preserved and the limits of each record. Digitisation allows people far from an archive to consult its documents. A surviving record reflects the choices made when it was created, stored, and later selected for preservation. Automated recognition makes large collections searchable. Historians therefore compare several kinds of evidence instead of treating one document as a complete account. Damaged paper and irregular handwriting can produce recognition errors. Details that seem unimportant to the original writer may become valuable when they are examined from a later perspective. Images of original pages allow uncertain readings to be inspected. The absence of information must be interpreted carefully, because a missing record does not necessarily mean an event never occurred. A search index is useful for locating evidence but cannot replace original documents entirely. By considering these limitations, researchers can build explanations that distinguish documented facts from reasonable possibilities. This approach allows researchers to separate documented evidence from assumptions and to revise an explanation when new records appear. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to digital archives and why their context matters.","It claims that one measurement can explain every result."],"answer":"It explains several factors relevant to digital archives and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"11":{"35":{"type":"Read an Academic Passage","source":"The study of meadow competition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Plants in dense meadows compete for light, water and nutrients. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Tall plants may intercept sunlight before it reaches shorter plants. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Some short plants begin growing before taller neighbours develop a canopy. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Shade-tolerant species can persist beneath taller vegetation. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Changing mowing schedules alters the times when sunlight reaches different species. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What drives competition?","options":["Greater access to light.","They grow earlier in the season.","Tolerance of low light.","Limited shared resources."],"answer":"Limited shared resources.","why":"Plants in dense meadows compete for light, water and nutrients. → Limited shared resources."},"36":{"type":"Read an Academic Passage","source":"The study of meadow competition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Plants in dense meadows compete for light, water and nutrients. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Tall plants may intercept sunlight before it reaches shorter plants. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Some short plants begin growing before taller neighbours develop a canopy. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Shade-tolerant species can persist beneath taller vegetation. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Changing mowing schedules alters the times when sunlight reaches different species. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"interpreted\" is closest in meaning to...","options":["Repeated without any change.","Removed from a written record.","Understood or explained.","Measured with an instrument."],"answer":"Understood or explained.","why":"In this context, \"interpreted\" means understood or explained."},"37":{"type":"Read an Academic Passage","source":"The study of meadow competition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Plants in dense meadows compete for light, water and nutrients. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Tall plants may intercept sunlight before it reaches shorter plants. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Some short plants begin growing before taller neighbours develop a canopy. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Shade-tolerant species can persist beneath taller vegetation. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Changing mowing schedules alters the times when sunlight reaches different species. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"How can short plants avoid early shading?","options":["Tolerance of low light.","They grow earlier in the season.","Limited shared resources.","Greater access to light."],"answer":"They grow earlier in the season.","why":"Some short plants begin growing before taller neighbours develop a canopy. → They grow earlier in the season."},"38":{"type":"Read an Academic Passage","source":"The study of meadow competition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Plants in dense meadows compete for light, water and nutrients. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Tall plants may intercept sunlight before it reaches shorter plants. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Some short plants begin growing before taller neighbours develop a canopy. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Shade-tolerant species can persist beneath taller vegetation. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Changing mowing schedules alters the times when sunlight reaches different species. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What is another strategy for surviving competition?","options":["Tolerance of low light.","Limited shared resources.","Greater access to light.","They grow earlier in the season."],"answer":"Tolerance of low light.","why":"Shade-tolerant species can persist beneath taller vegetation. → Tolerance of low light."},"39":{"type":"Read an Academic Passage","source":"The study of meadow competition depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Plants in dense meadows compete for light, water and nutrients. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Tall plants may intercept sunlight before it reaches shorter plants. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Some short plants begin growing before taller neighbours develop a canopy. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Shade-tolerant species can persist beneath taller vegetation. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Changing mowing schedules alters the times when sunlight reaches different species. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to meadow competition and why their context matters."],"answer":"It explains several factors relevant to meadow competition and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"12":{"35":{"type":"Read an Academic Passage","source":"The topic of museum interpretation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A museum label has limited space, so curators must select information. Comparing versions can reveal which features are essential and which can change without altering the central effect. Specialist labels can assume knowledge that casual visitors lack. The setting in which an object is displayed or performed may also influence the way people respond to it. A short introduction can present the essential context. This makes careful observation important, because interpretation involves both the material itself and the context around it. Optional panels or guides can provide more detailed explanations. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Layered information allows visitors to choose how deeply to explore a subject. A change that seems minor to the creator may influence how an audience understands the whole work. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"Why cannot every detail appear on a label?","options":["They require prior knowledge.","To communicate key information quickly.","Use additional interpretive materials.","The available space is restricted."],"answer":"The available space is restricted.","why":"A museum label has limited space, so curators must select information. → The available space is restricted."},"36":{"type":"Read an Academic Passage","source":"The topic of museum interpretation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A museum label has limited space, so curators must select information. Comparing versions can reveal which features are essential and which can change without altering the central effect. Specialist labels can assume knowledge that casual visitors lack. The setting in which an object is displayed or performed may also influence the way people respond to it. A short introduction can present the essential context. This makes careful observation important, because interpretation involves both the material itself and the context around it. Optional panels or guides can provide more detailed explanations. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Layered information allows visitors to choose how deeply to explore a subject. A change that seems minor to the creator may influence how an audience understands the whole work. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"context\" is closest in meaning to...","options":["A tool used to record information.","A prediction about what may happen.","The circumstances surrounding an event or process.","A result measured at the end of a process."],"answer":"The circumstances surrounding an event or process.","why":"In this context, \"context\" means the circumstances surrounding an event or process."},"37":{"type":"Read an Academic Passage","source":"The topic of museum interpretation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A museum label has limited space, so curators must select information. Comparing versions can reveal which features are essential and which can change without altering the central effect. Specialist labels can assume knowledge that casual visitors lack. The setting in which an object is displayed or performed may also influence the way people respond to it. A short introduction can present the essential context. This makes careful observation important, because interpretation involves both the material itself and the context around it. Optional panels or guides can provide more detailed explanations. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Layered information allows visitors to choose how deeply to explore a subject. A change that seems minor to the creator may influence how an audience understands the whole work. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"What is the purpose of an introductory label?","options":["Use additional interpretive materials.","To communicate key information quickly.","The available space is restricted.","They require prior knowledge."],"answer":"To communicate key information quickly.","why":"A short introduction can present the essential context. → To communicate key information quickly."},"38":{"type":"Read an Academic Passage","source":"The topic of museum interpretation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A museum label has limited space, so curators must select information. Comparing versions can reveal which features are essential and which can change without altering the central effect. Specialist labels can assume knowledge that casual visitors lack. The setting in which an object is displayed or performed may also influence the way people respond to it. A short introduction can present the essential context. This makes careful observation important, because interpretation involves both the material itself and the context around it. Optional panels or guides can provide more detailed explanations. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Layered information allows visitors to choose how deeply to explore a subject. A change that seems minor to the creator may influence how an audience understands the whole work. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"How can interested visitors learn more?","options":["Use additional interpretive materials.","The available space is restricted.","They require prior knowledge.","To communicate key information quickly."],"answer":"Use additional interpretive materials.","why":"Optional panels or guides can provide more detailed explanations. → Use additional interpretive materials."},"39":{"type":"Read an Academic Passage","source":"The topic of museum interpretation can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A museum label has limited space, so curators must select information. Comparing versions can reveal which features are essential and which can change without altering the central effect. Specialist labels can assume knowledge that casual visitors lack. The setting in which an object is displayed or performed may also influence the way people respond to it. A short introduction can present the essential context. This makes careful observation important, because interpretation involves both the material itself and the context around it. Optional panels or guides can provide more detailed explanations. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Layered information allows visitors to choose how deeply to explore a subject. A change that seems minor to the creator may influence how an audience understands the whole work. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to museum interpretation and why their context matters."],"answer":"It explains several factors relevant to museum interpretation and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}}}};

const readingRevision20261126Packet6 = {"previousBankVersion":"20261126-academic5","proposedBankVersion":"20261126-academic6","slots":{"13":{"35":{"type":"Read an Academic Passage","source":"The study of battery storage depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Solar generation depends on sunlight, while electricity demand follows human activities. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Batteries can absorb surplus energy and release it later. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Capacity describes the amount of energy that can be stored. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Power describes the rate at which energy is delivered. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. A low-power battery may not meet a brief large load despite having sufficient stored energy. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Why may production and demand peak at different times?","options":["They respond to different conditions.","It shifts energy use across time.","The total amount of stored energy.","It measures delivery rate."],"answer":"They respond to different conditions.","why":"Solar generation depends on sunlight, while electricity demand follows human activities. → They respond to different conditions."},"36":{"type":"Read an Academic Passage","source":"The study of battery storage depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Solar generation depends on sunlight, while electricity demand follows human activities. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Batteries can absorb surplus energy and release it later. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Capacity describes the amount of energy that can be stored. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Power describes the rate at which energy is delivered. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. A low-power battery may not meet a brief large load despite having sufficient stored energy. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"factor\" is closest in meaning to...","options":["A final conclusion without supporting evidence.","A tool used to record information.","A change that occurs by accident.","A condition or element that contributes to a result."],"answer":"A condition or element that contributes to a result.","why":"In this context, \"factor\" means a condition or element that contributes to a result."},"37":{"type":"Read an Academic Passage","source":"The study of battery storage depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Solar generation depends on sunlight, while electricity demand follows human activities. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Batteries can absorb surplus energy and release it later. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Capacity describes the amount of energy that can be stored. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Power describes the rate at which energy is delivered. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. A low-power battery may not meet a brief large load despite having sufficient stored energy. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What does storage capacity measure?","options":["It shifts energy use across time.","It measures delivery rate.","The total amount of stored energy.","They respond to different conditions."],"answer":"The total amount of stored energy.","why":"Capacity describes the amount of energy that can be stored. → The total amount of stored energy."},"38":{"type":"Read an Academic Passage","source":"The study of battery storage depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Solar generation depends on sunlight, while electricity demand follows human activities. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Batteries can absorb surplus energy and release it later. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Capacity describes the amount of energy that can be stored. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Power describes the rate at which energy is delivered. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. A low-power battery may not meet a brief large load despite having sufficient stored energy. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What distinguishes power from capacity?","options":["The total amount of stored energy.","It measures delivery rate.","They respond to different conditions.","It shifts energy use across time."],"answer":"It measures delivery rate.","why":"Power describes the rate at which energy is delivered. → It measures delivery rate."},"39":{"type":"Read an Academic Passage","source":"The study of battery storage depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Solar generation depends on sunlight, while electricity demand follows human activities. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Batteries can absorb surplus energy and release it later. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Capacity describes the amount of energy that can be stored. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Power describes the rate at which energy is delivered. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. A low-power battery may not meet a brief large load despite having sufficient stored energy. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It explains several factors relevant to battery storage and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains several factors relevant to battery storage and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"14":{"35":{"type":"Read an Academic Passage","source":"The topic of coral bleaching illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Many reef-building corals receive part of their energy from microscopic algae. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Unusually warm water can disrupt the relationship between coral and algae. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Loss of many algae causes the coral to become pale. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Corals can recover if stressful conditions end soon enough. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Prolonged heat can increase mortality by reducing the coral's energy supply. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"What do the algae provide?","options":["Heat stress.","The coral loses pigmented partners.","The partnership may be restored.","A contribution to the coral's energy supply."],"answer":"A contribution to the coral's energy supply.","why":"Many reef-building corals receive part of their energy from microscopic algae. → A contribution to the coral's energy supply."},"36":{"type":"Read an Academic Passage","source":"The topic of coral bleaching illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Many reef-building corals receive part of their energy from microscopic algae. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Unusually warm water can disrupt the relationship between coral and algae. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Loss of many algae causes the coral to become pale. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Corals can recover if stressful conditions end soon enough. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Prolonged heat can increase mortality by reducing the coral's energy supply. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"influences\" is closest in meaning to...","options":["Removes an element from a system.","Describes something without changing it.","Affects or helps to shape something.","Measures something with exact numbers."],"answer":"Affects or helps to shape something.","why":"In this context, \"influences\" means affects or helps to shape something."},"37":{"type":"Read an Academic Passage","source":"The topic of coral bleaching illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Many reef-building corals receive part of their energy from microscopic algae. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Unusually warm water can disrupt the relationship between coral and algae. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Loss of many algae causes the coral to become pale. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Corals can recover if stressful conditions end soon enough. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Prolonged heat can increase mortality by reducing the coral's energy supply. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"Why does bleaching change appearance?","options":["The partnership may be restored.","The coral loses pigmented partners.","A contribution to the coral's energy supply.","Heat stress."],"answer":"The coral loses pigmented partners.","why":"Loss of many algae causes the coral to become pale. → The coral loses pigmented partners."},"38":{"type":"Read an Academic Passage","source":"The topic of coral bleaching illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Many reef-building corals receive part of their energy from microscopic algae. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Unusually warm water can disrupt the relationship between coral and algae. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Loss of many algae causes the coral to become pale. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Corals can recover if stressful conditions end soon enough. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Prolonged heat can increase mortality by reducing the coral's energy supply. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"Why is bleaching not always fatal?","options":["The partnership may be restored.","A contribution to the coral's energy supply.","Heat stress.","The coral loses pigmented partners."],"answer":"The partnership may be restored.","why":"Corals can recover if stressful conditions end soon enough. → The partnership may be restored."},"39":{"type":"Read an Academic Passage","source":"The topic of coral bleaching illustrates how connected environmental factors can shape a result. Researchers examine individual observations, then consider how local conditions influence the wider process. Many reef-building corals receive part of their energy from microscopic algae. These comparisons help explain why the same intervention can work well in one setting but produce a smaller effect elsewhere. Unusually warm water can disrupt the relationship between coral and algae. The effect is strongest where the surrounding conditions allow the process to continue, and it may become weaker when those conditions change. Loss of many algae causes the coral to become pale. For this reason, researchers compare locations rather than assuming that one observation describes an entire region. Corals can recover if stressful conditions end soon enough. The pattern also changes over time, so measurements taken on different days can reveal information that a single visit would miss. Prolonged heat can increase mortality by reducing the coral's energy supply. A second influence may produce a similar result, which makes it important to separate direct causes from accompanying conditions. Taken together, these observations show why the process must be understood in its setting rather than reduced to one visible outcome. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to coral bleaching and why their context matters."],"answer":"It explains several factors relevant to coral bleaching and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"15":{"35":{"type":"Read an Academic Passage","source":"The study of experimental controls depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers may divide similar plants into a treated and untreated group. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Both groups receive comparable light and water. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. The untreated group provides a reference for normal development. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Without a control, favourable weather could be mistaken for a treatment effect. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A control improves inference but does not eliminate all uncertainty. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What comparison is central to the experiment?","options":["Plants receiving and not receiving the treatment.","To limit alternative explanations.","A baseline.","Growth may have other causes."],"answer":"Plants receiving and not receiving the treatment.","why":"Researchers may divide similar plants into a treated and untreated group. → Plants receiving and not receiving the treatment."},"36":{"type":"Read an Academic Passage","source":"The study of experimental controls depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers may divide similar plants into a treated and untreated group. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Both groups receive comparable light and water. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. The untreated group provides a reference for normal development. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Without a control, favourable weather could be mistaken for a treatment effect. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A control improves inference but does not eliminate all uncertainty. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"interpreted\" is closest in meaning to...","options":["Measured with an instrument.","Repeated without any change.","Removed from a written record.","Understood or explained."],"answer":"Understood or explained.","why":"In this context, \"interpreted\" means understood or explained."},"37":{"type":"Read an Academic Passage","source":"The study of experimental controls depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers may divide similar plants into a treated and untreated group. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Both groups receive comparable light and water. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. The untreated group provides a reference for normal development. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Without a control, favourable weather could be mistaken for a treatment effect. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A control improves inference but does not eliminate all uncertainty. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What is its role?","options":["To limit alternative explanations.","Growth may have other causes.","A baseline.","Plants receiving and not receiving the treatment."],"answer":"A baseline.","why":"The untreated group provides a reference for normal development. → A baseline."},"38":{"type":"Read an Academic Passage","source":"The study of experimental controls depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers may divide similar plants into a treated and untreated group. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Both groups receive comparable light and water. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. The untreated group provides a reference for normal development. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Without a control, favourable weather could be mistaken for a treatment effect. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A control improves inference but does not eliminate all uncertainty. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Why is a comparison necessary?","options":["A baseline.","Growth may have other causes.","Plants receiving and not receiving the treatment.","To limit alternative explanations."],"answer":"Growth may have other causes.","why":"Without a control, favourable weather could be mistaken for a treatment effect. → Growth may have other causes."},"39":{"type":"Read an Academic Passage","source":"The study of experimental controls depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Researchers may divide similar plants into a treated and untreated group. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Both groups receive comparable light and water. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. The untreated group provides a reference for normal development. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Without a control, favourable weather could be mistaken for a treatment effect. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A control improves inference but does not eliminate all uncertainty. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It explains several factors relevant to experimental controls and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains several factors relevant to experimental controls and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}}}};

const readingRevision20261126Packet7 = {"previousBankVersion":"20261126-academic6","proposedBankVersion":"20261126-academic7","slots":{"16":{"35":{"type":"Read an Academic Passage","source":"The study of sound transmission depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Sound passes between rooms through air gaps and solid structures. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Sealing gaps around a door reduces some airborne sound. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Footsteps may transmit vibration through floors despite a sealed door. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A resilient layer beneath flooring can reduce vibration transfer. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Diagnosing the source and pathway helps select an appropriate treatment. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What are two possible transmission routes?","options":["They travel through the structure.","A layer that isolates movement.","Airborne paths and structural vibration.","Noise passing through the air."],"answer":"Airborne paths and structural vibration.","why":"Sound passes between rooms through air gaps and solid structures. → Airborne paths and structural vibration."},"36":{"type":"Read an Academic Passage","source":"The study of sound transmission depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Sound passes between rooms through air gaps and solid structures. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Sealing gaps around a door reduces some airborne sound. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Footsteps may transmit vibration through floors despite a sealed door. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A resilient layer beneath flooring can reduce vibration transfer. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Diagnosing the source and pathway helps select an appropriate treatment. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"context\" is closest in meaning to...","options":["A prediction about what may happen.","The circumstances surrounding an event or process.","A result measured at the end of a process.","A tool used to record information."],"answer":"The circumstances surrounding an event or process.","why":"In this context, \"context\" means the circumstances surrounding an event or process."},"37":{"type":"Read an Academic Passage","source":"The study of sound transmission depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Sound passes between rooms through air gaps and solid structures. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Sealing gaps around a door reduces some airborne sound. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Footsteps may transmit vibration through floors despite a sealed door. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A resilient layer beneath flooring can reduce vibration transfer. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Diagnosing the source and pathway helps select an appropriate treatment. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Why can footsteps remain audible?","options":["They travel through the structure.","Airborne paths and structural vibration.","Noise passing through the air.","A layer that isolates movement."],"answer":"They travel through the structure.","why":"Footsteps may transmit vibration through floors despite a sealed door. → They travel through the structure."},"38":{"type":"Read an Academic Passage","source":"The study of sound transmission depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Sound passes between rooms through air gaps and solid structures. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Sealing gaps around a door reduces some airborne sound. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Footsteps may transmit vibration through floors despite a sealed door. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A resilient layer beneath flooring can reduce vibration transfer. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Diagnosing the source and pathway helps select an appropriate treatment. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What can address structural transmission?","options":["Airborne paths and structural vibration.","Noise passing through the air.","They travel through the structure.","A layer that isolates movement."],"answer":"A layer that isolates movement.","why":"A resilient layer beneath flooring can reduce vibration transfer. → A layer that isolates movement."},"39":{"type":"Read an Academic Passage","source":"The study of sound transmission depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Sound passes between rooms through air gaps and solid structures. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Sealing gaps around a door reduces some airborne sound. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Footsteps may transmit vibration through floors despite a sealed door. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. A resilient layer beneath flooring can reduce vibration transfer. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Diagnosing the source and pathway helps select an appropriate treatment. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to sound transmission and why their context matters.","It claims that one measurement can explain every result."],"answer":"It explains several factors relevant to sound transmission and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"17":{"35":{"type":"Read an Academic Passage","source":"The study of seasonal wetlands depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Some wetlands fill in rainy months and dry later in the year. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Fish may be unable to survive the dry period. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Reduced fish predation can benefit some amphibian larvae. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Permanent flooding may allow fish populations to establish. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Conservation may require protecting natural flooding and drying patterns. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What characterises these habitats?","options":["It can reduce the risk of being eaten.","New predators may survive there.","A recurring change in water availability.","The habitat periodically loses water."],"answer":"A recurring change in water availability.","why":"Some wetlands fill in rainy months and dry later in the year. → A recurring change in water availability."},"36":{"type":"Read an Academic Passage","source":"The study of seasonal wetlands depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Some wetlands fill in rainy months and dry later in the year. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Fish may be unable to survive the dry period. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Reduced fish predation can benefit some amphibian larvae. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Permanent flooding may allow fish populations to establish. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Conservation may require protecting natural flooding and drying patterns. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"factor\" is closest in meaning to...","options":["A change that occurs by accident.","A condition or element that contributes to a result.","A final conclusion without supporting evidence.","A tool used to record information."],"answer":"A condition or element that contributes to a result.","why":"In this context, \"factor\" means a condition or element that contributes to a result."},"37":{"type":"Read an Academic Passage","source":"The study of seasonal wetlands depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Some wetlands fill in rainy months and dry later in the year. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Fish may be unable to survive the dry period. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Reduced fish predation can benefit some amphibian larvae. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Permanent flooding may allow fish populations to establish. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Conservation may require protecting natural flooding and drying patterns. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"How can fish absence affect amphibians?","options":["It can reduce the risk of being eaten.","A recurring change in water availability.","The habitat periodically loses water.","New predators may survive there."],"answer":"It can reduce the risk of being eaten.","why":"Reduced fish predation can benefit some amphibian larvae. → It can reduce the risk of being eaten."},"38":{"type":"Read an Academic Passage","source":"The study of seasonal wetlands depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Some wetlands fill in rainy months and dry later in the year. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Fish may be unable to survive the dry period. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Reduced fish predation can benefit some amphibian larvae. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Permanent flooding may allow fish populations to establish. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Conservation may require protecting natural flooding and drying patterns. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Why can keeping a pool full alter its ecology?","options":["A recurring change in water availability.","The habitat periodically loses water.","It can reduce the risk of being eaten.","New predators may survive there."],"answer":"New predators may survive there.","why":"Permanent flooding may allow fish populations to establish. → New predators may survive there."},"39":{"type":"Read an Academic Passage","source":"The study of seasonal wetlands depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Some wetlands fill in rainy months and dry later in the year. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Fish may be unable to survive the dry period. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Reduced fish predation can benefit some amphibian larvae. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Permanent flooding may allow fish populations to establish. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Conservation may require protecting natural flooding and drying patterns. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to seasonal wetlands and why their context matters.","It claims that one measurement can explain every result."],"answer":"It explains several factors relevant to seasonal wetlands and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"18":{"35":{"type":"Read an Academic Passage","source":"The study of price signals depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Scarcity can raise a good's price when demand remains strong. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Higher prices may encourage buyers to consume less. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Producers may expand output when prices rise. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Capacity expansion takes time, so supply may not rise immediately. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Consumers with few alternatives may find it difficult to reduce use. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What can a price increase signal?","options":["Additional capacity is not instant.","Limited supply relative to demand.","By reducing purchases.","By increasing production."],"answer":"Limited supply relative to demand.","why":"Scarcity can raise a good's price when demand remains strong. → Limited supply relative to demand."},"36":{"type":"Read an Academic Passage","source":"The study of price signals depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Scarcity can raise a good's price when demand remains strong. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Higher prices may encourage buyers to consume less. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Producers may expand output when prices rise. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Capacity expansion takes time, so supply may not rise immediately. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Consumers with few alternatives may find it difficult to reduce use. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"influences\" is closest in meaning to...","options":["Affects or helps to shape something.","Measures something with exact numbers.","Removes an element from a system.","Describes something without changing it."],"answer":"Affects or helps to shape something.","why":"In this context, \"influences\" means affects or helps to shape something."},"37":{"type":"Read an Academic Passage","source":"The study of price signals depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Scarcity can raise a good's price when demand remains strong. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Higher prices may encourage buyers to consume less. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Producers may expand output when prices rise. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Capacity expansion takes time, so supply may not rise immediately. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Consumers with few alternatives may find it difficult to reduce use. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"How can sellers respond?","options":["Limited supply relative to demand.","By reducing purchases.","Additional capacity is not instant.","By increasing production."],"answer":"By increasing production.","why":"Producers may expand output when prices rise. → By increasing production."},"38":{"type":"Read an Academic Passage","source":"The study of price signals depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Scarcity can raise a good's price when demand remains strong. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Higher prices may encourage buyers to consume less. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Producers may expand output when prices rise. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Capacity expansion takes time, so supply may not rise immediately. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Consumers with few alternatives may find it difficult to reduce use. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Why can producer responses be delayed?","options":["By reducing purchases.","By increasing production.","Additional capacity is not instant.","Limited supply relative to demand."],"answer":"Additional capacity is not instant.","why":"Capacity expansion takes time, so supply may not rise immediately. → Additional capacity is not instant."},"39":{"type":"Read an Academic Passage","source":"The study of price signals depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Scarcity can raise a good's price when demand remains strong. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Higher prices may encourage buyers to consume less. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Producers may expand output when prices rise. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Capacity expansion takes time, so supply may not rise immediately. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Consumers with few alternatives may find it difficult to reduce use. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains several factors relevant to price signals and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains several factors relevant to price signals and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}}}};

const readingRevision20261126Packet8 = {"previousBankVersion":"20261126-academic7","proposedBankVersion":"20261126-academic8","slots":{"19":{"35":{"type":"Read an Academic Passage","source":"The topic of colour perception can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A white object reflects different light under different lamps. This makes careful observation important, because interpretation involves both the material itself and the context around it. The visual system uses nearby surfaces as contextual clues. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Colour constancy helps objects look similar across lighting conditions. A change that seems minor to the creator may influence how an audience understands the whole work. When clues are absent, observers can disagree about the colour of an image. Comparing versions can reveal which features are essential and which can change without altering the central effect. Perceived colour reflects both incoming light and assumptions about the light source. The setting in which an object is displayed or performed may also influence the way people respond to it. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"Why can the physical light reaching the eye vary?","options":["Illumination changes.","It considers surrounding information.","Relative stability in perceived colour.","The lighting context is uncertain."],"answer":"Illumination changes.","why":"A white object reflects different light under different lamps. → Illumination changes."},"36":{"type":"Read an Academic Passage","source":"The topic of colour perception can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A white object reflects different light under different lamps. This makes careful observation important, because interpretation involves both the material itself and the context around it. The visual system uses nearby surfaces as contextual clues. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Colour constancy helps objects look similar across lighting conditions. A change that seems minor to the creator may influence how an audience understands the whole work. When clues are absent, observers can disagree about the colour of an image. Comparing versions can reveal which features are essential and which can change without altering the central effect. Perceived colour reflects both incoming light and assumptions about the light source. The setting in which an object is displayed or performed may also influence the way people respond to it. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"interpreted\" is closest in meaning to...","options":["Measured with an instrument.","Repeated without any change.","Removed from a written record.","Understood or explained."],"answer":"Understood or explained.","why":"In this context, \"interpreted\" means understood or explained."},"37":{"type":"Read an Academic Passage","source":"The topic of colour perception can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A white object reflects different light under different lamps. This makes careful observation important, because interpretation involves both the material itself and the context around it. The visual system uses nearby surfaces as contextual clues. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Colour constancy helps objects look similar across lighting conditions. A change that seems minor to the creator may influence how an audience understands the whole work. When clues are absent, observers can disagree about the colour of an image. Comparing versions can reveal which features are essential and which can change without altering the central effect. Perceived colour reflects both incoming light and assumptions about the light source. The setting in which an object is displayed or performed may also influence the way people respond to it. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"What does colour constancy preserve?","options":["It considers surrounding information.","The lighting context is uncertain.","Relative stability in perceived colour.","Illumination changes."],"answer":"Relative stability in perceived colour.","why":"Colour constancy helps objects look similar across lighting conditions. → Relative stability in perceived colour."},"38":{"type":"Read an Academic Passage","source":"The topic of colour perception can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A white object reflects different light under different lamps. This makes careful observation important, because interpretation involves both the material itself and the context around it. The visual system uses nearby surfaces as contextual clues. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Colour constancy helps objects look similar across lighting conditions. A change that seems minor to the creator may influence how an audience understands the whole work. When clues are absent, observers can disagree about the colour of an image. Comparing versions can reveal which features are essential and which can change without altering the central effect. Perceived colour reflects both incoming light and assumptions about the light source. The setting in which an object is displayed or performed may also influence the way people respond to it. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"Why can ambiguous pictures produce disagreement?","options":["Relative stability in perceived colour.","The lighting context is uncertain.","Illumination changes.","It considers surrounding information."],"answer":"The lighting context is uncertain.","why":"When clues are absent, observers can disagree about the colour of an image. → The lighting context is uncertain."},"39":{"type":"Read an Academic Passage","source":"The topic of colour perception can be examined by looking at the way separate elements combine. A small change may affect the whole result, even when most features remain unchanged. A white object reflects different light under different lamps. This makes careful observation important, because interpretation involves both the material itself and the context around it. The visual system uses nearby surfaces as contextual clues. The final impression depends on how individual elements work together, rather than on the presence of any single feature. Colour constancy helps objects look similar across lighting conditions. A change that seems minor to the creator may influence how an audience understands the whole work. When clues are absent, observers can disagree about the colour of an image. Comparing versions can reveal which features are essential and which can change without altering the central effect. Perceived colour reflects both incoming light and assumptions about the light source. The setting in which an object is displayed or performed may also influence the way people respond to it. The overall effect emerges from the relationship among the parts, not from any single detail considered on its own. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It explains several factors relevant to colour perception and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications."],"answer":"It explains several factors relevant to colour perception and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"20":{"35":{"type":"Read an Academic Passage","source":"The study of ocean circulation depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Winds, Earth's rotation and continent shapes influence surface currents. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Water density depends partly on salinity and temperature. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Cold salty water may sink when it is denser than surrounding water. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Currents transport heat and dissolved substances over large distances. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Several forces operate together, so responses to changes can be complex. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What shapes surface ocean circulation?","options":["Salt content and temperature.","A density difference.","Thermal energy and dissolved material.","Atmospheric and geographical forces."],"answer":"Atmospheric and geographical forces.","why":"Winds, Earth's rotation and continent shapes influence surface currents. → Atmospheric and geographical forces."},"36":{"type":"Read an Academic Passage","source":"The study of ocean circulation depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Winds, Earth's rotation and continent shapes influence surface currents. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Water density depends partly on salinity and temperature. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Cold salty water may sink when it is denser than surrounding water. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Currents transport heat and dissolved substances over large distances. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Several forces operate together, so responses to changes can be complex. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"context\" is closest in meaning to...","options":["A tool used to record information.","A prediction about what may happen.","The circumstances surrounding an event or process.","A result measured at the end of a process."],"answer":"The circumstances surrounding an event or process.","why":"In this context, \"context\" means the circumstances surrounding an event or process."},"37":{"type":"Read an Academic Passage","source":"The study of ocean circulation depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Winds, Earth's rotation and continent shapes influence surface currents. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Water density depends partly on salinity and temperature. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Cold salty water may sink when it is denser than surrounding water. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Currents transport heat and dissolved substances over large distances. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Several forces operate together, so responses to changes can be complex. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What can cause downward movement?","options":["Thermal energy and dissolved material.","A density difference.","Atmospheric and geographical forces.","Salt content and temperature."],"answer":"A density difference.","why":"Cold salty water may sink when it is denser than surrounding water. → A density difference."},"38":{"type":"Read an Academic Passage","source":"The study of ocean circulation depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Winds, Earth's rotation and continent shapes influence surface currents. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Water density depends partly on salinity and temperature. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Cold salty water may sink when it is denser than surrounding water. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Currents transport heat and dissolved substances over large distances. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Several forces operate together, so responses to changes can be complex. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"What does ocean circulation redistribute?","options":["Thermal energy and dissolved material.","Atmospheric and geographical forces.","Salt content and temperature.","A density difference."],"answer":"Thermal energy and dissolved material.","why":"Currents transport heat and dissolved substances over large distances. → Thermal energy and dissolved material."},"39":{"type":"Read an Academic Passage","source":"The study of ocean circulation depends on careful observation and comparison. Researchers record the conditions of an investigation so that an apparent pattern can be tested rather than assumed. Winds, Earth's rotation and continent shapes influence surface currents. A measurement becomes useful only when the method and conditions are recorded well enough for another person to interpret it. Water density depends partly on salinity and temperature. Researchers must decide whether an unusual result reflects an error, a real exception, or a limitation in the method. Cold salty water may sink when it is denser than surrounding water. Repeating the observation can reveal whether the same pattern appears under comparable conditions. Currents transport heat and dissolved substances over large distances. The choice of comparison also matters, because a poorly matched example can introduce a new source of uncertainty. Several forces operate together, so responses to changes can be complex. Careful methods do not remove every doubt, but they make the conclusions easier to test and revise. Careful comparison does not eliminate uncertainty, but it produces conclusions that can be examined and improved by later work. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it.","It argues that the topic has no practical applications.","It explains several factors relevant to ocean circulation and why their context matters."],"answer":"It explains several factors relevant to ocean circulation and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}},"21":{"35":{"type":"Read an Academic Passage","source":"Research into transport networks often focuses on the relationship between individual decisions and the wider setting. Patterns become clearer when several groups or situations are compared. A fast train can save little time if the connecting bus requires a long wait. Researchers often compare several groups to determine whether the result reflects a general tendency or a local situation. Coordinating departures can reduce waiting without changing vehicle speed. The information available to participants can influence their choices, even when the formal rules remain unchanged. Very tight transfers are vulnerable to late arrivals. Observations made at one moment may overlook changes that occur as people become familiar with a new system. Extra transfer time can absorb ordinary delays. This is why a useful explanation considers both the stated rules and the way people actually behave. Effective planning balances speed and reliability across the complete journey. People do not respond to an arrangement in exactly the same way, so patterns must be interpreted with attention to individual circumstances. The examples demonstrate that general conclusions are strongest when they account for differences between people and circumstances. The surrounding context influences how each factor should be interpreted.","ask":"What can cancel the benefit of a fast route?","options":["It provides flexibility.","Transfer delays.","Align service timetables.","Passengers may miss the next service."],"answer":"Transfer delays.","why":"A fast train can save little time if the connecting bus requires a long wait. → Transfer delays."},"36":{"type":"Read an Academic Passage","source":"Research into transport networks often focuses on the relationship between individual decisions and the wider setting. Patterns become clearer when several groups or situations are compared. A fast train can save little time if the connecting bus requires a long wait. Researchers often compare several groups to determine whether the result reflects a general tendency or a local situation. Coordinating departures can reduce waiting without changing vehicle speed. The information available to participants can influence their choices, even when the formal rules remain unchanged. Very tight transfers are vulnerable to late arrivals. Observations made at one moment may overlook changes that occur as people become familiar with a new system. Extra transfer time can absorb ordinary delays. This is why a useful explanation considers both the stated rules and the way people actually behave. Effective planning balances speed and reliability across the complete journey. People do not respond to an arrangement in exactly the same way, so patterns must be interpreted with attention to individual circumstances. The examples demonstrate that general conclusions are strongest when they account for differences between people and circumstances. The surrounding context influences how each factor should be interpreted.","ask":"In the passage, the word \"factor\" is closest in meaning to...","options":["A condition or element that contributes to a result.","A final conclusion without supporting evidence.","A tool used to record information.","A change that occurs by accident."],"answer":"A condition or element that contributes to a result.","why":"In this context, \"factor\" means a condition or element that contributes to a result."},"37":{"type":"Read an Academic Passage","source":"Research into transport networks often focuses on the relationship between individual decisions and the wider setting. Patterns become clearer when several groups or situations are compared. A fast train can save little time if the connecting bus requires a long wait. Researchers often compare several groups to determine whether the result reflects a general tendency or a local situation. Coordinating departures can reduce waiting without changing vehicle speed. The information available to participants can influence their choices, even when the formal rules remain unchanged. Very tight transfers are vulnerable to late arrivals. Observations made at one moment may overlook changes that occur as people become familiar with a new system. Extra transfer time can absorb ordinary delays. This is why a useful explanation considers both the stated rules and the way people actually behave. Effective planning balances speed and reliability across the complete journey. People do not respond to an arrangement in exactly the same way, so patterns must be interpreted with attention to individual circumstances. The examples demonstrate that general conclusions are strongest when they account for differences between people and circumstances. The surrounding context influences how each factor should be interpreted.","ask":"What is the disadvantage of a short connection?","options":["Transfer delays.","Align service timetables.","It provides flexibility.","Passengers may miss the next service."],"answer":"Passengers may miss the next service.","why":"Very tight transfers are vulnerable to late arrivals. → Passengers may miss the next service."},"38":{"type":"Read an Academic Passage","source":"Research into transport networks often focuses on the relationship between individual decisions and the wider setting. Patterns become clearer when several groups or situations are compared. A fast train can save little time if the connecting bus requires a long wait. Researchers often compare several groups to determine whether the result reflects a general tendency or a local situation. Coordinating departures can reduce waiting without changing vehicle speed. The information available to participants can influence their choices, even when the formal rules remain unchanged. Very tight transfers are vulnerable to late arrivals. Observations made at one moment may overlook changes that occur as people become familiar with a new system. Extra transfer time can absorb ordinary delays. This is why a useful explanation considers both the stated rules and the way people actually behave. Effective planning balances speed and reliability across the complete journey. People do not respond to an arrangement in exactly the same way, so patterns must be interpreted with attention to individual circumstances. The examples demonstrate that general conclusions are strongest when they account for differences between people and circumstances. The surrounding context influences how each factor should be interpreted.","ask":"What is the benefit of a buffer?","options":["Align service timetables.","Passengers may miss the next service.","It provides flexibility.","Transfer delays."],"answer":"It provides flexibility.","why":"Extra transfer time can absorb ordinary delays. → It provides flexibility."},"39":{"type":"Read an Academic Passage","source":"Research into transport networks often focuses on the relationship between individual decisions and the wider setting. Patterns become clearer when several groups or situations are compared. A fast train can save little time if the connecting bus requires a long wait. Researchers often compare several groups to determine whether the result reflects a general tendency or a local situation. Coordinating departures can reduce waiting without changing vehicle speed. The information available to participants can influence their choices, even when the formal rules remain unchanged. Very tight transfers are vulnerable to late arrivals. Observations made at one moment may overlook changes that occur as people become familiar with a new system. Extra transfer time can absorb ordinary delays. This is why a useful explanation considers both the stated rules and the way people actually behave. Effective planning balances speed and reliability across the complete journey. People do not respond to an arrangement in exactly the same way, so patterns must be interpreted with attention to individual circumstances. The examples demonstrate that general conclusions are strongest when they account for differences between people and circumstances. The surrounding context influences how each factor should be interpreted.","ask":"Which statement best summarizes the passage?","options":["It argues that the topic has no practical applications.","It explains several factors relevant to transport networks and why their context matters.","It claims that one measurement can explain every result.","It describes the subject without considering the conditions that affect it."],"answer":"It explains several factors relevant to transport networks and why their context matters.","why":"The passage combines several related observations and explains why they should be considered together."}}}};


// Package 13: original topic-specific C-test passages, versioned separately from academic8.
const readingClozePackage13Texts = [
  "A map necessarily leaves things out. Designers choose details that serve the intended journey. A railway diagram can therefore distort distances while showing connections clearly enough for passengers to change trains with confidence. For example, a map intended for cyclists may mark steep slopes and protected lanes while giving little attention to railway stations. The suitability of either map depends on the decisions its users must make, not simply on geographical accuracy.",
  "Many birds replace worn feathers gradually. During this period the remaining feathers continue to support flight. Growing an entire set at once might leave the bird unable to escape predators or travel between feeding places. The timing of feather replacement also varies among species. Birds that migrate long distances need flight feathers in good condition before departure, whereas birds that remain in one region may have more flexibility in the timing of their annual moult.",
  "A library catalogue separates titles from physical copies. Several readers may request the same title even when only one copy is available. Keeping these records separate makes it possible to order another copy without describing the book again. The distinction also matters when a volume is damaged. Staff can remove that particular copy from circulation without deleting the catalogue entry, and readers can still discover whether other copies of the same publication are available at nearby branches.",
  "Old photographs can hide useful information at their edges. A shop sign might reveal the location of an otherwise anonymous street. Before cropping an image, archivists therefore keep the complete version that later researchers can inspect. The original print can also provide evidence of alterations made later. Marks left by a photographer or printer may be visible on a physical copy, whereas a cropped digital image might give the impression that the surviving picture is complete.",
  "A drummer can change a rhythm without changing its speed. Moving the emphasis from one beat to another alters what listeners expect next. This simple shift sometimes makes a familiar pattern sound surprisingly unfamiliar. Musicians can use such changes to create tension before a return to the original emphasis. In an ensemble, the other players may continue to mark the original beat, allowing the audience to hear the contrast between the two patterns.",
  "Seeds do not all travel the same way. Some have thin wings that slow their fall from the tree. Others attach to passing animals and may reach distant ground before their tiny hooks finally come loose. These structures influence which locations are likely to receive new plants. A winged seed may travel farther when winds are strong, whereas a hooked seed depends on the routes of animals that brush against the plant during the dispersal season.",
  "A potter must allow clay to dry evenly. If the rim loses moisture faster than the base, the two parts shrink at different rates. Covering the rim loosely can reduce this difference and help prevent cracks. The thickness of the clay also affects drying time. A thick section may retain water after its surface appears dry, so experienced potters allow time for moisture within the object to reach the surface before placing the piece in a kiln.",
  "Exhibitions rarely contain everything a museum owns. Curators select objects that together answer a particular question. An ordinary household tool can thus deserve more space than an expensive ornament when the subject is daily work. The arrangement of objects can be as informative as their individual descriptions. Placing tools from different occupations beside one another, for example, allows visitors to compare how workers adapted similar materials to the particular demands of their tasks.",
  "Two clocks can agree and still be wrong. Comparing them with each other reveals whether their readings differ, but only an independent reference can show how closely either reading represents the actual time. This distinction becomes important when instruments are used to measure brief events. Two observers may record matching times, yet their results cannot be compared reliably with observations from another laboratory unless all the instruments have been checked against a common reference.",
  "A city pavement changes how rain reaches the soil. Water that would otherwise sink into open ground may instead flow rapidly toward the drain. Replacing selected paved areas with planted beds gives some of that water another route. The effectiveness of planted beds depends partly on the condition of the soil beneath them. Compacted soil may absorb water slowly, so replacing a surface alone does not necessarily restore the drainage capacity that existed before the land was developed.",
  "Names of colours vary across languages. Speakers may use one familiar colour term where another community normally chooses between two terms. Researchers therefore distinguish the labels people remember from the differences their eyes can detect. An experiment could ask participants to distinguish samples without speaking and then ask them to name the same samples. Comparing these results helps separate differences in visual perception from differences in the words available for describing what people see.",
  "A theatre rehearsal tests more than the actors' memories. Lighting changes must happen while performers move between marked positions. Repeating one short scene allows the crew to adjust these separate actions until they work together. The rehearsal also gives the director a chance to observe the scene from the audience's position. A movement that feels natural to an actor may hide another performer from view, so adjustments are sometimes needed even after everyone knows the dialogue.",
  "Researchers sometimes count bicycles rather than cyclists. A person who crosses a bridge twice will produce two observations. Whether that is a problem depends on whether the study concerns individual travellers or the total use of the bridge. For estimating the maintenance needs of a cycle path, repeated crossings are useful because they contribute to wear. For estimating the number of residents who cycle regularly, however, the same method could make the activity seem more widespread than it is.",
  "Some leaves have a waxy surface. Water collects into drops on such leaves instead of spreading into one continuous film. The behaviour of the water depends both on its own properties and on the material it touches. A rough surface can influence this process as well. Tiny projections may reduce the area of contact between the water and the leaf, which helps explain why leaves with similar chemical coatings can sometimes display different patterns of water movement.",
  "A translator often faces several reasonable choices. A short expression can carry an attitude that a literal translation would miss. Reading the surrounding exchange helps the translator decide whether a remark is sincere, playful or deliberately rude. The difficulty becomes particularly apparent when jokes depend on an expression with several meanings. A translator may have to replace the original wording with a different expression that produces a similar effect, rather than preserve each individual word in the passage.",
  "A dome carries weight differently from a flat roof. Its curved shape can direct forces toward the supporting walls. If those walls move outward, the structure may lose the balance that originally made it stable. Architects may therefore reinforce the base of a dome with a ring or other supporting structure. Such reinforcement helps resist the outward forces and can allow a curved roof to cover a large interior space without requiring columns across the floor.",
  "Listeners use context when a recording is unclear. A missing word may be easy to reconstruct in some familiar sentence. The same damaged sound is much harder to identify when it appears alone, without clues on either side. Background noise may remove only part of the acoustic information in a sentence. A listener who knows the subject of a conversation can use expectations about the remaining words to interpret sounds that would otherwise be difficult to distinguish.",
  "An orchard contains more than fruit trees. Small flowering plants between rows can provide insects with food after the trees finish blooming. Removing every patch of other vegetation may therefore have consequences beyond the appearance of the orchard. These plants can also influence the availability of shelter for insects. Different species become active at different times of year, so maintaining several flowering species can provide resources over a longer period than relying on the brief flowering season of fruit trees.",
  "A survey question can affect the answers it receives. Mentioning one recent complaint before asking about satisfaction may influence what people remember. To examine this possibility, researchers can compare groups that receive the questions in different orders. The same wording should otherwise be used in both groups. If the order alone changes, a difference in the reported satisfaction levels gives researchers some evidence that earlier questions may have shaped the interpretation of the later one.",
  "In a crowded room, soft materials can change what people hear. Curtains and cushions absorb some sound that would otherwise bounce off hard surfaces. They may make conversation clearer even when the speakers use exactly the same volume. This matters particularly in rooms with high ceilings and hard floors. Sound reflected from several surfaces may reach listeners at slightly different times, making individual syllables harder to distinguish even though the total amount of sound in the room increases.",
  "Handwritten recipes often overlook steps familiar to the writer. Directions such as mix until ready assume that the cook recognizes the particular texture. Recording one demonstration can preserve details that never appear on the written page. Such a recording can show how quickly the ingredients are combined and how the mixture changes during preparation. These visual clues are particularly useful to learners who have not yet developed the practical knowledge assumed by the author of the recipe.",
  "A garden path can reveal visitor preferences. If many people repeatedly cross one corner of grass, their footsteps leave a visible line. Planners sometimes study these informal routes before deciding where a permanent path should go. The informal route may not always be the most suitable place for a constructed path. Planners must also consider drainage, access for people using wheelchairs, and whether following the shortcut would damage plants that are important to the garden's design.",
  "A large collection of measurements may contain one unusual value. Simply deleting it could remove evidence of an actual event. A careful investigator first checks the instrument, the original record and the circumstances of the measurement. If the instrument was operating normally, repeating the measurement under similar conditions may help clarify its meaning. An unusual observation can be especially informative when it reveals that a previously accepted explanation fails to account for a particular situation.",
  "A book cover is partly a practical device. It protects pages during handling and storage, yet it also communicates an expectation about the contents. A new edition may change the cover while preserving every word of the original text. Publishers sometimes redesign a cover for a different group of readers. For instance, an edition intended for students may emphasise the subject and author, while another edition presents the same text primarily as a work of historical or artistic interest.",
  "Cooking changes the texture of many vegetables. Heat can soften the structures that help fresh plant tissue stay firm. Pieces cut to similar sizes tend to cook more evenly because heat travels a comparable distance through each piece. The effect also depends on the method of preparation. Vegetables immersed in hot water receive heat across their exposed surfaces, whereas pieces placed in a pan may receive more heat on the side that makes direct contact with the cooking surface.",
  "A river boundary may move over time. Maps drawn decades apart can show a channel in noticeably different positions. This difference does not necessarily indicate poor surveying, since flowing water can gradually reshape the banks themselves. Changes in the channel can affect the interpretation of historical records that refer to locations on either side of the river. Researchers may need maps from several periods to determine which bank a settlement occupied at the time being described.",
  "Learning a melody involves remembering relationships between notes. A singer can begin higher than the original recording and still produce a recognizable tune. What remains similar is the sequence of movements between neighbouring pitches. This property allows musicians with different vocal ranges to perform the same song. They may choose different starting notes to suit their voices, yet listeners can identify the melody because the relative distances between successive notes have been preserved.",
  "Repair workers benefit from knowing how an object was assembled. Hidden clips may break if the cover is pulled in the wrong direction. One diagram showing the order of removal can prevent damage that would make a small repair more expensive. Instructions are especially valuable when several parts appear almost identical. Marking the sequence in which components are removed helps workers put them back in their original positions and reduces the chance of discovering a missing component after the cover has been replaced.",
  "A walk through a neighbourhood provides a selective impression. Shops hidden behind other buildings may escape notice entirely. Interviewing residents can reveal gathering places that would never appear in an account based only on visible signs. The time of the visit can also influence what is observed. A street that seems quiet in the morning may become a centre of activity in the evening, when people return from work and local businesses receive their regular customers.",
  "A scientific drawing can show features that a photograph obscures. The illustrator can omit distracting shadows and emphasize important boundaries. Readers still need the scale, since a precise outline alone gives no reliable indication of actual size. Scientific illustrations may also combine observations from different specimens. In that case, the accompanying explanation should identify which features were observed directly and which were combined to represent characteristics shared by several members of the group being studied.",
  "Some tools are useful because they constrain movement. A simple guide keeps a saw moving along a chosen line. By reducing the number of movements the worker must control, the guide can improve precision without increasing physical effort. The advantage becomes clear when many identical pieces are required. Instead of measuring the correct position for every cut, the worker can reuse the guide, provided its position has been checked and the materials have the same dimensions.",
  "A ticket queue does more than arrange people in order. Its visible progress tells newcomers how long they may have to wait. A numbered system can free people to sit down, provided they can still hear or see their number being called. The choice between these arrangements affects how waiting areas are designed. A numbered system may make better use of seating, but it must provide clear information about progress so that people do not repeatedly approach the service desk for updates.",
  "Two languages may borrow the same word independently. The shared spelling does not prove that one community borrowed directly from the other. Historical records can sometimes identify another source language through which both communities encountered the expression. Written records of early trade can be particularly useful in tracing this process. Merchants may have carried the names of unfamiliar goods between ports, where local speakers gradually adapted the pronunciation to match the sound patterns of their own languages.",
  "The position of a shadow changes through the day. Measuring the tree from its shadow requires another comparison made at the same time. A reference stick measured hours earlier would form a different angle with the incoming sunlight. The calculation also assumes that the reference and the tree stand on comparable ground. If the ground slopes sharply beneath one object, the measured shadow may differ for reasons that have little to do with the actual height of that object.",
  "A printed pattern must survive being folded into a box. Words near an edge may disappear around the corner when the flat sheet is assembled. Designers test inexpensive paper models before committing to a large production run. A paper model reveals other problems that are difficult to identify on a flat plan. For example, two coloured regions that are widely separated on the original sheet may become adjacent when the package is folded and its edges are joined.",
  "Small ponds can differ even when they lie close together. A nearby tree may shade one pond while leaving another exposed to sunlight. Comparing their temperatures without recording the shade would make the results harder to explain. The depth of the water may create another important difference. A shallow pond can respond more quickly to changes in sunlight than a deeper one, so researchers must consider both the amount of energy received and the volume of water present.",
  "An editor checks how a reader moves through a paragraph. If one pronoun could refer to either of two people, adding the name may prevent confusion. The longer wording can therefore make the passage quicker to understand. Editors may also examine the order in which information is presented. Introducing an unfamiliar term before defining it may force readers to revise their interpretation later, whereas an early definition allows them to follow the argument with fewer interruptions.",
  "At a busy crossing, a sound signal can provide information. The sound must be distinguishable from traffic without overwhelming nearby residents. Testing it at several times of day helps designers account for changes in background noise. The signal should also be recognizable at the position where pedestrians wait. Measuring its volume beside the device alone may be misleading if nearby buildings reflect sound or if the noise produced by passing vehicles masks particular frequencies.",
  "A fossil footprint records a brief interaction with a surface. Its shape depends partly on the animal and partly on the softness of the ground. Comparing several prints can reveal features that a single mark would leave uncertain. The spacing of successive footprints can offer clues about the movement of the animal. Yet different surfaces preserve tracks differently, so conclusions about its speed should take account of how much of the original path has actually been preserved.",
  "A folding chair must be stable in two different situations. It needs to support a seated person, but it must also stay closed during transport. Any design that solves only the first problem may be awkward for staff setting up a large event. Manufacturers can test these two situations separately during development. A chair that stands securely when occupied may still need a mechanism to prevent its legs from opening unexpectedly while workers carry several folded chairs between rooms in a building.",
  "Fruit sellers often group products by appearance. Researchers studying waste might instead group the same fruit by how long it remains edible. The two classifications can lead to different conclusions about which pieces should be used first. Visual appearance is not always a reliable guide to how quickly food will spoil. A piece with a minor surface mark may remain suitable for cooking, while another with no obvious mark may have been stored at an unsuitable temperature.",
  "A newspaper archive preserves both reports and decisions about reporting. An event absent from its pages might still have taken place. Historians compare several sources before treating silence in one publication as evidence that nothing happened. Local newspapers may have concentrated on events of interest to their subscribers. Notices in other publications, letters written by residents and official records can help historians discover activities that received little attention from the editors of a particular newspaper.",
  "A simple pulley changes the direction of a pull. A worker can pull down on a rope to raise an object above the ground. Changing the direction can be helpful even when the required pulling force does not become smaller. A fixed pulley is therefore useful when the direction in which a worker can apply force is restricted. Instead of lifting a load directly above shoulder height, the worker may be able to operate the system from a more convenient position.",
  "A public bench serves different purposes throughout the day. Morning travellers may pause briefly while waiting for transport, whereas afternoon visitors may remain much longer. Counting occupied seats once would hide these differences in use. A study that follows use throughout the day may reveal whether additional seating is needed. It may also show that placing benches near a transport stop serves a different purpose from placing them beside a shaded area intended for longer visits.",
  "Some stories are told through letters between characters. Each writer knows only part of what has happened. Readers must compare accounts and notice contradictions before they can reconstruct events that no single character describes completely. This structure can create dramatic irony when readers receive information that is unavailable to a character. A later letter may explain why an earlier writer misunderstood an event, changing the reader's view of a decision that initially seemed unreasonable.",
  "A list of popular songs depends on how popularity is measured. Counting purchases favours another distinct kind of activity from counting repeated plays. Changing the measure can alter the ranking even when listeners have not changed their tastes. The difference is important when comparing the popularity of music across periods. A purchase measures a decision made at a particular moment, whereas repeated listening can reflect both the initial preference and the opportunities that listeners have to hear a recording.",
  "A blanket slows the transfer of heat. Wrapping an object does not create warmth inside it, although the object may remain warmer than an uncovered one. The final temperature also depends on the surroundings and the length of observation. The same principle applies to insulation in buildings. Insulating materials reduce the rate of heat exchange, but maintaining a particular indoor temperature still depends on the sources of heat within the building and the temperature of the surrounding environment.",
  "A public notice has to work for someone in a hurry. Placing the deadline near the beginning allows the reader to act before examining every detail. Important instructions buried in the long introduction may be overlooked entirely. The order of information can be tested by asking readers to locate the key instruction. If they repeatedly overlook it, the notice may need a clearer heading or a different arrangement, even when all the required information is technically present.",
  "River stones become smoother as they move. Repeated contact with other pieces can gradually wear away sharp edges. The final shape reflects many encounters, so it cannot reveal the exact distance that a particular stone has travelled. The hardness of the material also affects the rate of wear. Two stones carried by the same river may develop different shapes if one is made of a material that resists abrasion more effectively than the material of the other.",
  "A village bell once carried information over a wide area. Distinct patterns could announce different events without the need for spoken words. The system depended on a shared understanding that a visitor might lack even while hearing every sound clearly. A bell could therefore communicate several messages without changing its location or volume. The intervals between sounds helped distinguish one signal from another, but the effectiveness of the system depended on people learning the meanings assigned to the patterns.",
  "A film scene may be recorded out of order. A glass that was nearly empty in one shot must look similar in the next. Someone tracking these details helps separate recordings appear to belong to one continuous event. Film crews often record the position of objects and performers between takes. These notes become especially useful when filming moves to another location and the crew must later reproduce the conditions of an earlier scene for an additional shot.",
  "An index allows several routes to the same page. A passage about repairing a wooden boat might appear under both boats and woodwork. Multiple entries help readers whose first choice of search term differs from the author's own wording. Cross references can serve a similar purpose when a topic has several names. Instead of repeating a long list of page numbers under each name, the index can direct readers from alternative expressions to a single detailed entry.",
  "A sample collected at a doorway represents people who use that entrance. It may miss workers who arrive through another door or work entirely from home. A larger count at the same doorway cannot by itself solve this problem. Researchers can reduce this limitation by collecting observations through several entrances or by using a method that also reaches people who are absent. The choice depends on which population the study is intended to describe, rather than on the sample size alone.",
  "A spinning object may look still in a recorded video. The camera captures separate moments, and its timing can repeatedly show nearly the same position. Changing the recording rate can reveal motion that the first recording appeared to hide. If the recorded images are taken at nearly the same point in each rotation, the motion appears slower than it really is. Similar effects can make a rotating wheel in a film seem to move in the opposite direction.",
  "A building model can serve several audiences. Engineers may need to inspect its supports, while visitors may care more about entrances and routes. A removable outer wall allows one model to show details that would otherwise remain hidden. Some models also include removable floors to reveal the arrangement of rooms above one another. This feature can help explain connections between levels that would be difficult to understand from the outside of a building or from a single floor plan.",
  "People notice an unfamiliar smell when they enter a room. After some time they may become less aware of it even though its source remains present. Asking one newcomer provides a different observation from asking someone who has stayed all afternoon. The decline in awareness does not necessarily mean that the substance responsible for the smell has disappeared. Measurements of the air can therefore provide useful evidence when reports from people who have been in the room for different lengths of time disagree.",
  "A weaving pattern links individual threads into a surface. Changing which threads pass above their neighbours alters the pattern without changing the colours available. Small samples allow a weaver to test the result before beginning a larger piece. A sample can also reveal whether the planned arrangement produces a stable fabric. Some patterns leave long stretches of thread unsupported, making them more likely to catch on objects, while other arrangements keep the threads closely connected across the surface.",
  "A useful museum label anticipates a visitor's question. Naming every material in an object may matter less than explaining why an unusual handle is bent. Observing visitors can show which features repeatedly attract attention but remain unexplained. A label that explains the function of the handle may help visitors understand why the object differs from modern equivalents. More detailed information about materials and production can then be offered separately to those who wish to explore its construction.",
  "A photograph of a landscape fixes a particular viewpoint. Two photographers can record the same field while showing very different proportions of sky and ground. Comparing the images requires attention to framing as well as to the landscape itself. The choice of lens and camera position can change the apparent relationship between foreground and distant objects. Two images that show the same features may therefore suggest quite different impressions of distance, even when neither has been altered after being taken.",
  "A password reminder can create an unintended clue. A question whose answer is printed on the public profile gives little protection. Designers must consider what another person could learn, rather than only what the account owner can remember. This is particularly important for questions about personal history that have widely known answers. A reminder is useful only if it helps the intended user without providing an equally easy route for someone who has access to the same information.",
  "A biographer chooses where a story begins. Starting with early childhood memories creates different expectations from opening with one late achievement. Both accounts might use the same evidence while directing attention toward different relationships between events. The opening of a biography can influence how later events are interpreted. Beginning with an achievement may invite readers to treat early difficulties as steps toward success, while beginning with those difficulties may draw attention to choices whose outcomes were uncertain.",
  "An envelope protects a letter during travel. Its marks can also become evidence about the journey itself. A historian examining only the message inside would miss dates, addresses and possible traces of earlier delivery systems. Postal markings may reveal that a letter travelled through several towns before reaching its destination. When combined with other surviving envelopes, these details can help historians reconstruct routes that are not mentioned in the written correspondence itself.",
  "A glass of cold water may collect drops on its outside. The moisture comes from the surrounding air rather than through the glass. A nearby surface at room temperature offers an informative comparison when explaining where the drops appear. Cooling the air immediately next to the glass can cause some of its water vapour to become liquid. The amount of condensation therefore depends partly on the humidity of the surrounding air and partly on the temperature of the glass.",
  "A play can suggest a crowded street with very few objects. A sign, a changing sound and the actors' movements may be enough for the audience to imagine the larger space. These cues work together because their details point toward the same setting. The audience does not need every detail of the real location to interpret the scene. Carefully selected sounds and movements can establish a setting, leaving the viewers to imagine additional features that would be difficult to reproduce on the stage.",
  "A scale drawing can be checked with one known length. Once the relation between drawing and object is established, other lengths can be estimated. This method fails if the image has been stretched differently in its two directions. A reliable scale should therefore be checked in both horizontal and vertical directions if the drawing may have been reproduced at a different size. Such checks are particularly important when plans are printed or copied using unfamiliar equipment.",
  "A deck of picture cards can test recognition. Someone who selects one familiar image may still struggle to name the object without a hint. Recognition and independent recall place different demands on the learner, so teachers often test both. A learner who recognizes a picture may benefit from practising its name without seeing the image. Combining these activities allows a teacher to distinguish between knowledge that depends on a visible clue and knowledge that can be used without one.",
  "A town square may feel empty despite a high daily visitor count. If everyone crosses quickly, few people will be present at any one moment. Recording how long visitors remain can explain the difference between traffic and occupancy. This difference is relevant when designing public spaces. A square used mainly as a route may need clear paths, whereas a square intended for gatherings may require seating and shelter that encourage people to remain there for longer periods.",
  "A pot lid affects the water beneath it. Some water leaves the liquid as vapour and then collects on the cooler lid. Drops may fall back into the pot, returning part of the water that would otherwise escape into the room. A lid can also reduce the amount of heat carried away by escaping vapour. This helps explain why the amount of energy needed to maintain cooking conditions may differ between a covered pot and an otherwise similar uncovered pot.",
  "A recipe translated between measuring systems may require rounding. A tiny difference in a single portion can grow when the recipe is multiplied for one large kitchen. Testing the larger batch checks whether the practical result is still acceptable. Rounding may matter more for ingredients used in very small quantities, because the relative error can be large. Recording the quantities actually used during testing helps distinguish problems caused by conversion from those caused by changes in the preparation method.",
  "An interview transcript preserves words but can lose other information. A long pause before a reply may matter when interpreting the exchange. Researchers sometimes record pauses and laughter separately so that readers can distinguish these features from the spoken words. A transcript can include such details through consistent written conventions. Explaining these conventions is important because readers need to know whether a mark represents a pause that was observed in the original recording or punctuation added during editing.",
  "A staircase can guide movement without using signs. The width of its landing or the direction of its turn may make one exit easier to notice. Watching first-time visitors can reveal whether the intended route is actually clear. The intended direction may be obvious to people familiar with the building but confusing to newcomers. Observations of where visitors hesitate can help architects decide whether the arrangement itself needs improvement or whether additional signs would provide enough information.",
  "An artist working with transparent layers must plan their order. Earlier colours remain partly visible through later ones, so covering a mistake can change nearby tones. Trying combinations on one separate sheet helps predict the final effect. The result depends partly on how much light passes through each layer. Applying a darker transparent colour over a pale one may change its appearance without completely hiding it, so the final colour cannot always be predicted from either paint alone."
];
const readingPracticeFormsCloze13 = readingPracticeFormsAcademic8.map(form=>form.slice());
for (const [index,text] of readingClozePackage13Texts.entries()) {
  const firstEnd=text.indexOf('.')+1;
  const words=[...text.matchAll(/[A-Za-z]+(?:'[A-Za-z]+)?/g)];
  const after=words.filter(word=>word.index>=firstEnd);
  const targets=after.filter((word,i)=>i%2===1).slice(0,10);
  if(words.length<70||words.length>100||targets.length!==10||targets.some(w=>w[0].length<2||w[0].includes("'")))throw Error('Invalid C-test passage '+index);
  const split=word=>Math.floor(word.length/2);
  const mask=word=>word.slice(0,split(word))+'_'.repeat(word.length-split(word));
  const source=targets.reduceRight((passage,match,i)=>passage.slice(0,match.index)+'('+(i+1)+') '+mask(match[0])+passage.slice(match.index+match[0].length),text);
  const entries=targets.map((match,i)=>{
    const word=match[0];
    const left=text.lastIndexOf('.',match.index-1)+1;
    const right=text.indexOf('.',match.index);
    return {type:'Complete the Words',source,ask:'Gap '+(i+1)+' · Type the missing letters of '+mask(word)+'.',answer:word.slice(split(word)),why:'Complete word: '+word+'. In context: '+text.slice(left,right<0?text.length:right+1).trim()};
  });
  readingPracticeFormsCloze13[Math.floor(index/3)].splice((index%3)*10,10,...entries);
}

// Package 14: editorial replacement of 12 second academic passages; package 13 stays intact for attempt history.
const reviewedAcademicPackage14 = {
  "Insect pollination": {
    "source": "For many flowering plants, producing pollen is only the first step towards reproduction. Pollen must also reach a suitable part of a flower. Insects can carry it between plants as they collect nectar or pollen for food. The effectiveness of this process, however, varies among visitors. An insect that reaches nectar without touching the flower's reproductive structures may leave with little pollen, despite spending considerable time at the flower.\n\nResearchers therefore distinguish the frequency of visits from the amount of pollen transferred during a visit. Imagine two insect species visiting a particular crop. One makes twenty visits in an hour but deposits only a few grains each time; the other visits less frequently but transfers many more grains on each occasion. Counting insects alone would not reveal which species contributes more to pollination. Investigators can instead examine the pollen left on previously unvisited flowers after individual visits.\n\nSuch measurements still represent only part of the reproductive process. The pollen must be compatible with the receiving plant, and developing seeds may be limited by water or other resources. A study that measures both pollen delivery and eventual seed production can help distinguish problems with pollination from limitations that occur later.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why may a frequent visitor transfer little pollen?",
        "answer": "It may collect nectar without touching reproductive structures.",
        "distractors": [
          "It may deposit all its pollen on each visit.",
          "Its visits may make the flower produce less nectar.",
          "Its visits may occur before seeds start to develop."
        ],
        "why": "The opening paragraph identifies contact with reproductive structures as the relevant mechanism. Visit duration and later seed development do not establish contact."
      },
      {
        "kind": "vocab",
        "ask": "The word \"compatible\" in the passage is closest in meaning to:",
        "answer": "Suitable for successful reproduction.",
        "distractors": [
          "Abundant in the surrounding area.",
          "Similar in physical size.",
          "Recently produced."
        ],
        "why": "Pollen must be suitable for the receiving plant; abundance, size and age are not the meaning in this sentence."
      },
      {
        "kind": "inference",
        "ask": "What is a reasonable conclusion about the two insects in the example?",
        "answer": "The more frequent visitor is not necessarily the more effective pollinator.",
        "distractors": [
          "The less frequent visitor must contribute more pollen in total.",
          "Both insects will produce identical seed yields.",
          "The more frequent insect carries more pollen on its body."
        ],
        "why": "Total delivery depends on both visit frequency and deposition per visit. Neither the total nor seed yield is supplied."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author describe previously unvisited flowers?",
        "answer": "To explain how deposition from a single visit can be measured.",
        "distractors": [
          "To suggest that insects generally prefer unopened flowers.",
          "To show that pollen is produced only after an insect visit.",
          "To explain why water limits seed formation."
        ],
        "why": "Starting with an unvisited flower helps isolate pollen deposited by the observed visit; the example is methodological, not about preference or water."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Evaluating insect pollination requires measures of pollen transfer as well as later reproductive conditions.",
        "distractors": [
          "The number of insect visits is the most reliable predictor of seed production.",
          "Most flowering plants rely on a single highly efficient insect species.",
          "Seed production is generally limited by nectar rather than pollen."
        ],
        "why": "The passage moves from insect contact to deposition measurements and then to compatibility and resource limits."
      }
    ]
  },
  "Public clocks": {
    "source": "Before people routinely carried personal timepieces, public clocks could provide a common reference for activities in a town. A clock displayed on a tower was visible from a distance, while a bell extended its reach to residents who could not see the dial. Yet the existence of a public clock did not guarantee that everyone understood time in exactly the same way. Agricultural work, for example, could still be organised around daylight rather than fixed hours.\n\nThe value of a shared time reference became particularly apparent when activities required coordination among people who did not live or work together. Suppose a market opens at a stated hour. If sellers and customers use different clocks, some may arrive before the gates open while others miss part of the trading period. A commonly recognised reference reduces such discrepancies without requiring every participant to own a clock.\n\nThe clock itself, however, also required maintenance and adjustment. A poorly maintained mechanism could display a time that differed from that of a neighbouring town. The public clock was consequently both a technological object and a social institution: its usefulness depended not merely on its mechanism but also on people's willingness to recognise its indications as authoritative.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What advantage did the bell of a tower clock provide?",
        "answer": "People beyond sight of the dial could receive the time signal.",
        "distractors": [
          "It enabled the clock to keep more accurate time.",
          "It let residents change the time shown on the dial.",
          "It allowed the clock to operate without maintenance."
        ],
        "why": "The first paragraph describes sound extending the reach of the visible dial. The bell does not adjust accuracy or remove maintenance needs."
      },
      {
        "kind": "vocab",
        "ask": "The word \"discrepancies\" in the passage is closest in meaning to:",
        "answer": "Differences or inconsistencies.",
        "distractors": [
          "Regularly scheduled activities.",
          "Unexpected mechanical repairs.",
          "Accepted public rules."
        ],
        "why": "The market example describes different clocks leading to inconsistent arrival times."
      },
      {
        "kind": "inference",
        "ask": "What can be inferred about a farmer who continued to follow daylight?",
        "answer": "A public clock could coexist with older ways of organising work.",
        "distractors": [
          "The farmer could not hear any public time signals.",
          "The farmer's community had no need for trade.",
          "Public clocks were designed primarily for agricultural work."
        ],
        "why": "The passage explicitly contrasts daylight-based work with fixed hours; it does not claim that either system excluded the other."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author introduce the example of a market?",
        "answer": "To illustrate the practical value of coordinating activities by a shared time reference.",
        "distractors": [
          "To describe the historical construction of market gates.",
          "To argue that merchants should possess individual clocks.",
          "To explain how tower bells were repaired."
        ],
        "why": "The example shows inconsistent arrival times and how a common reference reduces them."
      },
      {
        "kind": "main",
        "ask": "Which statement best captures the passage's central point?",
        "answer": "Public clocks supported coordination when people accepted them as a shared reference.",
        "distractors": [
          "Public clocks replaced all daylight-based schedules immediately.",
          "The principal benefit of tower clocks was their mechanical accuracy.",
          "Clock maintenance became unnecessary once towns installed bells."
        ],
        "why": "The final paragraph unites the technological and social aspects; the earlier examples explain why agreement matters."
      }
    ]
  },
  "Water filtration": {
    "source": "A filter can improve the quality of water by retaining some of the material carried in it. The simplest examples involve a physical barrier with openings through which water can pass. Particles larger than the openings are likely to remain behind, while smaller substances may pass through. The appearance of filtered water is therefore not a sufficient indication of its chemical or biological safety.\n\nDifferent filtration materials address different problems. A bed of sand, for instance, can capture suspended particles as water travels through the spaces between grains. A material such as activated carbon can retain some dissolved compounds on its extensive internal surface. This latter process, known as adsorption, does not depend simply on the size of visible particles. Combining materials can thus remove a wider range of contaminants than using a single physical barrier.\n\nPerformance also changes during use. As material accumulates, a filter may slow the passage of water; a medium that retains dissolved substances may eventually reach its capacity. These changes do not necessarily occur at the same time. A filter could allow water to flow normally even after losing much of its ability to retain a particular dissolved compound. Testing water quality and maintaining the filter according to its purpose are therefore essential.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How does activated carbon retain some dissolved compounds?",
        "answer": "They attach to its internal surface.",
        "distractors": [
          "They become too large to enter any opening.",
          "They evaporate as water flows past the carbon.",
          "They are converted into suspended sand grains."
        ],
        "why": "The second paragraph defines adsorption as retention on a surface, not evaporation or ordinary particle sieving."
      },
      {
        "kind": "vocab",
        "ask": "The word \"suspended\" in the passage is closest in meaning to:",
        "answer": "Carried within a fluid rather than settled.",
        "distractors": [
          "Temporarily prohibited from use.",
          "Chemically combined into a new substance.",
          "Attached permanently to a surface."
        ],
        "why": "Suspended particles are material carried in water, which a sand bed can capture."
      },
      {
        "kind": "inference",
        "ask": "A filter still allows water to flow at its original rate. What can be concluded from this observation alone?",
        "answer": "Its ability to remove a dissolved compound remains uncertain.",
        "distractors": [
          "It must retain every compound it removed when new.",
          "Its physical barrier must have become damaged.",
          "The filtered water must be free of biological contaminants."
        ],
        "why": "The final paragraph explicitly separates flow from adsorption capacity; normal flow cannot establish contaminant removal."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author contrast sand with activated carbon?",
        "answer": "To demonstrate that filtration materials can remove substances through different mechanisms.",
        "distractors": [
          "To recommend replacing all sand filters with carbon.",
          "To show that only visible particles can be removed.",
          "To explain why dissolved material always slows water flow."
        ],
        "why": "The contrast illustrates complementary physical capture and adsorption, not a universal preference for carbon."
      },
      {
        "kind": "main",
        "ask": "What is the passage mainly concerned with?",
        "answer": "How filtration mechanisms and changing performance affect what can be inferred about water quality.",
        "distractors": [
          "Why water with a normal appearance is always chemically safe.",
          "How to increase water flow by eliminating all filtration materials.",
          "Why sand and carbon have identical contaminant removal capacities."
        ],
        "why": "The passage links different removal mechanisms and changes during use to the need for appropriate quality assessment."
      }
    ]
  },
  "The printing process": {
    "source": "In printing with movable metal type, individual letters can be arranged into lines and pages, used to produce many impressions, and subsequently returned to storage for another job. This differs from a process in which an entire page is carved into a single block. Both methods can produce multiple copies, but movable type allows the printer to reuse individual components in new combinations.\n\nPreparing a page nevertheless involves more than selecting the required letters. The spaces between words and the alignment of the lines have to be controlled so that the completed arrangement remains secure when ink is applied and paper is pressed against it. Printers can examine an initial impression, or proof, before producing a large number of copies. An incorrect letter discovered at this point can be replaced without having to reconstruct every other line on the page.\n\nThe advantages of reusable type vary with the kind of material being printed. A publisher expecting to print another edition of the same book might choose to preserve a prepared arrangement, whereas a workshop with limited quantities of type may dismantle it immediately to begin another job. Decisions about production therefore involve a balance between the cost of preparing pages and the value of keeping the materials available for reuse.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What is one difference between movable type and a carved page block?",
        "answer": "Individual characters can be reused in different combinations.",
        "distractors": [
          "Only movable type can produce more than one impression.",
          "Page blocks require no preparation before printing.",
          "Movable type eliminates the need for ink."
        ],
        "why": "The opening contrasts reuse of components with a fixed page, while explicitly noting that both methods produce copies."
      },
      {
        "kind": "vocab",
        "ask": "The word \"dismantle\" in the passage is closest in meaning to:",
        "answer": "Take apart.",
        "distractors": [
          "Make more secure.",
          "Preserve for later use.",
          "Examine for errors."
        ],
        "why": "A workshop dismantles the prepared arrangement to free the type for another job."
      },
      {
        "kind": "inference",
        "ask": "Why might a workshop with scarce type be reluctant to preserve many prepared pages?",
        "answer": "Those pages would occupy letters that could otherwise be used for new jobs.",
        "distractors": [
          "Stored pages would produce more printing errors than new pages.",
          "Preserved pages cannot be printed again without carving a block.",
          "Metal letters become unusable whenever they remain arranged."
        ],
        "why": "The final paragraph describes the competing value of reusing limited type and saving a prepared arrangement."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author explain the use of a proof?",
        "answer": "To illustrate how errors can be corrected before printing many copies.",
        "distractors": [
          "To show that printing a second edition requires a different alphabet.",
          "To explain how ink permanently joins the letters together.",
          "To demonstrate that spacing is unimportant after the first impression."
        ],
        "why": "The proof example shows the practical benefit of finding and correcting errors early."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarizes the passage?",
        "answer": "Movable type provides reusable components, but preparing and retaining page arrangements involves practical trade-offs.",
        "distractors": [
          "Movable type makes page preparation and proofreading unnecessary.",
          "Carved blocks are unsuitable whenever several copies are required.",
          "The best printing strategy is to preserve every arrangement indefinitely."
        ],
        "why": "All three paragraphs concern reuse, preparation and decisions about retaining arrangements."
      }
    ]
  },
  "Coastal dunes": {
    "source": "Coastal dunes develop where wind carries dry sand inland from a beach. When the wind encounters an obstacle, its movement close to the ground may slow, allowing some of the transported sand to accumulate. Low vegetation can provide such an obstacle. Plants that tolerate burial may continue to grow through the newly deposited sand, creating further opportunities for accumulation.\n\nThis relationship does not mean that every dune remains in a fixed position. Where sand is abundant and vegetation is sparse, wind can transport material across the dune surface. A dune may migrate even though its general shape remains recognisable. In more densely vegetated areas, roots and stems can help stabilise parts of the surface, reducing the amount of sand available for transport during ordinary windy conditions.\n\nCoastal managers sometimes install fences to encourage sand deposition in selected areas. A fence does not create sand, however; it modifies the movement of sand already supplied by the beach. If the beach is losing sediment and little dry sand is available, a fence may have a limited effect. Management must therefore account for the supply of material as well as the local obstacles that influence its movement. Both factors help determine whether a dune grows, changes position or declines.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How can low vegetation contribute to dune formation?",
        "answer": "It slows near-ground wind and encourages sand deposition.",
        "distractors": [
          "It prevents any sand from reaching the beach.",
          "It increases the speed of wind close to the ground.",
          "It removes sand through its roots."
        ],
        "why": "The first paragraph describes an obstacle slowing wind so transported grains accumulate."
      },
      {
        "kind": "vocab",
        "ask": "The word \"migrate\" in the passage is closest in meaning to:",
        "answer": "Move from one location to another.",
        "distractors": [
          "Become permanently attached to the ground.",
          "Break into chemically different material.",
          "Increase in height without changing location."
        ],
        "why": "The passage contrasts migration with remaining fixed, even when the dune's shape is recognisable."
      },
      {
        "kind": "inference",
        "ask": "What would most likely limit the success of a sand-trapping fence?",
        "answer": "A shortage of dry sand supplied by the beach.",
        "distractors": [
          "The presence of sand that can be transported by wind.",
          "The accumulation of sand beside the fence.",
          "A nearby dune that retains its general shape."
        ],
        "why": "The final paragraph explains that fences redistribute existing material; without available sand there is little to trap."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author note that a migrating dune can retain its shape?",
        "answer": "To distinguish the appearance of a dune from the movement of its material.",
        "distractors": [
          "To argue that dunes always increase in size while moving.",
          "To explain that roots are necessary for every moving dune.",
          "To show that coastal fences prevent all migration."
        ],
        "why": "The example clarifies that a recognisable shape does not imply a fixed location."
      },
      {
        "kind": "main",
        "ask": "What is the passage mainly about?",
        "answer": "The interaction of sand supply, wind and obstacles in shaping coastal dunes.",
        "distractors": [
          "The reasons all coastal dunes become fixed once plants appear.",
          "The use of fences as an independent source of sand.",
          "The chemical changes that make beach sand resistant to wind."
        ],
        "why": "The three paragraphs explain formation, movement and the supply-dependent limits of management."
      }
    ]
  },
  "Thermal mass": {
    "source": "Building materials differ in how much heat they can store as their temperature changes. A thick masonry wall, for example, can absorb a substantial amount of energy during a warm period and release it later. This property, often called thermal mass, can moderate indoor temperature changes, but it does not automatically reduce the total amount of heat entering a building.\n\nConsider a building in a climate with warm afternoons and cool nights. Exposed interior masonry can absorb some heat during the afternoon, slowing the rise in indoor temperature. If cool outdoor air is allowed to circulate at night, the masonry can release part of the stored energy. The following morning, the material is again relatively cool and ready to absorb heat. This arrangement depends on an opportunity for the stored energy to leave the building.\n\nIn a climate where nights remain warm, the same material may retain much of its heat from one day to the next. The benefit then becomes less certain, especially if the building has little ventilation. Insulation serves a related but distinct function: it slows the transfer of heat through the building envelope. Designers must consider how heat storage, heat transfer and daily temperature changes interact, rather than choosing a material based on thermal mass alone.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How does exposed masonry help during a warm afternoon in the example?",
        "answer": "It absorbs some energy and slows the increase in indoor temperature.",
        "distractors": [
          "It immediately releases all stored energy into the room.",
          "It prevents every transfer of heat through the building envelope.",
          "It lowers the outdoor air temperature at night."
        ],
        "why": "The second paragraph says interior masonry absorbs energy during the afternoon. Night cooling is a separate step."
      },
      {
        "kind": "vocab",
        "ask": "The word \"moderate\" in the passage is closest in meaning to:",
        "answer": "Make less extreme.",
        "distractors": [
          "Measure more precisely.",
          "Cause to occur earlier.",
          "Keep permanently unchanged."
        ],
        "why": "Thermal mass can reduce the severity of temperature swings; it does not eliminate all changes."
      },
      {
        "kind": "inference",
        "ask": "Which building would be less likely to benefit from the cooling cycle described?",
        "answer": "A building with warm nights and little ventilation.",
        "distractors": [
          "A building with cool nights and exposed masonry.",
          "A building whose masonry can release energy overnight.",
          "A building with indoor material that is cool in the morning."
        ],
        "why": "Without a cool period and ventilation, stored energy may remain and the daily cooling cycle cannot readily reset."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author discuss insulation in the final paragraph?",
        "answer": "To distinguish slowing heat transfer from storing heat.",
        "distractors": [
          "To argue that insulation prevents materials from storing energy.",
          "To explain why cool nights are no longer relevant.",
          "To claim that all masonry provides effective insulation."
        ],
        "why": "The paragraph explicitly identifies insulation as a separate function; it is not equivalent to thermal mass."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the central idea?",
        "answer": "Thermal mass can reduce temperature swings, but its usefulness depends on heat release and local conditions.",
        "distractors": [
          "Thick walls always lower the total amount of heat entering buildings.",
          "Insulation and thermal mass are different names for the same property.",
          "Thermal mass is most beneficial where nighttime cooling is impossible."
        ],
        "why": "The passage contrasts potential benefits with the conditions necessary for repeated cooling."
      }
    ]
  },
  "Learning a second language": {
    "source": "A learner who encounters a new expression in a second language may understand it with the help of the surrounding sentence. Understanding an expression in this setting, however, is not the same as being able to produce it independently. When speakers must formulate a message, they have to select appropriate words and arrange them while also attending to meaning and the responses of other people.\n\nPractice can target these different demands in different ways. A learner might first recognise an expression in a written dialogue, then complete a sentence using the expression, and finally use it in a conversation where the wording has not been supplied. Each step reduces the amount of support available. The final activity may reveal a difficulty that was not apparent in the recognition exercise, even if the learner performed well on that exercise.\n\nThis distinction has implications for feedback. If a learner gives an accurate response only after seeing several possible answers, repeating the same recognition activity may not address the difficulty of recalling the expression without support. Conversely, an unsuccessful conversation does not show that the learner has understood nothing. Teachers can use evidence from several kinds of activities to identify where assistance is still needed and select appropriate subsequent practice.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What changes across the three activities in the second paragraph?",
        "answer": "The learner receives progressively less assistance with wording.",
        "distractors": [
          "The expressions become unrelated to the original dialogue.",
          "The learner receives more possible answers at each stage.",
          "The need to communicate meaning is gradually removed."
        ],
        "why": "The paragraph explicitly states that each step reduces support, culminating in conversation without supplied wording."
      },
      {
        "kind": "vocab",
        "ask": "The word \"subsequent\" in the passage is closest in meaning to:",
        "answer": "Following or later.",
        "distractors": [
          "Independent of previous events.",
          "Repeated in identical form.",
          "Unusually difficult."
        ],
        "why": "Teachers select practice that follows their assessment of current difficulties."
      },
      {
        "kind": "inference",
        "ask": "A learner selects a correct phrase from four choices but cannot use it in conversation. What does the passage suggest?",
        "answer": "The learner may need practice retrieving the phrase without prompts.",
        "distractors": [
          "The learner necessarily misunderstood the written dialogue.",
          "The learner should stop practising conversation until every word is mastered.",
          "The recognition task proves the phrase is fully mastered."
        ],
        "why": "The passage distinguishes recognition with support from independent production; the results need not contradict each other."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention an unsuccessful conversation?",
        "answer": "To illustrate why production difficulties should not be equated with complete lack of understanding.",
        "distractors": [
          "To show that conversation is less valuable than written exercises.",
          "To suggest that learners should receive no feedback on speaking.",
          "To argue that only recognition tasks can measure learning."
        ],
        "why": "The example qualifies the interpretation of one activity and motivates using multiple kinds of evidence."
      },
      {
        "kind": "main",
        "ask": "What is the main idea of the passage?",
        "answer": "Different language tasks reveal different abilities, and practice should address the particular support a learner still needs.",
        "distractors": [
          "Successful recognition guarantees accurate independent speech.",
          "Conversation alone provides enough information to diagnose all language difficulties.",
          "Learners should receive the same exercise repeatedly regardless of their performance."
        ],
        "why": "The passage distinguishes recognition, supported production and independent use, then applies the distinction to feedback."
      }
    ]
  },
  "Lichen communities": {
    "source": "A lichen is an association in which a fungus lives with a photosynthetic partner, such as a green alga or a cyanobacterium. The photosynthetic organism produces organic compounds using light, while the fungal partner forms much of the visible structure. This association allows many lichens to grow on surfaces where ordinary rooted plants would have difficulty establishing themselves, including bare rock and tree bark.\n\nSome lichens tolerate periods of drying by greatly reducing their metabolic activity. When water becomes available again, activity can resume. Tolerance of dry periods does not imply that lichens grow continuously in dry conditions. In fact, the amount of time they remain sufficiently hydrated can affect how much growth occurs over a year. A shaded surface may stay moist longer than an exposed surface but may also provide less light for photosynthesis.\n\nEcologists surveying lichens therefore consider several local conditions rather than treating the presence of a species as a direct measure of a single environmental factor. Two surfaces in the same forest may support different communities because of differences in moisture, exposure, or the properties of their bark. Comparing lichens across locations is most informative when such differences are recorded alongside the observations of the organisms themselves.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Which contribution does the photosynthetic partner make to a lichen?",
        "answer": "It produces organic compounds using light.",
        "distractors": [
          "It supplies roots that penetrate the underlying rock.",
          "It forms all of the visible fungal structure.",
          "It maintains constant growth in the absence of water."
        ],
        "why": "The opening describes photosynthesis as the partner's contribution; the fungus forms much of the visible structure."
      },
      {
        "kind": "vocab",
        "ask": "The word \"resume\" in the passage is closest in meaning to:",
        "answer": "Begin again.",
        "distractors": [
          "Become permanently weaker.",
          "Remain unchanged.",
          "Move to another surface."
        ],
        "why": "The text explains that activity decreases during drying and starts again when water returns."
      },
      {
        "kind": "inference",
        "ask": "Why might a shaded surface not necessarily support faster lichen growth?",
        "answer": "It may remain moist longer but receive less light.",
        "distractors": [
          "It must have less available moisture than an exposed surface.",
          "Its shade makes metabolic activity impossible.",
          "Its lichens cannot tolerate drying."
        ],
        "why": "The passage presents a trade-off between hydration time and available light, so one factor alone cannot predict growth."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author compare two surfaces in the same forest?",
        "answer": "To show that local conditions can differ even within one broader habitat.",
        "distractors": [
          "To demonstrate that all lichens in a forest share the same partners.",
          "To explain why forests contain no bare rock.",
          "To argue that bark properties are irrelevant to lichen surveys."
        ],
        "why": "The example illustrates why ecologists should record local differences rather than infer one cause from species presence."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarizes the passage?",
        "answer": "Lichens have a distinctive biological association, and their growth and distribution reflect several interacting environmental conditions.",
        "distractors": [
          "Lichens grow steadily whenever they can survive a dry period.",
          "The photosynthetic partner determines distribution regardless of the surrounding conditions.",
          "Lichen surveys can identify every environmental factor from species presence alone."
        ],
        "why": "The passage links the association and its moisture-light limitations to careful ecological comparison."
      }
    ]
  },
  "Mechanical gears": {
    "source": "Gears transmit rotation between toothed wheels. When two external gears mesh, the teeth of one push against those of the other, causing the wheels to rotate in opposite directions. The relationship between their rotational speeds depends on the number of teeth on each wheel. A driving gear with twenty teeth must complete two rotations to move all forty teeth of a larger driven gear past the point of contact.\n\nThe larger gear therefore rotates at half the speed of the smaller driving gear. In an ideal system, this reduction in speed is accompanied by an increase in torque, the turning effect of a force. The arrangement does not create energy: the increased turning effect is exchanged for slower rotation. In an actual machine, friction and other losses mean that some of the input energy is dissipated rather than delivered to the output.\n\nA third external gear can be inserted between the original pair. It reverses the direction of rotation a second time, so that the final gear turns in the same direction as the first. Its number of teeth does not change the overall speed ratio between the first and final gears in this simple arrangement. Designers can use such intermediate gears to adjust direction or span a distance without altering the intended speed ratio.",
    "questions": [
      {
        "kind": "detail",
        "ask": "In the initial example, how fast does the forty-tooth gear rotate relative to the twenty-tooth driving gear?",
        "answer": "At half its speed.",
        "distractors": [
          "At twice its speed.",
          "At the same speed.",
          "At four times its speed."
        ],
        "why": "The twenty-tooth gear turns twice for each full rotation of the forty-tooth gear."
      },
      {
        "kind": "vocab",
        "ask": "The word \"dissipated\" in the passage is closest in meaning to:",
        "answer": "Dispersed or lost from useful output.",
        "distractors": [
          "Concentrated into a smaller space.",
          "Repeated at equal intervals.",
          "Stored without any change."
        ],
        "why": "Energy dissipated through friction is no longer available as useful mechanical output in the described system."
      },
      {
        "kind": "inference",
        "ask": "Suppose the designer replaces the intermediate gear with one having more teeth. Which feature of the arrangement should remain unchanged?",
        "answer": "The speed ratio between the first and final gears.",
        "distractors": [
          "The rotational speed of the intermediate gear itself.",
          "The distance between the centres of adjacent gears.",
          "The amount of frictional energy lost by the system."
        ],
        "why": "The passage says the intermediate gear size does not determine the overall ratio; its own speed and geometry may change, and losses are not guaranteed to remain constant."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention friction in the second paragraph?",
        "answer": "To qualify the ideal description by noting losses in actual machines.",
        "distractors": [
          "To explain why external gears rotate in opposite directions.",
          "To suggest that torque is unrelated to rotational speed.",
          "To show that energy increases when gears have more teeth."
        ],
        "why": "Friction is introduced after the ideal energy exchange to distinguish real machines from the ideal model."
      },
      {
        "kind": "main",
        "ask": "What is the main purpose of the passage?",
        "answer": "To explain how gear arrangements affect speed, torque and rotation direction.",
        "distractors": [
          "To show that larger gears always create additional energy.",
          "To compare the chemical properties of materials used to make gears.",
          "To establish that adding any gear changes the overall speed ratio."
        ],
        "why": "The passage describes tooth ratios, the torque-speed trade-off and the effect of an intermediate gear."
      }
    ]
  },
  "Tree rings": {
    "source": "In many trees growing in strongly seasonal climates, wood formed during one growing season can be distinguished from wood formed in the next. Variations in cell size and density often produce visible rings in a cross-section of the trunk. A sequence of such rings can offer information about the tree's past growth, but the width of an individual ring rarely identifies a cause by itself.\n\nA year with unusually little rainfall may produce a narrow ring in a tree whose growth is limited by water availability. At another location, however, low temperatures or competition for light may be more important. Researchers select trees with attention to the environmental factor they wish to investigate. They can also compare ring patterns from several trees, reducing the influence of events that affected only one specimen, such as local damage.\n\nSequences from living trees can sometimes be matched with overlapping sequences in older wood. Distinctive patterns of wider and narrower rings provide a basis for aligning the records, extending the chronology beyond the lifespan of any individual tree. This procedure requires agreement across multiple features of the sequences; simply matching a single narrow ring would be unreliable. The resulting chronology is valuable because it combines records while retaining information about their relative timing.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why do researchers compare ring patterns from several trees?",
        "answer": "To reduce the influence of events affecting only one tree.",
        "distractors": [
          "To remove seasonal variation from every tree's record.",
          "To ensure every tree grew in identical conditions.",
          "To measure the age of trees without examining rings."
        ],
        "why": "The second paragraph gives local damage as an example of individual variation that comparison can help distinguish."
      },
      {
        "kind": "vocab",
        "ask": "The word \"chronology\" in the passage is closest in meaning to:",
        "answer": "Record arranged in time order.",
        "distractors": [
          "Average growth rate.",
          "Physical structure of a trunk.",
          "Geographical distribution of trees."
        ],
        "why": "A chronology aligns sequences and retains their relative timing, extending the temporal record."
      },
      {
        "kind": "inference",
        "ask": "What would be a limitation of interpreting a narrow ring as evidence of drought at every location?",
        "answer": "Different environmental factors can limit growth at different sites.",
        "distractors": [
          "Rainfall has no effect on trees in seasonal climates.",
          "Narrow rings can be identified only in living trees.",
          "Local damage always produces a wide ring."
        ],
        "why": "The passage contrasts water-limited sites with sites where temperature or light may dominate."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author warn against matching a single narrow ring?",
        "answer": "To explain why aligning older and newer records requires a pattern of evidence.",
        "distractors": [
          "To show that narrow rings cannot occur in more than one tree.",
          "To discourage researchers from using older wood.",
          "To argue that tree rings never reveal relative timing."
        ],
        "why": "A single narrow ring can recur at unrelated times; the text requires agreement across multiple features."
      },
      {
        "kind": "main",
        "ask": "Which statement best captures the main idea?",
        "answer": "Tree rings can reveal growth history and extend time records when patterns and environmental context are carefully compared.",
        "distractors": [
          "A single narrow tree ring reliably identifies the cause of poor growth.",
          "Tree-ring records are useful only during the lifetime of a living tree.",
          "Rainfall is the only environmental influence visible in tree rings."
        ],
        "why": "The passage links environmental interpretation, comparisons among trees and alignment of older records."
      }
    ]
  },
  "Refrigeration cycles": {
    "source": "A refrigerator moves thermal energy from a cooler interior to a warmer surrounding environment. In a common vapour-compression system, a circulating substance called a refrigerant repeatedly changes pressure and, in parts of the cycle, changes between liquid and vapour. The process requires an energy input because heat would otherwise tend to flow in the opposite direction between these regions.\n\nInside the refrigerated space, low-pressure refrigerant can evaporate while absorbing heat. A compressor then raises the pressure of the resulting vapour, also increasing its temperature. At the condenser, located outside the cooled compartment, the refrigerant can release heat to its surroundings and become liquid. Passing through an expansion device lowers its pressure before it enters the evaporator again. The components work together to maintain different conditions for heat absorption and heat release.\n\nThe heat released outside includes not only energy removed from the refrigerated space but also energy supplied to the system. Consequently, leaving the door of a refrigerator open in a closed room does not provide a net cooling effect for that room. Although cold air may be felt near the opening, heat is being released elsewhere in the same space. The example illustrates why the location of both heat exchange processes matters when evaluating a cooling system.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What happens to the refrigerant at the condenser?",
        "answer": "It releases heat to the surroundings and can become liquid.",
        "distractors": [
          "It absorbs heat from the interior and becomes vapour.",
          "It enters the compressor at a lower pressure than before expansion.",
          "It stops circulating permanently."
        ],
        "why": "The second paragraph locates heat release and condensation outside the cooled compartment."
      },
      {
        "kind": "vocab",
        "ask": "The word \"net\" in the passage is closest in meaning to:",
        "answer": "Overall after all contributions are considered.",
        "distractors": [
          "Immediate at a particular location.",
          "Indirectly measured by a separate instrument.",
          "Maximum under ideal conditions."
        ],
        "why": "The final paragraph contrasts local cold air with the overall thermal effect on the entire room."
      },
      {
        "kind": "inference",
        "ask": "If the condenser were placed outdoors while the evaporator remained indoors, what could the system accomplish?",
        "answer": "It could transfer heat out of the building rather than releasing it back into the same room.",
        "distractors": [
          "It could cool the room without receiving energy from outside the cycle.",
          "It could lower the pressure of the refrigerant without an expansion device.",
          "It could prevent heat absorption at the evaporator."
        ],
        "why": "The cycle moves energy from the evaporator to the condenser. Locating the condenser outside the building changes where heat is released, unlike the open refrigerator example."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author discuss leaving the refrigerator door open?",
        "answer": "To illustrate the difference between local cooling and the energy balance of a whole space.",
        "distractors": [
          "To recommend an alternative method of cooling large rooms.",
          "To explain why an expansion device raises refrigerant pressure.",
          "To show that an open door prevents the condenser from releasing heat."
        ],
        "why": "The example demonstrates that heat exchange locations matter; a cold sensation near the door does not establish room cooling."
      },
      {
        "kind": "main",
        "ask": "What is the main topic of the passage?",
        "answer": "How a refrigeration cycle transfers heat and why its overall energy balance depends on the location of heat exchange.",
        "distractors": [
          "Why refrigerant is consumed whenever a refrigerator operates.",
          "How a refrigerator creates cold without requiring energy input.",
          "Why a compressor can replace every other refrigeration component."
        ],
        "why": "The passage describes the linked components and the energy consequences of transferring heat."
      }
    ]
  },
  "Population sampling": {
    "source": "Researchers studying a large population often collect information from a sample rather than examining every member. A sample can make investigation practical when time and resources are limited. Its value, however, depends on how the sampled individuals were selected as well as how many were included. A large sample obtained from a restricted part of the population may provide a very precise description of that part while failing to describe the population as a whole.\n\nConsider a university that wishes to estimate how much time its students spend studying each week. Interviewing students in a library during the evening may be convenient, but the procedure is more likely to include frequent library users than students who study at home. Increasing the number of interviews at the same location may reduce random variation in the estimate without removing this selection bias.\n\nOne possible approach is to divide the population into meaningful groups and select students randomly within each group. When the group estimates are combined, their relative sizes need to be considered if they were sampled at different rates. Even this design may encounter difficulties if selected individuals decline to participate in systematically different ways. Evaluating a survey therefore requires attention to selection, participation and analysis, not merely the total number of completed interviews.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why might interviewing students in a library lead to selection bias?",
        "answer": "Frequent library users are more likely to be included than students who study at home.",
        "distractors": [
          "Students who use libraries cannot report their study time accurately.",
          "Evening interviews always produce smaller samples than daytime interviews.",
          "The university cannot identify any students who visit the library."
        ],
        "why": "The second paragraph identifies unequal opportunities for inclusion as the problem, not inaccurate reporting."
      },
      {
        "kind": "vocab",
        "ask": "The word \"restricted\" in the passage is closest in meaning to:",
        "answer": "Limited in extent.",
        "distractors": [
          "Randomly selected.",
          "Carefully weighted.",
          "Repeatedly measured."
        ],
        "why": "The sample is drawn from only a limited part of the population, not necessarily selected at random."
      },
      {
        "kind": "inference",
        "ask": "What is likely if the researchers conduct many more interviews using the same library procedure?",
        "answer": "The estimate may become more precise without becoming more representative of all students.",
        "distractors": [
          "The selection bias must disappear as sample size increases.",
          "Students who study at home will necessarily be represented in equal proportions.",
          "Random variation will increase because more individuals are interviewed."
        ],
        "why": "The passage distinguishes lower random variation from unchanged selection bias when the procedure stays the same."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention students who decline to participate?",
        "answer": "To identify a possible source of bias even after a more careful selection procedure.",
        "distractors": [
          "To argue that random sampling is never possible.",
          "To explain why group sizes should always be identical.",
          "To show that nonparticipants necessarily study fewer hours."
        ],
        "why": "The final paragraph notes systematic nonparticipation as a separate issue after selection and weighting."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "The reliability of a population estimate depends on sampling and participation procedures, not just sample size.",
        "distractors": [
          "A large convenience sample is always representative of the population.",
          "Combining group estimates requires ignoring their relative sizes.",
          "Surveys should be judged exclusively by the number of completed interviews."
        ],
        "why": "The passage describes selection bias, group sampling, weighting and participation as distinct considerations."
      }
    ]
  }
};
const readingPracticeFormsAcademic14 = readingPracticeFormsCloze13.map(form=>form.slice());
for(const [title,card] of Object.entries(reviewedAcademicPackage14)){
  const form=academicReadingCards2.findIndex(row=>row[0]===title);
  if(form<0||card.questions.length!==5)throw Error('Invalid academic package 14 card: '+title);
  const pos=40; // second of three academic passages; first begins at 35.
  const entries=card.questions.map(({ask,answer,distractors,why},slot)=>{
    const options=[answer,...distractors];
    const rotation=(form+slot+title.length)%4;
    options.push(...options.splice(0,rotation));
    return {type:'Read an Academic Passage',source:card.source,ask,options,answer,why};
  });
  readingPracticeFormsAcademic14[form].splice(pos,5,...entries);
}

// Package 15: author-edited passages; retain exact package 14 bank for old attempts.
const reviewedAcademicPackage15 = {
  "Seed preservation": {
    "source": "Seed banks preserve plant diversity by storing samples that can later be used for research or restoration. For many species, drying seeds and placing them at low temperatures greatly slows the chemical processes associated with ageing. However, the method is not suitable for all plants. Some tropical species produce seeds that are damaged when much of their water is removed. Their conservation may require living collections or other specialised techniques.\n\nA bank must also decide how to collect a representative sample. Seeds taken from a single plant carry only a portion of the genetic variation present in a wild population. Collectors therefore often sample several individuals across a site and record where and when each collection was made. These records become particularly valuable when researchers need plants adapted to local conditions or want to compare populations.\n\nStorage does not guarantee that seeds will remain viable indefinitely. Staff periodically remove a small portion of each sample and test whether the seeds can still germinate. If germination declines, they may need to grow plants and collect fresh seeds. During this process, careful management is necessary to avoid accidentally favouring only those plants that thrive under cultivation. Conservation thus involves both preserving material and maintaining its diversity through time.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why do seed banks regularly test a portion of their stored seeds?",
        "answer": "To determine whether the seeds can still germinate.",
        "distractors": [
          "To establish the geographic origin of the sample.",
          "To identify which plants produce the largest seeds.",
          "To measure the original water content of the seeds."
        ],
        "why": "The final paragraph explains that germination tests detect declining viability before a sample is lost."
      },
      {
        "kind": "vocab",
        "ask": "The word \"viable\" in the passage is closest in meaning to:",
        "answer": "Capable of growing.",
        "distractors": [
          "Easy to transport.",
          "Similar in appearance.",
          "Recently collected."
        ],
        "why": "The term refers to seeds that retain the ability to germinate, as the following sentence makes clear."
      },
      {
        "kind": "inference",
        "ask": "What could happen if a seed bank repeatedly collects new seeds from only the plants that grow well in its greenhouse?",
        "answer": "The stored collection could lose some genetic variation found in the original population.",
        "distractors": [
          "The original records would become more accurate without further observations.",
          "The seeds would necessarily become more tolerant of drying.",
          "The need to test germination would disappear."
        ],
        "why": "Selecting only plants suited to cultivation can favour certain traits, reducing representation of the original diversity."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention some tropical species in the first paragraph?",
        "answer": "To show why the standard drying and cooling procedure has limitations.",
        "distractors": [
          "To identify the regions where seed banks collect most of their samples.",
          "To explain why collecting from several plants improves diversity.",
          "To describe the conditions under which all seeds germinate fastest."
        ],
        "why": "The example contrasts species that tolerate drying with those that need other conservation techniques."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea of the passage?",
        "answer": "Effective seed conservation requires suitable storage, representative collection and continued management.",
        "distractors": [
          "Low temperatures make it unnecessary to monitor stored seeds.",
          "Seed banks primarily aim to produce plants with traits useful in cultivation.",
          "Information about collection sites is more important than the stored material itself."
        ],
        "why": "The three paragraphs describe complementary tasks needed to conserve viable, diverse material."
      }
    ]
  },
  "Scientific uncertainty": {
    "source": "Scientific measurements are often reported with a value and an estimate of uncertainty. This practice reflects the fact that instruments, sampling procedures and environmental conditions can all influence the result. Reporting uncertainty does not mean that a measurement is useless. Rather, it helps readers determine what comparisons the data can reasonably support. Two measurements with slightly different numerical values may be consistent once their uncertainty is considered.\n\nImagine a team comparing two methods for measuring the temperature of a lake. Repeated readings made with one instrument are almost identical, while readings from the other fluctuate slightly. The first instrument may appear superior. However, if its calibration is incorrect, every reading could be shifted in the same direction. Collecting additional readings with that instrument would not necessarily remove this systematic error, even though it might reduce the influence of random fluctuations on the average.\n\nResearchers therefore examine sources of uncertainty separately. They may check calibration against a reference, repeat a measurement or compare samples collected under different conditions. The relative importance of these steps depends on the scientific question. Detecting a very small temperature change, for instance, requires closer attention to measurement limitations than distinguishing a cold lake from a warm one. Uncertainty provides a basis for deciding which conclusions are justified.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why might repeated readings from the first instrument give a misleading impression of quality?",
        "answer": "The readings may be consistently shifted because of incorrect calibration.",
        "distractors": [
          "The instrument takes readings only when the lake is warm.",
          "Repeated readings necessarily increase random variation.",
          "The instrument cannot report measurements as numerical values."
        ],
        "why": "The second paragraph distinguishes consistent readings from correct readings and identifies calibration error as a possible cause."
      },
      {
        "kind": "vocab",
        "ask": "The word \"fluctuate\" in the passage is closest in meaning to:",
        "answer": "Vary.",
        "distractors": [
          "Accumulate.",
          "Stabilise.",
          "Disappear."
        ],
        "why": "The second instrument produces readings that vary slightly rather than remaining almost identical."
      },
      {
        "kind": "inference",
        "ask": "What can be inferred about detecting a small difference between two measurements?",
        "answer": "It is important to consider whether the difference is large enough relative to the uncertainty.",
        "distractors": [
          "The measurement with the larger number must be the more accurate one.",
          "Repeating a measurement always eliminates the effects of poor calibration.",
          "The comparison is meaningful only if both instruments give exactly identical readings each time."
        ],
        "why": "The opening and final paragraphs connect the size of the difference with the limitations of the measurement process."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author contrast a small temperature change with the difference between cold and warm lakes?",
        "answer": "To illustrate how the scientific question determines the level of precision needed.",
        "distractors": [
          "To argue that temperature comparisons should be made only in natural lakes.",
          "To show that cold water causes instruments to lose their calibration.",
          "To explain why uncertainty cannot be estimated from repeated measurements."
        ],
        "why": "The contrast shows that a method may be adequate for a large difference but inadequate for a much smaller one."
      },
      {
        "kind": "main",
        "ask": "What is the central message of the passage?",
        "answer": "Understanding different sources of measurement uncertainty helps researchers judge their conclusions.",
        "distractors": [
          "Repeated measurement is the only method needed to establish an accurate result.",
          "Scientific reports should avoid numerical estimates whenever instruments fluctuate.",
          "The primary purpose of calibration is to increase the number of observations."
        ],
        "why": "All three paragraphs link the interpretation of measurements to sources of uncertainty and the intended comparison."
      }
    ]
  },
  "Paper conservation": {
    "source": "Paper deteriorates through several processes that may act at the same time. Some sheets contain acidic compounds that gradually weaken the fibres holding them together. Others become brittle after exposure to strong light or are damaged by repeated handling. Conservators therefore examine an individual object before deciding how to preserve it. A nineteenth century newspaper and a recently printed photograph may require very different treatment even though both are stored on paper.\n\nStorage conditions offer an opportunity to slow deterioration without directly altering an object. Stable, moderate humidity reduces the repeated expansion and contraction of fibres that can occur as moisture changes. Limiting light exposure helps prevent damage to sensitive colours. Suitable boxes can protect fragile sheets from dust and provide support when a collection is moved. Such measures cannot make damaged paper new again, but they may reduce the need for more invasive work.\n\nWhen direct treatment is necessary, conservators balance the expected benefit against the risk of changing evidence contained in the object. Removing a stain, for example, might also disturb ink or eliminate traces of earlier use. Recording the original condition and documenting each treatment help future researchers interpret the material. The goal is not always to improve appearance; it is to preserve both the object and the information it contains.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What is one benefit of maintaining stable humidity around a paper collection?",
        "answer": "It reduces repeated changes in the dimensions of paper fibres.",
        "distractors": [
          "It removes all acidic compounds already present in the paper.",
          "It restores colours that have faded under strong light.",
          "It makes the paper resistant to every kind of handling damage."
        ],
        "why": "The second paragraph links stable humidity with reduced expansion and contraction rather than reversal of existing damage."
      },
      {
        "kind": "vocab",
        "ask": "The word \"invasive\" in the passage is closest in meaning to:",
        "answer": "Involving direct intervention.",
        "distractors": [
          "Relatively inexpensive.",
          "Performed at regular intervals.",
          "Difficult to document."
        ],
        "why": "The paragraph contrasts protective storage with work that intervenes more directly in the object itself."
      },
      {
        "kind": "inference",
        "ask": "Why might a conservator decide to leave a visible stain on a document?",
        "answer": "Removing it could damage ink or erase historically useful evidence.",
        "distractors": [
          "A stain necessarily protects the document from light.",
          "The existence of a stain makes documentation unnecessary.",
          "Stained sheets cannot be kept in protective boxes."
        ],
        "why": "The final paragraph explicitly describes the risk of removing traces or disturbing ink during treatment."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author compare a nineteenth century newspaper with a recent photograph?",
        "answer": "To illustrate that objects made from paper do not all need the same treatment.",
        "distractors": [
          "To establish that photographs always deteriorate faster than newspapers.",
          "To argue that newspaper collections deserve more funding than photographs.",
          "To show that old paper cannot be preserved under controlled conditions."
        ],
        "why": "The comparison supports the need to examine each individual object before choosing a preservation strategy."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Paper conservation balances slowing physical deterioration with preserving the information an object carries.",
        "distractors": [
          "The main goal of conservation is to make documents look as clean as possible.",
          "Protective storage eliminates the need to examine individual materials.",
          "Direct chemical treatment is preferable to controlling environmental conditions."
        ],
        "why": "The passage addresses deterioration, preventive storage and the risks of treatment in relation to historical evidence."
      }
    ]
  },
  "Animal communication": {
    "source": "Animals can transmit information through sounds, movements, chemical substances and other signals. The effectiveness of a signal depends partly on the environment in which it travels. A sound that reaches a distant listener in open country may be difficult to detect in dense vegetation, while a visual display may be ineffective in darkness. Studying communication therefore involves more than describing the behaviour of the animal producing the signal.\n\nResearchers sometimes investigate the meaning of a signal by playing a recorded call to an animal and observing its response. To determine whether the response depends on a particular feature of the call, they may compare the original recording with a carefully modified version. Ideally, the two recordings differ only in the feature being tested. If other properties such as volume also change, it becomes harder to determine which difference produced the response.\n\nThe behaviour of the receiver can provide evidence of the information conveyed, but interpretation requires caution. An animal that approaches a sound may be attracted by a potential mate, searching for a rival or responding to something unfamiliar. Observations from several situations help scientists distinguish these possibilities. Communication studies are thus most informative when they consider the signal, the surroundings, and the behaviour of both sender and receiver.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why should researchers avoid changing the volume when modifying another feature of a recorded call?",
        "answer": "A change in volume could itself account for the receiver's response.",
        "distractors": [
          "The receiver can detect calls only at the original volume.",
          "Recordings with different volumes necessarily contain different species.",
          "A recording must be loud enough to travel through dense vegetation in every test."
        ],
        "why": "The second paragraph explains that changing more than one variable makes the cause of the response difficult to identify."
      },
      {
        "kind": "vocab",
        "ask": "The word \"conveyed\" in the passage is closest in meaning to:",
        "answer": "Communicated.",
        "distractors": [
          "Concealed.",
          "Repeated.",
          "Measured."
        ],
        "why": "The final paragraph concerns the information communicated to the receiving animal by a signal."
      },
      {
        "kind": "inference",
        "ask": "What should researchers conclude if an animal approaches a recorded call in one experiment?",
        "answer": "More evidence may be needed to distinguish attraction from other motivations.",
        "distractors": [
          "The call has been demonstrated to attract a potential mate.",
          "The animal must have identified a rival of its own species.",
          "The call conveys no information in a natural environment."
        ],
        "why": "Approach behaviour has multiple possible interpretations, so a single response cannot establish which one is correct."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention dense vegetation and darkness?",
        "answer": "To illustrate how environmental conditions influence the effectiveness of different signals.",
        "distractors": [
          "To establish that animals in forests rely exclusively on chemical communication.",
          "To explain why modifying recorded calls is impossible in the field.",
          "To argue that visual signals are more informative than acoustic signals."
        ],
        "why": "The examples demonstrate that the same signalling method can be more or less useful depending on the surroundings."
      },
      {
        "kind": "main",
        "ask": "What is the passage mainly about?",
        "answer": "How scientists investigate animal communication while accounting for transmission conditions and ambiguous responses.",
        "distractors": [
          "Why animal calls are easier to study than visual displays.",
          "How recorded signals can replace field observations of animal behaviour.",
          "Why the behaviour of a sender alone reveals the meaning of its signals."
        ],
        "why": "The passage connects environmental effects, controlled experiments and careful interpretation of receiver behaviour."
      }
    ]
  },
  "Composting heat": {
    "source": "A pile of compost can become surprisingly warm as microorganisms break down organic material. The organisms obtain energy from substances in the waste, and some of that energy is released as heat. In a sufficiently large pile, heat may accumulate faster than it escapes into the surrounding air. A very small pile made from similar material may remain cooler simply because it loses heat more readily relative to its volume.\n\nThe organisms responsible for aerobic composting require oxygen as well as suitable moisture. When the material becomes densely packed, air cannot move easily through the spaces between particles. Water may also fill those spaces if the pile is excessively wet. Mixing the material or adding coarse plant waste can improve airflow. However, turning a pile also releases some stored heat, so a temporary temperature drop after mixing does not necessarily mean decomposition has slowed permanently.\n\nTemperature is one useful indication of activity, but it does not provide a complete assessment of compost quality. A pile may cool because readily decomposable material has been consumed, because the supply of oxygen is limited, or because moisture is insufficient. Examining the material and considering its recent management helps distinguish these causes. Operators use temperature alongside other observations when deciding whether to aerate a pile, adjust its moisture or allow it to mature.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why can a large compost pile remain warmer than a small one made from similar material?",
        "answer": "It can retain more of the heat generated relative to the heat it loses.",
        "distractors": [
          "Its microorganisms obtain energy without breaking down waste.",
          "Its centre necessarily receives more oxygen than the centre of a small pile.",
          "Its particles contain less water regardless of the initial mixture."
        ],
        "why": "The opening paragraph explains the difference through heat accumulation and loss rather than assuming different microorganisms."
      },
      {
        "kind": "vocab",
        "ask": "The word \"coarse\" in the passage is closest in meaning to:",
        "answer": "Consisting of relatively large pieces.",
        "distractors": [
          "Free from organic material.",
          "Highly soluble in water.",
          "Already completely decomposed."
        ],
        "why": "Coarse plant waste creates spaces through which air can circulate, unlike densely packed material."
      },
      {
        "kind": "inference",
        "ask": "What might explain a temporary drop in temperature immediately after a compost pile is turned?",
        "answer": "Mixing has allowed some accumulated heat to escape.",
        "distractors": [
          "All microorganisms in the material have permanently stopped working.",
          "The process has necessarily consumed all available organic matter.",
          "The oxygen content has been reduced below its former level."
        ],
        "why": "Turning can increase airflow while releasing heat, so temperature need not immediately reflect the longer term rate of decomposition."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author list several reasons for a pile to cool in the final paragraph?",
        "answer": "To show that temperature alone cannot identify the cause of a change.",
        "distractors": [
          "To demonstrate that low temperature always indicates mature compost.",
          "To establish that moisture is more important than oxygen in every pile.",
          "To explain why compost operators should avoid measuring temperature."
        ],
        "why": "The different causes illustrate why observations of material and management are needed in addition to a temperature reading."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the passage's main idea?",
        "answer": "Compost heat reflects both biological activity and physical conditions, so it must be interpreted with other information.",
        "distractors": [
          "The hottest compost pile always contains the highest quality finished material.",
          "Turning compost is harmful because it immediately reduces temperature.",
          "Pile size is the sole factor that determines the success of composting."
        ],
        "why": "The passage discusses heat production and retention, oxygen and moisture, and the limits of temperature as a diagnostic measure."
      }
    ]
  },
  "Cartographic projections": {
    "source": "A map of the entire Earth cannot preserve every geometric property of its curved surface on a flat sheet. Cartographers must therefore choose which features matter most for the intended purpose of the map. Some projections maintain relative areas, allowing the sizes of different regions to be compared. Others preserve local angles, which can be useful for particular types of navigation. The advantages of one projection generally come with distortions in other properties.\n\nA world map designed to compare the area of agricultural land in different countries might give priority to accurate relative sizes. A projection that enlarges high latitude regions could produce a misleading visual comparison even if the country boundaries are drawn correctly. By contrast, a map used to determine a local direction may need to preserve the angle between two nearby lines rather than the relative area of distant countries.\n\nThe scale of a map also matters. Over a small region, the curvature of the Earth has a limited effect on many everyday measurements. A projection carefully chosen for that region may provide very little distortion within it, although the same projection would be unsuitable for showing the entire planet. For this reason, cartographers evaluate both geographic extent and intended use before selecting a projection. No single map is ideal for all purposes.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Which property should a world map prioritise when comparing the sizes of agricultural regions?",
        "answer": "Accurate relative areas.",
        "distractors": [
          "Identical distances between every pair of cities.",
          "Preservation of all local angles at the expense of area.",
          "A uniform northward orientation for every road."
        ],
        "why": "The second paragraph explicitly identifies relative sizes as the property relevant to an area comparison."
      },
      {
        "kind": "vocab",
        "ask": "The word \"extent\" in the passage is closest in meaning to:",
        "answer": "Size of the area covered.",
        "distractors": [
          "Accuracy of the measurements.",
          "Direction of a line.",
          "Age of the map."
        ],
        "why": "Geographic extent refers to how much of the Earth's surface the map represents, as the small region example illustrates."
      },
      {
        "kind": "inference",
        "ask": "Why might a projection used successfully for a city map be inappropriate for a world map?",
        "answer": "Distortions that are negligible locally may become significant over a much larger region.",
        "distractors": [
          "City maps do not contain any information about angles.",
          "A world map cannot show boundaries between regions.",
          "A projection automatically preserves area when the region becomes larger."
        ],
        "why": "The last paragraph explains that small geographic regions can have little distortion even when a projection is unsuitable at global scale."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author contrast agricultural land comparisons with determining local direction?",
        "answer": "To demonstrate that different tasks require different geometric properties to be preserved.",
        "distractors": [
          "To argue that agricultural maps should never include directions.",
          "To show that accurate country boundaries guarantee accurate area measurements.",
          "To explain why navigation requires maps covering the whole planet."
        ],
        "why": "The two examples link projection choice to the particular information the map user needs."
      },
      {
        "kind": "main",
        "ask": "What is the main idea of the passage?",
        "answer": "Choosing a map projection requires balancing geometric distortions against the map's purpose and geographic coverage.",
        "distractors": [
          "All accurate maps must preserve areas and angles equally well.",
          "Local maps are generally more difficult to produce than world maps.",
          "Cartographers should choose projections based solely on the shape of country boundaries."
        ],
        "why": "The passage explains projection trade-offs and how scale and intended use guide a choice."
      }
    ]
  },
  "Light and photosynthesis": {
    "source": "Plants use light energy to support photosynthesis, the process through which they produce sugars from carbon dioxide and water. Increasing the amount of light reaching a leaf can increase the rate of photosynthesis, but this relationship does not continue indefinitely. At some point another resource or process becomes limiting. For example, if the supply of carbon dioxide is inadequate, additional light may have little effect on sugar production.\n\nLeaves growing in different parts of a plant can experience very different light conditions. Those in the shade may develop characteristics that allow them to function effectively at lower light levels. Leaves exposed to intense sunlight may instead have features that help them use or tolerate higher levels of illumination. As a result, measuring only one leaf near the top of a plant may give a misleading impression of how the entire plant responds to changes in light.\n\nScientists studying these responses often control temperature and carbon dioxide concentration while gradually changing the light received by a leaf. They can then compare the shape of the resulting response curves for plants grown under different conditions. A curve that becomes nearly horizontal at high illumination suggests that further increases in light are no longer producing comparable gains. Such measurements help distinguish light limitation from other constraints on photosynthesis.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why might additional light have little effect on sugar production?",
        "answer": "Another resource, such as carbon dioxide, may be limiting the process.",
        "distractors": [
          "The leaf may have received enough water to prevent photosynthesis.",
          "Sugar production necessarily stops when light levels become high.",
          "Light energy is used only by leaves growing in the shade."
        ],
        "why": "The opening paragraph describes how a different limiting resource can reduce the benefit of additional light."
      },
      {
        "kind": "vocab",
        "ask": "The word \"inadequate\" in the passage is closest in meaning to:",
        "answer": "Insufficient.",
        "distractors": [
          "Unchanged.",
          "Unexpected.",
          "Unevenly distributed."
        ],
        "why": "An inadequate supply of carbon dioxide means there is not enough to support a further increase in photosynthesis."
      },
      {
        "kind": "inference",
        "ask": "What might happen if researchers used only a highly illuminated upper leaf to estimate the behaviour of a whole plant?",
        "answer": "They might overlook the different responses of leaves that develop in shade.",
        "distractors": [
          "They would automatically measure the average response of all leaves.",
          "They could determine carbon dioxide levels without another measurement.",
          "They would establish the maximum photosynthetic rate of every species."
        ],
        "why": "The middle paragraph explains that leaves in different locations can develop different light responses."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention controlling temperature and carbon dioxide during an experiment?",
        "answer": "To explain how scientists can examine the effect of light without simultaneously changing other relevant conditions.",
        "distractors": [
          "To demonstrate that light cannot affect photosynthesis unless temperature also changes.",
          "To establish that carbon dioxide can be measured by counting leaves.",
          "To show that all plants need identical conditions to develop."
        ],
        "why": "Keeping those variables stable allows the light response to be interpreted more directly."
      },
      {
        "kind": "main",
        "ask": "Which statement best captures the passage's main idea?",
        "answer": "The effect of light on photosynthesis depends on other limiting factors and the conditions under which leaves develop.",
        "distractors": [
          "Increasing illumination always causes a proportional increase in sugar production.",
          "Shaded leaves provide a more accurate measure of photosynthesis than exposed leaves in every situation.",
          "The primary goal of photosynthesis experiments is to identify the tallest leaves."
        ],
        "why": "The text connects the limits of light response, differences between leaves and controlled measurements."
      }
    ]
  },
  "Oral histories": {
    "source": "Historians sometimes interview people whose experiences are poorly represented in written records. These interviews can reveal details of everyday life that official documents were never intended to preserve. A record of factory production, for instance, may show how many goods were made without describing how workers learnt their tasks or organised their breaks. Oral histories can add these perspectives to a study of the workplace.\n\nAn interview, however, is not a recording made at the time of the events it describes. Memories may change as people hear other accounts or interpret earlier experiences in light of subsequent events. The questions asked by an interviewer can also influence which details are discussed. For these reasons, historians often preserve information about the circumstances of the interview, including its date and the questions that guided it.\n\nDifferences between interviews and written evidence do not always mean that one source should be discarded. If two former workers describe the same change in factory rules differently, their accounts may reveal how the change affected people in different positions. Researchers can compare their claims with documents while also examining the significance of the differing perspectives. The value of oral history lies both in its evidence about past events and in its evidence about how people remember those events.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What information might oral histories add to a factory production record?",
        "answer": "Descriptions of workers' daily experiences and routines.",
        "distractors": [
          "A complete list of all goods produced in every year.",
          "A more precise calculation of the factory's annual revenue.",
          "A record of events unaffected by later memories."
        ],
        "why": "The opening paragraph contrasts production figures with workers' experiences, including learning tasks and taking breaks."
      },
      {
        "kind": "vocab",
        "ask": "The word \"subsequent\" in the passage is closest in meaning to:",
        "answer": "Later.",
        "distractors": [
          "Unrelated.",
          "Unrecorded.",
          "Frequent."
        ],
        "why": "The second paragraph explains that events occurring later may influence how earlier experiences are remembered."
      },
      {
        "kind": "inference",
        "ask": "Why might historians preserve the questions asked during an interview?",
        "answer": "They help researchers understand why certain subjects were discussed.",
        "distractors": [
          "They allow historians to determine that every remembered detail is accurate.",
          "They eliminate the need to examine the interviewee's answers.",
          "They prove that the interviewer experienced the events personally."
        ],
        "why": "The second paragraph notes that questions can shape the details discussed, so recording them provides useful context."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author describe two workers who remember a change in rules differently?",
        "answer": "To illustrate how disagreements can reveal differences in people's experiences.",
        "distractors": [
          "To establish that factory records are more reliable than interviews.",
          "To show that workers in different positions never remember the same event.",
          "To recommend interviewing only people who agree with one another."
        ],
        "why": "The example shows that conflicting perspectives may be informative rather than simply a reason to reject a source."
      },
      {
        "kind": "main",
        "ask": "What is the central idea of the passage?",
        "answer": "Oral histories offer distinctive evidence about experience and memory when interpreted alongside other sources and interview context.",
        "distractors": [
          "Oral histories should replace written documents whenever the sources disagree.",
          "Interviews are valuable only when conducted immediately after an event.",
          "The main goal of interviewing is to verify numerical data from official records."
        ],
        "why": "The passage identifies the strengths and limits of interviews and describes how historians interpret them."
      }
    ]
  },
  "Habitat corridors": {
    "source": "When natural habitat is divided by roads, farms or buildings, populations of some species may become separated into small patches. A strip of suitable vegetation between two patches can provide a route for individuals to move from one to the other. Such a habitat corridor may allow animals to find mates or new feeding areas. Movement between otherwise isolated populations can also help maintain genetic diversity.\n\nNot every strip of land provides an effective corridor for every species. An animal accustomed to dense forest may avoid a narrow strip where most of the vegetation is exposed to wind and sunlight. A species able to cross open ground may use a much wider range of routes. The suitability of a corridor therefore depends on its physical features and on the behaviour of the organisms it is intended to help.\n\nResearchers can evaluate a corridor by monitoring movement before and after it is established. They may use cameras or tracking devices to determine whether individuals travel between the connected patches. Finding an animal within the corridor is useful evidence of its presence, but does not by itself show that the animal completed the journey. Longer studies may examine reproduction or genetic relationships between populations. The effectiveness of a corridor depends on the kind of connection it actually provides.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How can movement between isolated populations help a species?",
        "answer": "It can help maintain genetic diversity by connecting populations.",
        "distractors": [
          "It ensures that all individuals use the same feeding areas.",
          "It prevents exposure to wind in every part of the habitat.",
          "It removes the need for suitable habitat at either end of a corridor."
        ],
        "why": "The first paragraph describes genetic diversity as one potential benefit of movement between isolated populations."
      },
      {
        "kind": "vocab",
        "ask": "The word \"isolated\" in the passage is closest in meaning to:",
        "answer": "Separated.",
        "distractors": [
          "Protected.",
          "Abundant.",
          "Identical."
        ],
        "why": "The populations are isolated because habitat fragmentation separates them into different patches."
      },
      {
        "kind": "inference",
        "ask": "What would be a limitation of a study using only a single camera inside a corridor?",
        "answer": "It might detect animals without establishing that they travelled between both patches.",
        "distractors": [
          "It could never identify whether any animal entered the corridor.",
          "It would establish genetic relationships more precisely than a genetic study.",
          "It would guarantee that the corridor was used equally by different species."
        ],
        "why": "Presence inside a corridor is not sufficient evidence that the full journey between patches occurred."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author contrast forest animals with species able to cross open ground?",
        "answer": "To illustrate why the same corridor design may suit some species better than others.",
        "distractors": [
          "To establish that forest species are always more endangered.",
          "To explain why every corridor should consist entirely of open ground.",
          "To argue that movement should be studied only in dense forest."
        ],
        "why": "The contrast illustrates that species' behaviour affects the conditions under which they use a route."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Habitat corridors can improve connections, but their suitability and effectiveness depend on species and evidence of actual movement.",
        "distractors": [
          "All strips of vegetation provide equally effective links between animal populations.",
          "The presence of an animal in a corridor demonstrates successful reproduction in both patches.",
          "The main aim of corridors is to increase the total area of open ground."
        ],
        "why": "The passage describes potential benefits, species-specific requirements and methods for assessing connections."
      }
    ]
  },
  "Ceramic materials": {
    "source": "Many ceramic objects begin as mixtures containing clay minerals and other substances. Adding water allows some of these mixtures to be shaped, while drying removes much of that water. The object is then heated in a kiln. During firing, changes in the material can create a strong structure that is no longer easily reshaped by adding water. The properties of the finished object depend on both the original mixture and the conditions during firing.\n\nAt sufficiently high temperatures, some components may form a liquid phase that fills spaces between solid particles. As the object cools, this material can become a glassy phase that helps reduce the number of open pores. However, complete elimination of pores is not always desirable. A vessel designed to allow gradual evaporation through its walls has different requirements from a container intended to hold water without leakage.\n\nThe rate of heating and cooling also matters. If different regions of an object change temperature at different rates, they may expand or contract unevenly. This can create stresses large enough to cause cracks. A thick object may require slower temperature changes than a thin object made from the same mixture. Ceramic production therefore involves controlling a sequence of processes rather than choosing a single firing temperature that is suitable for every object.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How can a liquid phase formed during firing affect a ceramic object after cooling?",
        "answer": "It can form a glassy phase that reduces the number of open pores.",
        "distractors": [
          "It makes the object permanently flexible when immersed in water.",
          "It prevents temperature differences from developing throughout the object.",
          "It increases the amount of water present in the original mixture."
        ],
        "why": "The second paragraph explains that the liquid phase can fill spaces and become glassy as the object cools."
      },
      {
        "kind": "vocab",
        "ask": "The word \"elimination\" in the passage is closest in meaning to:",
        "answer": "Removal.",
        "distractors": [
          "Measurement.",
          "Expansion.",
          "Distribution."
        ],
        "why": "Eliminating pores means removing them from the structure, which may be undesirable for a vessel designed for evaporation."
      },
      {
        "kind": "inference",
        "ask": "Why might two objects made from the same mixture require different cooling schedules?",
        "answer": "Differences in thickness may affect how unevenly temperatures change within them.",
        "distractors": [
          "The mixture necessarily becomes a different mineral before either object enters the kiln.",
          "Thin objects must always contain more open pores than thick ones.",
          "Different cooling schedules can make any ceramic object soluble in water."
        ],
        "why": "The last paragraph connects thickness, temperature differences and the risk of cracking during cooling."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author compare two vessels with different water requirements?",
        "answer": "To show that the desirable properties of ceramics depend on their intended use.",
        "distractors": [
          "To prove that all ceramic vessels must be completely impermeable.",
          "To explain why clay must always be shaped without adding water.",
          "To show that evaporation prevents ceramics from becoming brittle during firing."
        ],
        "why": "The comparison illustrates why reducing porosity is useful for some objects but not for others."
      },
      {
        "kind": "main",
        "ask": "What is the main idea of the passage?",
        "answer": "The properties of ceramics result from material choices and controlled processing tailored to their intended use.",
        "distractors": [
          "The strength of any ceramic depends solely on the maximum temperature reached.",
          "Water added during shaping remains in the ceramic throughout firing.",
          "Removing all pores is the primary purpose of every ceramic production process."
        ],
        "why": "All three paragraphs describe how composition, firing, cooling and intended function shape the finished object."
      }
    ]
  },
  "Scientific models": {
    "source": "Scientists construct models to represent selected features of systems that may be too complex to study directly. A model can take the form of a physical object, a diagram or a set of mathematical relationships. It need not include every feature of the system to be useful. For instance, a model of traffic moving through a road junction might describe the arrival and departure of vehicles without representing the colour or manufacturer of each car.\n\nThe choice of features depends on the question being investigated. If researchers want to estimate average waiting times, they may need information about the timing of traffic signals and the rate at which vehicles arrive. If they wish to study the effects of unusually long vehicles on congestion, vehicle length may become important. A simplification appropriate for the first question may therefore be inadequate for the second.\n\nModels are often evaluated by comparing their results with independent observations. A model that matches the data used to construct it may not make accurate predictions under new conditions. Researchers can investigate this limitation by testing it against observations that were not used during its development. Disagreement can suggest that a relationship needs to be revised or that an important feature has been omitted. Models are tools for investigation, not exact substitutes for the systems they represent.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why may a traffic model omit the colour of individual cars?",
        "answer": "The colour may be irrelevant to the behaviour the model is intended to explain.",
        "distractors": [
          "The colour cannot be observed in real traffic conditions.",
          "Every car must have an identical colour for a model to work.",
          "Vehicle colour is always included implicitly in the timing of signals."
        ],
        "why": "The first paragraph illustrates selective representation using features that are unlikely to affect the basic movement of vehicles."
      },
      {
        "kind": "vocab",
        "ask": "The word \"omitted\" in the passage is closest in meaning to:",
        "answer": "Left out.",
        "distractors": [
          "Repeated.",
          "Verified.",
          "Exaggerated."
        ],
        "why": "The final paragraph suggests that a relevant feature may have been left out of the model."
      },
      {
        "kind": "inference",
        "ask": "What is a reason to test a model on observations not used to develop it?",
        "answer": "To examine whether the model can make useful predictions beyond the data it was built from.",
        "distractors": [
          "To ensure that its original observations are no longer available.",
          "To make disagreement between model and reality mathematically impossible.",
          "To demonstrate that every detail of the real system is included."
        ],
        "why": "The final paragraph contrasts fitting development data with predicting independent observations."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author describe two different questions about road traffic?",
        "answer": "To show that the necessary level of detail changes with the purpose of the model.",
        "distractors": [
          "To explain why vehicle length has no effect on congestion.",
          "To argue that traffic signals are irrelevant to waiting times.",
          "To suggest that physical models are unsuitable for investigating traffic."
        ],
        "why": "The examples demonstrate that different questions require different choices about what a model represents."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Scientific models simplify reality for particular purposes and must be evaluated against observations.",
        "distractors": [
          "The most useful scientific model contains every observable feature of its system.",
          "Matching original data guarantees that a model will predict new conditions accurately.",
          "Scientific models are useful only when their predictions agree with every observation."
        ],
        "why": "The passage explains deliberate simplification, the dependence on research questions and the need for evaluation."
      }
    ]
  },
  "Lake oxygen": {
    "source": "The amount of dissolved oxygen in a lake depends on physical and biological processes. Oxygen enters surface water through exchange with the atmosphere and can also be produced by photosynthetic organisms when sufficient light is available. It is consumed by organisms that respire, including microorganisms that decompose organic matter. Oxygen concentrations therefore vary with depth, temperature and biological activity rather than remaining uniform throughout a lake.\n\nIn some lakes, warm surface water becomes separated from colder deep water during summer. The difference in density limits mixing between the layers. Although the surface may receive oxygen from the atmosphere, the deep water receives relatively little through mixing during this period. If microorganisms continue to consume oxygen while decomposing organic matter at depth, the concentration there can gradually decline.\n\nThe situation can change when surface water cools and winds help mix the layers. Water from near the surface may then carry oxygen into deeper regions. The timing and extent of mixing differ among lakes, depending on their depth and local climate. A single measurement taken near the surface during summer may thus reveal little about the conditions experienced by organisms near the bottom. Monitoring several depths and seasons provides a more complete understanding of oxygen availability and helps explain why different parts of a lake support different communities.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why may oxygen concentrations decline in deep water during summer?",
        "answer": "Oxygen consumption continues while mixing with oxygenated surface water is limited.",
        "distractors": [
          "Deep water necessarily receives more sunlight than surface water.",
          "Microorganisms stop decomposing organic matter when water is cold.",
          "The atmosphere directly removes oxygen from the bottom of every lake."
        ],
        "why": "The second paragraph links restricted mixing with continuing oxygen consumption by decomposers."
      },
      {
        "kind": "vocab",
        "ask": "The word \"uniform\" in the passage is closest in meaning to:",
        "answer": "The same throughout.",
        "distractors": [
          "Increasing steadily.",
          "Difficult to measure.",
          "Limited to the surface."
        ],
        "why": "The first paragraph contrasts variation in concentration with the idea of oxygen levels being the same everywhere in the lake."
      },
      {
        "kind": "inference",
        "ask": "Why could a summer surface measurement overestimate the oxygen available to organisms near the bottom?",
        "answer": "Surface water can receive oxygen while the deep layer remains separated and loses oxygen.",
        "distractors": [
          "The measurement necessarily damages organisms in deep water.",
          "Oxygen concentrations near the surface cannot be influenced by biological activity.",
          "The temperature of a lake is always identical at every depth in summer."
        ],
        "why": "The surface and deep layers may experience different oxygen inputs and losses, so surface data need not represent the bottom."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author describe cooling and wind in the last paragraph?",
        "answer": "To explain how seasonal mixing can replenish oxygen in deeper water.",
        "distractors": [
          "To show that lake organisms obtain oxygen exclusively from wind.",
          "To establish that decomposition occurs only in cold seasons.",
          "To argue that water density has no effect on mixing."
        ],
        "why": "Cooling and wind may allow the formerly separated layers to mix, carrying oxygen deeper."
      },
      {
        "kind": "main",
        "ask": "What is the passage mainly about?",
        "answer": "How biological activity and seasonal water mixing influence the distribution of oxygen in lakes.",
        "distractors": [
          "Why lake surface measurements are always more reliable than deep measurements.",
          "How deep water prevents all exchange of oxygen with the atmosphere.",
          "Why all lakes experience identical seasonal patterns of oxygen availability."
        ],
        "why": "The passage discusses oxygen sources and consumption, summer layering and subsequent mixing."
      }
    ]
  },
  "Library classification": {
    "source": "Libraries organise materials so that readers can find works on related subjects. In a physical library, a classification system often assigns each item a location within a sequence of shelves. The system can be particularly useful when readers wish to explore a subject without knowing the title of a specific book. They may encounter related works by browsing near a book that interests them.\n\nAssigning a single physical location can be difficult when a book addresses several subjects. A study of the environmental effects of road construction might interest readers of engineering, ecology and public policy. Placing it in one section makes it less visible to readers browsing the other sections. Catalogue records can help address this limitation by attaching several subject terms to the same item, allowing different searches to lead to the same location.\n\nClassification systems must also be maintained as knowledge and terminology change. A term widely used when a collection was established may no longer be familiar to contemporary readers. Changing the term everywhere however, may make older references difficult to interpret. Libraries can preserve links between earlier and newer terminology so that searches using either expression remain useful. Organising a collection thus involves both arranging physical materials and maintaining intellectual connections among them, with the aim of supporting different ways of searching for information.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How can a catalogue help readers find a book that covers several subjects?",
        "answer": "It can associate multiple subject terms with the same item.",
        "distractors": [
          "It can place a single physical copy on several shelves at once.",
          "It can remove the need to record the book's location.",
          "It can ensure that every reader searches using the same subject term."
        ],
        "why": "The second paragraph explains that different catalogue searches can lead to the same physical location through multiple subject terms."
      },
      {
        "kind": "vocab",
        "ask": "The word \"contemporary\" in the passage is closest in meaning to:",
        "answer": "Present-day.",
        "distractors": [
          "Specialist.",
          "Occasional.",
          "Experienced."
        ],
        "why": "Contemporary readers are contrasted with the period when the collection was originally established."
      },
      {
        "kind": "inference",
        "ask": "What problem could arise if a library replaced an old subject term without keeping a link to it?",
        "answer": "Readers using terminology found in older references might have difficulty locating relevant works.",
        "distractors": [
          "The physical copies would necessarily be moved outside the library.",
          "Readers could no longer search by any author's name.",
          "Books covering several subjects would become impossible to catalogue."
        ],
        "why": "The final paragraph identifies links between old and new terms as a way to support searches using either expression."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention a study of the environmental effects of road construction?",
        "answer": "To illustrate a work that is relevant to several fields but has only one physical shelf location.",
        "distractors": [
          "To demonstrate that engineering books are usually classified incorrectly.",
          "To explain why environmental studies should not be included in a general library.",
          "To show that subject terms can be assigned only to books about roads."
        ],
        "why": "The example introduces a practical limitation of physical classification for interdisciplinary works."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Libraries combine physical arrangement with flexible catalogue connections to support discovery across subjects and changing terminology.",
        "distractors": [
          "The main purpose of classification is to prevent readers from browsing unfamiliar subjects.",
          "Books should be assigned to as many physical locations as there are relevant subjects.",
          "Updating terminology is useful only when earlier expressions are completely removed."
        ],
        "why": "The passage explains browsing, interdisciplinary discovery and maintaining links as terminology evolves."
      }
    ]
  }
};
const readingPracticeFormsAcademic15 = readingPracticeFormsAcademic14.map(form=>form.slice());
for(const [title,card] of Object.entries(reviewedAcademicPackage15)){
  const first=academicReadingCards.findIndex(row=>row[0]===title);
  const second=academicReadingCards2.findIndex(row=>row[0]===title);
  if((first<0&&second<0)||(first>=0&&second>=0)||card.questions.length!==5)throw Error('Invalid academic package 15 card: '+title);
  const form=first>=0?first:second,pos=first>=0?35:40;
  const entries=card.questions.map(({ask,answer,distractors,why},slot)=>{
    const options=[answer,...distractors];
    const rotation=(form+slot+title.length)%4;
    options.push(...options.splice(0,rotation));
    return {type:'Read an Academic Passage',source:card.source,ask,options,answer,why};
  });
  readingPracticeFormsAcademic15[form].splice(pos,5,...entries);
}

// Package 16: original third academic block, retaining package 15 verbatim.
const reviewedAcademicPackage16 = {
  "Archaeological layers": {
    "source": "Archaeologists often learn about a site by examining the layers of material beneath its surface. In an undisturbed sequence, a layer deposited earlier usually lies below one deposited later. This principle helps researchers establish a relative order of events even when the exact dates are unknown. However, the depth of an object alone is not sufficient evidence of its age. People digging pits, animals making burrows and later construction can all move materials between layers.\n\nDuring excavation, archaeologists record the position of objects and the boundaries between deposits before removing anything. They may notice that a dark layer containing charcoal cuts through several lighter layers. Such a feature could indicate that a pit was dug into older deposits and subsequently filled. An ancient fragment found in the fill might have come from the soil displaced during digging rather than from an activity that occurred when the pit was filled.\n\nTo investigate these relationships, researchers combine field records with laboratory analysis and comparisons of objects from different contexts. A dated piece of wood, for example, may help establish when a deposit could have formed, but it does not necessarily reveal the date of every activity represented there. Excavation is irreversible, so detailed documentation enables later scholars to reconsider the original interpretation.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why is an object's depth alone insufficient to determine its age?",
        "answer": "Later activities can move objects between deposits.",
        "distractors": [
          "The age of every deposit can be determined from its colour.",
          "Excavation always removes older layers before younger ones.",
          "Laboratory analysis measures depth rather than age."
        ],
        "why": "The first paragraph identifies pits, burrows and construction as processes that disturb the original sequence."
      },
      {
        "kind": "vocab",
        "ask": "The word \"subsequently\" in the passage is closest in meaning to:",
        "answer": "Afterwards.",
        "distractors": [
          "Deliberately.",
          "Gradually.",
          "Separately."
        ],
        "why": "The pit is dug first and filled afterwards, so the word indicates the order of events."
      },
      {
        "kind": "inference",
        "ask": "What can be inferred about an old fragment recovered from the fill of a later pit?",
        "answer": "It may be older than the event that produced the fill.",
        "distractors": [
          "It must have been made when the pit was filled.",
          "It proves that the surrounding layers are younger than the pit.",
          "Its age can be established solely by measuring the pit's depth."
        ],
        "why": "The second paragraph explains that displaced soil can contain older material incorporated into a later deposit."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention a dark layer cutting through lighter layers?",
        "answer": "To illustrate how relationships between deposits reveal a sequence of activities.",
        "distractors": [
          "To explain why dark soil preserves objects better than light soil.",
          "To identify charcoal as the only reliable dating material.",
          "To describe a technique for distinguishing ancient objects from modern ones by colour."
        ],
        "why": "The example shows how the shape and boundaries of a deposit can indicate that it was created after the surrounding layers."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Interpreting archaeological layers requires attention to their relationships, disturbances and documentation.",
        "distractors": [
          "Archaeologists can reliably date individual objects by arranging them according to depth.",
          "Laboratory dating is generally unnecessary when the colour of deposits differs.",
          "The most important goal of excavation is to remove objects without disturbing them."
        ],
        "why": "All three paragraphs describe how contextual evidence and careful recording support interpretation of a site's history."
      }
    ]
  },
  "Wetland water treatment": {
    "source": "Constructed wetlands are engineered areas designed to improve water quality by recreating some of the processes found in natural wetlands. Water entering such a system moves through vegetation, soil or other porous materials. As its movement slows, suspended particles can settle or become trapped among the plants. This physical process is particularly useful for removing material that would otherwise travel downstream.\n\nOther changes occur at a smaller scale. Microorganisms attached to surfaces can transform certain dissolved substances. For instance, under suitable conditions, bacteria convert nitrate into gases that escape into the atmosphere. The presence or absence of oxygen strongly influences which transformations are possible. Plants also take up nutrients as they grow, although nutrients stored in their tissues may return to the water when the plants decay. Harvesting some vegetation can therefore help remove nutrients from the system.\n\nA wetland's performance depends on its design and operation. If water flows too quickly, particles have less time to settle and microorganisms have less opportunity to act. Conversely, an unnecessarily large wetland may occupy land needed for other purposes. Engineers therefore consider the volume and composition of incoming water, seasonal temperatures and the area available. Constructed wetlands can complement conventional treatment methods, but their suitability must be assessed for each particular application.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What physical process removes some suspended material in a constructed wetland?",
        "answer": "Particles settle or become trapped as water moves slowly.",
        "distractors": [
          "Plant roots convert all suspended particles into dissolved nutrients.",
          "Bacteria release particles from the soil into flowing water.",
          "Water is heated until suspended material evaporates."
        ],
        "why": "The first paragraph links slower movement with settling and trapping of suspended particles."
      },
      {
        "kind": "vocab",
        "ask": "The word \"porous\" in the passage is closest in meaning to:",
        "answer": "Containing spaces through which water can pass.",
        "distractors": [
          "Made primarily of living organisms.",
          "Resistant to changes in temperature.",
          "Capable of producing dissolved nutrients."
        ],
        "why": "Water moves through porous materials, which in this context must contain connected spaces that permit flow."
      },
      {
        "kind": "inference",
        "ask": "Why might removing some vegetation improve nutrient removal?",
        "answer": "It can prevent some nutrients stored in plant tissues from returning during decay.",
        "distractors": [
          "It guarantees that bacteria receive enough oxygen everywhere in the wetland.",
          "It increases water speed so that particles settle more readily.",
          "It stops nutrients from entering the wetland in incoming water."
        ],
        "why": "The second paragraph explains both plant uptake and the potential return of nutrients when plant tissues decay."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author discuss a wetland that is unnecessarily large?",
        "answer": "To illustrate a trade-off between treatment design and competing land uses.",
        "distractors": [
          "To show that larger wetlands always remove fewer nutrients.",
          "To explain why the volume of incoming water cannot be estimated.",
          "To suggest that vegetation should be replaced by artificial filters."
        ],
        "why": "The example introduces a cost of increasing area beyond what is needed, alongside the limitations of rapid flow."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Wetlands improve water quality through physical and biological processes whose effectiveness depends on design and conditions.",
        "distractors": [
          "Constructed wetlands work mainly by storing nutrients permanently inside plants.",
          "The removal of suspended particles is more important than every biological transformation.",
          "Constructed wetlands should replace conventional treatment wherever land is available."
        ],
        "why": "The passage connects particle removal, microbial and plant processes, and the factors engineers consider when designing a wetland."
      }
    ]
  },
  "Visual attention": {
    "source": "The human visual system receives more information than it can examine. Attention allows people to prioritise some parts of a scene over others. This selection is influenced by both the features of the environment and the observer's goals. A brightly coloured object may attract attention because it differs from its surroundings, while a person searching for a lost key may give priority to objects that resemble keys.\n\nResearchers study these influences using visual search tasks. Participants may be asked to find a red circle among green circles or to find a red circle among a mixture of red squares and green circles. In the first task, colour alone distinguishes the target. In the second, the observer must identify a particular combination of colour and shape. Search time often increases with the number of surrounding objects in the second condition more than in the first.\n\nAttention can also affect what people notice when they are not actively searching. A person concentrating on a demanding task may fail to report an unexpected object that appears in view. This does not necessarily mean that the object's image never reached the eyes. Rather, it demonstrates a difference between the availability of visual information and conscious awareness. This explains why careful observation is an active process rather than a complete recording of a scene.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What distinguishes the target in the first visual search task?",
        "answer": "Its colour alone.",
        "distractors": [
          "Its shape alone.",
          "Its combination of size and location.",
          "Its movement relative to other objects."
        ],
        "why": "The first task uses only circles, and the passage explicitly states that colour distinguishes the target."
      },
      {
        "kind": "vocab",
        "ask": "The word \"prioritise\" in the passage is closest in meaning to:",
        "answer": "Give greater importance to.",
        "distractors": [
          "Compare the size of.",
          "Keep separate from memory.",
          "Record at equal intervals."
        ],
        "why": "The opening paragraph describes selection of certain parts of a scene for greater attention."
      },
      {
        "kind": "inference",
        "ask": "Why is the second search condition likely to be more affected by additional objects?",
        "answer": "The observer must distinguish a combination of features shared individually by other objects.",
        "distractors": [
          "Every object in the second condition differs from the target in both features.",
          "Additional objects make the target physically smaller.",
          "The observer can no longer use colour or shape to guide the search."
        ],
        "why": "In the second condition neither colour nor shape alone identifies the target, making additional distractors more consequential."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention an unexpected object appearing during a demanding task?",
        "answer": "To distinguish available visual information from conscious awareness.",
        "distractors": [
          "To demonstrate that the eyes stop receiving images during concentration.",
          "To explain how researchers change the colours of target objects.",
          "To show that unexpected objects are usually more noticeable than expected ones."
        ],
        "why": "The example illustrates that an object can be visible without being noticed or reported by the observer."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Visual attention selects information according to stimulus features and goals, influencing search and awareness.",
        "distractors": [
          "The visual system records all objects accurately but forgets them immediately.",
          "Colour is the only environmental feature that influences visual attention.",
          "Conscious awareness depends mainly on the number of objects present in a scene."
        ],
        "why": "The passage presents goal-directed and stimulus-driven selection, then explains their effects on search and noticing."
      }
    ]
  },
  "Tidal energy": {
    "source": "Tidal energy systems exploit the movement of seawater associated with the gravitational interaction of the Earth, Moon and Sun. Unlike many weather-dependent energy sources, the timing of tides can be predicted well in advance. However, the amount of electricity generated by a particular installation still depends on local geography and the type of equipment used. A predictable tide does not imply a constant supply of power throughout the day.\n\nOne approach uses turbines placed in channels where tidal currents are strong. Moving water turns the blades, which drive a generator. The power available from a current increases rapidly as its speed rises, making the selection of suitable locations especially important. A different approach uses a barrier to maintain a difference in water level between two areas. Water passing through turbines in the barrier can generate electricity while that difference is sufficiently large.\n\nBoth approaches require attention to the marine environment. Turbines may interact with marine organisms, while barriers can alter the movement of sediment and the areas exposed at low tide. The importance of these effects varies between sites. Engineers and environmental researchers therefore use measurements of currents and ecological conditions before deciding where and how a system should operate. Predictability is a valuable feature of tidal energy, but it is only one part of evaluating a proposed installation.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why is location especially important for turbines driven by tidal currents?",
        "answer": "The available power increases rapidly with the speed of the current.",
        "distractors": [
          "The timing of the Moon's motion changes from channel to channel.",
          "The blades can operate only where sediment is completely absent.",
          "The generators require a difference in air temperature between two areas."
        ],
        "why": "The second paragraph directly connects current speed with available power and the choice of location."
      },
      {
        "kind": "vocab",
        "ask": "The word \"exploit\" in the passage is closest in meaning to:",
        "answer": "Make use of.",
        "distractors": [
          "Measure precisely.",
          "Protect against.",
          "Move away from."
        ],
        "why": "Tidal systems make use of moving seawater to generate electricity."
      },
      {
        "kind": "inference",
        "ask": "Why might an electricity network need other energy sources alongside tidal energy?",
        "answer": "Tidal power output varies over the course of the tidal cycle.",
        "distractors": [
          "The timing of tides cannot be predicted until a storm occurs.",
          "Marine turbines can generate electricity only once a year.",
          "Tidal systems produce electricity only when the water level stays unchanged."
        ],
        "why": "The opening paragraph distinguishes predictable timing from continuous, constant power generation."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention sediment movement and areas exposed at low tide?",
        "answer": "To give examples of possible environmental changes caused by tidal barriers.",
        "distractors": [
          "To identify the two main causes of gravitational tides.",
          "To explain why tidal currents are stronger in open oceans than in channels.",
          "To describe how marine organisms generate electrical power."
        ],
        "why": "These examples illustrate how barriers may affect processes beyond electricity production."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Tidal energy offers predictable opportunities for generation, but technology, location and environmental effects matter.",
        "distractors": [
          "Predicting tide times is sufficient to determine the best location for a tidal power system.",
          "Tidal barriers and current turbines operate through exactly the same mechanism.",
          "Marine energy installations are useful primarily for controlling sediment movement."
        ],
        "why": "The passage connects predictable tidal movement with two generation methods and their site-specific constraints."
      }
    ]
  },
  "Plant dormancy": {
    "source": "Many plants survive periods of unfavourable conditions by entering a state of reduced growth known as dormancy. A dormant seed or bud may remain alive without developing immediately, even when some requirements for growth appear to be met. This delay can be useful because a brief period of warm weather or rainfall does not always signal the arrival of a suitable growing season. The ability to respond to longer patterns can reduce the risk of damage to new growth.\n\nIn some temperate plants, buds must experience an extended period of cold before they can grow readily in warmer conditions. Exposure to cold gradually changes internal processes that regulate development. Once this requirement is met, temperature may become a major influence on the timing of growth. Other plants respond to different combinations of signals, including light or moisture. These requirements vary among species and even among populations.\n\nResearchers investigate dormancy by exposing seeds or buds to controlled sequences of environmental conditions. If a group exposed to cold develops earlier in warmth than a group that did not receive cold exposure, the difference provides evidence about the role of chilling. However, experiments must account for other factors, such as the initial condition of the plants. Understanding dormancy helps growers plan cultivation and researchers predict how plants may respond to changing seasons.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What may occur after a temperate plant bud has received sufficient cold exposure?",
        "answer": "Warm temperatures can strongly influence the timing of its growth.",
        "distractors": [
          "The bud becomes unable to respond to temperature.",
          "The plant necessarily loses its ability to survive dry conditions.",
          "Light and moisture requirements disappear in every species."
        ],
        "why": "The second paragraph states that temperature may become a major influence after the cold requirement is satisfied."
      },
      {
        "kind": "vocab",
        "ask": "The word \"unfavourable\" in the passage is closest in meaning to:",
        "answer": "Unsuitable.",
        "distractors": [
          "Unexpected.",
          "Unchanging.",
          "Unmeasured."
        ],
        "why": "Dormancy helps plants survive conditions unsuitable for active growth, such as periods when new growth could be damaged."
      },
      {
        "kind": "inference",
        "ask": "Why could a short warm period in winter be risky for a plant without appropriate dormancy regulation?",
        "answer": "New growth might develop before conditions are suitable for its survival.",
        "distractors": [
          "It would necessarily prevent the plant from receiving light later in the year.",
          "It would remove the differences in requirements among plant populations.",
          "It could cause all seeds in the soil to become permanently dormant."
        ],
        "why": "The opening paragraph explains that brief favourable signals can occur before a genuinely suitable growing season."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author describe groups receiving different cold treatments?",
        "answer": "To illustrate an experimental method for investigating the role of chilling.",
        "distractors": [
          "To demonstrate that cold exposure produces identical results in all plants.",
          "To explain how researchers measure the moisture content of seeds.",
          "To recommend a single cultivation schedule for every temperate species."
        ],
        "why": "The comparison of two groups isolates cold exposure as a potential explanation for differences in subsequent growth."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Dormancy regulates the timing of plant development in response to environmental signals and can be studied experimentally.",
        "distractors": [
          "Plant growth is determined by warm temperature regardless of earlier conditions.",
          "All dormant plants require exactly the same amount of cold before developing.",
          "Controlled experiments can replace observation of seasonal plant behaviour entirely."
        ],
        "why": "The passage explains the protective role of dormancy, variation in environmental requirements and methods for investigating it."
      }
    ]
  },
  "Demand forecasting": {
    "source": "Organisations use demand forecasts to estimate how much customers will require in the future. A shop, for example, must decide how many items to order before it knows how many will be sold. Ordering too little can result in missed sales, while ordering too much may lead to storage expenses or waste. Forecasting aims to improve this decision rather than to eliminate uncertainty altogether.\n\nA simple method estimates future demand using an average of recent sales. This may work reasonably well when demand is stable. However, sales data can also contain patterns that such an average does not capture. A shop selling school supplies might experience a regular increase near the beginning of the academic year. A method that accounts for seasonality can distinguish this recurring change from a longer-term upward or downward trend.\n\nForecasts need to be evaluated using observations that were not available when the forecasts were produced. A model fitted closely to past sales may perform poorly on new data if it has learned accidental fluctuations rather than useful patterns. Furthermore, the cost of errors can differ depending on the product. For perishable goods, excess stock may be particularly expensive; for essential supplies, a shortage may be more serious. A useful forecast is therefore judged in relation to both predictive accuracy and the decision it supports.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why should a forecast be evaluated using observations unavailable when it was produced?",
        "answer": "To assess how well it predicts new data rather than merely fits past data.",
        "distractors": [
          "To ensure that historical seasonal patterns are excluded from the model.",
          "To calculate the average without considering recent sales.",
          "To determine which products were cheapest to manufacture."
        ],
        "why": "The last paragraph contrasts fitting past data with performance on observations not used to produce the forecast."
      },
      {
        "kind": "vocab",
        "ask": "The word \"recurring\" in the passage is closest in meaning to:",
        "answer": "Happening repeatedly.",
        "distractors": [
          "Increasing without interruption.",
          "Difficult to observe.",
          "Occurring unexpectedly."
        ],
        "why": "The school supplies example describes an increase that happens regularly near the start of the academic year."
      },
      {
        "kind": "inference",
        "ask": "Why might a business tolerate extra stock of essential supplies more readily than extra stock of perishable goods?",
        "answer": "The consequences of shortages may outweigh the costs of keeping extra essential stock.",
        "distractors": [
          "Essential supplies are always easier to forecast than perishable goods.",
          "Seasonal demand patterns are absent for essential supplies.",
          "Perishable goods never have storage expenses."
        ],
        "why": "The final paragraph contrasts costly excess perishable stock with potentially serious shortages of essential supplies."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention a shop selling school supplies?",
        "answer": "To illustrate a predictable seasonal pattern that a simple average may not capture.",
        "distractors": [
          "To show that school supplies have no long-term demand trend.",
          "To explain how shops calculate the cost of storing unsold goods.",
          "To argue that forecasts are needed only at the beginning of an academic year."
        ],
        "why": "The example makes the distinction between recurring seasonal changes and long-term trends concrete."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Effective demand forecasting considers patterns in sales, predictive performance and the consequences of errors.",
        "distractors": [
          "The most reliable forecast is the one that matches historical sales most closely.",
          "Averages of recent sales are sufficient whenever storage is inexpensive.",
          "Businesses should choose forecasting methods solely according to the number of items they sell."
        ],
        "why": "The three paragraphs connect forecasting with ordering decisions, seasonal patterns and evaluation based on real consequences."
      }
    ]
  },
  "Bird song learning": {
    "source": "The songs of many bird species develop through a combination of inherited capacities and experience. A young bird may be predisposed to attend to particular sounds, but the detailed structure of its adult song can depend on the individuals it hears. In some species, learning is concentrated in an early period of life, whereas others continue to modify their songs as adults. Consequently, findings from one species cannot automatically be applied to all birds.\n\nResearchers investigating song development sometimes compare recordings of young birds exposed to different models. A bird that hears an adult of its own species may later produce a similar sequence of sounds. Yet memorising a model is not the same as producing it accurately. During practice, the young bird can compare sounds it produces with a stored representation. Studies of birds with impaired hearing help researchers investigate the role of this auditory feedback.\n\nLearning helps explain regional differences in song. Populations of the same species living in separate areas may use distinctive patterns, sometimes described as dialects. If young birds preferentially learn from nearby adults, a pattern can persist across generations without requiring genetic differences. However, the local environment and the movement of individuals between populations can also influence these patterns. Bird song thus provides a way to study how biological capacities interact with social experience.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What function may auditory feedback serve during song practice?",
        "answer": "It allows a young bird to compare its own sounds with a remembered model.",
        "distractors": [
          "It determines whether neighbouring populations have identical genes.",
          "It makes exposure to adult songs unnecessary during development.",
          "It causes all birds to learn songs only in early life."
        ],
        "why": "The second paragraph distinguishes memorising from producing a song and describes comparison during practice."
      },
      {
        "kind": "vocab",
        "ask": "The word \"predisposed\" in the passage is closest in meaning to:",
        "answer": "Naturally inclined.",
        "distractors": [
          "Deliberately trained.",
          "Physically prevented.",
          "Recently introduced."
        ],
        "why": "The first paragraph describes an inherited tendency to attend to certain sounds before experience shapes the song."
      },
      {
        "kind": "inference",
        "ask": "What could allow a local song pattern to persist without genetic differences between populations?",
        "answer": "Young birds copying songs from adults in their local area.",
        "distractors": [
          "All birds hearing exactly the same song regardless of location.",
          "Adults becoming incapable of producing any learned sounds.",
          "Young birds inheriting the exact sequence of notes from their parents."
        ],
        "why": "The final paragraph explains how local social transmission can maintain a dialect over generations."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author contrast species that learn early with species that continue learning as adults?",
        "answer": "To show why the timing of song learning cannot be generalised across all birds.",
        "distractors": [
          "To establish that adult learning produces more complex songs.",
          "To demonstrate that inherited capacities play no part in song learning.",
          "To explain why dialects appear only in birds that learn as adults."
        ],
        "why": "The comparison introduces variation among species and limits the scope of general conclusions."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Bird song development reflects inherited capacities, experience and feedback, which can also produce local traditions.",
        "distractors": [
          "The detailed songs of birds are inherited in the same form throughout a species.",
          "Regional differences in song can be explained entirely by environmental noise.",
          "Birds learn songs by memorising adult models without practising their own sounds."
        ],
        "why": "The three paragraphs explain learning capacities, practice and the social transmission of song patterns."
      }
    ]
  },
  "Recycling materials": {
    "source": "Recycling begins with the collection of materials that can be used again, but collection alone does not ensure that a useful product will result. Different substances require different processing conditions. Mixing materials that are incompatible can reduce the quality of the recovered product, so sorting is an essential stage. The degree of separation needed depends partly on how the recovered material will be used.\n\nConsider plastic packaging. Several types of plastic may look similar even though they have different melting properties and chemical structures. When an unsuitable plastic enters a batch intended for a particular recycling process, the resulting material may have irregular properties. Sorting systems therefore use information about appearance, markings or responses to light. Additional cleaning may be necessary to remove residues such as food or adhesives. Each operation requires resources and introduces practical limits to what can be recovered economically.\n\nMaterial quality affects the number of possible recycling cycles. Paper fibres, for instance, can become shorter during repeated processing, reducing their suitability for certain products. Manufacturers may mix recovered fibres with new ones or use them for products with different strength requirements. Recycling decisions consequently involve both the supply of discarded material and the demand for particular grades of recovered material. Designing products with fewer incompatible components can make the later separation and recovery stages more effective.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why may similar-looking plastic packages require separate processing?",
        "answer": "Their melting properties and chemical structures can differ.",
        "distractors": [
          "Their labels always indicate the same processing requirements.",
          "Their appearance determines the strength of the final paper product.",
          "They absorb identical amounts of light during sorting."
        ],
        "why": "The second paragraph explains why appearance alone may hide differences relevant to plastic processing."
      },
      {
        "kind": "vocab",
        "ask": "The word \"residues\" in the passage is closest in meaning to:",
        "answer": "Substances left behind.",
        "distractors": [
          "Materials newly produced.",
          "Instructions for processing.",
          "Measurements of quality."
        ],
        "why": "Food and adhesives are examples of substances remaining on packaging that may need removal."
      },
      {
        "kind": "inference",
        "ask": "Why might a manufacturer add new paper fibres to recovered ones?",
        "answer": "To help achieve strength requirements that shortened recovered fibres may not meet alone.",
        "distractors": [
          "To ensure that recovered fibres can no longer be separated from plastics.",
          "To remove the need for any sorting before paper recycling.",
          "To make the recycled paper fibres shorter in every production cycle."
        ],
        "why": "The final paragraph links shortened fibres with reduced suitability for some products and describes mixing with new fibres."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author discuss paper fibres after describing plastic packaging?",
        "answer": "To introduce a different limitation: material properties can change through repeated recycling.",
        "distractors": [
          "To argue that plastic sorting methods should be used for every paper product.",
          "To explain why paper and plastic must be processed at the same temperature.",
          "To show that recovered paper is always less economical than recovered plastic."
        ],
        "why": "The paper example adds a limitation arising from repeated processing rather than initial mixing of incompatible materials."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Successful recycling depends on sorting, processing, material quality and designing products for recovery.",
        "distractors": [
          "Collecting discarded material is sufficient to ensure that it can be recycled into any product.",
          "Sorting should focus primarily on the visible colour of discarded objects.",
          "Recycling becomes effective only when recovered materials replace all new materials."
        ],
        "why": "The passage connects the stages of recycling with constraints on quality and the potential contribution of product design."
      }
    ]
  },
  "Mountain climates": {
    "source": "Climatic conditions can change over short horizontal distances in mountainous regions. As air rises over a mountain, it usually expands because atmospheric pressure decreases with altitude. Expansion tends to cool the air, and sufficient cooling can cause water vapour to condense. This process helps explain why slopes facing moist incoming winds often receive considerable precipitation. The amount, however, depends on the moisture available and the direction of air movement.\n\nOn the opposite side of a mountain range, descending air tends to become warmer as it is compressed. If much of its moisture was lost on the windward slope, the descending air may create comparatively dry conditions. This contrast is called a rain shadow. The pattern does not imply that one side of every mountain is always wet and the other always dry, because wind direction and weather systems change over time.\n\nLocal conditions add variation. Slopes receiving direct sunlight may become warmer than shaded slopes at the same altitude. Cold air can also accumulate in sheltered valleys at night, sometimes making valley floors colder than nearby slopes. A weather station at one elevation therefore may not represent the conditions experienced across an entire mountainside. Researchers studying vegetation or water supplies need observations that account for elevation, exposure and local topography rather than relying on altitude alone.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why can a sheltered valley floor be colder than nearby slopes at night?",
        "answer": "Cold air can accumulate in the valley.",
        "distractors": [
          "Atmospheric pressure always decreases toward the valley floor.",
          "The valley necessarily receives more direct sunlight than the slopes.",
          "Air expands as it descends into the valley."
        ],
        "why": "The final paragraph specifically identifies the accumulation of cold air in sheltered valleys."
      },
      {
        "kind": "vocab",
        "ask": "The word \"comparatively\" in the passage is closest in meaning to:",
        "answer": "Relatively.",
        "distractors": [
          "Permanently.",
          "Unexpectedly.",
          "Uniformly."
        ],
        "why": "The descending air may produce conditions that are dry relative to the wetter windward slope."
      },
      {
        "kind": "inference",
        "ask": "Why might two weather stations at the same altitude report different temperatures?",
        "answer": "Their slopes may receive different amounts of direct sunlight.",
        "distractors": [
          "Atmospheric pressure determines temperature without any influence from surroundings.",
          "Stations at the same altitude must experience identical local weather.",
          "The amount of solar radiation is unrelated to slope exposure."
        ],
        "why": "The passage explains that differences in exposure to direct sunlight can affect temperature even at the same altitude."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author qualify the explanation of rain shadows by mentioning changing winds?",
        "answer": "To clarify that the contrast between slopes is not constant under all weather conditions.",
        "distractors": [
          "To suggest that the rain shadow process occurs only in valleys.",
          "To reject the influence of moisture loss on the windward slope.",
          "To explain why atmospheric pressure does not change with altitude."
        ],
        "why": "The qualification prevents readers from treating a common mountain climate pattern as an absolute rule."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Mountain climates reflect the movement of air, moisture and local terrain, so altitude alone cannot explain their variation.",
        "distractors": [
          "Precipitation in mountains is determined entirely by the height of the highest peak.",
          "Mountain valleys are always warmer than slopes because they are at lower elevations.",
          "Rain shadows are produced mainly by variations in the amount of sunlight reaching slopes."
        ],
        "why": "The passage discusses rising and descending air as well as local exposure and valley conditions."
      }
    ]
  },
  "Textile weaving": {
    "source": "Woven cloth is formed by interlacing two sets of threads. The warp threads extend along the length of the fabric and are held under tension on a loom. The weft passes across the warp, creating a structure that can remain together without an adhesive. Changing the order in which the threads cross affects both the surface appearance and the mechanical behaviour of the fabric.\n\nIn a plain weave, each weft thread passes alternately over and under successive warp threads. This arrangement produces frequent points of intersection, which help restrict the movement of threads. A twill weave follows a different crossing pattern that creates diagonal lines. The fewer intersections in some twill structures can allow the threads to move more easily, but the overall properties still depend on the yarn and its density. Two fabrics made with the same weave can therefore behave differently.\n\nArchaeologists studying preserved textiles can identify crossing patterns by examining small areas under magnification. This information may reveal how a fabric was produced, even when its original colour or complete shape has been lost. Nevertheless, identifying a weaving pattern does not necessarily reveal the fabric's intended use. Additional evidence may include signs of wear or the location where the cloth was found. Structure is only one part of a broader interpretation.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What is a feature of plain weave described in the passage?",
        "answer": "Frequent intersections restrict movement between individual threads.",
        "distractors": [
          "The weft runs along the length without crossing the warp.",
          "Diagonal lines are created by every change in yarn density.",
          "The threads must be held together by an adhesive."
        ],
        "why": "The second paragraph describes alternating crossings and their effect on the movement of threads."
      },
      {
        "kind": "vocab",
        "ask": "The word \"successive\" in the passage is closest in meaning to:",
        "answer": "Following one another.",
        "distractors": [
          "Equally coloured.",
          "Widely separated.",
          "Recently repaired."
        ],
        "why": "A weft thread alternates over and under consecutive warp threads, which follow one another across the fabric."
      },
      {
        "kind": "inference",
        "ask": "Why might two fabrics with the same crossing pattern have different flexibility?",
        "answer": "Their yarn characteristics or thread densities may differ.",
        "distractors": [
          "The crossing pattern always determines the entire fabric's properties.",
          "The loom changes every warp thread into a weft thread.",
          "Their original colours must be completely different."
        ],
        "why": "The second paragraph states that yarn and density also affect mechanical behaviour, so the weave alone is insufficient."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention signs of wear and the location of an archaeological find?",
        "answer": "To identify additional evidence that may help determine how a textile was used.",
        "distractors": [
          "To show why magnification cannot reveal any weaving patterns.",
          "To explain how the diagonal lines of twill are created.",
          "To demonstrate that all preserved textiles were made for the same purpose."
        ],
        "why": "The final paragraph presents these clues as complements to the structural evidence of thread crossings."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Weaving patterns influence fabric properties and provide evidence about production, but other information is needed for full interpretation.",
        "distractors": [
          "The two main sets of threads in cloth have identical functions during weaving.",
          "The intended use of an ancient textile can always be determined from its crossing pattern.",
          "Fabric flexibility depends entirely on the number of threads crossing the loom."
        ],
        "why": "The passage describes weaving structure, the factors affecting fabric behaviour and the limits of archaeological interpretation."
      }
    ]
  },
  "Erosion and soil": {
    "source": "Soil erosion occurs when particles are detached and transported by water, wind. Human activities can accelerate this natural process. Removing vegetation, for example, exposes the soil to the impact of falling rain and may reduce the ability of roots to hold particles together. The resulting loss of surface soil can be particularly important because this layer often contains organic matter and nutrients.\n\nWater erosion depends partly on the way rainfall moves across the ground. If water enters the soil readily, less may remain on the surface to carry particles away. Compacted soil, by contrast, often has fewer large connected spaces through which water can enter. On a slope, runoff can gather into small channels that carry more sediment than widely dispersed flow. The length and steepness of the slope therefore influence erosion alongside rainfall intensity and soil properties.\n\nLand managers use methods to interrupt these processes. Leaving plant residues on the surface can reduce raindrop impact. Planting strips of vegetation across a slope can slow runoff and trap some sediment before it leaves a field. Neither method is equally effective in every setting. A practice that works on a gently sloping field may be insufficient on a steep slope exposed to intense rainfall. Effective erosion control requires understanding which processes dominate at a particular site and selecting measures accordingly.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How can compacted soil contribute to water erosion?",
        "answer": "It can reduce water infiltration, leaving more water to flow across the surface.",
        "distractors": [
          "It increases the organic matter in every layer of the soil.",
          "It prevents runoff from collecting into small channels.",
          "It makes rainfall less intense on steep slopes."
        ],
        "why": "The second paragraph explains that compaction reduces spaces for infiltration, potentially increasing surface runoff."
      },
      {
        "kind": "vocab",
        "ask": "The word \"dispersed\" in the passage is closest in meaning to:",
        "answer": "Spread out.",
        "distractors": [
          "Heavily contaminated.",
          "Rapidly absorbed.",
          "Repeatedly measured."
        ],
        "why": "The text contrasts widely spread flow with runoff gathered into concentrated channels."
      },
      {
        "kind": "inference",
        "ask": "Why might removing vegetation be especially damaging on a steep field during heavy rain?",
        "answer": "It removes protection from raindrop impact and root support where runoff may already be strong.",
        "distractors": [
          "It causes the field to become flatter and rainfall to last longer.",
          "It prevents all water from flowing downslope through small channels.",
          "It increases the soil's nutrient content so that more particles become available."
        ],
        "why": "The opening and second paragraphs link exposed soil and reduced root support with the effects of slope and rainfall."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author contrast a gently sloping field with a steep field?",
        "answer": "To illustrate why the effectiveness of an erosion-control practice depends on local conditions.",
        "distractors": [
          "To show that erosion occurs only on steep land.",
          "To identify which soil nutrients are removed first by rainfall.",
          "To demonstrate that vegetation strips increase runoff on all slopes."
        ],
        "why": "The comparison clarifies that a successful measure in one setting may be inadequate in a more demanding setting."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Soil erosion depends on interacting physical conditions and land use, and control measures should address the processes at each site.",
        "distractors": [
          "Water erosion can be eliminated completely by leaving plant residues on any field.",
          "The most important effect of erosion is that it makes soils more compact.",
          "All land managers should use the same vegetation pattern regardless of terrain."
        ],
        "why": "The passage explains how particles detach and move and why site-specific measures are necessary."
      }
    ]
  },
  "Museum object provenance": {
    "source": "A museum object's provenance is its documented history of ownership and movement. For some objects, records extend throughout their existence. For others, surviving documents describe only a few stages of that history. Establishing provenance matters because an object can carry information about past societies, collecting practices and the circumstances under which it changed hands. Its history may also raise legal or ethical questions about ownership.\n\nResearchers use evidence from several sources. An old photograph might show an object in a particular collection, while an inventory might record when it was acquired. Marks on the object can sometimes link it to a maker or earlier owner. Such evidence has limitations: a description in an inventory may be too general to distinguish between similar objects, and a photograph may not have a reliable date. Independent sources that point to the same conclusion can strengthen an interpretation.\n\nGaps in provenance should be clearly distinguished from documented facts. A museum may know that an object was sold in one year but have no information about the decades before that sale. Publishing what is known, together with the limits of the available evidence, allows other researchers and communities to contribute information. A provenance record is thus not necessarily a finished account. It can change as new evidence becomes available and earlier interpretations are reconsidered.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What limitation of an old inventory is mentioned?",
        "answer": "Its descriptions may not distinguish between similar objects.",
        "distractors": [
          "Its entries always lack the dates of acquisition.",
          "It cannot provide information about ownership under any circumstances.",
          "It records only objects currently held by a museum."
        ],
        "why": "The second paragraph explicitly notes that a description may be too general to identify a specific object."
      },
      {
        "kind": "vocab",
        "ask": "The word \"strengthen\" in the passage is closest in meaning to:",
        "answer": "Make more convincing.",
        "distractors": [
          "Make more complicated.",
          "Make less specific.",
          "Make publicly available."
        ],
        "why": "Agreement between independent sources can make an interpretation better supported by evidence."
      },
      {
        "kind": "inference",
        "ask": "Why might a museum publish gaps in an object's ownership history?",
        "answer": "Other people may possess evidence that helps fill those gaps.",
        "distractors": [
          "Publishing gaps proves that the object never had an earlier owner.",
          "An incomplete record cannot be revised once made public.",
          "Researchers need gaps in records to avoid comparing evidence from different sources."
        ],
        "why": "The final paragraph states that publishing the limits of knowledge enables researchers and communities to contribute information."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention a known sale with uncertain preceding decades?",
        "answer": "To illustrate the distinction between an established event and missing historical evidence.",
        "distractors": [
          "To show that sales records are less useful than marks left by a maker.",
          "To explain why a sale date establishes the exact age of an object.",
          "To argue that museums should never exhibit objects sold in the past."
        ],
        "why": "The example contrasts the documented sale with an interval about which reliable information is lacking."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Provenance research reconstructs object histories from multiple sources while acknowledging uncertainty and allowing revision.",
        "distractors": [
          "A museum can establish an object's full ownership history from a single dated photograph.",
          "Provenance records are valuable only when they cover every year since an object was created.",
          "The main aim of provenance research is to establish the manufacturing method of an object."
        ],
        "why": "The passage describes the significance of provenance, the strengths and limits of evidence, and the need for transparent ongoing research."
      }
    ]
  },
  "Urban heat islands": {
    "source": "Cities often experience higher temperatures than nearby rural areas, a pattern known as the urban heat island effect. Buildings and paved surfaces absorb energy from sunlight and can release some of that energy after sunset. Vegetated surfaces, in contrast, can transfer energy to the atmosphere through the evaporation of water. The replacement of vegetation with built surfaces changes the balance between these processes.\n\nThe intensity of an urban heat island varies across a city. A street bordered by tall buildings may receive little direct sunlight during part of the day, yet those buildings can also restrict the movement of air and the loss of heat at night. Industrial equipment, vehicles and air conditioning systems release additional heat. The effect therefore depends on more than the amount of pavement in a neighbourhood. Weather conditions also matter, since strong winds can reduce local temperature differences.\n\nCity planners can address heat through several complementary measures. Trees provide shade and, when water is available, support evaporative cooling. Light coloured roofs can reflect more solar energy than dark ones. However, the effectiveness of each measure depends on local conditions and its placement. Researchers use temperature measurements at different times and locations to identify where cooling is most needed. Such observations help planners avoid treating the city as a single uniformly warm surface.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How can light coloured roofs help reduce urban heating?",
        "answer": "They can reflect more incoming solar energy.",
        "distractors": [
          "They increase the release of heat by vehicles.",
          "They restrict the movement of air between buildings.",
          "They prevent trees from transferring water to the atmosphere."
        ],
        "why": "The final paragraph identifies increased reflection of solar energy as a benefit of light coloured roofs."
      },
      {
        "kind": "vocab",
        "ask": "The word \"restrict\" in the passage is closest in meaning to:",
        "answer": "Limit.",
        "distractors": [
          "Direct.",
          "Measure.",
          "Restore."
        ],
        "why": "Tall buildings may limit air movement and heat loss, reducing the ability of a street to cool."
      },
      {
        "kind": "inference",
        "ask": "Why could a street that is shaded during the day still remain warm at night?",
        "answer": "Its buildings may hinder ventilation and the release of heat.",
        "distractors": [
          "Shaded surfaces always absorb more solar energy than exposed ones.",
          "Air conditioning systems stop releasing heat after sunset.",
          "The absence of sunlight at night eliminates differences in heat loss."
        ],
        "why": "The second paragraph explains that buildings can provide shade while also limiting nighttime cooling."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention strong winds?",
        "answer": "To illustrate that weather can influence temperature differences within urban areas.",
        "distractors": [
          "To explain why urban trees need more water than rural trees.",
          "To identify the primary source of heat released by industrial equipment.",
          "To demonstrate that winds are stronger in cities than in rural areas."
        ],
        "why": "The example shows that the heat island effect varies with weather as well as the built environment."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Urban heating results from several interacting processes, and effective cooling requires attention to local conditions.",
        "distractors": [
          "The most effective way to cool any city is to replace all dark roofs.",
          "Urban heat islands occur only after sunset because paved surfaces release stored energy.",
          "Temperature variation within cities can be predicted solely from the amount of vegetation."
        ],
        "why": "The passage explains the energy balance, neighbourhood variation and the need for locally appropriate cooling measures."
      }
    ]
  },
  "Information compression": {
    "source": "Digital compression reduces the amount of data required to represent information. A simple example is a sequence containing many repeated symbols. Instead of storing each occurrence separately, a system can record the symbol and the number of times it appears consecutively. A reader using the same rules can reconstruct the original sequence. Such methods are called lossless because the information can be recovered exactly.\n\nNot every sequence is equally suitable for a particular compression method. Replacing a long run of identical symbols with a short description can save space, but applying the same technique to a sequence with few repetitions may produce little benefit. More elaborate methods use patterns in the frequency and arrangement of symbols. The compressed representation must include any information needed to decode it, which introduces some overhead.\n\nLossy compression takes a different approach by allowing some original information to be discarded. For a photograph, for example, small variations in colour may be represented less precisely to reduce file size. The reconstructed image is not identical to the original, even if the difference is difficult to notice. Whether this is acceptable depends on the purpose of the data. A casual photograph and a scientific image used for precise measurements may have different requirements. Compression therefore involves matching a representation method to both data characteristics and intended use.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why may a compression technique based on repeated symbols save little space for some sequences?",
        "answer": "Those sequences may contain few consecutive repetitions.",
        "distractors": [
          "The technique removes all information needed for reconstruction.",
          "Their symbols cannot be represented digitally.",
          "The number of repetitions is always greater than the original sequence length."
        ],
        "why": "The second paragraph explains that the method's benefit depends on the presence of long repeated runs."
      },
      {
        "kind": "vocab",
        "ask": "The word \"discarded\" in the passage is closest in meaning to:",
        "answer": "Removed.",
        "distractors": [
          "Duplicated.",
          "Rearranged.",
          "Restored."
        ],
        "why": "Lossy compression allows some of the original information to be removed instead of retained exactly."
      },
      {
        "kind": "inference",
        "ask": "Why might lossless compression be preferred for a scientific image used in precise measurement?",
        "answer": "Small changes introduced by lossy compression could affect measurements.",
        "distractors": [
          "Lossless methods always create smaller files than lossy methods.",
          "Scientific images contain only repeated sequences of identical symbols.",
          "Photographs used casually never contain information worth preserving."
        ],
        "why": "The final paragraph contrasts visually acceptable differences with the precision requirements of scientific measurements."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author begin with a sequence of repeated symbols?",
        "answer": "To illustrate how a shorter representation can preserve enough information for exact reconstruction.",
        "distractors": [
          "To establish that all digital data contain long runs of identical symbols.",
          "To explain why small colour differences must be discarded during compression.",
          "To demonstrate that compressed information cannot be read by another system."
        ],
        "why": "The example provides a simple model of reversible compression before more complex methods are discussed."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Appropriate compression depends on patterns in the data and whether exact reconstruction is required.",
        "distractors": [
          "Lossless compression is useful only for storing sequences of repeated symbols.",
          "Lossy compression is appropriate whenever the resulting image looks unchanged.",
          "The main goal of compression is to remove information needed to decode a file."
        ],
        "why": "The passage contrasts reversible and lossy methods and explains how data and intended use guide their selection."
      }
    ]
  },
  "Flowering timing": {
    "source": "The timing of flowering can strongly influence a plant's reproductive success. A flower must develop when conditions allow it to survive and, for species that rely on animals for pollination, when suitable pollinators may be active. Plants use environmental signals to coordinate this stage of development. Temperature is one such signal, but many species also respond to the changing duration of daylight.\n\nDay length provides information about the season that is less affected by short periods of unusual weather than temperature. Some species tend to initiate flowering when days become sufficiently long, while others respond to shorter days. Researchers can investigate these responses by growing plants under different schedules of light and darkness while maintaining similar temperatures. If the timing of flowering differs consistently between treatments, the results support a role for the light schedule.\n\nThe importance of various signals can change among species and environments. A plant that depends mainly on temperature may flower earlier during an unusually warm spring, while another that responds strongly to day length may show a smaller shift. Such differences can affect interactions among plants and other organisms. For example, an insect pollinator and a flowering plant may not respond to changing temperatures at the same rate. Studying these responses helps researchers assess how ecological relationships may change as seasonal conditions shift.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What advantage does day length have as a seasonal signal compared with temperature?",
        "answer": "It is less affected by brief periods of unusual weather.",
        "distractors": [
          "It varies more rapidly during a warm afternoon.",
          "It measures how many pollinators are present near a plant.",
          "It is identical throughout the year at all locations."
        ],
        "why": "The second paragraph explains that day length provides relatively stable information about the season despite short weather variations."
      },
      {
        "kind": "vocab",
        "ask": "The word \"initiate\" in the passage is closest in meaning to:",
        "answer": "Begin.",
        "distractors": [
          "Prevent.",
          "Measure.",
          "Maintain."
        ],
        "why": "The sentence describes conditions that cause plants to begin flowering, rather than keep existing flowers open."
      },
      {
        "kind": "inference",
        "ask": "Why might an unusually warm spring affect pollination even if the same plant and insect species remain present?",
        "answer": "Their responses to seasonal signals may shift at different rates, changing the overlap of their activity.",
        "distractors": [
          "The warmth necessarily causes both organisms to follow identical schedules.",
          "Pollinators determine the astronomical length of the day.",
          "Flowering plants become independent of all pollinators whenever temperature rises."
        ],
        "why": "The final paragraph describes the possibility of mismatched responses by flowering plants and insects."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author describe growing plants at similar temperatures under different light schedules?",
        "answer": "To illustrate how experiments can investigate light duration separately from temperature.",
        "distractors": [
          "To show that temperature never influences flowering.",
          "To explain how scientists identify the most active pollinators.",
          "To recommend a fixed lighting schedule for growing every species."
        ],
        "why": "Keeping temperatures similar while changing the light schedule helps isolate the influence of light on flowering."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Flowering depends on environmental signals that vary in importance and can affect seasonal ecological interactions.",
        "distractors": [
          "Day length is the dominant flowering signal for every plant species.",
          "Unusually warm springs affect pollinators but not flowering plants.",
          "Laboratory lighting is necessary for plants to reproduce successfully."
        ],
        "why": "The passage explains flowering signals, methods for studying them and the consequences of different responses."
      }
    ]
  },
  "Building foundations": {
    "source": "A building foundation transfers the weight of a structure to the ground. The design must account for both the capacity of the ground to carry loads and the amount it may deform under them. Even if the soil does not fail, movement can damage the building. Unequal settlement is especially problematic because different parts of a structure may move by different amounts, producing stresses in walls or other elements.\n\nShallow foundations spread loads over an area close to the ground surface. They can be suitable when the upper soil layers have adequate strength and acceptable deformation characteristics. If these layers are weak or highly compressible, engineers may consider deep foundations. Piles, for example, extend into the ground and transfer loads through resistance along their sides, at their ends, or through a combination of both mechanisms. The appropriate design depends on the soil profile and the loads involved.\n\nEngineers investigate ground conditions before selecting a foundation. Information from boreholes and tests helps them identify differences in soil type and estimate mechanical properties. Groundwater conditions and the possible effects of nearby construction may also influence the design. Investigations cannot remove every uncertainty, so engineers use suitable design margins and may monitor movement during construction. Foundation design thus combines knowledge of a proposed structure with evidence about the ground that will support it.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why is unequal settlement particularly concerning for a building?",
        "answer": "Different parts of the structure may move by different amounts, creating stresses.",
        "distractors": [
          "It makes the total weight of the building disappear.",
          "It guarantees that all soil layers deform uniformly.",
          "It affects only the depth of boreholes used for investigation."
        ],
        "why": "The first paragraph describes how differences in movement can generate stresses and damage structural elements."
      },
      {
        "kind": "vocab",
        "ask": "The word \"compressible\" in the passage is closest in meaning to:",
        "answer": "Able to decrease in volume under pressure.",
        "distractors": [
          "Able to carry water without resistance.",
          "Resistant to every form of deformation.",
          "Difficult to identify by testing."
        ],
        "why": "Compressible soil deforms under load, making it potentially unsuitable for some shallow foundations."
      },
      {
        "kind": "inference",
        "ask": "Why might two buildings with similar weights require different foundation designs?",
        "answer": "The soil profiles and deformation characteristics at their sites may differ.",
        "distractors": [
          "Buildings of similar weight necessarily require piles of equal length.",
          "The load of a structure is unrelated to the properties of the ground.",
          "Groundwater conditions are identical at all construction sites."
        ],
        "why": "The second and third paragraphs explain that soil conditions as well as structural loads determine the design."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention resistance along the sides and at the ends of piles?",
        "answer": "To explain alternative mechanisms through which deep foundations transfer loads.",
        "distractors": [
          "To describe how boreholes are filled after testing.",
          "To show that shallow foundations are not affected by soil properties.",
          "To identify the most common causes of unequal building weight."
        ],
        "why": "The example explains how piles transfer forces to the surrounding or underlying ground."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Foundation design requires understanding loads, soil strength and deformation, supported by site investigation and appropriate precautions.",
        "distractors": [
          "Deep foundations are necessary whenever a building has more than one storey.",
          "Ground investigations are useful only for locating groundwater.",
          "A foundation is successful whenever the ground avoids complete failure, regardless of movement."
        ],
        "why": "The passage links structural performance, foundation types and the role of ground investigation in selecting a design."
      }
    ]
  },
  "Historical trade routes": {
    "source": "Historical trade routes connected communities through the exchange of goods, knowledge and skills. These networks did not necessarily consist of a single continuous journey made by one merchant. Goods could pass through several settlements, changing owners many times before reaching their destination. A material found far from its place of origin therefore indicates movement through some form of network, but it does not by itself identify the route followed.\n\nResearchers reconstruct routes using different kinds of evidence. Written records may describe taxes collected at a port or the goods carried by traders. Archaeological discoveries can provide evidence of exchanges that were not recorded in surviving documents. Analysis of the chemical composition of a stone or metal object may help identify its probable source. However, establishing where a material originated is different from establishing the locations through which it travelled.\n\nNetworks also changed in response to political conditions, transport costs and environmental challenges. A settlement that once served as a major exchange centre might decline when traders began using alternative ports or passages. Comparing evidence from different periods can reveal such changes, although the absence of imported objects at a site may reflect limited preservation or excavation rather than a complete lack of trade. Historians therefore combine evidence cautiously and revise their maps of networks as new findings emerge.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What can chemical analysis of a historical object sometimes establish?",
        "answer": "The probable geographic source of its material.",
        "distractors": [
          "The names of all merchants who handled it.",
          "Every settlement through which it was transported.",
          "The amount of tax paid at each port."
        ],
        "why": "The second paragraph identifies chemical composition as evidence of material origin but distinguishes origin from route."
      },
      {
        "kind": "vocab",
        "ask": "The word \"decline\" in the passage is closest in meaning to:",
        "answer": "Lose importance.",
        "distractors": [
          "Change ownership.",
          "Move to a new location.",
          "Become more expensive."
        ],
        "why": "A former exchange centre may lose its importance when traders use alternative routes."
      },
      {
        "kind": "inference",
        "ask": "Why should researchers be cautious about concluding that a settlement had no trade contacts?",
        "answer": "Imported objects may not have survived or may not yet have been discovered there.",
        "distractors": [
          "Written records always identify every imported object at a site.",
          "A settlement can engage in trade only if it is located at a port.",
          "Chemical composition can never provide information about material sources."
        ],
        "why": "The final paragraph explicitly distinguishes an absence of recovered imports from proof that no trade occurred."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author explain that goods could change owners several times?",
        "answer": "To challenge the assumption that one merchant necessarily travelled the entire distance between origin and destination.",
        "distractors": [
          "To show that goods could be exchanged only in large settlements.",
          "To explain why merchants were required to pay taxes on every journey.",
          "To demonstrate that goods changed their chemical composition during transport."
        ],
        "why": "The opening paragraph uses successive exchanges to distinguish a trade network from a single uninterrupted journey."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Historical trade networks are reconstructed from complementary but incomplete evidence and can change over time.",
        "distractors": [
          "The presence of an imported object establishes the exact journey it followed.",
          "Written accounts are the only dependable evidence of historical exchange.",
          "Historical trade routes remained fixed because the sources of goods did not change."
        ],
        "why": "The passage describes exchange networks, evidence for reconstructing them and the uncertainties involved in tracing their changes."
      }
    ]
  },
  "Noise and wildlife": {
    "source": "Animals use sound for many activities, including locating prey, attracting mates and warning others of danger. Human activities can introduce additional sounds into the environment. The effects of this noise depend not only on its loudness but also on its frequency, duration and timing. A sound that overlaps with the frequencies used in animal communication may make an important signal harder to detect, a process called masking.\n\nSome animals respond to noisy conditions by modifying their behaviour. Certain birds, for example, can adjust the loudness or timing of their calls. Such adjustments may improve the chance that another bird detects the signal, but they are not necessarily without cost. Calling more loudly can require additional energy, and changing the timing of a call may affect opportunities to communicate. Other species may avoid noisy areas rather than alter their signals.\n\nResearchers studying these effects must distinguish noise from other environmental changes that often accompany it. A road introduces sound, but it can also change vegetation and create barriers to movement. Comparing sites near and far from roads therefore cannot always reveal which factor explains a difference in animal behaviour. Experiments using recorded noise, together with field observations, can help separate these influences. Understanding the mechanisms allows conservation efforts to address the kinds of disturbance most relevant to particular species.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What is masking as described in the passage?",
        "answer": "Noise making an important animal signal harder to detect.",
        "distractors": [
          "Animals replacing vocal signals with physical movements.",
          "The gradual disappearance of all sounds from a habitat.",
          "Researchers removing recordings from an experiment."
        ],
        "why": "The opening paragraph defines masking as reduced signal detection when noise overlaps relevant frequencies."
      },
      {
        "kind": "vocab",
        "ask": "The word \"accompany\" in the passage is closest in meaning to:",
        "answer": "Occur together with.",
        "distractors": [
          "Prevent the occurrence of.",
          "Be caused entirely by.",
          "Be measured separately from."
        ],
        "why": "The road example describes other environmental changes that occur alongside noise."
      },
      {
        "kind": "inference",
        "ask": "Why might researchers play recorded traffic noise at a site without a road?",
        "answer": "To examine responses to sound without introducing some other effects of roads.",
        "distractors": [
          "To recreate all physical changes caused by road construction.",
          "To determine which roads carry the greatest number of vehicles.",
          "To prevent animals from modifying their calls during observation."
        ],
        "why": "The final paragraph describes recorded noise as a way to help isolate the influence of sound from other road-related changes."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention the energy needed for louder calls?",
        "answer": "To illustrate a possible cost of behavioural adjustments to noise.",
        "distractors": [
          "To establish that louder calls are always more difficult for other birds to detect.",
          "To explain why masking depends only on the loudness of a signal.",
          "To suggest that animals stop communicating whenever noise increases."
        ],
        "why": "The example qualifies the potential benefits of louder calls by identifying an additional energy requirement."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Human noise can interfere with animal communication and behaviour, and research must separate its effects from related disturbances.",
        "distractors": [
          "Animals can avoid all effects of human noise by adjusting their calls.",
          "Roads affect wildlife only through the sound of passing vehicles.",
          "The duration and frequency of noise are irrelevant if its loudness remains constant."
        ],
        "why": "The passage discusses mechanisms, behavioural responses and methods for identifying noise-specific effects."
      }
    ]
  },
  "Optical lenses": {
    "source": "An optical lens changes the direction of light passing through it because light travels at different speeds in different materials. At a curved boundary between air and glass, rays entering at different positions are redirected by different amounts. A converging lens can bring parallel incoming rays together near a focal point. This property allows lenses to form images in devices such as cameras, telescopes and microscopes.\n\nA single lens does not always bring every ray to exactly the same point. For example, the extent to which a material redirects light generally depends on its wavelength. Blue and red light may therefore be focused at different distances from the lens. In an image formed using white light, this effect can produce coloured edges around objects. Optical designers can reduce it by combining lenses made of materials with different optical properties.\n\nDesign choices also involve the amount of light reaching an image and the range of object distances that appear sharp. A camera with a smaller aperture generally produces a greater depth of field, but less light passes through its opening. Under dim conditions, this may require a longer exposure. The best arrangement depends on the purpose of the instrument. A camera intended to record a moving object may have different requirements from one used to photograph a stationary landscape.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What causes coloured edges in some images formed by a single lens?",
        "answer": "Light of different wavelengths may be focused at different distances.",
        "distractors": [
          "All incoming rays travel at the same speed in every material.",
          "The aperture prevents red and blue light from entering the lens.",
          "Parallel incoming rays are always reflected rather than redirected."
        ],
        "why": "The second paragraph links wavelength-dependent refraction to differences in focus and coloured edges."
      },
      {
        "kind": "vocab",
        "ask": "The word \"aperture\" in the passage is closest in meaning to:",
        "answer": "Opening through which light passes.",
        "distractors": [
          "Surface on which an image is recorded.",
          "Distance between two objects.",
          "Material used to construct a lens."
        ],
        "why": "The third paragraph explicitly describes light passing through the camera's opening when discussing aperture size."
      },
      {
        "kind": "inference",
        "ask": "Why might reducing the aperture be undesirable when photographing a rapidly moving object in dim light?",
        "answer": "The longer exposure that may be needed can make motion harder to record sharply.",
        "distractors": [
          "A smaller aperture always produces coloured edges around moving objects.",
          "Reducing the opening makes the lens unable to redirect any light.",
          "A longer exposure necessarily causes the focal length to increase."
        ],
        "why": "The final paragraph connects smaller openings with less light and potentially longer exposures, which can record more movement."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention lenses made of different materials?",
        "answer": "To illustrate how optical designers can compensate for wavelength-dependent differences in focus.",
        "distractors": [
          "To show that all materials redirect light in exactly the same way.",
          "To explain why cameras cannot form images using a single lens.",
          "To describe a technique for increasing the amount of daylight outside a camera."
        ],
        "why": "The example shows that combining different optical properties can reduce an unwanted effect of a single lens."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Lenses form images by redirecting light, and their design must address optical imperfections and competing requirements.",
        "distractors": [
          "The only important property of a lens is the distance of its focal point.",
          "Optical instruments should always use the smallest possible aperture.",
          "The use of multiple lenses eliminates every limitation of optical instruments."
        ],
        "why": "The passage explains the basis of lens imaging, a specific optical imperfection and design trade-offs related to light and sharpness."
      }
    ]
  },
  "River restoration": {
    "source": "River restoration aims to recover some of the physical and ecological functions of rivers altered by human activity. Straightening a river can improve the movement of water through a particular area, but it may also reduce the diversity of habitats. Removing barriers or reconnecting a river with its floodplain can restore processes that were interrupted when the river was modified.\n\nA floodplain is an area beside a river that may become covered with water during high flows. When a river is separated from its floodplain by artificial banks, floodwater may be confined to a narrower space. Reconnection can allow water to spread into adjacent areas and deposit sediment there. This can create opportunities for wetland plants and other organisms. However, the suitability of reconnection depends on how nearby land is used and which areas can safely experience flooding.\n\nRestoration does not necessarily mean returning a river to a documented earlier shape. The amount of sediment and water arriving from upstream may have changed, and buildings may occupy former river channels. In some projects, engineers remove constraints and allow natural processes to reshape the channel gradually. Researchers monitor the results because changes in habitat or water movement may take years to become apparent. A successful project is judged by agreed ecological and practical objectives rather than by appearance alone.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What can happen when a river is reconnected with its floodplain?",
        "answer": "High flows can spread water and deposit sediment in adjacent areas.",
        "distractors": [
          "Artificial banks necessarily become higher along the entire river.",
          "Water can no longer reach wetland vegetation beside the channel.",
          "The amount of water arriving from upstream must increase."
        ],
        "why": "The second paragraph explains that reconnection permits spreading water and sediment deposition beyond the channel."
      },
      {
        "kind": "vocab",
        "ask": "The word \"confined\" in the passage is closest in meaning to:",
        "answer": "Restricted.",
        "distractors": [
          "Purified.",
          "Collected for reuse.",
          "Increased in quantity."
        ],
        "why": "Artificial banks can restrict floodwater to a narrower space instead of allowing it to spread across the floodplain."
      },
      {
        "kind": "inference",
        "ask": "Why might restoring an exact historical channel shape fail to achieve current ecological goals?",
        "answer": "The present supply of water and sediment may differ from earlier conditions.",
        "distractors": [
          "An older channel shape always prevents wetland plants from growing.",
          "Historical records cannot describe the position of former channels.",
          "Buildings near rivers necessarily improve the diversity of river habitats."
        ],
        "why": "The final paragraph explains that physical conditions may have changed, so reproducing a shape alone does not ensure the earlier functions."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author describe allowing natural processes to reshape a channel?",
        "answer": "To illustrate an approach that restores processes rather than prescribing an exact final form.",
        "distractors": [
          "To argue that engineers should never participate in river restoration.",
          "To explain how artificial banks increase the supply of upstream sediment.",
          "To show that the appearance of a river is the only reliable indicator of restoration success."
        ],
        "why": "The example demonstrates that removing constraints may permit gradual adjustment instead of reconstructing a fixed historic shape."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "River restoration seeks to recover useful processes and habitats while accounting for present conditions and evaluating outcomes over time.",
        "distractors": [
          "A restored river must always follow its original historical course.",
          "Reconnecting a floodplain is appropriate regardless of surrounding land use.",
          "The primary purpose of river restoration is to move water more rapidly through a channel."
        ],
        "why": "The passage describes restoration goals, floodplain reconnection and the importance of current constraints and monitoring."
      }
    ]
  },
  "Instrument calibration": {
    "source": "Scientific instruments produce readings that must be related to the quantities they are intended to measure. Calibration establishes this relationship by comparing instrument indications with reference values under specified conditions. For instance, a temperature sensor may be placed in environments whose temperatures have been established using a suitable reference instrument. Comparing the readings reveals how the sensor responds over the range.\n\nThe difference between an instrument's reading and a reference value may not be constant. A sensor might indicate a temperature slightly above the reference at one point but below it at another. Testing at several points helps researchers describe the response across a range rather than assuming that a single correction is sufficient. Calibration results include uncertainty because neither the reference values nor the comparison process can be known perfectly.\n\nAn instrument's response can change over time due to wear, environmental exposure or other factors. Laboratories therefore decide when to repeat calibration based on the stability of the equipment and the accuracy required. A device used to detect small changes may need closer monitoring than one used only to distinguish broad categories. Records of earlier calibration results can reveal trends that help inform this decision. Calibration is thus part of an ongoing process of establishing confidence in measurements, rather than a guarantee that every future reading will be exact.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Why may a temperature sensor be tested against references at several points?",
        "answer": "Its deviation from the reference may vary across the measurement range.",
        "distractors": [
          "Reference instruments cannot provide readings at more than one temperature.",
          "Repeating the comparison always removes every source of uncertainty.",
          "The sensor's temperature range becomes wider whenever a reference is used."
        ],
        "why": "The second paragraph explains that differences can change in size or direction, making one fixed correction insufficient."
      },
      {
        "kind": "vocab",
        "ask": "The word \"specified\" in the passage is closest in meaning to:",
        "answer": "Clearly stated.",
        "distractors": [
          "Recently altered.",
          "Frequently repeated.",
          "Impossible to reproduce."
        ],
        "why": "Calibration comparisons are made under defined conditions that can be described to others."
      },
      {
        "kind": "inference",
        "ask": "Why might a laboratory retain records from earlier calibrations?",
        "answer": "They can help identify changes in an instrument's response and guide future calibration decisions.",
        "distractors": [
          "They establish that the instrument will never change again.",
          "They remove the uncertainty of every future reference value.",
          "They allow any instrument to be used without knowing its measurement range."
        ],
        "why": "The final paragraph explains that historical results reveal trends and can support decisions about when calibration should be repeated."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author contrast detecting small changes with distinguishing broad categories?",
        "answer": "To demonstrate how the intended use influences the level of monitoring required.",
        "distractors": [
          "To show that measurements of broad categories cannot have uncertainty.",
          "To explain why a reference instrument must produce only whole numbers.",
          "To identify which type of instrument always experiences the most wear."
        ],
        "why": "The example links the required accuracy of a task with the need to monitor instrument stability."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Calibration compares readings with references, characterises instrument response and requires continuing attention to uncertainty and change.",
        "distractors": [
          "Calibration establishes a correction that remains constant throughout an instrument's lifetime.",
          "All scientific instruments need recalibration at identical intervals.",
          "Reference values eliminate the need to estimate uncertainty in measurements."
        ],
        "why": "The passage describes the comparison process, variations across a range and reasons for ongoing calibration."
      }
    ]
  },
  "Bookbinding": {
    "source": "A book's binding holds its pages together while allowing readers to turn them. In many traditional bindings, printed sheets are folded into groups called gatherings. These groups can be sewn together through their folds and then attached to covers. The structure distributes the forces produced when the book is opened, while the covers protect the pages from handling and storage damage.\n\nDifferent binding methods provide different combinations of flexibility, strength and production cost. Some modern books use adhesive along the edges of individual leaves instead of sewing folded gatherings. This method can be economical for large print runs, but the performance depends on the paper, adhesive and construction. A book intended for frequent consultation may require a structure that tolerates repeated opening more readily than one intended for occasional use. A rigid spine is not necessarily the strongest choice for every application.\n\nThe binding itself can be historically significant. Earlier repairs, inscriptions and traces of sewing may reveal how a volume was made and used. When conserving a damaged book, specialists therefore assess both the physical condition and the information preserved in its structure. Replacing an old binding might make a volume easier to handle but could destroy evidence of its earlier history. In some cases, a supportive storage enclosure offers protection without requiring extensive changes to the original object.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What is a gathering in a traditional bookbinding?",
        "answer": "A group of folded sheets.",
        "distractors": [
          "A layer of adhesive applied to a cover.",
          "A mark identifying a previous owner.",
          "A storage enclosure around a finished book."
        ],
        "why": "The first paragraph defines gatherings as groups formed by folding printed sheets."
      },
      {
        "kind": "vocab",
        "ask": "The word \"consultation\" in the passage is closest in meaning to:",
        "answer": "Looking at a book for information.",
        "distractors": [
          "Repairing a book's damaged cover.",
          "Printing a new copy of a book.",
          "Discussing the price of a book."
        ],
        "why": "Frequent consultation is contrasted with occasional use, indicating how often someone opens the book to look up information."
      },
      {
        "kind": "inference",
        "ask": "Why might a conservator choose a supportive enclosure instead of replacing an old binding?",
        "answer": "The enclosure can protect the book while preserving historical evidence in the binding.",
        "distractors": [
          "An enclosure necessarily restores every damaged page to its original condition.",
          "Replacing a binding is impossible whenever a book has been sewn.",
          "All storage enclosures make an old book easier to open repeatedly."
        ],
        "why": "The final paragraph describes the risk of destroying historical traces through replacement and presents an enclosure as a less invasive option."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author compare books intended for frequent and occasional use?",
        "answer": "To illustrate how intended use influences suitable binding construction.",
        "distractors": [
          "To argue that occasional readers should avoid books with sewn gatherings.",
          "To show why every book must have a rigid spine.",
          "To explain why adhesive can be used only for small print runs."
        ],
        "why": "The comparison connects the demands of repeated opening with differences in appropriate binding design."
      },
      {
        "kind": "main",
        "ask": "Which statement best expresses the main idea?",
        "answer": "Bookbinding involves functional design choices and may preserve historical evidence that matters during conservation.",
        "distractors": [
          "The primary function of binding is to make the outside of a book attractive.",
          "Adhesive bindings are always less durable than bindings made by sewing.",
          "Conservators should replace old bindings whenever a more flexible modern structure exists."
        ],
        "why": "The passage describes binding structure, trade-offs in construction and the need to preserve information during conservation."
      }
    ]
  },
  "Peer review": {
    "source": "Peer review is a process in which researchers assess work submitted by other specialists before a journal decides whether to accept it. Reviewers may examine whether the methods address the research question, whether the conclusions are supported by the evidence and whether the description is sufficiently clear. Their comments help editors make decisions and can guide authors in improving their work.\n\nReviewers do not necessarily reach the same judgement. One specialist may consider a study's sample adequate, while another may identify a limitation that affects the scope of its conclusions. An editor evaluates these reports in relation to the manuscript and the publication's standards. Authors may be asked to clarify procedures, conduct additional analyses or narrow their claims. A disagreement between reviewers does not by itself establish that one of them has misunderstood the research.\n\nPeer review has limitations. Reviewers normally assess the material provided to them rather than independently repeating every experiment. They may overlook an error or disagree about the significance of a result. Publication after review therefore does not guarantee that a conclusion will remain accepted indefinitely. Later studies, access to research data and discussion within the scientific community can reveal problems or strengthen confidence in earlier findings. Peer review contributes to scientific quality as one stage in a broader process of evaluation and revision.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What might an editor ask authors to do in response to reviewers' reports?",
        "answer": "Clarify procedures, conduct additional analyses or limit their claims.",
        "distractors": [
          "Repeat every study that has ever been published on the topic.",
          "Accept all reviewers' recommendations without any consideration.",
          "Publish the manuscript before its methods have been examined."
        ],
        "why": "The second paragraph explicitly lists possible revision requests after an editor considers the reports."
      },
      {
        "kind": "vocab",
        "ask": "The word \"scope\" in the passage is closest in meaning to:",
        "answer": "Range.",
        "distractors": [
          "Origin.",
          "Cost.",
          "Duration."
        ],
        "why": "A limitation can affect the range of situations or claims to which a conclusion reasonably applies."
      },
      {
        "kind": "inference",
        "ask": "Why can a published study still be challenged by later research?",
        "answer": "Reviewers may not detect every problem, and later evidence can change confidence in the findings.",
        "distractors": [
          "Publication prevents other scientists from examining the original research data.",
          "Reviewers must independently repeat all experiments before a paper is accepted.",
          "The findings of a reviewed study become irrelevant as soon as another study appears."
        ],
        "why": "The last paragraph explains that review is limited and subsequent studies or discussion can reveal previously unnoticed problems."
      },
      {
        "kind": "purpose",
        "ask": "Why does the author mention different judgements about the adequacy of a sample?",
        "answer": "To illustrate how specialists can evaluate the same work differently.",
        "distractors": [
          "To show that sample size is the only criterion editors consider.",
          "To establish that reviewers must agree before authors can revise a manuscript.",
          "To explain why a publication's standards should never influence editorial decisions."
        ],
        "why": "The example demonstrates reasonable differences in professional assessment and introduces the editor's role in evaluating them."
      },
      {
        "kind": "main",
        "ask": "Which statement best summarises the passage?",
        "answer": "Peer review supports research quality through expert assessment but remains one part of continuing scientific evaluation.",
        "distractors": [
          "Peer review guarantees that published findings are accurate and permanent.",
          "Editors should accept only studies whose reviewers produce identical reports.",
          "Later scientific research is unnecessary when an article has undergone peer review."
        ],
        "why": "The passage describes the purpose of review, handling differences in assessment and the continuing need for evaluation after publication."
      }
    ]
  }
};
const readingPracticeFormsAcademic16 = readingPracticeFormsAcademic15.map(form=>form.slice());
for(const [title,card] of Object.entries(reviewedAcademicPackage16)){
  const form=academicReadingCards3.findIndex(row=>row[0]===title);
  if(form<=0||card.questions.length!==5)throw Error('Invalid academic package 16 card: '+title);
  const entries=card.questions.map(({ask,answer,distractors,why},slot)=>{
    const options=[answer,...distractors];
    const rotation=(form+slot+title.length)%4;
    options.push(...options.splice(0,rotation));
    return {type:'Read an Academic Passage',source:card.source,ask,options,answer,why};
  });
  readingPracticeFormsAcademic16[form].splice(45,5,...entries);
}

// Package 18: original everyday texts, with independently authored choices and explanations.
const reviewedDailyPackage18 = [
  {
    "id": "01A",
    "source": "Makerspace bookings — message to new members\nIntroductory workshops run on Mondays (woodworking) and Wednesdays (electronics). Completing one workshop gives access only to the corresponding equipment. Members who trained elsewhere may email their certificates for approval instead. Please wait for a confirmation before making a booking. Safety glasses are available at the entrance; wearing your own pair is permitted if they meet the posted standard.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What is the main purpose of the message?",
        "answer": "To explain how members qualify to book equipment.",
        "distractors": [
          "To announce that all workshops are now fully booked.",
          "To recruit instructors for two weekly workshops.",
          "To introduce a new charge for protective equipment."
        ],
        "why": "The message explains the training or approval needed before equipment can be reserved."
      },
      {
        "kind": "inference",
        "ask": "A member completes the Monday workshop. What else must the member do to use electronic equipment?",
        "answer": "Complete or obtain approval for electronics training.",
        "distractors": [
          "Reserve a woodworking tool before using electronics.",
          "Bring a personal pair of safety glasses.",
          "Attend another woodworking session on Monday."
        ],
        "why": "The notice limits access to the equipment covered by each workshop, so woodworking training alone is insufficient."
      },
      {
        "kind": "detail",
        "ask": "What may members who already have training do?",
        "answer": "Send evidence of their previous training.",
        "distractors": [
          "Skip confirmation and reserve any machine.",
          "Ask for a certificate at the entrance.",
          "Exchange their certificates for safety glasses."
        ],
        "why": "Members trained elsewhere can submit certificates, but still need confirmation."
      }
    ]
  },
  {
    "id": "01B",
    "source": "WORKSHOP RECEIPT\nItems: birch board $8; sanding paper $3; refundable locker key deposit $5.\nPaid: $16.\nThe deposit is refunded at the counter when the key is returned by closing time. Materials are not refundable once cut.",
    "questions": [
      {
        "kind": "scan",
        "ask": "How much will the customer have spent after returning the key on time?",
        "answer": "$11.",
        "distractors": [
          "$5.",
          "$13.",
          "$16."
        ],
        "why": "The $16 payment includes a $5 refundable deposit; the two materials cost $11 altogether."
      },
      {
        "kind": "inference",
        "ask": "Which part of the payment is explicitly refundable?",
        "answer": "The locker key deposit.",
        "distractors": [
          "The board after cutting.",
          "The sanding paper if opened.",
          "Any material used before closing."
        ],
        "why": "The receipt explicitly makes the key deposit refundable and excludes cut materials."
      }
    ]
  },
  {
    "id": "02A",
    "source": "Group chat: Saturday river walk\nJo: The 8:40 bus now stops outside the bakery because Bridge Street is closed. Let's meet there at 8:55.\nMina: The bakery opens at nine, but there's a covered bench opposite it. If it's raining, wait there.\nJo: Good idea. Anyone joining after nine should message me rather than wait at the bakery. We'll be on the path by then.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Where is the temporary bus stop?",
        "answer": "Outside the bakery.",
        "distractors": [
          "At the entrance to the river path.",
          "Opposite the covered bench on Bridge Street.",
          "At the usual bridge stop."
        ],
        "why": "Jo identifies the bakery as the new bus stop during the road closure."
      },
      {
        "kind": "inference",
        "ask": "Why should late arrivals send a message?",
        "answer": "The group will probably have left the meeting place.",
        "distractors": [
          "The bakery will no longer be open to the public.",
          "The bus will not run after nine.",
          "The group must register each passenger with the driver."
        ],
        "why": "Jo says the group will already be on the path after nine, so waiting at the bakery will not help."
      },
      {
        "kind": "purpose",
        "ask": "What does Mina's suggestion address?",
        "answer": "A place to wait in bad weather.",
        "distractors": [
          "A replacement bus route.",
          "A change to the walking destination.",
          "An alternative time to begin the walk."
        ],
        "why": "Mina proposes a covered bench specifically for rain while the bakery is closed."
      }
    ]
  },
  {
    "id": "02B",
    "source": "Riverside café — Saturday offer\nSoup and bread $6. Add tea for $1 with this offer. Orders taken until 2 p.m. Customers with a walking-club voucher receive a free piece of fruit with any lunch, but the voucher cannot be exchanged for cash.",
    "questions": [
      {
        "kind": "scan",
        "ask": "What would soup, bread and tea cost with the offer?",
        "answer": "$7.",
        "distractors": [
          "$6.",
          "$1.",
          "$8."
        ],
        "why": "Tea adds one dollar to the six-dollar soup-and-bread offer."
      },
      {
        "kind": "detail",
        "ask": "What benefit does the walking-club voucher provide?",
        "answer": "A piece of fruit with a lunch purchase.",
        "distractors": [
          "A free cup of tea with soup.",
          "A discount on any drink bought separately.",
          "A cash refund at the counter."
        ],
        "why": "The voucher entitles the holder to fruit with lunch, not cash or a drink discount."
      }
    ]
  },
  {
    "id": "03A",
    "source": "From: Community kitchen coordinator\nSubject: Thursday shift\nThe delivery will arrive at 11 rather than 10. Volunteers on preparation duty should come at the usual time; we can begin with ingredients left from Wednesday. The serving team can arrive half an hour later than planned. If you have switched roles with another volunteer, please update the online rota by Wednesday evening so we do not order too many aprons.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "Why was this email sent?",
        "answer": "To explain how a delivery delay affects volunteer duties.",
        "distractors": [
          "To cancel the Thursday kitchen shift.",
          "To ask volunteers to purchase ingredients.",
          "To introduce a permanent new timetable."
        ],
        "why": "The coordinator reports a changed delivery time and specifies different arrival instructions for the two teams."
      },
      {
        "kind": "inference",
        "ask": "What is likely to happen before the delivery arrives?",
        "answer": "The preparation team will start using existing ingredients.",
        "distractors": [
          "The serving team will distribute the new delivery.",
          "All volunteers will wait without working.",
          "The coordinator will move preparation to Wednesday."
        ],
        "why": "The email says preparation starts at the usual time using ingredients remaining from Wednesday."
      },
      {
        "kind": "detail",
        "ask": "Who needs to update the rota?",
        "answer": "Volunteers who have exchanged duties.",
        "distractors": [
          "Every volunteer on preparation duty.",
          "Only volunteers arriving later than planned.",
          "People supplying aprons to the kitchen."
        ],
        "why": "The request to update the rota applies specifically to people who switched roles."
      }
    ]
  },
  {
    "id": "03B",
    "source": "Community kitchen — collection labels\nBLUE: reserved meals, collect by 6:00\nGREEN: available for anyone after 5:30\nWHITE: staff use only\nReserved meals not collected by 6:00 will receive a green label. Please leave the containers on the shelf until a volunteer hands them to you.",
    "questions": [
      {
        "kind": "inference",
        "ask": "At 6:15, what may happen to an uncollected reserved meal?",
        "answer": "It may become available to anyone.",
        "distractors": [
          "It must be discarded immediately.",
          "It will be stored for the original customer indefinitely.",
          "It will be relabelled for staff only."
        ],
        "why": "The notice states that uncollected reserved meals receive the green label after the deadline."
      },
      {
        "kind": "detail",
        "ask": "What should someone do before taking a container?",
        "answer": "Wait for a volunteer to hand it over.",
        "distractors": [
          "Remove the white label from the meal.",
          "Move all reserved meals to another shelf.",
          "Write a name on every green label."
        ],
        "why": "The final instruction says not to take containers directly from the shelf."
      }
    ]
  },
  {
    "id": "04A",
    "source": "Email: Equipment returns\nThe media office will be closed on Friday. Return borrowed projectors to the library desk between 9 a.m. and 4 p.m. The desk can issue a receipt but cannot inspect the equipment. Staff will inspect all Friday returns on Monday; if a cable is missing, they will contact you before charging any replacement fee. Please include the loan number on the case rather than writing your name on the projector.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Where should a projector be returned on Friday?",
        "answer": "At the library desk.",
        "distractors": [
          "At the media office.",
          "At the equipment inspection room.",
          "At the office that processes replacement fees."
        ],
        "why": "The email gives the library desk as the temporary return location."
      },
      {
        "kind": "inference",
        "ask": "What does a receipt issued on Friday confirm?",
        "answer": "That the equipment was handed in, not that all parts are present.",
        "distractors": [
          "That every cable was inspected and found complete.",
          "That the borrower has paid any replacement charge.",
          "That the projector has been booked for Monday."
        ],
        "why": "The library desk can issue receipts but cannot inspect the equipment until media staff return."
      },
      {
        "kind": "detail",
        "ask": "What should appear on the case?",
        "answer": "The loan number.",
        "distractors": [
          "The borrower's full name.",
          "The replacement cost.",
          "The inspection date."
        ],
        "why": "The instructions specifically request the loan number on the case."
      }
    ]
  },
  {
    "id": "04B",
    "source": "Text exchange\nAli: The projector case is in my locker. Could you pick it up before the desk closes?\nJules: Sure. I'm tied up until three, but I'll be there by 3:30.\nAli: Thanks. I'll send the receipt to the treasurer once you have it.",
    "questions": [
      {
        "kind": "vocab",
        "ask": "What does Jules mean by \"tied up\"?",
        "answer": "Busy with something else.",
        "distractors": [
          "Unable to enter the locker.",
          "Waiting for the projector to be repaired.",
          "Already travelling to the desk."
        ],
        "why": "Jules contrasts being tied up until three with being able to arrive afterwards, indicating a prior commitment."
      },
      {
        "kind": "inference",
        "ask": "What does Ali need from Jules before contacting the treasurer?",
        "answer": "The receipt for the return.",
        "distractors": [
          "The number of the locker.",
          "The time when the desk closes.",
          "A new booking for the projector."
        ],
        "why": "Ali says the receipt will be sent to the treasurer once Jules has obtained it."
      }
    ]
  },
  {
    "id": "05A",
    "source": "Pool centre — temporary timetable\nMON–THU: lane swimming 7–9 a.m.; lessons 9–12; public swim 12–4.\nFRI: lane swimming 7–10 a.m.; public swim 10–4.\nThe north entrance is for all swimmers until the end of the month. Members with a lesson booking may enter 15 minutes before their lesson; other swimmers must wait until their session begins. Spectators may enter through reception at any time.",
    "questions": [
      {
        "kind": "scan",
        "ask": "When can a public swimmer enter on Friday?",
        "answer": "At 10 a.m.",
        "distractors": [
          "At 7 a.m.",
          "At 9 a.m.",
          "At noon."
        ],
        "why": "The Friday public-swim session begins at ten, and non-lesson swimmers must wait for their session."
      },
      {
        "kind": "inference",
        "ask": "Who may enter before 9 a.m. on a Tuesday to prepare for a 9 a.m. lesson?",
        "answer": "A member booked for that lesson.",
        "distractors": [
          "Any public swimmer.",
          "A member booked for the noon session.",
          "A swimmer without a reservation who arrives early."
        ],
        "why": "The notice allows lesson-booked members in 15 minutes before their scheduled lesson."
      },
      {
        "kind": "detail",
        "ask": "Which entrance may spectators use?",
        "answer": "Reception.",
        "distractors": [
          "Only the north entrance.",
          "The lesson entrance at nine.",
          "The lane-swimming exit."
        ],
        "why": "The last sentence permits spectators to enter through reception at any time."
      }
    ]
  },
  {
    "id": "05B",
    "source": "Lost property — pool centre\nItems found in the pool area are kept at reception for seven days. After that, they are moved to the municipal lost-property office. To claim an item, describe its appearance and where you last had it. You do not need a membership card.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Where should someone ask about an item lost ten days ago?",
        "answer": "At the municipal lost-property office.",
        "distractors": [
          "At the pool reception.",
          "At the north entrance.",
          "At the membership renewal desk."
        ],
        "why": "Items remain at reception for only seven days before transfer to the municipal office."
      },
      {
        "kind": "purpose",
        "ask": "Why are customers asked to describe their belongings?",
        "answer": "To help staff identify the correct item.",
        "distractors": [
          "To decide whether a membership fee is due.",
          "To calculate how long the item can be stored.",
          "To assign a locker number to each visitor."
        ],
        "why": "The description and last location allow staff to match the claim to an item."
      }
    ]
  },
  {
    "id": "06A",
    "source": "Garden association — online post\nThanks to everyone who offered to help after the storm. The fence will be repaired by the contractor next week, so please do not attempt to move it. Saturday's volunteer session will focus on clearing leaves from the paths. Bring gloves if you have them; the association has a few spare pairs. In case of heavy rain, check this page at 8 a.m. for a cancellation message.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What is the post mainly about?",
        "answer": "Organising safe volunteer work after the storm.",
        "distractors": [
          "Asking members to pay for a new fence.",
          "Inviting contractors to submit repair estimates.",
          "Announcing that all weekend activities have been cancelled."
        ],
        "why": "The post separates the contractor's fence work from the volunteers' path-clearing session."
      },
      {
        "kind": "detail",
        "ask": "What are volunteers asked not to do?",
        "answer": "Move the damaged fence.",
        "distractors": [
          "Clear leaves from paths.",
          "Bring their own gloves.",
          "Check the association's page."
        ],
        "why": "The damaged fence is reserved for the contractor and must not be moved by volunteers."
      },
      {
        "kind": "inference",
        "ask": "Why should volunteers check the page on a rainy morning?",
        "answer": "The session might be cancelled.",
        "distractors": [
          "The contractor might need help with the fence.",
          "Gloves may be available only after eight.",
          "They must register for the session every hour."
        ],
        "why": "The post promises a cancellation message in case of heavy rain, so checking avoids an unnecessary journey."
      }
    ]
  },
  {
    "id": "06B",
    "source": "Tool loan form — garden association\nMember name: __________\nTool number: __________\nCollection date: __________\nReturn due: seven days after collection\nExtension: request before the due date. Extensions are refused if another member has booked the tool. Broken or missing parts must be reported when returning it.",
    "questions": [
      {
        "kind": "inference",
        "ask": "When might a request for more borrowing time be refused?",
        "answer": "When someone else has reserved the tool.",
        "distractors": [
          "When a member requests it before the deadline.",
          "When the tool has a numbered label.",
          "When the borrower reports a damaged part."
        ],
        "why": "An extension depends on there being no reservation by another member."
      },
      {
        "kind": "detail",
        "ask": "What must be reported at the time of return?",
        "answer": "Any damaged or missing parts.",
        "distractors": [
          "The name of the next borrower.",
          "The cost of buying a replacement tool.",
          "The date of the next volunteer session."
        ],
        "why": "The final sentence directs borrowers to report missing or broken parts on return."
      }
    ]
  },
  {
    "id": "07A",
    "source": "Archive reading room — request information\nMaps and photographs must be requested by catalogue number. Requests placed before 3 p.m. are delivered to the reading room the following morning; later requests may take an extra day. You may consult up to three items at once. If an item is marked \"fragile\" in the catalogue, staff will provide a digital copy unless you explain why the original is necessary for your research.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What information is needed to request a map?",
        "answer": "Its catalogue number.",
        "distractors": [
          "The number of researchers using it.",
          "The date of the next exhibition.",
          "Its price in the museum shop."
        ],
        "why": "The first sentence requires the catalogue identifier for maps and photographs."
      },
      {
        "kind": "inference",
        "ask": "A researcher requests an item at 4 p.m. on Monday. What can the researcher expect?",
        "answer": "It may not be ready until Wednesday.",
        "distractors": [
          "It is guaranteed to arrive on Tuesday morning.",
          "It must be collected on Monday evening.",
          "It will be refused because the reading room is closed."
        ],
        "why": "The normal following-morning service applies only before three; requests after that may take an additional day."
      },
      {
        "kind": "purpose",
        "ask": "Why does the notice mention fragile items?",
        "answer": "To explain when access to an original may be restricted.",
        "distractors": [
          "To suggest that fragile items are excluded from the catalogue.",
          "To invite visitors to repair damaged maps.",
          "To establish a separate fee for using digital copies."
        ],
        "why": "Staff normally offer digital copies of fragile items to avoid handling originals unless there is a research need."
      }
    ]
  },
  {
    "id": "07B",
    "source": "Image request form\nIntended use: personal study / publication / classroom display\nResolution: standard (included) / print quality (additional fee)\nDelivery: email link, valid for 14 days\nPlease submit one form per image. The fee will be confirmed before processing.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Which choice may increase the cost of the request?",
        "answer": "Selecting a print-quality image.",
        "distractors": [
          "Receiving the link by email.",
          "Choosing personal study as the intended use.",
          "Opening the link within 14 days."
        ],
        "why": "The form identifies print quality as the option carrying an additional fee."
      },
      {
        "kind": "inference",
        "ask": "Someone needs copies of two different photographs. What should the person do?",
        "answer": "Complete two image request forms.",
        "distractors": [
          "List both photographs on one form.",
          "Submit a second form only after the link expires.",
          "Request the photographs at different resolutions."
        ],
        "why": "One form is required for each image, regardless of the resolution selected."
      }
    ]
  },
  {
    "id": "08A",
    "source": "From: Choir committee\nSubject: Tuesday rehearsal\nThe chapel is unavailable this week, so we have booked Room 204 in the arts building. The room holds only 24 people; the first hour will therefore be for sopranos and altos, and the second for tenors and basses. Everyone should practise bars 32–48 beforehand. If you have not received the revised score, reply to this email and we will send it as a PDF rather than print extra copies.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What is the email mainly announcing?",
        "answer": "Temporary arrangements for a rehearsal.",
        "distractors": [
          "A change to choir membership rules.",
          "The cancellation of the choir's next concert.",
          "A request to purchase new sheet music."
        ],
        "why": "The email gives a replacement venue, divided rehearsal times and preparation instructions for one week."
      },
      {
        "kind": "inference",
        "ask": "Why has the rehearsal been divided into two parts?",
        "answer": "The temporary room has limited capacity.",
        "distractors": [
          "The four voice groups use different scores.",
          "The chapel is available for only the second hour.",
          "The committee cannot distribute the PDF to everyone."
        ],
        "why": "The room holds just 24 people, so different voice groups attend at different times."
      },
      {
        "kind": "detail",
        "ask": "What should someone do if they do not have the updated music?",
        "answer": "Reply to the committee's email.",
        "distractors": [
          "Collect a printed copy at the chapel.",
          "Ask another singer to leave the rehearsal.",
          "Wait until the next concert to receive it."
        ],
        "why": "The email invites a reply and promises the revised score in PDF form."
      }
    ]
  },
  {
    "id": "08B",
    "source": "Nina: Can you give me a lift after rehearsal? My last bus leaves before we finish.\nOmar: No problem, but I need to drop a folder at the library on the way. Meet me by the east door rather than at the car park.",
    "questions": [
      {
        "kind": "vocab",
        "ask": "What does \"give me a lift\" mean in this conversation?",
        "answer": "Take me somewhere in your vehicle.",
        "distractors": [
          "Help me carry a heavy object.",
          "Tell me how to find the bus stop.",
          "Arrange a later rehearsal time."
        ],
        "why": "Nina's last bus leaves too early, and Omar offers transport with a stop on the way."
      },
      {
        "kind": "detail",
        "ask": "Where does Omar want to meet Nina?",
        "answer": "By the east door.",
        "distractors": [
          "In the car park.",
          "At the library entrance.",
          "At the last bus stop."
        ],
        "why": "Omar explicitly replaces the car park meeting point with the east door."
      }
    ]
  },
  {
    "id": "09A",
    "source": "Campus bicycle service — price list\nBasic check $12: tyre pressure, brakes and chain inspection.\nTune-up $28: basic check plus adjustments and lubrication.\nReplacement parts: charged separately after your approval.\nDrop-off before 10 a.m. on weekdays for possible same-day collection. Bring your own lock if you plan to leave the bicycle overnight. Appointments are recommended but not required for a basic check.",
    "questions": [
      {
        "kind": "scan",
        "ask": "Which service includes adjustments to existing parts?",
        "answer": "The tune-up.",
        "distractors": [
          "The basic check.",
          "The overnight parking service.",
          "The replacement-parts purchase alone."
        ],
        "why": "The tune-up adds adjustments and lubrication to the basic inspection."
      },
      {
        "kind": "inference",
        "ask": "A technician discovers that a new chain is needed during a tune-up. What should happen before fitting it?",
        "answer": "The customer should approve the separate cost.",
        "distractors": [
          "The technician should include it in the $28 charge.",
          "The customer must book a second basic check.",
          "The technician should wait until the following weekday regardless of approval."
        ],
        "why": "Replacement parts are priced separately and require the customer's approval before work proceeds."
      },
      {
        "kind": "detail",
        "ask": "What is suggested for someone who might leave a bicycle overnight?",
        "answer": "Bring a lock.",
        "distractors": [
          "Pay for a second tune-up.",
          "Arrive after 10 a.m.",
          "Make an appointment for storage."
        ],
        "why": "Customers who leave a bicycle overnight should supply their own lock."
      }
    ]
  },
  {
    "id": "09B",
    "source": "Text from Cycle Desk: Your bicycle is ready, but the front counter closes at 5 today. If you cannot collect it by then, use the code on your ticket to open the collection cage behind the building. Please lock the cage again after leaving.",
    "questions": [
      {
        "kind": "inference",
        "ask": "What does the message indicate about collection after 5?",
        "answer": "It is possible without using the front counter.",
        "distractors": [
          "It requires a new appointment the next day.",
          "It is available only to customers who paid for storage.",
          "It requires the technician to reopen the shop."
        ],
        "why": "The ticket code provides access to the collection cage after the counter closes."
      },
      {
        "kind": "detail",
        "ask": "Where is the access code located?",
        "answer": "On the customer's ticket.",
        "distractors": [
          "On the front counter.",
          "Inside the collection cage.",
          "On a sign behind the building."
        ],
        "why": "The message tells customers to use the code printed on their ticket."
      }
    ]
  },
  {
    "id": "10A",
    "source": "University housing portal — laundry room\nMachines can be reserved for 60-minute blocks. If a booking holder has not started the machine within the first ten minutes, the reservation is released. Residents may then use the machine without booking until the next reserved block. Please report faults through the housing portal with the machine number; do not make a second booking for a machine that has stopped working.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What is the main purpose of this notice?",
        "answer": "To explain booking and use of shared washing machines.",
        "distractors": [
          "To invite residents to purchase laundry equipment.",
          "To announce that all washing machines are being replaced.",
          "To establish a new monthly housing payment."
        ],
        "why": "The notice sets the rules for reserving, releasing and reporting faults on shared machines."
      },
      {
        "kind": "inference",
        "ask": "A resident reserves a machine from 4 to 5 but arrives at 4:15. What may have happened?",
        "answer": "Another resident may have started using it.",
        "distractors": [
          "The booking may have been automatically extended to 5:15.",
          "The machine may have been reserved exclusively for another hour.",
          "The resident may have received a second booking."
        ],
        "why": "Unused reservations are released after ten minutes, allowing another resident to use the machine."
      },
      {
        "kind": "detail",
        "ask": "What information is required when reporting a fault?",
        "answer": "The machine number.",
        "distractors": [
          "The names of other users.",
          "The price of the last laundry cycle.",
          "The next resident's reservation time."
        ],
        "why": "Fault reports must identify the machine by its number."
      }
    ]
  },
  {
    "id": "10B",
    "source": "Maintenance bulletin\nLaundry room B will be unavailable on Wednesday between 8 a.m. and noon. Bookings during this period have been cancelled. Room A remains open, but additional reservations will be released online on Tuesday evening. Residents do not need to request an individual cancellation.",
    "questions": [
      {
        "kind": "detail",
        "ask": "When will extra bookings for room A become available?",
        "answer": "Tuesday evening.",
        "distractors": [
          "Wednesday at noon.",
          "Wednesday at 8 a.m.",
          "Immediately after each cancelled booking."
        ],
        "why": "The bulletin specifies Tuesday evening for releasing additional reservations."
      },
      {
        "kind": "inference",
        "ask": "What should a resident with a Wednesday 10 a.m. booking in room B do?",
        "answer": "Find another time or reserve room A when slots are released.",
        "distractors": [
          "Submit an individual cancellation before Tuesday.",
          "Use the original booking in room B.",
          "Assume the booking has automatically moved to room A."
        ],
        "why": "The original booking is cancelled, and room A bookings are offered separately rather than transferred."
      }
    ]
  },
  {
    "id": "11A",
    "source": "Volunteer fair — table assignments\nHall A: environmental groups and outdoor activities\nHall B: tutoring, language exchange and mentoring\nHall C: arts, music and media\nMeet group representatives between 11 and 3. Short introductions are scheduled every hour in Hall B; these are open to everyone regardless of which group they intend to join. Students wishing to reserve a later individual meeting should scan the code at the relevant table before leaving.",
    "questions": [
      {
        "kind": "scan",
        "ask": "Where should a student interested in helping other students learn languages go?",
        "answer": "Hall B.",
        "distractors": [
          "Hall A.",
          "Hall C.",
          "Any hall at the end of the fair."
        ],
        "why": "Language exchange and tutoring groups are assigned to Hall B."
      },
      {
        "kind": "inference",
        "ask": "Can someone interested only in music attend an introduction in Hall B?",
        "answer": "Yes, the introductions are open to all visitors.",
        "distractors": [
          "Yes, but only after reserving a meeting with a tutoring group.",
          "No, the introductions are exclusively for mentoring groups.",
          "No, unless the music group moves to Hall B."
        ],
        "why": "The notice explicitly states that interest in a particular group does not restrict attendance at introductions."
      },
      {
        "kind": "detail",
        "ask": "How can visitors arrange an individual meeting for a later date?",
        "answer": "Scan the code at the group's table.",
        "distractors": [
          "Attend all of the hourly introductions.",
          "Wait in Hall B after three.",
          "Leave their details at the main entrance."
        ],
        "why": "The instructions direct visitors to scan the relevant table's code before leaving."
      }
    ]
  },
  {
    "id": "11B",
    "source": "Mentor programme — confirmation message\nYour application is complete. Interviews are not used in the selection process. Instead, we match mentors to students according to their stated availability and subject interests. You will hear from us by Friday only if we can offer a suitable match.",
    "questions": [
      {
        "kind": "inference",
        "ask": "What does it probably mean if an applicant receives no message by Friday?",
        "answer": "A suitable match has not been offered.",
        "distractors": [
          "An interview has been scheduled for later.",
          "The application must have been incomplete.",
          "The applicant should choose a subject at random."
        ],
        "why": "Applicants are contacted only when a suitable match can be offered; silence does not establish an incomplete application."
      },
      {
        "kind": "detail",
        "ask": "Which factor is used to match mentors with students?",
        "answer": "The times mentors are available.",
        "distractors": [
          "Their performance in an interview.",
          "The order in which they visited the fair.",
          "The number of groups they joined."
        ],
        "why": "Availability and subject interests are the matching criteria stated in the confirmation."
      }
    ]
  },
  {
    "id": "12A",
    "source": "Bookshop website — click and collect\nOrders placed before 2 p.m. are usually ready by 5 p.m. on the same day. Wait for the collection email before travelling to the shop; a title shown as \"in stock\" may already be set aside for another customer. Orders are held for four working days. If you need longer, reply to your collection email before the fourth day and we will check whether an extension is possible.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What is the main subject of this webpage?",
        "answer": "How to collect books ordered online.",
        "distractors": [
          "How to sell used books to the shop.",
          "How to order books for home delivery.",
          "How the shop decides which books to stock."
        ],
        "why": "The webpage explains collection timing, confirmation, the holding period and extension requests."
      },
      {
        "kind": "inference",
        "ask": "Why should a customer wait for the collection email even if a book appears to be in stock?",
        "answer": "The available copy might already be reserved.",
        "distractors": [
          "The shop does not allow walk-in purchases.",
          "All books must be delivered from another branch.",
          "The book price may change after two o'clock."
        ],
        "why": "The displayed stock status may include a copy that has been set aside for another customer."
      },
      {
        "kind": "detail",
        "ask": "How can someone request more collection time?",
        "answer": "Reply to the collection email before the deadline.",
        "distractors": [
          "Place an identical second order after four days.",
          "Visit the shop without the confirmation email.",
          "Submit a new stock request before two o'clock."
        ],
        "why": "The shop requires an extension request through the collection email before the fourth working day."
      }
    ]
  },
  {
    "id": "12B",
    "source": "BOOKSHOP ORDER SUMMARY\nReference: B184\nEnglish learner's dictionary — paid $24\nNotebook — paid $5\nGrammar workbook — awaiting stock, no payment taken\nCollect the two ready items now or wait for a separate email about the workbook. All items may be collected together once available.",
    "questions": [
      {
        "kind": "scan",
        "ask": "How much has the customer paid so far?",
        "answer": "$29.",
        "distractors": [
          "$24.",
          "$5.",
          "Nothing."
        ],
        "why": "The two paid items cost $24 and $5; the workbook has not yet been charged."
      },
      {
        "kind": "inference",
        "ask": "What can the customer do without waiting for the workbook?",
        "answer": "Collect the dictionary and notebook.",
        "distractors": [
          "Collect all three items immediately.",
          "Request a refund of the workbook payment.",
          "Use the workbook as proof of purchase."
        ],
        "why": "The order summary says the two ready items can be collected separately before the workbook arrives."
      }
    ]
  },
  {
    "id": "13A",
    "source": "Student travel desk — rail tickets\nA return ticket is valid on the route printed on the ticket, but it does not reserve a seat. Seat reservations can be added without charge while seats are available. If your train is cancelled, you may use the next service on the same route. For a different route, ask the travel desk to approve the change before boarding. Discounts apply only when you carry a valid student card.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What does a return ticket not guarantee?",
        "answer": "A particular seat on the train.",
        "distractors": [
          "Travel on the printed route.",
          "A journey back to the original station.",
          "Access to the next service if the train is cancelled."
        ],
        "why": "The notice distinguishes a valid travel ticket from a seat reservation."
      },
      {
        "kind": "inference",
        "ask": "A cancelled train is replaced by another service taking a different route. What should the passenger do?",
        "answer": "Obtain approval before boarding the alternative route.",
        "distractors": [
          "Pay for a second seat reservation immediately.",
          "Use the alternative without asking because the original train was cancelled.",
          "Wait until the student card expires before travelling."
        ],
        "why": "Cancellation allows the next service on the same route; a different route requires prior approval."
      },
      {
        "kind": "purpose",
        "ask": "Why does the notice mention student cards?",
        "answer": "To clarify a condition of receiving the reduced fare.",
        "distractors": [
          "To explain where passengers should reserve seats.",
          "To announce that all passengers must be students.",
          "To describe a new route for university staff."
        ],
        "why": "The card is required to qualify for the student discount."
      }
    ]
  },
  {
    "id": "13B",
    "source": "Service message: The 17:20 train to Westport will depart from Platform 4 instead of Platform 2. Departure time is unchanged. The lift to Platform 4 is out of service; passengers requiring step-free access should speak to staff at the entrance before proceeding.",
    "questions": [
      {
        "kind": "scan",
        "ask": "What has changed about the 17:20 service?",
        "answer": "The departure platform.",
        "distractors": [
          "The departure time.",
          "The destination.",
          "The type of ticket accepted."
        ],
        "why": "The service message changes only the platform from 2 to 4, not the scheduled departure."
      },
      {
        "kind": "inference",
        "ask": "Who may need assistance before going to the platform?",
        "answer": "Passengers unable to use stairs.",
        "distractors": [
          "Passengers who have not reserved a seat.",
          "Passengers continuing beyond Westport.",
          "Passengers travelling with a return ticket."
        ],
        "why": "The lift is unavailable, so people who need step-free access should contact staff first."
      }
    ]
  },
  {
    "id": "14A",
    "source": "Host family — arrival instructions\nDear Alex,\nWe can collect you from Meadow Road station at 5:15 or 6:40. If you arrive between those times, take bus 6 from the station to Oak Lane; we live two doors beyond the stop. We will be out until 6:30, but the neighbour at number 18 has a key. Please let us know by Thursday which arrangement you prefer so we can plan dinner around your arrival.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Where can Alex obtain a key if the hosts are out?",
        "answer": "From the neighbour at number 18.",
        "distractors": [
          "At the bus stop on Oak Lane.",
          "From the station ticket office.",
          "From the driver of bus 6."
        ],
        "why": "The letter identifies number 18 as the neighbour holding the spare key."
      },
      {
        "kind": "inference",
        "ask": "Alex arrives at Meadow Road at 5:50 and wants to go directly to the house. What is the suggested option?",
        "answer": "Take bus 6 to Oak Lane.",
        "distractors": [
          "Wait at the station for the 5:15 pickup.",
          "Travel back to an earlier station.",
          "Ask the hosts to meet at the bus stop before 6:30."
        ],
        "why": "For arrivals between the two pickup times, the hosts suggest bus 6."
      },
      {
        "kind": "purpose",
        "ask": "Why do the hosts request a reply by Thursday?",
        "answer": "To arrange the evening meal around Alex's arrival.",
        "distractors": [
          "To reserve a seat on the train.",
          "To ask the neighbour to return the key permanently.",
          "To change the times of the local buses."
        ],
        "why": "The final sentence links the requested arrival information to dinner planning."
      }
    ]
  },
  {
    "id": "14B",
    "source": "Household note\nBreakfast ingredients are on the top shelf of the fridge. The bottom shelf is for food to be taken to the picnic tomorrow; please leave it there. Feel free to help yourself to fruit in the bowl, but save the bread on the counter for lunch.",
    "questions": [
      {
        "kind": "vocab",
        "ask": "What does \"help yourself\" mean in this note?",
        "answer": "Take some without asking permission.",
        "distractors": [
          "Prepare the fruit for someone else.",
          "Pay for the fruit before eating it.",
          "Move the fruit to a different shelf."
        ],
        "why": "The note permits the guest to take fruit freely while reserving other food for later meals."
      },
      {
        "kind": "detail",
        "ask": "Which item should be left for lunch?",
        "answer": "The bread on the counter.",
        "distractors": [
          "The fruit in the bowl.",
          "The breakfast ingredients on the top shelf.",
          "The picnic food on the bottom shelf."
        ],
        "why": "The final instruction reserves the counter bread for lunch."
      }
    ]
  },
  {
    "id": "15A",
    "source": "Photography club equipment loan — conditions\nCameras may be borrowed for up to three days. Lenses are listed separately in the reservation system, even when they are usually stored with a particular camera. Please collect your loan during the first hour of the booked period. Uncollected reservations are then released. A memory card is included for workshop use; transfer your files before returning it because cards are cleared between loans.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What is the notice primarily explaining?",
        "answer": "How to borrow and return photography equipment.",
        "distractors": [
          "How to enter the club's photography competition.",
          "How to purchase a memory card from the club.",
          "How to repair a damaged camera."
        ],
        "why": "The notice describes reservation, collection and return conditions for loans."
      },
      {
        "kind": "inference",
        "ask": "A member reserves a camera from 2 p.m. but arrives at 3:20. What may happen?",
        "answer": "The camera may have been made available to someone else.",
        "distractors": [
          "The loan will automatically start at 3:20.",
          "The member will have to buy the camera.",
          "The camera will be held until the end of the three-day period."
        ],
        "why": "Reservations are released if the equipment is not collected within the first hour."
      },
      {
        "kind": "detail",
        "ask": "Why should borrowers transfer their photographs before returning the card?",
        "answer": "The club removes files before the next loan.",
        "distractors": [
          "The camera cannot save files to a memory card.",
          "The workshop requires a printed copy of every photo.",
          "The card must be sold separately after each use."
        ],
        "why": "Cards are cleared between loans, so borrowers need to copy their work beforehand."
      }
    ]
  },
  {
    "id": "15B",
    "source": "Camera loan receipt\nCamera C12 — due Monday, 4 p.m.\nLens L07 — due Sunday, 4 p.m.\nMemory card M03 — return with camera\nContact the equipment desk before a due time if you wish to request an extension. Renewals are not automatic.",
    "questions": [
      {
        "kind": "scan",
        "ask": "Which item has the earlier return deadline?",
        "answer": "Lens L07.",
        "distractors": [
          "Camera C12.",
          "Memory card M03.",
          "All three items are due together."
        ],
        "why": "The lens is due Sunday, while the camera and card are due Monday."
      },
      {
        "kind": "inference",
        "ask": "What should a borrower do to request keeping the lens until Monday?",
        "answer": "Contact the desk before Sunday at 4 p.m.",
        "distractors": [
          "Wait until collecting the camera on Monday.",
          "Return the memory card separately on Sunday.",
          "Assume the lens follows the camera's due time."
        ],
        "why": "The lens has its own deadline, and an extension must be requested before it passes."
      }
    ]
  },
  {
    "id": "16A",
    "source": "Potluck sign-up — community hall\nChoose one category on the online form: main dish, side dish or dessert. We already have enough desserts, but we still need three vegetarian main dishes. Please list the ingredients of your dish on the form, including ingredients in sauces. The hall provides plates and eating utensils; each contributor should bring whatever is needed to serve their own dish. Drinks will be provided by the organisers.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What are organisers particularly asking contributors to provide?",
        "answer": "Vegetarian main dishes.",
        "distractors": [
          "Additional desserts.",
          "Drinks for all guests.",
          "Plates and eating utensils."
        ],
        "why": "The notice says desserts are already covered and identifies three vegetarian main dishes still needed."
      },
      {
        "kind": "detail",
        "ask": "Which information should contributors enter on the form?",
        "answer": "Ingredients, including those in sauces.",
        "distractors": [
          "The price of the plates they bring.",
          "The number of drinks they expect to consume.",
          "A list of everyone attending the event."
        ],
        "why": "The form requires ingredient information for each dish, specifically including sauces."
      },
      {
        "kind": "inference",
        "ask": "A guest brings a large bowl of salad. What should the guest probably bring with it?",
        "answer": "A utensil for serving the salad.",
        "distractors": [
          "A supply of plates for all guests.",
          "A separate drink for each attendee.",
          "Three additional desserts."
        ],
        "why": "The hall provides eating utensils, but contributors supply equipment needed to serve their dishes."
      }
    ]
  },
  {
    "id": "16B",
    "source": "Meg: The desserts have been covered, so can you bring a salad instead of a cake?\nAri: Sure, but I'm running late. I'll arrive at 6:20.\nMeg: No worries. We'll leave a space on the side-dish table. The hot food will be served at six.",
    "questions": [
      {
        "kind": "vocab",
        "ask": "What does \"have been covered\" mean here?",
        "answer": "Enough desserts have already been arranged.",
        "distractors": [
          "Desserts have been placed under a lid.",
          "Desserts have been paid for by Ari.",
          "Desserts have been removed from the menu."
        ],
        "why": "Meg asks for salad instead because the dessert category is already sufficiently supplied."
      },
      {
        "kind": "inference",
        "ask": "What will probably happen before Ari arrives?",
        "answer": "The hot food will begin to be served.",
        "distractors": [
          "The side-dish table will be removed.",
          "Meg will leave with the desserts.",
          "The event will be postponed until 6:20."
        ],
        "why": "Hot food is scheduled for six, twenty minutes before Ari's arrival."
      }
    ]
  },
  {
    "id": "17A",
    "source": "Repair café — booking webpage\nOur volunteers can help with small household items, clothing and bicycles. Book one item per appointment and describe the problem in advance; this helps us match you with the right volunteer. Repairs are attempted at the event, but success cannot be guaranteed. If spare parts are needed, the volunteer may recommend what to obtain for a later appointment. We do not sell replacement parts at the café.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What is the webpage mainly doing?",
        "answer": "Explaining what to expect from a repair appointment.",
        "distractors": [
          "Advertising replacement parts for sale.",
          "Recruiting paid repair technicians.",
          "Promising completed repairs for every visitor."
        ],
        "why": "The page describes booking, matching volunteers and the limits of the service."
      },
      {
        "kind": "inference",
        "ask": "Someone has both a broken lamp and a bicycle with a fault. What should the person do?",
        "answer": "Book a separate appointment for each item.",
        "distractors": [
          "Describe only one problem and bring both items to the same appointment.",
          "Buy replacement parts from the café before booking.",
          "Wait until a volunteer guarantees both repairs."
        ],
        "why": "The booking rule permits just one item in each appointment."
      },
      {
        "kind": "detail",
        "ask": "What may a volunteer do if a new part is required?",
        "answer": "Suggest what the visitor should obtain for a later visit.",
        "distractors": [
          "Sell the part at the café.",
          "Replace the entire item free of charge.",
          "Cancel all subsequent appointments."
        ],
        "why": "Volunteers may recommend parts to obtain elsewhere, since the café does not sell them."
      }
    ]
  },
  {
    "id": "17B",
    "source": "Appointment confirmation: 10:30, Saturday. Please arrive five minutes early. If you cannot attend, use the cancellation link in this message. We have a waiting list, so even a same-day cancellation is useful. Do not book a second slot simply to change your arrival time; contact the organiser instead.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "Why does the message encourage cancellation even on the day of the event?",
        "answer": "It may allow someone on the waiting list to attend.",
        "distractors": [
          "It guarantees the original visitor a refund.",
          "It gives the organiser time to buy replacement parts.",
          "It allows the café to open later."
        ],
        "why": "The message connects released appointment slots with people waiting for an opportunity to attend."
      },
      {
        "kind": "detail",
        "ask": "How should a visitor request a different arrival time?",
        "answer": "Contact the organiser.",
        "distractors": [
          "Make an additional booking.",
          "Use the cancellation link without informing anyone.",
          "Arrive whenever another slot appears free."
        ],
        "why": "The final sentence instructs visitors to contact the organiser rather than book a second slot."
      }
    ]
  },
  {
    "id": "18A",
    "source": "Ferry schedule — island route\nOUTBOUND: 09:00 / 11:30 / 15:00\nRETURN: 10:15 / 13:00 / 17:30\nBicycle spaces must be reserved separately from passenger tickets. Passengers travelling without bicycles do not need a reservation on weekdays. On Saturdays, the 11:30 outbound service carries reserved passengers only. Please arrive at least 15 minutes before your departure if you have reserved a bicycle space.",
    "questions": [
      {
        "kind": "scan",
        "ask": "Which departure takes passengers from the island back at the latest listed time?",
        "answer": "17:30.",
        "distractors": [
          "15:00.",
          "13:00.",
          "11:30."
        ],
        "why": "The return schedule lists 17:30 as its last departure."
      },
      {
        "kind": "inference",
        "ask": "Can a passenger without a reservation use the 11:30 outbound ferry on Saturday?",
        "answer": "No, that particular service requires a reservation.",
        "distractors": [
          "Yes, provided the passenger does not bring a bicycle.",
          "Yes, if the passenger arrives 15 minutes early.",
          "No, because all Saturday services carry bicycles only."
        ],
        "why": "The Saturday 11:30 exception applies to passengers generally, not just cyclists."
      },
      {
        "kind": "detail",
        "ask": "What must someone travelling with a bicycle reserve?",
        "answer": "A bicycle space in addition to the passenger ticket.",
        "distractors": [
          "Only a passenger ticket with a return journey.",
          "A seat on the previous ferry.",
          "An overnight storage locker."
        ],
        "why": "The notice says bicycle spaces require separate reservations."
      }
    ]
  },
  {
    "id": "18B",
    "source": "Island visitor centre — sign\nThe coastal trail is closed beyond Marker 8 while steps are being repaired. To reach the lighthouse, follow the inland route from Marker 6. This adds approximately 20 minutes to the walk. The lighthouse café remains open as usual.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Where should lighthouse visitors leave the coastal trail?",
        "answer": "At Marker 6.",
        "distractors": [
          "At Marker 8.",
          "At the lighthouse café.",
          "At the first repaired step."
        ],
        "why": "The alternative inland route begins at Marker 6, before the closure beyond Marker 8."
      },
      {
        "kind": "inference",
        "ask": "What should someone planning to visit the lighthouse allow for?",
        "answer": "A longer walking time than usual.",
        "distractors": [
          "A different café opening time.",
          "A ferry reservation for the inland route.",
          "The closure of every route to the lighthouse."
        ],
        "why": "The sign says the alternative adds about twenty minutes but the destination remains accessible."
      }
    ]
  },
  {
    "id": "19A",
    "source": "Language exchange — Wednesday programme\n18:00–18:15: registration and name badges\n18:15–19:00: timed conversations, changing partners every ten minutes\n19:00–19:15: break\n19:15–20:00: optional conversation groups\nWrite the language you wish to practise on the front of your badge and the language you can help others with on the back. Beginners are welcome. Visitors who arrive after registration should ask a host to assign them to a group rather than interrupt a conversation.",
    "questions": [
      {
        "kind": "scan",
        "ask": "When can participants choose to join a conversation group without the timed changes?",
        "answer": "At 19:15.",
        "distractors": [
          "At 18:00.",
          "At 18:15.",
          "At 19:00."
        ],
        "why": "The optional conversation groups begin after the break at 19:15."
      },
      {
        "kind": "inference",
        "ask": "A visitor arrives at 18:40. What should the visitor do?",
        "answer": "Ask a host to find an appropriate group.",
        "distractors": [
          "Join any pair during its conversation.",
          "Wait outside until the event ends.",
          "Write a new schedule for the timed rounds."
        ],
        "why": "The instructions specifically tell late arrivals to ask a host rather than interrupt ongoing conversations."
      },
      {
        "kind": "detail",
        "ask": "What information goes on the back of a badge?",
        "answer": "A language the wearer can help others practise.",
        "distractors": [
          "The language the wearer wants to learn.",
          "The time when the wearer arrived.",
          "The name of the assigned group."
        ],
        "why": "The notice distinguishes the desired practice language on the front from the language offered on the back."
      }
    ]
  },
  {
    "id": "19B",
    "source": "Online message from a conversation partner: Hi! I enjoyed our chat yesterday. I'm happy to meet again, but my schedule is up in the air until Friday. Could we leave the exact time open for now? I'll message you when I know more.",
    "questions": [
      {
        "kind": "vocab",
        "ask": "What does \"up in the air\" mean here?",
        "answer": "Not yet decided.",
        "distractors": [
          "Completely full for the month.",
          "Already cancelled.",
          "Dependent on air travel."
        ],
        "why": "The writer cannot yet confirm a time and expects to know more by Friday."
      },
      {
        "kind": "purpose",
        "ask": "What is the writer asking the recipient to do?",
        "answer": "Delay choosing a specific meeting time.",
        "distractors": [
          "Cancel the next conversation permanently.",
          "Meet on Friday without further confirmation.",
          "Arrange a different language partner."
        ],
        "why": "The writer wants to meet again but asks to leave the timing open temporarily."
      }
    ]
  },
  {
    "id": "20A",
    "source": "Charity run — volunteer instructions\nRegistration opens at 8:00 and closes at 9:15. Volunteers assigned to the water stations should collect their supplies before 8:45; anyone arriving later must report to the information desk for an available task. Keep the final box of cups sealed until the second group of runners starts. All station leaders must return unused supplies to the main tent after the last runner passes.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What should a volunteer who arrives at 8:50 do?",
        "answer": "Report to the information desk.",
        "distractors": [
          "Collect supplies directly from a water station.",
          "Wait until registration closes before reporting.",
          "Open the final box of cups immediately."
        ],
        "why": "The instructions assign arrivals after 8:45 to the information desk for a remaining task."
      },
      {
        "kind": "inference",
        "ask": "Why should the final box of cups stay sealed at first?",
        "answer": "To keep supplies available for later runners.",
        "distractors": [
          "To ensure only station leaders receive drinks.",
          "To prevent the registration team from opening.",
          "To allow unused cups to be returned before the race."
        ],
        "why": "The box is reserved until the second group starts, ensuring that later runners have cups."
      },
      {
        "kind": "purpose",
        "ask": "What is the main purpose of these instructions?",
        "answer": "To coordinate volunteers and supplies during the run.",
        "distractors": [
          "To explain the route to race participants.",
          "To advertise a later training session.",
          "To ask runners to bring their own water."
        ],
        "why": "The notice sets volunteer arrival, assignment, supply and return procedures."
      }
    ]
  },
  {
    "id": "20B",
    "source": "Donation record — charity run\nCash received: $86\nOnline donations recorded: $124\nEvent expenses paid from a separate grant: $30\nThe amounts above do not include donations pledged but not yet received. The total collected will be reported at the end of the week.",
    "questions": [
      {
        "kind": "scan",
        "ask": "How much has been received in donations so far?",
        "answer": "$210.",
        "distractors": [
          "$180.",
          "$240.",
          "$124."
        ],
        "why": "The received donations are $86 plus $124; the separate grant-funded expenses do not reduce these figures."
      },
      {
        "kind": "detail",
        "ask": "Which donations are excluded from the current record?",
        "answer": "Amounts promised but not yet paid.",
        "distractors": [
          "Cash placed in the collection box.",
          "Donations paid online.",
          "Donations received before the event."
        ],
        "why": "The record explicitly excludes pledges that have not yet been received."
      }
    ]
  },
  {
    "id": "21A",
    "source": "Apartment notice — parcel lockers\nWhen a delivery is placed in a locker, you will receive a message containing a collection code. Codes are valid for 48 hours. After that, uncollected parcels are moved to the building office, which is open from 9 to 5 on weekdays. If someone else collects a parcel on your behalf, send them the code privately. Do not leave it on the public noticeboard.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How long can a parcel be collected directly from its locker using the code?",
        "answer": "48 hours.",
        "distractors": [
          "Until the next weekday morning.",
          "Seven days.",
          "Until the building office closes that day."
        ],
        "why": "The notice gives a 48-hour validity period for locker collection codes."
      },
      {
        "kind": "inference",
        "ask": "A parcel was placed in a locker on Friday morning and remains uncollected on Monday afternoon. Where should the resident enquire?",
        "answer": "At the building office.",
        "distractors": [
          "At the public noticeboard.",
          "At the original locker using the expired code.",
          "At the building entrance outside office hours."
        ],
        "why": "The 48-hour period has passed, so the parcel should have been moved to the office."
      },
      {
        "kind": "purpose",
        "ask": "Why does the notice warn against posting codes publicly?",
        "answer": "To prevent someone without permission from collecting a parcel.",
        "distractors": [
          "To make delivery messages easier to read.",
          "To ensure parcels are collected only by office staff.",
          "To keep the noticeboard free of advertising."
        ],
        "why": "A collection code enables access to a parcel, so it should be shared only with an authorised collector."
      }
    ]
  },
  {
    "id": "21B",
    "source": "Building office — collection slip\nParcel ID: P208\nRecipient: Jordan Lee\nReady for collection: Tuesday, 9 a.m.\nBring a photo ID. A person collecting for you must bring their own ID and a written authorisation from you. The expired locker code alone is not sufficient.",
    "questions": [
      {
        "kind": "detail",
        "ask": "What must an authorised collector bring besides their own identification?",
        "answer": "Written permission from Jordan.",
        "distractors": [
          "The original delivery receipt from the shop.",
          "A new locker code.",
          "A copy of the building's opening schedule."
        ],
        "why": "The slip requires written authorisation in addition to the collector's own ID."
      },
      {
        "kind": "inference",
        "ask": "Can Jordan's friend collect the parcel using only the expired code?",
        "answer": "No, the office requires identification and authorisation.",
        "distractors": [
          "Yes, provided the friend arrives before noon.",
          "Yes, because the parcel ID replaces identification.",
          "No, because third-party collection is never permitted."
        ],
        "why": "The slip allows collection by another person under conditions and states the expired code alone is insufficient."
      }
    ]
  },
  {
    "id": "22A",
    "source": "Community mural project — design survey\nWe have received four designs for the wall beside the cycle path. Images of all four are displayed in the community hall until Sunday. Please vote for your preferred design using the numbered form. You may also suggest a small change, such as a different colour, but entirely new designs cannot be considered at this stage. The winning design will be announced on Tuesday; painting is planned for the following weekend, weather permitting.",
    "questions": [
      {
        "kind": "purpose",
        "ask": "What is the main purpose of the survey?",
        "answer": "To gather preferences on the existing mural proposals.",
        "distractors": [
          "To invite artists to submit entirely new proposals.",
          "To announce the winning design.",
          "To recruit professional painters for the cycle path."
        ],
        "why": "The survey invites residents to vote for one of four designs and optionally suggest a minor modification."
      },
      {
        "kind": "detail",
        "ask": "Which suggestion can still be considered?",
        "answer": "Changing a colour in a submitted design.",
        "distractors": [
          "Replacing all four proposals with a new one.",
          "Moving the vote to the following weekend.",
          "Painting a completely different wall."
        ],
        "why": "The notice permits small adjustments such as colour changes, not entirely new proposals."
      },
      {
        "kind": "inference",
        "ask": "Why might painting take place later than planned?",
        "answer": "Weather may prevent work on the scheduled weekend.",
        "distractors": [
          "The voting deadline has not yet been chosen.",
          "The cycle path will close permanently on Tuesday.",
          "All four designs must be painted before the winner is chosen."
        ],
        "why": "The phrase weather permitting indicates that the painting date depends on suitable conditions."
      }
    ]
  },
  {
    "id": "22B",
    "source": "Dan: The lettering looks fine on paper, but I think the drainpipe will get in the way.\nMae: Good point. Let's shift the words to the left before we transfer the outline to the wall. We can check it again on site tomorrow.",
    "questions": [
      {
        "kind": "vocab",
        "ask": "What does Dan mean by \"get in the way\"?",
        "answer": "Obstruct part of the lettering.",
        "distractors": [
          "Help support the paper design.",
          "Make the wall easier to paint.",
          "Mark the location of the cycle path."
        ],
        "why": "Dan is concerned that the physical drainpipe could block the words when the design is transferred."
      },
      {
        "kind": "detail",
        "ask": "What does Mae suggest changing?",
        "answer": "The position of the words.",
        "distractors": [
          "The colour of the drainpipe.",
          "The day when the voting ends.",
          "The location of the entire mural."
        ],
        "why": "Mae proposes moving the lettering left to avoid the obstruction."
      }
    ]
  },
  {
    "id": "23A",
    "source": "Farm produce subscription — collection page\nChoose one weekly collection window: Thursday 4–7 p.m. or Saturday 10 a.m.–1 p.m. You can switch windows by noon on Wednesday through your account. Boxes not collected in the selected window are donated locally unless you have arranged a later pickup in advance. If you do not need a box for a particular week, pause your subscription before the Sunday preceding that week to avoid being charged.",
    "questions": [
      {
        "kind": "detail",
        "ask": "By when must subscribers change their collection window for the week?",
        "answer": "Noon on Wednesday.",
        "distractors": [
          "Thursday at 4 p.m.",
          "Saturday at 1 p.m.",
          "Sunday evening after collection."
        ],
        "why": "The page specifies a Wednesday noon deadline for switching windows."
      },
      {
        "kind": "inference",
        "ask": "A subscriber misses the Saturday window without making other arrangements. What is likely to happen?",
        "answer": "The box will be donated.",
        "distractors": [
          "The box will be kept until the following Thursday.",
          "The subscription will automatically end.",
          "The subscriber will automatically receive a refund."
        ],
        "why": "Uncollected boxes are donated unless a later pickup has been arranged in advance."
      },
      {
        "kind": "purpose",
        "ask": "Why does the page mention the preceding Sunday?",
        "answer": "To explain the deadline for avoiding a weekly charge.",
        "distractors": [
          "To announce an additional Sunday collection window.",
          "To describe when donations are delivered.",
          "To specify the day when all subscriptions are renewed."
        ],
        "why": "The pause deadline falls on the Sunday before the relevant week and determines whether the charge is avoided."
      }
    ]
  },
  {
    "id": "23B",
    "source": "Order details — weekly farm box\nStandard box: $18\nExtra eggs: $4\nReusable crate deposit: $6 (first collection only)\nTotal due today: $28\nBring back the empty crate next week and take another without paying a second deposit. The deposit is refunded when you return your final crate.",
    "questions": [
      {
        "kind": "scan",
        "ask": "How much should the same order cost next week if the customer exchanges the crate?",
        "answer": "$22.",
        "distractors": [
          "$28.",
          "$18.",
          "$24."
        ],
        "why": "The recurring items total $22; the $6 crate deposit is paid only once if the crate is exchanged."
      },
      {
        "kind": "detail",
        "ask": "When can the customer receive the deposit back?",
        "answer": "When returning the final crate.",
        "distractors": [
          "When exchanging any crate for a new one.",
          "Immediately after paying for the eggs.",
          "Only if the order contains no produce."
        ],
        "why": "The notice distinguishes a deposit-free weekly exchange from the final return, when the deposit is refunded."
      }
    ]
  },
  {
    "id": "24A",
    "source": "Film society — event listing\nFriday screening: doors 6:30 p.m.; film starts 7:00; discussion from 8:45.\nMembers may reserve one guest ticket at the reduced rate by Thursday evening. A limited number of full-price tickets will be sold at the door. If you cannot use a reserved ticket, release it online before 6 p.m. on Friday. The discussion is optional and will take place in the same room immediately after the film.",
    "questions": [
      {
        "kind": "detail",
        "ask": "How can a member obtain a reduced-price guest ticket?",
        "answer": "Reserve it by Thursday evening.",
        "distractors": [
          "Buy it at the door on Friday.",
          "Join the discussion after the screening.",
          "Release the member's own ticket at six."
        ],
        "why": "The listing offers the reduced guest price only through advance reservation by Thursday evening."
      },
      {
        "kind": "inference",
        "ask": "What can a visitor who has no reservation try to do?",
        "answer": "Buy a full-price ticket at the door if one remains.",
        "distractors": [
          "Attend the film free after the discussion starts.",
          "Reserve an unlimited number of discounted tickets at seven.",
          "Enter only if another visitor leaves before the film."
        ],
        "why": "The listing says a limited supply of full-price door tickets will be available."
      },
      {
        "kind": "purpose",
        "ask": "Why are members asked to release unused reservations?",
        "answer": "To make those places available to other visitors.",
        "distractors": [
          "To change the film's starting time.",
          "To register members for the optional discussion.",
          "To obtain a reduced price for a second film."
        ],
        "why": "Releasing a reservation before the deadline allows another person to use the available place."
      }
    ]
  },
  {
    "id": "24B",
    "source": "Message from the projection team: The subtitles for tonight's film are available only in English. We have checked the sound, but the portable speaker in the lobby is not working. Announcements before the screening will be made inside the main room instead.",
    "questions": [
      {
        "kind": "detail",
        "ask": "Where will the pre-screening announcements take place?",
        "answer": "Inside the main room.",
        "distractors": [
          "In the lobby.",
          "Outside the building.",
          "At the ticket collection desk."
        ],
        "why": "The team has moved announcements to the screening room because the lobby speaker is not working."
      },
      {
        "kind": "inference",
        "ask": "What can a visitor reasonably conclude about the screening?",
        "answer": "The lobby speaker problem does not necessarily affect the film's sound.",
        "distractors": [
          "The film has been cancelled because all speakers are broken.",
          "Subtitles are available in several languages.",
          "Visitors must wait in the lobby for the announcements."
        ],
        "why": "The team reports checking the film's sound and identifies a separate faulty portable speaker in the lobby."
      }
    ]
  }
];
const readingPracticeForms = readingPracticeFormsAcademic16.map(form=>form.slice());
for(const card of reviewedDailyPackage18){
  const form=Number(card.id.slice(0,2))-1,offset=card.id.endsWith("A")?30:33;
  const entries=card.questions.map(({ask,answer,distractors,why},slot)=>{
    const options=[answer,...distractors];
    const rotation=(form*5+offset+slot)%4;
    options.push(...options.splice(0,rotation));
    return {type:"Read in Daily Life",source:card.source,ask,options,answer,why};
  });
  readingPracticeForms[form].splice(offset,entries.length,...entries);
}
