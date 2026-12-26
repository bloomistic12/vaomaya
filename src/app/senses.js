let pathIndex = 0,
  petal = 0,
  method = 0;
const paths = [
  [
    'When did I last feel unhurried?',
    'Bring one detail back tonight.',
    [
      'Rest your eyes on the softest colour nearby. Trace the edges of that colour slowly.',
      'Listen for a bird call or a sound in the distance. Let it fade completely before you listen for another.',
      'Recall the smell of a familiar room where you could rest. Notice which detail comes back first.',
      'Let the chair support your weight. Uncurl your fingers and feel the surface beneath them.',
      'Take a small sip of water. Notice the moment the coolness disappears.',
    ],
    [
      'Use the image on a tarot card to find a detail that suggests rest. Where could it fit into your day?',
      'Explore lunar symbolism as a way to talk about the rhythm of your week. Which part feels crowded?',
      'Use a personally meaningful number to choose a small, repeatable pause in your routine.',
    ],
  ],
  [
    'What am I hoping they’ll hear?',
    'Try finishing the sentence “What I’d like you to understand is…” in your own words.',
    [
      'Look at the space between two objects. Imagine giving each person that much room to speak.',
      'Say a sentence you’ve been holding back, quietly to yourself. Listen to the tone as well as the words.',
      'Imagine a familiar meal shared with someone you trust. Recall its aroma and what helped you feel welcome.',
      'Hold the edge of your sleeve gently. Notice how little pressure it takes to keep hold of it.',
      'Let a sip of water give you a moment of silence. Imagine leaving that same pause before you reply.',
    ],
    [
      'One card stands for words waiting to be spoken, the other for what feels possible to hear. What stands out in each image?',
      'Use Mercury as a symbol for communication. Recall a moment when you felt understood and explore why.',
      'Choose a meaningful date. What needs have changed since then?',
    ],
  ],
  [
    'What does enough feel like to me?',
    'Name something you own that serves you well.',
    [
      'Find an object you use every day. Notice the marks that show how well it has served you.',
      'Listen to an ordinary sound you enjoy for free. Notice what it adds to your day.',
      'Recall the smell of a simple pleasure, perhaps fresh tea. What part of the experience do you value?',
      'Turn a coin or key between your fingers. Notice its weight, texture and temperature.',
      'Take a sip of a familiar drink and notice one detail you would miss if you rushed.',
    ],
    [
      'Look for a symbol of security in a card and describe what it means in your own life.',
      'Explore Venus as a symbol of values. Which everyday choices reflect what you treasure?',
      'Choose a number linked to a milestone. What else might count as progress?',
    ],
  ],
  [
    'Which part of my work still feels like me?',
    'Make time for one task you’d gladly repeat.',
    [
      'Look beyond your screen to the farthest point you can see. Picture the setting of a satisfying working day.',
      'Say your name without your job title. Say one thing you love doing and listen to how your voice changes.',
      'Imagine the scent of a place where you do your best thinking. Recall what else makes that place work.',
      'Pick up a tool you use for work. Notice how it fits your hand and remember a skill you learned with it.',
      'Take a slow sip away from your desk. Recall the last time you finished work with a sense of satisfaction.',
    ],
    [
      'Compare two card images as possible directions. Name one aspect of each you would like to try.',
      'Use Saturn as a symbol of commitment. Explore which responsibility you would choose again today.',
      'Recall two turning points at work. What mattered most each time? What matters now?',
    ],
  ],
];
const methods = ['Tarot', 'Astrology', 'Numerology', 'Aromatherapy', 'Mantra meditation'];
const morePractices = [
  'Recall a familiar fragrance. Let the first memory it brings to mind unfold.',
  'Repeat \u201cI am here\u201d softly three times. Listen to the silence between the words.',
];
function sessionMethods() {
  const options = pick('Method', 'sessionMethod', methods, method);
  const split = options.indexOf('<label><input type="radio" name="sessionMethod" value="3"');
  return (
    options.slice(0, split) +
    '<button type="button" id="moreModes" aria-expanded="' +
    (method >= 3) +
    '" aria-controls="moreMethods" onclick="const group=document.getElementById(&quot;moreMethods&quot;);group.hidden=!group.hidden;this.setAttribute(&quot;aria-expanded&quot;,!group.hidden)">More</button><div id="moreMethods" ' +
    (method < 3 ? 'hidden' : '') +
    '>' +
    options.slice(split, -11) +
    '</div></fieldset>'
  );
}
$('choices').innerHTML = areas
  .map((a, i) => '<button onclick="selectPath(' + i + ')">' + a + '</button>')
  .join('');
