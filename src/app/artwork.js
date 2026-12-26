const artText = artCopy.en;
for (const [code, words] of Object.entries(artCopy))
  if (code !== 'en') addRows(artText, code, words.join('|'));
const findArt = (q) => document.querySelector(q);
const artworkNodes = [
  '.painting .arch',
  '.pictures article:first-child img',
  '.pictures article:last-child img',
  '#heartPath>img',
  '#mandala',
  '#guide figure img',
].map(findArt);
const seal =
  '<svg class="seal" aria-hidden="true" viewBox="0 0 36 28"><path d="M18 24Q4 10 18 2Q32 10 18 24ZM18 24Q2 23 2 9Q15 10 18 24ZM18 24Q34 23 34 9Q21 10 18 24Z"/><circle cx="18" cy="15" r="2"/></svg>';
function storyControl(i) {
  const n = artworkNodes[i],
    b = document.createElement('button');
  b.className = 'artTap art' + i;
  b.setAttribute('aria-haspopup', 'dialog');
  b.onclick = () => story(i);
  if (i === 4) n.after(b);
  else {
    n.before(b);
    b.append(n);
  }
  const cap = document.createElement('span');
  cap.className = 'artCaption';
  cap.innerHTML = seal + '<span>' + artText[1] + '</span>';
  b.append(cap);
  const label = document.createElement('span');
  label.className = 'artOnly';
  label.textContent = artText[5 + i];
  b.append(label);
}
artworkNodes.forEach((n, i) => storyControl(i));
const coreArt = findArt('#mandala .core');
coreArt.onclick = () => story(4);
coreArt.style.cursor = 'pointer';

const intro = document.createElement('p');
intro.className = 'artInvite';
intro.textContent = artText[2];
findArt('#meaning .pictures').before(intro);
const compass = document.createElement('div');
compass.className = 'compass';
compass.innerHTML = bloom(8, 56);
findArt('#reflection').prepend(compass);
const discover = document.createElement('p');
discover.className = 'discovery';
discover.textContent = artText[3];
findArt('#reflection h2').after(discover);
const signature = document.createElement('div');
signature.className = 'signature';
signature.setAttribute('aria-hidden', 'true');
signature.textContent = 'Nealum';
findArt('#guide .flex').before(signature);
const emblem = artworkNodes[5].cloneNode();
emblem.alt = '';
emblem.className = 'lastSeal';
findArt('footer').prepend(emblem);
const sprout =
  '<path d="M24 39V21Q10 22 9 10Q23 9 24 21ZM24 27Q24 13 40 14Q39 27 24 27ZM12 39Q24 34 36 39"/>';
const weekArt = [
  '<path d="M15 32Q7 14 34 9Q40 35 15 32L29 16M12 39Q24 34 36 39"/>',
  sprout,
  '<path d="M24 38C9 29 13 17 24 6C35 17 39 29 24 38ZM24 38Q6 36 6 18Q20 25 24 38Q28 25 42 18Q42 36 24 38Z"/>',
  '<path d="M24 34Q10 20 24 6Q38 20 24 34ZM24 34Q7 31 8 13Q21 16 24 34Q27 16 40 13Q41 31 24 34ZM24 34Q8 41 2 26Q17 24 24 34Q31 24 46 26Q40 41 24 34ZM14 41H34"/>',
];
document
  .querySelectorAll('.weekTag')
  .forEach((el, i) =>
    el.insertAdjacentHTML(
      'beforebegin',
      '<svg class="season" viewBox="0 0 48 48" aria-hidden="true">' + weekArt[i] + '</svg>',
    ),
  );
