const $ = (id) => document.getElementById(id),
  box = $('box'),
  panel = $('panel');
const areas = ['Wellbeing', 'Relationships', 'Money', 'Career', 'Business'],
  keys = Object.keys(prompts),
  moods = ['Uncertain', 'Stretched', 'Stuck', 'Ready for change'],
  items = [
    'Signature perfumes and mystical attars',
    'Herbal mojo bag',
    'Candle & botanical soap',
    'Spiritual gift bag',
    'Tantric yantra plaque',
    'Mantra cards',
    'Sigils & runes',
    'Herbal ritual bowl',
  ],
  uses = [
    'Floral, woody or fresh? Nealum helps bring favourite notes together in a personal blend.',
    'Tuck a written intention beside a sealed herbal sachet.',
    'Mark the day’s end with candlelight or scented soap.',
    'Pair a keepsake with a personal note.',
    'A geometric meditation aid for a tantric practice. Rest your gaze on the centre, then trace the pattern outward.',
    'Choose a card. Repeat its words slowly. Pause and notice what lingers.',
    'Choose a symbol for an intention. Trace it gently and name one small step.',
    'Aromatic dried botanicals for a quiet space. For fragrance only.',
  ];
function bloom(n, size) {
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="-52 -52 104 104" fill="none" stroke="currentColor" stroke-width="1.4">' +
    Array.from(
      { length: n },
      (_, i) =>
        '<g transform="rotate(' +
        (i * 360) / n +
        ')"><ellipse cy="-21" ry="20" rx="' +
        86 / n +
        '"/><path d="M0 -44v-7"/></g>',
    ).join('') +
    '<circle r="9" fill="currentColor"/></svg>'
  );
}
document.querySelector('nav').onclick = () =>
  document.querySelector('nav').classList.remove('open');
$('goods').innerHTML = items
  .map(
    (a, i) =>
      '<button onclick="product(' +
      i +
      ')"><img loading="lazy" src="' +
      giftImages[i] +
      '" alt=""><h3>' +
      a +
      '</h3></button>',
  )
  .join('');
let area = 0,
  mood = 0,
  scent = 0,
  minute = 2,
  timer,
  context,
  selection = new Set(),
  gift = '',
  wish = '';
