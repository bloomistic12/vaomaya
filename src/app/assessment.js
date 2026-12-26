const groups = [
  [
    [
      'I carried work into my rest time',
      'Set a closing cue. Write tomorrow’s first task, close your screen and put the note away.',
    ],
    [
      'I rushed through breaks',
      'Pause for five minutes between tasks. Set the phone aside and notice the light in the room.',
    ],
    [
      'I put my own needs last',
      'Before agreeing to a request, ask for ten minutes to check your capacity.',
    ],
    [
      'I struggled to name what I needed',
      'At midday, finish “Right now I need …” with one word. Choose a small response within your control.',
    ],
    [
      'I lost touch with activities I enjoy',
      'Set aside ten minutes for a favourite pastime. Even a small beginning counts.',
    ],
  ],
  [
    [
      'I left important feelings unspoken',
      'Privately finish “I felt … when … and I would like …”. Decide whether sharing feels safe and useful.',
    ],
    [
      'I said yes when I meant no',
      'Rehearse a boundary aloud. Try “I can give you fifteen minutes today.”',
    ],
    [
      'I made assumptions about what someone meant',
      'Write the exact words beside the meaning that came to mind. Form one open question that separates the two.',
    ],
    [
      'I felt distracted during conversations',
      'Set the phone aside for one conversation. Repeat back what felt important.',
    ],
    [
      'I missed meaningful time with people I care about',
      'Invite a trusted person to share a brief walk or call with no practical agenda.',
    ],
  ],
  [
    [
      'I avoided looking at everyday spending',
      'Choose three recent purchases. Describe the need behind each in neutral language.',
    ],
    [
      'I bought things to change my mood',
      'Before a nonessential purchase, name the feeling and pause. Revisit the choice tomorrow.',
    ],
    [
      'I felt unclear about my priorities for money',
      'Name two priorities and one ordinary spending choice that reflects each.',
    ],
    [
      'I postponed conversations about shared costs',
      'Write one factual question about a shared cost. Choose a calm time to ask if appropriate.',
    ],
    [
      'I compared my financial progress with others',
      'Write your own definition of enough for this week. Mute one comparison trigger for a day.',
    ],
  ],
  [
    [
      'I felt disconnected from the purpose of my work',
      'Choose one task and write who benefits from it. Identify another task you would like to do more often.',
    ],
    [
      'I let urgent tasks crowd out important work',
      'Reserve the first fifteen minutes of one morning for a project you care about.',
    ],
    [
      'I hesitated to show what I can do',
      'Write three lines about a challenge, the response and what changed.',
    ],
    [
      'I postponed exploring a new direction',
      'List two possible roles and one question you could ask someone working in each.',
    ],
    [
      'I accepted more work than I had time for',
      'List current commitments and prepare one request to clarify which deadline takes priority.',
    ],
  ],
];
const scale = ['Never', 'Rarely', 'Sometimes', 'Often', 'Very often'];
let answers = {},
  pref = 0,
  budget = 0,
  coach = 0,
  priority = 0,
  fit = 0,
  route = 0,
  historyPlan = '',
  feeling = 0;