function artVisual(i) {
  if (i === 0)
    return artworkNodes[0].innerHTML
      .replaceAll('id="window"', 'id="storyWindow"')
      .replaceAll('#window', '#storyWindow')
      .replaceAll('id="view"', 'id="storyView"')
      .replaceAll('#view', '#storyView')
      .replace(/aria-label="[^"]+"/, 'aria-hidden="true"');
  if (i === 4)
    return (
      '<svg viewBox="0 0 320 300" aria-hidden="true">' +
      senses
        .map((s, k) => {
          const a = (k * Math.PI) / 3;
          return (
            '<g transform="translate(' +
            (160 + 89 * Math.sin(a)) +
            ' ' +
            (150 - 89 * Math.cos(a)) +
            ')"><path transform="rotate(' +
            k * 60 +
            ')" fill="' +
            leafTones[k][0] +
            '" stroke="#b68642" d="M0 -59C-62 -15 -50 22 0 60C50 22 62 -15 0 -59Z"/><path transform="translate(-18 -18) scale(1.5)" fill="none" stroke="' +
            leafTones[k][1] +
            '" stroke-width="1.45" stroke-linecap="round" d="' +
            icons[k] +
            '"/></g>'
          );
        })
        .join('') +
      '<circle cx="160" cy="150" r="32" fill="#21594c" stroke="#d0a144" stroke-width="3"/><g transform="translate(160 150) scale(.53)" fill="none" stroke="#f3d287" stroke-width="2">' +
      Array.from(
        { length: 12 },
        (_, j) => '<ellipse transform="rotate(' + j * 30 + ')" cy="-21" rx="9" ry="23"/>',
      ).join('') +
      '</g></svg>'
    );
  return '<img alt="" src="' + (i < 6 ? artworkNodes[i].src : giftImages[i - 6]) + '">';
}
function story(i) {
  const g = i - 6;
  const title = g >= 0 ? items[g] : artText[5 + i];
  const actions =
    g >= 0
      ? btn(g === 3 ? 'Design my gift bag' : 'Include in gift bag', 'include(' + g + ')') +
        btn('Try a ritual', 'studio()', 'outline')
      : btn(
          [
            'The six senses',
            'See a sample session',
            'Explore perfumes and attars',
            'Explore My Path',
            'Choose a sense',
            'Connect online',
          ][i],
          'followStory(' + i + ')',
        );
  show(
    title,
    '<div class="artBody"><button class="artImage scene' +
      i +
      '" aria-label="Enlarge artwork" title="Enlarge artwork" onclick="enlarge(' +
      i +
      ')">' +
      artVisual(i) +
      '<svg class="zoomIcon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M10 6v8m-4-4h8m-1 3 8 8"/></svg></button><div class="storyProse"><p>' +
      artText[11 + 2 * i] +
      '</p><blockquote><p>' +
      artText[12 + 2 * i] +
      '</p></blockquote><div class="flex">' +
      actions +
      '</div></div></div>',
    artText[0],
  );
}
function followStory(i) {
  if (i === 1) return previewSession();
  if (i === 2) return product(0);
  if (i === 5) return online();
  box.close();
  requestAnimationFrame(() => {
    if (i === 3) {
      if ($('heartPick').hidden) findArt('#heartPath .dark').click();
      findArt('#heartPick button').focus({ preventScroll: true });
      $('heartPick').scrollIntoView({ block: 'center' });
      return;
    }
    if (i === 0) selectSense(0);
    findArt('#mandala button[aria-pressed=true]').focus({ preventScroll: true });
    $('mandala').scrollIntoView({ block: 'center' });
  });
}
$('box').setAttribute('aria-labelledby', 'modalTitle');
$('goods')
  .querySelectorAll('button')
  .forEach((b) => b.setAttribute('aria-haspopup', 'dialog'));