paths.push([
  'Who do I want my business to serve?',
  'Name one client you would love to help.',
  [],
  [
    'Look for a symbol of service in a card. Who would welcome that gift?',
    'Use Jupiter as a symbol of growth. Where could you grow without losing your values?',
    'Choose a number that represents a meaningful milestone. What will it change for your clients?',
  ],
]);
const rites = [
  'Trace a mandala from the outer circle to its centre. With each ring, let one thought rest.',
  'Begin with the mantra “I am here”. Say it three times, a little softer each time. Listen to the silence that follows.',
  'Imagine the scent of a rose. As the petals open, what feeling comes to mind?',
  'Hold a smooth stone like a talisman. Give it one intention and carry it as a reminder.',
  'Before the first sip of tea, offer a silent blessing. Notice how the flavour changes as the warmth fades.',
  'Close your eyes and ask the question above. Let an image or word arise. Write it down and see how it feels tomorrow.',
];
const cues = [
  [
    'What can wait until tomorrow?',
    'Leave one quiet minute between tasks.',
    'When did I last feel this ease?',
    'Let the stone be a reminder to pause.',
    'Give yourself the rest of this cup without multitasking.',
    'What would feel kind tonight?',
  ],
  [
    'Picture two circles meeting. What belongs to me alone?',
    'What could I say more gently?',
    'Which shared memory still brings a smile?',
    'What boundary might protect this connection?',
    'Recall a meal shared in easy company.',
    'What do I most need the other person to hear?',
  ],
  [
    'Which expense reflects something I value?',
    'Say one worry aloud, then name one fact to check.',
    'What simple pleasure already feels abundant?',
    'Which commitment matters most today?',
    'What brought joy today without costing a thing?',
    'Which money question needs more information?',
  ],
  [
    'Picture the part of work that still feels meaningful.',
    'Say only the name, leaving out the job title. What word comes next?',
    'Recall a place where ideas came easily.',
    'Which skill would I love to use again?',
    'Which part of the working day deserves more time?',
    'Which direction feels worth exploring first?',
  ],
  [
    'Picture one person this work might help.',
    'Describe the work in one sentence. Does it feel true?',
    'What feeling might a client remember?',
    'Which promise can I keep this week?',
    'Which small success deserves a moment of gratitude?',
    'What might be worth asking a client before trying a new idea?',
  ],
];
paths.forEach((p, i) => (p[2] = cues[i]));
const icons = [
  'M2 12Q12 -3 22 12Q12 27 2 12Z M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
  'M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4',
  'M12 21Q-3 15 3 7Q12 10 12 21Q12 10 21 7Q27 15 12 21M8 10Q8 6 12 2Q16 6 16 10',
  'M7 13V6a1.5 1.5 0 0 1 3 0v5V3a1.5 1.5 0 0 1 3 0v8V5a1.5 1.5 0 0 1 3 0v7V8a1.5 1.5 0 0 1 3 0v8Q18 23 12 22Q8 22 5 16L2 11Q3 8 7 13Z',
  'M3 9H18Q18 19 11 19H10Q3 19 3 9M18 10Q26 11 17 16M3 22H20M8 6Q5 4 8 2M13 6Q10 4 13 2',
  'M12 1Q13 11 22 12Q13 13 12 23Q11 13 2 12Q11 11 12 1ZM5 2v5M2.5 4.5h5M19 17v5M16.5 19.5h5',
];
const leafTones = [
  ['#ffcd65', '#80480d'],
  ['#83d9dc', '#08545b'],
  ['#c4a3ee', '#573879'],
  ['#99d79f', '#18533c'],
  ['#ffaa73', '#803c19'],
  ['#98baf6', '#30497b'],
];
function leafArt(i) {
  const [tint, ink] = leafTones[i];
  return `<svg class="leafArt" aria-hidden="true" viewBox="0 0 80 110">
 <defs><radialGradient id="wash${i}" r="64%"><stop stop-color="#fffdf1"/><stop offset=".46" stop-color="${tint}" stop-opacity=".65"/><stop offset="1" stop-color="${tint}"/></radialGradient></defs>
 <path class="petalSkin" fill="url(#wash${i})" stroke="#b38a45" stroke-width=".6" d="M40 1C33 13 2 21 2 54S31 95 40 109C49 95 78 87 78 54S47 13 40 1Z"/>
 <g class="veins" fill="none" stroke="${ink}" opacity=".49" stroke-width=".55">
 <path d="M40 6C30 19 5 24 5 54S33 94 40 104C47 94 75 84 75 54S50 19 40 6Z"/>
 ${[0, 180].map((angle) => `<path transform="rotate(${angle} 40 55)" d="M40 6Q30 21 40 27Q50 21 40 6M40 27Q30 17 20 24Q26 24 35 27M40 27Q50 17 60 24Q54 24 45 27M11 37Q15 29 24 30M69 37Q65 29 56 30"/>`).join('')}</g>
 <path class="gem" fill="${ink}" d="M40 13l2 5-2 5-2-5zM40 87l2 5-2 5-2-5z"/></svg>`;
}
$('mandala').innerHTML =
  '<div class="core">' +
  bloom(12, 80) +
  '</div>' +
  senses
    .map((s, i) => {
      let r = (i * Math.PI) / 3;
      return (
        '<button style="--turn:' +
        i * 60 +
        'deg;--inkLeaf:' +
        leafTones[i][1] +
        ';left:' +
        (50 + 31 * Math.sin(r)) +
        '%;top:' +
        (50 - 31 * Math.cos(r)) +
        '%" onclick="selectSense(' +
        i +
        ')">' +
        leafArt(i) +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
        icons[i] +
        '"/></svg><span>' +
        s +
        '</span></button>'
      );
    })
    .join('') +
  '<svg class="branches" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#bc9753" stroke-width=".2"><circle cx="50" cy="50" r="42" stroke-dasharray=".25 1.2"/><circle cx="50" cy="50" r="39"/>' +
  icons
    .map(
      (_, i) =>
        '<g transform="rotate(' +
        (30 + 60 * i) +
        ' 50 50)"><path d="M50 25Q44 18 50 9Q56 18 50 25Z M50 31V15 M50 26Q43 24 43 19Q48 20 50 26 M50 26Q57 24 57 19Q52 20 50 26" fill="#e2edcb"/><circle cx="50" cy="6" r=".7" fill="#bc9753"/></g>',
    )
    .join('') +
  '</g></svg>';