function assess(page = 0) {
  if (page === 4) {
    show(
      'A few preferences',
      pick('How does today feel?', 'feeling', moods, feeling) +
        pick(
          'Practice',
          'pr',
          ['Scent-free', 'Fragrance', 'A tactile keepsake', 'Candlelight'],
          pref,
        ) +
        pick('Daily time', 'bu', ['2 minutes', '5 minutes', '10 minutes'], budget) +
        pick('Suggestions', 'co', ['Free practices only', 'Products', 'Guidance', 'Both'], coach) +
        btn('Back', 'assess(3)', 'outline') +
        ' ' +
        btn('See my results', 'score()'),
      'Preferences · Final step',
    );
    return;
  }
  show(
    areas[page],
    '<progress max="5" value="' +
      (page + 1) +
      '"></progress><p>How often in the past two weeks? Answers stay in this tab.</p>' +
      groups[page]
        .map(([q], i) => pick(q, 'q' + (page * 5 + i), scale, answers[page * 5 + i]))
        .join('') +
      '<p id="missing" role="alert"></p><div class="flex">' +
      (page ? btn('Back', 'assess(' + (page - 1) + ')', 'outline') : '') +
      btn('Continue', 'nextPage(' + page + ')') +
      btn('Clear answers', 'resetQuiz()', 'outline') +
      '</div>',
    'Free reflection · ' + (page + 1) + ' of 5',
  );
  panel
    .querySelectorAll('input')
    .forEach((el) => (el.onchange = () => (answers[+el.name.slice(1)] = +el.value)));
}
function resetQuiz() {
  $('startQuiz').textContent = 'Begin';
  answers = {};
  pref = budget = coach = fit = route = 0;
  historyPlan = '';
  feeling = 0;
  assess();
}
function nextPage(p) {
  let missing = groups[p].findIndex((_, i) => answers[p * 5 + i] === undefined);
  if (missing >= 0) {
    $('missing').textContent = 'Choose a frequency for each statement before continuing.';
    panel.querySelectorAll('fieldset')[missing].scrollIntoView({ block: 'center' });
    return;
  }
  assess(p + 1);
}
function ranks(a) {
  return rankAnswers(groups, answers, a);
}
function total(a) {
  return areaScore(groups, answers, a);
}
function score() {
  feeling = val('feeling');
  pref = val('pr');
  budget = val('bu');
  coach = val('co');
  fit = 0;
  route = 0;
  priority = areas
    .slice(0, 4)
    .map((_, i) => i)
    .sort((a, b) => total(b) - total(a))[0];
  report();
}
function report() {
  $('startQuiz').textContent = 'My summary';
  const high = total(priority),
    ties = areas.slice(0, 4).filter((_, i) => total(i) === high),
    first = ranks(priority)[0];
  const opening =
    high === 0
      ? 'No recurring concern stood out. What helps you feel steady?'
      : ties.length > 1
        ? 'Equally frequent concerns across ' + ties.join(', ') + '.'
        : 'The most frequent concerns involved ' + areas[priority].toLowerCase() + '.';
  historyPlan = opening;
  const starter = [
    'Notice the temperature of the air.',
    'Recall a favourite scent.',
    'Hold a familiar keepsake.',
    'Watch light move across a surface.',
  ][pref];
  const prompts7 = [
    'When does this feeling arise?',
    'What happens just before it?',
    'What do I wish I could say?',
    'What have I already tried?',
    'What brought a moment of relief?',
    'What support would I welcome?',
    'Which question matters most now?',
  ];
  const optional = [-1, 0, 1, 2][pref];
  show(
    'Your first insight',
    '<p><b>' +
      moods[feeling] +
      '</b> · ' +
      opening +
      '</p><div class="note">' +
      (high
        ? '<b>“' + first.q + '” · ' + scale[first.v] + '</b><p>' + first.act + '</p>'
        : starter) +
      '</div><details><summary>Seven days of reflection</summary><p>Take ' +
      [2, 5, 10][budget] +
      ' minutes daily. ' +
      starter +
      ' Reflect on one question each day.</p><ol>' +
      prompts7.map((q) => '<li>' + q + '</li>').join('') +
      '</ol></details><div class="flex">' +
      btn('Try a ritual', 'fromPlan()', 'outline') +
      ((coach === 1 || coach === 3) && optional >= 0
        ? btn(items[optional], 'product(' + optional + ')', 'outline')
        : '') +
      (coach >= 2 ? btn('Private guidance', 'online()', 'outline') : '') +
      '</div><h3>Want to understand why?</h3><p>Explore patterns, personal questions and next steps with Nealum.</p>' +
      btn('Full report · Paid', 'paidReport()') +
      '<div class="flex">' +
      btn('Review answers', 'assess(0)', 'outline') +
      btn('Preferences', 'assess(4)', 'outline') +
      btn('Clear answers', 'resetQuiz()', 'outline') +
      '</div>',
    'Free personal report',
  );
}
function fromPlan() {
  area = priority;
  mood = feeling;
  minute = [2, 5, 10][budget];
  scent = pref === 1 ? 1 : 0;
  card();
}
const baseShow = show;
show = function (...args) {
  baseShow(...args);
  if (
    historyPlan &&
    args[2] !== 'Free personal report' &&
    !args[2]?.startsWith('Free reflection') &&
    args[2] !== 'Preferences · Final step'
  )
    panel.insertAdjacentHTML(
      'beforeend',
      '<div class="flex">' + btn('My summary', 'report()', 'outline') + '</div>',
    );
};