function show(title, html, tag = 'VAOMAYA') {
  clearInterval(timer);
  panel.innerHTML =
    '<div class="label">' +
    tag +
    '</div><h2 id="modalTitle" tabindex="-1">' +
    title +
    '</h2>' +
    html;
  if (!box.open) box.showModal();
  box.scrollTop = 0;
  panel.querySelector('h2').focus({ preventScroll: true });
}
box.onclose = () => clearInterval(timer);
function btn(t, f, c = 'dark') {
  return '<button class="' + c + '" onclick="' + f + '">' + t + '</button>';
}
function pick(title, id, list, index) {
  return (
    '<fieldset><legend>' +
    title +
    '</legend>' +
    list
      .map(
        (x, i) =>
          '<label><input type="radio" name="' +
          id +
          '" value="' +
          i +
          '" ' +
          (i === index ? 'checked' : '') +
          '>' +
          x +
          '</label>',
      )
      .join('') +
    '</fieldset>'
  );
}
function val(id) {
  return +panel.querySelector('input[name="' + id + '"]:checked').value;
}
function studio(i = area) {
  area = i;
  show(
    'Create a ritual',
    pick('Focus', 'area', areas, area) +
      pick('Mood', 'mood', moods, mood) +
      pick('Scent', 'scent', ['No added scent', 'Floral', 'Woody', 'Fresh'], scent) +
      pick(
        'Duration',
        'time',
        ['2 minutes', '5 minutes', '10 minutes'],
        [2, 5, 10].indexOf(minute),
      ) +
      btn('View ritual', 'reveal()'),
    'The six senses',
  );
}
function reveal() {
  area = val('area');
  mood = val('mood');
  scent = val('scent');
  minute = [2, 5, 10][val('time')];
  card();
}
const senses = ['Sight', 'Sound', 'Scent', 'Touch', 'Taste', 'Intuition'];
function ritual() {
  const r = rites.slice();
  r[2] = [
    'Imagine a favourite flower. What memory comes with its fragrance?',
    'Picture a rose opening. With each petal, name a quality to nurture.',
    'Recall the scent of sandalwood. Imagine an intention taking root.',
    'Imagine the bright scent of citrus. Name one fresh beginning.',
  ][scent];
  r[5] = paths[area][2][5];
  return r;
}
function promptText() {
  return prompts[keys[area]][Object.keys(prompts[keys[area]])[mood]];
}
function steps() {
  return ritual()
    .map((x, i) => '<p><b>' + senses[i] + '</b> · ' + x + '</p>')
    .join('');
}
function card() {
  show(
    areas[area],
    '<div class="note">' +
      promptText() +
      '</div>' +
      steps() +
      '<div class="flex">' +
      btn('Start ' + minute + ' minutes', 'play()') +
      btn('Save card', 'saveCard()', 'outline') +
      btn('Adjust', 'studio()', 'outline') +
      '</div>',
    'A daily ritual',
  );
}
function play() {
  let left = minute * 60000,
    paused = false,
    last = Date.now(),
    step = -1;
  show(
    '',
    '<div class="center">' +
      bloom(8 + area + mood, 150) +
      '<p id="cue"></p><b id="clock"></b></div><div class="flex">' +
      btn('Pause', 'togglePause()') +
      btn('Next sense', 'advance()', 'outline') +
      btn('End', 'card()', 'outline') +
      '</div>',
    'Guided ritual',
  );

  function tick() {
    let now = Date.now();
    if (!paused) left -= now - last;
    last = now;
    if (left <= 0) {
      show(
        'One last thought',
        '<p>' +
          promptText() +
          '</p><p>What small step feels possible, and when?</p>' +
          btn('View ritual card', 'card()'),
      );
      return;
    }
    step = 6 - Math.ceil(left / (minute * 10000));
    panel.querySelector('h2').textContent = senses[step];
    $('cue').textContent = ritual()[step];
    $('clock').textContent = Math.ceil(left / 1000) + ' seconds left · ' + (step + 1) + ' of 6';
  }
  window.togglePause = () => {
    paused = !paused;
    last = Date.now();
    panel.querySelector('button').textContent = paused ? 'Resume' : 'Pause';
  };
  window.advance = () => {
    left = (5 - step) * minute * 10000;
    tick();
  };
  tick();
  timer = setInterval(tick, 250);
}
function saveCard() {
  let c = document.createElement('canvas');
  c.width = 1080;
  c.height = 2250;
  let g = c.getContext('2d');
  g.fillStyle = '#510936';
  g.fillRect(0, 0, 1080, 2250);
  let y = 100;
  function line(t, size, color = '#fff9ef') {
    t = vaTranslate(t);
    g.fillStyle = color;
    g.font = size + 'px Georgia';
    let l = '';
    for (let w of t.split(' ')) {
      if (g.measureText(l + w).width > 905) {
        g.fillText(l, 80, y);
        l = '';
        y += size * 1.35;
      }
      l += w + ' ';
    }
    g.fillText(l, 80, y);
    y += size * 1.35 + 24;
  }
  line('V A O M A Y A    /    ' + vaTranslate(minute + ' minutes'), 26, '#ebca8b');
  line(areas[area], 76);
  line(promptText(), 40, '#ebca8b');
  ritual().forEach((x, i) => {
    line(senses[i], 27, '#ebca8b');
    line(x, 35);
  });
  let a = document.createElement('a');
  a.href = c.toDataURL();
  a.download = 'VAOMAYA-Ritual.png';
  a.click();
}
function product(i) {
  story(i + 6);
}
function include(i) {
  if (i !== 3) selection.add(i);
  bag();
}
function bag() {
  show(
    'Gift bag',
    items
      .map((t, i) =>
        i === 3
          ? ''
          : '<label><input type="checkbox" ' +
            (selection.has(i) ? 'checked' : '') +
            ' onchange="this.checked?selection.add(' +
            i +
            '):selection.delete(' +
            i +
            ')">' +
            t +
            '</label>',
      )
      .join('') +
      '<p>Add a personal note.</p><textarea id="gift" aria-label="Dedication" placeholder="Write a dedication" maxlength="240" oninput="gift=this.value"></textarea><div class="flex">' +
      btn('Enquire', 'requestInfo(true)') +
      '</div>',
    'Spiritual gift bag',
  );
  $('gift').value = gift;
}
function requestInfo(isGift = false, topic = 'the four-week private journey') {
  wish =
    vaTranslate('Hello Nealum, please share pricing and availability for') +
    ' ' +
    (isGift
      ? vaTranslate('a spiritual gift bag with an intention card') +
        [...selection].map((i) => ', ' + vaTranslate(items[i])).join('') +
        '. ' +
        gift
      : vaTranslate(topic) + (topic.endsWith('?') ? '' : '.'));
  show(
    'A message for Nealum',
    '<p>Edit before sharing. No booking or payment has been made.</p>' +
      contactLine() +
      '<textarea id="msg" aria-label="Enquiry"></textarea><div class="flex">' +
      btn('Copy message', 'copyMsg(this)') +
      btn('Share via WhatsApp', 'sendWA()', 'outline') +
      '</div>',
  );
  $('msg').value = wish;
}
async function copyMsg(b) {
  try {
    await navigator.clipboard.writeText($('msg').value);
    b.textContent = 'Copied';
  } catch {
    $('msg').select();
    b.textContent = 'Select Copy on your device';
  }
}
function sendWA() {
  window.open(
    'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent($('msg').value),
    '_blank',
    'noopener',
  );
}