function selectPath(i) {
  pathIndex = i;
  Array.from($('choices').children).forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('question').textContent = paths[i][0];
  $('action').textContent = paths[i][1];
  selectSense(petal);
}
function selectSense(i) {
  petal = i;
  $('mandala')
    .querySelectorAll('button')
    .forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('senseTitle').textContent = areas[pathIndex] + ' · ' + senses[i];
  if (typeof renderWays === 'function') renderWays();
}
function previewSession() {
  show(
    'Sample session',
    '<p>Choose a focus and a method.</p>' +
      pick('Area of focus', 'sessionFocus', areas, pathIndex) +
      sessionMethods() +
      '<div class="note" aria-live="polite" id="sample"></div><p>Leave with a ritual and one next step.</p><div class="flex">' +
      btn('Enquire', 'sessionMessage()') +
      btn('Try a ritual', 'studio(pathIndex)', 'outline') +
      '</div>',
    'Private guidance',
  );
  function updateSession() {
    selectPath(val('sessionFocus'));
    method = val('sessionMethod');
    $('sample').innerHTML =
      '<strong>' +
      paths[pathIndex][0] +
      '</strong><p>' +
      (method < 3
        ? paths[pathIndex][3][method]
        : morePractices[method - 3] + '</p><p>' + cues[pathIndex][[2, 1][method - 3]]) +
      '</p>';
  }
  panel.querySelectorAll('input').forEach((input) => (input.onchange = updateSession));
  updateSession();
}
function sessionMessage() {
  requestInfo(false, 'a private ' + methods[method].toLowerCase() + ' online session with Nealum');
}
selectPath(0);
