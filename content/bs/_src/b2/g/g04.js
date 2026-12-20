// B2 grammar topics for chapters 9–11: adjective-derivation, descriptive-style, poetic-word-order, aorist, imperfect-recognition
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';

module.exports = [
  {
    id: 'bs-g-adjective-derivation', level: 'B2', cat: 'word-formation',
    t: 'Adjectives from nouns: kamen → kameni, drvo → drveni, grad → gradski // Adjektive aus Nomen: kameni, drveni, gradski // İsimden sıfat: kameni, drveni, gradski',
    e: [
      'Many adjectives are derived from nouns with a small set of suffixes:\n\n| suffix | meaning | examples |\n|---|---|---|\n| **-en / -an** (-eni) | made of a material | *kamen → kam**eni** most*, *drvo → drv**eni** krov*, *staklo → stakl**eni** zid*, *zlato → zlat**ni*** |\n| **-ski / -čki / -ški** | belonging to a place, group, field | *grad → grad**ski***, *Sarajevo → sarajev**ski***, *Bosna → bosan**ski***, *umjetnik → umjetnič**ki*** (k → č) |\n| **-ni / -ni** | relation | *kultura → kultur**ni***, *historija → historij**ski***, *muzika → muzič**ki*** |\n| **-ov / -ev / -in** | possession (person) | *Andrić → Andrić**ev** roman*, *Ferhad-paša → Ferhad-pašin**a** džamija* |\n| **-ast** | similar to, -ish | *kupola → kupol**ast***, *zelenkast* (greenish) |\n| **-ljiv / -iv** | tendency, possibility | *pamtiti → pamtljiv*, *vidjeti → vidljiv* (visible) |\n\n**Sound changes before -ski:** *k → č* (*umjetnik → umjetnički*), *g → š* (*Prag → praški*); some stems simply add -ski (*Bihać → bihaćki*, *Mostar → mostarski*).\n\n**Material vs. relation:** *kameni most* (a bridge made of stone) – *kamenarski zanat* (stonemason’s craft).\n\n**Style:** in art and architecture texts these adjectives make descriptions precise: *drvena mušebak-rešetka, kamena kupola, pseudomaurska fasada, austrougarska palata, osmanska čaršija*.',
      'Adjektive aus Nomen: *-en/-an* (Material: *kameni, drveni, stakleni*), *-ski/-čki/-ški* (Zugehörigkeit: *gradski, sarajevski, umjetnički*), *-ni* (Bezug: *kulturni*), *-ov/-ev/-in* (Besitz: *Andrićev roman*), *-ast* (ähnlich: *zelenkast*), *-iv/-ljiv* (Möglichkeit: *vidljiv*). Lautwechsel vor *-ski*: *k → čki, g → ški*. In Architekturtexten: *kamena kupola, pseudomaurska fasada, austrougarska palata*.',
      'İsimden sıfat: *-en/-an* (malzeme: *kameni, drveni, stakleni*), *-ski/-čki/-ški* (aidiyet: *gradski, sarajevski, umjetnički*), *-ni* (ilgi: *kulturni*), *-ov/-ev/-in* (sahiplik: *Andrićev roman*), *-ast* (benzerlik: *zelenkast*), *-iv/-ljiv* (olanak: *vidljiv*). *-ski* öncesi ses değişimi: *k → čki, g → ški*. Mimari metinlerde: *kamena kupola, pseudomaurska fasada, austrougarska palata*.',
    ],
    rules: [
      ['Material: -en // Material: -en // Malzeme: -en', 'kamen → kameni, drvo → drveni, staklo → stakleni // aus Stein, Holz, Glas // taştan, ahşap, camdan', [['Kameni most i drvene kuće čine stari dio grada.', 'The stone bridge and the wooden houses make up the old part of town. // Die Steinbrücke und die Holzhäuser bilden die Altstadt. // Taş köprü ve ahşap evler şehrin eski kısmını oluşturuyor.']]],
      ['Possession: -ov/-ev/-in // Besitz // Sahiplik', 'Gazi Husrev-beg → Gazi Husrev-begova džamija // possessive adjective // iyelik sıfatı', [['Selimovićev roman preveden je na mnoge jezike.', 'Selimović’s novel has been translated into many languages. // Selimovićs Roman wurde in viele Sprachen übersetzt. // Selimović’in romanı birçok dile çevrildi.']]],
    ],
    mist: [
      ['kamenski most', 'kameni most', 'Material adjectives use -en(i). // Materialadjektive auf -en(i). // Malzeme sıfatları -en(i) ile.'],
      ['umjetnikski', 'umjetnički', 'k + ski → čki. // k + ski → čki. // k + ski → čki.'],
    ],
    x: [
      M('word_matching', [['kamen', 'kameni'], ['drvo', 'drveni'], ['staklo', 'stakleni'], ['grad', 'gradski']], { i: 'Match noun and adjective. // Nomen und Adjektiv zuordnen. // İsim ve sıfatı eşleştirin.' }),
      Z('affix_exercise', 'Na trgu stoji velika drve___ kapija.', ['na'], 'A large wooden gate stands in the square. // Auf dem Platz steht ein großes Holztor. // Meydanda büyük ahşap bir kapı duruyor.'),
      C('correct_sentence_selection', WHICH, ['Ovo je Andrićeva rodna kuća.', 'Ovo je Andrićski rodna kuća.', 'Ovo je Andrićova rodna kuća.'], 0),
    ],
    rel: ['bs-g-possessive-adjectives', 'bs-g-word-formation', 'bs-g-descriptive-style'],
  },
  {
    id: 'bs-g-descriptive-style', level: 'B2', cat: 'style',
    t: 'Descriptive style: u prvom planu, s lijeve strane, odiše, mirisno // Beschreibender Stil: u prvom planu, s lijeve strane, odiše // Betimleyici üslup: u prvom planu, s lijeve strane, odiše',
    e: [
      'Describing a picture, a building or a dish at B2 means organising space, choosing precise adjectives and adding impressions.\n\n**1. Spatial organisation**\n- *u prvom planu* (in the foreground), *u pozadini* (in the background), *u sredini / u centru*;\n- *s lijeve / desne strane*, *u gornjem / donjem uglu*, *iznad, ispod, pored, iza*;\n- verbs of position: *stoji, leži, visi, nalazi se, uzdiže se* (rises), *pruža se* (stretches).\n\n**2. Precise adjectives** – material (*kameni, drveni*), shape (*kupolast, zaobljen, šiljat*), colour nuances (*zelenkast, tamnoplav, blijed*), style (*osmanski, secesijski, pseudomaurski*).\n\n**3. Senses (sensory description)** – especially for food and atmosphere:\n- sight: *sjajan, zlatnožut, rumen*;\n- smell: *mirisan, mirisno*, *zamirisati*, *miris + Gen*;\n- taste: *slatkast, gorak, kiselkast, ljut, pikantan*;\n- touch/texture: *hrskav* (crispy), *mekan, sočan* (juicy), *gust* (thick);\n- sound: *žubor* (murmur of water), *škripa*.\n\n**4. Impression and interpretation**\n- *odiše* + Instr (radiates): *Slika odiše mirom.*\n- *stvara utisak* + Gen, *djeluje* + adj. (*Prostor djeluje hladno.*), *podsjeća na* + Acc.\n- hedging: *čini se da, kao da* + present: *Kao da svjetlo dolazi iznutra.*\n\n**5. Tense:** descriptions normally use the **present tense**, even for old buildings: *Vijećnica se uzdiže na obali Miljacke.*',
      'Beschreiben: (1) Raum: *u prvom planu, u pozadini, s lijeve strane, u gornjem uglu; stoji, visi, uzdiže se, pruža se*. (2) Präzise Adjektive: Material, Form, Farbnuancen (*zelenkast*), Stil. (3) Sinne: *mirisan, slatkast, hrskav, sočan, mekan*; *žubor*. (4) Eindruck: *odiše* + Instr. (*odiše mirom*), *stvara utisak, djeluje, podsjeća na, kao da*. (5) Beschreibungen im Präsens.',
      'Betimleme: (1) mekân: *u prvom planu, u pozadini, s lijeve strane, u gornjem uglu; stoji, visi, uzdiže se, pruža se*. (2) kesin sıfatlar: malzeme, biçim, renk tonları (*zelenkast*), üslup. (3) duyular: *mirisan, slatkast, hrskav, sočan, mekan*; *žubor*. (4) izlenim: *odiše* + araç hâli (*odiše mirom* – huzur saçıyor), *stvara utisak, djeluje, podsjeća na, kao da*. (5) betimlemeler şimdiki zamanla.',
    ],
    rules: [
      ['Space // Raum // Mekân', 'u prvom planu / u pozadini // im Vordergrund / Hintergrund // ön planda / arka planda', [['U prvom planu sjedi starica, a u pozadini se vidi minaret.', 'In the foreground an old woman is sitting, and in the background a minaret can be seen. // Im Vordergrund sitzt eine alte Frau, im Hintergrund sieht man ein Minarett. // Ön planda yaşlı bir kadın oturuyor, arka planda bir minare görünüyor.']]],
      ['Impression: odiše + Instr // Eindruck: odiše + Instr. // İzlenim: odiše + araç hâli', 'radiates … // strahlt … aus // … saçıyor', [['Cijela soba odiše toplinom i mirisom kahve.', 'The whole room radiates warmth and the smell of coffee. // Das ganze Zimmer strahlt Wärme und Kaffeeduft aus. // Bütün oda sıcaklık ve kahve kokusu saçıyor.']]],
      ['Senses // Sinne // Duyular', 'hrskav, sočan, mirisan, slatkast // knusprig, saftig, duftend, süßlich // çıtır, sulu, kokulu, tatlımsı', [['Kora je hrskava, a meso ispod sača sočno i mekano.', 'The crust is crispy, and the meat under the sač is juicy and tender. // Die Kruste ist knusprig, das Fleisch unter dem Sač saftig und zart. // Kabuk çıtır, sac altındaki et ise sulu ve yumuşak.']]],
    ],
    mist: [
      ['Slika odiše mir.', 'Slika odiše mirom.', 'odisati + instrumental. // odisati + Instrumental. // odisati + araç hâli.'],
      ['U prvom planu se vidio most. (describing a picture)', 'U prvom planu se vidi most.', 'Use the present tense in descriptions. // Beschreibungen im Präsens. // Betimlemede şimdiki zaman.'],
    ],
    x: [
      C('case_selection', 'Stari grad odiše ___.', ['historijom', 'historija', 'historiju'], 0, { i: FORM }),
      K('word_categorization', [['taste // Geschmack // tat', ['slatkast', 'kiselkast', 'ljut']], ['texture // Textur // doku', ['hrskav', 'mekan', 'sočan']], ['space // Raum // mekân', ['u prvom planu', 'u pozadini', 's lijeve strane']]]),
      I('sentence_transformation', 'Describe in the present: “U pozadini se vidjela planina.” → // Im Präsens: // Şimdiki zamanla:', 'U pozadini se vidi planina.'),
    ],
    rel: ['bs-g-adjective-derivation', 'bs-g-verbs-of-position', 'bs-g-register-styles'],
  },
  {
    id: 'bs-g-poetic-word-order', level: 'B2', cat: 'word-order',
    t: 'Poetic word order and song language: Kad ja pođoh, čuj, dragi moj // Poetische Wortstellung und Liedsprache // Şiirsel söz dizimi ve şarkı dili',
    e: [
      'Song lyrics, sevdalinke and poems often break the neutral word order. Recognising these patterns helps you understand them.\n\n**1. Inversion of adjective and noun:** *pjesma tužna* (instead of *tužna pjesma*), *oči plave*, *dragi moj* (vocative).\n\n**2. Verb at the end or at the beginning:** *Ja sam tebe volio* → *Volio sam tebe* → *Tebe sam volio* (each with a different emphasis).\n\n**3. Possessives after the noun:** *srce moje, dušo moja, kućo moja*.\n\n**4. Archaic or folk forms:** aorist (*pođoh, rekoh, ostade*), short adjective forms (*mlad, zelen*), the vocative (*Emina, dušo, sejo*), the particle *no* (but), *ah, oj, aman*.\n\n**5. Separated clitics and rhythm:** poets move words to fit metre and rhyme: *Sa Bembaše niz Bistrik me / zove draga …*\n\n**6. Ellipsis:** words that are understood are dropped: *Ja u kafanu, a ona na prozor.* (I [go] to the tavern, and she [stands] at the window.)\n\n**Reading tip:** first put the line into neutral order (subject – verb – object), then ask why the poet changed it – usually to stress a word, to keep the rhythm or to create a rhyme.',
      'In Liedtexten und Gedichten wird die neutrale Wortstellung oft verändert: (1) Nomen vor Adjektiv: *pjesma tužna*; (2) Verb am Anfang/Ende; (3) Possessiv nachgestellt: *srce moje, dušo moja*; (4) archaische Formen: Aorist (*pođoh, rekoh*), Vokativ (*sejo, dušo*), *aman, oj*; (5) Rhythmus und Reim verschieben Wörter; (6) Ellipse: *Ja u kafanu, a ona na prozor.* Lesetipp: erst in neutrale Ordnung bringen, dann fragen, warum der Dichter sie geändert hat.',
      'Şarkı sözlerinde ve şiirlerde nötr söz dizimi sık sık bozulur: (1) isim sıfattan önce: *pjesma tužna*; (2) fiil başta/sonda; (3) iyelik sonda: *srce moje, dušo moja*; (4) eski biçimler: aorist (*pođoh, rekoh*), seslenme (*sejo, dušo*), *aman, oj*; (5) ritim ve uyak için yer değiştirme; (6) eksiltme: *Ja u kafanu, a ona na prozor.* Okuma ipucu: önce nötr sıraya koyun, sonra şairin neden değiştirdiğini sorun.',
    ],
    rules: [
      ['Possessive after the noun // Nachgestelltes Possessiv // Sonda iyelik', 'Emotional, poetic tone. // Emotional, poetisch. // Duygusal, şiirsel.', [['Ostaj zbogom, kućo moja stara.', 'Farewell, my old house. // Leb wohl, mein altes Haus. // Elveda, eski evim.']]],
      ['Ellipsis // Ellipse // Eksiltme', 'The verb is understood. // Das Verb wird mitverstanden. // Fiil anlaşılır.', [['Ja niz polje, a ona za mnom.', 'I [run] down the field, and she after me. // Ich übers Feld, und sie hinter mir her. // Ben ovadan aşağı, o da arkamdan.']]],
    ],
    mist: [
      ['Reading “pjesma tužna” as a sentence (“the song is sad”)', 'pjesma tužna = tužna pjesma (a sad song)', 'Poetic inversion, not a predicate. // Poetische Inversion, kein Prädikat. // Şiirsel devrik yapı, yüklem değil.'],
    ],
    x: [
      I('sentence_transformation', 'Put into neutral order: “Oči tvoje crne zaboravit neću.” → // In neutrale Ordnung bringen: // Nötr sıraya koyun:', 'Neću zaboraviti tvoje crne oči.|Tvoje crne oči neću zaboraviti.'),
      M('word_matching', [['srce moje', 'moje srce'], ['pjesma tužna', 'tužna pjesma'], ['pođoh', 'pošao sam'], ['dušo moja', 'moja dušo']], { i: 'Match the poetic and the neutral form. // Ordne poetische und neutrale Form zu. // Şiirsel ve nötr biçimi eşleştirin.' }),
      C('correct_sentence_selection', 'Which line is in neutral prose order? // Welche Zeile ist neutral? // Hangi satır nötr düz yazı sırasında?', ['Moja draga me zove sa Bembaše.', 'Sa Bembaše zove me draga moja.', 'Zove me sa Bembaše draga.'], 0),
    ],
    rel: ['bs-g-word-order-emphasis', 'bs-g-aorist', 'bs-g-vocative'],
  },
  {
    id: 'bs-g-aorist', level: 'B2', cat: 'verbs',
    t: 'The aorist in narration: ustade i reče, dođoše, ostadoše // Der Aorist beim Erzählen: ustade i reče // Anlatımda aorist: ustade i reče',
    e: [
      'At B1 you learned to **recognise** the aorist. At B2 you meet it constantly in literature, folk songs and some styles of storytelling – and you can use simple forms yourself.\n\n**Formation** (from perfective verbs; infinitive stem):\n\n| type | infinitive | ja | ti/on | mi | vi | oni |\n|---|---|---|---|---|---|---|\n| vowel stem | *uzeti, ostati, pročitati* | *uzeh, ostah* | *uze, osta* | *uzesmo, ostasmo* | *uzeste* | *uzeše, ostaše* |\n| consonant stem | *reći (rek-), doći (dođ-), ići (iđ-)* | *rekoh, dođoh* | *reče, dođe* | *rekosmo, dođosmo* | *rekoste* | *rekoše, dođoše* |\n| -iti | *ustati → usta*, *vratiti → vrati* | *vratih* | *vrati* | *vratismo* | *vratiste* | *vratiše* |\n\nNote the consonant change in 2nd/3rd sg.: *rek- → reče*, *mog- → može*, *pek- → peče*.\n\n**Where it is used**\n1. **Literature and chronicles** – chains of completed actions: *Ustade, uze šešir i izađe bez riječi.*\n2. **Folk songs and sevdalinke** – *Kad ja pođoh na Bembašu …*\n3. **Lively speech** – something that has just happened: *Ode autobus!* (The bus has just left!) *Pade snijeg!* *Odoh ja.* (I’m off.)\n\n**Aorist vs. perfect:** the perfect (*ustao je*) is the normal past tense; the aorist gives a narrative, dynamic, sometimes old-fashioned or dramatic colour, and it has no auxiliary.\n\n**Careful:** *bi* can be the aorist of *biti* (“was”, literary: *Bi jednom jedan car*) or the conditional auxiliary.',
      'Der **Aorist** (meist perfektive Verben) erscheint in Literatur, Volksliedern und lebhafter Rede. Bildung: Vokalstamm *uzeh, uze, uzesmo, uzeste, uzeše*; Konsonantenstamm *rekoh, reče, rekosmo, rekoste, rekoše* (Lautwechsel k → č in 2./3. Sg.). Gebrauch: (1) Erzählketten: *Ustade, uze šešir i izađe.* (2) Lieder: *Kad ja pođoh …* (3) Gerade Geschehenes: *Ode autobus! Odoh ja.* Perfekt ist die normale Vergangenheit; der Aorist wirkt erzählend, dynamisch, manchmal altertümlich. *bi* kann Aorist von *biti* sein (*Bi jednom jedan car*).',
      '**Aorist** (çoğunlukla bitmiş fiiller) edebiyatta, halk şarkılarında ve canlı konuşmada görülür. Yapım: sesli kök *uzeh, uze, uzesmo, uzeste, uzeše*; ünsüz kök *rekoh, reče, rekosmo, rekoste, rekoše* (2./3. tekilde k → č). Kullanım: (1) anlatı zincirleri: *Ustade, uze šešir i izađe.* (2) şarkılar: *Kad ja pođoh …* (3) az önce olan: *Ode autobus! Odoh ja.* Perfekat olağan geçmiş zamandır; aorist anlatısal, canlı, bazen eski bir renk verir. *bi*, *biti*’nin aoristi olabilir (*Bi jednom jedan car* – bir varmış bir yokmuş bir padişah).',
    ],
    rules: [
      ['Narrative chain // Erzählkette // Anlatı zinciri', 'Completed actions one after another. // Abgeschlossene Handlungen nacheinander. // Art arda tamamlanmış eylemler.', [['Starac ustade, pogleda kroz prozor i reče: „Pada snijeg.“', 'The old man stood up, looked out of the window and said: “It’s snowing.” // Der Alte stand auf, schaute aus dem Fenster und sagte: „Es schneit.“ // Yaşlı adam kalktı, pencereden baktı ve “Kar yağıyor” dedi.']]],
      ['Just happened (speech) // Gerade geschehen // Az önce olan', 'Odoh, ode, pade, stigoše // Ich bin weg, weg ist er … // Gittim, gitti, düştü, geldiler', [['Evo, stigoše i gosti iz Mostara!', 'Here, the guests from Mostar have arrived too! // Da sind auch die Gäste aus Mostar! // İşte, Mostar’dan misafirler de geldi!']]],
    ],
    mist: [
      ['Rekoh sam.', 'Rekoh. / Rekao sam.', 'No auxiliary with the aorist. // Kein Hilfsverb beim Aorist. // Aoristte yardımcı fiil yok.'],
      ['On rekoh.', 'On reče.', '3rd person singular ends in -e: reče. // 3. Sg. auf -e: reče. // 3. tekil -e ile biter: reče.'],
    ],
    x: [
      M('word_matching', [['ja', 'rekoh'], ['on', 'reče'], ['mi', 'rekosmo'], ['oni', 'rekoše']], { i: 'Match person and aorist of reći. // Ordne Person und Aorist von reći zu. // reći fiilinin aoristini kişiyle eşleştirin.' }),
      I('sentence_transformation', 'Change the aorist to the perfect: “Uze knjigu i izađe.” (on) → // Aorist → Perfekt: // Aorist → perfekat:', 'Uzeo je knjigu i izašao.'),
      C('tense_selection', 'Literary narration: “Kad je čuo vijest, ___ i zaplaka.” // Literarische Erzählung: // Edebî anlatım:', ['sjede', 'sjeo sam', 'sjedi'], 0),
    ],
    rel: ['bs-g-aorist-recognition', 'bs-g-imperfect-recognition', 'bs-g-narrative-tenses'],
  },
  {
    id: 'bs-g-imperfect-recognition', level: 'B2', cat: 'verbs',
    t: 'Recognising the imperfect: bijaše, govoraše, pjevahu // Das Imperfekt erkennen: bijaše, govoraše, pjevahu // İmperfekti tanımak: bijaše, govoraše, pjevahu',
    e: [
      'The **imperfect** (*imperfekat*) is a past tense of **imperfective** verbs describing an ongoing or repeated action in the past, mostly as a **background** to events. It is no longer used in everyday speech; you only need to **recognise** it in literature, folk poetry, older texts and some fixed expressions.\n\n**Typical endings:** *-ah, -aše, -aše, -asmo, -aste, -ahu* (and *-jah, -jaše … -jahu*, *-ijah …*):\n\n| | biti | govoriti | pjevati |\n|---|---|---|---|\n| ja | **bijah / bjeh** | *govor**ah*** | *pjev**ah*** |\n| ti/on | **bijaše / bješe** | *govor**aše*** | *pjev**aše*** |\n| mi | *bijasmo* | *govorasmo* | *pjevasmo* |\n| vi | *bijaste* | *govoraste* | *pjevaste* |\n| oni | **bijahu / bjehu** | *govor**ahu*** | *pjev**ahu*** |\n\n**Most frequent form:** ***bijaše*** (= *bio je / bila je / bilo je*): *Bijaše jednom jedan car …* (Once upon a time there was a king …)\n\n**Imperfect vs. aorist in a story:** the imperfect paints the scene, the aorist moves the action forward:\n*Kiša **padaše** cijelu noć* (background, imperfect). *Pred zoru neko **zakuca** na vrata* (event, aorist).\n\n**How to recognise it:** endings *-aše* and *-ahu* on imperfective verbs; translate with the perfect (*govoraše* = *govorio je*).',
      'Das **Imperfekt** (imperfektive Verben) beschreibt andauernde oder wiederholte Handlungen in der Vergangenheit, meist als Hintergrund. Nur in Literatur und Volksdichtung – nur erkennen. Endungen: *-ah, -aše, -aše, -asmo, -aste, -ahu*. Häufigste Form: *bijaše* (= *bio je*): *Bijaše jednom jedan car …* Imperfekt malt die Szene, Aorist treibt die Handlung voran: *Kiša padaše cijelu noć. Pred zoru neko zakuca na vrata.* Übersetzen mit dem Perfekt.',
      '**İmperfekt** (bitmemiş fiiller) geçmişte süren ya da tekrarlanan eylemleri, çoğunlukla arka plan olarak anlatır. Sadece edebiyatta ve halk şiirinde – yalnızca tanımanız yeterli. Ekler: *-ah, -aše, -aše, -asmo, -aste, -ahu*. En sık biçim: *bijaše* (= *bio je*): *Bijaše jednom jedan car …* (Bir varmış bir yokmuş bir padişah …). İmperfekt sahneyi çizer, aorist olayı ilerletir: *Kiša padaše cijelu noć. Pred zoru neko zakuca na vrata.* Perfekatla çevirin.',
    ],
    rules: [
      ['bijaše = bio je // bijaše = war // bijaše = idi', 'The most common imperfect form. // Häufigste Form. // En sık biçim.', [['Bijaše tiho veče i grad je spavao.', 'It was a quiet evening and the town was asleep. // Es war ein stiller Abend, und die Stadt schlief. // Sessiz bir akşamdı ve şehir uyuyordu.']]],
      ['Background vs. event // Hintergrund vs. Ereignis // Arka plan ve olay', 'imperfect (background) + aorist (event) // Imperfekt + Aorist // imperfekt + aorist', [['Dok on pisaše pismo, uđe sluga.', 'While he was writing the letter, the servant came in. // Während er den Brief schrieb, trat der Diener ein. // O mektup yazarken hizmetçi içeri girdi.']]],
    ],
    mist: [
      ['Treating govoraše as present tense', 'govoraše = govorio je (past)', '-aše is a past ending. // -aše ist eine Vergangenheitsendung. // -aše geçmiş zaman ekidir.'],
    ],
    x: [
      M('word_matching', [['bijaše', 'bio je'], ['govoraše', 'govorio je'], ['pjevahu', 'pjevali su'], ['spavah', 'spavao sam']], { i: 'Match imperfect and perfect. // Imperfekt und Perfekt zuordnen. // İmperfekt ile perfekatı eşleştirin.' }),
      C('correct_sentence_selection', 'Which form is an imperfect? // Welche Form ist ein Imperfekt? // Hangisi imperfekt?', ['pisaše', 'napisa', 'napisat će'], 0),
      K('word_categorization', [['imperfect (background) // Imperfekt // imperfekt', ['bijaše', 'padaše', 'govorahu']], ['aorist (event) // Aorist // aorist', ['ustade', 'reče', 'dođoše']]]),
    ],
    rel: ['bs-g-aorist', 'bs-g-aorist-recognition', 'bs-g-narrative-tenses'],
  },
];
