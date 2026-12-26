(() => {
  const picker = document.createElement('dialog');
  picker.dir = 'ltr';
  picker.lang = 'en';
  picker.id = 'languagePicker';
  picker.setAttribute('aria-labelledby', 'languageTitle');
  picker.innerHTML =
    '<div class=exitBar><button type=button id=exitLang aria-label="Close language picker" autofocus>×</button></div><img src="assets/emblem.png" alt="VAOMAYA"><h2 id="languageTitle">Choose a language</h2><div id="langList"></div><p>Remembered on this device</p><p id="limited"></p><button class="under" id="translateMore" hidden></button>';
  document.body.append(picker);
  $('exitLang').onclick = () => picker.close();
  window.languages = () => {
    primary();
    document.querySelector('nav').classList.remove('open');
    if (!picker.open) picker.showModal();
    picker.scrollTop = 0;
  };

  const globe =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>';
  const phrase = (en, hi) => {
    const k = en.toLowerCase(),
      r = vaText.get(k) || [en];
    r[1] = hi;
    vaText.set(k, r);
  };
  const extraHi = `Week|सप्ताह
The Essence of Divine Living.|दिव्य जीवन का सार।
Some thoughts keep coming back. Let’s sit with one of them and find a small ritual for everyday life.|कुछ ख़याल बार-बार लौटते हैं। आइए किसी एक पर थोड़ा ठहरें और रोज़मर्रा के लिए एक छोटी सी साधना खोजें।
Nealum listens first, then draws on tarot, astrology, numerology and more to explore the question together.|नीलम पहले आपकी बात सुनती हैं। फिर टैरो, ज्योतिष, अंकशास्त्र और अन्य विधियों की मदद से मिलकर सवाल की तह तक जाती हैं।
A signature scent|अपनी ख़ास खुशबू
A memory, a flower, a feeling of calm. Each can be the starting point for a personal perfume or mystical attar.|कोई याद, कोई फूल या सुकून का एक पल। इनमें से किसी से भी एक ख़ास परफ्यूम या रहस्यमयी इत्र बनाने की शुरुआत हो सकती है।
A quiet moment with the higher self|अंतरात्मा के साथ शांति का एक पल
Begin with what feels most present today. Then choose a sense.|आज जो बात मन में सबसे ज़्यादा है, उससे शुरू करें। फिर एक इंद्रिय चुनें।
A quiet check-in|कुछ पल आत्मचिंतन के लिए
Take the assessment|आत्ममूल्यांकन करें
Take it slowly. These 20 questions lead to a free summary and a week of reflections.|आराम से इन 20 सवालों के जवाब दें। अंत में मुफ़्त सारांश और सात दिनों के लिए चिंतन के विषय मिलेंगे।
A note from|कुछ शब्द
In three decades of working in media, I learned to listen closely to other people. Sometimes the hardest voice to hear was my own.|मीडिया में तीन दशक काम करते हुए मैंने दूसरों की बात ध्यान से सुनना सीखा। कभी-कभी सबसे मुश्किल था अपनी ही आवाज़ सुनना।
For me, alchemy begins the moment a feeling finds words. In our time together, I draw on mystic sciences, spiritual healing and holistic remedies. We begin with whatever feels ready to be spoken.|मेरे लिए मन के रूपांतरण की शुरुआत तब होती है जब किसी एहसास को शब्द मिलते हैं। हमारी मुलाकातों में मैं रहस्यविद्या, आध्यात्मिक उपचार और समग्र उपायों का सहारा लेती हूँ। शुरुआत वहीं से होती है जहाँ से बात करना सहज लगे।
Four weeks together|साथ बिताए चार सप्ताह
We start with a single question and choose one small ritual to try.|हम एक सवाल से शुरुआत करते हैं और आज़माने के लिए एक छोटी सी साधना चुनते हैं।
What felt natural? What was difficult? Even a small change is worth noticing.|क्या सहज लगा और कहाँ कठिनाई हुई? छोटे से बदलाव पर भी ध्यान दें।
We return to what still feels unsettled and gently adjust the practice.|जो बात अब भी मन को बेचैन करती है, उस पर फिर बात करते हैं और साधना में थोड़ा बदलाव करते हैं।
Together, we choose what feels worth keeping as part of daily life.|हम मिलकर तय करते हैं कि किस अभ्यास को रोज़मर्रा की ज़िंदगी में बनाए रखना अच्छा लगेगा।
Let the heart rest awhile. Some answers come softly, like the first light on still water. Until then, there is peace in simply being here.|यहाँ पल भर ठहरें। हर सवाल का जवाब आज ही मिलना ज़रूरी नहीं।
Personal report|व्यक्तिगत रिपोर्ट
Nealum looks at the four areas and any questions shared with her.|नीलम जीवन के चारों पहलुओं और उनके साथ साझा किए गए सवालों पर विचार करती हैं।
Inside the paid report|सशुल्क रिपोर्ट में क्या मिलेगा
Patterns in the answers and possible triggers|जवाबों में बार-बार उभरती बातें और उनके संभावित कारण
Guidance for each question|हर सवाल पर मार्गदर्शन
A personal ritual and seven practical steps|एक व्यक्तिगत साधना और सात व्यावहारिक कदम
Optional products and follow-up support|इच्छानुसार उत्पाद और आगे भी सहयोग
Ask about the fee and timing first. Answers stay private unless shared.|पहले शुल्क और समय की जानकारी लें। जवाब साझा करने तक निजी रहते हैं।
Request a quote|शुल्क पूछें
Private session|निजी सत्र
Paid · Personal review|सशुल्क · व्यक्तिगत समीक्षा
Add my answers|मेरे जवाब जोड़ें
Four weeks of reflection|चार सप्ताह का आत्मचिंतन
Which practice or product felt worth trying?|कौन सा अभ्यास या उत्पाद आज़माना अच्छा लगा?
How did it feel?|कैसा लगा?
What changed, even a little?|क्या थोड़ा भी बदलाव महसूस हुआ?
What still needs attention?|अभी किस बात पर ध्यान देने की ज़रूरत है?
Notes stay in this tab.|नोट इसी टैब में रहते हैं।
Draft follow-up|अगले संदेश का मसौदा बनाएँ
Write a dedication|अपना संदेश लिखें
Dedication|समर्पण
Enquiry|पूछताछ
No recurring concern stood out. What helps you feel steady?|कोई एक चिंता बार-बार उभरती नहीं दिखी। किस चीज़ से स्थिरता महसूस होती है?
The most frequent concerns involved|सबसे अधिक चिंता इस विषय में थी
Equally frequent concerns across|इन विषयों में बराबर चिंता रही
Your first insight|पहली झलक
Seven days of reflection|सात दिनों का आत्मचिंतन
Notice the temperature of the air.|हवा की गर्माहट या ठंडक महसूस करें।
Recall a favourite scent.|कोई पसंदीदा खुशबू याद करें।
Hold a familiar keepsake.|कोई प्यारी निशानी हाथ में लें।
Watch light move across a surface.|किसी सतह पर रोशनी को बदलते हुए देखें।
When does this feeling arise?|यह एहसास कब उभरता है?
What happens just before it?|इसके ठीक पहले क्या होता है?
What do I wish I could say?|मैं मन की कौन सी बात कहना चाहती हूँ?
What have I already tried?|मैं अब तक क्या आज़मा चुकी हूँ?
What brought a moment of relief?|किससे थोड़ी राहत मिली?
What support would I welcome?|मुझे कैसा सहारा चाहिए?
Which question matters most now?|अभी कौन सा सवाल सबसे अहम है?
Want to understand why?|इसकी वजह जानना चाहेंगे?
Explore patterns, personal questions and next steps with Nealum.|नीलम के साथ बार-बार उभरती बातों, निजी सवालों और अगले कदमों पर चर्चा करें।
Review answers|जवाब फिर देखें
Free personal report|मुफ़्त व्यक्तिगत रिपोर्ट
One last thought|अंत में एक विचार
What small step feels possible, and when?|कौन सा छोटा कदम उठाना संभव लगता है और कब?
View ritual card|साधना कार्ड देखें
Copied|कॉपी हो गया
Select Copy on your device|अपने उपकरण पर कॉपी चुनें
Close|बंद करें
Menu|मेन्यू
Close chat|बातचीत बंद करें
Close language picker|भाषा चयन बंद करें
Language|भाषा
Language and help|भाषा और सहायता
Choose a life path|जीवन का एक पहलू चुनें
Choose a sense|एक इंद्रिय चुनें
Meditation on a lotus beneath a golden mandala|सुनहरे मंडल के नीचे कमल पर ध्यान
Conversation|बातचीत
Your message|आपका संदेश
Search languages|भाषा खोजें
Indian languages|भारतीय भाषाएँ
Worldwide|विश्व की भाषाएँ
First choices|मुख्य भाषाएँ
No matches. Try another spelling.|कोई भाषा नहीं मिली। दूसरी वर्तनी से खोजें।
Choose a language. Your preference is saved on this device.|भाषा चुनें। यह पसंद इस उपकरण पर याद रखी जाएगी।
Other topics|अन्य विषय
Change focus|विषय बदलें
Which feels closest?|कौन सी बात सबसे ज़्यादा अपनी लगती है?
What feels hardest right now?|अभी सबसे कठिन क्या लग रहा है?
Tell me a little more, or choose a starting point.|थोड़ा और बताइए या कोई विषय चुनिए।
You’re welcome. Take your time.|स्वागत है। आराम से सोचिए।
Paid report|सशुल्क रिपोर्ट
Draft enquiry|संदेश लिखें
Four-week circle|चार सप्ताह की यात्रा
All gifts|सभी उपहार
These are collection previews.|यह संग्रह की एक झलक है।
The personal report covers your questions, patterns and next steps. Ask Nealum for a quote.|व्यक्तिगत रिपोर्ट में सवालों, बार-बार उभरती बातों और अगले कदमों पर चर्चा होती है। शुल्क नीलम से पूछें।
Get a free summary and seven reflection prompts. A detailed personal report is available by enquiry.|मुफ़्त सारांश और सात चिंतन प्रश्न पाएँ। विस्तृत व्यक्तिगत रिपोर्ट के लिए संपर्क करें।
Nealum offers private guidance through tarot, astrology and numerology. See a sample session or draft a request for fees and dates.|नीलम टैरो, ज्योतिष और अंकशास्त्र से निजी मार्गदर्शन देती हैं। एक सत्र की झलक देखें या शुल्क और तारीखों के लिए संदेश लिखें।
You can also create a 2, 5 or 10 minute ritual.|दो, पाँच या दस मिनट की साधना भी बनाई जा सकती है।
I’m glad you spoke up. If you may be in danger, contact local emergency services now. Move to a safer place if you can and ask someone you trust to stay with you.|अच्छा हुआ आपने बताया। अगर ख़तरा हो तो अभी स्थानीय आपातकालीन सेवाओं से संपर्क करें। संभव हो तो सुरक्षित जगह जाएँ और किसी भरोसेमंद व्यक्ति से साथ रहने को कहें।
Please take this question to a qualified professional. I can help you reflect on what you’d like to ask them.|कृपया इस सवाल पर किसी योग्य विशेषज्ञ से बात करें। उनसे क्या पूछना है, इस पर हम साथ सोच सकते हैं।
the four-week private journey|चार सप्ताह की निजी यात्रा
a private online session|निजी ऑनलाइन सत्र
an in-person session|आमने-सामने की मुलाकात
a follow-up session to review my progress|प्रगति पर चर्चा के लिए अगली मुलाकात
a spiritual gift bag with an intention card|संकल्प कार्ड के साथ आध्यात्मिक उपहार थैली
the paid personal report. How can I share my questions and assessment?|सशुल्क व्यक्तिगत रिपोर्ट। अपने सवाल और आकलन कैसे साझा करूँ?
Hello Nealum, please share pricing and availability for|नमस्ते नीलम, कृपया शुल्क और उपलब्धता बताएँ —
`;
  extraHi
    .trim()
    .split('\n')
    .forEach((line) => phrase(...line.split('|')));
  const gardenWords = [
    'More',
    'Yoga',
    'Aromatherapy',
    'Mantra meditation',
    'Sit comfortably. Let the shoulders soften and notice where the body meets the chair.',
    'Recall a familiar fragrance. Let the first memory it brings to mind unfold.',
    'Repeat \u201cI am here\u201d softly three times. Listen to the silence between the words.',
    'Three decades in media taught me to listen for the story behind the words. My own spiritual journey taught me to hear what the heart leaves unsaid.',
    'I\u2019m Nealum Singh. I bring mystic sciences, spiritual healing and holistic remedies into the everyday art of alchemy. Sometimes it begins with a question whispered for the first time. Together, we find a simple practice to carry its wisdom into daily life.',
  ];
  addRows(
    gardenWords,
    'hi',
    'और विधियाँ|योग|सुगंध चिकित्सा|मंत्र ध्यान|आराम से बैठें। कंधों को ढीला छोड़ें और कुर्सी का सहारा महसूस करें।|कोई परिचित सुगंध याद करें। उससे जुड़ी पहली याद को धीरे से उभरने दें।|तीन बार धीरे से कहें “मैं यहाँ हूँ”। शब्दों के बीच की ख़ामोशी सुनें।|मीडिया में तीन दशकों ने मुझे शब्दों के पीछे की कहानी सुनना सिखाया। अपनी आध्यात्मिक यात्रा में मैंने दिल की अनकही बातें सुनना सीखा।|मैं नीलम सिंह हूँ। मेरे लिए रोज़मर्रा के जीवन की कीमिया में रहस्य विद्या, आध्यात्मिक उपचार और समग्र उपाय साथ आते हैं। कभी शुरुआत किसी सवाल को पहली बार धीमे से कहने से होती है। फिर हम मिलकर एक सरल साधना खोजते हैं, जिससे उस समझ को हर दिन जिया जा सके।',
  );
  addRows(
    gardenWords,
    'es',
    'Más|Yoga|Aromaterapia|Meditación con mantras|Siéntate cómodamente. Relaja los hombros y siente el apoyo de la silla.|Recuerda un aroma familiar. Deja que surja el primer recuerdo que evoca.|Repite suavemente «Estoy aquí» tres veces. Escucha el silencio entre las palabras.|Tres décadas en los medios me enseñaron a escuchar la historia detrás de las palabras. Mi camino espiritual me enseñó a oír lo que el corazón calla.|Soy Nealum Singh. Combino ciencias místicas, sanación espiritual y remedios holísticos en la alquimia cotidiana. A veces todo comienza con una pregunta susurrada por primera vez. Juntos encontramos una práctica sencilla para llevar esa sabiduría a la vida diaria.',
  );
  addRows(
    gardenWords,
    'fr',
    'Plus|Yoga|Aromathérapie|Méditation par le mantra|Installez-vous confortablement. Relâchez les épaules et sentez le soutien de la chaise.|Évoquez un parfum familier. Laissez venir le premier souvenir qui lui est associé.|Répétez doucement « Je suis ici » trois fois. Écoutez le silence entre les mots.|Trois décennies dans les médias m’ont appris à écouter l’histoire derrière les mots. Mon chemin spirituel m’a appris à entendre ce que le cœur garde pour lui.|Je suis Nealum Singh. J’allie sciences mystiques, soins spirituels et remèdes holistiques dans une alchimie quotidienne. Tout commence parfois par une question murmurée pour la première fois. Ensemble, nous trouvons un geste simple pour en vivre la sagesse au quotidien.',
  );
  addRows(
    gardenWords,
    'pt',
    'Mais|Ioga|Aromaterapia|Meditação com mantras|Sente-se confortavelmente. Relaxe os ombros e sinta o apoio da cadeira.|Lembre-se de um aroma familiar. Deixe surgir a primeira lembrança que ele desperta.|Repita suavemente “Estou aqui” três vezes. Escute o silêncio entre as palavras.|Três décadas na mídia me ensinaram a ouvir a história por trás das palavras. Minha jornada espiritual me ensinou a ouvir o que o coração cala.|Sou Nealum Singh. Reúno ciências místicas, cura espiritual e práticas holísticas na alquimia do cotidiano. Às vezes tudo começa com uma pergunta sussurrada pela primeira vez. Juntos encontramos uma prática simples para viver essa sabedoria no dia a dia.',
  );
  addRows(
    gardenWords,
    'de',
    'Mehr|Yoga|Aromatherapie|Mantra-Meditation|Setze dich bequem hin. Lass die Schultern sinken und spüre den Kontakt zum Stuhl.|Denke an einen vertrauten Duft. Lass die erste Erinnerung daran auftauchen.|Sage dreimal leise „Ich bin hier“. Lausche der Stille zwischen den Worten.|Drei Jahrzehnte in den Medien haben mich gelehrt, die Geschichte hinter den Worten zu hören. Mein spiritueller Weg hat mich gelehrt, was das Herz verschweigt.|Ich bin Nealum Singh. In meiner alltäglichen Alchemie verbinde ich mystische Lehren, spirituelle Heilung und ganzheitliche Ansätze. Manchmal beginnt alles mit einer zum ersten Mal geflüsterten Frage. Gemeinsam finden wir eine einfache Übung, um diese Weisheit im Alltag zu leben.',
  );
  addRows(
    gardenWords,
    'gu',
    'વધુ|યોગ|સુગંધ ચિકિત્સા|મંત્ર ધ્યાન|આરામથી બેસો. ખભા ઢીલા છોડો અને ખુરશીનો ટેકો અનુભવો.|પરિચિત સુગંધ યાદ કરો. તેની સાથે જોડાયેલી પહેલી યાદને ઊભરવા દો.|ધીમેથી ત્રણ વાર કહો “હું અહીં છું”. શબ્દો વચ્ચેનું મૌન સાંભળો.|મીડિયામાં ત્રણ દાયકાએ મને શબ્દો પાછળની વાર્તા સાંભળતાં શીખવ્યું. મારી આધ્યાત્મિક યાત્રાએ હૃદયની અણકહી વાત સાંભળતાં શીખવ્યું.|હું નીલમ સિંહ છું. રોજિંદા જીવનની કીમિયામાં હું રહસ્યવિદ્યા, આધ્યાત્મિક ઉપચાર અને સર્વાંગી ઉપાયો જોડું છું. ક્યારેક શરૂઆત પહેલી વાર ધીમેથી પૂછેલા પ્રશ્નથી થાય છે. સાથે મળીને આપણે એ સમજને રોજ જીવવા એક સરળ સાધના શોધીએ છીએ.',
  );
  addRows(
    gardenWords,
    'ta',
    'மேலும்|யோகா|நறுமண சிகிச்சை|மந்திர தியானம்|வசதியாக அமருங்கள். தோள்களைத் தளர்த்தி நாற்காலியின் ஆதரவை உணருங்கள்.|பழக்கமான மணத்தை நினைவுகூருங்கள். முதலில் தோன்றும் நினைவை விரிய விடுங்கள்.|“நான் இங்கே இருக்கிறேன்” என மெதுவாக மூன்று முறை சொல்லுங்கள். சொற்களுக்கு இடையிலான மௌனத்தைக் கேளுங்கள்.|ஊடகத் துறையில் முப்பது ஆண்டுகள் சொற்களுக்குப் பின்னுள்ள கதையைக் கேட்கக் கற்றுத்தந்தன. என் ஆன்மிகப் பயணம் இதயம் சொல்லாததைக் கேட்கக் கற்றுத்தந்தது.|நான் நீலம் சிங். அன்றாட வாழ்வின் ரசவாதத்தில் மறைஞானம், ஆன்மிகச் சிகிச்சை மற்றும் முழுமையான நல வழிகளை இணைக்கிறேன். சில நேரங்களில் முதல் முறையாக மெதுவாகக் கேட்கப்படும் கேள்வியில் அது தொடங்குகிறது. அந்த ஞானத்தை வாழ்வில் கொண்டுவர நாம் இணைந்து ஓர் எளிய பயிற்சியைக் கண்டறிவோம்.',
  );
  addRows(
    gardenWords,
    'te',
    'మరిన్ని|యోగం|సుగంధ చికిత్స|మంత్ర ధ్యానం|హాయిగా కూర్చోండి. భుజాలు సడలించి కుర్చీ ఆసరాను గమనించండి.|పరిచయమైన సువాసనను తలచుకోండి. మొదటి జ్ఞాపకాన్ని మెల్లగా రానివ్వండి.|“నేను ఇక్కడ ఉన్నాను” అని మెల్లగా మూడుసార్లు చెప్పండి. మాటల మధ్య నిశ్శబ్దాన్ని వినండి.|మీడియాలో మూడు దశాబ్దాలు మాటల వెనుక కథను వినడం నేర్పాయి. నా ఆధ్యాత్మిక ప్రయాణం హృదయం చెప్పని మాటలను వినడం నేర్పింది.|నేను నీలమ్ సింగ్‌ని. రోజువారీ జీవిత పరివర్తనలో రహస్య విద్యలు, ఆధ్యాత్మిక చికిత్స, సమగ్ర పరిష్కారాలను కలుపుతాను. కొన్నిసార్లు తొలిసారి మెల్లగా అడిగే ప్రశ్నతో ఇది మొదలవుతుంది. ఆ జ్ఞానాన్ని జీవితంలోకి తెచ్చే సరళమైన సాధనను కలిసి కనుగొందాం.',
  );
  addRows(
    gardenWords,
    'kn',
    'ಇನ್ನಷ್ಟು|ಯೋಗ|ಸುಗಂಧ ಚಿಕಿತ್ಸೆ|ಮಂತ್ರ ಧ್ಯಾನ|ಆರಾಮವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಿ. ಭುಜಗಳನ್ನು ಸಡಿಲಿಸಿ ಕುರ್ಚಿಯ ಆಸರೆಯನ್ನು ಅನುಭವಿಸಿ.|ಪರಿಚಿತ ಸುಗಂಧವನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ಮೊದಲ ನೆನಪು ಮೂಡಲು ಬಿಡಿ.|“ನಾನು ಇಲ್ಲಿದ್ದೇನೆ” ಎಂದು ನಿಧಾನವಾಗಿ ಮೂರು ಬಾರಿ ಹೇಳಿ. ಪದಗಳ ನಡುವಿನ ಮೌನ ಆಲಿಸಿ.|ಮಾಧ್ಯಮದಲ್ಲಿ ಮೂರು ದಶಕಗಳು ಪದಗಳ ಹಿಂದಿನ ಕಥೆಯನ್ನು ಕೇಳಲು ಕಲಿಸಿದವು. ನನ್ನ ಆಧ್ಯಾತ್ಮಿಕ ಪಯಣ ಹೃದಯ ಹೇಳದ ಮಾತುಗಳನ್ನು ಕೇಳಲು ಕಲಿಸಿತು.|ನಾನು ನೀಲಂ ಸಿಂಗ್. ನಿತ್ಯದ ಬದುಕಿನ ಪರಿವರ್ತನೆಯಲ್ಲಿ ರಹಸ್ಯ ವಿದ್ಯೆ, ಆಧ್ಯಾತ್ಮಿಕ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಸಮಗ್ರ ಪರಿಹಾರಗಳನ್ನು ಬೆಸೆಯುತ್ತೇನೆ. ಕೆಲವೊಮ್ಮೆ ಮೊದಲ ಬಾರಿಗೆ ಮೆಲ್ಲಗೆ ಕೇಳುವ ಪ್ರಶ್ನೆಯಿಂದ ಇದು ಆರಂಭವಾಗುತ್ತದೆ. ಆ ಅರಿವನ್ನು ಬದುಕಿಗೆ ತರಲು ಸರಳ ಸಾಧನೆಯನ್ನು ಒಟ್ಟಿಗೆ ಹುಡುಕೋಣ.',
  );
  addRows(
    gardenWords,
    'ml',
    'കൂടുതൽ|യോഗ|സുഗന്ധ ചികിത്സ|മന്ത്രധ്യാനം|സുഖമായി ഇരിക്കുക. തോളുകൾ അയച്ച് കസേരയുടെ താങ്ങ് അനുഭവിക്കുക.|പരിചിതമായ ഒരു സുഗന്ധം ഓർക്കുക. ആദ്യ ഓർമ തെളിയാൻ അനുവദിക്കുക.|“ഞാൻ ഇവിടെയുണ്ട്” എന്ന് പതുക്കെ മൂന്നു തവണ പറയുക. വാക്കുകൾക്കിടയിലെ നിശ്ശബ്ദത കേൾക്കുക.|മാധ്യമരംഗത്തെ മൂന്നു പതിറ്റാണ്ടുകൾ വാക്കുകൾക്കു പിന്നിലെ കഥ കേൾക്കാൻ പഠിപ്പിച്ചു. എന്റെ ആത്മീയ യാത്ര ഹൃദയം പറയാതെ വയ്ക്കുന്നതു കേൾക്കാൻ പഠിപ്പിച്ചു.|ഞാൻ നീലം സിങ്. ദൈനംദിന ജീവിതത്തിന്റെ രസവിദ്യയിൽ നിഗൂഢശാസ്ത്രവും ആത്മീയ ചികിത്സയും സമഗ്ര പരിഹാരങ്ങളും കോർത്തിണക്കുന്നു. ചിലപ്പോൾ ആദ്യമായി മന്ത്രിക്കുന്ന ഒരു ചോദ്യത്തിൽ തുടക്കം കുറിക്കും. ആ അറിവ് ജീവിതത്തിലേക്ക് കൊണ്ടുവരാൻ ലളിതമായൊരു അഭ്യാസം നമുക്കൊരുമിച്ചു കണ്ടെത്താം.',
  );
  methods.forEach((m) =>
    phrase(
      'a private ' + m.toLowerCase() + ' online session with Nealum',
      'नीलम के साथ ' + vaText.get(m.toLowerCase())[1] + ' का निजी ऑनलाइन सत्र',
    ),
  );
  addRows(
    groups.flat().map((g) => g[1]),
    'hi',
    'काम खत्म करने का एक संकेत तय करें। कल का पहला काम लिखें, स्क्रीन बंद करें और नोट रख दें।|दो कामों के बीच पाँच मिनट ठहरें। फ़ोन अलग रखकर कमरे में रोशनी देखें।|हाँ कहने से पहले दस मिनट माँगें और देखें कि कितना कर पाना संभव है।|दोपहर में एक शब्द से वाक्य पूरा करें “अभी मुझे चाहिए…”। एक छोटा सा संभव कदम चुनें।|किसी पसंदीदा शौक के लिए दस मिनट निकालें। छोटी शुरुआत भी मायने रखती है।|अकेले में वाक्य पूरा करें “जब… हुआ तो मुझे… लगा। मैं चाहती हूँ कि…”। सोचें कि इसे साझा करना सुरक्षित और उपयोगी होगा या नहीं।|अपनी सीमा बोलकर देखें। जैसे “आज मैं पंद्रह मिनट दे सकती हूँ।”|सुने हुए शब्द और उनका समझा हुआ अर्थ साथ लिखें। फ़र्क समझने के लिए एक खुला सवाल बनाएँ।|बातचीत के समय फ़ोन अलग रखें। जो ज़रूरी लगा उसे अपने शब्दों में दोहराएँ।|किसी भरोसेमंद व्यक्ति को थोड़ी देर टहलने या बिना किसी काम के बात करने के लिए बुलाएँ।|हाल की तीन खरीद चुनें और बिना कोई राय बनाए हर खरीद की ज़रूरत लिखें।|ग़ैरज़रूरी खरीद से पहले भावना को पहचानें और ठहरें। कल फिर सोचें।|दो प्राथमिकताएँ और उनसे जुड़ा रोज़ का एक-एक खर्च लिखें।|साझा खर्च के बारे में एक स्पष्ट सवाल लिखें। सही लगे तो शांत समय में पूछें।|इस हफ़्ते कितना पर्याप्त है, लिखें। एक दिन के लिए तुलना की एक वजह से दूरी बनाएँ।|एक काम चुनें और लिखें कि उसका लाभ किसे होता है। एक और काम चुनें जिसे अधिक करना चाहेंगे।|सुबह के पहले पंद्रह मिनट किसी ज़रूरी परियोजना के लिए रखें।|एक चुनौती, उसका सामना कैसे किया और क्या बदला, इन पर तीन पंक्तियाँ लिखें।|दो संभावित भूमिकाएँ और हर भूमिका के किसी जानकार से पूछने के लिए एक सवाल लिखें।|मौजूदा ज़िम्मेदारियाँ लिखें और पूछने की तैयारी करें कि कौन सी समयसीमा पहले आती है।',
  );
  paths.forEach((p, i) =>
    phrase(
      p[1],
      [
        'आज शाम उस पल की एक बात फिर याद करें।',
        'वाक्य अपने शब्दों में पूरा करें “मैं चाहती हूँ कि आप समझें…”',
        'किसी उपयोगी चीज़ का नाम लें जो पहले से पास है।',
        'उस काम के लिए समय निकालें जिसे फिर करना अच्छा लगे।',
        'एक ऐसे ग्राहक को याद करें जिसकी मदद करना अच्छा लगे।',
      ][i],
    ),
  );
  const headings = [
    'What truth is your heart quietly searching for?',
    'मन की गहराइयों में आपका दिल किस सच की तलाश कर रहा है?',
    'તમારું હૃદય શાંતિથી કયા સત્યની શોધમાં છે?',
    'உங்கள் இதயம் அமைதியாக எந்த உண்மையைத் தேடுகிறது?',
    'మీ హృదయం మౌనంగా ఏ సత్యాన్ని వెతుకుతోంది?',
    'ನಿಮ್ಮ ಹೃದಯ ಮೌನವಾಗಿ ಯಾವ ಸತ್ಯವನ್ನು ಹುಡುಕುತ್ತಿದೆ?',
    'നിങ്ങളുടെ ഹൃദയം നിശ്ശബ്ദമായി ഏതു സത്യമാണ് തേടുന്നത്?',
    '¿Qué verdad busca en silencio tu corazón ?'.replace(' ?', '?'),
    'Quelle vérité votre cœur cherche-t-il en silence ?',
    'Que verdade seu coração busca em silêncio?',
    'Nach welcher Wahrheit sucht dein Herz in aller Stille?',
    'তোমাৰ হৃদয়ে নীৰৱে কোন সত্য বিচাৰিছে?',
    'আপনার হৃদয় নীরবে কোন সত্য খুঁজছে?',
    'तुमचं मन शांतपणे कोणतं सत्य शोधत आहे?',
    'ਤੁਹਾਡਾ ਦਿਲ ਚੁੱਪਚਾਪ ਕਿਸ ਸੱਚ ਦੀ ਭਾਲ ਕਰ ਰਿਹਾ ਹੈ?',
    'ଆପଣଙ୍କ ହୃଦୟ ନୀରବରେ କେଉଁ ସତ୍ୟ ଖୋଜୁଛି?',
    'آپ کا دل خاموشی سے کس سچ کی تلاش میں ہے؟',
    'तपाईंको मन चुपचाप कुन सत्य खोजिरहेको छ?',
    'अहाँक मोन चुपचाप कोन सत्य ताकि रहल अछि?',
    'توهان جي دل خاموشيءَ سان ڪهڙي سچ جي ڳولا ۾ آهي؟',
    'तुमचें काळीज निमाणें खंयचें सत्य सोदता?',
    'عن أيّ حقيقة يبحث قلبك في صمت؟',
    '你的心正默默寻找怎样的真相？',
    '你的心正默默尋找怎樣的真相？',
    'Naar welke waarheid zoekt je hart in stilte?',
    'Quale verità cerca in silenzio il tuo cuore?',
    'あなたの心は、どんな真実を静かに探し求めていますか？',
    '당신의 마음은 어떤 진실을 조용히 찾고 있나요?',
    'Какую истину в тишине ищет ваше сердце?',
    'Kebenaran apa yang diam-diam dicari hatimu?',
    'Kebenaran apakah yang dicari hatimu dalam diam?',
    'หัวใจของคุณกำลังค้นหาความจริงใดอย่างเงียบ ๆ',
    'Trái tim bạn đang lặng lẽ tìm kiếm sự thật nào?',
    'Kalbin sessizce hangi gerçeği arıyor?',
    'Jakiej prawdy po cichu szuka twoje serce?',
    'Vilken sanning söker ditt hjärta i stillhet?',
    'Ποια αλήθεια αναζητά σιωπηλά η καρδιά σου;',
    'איזו אמת הלב שלך מחפש בשקט?',
    'دلت در سکوت به دنبال کدام حقیقت می‌گردد؟',
    'Яку істину тихо шукає твоє серце?',
    'Moyo wako unatafuta ukweli gani kimyakimya?',
    'Anong katotohanan ang tahimik na hinahanap ng puso mo?',
  ];
  headings[1] = 'आपका दिल ख़ामोशी से किस सच की तलाश कर रहा है?';
  vaText.set(headings[0].toLowerCase(), headings);
  const stillWater = [
    'Let the heart rest awhile. Some answers come softly, like the first light on still water. Until then, there is peace in simply being here.',
  ];
  addRows(
    stillWater,
    'hi',
    'दिल को ज़रा ठहरने दें। कुछ जवाब चुपके से उतरते हैं, जैसे शांत झील पर सुबह की पहली किरण। तब तक, बस इस पल में होने का सुकून लें।',
  );
  addRows(
    stillWater,
    'gu',
    'હૃદયને થોડી વાર વિસામો આપો. કેટલાક જવાબો શાંત જળ પર સવારના પહેલા કિરણની જેમ હળવેથી ઊતરે છે. ત્યાં સુધી આ ક્ષણમાં હોવાની શાંતિ માણો.',
  );
  addRows(
    stillWater,
    'ta',
    'இதயம் சற்று இளைப்பாறட்டும். அமைதியான நீரில் விழும் விடியலின் முதல் ஒளிபோல் சில பதில்கள் மெதுவாக வரும். அதுவரை இந்தக் கணத்தில் இருப்பதே அமைதி.',
  );
  addRows(
    stillWater,
    'te',
    'హృదయానికి కాస్త విశ్రాంతినివ్వండి. ప్రశాంతమైన నీటిపై తొలివెలుగులా కొన్ని జవాబులు మెల్లగా వస్తాయి. అప్పటివరకు ఈ క్షణంలో ఉండటంలోనే శాంతి ఉంది.',
  );
  addRows(
    stillWater,
    'kn',
    'ಹೃದಯವು ಕೊಂಚ ವಿಶ್ರಮಿಸಲಿ. ನಿಶ್ಚಲ ನೀರಿನ ಮೇಲೆ ಬೀಳುವ ಮೊದಲ ಬೆಳಕಿನಂತೆ ಕೆಲವು ಉತ್ತರಗಳು ಮೆಲ್ಲಗೆ ಬರುತ್ತವೆ. ಅಲ್ಲಿಯವರೆಗೆ ಈ ಕ್ಷಣದಲ್ಲಿ ಇರುವುದೇ ನೆಮ್ಮದಿ.',
  );
  addRows(
    stillWater,
    'ml',
    'ഹൃദയം അല്പം വിശ്രമിക്കട്ടെ. നിശ്ചലമായ ജലത്തിൽ പുലരിയുടെ ആദ്യവെളിച്ചം പോലെ ചില ഉത്തരങ്ങൾ മെല്ലെ വരും. അതുവരെ ഈ നിമിഷത്തിൽ ആയിരിക്കുന്നതിൽത്തന്നെ ശാന്തിയുണ്ട്.',
  );
  addRows(
    stillWater,
    'es',
    'Deja que el corazón descanse un momento. Algunas respuestas llegan suavemente, como la primera luz sobre el agua en calma. Mientras tanto, hay paz en el simple hecho de estar aquí.',
  );
  addRows(
    stillWater,
    'fr',
    'Que le cœur se repose un instant. Certaines réponses viennent doucement, comme la première lumière sur l’eau calme. En attendant, il y a de la paix à être simplement là.',
  );
  addRows(
    stillWater,
    'pt',
    'Deixe o coração descansar um pouco. Algumas respostas chegam de mansinho, como a primeira luz sobre águas tranquilas. Até lá, há paz em simplesmente estar aqui.',
  );
  addRows(
    stillWater,
    'de',
    'Lass das Herz ein wenig ruhen. Manche Antworten kommen leise wie das erste Licht auf stillem Wasser. Bis dahin liegt Frieden darin, einfach hier zu sein.',
  );
  const counselCopy = [
    'Counsel Kept in Confidence',
    'Nealum listens with her heart, weaving the wisdom of tarot, astrology, numerology and more into personalised guidance for your soul’s deeper questions.',
  ];
  addRows(
    counselCopy,
    'hi',
    'गोपनीय परामर्श|नीलम दिल से सुनती हैं और टैरो, ज्योतिष, अंकशास्त्र और अन्य विद्याओं के ज्ञान को पिरोकर आपकी आत्मा के गहरे सवालों के लिए व्यक्तिगत मार्गदर्शन देती हैं।',
  );
  addRows(
    counselCopy,
    'gu',
    'ગોપનીય પરામર્શ|નીલમ હૃદયથી સાંભળે છે અને ટેરો, જ્યોતિષ, અંકશાસ્ત્ર અને અન્ય વિદ્યાઓના જ્ઞાનને વણીને તમારા આત્માના ઊંડા પ્રશ્નો માટે વ્યક્તિગત માર્ગદર્શન આપે છે.',
  );
  addRows(
    counselCopy,
    'ta',
    'ரகசியம் காக்கப்படும் ஆலோசனை|நீலம் மனதாரக் கேட்டு, டாரோ, ஜோதிடம், எண் கணிதம் மற்றும் பிற கலைகளின் ஞானத்தை இணைத்து, உங்கள் ஆன்மாவின் ஆழமான கேள்விகளுக்குத் தனிப்பட்ட வழிகாட்டுதலை வழங்குகிறார்.',
  );
  addRows(
    counselCopy,
    'te',
    'గోప్యమైన సలహా|నీలమ్ మనసుతో విని, టారో, జ్యోతిష్యం, సంఖ్యాశాస్త్రం, ఇతర విద్యల జ్ఞానాన్ని మేళవించి మీ అంతరాత్మలోని లోతైన ప్రశ్నలకు వ్యక్తిగత మార్గదర్శనం అందిస్తారు.',
  );
  addRows(
    counselCopy,
    'kn',
    'ಗೌಪ್ಯ ಸಮಾಲೋಚನೆ|ನೀಲಂ ಮನಸಾರೆ ಆಲಿಸಿ, ಟ್ಯಾರೋ, ಜ್ಯೋತಿಷ್ಯ, ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಮತ್ತು ಇತರ ವಿದ್ಯೆಗಳ ಜ್ಞಾನವನ್ನು ಒಗ್ಗೂಡಿಸಿ ನಿಮ್ಮ ಅಂತರಾತ್ಮದ ಆಳವಾದ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾರೆ.',
  );
  addRows(
    counselCopy,
    'ml',
    'രഹസ്യസ്വഭാവം കാത്തുസൂക്ഷിക്കുന്ന മാർഗനിർദേശം|നീലം ഹൃദയപൂർവം കേൾക്കുന്നു. ടാരോ, ജ്യോതിഷം, സംഖ്യാശാസ്ത്രം, തുടങ്ങിയവയുടെ ജ്ഞാനം കോർത്തിണക്കി നിങ്ങളുടെ ആത്മാവിന്റെ ആഴത്തിലുള്ള ചോദ്യങ്ങൾക്ക് വ്യക്തിഗത മാർഗനിർദേശം നൽകുന്നു.',
  );
  addRows(
    counselCopy,
    'es',
    'Orientación confidencial|Nealum escucha con el corazón y entrelaza la sabiduría del tarot, la astrología, la numerología y otras disciplinas para ofrecerte una guía personal ante las preguntas más profundas de tu alma.',
  );
  addRows(
    counselCopy,
    'fr',
    'Conseils en toute confidentialité|Nealum écoute avec le cœur et tisse ensemble la sagesse du tarot, de l’astrologie, de la numérologie et d’autres traditions pour vous guider au fil des questions les plus profondes de votre âme.',
  );
  addRows(
    counselCopy,
    'pt',
    'Orientação em confiança|Nealum escuta com o coração e une a sabedoria do tarô, da astrologia, da numerologia e de outras práticas para oferecer orientação personalizada às questões mais profundas da sua alma.',
  );
  addRows(
    counselCopy,
    'de',
    'Vertrauliche Beratung|Nealum hört mit dem Herzen zu und verbindet die Weisheit von Tarot, Astrologie, Numerologie und weiteren Traditionen zu einer persönlichen Begleitung bei den tiefsten Fragen deiner Seele.',
  );
  const uiKeys =
    'Week|Choose a language|More languages|Search languages|Indian languages|Worldwide|Remembered on this device|Continue|Clear answers|Sample session|Enquire|Try a ritual|Create a ritual|A daily ritual|View ritual|Save card|Adjust|Gift bag|Include in gift bag|Add a personal note.|Write a dedication|Personal report|Private session|Review answers|Free personal report|My summary|Close|Menu|Ask a question|Method|Area of focus|Language|Start again|Choose a focus and a method.|Leave with a ritual and one next step.|Online|In person|Follow-up|Connect with Nealum|Mood|Duration|Seven days of reflection'.split(
      '|',
    );
  addRows(
    uiKeys,
    'es',
    'Semana|Elige un idioma|Más idiomas|Buscar idiomas|Idiomas de la India|Otros idiomas|Se recuerda en este dispositivo|Continuar|Borrar respuestas|Sesión de ejemplo|Consultar|Probar un ritual|Crear un ritual|Ritual diario|Ver ritual|Guardar tarjeta|Ajustar|Bolsa de regalo|Añadir a la bolsa|Añade una nota personal.|Escribe una dedicatoria|Informe personal|Sesión privada|Revisar respuestas|Informe personal gratuito|Mi resumen|Cerrar|Menú|Haz una pregunta|Método|Tema|Idioma|Volver a empezar|Elige un tema y un método.|Llévate un ritual y un próximo paso.|En línea|En persona|Seguimiento|Habla con Nealum|Estado de ánimo|Duración|Siete días de reflexión',
  );
  addRows(
    uiKeys,
    'fr',
    'Semaine|Choisir une langue|Autres langues|Rechercher une langue|Langues de l’Inde|Autres régions|Choix mémorisé sur cet appareil|Continuer|Effacer les réponses|Exemple de séance|Se renseigner|Essayer un rituel|Créer un rituel|Rituel quotidien|Voir le rituel|Enregistrer la carte|Ajuster|Coffret cadeau|Ajouter au coffret|Ajoutez un mot personnel.|Écrire une dédicace|Bilan personnel|Séance privée|Revoir les réponses|Bilan personnel gratuit|Mon résumé|Fermer|Menu|Poser une question|Méthode|Thème|Langue|Recommencer|Choisissez un thème et une méthode.|Repartez avec un rituel et une prochaine étape.|En ligne|En personne|Suivi|Contacter Nealum|Humeur|Durée|Sept jours de réflexion',
  );
  addRows(
    uiKeys,
    'pt',
    'Semana|Escolha um idioma|Mais idiomas|Buscar idiomas|Idiomas da Índia|Outras regiões|Salvo neste dispositivo|Continuar|Limpar respostas|Sessão de exemplo|Consultar|Experimentar ritual|Criar ritual|Ritual diário|Ver ritual|Salvar cartão|Ajustar|Sacola de presente|Adicionar à sacola|Adicione uma mensagem pessoal.|Escreva uma dedicatória|Relatório pessoal|Sessão privada|Rever respostas|Relatório pessoal gratuito|Meu resumo|Fechar|Menu|Faça uma pergunta|Método|Tema|Idioma|Recomeçar|Escolha um tema e um método.|Leve um ritual e um próximo passo.|Online|Presencial|Acompanhamento|Falar com Nealum|Humor|Duração|Sete dias de reflexão',
  );
  addRows(
    uiKeys,
    'de',
    'Woche|Sprache wählen|Weitere Sprachen|Sprache suchen|Sprachen Indiens|Weltweit|Auf diesem Gerät gespeichert|Weiter|Antworten löschen|Beispielsitzung|Anfragen|Ritual ausprobieren|Ritual erstellen|Tägliches Ritual|Ritual ansehen|Karte speichern|Anpassen|Geschenktasche|Hinzufügen|Persönliche Nachricht hinzufügen.|Widmung schreiben|Persönlicher Bericht|Einzelsitzung|Antworten prüfen|Kostenloser persönlicher Bericht|Meine Übersicht|Schließen|Menü|Frage stellen|Methode|Thema|Sprache|Neu beginnen|Wähle ein Thema und eine Methode.|Nimm ein Ritual und einen nächsten Schritt mit.|Online|Vor Ort|Nachgespräch|Nealum kontaktieren|Stimmung|Dauer|Sieben Tage der Reflexion',
  );
  addRows(
    uiKeys,
    'gu',
    'અઠવાડિયું|ભાષા પસંદ કરો|વધુ ભાષાઓ|ભાષા શોધો|ભારતીય ભાષાઓ|વિશ્વભરની ભાષાઓ|આ ઉપકરણ પર યાદ રહેશે|આગળ વધો|જવાબો કાઢો|સત્રની ઝલક|પૂછપરછ|સાધના અજમાવો|સાધના બનાવો|દૈનિક સાધના|સાધના જુઓ|કાર્ડ સાચવો|ફેરફાર કરો|ભેટની થેલી|ભેટમાં ઉમેરો|અંગત સંદેશ ઉમેરો.|સંદેશ લખો|વ્યક્તિગત અહેવાલ|ખાનગી સત્ર|જવાબ જુઓ|મફત વ્યક્તિગત અહેવાલ|મારો સારાંશ|બંધ કરો|મેનુ|પ્રશ્ન પૂછો|પદ્ધતિ|વિષય|ભાષા|ફરી શરૂ કરો|વિષય અને પદ્ધતિ પસંદ કરો.|એક સાધના અને આગળનું પગલું જાણો.|ઑનલાઇન|રૂબરૂ|ફરી મુલાકાત|નીલમનો સંપર્ક કરો|મનોભાવ|સમયગાળો|સાત દિવસનું ચિંતન',
  );
  addRows(
    uiKeys,
    'ta',
    'வாரம்|மொழியைத் தேர்ந்தெடுக்கவும்|மேலும் மொழிகள்|மொழி தேடல்|இந்திய மொழிகள்|உலக மொழிகள்|இந்தச் சாதனத்தில் நினைவில் இருக்கும்|தொடரவும்|பதில்களை அழிக்கவும்|மாதிரி அமர்வு|விசாரிக்க|பயிற்சி செய்க|பயிற்சியை உருவாக்கு|தினசரி பயிற்சி|பயிற்சியைக் காண்க|அட்டையைச் சேமி|மாற்று|பரிசுப் பை|பையில் சேர்|தனிப்பட்ட செய்தியைச் சேர்க்கவும்.|வாழ்த்து எழுதவும்|தனிப்பட்ட அறிக்கை|தனிப்பட்ட அமர்வு|பதில்களைப் பார்க்கவும்|இலவச தனிப்பட்ட அறிக்கை|என் சுருக்கம்|மூடு|பட்டி|கேள்வி கேளுங்கள்|முறை|தலைப்பு|மொழி|மீண்டும் தொடங்கு|தலைப்பையும் முறையையும் தேர்ந்தெடுங்கள்.|ஒரு பயிற்சியையும் அடுத்த படியையும் அறியுங்கள்.|இணையத்தில்|நேரில்|தொடர் சந்திப்பு|நீலமைத் தொடர்புகொள்ளவும்|மனநிலை|காலம்|ஏழு நாட்கள் சிந்தனை',
  );
  addRows(
    uiKeys,
    'te',
    'వారం|భాష ఎంచుకోండి|మరిన్ని భాషలు|భాష వెతకండి|భారతీయ భాషలు|ప్రపంచ భాషలు|ఈ పరికరంలో గుర్తుంటుంది|కొనసాగించండి|జవాబులు తొలగించండి|నమూనా సమావేశం|విచారించండి|సాధన చేయండి|సాధన రూపొందించండి|రోజువారీ సాధన|సాధన చూడండి|కార్డు సేవ్ చేయండి|మార్చండి|బహుమతి సంచి|సంచిలో చేర్చండి|వ్యక్తిగత సందేశం జోడించండి.|సందేశం రాయండి|వ్యక్తిగత నివేదిక|వ్యక్తిగత సమావేశం|జవాబులు చూడండి|ఉచిత వ్యక్తిగత నివేదిక|నా సారాంశం|మూసివేయి|మెనూ|ప్రశ్న అడగండి|విధానం|అంశం|భాష|మళ్లీ ప్రారంభించండి|అంశం, విధానం ఎంచుకోండి.|ఒక సాధన, తదుపరి అడుగు తెలుసుకోండి.|ఆన్‌లైన్|నేరుగా|తదుపరి సమావేశం|నీలమ్‌ను సంప్రదించండి|మానసిక స్థితి|వ్యవధి|ఏడు రోజుల ఆత్మపరిశీలన',
  );
  addRows(
    uiKeys,
    'kn',
    'ವಾರ|ಭಾಷೆ ಆರಿಸಿ|ಹೆಚ್ಚಿನ ಭಾಷೆಗಳು|ಭಾಷೆ ಹುಡುಕಿ|ಭಾರತೀಯ ಭಾಷೆಗಳು|ವಿಶ್ವದ ಭಾಷೆಗಳು|ಈ ಸಾಧನದಲ್ಲಿ ನೆನಪಿರುತ್ತದೆ|ಮುಂದುವರಿಸಿ|ಉತ್ತರ ಅಳಿಸಿ|ಮಾದರಿ ಅಧಿವೇಶನ|ವಿಚಾರಿಸಿ|ಸಾಧನೆ ಮಾಡಿ|ಸಾಧನೆ ರಚಿಸಿ|ದೈನಂದಿನ ಸಾಧನೆ|ಸಾಧನೆ ನೋಡಿ|ಕಾರ್ಡ್ ಉಳಿಸಿ|ಬದಲಿಸಿ|ಉಡುಗೊರೆ ಚೀಲ|ಚೀಲಕ್ಕೆ ಸೇರಿಸಿ|ವೈಯಕ್ತಿಕ ಸಂದೇಶ ಸೇರಿಸಿ.|ಸಂದೇಶ ಬರೆಯಿರಿ|ವೈಯಕ್ತಿಕ ವರದಿ|ಖಾಸಗಿ ಅಧಿವೇಶನ|ಉತ್ತರ ಪರಿಶೀಲಿಸಿ|ಉಚಿತ ವೈಯಕ್ತಿಕ ವರದಿ|ನನ್ನ ಸಾರಾಂಶ|ಮುಚ್ಚಿ|ಮೆನು|ಪ್ರಶ್ನೆ ಕೇಳಿ|ವಿಧಾನ|ವಿಷಯ|ಭಾಷೆ|ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ|ವಿಷಯ ಮತ್ತು ವಿಧಾನ ಆರಿಸಿ.|ಸಾಧನೆ ಮತ್ತು ಮುಂದಿನ ಹೆಜ್ಜೆ ತಿಳಿಯಿರಿ.|ಆನ್‌ಲೈನ್|ನೇರವಾಗಿ|ಮರುಭೇಟಿ|ನೀಲಮ್ ಸಂಪರ್ಕಿಸಿ|ಮನಸ್ಥಿತಿ|ಅವಧಿ|ಏಳು ದಿನಗಳ ಚಿಂತನೆ',
  );
  addRows(
    uiKeys,
    'ml',
    'ആഴ്ച|ഭാഷ തിരഞ്ഞെടുക്കൂ|കൂടുതൽ ഭാഷകൾ|ഭാഷ തിരയൂ|ഇന്ത്യൻ ഭാഷകൾ|ലോകഭാഷകൾ|ഈ ഉപകരണത്തിൽ ഓർക്കും|തുടരുക|ഉത്തരങ്ങൾ മായ്ക്കുക|മാതൃകാ സെഷൻ|അന്വേഷിക്കുക|സാധന പരീക്ഷിക്കുക|സാധന ഒരുക്കുക|ദൈനംദിന സാധന|സാധന കാണുക|കാർഡ് സൂക്ഷിക്കുക|മാറ്റുക|സമ്മാന സഞ്ചി|സഞ്ചിയിൽ ചേർക്കുക|വ്യക്തിപരമായ കുറിപ്പ് ചേർക്കുക.|സന്ദേശം എഴുതുക|വ്യക്തിഗത റിപ്പോർട്ട്|സ്വകാര്യ സെഷൻ|ഉത്തരങ്ങൾ കാണുക|സൗജന്യ വ്യക്തിഗത റിപ്പോർട്ട്|എന്റെ സംഗ്രഹം|അടയ്ക്കുക|മെനു|ചോദ്യം ചോദിക്കൂ|രീതി|വിഷയം|ഭാഷ|വീണ്ടും തുടങ്ങുക|വിഷയവും രീതിയും തിരഞ്ഞെടുക്കൂ.|സാധനയും അടുത്ത ചുവടും അറിയൂ.|ഓൺലൈൻ|നേരിട്ട്|തുടർ കൂടിക്കാഴ്ച|നീലമിനെ ബന്ധപ്പെടുക|മാനസികാവസ്ഥ|ദൈർഘ്യം|ഏഴു ദിവസത്തെ ചിന്ത',
  );
  const toolsKeys =
    'Device translation|Close language picker|Choose a sense|Choose a life path|Language and help|Close chat|Your message|Review answers|Next sense|Pause|Resume|End|Start|minutes|seconds left|of|View ritual card|My summary|A few preferences|How does today feel?|Practice|Daily time|Suggestions|Free practices only|Products|Both|See my results|Preferences|Final step|Free reflection|How often in the past two weeks? Answers stay in this tab.|Your first insight|Choose a frequency for each statement before continuing.|Connect with Nealum|Gift bag|Back to top|Four weeks together'.split(
      '|',
    );
  addRows(
    toolsKeys,
    'es',
    'Traducción del dispositivo|Cerrar idiomas|Elige un sentido|Elige un tema|Idioma y ayuda|Cerrar chat|Tu mensaje|Revisar respuestas|Siguiente sentido|Pausa|Reanudar|Terminar|Empezar|minutos|segundos restantes|de|Ver tarjeta del ritual|Mi resumen|Preferencias|¿Cómo te sientes hoy?|Práctica|Tiempo diario|Sugerencias|Solo prácticas gratuitas|Productos|Ambos|Ver resultados|Preferencias|Último paso|Reflexión gratuita|¿Con qué frecuencia en las últimas dos semanas? Las respuestas se quedan en esta pestaña.|Primer descubrimiento|Elige una frecuencia para cada frase antes de continuar.|Contactar con Nealum|Bolsa de regalo|Volver arriba|Cuatro semanas juntos',
  );
  addRows(
    toolsKeys,
    'fr',
    'Traduction sur cet appareil|Fermer le choix de langue|Choisir un sens|Choisir un thème|Langue et aide|Fermer la discussion|Votre message|Revoir les réponses|Sens suivant|Pause|Reprendre|Terminer|Commencer|minutes|secondes restantes|sur|Voir la carte du rituel|Mon résumé|Quelques préférences|Comment vous sentez-vous aujourd’hui ?|Pratique|Temps quotidien|Suggestions|Pratiques gratuites uniquement|Produits|Les deux|Voir mes résultats|Préférences|Dernière étape|Réflexion gratuite|À quelle fréquence ces deux dernières semaines ? Les réponses restent dans cet onglet.|Premier éclairage|Indiquez la fréquence pour chaque phrase avant de continuer.|Contacter Nealum|Coffret cadeau|Haut de page|Quatre semaines ensemble',
  );
  addRows(
    toolsKeys,
    'pt',
    'Tradução no dispositivo|Fechar idiomas|Escolha um sentido|Escolha um tema|Idioma e ajuda|Fechar conversa|Sua mensagem|Rever respostas|Próximo sentido|Pausar|Retomar|Terminar|Começar|minutos|segundos restantes|de|Ver cartão do ritual|Meu resumo|Algumas preferências|Como se sente hoje?|Prática|Tempo diário|Sugestões|Apenas práticas gratuitas|Produtos|Ambos|Ver resultados|Preferências|Última etapa|Reflexão gratuita|Com que frequência nas últimas duas semanas? As respostas ficam nesta aba.|Primeira percepção|Escolha uma frequência para cada frase antes de continuar.|Falar com Nealum|Sacola de presente|Voltar ao topo|Quatro semanas juntos',
  );
  addRows(
    toolsKeys,
    'de',
    'Geräteübersetzung|Sprachauswahl schließen|Sinn wählen|Thema wählen|Sprache und Hilfe|Chat schließen|Nachricht|Antworten prüfen|Nächster Sinn|Pause|Fortsetzen|Beenden|Starten|Minuten|Sekunden übrig|von|Ritualkarte ansehen|Meine Übersicht|Einige Wünsche|Wie fühlt sich der Tag heute an?|Übung|Tägliche Zeit|Vorschläge|Nur kostenlose Übungen|Produkte|Beides|Ergebnis ansehen|Wünsche|Letzter Schritt|Kostenlose Reflexion|Wie oft in den letzten zwei Wochen? Antworten bleiben in diesem Tab.|Erste Erkenntnis|Bitte für jede Aussage eine Häufigkeit wählen.|Nealum kontaktieren|Geschenktasche|Nach oben|Vier Wochen zusammen',
  );
  addRows(
    toolsKeys,
    'gu',
    'ઉપકરણ દ્વારા અનુવાદ|ભાષા પસંદગી બંધ કરો|ઇન્દ્રિય પસંદ કરો|વિષય પસંદ કરો|ભાષા અને મદદ|ચેટ બંધ કરો|તમારો સંદેશ|જવાબ જુઓ|આગલી ઇન્દ્રિય|વિરામ|ફરી શરૂ કરો|સમાપ્ત|શરૂ કરો|મિનિટ|સેકન્ડ બાકી|માંથી|સાધના કાર્ડ જુઓ|મારો સારાંશ|પસંદગી|આજે કેવું લાગે છે?|અભ્યાસ|રોજનો સમય|સૂચનો|ફક્ત મફત અભ્યાસ|ઉત્પાદનો|બંને|પરિણામ જુઓ|પસંદગી|છેલ્લું પગલું|મફત આત્મચિંતન|છેલ્લાં બે અઠવાડિયામાં કેટલી વાર? જવાબ આ ટૅબમાં રહેશે.|પ્રથમ સમજ|આગળ વધતાં પહેલાં દરેક માટે આવૃત્તિ પસંદ કરો.|નીલમનો સંપર્ક કરો|ભેટની થેલી|ઉપર જાઓ|ચાર અઠવાડિયાનો સાથ',
  );
  addRows(
    toolsKeys,
    'ta',
    'சாதன மொழிபெயர்ப்பு|மொழித் தேர்வை மூடு|புலனைத் தேர்ந்தெடு|தலைப்பைத் தேர்ந்தெடு|மொழியும் உதவியும்|உரையாடலை மூடு|உங்கள் செய்தி|பதில்களைப் பாருங்கள்|அடுத்த புலன்|இடைநிறுத்து|தொடரவும்|முடி|தொடங்கு|நிமிடங்கள்|விநாடிகள் மீதம்|இல்|பயிற்சி அட்டையைக் காண்க|என் சுருக்கம்|சில விருப்பங்கள்|இன்று எப்படி உணர்கிறீர்கள்?|பயிற்சி|தினசரி நேரம்|பரிந்துரைகள்|இலவசப் பயிற்சிகள் மட்டும்|பொருட்கள்|இரண்டும்|முடிவுகள்|விருப்பங்கள்|இறுதிப் படி|இலவச சுய சிந்தனை|கடந்த இரண்டு வாரங்களில் எத்தனை முறை? பதில்கள் இங்கேயே இருக்கும்.|முதல் புரிதல்|ஒவ்வொரு கூற்றுக்கும் எத்தனை முறை என்பதைத் தேர்ந்தெடுக்கவும்.|நீலமைத் தொடர்புகொள்ளவும்|பரிசுப் பை|மேலே|நான்கு வாரங்கள் ஒன்றாக',
  );
  addRows(
    toolsKeys,
    'te',
    'పరికరంలో అనువాదం|భాషల ఎంపిక మూసివేయండి|ఇంద్రియం ఎంచుకోండి|అంశం ఎంచుకోండి|భాష, సహాయం|చాట్ మూసివేయండి|మీ సందేశం|జవాబులు చూడండి|తదుపరి ఇంద్రియం|విరామం|కొనసాగించు|ముగించు|ప్రారంభించు|నిమిషాలు|సెకన్లు మిగిలాయి|లో|సాధన కార్డు చూడండి|నా సారాంశం|కొన్ని ఎంపికలు|ఈరోజు ఎలా అనిపిస్తోంది?|సాధన|రోజువారీ సమయం|సూచనలు|ఉచిత సాధనలు మాత్రమే|ఉత్పత్తులు|రెండూ|ఫలితాలు చూడండి|ఎంపికలు|చివరి దశ|ఉచిత ఆత్మపరిశీలన|గత రెండు వారాల్లో ఎన్నిసార్లు? జవాబులు ఈ ట్యాబ్‌లోనే ఉంటాయి.|మొదటి అవగాహన|ప్రతి వాక్యానికీ ఎన్నిసార్లో ఎంచుకోండి.|నీలమ్‌ను సంప్రదించండి|బహుమతి సంచి|పైకి|కలిసి నాలుగు వారాలు',
  );
  addRows(
    toolsKeys,
    'kn',
    'ಸಾಧನದಲ್ಲಿ ಅನುವಾದ|ಭಾಷೆ ಆಯ್ಕೆ ಮುಚ್ಚಿ|ಇಂದ್ರಿಯ ಆರಿಸಿ|ವಿಷಯ ಆರಿಸಿ|ಭಾಷೆ ಮತ್ತು ಸಹಾಯ|ಚಾಟ್ ಮುಚ್ಚಿ|ಸಂದೇಶ|ಉತ್ತರ ನೋಡಿ|ಮುಂದಿನ ಇಂದ್ರಿಯ|ವಿರಾಮ|ಮುಂದುವರಿಸಿ|ಮುಗಿಸಿ|ಆರಂಭಿಸಿ|ನಿಮಿಷಗಳು|ಸೆಕೆಂಡು ಬಾಕಿ|ರಲ್ಲಿ|ಸಾಧನೆ ಕಾರ್ಡ್ ನೋಡಿ|ನನ್ನ ಸಾರಾಂಶ|ಕೆಲವು ಆಯ್ಕೆಗಳು|ಇಂದು ಹೇಗನಿಸುತ್ತದೆ?|ಸಾಧನೆ|ದೈನಂದಿನ ಸಮಯ|ಸಲಹೆಗಳು|ಉಚಿತ ಸಾಧನೆಗಳು ಮಾತ್ರ|ಉತ್ಪನ್ನಗಳು|ಎರಡೂ|ಫಲಿತಾಂಶ ನೋಡಿ|ಆಯ್ಕೆಗಳು|ಕೊನೆಯ ಹಂತ|ಉಚಿತ ಚಿಂತನೆ|ಕಳೆದ ಎರಡು ವಾರಗಳಲ್ಲಿ ಎಷ್ಟು ಬಾರಿ? ಉತ್ತರಗಳು ಈ ಟ್ಯಾಬ್‌ನಲ್ಲೇ ಇರುತ್ತವೆ.|ಮೊದಲ ಅರಿವು|ಪ್ರತಿಯೊಂದಕ್ಕೂ ಎಷ್ಟು ಬಾರಿ ಎಂದು ಆರಿಸಿ.|ನೀಲಮ್ ಸಂಪರ್ಕಿಸಿ|ಉಡುಗೊರೆ ಚೀಲ|ಮೇಲಕ್ಕೆ|ಒಟ್ಟಿಗೆ ನಾಲ್ಕು ವಾರಗಳು',
  );
  addRows(
    toolsKeys,
    'ml',
    'ഉപകരണത്തിലെ വിവർത്തനം|ഭാഷാ തിരഞ്ഞെടുപ്പ് അടയ്ക്കുക|ഇന്ദ്രിയം തിരഞ്ഞെടുക്കൂ|വിഷയം തിരഞ്ഞെടുക്കൂ|ഭാഷയും സഹായവും|ചാറ്റ് അടയ്ക്കുക|സന്ദേശം|ഉത്തരങ്ങൾ കാണുക|അടുത്ത ഇന്ദ്രിയം|നിർത്തുക|തുടരുക|അവസാനിപ്പിക്കുക|തുടങ്ങുക|മിനിറ്റ്|സെക്കൻഡ് ബാക്കി|ൽ|സാധന കാർഡ് കാണുക|എന്റെ സംഗ്രഹം|ചില ഇഷ്ടങ്ങൾ|ഇന്ന് എങ്ങനെ തോന്നുന്നു?|സാധന|ദിവസത്തെ സമയം|നിർദേശങ്ങൾ|സൗജന്യ സാധനകൾ മാത്രം|ഉൽപ്പന്നങ്ങൾ|രണ്ടും|ഫലം കാണുക|ഇഷ്ടങ്ങൾ|അവസാന ഘട്ടം|സൗജന്യ ചിന്തനം|കഴിഞ്ഞ രണ്ടാഴ്ചയിൽ എത്ര തവണ? ഉത്തരങ്ങൾ ഈ ടാബിൽ തന്നെ തുടരും.|ആദ്യ ഉൾക്കാഴ്ച|ഓരോന്നിനും എത്ര തവണ എന്ന് തിരഞ്ഞെടുക്കുക.|നീലമിനെ ബന്ധപ്പെടുക|സമ്മാന സഞ്ചി|മുകളിലേക്ക്|നാലാഴ്ച ഒരുമിച്ച്',
  );
  phrase('Device translation', 'उपकरण पर अनुवाद');
  let translator = null,
    cache = new Map(),
    serial = 0;
  const originals = new WeakMap(),
    written = new WeakMap(),
    attrs = new WeakMap();
  const more = $('translateMore');
  const notice = document.createElement('button');
  notice.id = 'langNotice';
  notice.hidden = true;
  document.querySelector('header').after(notice);
  const list = $('langList');
  function local(t) {
    if (vaLang === 'en' || !vaLang) return t;
    const v = vaTranslate(t);
    if (v !== t || vaText.get(t.toLowerCase())?.[vaCodes.indexOf(vaLang)]) return v;
    if (vaLang !== 'hi' && vaCodes.indexOf(vaLang) <= 10) {
      const n = t.match(/^(Start )?(\d+) minutes$/),
        clock = t.match(/^(\d+) seconds left · (\d) of 6$/);
      if (n) return (n[1] ? vaTranslate('Start') + ' ' : '') + n[2] + ' ' + vaTranslate('minutes');
      if (clock) return clock[1] + ' ' + vaTranslate('seconds left') + ' · ' + clock[2] + '/6';
      if (/^\d of 5$/.test(t)) return t[0] + '/5';
    }
    if (vaLang === 'hi') {
      let m = t.match(/^(\d+) seconds left · (\d) of 6$/);
      if (m) return m[1] + ' सेकंड शेष · 6 में से ' + m[2];
      if (t.startsWith('Take ') && t.includes(' minutes daily. '))
        return (
          'प्रतिदिन ' +
          t.split(' ')[1] +
          ' मिनट निकालें। ' +
          vaTranslate(t.split(' minutes daily. ')[1].split(' Reflect on')[0]) +
          ' रोज़ एक सवाल पर विचार करें।'
        );
      if (
        t.startsWith('Equally frequent concerns across ') ||
        t.startsWith('The most frequent concerns involved ')
      ) {
        const prefix = t.startsWith('Equally')
          ? 'Equally frequent concerns across'
          : 'The most frequent concerns involved';
        return (
          vaTranslate(prefix) +
          ' — ' +
          t.slice(prefix.length).trim().slice(0, -1).split(', ').map(vaTranslate).join(', ') +
          '।'
        );
      }
    }
    if (t.includes('\n')) return t.split('\n').map(local).join('\n');
    if (t.includes(' · ')) return t.split(' · ').map(local).join(' · ');
    if (t.startsWith('· ')) return '· ' + local(t.slice(2));
    if (t.startsWith('“') && t.endsWith('”')) return '“' + local(t.slice(1, -1)) + '”';
    if (vaLang === 'hi')
      for (const p of [
        ' These are collection previews.',
        ' You can also create a 2, 5 or 10 minute ritual.',
      ])
        if (t.endsWith(p)) return local(t.slice(0, -p.length)) + ' ' + local(p.trim());
    if (vaLang === 'hi')
      for (const p of cues.flat())
        if (t.startsWith(p + ' ')) return local(p) + ' ' + local(t.slice(p.length + 1));
    return t;
  }
  function translate(t, put) {
    const rawKey = t.trim();
    const k = rawKey.replace(/\s+/g, ' ');
    if (!k || !/[a-z]/i.test(k) || k === 'VAOMAYA') return put(t);
    const set = (v) => put(t.replace(rawKey, () => v));
    if (!vaLang || vaLang === 'en') return set(k);
    const v = local(k);
    if (
      !translator ||
      vaText.get(k.toLowerCase())?.[vaCodes.indexOf(vaLang)] ||
      (v !== k && vaLang === 'hi')
    )
      return set(v);
    const id = serial;
    if (!cache.has(k))
      cache.set(
        k,
        translator
          .translate(k)
          .then((value) => {
            if (id === serial && value) {
              const row = vaText.get(k.toLowerCase()) || [k];
              row[vaCodes.indexOf(vaLang)] = value;
              vaText.set(k.toLowerCase(), row);
            }
            return value || v;
          })
          .catch(() => v),
      );
    cache.get(k).then((x) => {
      if (id === serial) set(x);
    });
  }
  function render(node) {
    const parent = node.parentElement;
    if (
      !parent ||
      parent.closest(
        'script,style,svg,textarea,.mine,#locale,#langNotice,#limited,#translateMore,#langList button[lang],[contenteditable],code',
      )
    )
      return;
    if (node.data !== written.get(node)) originals.set(node, node.data);
    const original = originals.get(node);
    if (!original) return;
    translate(original, (data) => {
      if (originals.get(node) !== original || !node.isConnected) return;
      written.set(node, data);
      if (node.data !== data) node.data = data;
    });
  }
  function attributes(el) {
    if (!el.matches || el.closest('svg,.mine')) return;
    for (const a of ['placeholder', 'aria-label', 'title']) {
      if (!el.hasAttribute(a)) continue;
      if (!attrs.has(el)) attrs.set(el, {});
      let r = attrs.get(el),
        v = el.getAttribute(a);
      if (!r[a] || r[a].last !== v) r[a] = { key: v, last: v };
      const entry = r[a];
      translate(entry.key, (x) => {
        if (r[a] === entry && el.getAttribute(a) !== x) {
          entry.last = x;
          el.setAttribute(a, x);
        }
      });
    }
  }
  function translateTree(el) {
    if (el.nodeType === 3) return render(el);
    attributes(el);
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode;
      n.nodeType === 3 ? render(n) : attributes(n);
    }
  }
  new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type === 'characterData') {
        if (change.target.data !== written.get(change.target)) render(change.target);
      } else if (change.type === 'attributes') attributes(change.target);
      else for (const node of change.addedNodes) if (node.isConnected) translateTree(node);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['placeholder', 'aria-label', 'title'],
  });
  function refresh() {
    if (translator) {
      const draftParts = [
        'Hello Nealum, please share pricing and availability for',
        'the four-week private journey',
        'a private online session',
        'an in-person session',
        'a follow-up session to review my progress',
        'a spiritual gift bag with an intention card',
        'the paid personal report. How can I share my questions and assessment?',
        ...methods.map((m) => 'a private ' + m.toLowerCase() + ' online session with Nealum'),
      ];
      for (const phrase of draftParts) translate(phrase, () => {});
    }
    document.title = 'VAOMAYA | ' + vaTranslate('The Essence of Divine Living.');
    translateTree(document.body);
  }
  async function settings(code, clicked) {
    const ticket = ++serial;
    const extended = vaCodes.indexOf(code) > 10;
    let engine = null;
    more.hidden = true;
    $('limited').textContent = '';
    const params = { sourceLanguage: 'en', targetLanguage: code };
    if (extended && clicked) {
      try {
        if (!window.Translator) throw Error();
        $('limited').textContent = 'Preparing ' + englishNames[vaCodes.indexOf(code)] + '…';
        engine = await window.Translator.create(params);
      } catch {
        if (ticket === serial)
          $('limited').textContent =
            'This device cannot translate into ' +
            englishNames[vaCodes.indexOf(code)] +
            '. Try the browser’s page translation menu.';
        return;
      }
    }
    if (ticket !== serial) {
      engine?.destroy();
      return;
    }
    translator?.destroy();
    translator = engine;
    cache.clear();
    vaLang = code;
    document.documentElement.lang = code;
    document.documentElement.dir = ['ar', 'fa', 'he', 'ur', 'sd'].includes(code) ? 'rtl' : 'ltr';
    $('locale').innerHTML = globe + code.split('-')[0].toUpperCase();
    notice.hidden = true;
    if (clicked) {
      try {
        localStorage.setItem(vaKey, code);
      } catch {}
      picker.close();
    }
    picker.lang = code;
    primary();
    refresh();
    if (code === 'en' || code === 'hi' || engine) return;
    if (!window.Translator) {
      $('limited').textContent = vaTranslate('Some details may appear in English.');
      return;
    }
    try {
      const state = await window.Translator.availability(params);
      if (ticket !== serial) return;
      if (state === 'unavailable') throw Error();
      async function enable() {
        try {
          const tr = await window.Translator.create(params);
          if (ticket !== serial) {
            tr.destroy();
            return;
          }
          translator = tr;
          notice.hidden = more.hidden = true;
          refresh();
        } catch {
          if (ticket === serial) {
            $('limited').textContent = vaTranslate('Some details may appear in English.');
            more.hidden = false;
            more.textContent = vaTranslate('Translate more on device');
            more.onclick = () => enable();
          }
        }
      }
      if (state === 'available' || clicked) await enable();
      else {
        more.hidden = notice.hidden = false;
        more.textContent = notice.textContent = vaTranslate('Translate more on device');
        more.onclick = notice.onclick = () => {
          enable();
          picker.close();
        };
      }
    } catch {
      if (ticket === serial)
        $('limited').textContent = vaTranslate('Some details may appear in English.');
    }
  }
  function option(i) {
    const b = document.createElement('button');
    b.lang = vaCodes[i];
    b.dir = 'auto';
    b.setAttribute('aria-pressed', b.lang === vaLang);
    b.textContent = vaNames[i];
    b.setAttribute('translate', 'no');
    if (i > 10) {
      const tag = document.createElement('small');
      tag.textContent = vaTranslate('Device translation');
      b.append(tag);
    }
    b.onclick = () => settings(vaCodes[i], true);
    return b;
  }
  function primary() {
    picker.scrollTop = 0;
    picker.classList.remove('expanded');
    $('languageTitle').textContent = 'Choose a language';
    list.replaceChildren(...[0, 1, 7, 8, 9, 10].map(option));
    const moreButton = document.createElement('button');
    moreButton.className = 'wide';
    moreButton.textContent = 'More languages';
    moreButton.onclick = expand;
    list.append(moreButton);
  }
  function expand() {
    picker.classList.add('expanded');
    $('languageTitle').textContent = 'More languages';
    list.innerHTML =
      '<div class="wide filters"><button id="previous">Back</button><input type="search" id="filterLanguages" aria-label="Search languages" placeholder="Search languages"></div><div id="langResults" class="wide"></div>';
    const input = $('filterLanguages');
    $('previous').onclick = () => {
      primary();
      list.lastElementChild.focus();
    };
    function draw() {
      const area = $('langResults');
      area.replaceChildren();
      const norm = (v) =>
        v
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '');
      const q = norm(input.value.trim());
      const regional = [
        2,
        3,
        4,
        5,
        6,
        ...(window.Translator ? [11, 12, 13, 14, 15, 16, 17, 18, 19, 20] : []),
      ];
      for (const [heading, indices] of [
        ['Indian languages', regional],
        ['Worldwide', vaCodes.map((_, i) => i).filter((i) => i >= 21 && window.Translator)],
        ['First choices', [0, 1, 7, 8, 9, 10]],
      ]) {
        if (!q && heading === 'First choices') continue;
        const matches = indices
          .filter((i) => norm(vaNames[i] + ' ' + englishNames[i]).includes(q))
          .sort((a, b) => englishNames[a].localeCompare(englishNames[b]));
        if (!matches.length) continue;
        const title = document.createElement('h3');
        title.textContent = heading;
        area.append(title, ...matches.map(option));
      }
      if (!area.children.length) area.textContent = 'No matches. Try another spelling.';
    }
    input.oninput = draw;
    draw();
    picker.scrollTop = 0;
    input.focus({ preventScroll: true });
  }
  const saved = vaLang;
  settings(vaCodes.indexOf(saved) > 10 ? 'en' : saved || 'en', false);
  if (vaCodes.indexOf(saved) > 10 && window.Translator) settings(saved, true);
})();
