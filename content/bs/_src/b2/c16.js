// B2 c16 Turizam – Tourism
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Tourism: offer, destination, season, overtourism. // Tourismus: Angebot, Reiseziel, Saison, Übertourismus. // Turizm: teklif, destinasyon, sezon, aşırı turizm.',
    r: 'ponuda smjestaj nocenje odrziv bastina',
    v: [
      n('turistička ponuda', 'f', 'turističke ponude', 'tourist offer|range of tourist services // das touristische Angebot // turistik teklif|turizm hizmetleri'),
      n('destinacija', 'f', 'destinacije', 'destination // das Reiseziel // destinasyon|gidilecek yer'),
      n('glavna sezona', 'f', null, 'high season|peak season // die Hauptsaison // yüksek sezon'),
      v('van sezone', 'phrase', 'off season // außerhalb der Saison // sezon dışı'),
      n('prekomjerni turizam', 'm', null, 'overtourism // der Übertourismus // aşırı turizm'),
      n('jednodnevni posjetilac', 'm', 'jednodnevni posjetioci', 'day visitor|day-tripper // der Tagesbesucher // günübirlikçi'),
      n('turoperator', 'm', 'turoperatori', 'tour operator // der Reiseveranstalter // tur operatörü'),
      n('ugostiteljstvo', 'n', null, 'hospitality industry|catering // das Gastgewerbe // ağırlama sektörü|yeme-içme sektörü'),
      v('privlačan', 'adjective', 'attractive // attraktiv|anziehend // çekici', { f: { f: 'privlačna', n: 'privlačno' }, id: 'privlacan-b2' }),
    ],
    s: [
      s('Van sezone grad je miran, a u glavnoj sezoni ulice su pune jednodnevnih posjetilaca.', 'Off season the town is quiet, and in peak season the streets are full of day-trippers. // Außerhalb der Saison ist die Stadt ruhig, in der Hauptsaison sind die Straßen voller Tagesbesucher. // Sezon dışında şehir sakin, yüksek sezonda ise sokaklar günübirlikçilerle dolu.', 'jednodnevnih posjetilaca'),
      s('Turoperatori traže nove destinacije koje još nisu otkrile mase.', 'Tour operators are looking for new destinations not yet discovered by the masses. // Reiseveranstalter suchen neue Ziele, die die Massen noch nicht entdeckt haben. // Tur operatörleri kitlelerin henüz keşfetmediği yeni destinasyonlar arıyor.', 'destinacije'),
      s('Od turizma ne živi samo ugostiteljstvo, nego i prevoz, trgovina i zanatstvo.', 'It is not only hospitality that lives from tourism, but also transport, retail and crafts. // Vom Tourismus lebt nicht nur das Gastgewerbe, sondern auch Verkehr, Handel und Handwerk. // Turizmden sadece ağırlama sektörü değil, ulaşım, ticaret ve zanaat da geçiniyor.', 'ugostiteljstvo'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['prekomjerni turizam', 'previše turista za jedno mjesto'], ['jednodnevni posjetilac', 'turista koji ne ostaje preko noći'], ['turoperator', 'firma koja organizuje putovanja'], ['van sezone', 'u periodu kad dolazi malo turista']], { i: I2.def }),
      C('antonym_selection', 'glavna sezona ↔ ?', ['van sezone', 'turistička ponuda', 'destinacija'], 0, { i: I2.ant }),
      C('vocabulary_in_context', 'Hoteli, restorani i kafići dio su ___.', ['ugostiteljstva', 'turoperatora', 'destinacije'], 0),
      K('word_categorization', [['people and firms // Personen und Firmen // kişiler ve firmalar', ['turoperator', 'jednodnevni posjetilac', 'vodič']], ['time // Zeit // zaman', ['glavna sezona', 'van sezone']]]),
    ],
  },
  2: {
    i: 'Read: is Mostar suffering from overtourism? An opinion piece; the author is invented. // Lies: leidet Mostar unter Übertourismus? Der Autor ist erfunden. // Okuyun: Mostar aşırı turizmden mi muzdarip? Yazar uydurmadır.',
    r: 'guzva skakac svjetska-bastina stanovnik',
    v: [
      vb('preplaviti', 'preplavim,preplave,preplavio', 'to flood|to overrun // überschwemmen|überfluten // istila etmek|doldurmak'),
      n('kruzer', 'm', 'kruzeri', 'cruise ship // das Kreuzfahrtschiff // yolcu gemisi|kruvaziyer'),
      v('na štetu', 'phrase', 'at the expense of (Bosnian: + gen.) // zu Lasten von // … zararına'),
    ],
    rd: rd2('Previše turista na Starom mostu?', 'article',
      'Ovo je izmišljen komentar izmišljenog autora; opisane pojave su općenite.\n\nKo je ljeti, oko podne, pokušao preći Stari most, zna o čemu govorim. Kamene ulice Kujundžiluka preplave grupe jednodnevnih posjetilaca, koji često dolaze autobusima s jadranske obale, gdje su ih iskrcali kruzeri. Za nekoliko sati vide most, naprave fotografiju, kupe magnet – i odu.\n\nNe treba biti nepravedan: turizam je Mostaru donio posao, obnovljene kuće i ime u svijetu. Stari most i stari dio grada upisani su na UNESCO-vu listu svjetske baštine, i potpuno je razumljivo da ih ljudi žele vidjeti. Mnoge porodice žive od apartmana, restorana i suvenirnica.\n\nAli postavlja se pitanje: ko od toga ima najviše koristi? Jednodnevni posjetilac u gradu ostavi malo novca, a gužva ostaje. Neki stanovnici starog grada kažu da su se odselili jer im je život u centru postao nepodnošljiv, a kuće se pretvaraju u apartmane, na štetu komšiluka.\n\nRješenje, po mom mišljenju, nije manje turista, nego drugačiji turizam: ljudi koji ostaju duže, upoznaju i okolinu – Blagaj, Počitelj, vinograde – i koji ne dolaze svi u isto vrijeme. Za to su potrebni planiranje, saradnja s turoperatorima i, nažalost, rijetka vrlina – strpljenje.',
      [['iskrcati', 'to disembark|to unload // ausschiffen|ausladen // indirmek (gemiden)'], ['suvenirnica', 'souvenir shop // der Souvenirladen // hediyelik eşya dükkânı'], ['nepodnošljiv', 'unbearable // unerträglich // dayanılmaz'], ['korist', 'benefit // der Nutzen // fayda'], ['vrlina', 'virtue // die Tugend // erdem']],
      [
        qi('Šta je glavna teza autora?', ['Mostaru ne treba manje turista, nego drugačiji, održiviji turizam.', 'Turizam treba potpuno zabraniti.', 'Mostar nema dovoljno turista.'], 0),
        qs('Odakle često dolaze jednodnevni posjetioci?', ['s jadranske obale, s kruzera', 'iz Sarajeva vozom', 'iz Beča avionom'], 0),
        qm('Šta autor priznaje kao pozitivno?', ['turizam je donio posao i obnovljene kuće', 'turisti ne prave gužvu', 'kruzeri ostavljaju mnogo novca'], 0),
        qt('Autor kaže da su svi stanovnici starog grada zadovoljni.', 1),
        qv('„Na štetu komšiluka“ znači da …', ['komšiluk zbog toga gubi', 'komšiluk dobija novac', 'komšije rade u turizmu'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the steps of the argument. // Ordne die Argumentationsschritte. // Argümanın adımlarını sıralayın.', 'Opis problema: gužva u podne. || Priznavanje koristi od turizma. || Pitanje: ko ima najviše koristi? || Prijedlog: drugačiji turizam.'),
      C('main_idea', 'How does the author build credibility? // Wie schafft der Autor Glaubwürdigkeit? // Yazar inandırıcılığı nasıl sağlıyor?', ['by acknowledging the benefits before criticising // indem er Vorteile anerkennt, bevor er kritisiert // eleştirmeden önce faydaları kabul ederek', 'by quoting statistics // durch Statistiken // istatistik vererek', 'by insulting tourists // durch Beleidigungen // turistlere hakaret ederek'], 0),
      C('contextual_vocabulary', '„Preplave grupe posjetilaca“ – šta znači „preplaviti“ ovdje?', ['ispuniti potpuno, u velikom broju', 'očistiti', 'zatvoriti'], 0),
    ],
  },
  3: {
    i: 'Persuasive language in tourism: neodoljiv, jedinstven, otkrijte … // Überzeugende Sprache im Tourismus. // Turizmde ikna edici dil.',
    r: 'otkriti',
    v: [
      v('neodoljiv', 'adjective', 'irresistible // unwiderstehlich // karşı konulmaz', { f: { f: 'neodoljiva', n: 'neodoljivo' } }),
      v('jedinstven', 'adjective', 'unique // einzigartig // eşsiz', { f: { f: 'jedinstvena', n: 'jedinstveno' } }),
      v('netaknut', 'adjective', 'untouched|unspoilt // unberührt // el değmemiş', { f: { f: 'netaknuta', n: 'netaknuto' } }),
      v('autentičan', 'adjective', 'authentic // authentisch // otantik|sahici', { f: { f: 'autentična', n: 'autentično' } }),
      v('skriveni dragulj', 'phrase', 'hidden gem // verstecktes Juwel // saklı cennet|gizli mücevher'),
    ],
    s: [
      s('Otkrijte netaknutu prirodu i autentičnu kuhinju jedinstvenog kraja!', 'Discover the unspoilt nature and authentic cuisine of a unique region! // Entdecken Sie die unberührte Natur und authentische Küche einer einzigartigen Region! // Eşsiz bir bölgenin el değmemiş doğasını ve otantik mutfağını keşfedin!', 'Otkrijte'),
      s('Zar ne zaslužujete odmor bez gužve, u skrivenom dragulju Hercegovine?', 'Don’t you deserve a holiday without crowds, in a hidden gem of Herzegovina? // Haben Sie nicht einen Urlaub ohne Gedränge verdient, in einem versteckten Juwel der Herzegowina? // Kalabalıksız bir tatili, Hersek’in saklı cennetinde hak etmiyor musunuz?', 'skrivenom dragulju'),
      s('Pogled s tvrđave je jednostavno neodoljiv.', 'The view from the fortress is simply irresistible. // Der Blick von der Festung ist einfach unwiderstehlich. // Kaleden manzara gerçekten karşı konulmaz.', 'neodoljiv'),
    ],
    g: gn('bs-g-persuasive-language', 'Tourism texts persuade with evaluative adjectives (neodoljiv, jedinstven, netaknut, autentičan), imperatives in the polite plural (Otkrijte, Doživite, Uživajte), rhetorical questions (Zar ne zaslužujete …?), the inclusive “we” (Čekamo vas!) and triads (planine, rijeke i gostoprimstvo). As a reader, check whether concrete information (prices, times, distances) is actually given behind the big words. // Tourismustexte überzeugen mit wertenden Adjektiven, höflichen Imperativen, rhetorischen Fragen, „wir“ und Dreierfiguren. Als Leser prüfen: Gibt es konkrete Infos hinter den großen Worten? // Turizm metinleri değerlendirici sıfatlar, nazik emir kipi, retorik sorular, “biz” ve üçlemelerle ikna eder. Okur olarak, büyük sözlerin arkasında somut bilgi var mı kontrol edin.',
      [['Doživite planine, rijeke i gostoprimstvo koje ćete pamtiti cijeli život!', 'Experience mountains, rivers and hospitality you will remember all your life! // Erleben Sie Berge, Flüsse und Gastfreundschaft, an die Sie sich ein Leben lang erinnern! // Ömür boyu hatırlayacağınız dağları, nehirleri ve misafirperverliği yaşayın!']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Make it persuasive (imperative, polite plural): “Možete posjetiti Blagaj.” → // Überzeugend (Imperativ): // İkna edici (emir kipi):', 'Posjetite Blagaj!|Posjetite Blagaj.|Otkrijte Blagaj!'),
      K('word_categorization', [['evaluative words // wertende Wörter // değerlendirici sözcükler', ['neodoljiv', 'jedinstven', 'netaknut']], ['concrete information // konkrete Information // somut bilgi', ['30 km od Mostara', 'otvoreno od 9 do 17', 'ulaz 5 KM (izmišljeno)']]]),
      C('correct_sentence_selection', 'Which sentence is a rhetorical question? // Welcher Satz ist eine rhetorische Frage? // Hangisi retorik soru?', ['Zar ne zaslužujete malo mira?', 'Koliko košta ulaznica?', 'Gdje je autobuska stanica?'], 0),
      C('synonym_selection', 'jedinstven = ?', ['neponovljiv', 'običan', 'skup'], 0, { i: I2.syn }),
    ],
  },
  4: {
    i: 'Listen to a tour guide at the Old Bridge. The guide is invented. // Hör einer Stadtführerin an der Alten Brücke zu. Sie ist erfunden. // Eski Köprü’de bir rehberi dinleyin. Rehber uydurmadır.',
    r: 'vodic-person skakac prema-legendi',
    v: [
      n('turistički vodič', 'm', 'turistički vodiči', 'tour guide // der Reiseführer (Person) // turist rehberi', { n: 'Feminine: turistička vodičica. // Weiblich: vodičica. // Dişil: vodičica.' }),
      v('pazite na', 'phrase', 'watch out for|mind (Bosnian: + acc.) // achten Sie auf // … -e dikkat edin'),
    ],
    s: [
      s('Prema legendi, graditelj je strahovao da most neće izdržati.', 'According to legend, the builder feared the bridge would not hold. // Der Legende nach fürchtete der Baumeister, die Brücke würde nicht halten. // Efsaneye göre mimar köprünün dayanmayacağından korkuyordu.', 'Prema legendi'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the guide warn the tourists about? // Wovor warnt die Führerin? // Rehber turistleri neye karşı uyarıyor?', ['the slippery stones of the bridge // die rutschigen Steine der Brücke // köprünün kaygan taşları', 'pickpockets only // nur Taschendiebe // sadece yankesiciler', 'the cold water // das kalte Wasser // soğuk su'], 0, { i: LISTEN, a: 'Ovo je izmišljena vodičica. Dobro došli na Stari most! Prije nego što krenemo preko, pazite na kamen: uglačan je od stoljeća koraka, pa je klizav, posebno kad pada kiša. Prema legendi, graditelj je toliko strahovao da most neće izdržati kad se skinu skele da je, kažu, unaprijed pripremio svoj grob. Most je, kao što vidite, izdržao – sve do rata, kad je srušen, a zatim obnovljen. Vidite li onog mladića u kupaćim gaćicama? To je skakač. Skače kad skupi dovoljno novca od publike, pa ako želite vidjeti skok, budite velikodušni!' }),
      C('speaker_intention', 'Why does the guide mention the jumper and money? // Warum erwähnt sie den Springer und das Geld? // Rehber neden atlayıcıdan ve paradan bahsediyor?', ['to explain the local custom with humour // um den Brauch humorvoll zu erklären // yerel geleneği esprili biçimde açıklamak için', 'to ask for a tip for herself // um für sich Trinkgeld zu bitten // kendisi için bahşiş istemek için', 'to warn against jumping // um vor dem Springen zu warnen // atlamaya karşı uyarmak için'], 0, { a: 'Skače kad skupi dovoljno novca od publike, pa ako želite vidjeti skok, budite velikodušni!' }),
      C('listen_select', 'What phrase does the guide use to introduce the story? // Mit welcher Wendung führt sie die Geschichte ein? // Hikâyeye hangi ifadeyle başlıyor?', ['Prema legendi', 'Prema statistici', 'Prema zakonu'], 0, { a: 'Prema legendi, graditelj je toliko strahovao da most neće izdržati.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Pazite na kamen, jer je klizav kad pada kiša.', { a: 'Pazite na kamen, jer je klizav kad pada kiša.' }),
    ],
  },
  5: {
    i: 'Planning a tour: two friends plan a route through Herzegovina. // Eine Tour planen. // Bir tur planlamak.',
    r: 'izlet smjestaj rezervacija svratiti usput',
    v: [
      n('ruta', 'f', 'rute', 'route // die Route // rota'),
      v('isplati se', 'phrase', 'it’s worth it|it pays off // es lohnt sich // değer|kârlı olur'),
    ],
    d: dl('Ruta kroz Hercegovinu // Route durch die Herzegowina // Hersek rotası', 'Kerem (from Istanbul) and Nina plan a three-day trip by car (invented). // Kerem und Nina planen eine dreitägige Autoreise (erfunden). // Kerem ve Nina arabayla üç günlük bir gezi planlıyor (uydurma).', [
      ['Kerem', 'Imamo tri dana. Mostar je obavezan, ali ne želim samo stajati u gužvi na mostu.', 'We have three days. Mostar is a must, but I don’t want to just stand in the crowd on the bridge. // Wir haben drei Tage. Mostar ist Pflicht, aber ich will nicht nur im Gedränge auf der Brücke stehen. // Üç günümüz var. Mostar şart ama köprüde kalabalıkta dikilmek istemiyorum.'],
      ['Nina', 'Onda u Mostar idemo rano ujutro, prije autobusa. Usput možemo svratiti u Konjic i Jablanicu.', 'Then we go to Mostar early in the morning, before the buses. On the way we can stop in Konjic and Jablanica. // Dann fahren wir früh morgens nach Mostar, vor den Bussen. Unterwegs können wir in Konjic und Jablanica halten. // O zaman Mostar’a sabah erkenden, otobüslerden önce gideriz. Yol üstünde Konjic ve Jablanica’ya uğrayabiliriz.'],
      ['Kerem', 'Odlično. Drugi dan Blagaj i Počitelj? Čuo sam da je Počitelj kao muzej na otvorenom.', 'Great. Day two Blagaj and Počitelj? I heard Počitelj is like an open-air museum. // Super. Am zweiten Tag Blagaj und Počitelj? Ich habe gehört, Počitelj sei wie ein Freilichtmuseum. // Harika. İkinci gün Blagaj ve Počitelj? Počitelj’in açık hava müzesi gibi olduğunu duydum.'],
      ['Nina', 'Jeste. A treći dan Kravica i neka vinarija. Isplati se ostati dvije noći u istom smještaju, pa praviti izlete.', 'It is. And on day three Kravica and a winery. It’s worth staying two nights in the same place and making day trips from there. // Stimmt. Und am dritten Tag Kravica und ein Weingut. Es lohnt sich, zwei Nächte in derselben Unterkunft zu bleiben. // Öyle. Üçüncü gün de Kravica ve bir şarap evi. İki gece aynı yerde kalıp oradan gezi yapmak değer.'],
      ['Kerem', 'Slažem se. Samo da provjerimo radno vrijeme – ne bih volio da dođemo pred zatvorena vrata.', 'Agreed. Let’s just check the opening hours – I wouldn’t like to arrive at closed doors. // Einverstanden. Lass uns nur die Öffnungszeiten prüfen – ich möchte nicht vor verschlossenen Türen stehen. // Katılıyorum. Sadece çalışma saatlerine bakalım – kapalı kapılarla karşılaşmak istemem.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why do they go to Mostar early? // Warum fahren sie früh nach Mostar? // Mostar’a neden erken gidiyorlar?', ['to avoid the crowds // um dem Gedränge zu entgehen // kalabalıktan kaçmak için', 'because it closes at noon // weil es mittags schließt // öğlen kapandığı için', 'to catch a bus // um einen Bus zu erreichen // otobüse yetişmek için'], 0),
      O('sentence_ordering', 'Put their route in order. // Ordne ihre Route. // Rotalarını sıralayın.', 'Konjic i Jablanica || Mostar rano ujutro || Blagaj i Počitelj || Kravica i vinarija'),
      C('dialogue_completion', '„Usput možemo svratiti u Konjic.“ – „___“', ['Dobra ideja, tamo je i lijep stari most.', 'Ne, Konjic je u Turskoj.', 'Svratili smo jučer u Beč.'], 0),
      W('short_message', 'Write a message (50–70 words) to a friend proposing a two-day route in a region you know. // Schlag einem Freund eine zweitägige Route vor (50–70 Wörter). // Bir arkadaşınıza iki günlük bir rota önerin (50–70 kelime).', 50, 70, 'Ćao Emina! Predlažem ovakvu rutu za vikend: u subotu ujutro krećemo prema Kapadokiji, usput svratimo u Ankaru na ručak. Popodne šetnja kroz Göreme, a uveče zalazak sunca na brdu. U nedjelju rano – let balonom, ako vrijeme dozvoli, pa podzemni grad i povratak. Isplati se ostati jednu noć u pećinskom hotelu. Šta kažeš?', ck2('task', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
  6: {
    i: 'Superlatives and intensifiers: najljepši, izuzetno, krajnje, nadasve. // Superlative und Verstärker. // Üstünlük ve pekiştiriciler.',
    v: [
      v('izuzetno', 'adverb', 'exceptionally|extremely // außergewöhnlich|äußerst // son derece', { id: 'izuzetno-b2' }),
      v('krajnje', 'adverb', 'extremely|utterly (often negative) // äußerst|höchst // son derece|aşırı derecede'),
      v('nadasve', 'adverb', 'above all // vor allem|über alles // her şeyden önce|hepsinden çok', { reg: 'literary' }),
      v('daleko najbolji', 'phrase', 'by far the best // bei weitem der beste // açık ara en iyi'),
      v('pretjeran', 'adjective', 'exaggerated|excessive // übertrieben // abartılı', { f: { f: 'pretjerana', n: 'pretjerano' } }),
    ],
    s: [
      s('Ovo je daleko najbolja burek-radnja u čaršiji, bar po mom ukusu.', 'This is by far the best burek shop in the čaršija, at least to my taste. // Das ist bei weitem der beste Burek-Laden in der Čaršija, zumindest nach meinem Geschmack. // Bu, en azından benim zevkime göre, çarşıdaki açık ara en iyi börekçi.', 'daleko najbolja'),
      s('Usluga je bila krajnje neljubazna, ali pogled izuzetno lijep.', 'The service was extremely unfriendly, but the view exceptionally beautiful. // Der Service war äußerst unfreundlich, aber die Aussicht außergewöhnlich schön. // Hizmet son derece kabaydı ama manzara olağanüstü güzeldi.', 'krajnje'),
      s('Reklama je malo pretjerana: „najljepši kanjon na svijetu“.', 'The advert is a bit exaggerated: “the most beautiful canyon in the world”. // Die Werbung ist etwas übertrieben: „der schönste Canyon der Welt“. // Reklam biraz abartılı: “dünyanın en güzel kanyonu”.', 'pretjerana'),
    ],
    g: gn('bs-g-persuasive-language', 'Intensifiers make a text stronger: izuzetno, izrazito, iznimno (exceptionally), krajnje (extremely, often with negative adjectives: krajnje neozbiljno), nadasve (above all, literary), daleko + superlative (daleko najbolji – by far the best), najnaj- (colloquial: najnajbolji). Absolute superlatives (najljepši na svijetu) are typical of adverts; in reviews or reports soften them (jedan od najljepših, po mom ukusu). // Verstärker: izuzetno, krajnje (oft negativ), nadasve, daleko + Superlativ. Absolute Superlative typisch für Werbung; in Berichten abschwächen. // Pekiştiriciler: izuzetno, krajnje (çoğu zaman olumsuz), nadasve, daleko + en üstünlük. Mutlak üstünlükler reklamlara özgüdür; raporlarda yumuşatın.',
      [['Ovo je jedan od najljepših vodopada koje sam vidjela.', 'This is one of the most beautiful waterfalls I have seen. // Das ist einer der schönsten Wasserfälle, die ich gesehen habe. // Bu, gördüğüm en güzel şelalelerden biri.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Soften the claim: “Ovo je najljepši grad na svijetu.” → Ovo je jedan od … // Abschwächen: // Yumuşatın:', 'Ovo je jedan od najljepših gradova na svijetu.|Ovo je jedan od najljepših gradova koje sam vidio.|Ovo je jedan od najljepših gradova koje sam vidjela.'),
      C('vocabulary_in_context', 'To je bilo ___ neozbiljno ponašanje.', ['krajnje', 'nadasve', 'daleko'], 0),
      Z('fill_blank', 'Ovo je ___ najbolji restoran u gradu. :: daleko,krajnje,izuzetno', ['daleko'], 'This is by far the best restaurant in town. // Das ist bei weitem das beste Restaurant der Stadt. // Bu, şehirdeki açık ara en iyi restoran.'),
      C('correct_sentence_selection', 'Which sentence fits a neutral travel report best? // Welcher Satz passt am besten in einen neutralen Reisebericht? // Hangi cümle tarafsız bir gezi raporuna en çok uyar?', ['Vodopad je izuzetno lijep, ali ljeti je gužva velika.', 'Najnajljepši vodopad na cijelom svijetu, garantujemo!', 'Ovo je apsolutno savršen raj bez mane.'], 0),
    ],
  },
  7: {
    i: 'Culture: visitors from Turkey and halal tourism. // Kultur: Gäste aus der Türkei und Halal-Tourismus. // Kültür: Türkiye’den gelen misafirler ve helal turizm.',
    v: [
      n('halal turizam', 'm', null, 'halal tourism // der Halal-Tourismus // helal turizm'),
      n('bezvizni režim', 'm', null, 'visa-free regime // die Visafreiheit // vizesiz rejim'),
      n('osmansko naslijeđe', 'n', null, 'Ottoman heritage // das osmanische Erbe // Osmanlı mirası'),
      v('osjećati se kao kod kuće', 'phrase', 'to feel at home // sich wie zu Hause fühlen // kendini evinde gibi hissetmek'),
    ],
    c: 'Visitors from Turkey are among the important groups of foreign tourists in BiH; citizens of Turkey can enter BiH without a visa for short stays. Many come because of the shared Ottoman heritage: the Baščaršija, the Gazi Husrev-beg Mosque, the Old Bridge in Mostar or the Mehmed Paša Sokolović Bridge in Višegrad (a UNESCO World Heritage site, built by the great architect Mimar Sinan). Some Turkish TV series and films have also made BiH and its history better known in Turkey. Halal tourism – offers adapted to Muslim guests, for example food without pork and alcohol, prayer spaces or separate wellness hours – has grown in some places in recent years, also with guests from the Gulf countries. Opinions in BiH differ: some see it as an economic opportunity, others worry about rapid real-estate sales or changes in local life. Many Turkish visitors say they feel at home, because of words like čaršija, ćuprija, avlija or ćevapi, which come from Turkish. (Facts to be checked by a reviewer; no figures given.) // Gäste aus der Türkei gehören zu den wichtigen ausländischen Besuchergruppen in BiH; türkische Staatsbürger können für kurze Aufenthalte visumfrei einreisen. Viele kommen wegen des gemeinsamen osmanischen Erbes: Baščaršija, Gazi-Husrev-Beg-Moschee, Alte Brücke in Mostar, Mehmed-Paša-Sokolović-Brücke in Višegrad (UNESCO-Welterbe, von Mimar Sinan). Auch türkische Serien haben BiH bekannter gemacht. Halal-Tourismus – Angebote für muslimische Gäste (Essen ohne Schwein und Alkohol, Gebetsräume, getrennte Wellnesszeiten) – ist in manchen Orten gewachsen, auch mit Gästen aus den Golfstaaten. Die Meinungen sind geteilt: wirtschaftliche Chance oder Sorge um schnellen Immobilienverkauf und Veränderungen. Viele türkische Gäste fühlen sich wie zu Hause – wegen Wörtern wie čaršija, ćuprija, avlija oder ćevapi. (Noch zu prüfen; keine Zahlen.) // Türkiye’den gelen misafirler BiH’nin önemli yabancı turist gruplarındandır; Türkiye vatandaşları kısa süreli kalışlar için vizesiz girebilir. Birçoğu ortak Osmanlı mirası için gelir: Başçarşı, Gazi Hüsrev Bey Camii, Mostar’daki Eski Köprü ya da Mimar Sinan’ın eseri olan, UNESCO Dünya Mirası listesindeki Vişegrad’daki Mehmed Paşa Sokolović Köprüsü. Bazı Türk dizi ve filmleri de BiH’yi Türkiye’de daha tanınır kıldı. Helal turizm – Müslüman misafirlere uygun teklifler (domuz eti ve alkolsüz yemek, namaz alanları, ayrı spa saatleri) – son yıllarda bazı yerlerde, Körfez ülkelerinden gelen misafirlerle de büyüdü. BiH’de görüşler farklı: bazıları bunu ekonomik fırsat olarak görüyor, bazıları hızlı gayrimenkul satışları ya da yerel yaşamdaki değişikliklerden endişe ediyor. Birçok Türk ziyaretçi çarşı, köprü (ćuprija), avlu (avlija) ya da kebap (ćevapi) gibi kelimeler yüzünden kendini evinde gibi hissettiğini söylüyor. (Bilgiler gözden geçirilmelidir; rakam verilmemiştir.)',
    s: [
      s('Mnogi gosti iz Turske kažu da se u Sarajevu osjećaju kao kod kuće.', 'Many guests from Turkey say they feel at home in Sarajevo. // Viele Gäste aus der Türkei sagen, dass sie sich in Sarajevo wie zu Hause fühlen. // Türkiye’den gelen birçok misafir Saraybosna’da kendini evinde gibi hissettiğini söylüyor.', 'osjećaju kao kod kuće'),
      s('Most Mehmed-paše Sokolovića u Višegradu izgradio je Mimar Sinan.', 'The Mehmed Paša Sokolović Bridge in Višegrad was built by Mimar Sinan. // Die Mehmed-Paša-Sokolović-Brücke in Višegrad baute Mimar Sinan. // Vişegrad’daki Mehmed Paşa Sokolović Köprüsü’nü Mimar Sinan yaptı.', 'Mimar Sinan'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Šta znači „halal turizam“?', ['ponuda prilagođena gostima muslimanima', 'jeftina putovanja za studente', 'turizam samo u planinama'], 0, { p: 'Halal turizam je ponuda prilagođena gostima muslimanima: hrana bez svinjetine i alkohola, prostor za namaz ili odvojeni termini u wellness centrima.' }),
      C('true_false', 'All people in BiH see halal tourism only positively. // Alle sehen Halal-Tourismus nur positiv. // BiH’de herkes helal turizmi sadece olumlu görüyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      M('word_matching', [['čaršija', 'çarşı'], ['ćuprija', 'köprü'], ['avlija', 'avlu'], ['ćevapi', 'kebap']], { i: 'Match Bosnian and Turkish words. // Bosnische und türkische Wörter zuordnen. // Boşnakça ve Türkçe kelimeleri eşleştirin.' }),
    ],
  },
  8: {
    i: 'Write a tourism brochure text. // Schreib einen Text für eine Tourismusbroschüre. // Bir turizm broşürü metni yazın.',
    r: 'dozivjeti',
    v: [
      n('brošura', 'f', 'brošure', 'brochure // die Broschüre // broşür'),
      n('slogan', 'm', 'slogani', 'slogan // der Slogan // slogan'),
    ],
    s: [
      s('Dobar slogan je kratak, lako se pamti i budi radoznalost.', 'A good slogan is short, easy to remember and arouses curiosity. // Ein guter Slogan ist kurz, einprägsam und weckt Neugier. // İyi bir slogan kısadır, kolay akılda kalır ve merak uyandırır.', 'slogan'),
    ],
    xa: 't0',
    x: [
      W('description', 'Write a brochure text (150–180 words) for a real place you know or an invented village (say which). Include a slogan, persuasive language (imperatives, evaluative adjectives, a rhetorical question) AND concrete practical information. Do not invent prices or facts about real places. // Schreib einen Broschürentext (150–180 Wörter) für einen echten Ort oder ein erfundenes Dorf (angeben). Keine erfundenen Preise. // Gerçek bir yer ya da uydurma bir köy için broşür metni yazın (150–180 kelime; hangisi olduğunu belirtin). Fiyat uydurmayın.', 150, 180,
        'Selo Zelenika – gdje vrijeme teče sporije (izmišljeno mjesto)\n\nUmorni ste od gradske buke? Zar ne zaslužujete nekoliko dana mira?\n\nOtkrijte Zeleniku, malo selo na obroncima planine, sat vožnje od najbližeg grada. Ovdje vas čekaju netaknute šume, kristalno čist potok i domaćini čije gostoprimstvo ćete dugo pamtiti.\n\nŠta možete doživjeti?\n– Šetnje označenim stazama, od lagane jednosatne do cjelodnevne ture do vrha.\n– Radionice pravljenja sira i pite s domaćicama.\n– Večeri uz vatru, priče i, ako imate sreće, harmoniku.\n\nPraktične informacije:\nSmještaj: pet porodičnih kuća, ukupno dvadesetak kreveta.\nKako doći: lokalnim autobusom dva puta dnevno ili autom (posljednja tri kilometra makadam).\nNajbolje vrijeme: od maja do oktobra.\nRezervacije: najmanje sedam dana unaprijed.\n\nDođite kao gosti, odlazite kao prijatelji!\nZelenika – mir koji se pamti.',
        ck2('Includes a slogan, imperatives and a rhetorical question. // Slogan, Imperative, rhetorische Frage. // Slogan, emir kipi ve retorik soru var.', 'Gives concrete practical information; no invented facts about real places. // Konkrete Infos; keine erfundenen Fakten. // Somut pratik bilgi; gerçek yerler hakkında uydurma bilgi yok.', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Which slogan fits a brochure best? // Welcher Slogan passt am besten? // Hangi slogan bir broşüre en çok uyar?', ['Dođite kao gosti, odlazite kao prijatelji!', 'Ovdje nema ničega posebnog.', 'Selo, kuće, put.'], 0),
    ],
  },
  9: {
    i: 'Pitch a destination in one minute. // Präsentiere ein Reiseziel in einer Minute. // Bir destinasyonu bir dakikada tanıtın.',
    r: 'ne-propustite',
    v: [
      v('vjerujte mi', 'phrase', 'believe me|trust me // glauben Sie mir // inanın bana'),
    ],
    s: [
      s('Ne propustite zalazak sunca s tvrđave – vjerujte mi, isplati se popeti.', 'Don’t miss the sunset from the fortress – believe me, the climb is worth it. // Verpassen Sie nicht den Sonnenuntergang von der Festung – glauben Sie mir, der Aufstieg lohnt sich. // Kaleden gün batımını kaçırmayın – inanın bana, tırmanmaya değer.', 'Ne propustite'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Pitch a destination (1–1.5 minutes) to a group of students: “Dođite u …”. Use persuasive language but give at least three concrete, true pieces of information. // Präsentiere ein Reiseziel (1–1,5 Minuten). Mindestens drei konkrete, wahre Infos. // Bir destinasyonu tanıtın (1–1,5 dakika). En az üç somut, doğru bilgi verin.', m: 'Dođite u Jajce! Ovaj mali grad u srednjoj Bosni ima nešto što malo gradova na svijetu ima: vodopad usred grada, gdje se rijeka Pliva ulijeva u Vrbas. Iznad grada stoji srednjovjekovna tvrđava, a ispod nje su katakombe. Samo nekoliko kilometara dalje nalaze se Plivska jezera i stare drvene vodenice, mlinčići. Ne propustite zalazak sunca s tvrđave – vjerujte mi, isplati se popeti. Jajce je dovoljno malo da ga obiđete pješice, a dovoljno zanimljivo da ostanete dva dana. Spakujte ruksak i dođite!' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'A listener asks: “Je li to skupo?” You don’t know exact prices. // Du kennst die Preise nicht genau. // Kesin fiyatları bilmiyorsunuz.', ['Tačne cijene ne znam, ali bolje je provjeriti na službenoj stranici.', 'Sve je besplatno!', 'Košta tačno 12,50 KM.'], 0),
    ],
  },
  10: {
    i: 'Review: tourism vocabulary, persuasive language, intensifiers. // Wiederholung: Tourismuswortschatz, überzeugende Sprache, Verstärker. // Tekrar: turizm kelimeleri, ikna edici dil, pekiştiriciler.',
    r: '*', xm: 6,
    s: [
      s('Otkrijte jedinstvenu destinaciju van sezone, bez gužve i bez žurbe.', 'Discover a unique destination off season, without crowds and without hurry. // Entdecken Sie ein einzigartiges Ziel außerhalb der Saison, ohne Gedränge und Eile. // Eşsiz bir destinasyonu sezon dışında, kalabalıksız ve acelesiz keşfedin.', 'van sezone'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Turisti s kruzera su uglavnom ___ posjetioci.', ['jednodnevni', 'netaknuti', 'pretjerani'], 0),
      I('sentence_transformation', 'Persuasive imperative: “Možete uživati u pogledu.” → // Überzeugender Imperativ: // İkna edici emir:', 'Uživajte u pogledu!|Uživajte u pogledu.'),
      C('antonym_selection', 'autentičan ↔ ?', ['lažan', 'jedinstven', 'privlačan'], 0, { i: I2.ant }),
      C('listen_select', 'What does the hotel offer? // Was bietet das Hotel an? // Otel ne sunuyor?', ['a discount for stays of three nights or more off season // Rabatt ab drei Nächten außerhalb der Saison // sezon dışında üç gece ve üzeri konaklamaya indirim', 'free flights // kostenlose Flüge // ücretsiz uçuş', 'a free car // ein kostenloses Auto // ücretsiz araba'], 0, { i: LISTEN, a: 'Ovo je izmišljena reklama. Van sezone, od novembra do marta, za boravak od tri noći ili duže dobijate popust na smještaj. Doživite planinu bez gužve!' }),
      W('summarization', SUMM + ' (50–70 words / Wörter / kelime)', 50, 70, 'U izmišljenom komentaru autor piše da Mostar ljeti preplave jednodnevni posjetioci s kruzera. Priznaje da je turizam donio posao i obnovu, ali pita ko ima najviše koristi, jer posjetioci ostavljaju malo novca, a neki stanovnici se iseljavaju. Predlaže drugačiji turizam: duži boravci, obilazak okoline i bolja raspodjela posjeta tokom godine.', ck2('task', 'len'), { rubric: ['task', 'clarity', 'grammar'] }),
    ],
  },
};
