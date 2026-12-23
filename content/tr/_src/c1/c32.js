const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c32 — Türk Şiiri (ottoman-loan-patterns, casina-cesine). Only short public-domain lines by Yunus Emre are quoted; all other verses are original examples written for this course. Modern poets are described, not quoted.
const ch = {
  1: {
    i: 'Poetry terms: couplet, quatrain, rhyme and redif, syllabic metre, divan vs. folk poetry, verse forms. // Begriffe der Poetik. // Pojmovi poetike.',
    r: 'siir sair dize uyak aruz',
    v: [
      n('beyit', 'couplet (esp. in divan poetry) // das Verspaar|Distichon // bejt|distih'),
      n('dörtlük', 'quatrain // der Vierzeiler // katren|četverostih'),
      n('kafiye', 'rhyme (older term for uyak) // der Reim // rima|slik'),
      n('redif', 'redif (repeated word/suffix after the rhyme) // Redif (wiederholtes Wort nach dem Reim) // redif (ponovljena riječ/nastavak iza rime)'),
      ph('hece ölçüsü', 'syllabic metre // das Silbenmaß // slogovni metar'),
      ph('divan şiiri', 'divan (classical Ottoman court) poetry // die Diwan-Dichtung // divanska poezija'),
      ph('halk şiiri', 'folk poetry // die Volksdichtung // narodna poezija'),
      ph('nazım biçimi', 'verse form // die Gedichtform // pjesnički oblik'),
    ],
    s: [
      s('Divan şiirinde anlam çoğu zaman tek bir beyit içinde tamamlanır.', 'In divan poetry the meaning is often completed within a single couplet. // Innerhalb eines Verspaars. // U divanskoj poeziji značenje se često zaokružuje unutar jednog bejta.', 'beyit'),
      s('Halk şiirinde en yaygın birim dörtlüktür.', 'The most common unit in folk poetry is the quatrain. // Der Vierzeiler. // Najčešća jedinica u narodnoj poeziji je četverostih.', 'dörtlüktür'),
      s('Eski kitaplarda "uyak" yerine çoğunlukla "kafiye" kelimesi kullanılır.', 'In old books the word "kafiye" is mostly used instead of "uyak". // Älterer Begriff. // U starim knjigama umjesto „uyak“ uglavnom se koristi riječ „kafiye“.', 'kafiye'),
      s('"Geldim / bildim" sözcüklerinde "-dim" eki rediftir, "gel / bil" ise uyaktır.', 'In the words "geldim / bildim", the suffix "-dim" is the redif and "gel / bil" is the rhyme. // „-dim“ ist Redif. // U riječima „geldim / bildim“ nastavak „-dim“ je redif, a „gel / bil“ rima.', 'rediftir'),
      s('Hece ölçüsünde dizelerdeki hece sayısı eşittir.', 'In syllabic metre the number of syllables in the lines is equal. // Gleiche Silbenzahl. // U slogovnom metru broj slogova u stihovima je jednak.', 'Hece ölçüsünde'),
      s('Divan şiiri, Arap ve Fars edebiyatlarının biçimlerinden beslenmiştir.', 'Divan poetry drew on the forms of Arabic and Persian literature. // Aus arabischen und persischen Formen. // Divanska poezija hranila se oblicima arapske i perzijske književnosti.', 'Divan şiiri'),
      s('Halk şiiri genellikle saz eşliğinde söylenirdi.', 'Folk poetry was usually sung to the accompaniment of the saz. // Mit Saz-Begleitung. // Narodna poezija obično se pjevala uz saz.', 'Halk şiiri'),
      s('Gazel ve koşma, iki farklı geleneğin nazım biçimleridir.', 'The gazel and the koşma are verse forms of two different traditions. // Gedichtformen. // Gazel i koşma pjesnički su oblici dviju različitih tradicija.', 'nazım biçimleridir'),
    ],
    x: [
      M('word_matching', [['beyit', 'couplet // Verspaar // bejt'], ['dörtlük', 'quatrain // Vierzeiler // četverostih'], ['redif', 'repeated element after the rhyme // Wiederholung nach dem Reim // ponavljanje iza rime'], ['hece ölçüsü', 'syllabic metre // Silbenmaß // slogovni metar'], ['nazım biçimi', 'verse form // Gedichtform // pjesnički oblik']]),
      K('word_categorization', [['divan şiiri', ['beyit', 'aruz', 'gazel']], ['halk şiiri', ['dörtlük', 'hece ölçüsü', 'koşma', 'saz']]]),
      Z('fill_blank', 'Bu şiir dört dizelik bölümlerden, yani ___ oluşuyor. · "Yandım / kandım" kelimelerinde "-dım" ___.', ['dörtlüklerden :: dörtlüklerden,beyitlerden,rediflerden', 'rediftir :: rediftir,uyaktır,beyittir']),
      M('definition_matching', [['kafiye', 'dize sonlarındaki ses benzerliği (uyak)'], ['beyit', 'iki dizeden oluşan şiir birimi'], ['halk şiiri', 'âşıkların ve halkın sözlü geleneğinde yaşayan şiir'], ['divan şiiri', 'saray ve şehir çevresinde gelişen klasik Osmanlı şiiri']]),
      C('contextual_vocabulary', '"Her dörtlüğün sonunda aynı dize tekrar ediyor ve şiir saz eşliğinde söyleniyor." This sounds like… // Das klingt nach … // Ovo zvuči kao…', ['halk şiiri', 'divan şiiri', 'serbest şiir'], 0),
    ],
  },
  2: {
    i: 'Reading: Yunus Emre – an introduction with two short public-domain passages; plain Turkish, Sufi love, humanism; how to read old forms (-alım, kılmak, sevi). // Lesen: Yunus Emre. // Čitanje: Yunus Emre.',
    v: [
      n('ilahi', 'hymn (religious song) // die Hymne|das geistliche Lied // ilahija'),
      n('tekke', 'Sufi lodge // das Derwischkloster // tekija'),
      adj('fani', 'transient|mortal // vergänglich // prolazan|smrtan', { reg: 'formal' }),
      n('tanış', 'acquaintance (archaic) // Bekannter (veraltet) // poznanik (arhaično)', { reg: 'formal' }),
    ],
    s: [
      s('Yunus Emre\'nin pek çok şiiri bugün de ilahi olarak okunuyor.', 'Many of Yunus Emre\'s poems are still sung as hymns today. // Als Hymnen gesungen. // Mnoge pjesme Yunusa Emrea i danas se pjevaju kao ilahije.', 'ilahi'),
      s('Tekkeler, tasavvuf şiirinin ve müziğinin geliştiği yerlerdi.', 'Sufi lodges were places where Sufi poetry and music developed. // Derwischklöster. // Tekije su bile mjesta gdje su se razvijale sufijska poezija i muzika.', 'Tekkeler'),
      s('Şair, dünyanın fani olduğunu ve sevginin kalıcı olduğunu söyler.', 'The poet says that the world is transient and that love is lasting. // Die Welt ist vergänglich. // Pjesnik kaže da je svijet prolazan, a ljubav trajna.', 'fani'),
      s('"Tanış olmak" eski Türkçede "tanışmak, dost olmak" anlamına gelir.', '"Tanış olmak" in old Turkish means "to get to know each other, to become friends". // Bedeutet „sich kennenlernen“. // „Tanış olmak“ u starom turskom znači „upoznati se, sprijateljiti se“.', 'Tanış'),
    ],
    rd: rd('Sevginin Yalın Dili: Yunus Emre', 'culture',
      '(Bu tanıtım yazısı dil çalışması için yazılmıştır. Alıntılanan dizeler, Yunus Emre\'ye ait olduğu kabul edilen ve yüzyıllardır sözlü ve yazılı gelenekte yaşayan şiirlerden kısa bölümlerdir.)\n\nYunus Emre, on üçüncü yüzyılın ikinci yarısı ile on dördüncü yüzyılın başlarında Anadolu\'da yaşamış bir mutasavvıf şairdir. Hayatı hakkında kesin bilgi azdır; doğum ve ölüm tarihleri yaklaşık olarak bilinir ve Anadolu\'nun pek çok yerinde ona ait olduğu söylenen mezarlar bulunur. Bu belirsizlik bile, onun halkın gönlünde ne kadar geniş bir yer tuttuğunu gösterir.\n\nYunus\'un en dikkat çekici özelliği dilidir. Döneminin pek çok aydını Farsça ya da Arapça yazarken o, halkın konuştuğu Türkçeyle, yalın ve içten bir söyleyişle yazmıştır. Şiirlerinin çoğu hece ölçüsüyle söylenmiş ve tekkelerde ilahi olarak okunmuştur. Şu dörtlük, bugün hâlâ pek çok kişinin ezbere bildiği dizelerdendir:\n\nGelin tanış olalım\nİşi kolay kılalım\nSevelim sevilelim\nDünya kimseye kalmaz\n\nDörtlükte eski Türkçenin izleri hemen fark edilir: "Tanış olmak" bugünkü "tanışmak", "kolay kılmak" ise "kolaylaştırmak" anlamındadır. "-alım" ekiyle kurulan istek kipleri, şairin okura buyurmadığını, onu bir yolculuğa davet ettiğini hissettirir. Son dize ise bütün dörtlüğün gerekçesidir: Dünya geçici, yani fanidir; kalıcı olan, insanların birbirine duyduğu sevgidir.\n\nYunus\'un şiirlerinde sevgi ("sevi"), yalnızca iki insan arasındaki bir duygu değil, bütün varlığı kucaklayan bir yoldur. Ona atfedilen bir başka şiirde şair, "Dostun evi gönüllerdir / Gönüller yapmaya geldim" der. Burada "gönül yapmak", birinin kırılmış kalbini onarmak, onu mutlu etmek demektir. İnsanı merkeze alan bu bakış, Yunus\'un yüzyıllar sonra bile farklı inançlardan ve kültürlerden okurlara seslenebilmesini açıklar.\n\nYunus Emre\'yi okumak için büyük bir sözlüğe değil, biraz sabra ihtiyaç vardır. Yedi yüz yıl önceki Türkçe ile bugünkü Türkçe arasındaki mesafe, sanıldığından kısadır.',
      null,
      [
        q('main_idea', 'Metne göre Yunus Emre\'yi önemli kılan temel özellik nedir?', ['Halkın Türkçesiyle, yalın bir dille sevgiyi ve insanı anlatması', 'Yalnızca Farsça yazması', 'Uzun epik destanlar yazması'], 0),
        q('specific_information', 'Yunus Emre\'nin şiirleri genellikle hangi ölçüyle söylenmiştir?', ['Hece ölçüsü', 'Aruz ölçüsü', 'Serbest ölçü'], 0),
        q('contextual_vocabulary', '"İşi kolay kılalım" dizesinde "kılmak" ne anlama gelir?', ['Yapmak, getirmek (kolaylaştırmak)', 'Kırmak', 'Kaybetmek'], 0),
        q('mc_comprehension', '"Gönül yapmak" ne demektir?', ['Birinin kırılmış kalbini onarmak, onu mutlu etmek', 'Ev yapmak', 'Şiir yazmak'], 0),
        q('true_false', 'Metne göre Yunus Emre\'nin hayatı hakkında çok ayrıntılı ve kesin bilgiler vardır.', ['Doğru', 'Yanlış'], 1),
        q('mc_comprehension', 'Yazar "-alım" ekinin etkisini nasıl yorumluyor?', ['Şairin buyurmadığını, okuru davet ettiğini hissettirdiğini', 'Şairin öfkeli olduğunu gösterdiğini', 'Geçmiş zamanı anlattığını'], 0),
      ],
      [['sevi', 'love (archaic, Sufi) // Liebe (veraltet) // ljubav (arhaično)'], ['atfedilmek', 'to be attributed // zugeschrieben werden // biti pripisan'], ['kucaklamak', 'to embrace // umarmen // zagrliti, obuhvatiti'], ['buyurmak', 'to command // befehlen // narediti'], ['içten', 'sincere // aufrichtig // iskren'], ['aydın', 'intellectual (n.) // Intellektueller // intelektualac']]),
    x: [
      I('sentence_transformation', 'Rewrite the line in modern Turkish: "İşi kolay kılalım" → … // Modern formulieren. // Prepiši savremeno.', 'İşi kolaylaştıralım|İşi kolaylaştıralım.'),
      C('long_reading', 'Why can Yunus Emre still speak to readers of different beliefs, according to the text? // Warum spricht er Menschen verschiedener Glaubensrichtungen an? // Zašto se obraća čitaocima različitih vjera?', ['because his view puts the human being and love at the centre // Mensch und Liebe im Zentrum // jer u središte stavlja čovjeka i ljubav', 'because he wrote in many languages // viele Sprachen // jer je pisao na mnogo jezika', 'because his poems are very long // sehr lang // jer su mu pjesme vrlo duge'], 0),
      M('definition_matching', [['tekke', 'tarikat mensuplarının toplandığı yer'], ['ilahi', 'dinî ve tasavvufi içerikli ezgili şiir'], ['fani', 'geçici, ölümlü'], ['tanış olmak', 'tanışmak, dost olmak']]),
      W('summarization', 'Summarise the text in 50–70 words: who Yunus Emre was, what is special about his language and the main idea of the quatrain. // Fasse zusammen. // Sažmi.', 50, 70, 'Yunus Emre, on üçüncü ve on dördüncü yüzyıllarda Anadolu\'da yaşamış bir mutasavvıf şairdir. Döneminin aydınları çoğunlukla Farsça ve Arapça yazarken o, halkın konuştuğu Türkçeyle yalın ve içten şiirler söylemiştir. "Gelin tanış olalım" dörtlüğünde şair, insanları birbirini sevmeye davet eder ve dünyanın geçici olduğunu hatırlatır. Yazara göre onun insanı merkeze alan bakışı, bugün de okurlara seslenmektedir.', ['main points // Hauptpunkte // glavne tačke', 'own words // eigene Worte // vlastite riječi']),
    ],
  },
  3: {
    i: 'Grammar: poetic syntax and archaic forms – inversion for rhythm, dropped suffixes, optative -AlIm, gerund -Up, archaic kılmak, possessive izafet in divan Turkish (gül-i ra\'nâ), and -cAsInA in poetry. // Grammatik: poetische Syntax und archaische Formen. // Gramatika: pjesnička sintaksa i arhaični oblici.',
    v: [
      vb('kılmak', 'kılıyorum', 'to make|to render (archaic, formal) // machen|werden lassen (veraltet) // učiniti (arhaično)', { reg: 'formal' }),
      n('gayrı', 'no longer|from now on (archaic, dialect) // nun nicht mehr|fortan (veraltet) // više (ne)|odsad (arhaično)', { reg: 'formal' }),
      n('lirik', 'lyrical poetry|the lyrical // die Lyrik|das Lyrische // lirika'),
    ],
    s: [
      s('Bu acı, onun gecelerini uykusuz kıldı.', 'This pain made his nights sleepless. // Machte seine Nächte schlaflos. // Ta bol učinila je njegove noći besanim.', 'kıldı'),
      s('"Gayrı dönmem" diyen şair, geçmişle bağlarını koparır.', 'The poet who says "I won\'t return any more" breaks his ties with the past. // „Ich kehre nicht mehr zurück“. // Pjesnik koji kaže „Više se ne vraćam“ kida veze s prošlošću.', 'Gayrı'),
      s('Şiirin lirik havası, okuru ilk dizeden sarıyor.', 'The poem\'s lyrical mood captures the reader from the first line. // Die lyrische Stimmung. // Lirska atmosfera pjesme obuzima čitaoca od prvog stiha.', 'lirik'),
    ],
    g: gn('tr-g-casina-cesine', 'Poetic syntax and archaic forms. 1) Inversion (devrik) for rhythm and emotion: Gidiyorum, gözlerim yaşlı. / Unutmadım seni. 2) Optative -AlIm / -sIn for invitation and wish: sevelim, gidelim; olsun. 3) Gerund -Up linking actions: gelip geçmek, yanıp tutuşmak. 4) Archaic and literary words: kılmak (make), gayrı (no longer), dahi (also), dek (until), ey (O!). 5) Divan Turkish izafet (Persian possessive): gül-i ra\'nâ (beautiful rose), şehr-i İstanbul, ehl-i dil – read the -i as a link "of / -ful". 6) -cAsInA / -AsIyA in poetry for intensity and simile: delicesine sevmek, ölesiye özlemek, uçarcasına koşmak. 7) Dropped case suffixes and verbs for compression: Bir yanım deniz, bir yanım dağ. When "translating" a poem into prose, restore the normal order and suffixes – but notice what is lost. // Poetische Syntax: Inversion, Optativ -AlIm, Gerundium -Up, archaische Wörter (kılmak, gayrı, dahi, ey), persische Izafet (gül-i ra\'nâ), -cAsInA/-AsIyA (delicesine, ölesiye), Ellipse. Beim Prosa-Umschreiben Ordnung wiederherstellen – und sehen, was verloren geht. // Pjesnička sintaksa: inverzija, optativ -AlIm, gerund -Up, arhaične riječi (kılmak, gayrı, dahi, ey), perzijska izafet (gül-i ra\'nâ), -cAsInA/-AsIyA (delicesine, ölesiye), elipsa. Pri prepričavanju u prozi vratiti red – i primijetiti šta se gubi.', [
      ['Bir yanım deniz, bir yanım dağ; / Gidiyorum, gönlüm sende. (örnek dizeler)', 'One side of me sea, one side mountain; / I\'m leaving, my heart is with you. (example lines) // Eine Seite Meer, eine Seite Berg … // Jedna strana mene more, druga planina; / Odlazim, srce mi je kod tebe.'],
      ['Seni delicesine özledim, ölesiye bekledim. (örnek dize)', 'I missed you madly, waited for you to the point of death. // Wahnsinnig vermisst. // Ludo sam te želio, do smrti te čekao.'],
    ]),
    x: [
      I('sentence_transformation', 'Rewrite in normal prose order: "Gidiyorum, gözlerim yaşlı." → Gözlerim … // In Prosa umschreiben. // Prepiši u prozi.', 'Gözlerim yaşlı gidiyorum.|Gözlerim yaşlı bir şekilde gidiyorum.|Gözlerim yaşlı olarak gidiyorum.'),
      M('word_matching', [['gül-i ra\'nâ', 'beautiful rose (izafet) // schöne Rose // lijepa ruža'], ['gayrı', 'no longer // nicht mehr // više ne'], ['kılmak', 'to make // machen // učiniti'], ['dahi', 'also, even // auch, sogar // također, čak']]),
      Z('multiple_blanks', 'Onu deli___ sevdi. · Ayrılık ona dünyayı dar kıl___. · Gel, tanış ol___!', ['cesine :: cesine,lerce,ce', 'dı :: dı,an,mış', 'alım :: alım,duk,acak']),
      K('word_categorization', [['archaic / literary // veraltet // arhaično', ['kılmak', 'gayrı', 'ey', 'dek']], ['modern equivalent // modern // savremeno', ['yapmak', 'artık', 'hey', 'kadar']]]),
      C('mc_comprehension', 'Why do poets often use inverted sentences? // Warum Inversion? // Zašto inverzija?', ['for rhythm, rhyme and emotional emphasis // Rhythmus, Reim, Emotion // zbog ritma, rime i emocionalnog naglaska', 'because normal order is wrong // normale Reihenfolge ist falsch // jer je normalan red pogrešan', 'to make poems longer // länger machen // da pjesme budu duže'], 0),
    ],
  },
  4: {
    i: 'Listening: a (fictional) poetry evening – a presenter introduces poems, a reader recites original example lines, and the audience reacts; alliteration and sound harmony. // Hören: ein fiktiver Lyrikabend. // Slušanje: izmišljeno pjesničko veče.',
    v: [
      ph('şiir dinletisi', 'poetry reading (event) // die Lyriklesung // pjesničko veče|čitanje poezije'),
      ph('ses uyumu', 'sound harmony (in poetry) // der Klangeinklang // zvučni sklad'),
      n('aliterasyon', 'alliteration // die Alliteration // aliteracija'),
    ],
    s: [
      s('Kütüphanede her ayın son cuma günü bir şiir dinletisi düzenleniyor.', 'A poetry reading is held in the library on the last Friday of every month. // Eine Lyriklesung. // U biblioteci se posljednjeg petka svakog mjeseca organizuje pjesničko veče.', 'şiir dinletisi'),
      s('Şiirdeki ses uyumu, anlamından önce kulağa ulaşıyor.', 'The poem\'s sound harmony reaches the ear before its meaning does. // Der Klang erreicht das Ohr vor dem Sinn. // Zvučni sklad pjesme dopire do uha prije njenog značenja.', 'ses uyumu'),
      s('"Sessiz sokaklarda sabah serinliği" dizesinde "s" sesiyle bir aliterasyon yapılmış.', 'In the line "Sessiz sokaklarda sabah serinliği" there is alliteration with the "s" sound. // Alliteration mit „s“. // U stihu „Sessiz sokaklarda sabah serinliği“ napravljena je aliteracija glasom „s“.', 'aliterasyon'),
    ],
    x: [
      C('extended_listening', 'What does the reader say about her poem? // Was sagt die Leserin über ihr Gedicht? // Šta čitateljica kaže o svojoj pjesmi?', ['she wrote it after leaving her hometown; the repeated "s" imitates the sound of wind // nach dem Wegzug; das „s“ ahmt Wind nach // napisala ju je nakon odlaska iz rodnog grada; ponovljeno „s“ oponaša vjetar', 'it is a translation of an old poem // eine Übersetzung // to je prijevod stare pjesme', 'she wrote it for a competition // für einen Wettbewerb // napisala ju je za takmičenje'], 0, { a: '(Kurgusal bir şiir dinletisi; okunan dizeler bu ders için yazılmıştır.) Sunucu: Değerli dinleyiciler, akşamımızın son konuğu genç şair Ece Yalın. Kendisi bize "Göç" adlı şiirini okuyacak. Buyurun Ece Hanım. Ece: Teşekkür ederim. Bu şiiri, doğduğum kasabadan ayrıldıktan sonra yazdım. Okuyorum: "Sessiz sokaklarda sabah serinliği, / Valizimde annemin sesi. / Gidiyorum, ardımda bir rüzgâr, / Söyle, kim kalır geride?" Dinleyici: Çok etkileyici. "S" sesleri neredeyse rüzgâr gibi geliyor kulağa. Ece: Tam da bunu istemiştim. Aliterasyonu bilinçli olarak kullandım; ayrılığın sessizliğini ve rüzgârın sesini aynı anda duymanızı istedim. Son dizeyi ise soru olarak bıraktım, çünkü benim de cevabım yok. Sunucu: Okuyuşunuz için teşekkür ederiz. Dinletimizi burada tamamlıyoruz.' }),
      C('specific_information', 'Why did she end the poem with a question? // Warum endet es mit einer Frage? // Zašto se završava pitanjem?', ['because she herself has no answer // sie hat selbst keine Antwort // jer ni ona nema odgovor', 'because the presenter asked her // der Moderator bat // jer je voditelj tražio', 'because questions rhyme better // reimen besser // jer se pitanja bolje rimuju'], 0, { a: 'Son dizeyi ise soru olarak bıraktım, çünkü benim de cevabım yok.' }),
      C('listen_select', 'Which sound creates the alliteration? // Welcher Laut? // Koji glas?', ['"s"', '"k"', '"m"'], 0, { a: 'Sessiz sokaklarda sabah serinliği.' }),
      C('speaker_intention', 'The listener says the "s" sounds "neredeyse rüzgâr gibi". He is… // Der Zuhörer … // Slušalac…', ['praising the sound effect // lobt den Klangeffekt // hvali zvučni efekat', 'complaining about noise // beschwert sich // žali se na buku', 'correcting her pronunciation // korrigiert // ispravlja izgovor'], 0, { a: 'Çok etkileyici. "S" sesleri neredeyse rüzgâr gibi geliyor kulağa.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Valizimde annemin sesi.', { a: 'Valizimde annemin sesi.' }),
    ],
  },
  5: {
    i: 'Writing: interpreting a poem – structure of an interpretation: context, theme, form (metre, rhyme, sound), imagery, your reading; quoting and hedging (… olarak okunabilir). // Schreiben: eine Gedichtinterpretation. // Pisanje: interpretacija pjesme.',
    v: [
      n('izlek', 'theme (literary term) // das Thema (literarisch) // tema (književni termin)'),
      n('kapalılık', 'obscurity|difficulty (of a poem) // die Hermetik|Dunkelheit // zatvorenost|hermetičnost'),
      n('şiirsellik', 'poeticity|poetic quality // das Poetische // poetičnost'),
    ],
    s: [
      s('Şiirin ana izleği ayrılık ve özlemdir.', 'The poem\'s main theme is separation and longing. // Das Hauptthema. // Glavna tema pjesme su rastanak i čežnja.', 'izleği'),
      s('Bazı okurlar modern şiirin kapalılığından yakınır.', 'Some readers complain about the obscurity of modern poetry. // Über die Hermetik. // Neki čitaoci se žale na hermetičnost moderne poezije.', 'kapalılığından'),
      s('Romanın dili zaman zaman şiirselliğe yaklaşıyor.', 'The novel\'s language at times approaches poetic quality. // Nähert sich dem Poetischen. // Jezik romana povremeno se približava poetičnosti.', 'şiirselliğe'),
    ],
    x: [
      O('sentence_ordering', 'Order the parts of a poem interpretation. // Ordne die Interpretation. // Poredaj interpretaciju.', 'Şiirin bağlamı (şair, dönem) || Ana izlek || Biçim: ölçü, uyak, ses || İmgeler ve söz sanatları || Kişisel yorum ve sonuç'),
      C('correct_sentence_selection', 'Which sentence is a cautious interpretation? // Vorsichtige Deutung? // Oprezno tumačenje?', ['Son dizedeki rüzgâr, geride bırakılan geçmişin simgesi olarak okunabilir.', 'Rüzgâr kesinlikle geçmiştir, başka anlamı yoktur.', 'Şiirde rüzgâr var.'], 0),
      Z('fill_blank', 'Şiirin ana ___ özlemdir. · Bazı dizelerin ___, okuru farklı yorumlar yapmaya zorluyor.', ['izleği :: izleği,kapalılığı,redifi', 'kapalılığı :: kapalılığı,izleği,uyağı']),
      I('grammar_correction', 'Correct the quotation format: Şair, Valizimde annemin sesi diyerek annesini anar. → Şair, "…" diyerek annesini anar. // Zitat korrekt setzen. // Ispravno citiraj.', 'Şair, "Valizimde annemin sesi" diyerek annesini anar.|Şair, "Valizimde annemin sesi." diyerek annesini anar.'),
      W('essay', 'Interpret the short example poem "Göç" from lesson 4 (150–180 words): "Sessiz sokaklarda sabah serinliği, / Valizimde annemin sesi. / Gidiyorum, ardımda bir rüzgâr, / Söyle, kim kalır geride?" Cover theme, form and sound, imagery and your own reading. Quote correctly and hedge your interpretation. // Interpretiere das Gedicht. // Protumači pjesmu.', 150, 180, '"Göç" adlı bu kısa şiir, bir ayrılık anını dört dizede yoğun biçimde anlatıyor. Şiirin ana izleği, doğup büyünen yerden ayrılmanın yarattığı hüzün ve geride kalanlarla ilgili kaygıdır.\n\nBiçim açısından şiir serbest ölçüyle yazılmış gibi görünse de ses uyumu çok güçlüdür. İlk dizedeki "sessiz sokaklarda sabah serinliği" ifadesinde "s" sesinin tekrarı, bir aliterasyon yaratıyor; bu ses, okura hem sessizliği hem de hafif bir rüzgârı hissettiriyor.\n\nİkinci dizedeki "Valizimde annemin sesi" imgesi özellikle dikkat çekici. Bir valize ses sığmaz; ama şair, annesinin sözlerini, belki de öğütlerini yanında taşıdığını bu beklenmedik imgeyle anlatıyor. Üçüncü dizedeki "ardımda bir rüzgâr" ise geride bırakılan geçmişin ya da ayrılığın yarattığı boşluğun simgesi olarak okunabilir.\n\nŞiirin bir soruyla bitmesi, okuru da sürecin içine çekiyor. Bana göre "kim kalır geride?" sorusu, yalnızca bir yerin değil, insanın kendi geçmişinin de geride kalıp kalmayacağını sorguluyor.', ['theme // Thema // tema', 'form and sound // Form und Klang // oblik i zvuk', 'imagery // Bilder // slike', 'hedged reading // vorsichtige Deutung // oprezno tumačenje'], { rubric: ['structure', 'vocabulary', 'coherence', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: "What does the poet mean?" – two friends disagree about how to read a poem: the author\'s intention, the reader\'s freedom, satire vs. praise, ambiguity. // Dialog: „Was meint der Dichter?“ // Dijalog: „Šta pjesnik želi reći?“',
    v: [
      n('yergi', 'satire|invective (literary) // die Satire|Schmähdichtung // satira|pokuda'),
      n('övgü', 'praise|eulogy // das Lob|die Lobrede // pohvala|hvalospjev'),
      n('çok anlamlılık', 'ambiguity|polysemy // die Mehrdeutigkeit // višeznačnost'),
    ],
    s: [
      s('Divan edebiyatında yergiye "hiciv" de denir.', 'In divan literature satire is also called "hiciv". // Auch „hiciv“ genannt. // U divanskoj književnosti satira se naziva i „hiciv“.', 'yergiye'),
      s('Şiir ilk okumada bir övgü gibi görünüyor, ama satır aralarında ince bir alay var.', 'At first reading the poem looks like praise, but between the lines there is subtle mockery. // Wirkt wie ein Lob. // Pri prvom čitanju pjesma izgleda kao pohvala, ali između redova ima finog podsmijeha.', 'övgü'),
      s('İyi bir şiirin çok anlamlılığı, onu her okumada yeniden keşfetmemizi sağlar.', 'The ambiguity of a good poem lets us rediscover it with every reading. // Die Mehrdeutigkeit. // Višeznačnost dobre pjesme omogućava da je pri svakom čitanju iznova otkrivamo.', 'çok anlamlılığı'),
    ],
    d: dl('Şair Ne Demek İstiyor? // Was will der Dichter sagen? // Šta pjesnik želi reći?', 'Fictional: literature students Kaan and Merima (from Zenica) discuss an original example poem in a seminar break. // Fiktiv. // Izmišljeno.', [
      ['Kaan', 'Hocanın verdiği şiiri okudun mu? "Ne güzel şehir, ne güzel / Herkes koşar, kimse durmaz." Bence şair şehri övüyor; hareketi, canlılığı seviyor.', 'Did you read the poem the professor gave us? "What a beautiful city, how beautiful / Everyone runs, no one stops." I think the poet is praising the city; he loves the movement, the liveliness. // Er lobt die Stadt. // Jesi li pročitala pjesmu koju nam je dao profesor? „Kako lijep grad, kako lijep / Svi trče, niko ne staje.“ Mislim da pjesnik hvali grad; voli kretanje, živost.'],
      ['Merima', 'Ben tam tersini düşündüm. "Kimse durmaz" bana bir şikâyet gibi geldi. Belki de bu bir övgü değil, ince bir yergi; "ne güzel" ironik olabilir.', 'I thought exactly the opposite. "No one stops" sounded like a complaint to me. Maybe it isn\'t praise but subtle satire; "how beautiful" could be ironic. // Vielleicht ironisch. // Ja sam mislila potpuno suprotno. „Niko ne staje“ mi je zvučalo kao žalba. Možda to nije pohvala nego fina satira; „kako lijep“ bi mogao biti ironičan.'],
      ['Kaan', 'Ama şairin niyetini bilemeyiz ki. Belki sadece gördüğünü yazdı.', 'But we can\'t know the poet\'s intention. Maybe he just wrote what he saw. // Die Absicht des Dichters kennen wir nicht. // Ali ne možemo znati pjesnikovu namjeru. Možda je samo napisao ono što je vidio.'],
      ['Merima', 'Haklısın, niyet her zaman bilinmez. Ama metin bize ipuçları veriyor: Şiirin geri kalanında "yalnız" ve "yorgun" kelimeleri de geçiyor. Bu kelimeler, "ne güzel"in yanında bir gerilim yaratıyor.', 'You\'re right, the intention isn\'t always known. But the text gives us clues: the words "alone" and "tired" also appear in the rest of the poem. These words create a tension next to "how beautiful". // Hinweise im Text. // U pravu si, namjera se ne zna uvijek. Ali tekst nam daje tragove: u ostatku pjesme pojavljuju se i riječi „sam“ i „umoran“. Te riječi stvaraju napetost pored „kako lijep“.'],
      ['Kaan', 'Peki, ya ikimiz de haklıysak? Şair şehri hem seviyor hem de ondan yoruluyor olabilir.', 'Well, what if we\'re both right? The poet may both love the city and be tired of it. // Vielleicht haben wir beide recht. // A šta ako smo oboje u pravu? Pjesnik možda i voli grad i umoran je od njega.'],
      ['Merima', 'İşte bence şiirin gücü de bu çok anlamlılıkta. Tek bir doğru cevap yok; ama her yorumu metinle desteklemek zorundayız.', 'That\'s exactly where I think the poem\'s strength lies – in this ambiguity. There\'s no single right answer, but we have to support every reading with the text. // Jede Deutung am Text belegen. // Upravo je, mislim, u toj višeznačnosti snaga pjesme. Nema jednog tačnog odgovora, ali svako tumačenje moramo potkrijepiti tekstom.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What evidence does Merima use for her reading? // Welche Belege nennt Merima? // Koje dokaze Merima navodi?', ['the words "yalnız" and "yorgun" elsewhere in the poem // die Wörter „yalnız“ und „yorgun“ // riječi „yalnız“ i „yorgun“ u pjesmi', 'the poet\'s biography // die Biografie // biografiju pjesnika', 'the professor\'s opinion // die Meinung des Professors // mišljenje profesora'], 0),
      C('dialogue_comprehension', 'What do they finally agree on? // Worauf einigen sie sich? // U čemu se slažu?', ['the poem can be ambiguous, but readings must be supported by the text // mehrdeutig, aber textgestützt // pjesma može biti višeznačna, ali tumačenja treba potkrijepiti tekstom', 'Kaan is completely right // Kaan hat recht // Kaan je potpuno u pravu', 'poems have no meaning // keine Bedeutung // pjesme nemaju značenje'], 0),
      K('word_categorization', [['supports "praise" // spricht für Lob // podržava „pohvalu“', ['ne güzel şehir', 'hareket ve canlılık']], ['supports "satire" // spricht für Satire // podržava „satiru“', ['kimse durmaz', 'yalnız', 'yorgun']]]),
      C('mc_comprehension', '"Şairin niyetini bilemeyiz" refers to which debate? // Welche Debatte? // Koja rasprava?', ['author\'s intention vs. what the text says // Autorintention vs. Text // namjera autora nasuprot onome što tekst kaže', 'rhyme vs. metre // Reim vs. Metrum // rima i metar', 'old vs. new alphabet // altes vs. neues Alphabet // staro i novo pismo'], 0),
      R('roleplay', 'Seminar discussion: a classmate claims a poem has only one correct meaning. Disagree politely, give a textual example and propose a "both … and" reading. // Widersprich höflich. // Ljubazno se ne složi.', [
        ['Arkadaş', 'Bence bu şiirin tek bir anlamı var: Şair aşkını anlatıyor, nokta.', 'I think this poem has only one meaning: the poet is describing his love, full stop. // Nur eine Bedeutung. // Mislim da ova pjesma ima samo jedno značenje: pjesnik opisuje svoju ljubav, i tačka.'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ama şair bunu bir röportajında söylemiş!', 'But the poet said so in an interview! // Hat er im Interview gesagt! // Ali pjesnik je to rekao u jednom intervjuu!'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: metre and rhyme – hece (counting syllables, durak/caesura: 7 = 4+3, 8 = 4+4, 11 = 6+5 or 4+4+3), aruz (long/short syllables, overview), uyak types (yarım, tam, zengin) and redif; koşma vs. gazel. // Grammatik: Metrum und Reim. // Gramatika: metar i rima.',
    v: [
      n('vezin', 'metre (classical term) // das Versmaß (klassisch) // metar (klasični termin)', { reg: 'formal' }),
      n('koşma', 'koşma (folk verse form) // Koşma (volkstümliche Gedichtform) // koşma (narodni pjesnički oblik)'),
      n('gazel', 'ghazal (divan verse form) // das Ghasel // gazel'),
      ph('zengin uyak', 'rich rhyme (three or more sounds) // reicher Reim // bogata rima'),
    ],
    s: [
      s('Eski şiir kitaplarında aruz için "vezin" kelimesi de kullanılır.', 'In old poetry books the word "vezin" is also used for metre. // Auch „vezin“. // U starim knjigama poezije za metar se koristi i riječ „vezin“.', 'vezin'),
      s('Koşmalar genellikle on bir heceli dörtlüklerden oluşur.', 'Koşmas usually consist of quatrains of eleven syllables. // Elfsilbige Vierzeiler. // Koşme se obično sastoje od četverostiha od jedanaest slogova.', 'Koşmalar'),
      s('Gazellerde aşk, şarap ve güzellik sık işlenen konulardır.', 'Love, wine and beauty are frequent subjects in ghazals. // Häufige Themen im Ghasel. // Ljubav, vino i ljepota česte su teme gazela.', 'Gazellerde'),
      s('"Yaprak / bırak" kelimeleri arasında zengin uyak vardır.', 'There is a rich rhyme between the words "yaprak / bırak". // Reicher Reim. // Između riječi „yaprak / bırak“ postoji bogata rima.', 'zengin uyak'),
    ],
    g: gn('tr-g-ottoman-loan-patterns', 'Metre and rhyme in Turkish poetry. Hece ölçüsü (syllabic): count syllables; all lines equal (7, 8 or 11 are typical in folk poetry). Durak (caesura) divides the line: 7 = 4+3, 8 = 4+4, 11 = 6+5 or 4+4+3. Example (original): Da-ğın ba-şı / kar tut-muş (4+3 = 7). Aruz (from Arabic/Persian): based on long and short syllables arranged in fixed patterns (e.g. fâ-i-lâ-tün); used in divan poetry; Turkish needed adaptations because it has no inherent long vowels in native words. Uyak (kafiye): yarım uyak – one shared sound (taş / kuş: -ş), tam uyak – two shared sounds (bal / dal: -al), zengin uyak – three or more (yaprak / bırak: -rak). Redif – identical suffix or word after the rhyme: geldim / bildim (rhyme -l + redif -dim). Forms: koşma (folk, 11 syllables, quatrains, love and nature), mani (7 syllables, aaxa), gazel (divan, aruz, couplets, aa ba ca …), serbest şiir (free verse, modern). Many terms are Arabic/Persian loans: vezin, kafiye, beyit, gazel, nazım. // Metrum und Reim: Silbenmaß (7, 8, 11 Silben; Zäsur 4+3, 4+4, 6+5), Aruz (lange/kurze Silben, Diwan), Reimarten (halb, voll, reich), Redif; Formen: koşma, mani, gazel, freier Vers. Viele Begriffe arabisch/persisch. // Metar i rima: slogovni metar (7, 8, 11 slogova; cezura 4+3, 4+4, 6+5), aruz (dugi/kratki slogovi, divan), vrste rime (polovična, potpuna, bogata), redif; oblici: koşma, mani, gazel, slobodni stih. Mnogi termini arapski/perzijski.', [
      ['Da-ğın ba-şı / kar tut-muş (4+3 = 7 hece; örnek dize)', 'The mountain top is covered with snow (7 syllables, 4+3; example line) // Der Berggipfel ist verschneit. // Vrh planine prekrio je snijeg (7 slogova).'],
      ['Taşa sordum, sustu taş / Kuşa sordum, uçtu kuş (örnek dizeler; taş / kuş: yarım uyak)', 'I asked the stone, the stone fell silent / I asked the bird, the bird flew away (original example lines) // Ich fragte den Stein … // Pitao sam kamen, kamen je zašutio / Pitao sam pticu, ptica je odletjela'],
    ]),
    x: [
      C('mc_comprehension', 'How many syllables does "Dağın başı kar tutmuş" have? // Wie viele Silben? // Koliko slogova?', ['7', '8', '11'], 0),
      M('word_matching', [['koşma', 'folk form, 11 syllables, quatrains // volkstümlich, 11 Silben // narodni oblik, 11 slogova'], ['mani', '7 syllables, aaxa // 7 Silben, aaxa // 7 slogova, aaxa'], ['gazel', 'divan form, aruz, couplets // Diwan, Aruz, Verspaare // divanski oblik, aruz, bejtovi'], ['serbest şiir', 'free verse // freier Vers // slobodni stih']]),
      K('word_categorization', [['hece ölçüsü', ['koşma', 'mani', 'durak']], ['aruz', ['gazel', 'uzun ve kısa heceler', 'divan şiiri']]]),
      C('correct_sentence_selection', 'Which pair has a rich rhyme (zengin uyak)? // Welches Paar hat reichen Reim? // Koji par ima bogatu rimu?', ['yaprak / bırak', 'gel / sel', 'su / şu'], 0),
      Z('fill_blank', 'On bir heceli bir dizede durak genellikle 6 + ___ biçimindedir. · Aynı ek ya da kelimenin uyaktan sonra tekrarına ___ denir.', ['5 :: 5,3,7', 'redif :: redif,durak,vezin']),
    ],
  },
  8: {
    i: 'Culture: modern poets – Nazım Hikmet and Attila İlhan in context (described, not quoted): free verse, social themes, exile, love poetry; Garip and İkinci Yeni; reception. // Kultur: moderne Dichter. // Kultura: moderni pjesnici.',
    v: [
      ph('toplumcu şiir', 'socially engaged poetry // die sozialkritische Dichtung // društveno angažovana poezija'),
      ph('Garip akımı', 'the Garip movement // die Garip-Bewegung // pokret Garip'),
      ph('İkinci Yeni', 'the Second New (1950s poetry movement) // die Zweite Neue // Drugi novi (pjesnički pokret 1950-ih)'),
    ],
    s: [
      s('Toplumcu şiir, bireyin yanı sıra toplumun sorunlarını da şiire taşır.', 'Socially engaged poetry brings society\'s problems into poetry alongside the individual\'s. // Bringt die Probleme der Gesellschaft ein. // Društveno angažovana poezija u pjesmu unosi, pored pojedinca, i probleme društva.', 'Toplumcu şiir'),
      s('Garip akımı, şiire gündelik dili ve sıradan insanı soktu.', 'The Garip movement brought everyday language and the ordinary person into poetry. // Alltagssprache in die Dichtung. // Pokret Garip uveo je u poeziju svakodnevni jezik i običnog čovjeka.', 'Garip akımı'),
      s('İkinci Yeni şairleri, imgeye ve anlam kapalılığına ağırlık verdi.', 'The İkinci Yeni poets emphasised imagery and obscurity of meaning. // Betonten Bild und Hermetik. // Pjesnici Drugog novog stavljali su naglasak na sliku i zatvorenost značenja.', 'İkinci Yeni'),
    ],
    c: 'Twentieth-century Turkish poetry broke with both divan and strict folk metres. Nazım Hikmet (1902–1963) is among the best-known Turkish poets internationally. He introduced a free, rhythmic verse with staggered lines influenced by the avant-garde of his time, and combined social and political themes with very personal love poems. Because of his political views he spent many years in prison in Turkey; in 1951 he left the country, and he died in Moscow in 1963. His Turkish citizenship was revoked in 1959 and restored in 2009. His work is read and debated from different political perspectives, and today it is widely recognised as part of the Turkish literary canon. Attila İlhan (1925–2005) was a poet, novelist and essayist; his poems combine a lyrical, often urban and melancholic tone with social themes, and several of them became famous as songs. Other important movements: the Garip movement (from 1941, Orhan Veli Kanık, Oktay Rifat, Melih Cevdet Anday), which rejected traditional metre, rhyme and "poetic" vocabulary in favour of everyday speech and humour; and the İkinci Yeni (Second New) of the 1950s (e.g. Cemal Süreya, Edip Cansever, Turgut Uyar, İlhan Berk), which favoured bold imagery and open, ambiguous meaning. Because works by modern poets are protected by copyright, this lesson describes rather than quotes them – look them up in a library or a licensed edition. // Die türkische Dichtung des 20. Jh. brach mit Diwan- und strengen Volksmetren. Nazım Hikmet (1902–1963): freier, rhythmischer Vers mit gestaffelten Zeilen, soziale und politische Themen sowie persönliche Liebesgedichte; wegen seiner politischen Ansichten viele Jahre in Haft; 1951 verließ er das Land, starb 1963 in Moskau; Staatsbürgerschaft 1959 aberkannt, 2009 zurückgegeben; aus verschiedenen Perspektiven gelesen, heute Teil des Kanons. Attila İlhan (1925–2005): Dichter, Romancier, Essayist; lyrisch, städtisch, melancholisch, sozial; manche Gedichte wurden Lieder. Garip (ab 1941: Orhan Veli, Oktay Rifat, Melih Cevdet) – Alltagssprache statt Metrum und Reim; İkinci Yeni (1950er: Cemal Süreya, Edip Cansever, Turgut Uyar, İlhan Berk) – kühne Bilder, offene Bedeutung. Wegen Urheberrecht werden moderne Gedichte hier beschrieben, nicht zitiert. // Turska poezija 20. st. raskinula je s divanskim i strogim narodnim metrima. Nazım Hikmet (1902–1963): slobodan, ritmičan stih sa stepenastim redovima, društvene i političke teme i lične ljubavne pjesme; zbog političkih stavova mnogo godina u zatvoru; 1951. napustio zemlju, umro 1963. u Moskvi; državljanstvo oduzeto 1959, vraćeno 2009; čita se iz različitih perspektiva, danas dio kanona. Attila İlhan (1925–2005): pjesnik, romanopisac, esejist; lirski, urbani, melanholični ton i društvene teme; neke pjesme postale su pjesme za pjevanje. Garip (od 1941: Orhan Veli, Oktay Rifat, Melih Cevdet) – svakodnevni jezik umjesto metra i rime; Drugi novi (1950-ih: Cemal Süreya, Edip Cansever, Turgut Uyar, İlhan Berk) – smjele slike, otvoreno značenje. Zbog autorskih prava moderne pjesme se ovdje opisuju, ne citiraju.',
    x: [
      M('word_matching', [['Nazım Hikmet', '1902–1963, free verse, social themes // freier Vers // slobodni stih, društvene teme'], ['Attila İlhan', '1925–2005, poet and novelist // Dichter und Romancier // pjesnik i romanopisac'], ['Garip', '1941, everyday language // Alltagssprache // svakodnevni jezik'], ['İkinci Yeni', '1950s, bold imagery // kühne Bilder // smjele slike']]),
      C('mc_comprehension', 'Why are modern poems not quoted in this lesson? // Warum keine Zitate? // Zašto nema citata?', ['because they are protected by copyright // Urheberrecht // zbog autorskih prava', 'because they are too easy // zu einfach // jer su prelake', 'because they are lost // verloren // jer su izgubljene'], 0),
      C('true_false', 'According to the text, Nazım Hikmet\'s citizenship was restored in 2009. // 2009 zurückgegeben? // Vraćeno 2009?', TF, 0),
      K('word_categorization', [['Garip akımı', ['gündelik dil', 'ölçü ve uyağı reddetmek', 'Orhan Veli']], ['İkinci Yeni', ['cesur imgeler', 'anlam kapalılığı', 'Cemal Süreya']]]),
      W('open_question', 'Choose one modern poet or movement from the text and explain in 80–100 words what was new about them. Use only information from the text or facts you are sure of, and hedge any evaluation. // Was war neu? // Šta je bilo novo?', 80, 100, 'Garip akımı, 1941\'de Orhan Veli, Oktay Rifat ve Melih Cevdet\'in ortak kitabıyla ortaya çıktı. Bu şairler, geleneksel ölçüyü, uyağı ve "şairane" sayılan süslü kelimeleri reddettiler. Onlara göre şiir, sokaktaki insanın diliyle, gündelik hayatın küçük ayrıntılarıyla yazılabilirdi. Şiirlerinde mizaha ve sade bir söyleyişe yer vermeleri, döneminde hem büyük ilgi hem de sert eleştiri topladı. Bence bu akımın en önemli katkısı, şiiri herkes için daha ulaşılabilir kılmasıdır.', ['what was new // was neu war // šta je novo', 'hedged evaluation // vorsichtige Bewertung // oprezna ocjena']),
    ],
  },
  9: {
    i: 'Speaking: reciting and commenting – read an original example poem aloud with good phrasing (durak, stress, pauses), then give a short commentary. // Sprechen: vortragen und kommentieren. // Govor: recitovanje i komentar.',
    v: [
      n('okuyuş', 'reading|recitation (manner) // der Vortrag|die Lesart // način čitanja|recitacija'),
      ph('ezberden okumak', 'to recite from memory // auswendig vortragen // recitovati napamet'),
      n('vurgulama', 'emphasising|stressing // die Betonung // naglašavanje'),
    ],
    s: [
      s('Oyuncunun okuyuşu, şiire bambaşka bir derinlik kattı.', 'The actor\'s reading gave the poem a completely different depth. // Der Vortrag verlieh Tiefe. // Glumčevo čitanje dalo je pjesmi sasvim drugačiju dubinu.', 'okuyuşu'),
      s('Öğrenciler, sevdikleri bir şiiri ezberden okudu.', 'The students recited a poem they liked from memory. // Trugen auswendig vor. // Učenici su napamet recitovali pjesmu koja im se sviđa.', 'ezberden okudu'),
      s('Yanlış kelimeyi vurgulamak, dizenin anlamını değiştirebilir.', 'Stressing the wrong word can change the meaning of the line. // Falsche Betonung. // Naglašavanje pogrešne riječi može promijeniti značenje stiha.', 'vurgulamak'),
    ],
    x: [
      P('read_aloud', { t: 'Sessiz sokaklarda sabah serinliği, / Valizimde annemin sesi. / Gidiyorum, ardımda bir rüzgâr, / Söyle, kim kalır geride?' }),
      P('presentation', { q: 'After reading the poem aloud, comment on it for about 60 seconds: theme, one image, one sound effect and how you chose your pauses. // Kommentiere das Gedicht. // Komentariši pjesmu.', m: 'Okuduğum şiir, bir ayrılık anını anlatıyor. Şiirin en güçlü imgesi bence "Valizimde annemin sesi" dizesi; çünkü bir valize ses sığmaz, ama şair annesinin sözlerini yanında taşıdığını böyle anlatıyor. İlk dizedeki "s" sesleri, rüzgâr gibi bir etki yaratıyor; bu yüzden o dizeyi yavaş ve alçak sesle okudum. "Gidiyorum" kelimesinden sonra kısa bir duraklama yaptım, çünkü karar anının ağırlığını hissettirmek istedim. Son dizeyi ise soru tonlamasıyla, ama cevap beklemeden okudum; şiir orada açık kalıyor.', e: ['theme // Thema // tema', 'image and sound // Bild und Klang // slika i zvuk', 'reading choices // Vortragsentscheidungen // izbori pri čitanju'] }),
      C('mc_comprehension', 'Where would a reader best pause in "Gidiyorum, ardımda bir rüzgâr"? // Wo pausieren? // Gdje zastati?', ['after "Gidiyorum" (at the comma) // nach „Gidiyorum“ // nakon „Gidiyorum“', 'after "bir" // nach „bir“ // nakon „bir“', 'nowhere // nirgends // nigdje'], 0),
      R('guided_conversation', 'Poetry club: after your reading, a member asks about your interpretation and your reading choices. Answer and ask for their view. // Fragen im Lyrikclub. // Pitanja u pjesničkom klubu.', [
        ['Kulüp üyesi', 'Son dizeyi neden yükselen bir tonla değil de alçak sesle okudun?', 'Why did you read the last line in a low voice rather than with a rising tone? // Warum leise? // Zašto si posljednji stih pročitao tiho, a ne uzlaznom intonacijom?'],
        ['Sen', '…', true],
        ['Kulüp üyesi', 'Sence bu şiir yalnızca bir yerden ayrılmayı mı anlatıyor?', 'Do you think this poem is only about leaving a place? // Nur über das Weggehen? // Misliš li da ova pjesma govori samo o odlasku iz nekog mjesta?'],
        ['Sen', '…', true],
      ]),
      C('reverse_translation', 'Stressing the wrong word can change the meaning of a line. // Falsche Betonung ändert die Bedeutung. // Pogrešan naglasak mijenja značenje.', ['Yanlış kelimeyi vurgulamak, dizenin anlamını değiştirebilir.', 'Yanlış kelime, dizeyi vurgular.', 'Dize, kelimenin anlamını yanlış vurgular.'], 0),
    ],
  },
  10: {
    i: 'Chapter review: poetry terms, Yunus Emre, poetic syntax and -cAsInA, metre and rhyme, modern poets, reciting. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Şiir, dilin en az kelimeyle en çok şeyi söyleme denemesidir.', 'Poetry is language\'s attempt to say the most with the fewest words. // Mit den wenigsten Worten das meiste sagen. // Poezija je pokušaj jezika da s najmanje riječi kaže najviše.', 'Şiir'),
    ],
    x: [
      M('word_matching', [['redif', 'repeated element after rhyme // Wiederholung nach Reim // ponavljanje iza rime'], ['tekke', 'Sufi lodge // Derwischkloster // tekija'], ['yergi', 'satire // Satire // satira'], ['koşma', 'folk verse form // volkstümliche Form // narodni oblik'], ['izlek', 'theme // Thema // tema']]),
      K('word_categorization', [['divan', ['gazel', 'beyit', 'aruz', 'vezin']], ['folk // Volk // narodno', ['koşma', 'mani', 'hece ölçüsü', 'saz']], ['modern', ['serbest şiir', 'Garip', 'İkinci Yeni']]]),
      Z('multiple_blanks', 'Onu deli___ sevdi. · "Gelin tanış ol___" · Hece ölçüsünde yedi heceli dizelerde durak genellikle 4 + ___ olur.', ['cesine :: cesine,ce,lerce', 'alım :: alım,duk,acak', '3 :: 3,4,5']),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Şiir, dilin en az kelimeyle en çok şeyi söyleme denemesidir.', { a: 'Şiir, dilin en az kelimeyle en çok şeyi söyleme denemesidir.' }),
      W('story', 'Creative writing: write your own short poem in Turkish (8–12 lines, 40–80 words) on a theme of your choice (city, migration, a person, a season). Use at least one -cAsInA/-AsIyA form, one inversion and one sound effect (alliteration or rhyme). Then add two sentences explaining your choices. // Schreibe ein eigenes Gedicht. // Napiši vlastitu pjesmu.', 40, 80, 'Köprü\n\nDeli gibi akıyor nehir,\nTaşlar susuyor, ben susuyorum.\nKöprünün üstünde bir çocuk,\nUçarcasına koşuyor dün ile yarın arasında.\nBekliyorum seni,\nSisli sabahların serinliğinde.\n\nAçıklama: Şiirde "uçarcasına" biçimiyle çocuğun hızını ve neşesini vurgulamak istedim. "Bekliyorum seni" devrik cümlesiyle bekleyişin duygusunu öne çıkardım; son dizedeki "s" sesleri ise sabahın sessizliğini hissettiriyor.', ['-cAsInA form // -cAsInA-Form // oblik -cAsInA', 'inversion // Inversion // inverzija', 'sound effect // Klangeffekt // zvučni efekat', 'explanation // Erklärung // objašnjenje'], { rubric: ['task', 'vocabulary', 'grammar', 'coherence'] }),
    ],
  },
};
module.exports = fin(ch);
