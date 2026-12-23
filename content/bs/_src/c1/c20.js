// C1 c20 Prevođenje – Translation and mediation: false friends, calques, register. People are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Translation vocabulary: source and target language, equivalent, literal, consecutive/simultaneous interpreting. // Übersetzungswortschatz. // Çeviri kelimeleri.',
    r: 'prevesti-b1 doslovno-znacenje',
    v: [
      n('prijevod', 'm', 'prijevodi', 'translation // die Übersetzung // çeviri', { n: 'Also prevod (ekavian-influenced usage). // Auch prevod. // prevod da denir.' }),
      n('prevodilac', 'm', 'prevodioci', 'translator // der Übersetzer // çevirmen', { n: 'Gen. prevodioca; f. prevoditeljica. // Gen. prevodioca. // -in hâli prevodioca.' }),
      n('tumač', 'm', 'tumači', 'interpreter // der Dolmetscher // tercüman|sözlü çevirmen', { n: 'sudski tumač = court interpreter / sworn translator. // sudski tumač = vereidigter Übersetzer. // sudski tumač = yeminli tercüman.' }),
      n('polazni jezik', 'm', null, 'source language // die Ausgangssprache // kaynak dil'),
      n('ciljni jezik', 'm', null, 'target language // die Zielsprache // erek dil'),
      n('ekvivalent', 'm', 'ekvivalenti', 'equivalent // das Äquivalent // karşılık'),
      v('doslovan', 'adjective', 'literal // wörtlich // kelimesi kelimesine', { f: { f: 'doslovna', n: 'doslovno' } }),
      v('konsekutivno prevođenje', 'phrase', 'consecutive interpreting // das Konsekutivdolmetschen // ardıl çeviri'),
      v('simultano prevođenje', 'phrase', 'simultaneous interpreting // das Simultandolmetschen // simultane çeviri'),
      v('neprevodiv', 'adjective', 'untranslatable // unübersetzbar // çevrilemez', { f: { f: 'neprevodiva', n: 'neprevodivo' } }),
    ],
    s: [
      s('Doslovan prijevod idioma u ciljnom jeziku često zvuči smiješno.', 'A literal translation of an idiom often sounds funny in the target language. // Eine wörtliche Übersetzung einer Redewendung klingt oft komisch. // Bir deyimin kelimesi kelimesine çevirisi erek dilde çoğu zaman komik durur.', 'Doslovan prijevod'),
      s('Za riječ „merak“ teško je naći pravi ekvivalent u njemačkom.', 'It is hard to find a real equivalent for the word “merak” in German. // Für „merak“ ist ein Äquivalent im Deutschen schwer zu finden. // “merak” kelimesi için Almancada gerçek bir karşılık bulmak zor.', 'ekvivalent'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['polazni jezik', 'jezik s kojeg se prevodi'], ['ciljni jezik', 'jezik na koji se prevodi'], ['simultano prevođenje', 'prevođenje istovremeno s govorom'], ['konsekutivno prevođenje', 'prevođenje nakon dijela govora']], { i: I3.def }),
      C('vocabulary_in_context', 'Na sudu je za stranog svjedoka angažovan sudski ___.', ['tumač', 'ekvivalent', 'prijevod'], 0),
      K('word_categorization', [['written // schriftlich // yazılı', ['prijevod', 'prevodilac', 'lektura']], ['oral // mündlich // sözlü', ['tumač', 'simultano prevođenje', 'konsekutivno prevođenje']]]),
      C('antonym_selection', 'doslovan prijevod ↔ ?', ['slobodan prijevod', 'simultani prijevod', 'sudski prijevod'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'False friends: simpatičan, eventualno, aktuelan, gimnazija … // Falsche Freunde. // Yanıltıcı benzerler.',
    r: 'aktuelan',
    v: [
      v('lažni prijatelj', 'phrase', 'false friend (linguistics) // der falsche Freund // yanıltıcı benzer sözcük'),
      v('eventualno', 'adverb', 'possibly|if need be (not “eventually”) // eventuell|gegebenenfalls // belki|gerekirse'),
    ],
    s: [
      s('Eventualno možemo sastanak pomjeriti na petak, ako vam to više odgovara.', 'We could possibly move the meeting to Friday, if that suits you better. // Eventuell können wir das Treffen auf Freitag verschieben. // Size daha uygunsa toplantıyı belki cumaya alabiliriz.', 'Eventualno'),
      s('Tema je i danas vrlo aktuelna.', 'The topic is still very topical today. // Das Thema ist heute noch sehr aktuell. // Konu bugün de çok güncel.', 'aktuelna'),
    ],
    g: gn('bs-g-false-friends', 'False friends (lažni prijatelji) resemble words in other languages but differ in meaning: simpatičan = likeable (not sympathetic = saosjećajan), eventualno = possibly (not eventually = na kraju), aktuelan = current (not actual = stvaran), gimnazija = academic secondary school (not gym = teretana), ordinacija = doctor’s surgery. For German speakers: aktuelan and eventualno match German, but Rat (advice) vs. rat (war). For Turkish speakers: many shared Ottoman-era words shifted meaning (merak = passion/delight, not only curiosity; ćejf = mood, whim). Always check the target-language context. // Falsche Freunde: simpatičan = sympathisch, eventualno = eventuell, aktuelan = aktuell, gimnazija = Gymnasium; Rat ≠ rat (Krieg). Türkische Lehnwörter mit Bedeutungswandel (merak). // Yanıltıcı benzerler: simpatičan = sevimli, eventualno = belki, aktuelan = güncel, gimnazija = lise; Osmanlıca kökenli ortak sözcüklerde anlam kayması: merak = tutku, keyif (yalnızca merak değil), ćejf = keyif, istek.',
      [['On je jako simpatičan, svi ga vole. (= likeable)', 'He is very likeable, everyone loves him. // Er ist sehr sympathisch. // Çok sevimli, herkes onu seviyor.']]),
    xa: 'o1 t0',
    x: [
      C('vocabulary_in_context', '“She was very sympathetic when I told her.” = Bila je vrlo ___ kad sam joj rekao.', ['saosjećajna', 'simpatična', 'aktuelna'], 0),
      M('word_matching', [['eventually', 'na kraju'], ['actual', 'stvaran'], ['gym', 'teretana'], ['sympathetic', 'saosjećajan']], { i: 'Match the English word with its Bosnian equivalent. // Ordne zu. // Eşleştirin.' }),
      C('correct_sentence_selection', 'Which uses “merak” in the typical Bosnian sense? // Welcher Satz nutzt „merak“ typisch bosnisch? // Hangisi “merak”ı tipik Boşnakça anlamda kullanıyor?', ['Pije kahvu na miru, s merakom.', 'Imam merak šta je u kutiji, pa ću otvoriti.', 'Merak je kad nešto ne znaš.'], 0),
      I('translate_sentence', 'Translate: “Eventually, they agreed.” // Übersetze. // Çevirin.', 'Na kraju su se složili.|Na kraju su pristali.|Konačno su se složili.'),
    ],
  },
  3: {
    i: 'Read a translator’s essay on translating idioms. // Lies einen Essay über das Übersetzen von Redewendungen. // Deyim çevirisi üzerine bir deneme okuyun.',
    v: [
      v('funkcionalni ekvivalent', 'phrase', 'functional equivalent // das funktionale Äquivalent // işlevsel karşılık'),
      n('gubitak u prijevodu', 'm', null, 'loss in translation // der Übersetzungsverlust // çeviride kayıp'),
    ],
    rd: rd2('Kako prevesti mačka u vreći?', 'essay',
      'Ovo je izmišljen esej izmišljene prevoditeljice, napisan kao primjer.\n\nKada sam počela prevoditi, mislila sam da je najteži dio stručna terminologija. Brzo sam shvatila da su pravi izazov frazemi – izrazi koje izvorni govornici koriste bez razmišljanja, a koji u prijevodu lako postanu besmisleni.\n\nUzmimo izraz „kupiti mačka u vreći“. Na sreću, u njemačkom postoji gotovo isti izraz („die Katze im Sack kaufen“), a u engleskom sličan, ali s drugom životinjom: „to buy a pig in a poke“. Tu je posao jednostavan: tražimo funkcionalni ekvivalent, a ne doslovan prijevod.\n\nTeže je kada ekvivalenta nema. Kako prevesti „ni luk jeo ni luk mirisao“? Doslovno bi njemački ili turski čitalac dobio sliku čovjeka koji nije jeo luk – i ništa više. Tada prevodilac bira: ili objašnjava značenje neutralnim jezikom („pravio se da nema nikakve veze s tim“), ili traži izraz sa sličnom funkcijom u ciljnom jeziku, ili, u književnom tekstu, ostavlja sliku i dodaje kontekst koji je čini razumljivom.\n\nSvaki izbor nosi gubitak. Ako objasnim, izgubim boju. Ako zadržim sliku, rizikujem nerazumijevanje. Ipak, mislim da je dobar prijevod onaj koji kod čitaoca izaziva sličan efekat kao original – a ne onaj koji je najvjerniji riječima.',
      [['frazem', 'idiom // das Phrasem|die Redewendung // deyim'], ['izvorni govornik', 'native speaker // der Muttersprachler // anadili konuşuru'], ['vjeran', 'faithful // treu // sadık'], ['izazvati efekat', 'to produce an effect // eine Wirkung erzeugen // etki yaratmak'], ['boja', 'colour (here: vividness) // die Farbe (Lebendigkeit) // renk (canlılık)']],
      [
        qi('Koja je glavna teza eseja?', ['dobar prijevod izaziva sličan efekat kao original, a ne prati riječi', 'idiome nikad ne treba prevoditi', 'terminologija je najteži dio'], 0),
        qs('Koji izraz ima gotovo isti ekvivalent u njemačkom?', ['kupiti mačka u vreći', 'ni luk jeo ni luk mirisao', 'prodavati maglu'], 0),
        qm('Koje tri mogućnosti navodi autorica kad ekvivalenta nema?', ['objasniti, naći sličnu funkciju, zadržati sliku uz kontekst', 'izostaviti, skratiti, prepisati', 'pitati autora, pitati čitaoca, pitati urednika'], 0),
        qt('Prema autorici, postoji prijevod bez ikakvog gubitka.', 1),
        qv('„Izgubim boju“ u tekstu znači da prijevod postaje …', ['manje živ i slikovit', 'crno-bijel', 'netačan'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'izazov frazema'], ['2. pasus', 'kada ekvivalent postoji'], ['3. pasus', 'kada ekvivalenta nema'], ['4. pasus', 'gubitak i kriterij dobrog prijevoda']], { i: I3.head }),
      C('long_reading', 'What criterion does the author propose for a good translation? // Welches Kriterium? // Yazar iyi çeviri için hangi ölçütü öneriyor?', ['a similar effect on the reader // eine ähnliche Wirkung // okurda benzer etki', 'maximum literalness // maximale Wörtlichkeit // azami harfiyen bağlılık', 'shortness // Kürze // kısalık'], 0),
    ],
  },
  4: {
    i: 'Listen to an invented interpreter talking about her work. // Hör eine erfundene Dolmetscherin. // Uydurma bir tercümanı dinleyin.',
    r: 'kabina',
    v: [
      v('prevoditi u paru', 'phrase', 'to interpret in a team of two // im Team dolmetschen // ikili ekipte çeviri yapmak'),
    ],
    s: [
      s('U kabini se prevodi u paru, a tumači se mijenjaju svakih pola sata.', 'In the booth people interpret in pairs, and the interpreters switch every half hour. // In der Kabine dolmetscht man zu zweit … // Kabinde ikili çalışılır ve tercümanlar her yarım saatte bir değişir.', 'U kabini'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Why do interpreters switch every half hour? // Warum wechseln sie? // Tercümanlar neden değişiyor?', ['concentration drops after about thirty minutes // die Konzentration lässt nach // yaklaşık otuz dakika sonra dikkat düşer', 'the law requires a break for coffee // Kaffeepause // kahve molası yasası', 'speakers change // Redner wechseln // konuşmacılar değişir'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor. – Radim kao konferencijska tumačica za bosanski, njemački i engleski. U kabini uvijek prevodimo u paru i mijenjamo se svakih pola sata, jer nakon tridesetak minuta koncentracija opada i greške postaju češće. Najteže mi nisu stručni termini – njih pripremim unaprijed – nego vicevi i igre riječi. Ako govornik ispriča vic, a ja nemam vremena da ga prilagodim, ponekad kažem: „Govornik je ispričao vic koji se ne može prevesti; molim vas, nasmijte se.“ I publika se nasmije. – A šta je najljepše u vašem poslu? – Kad niko ne primijeti da postojim. To znači da je komunikacija uspjela.' }),
      C('speaker_intention', 'What does she mean by “Kad niko ne primijeti da postojim”? // Was meint sie? // Ne demek istiyor?', ['good interpreting is invisible // gutes Dolmetschen ist unsichtbar // iyi tercüme görünmezdir', 'she feels lonely // sie fühlt sich einsam // yalnız hissediyor', 'nobody pays her // niemand bezahlt sie // kimse ödeme yapmıyor'], 0, { a: 'Kad niko ne primijeti da postojim. To znači da je komunikacija uspjela.' }),
      Z('listen_complete', 'Najteže mi nisu stručni termini, nego vicevi i ___ riječi.', ['igre :: igre,greške,vrste'], 'The hardest thing for me is not technical terms but jokes and wordplay. // Am schwersten sind Witze und Wortspiele. // Benim için en zoru terimler değil, fıkralar ve kelime oyunları.', { i: LISTEN, a: 'Najteže mi nisu stručni termini, nego vicevi i igre riječi.' }),
      C('specific_information', 'Which languages does she work with? // Welche Sprachen? // Hangi dillerle çalışıyor?', ['Bosnian, German and English // Bosnisch, Deutsch, Englisch // Boşnakça, Almanca ve İngilizce', 'Bosnian and Turkish // Bosnisch und Türkisch // Boşnakça ve Türkçe', 'only English // nur Englisch // yalnızca İngilizce'], 0, { i: LISTEN, a: 'Radim kao konferencijska tumačica za bosanski, njemački i engleski.' }),
    ],
  },
  5: {
    i: 'Calques from German, English and Turkish: na kraju dana, uzeti mjesto, napraviti smisla … // Lehnübersetzungen. // Öykünmeler.',
    r: 'germanizam turcizam',
    v: [
      n('kalk', 'm', 'kalkovi', 'calque (loan translation) // die Lehnübersetzung // öykünme|kalk'),
    ],
    s: [
      s('Izraz „na kraju dana“ je kalk iz engleskog; bolje je reći „u konačnici“.', 'The expression “na kraju dana” is a calque from English; it is better to say “u konačnici”. // „na kraju dana“ ist eine Lehnübersetzung … // “na kraju dana” İngilizceden bir öykünmedir; “u konačnici” demek daha iyidir.', 'kalk'),
      s('Riječi „šraf“ i „šlag“ su germanizmi, a „čaršija“ i „komšija“ turcizmi.', '“Šraf” and “šlag” are Germanisms, and “čaršija” and “komšija” are Turkisms. // „šraf“ und „šlag“ sind Germanismen … // “šraf” ve “šlag” Almanca kökenli, “čaršija” ve “komšija” Türkçe kökenlidir.', 'germanizmi'),
    ],
    g: gn('bs-g-false-friends', 'Calques copy foreign structures word for word. Recent English calques: napraviti smisla (← make sense) → imati smisla; uzeti mjesto (← take place) → održati se; na kraju dana (← at the end of the day) → u konačnici; biti u mogućnosti (← be in a position) → moći. German-influenced: imati za cilj (← zum Ziel haben) is accepted; dati do znanja (← zu verstehen geben) is established. Turkish/Ottoman loans are usually whole words (turcizmi: komšija, čaršija, avlija, merak), often stylistically marked (warm, traditional, colloquial). Older calques and loans can be fully standard; editors mostly correct newer, unnecessary ones. // Lehnübersetzungen: napraviti smisla → imati smisla; uzeti mjesto → održati se; na kraju dana → u konačnici. Ältere Germanismen (dati do znanja) etabliert. Turzismen meist ganze Wörter, stilistisch markiert. // Öykünmeler: napraviti smisla → imati smisla; uzeti mjesto → održati se; na kraju dana → u konačnici. Eski Almanca etkili yapılar yerleşik (dati do znanja). Türkçe kökenli sözcükler (komšija, čaršija, merak) genellikle bütün sözcük olarak alınmıştır ve üslupça işaretlidir.',
      [['Konferencija će se održati u junu. (not: uzet će mjesto)', 'The conference will take place in June. // Die Konferenz findet im Juni statt. // Konferans haziranda yapılacak.']]),
    xa: 'o0 t1',
    x: [
      I('grammar_correction', 'Replace the calque: “To ne pravi nikakvog smisla.” // Ersetze die Lehnübersetzung. // Öykünmeyi düzeltin.', 'To nema nikakvog smisla.|To nema smisla.'),
      K('word_categorization', [['Turkisms // Turzismen // Türkçe kökenli', ['komšija', 'čaršija', 'avlija']], ['Germanisms // Germanismen // Almanca kökenli', ['šraf', 'šlag', 'šnicla']], ['English calques // englische Lehnübersetzungen // İngilizce öykünme', ['na kraju dana', 'uzeti mjesto', 'napraviti smisla']]]),
      C('correct_sentence_selection', 'Which sentence is stylistically best for a formal report? // Was ist stilistisch am besten? // Resmî rapor için en uygun cümle?', ['U konačnici, odluka je na upravi.', 'Na kraju dana, odluka je na upravi.', 'Na kraju dana, uprava pravi smisla.'], 0),
      Z('fill_blank', 'Sastanak će se ___ u srijedu.', ['održati :: održati,uzeti mjesto,napraviti'], 'The meeting will take place on Wednesday. // Das Treffen findet am Mittwoch statt. // Toplantı çarşamba günü yapılacak.'),
    ],
  },
  6: {
    i: 'Linguistic mediation at the doctor’s: helping a relative and a doctor understand each other (invented). // Sprachmittlung beim Arzt (erfunden). // Doktorda dil aracılığı (uydurma).',
    v: [
      n('jezička medijacija', 'f', null, 'linguistic mediation // die Sprachmittlung // dil aracılığı'),
      v('prenijeti smisao', 'phrase', 'to convey the meaning // den Sinn wiedergeben // anlamı aktarmak'),
    ],
    d: dl('Kod ljekara // Beim Arzt // Doktorda', 'Kenan mediates between a German doctor and his grandmother, who speaks only Bosnian. The doctor’s lines are given in Bosnian (as Kenan hears them). // Kenan vermittelt zwischen Ärztin und Großmutter. // Kenan Alman doktor ile babaannesi arasında aracılık yapıyor.', [
      ['Ljekarka', '(Kenanu) Molim vas, pitajte baku da li uzima lijekove za razrjeđivanje krvi.', '(to Kenan) Please ask your grandmother whether she takes blood thinners. // Fragen Sie bitte, ob sie Blutverdünner nimmt. // Lütfen babaannenize kan sulandırıcı ilaç kullanıp kullanmadığını sorun.'],
      ['Kenan', 'Nena, pije li ti ona tableta što ti je doktor dao za krv, da ti krv ne bude gusta?', 'Granny, are you taking that pill the doctor gave you for your blood, so it doesn’t get thick? // Oma, nimmst du die Tablette fürs Blut? // Nine, doktorun kan için verdiği, kan koyulaşmasın diye o hapı içiyor musun?'],
      ['Nena', 'Pijem, sine, onu malu bijelu, svako jutro. Samo je jučer nisam popila, zaboravila sam.', 'I take it, son, the little white one, every morning. Only yesterday I didn’t, I forgot. // Ja, die kleine weiße, jeden Morgen. Gestern vergessen. // İçiyorum oğlum, o küçük beyazı, her sabah. Sadece dün içmedim, unuttum.'],
      ['Kenan', '(ljekarki) Da, uzima ih svako jutro, ali jučer je zaboravila. Ne znam tačan naziv lijeka – mogu vam poslati fotografiju kutije.', '(to the doctor) Yes, she takes them every morning, but yesterday she forgot. I don’t know the exact name – I can send you a photo of the box. // Ja, jeden Morgen, gestern vergessen. Ich kann ein Foto der Schachtel schicken. // Evet, her sabah alıyor ama dün unutmuş. Tam adını bilmiyorum – kutunun fotoğrafını gönderebilirim.'],
      ['Ljekarka', 'Odlično, to bi pomoglo. Recite joj da ne uzima dvije odjednom ako jednu zaboravi.', 'Great, that would help. Tell her not to take two at once if she forgets one. // Sagen Sie ihr, sie soll nie zwei auf einmal nehmen. // Harika, yardımcı olur. Birini unutursa ikisini birden almamasını söyleyin.'],
      ['Kenan', 'Nena, doktorica kaže: ako jednu zaboraviš, nemoj sutra piti dvije. Samo jednu, kao i obično. Važi?', 'Granny, the doctor says: if you forget one, don’t take two the next day. Just one, as usual. OK? // Oma, wenn du eine vergisst, nimm nicht zwei. // Nine, doktor diyor ki: birini unutursan ertesi gün iki tane içme. Her zamanki gibi bir tane. Tamam mı?'],
    ]),
    x: [
      C('dialogue_comprehension', 'How does Kenan adapt the doctor’s question for his grandmother? // Wie passt Kenan die Frage an? // Kenan soruyu babaannesine nasıl uyarlıyor?', ['he replaces the medical term with an everyday description // er ersetzt den Fachbegriff // tıbbi terimi gündelik bir açıklamayla değiştiriyor', 'he translates word for word // wörtlich // kelimesi kelimesine çeviriyor', 'he doesn’t ask her // er fragt nicht // sormuyor'], 0),
      C('speaker_intention', 'Why does Kenan offer to send a photo of the box? // Warum bietet Kenan ein Foto an? // Kenan neden kutunun fotoğrafını teklif ediyor?', ['he admits a gap in information and offers a reliable source // er gibt eine Lücke zu und bietet eine Quelle // bilgi eksikliğini kabul edip güvenilir bir kaynak sunuyor', 'to show off his phone // um anzugeben // telefonunu göstermek için', 'he doesn’t trust the doctor // er misstraut der Ärztin // doktora güvenmiyor'], 0),
      R('roleplay', 'Mediate: a pharmacist explains instructions in formal language; pass them on simply to an elderly relative and report back. // Vermittle zwischen Apotheker und Verwandtem. // Eczacı ile yaşlı akraba arasında aracılık yapın.', [
        ['Farmaceut', 'Lijek se primjenjuje dva puta dnevno nakon obroka, uz obavezno izbjegavanje alkohola.', 'The medicine is taken twice a day after meals, and alcohol must be avoided. // Zweimal täglich nach dem Essen, kein Alkohol. // İlaç günde iki kez yemekten sonra alınır; alkolden mutlaka kaçınılmalı.'],
        ['Ti', '…', { o: ['Dedo, ovo piješ dva puta na dan, poslije jela. I nikako uz alkohol, ni rakiju.', 'Dedo, primjenjuje se uz obavezno izbjegavanje alkohola.', 'Dedo, ne znam.'], c: 0 }],
        ['Dedo', 'A mogu li ujutro prije kahve?', 'And can I take it in the morning before coffee? // Und morgens vor dem Kaffee? // Sabah kahveden önce alabilir miyim?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: translators and translation institutions in Sarajevo. // Kultur: Übersetzer und Übersetzungsinstitutionen. // Kültür: çevirmenler ve çeviri kurumları.',
    v: [
      n('orijentalistika', 'f', null, 'Oriental studies // die Orientalistik // şarkiyat'),
      n('rukopis', 'm', 'rukopisi', 'manuscript // die Handschrift // el yazması', { id: 'rukopis-c1' }),
    ],
    c: 'Translation has long been central to cultural life in Bosnia and Herzegovina, where Ottoman Turkish, Arabic and Persian texts coexisted with Latin, Italian, German and the South Slavic tradition. The Oriental Institute in Sarajevo (founded in 1950) studied and translated manuscripts in Oriental languages; in May 1992 its building was shelled and most of its manuscript collection burned. Bosnian scholars such as Besim Korkut, whose translation of the Qur’an into Bosnian was published in 1977, are often mentioned as important figures of the translation tradition. The works of Ivo Andrić and Meša Selimović have been translated into many languages, and today translators from Bosnian work for publishers, courts (sudski tumači), international organisations and the media. (Dates and details to be checked by a reviewer.) // Übersetzung war in BiH lange zentral: osmanisch-türkische, arabische und persische Texte existierten neben lateinischen, italienischen, deutschen und südslawischen. Das Orientalische Institut in Sarajevo (gegr. 1950) erforschte und übersetzte Handschriften; im Mai 1992 wurde sein Gebäude beschossen und der Großteil der Handschriftensammlung verbrannte. Besim Korkut, dessen bosnische Koranübersetzung 1977 erschien, gilt als wichtige Figur. Werke von Andrić und Selimović wurden in viele Sprachen übersetzt; heute arbeiten Übersetzer für Verlage, Gerichte, internationale Organisationen und Medien. (Zu prüfen.) // Bosna-Hersek’te çeviri uzun zamandır kültürel hayatın merkezindedir: Osmanlı Türkçesi, Arapça ve Farsça metinler Latince, İtalyanca, Almanca ve Güney Slav geleneğiyle bir arada var oldu. Saraybosna Şarkiyat Enstitüsü (1950’de kuruldu) Doğu dillerindeki el yazmalarını inceleyip çevirdi; Mayıs 1992’de binası bombalandı ve el yazması koleksiyonunun büyük kısmı yandı. Kur’an’ın Boşnakça çevirisi 1977’de yayımlanan Besim Korkut çeviri geleneğinin önemli isimlerinden sayılır. Andrić ve Selimović’in eserleri birçok dile çevrildi; bugün çevirmenler yayınevleri, mahkemeler, uluslararası kuruluşlar ve medya için çalışıyor. (Kontrol edilmelidir.)',
    s: [
      s('Većina rukopisa Orijentalnog instituta izgorjela je 1992. godine.', 'Most of the Oriental Institute’s manuscripts burned in 1992. // Die meisten Handschriften des Orientalischen Instituts verbrannten 1992. // Şarkiyat Enstitüsü’nün el yazmalarının çoğu 1992’de yandı.', 'rukopisa'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'What happened to the Oriental Institute in May 1992? // Was geschah im Mai 1992? // Mayıs 1992’de ne oldu?', ['its building was shelled and most manuscripts burned // beschossen, Handschriften verbrannt // binası bombalandı, el yazmaları yandı', 'it moved to Istanbul // nach Istanbul verlegt // İstanbul’a taşındı', 'it was founded // gegründet // kuruldu'], 0),
      C('true_false', 'According to the note, Besim Korkut translated the Qur’an into Bosnian. // Korkut übersetzte den Koran. // Korkut Kur’an’ı Boşnakçaya çevirdi.', ['true // richtig // doğru', 'false // falsch // yanlış'], 0),
      W('open_question', 'Which book from your language would you like to see translated into Bosnian, and what would be difficult? (70–100 words) // Welches Buch würdest du übersetzen lassen? // Hangi kitabın Boşnakçaya çevrilmesini isterdiniz?', 70, 100, 'Volio bih da se na bosanski prevede jedan savremeni turski roman o životu u Istanbulu. Mislim da bi prevodiocu bilo najteže prenijeti humor i igre riječi, jer se često zasnivaju na dvostrukim značenjima. Zanimljivo je da bi neke riječi, poput „komšija“ ili „merak“, mogle ostati iste – ali bi u bosanskom imale malo drugačiju nijansu. Upravo zato bi takav prijevod tražio prevodioca koji dobro poznaje obje kulture.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Translate a short text and write a translator’s commentary on your choices. // Übersetze und kommentiere. // Çevirin ve tercihlerinizi yorumlayın.',
    v: [
      v('prevodilačka bilješka', 'phrase', 'translator’s note // die Anmerkung des Übersetzers // çevirmen notu'),
      v('odlučila sam se za', 'phrase', 'I opted for // ich habe mich entschieden für // … tercih ettim'),
    ],
    s: [
      s('Odlučila sam se za slobodniji prijevod, kako bi humor bio razumljiv.', 'I opted for a freer translation so that the humour would be understandable. // Ich habe mich für eine freiere Übersetzung entschieden. // Mizahın anlaşılır olması için daha serbest bir çeviriyi tercih ettim.', 'Odlučila sam se za'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Translate this short invented English paragraph into Bosnian and write a commentary (total 220–280 words) on three choices (an idiom, a register question, a cultural reference): “At the end of the day, Grandma always had the last word. ‘Don’t buy a pig in a poke,’ she’d say whenever Dad came home with another bargain from the flea market.” // Übersetze und kommentiere (220–280 Wörter). // Çevirin ve yorumlayın (220–280 kelime).', 220, 280,
        'Prijevod:\n„Na koncu, posljednju riječ uvijek je imala nena. ‘Nemoj kupovati mačka u vreći’, govorila bi svaki put kad bi babo s buvljaka donio još jednu ‘povoljnu’ stvar.“\n\nKomentar:\nPrvo, izraz „at the end of the day“ nisam preveo doslovno („na kraju dana“), jer je to kalk koji u bosanskom može zvučati nespretno i, osim toga, ovdje nije riječ o dobu dana. Odlučio sam se za „na koncu“, koje je neutralno i pripada pripovjednom stilu.\n\nDrugo, engleski idiom „to buy a pig in a poke“ ima u bosanskom gotovo savršen funkcionalni ekvivalent: „kupiti mačka u vreći“. Zato sam promijenio životinju – važniji je efekat nego doslovnost.\n\nTreće, kod riječi „Grandma“ i „Dad“ birao sam između neutralnih „baka“ i „otac“ te toplijih, regionalno obojenih „nena“ i „babo“. Budući da tekst ima ton porodične anegdote, odlučio sam se za „nena“ i „babo“, koji su česti u dijelovima Bosne. Svjestan sam da time tekstu dajem lokalnu boju koje u originalu nema; u prevodilačkoj bilješci to bih naveo.\n\nNa kraju, riječ „bargain“ stavio sam u navodnike („povoljnu“), kako bih zadržao ironiju koja se u originalu osjeća iz konteksta.\n\nUkupno, prijevod je nešto slobodniji, ali vjerujem da kod bosanskog čitaoca izaziva sličan efekat kao original.',
        ck3('Name each choice, the alternative and the reason. // Entscheidung, Alternative, Grund. // Tercih, alternatif, gerekçe.', 'reg', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar', 'coherence'] }),
    ],
  },
  9: {
    i: 'Summarise across languages: mediate the gist of a German or English text orally in Bosnian. // Sprachmittlung: Inhalt mündlich auf Bosnisch wiedergeben. // Diller arası özetleme.',
    v: [
      v('ukratko rečeno', 'phrase', 'in short // kurz gesagt // kısaca', { id: 'ukratko-receno-c1' }),
      v('u tekstu se navodi', 'phrase', 'the text states // im Text wird angegeben // metinde belirtiliyor'),
    ],
    s: [
      s('Ukratko rečeno, u tekstu se navodi da će cijene karata porasti od januara.', 'In short, the text states that ticket prices will rise from January. // Kurz gesagt: Die Preise steigen ab Januar. // Kısaca, metinde bilet fiyatlarının ocaktan itibaren artacağı belirtiliyor.', 'u tekstu se navodi'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Mediate orally (60–90 s) for a Bosnian-speaking colleague the gist of this invented German notice: “Ab dem 1. März gelten neue Öffnungszeiten: Montag bis Freitag 8–16 Uhr. Termine nur nach Voranmeldung online. Bitte bringen Sie Ihren Ausweis und alle Unterlagen im Original mit.” Do not translate word for word; focus on what the colleague needs to do. // Vermittle den Inhalt (60–90 s). // Özü aktarın (60–90 sn).', m: 'Ukratko rečeno, od prvog marta ured radi od ponedjeljka do petka, od osam do četiri. Ne možeš više doći bez najave – termin moraš prvo zakazati preko interneta. Kad ideš, ponesi ličnu kartu i sve dokumente u originalu, ne kopije. Ako želiš, mogu ti pomoći da zakažeš termin.' }, { rubric: ['task', 'clarity', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Your colleague asks: “A šta znači ‘Voranmeldung’?” Best mediation: // Beste Vermittlung? // En iyi aracılık?', ['To znači da se moraš unaprijed prijaviti, zakazati termin.', 'To je njemačka riječ.', 'Ne znam, nije važno.'], 0),
    ],
  },
  10: {
    i: 'Review: translation vocabulary, false friends, calques, mediation. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Dobar tumač prenosi smisao, a ne samo riječi.', 'A good interpreter conveys meaning, not only words. // Ein guter Dolmetscher gibt den Sinn wieder. // İyi bir tercüman yalnızca sözcükleri değil, anlamı aktarır.', 'prenosi smisao'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Jezik na koji se prevodi zove se ___.', ['ciljni jezik', 'polazni jezik', 'izvorni govornik'], 0),
      C('correct_sentence_selection', 'Which sentence avoids a calque? // Welcher Satz vermeidet eine Lehnübersetzung? // Hangi cümle öykünmeden kaçınıyor?', ['Festival će se održati u julu.', 'Festival će uzeti mjesto u julu.', 'Festival će napraviti mjesto u julu.'], 0),
      I('translate_sentence', 'Translate: “She is very likeable.” // Übersetze. // Çevirin.', 'Ona je vrlo simpatična.|Ona je jako simpatična.|Vrlo je simpatična.'),
      Z('fill_blank', '„Kupiti mačka u vreći“ i „die Katze im Sack kaufen“ su funkcionalni ___.', ['ekvivalenti :: ekvivalenti,kalkovi,turcizmi'], '… are functional equivalents. // … sind funktionale Äquivalente. // … işlevsel karşılıklardır.'),
      C('synonym_selection', 'tumač ≈ ?', ['usmeni prevodilac', 'lektor', 'urednik'], 0, { i: I3.syn }),
    ],
  },
};