const pathsToRead = [
  'Explore My Path',
  ...heartAreas,
  'What the soul seeks',
  'Behind every single struggle lies a longing for something deeper.',
  'Sometimes the heart already knows what it needs. It simply needs a little guidance to find its way.',
];
addRows(
  pathsToRead,
  'gu',
  'મારી રાહ શોધો|સ્વાસ્થ્ય અને મનની શાંતિ|પ્રેમ અને સંબંધો|ધન અને સમૃદ્ધિ|કારકિર્દી અને જીવનનો હેતુ|આત્માની શોધ|દરેક સંઘર્ષ પાછળ કંઈક ઊંડું પામવાની ઝંખના છે.|ક્યારેક હૃદય પહેલેથી જાણે છે કે તેને શું જોઈએ છે. રસ્તો શોધવા થોડું માર્ગદર્શન જોઈએ છે.',
);
addRows(
  pathsToRead,
  'ta',
  'என் பாதையைத் தேடுங்கள்|ஆரோக்கியமும் அகநலமும்|அன்பும் உறவுகளும்|செல்வமும் வளமும்|தொழிலும் வாழ்வின் நோக்கமும்|ஆன்மாவின் தேடல்|ஒவ்வொரு போராட்டத்திற்கும் பின்னால் ஆழமான ஏக்கம் உள்ளது.|சில நேரங்களில் இதயத்திற்குத் தேவையானது ஏற்கெனவே தெரியும். பாதையைக் கண்டறியச் சிறிது வழிகாட்டுதல் போதும்.',
);
addRows(
  pathsToRead,
  'te',
  'నా బాటను అన్వేషించండి|ఆరోగ్యం మరియు అంతరంగ శాంతి|ప్రేమ మరియు బంధాలు|సంపద మరియు సమృద్ధి|వృత్తి మరియు జీవిత లక్ష్యం|ఆత్మ అన్వేషణ|ప్రతి సంఘర్షణ వెనుక లోతైన కోరిక ఉంటుంది.|కొన్నిసార్లు హృదయానికి ఏం కావాలో ముందే తెలుసు. దారి కనుగొనడానికి కొంచెం మార్గదర్శనం చాలు.',
);
addRows(
  pathsToRead,
  'kn',
  'ನನ್ನ ದಾರಿ ಹುಡುಕಿ|ಆರೋಗ್ಯ ಮತ್ತು ಒಳಿತಿನ ಭಾವ|ಪ್ರೀತಿ ಮತ್ತು ಸಂಬಂಧಗಳು|ಸಂಪತ್ತು ಮತ್ತು ಸಮೃದ್ಧಿ|ವೃತ್ತಿ ಮತ್ತು ಜೀವನದ ಉದ್ದೇಶ|ಆತ್ಮದ ಹುಡುಕಾಟ|ಪ್ರತಿ ಹೋರಾಟದ ಹಿಂದೆ ಆಳವಾದ ಹಂಬಲವಿದೆ.|ಕೆಲವೊಮ್ಮೆ ಹೃದಯಕ್ಕೆ ಬೇಕಾದದ್ದು ಮೊದಲೇ ತಿಳಿದಿದೆ. ದಾರಿ ಹುಡುಕಲು ಸ್ವಲ್ಪ ಮಾರ್ಗದರ್ಶನ ಸಾಕು.',
);
addRows(
  pathsToRead,
  'ml',
  'എന്റെ വഴി കണ്ടെത്തുക|ആരോഗ്യവും മനഃശാന്തിയും|സ്നേഹവും ബന്ധങ്ങളും|സമ്പത്തും സമൃദ്ധിയും|തൊഴിലും ജീവിതലക്ഷ്യവും|ആത്മാവിന്റെ അന്വേഷണം|ഓരോ പോരാട്ടത്തിനും പിന്നിൽ ആഴമുള്ള ആഗ്രഹമുണ്ട്.|ചിലപ്പോൾ ഹൃദയത്തിന് എന്താണ് വേണ്ടതെന്ന് നേരത്തേ അറിയാം. വഴി കണ്ടെത്താൻ ചെറിയൊരു മാർഗനിർദേശം മതി.',
);
const enlargements = [
  'Enlarge artwork',
  'चित्र बड़ा करें',
  'ચિત્ર મોટું કરો',
  'படத்தைப் பெரிதாக்கு',
  'చిత్రాన్ని పెద్దది చేయండి',
  'ಚಿತ್ರವನ್ನು ಹಿಗ್ಗಿಸಿ',
  'ചിത്രം വലുതാക്കുക',
  'Ampliar imagen',
  'Agrandir l’image',
  'Ampliar imagem',
  'Bild vergrößern',
];
enlargements.slice(1).forEach((word, i) => addRows([enlargements[0]], vaCodes[i + 1], word));
const largeView = document.createElement('dialog');
largeView.id = 'largeView';
largeView.innerHTML = '<button class="close" aria-label="Close">×</button><div></div>';
largeView.querySelector('button').onclick = () => largeView.close();
largeView.onclose = () => largeView.lastElementChild.replaceChildren();
document.body.append(largeView);
function enlarge(i) {
  largeView.setAttribute('aria-label', i < 6 ? artText[i + 5] : items[i - 6]);
  largeView.lastElementChild.innerHTML = artVisual(i)
    .replaceAll('storyWindow', 'largeWindow')
    .replaceAll('storyView', 'largeViewMask');
  largeView.showModal();
}
coreArt.setAttribute('role', 'button');
coreArt.setAttribute('aria-label', artText[9]);
coreArt.setAttribute('aria-haspopup', 'dialog');
coreArt.tabIndex = 0;
coreArt.onkeydown = (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    coreArt.click();
  }
};
