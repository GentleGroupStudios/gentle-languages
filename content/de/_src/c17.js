const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'News sections: politics, economy, sport. // Haber bölümleri: siyaset, ekonomi, spor. // Rubrike vijesti: politika, ekonomija, sport.',
    v: [
      n('Politik', 'f', '(kein Plural)', 'politics // siyaset // politika'),
      n('Wirtschaft', 'f', 'die Wirtschaften', 'economy // ekonomi // ekonomija|privreda'),
      n('Regierung', 'f', 'die Regierungen', 'government // hükümet // vlada'),
      n('Wahl', 'f', 'die Wahlen', 'election|choice // seçim // izbori|izbor'),
      n('Partei', 'f', 'die Parteien', 'political party // parti // stranka'),
      n('Schlagzeile', 'f', 'die Schlagzeilen', 'headline // manşet // naslov (vijesti)'),
      n('Meldung', 'f', 'die Meldungen', 'news item|report // haber, bildiri // vijest|izvještaj'),
      n('Feuilleton', 'n', 'die Feuilletons', 'arts and culture section // kültür-sanat sayfası // kulturna rubrika'),
      vb('berichten über', 'berichtet über|berichtete über|hat berichtet über', 'to report on // hakkında haber yapmak // izvještavati o', { id: 'berichten-ueber' }),
      w('aktuell', 'adjective', 'current|up to date // güncel // aktuelan'),
    ],
    r: 'nachrichten zeitung sport',
    s: [
      s('Die Regierung hat ein neues Gesetz beschlossen.', 'The government has passed a new law. // Hükümet yeni bir yasa çıkardı. // Vlada je donijela novi zakon.', 'Regierung'),
      s('Ich lese morgens nur die Schlagzeilen.', 'In the morning I only read the headlines. // Sabahları sadece manşetleri okuyorum. // Ujutro čitam samo naslove.', 'Schlagzeilen'),
      s('Alle Zeitungen berichten über die Wahl in Österreich.', 'All the newspapers are reporting on the election in Austria. // Tüm gazeteler Avusturya\'daki seçimi haberleştiriyor. // Sve novine izvještavaju o izborima u Austriji.', 'berichten'),
    ],
    x: [
      K('word_categorization', [['Politik', ['die Wahl', 'die Partei', 'die Regierung']], ['Wirtschaft', ['die Inflation', 'die Börse', 'die Arbeitslosigkeit']], ['Sport', ['das Länderspiel', 'der Weltmeister', 'die Bundesliga']]]),
      M('word_matching', [['die Schlagzeile', 'headline // manşet // naslov'], ['die Partei', 'political party // parti // stranka'], ['die Wirtschaft', 'economy // ekonomi // ekonomija'], ['das Feuilleton', 'culture section // kültür sayfası // kulturna rubrika']]),
      C('vocabulary_in_context', 'Diese Nachricht ist von gestern, sie ist nicht mehr ___.', ['aktuell', 'öffentlich', 'seriös'], 0),
    ],
  },
  2: {
    i: 'Understanding headlines. // Manşetleri anlamak. // Razumijevanje naslova.',
    g: ['de-g-passive-past', 'Headlines and reports use the passive past a lot, often shortened: "Brücke gesperrt" = Die Brücke wurde gesperrt. "Bürgermeister wiedergewählt" = Der Bürgermeister wurde wiedergewählt. // Manşetler ve haberler sık sık geçmiş zaman edilgen yapıyı, çoğu zaman kısaltarak kullanır: "Brücke gesperrt" = Die Brücke wurde gesperrt. // Naslovi i izvještaji često koriste pasiv prošlog vremena, često skraćeno: "Brücke gesperrt" = Die Brücke wurde gesperrt.',
      [['Neues Schwimmbad eröffnet – Die Bürger wurden zum Fest eingeladen.', 'New swimming pool opened – residents were invited to the celebration. // Yeni yüzme havuzu açıldı – vatandaşlar kutlamaya davet edildi. // Otvoren novi bazen – građani su pozvani na proslavu.']]],
    v: [vb('sperren', 'sperrt|sperrte|hat gesperrt', 'to close off|to block // kapatmak (yol) // zatvoriti (put)|blokirati'), vb('festnehmen', 'nimmt fest|nahm fest|hat festgenommen', 'to arrest // gözaltına almak // uhapsiti')],
    r: 'schlagzeile meldung',
    rd: rd('Schlagzeilen verstehen', 'news', `
Lokalnachrichten vom Dienstag

A47 nach Unfall stundenlang gesperrt
Nach einem Unfall mit drei Lkw wurde die Autobahn A47 gestern zwischen Dorfen und Lindau für sechs Stunden gesperrt. Zwei Fahrer wurden leicht verletzt und ins Krankenhaus gebracht.

Taschendieb am Hauptbahnhof festgenommen
Ein 34-jähriger Mann wurde am Montagabend von der Bundespolizei festgenommen. Er hatte mehreren Reisenden die Geldbörse gestohlen. Die Beute wurde in seinem Rucksack gefunden.

Bürgermeisterin Haller wiedergewählt
Mit 58 Prozent der Stimmen wurde Petra Haller am Sonntag für weitere sechs Jahre im Amt bestätigt. Die Wahlbeteiligung lag bei 61 Prozent.

Neues Jugendzentrum eröffnet
Nach zwei Jahren Bauzeit wurde das Jugendzentrum „Hafen" am Wochenende eröffnet. Das Projekt wurde zur Hälfte von der Stadt und zur Hälfte von Spenden finanziert.

Hund rettet Familie aus brennendem Haus
In Bergheim wurde eine vierköpfige Familie in der Nacht zum Montag von ihrem Hund geweckt. Wenig später stand die Küche in Flammen. Alle konnten sich retten.`,
      [['die Beute', 'loot // ganimet, çalınan mal // plijen'], ['die Stimme', 'vote|voice // oy|ses // glas'], ['im Amt bestätigen', 'to re-elect // görevde onaylamak // potvrditi na funkciji'], ['die Wahlbeteiligung', 'voter turnout // seçime katılım // izlaznost na izbore'], ['die Spende', 'donation // bağış // donacija']],
      [
        q('specific_information', 'Wie lange war die A47 gesperrt?', ['sechs Stunden', 'zwei Tage', 'eine Stunde'], 0),
        q('mc_comprehension', 'Wer hat die Familie in Bergheim geweckt?', ['ihr Hund', 'die Feuerwehr', 'die Nachbarn'], 0),
        TF('Das Jugendzentrum wurde nur von der Stadt bezahlt.', false),
        q('specific_information', 'Wo wurde die Beute gefunden?', ['im Rucksack des Mannes', 'am Bahnsteig', 'in einem Auto'], 0),
      ]),
    x: [
      M('match_headings', [['Meldung 1', 'Verkehr'], ['Meldung 2', 'Kriminalität'], ['Meldung 3', 'Politik'], ['Meldung 4', 'Freizeit und Jugend']]),
      I('sentence_transformation', 'Schreiben Sie die Schlagzeile als ganzen Satz: „Taschendieb festgenommen"', ['Ein Taschendieb wurde festgenommen.', 'Der Taschendieb wurde festgenommen.']),
    ],
  },
  3: {
    i: 'Passive in the simple past: wurde + participle. // Geçmiş zaman edilgen: wurde + ortaç. // Pasiv u preteritu: wurde + particip.',
    g: ['de-g-passive-past', 'The passive in the Präteritum is formed with wurde (ich wurde, du wurdest, er wurde, wir wurden …) + past participle at the end: Die Brücke wurde 1990 gebaut. The agent can be added with von + dative (person): Das Bild wurde von Klimt gemalt; the means with durch: durch ein Feuer zerstört. With modal verbs: Die Straße musste gesperrt werden. // Präteritum edilgen yapı wurde (ich wurde, du wurdest, er wurde, wir wurden …) + sondaki ortaç ile kurulur: Die Brücke wurde 1990 gebaut. Eylemi yapan von + datif ile eklenir: Das Bild wurde von Klimt gemalt; araç durch ile: durch ein Feuer zerstört. Modal fiillerle: Die Straße musste gesperrt werden. // Pasiv u preteritu gradi se s wurde (ich wurde, du wurdest, er wurde, wir wurden …) + particip na kraju: Die Brücke wurde 1990 gebaut. Vršilac radnje dodaje se s von + dativ: Das Bild wurde von Klimt gemalt; sredstvo s durch: durch ein Feuer zerstört. S modalnim glagolima: Die Straße musste gesperrt werden.',
      [['Die Mostarer Brücke wurde 1993 zerstört und 2004 wieder aufgebaut.', 'The Mostar bridge was destroyed in 1993 and rebuilt in 2004. // Mostar Köprüsü 1993\'te yıkıldı ve 2004\'te yeniden inşa edildi. // Mostarski most je srušen 1993. i ponovo izgrađen 2004.']]],
    v: [vb('zerstören', 'zerstört|zerstörte|hat zerstört', 'to destroy // yıkmak, tahrip etmek // uništiti|srušiti'), vb('gründen', 'gründet|gründete|hat gegründet', 'to found // kurmak // osnovati')],
    r: 'bauen erfinden',
    s: [
      s('Die Brücke wurde 1990 gebaut.', 'The bridge was built in 1990. // Köprü 1990\'da inşa edildi. // Most je izgrađen 1990.', 'wurde'),
      s('Die Firma wurde 1876 von zwei Brüdern gegründet.', 'The company was founded in 1876 by two brothers. // Şirket 1876\'da iki kardeş tarafından kuruldu. // Firmu su 1876. osnovala dva brata.', 'gegründet'),
      s('Viele Häuser wurden durch das Erdbeben zerstört.', 'Many houses were destroyed by the earthquake. // Depremde birçok ev yıkıldı. // Mnoge kuće su uništene u zemljotresu.', 'zerstört'),
    ],
    x: [
      Z('multiple_blanks', 'Der Kölner Dom ___ 1248 begonnen und erst 1880 fertig ___. Im Zweiten Weltkrieg ___ er stark beschädigt.', [['wurde', ['wurde', 'wird', 'ist']], ['gebaut', ['gebaut', 'bauen', 'baute']], ['wurde', ['wurde', 'wurden', 'war']]]),
      I('sentence_transformation', 'Passiv Präteritum: Man erfand das Fahrrad in Mannheim.', ['Das Fahrrad wurde in Mannheim erfunden.']),
      I('sentence_transformation', 'Passiv Präteritum: Die Polizei schloss den Bahnhof.', ['Der Bahnhof wurde von der Polizei geschlossen.', 'Der Bahnhof wurde geschlossen.']),
      C('case_selection', 'Das Lied wurde ___ einer jungen Sängerin aus Graz geschrieben.', ['von', 'durch', 'mit'], 0),
    ],
  },
  4: {
    i: 'Passive in the perfect: ist … worden. // Perfekt edilgen: ist … worden. // Pasiv u perfektu: ist … worden.',
    g: ['de-g-passive-past', 'The passive perfect uses sein + participle + worden (not geworden!): Der Täter ist gefasst worden. Die Häuser sind evakuiert worden. It is common in spoken news and conversation; written news prefers wurde. Plusquamperfekt: war … worden. With a modal verb people use the Präteritum: Das Spiel musste abgesagt werden. // Perfekt edilgen yapı sein + ortaç + worden (geworden değil!) ile kurulur: Der Täter ist gefasst worden. Die Häuser sind evakuiert worden. Konuşma dilinde yaygındır; yazılı haberler wurde\'yi tercih eder. Plusquamperfekt: war … worden. // Pasiv perfekta koristi sein + particip + worden (ne geworden!): Der Täter ist gefasst worden. Die Häuser sind evakuiert worden. Uobičajen je u govoru; pisane vijesti radije koriste wurde. Pluskvamperfekt: war … worden.',
      [['Ist der Dieb schon gefunden worden?', 'Has the thief been found yet? // Hırsız bulundu mu? // Je li lopov već pronađen?']]],
    v: [n('Täter', 'm', 'die Täter', 'perpetrator|culprit // fail // počinilac', { f: 'Täterin' }), vb('evakuieren', 'evakuiert|evakuierte|hat evakuiert', 'to evacuate // tahliye etmek // evakuisati')],
    r: 'festnehmen sperren polizei',
    s: [
      s('Der Täter ist gestern Abend gefasst worden.', 'The culprit was caught yesterday evening. // Fail dün akşam yakalandı. // Počinilac je uhvaćen sinoć.', 'worden'),
      s('Wegen der Bombe sind 3000 Menschen evakuiert worden.', '3,000 people were evacuated because of the bomb. // Bomba nedeniyle 3000 kişi tahliye edildi. // Zbog bombe je evakuisano 3000 ljudi.', 'evakuiert worden'),
      s('Mein Fahrrad ist schon wieder gestohlen worden!', 'My bike has been stolen again! // Bisikletim yine çalındı! // Bicikl mi je opet ukraden!', 'gestohlen worden'),
    ],
    x: [
      I('sentence_transformation', 'Schreiben Sie im Passiv Perfekt: Die Straße wurde gesperrt.', ['Die Straße ist gesperrt worden.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Das Konzert ist abgesagt worden.', 'Das Konzert ist abgesagt geworden.', 'Das Konzert hat abgesagt worden.'], 0),
      Z('multiple_blanks', 'Hast du gehört? Bei uns ___ eingebrochen worden! Zum Glück ___ nichts gestohlen ___.', [['ist', ['ist', 'hat', 'wird']], ['ist', ['ist', 'hat', 'wurde']], ['worden', ['worden', 'geworden', 'werden']]]),
      K('word_categorization', [['Passiv Präteritum', ['Er wurde verletzt.', 'Die Tür wurde geöffnet.']], ['Passiv Perfekt', ['Er ist verletzt worden.', 'Die Tür ist geöffnet worden.']], ['kein Passiv', ['Er ist müde geworden.', 'Sie ist Ärztin geworden.']]]),
    ],
  },
  5: {
    i: 'Radio news. // Radyo haberleri. // Radijske vijesti.',
    g: ['de-g-passive-past', 'Radio news uses many passive forms: wurde … gewählt, sind … verletzt worden, musste … gesperrt werden. // Radyo haberleri birçok edilgen yapı kullanır: wurde … gewählt, sind … verletzt worden, musste … gesperrt werden. // Radijske vijesti koriste mnogo pasivnih oblika: wurde … gewählt, sind … verletzt worden, musste … gesperrt werden.',
      [['Bei dem Unfall wurden drei Menschen verletzt.', 'Three people were injured in the accident. // Kazada üç kişi yaralandı. // U nesreći su povrijeđene tri osobe.']]],
    v: [n('Wetterbericht', 'm', 'die Wetterberichte', 'weather report // hava durumu raporu // vremenska prognoza'), n('Streik', 'm', 'die Streiks', 'strike // grev // štrajk')],
    r: 'meldung regierung wahl',
    d: dl('Nachrichten im Radio // Radyoda haberler // Vijesti na radiju', 'Radio news at 7 a.m. on a regional station. // Bölgesel bir radyo istasyonunda sabah 7 haberleri. // Vijesti u 7 ujutro na regionalnoj radio-stanici.', [
      ['Sprecherin', 'Guten Morgen, es ist sieben Uhr. Hier sind die Nachrichten.', 'Good morning, it\'s seven o\'clock. Here is the news. // Günaydın, saat yedi. Haberler. // Dobro jutro, sedam je sati. Slijede vijesti.'],
      ['Sprecherin', 'Berlin: Der Bundestag hat gestern ein neues Gesetz zum Mindestlohn beschlossen. Der Mindestlohn soll ab Januar um 50 Cent steigen. Die Opposition kritisiert, dass das zu wenig ist.', 'Berlin: Yesterday the Bundestag passed a new law on the minimum wage. The minimum wage is to rise by 50 cents from January. The opposition criticizes that this is too little. // Berlin: Federal Meclis dün asgari ücretle ilgili yeni bir yasa kabul etti. Asgari ücret ocaktan itibaren 50 sent artacak. Muhalefet bunun çok az olduğunu eleştiriyor. // Berlin: Bundestag je juče usvojio novi zakon o minimalnoj plati. Minimalna plata bi od januara trebala porasti za 50 centi. Opozicija kritikuje da je to premalo.'],
      ['Sprecherin', 'Frankfurt: Wegen eines Streiks des Bodenpersonals sind am Flughafen gestern über 200 Flüge gestrichen worden. Heute soll der Betrieb wieder normal laufen.', 'Frankfurt: Due to a ground staff strike, over 200 flights were cancelled at the airport yesterday. Operations are expected to run normally again today. // Frankfurt: Yer personelinin grevi nedeniyle dün havalimanında 200\'den fazla uçuş iptal edildi. Bugün işleyişin yeniden normale dönmesi bekleniyor. // Frankfurt: Zbog štrajka zemaljskog osoblja juče je na aerodromu otkazano preko 200 letova. Danas bi saobraćaj trebao ponovo biti normalan.'],
      ['Sprecherin', 'Bei einem Brand in einer Lagerhalle in Offenbach wurden in der Nacht zwei Feuerwehrleute leicht verletzt. Die Ursache des Feuers ist noch unklar.', 'In a fire in a warehouse in Offenbach two firefighters were slightly injured during the night. The cause of the fire is still unclear. // Offenbach\'taki bir depo yangınında gece iki itfaiyeci hafif yaralandı. Yangının nedeni henüz belli değil. // U požaru u skladištu u Offenbachu noćas su lakše povrijeđena dva vatrogasca. Uzrok požara još nije jasan.'],
      ['Sprecherin', 'Sport: Eintracht Frankfurt hat gestern Abend 2:1 gegen Bayern München gewonnen. Das Siegtor wurde in der 89. Minute erzielt.', 'Sport: Eintracht Frankfurt won 2–1 against Bayern Munich last night. The winning goal was scored in the 89th minute. // Spor: Eintracht Frankfurt dün akşam Bayern Münih\'i 2-1 yendi. Galibiyet golü 89. dakikada atıldı. // Sport: Eintracht Frankfurt je sinoć pobijedio Bayern München 2:1. Pobjednički gol postignut je u 89. minuti.'],
      ['Sprecherin', 'Und das Wetter: Heute sonnig bei 18 Grad, am Nachmittag sind im Taunus Gewitter möglich.', 'And the weather: sunny today at 18 degrees, thunderstorms are possible in the Taunus in the afternoon. // Ve hava durumu: Bugün güneşli, 18 derece; öğleden sonra Taunus\'ta gök gürültülü sağanak olabilir. // I vrijeme: danas sunčano uz 18 stepeni, popodne su na Taunusu moguće grmljavine.'],
    ]),
    x: [
      C('extended_listening', 'Um wie viel soll der Mindestlohn steigen?', ['um 50 Cent', 'um 5 Euro', 'um 1 Euro'], 0),
      C('extended_listening', 'Warum wurden Flüge gestrichen?', ['wegen eines Streiks', 'wegen eines Gewitters', 'wegen eines Brandes'], 0),
      I('listen_type', 'In welcher Minute wurde das Siegtor erzielt?', ['89', 'in der 89. Minute', '89.']),
      Z('listen_complete', 'Bei einem Brand ___ in der Nacht zwei Feuerwehrleute leicht ___.', [['wurden'], ['verletzt']], null, { audio: 'Bei einem Brand in einer Lagerhalle in Offenbach wurden in der Nacht zwei Feuerwehrleute leicht verletzt.' }),
    ],
  },
  6: {
    i: 'Did you hear …? Talking about news. // Duydun mu …? Haberler hakkında konuşmak. // Jesi li čuo …? Razgovor o vijestima.',
    v: [w('Hast du schon gehört?', 'phrase', 'Have you heard? // Duydun mu? // Jesi li čuo?', { id: 'hast-du-schon-gehoert' }), w('Echt?', 'phrase', 'Really? // Gerçekten mi? // Stvarno?', { id: 'echt' })],
    r: 'meldung streik wahl',
    d: dl('Hast du gehört, dass …? // Duydun mu …? // Jesi li čuo da …?', 'Two neighbours meet in the stairwell in Linz. // Linz\'de iki komşu merdivende karşılaşıyor. // Dvije komšinice sreću se na stepeništu u Linzu.', [
      ['Frau Gruber', 'Hast du schon gehört? Die Bäckerei an der Ecke ist verkauft worden!', 'Have you heard? The bakery on the corner has been sold! // Duydun mu? Köşedeki fırın satılmış! // Jesi li čula? Pekara na uglu je prodana!'],
      ['Azra', 'Echt? Das wusste ich nicht. Und was kommt jetzt rein?', 'Really? I didn\'t know that. And what\'s moving in now? // Gerçekten mi? Bilmiyordum. Peki şimdi ne açılacak? // Stvarno? Nisam znala. A šta će sad tu doći?'],
      ['Frau Gruber', 'Angeblich eine Handyreparatur. Stand gestern in der Bezirkszeitung.', 'Supposedly a phone repair shop. It was in the local paper yesterday. // Söylenene göre telefon tamircisi. Dün semt gazetesinde yazıyordu. // Navodno servis za mobitele. Pisalo je juče u lokalnim novinama.'],
      ['Azra', 'Schade! Da gab es die besten Kipferl im ganzen Viertel. Weißt du, warum sie zugemacht haben?', 'What a pity! They had the best croissants in the whole neighbourhood. Do you know why they closed? // Ne yazık! Mahallenin en iyi ay çöreği oradaydı. Neden kapattıklarını biliyor musun? // Šteta! Tamo su bila najbolja kiflice u cijelom kvartu. Znaš li zašto su zatvorili?'],
      ['Frau Gruber', 'Der Bäcker ist 70 geworden und hat keinen Nachfolger gefunden. Und die Miete ist auch stark erhöht worden.', 'The baker turned 70 and didn\'t find a successor. And the rent was raised a lot too. // Fırıncı 70 yaşına girmiş ve yerine geçecek kimseyi bulamamış. Kira da çok artırılmış. // Pekar je napunio 70 godina i nije našao nasljednika. A i kirija je jako povećana.'],
      ['Azra', 'Das passiert leider überall. Na ja, wenigstens muss ich jetzt mein Handy nicht mehr weit bringen.', 'That\'s happening everywhere unfortunately. Well, at least I won\'t have to take my phone far anymore. // Bu maalesef her yerde oluyor. Neyse, en azından artık telefonumu uzağa götürmem gerekmeyecek. // To se nažalost dešava svuda. Pa, barem više neću morati nositi mobitel daleko.'],
    ]),
    c: 'Austrian words: "Kipferl" (croissant-like pastry), "Bezirkszeitung" (district newspaper), "zusperren" (to close a shop, Germany: zumachen/schließen). // Avusturya kelimeleri: "Kipferl" (ay çöreği benzeri hamur işi), "Bezirkszeitung" (semt gazetesi), "zusperren" (dükkânı kapatmak; Almanya: zumachen/schließen). // Austrijske riječi: "Kipferl" (kiflica), "Bezirkszeitung" (lokalne novine), "zusperren" (zatvoriti radnju; Njemačka: zumachen/schließen).',
    x: [
      C('dialogue_comprehension', 'Was ist mit der Bäckerei passiert?', ['Sie ist verkauft worden.', 'Sie ist abgebrannt.', 'Sie ist renoviert worden.'], 0),
      C('dialogue_comprehension', 'Warum hat der Bäcker aufgehört?', ['Er ist alt, hat keinen Nachfolger, und die Miete ist gestiegen.', 'Er ist krank geworden.', 'Er ist nach Deutschland gezogen.'], 0),
      R('interactive_conversation', 'Tell a colleague some news you heard. // Duyduğunuz bir haberi bir iş arkadaşınıza anlatın. // Ispričajte kolegi vijest koju ste čuli.', [
        LT(['Hast du schon gehört? Die Kantine ist geschlossen worden.', 'Kantine zu.', 'Weißt du nichts?'], 0),
        ['Kollege', 'Echt? Seit wann denn?', 'Really? Since when? // Gerçekten mi? Ne zamandan beri? // Stvarno? Od kada?'],
        LT(['Seit gestern. Sie wird für zwei Monate renoviert.', 'Seit gestern. Sie wurde renovieren.', 'Ja, echt.'], 0),
        ['Kollege', 'Und wo essen wir jetzt?', 'And where do we eat now? // Peki şimdi nerede yiyeceğiz? // A gdje sad jedemo?'],
        LT(['Es wurde ein Foodtruck vor dem Haupteingang aufgestellt.', 'Es ist ein Foodtruck aufgestellt geworden.', 'Keine Ahnung, ist mir egal.'], 0),
      ]),
    ],
  },
  7: {
    i: 'Events and disasters. // Olaylar ve felaketler. // Događaji i nesreće.',
    v: [
      n('Erdbeben', 'n', 'die Erdbeben', 'earthquake // deprem // zemljotres'),
      n('Überschwemmung', 'f', 'die Überschwemmungen', 'flood // sel, su baskını // poplava'),
      n('Brand', 'm', 'die Brände', 'fire // yangın // požar'),
      n('Opfer', 'n', 'die Opfer', 'victim // kurban, mağdur // žrtva'),
      n('Feuerwehr', 'f', 'die Feuerwehren', 'fire brigade // itfaiye // vatrogasci'),
      vb('retten', 'rettet|rettete|hat gerettet', 'to rescue|to save // kurtarmak // spasiti'),
      w('verletzt', 'adjective', 'injured // yaralı // povrijeđen'),
      n('Hilfsorganisation', 'f', 'die Hilfsorganisationen', 'aid organization // yardım kuruluşu // humanitarna organizacija'),
    ],
    r: 'unfall polizei krankenwagen',
    s: [
      s('Bei der Überschwemmung wurden viele Keller zerstört.', 'Many cellars were destroyed in the flood. // Selde birçok bodrum katı zarar gördü. // U poplavi su uništeni mnogi podrumi.', 'Überschwemmung'),
      s('Die Feuerwehr hat alle Bewohner gerettet.', 'The fire brigade rescued all residents. // İtfaiye tüm sakinleri kurtardı. // Vatrogasci su spasili sve stanare.', 'gerettet'),
      s('Nach dem Erdbeben haben viele Menschen Geld an Hilfsorganisationen gespendet.', 'After the earthquake many people donated money to aid organizations. // Depremden sonra birçok kişi yardım kuruluşlarına para bağışladı. // Nakon zemljotresa mnogi ljudi su donirali novac humanitarnim organizacijama.', 'Erdbeben'),
    ],
    x: [
      M('word_matching', [['das Erdbeben', 'earthquake // deprem // zemljotres'], ['die Überschwemmung', 'flood // sel // poplava'], ['der Brand', 'fire // yangın // požar'], ['retten', 'to rescue // kurtarmak // spasiti']]),
      C('vocabulary_in_context', 'Nach dem starken Regen stand das ganze Dorf unter Wasser. Es gab eine ___.', ['Überschwemmung', 'Erdbeben', 'Brand'], 0),
      I('sentence_transformation', 'Passiv Präteritum: Die Feuerwehr rettete zwei Kinder.', ['Zwei Kinder wurden von der Feuerwehr gerettet.', 'Zwei Kinder wurden gerettet.']),
    ],
  },
  8: {
    i: 'Public and private media in Germany, Austria and Switzerland. // Almanya, Avusturya ve İsviçre\'de kamu ve özel medya. // Javni i privatni mediji u Njemačkoj, Austriji i Švicarskoj.',
    v: [w('öffentlich-rechtlich', 'adjective', 'public-service (broadcasting) // kamu yayıncılığı // javni (servis)'), n('Rundfunkbeitrag', 'm', 'die Rundfunkbeiträge', 'broadcasting fee // yayın ücreti // RTV pristojba')],
    r: 'nachrichten werbung zeitung',
    rd: rd('Öffentlich-rechtlich und privat', 'culture', `
Wer in Deutschland eine Wohnung hat, bekommt bald einen Brief vom „Beitragsservice". Jede Wohnung muss den Rundfunkbeitrag bezahlen – zurzeit etwa 18 Euro im Monat –, egal, ob man einen Fernseher hat oder nicht. Mit diesem Geld werden die öffentlich-rechtlichen Sender finanziert: ARD, ZDF, Deutschlandfunk und die regionalen Sender wie WDR oder BR.

Die Idee entstand nach dem Zweiten Weltkrieg. Im Nationalsozialismus waren Radio und Zeitungen für Propaganda missbraucht worden. Deshalb sollten die neuen Sender unabhängig sein – vom Staat und von der Werbung. Sie haben den Auftrag, die Bevölkerung neutral zu informieren, zu bilden und zu unterhalten.

Daneben gibt es private Sender wie RTL oder ProSieben, die sich durch Werbung finanzieren. Sie zeigen mehr Unterhaltung, Shows und amerikanische Serien.

In Österreich heißt der öffentlich-rechtliche Sender ORF, in der Schweiz SRG SSR – mit Programmen in vier Sprachen. Auch dort zahlen die Haushalte eine Gebühr. In der Schweiz wurde 2018 sogar darüber abgestimmt, ob die Gebühr abgeschafft werden soll. Über 70 Prozent stimmten dagegen.

Kritiker meinen, der Beitrag sei zu hoch und die Sender seien zu groß. Befürworter sagen: Unabhängiger Journalismus kostet eben Geld – und ist wichtiger denn je.`,
      [['der Sender', 'broadcaster|station // yayın kuruluşu, kanal // stanica|kanal'], ['missbrauchen', 'to misuse // kötüye kullanmak // zloupotrijebiti'], ['unabhängig', 'independent // bağımsız // nezavisan'], ['der Auftrag', 'mission|task // görev // zadatak'], ['abschaffen', 'to abolish // kaldırmak // ukinuti'], ['der Befürworter', 'supporter // destekçi // zagovornik']],
      [
        q('specific_information', 'Wer muss in Deutschland den Rundfunkbeitrag bezahlen?', ['jede Wohnung', 'nur Leute mit Fernseher', 'nur Firmen'], 0),
        q('mc_comprehension', 'Warum sollten die Sender nach dem Krieg unabhängig sein?', ['weil die Medien im Nationalsozialismus für Propaganda missbraucht worden waren', 'weil es zu wenig Werbung gab', 'weil die Amerikaner es verboten hatten'], 0),
        TF('In der Schweiz wurde die Gebühr 2018 abgeschafft.', false),
        q('specific_information', 'Wie finanzieren sich private Sender?', ['durch Werbung', 'durch den Rundfunkbeitrag', 'durch Spenden'], 0),
      ]),
    x: [
      W('summarization', 'Summarize the text in 4–5 sentences (60–80 words). Use the passive at least twice. // Metni 4–5 cümlede özetleyin (60–80 sözcük). En az iki kez edilgen yapı kullanın. // Sažmite tekst u 4–5 rečenica (60–80 riječi). Bar dva puta koristite pasiv.', 60, 80, ['grammar', 'coherence', 'task'],
        'In Deutschland wird mit dem Rundfunkbeitrag das öffentlich-rechtliche Fernsehen und Radio finanziert. Jede Wohnung muss ihn bezahlen. Die Sender wurden nach dem Krieg gegründet, damit sie unabhängig vom Staat sind. Private Sender werden durch Werbung finanziert. Auch in Österreich und der Schweiz gibt es eine Gebühr, die von manchen kritisiert wird.', []),
    ],
  },
  9: {
    i: 'Writing a short news report. // Kısa bir haber yazmak. // Pisanje kratke vijesti.',
    g: ['de-g-passive-past', 'A short news report answers the W-questions (Was? Wer? Wann? Wo? Wie? Warum?) and uses the passive when the actor is unknown or unimportant: Am Samstag wurde in Tuzla ein neuer Park eröffnet. // Kısa bir haber W-sorularını yanıtlar (Ne? Kim? Ne zaman? Nerede? Nasıl? Neden?) ve eylemi yapan bilinmiyorsa ya da önemsizse edilgen yapı kullanır. // Kratka vijest odgovara na W-pitanja (Šta? Ko? Kada? Gdje? Kako? Zašto?) i koristi pasiv kad vršilac nije poznat ili nije važan.',
      [['Am Samstag wurde in Tuzla ein neuer Park eröffnet.', 'On Saturday a new park was opened in Tuzla. // Cumartesi günü Tuzla\'da yeni bir park açıldı. // U subotu je u Tuzli otvoren novi park.']]],
    r: 'meldung schlagzeile berichten-ueber',
    x: [
      W('description', 'Write a short news report (60–80 words) for a local newspaper about an event in your town (real or invented). Include a headline, answer the W-questions, and use the passive at least three times. // Kasabanızdaki bir olay hakkında (gerçek veya uydurma) yerel gazete için kısa bir haber yazın (60–80 sözcük). Bir başlık ekleyin, W-sorularını yanıtlayın ve en az üç kez edilgen yapı kullanın. // Napišite kratku vijest (60–80 riječi) za lokalne novine o događaju u vašem mjestu (stvarnom ili izmišljenom). Dodajte naslov, odgovorite na W-pitanja i bar tri puta koristite pasiv.', 60, 80, ['grammar', 'structure', 'task'],
        'Neuer Spielplatz im Stadtpark eröffnet\n\nAm Samstagvormittag wurde im Stadtpark von Gelsenkirchen ein neuer Spielplatz eröffnet. Die Anlage wurde in nur drei Monaten gebaut und kostete rund 200 000 Euro. Ein Teil des Geldes wurde von Bürgerinnen und Bürgern gespendet. Bei der Eröffnung wurden Würstchen und Kuchen verkauft; der Erlös geht an den Kindergarten „Regenbogen". Bürgermeister Klein sagte: „Hier können jetzt alle Kinder zusammen spielen."',
        ['headline // başlık // naslov', 'W-questions // W-soruları // W-pitanja', 'three passive forms // üç edilgen yapı // tri pasivna oblika', 'neutral style // tarafsız üslup // neutralan stil']),
      O('sentence_ordering', 'Bringen Sie die Meldung in die richtige Reihenfolge.', 'Feuer in Schule – keine Verletzten || Am Dienstagmorgen brach in der Grundschule Nord ein Feuer aus. || Alle 230 Kinder wurden sofort evakuiert. || Das Feuer wurde nach einer Stunde von der Feuerwehr gelöscht. || Die Ursache wird noch untersucht.'),
    ],
  },
  10: {
    i: 'Review: news and the passive. // Tekrar: haberler ve edilgen yapı. // Ponavljanje: vijesti i pasiv.',
    r: 'politik wirtschaft regierung wahl schlagzeile meldung erdbeben ueberschwemmung brand feuerwehr retten taeter streik',
    x: [
      Z('multiple_blanks', 'Heute ___ im Rathaus ein neuer Bürgermeister gewählt. Gestern ___ die Hauptstraße gesperrt. Der Dieb ist inzwischen gefasst ___.', [['wird', ['wird', 'wurde', 'ist']], ['wurde', ['wurde', 'wird', 'ist']], ['worden', ['worden', 'geworden', 'wurde']]]),
      I('sentence_transformation', 'Passiv Perfekt: Man hat das Museum renoviert.', ['Das Museum ist renoviert worden.']),
      I('sentence_transformation', 'Passiv Präteritum: Die Polizei warnte die Autofahrer.', ['Die Autofahrer wurden von der Polizei gewarnt.', 'Die Autofahrer wurden gewarnt.']),
      C('tense_selection', 'Welche Zeitform? „Das Spiel ist abgesagt worden."', ['Passiv Perfekt', 'Passiv Präsens', 'Passiv Präteritum'], 0),
      W('text_correction', 'Find and correct the 3 mistakes. // 3 hatayı bulun ve düzeltin. // Pronađite i ispravite 3 greške.', 20, 50, ['grammar'],
        'Gestern wurde in Graz ein neues Museum eröffnet. Es ist von einer jungen Architektin geplant worden. Viele Besucher wurden von der Bürgermeisterin begrüßt.',
        ['wurde + participle // wurde + ortaç // wurde + particip', 'worden, not geworden // geworden değil worden // worden, ne geworden', 'plural: wurden // çoğul: wurden // množina: wurden'], { source: 'Gestern wird in Graz ein neues Museum eröffnet. Es ist von einer jungen Architektin geplant geworden. Viele Besucher wurde von der Bürgermeisterin begrüßt.' }),
    ],
  },
};
