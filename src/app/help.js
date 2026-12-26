(() => {
  const chat = $('chat'),
    thread = $('thread'),
    field = $('questionText'),
    form = $('askForm'),
    launch = $('ask');
  document
    .querySelectorAll('.mark')
    .forEach((el) => (el.innerHTML = '<img src="assets/emblem.png" alt="">'));
  let topic = null,
    detail = null,
    turns = [],
    generation = 0,
    busy = false,
    session = null;
  const intro = 'How can I help? Ask a question or choose a topic.';
  const subjects = ['Wellbeing', 'Relationships', 'Money', 'Career'];
  function line(text, mine = false) {
    const p = document.createElement('p');
    p.textContent = text;
    if (mine) p.className = 'mine';
    thread.append(p);
    thread.scrollTop = thread.scrollHeight;
    return p;
  }
  function choices(actions) {
    thread.querySelector('.replies')?.remove();
    const row = document.createElement('div');
    row.className = 'replies';
    for (const [title, fn] of actions) {
      const b = document.createElement('button');
      b.textContent = title;
      b.onclick = () => {
        if (!busy) fn();
      };
      row.append(b);
    }
    thread.append(row);
    thread.scrollTop = thread.scrollHeight;
  }
  function link(title, fn) {
    return [
      title,
      () => {
        chat.close();
        fn();
      },
    ];
  }
  function openRitual() {
    const a = topic ?? pathIndex;
    selectPath(a);
    if (detail !== null) selectSense(readings[a][detail + 2][4]);
    studio(a);
  }
  const ritualLink = link('Create a ritual', openRitual);
  const consultLink = link('See a sample session', () => {
    selectPath(topic ?? pathIndex);
    previewSession();
  });
  const assessment = link('Free assessment', () => (historyPlan ? report() : assess()));
  function say(title) {
    return [title, () => reply(title)];
  }
  const stops = [
    ['Guidance', 'welcome', /guidance|home|start/],
    ['What is VAOMAYA?', 'meaning', /meaning|vaomaya|vao maya|brand/],
    [
      'The six senses',
      'paths',
      /senses|higher self|petal|इंद्र|ઇન્દ્ર|புலன|ఇంద్రియ|ಇಂದ್ರಿಯ|ഇന്ദ്രിയ/,
    ],
    [
      'Spiritual Gifts',
      'collection',
      /gift|shop|product|collection|उपहार|भेंट|ભેટ|பரிச|కానుక|ಉಡುಗೊರೆ|സമ്മാന/,
    ],
    [
      'Free assessment',
      'reflection',
      /assessment|quiz|test|आकलन|મૂલ્યાંકન|மதிப்பீடு|అంచనా|ಮೌಲ್ಯ|വിലയിരുത്തൽ/,
    ],
    ['Nealum Singh', 'guide', /nealum|neelam|session|consult|नीलम|સત્ર|நீலம்|నీలం|ನೀಲಂ|നീലം/],
    ['Journey', 'circle', /journey|weeks|circle|यात्रा|યાત્રા|பயணம்|ప్రయాణ|ಪಯಣ|യാത്ര/],
  ];
  function destination([title, id]) {
    return link(title, () => {
      if (id === 'welcome') homeReading();
      const target = $(id);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    });
  }
  const translateAction = ['Translate', () => languages()];
  function menu() {
    return [
      destination(stops[0]),
      consultLink,
      assessment,
      destination(stops[3]),
      ['Find My Ritual', ritualLink[1]],
      destination(stops[2]),
      destination(stops[6]),
      destination(stops[1]),
    ];
  }
  $('directions').onclick = () => {
    if (!busy) {
      line(intro);
      choices(menu());
    }
  };
  function specific(a) {
    return readings[a].slice(2).map((r, i) => [r[0], () => reply(r[0], a, i)]);
  }
  function reset() {
    generation++;
    session?.destroy();
    session = null;
    busy = false;
    field.value = '';
    turns = [];
    topic = detail = null;
    form.querySelector('button').disabled = false;
    thread.replaceChildren();
    line(intro);
    choices(menu());
  }
  launch.onclick = () => {
    chat.showModal();
    launch.setAttribute('aria-expanded', 'true');
    $('dismiss').focus({ preventScroll: true });
    thread.scrollTop = turns.length ? thread.scrollHeight : 0;
  };
  chat.onclose = () => {
    launch.setAttribute('aria-expanded', 'false');
    launch.focus({ preventScroll: true });
  };
  $('dismiss').onclick = () => chat.close();
  $('clearChat').onclick = () => {
    reset();
    field.focus();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    let q = field.value.trim();
    if (q && !busy) {
      field.value = '';
      reply(q);
    }
  };
  reset();
  const examples = [
    [
      'stress anxious racing thoughts overthinking worry restless',
      'guilt past regret mistake ashamed unresolved feelings',
      'sleep awake night tired insomnia morning',
      'balance overwhelmed burnout mind body soul harmony',
    ],
    [
      'lonely distant silence partner marriage family talking reconnect',
      'hurt patterns breakup conflict past divorce argument boundaries',
      'trust honesty intimacy communication listening',
      'love affection valued connection closeness appreciation',
    ],
    [
      'bills debt fear worry financial uncertainty rent',
      'spending buying shopping salary expenses income budget',
      'comparison scarcity worth beliefs deserve enough',
      'security savings confidence plan stable finances',
    ],
    [
      'purpose job career work meaning empty lost success dissatisfied',
      'change jobs stuck switch confused resign opportunity',
      'skills recognition invisible passion talent strengths',
      'calling contribution service aspirations values',
    ],
  ];

  const docs = examples.flatMap((row, a) =>
    row.map((words, d) => ({ a, d, terms: new Set(tokens(words + ' ' + readings[a][d + 2][0])) })),
  );
  function match(q) {
    let best = { score: 0 };
    for (const doc of docs) {
      const score = [...new Set(tokens(q))].reduce(
        (n, t) =>
          doc.terms.has(t) ? n + Math.log(13 / docs.filter((x) => x.terms.has(t)).length) : n,
        0,
      );
      if (score > best.score) best = { ...doc, score };
    }
    return best;
  }
  function route(q, a, d) {
    const t = q.toLowerCase();
    if (
      /suicid|kill myself|end my life|hurt myself|self.harm|want to die|don.t want to live|immediate danger|being abused/.test(
        t,
      )
    )
      return [
        'I’m glad you spoke up. If you may be in danger, contact local emergency services now. Move to a safer place if you can and ask someone you trust to stay with you.',
        [],
        true,
      ];
    if (
      /diagnos|treatment|cure|medication|dosage|chest pain|invest in|stocks?|trading|prescri/.test(
        t,
      )
    )
      return [
        'Please take this question to a qualified professional. I can help you reflect on what you’d like to ask them.',
        [say('Other topics')],
        true,
      ];
    if (
      /translat|language|english|hindi|भाषा|अनुवाद|हिन्दी|हिंदी|idioma|langue|sprache|tradu|übersetz/.test(
        t,
      )
    )
      return [
        'Choose a language. Your preference is saved on this device.',
        [translateAction],
        true,
      ];
    if (a === undefined || d === undefined) {
      const where = stops.find(
        ([label, , pattern]) => pattern.test(t) || t.includes(vaTranslate(label).toLowerCase()),
      );
      if (
        where &&
        (/where|show|take me|go to|find|navigate|vaomaya|vao maya|meaning|journey|senses|नीलम/.test(
          t,
        ) ||
          (/[^\x00-\x7f]/.test(t) && vaLang && vaLang !== 'en'))
      )
        return [intro, [destination(where), ...menu().filter(([x]) => x !== where[0])], true];
      if (/help|lost|around|directions|कहाँ|मदद|મદદ|உதவி|సహాయం|ಸಹಾಯ|സഹായം/.test(t))
        return [intro, menu(), true];
      if (/^(hello|hi|hey|namaste|other topics|start over|menu)[!. ]*$/.test(t)) {
        topic = detail = null;
        turns = [];
        return [intro, menu(), true];
      }
      if (/report|paid/.test(t))
        return [
          'The personal report covers your questions, patterns and next steps. Ask Nealum for a quote.',
          [link('Paid report', paidReport), assessment],
          true,
        ];
      if (/assess|quiz|test|seven.day|7.day/.test(t))
        return [
          'Get a free summary and seven reflection prompts. A detailed personal report is available by enquiry.',
          [assessment],
          true,
        ];
      if (
        /yantra|tantra|mantra|rune|sigil|herbs|gift|perfume|fragrance|candle|soap|pouch|mojo|herbal|products?|collection/.test(
          t,
        )
      ) {
        const id = /tantra|yantra/.test(t)
          ? 4
          : /mantra/.test(t)
            ? 5
            : /rune|sigil/.test(t)
              ? 6
              : /herbs/.test(t)
                ? 7
                : /perfume|fragrance/.test(t)
                  ? 0
                  : /mojo|herbal|pouch/.test(t)
                    ? 1
                    : /soap|candle/.test(t)
                      ? 2
                      : 3;
        return [
          items[id] + ' · ' + uses[id] + ' These are collection previews.',
          [
            link(items[id], () => product(id)),
            link('All gifts', () => $('collection').scrollIntoView()),
            link('Build a gift bag', bag),
          ],
          true,
        ];
      }
      if (
        /tarot|astrolog|numerolog|consult|book|appointment|pricing|price|cost|session|ne alum|nealum|circle|fees?/.test(
          t,
        )
      ) {
        method = /astrolog/.test(t) ? 1 : /numerolog/.test(t) ? 2 : 0;
        return [
          'Nealum offers private guidance through tarot, astrology and numerology. See a sample session or draft a request for fees and dates.',
          [
            consultLink,
            link('Draft enquiry', () => requestInfo(false, 'a private session with Nealum')),
            link('Four-week circle', () => $('circle').scrollIntoView()),
          ],
          true,
        ];
      }
      if (/ritual|meditat|practice|six senses|calm me/.test(t)) {
        const m = match(t);
        if (m.score) {
          topic = m.a;
          detail = m.d;
        }
        const i = topic ?? 0;
        return [
          paths[i][2][1] + ' You can also create a 2, 5 or 10 minute ritual.',
          [ritualLink, say('Other topics')],
          true,
        ];
      }
      const exact = subjects.findIndex((s) => s.toLowerCase() === t);
      const m = match(q);
      if (exact >= 0 || /^(health|relationship|work|wellness)$/.test(t)) {
        topic = exact >= 0 ? exact : t === 'work' ? 3 : t === 'relationship' ? 1 : 0;
        detail = null;
        return ['Which feels closest?', specific(topic), true];
      }
      if (/^(thanks|thank you|thank you so much)[!. ]*$/.test(t))
        return ['You’re welcome. Take your time.', [ritualLink, say('Other topics')], true];
    }
    if (a !== undefined) {
      topic = a;
      detail = d;
    } else {
      const hit = match(q);
      if (hit.score) {
        topic = hit.a;
        detail = hit.d;
      }
    }
    if (topic === null) return ['Tell me a little more, or choose a starting point.', menu()];
    if (detail === null) return ['What feels hardest right now?', specific(topic)];
    const [, title, note, act, sense] = readings[topic][detail + 2];
    const count = turns.filter((x) => x.a === topic && x.d === detail).length;
    const alternate =
      /another|different|something else|more|next|else|didn.t help/.test(t) || count > 0;
    const nextSense = (sense + Math.max(0, count - 1)) % 6;
    return [
      alternate
        ? paths[topic][2][nextSense] +
          ' ' +
          (count < 2
            ? paths[topic][1]
            : prompts[keys[topic]][['uncertain', 'stretched', 'stuck', 'ready'][count % 4]])
        : title + '\n\n' + note + '\n\n' + act,
      [
        ritualLink,
        consultLink,
        assessment,
        ['Change focus', () => reply(subjects[topic])],
        say('Other topics'),
      ],
    ];
  }
  async function reply(q, a, d) {
    if (busy) return;
    const id = ++generation;
    busy = true;
    form.querySelector('button').disabled = true;
    thread.querySelector('.replies')?.remove();
    line(vaTranslate(q), true);
    const [fallback, actions, fixed] = route(q, a, d);
    let answer = fallback;
    turns.push({ a: topic, d: detail, q, answer });
    if (turns.length > 8) turns.shift();
    line(answer);
    choices(actions);
    busy = false;
    form.querySelector('button').disabled = false;
  }
})();
