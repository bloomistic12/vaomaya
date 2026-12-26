// The UI consumes four topics, each with four intentions.
type SenseIndex = 0 | 1 | 2 | 3 | 4 | 5;
type Intention = [
  choice: string,
  title: string,
  reflection: string,
  practice: string,
  sense: SenseIndex,
];
type Topic = [
  title: string,
  iconPath: string,
  first: Intention,
  second: Intention,
  third: Intention,
  fourth: Intention,
];
type Four<T> = [T, T, T, T];
const heartAreas: Four<string> = [
  'Health and Inner Well-being',
  'Love and Relationships',
  'Wealth and Abundance',
  'Career and Life Purpose',
];
const readings: Four<Topic> = [
  [
    'My thoughts keep me awake',
    'M19 16A9 9 0 0 1 8 4a9 9 0 1 0 11 12ZM17 2v8m-4-4h8',
    [
      'Quiet the endless cycle of overthinking and emotional restlessness',
      'A resting place for thoughts',
      'Which thought keeps asking for an answer tonight?',
      'Write it down and close the notebook. Listen for the softest sound in the room.',
      1,
    ],
    [
      'Release the invisible weight of unresolved emotions',
      'A feeling left unspoken',
      'What feeling has been waiting for a name?',
      'Rest a hand over the heart. Finish the sentence “What still hurts is…” in private.',
      3,
    ],
    [
      'Rediscover restful sleep and peaceful mornings',
      'A gentler dawn',
      'What could make the first few minutes of morning feel peaceful?',
      'Tonight, leave a favourite cup by the kettle. Tomorrow, savour the first sip before checking messages.',
      4,
    ],
    [
      'Restore harmony between mind, body, and soul',
      'Three voices within',
      'What does the body need? What occupies the mind? What does the soul long for?',
      'Write one word for each. Let the three words guide one small choice today.',
      5,
    ],
  ],
  [
    'I long for closeness again',
    'M12 20C-8 7 7 -1 12 7C17 -1 32 7 12 20Z',
    [
      'Heal the emotional distance that silence has created',
      'An opening in the silence',
      'Which shared memory still brings a smile?',
      'If it feels safe, share that memory and leave a little space to listen.',
      1,
    ],
    [
      'Release past hurts and recurring relationship patterns',
      'A new ending',
      'When a familiar hurt returns, what usually happens next?',
      'Write out the familiar exchange. Change one line to express a need or a boundary.',
      0,
    ],
    [
      'Rebuild trust, understanding and emotional intimacy',
      'A promise small enough to keep',
      'What would make an honest conversation feel safer?',
      'Agree on a few uninterrupted minutes together. Take turns reflecting back what was heard.',
      1,
    ],
    [
      'Feel loved, valued and deeply connected again',
      'The language of care',
      'Which small gesture has felt most like love?',
      'Name that gesture to someone close. Ask what makes them feel cherished, too.',
      5,
    ],
  ],
  [
    'Money worries steal my peace',
    'M12 2C4 8 4 14 12 19C20 14 20 8 12 2ZM12 20Q2 20 2 9Q11 11 12 20Q22 20 22 9Q13 11 12 20Z',
    [
      'Break free from the constant fear of financial uncertainty',
      'A little solid ground',
      'Which part of the worry is a fact, and which part is a possibility?',
      'Draw two columns for facts and fears. Check one detail, such as the date of a bill.',
      0,
    ],
    [
      'Understand why money comes in but never seems to stay',
      'Where money goes',
      'Which everyday expenses tend to pass unnoticed?',
      'Look at the last seven days without judgement. Circle one recurring expense worth a closer look.',
      0,
    ],
    [
      'Release deep-rooted beliefs around scarcity and self-worth',
      'An inherited story',
      'Whose voice comes to mind when the words “never enough” arise?',
      'Recall one early lesson about money. Write a kinder sentence about what makes a person valuable.',
      5,
    ],
    [
      'Find clarity, confidence and a greater sense of financial security',
      'A steadier week',
      'What would make the coming week feel more manageable?',
      'Feel both feet on the floor. Choose one money task and set a time for it on the calendar.',
      3,
    ],
  ],
  [
    'I’ve lost my sense of purpose at work',
    'M12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9Z M12 9v6M9 12h6',
    [
      'Understand why my success no longer feels fulfilling',
      'Beyond the achievement',
      'Which part of a recent success felt meaningful before anyone noticed?',
      'Write down the moment that mattered and the value it honoured.',
      5,
    ],
    [
      'Find clarity amidst career confusion and stagnation',
      'A small experiment',
      'Which possible direction keeps returning to mind?',
      'Picture an ordinary day in that role. Ask someone doing the work about one part of that day.',
      0,
    ],
    [
      'Rediscover forgotten passions and hidden strengths',
      'A spark worth following',
      'What activity once made hours disappear?',
      'Pick up a familiar tool, book or instrument. Spend ten minutes exploring without a goal.',
      3,
    ],
    [
      'Align professional aspirations with a deeper calling',
      'Work in service of a calling',
      'Whose life might feel a little easier because of this work?',
      'Say the next career goal aloud. Add “so that…” and listen for the reason that rings true.',
      1,
    ],
  ],
];
