// B1 c22 Jezik i identitet – Language and identity
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'Words about language: dialect, pronunciation, mother tongue, loanword … // Wörter über Sprache: Dialekt, Aussprache, Muttersprache, Lehnwort … // Dil ile ilgili kelimeler: lehçe, telaffuz, ana dili, alıntı kelime …',
    v: [
      n('narječje', 'n', 'narječja', 'dialect (group) // der Dialekt|die Mundart // lehçe|ağız'),
      n('izgovor', 'm', null, 'pronunciation // die Aussprache // telaffuz', { id: 'izgovor-b1' }),
      n('naglasak', 'm', 'naglasci', 'accent|stress // der Akzent|die Betonung // vurgu|aksan'),
      n('maternji jezik', 'm', 'maternji jezici', 'mother tongue // die Muttersprache // ana dili'),
      v('dvojezičan', 'adjective', 'bilingual // zweisprachig // iki dilli', { f: { f: 'dvojezična', n: 'dvojezično' } }),
      n('posuđenica', 'f', 'posuđenice', 'loanword // das Lehnwort // alıntı kelime'),
      n('porijeklo', 'n', null, 'origin // die Herkunft // köken'),
      n('pravopis', 'm', null, 'spelling|orthography // die Rechtschreibung // yazım|imla'),
      n('rječnik', 'm', 'rječnici', 'dictionary|vocabulary // das Wörterbuch|der Wortschatz // sözlük|kelime hazinesi'),
      n('identitet', 'm', 'identiteti', 'identity // die Identität // kimlik'),
    ],
    s: [
      s('Po naglasku se odmah čuje da je iz Hercegovine.', 'From his accent you can hear at once that he’s from Herzegovina. // Am Akzent hört man sofort, dass er aus der Herzegowina ist. // Aksanından hemen Hersekli olduğu anlaşılıyor.', 'naglasku'),
      s('Moja djeca su dvojezična: govore bosanski i njemački.', 'My children are bilingual: they speak Bosnian and German. // Meine Kinder sind zweisprachig: Sie sprechen Bosnisch und Deutsch. // Çocuklarım iki dilli: Boşnakça ve Almanca konuşuyorlar.', 'dvojezična'),
      s('Riječ „kahva“ je posuđenica turskog porijekla.', 'The word “kahva” is a loanword of Turkish origin. // Das Wort „kahva“ ist ein Lehnwort türkischer Herkunft. // “Kahva” kelimesi Türkçe kökenli bir alıntıdır.', 'posuđenica'),
      s('Jezik je važan dio našeg identiteta.', 'Language is an important part of our identity. // Sprache ist ein wichtiger Teil unserer Identität. // Dil, kimliğimizin önemli bir parçası.', 'identiteta'),
    ],
    xa: 'o0 t3 d2',
    x: [
      M('word_matching', [['naglasak', 'accent // Akzent // aksan'], ['posuđenica', 'loanword // Lehnwort // alıntı kelime'], ['pravopis', 'spelling // Rechtschreibung // yazım'], ['maternji jezik', 'mother tongue // Muttersprache // ana dili']]),
      C('vocabulary_in_context', 'Ako ne znaš riječ, pogledaj u ___. // … // …', ['rječnik', 'naglasak', 'identitet'], 0),
      C('synonym_selection', 'narječje ≈ ? // narječje ≈ ? // narječje ≈ ?', ['dijalekt', 'pravopis', 'rječnik'], 0),
    ],
  },
  2: {
    i: 'Read: ijekavian, ekavian and ikavian. // Lies: ijekavisch, ekavisch und ikavisch. // Okuyun: iyekavca, ekavca ve ikavca.',
    r: 'razumljiv',
    v: [
      n('ijekavica', 'f', null, 'ijekavian (pronunciation) // das Ijekavische // iyekavca'),
      n('ekavica', 'f', null, 'ekavian (pronunciation) // das Ekavische // ekavca'),
      n('prepreka', 'f', 'prepreke', 'obstacle // das Hindernis // engel'),
    ],
    rd: rd('Mlijeko, mleko, mliko // Mlijeko, mleko, mliko // Mlijeko, mleko, mliko', 'academic',
      'Ako ste u Sarajevu kupili mlijeko, a u Beogradu mleko, niste pogriješili – to je ista riječ, samo izgovorena na dva načina. Razlog je jedan stari glas koji se zove jat. U različitim krajevima on se razvio različito, pa danas imamo tri glavna izgovora:\n\n– ijekavski: mlijeko, lijep, dijete, rijeka\n– ekavski: mleko, lep, dete, reka\n– ikavski: mliko, lip, dite, rika\n\nStandardni bosanski jezik je ijekavski, kao i hrvatski i crnogorski. Srpski standard u Srbiji je uglavnom ekavski, ali srpski u Bosni i Hercegovini i Crnoj Gori najčešće je ijekavski. Ikavski se ne koristi u standardnom jeziku, ali se može čuti u govoru u nekim krajevima.\n\nZa učenike je važno pravilo: u bosanskom se dugo „je“ piše kao ije (lijep, rijeka), a kratko kao je (ljepota, rječnik). Zato kažemo lijepo, ali ljepše; rijeka, ali rječica.\n\nSve ove razlike nisu prepreka za razumijevanje. Ljudi iz Sarajeva, Zagreba, Beograda i Podgorice razgovaraju bez problema – svako na svoj način.',
      'If you bought mlijeko in Sarajevo and mleko in Belgrade, you didn’t make a mistake – it’s the same word, just pronounced in two ways. The reason is an old sound called jat. It developed differently in different regions, so today we have three main pronunciations:\n\n– ijekavian: mlijeko, lijep, dijete, rijeka\n– ekavian: mleko, lep, dete, reka\n– ikavian: mliko, lip, dite, rika\n\nStandard Bosnian is ijekavian, as are Croatian and Montenegrin. The Serbian standard in Serbia is mostly ekavian, but Serbian in Bosnia and Herzegovina and Montenegro is usually ijekavian. Ikavian is not used in the standard language, but it can be heard in speech in some regions.\n\nFor learners there is an important rule: in Bosnian a long “je” is written as ije (lijep, rijeka) and a short one as je (ljepota, rječnik). That’s why we say lijepo but ljepše; rijeka but rječica.\n\nNone of these differences is an obstacle to understanding. People from Sarajevo, Zagreb, Belgrade and Podgorica talk without problems – each in their own way. // Wenn Sie in Sarajevo mlijeko und in Belgrad mleko gekauft haben, haben Sie keinen Fehler gemacht – es ist dasselbe Wort, nur auf zwei Arten ausgesprochen. Der Grund ist ein alter Laut namens Jat. Er hat sich in verschiedenen Gegenden unterschiedlich entwickelt, sodass es heute drei Hauptaussprachen gibt:\n\n– ijekavisch: mlijeko, lijep, dijete, rijeka\n– ekavisch: mleko, lep, dete, reka\n– ikavisch: mliko, lip, dite, rika\n\nDas Standardbosnische ist ijekavisch, wie das Kroatische und Montenegrinische. Der serbische Standard in Serbien ist überwiegend ekavisch, das Serbische in Bosnien und Herzegowina und Montenegro aber meist ijekavisch. Das Ikavische wird in der Standardsprache nicht verwendet, ist aber in manchen Gegenden im Gespräch zu hören.\n\nFür Lernende ist eine Regel wichtig: Im Bosnischen wird langes „je“ als ije geschrieben (lijep, rijeka), kurzes als je (ljepota, rječnik). Deshalb sagt man lijepo, aber ljepše; rijeka, aber rječica.\n\nKeiner dieser Unterschiede ist ein Hindernis für die Verständigung. Menschen aus Sarajevo, Zagreb, Belgrad und Podgorica unterhalten sich problemlos – jeder auf seine Weise. // Saraybosna’da mlijeko, Belgrad’da mleko aldıysanız hata yapmadınız – aynı kelime, sadece iki şekilde telaffuz ediliyor. Nedeni jat denen eski bir ses. Bu ses farklı bölgelerde farklı gelişti, bu yüzden bugün üç ana söyleyiş var:\n\n– iyekav: mlijeko, lijep, dijete, rijeka\n– ekav: mleko, lep, dete, reka\n– ikav: mliko, lip, dite, rika\n\nStandart Boşnakça, Hırvatça ve Karadağca gibi iyekavdır. Sırbistan’daki Sırpça standardı çoğunlukla ekavdır, ama Bosna-Hersek ve Karadağ’daki Sırpça genellikle iyekavdır. İkav söyleyiş standart dilde kullanılmaz ama bazı bölgelerde konuşmada duyulabilir.\n\nÖğrenciler için önemli bir kural var: Boşnakçada uzun “je” ije (lijep, rijeka), kısa olan je (ljepota, rječnik) olarak yazılır. Bu yüzden lijepo ama ljepše; rijeka ama rječica deriz.\n\nBu farkların hiçbiri anlaşmaya engel değil. Saraybosna, Zagreb, Belgrad ve Podgorica’dan insanlar sorunsuz konuşuyor – herkes kendi tarzında.',
      [
        q('main_idea', 'What explains mlijeko / mleko / mliko? // Was erklärt mlijeko / mleko / mliko? // mlijeko / mleko / mliko farkını ne açıklar?', ['different developments of the old sound jat // unterschiedliche Entwicklung des alten Lauts Jat // eski jat sesinin farklı gelişimi', 'spelling mistakes // Rechtschreibfehler // yazım hataları', 'Turkish influence // türkischer Einfluss // Türkçe etkisi'], 0),
        q('specific_information', 'Which pronunciation does standard Bosnian use? // Welche Aussprache hat Standardbosnisch? // Standart Boşnakça hangi söyleyişi kullanır?', ['ijekavian // ijekavisch // iyekav', 'ekavian // ekavisch // ekav', 'ikavian // ikavisch // ikav'], 0),
        q('mc_comprehension', 'Why do we write ljepše and not lijepše? // Warum schreibt man ljepše und nicht lijepše? // Neden lijepše değil ljepše yazılır?', ['because the je is short there // weil das je dort kurz ist // çünkü oradaki je kısa', 'because it’s Croatian // weil es kroatisch ist // çünkü Hırvatça', 'there is no reason // ohne Grund // nedeni yok'], 0),
        q('true_false', 'The differences make understanding very difficult. // Die Unterschiede erschweren die Verständigung sehr. // Farklar anlaşmayı çok zorlaştırıyor.', TF, 1),
      ],
      [['glas', 'sound (speech) // der Laut // ses'], ['razviti se', 'to develop // sich entwickeln // gelişmek'], ['prepreka', 'obstacle // das Hindernis // engel'], ['rječica', 'little river // das Flüsschen // dere']]),
    x: [
      K('word_categorization', [['ijekavian // ijekavisch // iyekav', ['mlijeko', 'dijete', 'rijeka']], ['ekavian // ekavisch // ekav', ['mleko', 'dete', 'reka']], ['ikavian // ikavisch // ikav', ['mliko', 'dite', 'rika']]]),
      C('correct_sentence_selection', 'Which spelling is standard Bosnian? // Welche Schreibung ist Standardbosnisch? // Hangi yazım standart Boşnakça?', ['Ovo je najljepši grad.', 'Ovo je najlijepši grad.', 'Ovo je najlepši grad.'], 0),
    ],
  },
  3: {
    i: 'Hljeb, kruh, hleb: Bosnian, Croatian and Serbian forms. // Bosnische, kroatische und serbische Formen. // Boşnakça, Hırvatça ve Sırpça biçimler.',
    v: [
      v('kruh', 'noun', 'bread (Croatian standard) // Brot (kroatisch) // ekmek (Hırvatça)', { g: 'm', n: 'Bosnian: hljeb. // Bosnisch: hljeb. // Boşnakça: hljeb.' }),
      v('tjedan', 'noun', 'week (Croatian standard) // Woche (kroatisch) // hafta (Hırvatça)', { g: 'm', n: 'Bosnian: sedmica. // Bosnisch: sedmica. // Boşnakça: sedmica.' }),
      v('tisuća', 'numeral', 'thousand (Croatian standard) // tausend (kroatisch) // bin (Hırvatça)', { n: 'Bosnian: hiljada. // Bosnisch: hiljada. // Boşnakça: hiljada.' }),
      v('povijest', 'noun', 'history (Croatian standard) // Geschichte (kroatisch) // tarih (Hırvatça)', { g: 'f', n: 'Bosnian: historija. // Bosnisch: historija. // Boşnakça: historija.' }),
    ],
    s: [
      s('U Sarajevu kažemo hljeb, u Zagrebu kruh, a u Beogradu hleb.', 'In Sarajevo we say hljeb, in Zagreb kruh and in Belgrade hleb. // In Sarajevo sagen wir hljeb, in Zagreb kruh und in Belgrad hleb. // Saraybosna’da hljeb, Zagreb’de kruh, Belgrad’da hleb deriz.', 'kruh'),
      s('Ko je to rekao? – U Zagrebu bi pitali: „Tko je to rekao?“', 'Who said that? – In Zagreb they would ask: “Tko je to rekao?” // Wer hat das gesagt? – In Zagreb würde man fragen: „Tko je to rekao?“ // Bunu kim söyledi? – Zagreb’de “Tko je to rekao?” diye sorarlar.', 'Ko'),
      s('Idem da kupim novine, a moja prijateljica iz Splita kaže: „Idem kupiti novine.“', 'I’m going to buy a newspaper (da + present), and my friend from Split says “Idem kupiti novine” (infinitive). // Ich gehe die Zeitung kaufen – meine Freundin aus Split sagt „Idem kupiti novine“. // Gazete almaya gidiyorum; Splitli arkadaşım “Idem kupiti novine” diyor.', 'Idem da kupim'),
    ],
    g: gn('bs-g-standard-variants', 'Bosnian, Croatian, Serbian and Montenegrin are mutually intelligible. Bosnian: hljeb, kahva/kafa, sedmica, hiljada, historija, ko/šta; Croatian: kruh, kava, tjedan, tisuća, povijest, tko/što; Serbian (Serbia): hleb, kafa, nedelja, hiljada, istorija, ko/šta (mostly ekavian). Bosnian keeps h in kahva, lahko, mehko. // Gegenseitig verständlich. Bosnisch: hljeb, kahva, sedmica, hiljada, historija, ko/šta; Kroatisch: kruh, kava, tjedan, tisuća, povijest, tko/što; Serbisch: hleb, kafa, nedelja, istorija. // Karşılıklı anlaşılır. Boşnakça: hljeb, kahva, sedmica, hiljada, historija, ko/šta; Hırvatça: kruh, kava, tjedan, tisuća, povijest, tko/što; Sırpça: hleb, kafa, nedelja, istorija.',
      [['Vidimo se iduće sedmice. (hr: idući tjedan)', 'See you next week. // Bis nächste Woche. // Gelecek hafta görüşürüz.']]),
    xa: 'o0 t0',
    x: [
      M('word_matching', [['hljeb', 'kruh'], ['sedmica', 'tjedan'], ['historija', 'povijest'], ['ko', 'tko']], { i: 'Bosnian – Croatian // Bosnisch – Kroatisch // Boşnakça – Hırvatça' }),
      C('correct_sentence_selection', 'Which sentence is standard Bosnian? // Welcher Satz ist Standardbosnisch? // Hangisi standart Boşnakça?', ['Šta radiš ove sedmice?', 'Što radiš ovaj tjedan?', 'Šta radiš ove nedelje?'], 0),
      I('sentence_transformation', 'Rewrite in standard Bosnian: “Tko je pojeo sav kruh?” → // In Standardbosnisch: // Standart Boşnakçaya çevirin:', 'Ko je pojeo sav hljeb?'),
      K('word_categorization', [['Bosnian standard // bosnischer Standard // Boşnak standardı', ['historija', 'hiljada', 'kahva']], ['Croatian standard // kroatischer Standard // Hırvat standardı', ['povijest', 'tisuća', 'kava']]]),
    ],
  },
  4: {
    i: 'Turcisms: Turkish words in Bosnian. // Turzismen: türkische Wörter im Bosnischen. // Türkçe alıntılar: Boşnakçadaki Türkçe kelimeler.',
    v: [
      n('turcizam', 'm', 'turcizmi', 'Turkish loanword // der Turzismus // Türkçe alıntı kelime'),
      n('merak', 'm', null, 'pleasure|passion (for something) // die Lust|Leidenschaft // merak|zevk', { n: 'Not “curiosity” as in modern Turkish! // Nicht „Neugier“! // Türkçedeki “merak” anlamında değil!' }),
      n('ćejf', 'm', null, 'pleasure|mood (keyf) // das Vergnügen|die Laune // keyif'),
      n('sokak', 'm', 'sokaci', 'alley|narrow street // die Gasse // sokak'),
      v('jok', 'particle', 'no|nope (colloquial) // nö (ugs.) // yok|hayır (konuşma dili)', { reg: 'colloquial' }),
      n('strast', 'f', 'strasti', 'passion // die Leidenschaft // tutku'),
      n('znatiželja', 'f', null, 'curiosity // die Neugier // merak|meraklılık'),
      n('vladavina', 'f', null, 'rule (government) // die Herrschaft // yönetim|egemenlik'),
    ],
    rd: rd('Turcisms // Turzismen // Türkçe alıntılar', 'culture',
      'Za vrijeme osmanske vladavine, koja je trajala više od četiri vijeka, u bosanski jezik ušle su hiljade riječi turskog porijekla. Među njima su i mnoge riječi perzijskog i arapskog porijekla koje su stigle preko turskog. Takve riječi zovemo turcizmi.\n\nNeke od njih koristimo svaki dan i ne primjećujemo da su „strane“: čarapa, džep, boja, šećer, kašika, jastuk, sat. Druge su vezane za kuću i grad: avlija (dvorište), pendžer (prozor), sokak (uska ulica), čaršija (stari trgovački dio grada), ćuprija (most), česma.\n\nZanimljivo je da neke riječi u bosanskom imaju drugačije značenje nego u turskom. Na primjer, merak u bosanskom znači užitak, strast prema nečemu („Ima merak za ribolov“), dok u savremenom turskom znači znatiželja. Ćejf je dobro raspoloženje ili užitak, a kad neko kaže „jok“, misli „ne“ – kao u turskom.\n\nGovornici turskog jezika zato često imaju osjećaj da razumiju „pola rečenice“. Ponekad je to istina – a ponekad lažni prijatelji naprave smiješne nesporazume.',
      'During Ottoman rule, which lasted more than four centuries, thousands of words of Turkish origin entered the Bosnian language. Among them are also many words of Persian and Arabic origin that came via Turkish. We call such words Turcisms.\n\nWe use some of them every day without noticing that they are “foreign”: čarapa (sock), džep (pocket), boja (colour), šećer (sugar), kašika (spoon), jastuk (pillow), sat (clock, hour). Others are connected to the house and the town: avlija (courtyard), pendžer (window), sokak (narrow street), čaršija (old trading quarter), ćuprija (bridge), česma (fountain).\n\nInterestingly, some words have a different meaning in Bosnian than in Turkish. For example, merak in Bosnian means pleasure, passion for something (“He has a merak for fishing”), while in modern Turkish it means curiosity. Ćejf is a good mood or pleasure, and when someone says “jok”, they mean “no” – as in Turkish.\n\nThat is why Turkish speakers often feel they understand “half a sentence”. Sometimes that’s true – and sometimes false friends create funny misunderstandings. // Während der osmanischen Herrschaft, die über vier Jahrhunderte dauerte, kamen Tausende Wörter türkischer Herkunft ins Bosnische. Darunter sind auch viele Wörter persischer und arabischer Herkunft, die über das Türkische kamen. Solche Wörter nennt man Turzismen.\n\nManche benutzen wir täglich, ohne zu merken, dass sie „fremd“ sind: čarapa (Socke), džep (Tasche), boja (Farbe), šećer (Zucker), kašika (Löffel), jastuk (Kissen), sat (Uhr, Stunde). Andere hängen mit Haus und Stadt zusammen: avlija (Hof), pendžer (Fenster), sokak (Gasse), čaršija (alter Handelsbezirk), ćuprija (Brücke), česma (Brunnen).\n\nInteressanterweise haben manche Wörter im Bosnischen eine andere Bedeutung als im Türkischen. Merak bedeutet im Bosnischen Genuss, Leidenschaft („Er hat Merak fürs Angeln“), im modernen Türkischen dagegen Neugier. Ćejf ist gute Laune oder Genuss, und wer „jok“ sagt, meint „nein“ – wie im Türkischen.\n\nTürkischsprachige haben deshalb oft das Gefühl, „einen halben Satz“ zu verstehen. Manchmal stimmt das – und manchmal sorgen falsche Freunde für lustige Missverständnisse. // Dört yüzyıldan fazla süren Osmanlı yönetimi sırasında Boşnakçaya binlerce Türkçe kökenli kelime girdi. Bunların arasında Türkçe aracılığıyla gelen birçok Farsça ve Arapça kökenli kelime de var. Bu tür kelimelere turcizam denir.\n\nBazılarını her gün “yabancı” olduklarını fark etmeden kullanıyoruz: čarapa (çorap), džep (cep), boja (boya), šećer (şeker), kašika (kaşık), jastuk (yastık), sat (saat). Diğerleri ev ve şehirle ilgili: avlija (avlu), pendžer (pencere), sokak (dar sokak), čaršija (eski ticaret mahallesi), ćuprija (köprü), česma (çeşme).\n\nİlginçtir ki bazı kelimelerin Boşnakçada Türkçeden farklı anlamı var. Örneğin merak Boşnakçada zevk, bir şeye tutku demek (“Balık tutmaya merakı var”), modern Türkçede ise meraklılık anlamına geliyor. Ćejf iyi ruh hâli ya da keyif, biri “jok” dediğinde de – Türkçedeki gibi – “hayır” demek istiyor.\n\nBu yüzden Türkçe konuşanlar çoğu zaman “cümlenin yarısını” anladıklarını hisseder. Bazen bu doğrudur – bazen de yalancı eş anlamlılar komik yanlış anlamalara yol açar.',
      [
        q('main_idea', 'What is the text about? // Worum geht es? // Metin ne hakkında?', ['Turkish loanwords in Bosnian and their meanings // türkische Lehnwörter im Bosnischen und ihre Bedeutungen // Boşnakçadaki Türkçe alıntılar ve anlamları', 'how to learn Turkish // wie man Türkisch lernt // Türkçe nasıl öğrenilir', 'Ottoman architecture // osmanische Architektur // Osmanlı mimarisi'], 0),
        q('specific_information', 'What does merak mean in Bosnian? // Was bedeutet merak im Bosnischen? // Boşnakçada merak ne demek?', ['pleasure, passion // Genuss, Leidenschaft // zevk, tutku', 'curiosity // Neugier // meraklılık', 'worry // Sorge // endişe'], 0),
        q('true_false', 'All Turcisms come originally from Turkish. // Alle Turzismen sind ursprünglich türkisch. // Bütün turcizmler aslen Türkçedir.', TF, 1),
      ],
      [['vladavina', 'rule (government) // die Herrschaft // yönetim|egemenlik'], ['primjećivati', 'to notice // bemerken // fark etmek'], ['strast', 'passion // die Leidenschaft // tutku'], ['znatiželja', 'curiosity // die Neugier // merak|meraklılık'], ['lažni prijatelji', 'false friends // falsche Freunde // yalancı eşler']]),
    x: [
      M('word_matching', [['pendžer', 'prozor'], ['avlija', 'dvorište'], ['ćuprija', 'most'], ['sokak', 'uska ulica']], { i: 'Match the Turcism with its neutral Bosnian synonym. // Ordne Turzismus und neutrales Synonym zu. // Turcizmi nötr eş anlamlısıyla eşleştirin.' }),
      C('vocabulary_in_context', 'Moj djed ima veliki ___ za ribolov – svake subote je na rijeci. // … // …', ['merak', 'sokak', 'jok'], 0),
    ],
  },
  5: {
    i: 'Germanisms: German words from Austro-Hungarian times and the diaspora. // Germanismen: deutsche Wörter aus der k.u.k.-Zeit und der Diaspora. // Almanca alıntılar: Avusturya-Macaristan döneminden ve diasporadan kelimeler.',
    v: [
      n('germanizam', 'm', 'germanizmi', 'German loanword // der Germanismus // Almanca alıntı'),
      n('šraf', 'm', 'šrafovi', 'screw (colloquial) // die Schraube // vida (konuşma dili)', { reg: 'colloquial', n: 'Neutral: vijak. // Neutral: vijak. // Nötr: vijak.' }),
      n('fajrunt', 'm', null, 'knocking-off time|end of the working day (colloquial) // der Feierabend // mesai bitişi (konuşma dili)', { reg: 'colloquial' }),
      n('šlager', 'm', 'šlageri', 'hit song // der Schlager|Hit // hit şarkı'),
      n('špajz', 'm', 'špajzovi', 'pantry (colloquial) // die Speisekammer // kiler (konuşma dili)', { reg: 'colloquial' }),
      n('razgovorni jezik', 'm', null, 'colloquial language // die Umgangssprache // konuşma dili'),
    ],
    rd: rd('From Schraube to šraf // Von der Schraube zum šraf // Schraube’den šraf’a', 'culture',
      'Austro-Ugarska je upravljala Bosnom i Hercegovinom od 1878. do 1918. godine. Iako je taj period bio mnogo kraći od osmanskog, i on je ostavio trag u jeziku – posebno u riječima vezanim za tehniku, kuhinju i svakodnevni život.\n\nMnogi majstori i danas kažu šraf (od njemačkog Schraube) i šrafciger, a u kuhinji imamo šporet, špajz i šoljicu za šlag. Kad radni dan završi, neki kažu da je fajrunt (od Feierabend). Auto ima auspuh i kuplung, a kad je guma prazna, treba joj „luft“.\n\nMnoge od ovih riječi pripadaju razgovornom jeziku. U standardnom, posebno pisanom jeziku, češće se koriste domaće riječi: vijak umjesto šraf, ostava umjesto špajz, kraj radnog vremena umjesto fajrunt.\n\nNovi germanizmi stižu i danas – iz dijaspore. Ljudi koji žive u Njemačkoj, Austriji ili Švicarskoj ponekad u bosanski ubacuju riječi kao što su „termin“, „urlaub“ ili „baustelle“. Rođaci u Bosni ih tada zadirkuju – ali, iskreno, često ih i razumiju.',
      'Austria-Hungary governed Bosnia and Herzegovina from 1878 to 1918. Although this period was much shorter than the Ottoman one, it too left its mark on the language – especially in words connected with technology, the kitchen and everyday life.\n\nMany craftsmen still say šraf (from German Schraube) and šrafciger (screwdriver), and in the kitchen we have a šporet (stove), a špajz (pantry) and a little cup for šlag (whipped cream). When the working day ends, some say it’s fajrunt (from Feierabend). A car has an auspuh (exhaust) and a kuplung (clutch), and when a tyre is flat, it needs “luft” (air).\n\nMany of these words belong to colloquial language. In the standard, especially written, language native words are used more often: vijak instead of šraf, ostava instead of špajz, kraj radnog vremena instead of fajrunt.\n\nNew Germanisms are still arriving today – from the diaspora. People living in Germany, Austria or Switzerland sometimes slip words like “termin”, “urlaub” or “baustelle” into Bosnian. Their relatives in Bosnia tease them – but, honestly, they often understand them too. // Österreich-Ungarn verwaltete Bosnien und Herzegowina von 1878 bis 1918. Obwohl diese Zeit viel kürzer war als die osmanische, hinterließ auch sie Spuren in der Sprache – besonders in Wörtern aus Technik, Küche und Alltag.\n\nViele Handwerker sagen bis heute šraf (von Schraube) und šrafciger, und in der Küche haben wir šporet, špajz und eine Tasse für šlag. Wenn der Arbeitstag endet, sagen manche, es sei fajrunt (von Feierabend). Das Auto hat einen auspuh und einen kuplung, und wenn ein Reifen platt ist, braucht er „luft“.\n\nViele dieser Wörter gehören zur Umgangssprache. In der Standard-, besonders der Schriftsprache werden eher einheimische Wörter verwendet: vijak statt šraf, ostava statt špajz, kraj radnog vremena statt fajrunt.\n\nNeue Germanismen kommen bis heute – aus der Diaspora. Menschen, die in Deutschland, Österreich oder der Schweiz leben, streuen manchmal Wörter wie „termin“, „urlaub“ oder „baustelle“ ins Bosnische ein. Die Verwandten in Bosnien necken sie dann – verstehen sie aber ehrlich gesagt oft auch. // Avusturya-Macaristan Bosna-Hersek’i 1878’den 1918’e kadar yönetti. Bu dönem Osmanlı döneminden çok daha kısa olsa da o da dilde iz bıraktı – özellikle teknik, mutfak ve gündelik hayatla ilgili kelimelerde.\n\nBirçok usta bugün hâlâ šraf (Almanca Schraube’den) ve šrafciger (tornavida) der; mutfakta šporet (ocak), špajz (kiler) ve šlag (krem şanti) için bir fincan var. İş günü bitince bazıları fajrunt (Feierabend’den) olduğunu söyler. Arabanın auspuh’u (egzoz) ve kuplung’u (debriyaj) var, lastik inince de “luft” (hava) gerekir.\n\nBu kelimelerin çoğu konuşma diline aittir. Standart, özellikle yazı dilinde daha çok yerli kelimeler kullanılır: šraf yerine vijak, špajz yerine ostava, fajrunt yerine kraj radnog vremena.\n\nYeni Almanca alıntılar bugün de geliyor – diasporadan. Almanya, Avusturya ya da İsviçre’de yaşayanlar bazen Boşnakçaya “termin”, “urlaub” ya da “baustelle” gibi kelimeler katıyor. Bosna’daki akrabaları onlara takılıyor – ama açıkçası çoğu zaman anlıyorlar da.',
      [
        q('specific_information', 'When did Austria-Hungary govern BiH? // Wann verwaltete Österreich-Ungarn BiH? // Avusturya-Macaristan BiH’i ne zaman yönetti?', ['1878–1918 // 1878–1918 // 1878–1918', '1463–1878 // 1463–1878 // 1463–1878', '1918–1941 // 1918–1941 // 1918–1941'], 0),
        q('mc_comprehension', 'What is said about Germanisms in standard written language? // Was wird über Germanismen in der Schriftsprache gesagt? // Yazı dilindeki Almanca alıntılar hakkında ne deniyor?', ['Native words are usually preferred. // Einheimische Wörter werden meist bevorzugt. // Genellikle yerli kelimeler tercih edilir.', 'They are compulsory. // Sie sind Pflicht. // Zorunludur.', 'They are forbidden. // Sie sind verboten. // Yasaktır.'], 0),
        q('true_false', 'New Germanisms still come into Bosnian from the diaspora. // Neue Germanismen kommen noch heute aus der Diaspora. // Yeni Almanca alıntılar bugün de diasporadan geliyor.', TF, 0),
      ],
      [['upravljati', 'to govern|to manage // verwalten // yönetmek'], ['majstor', 'craftsman|handyman // der Handwerker // usta'], ['razgovorni jezik', 'colloquial language // die Umgangssprache // konuşma dili'], ['ubacivati', 'to slip in|to insert // einstreuen // araya katmak']]),
    x: [
      M('word_matching', [['šraf', 'vijak'], ['špajz', 'ostava'], ['fajrunt', 'kraj radnog vremena'], ['šlager', 'popularna pjesma']], { i: 'Match the Germanism and the neutral word. // Ordne Germanismus und neutrales Wort zu. // Almanca alıntıyı nötr kelimeyle eşleştirin.' }),
      C('scenario_decision', 'You write a formal email to a company. Which word fits best? // Du schreibst eine formelle Mail. Welches Wort passt? // Resmî bir e-posta yazıyorsunuz. Hangi kelime uygun?', ['vijak', 'šraf', 'šrafić'], 0),
    ],
  },
  6: {
    i: 'Listen to an interview: growing up bilingual (fictional). // Hör ein Interview: zweisprachig aufwachsen (fiktiv). // Bir röportaj dinleyin: iki dilli büyümek (kurgusal).',
    r: 'mijesati',
    v: [
      n('dvojezičnost', 'f', null, 'bilingualism // die Zweisprachigkeit // iki dillilik'),
      v('kod kuće smo pričali', 'phrase', 'at home we spoke // zu Hause sprachen wir // evde … konuşurduk'),
    ],
    s: [
      s('Kod kuće smo pričali bosanski, a u školi njemački.', 'At home we spoke Bosnian and at school German. // Zu Hause sprachen wir Bosnisch und in der Schule Deutsch. // Evde Boşnakça, okulda Almanca konuşurduk.', 'Kod kuće smo pričali'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Where did Amar grow up? // Wo ist Amar aufgewachsen? // Amar nerede büyüdü?', ['in Vienna // in Wien // Viyana’da', 'in Sarajevo // in Sarajevo // Saraybosna’da', 'in Istanbul // in Istanbul // İstanbul’da'], 0, { i: LISTEN, a: '– Amare, gdje si odrastao? – U Beču. Roditelji su došli iz Prijedora prije nego što sam se rodio. Kod kuće smo pričali bosanski, a u školi njemački. – Je li ti bilo teško? – Kao dijete nisam ni primjećivao. Ponekad sam miješao jezike, pa bih rekao „idem na termin“ umjesto „idem kod doktora“. Mama bi me ispravila. – A danas? – Danas sam ponosan. Kad dođem u Bosnu, osjećam se kao kod kuće, a i u Beču sam kod kuće. Imam dva jezika i, mislim, i dva doma. (Intervju je izmišljen.)' }),
      C('listen_select', 'What mistake did Amar make as a child? // Welchen Fehler machte Amar als Kind? // Amar çocukken hangi hatayı yapardı?', ['He mixed German words into Bosnian. // Er mischte deutsche Wörter ins Bosnische. // Boşnakçaya Almanca kelimeler karıştırırdı.', 'He refused to speak Bosnian. // Er weigerte sich, Bosnisch zu sprechen. // Boşnakça konuşmayı reddederdi.', 'He wrote in Cyrillic. // Er schrieb kyrillisch. // Kiril alfabesiyle yazardı.'], 0, { i: LISTEN, a: 'Ponekad sam miješao jezike, pa bih rekao „idem na termin“ umjesto „idem kod doktora“. Mama bi me ispravila.' }),
      C('listen_select', 'How does Amar feel today? // Wie fühlt sich Amar heute? // Amar bugün ne hissediyor?', ['proud; he has two languages and two homes // stolz; zwei Sprachen und zwei Zuhause // gururlu; iki dili ve iki yuvası var', 'confused // verwirrt // kafası karışık', 'sad // traurig // üzgün'], 0, { i: LISTEN, a: 'Danas sam ponosan. Kad dođem u Bosnu, osjećam se kao kod kuće, a i u Beču sam kod kuće. Imam dva jezika i, mislim, i dva doma.' }),
      I('listen_type', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Imam dva jezika i dva doma.', { a: 'Imam dva jezika i dva doma.' }),
    ],
  },
  7: {
    i: 'Word families: pis-ati, pis-mo, pis-ac … // Wortfamilien: pis-ati, pis-mo, pis-ac … // Kelime aileleri: pis-ati, pis-mo, pis-ac …',
    v: [
      n('korijen', 'm', 'korijeni', 'root (of a word, plant) // die Wurzel // kök'),
      n('pisac', 'm', 'pisci', 'writer // der Schriftsteller // yazar'),
      n('porodica riječi', 'f', 'porodice riječi', 'word family // die Wortfamilie // kelime ailesi'),
      v('pisaći', 'adjective', 'writing (adj.), e.g. pisaći sto // Schreib- // yazı (sıfat), ör. pisaći sto', { f: { f: 'pisaća', n: 'pisaće' } }),
    ],
    s: [
      s('Pisac je napisao pismo za pisaćim stolom.', 'The writer wrote a letter at his writing desk. // Der Schriftsteller schrieb einen Brief am Schreibtisch. // Yazar mektubu yazı masasında yazdı.', 'Pisac'),
      s('Iz korijena „uč-“ dobijamo učiti, učenik, učitelj i učionica.', 'From the root “uč-” we get učiti, učenik, učitelj and učionica. // Aus der Wurzel „uč-“ entstehen učiti, učenik, učitelj und učionica. // “uč-” kökünden učiti, učenik, učitelj ve učionica türer.', 'korijena'),
      s('Prijateljstvo, prijateljski i sprijateljiti se pripadaju istoj porodici riječi.', 'Prijateljstvo, prijateljski and sprijateljiti se belong to the same word family. // … gehören zur selben Wortfamilie. // … aynı kelime ailesine aittir.', 'porodici riječi'),
    ],
    g: gn('bs-g-word-formation-intro', 'Suffixes: -telj/-teljica (učitelj), -ac/-nik (pisac, putnik), -ica (učiteljica; kućica), -ost (radost), -stvo (prijateljstvo), -nje (pisanje), -džija (kahvedžija), -luk (komšiluk), -nica (učionica, čitaonica). Prefixes: ne- (nesretan), pre- (prelijep), naj- (najbolji). A word family shares one root: pis-ati, pis-mo, pis-ac, na-pis-ati, pot-pis. // Suffixe: -telj, -ac/-nik, -ica, -ost, -stvo, -nje, -džija, -luk, -nica. Präfixe: ne-, pre-, naj-. Wortfamilie = gleiche Wurzel. // Ekler: -telj, -ac/-nik, -ica, -ost, -stvo, -nje, -džija, -luk, -nica. Önekler: ne-, pre-, naj-. Kelime ailesi = aynı kök.',
      [['Čitaonica je mjesto gdje čitaoci čitaju.', 'A reading room is a place where readers read. // Ein Lesesaal ist ein Ort, wo Leser lesen. // Okuma salonu okuyucuların okuduğu yerdir.']]),
    xa: 'o0 t2',
    x: [
      K('word_categorization', [['root pis- // Wurzel pis- // pis- kökü', ['pismo', 'pisac', 'potpis']], ['root uč- // Wurzel uč- // uč- kökü', ['učenik', 'učionica', 'naučiti']], ['root rad- // Wurzel rad- // rad- kökü', ['radnik', 'radionica', 'zaraditi']]]),
      Z('affix_exercise', 'Mjesto gdje se čita zove se čitao___.', ['nica :: nica,telj,stvo'], 'A place where one reads is called a reading room. // Ein Ort zum Lesen heißt Lesesaal. // Okunan yere okuma salonu denir.'),
      Z('affix_exercise', 'Ona je ___sretna jer je izgubila ključeve.', ['ne :: ne,pre,naj'], 'She is unhappy because she lost her keys. // Sie ist unglücklich, weil sie die Schlüssel verloren hat. // Anahtarlarını kaybettiği için mutsuz.'),
      C('vocabulary_in_context', 'Osoba koja kuha kahvu u kafani je ___. // … // …', ['kahvedžija', 'kahvenica', 'kahvost'], 0),
    ],
  },
  8: {
    i: 'Write about your languages. // Schreib über deine Sprachen. // Dillerinizi yazın.',
    v: [
      v('osjećam se kao', 'phrase', 'I feel like // ich fühle mich wie // … gibi hissediyorum'),
      v('u kojem jeziku', 'phrase', 'in which language // in welcher Sprache // hangi dilde'),
    ],
    s: [
      s('Kad govorim bosanski, osjećam se kao druga osoba.', 'When I speak Bosnian, I feel like a different person. // Wenn ich Bosnisch spreche, fühle ich mich wie ein anderer Mensch. // Boşnakça konuşunca kendimi başka biri gibi hissediyorum.', 'osjećam se kao'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a text (120–160 words) “Moji jezici”: which languages you speak, how and why you learned them, in which language you think, dream or count, what Bosnian words you like most and why. Use at least one word-formation example (e.g. a word family) and one Turcism or Germanism. // Schreib einen Text (120–160 Wörter) „Meine Sprachen“. // “Dillerim” başlıklı bir metin yazın (120–160 kelime).', 120, 160,
        'Moj maternji jezik je turski. Engleski sam učila u školi, a njemački kad sam dvije godine radila u Berlinu. Bosanski učim od prošle godine, jer mi je muž iz Tuzle.\nU početku sam mislila da će bosanski biti jako težak, ali sam se iznenadila koliko riječi već znam: čarapa, jastuk, kašika, pendžer, komšija … Ponekad samo pogodim – i pogodim! Naravno, ima i lažnih prijatelja: kad mi je svekrva rekla da ima merak za kahvu, nisam razumjela da joj se pije kahva.\nRačunam i dalje na turskom, a sanjam ponekad na engleskom. Najdraža bosanska riječ mi je „komšiluk“, jer u jednoj riječi ima toplinu cijele ulice. Volim i porodicu riječi „pis-“: pisati, pismo, pisac. Mislim da je svaki jezik jedan novi prozor u svijet.',
        ck('Which languages, how learned. // Welche Sprachen, wie gelernt. // Hangi diller, nasıl öğrenildi.', 'Favourite words with reasons. // Lieblingswörter mit Gründen. // Gerekçeli sevilen kelimeler.', 'One word family + one loanword. // Eine Wortfamilie + ein Lehnwort. // Bir kelime ailesi + bir alıntı.', 'len'), { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Discuss language and identity. // Über Sprache und Identität diskutieren. // Dil ve kimliği tartışın.',
    r: 'po-mom-misljenju s-jedne-strane-s-druge-strane',
    v: [
      v('sredstvo komunikacije', 'phrase', 'means of communication // das Kommunikationsmittel // iletişim aracı'),
    ],
    s: [
      s('Po mom mišljenju, jezik nije samo sredstvo komunikacije nego i dio identiteta.', 'In my opinion, language is not only a means of communication but also part of identity. // Meiner Meinung nach ist Sprache nicht nur ein Kommunikationsmittel, sondern auch Teil der Identität. // Bence dil sadece bir iletişim aracı değil, aynı zamanda kimliğin bir parçası.', 'Po mom mišljenju'),
    ],
    xa: 'r0',
    x: [
      R('free_conversation', 'Discuss with Emir: should children of the diaspora learn their parents’ language, even if they live abroad forever? // Diskutiere mit Emir: Sollen Kinder der Diaspora die Sprache ihrer Eltern lernen? // Emir’le tartışın: diaspora çocukları anne babalarının dilini öğrenmeli mi?', [
        ['Emir', 'Moja sestrična u Švedskoj ne zna ni riječ bosanskog. Mislim da to nije ni potrebno – živi tamo.', 'My cousin in Sweden doesn’t know a word of Bosnian. I don’t think it’s even necessary – she lives there. // Meine Cousine in Schweden kann kein Wort Bosnisch. Ich finde das auch nicht nötig – sie lebt dort. // İsveç’teki kuzenim tek kelime Boşnakça bilmiyor. Bence gerek de yok – orada yaşıyor.'],
        ['Ti', '…', true],
        ['Emir', 'Možda. Ali zar nije teško djeci učiti dva jezika?', 'Maybe. But isn’t it hard for children to learn two languages? // Vielleicht. Aber ist es nicht schwer für Kinder, zwei Sprachen zu lernen? // Belki. Ama çocukların iki dil öğrenmesi zor değil mi?'],
        ['Ti', '…', true],
        ['Emir', 'Dobro, možda si u pravu – bar djelimično.', 'OK, maybe you’re right – at least partly. // Gut, vielleicht hast du recht – zumindest teilweise. // Tamam, belki haklısın – en azından kısmen.'],
        ['Ti', '…', true],
      ]),
      P('answer_spoken_question', { q: 'Koja ti je najdraža bosanska riječ i zašto?', m: 'Najdraža riječ mi je „merak“, jer nema tačan prevod – to je posebna vrsta užitka.' }),
    ],
  },
  10: {
    i: 'Review: language vocabulary, variants, word formation. // Wiederholung: Sprache, Varianten, Wortbildung. // Tekrar: dil kelimeleri, varyantlar, kelime türetme.',
    r: '*', xm: 6,
    s: [
      s('Iako govorimo različitim varijantama, odlično se razumijemo.', 'Although we speak different varieties, we understand each other perfectly. // Obwohl wir verschiedene Varianten sprechen, verstehen wir uns bestens. // Farklı varyantlar konuşsak da birbirimizi çok iyi anlıyoruz.', 'varijantama'),
    ],
    xa: 'o0 t0',
    x: [
      C('correct_sentence_selection', 'Which sentence is standard Bosnian? // Welcher Satz ist Standardbosnisch? // Hangisi standart Boşnakça?', ['Hiljadu puta sam ti rekla.', 'Tisuću puta sam ti rekla.', 'Hiljadu puta sam ti rekla, tko zna.'], 0),
      Z('affix_exercise', 'Njeno prijatelj___ mi mnogo znači.', ['stvo :: stvo,ost,luk'], 'Her friendship means a lot to me. // Ihre Freundschaft bedeutet mir viel. // Onun arkadaşlığı benim için çok önemli.'),
      C('vocabulary_in_context', 'Riječi kao „avlija“ i „pendžer“ su ___. // … // …', ['turcizmi', 'germanizmi', 'narječja'], 0),
      C('listen_select', 'What surprised Elif in Bosnia? // Was überraschte Elif in Bosnien? // Elif’i Bosna’da ne şaşırttı?', ['She understood many words because of Turkish. // Sie verstand viele Wörter dank Türkisch. // Türkçe sayesinde birçok kelimeyi anladı.', 'Nobody spoke English. // Niemand sprach Englisch. // Kimse İngilizce konuşmuyordu.', 'The food was Turkish. // Das Essen war türkisch. // Yemekler Türk yemeğiydi.'], 0, { i: LISTEN, a: 'Kad sam prvi put došla u Sarajevo, nisam mogla vjerovati: na pijaci su govorili šećer, boja, čarapa, kašika – kao kod nas u Istanbulu! Naravno, ostatak rečenice nisam razumjela, ali bio je to dobar početak.' }),
      I('translate_sentence', 'Translate: “Bosnian is written in the Latin alphabet.” // Übersetze: „Bosnisch wird mit lateinischen Buchstaben geschrieben.“ // Çevirin: “Boşnakça Latin alfabesiyle yazılır.”', 'Bosanski se piše latinicom.|Bosanski jezik se piše latinicom.|Bosanski se piše na latinici.'),
    ],
  },
};
