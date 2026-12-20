// B2 c14 Sjećanje – Recent history and memory (handled with care, neutral, no figures beyond well-established dates)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'History and memory: memorial, victim, commemoration, collective memory. // Geschichte und Erinnerung: Gedenkstätte, Opfer, Gedenkfeier, kollektives Gedächtnis. // Tarih ve hafıza: anıt, kurban, anma töreni, toplumsal bellek.',
    r: 'sjecanje spomenik pamcenje uspomena godisnjica',
    v: [
      n('memorijal', 'm', 'memorijali', 'memorial (site) // die Gedenkstätte // anıt alanı|anma yeri'),
      n('žrtva', 'f', 'žrtve', 'victim // das Opfer // kurban|mağdur', { id: 'zrtva-b2' }),
      n('komemoracija', 'f', 'komemoracije', 'commemoration // die Gedenkfeier // anma töreni'),
      v('kolektivno pamćenje', 'phrase', 'collective memory // das kollektive Gedächtnis // toplumsal bellek'),
      n('svjedočanstvo', 'n', 'svjedočanstva', 'testimony|witness account // das Zeugnis|der Zeitzeugenbericht // tanıklık'),
      vb('obilježiti', 'obilježim,obilježe,obilježio', 'to mark|to commemorate // begehen|gedenken // anmak|kutlamak (bir günü)'),
      v('odati počast', 'phrase', 'to pay tribute|to pay respects // Ehre erweisen|gedenken // saygı göstermek|anmak'),
      v('poslijeratni', 'adjective', 'post-war // Nachkriegs- // savaş sonrası', { f: { f: 'poslijeratna', n: 'poslijeratno' } }),
      v('prijeratni', 'adjective', 'pre-war // Vorkriegs- // savaş öncesi', { f: { f: 'prijeratna', n: 'prijeratno' } }),
      n('nestali', 'm', 'nestali', 'missing person // der/die Vermisste // kayıp kişi', { n: 'Adjectival noun, usually plural: nestali. // Substantiviertes Adjektiv. // Sıfat kökenli isim.' }),
    ],
    s: [
      s('Svake godine građani se okupljaju da odaju počast žrtvama i obilježe godišnjicu.', 'Every year citizens gather to pay tribute to the victims and mark the anniversary. // Jedes Jahr versammeln sich Bürger, um der Opfer zu gedenken und den Jahrestag zu begehen. // Her yıl vatandaşlar kurbanları anmak ve yıl dönümünü anmak için toplanıyor.', 'odaju počast'),
      s('Svjedočanstva preživjelih važan su dio kolektivnog pamćenja.', 'Survivors’ testimonies are an important part of collective memory. // Berichte von Überlebenden sind ein wichtiger Teil des kollektiven Gedächtnisses. // Hayatta kalanların tanıklıkları toplumsal belleğin önemli bir parçasıdır.', 'Svjedočanstva'),
      s('Porodice i danas traže svoje nestale.', 'Families are still searching for their missing today. // Familien suchen bis heute nach ihren Vermissten. // Aileler bugün hâlâ kayıplarını arıyor.', 'nestale'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['komemoracija', 'skup na kojem se odaje počast umrlima'], ['memorijal', 'mjesto ili spomenik posvećen sjećanju'], ['svjedočanstvo', 'lična priča nekoga ko je nešto doživio'], ['kolektivno pamćenje', 'način na koji se jedna zajednica sjeća prošlosti']], { i: I2.def }),
      C('antonym_selection', 'prijeratni ↔ ?', ['poslijeratni', 'ratni', 'mirni'], 0, { i: I2.ant }),
      C('vocabulary_in_context', 'Grad je minutom šutnje ___ godišnjicu.', ['obilježio', 'odao', 'nestao'], 0),
      K('word_categorization', [['people // Personen // kişiler', ['žrtva', 'nestali', 'preživjeli']], ['acts of remembering // Formen des Erinnerns // anma biçimleri', ['komemoracija', 'memorijal', 'svjedočanstvo']]]),
    ],
  },
  2: {
    i: 'Read an overview of Yugoslavia and how people remember it. // Lies einen Überblick über Jugoslawien und wie man sich daran erinnert. // Yugoslavya’ya ve nasıl hatırlandığına dair bir özet okuyun.',
    v: [
      n('kraljevina', 'f', 'kraljevine', 'kingdom // das Königreich // krallık'),
      n('narodnooslobodilačka borba', 'f', null, 'People’s Liberation Struggle (WWII partisan resistance) // der Volksbefreiungskampf // Halk Kurtuluş Mücadelesi'),
      n('pokret nesvrstanih', 'm', null, 'Non-Aligned Movement // die Bewegung der Blockfreien // Bağlantısızlar Hareketi'),
      n('jednopartijski sistem', 'm', null, 'one-party system // das Einparteiensystem // tek parti sistemi'),
      n('raspad', 'm', null, 'break-up|dissolution // der Zerfall // dağılma'),
      n('jugonostalgija', 'f', null, 'Yugo-nostalgia // die Jugonostalgie // Yugoslavya nostaljisi'),
    ],
    rd: rd2('Jugoslavija: jedna država, mnogo sjećanja', 'culture',
      'Država južnih Slavena nastala je 1918. godine kao Kraljevina Srba, Hrvata i Slovenaca, a 1929. dobila je ime Kraljevina Jugoslavija. U Drugom svjetskom ratu zemlja je okupirana, a protiv okupatora se borio, između ostalih, partizanski pokret pod vodstvom Josipa Broza Tita. Narodnooslobodilačka borba ostavila je dubok trag i u Bosni i Hercegovini.\n\nNakon 1945. godine nastala je socijalistička federacija od šest republika, među kojima je bila i Bosna i Hercegovina. Tito je bio na čelu države do svoje smrti 1980. godine. Jugoslavija je bila jedna od osnivača Pokreta nesvrstanih, pa je imala posebno mjesto između Istoka i Zapada. Godine 1984. Sarajevo je bilo domaćin Zimskih olimpijskih igara, kojih se mnogi i danas sjećaju s ponosom.\n\nOsamdesetih godina zemlja je zapala u ekonomsku i političku krizu, a početkom devedesetih došlo je do raspada države i ratova.\n\nSjećanja na Jugoslaviju su veoma različita. Neki pamte sigurne poslove, besplatno školovanje i putovanja s „crvenim pasošem“. Drugi podsjećaju na jednopartijski sistem, ograničenu slobodu govora i progone političkih protivnika. Za taj osjećaj čežnje za prošlim vremenima postoji i riječ – jugonostalgija. Historičari upozoravaju da je i nostalgija dio priče, ali ne i cijela priča. (Pojednostavljen pregled; podatke treba provjeriti.)',
      [['okupirati', 'to occupy // besetzen // işgal etmek'], ['na čelu', 'at the head of // an der Spitze // başında'], ['domaćin', 'host // der Gastgeber // ev sahibi'], ['zapasti u krizu', 'to fall into crisis // in eine Krise geraten // krize girmek'], ['progon', 'persecution // die Verfolgung // kovuşturma|zulüm']],
      [
        qi('Kako tekst predstavlja sjećanja na Jugoslaviju?', ['kao različita: i pozitivna i kritička', 'samo kao pozitivna', 'samo kao negativna'], 0),
        qs('Koliko republika je imala socijalistička Jugoslavija?', ['šest', 'tri', 'osam'], 0),
        qs('Kada je Sarajevo bilo domaćin Zimskih olimpijskih igara?', ['1984.', '1980.', '1992.'], 0),
        qt('Kraljevina Srba, Hrvata i Slovenaca nastala je 1945. godine.', 1),
        qv('„Historičari upozoravaju da je i nostalgija dio priče, ali ne i cijela priča.“ To znači da …', ['nostalgija je razumljiva, ali ne daje potpunu sliku', 'nostalgija je zabranjena', 'historičari ne vole Jugoslaviju'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Put the events in chronological order. // Ordne die Ereignisse chronologisch. // Olayları kronolojik sıraya koyun.', 'Nastaje Kraljevina Srba, Hrvata i Slovenaca. || Zemlja je okupirana u Drugom svjetskom ratu. || Nastaje socijalistička federacija od šest republika. || Sarajevo je domaćin Zimskih olimpijskih igara. || Dolazi do raspada države.'),
      C('contextual_vocabulary', '„Crveni pasoš“ se u tekstu spominje kao simbol …', ['mogućnosti putovanja', 'policijske kontrole', 'političke stranke'], 0),
      M('word_matching', [['1918.', 'Kraljevina Srba, Hrvata i Slovenaca'], ['1929.', 'Kraljevina Jugoslavija'], ['1980.', 'Titova smrt'], ['1984.', 'Zimske olimpijske igre u Sarajevu']], { i: 'Match dates and events. // Daten und Ereignisse zuordnen. // Tarihleri ve olayları eşleştirin.' }),
    ],
  },
  3: {
    i: 'The pluperfect: bio je otišao – the past before the past. // Das Plusquamperfekt. // Pluskvamperfekt: geçmişten önceki geçmiş.',
    r: 'vec-bio iseliti-se',
    v: [
    ],
    s: [
      s('Kad smo se vratili u staru ulicu, većina komšija se već bila iselila.', 'When we returned to our old street, most of the neighbours had already moved out. // Als wir in unsere alte Straße zurückkamen, waren die meisten Nachbarn schon ausgezogen. // Eski sokağımıza döndüğümüzde komşuların çoğu çoktan taşınmıştı.', 'bila iselila'),
      s('Djed je bio zaboravio tu pjesmu, a onda ju je jednog dana opet zapjevao.', 'Grandfather had forgotten that song, and then one day he started singing it again. // Großvater hatte das Lied vergessen, und eines Tages sang er es wieder. // Dedem o şarkıyı unutmuştu, sonra bir gün yeniden söylemeye başladı.', 'bio zaboravio'),
      s('Do tada nikad nisam bila vidjela more.', 'Until then I had never seen the sea. // Bis dahin hatte ich nie das Meer gesehen. // O zamana kadar denizi hiç görmemiştim.', 'bila vidjela', { alt: ['Do tada nikad nisam bio vidio more.'] }),
    ],
    g: gn('bs-g-pluperfect', 'The pluperfect = perfect of biti + participle (bio sam otišao, bila je zaboravila, bili su se iselili). Use it when one past event happened before another (Kad smo stigli, voz je već bio otišao), for an earlier state later reversed (Bio sam zaboravio … pa sam se sjetio), and for background in memories. In speech the plain perfect + već/ranije often replaces it. // Plusquamperfekt = Perfekt von biti + Partizip. Für Vorzeitigkeit, aufgehobene Zustände und Hintergrund in Erinnerungen; umgangssprachlich oft Perfekt + već. // Pluskvamperfekt = biti’nin perfekatı + ortaç. Öncelik, sonradan değişen durum ve anılarda arka plan için; konuşmada çoğu zaman perfekat + već.',
      [['Kad je rat počeo, moji roditelji su se već bili vjenčali.', 'When the war began, my parents had already married. // Als der Krieg begann, hatten meine Eltern schon geheiratet. // Savaş başladığında annemle babam çoktan evlenmişti.']]),
    xa: 'o0 t1',
    x: [
      Z('verb_conjugation', 'Kad sam stigla na stanicu, autobus je već ___ (otići). :: bio otišao,bila otišla,bili otišli', ['bio otišao'], 'When I got to the station, the bus had already left. // Als ich am Bahnhof ankam, war der Bus schon weg. // İstasyona vardığımda otobüs çoktan gitmişti.'),
      I('sentence_transformation', 'Pluperfect: “Kad smo došli, film je već počeo.” → // Plusquamperfekt: // Pluskvamperfekt:', 'Kad smo došli, film je već bio počeo.'),
      C('tense_selection', 'Which sentence shows that the letter was lost BEFORE she found it again? // Welcher Satz zeigt Vorzeitigkeit? // Hangi cümle öncelik gösteriyor?', ['Bila je izgubila pismo, a onda ga je našla u knjizi.', 'Izgubit će pismo i naći ga u knjizi.', 'Gubi pismo i nalazi ga u knjizi.'], 0),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?', ['Komšije su se bile iselile.', 'Komšije su se bio iselile.', 'Komšije su se bile iselio.'], 0),
    ],
  },
  4: {
    i: 'Listen to two witness accounts from wartime Sarajevo. The speakers are invented; the everyday conditions they describe are widely documented. // Hör zwei Zeitzeugenberichte aus dem Sarajevo der Kriegszeit. Die Sprecher sind erfunden. // Savaş dönemi Saraybosna’sından iki tanıklık dinleyin. Konuşanlar uydurmadır.',
    r: 'podrum',
    v: [
      n('kanister', 'm', 'kanisteri', 'jerrycan|water canister // der Kanister // bidon'),
      n('ogrjev', 'm', null, 'firewood|fuel for heating // das Brennholz // yakacak'),
      v('prema njenim riječima', 'phrase', 'according to her // nach ihren Worten // onun söylediğine göre'),
    ],
    s: [
      s('Prema njenim riječima, najteže nije bilo nositi kanistere, nego čekati u redu za vodu.', 'According to her, the hardest thing was not carrying the canisters but waiting in the queue for water. // Nach ihren Worten war das Schwerste nicht das Tragen der Kanister, sondern das Warten in der Schlange. // Onun söylediğine göre en zoru bidonları taşımak değil, su kuyruğunda beklemekti.', 'Prema njenim riječima'),
    ],
    g: gn('bs-g-reported-speech-advanced', 'In reporting testimonies keep the speaker’s voice clear and neutral: prema njegovim riječima, kako kaže, ona se sjeća da …, ističe da …, navodi da …; the tense of the original stays (Kaže da je voda bila najveći problem). Use navodno/tvrdi only if you want to distance yourself – with witness accounts, prefer neutral verbs. // Zeugenberichte neutral wiedergeben: prema njegovim riječima, kako kaže, sjeća se da …, navodi da … Tempus bleibt. Distanzierende Wörter (navodno) vermeiden. // Tanıklıkları tarafsız aktarın: prema njegovim riječima, kako kaže, sjeća se da …, navodi da … Zaman korunur. Mesafe koyan sözcüklerden (navodno) kaçının.',
      [['Kako kaže, škola se tada održavala u podrumima i stanovima.', 'As she says, school was held in basements and flats at that time. // Wie sie sagt, fand der Unterricht damals in Kellern und Wohnungen statt. // Söylediğine göre o zamanlar okul bodrumlarda ve evlerde yapılıyordu.']]),
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the first speaker remember most? // Woran erinnert sich die erste Sprecherin am meisten? // İlk konuşmacı en çok neyi hatırlıyor?', ['queues for water and school in a basement // Schlangen für Wasser und Schule im Keller // su kuyrukları ve bodrumda okul', 'holidays at the sea // Urlaub am Meer // deniz tatilleri', 'a new car // ein neues Auto // yeni bir araba'], 0, { i: LISTEN, a: 'Ovo su izmišljene osobe, ali uslovi koje opisuju dobro su dokumentovani. Prva govornica: Imala sam dvanaest godina. Najviše pamtim kanistere. Svaki dan smo išli po vodu, i to nije bilo samo nošenje – to je bilo čekanje u redu, na otvorenom. Škola se održavala u podrumu naše zgrade, a učiteljica je bila komšinica s trećeg sprata. Drugi govornik: Ja pamtim zime. Struje nije bilo, ogrjeva još manje. Ložili smo sve što gori – i stare knjige, nažalost. Ali pamtim i to da su ljudi dijelili ono malo što su imali, i da smo se, vjerujte, i smijali.' }),
      C('speaker_intention', 'Why does the second speaker mention laughing? // Warum erwähnt der zweite Sprecher das Lachen? // İkinci konuşmacı neden gülmeden bahsediyor?', ['to show that solidarity and humour helped people survive // um zu zeigen, dass Solidarität und Humor halfen // dayanışma ve mizahın insanlara yardım ettiğini göstermek için', 'to say the war was not serious // um zu sagen, der Krieg sei nicht ernst gewesen // savaşın ciddi olmadığını söylemek için', 'to change the subject // um das Thema zu wechseln // konuyu değiştirmek için'], 0, { a: 'Ali pamtim i to da su ljudi dijelili ono malo što su imali, i da smo se, vjerujte, i smijali.' }),
      I('sentence_transformation', 'Report neutrally: “Škola se održavala u podrumu.” → Ona se sjeća da … // Neutral wiedergeben: // Tarafsız aktarın:', 'Ona se sjeća da se škola održavala u podrumu.'),
      C('listen_select', 'What did they burn for heating? // Womit heizten sie? // Isınmak için ne yaktılar?', ['old books, among other things // u. a. alte Bücher // diğer şeylerin yanında eski kitaplar', 'gas // Gas // gaz', 'nothing // nichts // hiçbir şey'], 0, { a: 'Ložili smo sve što gori – i stare knjige, nažalost.' }),
    ],
  },
  5: {
    i: 'Read about the siege of Sarajevo (1992–1996). // Lies über die Belagerung Sarajevos (1992–1996). // Saraybosna kuşatması (1992–1996) hakkında okuyun.',
    r: 'opsada prezivjeti',
    v: [
      vb('opkoliti', 'opkolim,opkole,opkolio', 'to surround|to encircle // einkesseln|umzingeln // kuşatmak'),
      n('granatiranje', 'n', null, 'shelling // der Beschuss // bombardıman|top atışı'),
      n('snajperista', 'm', 'snajperisti', 'sniper // der Scharfschütze // keskin nişancı'),
      n('Tunel spasa', 'm', null, 'Tunnel of Hope (Sarajevo) // der Tunnel der Hoffnung // Umut Tüneli', { n: 'Also known as Tunel D-B, under the airport. // Auch Tunel D-B, unter dem Flughafen. // Havalimanının altındaki tünel.' }),
      n('Sarajevska ruža', 'f', 'Sarajevske ruže', 'Sarajevo Rose (shell scar filled with red resin) // die Sarajevo-Rose // Saraybosna Gülü'),
      v('opkoljen', 'adjective', 'besieged|surrounded // belagert|eingekesselt // kuşatılmış', { f: { f: 'opkoljena', n: 'opkoljeno' } }),
    ],
    rd: rd2('Opsada Sarajeva', 'culture',
      'Opsada Sarajeva počela je u proljeće 1992. godine, a završila se tek početkom 1996. Smatra se jednom od najdužih opsada nekog glavnog grada u modernoj historiji.\n\nGrad je bio opkoljen sa okolnih brda. Građani su gotovo četiri godine živjeli pod granatiranjem i vatrom snajperista, često bez struje, vode, grijanja i dovoljno hrane. Najpoznatije raskrsnice i ulice dobile su nova, tužna imena, jer su prelasci preko njih bili opasni.\n\nJedna od veza opkoljenog grada sa svijetom bio je tunel ispod aerodromske piste, iskopan 1993. godine. Danas je dio tunela muzej – Tunel spasa – i jedno od mjesta koje posjećuju mnogi strani gosti.\n\nI usred opsade život se nije potpuno zaustavio. Igrale su se predstave, izlazile novine, održavali koncerti, a 1995. godine održan je i prvi Sarajevo Film Festival.\n\nNa asfaltu Sarajeva i danas se mogu vidjeti „Sarajevske ruže“: tragovi granata ispunjeni crvenom smolom. Mnogi ih doživljavaju kao tihe spomenike – podsjećaju na mjesta gdje su ljudi stradali. (Podaci se odnose na dobro dokumentovane činjenice; detalje treba provjeriti.)',
      [['brdo', 'hill // der Hügel // tepe'], ['pista', 'runway // die Landebahn // pist'], ['iskopati', 'to dig // graben // kazmak'], ['smola', 'resin // das Harz // reçine'], ['stradati', 'to perish|to be killed or injured // umkommen|zu Schaden kommen // hayatını kaybetmek|zarar görmek']],
      [
        qi('O čemu govori tekst?', ['o životu u opkoljenom Sarajevu i načinima sjećanja na opsadu', 'o izgradnji aerodroma', 'o filmskom festivalu u miru'], 0),
        qs('Kada je iskopan tunel ispod piste?', ['1993.', '1996.', '1984.'], 0),
        qm('Šta su „Sarajevske ruže“?', ['tragovi granata ispunjeni crvenom smolom', 'cvijeće u parkovima', 'naziv za stari kafić'], 0),
        qt('Za vrijeme opsade kulturni život je potpuno prestao.', 1),
        qv('Riječ „stradati“ u posljednjem pasusu znači …', ['poginuti ili biti ranjen', 'putovati', 'odmarati se'], 0),
      ]),
    x: [
      C('main_idea', 'What is the purpose of the last paragraph? // Was ist der Zweck des letzten Absatzes? // Son paragrafın amacı ne?', ['to show how the city remembers in everyday space // zu zeigen, wie die Stadt im Alltag erinnert // şehrin gündelik mekânda nasıl andığını göstermek', 'to describe a garden // einen Garten beschreiben // bir bahçeyi tarif etmek', 'to give casualty figures // Opferzahlen nennen // kayıp sayıları vermek'], 0),
      C('contextual_vocabulary', '„Jedna od veza opkoljenog grada sa svijetom“ – šta znači „opkoljen“?', ['okružen sa svih strana', 'potpuno prazan', 'novoizgrađen'], 0),
      M('word_matching', [['Tunel spasa', 'muzej kod aerodroma'], ['Sarajevske ruže', 'tragovi granata na asfaltu'], ['1995.', 'prvi Sarajevo Film Festival'], ['1992.', 'početak opsade']]),
    ],
  },
  6: {
    i: 'Culture: places of remembrance in Bosnia and Herzegovina. // Kultur: Gedenkorte in BiH. // Kültür: Bosna-Hersek’te anma yerleri.',
    v: [
      n('spomen-obilježje', 'n', 'spomen-obilježja', 'memorial marker|plaque // das Denkmal|die Gedenktafel // anma işareti|plaket'),
      n('mezarje', 'n', 'mezarja', 'Muslim cemetery // der muslimische Friedhof // Müslüman mezarlığı'),
      n('genocid', 'm', null, 'genocide // der Völkermord // soykırım'),
      v('Vječna vatra', 'phrase', 'the Eternal Flame (Sarajevo) // die Ewige Flamme // Sönmez Ateş'),
      v('spomen-centar', 'phrase', 'memorial centre // das Gedenkzentrum // anma merkezi'),
    ],
    c: 'Places of remembrance in BiH come from different periods. In the centre of Sarajevo the Eternal Flame (Vječna vatra), lit in 1946, commemorates the victims of the Second World War and the city’s liberation. Yugoslav-era monuments to the partisan struggle, such as the Partisan Memorial Cemetery in Mostar designed by architect Bogdan Bogdanović, are today also valued as architecture. The war of 1992–1995 left many new memorials. In Sarajevo there is a memorial to the children killed during the siege, the Sarajevo Roses on the pavements, the Tunnel of Hope museum and the War Childhood Museum, which collects personal objects and stories of people who were children during the war. The Srebrenica–Potočari Memorial Centre commemorates the victims of the genocide committed in July 1995, when more than 8,000 Bosniak men and boys were killed; the International Criminal Tribunal for the former Yugoslavia and the International Court of Justice classified these crimes as genocide. A commemoration is held there every year on 11 July. Throughout the country there are memorials to victims from all communities, and some places of memory are still the subject of disagreement. Many people stress that remembering the victims, respecting court-established facts and listening to each other are important for living together. (Facts to be checked by a reviewer.) // Gedenkorte in BiH stammen aus verschiedenen Zeiten. Die Ewige Flamme in Sarajevo (1946) erinnert an die Opfer des Zweiten Weltkriegs und die Befreiung. Jugoslawische Partisanendenkmäler, etwa der Partisanenfriedhof in Mostar von Bogdan Bogdanović, gelten heute auch als Architektur. Aus dem Krieg 1992–1995: das Denkmal für die getöteten Kinder des belagerten Sarajevo, die Sarajevo-Rosen, das Tunnelmuseum und das Museum der Kriegskindheit. Das Gedenkzentrum Srebrenica–Potočari erinnert an die Opfer des Völkermords im Juli 1995, als mehr als 8.000 bosniakische Männer und Jungen getötet wurden; der Internationale Strafgerichtshof für das ehemalige Jugoslawien und der Internationale Gerichtshof stuften dies als Völkermord ein. Jedes Jahr am 11. Juli findet dort eine Gedenkfeier statt. Im ganzen Land gibt es Denkmäler für Opfer aus allen Gemeinschaften; manche Orte sind weiterhin umstritten. Viele betonen, dass Erinnern, die Achtung gerichtlich festgestellter Tatsachen und gegenseitiges Zuhören für das Zusammenleben wichtig sind. (Noch zu prüfen.) // BiH’deki anma yerleri farklı dönemlerden gelir. Saraybosna’daki Sönmez Ateş (1946) İkinci Dünya Savaşı kurbanlarını ve kurtuluşu anar. Mostar’daki, mimar Bogdan Bogdanović’in tasarladığı Partizan Anıt Mezarlığı gibi Yugoslav dönemi anıtları bugün mimari olarak da değer görür. 1992–1995 savaşından: kuşatma sırasında öldürülen çocuklar için anıt, Saraybosna Gülleri, Umut Tüneli müzesi ve Savaş Çocukluğu Müzesi. Srebrenitsa–Potočari Anma Merkezi, Temmuz 1995’te 8.000’den fazla Boşnak erkek ve oğlan çocuğunun öldürüldüğü soykırımın kurbanlarını anar; Eski Yugoslavya Uluslararası Ceza Mahkemesi ve Uluslararası Adalet Divanı bu suçları soykırım olarak nitelendirdi. Her yıl 11 Temmuz’da orada anma töreni yapılır. Ülkenin her yerinde tüm toplulukların kurbanları için anıtlar vardır; bazı anma yerleri hâlâ anlaşmazlık konusudur. Birçok kişi kurbanları anmanın, mahkemelerce saptanmış gerçeklere saygının ve birbirini dinlemenin bir arada yaşamak için önemli olduğunu vurgular. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Svake godine 11. jula u Potočarima se održava komemoracija.', 'Every year on 11 July a commemoration is held in Potočari. // Jedes Jahr am 11. Juli findet in Potočari eine Gedenkfeier statt. // Her yıl 11 Temmuz’da Potočari’de anma töreni yapılır.', 'komemoracija'),
      s('Vječna vatra u centru Sarajeva podsjeća na žrtve Drugog svjetskog rata.', 'The Eternal Flame in the centre of Sarajevo commemorates the victims of the Second World War. // Die Ewige Flamme in Sarajevo erinnert an die Opfer des Zweiten Weltkriegs. // Saraybosna’nın merkezindeki Sönmez Ateş İkinci Dünya Savaşı kurbanlarını anar.', 'Vječna vatra'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Šta sakuplja Muzej ratnog djetinjstva?', ['lične predmete i priče ljudi koji su bili djeca u ratu', 'oružje iz Drugog svjetskog rata', 'umjetničke slike iz 19. stoljeća'], 0, { p: 'Muzej ratnog djetinjstva u Sarajevu sakuplja lične predmete i priče ljudi koji su tokom rata bili djeca: igračke, dnevnike, crteže, pisma.' }),
      C('specific_information', 'When is the annual commemoration in Potočari? // Wann ist die jährliche Gedenkfeier in Potočari? // Potočari’deki yıllık anma ne zaman?', ['11 July // 11. Juli // 11 Temmuz', '6 April // 6. April // 6 Nisan', '1 March // 1. März // 1 Mart'], 0),
      C('true_false', 'All places of memory in BiH are accepted by everyone without disagreement. // Alle Gedenkorte sind unumstritten. // BiH’deki tüm anma yerleri herkesçe tartışmasız kabul edilir.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  7: {
    i: 'How we remember: a grandmother and her grandson talk. The people are invented. // Wie wir uns erinnern: Großmutter und Enkel sprechen. Erfunden. // Nasıl hatırlıyoruz: bir nine ve torunu konuşuyor. Kişiler uydurmadır.',
    v: [
      v('ne volim pričati o tome', 'phrase', 'I don’t like talking about it // ich rede nicht gern darüber // bundan bahsetmeyi sevmiyorum'),
      vb('prešutjeti', 'prešutim,prešute,prešutio', 'to keep quiet about|to leave unsaid // verschweigen // sessiz kalmak|söylememek'),
      n('rana', 'f', 'rane', 'wound // die Wunde // yara'),
    ],
    d: dl('Kako se sjećamo // Wie wir uns erinnern // Nasıl hatırlıyoruz', 'Tarik (17) needs to interview a family member for a school project. He talks to his nana Hajra (invented). // Tarik (17) interviewt für ein Schulprojekt seine Oma Hajra (erfunden). // Tarik (17) bir okul projesi için ninesi Hajra ile konuşuyor (uydurma).', [
      ['Tarik', 'Nano, za školski projekat trebam razgovarati s nekim ko pamti rat. Smijem li tebe pitati?', 'Nana, for a school project I need to talk to someone who remembers the war. May I ask you? // Oma, für ein Schulprojekt muss ich mit jemandem sprechen, der sich an den Krieg erinnert. Darf ich dich fragen? // Nine, okul projesi için savaşı hatırlayan biriyle konuşmam gerekiyor. Sana sorabilir miyim?'],
      ['Hajra', 'Možeš, sine. Ne volim pričati o tome, ali možda je i vrijeme. Šta te zanima?', 'You may, son. I don’t like talking about it, but maybe it’s time. What would you like to know? // Darfst du, mein Junge. Ich rede nicht gern darüber, aber vielleicht ist es Zeit. Was interessiert dich? // Sorabilirsin oğlum. Bundan bahsetmeyi sevmem ama belki zamanı gelmiştir. Ne merak ediyorsun?'],
      ['Tarik', 'Kako ste preživljavali svaki dan? I zašto mi to nikad niste pričali?', 'How did you get through each day? And why did you never tell me about it? // Wie habt ihr jeden Tag überlebt? Und warum habt ihr mir das nie erzählt? // Her günü nasıl atlattınız? Ve bunu bana neden hiç anlatmadınız?'],
      ['Hajra', 'Mnogo toga smo prešutjeli. Htjeli smo da vi odrastete bez naših rana. Ali sad vidim da šutnja ne liječi – samo odgađa.', 'We kept a lot of things quiet. We wanted you to grow up without our wounds. But now I see that silence doesn’t heal – it only postpones. // Vieles haben wir verschwiegen. Ihr solltet ohne unsere Wunden aufwachsen. Aber jetzt sehe ich: Schweigen heilt nicht, es schiebt nur auf. // Pek çok şeyi söylemedik. Sizin bizim yaralarımız olmadan büyümenizi istedik. Ama şimdi görüyorum ki sessizlik iyileştirmiyor – sadece erteliyor.'],
      ['Tarik', 'U razredu imamo djecu iz različitih porodica, i svako ima svoju priču. Nastavnica kaže da treba slušati sve.', 'In our class there are kids from different families, and everyone has their own story. The teacher says we should listen to all of them. // In der Klasse sind Kinder aus verschiedenen Familien, jeder hat seine Geschichte. Die Lehrerin sagt, man soll allen zuhören. // Sınıfta farklı ailelerden çocuklar var, herkesin kendi hikâyesi var. Öğretmen hepsini dinlememiz gerektiğini söylüyor.'],
      ['Hajra', 'Pametna žena. Slušaj sve, sine, i pamti žrtve – svačije. A činjenice provjeravaj. Hajde, uključi taj tvoj telefon, pa da počnemo.', 'A wise woman. Listen to everyone, son, and remember the victims – everyone’s. And check the facts. Come on, turn on that phone of yours and let’s begin. // Eine kluge Frau. Hör allen zu, mein Junge, und gedenke der Opfer – aller. Und überprüfe die Fakten. Mach dein Handy an, fangen wir an. // Akıllı bir kadın. Herkesi dinle oğlum, kurbanları hatırla – herkesinkini. Gerçekleri de kontrol et. Hadi, aç şu telefonunu, başlayalım.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why did the family keep silent? // Warum hat die Familie geschwiegen? // Aile neden sessiz kaldı?', ['to protect the children from their pain // um die Kinder vor ihrem Schmerz zu schützen // çocukları acılarından korumak için', 'because they forgot // weil sie es vergessen hatten // unuttukları için', 'because it was forbidden // weil es verboten war // yasak olduğu için'], 0),
      C('dialogue_comprehension', 'What is Hajra’s advice? // Was rät Hajra? // Hajra’nın tavsiyesi ne?', ['listen to everyone, remember all victims, check facts // allen zuhören, aller Opfer gedenken, Fakten prüfen // herkesi dinle, tüm kurbanları hatırla, gerçekleri kontrol et', 'forget the past // die Vergangenheit vergessen // geçmişi unut', 'only trust the family // nur der Familie trauen // yalnızca aileye güven'], 0),
      C('appropriate_response', 'Someone says: “Ne volim pričati o tome.” What is a sensitive reply? // Was ist eine einfühlsame Antwort? // Duyarlı bir yanıt hangisi?', ['Razumijem. Ako nekad poželiš, tu sam da slušam.', 'Ma hajde, pričaj!', 'Onda nije ni bilo tako strašno.'], 0),
      C('vocabulary_in_context', 'Hajra kaže da šutnja ne liječi ___.', ['rane', 'grane', 'strane'], 0),
    ],
  },
  8: {
    i: 'Write a reflective text about memory. // Schreib einen nachdenklichen Text über Erinnerung. // Hafıza üzerine düşündürücü bir metin yazın.',
    v: [
      n('refleksija', 'f', 'refleksije', 'reflection (text) // die Reflexion // düşünce yazısı|yansıma'),
      v('s vremenske distance', 'phrase', 'with hindsight|from a distance in time // mit zeitlichem Abstand // zaman mesafesiyle'),
      vb('osvijestiti', 'osvijestim,osvijeste,osvijestio', 'to become aware of|to realise // sich bewusst machen // farkına varmak'),
    ],
    s: [
      s('S vremenske distance osvijestio sam koliko su mi te priče značile.', 'With hindsight I realised how much those stories meant to me. // Mit zeitlichem Abstand wurde mir bewusst, wie viel mir diese Geschichten bedeuteten. // Aradan zaman geçince o hikâyelerin bana ne kadar önemli olduğunu fark ettim.', 'osvijestio', { alt: ['S vremenske distance osvijestila sam koliko su mi te priče značile.'] }),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a reflective text (180–220 words): “Why remember?” Use a personal or family memory (from any country) or a place of remembrance you visited. Use the pluperfect at least once and reported speech. Write respectfully; no invented historical facts. // Schreib einen nachdenklichen Text (180–220 Wörter): „Warum erinnern?“ Respektvoll, keine erfundenen Fakten. // Düşündürücü bir metin yazın (180–220 kelime): “Neden hatırlamalı?” Saygılı olun; tarihî bilgi uydurmayın.', 180, 220,
        'Zašto se sjećati?\n\nKad sam bila dijete, mislila sam da je historija nešto što piše u udžbenicima. Tek kad je moj djed, koji je bio došao u Njemačku kao mladić, počeo pričati o svom selu u Anadoliji, shvatila sam da historija ima lica i glasove.\n\nDjed je govorio da je najteže bilo to što se nije bio stigao oprostiti s majkom. Kad se nakon mnogo godina vratio, nje više nije bilo. Prema njegovim riječima, to je bio trenutak kad je razumio da odlazak uvijek nešto uzme.\n\nS vremenske distance osvijestila sam da sjećanje nije samo pogled unazad. Ono je i odgovornost. Ako zaboravimo priče ljudi koji su patili, rizikujemo da ponovimo iste greške. U isto vrijeme, sjećanje ne smije postati oružje protiv drugih. Svaka porodica i svaka zajednica ima svoje rane, i svaka zaslužuje da bude saslušana.\n\nZato mislim da se trebamo sjećati na dva načina: s poštovanjem prema žrtvama i s otvorenošću prema tuđim pričama. Samo tako sjećanje može biti most, a ne zid.',
        ck2('Uses the pluperfect and reported speech at least once. // Plusquamperfekt und indirekte Rede verwendet. // Pluskvamperfekt ve dolaylı anlatım kullanıldı.', 'Respectful tone; no invented historical facts. // Respektvoll, keine erfundenen Fakten. // Saygılı ton; uydurma tarih bilgisi yok.', 'struct', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
      C('correct_sentence_selection', 'Which sentence uses the pluperfect correctly? // Welcher Satz verwendet das Plusquamperfekt richtig? // Hangi cümle pluskvamperfekti doğru kullanıyor?', ['Nije se bio stigao oprostiti s majkom.', 'Nije se bila stigao oprostiti s majkom.', 'Nije se bio stigla oprostiti s majkom.'], 0),
    ],
  },
  9: {
    i: 'Present a museum. // Stell ein Museum vor. // Bir müzeyi tanıtın.',
    r: 'muzej eksponat izlozba',
    v: [
      n('stalna postavka', 'f', 'stalne postavke', 'permanent exhibition // die Dauerausstellung // kalıcı sergi'),
      n('kustos', 'm', 'kustosi', 'curator // der Kurator // küratör', { n: 'Feminine: kustosica. // Weiblich: kustosica. // Dişil: kustosica.' }),
      v('vrijedan posjete', 'phrase', 'worth a visit // einen Besuch wert // ziyarete değer', { f: { f: 'vrijedna posjete', n: 'vrijedno posjete' } }),
    ],
    s: [
      s('Stalna postavka muzeja zauzima dva sprata, a kustosi svake godine pripremaju i povremene izložbe.', 'The museum’s permanent exhibition occupies two floors, and every year the curators also prepare temporary exhibitions. // Die Dauerausstellung belegt zwei Etagen, und jedes Jahr bereiten die Kuratoren Sonderausstellungen vor. // Müzenin kalıcı sergisi iki katı kaplıyor, küratörler her yıl geçici sergiler de hazırlıyor.', 'Stalna postavka'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Present a museum you know (2 minutes; in BiH or anywhere): where it is, what it shows, the permanent exhibition, one object that impressed you, who should visit and why. Give only facts you are sure of. // Stell ein Museum vor (2 Minuten). Nur sichere Fakten. // Bildiğiniz bir müzeyi tanıtın (2 dakika). Yalnızca emin olduğunuz bilgileri verin.', m: 'Želim vam predstaviti Muzej ratnog djetinjstva u Sarajevu. Muzej se nalazi blizu centra grada, na Logavinoj ulici. Stalna postavka sastoji se od ličnih predmeta ljudi koji su bili djeca za vrijeme rata: igračaka, dnevnika, crteža i pisama. Uz svaki predmet nalazi se kratka priča njegovog vlasnika. Mene je najviše dirnula jedna obična dječja jakna, uz koju je pisalo samo nekoliko rečenica o prijateljstvu. Muzej ne govori o politici, nego o djetinjstvu, i zato je, po mom mišljenju, vrijedan posjete za svakoga, posebno za mlade. Savjetujem vam da odvojite barem sat vremena i da ne žurite.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'A visitor asks: “Je li muzej pogodan za djecu?” You are the guide and unsure. // Du bist unsicher. // Emin değilsiniz.', ['Koliko ja znam, jeste, ali za tačne preporuke bolje je pitati kustosicu.', 'Naravno, sve je za djecu.', 'Ne znam, nije moj problem.'], 0),
    ],
  },
  10: {
    i: 'Review: memory vocabulary, the pluperfect, reporting testimonies. // Wiederholung: Wortschatz Erinnerung, Plusquamperfekt, Zeugenberichte wiedergeben. // Tekrar: hafıza kelimeleri, pluskvamperfekt, tanıklık aktarma.',
    r: '*', xm: 6,
    s: [
      s('Kad su stigli na memorijal, komemoracija je već bila počela.', 'When they arrived at the memorial, the commemoration had already begun. // Als sie zur Gedenkstätte kamen, hatte die Gedenkfeier schon begonnen. // Anma alanına vardıklarında tören çoktan başlamıştı.', 'bila počela'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Muzej čuva lična ___ preživjelih.', ['svjedočanstva', 'granatiranja', 'raspade'], 0),
      Z('verb_conjugation', 'Kad je komšinica došla, mi smo već ___ (večerati). :: bili večerali,bio večerao,bila večerala', ['bili večerali'], 'When the neighbour came, we had already had dinner. // Als die Nachbarin kam, hatten wir schon zu Abend gegessen. // Komşu geldiğinde biz çoktan akşam yemeğini yemiştik.'),
      I('sentence_transformation', 'Report: Hajra: „Šutnja ne liječi.“ → Hajra kaže da … // Indirekte Rede: // Dolaylı anlatım:', 'Hajra kaže da šutnja ne liječi.'),
      C('listen_select', 'What is the announcement about? // Worum geht es in der Durchsage? // Duyuru ne hakkında?', ['a minute of silence at noon // eine Schweigeminute um 12 Uhr // öğlen saygı duruşu', 'a concert // ein Konzert // bir konser', 'a closed road // eine gesperrte Straße // kapalı bir yol'], 0, { i: LISTEN, a: 'Poštovani građani, danas u podne, povodom godišnjice, svi učesnici komemoracije pozvani su da minutom šutnje odaju počast žrtvama.' }),
      W('short_message', 'Write a short condolence message (40–60 words) to a colleague whose grandfather has died. Use a formal, warm tone. // Schreib eine kurze Beileidsnachricht (40–60 Wörter). // Kısa bir taziye mesajı yazın (40–60 kelime).', 40, 60, 'Draga Selma, žao mi je što sam čula za smrt tvog djeda. Znam koliko ti je značio i koliko si voljela njegove priče. Neka ti uspomene na njega budu utjeha. Ako ti bilo šta treba – da preuzmem neki posao ili samo da popijemo kafu – tu sam. Iskreno saučešće tebi i porodici.', ck2('task', 'len'), { rubric: ['task', 'formality', 'grammar'] }),
    ],
  },
};
