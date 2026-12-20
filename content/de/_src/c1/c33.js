const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Features of spoken language: fillers, breaks, discourse particles. // Konuşma dilinin özellikleri. // Obilježja govornog jezika.",
    v: [
      n('Füllwort', 'n', 'die Füllwörter', "filler word // dolgu sözcüğü // poštapalica"),
      n('Satzabbruch', 'm', 'die Satzabbrüche', "broken-off sentence // yarım kalan cümle // prekinuta rečenica"),
      n('Gesprächspartikel', 'f', 'die Gesprächspartikeln', "discourse particle // konuşma edatı // diskursna čestica"),
      n('Selbstkorrektur', 'f', 'die Selbstkorrekturen', "self-correction // kendini düzeltme // samoispravak"),
      n('Transkript', 'n', 'die Transkripte', "transcript // döküm, transkript // transkript"),
      w('umgangssprachlich', 'adjective', "colloquial // gündelik dile ait // kolokvijalan"),
      n('Rückversicherungssignal', 'n', 'die Rückversicherungssignale', "tag question (ne?, oder?) // onay sorusu (ne?, oder?) // upitni dodatak (ne?, oder?)"),
    ],
    r: 'salopp gehoben',
    s: [
      s('Im Transkript sieht man viele Füllwörter wie „äh“, „also“ und „sozusagen“.', "In the transcript you can see many filler words like 'er', 'so' and 'as it were'. // Transkriptte 'ıı', 'yani', 'adeta' gibi birçok dolgu sözcüğü görülüyor. // U transkriptu se vide mnoge poštapalice poput 'ovaj', 'dakle', 'takoreći'.", 'Füllwörter'),
      s('„Ne?“ und „oder?“ am Satzende sind typische Rückversicherungssignale.', "'Ne?' and 'oder?' at the end of a sentence are typical tag questions. // Cümle sonundaki 'ne?' ve 'oder?' tipik onay sorularıdır. // 'Ne?' i 'oder?' na kraju rečenice tipični su upitni dodaci.", 'Rückversicherungssignale'),
    ],
    x: [
      M('definition_matching', [['das Füllwort', 'Wort ohne Inhalt, das Zeit zum Denken gibt'], ['der Satzabbruch', 'Satz, der nicht zu Ende geführt wird'], ['die Selbstkorrektur', 'man verbessert sich beim Sprechen'], ['das Rückversicherungssignal', 'kurze Frage, ob der andere zustimmt']]),
      K('word_categorization', [['Füllwort', ['äh', 'sozusagen', 'irgendwie']], ['Rückversicherungssignal', ['ne?', 'oder?', 'gell?']], ['Hörersignal', ['mhm', 'genau', 'ach so']]]),
      C('scenario_decision', 'Sie schreiben eine Bewerbung. Welches Merkmal sollten Sie vermeiden?', ['Füllwörter wie „irgendwie“ und „halt“', 'vollständige Sätze', 'Konnektoren wie „deshalb“'], 0),
    ],
  },
  2: {
    i: "Listening: a spontaneous conversation among friends – analysing a transcript. // Dinleme: arkadaşlar arasında doğal bir konuşma. // Slušanje: spontani razgovor među prijateljima.",
    g: ['de-g-spoken-vs-written', "Spontaneous speech: contractions (hab, gibt's), weil + V2, afterthoughts (Der war gut, der Film), ellipsis. // Doğal konuşma: kaynaşmalar, weil + V2, eksiltiler. // Spontani govor: sažimanja, weil + V2, elipse.",
      [['Na, und? Wie war’s?', "Well? How was it? // Eee? Nasıldı? // Pa? Kako je bilo?"]]],
    v: [w('Hörersignal', 'noun', "backchannel signal (mhm, genau) // dinleyici sinyali // signal slušaoca", { id: 'hoerersignal' }), w('nachgeschoben', 'adjective', "added as an afterthought // sonradan eklenmiş // naknadno dodan")],
    r: 'fuellwort satzabbruch transkript',
    d: dl("Ein Gespräch unter Freunden // Arkadaşlar arasında bir konuşma // Razgovor među prijateljima", "Transcript-like conversation: Tim tells Sanja about a concert. Notice the spoken features. // Transkript benzeri konuşma: Tim, Sanja'ya bir konseri anlatıyor. // Razgovor nalik transkriptu: Tim priča Sanji o koncertu.", [
      ['Sanja', 'Na, und? Wie war’s gestern?', "Well? How was yesterday? // Eee? Dün nasıldı? // Pa? Kako je bilo jučer?"],
      ['Tim', 'Ey, voll gut eigentlich. Also, wir sind – äh – wir sind erst um neun da gewesen, weil – der Bus kam nicht, ne?', "Hey, really good actually. So, we – er – we only got there at nine, because – the bus didn't come, you know? // Ya, aslında çok iyiydi. Yani biz – ıı – ancak dokuzda oradaydık, çünkü – otobüs gelmedi, anladın mı? // Ej, baš dobro zapravo. Dakle, mi smo – ovaj – stigli tek u devet, jer – autobus nije došao, znaš?"],
      ['Sanja', 'Mhm.', "Mhm. // Hı hı. // Mhm."],
      ['Tim', 'Und dann – die Vorband hatten wir verpasst, aber egal. Der war der Hammer, der Sänger. So ’ne Stimme, echt.', "And then – we'd missed the support act, but whatever. He was awesome, the singer. What a voice, really. // Sonra – ön grubu kaçırmıştık ama neyse. Müthişti, solist. Öyle bir ses, cidden. // I onda – predgrupu smo propustili, ali nema veze. Bio je vrh, pjevač. Kakav glas, stvarno."],
      ['Sanja', 'Echt? Ich dachte, der ist eher so … live nicht so.', "Really? I thought he was more … not so great live. // Gerçekten mi? Ben onun canlıda pek … öyle olmadığını sanıyordum. // Stvarno? Mislila sam da on uživo baš i nije …"],
      ['Tim', 'Nee, nee, gar nicht. Also, am Anfang vielleicht ’n bisschen, äh, wie sagt man, nervös? Aber dann – Wahnsinn.', "No, no, not at all. Well, at the beginning maybe a bit, er, how do you say, nervous? But then – amazing. // Yok, yok, hiç değil. Yani başta belki biraz, ıı, nasıl denir, gergin? Ama sonra – inanılmaz. // Ne, ne, nikako. Dakle, na početku možda malo, ovaj, kako se kaže, nervozan? Ali onda – ludilo."],
    ]),
    x: [
      C('extended_listening', 'Warum kamen Tim und seine Freunde zu spät?', ['Der Bus kam nicht.', 'Sie hatten die Uhrzeit vergessen.', 'Der Sänger war krank.'], 0),
      K('word_categorization', [['weil + Verbzweitstellung', ['weil – der Bus kam nicht']], ['nachgeschobenes Element', ['Der war der Hammer, der Sänger.']], ['Selbstkorrektur / Wortsuche', ['wir sind – äh – wir sind', 'wie sagt man, nervös?']], ['Hörersignal', ['Mhm.']]]),
      I('sentence_transformation', 'Schriftsprachlich: Der war der Hammer, der Sänger.', ['Der Sänger war großartig.', 'Der Sänger war hervorragend.', 'Der Sänger war fantastisch.']),
    ],
  },
  3: {
    i: "weil + V2 and other spoken patterns. // weil + V2 ve diğer konuşma kalıpları. // weil + V2 i drugi govorni obrasci.",
    g: ['de-g-spoken-vs-written', "weil + verb second after a pause adds an extra reason; in writing use verb-final. tun + infinitive is regional and very informal. // weil + V2 ek gerekçe verir; yazıda fiil sonda. // weil + V2 daje dodatni razlog; u pisanju glagol na kraju.",
      [['Ich glaube, er ist zu Hause, weil – das Licht ist an.', "I think he's at home, because – the light is on. // Sanırım evde, çünkü – ışık yanıyor. // Mislim da je kod kuće, jer – svjetlo je upaljeno."]]],
    v: [n('Verbzweitstellung', 'f', '(kein Plural)', "verb-second word order // fiilin ikinci sırada olması // glagol na drugom mjestu"), n('Verbletztstellung', 'f', '(kein Plural)', "verb-final word order // fiilin sonda olması // glagol na kraju")],
    x: [
      I('sentence_transformation', 'Schriftsprachlich: Er ist bestimmt krank, weil – er war heute nicht im Büro.', ['Er ist bestimmt krank, weil er heute nicht im Büro war.', 'Er ist bestimmt krank, denn er war heute nicht im Büro.']),
      I('sentence_transformation', 'Schriftsprachlich: Ich tu grad das Essen kochen.', ['Ich koche gerade das Essen.']),
      C('correct_sentence_selection', 'Welcher Satz ist in geschriebener Standardsprache korrekt?', ['Obwohl es regnete, gingen wir spazieren.', 'Obwohl – es regnete, wir gingen spazieren.', 'Obwohl es hat geregnet, sind wir spazieren gegangen.'], 0),
      C('mc_comprehension', 'Welche Funktion hat „weil“ mit Verbzweitstellung im Gespräch oft?', ['Es liefert nach einer Pause eine zusätzliche Begründung oder einen Beleg.', 'Es drückt eine Bedingung aus.', 'Es leitet eine Frage ein.'], 0),
    ],
  },
  4: {
    i: "Reading: language in messenger chats. // Okuma: mesajlaşma uygulamalarında dil. // Čitanje: jezik u četovima.",
    v: [n('Kurznachricht', 'f', 'die Kurznachrichten', "text message // kısa mesaj // kratka poruka"), w('konzeptionell mündlich', 'phrase', "conceptually oral (written but speech-like) // kavramsal olarak sözlü // konceptualno usmen"), n('Akronym', 'n', 'die Akronyme', "acronym // kısaltma // akronim")],
    r: 'umgangssprachlich jugendsprache sprachwandel',
    rd: rd('Sprache im Messenger', 'article', `
„hey 😊 bin grad noch inner bahn, komm 10 min später, sry!!“ – Wer solche Nachrichten liest, könnte meinen, die Rechtschreibung sei in Gefahr. Sprachwissenschaftlerinnen und Sprachwissenschaftler sehen das meist gelassener.

Eine hilfreiche Unterscheidung stammt aus der Forschung zur Mündlichkeit und Schriftlichkeit: Ein Text kann medial schriftlich sein – also getippt –, aber konzeptionell mündlich, das heißt: geprägt von Nähe, Spontaneität und Gesprächscharakter. Messenger-Nachrichten sind dafür ein Paradebeispiel. Typisch sind Kleinschreibung, Verschmelzungen wie „inner“ (in der) oder „haste“ (hast du), Ellipsen („komm später“), Wiederholungen von Satzzeichen und natürlich Emojis.

Emojis übernehmen dabei oft eine Aufgabe, die im Gespräch Mimik und Tonfall erfüllen. Ein „ok“ ohne alles kann kühl wirken, ein „ok 😊“ dagegen freundlich. Auch der Punkt am Satzende hat in Chats eine neue Bedeutung bekommen: Manche jüngere Nutzerinnen und Nutzer empfinden ihn als distanziert oder gar verärgert.

Bedeutet das den Verfall der Sprache? Die meisten Studien deuten nicht darauf hin. Viele Jugendliche wechseln souverän zwischen Chatstil und Standardsprache – ähnlich wie man zwischen Dialekt und Hochdeutsch wechseln kann. Problematisch wird es erst, wenn diese Fähigkeit fehlt und etwa eine Bewerbung im Chatstil geschrieben wird. Die Aufgabe der Schule ist es daher weniger, den Chatstil zu verbieten, als das bewusste Wechseln zwischen den Registern zu üben.`,
      [['gelassen', "calm, relaxed // sakin // smiren|opušten"], ['das Paradebeispiel', "prime example // en iyi örnek // školski primjer"], ['die Verschmelzung', "merging, contraction // kaynaşma // stapanje"], ['souverän', "confidently, with ease // ustaca // suvereno|sigurno"]],
      [
        q('main_idea', 'Welche Position vertritt der Text?', ['Chatsprache ist kein Sprachverfall; wichtig ist, bewusst zwischen Registern zu wechseln.', 'Chatsprache zerstört die Rechtschreibung.', 'Man sollte Emojis verbieten.'], 0),
        q('specific_information', 'Was bedeutet „konzeptionell mündlich“?', ['getippt, aber im Stil gesprochener Sprache', 'laut vorgelesen', 'handschriftlich'], 0),
        q('mc_comprehension', 'Welche Funktion haben Emojis laut Text?', ['Sie ersetzen teilweise Mimik und Tonfall.', 'Sie ersetzen ganze Sätze vollständig.', 'Sie sind reine Dekoration.'], 0),
        TF('Laut Text empfinden manche jüngere Menschen einen Punkt am Ende einer Chatnachricht als distanziert.', true),
      ]),
    x: [
      I('sentence_transformation', 'Schreiben Sie standardsprachlich: bin grad noch inner bahn, komm 10 min später, sry!!', ['Ich bin gerade noch in der Bahn und komme zehn Minuten später. Entschuldigung!', 'Ich bin gerade noch in der Bahn und komme zehn Minuten später, tut mir leid.']),
    ],
  },
  5: {
    i: "Medium-appropriate forms: wegen dem / wegen des Wetters, Perfekt vs. Präteritum. // Ortama uygun biçimler. // Oblici prikladni mediju.",
    g: ['de-g-spoken-vs-written', "wegen/trotz + dative = colloquial; + genitive = written standard. Perfekt = conversation; Präteritum = written narration. // datif gündelik, genitif yazılı; Perfekt konuşma, Präteritum yazılı anlatı. // dativ kolokvijalno, genitiv pisano; Perfekt razgovor, Präteritum pisana naracija.",
      [['Wegen des Unwetters wurde das Konzert abgesagt.', "Because of the storm the concert was cancelled. // Fırtına nedeniyle konser iptal edildi. // Zbog nevremena koncert je otkazan."]]],
    v: [n('Unwetter', 'n', 'die Unwetter', "severe weather, storm // kötü hava, fırtına // nevrijeme", { id: 'unwetter' })],
    x: [
      Z('multiple_blanks', '(Bericht) Trotz ___ Regens kamen über tausend Besucher. Wegen ___ Staus begann die Veranstaltung später.', [['des', ['des', 'dem', 'den']], ['des', ['des', 'dem', 'der']]]),
      I('sentence_transformation', 'Für eine schriftliche Erzählung ins Präteritum: Wir sind spät angekommen und haben sofort gegessen.', ['Wir kamen spät an und aßen sofort.']),
      C('tense_selection', 'Welche Form ist in einem mündlichen Gespräch am natürlichsten?', ['Gestern hab ich meine Oma besucht.', 'Gestern besuchte ich meine Oma.', 'Gestern hatte ich meine Oma besucht gehabt.'], 0),
      C('case_selection', 'Formeller Brief: „Aufgrund ___ Krankheit kann ich nicht teilnehmen.“', ['einer', 'einem', 'eine'], 0),
    ],
  },
  6: {
    i: "Writing: from interview to article. // Yazma: röportajdan makaleye. // Pisanje: od intervjua do članka.",
    g: ['de-g-spoken-vs-written', "Turning speech into text: remove fillers and repairs, complete ellipses, use indirect speech or edited quotations, choose Präteritum and genitive. // Dolgu sözcüklerini çıkarın, eksiltileri tamamlayın. // Uklonite poštapalice, dopunite elipse.",
      [['„Also, äh, wir haben halt nicht genug Leute“ → Der Verein habe nicht genügend Ehrenamtliche, sagte die Vorsitzende.', "'Well, er, we just don't have enough people' → The club didn't have enough volunteers, the chair said. // … // …"]]],
    v: [vb('verschriftlichen', 'verschriftlicht|verschriftlichte|hat verschriftlicht', "to put into writing // yazıya dökmek // prenijeti u pisani oblik"), vb('glätten', 'glättet|glättete|hat geglättet', "to smooth (a text) // düzeltmek, pürüzsüzleştirmek // izgladiti")],
    r: 'transkript fuellwort',
    x: [
      W('summarization', "Turn this interview excerpt into a short newspaper paragraph (80–110 words) with one edited direct quotation and indirect speech. Interview: 'Also, ich mach das jetzt seit, äh, zwanzig Jahren, die Tafel hier. Und ehrlich – so viele Leute wie jetzt hatten wir noch nie, ne? Rentner, Studenten, auch Familien, wo beide arbeiten. Und was uns fehlt, sind halt Fahrer. Die Lebensmittel sind da, aber wir kriegen sie nicht abgeholt.' (Speaker: Monika R., fictional volunteer) // Bu röportaj alıntısını kısa bir gazete paragrafına dönüştürün (80–110 sözcük). // Pretvorite ovaj isječak intervjua u kratki novinski pasus (80–110 riječi).", 80, 110, ['grammar', 'formality', 'clarity', 'task'],
        'Seit zwanzig Jahren engagiert sich Monika R. (Name geändert, fiktives Beispiel) bei der örtlichen Tafel. Einen solchen Andrang habe es in dieser Zeit noch nie gegeben, berichtet sie. Zu den Kundinnen und Kunden zählten inzwischen nicht nur Rentner und Studierende, sondern auch Familien, in denen beide Elternteile berufstätig seien. Das größte Problem sei derzeit jedoch nicht der Mangel an Lebensmitteln: „Die Lebensmittel sind da, aber wir bekommen sie nicht abgeholt“, sagt die Ehrenamtliche. Gesucht würden vor allem Fahrerinnen und Fahrer.',
        ["no fillers // dolgu sözcüğü yok // bez poštapalica", "indirect speech (Konjunktiv I) // dolaylı anlatım // indirektni govor", "one edited quotation // düzenlenmiş bir alıntı // jedan uređeni citat"]),
    ],
  },
  7: {
    i: "Colloquial expressions. // Gündelik ifadeler. // Kolokvijalni izrazi.",
    v: [
      w('der Hammer sein', 'phrase', "to be awesome (colloquial) // müthiş olmak // biti vrh (kolokv.)"),
      w('krass', 'adjective', "extreme, wow (colloquial) // müthiş, aşırı (gündelik) // žestok|ludo (kolokv.)", { id: 'krass' }),
      w('Bock haben auf', 'phrase', "to fancy, feel like (colloquial) // canı istemek (gündelik) // imati volje za (kolokv.)", { id: 'bock-haben-auf' }),
      w('abhängen', 'verb', "to hang out (colloquial) // takılmak // družiti se|visiti (kolokv.)", { id: 'abhaengen-freizeit' }),
      w('peinlich', 'adjective', "embarrassing // utanç verici // neugodan|sramotan", { id: 'peinlich' }),
      w('Das ist nicht mein Ding.', 'phrase', "That’s not my thing. // Bu bana göre değil. // To nije moja stvar.", { id: 'das-ist-nicht-mein-ding' }),
      w('sich verhauen', 'verb', "to mess up, get wrong (colloquial) // çuvallamak // zeznuti se (kolokv.)", { id: 'sich-verhauen' }),
    ],
    r: 'umgangssprachlich jugendsprache',
    s: [
      s('Hast du Bock, am Samstag mit uns abzuhängen?', "Do you fancy hanging out with us on Saturday? // Cumartesi bizimle takılmak ister misin? // Imaš li volje da se u subotu družiš s nama?", 'Bock'),
      s('Bei der letzten Aufgabe hab ich mich total verhauen.', "I totally messed up the last task. // Son soruda tamamen çuvalladım. // Na zadnjem zadatku sam se potpuno zeznuo.", 'verhauen'),
    ],
    x: [
      M('word_matching', [['Bock haben auf', 'Lust haben auf'], ['abhängen', 'Zeit ohne Programm verbringen'], ['sich verhauen', 'einen Fehler machen'], ['der Hammer sein', 'großartig sein']]),
      C('scenario_decision', 'Sie schreiben Ihrer Professorin eine E-Mail. Welcher Satz passt?', ['Leider habe ich bei der Klausur einen Fehler gemacht.', 'Bei der Klausur hab ich mich voll verhauen.', 'Die Klausur war echt krass.'], 0),
      K('word_categorization', [['umgangssprachlich', ['krass', 'Bock haben', 'abhängen']], ['standardsprachlich', ['beeindruckend', 'Lust haben', 'Zeit verbringen']]]),
    ],
  },
  8: {
    i: "Culture: the Duden and the norm – who defines correct German? // Kültür: Duden ve norm. // Kultura: Duden i norma.",
    c: "In Austria the 'Österreichisches Wörterbuch' plays a similar role for Austrian Standard German; Swiss Standard German has its own conventions, e.g. no ß. // Avusturya'da 'Österreichisches Wörterbuch' benzer bir rol oynar. // U Austriji sličnu ulogu ima 'Österreichisches Wörterbuch'.",
    v: [n('Rechtschreibreform', 'f', 'die Rechtschreibreformen', "spelling reform // yazım reformu // reforma pravopisa"), n('Sprachnorm', 'f', 'die Sprachnormen', "language norm // dil normu // jezička norma"), w('verbindlich', 'adjective', "binding // bağlayıcı // obavezujući", { id: 'verbindlich-regel' })],
    r: 'hochdeutsch sprachwandel dialekt',
    rd: rd('Der Duden und die Norm', 'culture', `
„Steht das im Duden?“ – Diese Frage beendet in Deutschland so manchen Streit über Rechtschreibung. Der Name geht auf den Gymnasiallehrer Konrad Duden zurück, der 1880 ein orthografisches Wörterbuch veröffentlichte. Zu einer Zeit, als die Schreibweisen von Region zu Region schwankten, trug es wesentlich zur Vereinheitlichung bei.

Lange galt der Duden in Westdeutschland in Zweifelsfällen als maßgeblich. Mit der Rechtschreibreform, die 1996 beschlossen wurde und nach heftigen Debatten erst in den folgenden Jahren in überarbeiteter Form endgültig in Kraft trat, änderte sich das: Heute legt der Rat für deutsche Rechtschreibung, in dem Fachleute aus mehreren deutschsprachigen Ländern und Regionen vertreten sind, das amtliche Regelwerk fest. Der Duden ist seitdem ein – wenn auch sehr einflussreiches – Wörterbuch unter mehreren.

Hinzu kommt ein grundsätzliches Missverständnis. Wörterbücher wie der Duden verstehen sich heute weitgehend als beschreibend: Sie dokumentieren, wie die Sprache tatsächlich verwendet wird. Wenn ein Wort wie „Selfie“ aufgenommen wird, bedeutet das nicht, dass die Redaktion es empfiehlt, sondern dass es häufig genug vorkommt. Kritikerinnen und Kritiker werfen dem Duden deshalb manchmal vor, er gebe dem Sprachwandel zu schnell nach; andere loben gerade das.

Für Lernende ergibt sich daraus eine wichtige Einsicht: „Richtig“ und „falsch“ hängen vom Kontext ab. „Wegen dem Regen“ ist in einem Chat völlig in Ordnung, in einer Bewerbung jedoch nicht. Die Norm ist kein Naturgesetz, sondern eine Vereinbarung – und die verändert sich, langsam, aber stetig.`,
      [['maßgeblich', "authoritative, decisive // belirleyici // mjerodavan"], ['das Regelwerk', "set of rules // kurallar bütünü // pravilnik"], ['beschreibend', "descriptive // betimleyici // deskriptivan"], ['nachgeben', "to give in // boyun eğmek // popustiti"]],
      [
        q('main_idea', 'Was ist die zentrale Aussage?', ['Der Duden beschreibt heute vor allem den Sprachgebrauch; die Norm ist eine veränderliche Vereinbarung.', 'Der Duden bestimmt allein, was richtig ist.', 'Rechtschreibung ist unwichtig.'], 0),
        q('specific_information', 'Wer legt heute das amtliche Regelwerk fest?', ['der Rat für deutsche Rechtschreibung', 'die Duden-Redaktion allein', 'das Bundesbildungsministerium'], 0),
        q('mc_comprehension', 'Was bedeutet es, wenn ein Wort in den Duden aufgenommen wird?', ['Es wird häufig genug verwendet.', 'Die Redaktion empfiehlt es.', 'Es ist ab sofort Pflicht.'], 0),
        TF('Konrad Duden veröffentlichte 1880 ein orthografisches Wörterbuch.', true),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Wer bestimmt in Ihrer Sprache, was „richtig“ ist? Sollte eine Sprachnorm eher bewahren oder eher den Sprachwandel abbilden?', model: 'Im Bosnischen gibt es Rechtschreibbücher und Wörterbücher von Fachleuten, aber auch Diskussionen darüber, welche Formen als Standard gelten – das hängt auch mit der Geschichte der Sprache zusammen. Ich finde, eine Norm sollte vor allem Orientierung geben, besonders in Schulen und Behörden. Gleichzeitig darf sie den Sprachwandel nicht ignorieren; sonst schreibt man irgendwann anders, als alle sprechen. Ein Mittelweg wäre, neue Formen zunächst als umgangssprachlich zu kennzeichnen.' }),
    ],
  },
  9: {
    i: "Speaking: changing style – retelling a story formally and informally. // Konuşma: üslup değiştirmek. // Govor: mijenjanje stila.",
    g: ['de-g-spoken-vs-written', "Same story, two registers: informal (Perfekt, contractions, particles) vs. formal (complete sentences, Präteritum possible, no fillers). // Aynı hikâye, iki üslup. // Ista priča, dva registra.",
      [['Informell: Und dann ist mir echt das Handy runtergefallen! – Formell: Dabei fiel mir leider das Mobiltelefon herunter.', "Informal: And then my phone really fell down! – Formal: In the process my mobile phone unfortunately fell. // … // …"]]],
    v: [w('mit eigenen Worten', 'phrase', "in one's own words // kendi sözleriyle // svojim riječima", { id: 'mit-eigenen-worten' })],
    r: 'salopp gehoben umgangssprachlich',
    x: [
      P('describe_image', { q: 'Stellen Sie sich eine Bildergeschichte vor: Eine Person verpasst den Zug, ein Fremder hilft ihr, sie kommt doch noch rechtzeitig zum Vorstellungsgespräch. Erzählen Sie die Geschichte zweimal: (1) einer Freundin am Telefon, (2) als formelle Schilderung, z. B. in einem Bericht.', model: '(1) Stell dir vor, gestern – ich hab echt den Zug verpasst, so knapp! Und dann steh ich da, total panisch, ne, weil um zehn hatte ich ja das Vorstellungsgespräch. Und dann kommt so ’n Typ und sagt: Ich fahr eh in die Richtung, soll ich dich mitnehmen? Und ich so: Ja, klar! Und ich war sogar fünf Minuten zu früh da. Krass, oder?\n(2) Am Morgen des Vorstellungsgesprächs verpasste ich den Zug nur knapp. Da der Termin bereits um zehn Uhr angesetzt war, befürchtete ich, nicht rechtzeitig einzutreffen. Ein Passant, der zufällig in dieselbe Richtung fuhr, bot mir freundlicherweise an, mich mitzunehmen. So erreichte ich das Unternehmen schließlich sogar einige Minuten vor dem vereinbarten Termin.' }),
      P('read_aloud', { text: 'Am Morgen des Vorstellungsgesprächs verpasste ich den Zug nur knapp.' }),
    ],
  },
  10: {
    i: "Review: spoken and written style. // Tekrar: konuşma ve yazı üslubu. // Ponavljanje: govorni i pisani stil.",
    g: ['de-g-stylistic-registers', "Registers: gehoben (formal) – neutral – umgangssprachlich – salopp/derb. Choose according to medium, situation and relationship. // Üslup düzeyleri. // Registri.",
      [['Gehoben: Ich bedaure zutiefst. – Neutral: Das tut mir sehr leid. – Umgangssprachlich: Sorry, echt blöd gelaufen.', "Formal: I deeply regret it. – Neutral: I'm very sorry. – Colloquial: Sorry, that went really badly. // … // …"]]],
    r: 'fuellwort satzabbruch gespraechspartikel transkript rueckversicherungssignal verbzweitstellung kurznachricht konzeptionell-muendlich verschriftlichen glaetten krass bock-haben-auf sich-verhauen rechtschreibreform sprachnorm',
    x: [
      I('sentence_transformation', 'Schriftsprachlich und formell: Wegen dem Stau hab ich’s nicht pünktlich geschafft, sorry.', ['Wegen des Staus konnte ich leider nicht pünktlich sein.', 'Aufgrund des Staus konnte ich leider nicht pünktlich erscheinen.', 'Wegen des Staus war ich leider nicht pünktlich.']),
      M('word_matching', [['gehoben', 'Ich bedaure zutiefst.'], ['neutral', 'Das tut mir sehr leid.'], ['umgangssprachlich', 'Sorry, blöd gelaufen.'], ['Chat', 'sry 🙈']]),
      C('correct_sentence_selection', 'Welcher Satz gehört in einen schriftlichen Bericht?', ['Da der Server ausfiel, verzögerte sich die Auswertung.', 'Weil – der Server ist ausgefallen, deshalb hat’s gedauert.', 'Server kaputt, Auswertung später.'], 0),
      O('word_ordering', 'Bilden Sie einen schriftsprachlichen Satz.', 'Wir || kamen || zu spät, || weil || der Bus || nicht || kam.'),
    ],
  },
};
