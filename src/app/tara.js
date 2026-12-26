(() => {
  const frames = [
    'assets/tara/float-00.webp',
    'assets/tara/float-01.webp',
    'assets/tara/float-02.webp',
    'assets/tara/float-03.webp',
    'assets/tara/float-04.webp',
    'assets/tara/float-05.webp',
    'assets/tara/float-06.webp',
    'assets/tara/float-07.webp',
    'assets/tara/float-08.webp',
    'assets/tara/float-09.webp',
    'assets/tara/float-10.webp',
  ];
  const texts = {
    en: 'I’m Tara|Welcome to VAOMAYA. Shall we look around together?|Take the tour|Ask a question|Explore here|Finish|Some thoughts grow louder at night. Does this one feel familiar?|Here’s a glimpse of how a private session with Nealum begins.|Let’s pause at Intuition. Each focus brings a different question to sit with.|A favourite scent, a keepsake, a few words from the heart. What belongs in the gift bag?|This is a quiet space to check in. There are no right or wrong answers.|Here’s a note from Nealum, and a way to meet her online.|Our little tour ends here. Take a moment to explore the four weeks with Nealum.',
    hi: 'मैं तारा हूँ|वाओमाया में आपका स्वागत है। चलें, साथ मिलकर एक छोटी सी सैर करें?|सैर शुरू करें|सवाल पूछें|यहाँ रुकें|समाप्त करें|मन से जुड़ी कोई बात चुनिए। मैं आज के लिए एक छोटा सा कदम दिखाऊँगी।|सत्र की झलक देखिए या अपनी ख़ास खुशबू खोजिए।|एक विषय और एक इंद्रिय चुनिए। हर मेल आपको आत्मचिंतन का नया सवाल देगा।|उपहार का अर्थ जानने या अपनी थैली में जोड़ने के लिए उसे चुनिए।|२० प्रश्नों के जवाब देकर मुफ़्त सार और सात दिन के चिंतन के सवाल पाइए।|नीलम से मिलिए और उनके साथ निजी सत्र की एक झलक देखिए।|चार हफ़्तों की यात्रा जानिए या अपनी प्रगति पर गौर कीजिए।',
    es: 'Soy Tara|Soy tu hada guía. ¿Quieres recorrer VAOMAYA conmigo?|Iniciar recorrido|Preguntar|Explorar aquí|Terminar|Elige un pensamiento familiar y descubre un pequeño paso para hoy.|Mira una sesión de ejemplo o encuentra tu aroma.|Elige un tema y un sentido para descubrir una reflexión.|Toca un regalo para conocer su significado o añadirlo a tu bolsa.|Responde 20 preguntas para recibir un resumen gratuito y siete días de reflexión.|Conoce a Nealum y descubre cómo es una sesión privada.|Explora el viaje de cuatro semanas o revisa tu progreso.',
    fr: 'Je suis Tara|Je suis votre fée guide. On visite VAOMAYA ensemble ?|Visiter|Poser une question|Explorer ici|Terminer|Choisissez une pensée familière et découvrez un petit pas pour aujourd’hui.|Découvrez une séance ou trouvez votre parfum.|Choisissez un thème et un sens pour découvrir une réflexion.|Touchez un cadeau pour en découvrir le sens ou l’ajouter au sac.|Répondez à 20 questions pour un bilan gratuit et sept jours de réflexion.|Rencontrez Nealum et découvrez une séance privée.|Découvrez les quatre semaines ou faites le point.',
    de: 'Ich bin Tara|Ich bin deine Fee. Soll ich dich durch VAOMAYA führen?|Tour starten|Frage stellen|Hier bleiben|Beenden|Wähle einen vertrauten Gedanken und entdecke einen kleinen Schritt für heute.|Sieh dir eine Sitzung an oder finde deinen Duft.|Wähle ein Thema und einen Sinn für eine neue Anregung.|Tippe auf ein Geschenk für Details und deine Geschenktasche.|20 Fragen führen zu deiner kostenlosen Übersicht und sieben Tagen Reflexion.|Lerne Nealum und ihre persönliche Begleitung kennen.|Entdecke die vier Wochen oder prüfe deine Fortschritte.',
    pt: 'Sou Tara|Sou sua fada guia. Vamos explorar a VAOMAYA?|Iniciar visita|Perguntar|Explorar aqui|Concluir|Escolha um pensamento familiar e descubra um pequeno passo para hoje.|Veja uma sessão ou encontre seu aroma.|Escolha um tema e um sentido para uma reflexão.|Toque em um presente para ver seu significado ou adicioná-lo à sacola.|Responda 20 perguntas para obter um resumo grátis e sete dias de reflexão.|Conheça Nealum e veja como é uma sessão privada.|Explore as quatro semanas ou veja seu progresso.',
    gu: 'હું તારા છું|હું તમારી માર્ગદર્શક પરી છું. વાઓમાયાની સફર કરીએ?|સફર શરૂ કરો|પ્રશ્ન પૂછો|અહીં રોકાઓ|સમાપ્ત|મનને સ્પર્શતો વિચાર પસંદ કરી આજનું નાનું પગલું જાણો.|સત્રની ઝલક જુઓ અથવા તમારી સુગંધ શોધો.|વિષય અને ઇન્દ્રિય પસંદ કરીને નવો વિચાર મેળવો.|ભેટનો અર્થ જાણો અથવા થેલીમાં ઉમેરો.|૨૦ પ્રશ્નોથી મફત સાર અને સાત દિવસનું ચિંતન મેળવો.|નીલમને મળો અને ખાનગી સત્ર વિશે જાણો.|ચાર અઠવાડિયાની સફર જુઓ કે પ્રગતિ તપાસો.',
    ta: 'நான் தாரா|நான் உங்கள் வழிகாட்டும் தேவதை. வாவோமாயாவைச் சுற்றிப் பார்க்கலாமா?|தொடங்கலாம்|கேள்வி கேளுங்கள்|இங்கே காண்க|முடி|ஒரு பழக்கமான எண்ணத்தைத் தேர்ந்தெடுத்து இன்றைய சிறிய படியை அறியுங்கள்.|மாதிரி அமர்வைக் காணுங்கள் அல்லது உங்கள் மணத்தைக் கண்டறியுங்கள்.|ஒரு தலைப்பையும் புலனையும் தேர்ந்தெடுத்து சிந்தியுங்கள்.|பரிசின் பொருளை அறிய அல்லது பையில் சேர்க்க அதைத் தொடுங்கள்.|20 கேள்விகளுக்குப் பதிலளித்து இலவசச் சுருக்கமும் ஏழு நாள் சிந்தனையும் பெறுங்கள்.|நீலமையும் தனிப்பட்ட அமர்வையும் அறியுங்கள்.|நான்கு வாரப் பயணத்தைக் காணுங்கள் அல்லது முன்னேற்றத்தைப் பாருங்கள்.',
    te: 'నేను తారను|నేను మీ మార్గదర్శక దేవతను. వావోమాయాను చూద్దామా?|ప్రారంభించండి|ప్రశ్న అడగండి|ఇక్కడ చూడండి|ముగించు|పరిచితమైన ఆలోచన ఎంచుకుని నేటి చిన్న అడుగు తెలుసుకోండి.|నమూనా సమావేశం చూడండి లేదా మీ సువాసన కనుగొనండి.|ఒక అంశం, ఇంద్రియం ఎంచుకుని ఆలోచించండి.|బహుమతి అర్థం తెలుసుకోండి లేదా సంచిలో చేర్చండి.|20 ప్రశ్నలతో ఉచిత సారాంశం, ఏడు రోజుల ఆత్మపరిశీలన పొందండి.|నీలమ్‌ను కలిసి వ్యక్తిగత సమావేశం గురించి తెలుసుకోండి.|నాలుగు వారాల ప్రయాణం లేదా మీ పురోగతి చూడండి.',
    kn: 'ನಾನು ತಾರಾ|ನಾನು ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶಿ ಪರಿ. ವಾವೋಮಾಯ ಸುತ್ತೋಣವೇ?|ಆರಂಭಿಸಿ|ಪ್ರಶ್ನೆ ಕೇಳಿ|ಇಲ್ಲಿ ನೋಡಿ|ಮುಗಿಸಿ|ಪರಿಚಿತ ಯೋಚನೆ ಆರಿಸಿ ಇಂದಿನ ಒಂದು ಹೆಜ್ಜೆ ತಿಳಿಯಿರಿ.|ಮಾದರಿ ಅಧಿವೇಶನ ನೋಡಿ ಅಥವಾ ನಿಮ್ಮ ಪರಿಮಳ ಹುಡುಕಿ.|ವಿಷಯ ಮತ್ತು ಇಂದ್ರಿಯ ಆರಿಸಿ ಚಿಂತನೆ ನಡೆಸಿ.|ಉಡುಗೊರೆಯ ಅರ್ಥ ತಿಳಿಯಿರಿ ಅಥವಾ ಚೀಲಕ್ಕೆ ಸೇರಿಸಿ.|20 ಪ್ರಶ್ನೆಗಳಿಂದ ಉಚಿತ ಸಾರಾಂಶ ಮತ್ತು ಏಳು ದಿನಗಳ ಚಿಂತನೆ ಪಡೆಯಿರಿ.|ನೀಲಮ್ ಅವರನ್ನು ಭೇಟಿ ಮಾಡಿ ಖಾಸಗಿ ಅಧಿವೇಶನ ತಿಳಿಯಿರಿ.|ನಾಲ್ಕು ವಾರಗಳ ಪ್ರಯಾಣ ಅಥವಾ ಪ್ರಗತಿ ನೋಡಿ.',
    ml: 'ഞാൻ താര|ഞാൻ നിങ്ങളുടെ വഴികാട്ടിയായ മാലാഖയാണ്. വാവോമയ ചുറ്റിക്കാണാമോ?|തുടങ്ങാം|ചോദിക്കൂ|ഇവിടെ കാണുക|തീർക്കുക|പരിചിതമായ ചിന്ത തിരഞ്ഞെടുത്ത് ഇന്നത്തെ ചെറിയ ചുവടറിയൂ.|മാതൃകാ സെഷൻ കാണൂ അല്ലെങ്കിൽ സുഗന്ധം കണ്ടെത്തൂ.|ഒരു വിഷയവും ഇന്ദ്രിയവും തിരഞ്ഞെടുത്ത് ചിന്തിക്കൂ.|സമ്മാനത്തിന്റെ അർഥമറിയൂ അല്ലെങ്കിൽ സഞ്ചിയിൽ ചേർക്കൂ.|20 ചോദ്യങ്ങളിലൂടെ സൗജന്യ സംഗ്രഹവും ഏഴു ദിവസത്തെ ചിന്തയും നേടൂ.|നീലമിനെയും സ്വകാര്യ സെഷനെയും പരിചയപ്പെടൂ.|നാലാഴ്ചത്തെ യാത്രയോ പുരോഗതിയോ കാണൂ.',
  };
  const copy = texts.en.split('|');
  for (const [lang, val] of Object.entries(texts)) if (lang !== 'en') addRows(copy, lang, val);
  const launch = $('ask'),
    openChat = launch.onclick;
  launch.setAttribute('aria-controls', 'fairyBox');
  launch.setAttribute('title', 'Help');
  launch.querySelector('.mark').innerHTML =
    '<svg viewBox="0 0 32 32" fill="none" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M16 20C2 20 3 6 3 4Q16 6 16 20C30 20 29 6 29 4Q16 6 16 20ZM16 20Q4 18 6 28Q14 28 16 20Q28 18 26 28Q18 28 16 20Z"/><circle cx="16" cy="6" r="2.2" fill="#a51a30" stroke="none"/></svg>';
  const box = document.createElement('aside');
  box.id = 'fairyBox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-labelledby', 'taraHeading');
  box.innerHTML =
    '<button class="dismissTara" aria-label="Close">×</button><div class="stage" aria-hidden="true"><i class="star a"></i><i class="star b"></i><i class="star c"></i><i class="star d"></i><img alt="" width="440" height="440"></div><div aria-live="polite" aria-atomic="true"><div class="trail tourOnly"></div><h2 tabindex="-1" id="taraHeading"></h2><p id="taraNote"></p></div><div class="actions introOnly"><button class="startTara" id="tourBegin"></button><button class="soft" id="tourChat"></button></div><div class="steps tourOnly"><button id="tourBack" class="soft">Back</button><button class="linkTara" id="tourStay"></button><button class="startTara" id="tourAdvance"></button></div>';
  const speech = document.createElement('div');
  speech.className = 'speech';
  speech.append(...Array.from(box.children).slice(2));
  box.append(speech);
  document.body.append(box);
  const artTour = document.createElement('button');
  artTour.className = 'soft';
  artTour.textContent = artText[4];
  artTour.onclick = () => {
    closeGuide(false);
    launch.focus({ preventScroll: true });
    story(0);
  };
  box.querySelector('.introOnly').append(artTour);
  const pic = box.querySelector('img'),
    reduce = matchMedia('(prefers-reduced-motion: reduce)'),
    closeBtn = box.querySelector('.dismissTara');
  const stops = ['welcome', 'meaning', 'paths', 'collection', 'reflection', 'guide', 'circle'];
  const titles = [
    'Guidance',
    'What is VAOMAYA?',
    'The six senses',
    'Spiritual Gifts',
    'Take the assessment',
    'Nealum Singh',
    'Journey',
  ];
  let index = -1,
    raf = 0,
    previous = -1;
  function fly() {
    cancelAnimationFrame(raf);
    function update(now) {
      if (box.hidden) return;
      const frame = wingIndex(now, reduce.matches, frames.length);
      if (previous !== frame) {
        pic.src = (index < 0 ? frames : pointFrames)[frame];
        previous = frame;
      }
      if (!reduce.matches) raf = requestAnimationFrame(update);
    }
    update(performance.now());
  }
  reduce.addEventListener('change', () => {
    if (!box.hidden) fly();
  });
  function closeGuide(focus = true) {
    release();
    cancelAnimationFrame(raf);
    box.hidden = true;
    document.body.classList.remove('tourActive');
    launch.setAttribute('aria-expanded', 'false');
    if (focus) launch.focus({ preventScroll: true });
  }
  function render() {
    const on = index >= 0;
    box.classList.toggle('touring', on);
    speech.scrollTop = 0;
    $('taraHeading').textContent = on ? titles[index] : copy[0];
    $('taraNote').textContent = on ? copy[index + 6] : copy[1];
    $('tourBegin').textContent = copy[2];
    $('tourChat').textContent = copy[3];
    $('tourStay').textContent = copy[4];
    $('tourAdvance').textContent = index === 6 ? copy[5] : 'Next';
    $('tourBack').disabled = index === 0;
    closeBtn.setAttribute('aria-label', 'Close');
    if (on)
      box.querySelector('.trail').innerHTML =
        '<b>' +
        (index + 1) +
        ' / 7</b>' +
        stops.map((_, i) => '<i class="' + (i <= index ? 'past' : '') + '"></i>').join('');
  }
  const pointFrames = [
    'assets/tara/point-00.webp',
    'assets/tara/point-01.webp',
    'assets/tara/point-02.webp',
    'assets/tara/point-03.webp',
    'assets/tara/point-04.webp',
    'assets/tara/point-05.webp',
    'assets/tara/point-06.webp',
    'assets/tara/point-07.webp',
    'assets/tara/point-08.webp',
    'assets/tara/point-09.webp',
    'assets/tara/point-10.webp',
  ];
  const figure = box.querySelector('.stage');
  let focusNode = null,
    flight = null,
    moving = false;
  const places = [
    '#thoughts button:first-child',
    '#meaning article:first-child button.under',
    '#mandala button:last-of-type',
    '#bagButton',
    '#startQuiz',
    '#guide button.gold',
    '#circle button.dark',
  ];
  const root = document.body;
  function release() {
    interruptFlight();
    moving = false;
    focusNode?.classList.remove('taraFocus');
    focusNode = null;
    root.removeAttribute('data-tara');
    root.style.removeProperty('--tourGap');
    box.insertBefore(figure, speech);
    figure.removeAttribute('style');
    figure.removeAttribute('id');
    pic.style.transform = '';
    previous = -1;
  }
  function point() {
    const r = focusNode.getBoundingClientRect();
    const size = Math.max(
      38,
      Math.min(parseFloat(getComputedStyle(root).getPropertyValue('--tara-size')), r.left - 10),
    );
    return { x: r.left - size - 6, y: r.top + r.height / 2 - size * 0.52, d: size };
  }
  function place(x, y, d) {
    figure.style.width = d + 'px';
    figure.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  }
  function aim() {
    if (!focusNode || moving) return;
    const p = point(),
      bottom = box.getBoundingClientRect().top;
    figure.style.visibility = p.y >= 0 && p.y + p.d < bottom - 4 ? 'visible' : 'hidden';
    place(p.x, p.y, p.d);
  }
  function journeyTo(i, origin) {
    interruptFlight();
    const node = document.querySelector(places[i]);
    if (!node) {
      closeGuide();
      return;
    }
    moving = true;
    focusNode?.classList.remove('taraFocus');
    root.dataset.tara = stops[i];
    focusNode = node;
    node.classList.add('taraFocus');
    figure.id = 'flyingTara';
    root.append(figure);
    figure.style.visibility = 'visible';
    const room = box.getBoundingClientRect().top;
    root.style.setProperty('--tourGap', Math.ceil(innerHeight - room + 32) + 'px');
    const R = node.getBoundingClientRect(),
      start = scrollY;
    const section = $(stops[i]).getBoundingClientRect();
    const p = point();
    const top =
      section.top + start + Math.max(0, parseFloat(getComputedStyle($(stops[i])).paddingTop) - 24);
    const bottom = Math.max(R.bottom, p.y + p.d) + start;
    const desired = Math.max(0, top, bottom - room + Math.min(68, room * 0.15));
    const end = Math.max(
      0,
      Math.min(desired, document.documentElement.scrollHeight - innerHeight, start + p.y - 8),
    );
    window.scrollTo({ top: end, behavior: 'instant' });
    moving = false;
    aim();
    const target = point();
    const dx = Math.min(90, Math.max(-90, origin.left - target.x)),
      dy = Math.min(48, Math.max(-48, origin.top - target.y));
    if (!reduce.matches && figure.animate) {
      flight = figure.animate(
        [
          { translate: dx + 'px ' + dy + 'px', opacity: 0.6 },
          { translate: dx * 0.5 + 'px ' + (dy * 0.5 - 7) + 'px', opacity: 0.93, offset: 0.5 },
          { translate: '0 0', opacity: 1 },
        ],
        { duration: 1550, easing: 'cubic-bezier(.42,0,.26,1)' },
      );
      const active = flight;
      setTimeout(() => {
        if (flight === active) interruptFlight();
      }, 1650);
    }
  }
  function interruptFlight() {
    if (flight) flight.cancel();
    flight = null;
  }
  window.addEventListener('scroll', aim, { passive: true });
  window.addEventListener('wheel', interruptFlight, { passive: true });
  window.addEventListener('touchmove', interruptFlight, { passive: true });
  let layoutFrame;
  function reconcile() {
    if (!focusNode) return;
    cancelAnimationFrame(layoutFrame);
    layoutFrame = requestAnimationFrame(() => {
      if (!focusNode) return;
      const gap = Math.ceil(innerHeight - box.getBoundingClientRect().top + 32);
      root.style.setProperty('--tourGap', gap + 'px');
      aim();
    });
  }
  window.addEventListener('resize', reconcile);
  const observerTara = new ResizeObserver(reconcile);
  observerTara.observe(speech);
  observerTara.observe(document.querySelector('main'));
  function go(i) {
    if (i === stops.length) {
      closeGuide();
      return;
    }
    const origin = figure.getBoundingClientRect();
    previous = -1;
    index = i;
    document.body.classList.add('tourActive');
    render();
    fly();
    if (i === 0) homeReading();
    $('tourAdvance').focus({ preventScroll: true });
    journeyTo(i, origin);
  }
  function stay() {
    const t = focusNode;
    closeGuide(false);
    t.focus({ preventScroll: true });
    t.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  launch.onclick = () => {
    document.querySelector('nav').classList.remove('open');
    index = -1;
    render();
    box.hidden = false;
    launch.setAttribute('aria-expanded', 'true');
    fly();
    $('tourBegin').focus({ preventScroll: true });
  };
  $('tourBegin').onclick = () => go(0);
  $('tourChat').onclick = () => {
    closeGuide(false);
    openChat();
  };
  $('tourBack').onclick = () => {
    if (index > 0) go(index - 1);
  };
  $('tourAdvance').onclick = () => go(index + 1);
  $('tourStay').onclick = stay;
  closeBtn.onclick = () => closeGuide();
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeGuide();
    }
  });
  document.addEventListener(
    'click',
    (e) => {
      if (box.hidden || box.contains(e.target) || launch.contains(e.target)) return;
      if (index < 0 || e.target.closest('a,button,input,select,textarea')) closeGuide(false);
    },
    true,
  );
  new MutationObserver(() => {
    if (!box.hidden) render();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
