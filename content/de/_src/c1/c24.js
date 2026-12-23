const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Mainstream, scene, cult: talking about popular culture. // Ana akım, sahne, kült: popüler kültür. // Mainstream, scena, kult: popularna kultura.",
    v: [
      n('Mainstream', 'm', '(kein Plural)', "mainstream // ana akım // mainstream|glavni tok"),
      n('Subkultur', 'f', 'die Subkulturen', "subculture // alt kültür // supkultura"),
      n('Popkultur', 'f', '(kein Plural)', "pop culture // popüler kültür // popularna kultura"),
      n('Hochkultur', 'f', '(kein Plural)', "high culture // yüksek kültür // visoka kultura"),
      n('Kult', 'm', '(kein Plural)', "cult (status) // kült // kult", { id: 'kult-status' }),
      n('Nische', 'f', 'die Nischen', "niche // niş // niša"),
      n('Kommerzialisierung', 'f', '(kein Plural)', "commercialisation // ticarileşme // komercijalizacija"),
      n('Authentizität', 'f', '(kein Plural)', "authenticity // sahicilik // autentičnost"),
    ],
    r: 'szene',
    s: [
      s('Was gestern noch Subkultur war, ist heute oft Mainstream.', "What was subculture yesterday is often mainstream today. // Dün alt kültür olan bugün çoğu zaman ana akım. // Ono što je jučer bila supkultura, danas je često mainstream.", 'Subkultur'),
      s('Mit der Kommerzialisierung verliert eine Szene oft ihre Authentizität – sagen zumindest die Alteingesessenen.', "With commercialisation a scene often loses its authenticity – at least according to the old hands. // Ticarileşmeyle bir sahne çoğu zaman sahiciliğini kaybeder – en azından eskiler öyle söylüyor. // Komercijalizacijom scena često gubi autentičnost – barem tako kažu starosjedioci.", 'Kommerzialisierung'),
    ],
    x: [
      M('definition_matching', [['die Subkultur', 'Gruppe mit eigenen Normen innerhalb einer Gesellschaft'], ['die Nische', 'kleiner, spezieller Bereich'], ['die Hochkultur', 'Oper, Theater, klassische Literatur'], ['die Authentizität', 'Echtheit, Glaubwürdigkeit']]),
      K('word_categorization', [['eher Hochkultur', ['Oper', 'Lyrikband', 'Sinfoniekonzert']], ['eher Popkultur', ['Streamingserie', 'Rapalbum', 'Comic']]]),
      C('vocabulary_in_context', 'Die Serie hat inzwischen ___status – Fans treffen sich sogar zu Konventionen.', ['Kult', 'Nischen', 'Hoch'], 0),
    ],
  },
  2: {
    i: "Reading: techno in Berlin – portrait of a subculture. // Okuma: Berlin'de tekno – bir alt kültür portresi. // Čitanje: techno u Berlinu – portret supkulture.",
    g: ['de-g-appositions-attributes', "Essays on culture use appositions to introduce people and places: der Tresor, einer der ersten Clubs nach dem Mauerfall, … // Açıklayıcı eklerle kişi ve yer tanıtımı. // Apozicije za uvođenje osoba i mjesta.",
      [['Der Tresor, einer der ersten Technoclubs nach dem Mauerfall, eröffnete 1991.', "Tresor, one of the first techno clubs after the fall of the Wall, opened in 1991. // Duvar'ın yıkılmasından sonraki ilk tekno kulüplerinden biri olan Tresor 1991'de açıldı. // Tresor, jedan od prvih techno klubova nakon pada Zida, otvoren je 1991."]]],
    v: [n('Clubkultur', 'f', '(kein Plural)', "club culture // kulüp kültürü // klupska kultura"), n('Brachfläche', 'f', 'die Brachflächen', "wasteland, vacant lot // boş arazi // pustopoljina|zapušteni prostor"), n('Kulturerbe', 'n', '(kein Plural)', "cultural heritage // kültürel miras // kulturno naslijeđe")],
    r: 'subkultur kommerzialisierung authentizitaet',
    rd: rd('Techno in Berlin', 'essay', `
Als 1989 die Mauer fiel, hinterließ sie mitten in Berlin eine Stadt voller Leerstellen: verlassene Fabriken, Bunker, Kellergewölbe, Brachflächen, um die sich niemand kümmerte. In genau diesen Räumen entstand eine Szene, die Berlin bis heute prägt – die Technokultur.

Der Tresor, einer der ersten Clubs dieser Zeit, eröffnete 1991 in den Kellerräumen eines ehemaligen Kaufhauses. Dort trafen junge Leute aus Ost und West aufeinander, die sich bis dahin kaum gekannt hatten. Die Musik, ein harter, repetitiver Sound aus Detroit und Europa, schien wie gemacht für diesen Moment des Aufbruchs. Die Love Parade, ein Straßenumzug, der 1989 mit wenigen Hundert Menschen begonnen hatte, wuchs in den 1990er-Jahren zu einem Massenereignis mit Hunderttausenden Teilnehmenden.

Mit dem Erfolg kamen die bekannten Konflikte. Investoren entdeckten die Brachflächen, Clubs mussten Neubauten weichen, die Mieten stiegen. Viele Alteingesessene kritisierten zudem die Kommerzialisierung: Aus einer Subkultur, deren Ideale Freiheit und Gleichheit auf der Tanzfläche waren, sei ein Tourismusmagnet geworden – mit langen Schlangen vor Clubs wie dem Berghain, der wohl bekanntesten und für ihre strenge Türpolitik berüchtigten Adresse der Stadt.

Zugleich wird die Clubkultur heute offiziell gewürdigt: 2024 wurde die Berliner Technokultur in das bundesweite Verzeichnis des immateriellen Kulturerbes aufgenommen. Ob das die Szene schützt oder musealisiert, ist unter ihren Anhängerinnen und Anhängern umstritten. Sicher ist nur, dass sich hier eine Frage stellt, die jede erfolgreiche Subkultur betrifft: Wie bleibt man authentisch, wenn alle dabei sein wollen?`,
      [['die Leerstelle', "gap, empty space // boşluk // praznina"], ['das Kellergewölbe', "vaulted cellar // tonozlu bodrum // podrumski svod"], ['der Aufbruch', "new beginning, departure // yeni başlangıç, atılım // polet|novi početak"], ['weichen', "to give way to // yer açmak, çekilmek // ustupiti mjesto"], ['berüchtigt', "notorious // kötü şöhretli // ozloglašen"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['Entstehung, Erfolg und Konflikte der Berliner Technokultur', 'die Geschichte der Berliner Mauer', 'die Musik aus Detroit'], 0),
        q('specific_information', 'Wo eröffnete der Tresor?', ['in den Kellerräumen eines ehemaligen Kaufhauses', 'in einem Bunker', 'auf einer Brachfläche im Freien'], 0),
        q('mc_comprehension', 'Welche Kritik äußern viele Alteingesessene?', ['Die Subkultur sei kommerzialisiert und zum Tourismusmagneten geworden.', 'Die Musik sei zu leise.', 'Es gebe zu wenige Clubs.'], 0),
        TF('Laut Text ist es unter den Anhängern unumstritten, dass die Aufnahme ins Kulturerbe die Szene schützt.', false),
        q('contextual_vocabulary', '„Die Love Parade, ein Straßenumzug, …“ – was ist „ein Straßenumzug“ grammatisch?', ['eine Apposition zu „die Love Parade“', 'ein Relativsatz', 'ein Hauptsatz'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Apposition statt Relativsatz: Das Berghain, das der wohl bekannteste Club der Stadt ist, hat eine strenge Türpolitik.', ['Das Berghain, der wohl bekannteste Club der Stadt, hat eine strenge Türpolitik.']),
    ],
  },
  3: {
    i: "Appositions: Goethe, der größte deutsche Dichter, … / mit Anna, meiner Kollegin. // Açıklayıcı ekler. // Apozicije.",
    g: ['de-g-appositions-attributes', "Appositions take the same case as their reference noun: mit Anna, meiner Kollegin (Dat.); für Herrn Kaya, den Trainer (Akk.). // Açıklayıcı ek aynı durumu alır. // Apozicija ima isti padež.",
      [['Die Ausstellung ist Nina Hagen gewidmet, der „Godmother of Punk“.', "The exhibition is dedicated to Nina Hagen, the 'Godmother of Punk'. // Sergi 'Punk'ın vaftiz annesi' Nina Hagen'e ithaf edilmiş. // Izložba je posvećena Nini Hagen, 'kumi punka'."]]],
    v: [n('Apposition', 'f', 'die Appositionen', "apposition // açıklayıcı ek // apozicija"), vb('widmen', 'widmet|widmete|hat gewidmet', "to dedicate // ithaf etmek // posvetiti")],
    x: [
      Z('multiple_blanks', 'Das Interview mit Murat, ___ Gründer des Labels, erschien gestern. Wir danken Frau Lang, ___ Kuratorin.', [['dem', ['dem', 'der', 'den']], ['der', ['der', 'die', 'dem']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Der Film handelt von Falco, dem bekanntesten österreichischen Popstar.', 'Der Film handelt von Falco, der bekannteste österreichische Popstar.', 'Der Film handelt von Falco, den bekanntesten österreichischen Popstar.'], 0),
      I('grammar_correction', 'Korrigieren Sie: Ich habe ein Autogramm von Lena, die Sängerin, bekommen.', ['Ich habe ein Autogramm von Lena, der Sängerin, bekommen.']),
      Z('fill_blank', 'Das Festival findet am Samstag, ___ 12. Juli, statt.', [['dem/den', ['dem', 'der', 'des']]]),
    ],
  },
  4: {
    i: "Listening: Who owns culture? A nuanced debate on cultural appropriation (fictional). // Dinleme: Kültür kimindir? Kültürel sahiplenme tartışması. // Slušanje: Čija je kultura? Rasprava o kulturnom prisvajanju.",
    v: [n('kulturelle Aneignung', 'f', '(kein Plural)', "cultural appropriation // kültürel sahiplenme // kulturno prisvajanje", { id: 'kulturelle-aneignung' }), n('Austausch', 'm', '(kein Plural)', "exchange // alışveriş, etkileşim // razmjena", { id: 'austausch-kultur' }), w('respektlos', 'adjective', "disrespectful // saygısız // bez poštovanja"), n('Machtgefälle', 'n', '(kein Plural)', "power imbalance // güç dengesizliği // neravnoteža moći")],
    r: 'popkultur kommerzialisierung',
    d: dl("Wem gehört Kultur? // Kültür kimindir? // Čija je kultura?", "A fictional podcast discussion between a cultural studies scholar and a musician. // Bir kültür bilimci ile bir müzisyen arasında (kurgusal) podcast tartışması. // Izmišljena podcast rasprava između kulturologinje i muzičara.", [
      ['Moderatorin', 'Ein Festival hat kürzlich eine Band ausgeladen, weil ihre weißen Mitglieder Dreadlocks tragen. Frau Prof. Okafor, ist das kulturelle Aneignung?', "A festival recently disinvited a band because its white members wear dreadlocks. Professor Okafor, is that cultural appropriation? // Bir festival yakın zamanda beyaz üyeleri rasta saç taşıdığı için bir grubun davetini geri çekti. Prof. Okafor, bu kültürel sahiplenme mi? // Jedan festival nedavno je otkazao poziv bendu jer njegovi bijeli članovi nose dredove. Profesorice Okafor, je li to kulturno prisvajanje?"],
      ['Prof. Okafor', 'Der Begriff beschreibt, dass sich eine dominante Gruppe Elemente einer marginalisierten Kultur aneignet – oft ohne Kontext und während dieselben Elemente bei den Angehörigen dieser Kultur abgewertet werden. Entscheidend ist also das Machtgefälle, nicht die Frisur an sich.', "The term describes a dominant group taking elements of a marginalised culture – often without context and while the same elements are devalued among members of that culture. So the decisive thing is the power imbalance, not the hairstyle as such. // Terim, baskın bir grubun marjinalleştirilmiş bir kültürün öğelerini sahiplenmesini anlatır – çoğu zaman bağlamsız ve aynı öğeler o kültürün mensuplarında küçümsenirken. Belirleyici olan güç dengesizliğidir, saç modeli değil. // Pojam opisuje kad dominantna grupa prisvaja elemente marginalizirane kulture – često bez konteksta i dok se isti elementi kod pripadnika te kulture obezvređuju. Odlučujuća je dakle neravnoteža moći, a ne frizura sama po sebi."],
      ['Moderatorin', 'Herr Novak, Sie mischen in Ihrer Musik Balkan-Brass mit Elektro. Haben Sie da Bedenken?', "Mr Novak, you mix Balkan brass with electro in your music. Do you have any concerns? // Bay Novak, müziğinizde Balkan bandosunu elektronikle karıştırıyorsunuz. Endişeniz var mı? // Gospodine Novak, u svojoj muzici miješate balkanske limene duvače i elektroniku. Imate li dileme?"],
      ['Novak', 'Ich bin selbst halb Serbe, halb Österreicher, also … wem gehört meine Musik? Ich glaube, Kultur hat immer von Austausch gelebt. Problematisch wird es, wenn man nur nimmt, ohne zu kennen, zu nennen oder zu teilen – etwa, wenn ich die Musiker, von denen ich lerne, nie bezahlen oder erwähnen würde.', "I'm half Serbian, half Austrian myself, so … who owns my music? I believe culture has always lived from exchange. It becomes problematic when you only take without knowing, naming or sharing – for example if I never paid or mentioned the musicians I learn from. // Ben de yarı Sırp, yarı Avusturyalıyım, yani … müziğim kimin? Kültürün her zaman etkileşimle yaşadığına inanıyorum. Sorun, tanımadan, adını anmadan ya da paylaşmadan yalnızca almakla başlar – örneğin öğrendiğim müzisyenlere hiç ödeme yapmasaydım ya da onlardan söz etmeseydim. // I sam sam pola Srbin, pola Austrijanac, pa … čija je moja muzika? Vjerujem da je kultura uvijek živjela od razmjene. Problematično postaje kad samo uzimaš, a da ne poznaješ, ne navodiš i ne dijeliš – npr. kad muzičare od kojih učim nikad ne bih platio ni spomenuo."],
      ['Prof. Okafor', 'Da stimme ich zu. Pauschale Verbote halte ich für wenig hilfreich. Aber die Frage, wer an einer Kultur verdient und wer dafür diskriminiert wird, sollte man ernst nehmen.', "I agree. I don't think blanket bans are very helpful. But the question of who profits from a culture and who is discriminated against for it should be taken seriously. // Katılıyorum. Genel yasakları pek yararlı bulmuyorum. Ama bir kültürden kimin kazandığı ve bu yüzden kimin ayrımcılığa uğradığı sorusu ciddiye alınmalı. // Slažem se. Paušalne zabrane ne smatram korisnim. Ali pitanje ko zarađuje na nekoj kulturi, a ko je zbog nje diskriminisan, treba shvatiti ozbiljno."],
    ]),
    x: [
      C('extended_listening', 'Was ist laut Prof. Okafor bei kultureller Aneignung entscheidend?', ['das Machtgefälle zwischen den Gruppen', 'die Frisur an sich', 'die Lautstärke der Musik'], 0),
      C('extended_listening', 'Wann wird kultureller Austausch laut Novak problematisch?', ['wenn man nur nimmt, ohne zu kennen, zu nennen oder zu teilen', 'wenn man Musik mischt', 'wenn man auf Festivals spielt'], 0),
      C('speaker_intention', 'Welche Haltung haben beide Gesprächspartner gemeinsam?', ['Sie lehnen pauschale Verbote ab, nehmen die Frage nach Macht und Gewinn aber ernst.', 'Sie fordern ein Verbot aller Mischformen.', 'Sie halten das Thema für unwichtig.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Kultur hat immer von Austausch gelebt.'], { audio: 'Kultur hat immer von Austausch gelebt.' }),
    ],
  },
  5: {
    i: "Stacking attributes: der Erfolg der von Fans gegründeten Band aus Wien. // Niteleyicileri yığmak. // Nagomilavanje atributa.",
    g: ['de-g-appositions-attributes', "Before the noun: article + participle group + adjective; after the noun: genitive → prepositional phrase → relative clause. // Adın önü ve arkası. // Ispred i iza imenice.",
      [['Die Kritik der Fans an den seit Jahren steigenden Ticketpreisen wird lauter.', "The fans' criticism of ticket prices, which have been rising for years, is getting louder. // Hayranların yıllardır artan bilet fiyatlarına yönelik eleştirisi yükseliyor. // Kritika fanova na cijene karata koje godinama rastu postaje glasnija."]]],
    v: [n('Fangemeinde', 'f', 'die Fangemeinden', "fan base // hayran kitlesi // baza fanova"), w('unabhängig', 'adjective', "independent (label) // bağımsız // nezavisan", { id: 'unabhaengig-label' })],
    x: [
      O('word_ordering', 'Ordnen Sie die Nominalgruppe.', 'die || Begeisterung || der || Fangemeinde || für || das || neue || Album || der || Band'),
      I('sentence_transformation', 'Machen Sie eine Nominalgruppe: Die Band wurde von Fans gegründet. Sie kommt aus Wien. Sie hat Erfolg. → der Erfolg …', ['der Erfolg der von Fans gegründeten Band aus Wien']),
      C('correct_sentence_selection', 'Welche Reihenfolge ist am klarsten?', ['die Kritik der Musiker an den Plattformen, die kaum zahlen', 'die Kritik an den Plattformen der Musiker, die kaum zahlen', 'die an den Plattformen Kritik der Musiker, die kaum zahlen'], 0),
      I('sentence_transformation', 'Lösen Sie auf: die von einem unabhängigen Label veröffentlichte Platte', ['die Platte, die von einem unabhängigen Label veröffentlicht wurde', 'die Platte, die von einem unabhängigen Label veröffentlicht worden ist', 'die Platte, die ein unabhängiges Label veröffentlicht hat']),
    ],
  },
  6: {
    i: "Dialogue: Is pop music art? Debating high and popular culture. // Diyalog: Pop müzik sanat mı? // Dijalog: Je li pop muzika umjetnost?",
    v: [w('trivial', 'adjective', "trivial // önemsiz, sıradan // trivijalan"), w('anspruchsvoll', 'adjective', "demanding, sophisticated // nitelikli, zahmetli // zahtjevan", { id: 'anspruchsvoll-kunst' }), n('Geschmackssache', 'f', '(kein Plural)', "matter of taste // zevk meselesi // stvar ukusa")],
    r: 'hochkultur popkultur kult-status',
    d: dl("Ist Popmusik Kunst? // Pop müzik sanat mı? // Je li pop muzika umjetnost?", "Two friends argue after a concert. // İki arkadaş bir konserden sonra tartışıyor. // Dvoje prijatelja raspravljaju nakon koncerta.", [
      ['Max', 'Ehrlich, das war nett, aber Kunst? Drei Akkorde und ein Refrain, den man nach einmal Hören mitsingen kann.', "Honestly, that was nice, but art? Three chords and a chorus you can sing along to after hearing it once. // Açıkçası güzeldi ama sanat mı? Üç akor ve bir kez dinleyince eşlik edebileceğin bir nakarat. // Iskreno, bilo je lijepo, ali umjetnost? Tri akorda i refren koji možeš pjevati nakon jednog slušanja."],
      ['Selin', 'Na und? Dass etwas eingängig ist, heißt doch nicht, dass es trivial ist. Einen Song zu schreiben, den Millionen verstehen, ist ganz schön anspruchsvoll.', "So what? Being catchy doesn't mean being trivial. Writing a song that millions understand is really demanding. // Ne olmuş? Akılda kalıcı olması önemsiz olduğu anlamına gelmez. Milyonların anladığı bir şarkı yazmak çok zor. // Pa šta? To što je nešto pamtljivo ne znači da je trivijalno. Napisati pjesmu koju razumiju milioni prokleto je zahtjevno."],
      ['Max', 'Aber Kunst soll doch herausfordern, nicht nur gefallen.', "But art should challenge, not just please. // Ama sanat sadece hoşa gitmemeli, zorlamalı da. // Ali umjetnost treba izazivati, ne samo se dopadati."],
      ['Selin', 'Sagt wer? Mozart war zu seiner Zeit auch Unterhaltung. Die Trennung zwischen Hoch- und Popkultur ist, finde ich, vor allem eine Frage, wer bestimmt, was als wertvoll gilt.', "Says who? Mozart was entertainment in his time too. The division between high and pop culture is, I think, mainly a question of who decides what counts as valuable. // Kim diyor? Mozart da kendi zamanında eğlenceydi. Bence yüksek kültür ile popüler kültür ayrımı, asıl olarak neyin değerli sayılacağına kimin karar verdiği meselesi. // Ko to kaže? I Mozart je u svoje vrijeme bio zabava. Podjela na visoku i popularnu kulturu je, mislim, prije svega pitanje ko odlučuje šta se smatra vrijednim."],
      ['Max', 'Gut, vielleicht ist es am Ende Geschmackssache. Aber ein paar Kriterien muss es doch geben.', "OK, maybe in the end it's a matter of taste. But there must be some criteria. // Peki, belki sonunda zevk meselesi. Ama birkaç ölçüt olmalı. // Dobro, možda je na kraju stvar ukusa. Ali mora postojati nekoliko kriterija."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welches Argument bringt Selin mit Mozart?', ['Auch was heute als Hochkultur gilt, war früher Unterhaltung.', 'Mozart hat Popmusik erfunden.', 'Mozart ist langweilig.'], 0),
      C('speaker_intention', 'Was meint Selin mit „vor allem eine Frage, wer bestimmt, was als wertvoll gilt“?', ['Die Unterscheidung hat auch mit Macht und sozialem Status zu tun.', 'Sie will Kritikerin werden.', 'Sie mag keine Kunst.'], 0),
      R('roleplay', "Join the debate: is a pop phenomenon you like art? Use at least one apposition. // Tartışmaya katılın: Sevdiğiniz bir pop olgusu sanat mı? // Uključite se u raspravu: je li pop fenomen koji volite umjetnost?", [
        ['Max', 'Nenn mir ein Beispiel für Popmusik, die du als Kunst bezeichnen würdest.', "Give me an example of pop music you'd call art. // Bana sanat diyebileceğin bir pop müzik örneği ver. // Navedi mi primjer pop muzike koju bi nazvala umjetnošću."],
        LT(['Kraftwerk, die Pioniere der elektronischen Musik, haben mit einfachen Mitteln eine völlig neue Ästhetik geschaffen.', 'Keine Ahnung.', 'Alles ist Kunst.'], 0),
        ['Max', 'Und woran machst du das fest?', "And what's your basis for that? // Bunu neye dayandırıyorsun? // A na osnovu čega to tvrdiš?"],
        LT(['Daran, dass ihr Einfluss bis heute in vielen Genres hörbar ist und sie unser Hören verändert haben.', 'Weil ich sie mag.', 'Daran, dass sie teuer sind.'], 0),
      ]),
    ],
  },
  7: {
    i: "Hybridity and exchange: discussing cultural exchange in a globalised world. // Melezlik ve etkileşim. // Hibridnost i razmjena.",
    v: [
      n('Hybridität', 'f', '(kein Plural)', "hybridity // melezlik // hibridnost"),
      n('Globalisierung', 'f', '(kein Plural)', "globalisation // küreselleşme // globalizacija", { id: 'globalisierung-kultur' }),
      w('grenzüberschreitend', 'adjective', "cross-border // sınır ötesi // prekogranični"),
      n('Vereinheitlichung', 'f', '(kein Plural)', "standardisation, homogenisation // tekdüzeleşme // ujednačavanje"),
      n('Diaspora', 'f', 'die Diasporas', "diaspora // diaspora // dijaspora"),
      vb('vermischen', 'vermischt|vermischte|hat vermischt', "to mix, blend // karıştırmak // miješati"),
    ],
    r: 'austausch-kultur kulturelle-aneignung',
    s: [
      s('In der Musik der Diaspora vermischen sich Einflüsse aus Herkunfts- und Ankunftsland.', "In diaspora music, influences from the country of origin and the country of arrival blend. // Diaspora müziğinde köken ülke ile varılan ülkenin etkileri karışır. // U muzici dijaspore miješaju se utjecaji zemlje porijekla i zemlje dolaska.", 'Diaspora'),
      s('Kritiker der Globalisierung befürchten eine Vereinheitlichung der Kultur, Befürworter sehen neue Hybridität.', "Critics of globalisation fear cultural homogenisation, supporters see new hybridity. // Küreselleşme eleştirmenleri kültürün tekdüzeleşmesinden korkuyor, destekçiler yeni bir melezlik görüyor. // Kritičari globalizacije strahuju od ujednačavanja kulture, pristalice vide novu hibridnost.", 'Hybridität'),
    ],
    x: [
      M('definition_matching', [['die Hybridität', 'Mischung verschiedener kultureller Elemente'], ['die Diaspora', 'Gemeinschaft, die außerhalb ihres Herkunftslandes lebt'], ['grenzüberschreitend', 'über Landesgrenzen hinweg'], ['die Vereinheitlichung', 'alles wird gleich']]),
      K('word_categorization', [['eher Hybridität', ['Turbofolk mit Elektrobeats', 'Döner mit regionalen Zutaten', 'deutsch-türkischer Rap']], ['eher Vereinheitlichung', ['überall dieselben Ketten', 'weltweit gleiche Playlists', 'Einheitsarchitektur']]]),
      P('answer_spoken_question', { q: 'Nennen Sie ein Beispiel für kulturelle Hybridität aus Ihrem Alltag (Musik, Essen, Sprache …). Was finden Sie daran spannend?', model: 'Ein gutes Beispiel ist für mich die Sprache, die viele Jugendliche in meiner Stadt sprechen: Deutsch, aber mit Wörtern aus dem Türkischen, Arabischen und Bosnischen. „Yalla, gehen wir“ hört man ständig. Spannend finde ich, dass auch Jugendliche ohne Migrationsgeschichte diese Wörter benutzen – die Grenzen verschwimmen also.' }),
    ],
  },
  8: {
    i: "Culture: Schlager, Krautrock, Deutschrap – a short history of German pop music. // Kültür: Schlager, Krautrock, Alman rap'i. // Kultura: šlager, krautrock, njemački rep.",
    c: "Austria contributed its own wave, 'Austropop' (e.g. Falco, Rainhard Fendrich), and Switzerland has a lively dialect rap scene. // Avusturya 'Austropop' ile, İsviçre lehçe rap'iyle katkıda bulundu. // Austrija je doprinijela 'Austropopom', a Švicarska ima živu scenu dijalekatskog repa.",
    v: [n('Schlager', 'm', 'die Schlager', "Schlager (German popular song) // Schlager (Alman popüler şarkısı) // šlager"), n('Krautrock', 'm', '(kein Plural)', "Krautrock // Krautrock // krautrock"), n('Deutschrap', 'm', '(kein Plural)', "German rap // Alman rap'i // njemački rep")],
    rd: rd('Schlager, Krautrock, Deutschrap', 'culture', `
Wer an deutsche Popmusik denkt, denkt oft zuerst an den Schlager: eingängige Melodien, Texte über Liebe, Sehnsucht und Urlaub, gesungen auf Deutsch. In der Nachkriegszeit war er die erfolgreichste Musik im Land – nicht zuletzt, weil er eine heile Welt versprach, in der von Krieg und Schuld keine Rede war. Bis heute füllt der Schlager Hallen und Fernsehshows, auch wenn er bei Kritikern lange als kitschig galt.

Ganz anders klang, was Ende der 1960er- und in den 1970er-Jahren entstand: Bands wie Can aus Köln, Neu! und Kraftwerk aus Düsseldorf experimentierten mit Wiederholung, Elektronik und Klang. Britische Musikjournalisten nannten diese Musik etwas spöttisch „Krautrock“. Ausgerechnet dieser Sound, der sich bewusst von angloamerikanischen Vorbildern absetzen wollte, wurde international enorm einflussreich – Kraftwerk, die „Roboter“ aus Düsseldorf, gelten als Wegbereiter von Synthiepop, Hip-Hop und Techno.

In den 1990er-Jahren begann der Aufstieg des Deutschraps. Neben eher humorvollen Gruppen wie den Fantastischen Vier thematisierten Bands wie Advanced Chemistry mit „Fremd im eigenen Land“ früh Rassismus und die Erfahrung, als Kind von Eingewanderten nicht als deutsch wahrgenommen zu werden. Heute gehört Rap, oft von Künstlerinnen und Künstlern mit Migrationsgeschichte, zu den kommerziell erfolgreichsten Genres in Deutschland – und ist zugleich wegen mancher Texte, etwa mit sexistischen oder antisemitischen Inhalten, immer wieder Gegenstand heftiger Debatten.

Drei Genres, drei Epochen – und doch eine gemeinsame Frage: Wie klingt deutschsprachige Popmusik, die nicht nur kopiert, sondern eigene Wege geht?`,
      [['eingängig', "catchy // akılda kalıcı // pamtljiv|lako pamtljiv"], ['die heile Welt', "idyllic world // kusursuz dünya // idiličan svijet"], ['kitschig', "kitschy // kitsch, bayağı // kičast"], ['sich absetzen von', "to distance oneself from // -den ayrışmak // distancirati se od"], ['der Wegbereiter', "pioneer, trailblazer // öncü // preteča|pionir"]],
      [
        q('main_idea', 'Was stellt der Text vor?', ['drei prägende Genres der deutschen Popmusik und ihre Hintergründe', 'die Biografie von Kraftwerk', 'die Geschichte der Oper'], 0),
        q('specific_information', 'Wer prägte den Begriff „Krautrock“?', ['britische Musikjournalisten', 'die Band Can', 'deutsche Schlagersänger'], 0),
        q('mc_comprehension', 'Welches Thema griff „Fremd im eigenen Land“ auf?', ['Rassismus und die Erfahrung von Kindern Eingewanderter, nicht als deutsch wahrgenommen zu werden', 'Urlaub in Italien', 'Liebe und Sehnsucht'], 0),
        TF('Laut Text war Krautrock international kaum einflussreich.', false),
      ]),
    x: [
      M('word_matching', [['Kraftwerk', 'Elektronik aus Düsseldorf'], ['Schlager', 'eingängige Lieder über Liebe und Sehnsucht'], ['Advanced Chemistry', '„Fremd im eigenen Land“'], ['Can', 'experimentelle Band aus Köln']]),
    ],
  },
  9: {
    i: "Writing: an essay on a pop culture phenomenon. // Yazma: bir popüler kültür olgusu üzerine deneme. // Pisanje: esej o fenomenu popularne kulture.",
    g: ['de-g-appositions-attributes', "Essays introduce people, works and places with appositions and precise attributes – but avoid overloaded noun phrases. // Denemelerde açıklayıcı ekler; aşırı yüklemeyin. // Eseji koriste apozicije; izbjegavajte preopterećenje.",
      [['Taylor Swift, eine der erfolgreichsten Musikerinnen ihrer Generation, …', "Taylor Swift, one of the most successful musicians of her generation, … // Kuşağının en başarılı müzisyenlerinden biri olan Taylor Swift … // Taylor Swift, jedna od najuspješnijih muzičarki svoje generacije, …"]]],
    v: [n('Phänomen', 'n', 'die Phänomene', "phenomenon // olgu // fenomen", { id: 'phaenomen-kultur' }), w('massentauglich', 'adjective', "suitable for the mass market // kitlelere uygun // pogodan za mase")],
    r: 'subkultur mainstream kommerzialisierung authentizitaet hybriditaet apposition fangemeinde',
    x: [
      W('essay', "Write an essay (220–270 words) on a pop culture phenomenon of your choice (a series, a musician, a meme, a game, a fashion trend): what is it, why is it successful, what does it say about our time, critical aspects. Use at least three appositions and one stacked noun phrase. // Seçtiğiniz bir popüler kültür olgusu üzerine deneme (220–270 sözcük). En az üç açıklayıcı ek. // Esej (220–270 riječi) o fenomenu popularne kulture po izboru. Barem tri apozicije.", 220, 270, ['structure', 'coherence', 'grammar', 'vocabulary', 'task'],
        'K-Pop – mehr als nur Musik\n\nVor zwanzig Jahren kannten in Deutschland nur wenige koreanische Popmusik. Heute füllen Bands wie BTS, eine siebenköpfige Boyband aus Seoul, große Stadien in Europa. Wie lässt sich der Erfolg dieses Phänomens erklären?\n\nEin Grund ist die Perfektion der Inszenierung. K-Pop-Gruppen verbinden eingängige Melodien mit aufwendigen Choreografien und Videos, die gezielt für soziale Medien produziert werden. Ein zweiter Grund ist die enge Bindung an die Fangemeinde, die „Army“, wie sich die Fans von BTS nennen. Sie übersetzen Texte, organisieren Spendenaktionen und sorgen dafür, dass Songs weltweit in den Charts landen.\n\nK-Pop ist dabei ein Paradebeispiel für kulturelle Hybridität: Elemente aus amerikanischem Hip-Hop, europäischem Pop und koreanischer Tradition werden vermischt. Zugleich steht dahinter eine gezielte Förderung durch Staat und Unterhaltungsindustrie, die K-Pop als Teil koreanischer „Soft Power“ versteht.\n\nKritisch zu sehen sind die Arbeitsbedingungen in diesem System. Viele Idols, oft schon als Teenager unter Vertrag genommen, trainieren jahrelang unter enormem Druck. Die perfekte Oberfläche, die Fans so begeistert, hat also einen Preis.\n\nInsgesamt zeigt K-Pop, wie Popkultur heute funktioniert: global, digital und stark von Fans mitgestaltet. Ob man die Musik mag, ist Geschmackssache – als kulturelles Phänomen verdient sie jedenfalls Aufmerksamkeit.',
        ["phenomenon described // olgu anlatıldı // fenomen opisan", "reasons for success // başarı nedenleri // razlozi uspjeha", "critical aspects // eleştirel yönler // kritički aspekti", "three appositions // üç açıklayıcı ek // tri apozicije"]),
    ],
  },
  10: {
    i: "Review: popular culture, appositions and attributes. // Tekrar: popüler kültür, açıklayıcı ekler ve niteleyiciler. // Ponavljanje: popularna kultura, apozicije i atributi.",
    g: ['de-g-extended-participial-attributes', "Extended attributes between article and noun: die [von Kritikern lange belächelte] Musik. // Genişletilmiş niteleyiciler. // Prošireni atributi.",
      [['Die von Kritikern lange belächelte Schlagermusik erlebt ein Comeback.', "Schlager music, long smiled at by critics, is making a comeback. // Eleştirmenlerin uzun süre küçümsediği Schlager müziği geri dönüyor. // Šlager muzika, kojoj su se kritičari dugo podsmijevali, doživljava povratak."]]],
    r: 'mainstream subkultur hochkultur nische kommerzialisierung authentizitaet clubkultur kulturerbe kulturelle-aneignung machtgefaelle fangemeinde hybriditaet diaspora vereinheitlichung schlager krautrock',
    x: [
      Z('multiple_blanks', 'Ein Abend mit Falco, ___ bekanntesten Popstar Österreichs, und Nina Hagen, ___ Ikone des Punk.', [['dem', ['dem', 'der', 'den']], ['der', ['der', 'die', 'dem']]]),
      I('sentence_transformation', 'Erweitertes Attribut: die Musik, die von Kritikern lange belächelt wurde', ['die von Kritikern lange belächelte Musik']),
      M('definition_matching', [['die Kommerzialisierung', 'etwas wird vor allem auf Profit ausgerichtet'], ['das Machtgefälle', 'ungleiche Verteilung von Macht'], ['das Kulturerbe', 'Kultur, die bewahrt werden soll'], ['die Nische', 'kleiner, spezialisierter Bereich']]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wir sprachen mit Herrn Novak, einem Musiker aus Wien.', 'Wir sprachen mit Herrn Novak, ein Musiker aus Wien.', 'Wir sprachen mit Herrn Novak, einen Musiker aus Wien.'], 0),
      C('antonym_selection', 'Was ist das Gegenteil von „Vereinheitlichung“?', ['Vielfalt', 'Globalisierung', 'Kommerzialisierung'], 0),
    ],
  },
};
