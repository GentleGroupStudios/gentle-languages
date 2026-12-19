// B1 grammar topics for chapters 20–30
const { C, Z, I, O, M, K } = require('../x');
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-time-clauses', level: 'B1', cat: 'syntax',
    t: 'Time clauses: čim, dok, dok ne, prije nego što, nakon što, otkako // Temporalsätze: čim, dok, dok ne, prije nego što, nakon što, otkako // Zaman cümleleri: čim, dok, dok ne, prije nego što, nakon što, otkako',
    e: [
      'Time clauses tell **when** something happens:\n\n| conjunction | meaning | example |\n|---|---|---|\n| **kad / kada** | when | *Kad je počela utakmica, pala je kiša.* |\n| **čim** | as soon as | *Javi mi se **čim** stigneš.* |\n| **dok** (+ imperfective) | while | *Dok smo gledali utakmicu, pekla se pita.* |\n| **dok ne** (+ perfective) | until | *Ostani **dok ne** završi utakmica.* |\n| **prije nego što** | before | *Istegni se **prije nego što** počneš trčati.* |\n| **nakon što / pošto** | after | ***Nakon što** je postigao gol, potrčao je prema navijačima.* |\n| **otkako / otkad** | since | ***Otkako** trenira, bolje spava.* |\n| **sve dok** | as long as | *Igrat ću **sve dok** me noge nose.* |\n\n**Future meaning:** in time clauses about the future, Bosnian normally uses the **present tense of a perfective verb** (not *ću*): *Čim **dođeš**, idemo.* *Kad **završim**, nazvat ću te.* (The future exact *kad budem završio* is also possible, in a more formal style.)\n\n*dok ne* has a negative form but a positive meaning: *Čekaj **dok ne** dođem* = wait until I come.',
      '**Temporalsätze:**\n\n- *kad/kada* – wenn, als\n- *čim* – sobald: *Javi mi se čim stigneš.*\n- *dok* (+ imperfektiv) – während\n- *dok ne* (+ perfektiv) – bis: *Ostani dok ne završi utakmica.*\n- *prije nego što* – bevor\n- *nakon što / pošto* – nachdem\n- *otkako / otkad* – seit(dem)\n- *sve dok* – solange\n\n**Zukunft:** Im Temporalsatz steht meist das **Präsens eines perfektiven Verbs**, nicht *ću*: *Čim dođeš, idemo.* (Formeller: *kad budem završio*.)\n\n*dok ne* ist formal verneint, bedeutet aber „bis“.',
      '**Zaman cümleleri:**\n\n- *kad/kada* – -dığında\n- *čim* – -ir -mez: *Javi mi se čim stigneš.* (Varır varmaz bana haber ver.)\n- *dok* (+ bitmemiş) – -ken\n- *dok ne* (+ bitmiş) – -e kadar: *Ostani dok ne završi utakmica.*\n- *prije nego što* – -meden önce\n- *nakon što / pošto* – -dikten sonra\n- *otkako / otkad* – -diğinden beri\n- *sve dok* – -dığı sürece\n\n**Gelecek anlamı:** zaman cümlesinde genellikle *ću* değil, **bitmiş görünüşlü fiilin şimdiki zamanı** kullanılır: *Čim dođeš, idemo.* (Daha resmî: *kad budem završio*.)\n\n*dok ne* biçimce olumsuzdur ama “-e kadar” anlamına gelir.',
    ],
    rules: [
      ['čim / kad + perfective present', 'Future meaning without ću. // Zukunft ohne ću. // ću olmadan gelecek.', [['Čim počne drugo poluvrijeme, isključi zvuk reklama.', 'As soon as the second half starts, mute the adverts. // Sobald die zweite Halbzeit beginnt, schalte den Werbeton aus. // İkinci yarı başlar başlamaz reklamların sesini kapat.']]],
      ['dok vs. dok ne', 'dok = while (imperf.), dok ne = until (perf.) // dok = während, dok ne = bis // dok = -ken, dok ne = -e kadar', [['Dok je trener govorio, igrači su šutjeli. Nisu otišli dok nije završio.', 'While the coach was talking, the players were silent. They didn’t leave until he had finished. // Während der Trainer sprach, schwiegen die Spieler. Sie gingen nicht, bis er fertig war. // Antrenör konuşurken oyuncular sustu. O bitirene kadar gitmediler.']]],
      ['prije nego što / nakon što', 'before / after // bevor / nachdem // -meden önce / -dikten sonra', [['Nakon što je izgubio finale, dugo nije davao izjave.', 'After he had lost the final, he gave no statements for a long time. // Nachdem er das Finale verloren hatte, gab er lange keine Interviews. // Finali kaybettikten sonra uzun süre açıklama yapmadı.']]],
    ],
    mist: [
      ['Čim ćeš doći, idemo.', 'Čim dođeš, idemo.', 'No ću after čim/kad. // Kein ću nach čim/kad. // čim/kad’dan sonra ću yok.'],
      ['Čekaj dok dođem.', 'Čekaj dok ne dođem.', '“until” = dok ne. // „bis“ = dok ne. // “-e kadar” = dok ne.'],
    ],
    x: [
      C('case_selection', 'Nazvat ću te ___ utakmica završi. // … // …', ['čim', 'dok', 'otkako'], 0, { i: FORM }),
      Z('fill_blank', 'Ne idi kući dok ___ završi trening.', ['ne'], 'Don’t go home until training has finished. // Geh nicht nach Hause, bis das Training vorbei ist. // Antrenman bitene kadar eve gitme.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Kad stigneš na stadion, javi mi se.', 'Kad ćeš stići na stadion, javi mi se.', 'Kad stigao na stadion, javi mi se.'], 0),
    ],
    rel: ['bs-g-subordinate-clauses', 'bs-g-future-exact-intro', 'bs-g-aspect-advanced'],
  },
  {
    id: 'bs-g-aorist-recognition', level: 'B1', cat: 'verbs',
    t: 'Recognising the aorist: rekoh, dođe, odoše // Den Aorist erkennen: rekoh, dođe, odoše // Aoristi tanımak: rekoh, dođe, odoše',
    e: [
      'The **aorist** is a simple past tense, mostly of **perfective** verbs. In everyday speech the perfekat has replaced it, but you will meet the aorist in **literature, folk songs, history texts and set phrases** – and in lively speech for something that has **just** happened.\n\n**Forms** (reći, doći, uzeti):\n\n| | reći | doći | uzeti |\n|---|---|---|---|\n| ja | rek**oh** | dođ**oh** | uze**h** |\n| ti | reč**e** | dođ**e** | uze |\n| on/ona | reč**e** | dođ**e** | uze |\n| mi | rek**osmo** | dođ**osmo** | uze**smo** |\n| vi | rek**oste** | dođ**oste** | uze**ste** |\n| oni | rek**oše** | dođ**oše** | uze**še** |\n\n**Typical endings to recognise:** *-h, -smo, -ste, -še* (and *-oh, -osmo, -oste, -oše*).\n\n**In speech:** *Odoh ja!* (I’m off!) – *Pade gol!* (A goal!) – *Reče mi juče …* (He told me yesterday …)\n\n**Careful:** the aorist of *biti* (*bih, bi, bi, bismo, biste, biše*) is the same form you use for the conditional (*bih išao*).\n\nThere is also the **imperfect** (*bijaše, govoraše*) – rare and literary; just recognise it as “past”.',
      'Der **Aorist** ist eine einfache Vergangenheitsform, meist perfektiver Verben. Im Alltag ersetzt durch das Perfekt, aber häufig in **Literatur, Volksliedern, Geschichtstexten** und lebhafter Rede für gerade Geschehenes.\n\nFormen: *rekoh, reče, reče, rekosmo, rekoste, rekoše* – *dođoh, dođe …* – *uzeh, uze …*. Erkennungsendungen: *-h, -smo, -ste, -še*.\n\nIm Gespräch: *Odoh ja!* (Ich bin weg!) – *Pade gol!* (Tor!).\n\nAchtung: Der Aorist von *biti* (*bih, bi, bismo …*) ist identisch mit dem Konditional-Hilfsverb. Das **Imperfekt** (*bijaše*) ist selten und literarisch.',
      '**Aorist**, çoğunlukla bitmiş görünüşlü fiillerin basit geçmiş zamanıdır. Günlük dilde yerini perfekata bırakmıştır ama **edebiyatta, halk şarkılarında, tarih metinlerinde** ve az önce olan şeyler için canlı konuşmada karşınıza çıkar.\n\nBiçimler: *rekoh, reče, reče, rekosmo, rekoste, rekoše* – *dođoh, dođe …* – *uzeh, uze …*. Tanıma ekleri: *-h, -smo, -ste, -še*.\n\nKonuşmada: *Odoh ja!* (Ben kaçtım!) – *Pade gol!* (Gol!).\n\nDikkat: *biti*’nin aoristi (*bih, bi, bismo …*) şart kipinin yardımcı fiiliyle aynıdır. **İmperfekt** (*bijaše*) nadir ve edebîdir.',
    ],
    rules: [
      ['Literature and history // Literatur und Geschichte // Edebiyat ve tarih', 'Narrative past. // Erzählvergangenheit. // Anlatı geçmişi.', [['Tada kralj reče: „Neka bude most.“', 'Then the king said: “Let there be a bridge.” // Da sprach der König: „Es werde eine Brücke.“ // O zaman kral dedi ki: “Köprü olsun.”']]],
      ['Just happened (speech) // Gerade geschehen // Az önce olan', 'Lively, colloquial. // Lebhaft, umgangssprachlich. // Canlı, konuşma dili.', [['Evo, stigoše gosti!', 'Here, the guests have arrived! // Da, die Gäste sind gekommen! // İşte, misafirler geldi!']]],
    ],
    mist: [
      ['Rekoh je mu.', 'Rekoh mu. / Rekao sam mu.', 'The aorist has no auxiliary je/sam. // Kein Hilfsverb. // Yardımcı fiil yok.'],
      ['Odoh u školu juče.', 'Otišao sam u školu juče. / Juče sam otišao u školu.', 'In everyday speech the aorist is for things that just happened; for yesterday use the perfekat. // Im Alltag Aorist nur für gerade Geschehenes; für gestern Perfekt. // Günlük dilde aorist az önce olanlar için; dün için perfekat.'],
    ],
    x: [
      M('word_matching', [['rekoh', 'rekao sam'], ['dođe', 'došao je|došla je'], ['odosmo', 'otišli smo'], ['uzeše', 'uzeli su']], { i: 'Match aorist and perfekat. // Ordne Aorist und Perfekt zu. // Aorist ile perfekatı eşleştirin.' }),
      C('tense_selection', '„Odoh ja!“ means … // „Odoh ja!“ bedeutet … // “Odoh ja!” …', ['I’m off (leaving now)! // Ich bin weg! // Ben kaçtım!', 'I was going. // Ich ging. // Gidiyordum.', 'I will go tomorrow. // Ich gehe morgen. // Yarın gideceğim.'], 0),
      I('sentence_transformation', 'Rewrite in the perfekat: “Vidjesmo ga u gradu.” → // Ins Perfekt: // Perfekata çevirin:', 'Vidjeli smo ga u gradu.'),
    ],
    rel: ['bs-g-perfekat-review', 'bs-g-pluperfect-intro'],
  },
  {
    id: 'bs-g-standard-variants', level: 'B1', cat: 'language',
    t: 'Bosnian, Croatian, Serbian, Montenegrin: differences in standard // Bosnisch, Kroatisch, Serbisch, Montenegrinisch: Unterschiede im Standard // Boşnakça, Hırvatça, Sırpça, Karadağca: standart farkları',
    e: [
      'Bosnian, Croatian, Serbian and Montenegrin are **mutually intelligible standard languages**: speakers understand each other without problems. The differences are mainly in **pronunciation, vocabulary and some grammar preferences**.\n\n**1. ije/e (ijekavian vs. ekavian):** Bosnian, Croatian and Montenegrin are ijekavian; standard Serbian in Serbia is mostly ekavian: *mlijeko – mleko, dijete – dete, rijeka – reka*.\n\n**2. Vocabulary (examples):**\n\n| Bosnian | Croatian | Serbian |\n|---|---|---|\n| hljeb | kruh | hleb |\n| kahva (also kafa) | kava | kafa |\n| sedmica | tjedan | nedelja |\n| hiljada | tisuća | hiljada |\n| historija | povijest | istorija |\n| ko, šta | tko, što | ko, šta |\n\n**3. The letter h:** Bosnian keeps or adds *h* in some words: *kahva, lahko (also lako), mehko (also meko)*.\n\n**4. Grammar preferences:** *Idem da kupim* (very common in Bosnian and Serbian) – *Idem kupiti* (preferred in Croatian; also used in Bosnian).\n\n**5. Script:** Bosnian is usually written in **Latin** script. In BiH both Latin and Cyrillic are official scripts; Serbian uses both.\n\nIn this course you learn standard Bosnian, but you will easily understand people from Zagreb, Belgrade or Podgorica.',
      'Bosnisch, Kroatisch, Serbisch und Montenegrinisch sind **gegenseitig verständliche Standardsprachen**. Unterschiede gibt es vor allem in **Aussprache, Wortschatz und einigen grammatischen Vorlieben**.\n\n1. **ije/e:** Bosnisch, Kroatisch, Montenegrinisch ijekavisch; Serbisch in Serbien meist ekavisch: *mlijeko – mleko*.\n2. **Wortschatz:** *hljeb – kruh – hleb; kahva – kava – kafa; sedmica – tjedan – nedelja; hiljada – tisuća; historija – povijest – istorija; ko/šta – tko/što*.\n3. **h:** im Bosnischen z. B. *kahva, lahko, mehko*.\n4. **Grammatik:** *idem da kupim* (bs/sr häufig) – *idem kupiti* (hr bevorzugt, bs auch).\n5. **Schrift:** Bosnisch meist lateinisch; in BiH sind Latein und Kyrillisch amtlich.',
      'Boşnakça, Hırvatça, Sırpça ve Karadağca **karşılıklı anlaşılabilen standart dillerdir**. Farklar özellikle **telaffuz, kelime hazinesi ve bazı dilbilgisi tercihlerinde**dir.\n\n1. **ije/e:** Boşnakça, Hırvatça, Karadağca ijekav; Sırbistan’daki Sırpça çoğunlukla ekav: *mlijeko – mleko*.\n2. **Kelimeler:** *hljeb – kruh – hleb; kahva – kava – kafa; sedmica – tjedan – nedelja; hiljada – tisuća; historija – povijest – istorija; ko/šta – tko/što*.\n3. **h harfi:** Boşnakçada ör. *kahva, lahko, mehko*.\n4. **Dilbilgisi:** *idem da kupim* (bs/sr yaygın) – *idem kupiti* (hr tercih eder, bs’de de kullanılır).\n5. **Alfabe:** Boşnakça genellikle Latin alfabesiyle yazılır; BiH’de Latin ve Kiril resmîdir.',
    ],
    rules: [
      ['Vocabulary pairs // Wortpaare // Kelime çiftleri', 'hljeb/kruh, sedmica/tjedan, historija/povijest // … // …', [['U Sarajevu kupiš hljeb, a u Zagrebu kruh – ali to je isto.', 'In Sarajevo you buy hljeb and in Zagreb kruh – but it’s the same thing. // In Sarajevo kauft man hljeb, in Zagreb kruh – aber es ist dasselbe. // Saraybosna’da hljeb, Zagreb’de kruh alırsın – ama aynı şey.']]],
      ['ijekavian / ekavian', 'rijeka / reka, lijep / lep // … // …', [['Bosanski: lijepo mlijeko; srpski (ekavski): lepo mleko.', 'Bosnian: lijepo mlijeko; Serbian (ekavian): lepo mleko. // … // …']]],
    ],
    mist: [
      ['Thinking the variants are “wrong Bosnian”', 'They are other standards. // Es sind andere Standards. // Bunlar başka standartlardır.', 'Understand them, but write standard Bosnian in this course. // Verstehen ja, schreiben in Standardbosnisch. // Anlayın ama bu kursta standart Boşnakça yazın.'],
    ],
    x: [
      M('word_matching', [['hljeb', 'kruh'], ['sedmica', 'tjedan'], ['hiljada', 'tisuća'], ['historija', 'povijest']], { i: 'Match Bosnian and Croatian. // Ordne Bosnisch und Kroatisch zu. // Boşnakça ile Hırvatçayı eşleştirin.' }),
      C('case_selection', 'Which form is ekavian? // Welche Form ist ekavisch? // Hangisi ekav?', ['mleko', 'mlijeko', 'mlieko'], 0),
      C('correct_sentence_selection', 'Which sentence is standard Bosnian? // Welcher Satz ist Standardbosnisch? // Hangisi standart Boşnakça?', ['Ko je pojeo sav hljeb?', 'Tko je pojeo sav kruh?', 'Ko je pojeo sav hleb?'], 0),
    ],
    rel: ['bs-g-word-formation-intro'],
  },
  {
    id: 'bs-g-word-formation-intro', level: 'B1', cat: 'vocabulary',
    t: 'Word formation: -telj, -ac, -ost, -stvo, -džija, -luk, -ica // Wortbildung: -telj, -ac, -ost, -stvo, -džija, -luk, -ica // Kelime türetme: -telj, -ac, -ost, -stvo, -džija, -luk, -ica',
    e: [
      'Knowing common **suffixes** helps you understand new words:\n\n| suffix | meaning | examples |\n|---|---|---|\n| **-telj** (m.) / **-teljica** (f.) | person who does | učitelj, roditelj, gledatelj |\n| **-ac**, **-nik** (m.) | person | pisac (writer), borac (fighter); stanovnik, putnik |\n| **-ica** | female form; small thing | učiteljica, prodavačica; kućica (little house) |\n| **-ost** (f.) | abstract quality | mladost, radost, mudrost, ljubaznost |\n| **-stvo** (n.) | state, group | prijateljstvo, djetinjstvo, susjedstvo |\n| **-džija / -čija** (Turkish origin) | profession | kahvedžija, buregdžija, ćevabdžija |\n| **-luk** (Turkish origin) | abstract/collective | komšiluk, bajramluk, dunjaluk (the world) |\n| **-nica** (f.) | place | ćevabdžinica, buregdžinica, čitaonica |\n| **-nje / -će** (n.) | verbal noun | čitanje, pisanje, piće |\n\n**Prefixes:** *ne-* (not: nesretan, neljubazan), *pre-* (very: prelijep, predobar), *naj-* (superlative: najbolji), *po-* (somewhat: pomalo).\n\nMany everyday Bosnian words come from **Turkish** (via Ottoman times), e.g. *čaršija, avlija, pendžer, komšija, kašika, jastuk*, and some from **German** (Austro-Hungarian times), e.g. *šnicla, šraf, fajrunt, cigla*.',
      'Häufige **Suffixe**:\n\n- **-telj / -teljica**: Person (učitelj, roditelj)\n- **-ac, -nik**: Person (pisac, putnik)\n- **-ica**: weiblich oder klein (učiteljica; kućica)\n- **-ost**: Eigenschaft (mladost, radost, mudrost)\n- **-stvo**: Zustand (prijateljstvo, djetinjstvo)\n- **-džija/-čija** (türkisch): Beruf (kahvedžija, buregdžija)\n- **-luk** (türkisch): komšiluk, bajramluk\n- **-nje/-će**: Verbalsubstantiv (čitanje, piće)\n\n**Präfixe:** *ne-* (nesretan), *pre-* (prelijep = sehr schön), *naj-* (najbolji).\n\nViele Wörter kommen aus dem **Türkischen** (čaršija, avlija, komšija, jastuk) und einige aus dem **Deutschen** (šnicla, šraf, fajrunt).',
      'Sık kullanılan **ekler**:\n\n- **-telj / -teljica**: kişi (učitelj, roditelj)\n- **-ac, -nik**: kişi (pisac, putnik)\n- **-ica**: dişil ya da küçültme (učiteljica; kućica)\n- **-ost**: nitelik (mladost, radost, mudrost)\n- **-stvo**: durum (prijateljstvo, djetinjstvo)\n- **-džija/-čija** (Türkçe -cı): meslek (kahvedžija, buregdžija)\n- **-luk** (Türkçe -lık): komşiluk, bajramluk\n- **-nje/-će**: fiilden isim (čitanje, piće)\n\n**Önekler:** *ne-* (nesretan), *pre-* (prelijep = çok güzel), *naj-* (najbolji).\n\nBirçok kelime **Türkçeden** (čaršija, avlija, komšija, jastuk), bazıları **Almancadan** (šnicla, šraf, fajrunt) gelir. Türkçe konuşanlar için bu büyük bir avantajdır!',
    ],
    rules: [
      ['-džija (← Turkish -cı) // -džija (türk. -cı) // -džija (← -cı)', 'Profession. // Beruf. // Meslek.', [['Kahvedžija je skuhao kahvu u džezvi.', 'The coffee maker made coffee in a džezva. // Der Kaffeekoch kochte Kaffee in der Džezva. // Kahveci kahveyi cezvede pişirdi.']]],
      ['-ost', 'Abstract nouns, feminine. // Abstrakta, feminin. // Soyut isimler, dişil.', [['Njegova ljubaznost me iznenadila.', 'His kindness surprised me. // Seine Freundlichkeit überraschte mich. // Nezaketi beni şaşırttı.']]],
      ['pre- = very', 'prelijep, predobar, preskup (too expensive!) // … // …', [['Pogled s tvrđave je prelijep.', 'The view from the fortress is gorgeous. // Der Blick von der Festung ist wunderschön. // Kaleden manzara çok güzel.']]],
    ],
    mist: [
      ['radostnost', 'radost', 'One suffix is enough. // Ein Suffix reicht. // Tek ek yeterli.'],
      ['učiteljka', 'učiteljica', 'Female form with -ica. // Weiblich mit -ica. // Dişil -ica ile.'],
    ],
    x: [
      Z('affix_exercise', 'Naše prijatelj___ traje dvadeset godina.', ['stvo :: stvo,ost,luk'], 'Our friendship has lasted twenty years. // Unsere Freundschaft dauert zwanzig Jahre. // Arkadaşlığımız yirmi yıldır sürüyor.'),
      Z('affix_exercise', 'Čovjek koji pravi ćevape je ćevab___.', ['džija :: džija,telj,ost'], 'A man who makes ćevapi is a ćevabdžija. // Ein Mann, der Ćevapi macht, ist ein Ćevabdžija. // Ćevap yapan adam ćevabdžija’dır.'),
      K('word_categorization', [['from Turkish // aus dem Türkischen // Türkçeden', ['čaršija', 'avlija', 'jastuk']], ['from German // aus dem Deutschen // Almancadan', ['šnicla', 'šraf', 'fajrunt']]]),
    ],
    rel: ['bs-g-verbal-nouns', 'bs-g-standard-variants'],
  },
  {
    id: 'bs-g-habitual-present', level: 'B1', cat: 'verbs',
    t: 'Habits now: obično, zna + infinitive, bude // Gewohnheiten jetzt: obično, zna + Infinitiv, bude // Şimdiki alışkanlıklar: obično, zna + mastar, bude',
    e: [
      'For **regular, repeated actions and customs**, Bosnian uses:\n\n1. **present tense (imperfective) + frequency word**: *Za Bajram **obično** obilazimo rodbinu. Svake godine **idemo** na Ajvatovicu.*\n2. **zna + infinitive** = tends to, sometimes does: *Zimi **zna** biti jako hladno. Djed **zna** zaspati uz televizor.*\n3. **bude** (present of *biti*, perfective form) for things that **regularly happen or are**: *Na Đurđevdan uvijek **bude** puno ljudi u prirodi. Ljeti **bude** do četrdeset stepeni.* (with *je* it would describe just now: *Danas je vruće*.)\n4. **perfective present** for a typical complete event in a series: *Svako jutro **popijem** kahvu i **pročitam** vijesti.*\n\nFrequency words: *obično, uvijek, redovno, svake godine, ponekad, rijetko, nikad, u pravilu*.',
      'Für **regelmäßige Handlungen und Bräuche**:\n\n1. **Präsens (imperfektiv) + Häufigkeitswort**: *Za Bajram obično obilazimo rodbinu.*\n2. **zna + Infinitiv** = pflegt, kann vorkommen: *Zimi zna biti jako hladno.*\n3. **bude** für regelmäßig Eintretendes: *Na Đurđevdan uvijek bude puno ljudi u prirodi.*\n4. **perfektives Präsens** für typische Abläufe: *Svako jutro popijem kahvu i pročitam vijesti.*\n\nHäufigkeitswörter: *obično, uvijek, svake godine, ponekad, rijetko, nikad*.',
      '**Düzenli eylemler ve gelenekler** için:\n\n1. **şimdiki zaman (bitmemiş) + sıklık sözcüğü**: *Za Bajram obično obilazimo rodbinu.*\n2. **zna + mastar** = -dığı olur: *Zimi zna biti jako hladno.* (Kışın çok soğuk olduğu olur.)\n3. düzenli olan şeyler için **bude**: *Na Đurđevdan uvijek bude puno ljudi u prirodi.*\n4. tipik tamamlanmış olaylar için **bitmiş görünüşlü şimdiki zaman**: *Svako jutro popijem kahvu i pročitam vijesti.*\n\nSıklık sözcükleri: *obično, uvijek, svake godine, ponekad, rijetko, nikad*.',
    ],
    rules: [
      ['obično + present', 'Custom. // Brauch. // Gelenek.', [['Za Novu godinu obično pravimo sarmu.', 'For New Year we usually make sarma. // Zu Neujahr machen wir meist Sarma. // Yılbaşında genellikle sarma yaparız.']]],
      ['zna + infinitive', 'Tendency. // Neigung. // Eğilim.', [['Autobus zna kasniti i po pola sata.', 'The bus sometimes runs up to half an hour late. // Der Bus hat manchmal bis zu einer halben Stunde Verspätung. // Otobüsün yarım saat geciktiği olur.']]],
      ['bude', 'Regularly is/happens. // Ist regelmäßig. // Düzenli olarak olur.', [['Na pijaci subotom bude velika gužva.', 'On Saturdays the market is always very crowded. // Samstags ist auf dem Markt immer großes Gedränge. // Cumartesileri pazarda hep büyük kalabalık olur.']]],
    ],
    mist: [
      ['Za Bajram obično obiđemo rodbinu sutra.', 'Sutra ćemo obići rodbinu. / Za Bajram obično obilazimo rodbinu.', 'Don’t mix a custom with a single future event. // Brauch nicht mit Einzelereignis mischen. // Gelenekle tek bir gelecek olayı karıştırmayın.'],
    ],
    x: [
      C('tense_selection', 'Ljeti u Mostaru ___ jako vruće. // … // …', ['bude', 'bi', 'budem'], 0, { i: FORM }),
      I('sentence_transformation', 'Use zna: “Ponekad zimi pada mnogo snijega.” → // Mit zna: // zna ile:', 'Zimi zna padati mnogo snijega.|Zimi zna pasti mnogo snijega.'),
      C('correct_sentence_selection', WHICH, ['Svake godine idemo na more u julu.', 'Svake godine ćemo ići na more u julu jučer.', 'Svake godine otići na more u julu.'], 0),
    ],
    rel: ['bs-g-habitual-past', 'bs-g-impersonal-se'],
  },
  {
    id: 'bs-g-subordinate-clauses', level: 'B1', cat: 'syntax',
    t: 'Subordinate clauses: overview of conjunctions and word order // Nebensätze: Konjunktionen und Wortstellung // Yan cümleler: bağlaçlar ve söz dizimi',
    e: [
      'Bosnian subordinate clauses are introduced by a **conjunction** or a **relative word**. The verb does **not** go to the end (unlike German!), but **clitics** (*sam, si, je, se, mi, ga* …) come right after the conjunction:\n\n*… **jer sam ga** vidio.* – *… **da mu se** javiš.* – *… **iako se nismo** dogovorili.*\n\n| type | conjunctions |\n|---|---|\n| content (that) | da, kako (reporting), li / da li |\n| reason | jer, zato što, budući da, s obzirom na to da, pošto |\n| concession | iako, mada, premda, bez obzira na to što |\n| condition | ako, kad bi, da (+ perfekat), osim ako |\n| time | kad, čim, dok, dok ne, prije nego što, nakon što, otkako |\n| purpose | da, kako bi, da bi |\n| result | tako da, pa |\n| relative | koji, čiji, što, gdje, kad, kamo |\n\n**Comma:** In Bosnian a comma is normally used before *jer, iako, ali, nego*, and with relative clauses that add extra information; it is usually **not** used before *da* and *što* in object clauses (*Mislim da je u pravu*).',
      'Nebensätze beginnen mit einer **Konjunktion** oder einem **Relativwort**. Das Verb steht **nicht** am Ende (anders als im Deutschen!), aber **Klitika** stehen direkt nach der Konjunktion: *… jer sam ga vidio.*\n\n- Inhalt: da, li / da li\n- Grund: jer, zato što, budući da, s obzirom na to da\n- Einräumung: iako, mada, premda\n- Bedingung: ako, kad bi, da, osim ako\n- Zeit: kad, čim, dok, prije nego što, nakon što\n- Zweck: da, kako bi\n- Folge: tako da, pa\n- Relativ: koji, čiji, što, gdje\n\nKein Komma vor *da* in Objektsätzen: *Mislim da je u pravu.*',
      'Yan cümleler bir **bağlaç** ya da **ilgi sözcüğüyle** başlar. Fiil sona **gitmez**, ama **klitikler** bağlaçtan hemen sonra gelir: *… jer sam ga vidio.*\n\n- İçerik: da, li / da li\n- Neden: jer, zato što, budući da, s obzirom na to da\n- Ödünleme: iako, mada, premda\n- Koşul: ako, kad bi, da, osim ako\n- Zaman: kad, čim, dok, prije nego što, nakon što\n- Amaç: da, kako bi\n- Sonuç: tako da, pa\n- İlgi: koji, čiji, što, gdje\n\nNesne cümlelerinde *da*’dan önce virgül yoktur: *Mislim da je u pravu.*',
    ],
    rules: [
      ['Clitics after the conjunction // Klitika nach der Konjunktion // Bağlaçtan sonra klitikler', 'jer + sam/ga/se … // … // …', [['Nisam došao jer mi je bilo loše.', 'I didn’t come because I felt ill. // Ich bin nicht gekommen, weil mir schlecht war. // Kendimi iyi hissetmediğim için gelmedim.']]],
      ['budući da / s obzirom na to da', 'since, given that (formal) // da, angesichts dessen (formell) // -diği için (resmî)', [['S obzirom na to da je mnogo mladih otišlo, škole se zatvaraju.', 'Given that many young people have left, schools are closing. // Da viele junge Leute weggegangen sind, schließen Schulen. // Birçok genç gittiği için okullar kapanıyor.']]],
      ['tako da', 'result: so (that) // Folge: sodass // sonuç: öyle ki', [['Kiša je padala cijeli dan, tako da smo ostali kod kuće.', 'It rained all day, so we stayed at home. // Es regnete den ganzen Tag, sodass wir zu Hause blieben. // Bütün gün yağmur yağdı, bu yüzden evde kaldık.']]],
    ],
    mist: [
      ['… jer ja ga sam vidio.', '… jer sam ga vidio.', 'Clitics: sam before ga, right after jer. // sam vor ga. // sam, ga’dan önce.'],
      ['Mislim, da je u pravu.', 'Mislim da je u pravu.', 'No comma before da here. // Kein Komma. // Virgül yok.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Ne mogu doći jer sam se razboljela.', 'Ne mogu doći jer ja se sam razboljela.', 'Ne mogu doći jer razboljela sam se.'], 0),
      C('case_selection', 'Svi su došli, ___ je bilo hladno. // … // …', ['iako', 'jer', 'tako da'], 0, { i: FORM }),
      I('sentence_transformation', 'Join with “tako da”: “Zakasnio sam na voz. Morao sam čekati dva sata.” → // Mit „tako da“: // “tako da” ile:', 'Zakasnio sam na voz, tako da sam morao čekati dva sata.'),
    ],
    rel: ['bs-g-conjunctions-advanced', 'bs-g-subordinate-da-clauses', 'bs-g-time-clauses'],
  },
  {
    id: 'bs-g-verbal-adverb-past', level: 'B1', cat: 'verbs',
    t: 'Having done: the past verbal adverb (uradivši, rekavši) // Nachdem er getan hatte: das Adverbialpartizip der Vergangenheit // Yaptıktan sonra: geçmiş zarf-fiil (uradivši, rekavši)',
    e: [
      'The **past verbal adverb** (*glagolski prilog prošli*) means **“having done”** – an action completed **before** the main action, by the **same subject**. It is formed from **perfective** verbs:\n\n| infinitive | stem | verbal adverb |\n|---|---|---|\n| uraditi | uradi- | **uradivši** |\n| reći | reka- | **rekavši** |\n| ustati | usta- | **ustavši** |\n| vidjeti | vidje- | **vidjevši** |\n| doći | doša- | **došavši** |\n\nRule of thumb: take the masculine l-participle without -o/-ao and add **-vši** (vowel stem) or **-avši** (consonant stem): *rekao → rek- → rekavši; uradio → uradi- → uradivši*.\n\n*Rekavši to, izašao je iz sobe.* – Having said that, he left the room.\n*Završivši fakultet, vratila se u Tuzlu.* – Having finished university, she returned to Tuzla.\n\nIt does **not** change for person or gender. It belongs to **written and formal** style (literature, history, news). In speech people prefer a clause: *Kad je to rekao, izašao je.* / *Nakon što je završila fakultet …*',
      'Das **Adverbialpartizip der Vergangenheit** bedeutet **„nachdem … getan hatte“** – eine vorher abgeschlossene Handlung desselben Subjekts. Gebildet von **perfektiven** Verben: *uradivši, rekavši, ustavši, vidjevši, došavši*.\n\nFaustregel: l-Partizip ohne -o/-ao + **-vši / -avši**.\n\n*Rekavši to, izašao je iz sobe.* (Nachdem er das gesagt hatte, verließ er das Zimmer.)\n\nUnveränderlich. Schriftlich und formell; im Gespräch eher: *Kad je to rekao …* / *Nakon što je …*',
      '**Geçmiş zarf-fiil** **“-dıktan sonra / -ıp”** anlamına gelir – aynı öznenin daha önce tamamladığı bir eylem. **Bitmiş görünüşlü** fiillerden yapılır: *uradivši, rekavši, ustavši, vidjevši, došavši*.\n\nPratik kural: l-ortacından -o/-ao’yu at, **-vši / -avši** ekle.\n\n*Rekavši to, izašao je iz sobe.* (Bunu söyleyip odadan çıktı.)\n\nDeğişmez. Yazılı ve resmî üslup; konuşmada daha çok: *Kad je to rekao …* / *Nakon što je …*',
    ],
    rules: [
      ['Same subject, earlier action // Gleiches Subjekt, frühere Handlung // Aynı özne, önceki eylem', 'Ending -vši / -avši. // Endung -vši / -avši. // Ek -vši / -avši.', [['Pročitavši pismo, zaplakala je.', 'Having read the letter, she burst into tears. // Nachdem sie den Brief gelesen hatte, brach sie in Tränen aus. // Mektubu okuyunca ağlamaya başladı.']]],
      ['Spoken alternative // Gesprochene Alternative // Konuşma dili alternatifi', 'nakon što / kad + perfekat // … // …', [['Nakon što je pročitala pismo, zaplakala je.', 'After she had read the letter, she burst into tears. // … // …']]],
    ],
    mist: [
      ['Čitavši knjigu, zaspao je. (meaning “while reading”)', 'Čitajući knjigu, zaspao je.', '“While” = present verbal adverb (-ći). // „Während“ = -ći. // “-ken” = -ći.'],
      ['Ušavši u sobu, telefon je zazvonio.', 'Kad sam ušao u sobu, zazvonio je telefon.', 'The subject must be the same. // Gleiches Subjekt! // Özne aynı olmalı.'],
    ],
    x: [
      C('case_selection', '___ večeru, sjeli smo ispred televizora. // … // …', ['Pojevši', 'Jedući', 'Pojesti'], 0, { i: FORM }),
      I('sentence_transformation', 'Spoken style: “Vidjevši policiju, lopov je pobjegao.” → Kad je … // Gesprochen: // Konuşma dili:', 'Kad je vidio policiju, lopov je pobjegao.|Kad je lopov vidio policiju, pobjegao je.'),
      M('word_matching', [['reći', 'rekavši'], ['uraditi', 'uradivši'], ['doći', 'došavši'], ['vidjeti', 'vidjevši']], { i: 'Match infinitive and past verbal adverb. // Ordne Infinitiv und Adverbialpartizip zu. // Mastar ile geçmiş zarf-fiili eşleştirin.' }),
    ],
    rel: ['bs-g-verbal-adverb-present', 'bs-g-aorist-recognition'],
  },
  {
    id: 'bs-g-modal-verbs-advanced', level: 'B1', cat: 'verbs',
    t: 'Modals in depth: trebao si, nisi smio, dužan je, ima pravo // Modalverben vertieft: trebao si, nisi smio, dužan je, ima pravo // Kipler ayrıntılı: trebao si, nisi smio, dužan je, ima pravo',
    e: [
      '**Past modals** express criticism, regret and missed possibilities:\n\n| | meaning | example |\n|---|---|---|\n| **trebao/trebala sam** + inf. | I should have | *Trebao si mi reći.* – You should have told me. |\n| **nisi smio/smjela** + inf. | you shouldn’t have (it wasn’t allowed) | *Nisi smio voziti tako brzo.* |\n| **mogao/mogla sam** + inf. | I could have | *Mogla si me nazvati.* – You could have called me. |\n| **morao/morala sam** + inf. | I had to | *Morali smo čekati.* |\n\n**Rights and duties (formal and legal language):**\n\n- **imati pravo na** + acc. / **imati pravo da** + present: *Svako ima pravo na obrazovanje. Imate pravo da šutite.*\n- **biti dužan / obavezan** + inf. or *da* + present: *Poslodavac je dužan isplatiti platu na vrijeme.*\n- **zabranjeno je** + inf.: *Zabranjeno je pušenje.*\n- **mora se / ne smije se** (impersonal): *Zakon se mora poštovati.*\n- **treba da** + present (common in BiH): *Građani treba da znaju svoja prava.*\n\n**trebati** in standard Bosnian: impersonal *treba* + infinitive / *da* + present (*Treba učiti. Treba da učiš.*), and personal *trebam, trebaš* … with a noun (*Trebam pomoć.*). Personal *trebam ići* is also widely used.',
      '**Modalverben in der Vergangenheit** für Kritik und Bedauern: *Trebao si mi reći* (Du hättest es mir sagen sollen), *Nisi smio voziti tako brzo* (Du hättest nicht so schnell fahren dürfen), *Mogla si me nazvati* (Du hättest anrufen können), *Morali smo čekati*.\n\n**Rechte und Pflichten (formell/juristisch):** *imati pravo na* + Akk. / *pravo da*; *biti dužan/obavezan*; *zabranjeno je*; *mora se / ne smije se*; *treba da* + Präsens.',
      '**Geçmişte kipler** eleştiri ve pişmanlık için: *Trebao si mi reći* (Bana söylemeliydin), *Nisi smio voziti tako brzo* (Bu kadar hızlı sürmemeliydin), *Mogla si me nazvati* (Beni arayabilirdin), *Morali smo čekati* (Beklemek zorunda kaldık).\n\n**Haklar ve yükümlülükler (resmî/hukuki):** *imati pravo na* + belirtme / *pravo da*; *biti dužan/obavezan*; *zabranjeno je*; *mora se / ne smije se*; *treba da* + şimdiki zaman.',
    ],
    rules: [
      ['trebao si / mogao si', 'Criticism, missed chance. // Kritik, verpasste Chance. // Eleştiri, kaçırılan fırsat.', [['Trebala si ponijeti kišobran.', 'You should have brought an umbrella. // Du hättest einen Schirm mitnehmen sollen. // Şemsiye almalıydın.']]],
      ['imati pravo na / biti dužan', 'Rights and duties. // Rechte und Pflichten. // Haklar ve görevler.', [['Radnik ima pravo na godišnji odmor, a poslodavac je dužan to poštovati.', 'An employee is entitled to annual leave, and the employer is obliged to respect this. // Ein Arbeitnehmer hat Anspruch auf Jahresurlaub, und der Arbeitgeber ist verpflichtet, das zu respektieren. // İşçinin yıllık izin hakkı vardır ve işveren buna uymakla yükümlüdür.']]],
    ],
    mist: [
      ['Trebao si mi rekao.', 'Trebao si mi reći.', 'Modal + infinitive. // Modalverb + Infinitiv. // Kip + mastar.'],
      ['Imam pravo za odmor.', 'Imam pravo na odmor.', 'pravo na + accusative. // pravo na + Akk. // pravo na + belirtme.'],
    ],
    x: [
      C('tense_selection', 'Zakasnio si. ___ si krenuti ranije. // … // …', ['Trebao', 'Trebaš', 'Trebat ćeš'], 0, { i: FORM }),
      Z('fill_blank', 'Svako dijete ima pravo ___ obrazovanje.', ['na :: na,za,o'], 'Every child has the right to education. // Jedes Kind hat das Recht auf Bildung. // Her çocuğun eğitim hakkı vardır.'),
      I('translate_sentence', 'Translate: “You could have called me.” (to a man) // Übersetze: „Du hättest mich anrufen können.“ (zu einem Mann) // Çevirin: “Beni arayabilirdin.” (erkeğe)', 'Mogao si me nazvati.|Mogao si me zvati.|Mogao si da me nazoveš.'),
    ],
    rel: ['bs-g-trebati-advanced', 'bs-g-formal-register', 'bs-g-passive-participle'],
  },
];
