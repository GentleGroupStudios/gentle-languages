// C1 c07 Usmena tradicija – Oral tradition. Hasanaginica is anonymous folk poetry (public domain); only two opening lines are cited.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Oral literature: ballad, epic, lyric, guslar, decasyllable. // Mündliche Literatur: Ballade, Epos, Lyrik, Guslar, Zehnsilber. // Sözlü edebiyat: balad, destan, lirik, guslar, onlu hece ölçüsü.',
    r: 'stih kitica refren epitet narodna-pjesma predanje',
    v: [
      n('balada', 'f', 'balade', 'ballad // die Ballade // balad'),
      n('epika', 'f', null, 'epic poetry // die Epik // destan şiiri|epik'),
      n('lirika', 'f', null, 'lyric poetry // die Lyrik // lirik şiir'),
      n('usmena književnost', 'f', null, 'oral literature // die mündliche Literatur // sözlü edebiyat'),
      n('guslar', 'm', 'guslari', 'guslar (singer of epic songs to the gusle) // der Guslar (Epensänger) // guslar (gusle eşliğinde destan okuyan)'),
      n('gusle', 'f', null, 'gusle (one-stringed folk instrument) // die Gusle // gusle (tek telli halk çalgısı)', { n: 'Plural form, singular meaning: gusle su … // Pluralform. // Çoğul biçim.' }),
      n('deseterac', 'm', null, 'decasyllable (ten-syllable line of epic poetry) // der Zehnsilber // onlu hece ölçüsü'),
      n('kazivač', 'm', 'kazivači', 'oral performer|informant (who recites folk texts) // der Erzähler|Gewährsmann // anlatıcı|kaynak kişi', { n: 'Feminine: kazivačica. // Weiblich: kazivačica. // Dişil: kazivačica.' }),
      n('zapisivač', 'm', 'zapisivači', 'collector|recorder (of folk texts) // der Aufzeichner|Sammler // derleyici'),
      v('epski', 'adjective', 'epic // episch // destansı', { f: { f: 'epska', n: 'epsko' } }),
    ],
    s: [
      s('Guslar je uz gusle pjevao epske pjesme u desetercu.', 'The guslar sang epic songs in decasyllables to the gusle. // Der Guslar sang zur Gusle epische Lieder im Zehnsilber. // Guslar, gusle eşliğinde onlu hece ölçüsüyle destanlar söylerdi.', 'desetercu'),
      s('Isti tekst zapisivači su bilježili od različitih kazivača, pa postoje brojne varijante.', 'Collectors recorded the same text from different performers, so there are numerous variants. // Sammler zeichneten denselben Text bei verschiedenen Erzählern auf, daher gibt es viele Varianten. // Derleyiciler aynı metni farklı anlatıcılardan kaydettiği için birçok varyant vardır.', 'kazivača'),
    ],
    xa: 'o1 t1',
    x: [
      M('definition_matching', [['balada', 'kratka pjesma s tragičnom pričom i jakim osjećanjima'], ['epika', 'duže pjesme o junacima i događajima'], ['lirika', 'pjesme koje izražavaju osjećanja'], ['deseterac', 'stih od deset slogova']], { i: I3.def }),
      K('word_categorization', [['people // Personen // kişiler', ['guslar', 'kazivač', 'zapisivač']], ['genres // Gattungen // türler', ['balada', 'epika', 'lirika']], ['form // Form // biçim', ['deseterac', 'stih', 'refren']]]),
      C('vocabulary_in_context', 'Čovjek koji sakuplja i zapisuje narodne pjesme je ___.', ['zapisivač', 'guslar', 'kazivač'], 0),
      I('vocabulary_recall', 'Bosnian word for “oral literature”: // Bosnisch für „mündliche Literatur“: // “Sözlü edebiyat” Boşnakça:', 'usmena književnost'),
    ],
  },
  2: {
    i: 'Read about the ballad “Hasanaginica”, one of the most translated works of South Slavic folk poetry. // Lies über die Ballade „Hasanaginica“. // “Hasanaginica” baladı hakkında okuyun.',
    v: [
      n('labud', 'm', 'labudovi', 'swan // der Schwan // kuğu'),
      n('gora', 'f', 'gore', 'mountain forest|wooded mountain (poetic) // der Bergwald (poetisch) // dağ ormanı (şiirsel)', { reg: 'literary' }),
      n('stid', 'm', null, 'shame|modesty // die Scham // utanç|haya'),
    ],
    rd: rd2('Hasanaginica – balada koja je obišla svijet', 'culture',
      'Balada „Hasanaginica“ nastala je u usmenoj tradiciji, a prvi put je objavljena 1774. godine u knjizi „Put po Dalmaciji“ italijanskog putopisca Alberta Fortisa. Već nekoliko godina kasnije preveo ju je Johann Wolfgang Goethe, pa je pjesma postala poznata u cijeloj Evropi.\n\nPjesma počinje čuvenim pitanjem: „Što se bijeli u gori zelenoj? / Al’ su snijezi, al’ su labudovi?“ Odgovor je neočekivan – nije ni snijeg ni labudovi, nego šator ranjenog Hasan-age. Takav početak, u kojem se pitanje postavlja pa odbacuje, zove se slavenska antiteza.\n\nRadnja je tragična. Ranjeni Hasan-aga čeka da ga obiđe supruga, ali ona iz stida ne dolazi. Aga to shvati kao uvredu i otjera je. Njen brat je zatim udaje za drugog, a Hasanaginica, rastavljena od svoje djece, umire od tuge.\n\nVećina tumača ističe da je pjesma priča o sukobu između ličnih osjećanja i strogih društvenih pravila. Niko u njoj nije potpuno kriv, a ipak svi gube. Možda je upravo zato balada i danas tako snažna: ne nudi negativca, nego tragediju nesporazuma.',
      [['šator', 'tent // das Zelt // çadır'], ['ranjen', 'wounded // verwundet // yaralı'], ['obići', 'to visit (someone) // besuchen // ziyaret etmek'], ['otjerati', 'to drive away|to send away // vertreiben|wegschicken // kovmak'], ['nesporazum', 'misunderstanding // das Missverständnis // yanlış anlama']],
      [
        qi('Šta tekst ističe kao suštinu balade?', ['tragediju nesporazuma između osjećanja i društvenih pravila', 'pobjedu junaka u ratu', 'opis prirode'], 0),
        qs('Ko je prvi objavio baladu?', ['Alberto Fortis, 1774. godine', 'Goethe, 1900. godine', 'Vuk Karadžić, 1814. godine'], 0),
        qm('Šta je „slavenska antiteza“ prema tekstu?', ['postavljanje pitanja s pretpostavkama koje se zatim odbacuju', 'pjesma bez stihova', 'sukob dva naroda'], 0),
        qt('Hasanaginica ne obilazi muža zbog stida.', 0),
        qv('„Otjerati“ nekoga znači …', ['natjerati ga da ode', 'pozvati ga u goste', 'izliječiti ga'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the plot of the ballad. // Ordne die Handlung. // Baladın olay örgüsünü sıralayın.', 'Hasan-aga leži ranjen u šatoru. || Supruga ga iz stida ne obilazi. || Aga je otjera. || Brat je udaje za drugog. || Hasanaginica umire od tuge.'),
      C('main_idea', I3.imp, ['There is no single villain – everyone loses. // Es gibt keinen Bösewicht – alle verlieren. // Tek bir kötü yok – herkes kaybediyor.', 'The brother is the only guilty one. // Nur der Bruder ist schuld. // Tek suçlu kardeş.', 'The ballad has a happy ending. // Glückliches Ende. // Mutlu son.'], 0),
      C('contextual_vocabulary', '„Al’ su snijezi, al’ su labudovi?“ – riječ „al’“ ovdje znači …', ['ili (jesu li … ili …)', 'ali (suprotnost)', 'sve'], 0),
    ],
  },
  3: {
    i: 'Poetic language: inversion and epithets (bijela kula, sivi soko). // Poetische Sprache: Inversion und Epitheta. // Şiir dili: devrik yapı ve sıfatlar.',
    r: 'inverzija',
    v: [
      n('stalni epitet', 'm', 'stalni epiteti', 'fixed epithet // das stehende Beiwort // kalıplaşmış sıfat'),
      n('slavenska antiteza', 'f', null, 'Slavic antithesis (question – rejected options – answer) // die slawische Antithese // Slav antitezi'),
    ],
    s: [
      s('„Bijela kula“ i „sivi soko“ su stalni epiteti narodne poezije.', '“White tower” and “grey falcon” are fixed epithets of folk poetry. // „Weißer Turm“ und „grauer Falke“ sind stehende Beiwörter. // “Ak kule” ve “boz şahin” halk şiirinin kalıplaşmış sıfatlarıdır.', 'stalni epiteti'),
      s('Zelena je gora i studena voda.', 'Green is the mountain and cold the water. // Grün ist der Bergwald und kalt das Wasser. // Yeşil dağ, soğuk su.', 'Zelena je gora', { reg: 'literary' }),
    ],
    g: gn('bs-g-poetic-language', 'Oral and poetic language uses: inversion (adjective or possessive after the noun: majka njegova, gora zelena; verb at the end); fixed epithets (bijela kula, sivi soko, ljuta rana, crna zemlja); diminutives and hypocoristics (dragi, majčica, sunašce); the Slavic antithesis (question → wrong guesses → true answer); repetition and parallelism; the decasyllable with a caesura after the fourth syllable (Što se bijeli || u gori zelenoj). In modern prose, inversion sounds deliberately archaic or solemn. // Poetische Sprache: Inversion (majka njegova, gora zelena), stehende Beiwörter (bijela kula, sivi soko), Diminutive, slawische Antithese, Wiederholung, Zehnsilber mit Zäsur nach der 4. Silbe. In moderner Prosa wirkt Inversion archaisch oder feierlich. // Şiir dili: devrik yapı (majka njegova, gora zelena), kalıp sıfatlar (bijela kula, sivi soko), küçültmeler, Slav antitezi, tekrar, 4. heceden sonra duraklı onlu ölçü. Çağdaş düzyazıda devrik yapı eski ya da ağırbaşlı durur.',
      [['Plače majka, plače sestra mila.', 'The mother weeps, the dear sister weeps. // Es weint die Mutter, es weint die liebe Schwester. // Anne ağlıyor, sevgili kız kardeş ağlıyor.']]),
    xa: 'o0 t0',
    x: [
      I('sentence_transformation', 'Neutral word order: “Majka njegova plakaše tiho.” → // Neutrale Wortstellung: // Olağan sözdizimi:', 'Njegova majka je tiho plakala.'),
      M('word_matching', [['bijela', 'kula'], ['sivi', 'soko'], ['ljuta', 'rana'], ['crna', 'zemlja']], { i: 'Match the fixed epithet with its noun. // Ordne das stehende Beiwort zu. // Kalıp sıfatı ismiyle eşleştirin.' }),
      C('correct_sentence_selection', 'Which line shows inversion? // Welcher Vers zeigt Inversion? // Hangi dizede devrik yapı var?', ['Ode majka dvoru bijelome.', 'Majka je otišla kući.', 'Majka ide kući.'], 0),
      C('identify_spoken_word', 'Where is the caesura? “Što se bijeli | u gori zelenoj” – after how many syllables? // Wo ist die Zäsur? // Durak nerede?', ['after 4 // nach 4 // 4’ten sonra', 'after 5 // nach 5 // 5’ten sonra', 'after 6 // nach 6 // 6’dan sonra'], 0, { a: 'Što se bijeli u gori zelenoj?' }),
    ],
  },
  4: {
    i: 'Listen to an invented radio programme about the sevdalinka. // Hör eine erfundene Radiosendung über die Sevdalinka. // Sevdalinka üzerine uydurma bir radyo programı dinleyin.',
    r: 'sevdalinka sevdah ceznja dert',
    v: [
      v('pjevati iz duše', 'phrase', 'to sing from the heart // aus tiefster Seele singen // içten söylemek'),
    ],
    s: [
      s('Sevdalinka se ne pjeva glasno, nego iz duše, s čežnjom i mjerom.', 'A sevdalinka is not sung loudly, but from the heart, with longing and restraint. // Eine Sevdalinka singt man nicht laut, sondern aus der Seele, mit Sehnsucht und Maß. // Sevdalinka yüksek sesle değil, içten, özlemle ve ölçüyle söylenir.', 'čežnjom'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'According to the guest, what is essential in performing a sevdalinka? // Was ist laut Gast wesentlich? // Konuğa göre sevdalinka söylemede esas olan ne?', ['restraint and feeling, not vocal power // Maß und Gefühl, nicht Stimmgewalt // ses gücü değil, ölçü ve duygu', 'speed // Tempo // hız', 'a large orchestra // ein großes Orchester // büyük bir orkestra'], 0, { i: LISTEN, a: 'Ovo je izmišljena radijska emisija. Voditelj: Uz nas je danas muzička urednica koja već dvadeset godina sakuplja stare snimke sevdalinki. Šta je, po Vama, srž sevdaha? Urednica: Mjera. Sevdalinka nije pjesma za pokazivanje glasa. Pjeva se tiho, iz duše, s čežnjom koja se ne izgovara do kraja. Stari pjevači su govorili da dert treba osjetiti, a ne vikati. Voditelj: A mladi izvođači? Urednica: Neki je osvježavaju džezom ili elektronskom muzikom. To je u redu, sve dok ne izgubi tu tihu tugu.' }),
      C('speaker_intention', 'What is the editor’s attitude to modern versions? // Haltung zu modernen Versionen? // Modern yorumlara tutumu?', ['open, with one condition // offen, mit einer Bedingung // bir koşulla açık', 'completely against // völlig dagegen // tamamen karşı', 'indifferent // gleichgültig // kayıtsız'], 0, { a: 'Neki je osvježavaju džezom ili elektronskom muzikom. To je u redu, sve dok ne izgubi tu tihu tugu.', i: I3.tone }),
      Z('listen_complete', 'Stari pjevači su govorili da ___ treba osjetiti, a ne ___.', ['dert', 'vikati'], 'The old singers said that sorrow should be felt, not shouted. // Kummer soll man fühlen, nicht schreien. // Eski şarkıcılar derdin hissedilmesi, bağırılmaması gerektiğini söylerdi.', { i: LISTEN, a: 'Stari pjevači su govorili da dert treba osjetiti, a ne vikati.' }),
    ],
  },
  5: {
    i: 'Read an invented legend about a spring and a bridge, written in the style of oral tradition. // Lies eine erfundene Legende im Stil der Volksüberlieferung. // Halk anlatısı üslubunda yazılmış uydurma bir efsane okuyun.',
    r: 'legenda vila vrelo',
    v: [
      vb('kazivati', 'kazujem,kazuju,kazivao', 'to tell|to narrate (traditional) // erzählen (überliefert) // anlatmak (geleneksel)', { reg: 'literary' }),
      v('davno, davno', 'phrase', 'long, long ago // vor langer, langer Zeit // çok çok eskiden'),
    ],
    rd: rd2('Legenda o Djevojačkom vrelu', 'story',
      FIC + ' (Legenda je napisana za ovaj kurs po uzoru na narodna predanja.)\n\nKazuju stari da je davno, davno, ispod planine bilo selo bez vode. Ljeti bi presušili svi potoci, pa su žene po vodu išle pola dana, do rijeke u dolini.\n\nU selu je živjela djevojka po imenu Zlata. Jedne noći usnila je ženu u bijelom koja joj reče: „Gdje tvoja suza padne, tu će voda izaći.“ Zlata se probudi, ode pod stijenu iznad sela i zaplaka nad sudbinom svog sela. Kad prva suza pade na kamen, kamen se raspuče i iz njega poteče bistra, studena voda.\n\nSeljani su vrelo prozvali Djevojačkim, a pored njega podigli mali kameni most, da svako ko prolazi može zastati i napiti se. Kažu da voda ni u najvećoj suši nije presušila.\n\nA stari dodaju i ovo: ko se napije s Djevojačkog vrela, a ne kaže hvala, tome će se voda u ustima pretvoriti u suzu. Zato djeca i danas, prije nego što piju, tiho kažu: „Hvala ti, Zlata.“',
      [['presušiti', 'to dry up // austrocknen // kurumak'], ['usniti', 'to dream (literary) // träumen (literarisch) // rüyasında görmek'], ['raspući se', 'to crack open // aufbrechen|zerspringen // yarılmak'], ['bistar', 'clear (water) // klar // berrak'], ['suša', 'drought // die Dürre // kuraklık']],
      [
        qi('Šta legenda objašnjava?', ['porijeklo imena i običaja vezanog za jedno vrelo', 'kako se gradi most', 'zašto je planina visoka'], 0),
        qs('Šta je žena u bijelom rekla Zlati u snu?', ['da će voda izaći gdje padne njena suza', 'da mora otići iz sela', 'da će naći zlato'], 0),
        qm('Koji glagolski oblik dominira u drugom pasusu?', ['aorist (reče, ode, zaplaka, pade)', 'futur', 'imperativ'], 0),
        qt('Prema legendi, vrelo presuši u velikoj suši.', 1),
        qv('„Kazuju stari“ je tipičan početak …', ['narodnog predanja', 'naučnog rada', 'službenog rješenja'], 0),
      ]),
    x: [
      C('main_idea', 'Why does the legend end with the children’s custom? // Warum endet die Legende mit dem Brauch der Kinder? // Efsane neden çocukların adetiyle bitiyor?', ['to link the old story with present-day life // um die alte Geschichte mit heute zu verbinden // eski hikâyeyi bugünle bağlamak için', 'to warn about pollution // um vor Verschmutzung zu warnen // kirliliğe karşı uyarmak için', 'to name the author // um den Autor zu nennen // yazarı adlandırmak için'], 0),
      K('word_categorization', [['typical of legends // typisch für Legenden // efsaneye özgü', ['Kazuju stari …', 'davno, davno', 'žena u bijelom', 'objašnjenje imena mjesta']], ['typical of news // typisch für Nachrichten // habere özgü', ['prema podacima općine', 'u ponedjeljak u 10 sati', 'izjavio je portparol', 'tačan broj stanovnika']]]),
    ],
  },
  6: {
    i: '“Što se bijeli …”: the Slavic antithesis and the decasyllable as building blocks. // „Što se bijeli …“: slawische Antithese und Zehnsilber. // “Što se bijeli …”: Slav antitezi ve onlu ölçü.',
    r: 'slavenska-antiteza deseterac',
    v: [
      n('cezura', 'f', 'cezure', 'caesura // die Zäsur // durak (dizede)'),
      n('slog', 'm', 'slogovi', 'syllable // die Silbe // hece', { id: 'slog-c1' }),
    ],
    s: [
      s('U desetercu cezura dolazi poslije četvrtog sloga.', 'In the decasyllable the caesura comes after the fourth syllable. // Im Zehnsilber kommt die Zäsur nach der vierten Silbe. // Onlu ölçüde durak dördüncü heceden sonra gelir.', 'cezura'),
    ],
    g: gn('bs-g-poetic-language', 'The Slavic antithesis has three steps: (1) a question (Što se bijeli u gori zelenoj?), (2) guesses that are rejected (Al’ su snijezi, al’ su labudovi? Da su snijezi, već bi okopnili …), (3) the true answer (Nit’ su snijezi nit’ su labudovi, nego šator …). It creates suspense and draws an image from nature into the human story. The epic decasyllable has 10 syllables with a break after the 4th: Što se bije- | -li u gori zelenoj (4 + 6). // Slawische Antithese: Frage → verworfene Vermutungen → wahre Antwort; erzeugt Spannung. Zehnsilber: 4 + 6 Silben mit Zäsur. // Slav antitezi: soru → reddedilen tahminler → gerçek cevap; merak yaratır. Onlu ölçü: 4 + 6 hece, duraklı.',
      [['Nit’ je vjetar, nit’ je kiša pala, nego majka sina oplakala.', 'It was neither the wind nor rain that fell, but a mother weeping for her son. // Weder Wind noch Regen fiel, sondern eine Mutter beweinte ihren Sohn. // Ne rüzgârdı ne yağan yağmur; bir anne oğluna ağlamıştı.']]),
    xa: 'r0',
    x: [
      O('sentence_ordering', 'Order the three steps of a Slavic antithesis (original lines). // Ordne die drei Schritte (eigene Verse). // Üç adımı sıralayın (özgün dizeler).', 'Što se sjaji kraj vode studene? || Je li zvijezda, je li mjesec mladi? || Nit’ je zvijezda, nit’ je mjesec mladi, || nego ruho djevojke Zlate.'),
      C('correct_sentence_selection', 'Which line is a decasyllable (10 syllables)? // Welcher Vers hat 10 Silben? // Hangi dize on heceli?', ['Ode Zlata vodi na vrelo', 'Zlata ide', 'Zlata je jednog dana otišla do vrela pod planinom'], 0, { x: 'O-de Zla-ta | vo-di na vre-lo = 4 + 6 // 4 + 6 Silben // 4 + 6 hece' }),
      W('story', 'Write four original lines in the style of a Slavic antithesis about a modern scene (a tram, a phone, a city at night). // Schreib vier eigene Verse als slawische Antithese über eine moderne Szene. // Modern bir sahne üzerine Slav antitezi üslubunda dört özgün dize yazın.', 15, 40, 'Što se svijetli nasred Marijin-Dvora?\nJe li zvijezda, je li vatra živa?\nNit’ je zvijezda, nit’ je vatra živa,\nveć mobitel momka zaljubljena.', ck3('Question – rejected guesses – answer. // Frage – Vermutungen – Antwort. // Soru – tahminler – cevap.'), { rubric: ['task', 'vocabulary'] }),
    ],
  },
  7: {
    i: 'Culture: sevdah and the sevdalinka – the urban love song of Bosnia. // Kultur: Sevdah und Sevdalinka. // Kültür: sevdah ve sevdalinka.',
    r: 'izvodjac',
    v: [
      n('gradska pjesma', 'f', 'gradske pjesme', 'urban (town) song // das städtische Lied // kent şarkısı'),
    ],
    c: 'The sevdalinka is a traditional urban love song of Bosnia and Herzegovina, sung for centuries in the towns (kasabe and čaršije) by people of different backgrounds. Its name comes from sevdah, a Turkish loanword of Arabic origin that originally referred to melancholy and came to mean passionate love and longing. Typical themes are unfulfilled love, longing, beauty and loss; the melodies are slow and ornamented, traditionally accompanied by the saz and later by the accordion and small ensembles. Among the best-known 20th-century performers are Himzo Polovina, Zaim Imamović and Safet Isović. Since the 2000s, many younger musicians have reinterpreted sevdalinke with jazz, rock or electronic music. Sevdah is often described as a mood that is hard to translate: something between love, sadness and a quiet joy in that sadness. (Facts to be checked by a reviewer.) // Die Sevdalinka ist ein traditionelles städtisches Liebeslied aus BiH, seit Jahrhunderten in den Städten von Menschen unterschiedlicher Herkunft gesungen. Der Name kommt von sevdah, einem türkischen Lehnwort arabischen Ursprungs, das ursprünglich Melancholie bedeutete und dann leidenschaftliche Liebe und Sehnsucht. Themen: unerfüllte Liebe, Sehnsucht, Schönheit, Verlust; langsame, verzierte Melodien, traditionell mit Saz, später Akkordeon und kleine Ensembles. Bekannte Interpreten des 20. Jh.: Himzo Polovina, Zaim Imamović, Safet Isović. Seit den 2000ern interpretieren junge Musiker Sevdalinke mit Jazz, Rock oder Elektronik neu. Sevdah gilt als schwer übersetzbare Stimmung zwischen Liebe, Trauer und stiller Freude an dieser Trauer. (Noch zu prüfen.) // Sevdalinka, Bosna-Hersek’in geleneksel kent aşk şarkısıdır; yüzyıllardır kasaba ve çarşılarda farklı kökenlerden insanlar tarafından söylenir. Adı, Arapça kökenli Türkçe sevda sözcüğünden gelir; aslında melankoli anlamına gelirken tutkulu aşk ve özlem anlamını kazanmıştır. Konuları karşılıksız aşk, özlem, güzellik ve kayıptır; ezgiler yavaş ve süslüdür, geleneksel olarak saz, sonra akordeon ve küçük topluluklarla çalınır. 20. yüzyılın tanınmış icracıları arasında Himzo Polovina, Zaim Imamović ve Safet Isović vardır. 2000’lerden beri genç müzisyenler sevdalinkaları caz, rock ya da elektronik müzikle yeniden yorumluyor. Sevdah çoğu zaman çevrilmesi zor bir ruh hâli olarak anlatılır: aşk, hüzün ve o hüzündeki sessiz sevinç arasında bir şey. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Sevdalinka je gradska pjesma koju su stoljećima pjevali ljudi različitog porijekla.', 'The sevdalinka is an urban song sung for centuries by people of different backgrounds. // Die Sevdalinka ist ein städtisches Lied, das seit Jahrhunderten Menschen unterschiedlicher Herkunft singen. // Sevdalinka, yüzyıllardır farklı kökenlerden insanların söylediği bir kent şarkısıdır.', 'gradska pjesma'),
    ],
    xa: 'r0 t0',
    x: [
      C('specific_information', 'Where does the word sevdah come from, according to the note? // Woher kommt das Wort? // Sözcük nereden geliyor?', ['Turkish, of Arabic origin // aus dem Türkischen, arabischen Ursprungs // Arapça kökenli Türkçe', 'Latin // Latein // Latince', 'German // Deutsch // Almanca'], 0),
      C('true_false', 'The sevdalinka was sung only by one community. // Nur eine Gemeinschaft sang sie. // Yalnızca bir topluluk söylerdi.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      C('multiple_choice_translation', 'Best English rendering of “dert”: // Beste Wiedergabe von „dert“: // “dert”in en iyi karşılığı:', ['sorrow, grief // Kummer // keder', 'debt // Schuld (Geld) // borç', 'door // Tür // kapı'], 0),
    ],
  },
  8: {
    i: 'Write a legend (220–300 words) in the style of oral tradition, about a real or invented place. // Schreib eine Legende (220–300 Wörter) im Stil der Volksüberlieferung. // Halk anlatısı üslubunda bir efsane yazın (220–300 kelime).',
    v: [
      v('od tada', 'phrase', 'since then|from then on // seitdem // o zamandan beri', { id: 'od-tada-c1' }),
      v('kažu da', 'phrase', 'they say that // man sagt, dass // derler ki'),
    ],
    s: [
      s('Od tada, kažu, na tom mjestu nikad ne pada snijeg.', 'Since then, they say, it never snows in that place. // Seitdem, so sagt man, schneit es dort nie. // Derler ki o zamandan beri orada hiç kar yağmaz.', 'Od tada'),
    ],
    xa: 't0',
    x: [
      W('story', 'Write a legend (220–300 words) explaining the name or a custom of a place (real or invented; if real, say it is your own legend, not a recorded one). Use: a traditional opening (Kazuju stari …), aorist for the events, one supernatural element, a closing that links the story with today (Od tada …, I danas …). // Schreib eine Legende (220–300 Wörter). Bei echten Orten: als eigene Legende kennzeichnen. // Bir efsane yazın (220–300 kelime). Gerçek yerse, kendi efsaneniz olduğunu belirtin.', 220, 300,
        'Legenda o Tihom jezeru (izmišljena legenda)\n\nKazuju stari da je u dolini ispod Sive planine nekad bilo veliko selo, puno vike i svađe. Komšije se nisu pozdravljale, braća nisu dijelila hljeb, a djeca su od malih nogu učila da je glasniji uvijek u pravu.\n\nJednog jesenjeg dana dođe u selo starac s praznom torbom i zamoli za čašu vode. Niko mu ne otvori vrata. Samo mala Emina, kći siromašne udovice, iznese mu vodu u drvenoj čaši. Starac popi, nasmija se i reče: „Ko umije šutjeti kad treba, taj će čuti ono što drugi ne čuju.“\n\nTe noći poče kiša kakvu niko nije pamtio. Padala je sedam dana i sedam noći, a kad prestade, sela više nije bilo. Na njegovom mjestu stajalo je jezero, mirno kao ogledalo. Spasile su se samo Emina i njena majka, jer su te noći, po starčevom savjetu, otišle na brdo.\n\nOd tada se jezero zove Tiho. Kažu da se ni u najjačem vjetru na njemu ne digne talas. A ribari i danas pričaju da se, kad se dugo i potpuno šuti, iz dubine čuje kako neko tiho govori hvala.',
        ck3('Traditional opening, aorist, supernatural element, link to today. // Traditioneller Anfang, Aorist, Übernatürliches, Bezug zu heute. // Geleneksel giriş, aorist, olağanüstü öğe, bugünle bağ.', 'fic', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Speaking: present a song (folk or modern) and its mood. // Stell ein Lied vor und seine Stimmung. // Bir şarkıyı ve havasını tanıtın.',
    v: [
      v('ostavlja utisak', 'phrase', 'gives the impression|leaves an impression // wirkt|hinterlässt den Eindruck // izlenim bırakır'),
      v('dira me', 'phrase', 'it moves me|it touches me // es berührt mich // beni duygulandırıyor'),
    ],
    s: [
      s('Pjesma ostavlja utisak tihe tuge, a ipak me dira na neki radostan način.', 'The song gives an impression of quiet sadness, and yet it moves me in a joyful way. // Das Lied wirkt still traurig, und doch berührt es mich auf freudige Weise. // Şarkı sessiz bir hüzün izlenimi bırakıyor ama yine de beni neşeli bir şekilde duygulandırıyor.', 'ostavlja utisak'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present a song you love (from any tradition) in 2 minutes: background (only what you are sure of), theme and images (describe, don’t quote long lyrics), mood (ostavlja utisak …), why it moves you (dira me …), comparison with sevdah. // Stell ein Lied in 2 Minuten vor. Keine langen Liedzitate. // Sevdiğiniz bir şarkıyı 2 dakikada tanıtın. Uzun söz alıntısı yok.', m: 'Želim vam predstaviti jednu staru tursku pjesmu koju je pjevala moja nana. Ne znam tačno kada je nastala, ali zna se da je narodna. Govori o djevojci koja čeka momka koji je otišao daleko, preko mora. U pjesmi se stalno vraća slika prozora i mjeseca. Pjesma ostavlja utisak čežnje, ali bez očaja. Dira me zato što me podsjeća na nanin glas i na kuhinju u kojoj je pjevala. Kad sam prvi put čula sevdalinku, odmah sam prepoznala to isto osjećanje: tugu koja je na neki način lijepa.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      P('answer_spoken_question', { q: 'Answer: “Kako biste strancu objasnili riječ sevdah?” (3–4 sentences) // Wie würden Sie „sevdah“ erklären? // “Sevdah”ı bir yabancıya nasıl açıklarsınız?', m: 'Sevdah je teško prevesti jednom riječju. To je ljubav, ali ljubav pomiješana s čežnjom i tugom. Kad slušate sevdalinku, osjećate tugu, ali vam ta tuga na neki način prija. Možda je najbliže reći da je sevdah radost u tuzi.' }, { a: 'Kako biste strancu objasnili riječ sevdah?' }),
    ],
  },
  10: {
    i: 'Review: oral tradition, poetic language, aorist in legends. // Wiederholung: mündliche Tradition, poetische Sprache, Aorist. // Tekrar: sözlü gelenek, şiir dili, aorist.',
    r: '*', xm: 6,
    s: [
      s('Kazivač zastade, pogleda prema vrelu i nastavi priču.', 'The storyteller paused, looked towards the spring and went on with the story. // Der Erzähler hielt inne, blickte zur Quelle und erzählte weiter. // Anlatıcı durdu, pınara doğru baktı ve hikâyeye devam etti.', 'Kazivač'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Stih od deset slogova zove se ___.', ['deseterac', 'refren', 'cezura'], 0),
      C('correct_sentence_selection', 'Which is a fixed epithet? // Was ist ein stehendes Beiwort? // Hangisi kalıp sıfat?', ['sivi soko', 'brzi auto', 'novi telefon'], 0),
      I('sentence_transformation', 'Modern style: “Ode djevojka i ne vrati se.” → // Modern: // Çağdaş:', 'Djevojka je otišla i nije se vratila.'),
      C('synonym_selection', 'čežnja = ?', ['žudnja', 'mržnja', 'radnja'], 0, { i: I3.syn }),
      C('listen_select', 'What kind of text is this? // Was für ein Text ist das? // Bu ne tür bir metin?', ['the beginning of a legend // der Anfang einer Legende // bir efsanenin başı', 'a weather forecast // Wetterbericht // hava durumu', 'an official decision // ein Bescheid // resmî karar'], 0, { a: 'Kazuju stari da je davno, davno, ispod planine bilo selo bez vode.', i: LISTEN }),
    ],
  },
};
