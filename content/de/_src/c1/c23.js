const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Customs, memory culture, identity: the vocabulary of cultural analysis. // Gelenek, hatıra kültürü, kimlik: kültür çözümlemesinin sözcükleri. // Običaji, kultura sjećanja, identitet: vokabular kulturne analize.",
    v: [
      n('Brauchtum', 'n', '(kein Plural)', "customs, folk traditions // gelenek görenek // običaji"),
      n('Erinnerungskultur', 'f', '(kein Plural)', "culture of remembrance // hatıra kültürü // kultura sjećanja"),
      n('Gedenkstätte', 'f', 'die Gedenkstätten', "memorial site // anma yeri // spomen-mjesto"),
      n('Mahnmal', 'n', 'die Mahnmale', "memorial (as a warning) // anıt (ibret için) // spomenik opomene"),
      n('Vergangenheitsbewältigung', 'f', '(kein Plural)', "coming to terms with the past // geçmişle yüzleşme // suočavanje s prošlošću"),
      n('Ritual', 'n', 'die Rituale', "ritual // ritüel // ritual"),
      n('kulturelles Gedächtnis', 'n', '(kein Plural)', "cultural memory // kültürel bellek // kulturno pamćenje", { id: 'kulturelles-gedaechtnis' }),
      vb('überliefern', 'überliefert|überlieferte|hat überliefert', "to hand down // kuşaktan kuşağa aktarmak // predati (tradiciju)"),
    ],
    r: 'identitaet denkmal zeitzeuge',
    s: [
      s('Ein Mahnmal soll nicht nur erinnern, sondern auch warnen.', "A memorial is meant not only to remember but also to warn. // Bir anıt yalnızca hatırlatmamalı, aynı zamanda uyarmalıdır. // Spomenik opomene ne treba samo podsjećati, nego i upozoravati.", 'Mahnmal'),
      s('Der Begriff „Vergangenheitsbewältigung“ ist schwer zu übersetzen, was viel über die deutsche Debatte aussagt.', "The term 'Vergangenheitsbewältigung' is hard to translate, which says a lot about the German debate. // 'Vergangenheitsbewältigung' terimini çevirmek zor, bu da Alman tartışması hakkında çok şey söylüyor. // Pojam 'Vergangenheitsbewältigung' teško je prevesti, što mnogo govori o njemačkoj raspravi.", 'Vergangenheitsbewältigung'),
    ],
    x: [
      M('definition_matching', [['die Erinnerungskultur', 'Art, wie eine Gesellschaft an ihre Vergangenheit erinnert'], ['die Gedenkstätte', 'Ort, an dem man an Opfer erinnert'], ['das Brauchtum', 'überlieferte Sitten und Feste einer Region'], ['überliefern', 'an spätere Generationen weitergeben']]),
      K('word_categorization', [['Erinnerung', ['Gedenkstätte', 'Mahnmal', 'Zeitzeuge']], ['Tradition', ['Brauchtum', 'Ritual', 'Volksfest']]]),
      C('vocabulary_in_context', 'Zeitzeugen, die den Krieg erlebt haben, werden immer weniger, ___ die Erinnerungskultur vor neue Aufgaben stellt.', ['was', 'das', 'wo'], 0),
    ],
  },
  2: {
    i: "Reading: Stolpersteine – memory culture in the pavement. // Okuma: Stolpersteine – kaldırımdaki hatıra kültürü. // Čitanje: Stolpersteine – kultura sjećanja na pločniku.",
    v: [n('Stolperstein', 'm', 'die Stolpersteine', "'stumbling stone' (memorial plaque) // 'tökezleme taşı' (anma plaketi) // 'kamen spoticanja' (spomen-pločica)"), n('Messingplatte', 'f', 'die Messingplatten', "brass plate // pirinç levha // mesingana pločica"), w('verlegen', 'verb', "to lay (stones, cables) // döşemek // položiti|postaviti", { id: 'verlegen-stein' })],
    r: 'erinnerungskultur gedenkstaette',
    rd: rd('Stolpersteine', 'culture', `
Wer durch deutsche Städte geht, sieht sie oft erst auf den zweiten Blick: kleine, quadratische Messingplatten im Pflaster vor Wohnhäusern. Darauf stehen Namen, Geburtsjahre und knappe Angaben wie „Hier wohnte …, deportiert 1942, ermordet in Auschwitz“. Es sind Stolpersteine, mit denen an Menschen erinnert wird, die in der Zeit des Nationalsozialismus verfolgt, vertrieben oder ermordet wurden.

Das Projekt geht auf den Kölner Künstler Gunter Demnig zurück, der Anfang der 1990er-Jahre damit begann. Inzwischen sind Stolpersteine in vielen europäischen Ländern verlegt worden; ihre Zahl hat die Marke von 100.000 überschritten, womit es als eines der größten dezentralen Denkmäler der Welt gilt. Jeder Stein wird einzeln gefertigt und erinnert an einen einzelnen Menschen – nicht an eine abstrakte Zahl.

Die Idee: Die Erinnerung soll dorthin zurückkehren, wo die Menschen gelebt haben, deren Spuren ausgelöscht werden sollten. Wer über einen Stolperstein „stolpert“, muss sich bücken, um die Inschrift zu lesen – eine Geste, die viele als Verbeugung vor den Opfern deuten. Häufig recherchieren Schulklassen oder Nachbarschaftsinitiativen die Biografien, wodurch Geschichte vor der eigenen Haustür greifbar wird.

Unumstritten ist das Projekt allerdings nicht. Kritikerinnen und Kritiker, unter ihnen auch Vertreter jüdischer Gemeinden, empfinden es als unwürdig, dass Passanten über die Namen der Opfer hinweggehen. In München etwa wurden Stolpersteine auf öffentlichem Grund lange nicht erlaubt; stattdessen entwickelte die Stadt eigene Erinnerungszeichen an Hauswänden. Die Debatte zeigt, dass es nicht die eine richtige Form des Erinnerns gibt – wohl aber die gemeinsame Überzeugung, dass erinnert werden muss.`,
      [['das Pflaster', "pavement // kaldırım taşı // pločnik|kaldrma"], ['auslöschen', "to wipe out, erase // silmek, yok etmek // izbrisati"], ['sich bücken', "to bend down // eğilmek // sagnuti se"], ['greifbar', "tangible // somut // opipljiv"], ['unwürdig', "undignified // onursuz, yakışıksız // nedostojan"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um das Erinnerungsprojekt Stolpersteine, seine Idee und die Kritik daran', 'um Straßenbau in Köln', 'um die Biografie eines Opfers'], 0),
        q('specific_information', 'Wer hat das Projekt begonnen?', ['der Kölner Künstler Gunter Demnig', 'die Stadt München', 'eine Schulklasse'], 0),
        q('mc_comprehension', 'Welche Bedeutung hat das Bücken beim Lesen?', ['Viele deuten es als Verbeugung vor den Opfern.', 'Es ist eine Sicherheitsmaßnahme.', 'Es soll Passanten ärgern.'], 0),
        TF('Laut Text sind alle jüdischen Gemeinden mit dem Projekt einverstanden.', false),
        q('contextual_vocabulary', '„Menschen, deren Spuren ausgelöscht werden sollten“ – „deren“ bezieht sich auf:', ['die Menschen', 'die Spuren', 'die Steine'], 0),
      ]),
    x: [
      W('open_question', "Which form of remembrance do you find more appropriate – stones in the pavement or signs on walls? Answer in 70–100 words using at least two relative clauses. // Hangi anma biçimini daha uygun buluyorsunuz? 70–100 sözcük, en az iki ilgi cümlesi. // Koji oblik sjećanja smatrate primjerenijim? 70–100 riječi, barem dvije odnosne rečenice.", 70, 100, ['task', 'grammar', 'coherence'],
        'Ich finde beide Formen nachvollziehbar, was die Entscheidung schwer macht. Stolpersteine haben den Vorteil, dass man ihnen im Alltag begegnet, auch wenn man nicht nach ihnen sucht. Andererseits verstehe ich Menschen, denen es wehtut, wenn Passanten über die Namen ihrer Angehörigen laufen. Für mich wäre entscheidend, was die Nachkommen der Opfer wünschen, deren Meinung in dieser Frage das größte Gewicht haben sollte.',
        ["position // tutum // stav", "two relative clauses // iki ilgi cümlesi // dvije odnosne rečenice"]),
    ],
  },
  3: {
    i: "Nested relative clauses: Das Denkmal, an dessen Entstehung Künstler beteiligt waren, die … // İç içe ilgi cümleleri. // Ugniježđene odnosne rečenice.",
    g: ['de-g-relative-clauses-complex', "Preposition + dessen/deren; nested relative clauses: find the main clause first, then attach each relative clause to its noun. // Edat + dessen/deren; iç içe yapılar. // Prijedlog + dessen/deren; ugniježđene rečenice.",
      [['Die Ausstellung, an deren Konzeption Jugendliche mitwirkten, die selbst Fluchterfahrung haben, wird verlängert.', "The exhibition, whose concept was developed with young people who themselves have experienced flight, is being extended. // Kendileri de göç deneyimi yaşamış gençlerin tasarımına katıldığı sergi uzatılıyor. // Izložba, u čijoj su koncepciji sudjelovali mladi koji i sami imaju iskustvo bijega, produžava se."]]],
    v: [n('Entstehung', 'f', '(kein Plural)', "creation, origin // ortaya çıkış, oluşum // nastanak"), w('mitwirken an', 'verb', "to contribute to, take part in // katkıda bulunmak // sudjelovati u", { id: 'mitwirken-an' })],
    x: [
      Z('multiple_blanks', 'Der Künstler, an ___ Werk sich die Debatte entzündete, und die Stadt, in ___ das Denkmal steht, äußerten sich nicht.', [['dessen', ['dessen', 'deren', 'dem']], ['der', ['der', 'die', 'dem']]]),
      I('sentence_transformation', 'Verbinden Sie mit Relativsatz: Die Zeitzeugin erzählte von ihrer Kindheit. Ihre Eltern wurden deportiert.', ['Die Zeitzeugin, deren Eltern deportiert wurden, erzählte von ihrer Kindheit.']),
      O('word_ordering', 'Bilden Sie den Satz.', 'Das || Mahnmal, || an || dessen || Gestaltung || viele || Bürger || beteiligt || waren, || wurde || eingeweiht'),
      C('main_idea', 'Was ist der Hauptsatz in: „Die Gedenktafel, die an die Familie erinnert, deren Wohnung hier lag, wurde gestern beschädigt“?', ['Die Gedenktafel wurde gestern beschädigt.', 'Die Familie erinnert an die Tafel.', 'Die Wohnung lag hier.'], 0),
    ],
  },
  4: {
    i: "Listening: customs today – a discussion on living traditions (fictional). // Dinleme: Bugün gelenekler – yaşayan gelenekler üzerine bir tartışma. // Slušanje: običaji danas – razgovor o živim tradicijama.",
    v: [n('Volksfest', 'n', 'die Volksfeste', "fair, folk festival // halk şenliği // narodna svetkovina"), n('Fastnacht', 'f', '(kein Plural)', "carnival (south-west Germany) // karnaval (güneybatı Almanya) // pokladni karneval"), w('folkloristisch', 'adjective', "folkloric // folklorik // folklorni"), n('Brauch', 'm', 'die Bräuche', "custom // âdet, gelenek // običaj", { id: 'brauch-tradition' })],
    r: 'brauchtum ueberliefern ritual',
    d: dl("Brauchtum heute // Bugün gelenekler // Običaji danas", "A fictional radio discussion with a cultural anthropologist and the chair of a village carnival club. // Bir kültürel antropolog ve bir köy karnaval kulübü başkanıyla (kurgusal) radyo tartışması. // Izmišljena radijska rasprava s kulturnom antropologinjom i predsjednikom seoskog karnevalskog kluba.", [
      ['Moderator', 'Frau Dr. Yilmaz, sterben alte Bräuche aus – oder erleben sie gerade ein Comeback?', "Dr Yilmaz, are old customs dying out – or are they making a comeback? // Dr. Yılmaz, eski gelenekler ölüyor mu, yoksa geri mi dönüyor? // Dr. Yilmaz, izumiru li stari običaji – ili doživljavaju povratak?"],
      ['Dr. Yilmaz', 'Beides, und das ist das Spannende. Manche Bräuche verschwinden, weil die Lebenswelt, aus der sie stammen, nicht mehr existiert. Andere werden neu entdeckt – oft von Menschen, die in einer globalisierten Welt nach etwas Lokalem suchen.', "Both, and that's what's exciting. Some customs disappear because the world they come from no longer exists. Others are rediscovered – often by people looking for something local in a globalised world. // İkisi de, heyecan verici olan bu. Bazı gelenekler, geldikleri yaşam dünyası artık var olmadığı için kayboluyor. Diğerleri yeniden keşfediliyor – çoğu zaman küreselleşmiş bir dünyada yerel bir şey arayan insanlar tarafından. // Oboje, i to je uzbudljivo. Neki običaji nestaju jer svijet iz kojeg potječu više ne postoji. Drugi se iznova otkrivaju – često od ljudi koji u globaliziranom svijetu traže nešto lokalno."],
      ['Moderator', 'Herr Brenner, Ihr Fastnachtsverein hat so viele Mitglieder wie nie. Woran liegt das?', "Mr Brenner, your carnival club has more members than ever. Why is that? // Bay Brenner, karnaval kulübünüzün hiç olmadığı kadar üyesi var. Neden? // Gospodine Brenner, vaš karnevalski klub ima više članova nego ikad. Zašto?"],
      ['Brenner', 'Wir haben uns geöffnet. Früher durften bei uns nur Männer die traditionellen Masken tragen, was viele junge Frauen abgeschreckt hat. Seit einigen Jahren ist das anders. Und wir haben jetzt Mitglieder, deren Eltern aus der Türkei oder aus Syrien kommen – die sind teilweise mit mehr Begeisterung dabei als die Alteingesessenen.', "We've opened up. Before, only men were allowed to wear the traditional masks, which put off many young women. For some years that has been different. And we now have members whose parents come from Turkey or Syria – some of them are more enthusiastic than the long-established locals. // Kendimizi açtık. Eskiden geleneksel maskeleri yalnızca erkekler takabiliyordu, bu da birçok genç kadını uzaklaştırıyordu. Birkaç yıldır durum farklı. Ve artık ebeveynleri Türkiye'den ya da Suriye'den gelen üyelerimiz var – bazıları eski yerlilerden daha hevesli. // Otvorili smo se. Ranije su tradicionalne maske smjeli nositi samo muškarci, što je odbijalo mnoge mlade žene. Već nekoliko godina je drugačije. A sada imamo članove čiji roditelji dolaze iz Turske ili Sirije – neki od njih su oduševljeniji od starosjedilaca."],
      ['Dr. Yilmaz', 'Das zeigt gut, dass Tradition nichts Statisches ist. Bräuche überleben gerade dadurch, dass sie sich verändern – auch wenn das manchen, die am „Original“ hängen, schwerfällt.', "That shows well that tradition is nothing static. Customs survive precisely by changing – even if that's hard for some who cling to the 'original'. // Bu, geleneğin durağan bir şey olmadığını iyi gösteriyor. Gelenekler tam da değişerek hayatta kalır – 'orijinal'e bağlı olan bazıları için bu zor olsa da. // To dobro pokazuje da tradicija nije ništa statično. Običaji opstaju upravo tako što se mijenjaju – čak i ako je to teško nekima koji su vezani za 'original'."],
    ]),
    x: [
      C('extended_listening', 'Warum verschwinden laut Dr. Yilmaz manche Bräuche?', ['Die Lebenswelt, aus der sie stammen, existiert nicht mehr.', 'Sie sind verboten worden.', 'Sie sind zu teuer.'], 0),
      C('extended_listening', 'Was hat der Verein von Herrn Brenner verändert?', ['Auch Frauen dürfen die traditionellen Masken tragen, und neue Mitglieder sind willkommen.', 'Er hat die Fastnacht abgeschafft.', 'Er feiert jetzt im Sommer.'], 0),
      C('speaker_intention', 'Welche These vertritt Dr. Yilmaz am Ende?', ['Bräuche überleben, weil sie sich verändern.', 'Bräuche müssen genau wie früher bleiben.', 'Bräuche sind unwichtig.'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Tradition ist nichts Statisches.'], { audio: 'Tradition ist nichts Statisches.' }),
    ],
  },
  5: {
    i: "Relative clauses referring to whole sentences: Er kam zu spät, was niemanden überraschte. // Bütün cümleye gönderme yapan ilgi cümleleri. // Odnosne rečenice koje se odnose na cijelu rečenicu.",
    g: ['de-g-relative-clauses-complex', "was refers to the whole preceding clause; with prepositions use wo(r)- + preposition: worüber, womit, wodurch, wofür. // was ve wo(r)- + edat. // was i wo(r)- + prijedlog.",
      [['Die Gemeinde hat den Maibaum abgesagt, worüber sich viele ärgerten.', "The municipality cancelled the maypole, which annoyed many people. // Belediye 1 Mayıs direğini iptal etti, buna birçok kişi kızdı. // Općina je otkazala majsko drvo, zbog čega su se mnogi naljutili."]]],
    v: [n('Maibaum', 'm', 'die Maibäume', "maypole // 1 Mayıs direği // majsko drvo"), w('wodurch', 'adverb', "whereby, as a result of which // bu sayede // čime|zbog čega")],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit „wodurch“: Das Fest zieht viele Touristen an. Dadurch verdienen die Wirte gut.', ['Das Fest zieht viele Touristen an, wodurch die Wirte gut verdienen.']),
      Z('multiple_blanks', 'Sie hat den Preis gewonnen, ___ sie selbst nicht gerechnet hatte. Er sagte nichts, ___ alle irritierte.', [['womit', ['womit', 'was', 'wofür']], ['was', ['was', 'das', 'wo']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Alles, was du brauchst, ist Geduld.', 'Alles, das du brauchst, ist Geduld.', 'Alles, wo du brauchst, ist Geduld.'], 0),
      K('word_categorization', [['bezieht sich auf ein Nomen', ['das Dorf, in dem ich aufwuchs', 'der Brauch, den wir pflegen']], ['bezieht sich auf den ganzen Satz', ['…, was mich überraschte', '…, worüber alle lachten']]]),
    ],
  },
  6: {
    i: "Dialogue: How do you celebrate it? Comparing traditions and their meaning. // Diyalog: Siz bunu nasıl kutlarsınız? // Dijalog: Kako vi to slavite?",
    v: [w('Brauch pflegen', 'phrase', "to keep up a custom // bir geleneği sürdürmek // njegovati običaj", { id: 'brauch-pflegen' }), n('Bescherung', 'f', 'die Bescherungen', "giving of Christmas presents // Noel hediyelerinin verilmesi // dijeljenje božićnih poklona")],
    r: 'brauch-tradition ritual ueberliefern',
    d: dl("Wie feiert ihr das? // Siz bunu nasıl kutlarsınız? // Kako vi to slavite?", "Three colleagues of different backgrounds compare end-of-year traditions. // Farklı kökenlerden üç iş arkadaşı yıl sonu geleneklerini karşılaştırıyor. // Troje kolega različitog porijekla upoređuje tradicije na kraju godine.", [
      ['Jana', 'Bei uns ist die Bescherung am Heiligabend, also am 24. – nicht wie in vielen anderen Ländern am Morgen des 25.', "With us presents are given on Christmas Eve, the 24th – not on the morning of the 25th as in many other countries. // Bizde hediyeler Noel arifesinde, yani 24'ünde verilir – birçok ülkedeki gibi 25'inin sabahı değil. // Kod nas se pokloni dijele na Badnjak, dakle 24. – a ne ujutro 25. kao u mnogim drugim zemljama."],
      ['Emir', 'Bei uns in Sarajevo wird Silvester viel größer gefeiert. Das hat auch damit zu tun, dass Neujahr in Jugoslawien das Fest war, das alle unabhängig von der Religion gefeiert haben.', "In Sarajevo, New Year's Eve is celebrated much more. That also has to do with the fact that New Year in Yugoslavia was the festival everyone celebrated regardless of religion. // Saraybosna'da yılbaşı çok daha büyük kutlanır. Bunun nedeni, Yugoslavya'da Yeni Yıl'ın dinden bağımsız olarak herkesin kutladığı bayram olmasıdır. // Kod nas u Sarajevu Nova godina se slavi mnogo više. To ima veze i s tim što je u Jugoslaviji Nova godina bila praznik koji su svi slavili bez obzira na vjeru."],
      ['Zeynep', 'Das kenne ich aus Istanbul auch: Neujahr mit Familie, Essen, manchmal sogar mit einem geschmückten Baum – was Deutsche oft verwirrt, weil sie ihn für einen Weihnachtsbaum halten.', "I know that from Istanbul too: New Year with family, food, sometimes even with a decorated tree – which often confuses Germans because they think it's a Christmas tree. // Bunu İstanbul'dan da biliyorum: Ailece yılbaşı, yemek, bazen süslü bir ağaçla bile – Almanlar bunu Noel ağacı sandıkları için sık sık şaşırıyor. // To znam i iz Istanbula: Nova godina s porodicom, hranom, ponekad čak i s okićenim drvcem – što Nijemce često zbuni jer misle da je to božićno drvce."],
      ['Jana', 'Spannend. Dasselbe Ritual, aber eine ganz andere Bedeutung.', "Fascinating. The same ritual but a completely different meaning. // İlginç. Aynı ritüel ama bambaşka bir anlam. // Zanimljivo. Isti ritual, ali sasvim drugo značenje."],
      ['Emir', 'Genau. Und in meiner Familie pflegen wir inzwischen beide Bräuche – wir feiern Bajram und Silvester, und meine Kinder bestehen trotzdem auf einem Adventskalender.', "Exactly. And in my family we now keep both customs – we celebrate Bajram and New Year's Eve, and my children still insist on an Advent calendar. // Aynen. Benim ailemde artık iki geleneği de sürdürüyoruz – Bayram'ı ve yılbaşını kutluyoruz, çocuklarım yine de bir Advent takvimi istiyor. // Tačno. A u mojoj porodici sada njegujemo oba običaja – slavimo Bajram i Novu godinu, a moja djeca ipak insistiraju na adventskom kalendaru."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist Silvester laut Emir in Sarajevo so wichtig?', ['Neujahr war in Jugoslawien das Fest, das alle unabhängig von der Religion feierten.', 'Weil es dort kein Weihnachten gibt.', 'Weil es ein offizieller Feiertag in Deutschland ist.'], 0),
      C('speaker_intention', 'Was meint Jana mit „Dasselbe Ritual, aber eine ganz andere Bedeutung“?', ['Ein geschmückter Baum kann in verschiedenen Kulturen Unterschiedliches bedeuten.', 'Alle Feste sind gleich.', 'Sie will keinen Baum mehr.'], 0),
      R('free_conversation', "Compare a tradition from your background with a German one. Use relative clauses (was, worüber, deren). // Kendi kültürünüzden bir geleneği Alman bir gelenekle karşılaştırın. // Uporedite tradiciju iz svoje kulture s njemačkom.", [
        ['Kollegin', 'Welches Fest ist bei euch am wichtigsten?', "Which festival is most important where you come from? // Sizde en önemli bayram hangisi? // Koji je praznik kod vas najvažniji?"],
        LT(['Bei uns ist das ein Fest, an dem die ganze Familie zusammenkommt, was für viele das Wichtigste im Jahr ist.', 'Weiß ich nicht.', 'Feste sind langweilig.'], 0),
        ['Kollegin', 'Und gibt es etwas, das dich an deutschen Festen überrascht hat?', "And is there anything that surprised you about German festivals? // Alman bayramlarında seni şaşırtan bir şey oldu mu? // Je li te nešto iznenadilo na njemačkim praznicima?"],
        LT(['Ja, dass an Heiligabend die Geschäfte früh schließen und alles sehr still wird, worüber ich am Anfang erstaunt war.', 'Nein.', 'Alles.'], 0),
      ]),
    ],
  },
  7: {
    i: "Heimat and belonging: discussing national and personal identity. // Heimat ve aidiyet: ulusal ve kişisel kimlik. // Domovina i pripadnost: nacionalni i lični identitet.",
    v: [
      n('Heimatgefühl', 'n', '(kein Plural)', "sense of home // memleket duygusu // osjećaj zavičaja"),
      w('verwurzelt', 'adjective', "rooted // köklü // ukorijenjen"),
      w('entwurzelt', 'adjective', "uprooted // köksüz kalmış // iskorijenjen"),
      n('Mehrfachzugehörigkeit', 'f', 'die Mehrfachzugehörigkeiten', "multiple belonging // çoklu aidiyet // višestruka pripadnost"),
      n('Nationalstolz', 'm', '(kein Plural)', "national pride // ulusal gurur // nacionalni ponos"),
      n('Verfassungspatriotismus', 'm', '(kein Plural)', "constitutional patriotism // anayasa yurtseverliği // ustavni patriotizam"),
    ],
    r: 'heimat zugehoerigkeit identitaet',
    s: [
      s('Viele Menschen mit Migrationsgeschichte beschreiben eine Mehrfachzugehörigkeit statt einer einzigen Heimat.', "Many people with a migration background describe multiple belonging rather than a single home. // Göç geçmişi olan birçok insan tek bir memleket yerine çoklu aidiyetten söz ediyor. // Mnogi ljudi s migracijskom pozadinom opisuju višestruku pripadnost umjesto jedne domovine.", 'Mehrfachzugehörigkeit'),
      s('Der Begriff „Verfassungspatriotismus“ meint eine Bindung an die Werte des Grundgesetzes statt an Abstammung.', "The term 'constitutional patriotism' means attachment to the values of the Basic Law rather than to ancestry. // 'Anayasa yurtseverliği' kavramı, soydan çok Temel Yasa'nın değerlerine bağlılığı ifade eder. // Pojam 'ustavni patriotizam' znači vezanost za vrijednosti Temeljnog zakona umjesto za porijeklo.", 'Verfassungspatriotismus'),
    ],
    x: [
      M('definition_matching', [['verwurzelt', 'fest mit einem Ort verbunden'], ['entwurzelt', 'ohne Bindung an einen Ort, oft durch Flucht'], ['die Mehrfachzugehörigkeit', 'sich mehreren Orten oder Kulturen zugehörig fühlen'], ['der Verfassungspatriotismus', 'Identifikation mit demokratischen Werten']]),
      P('answer_spoken_question', { q: 'Was bedeutet „Heimat“ für Sie – ein Ort, Menschen, eine Sprache, ein Gefühl? Antworten Sie in 4–6 Sätzen.', model: 'Für mich ist Heimat weniger ein Ort als ein Gefühl. Ich bin in Mostar aufgewachsen, lebe aber seit zehn Jahren in Stuttgart, wo inzwischen meine Freunde und meine Arbeit sind. Wenn ich nach Bosnien fahre, fühle ich mich zu Hause, aber auch ein bisschen fremd, was ich am Anfang schwierig fand. Heute würde ich sagen: Ich habe zwei Heimaten, und die Sprache, in der ich träume, wechselt je nachdem, wo ich gerade bin.' }),
      C('vocabulary_in_context', 'Nach der Flucht fühlten sich viele zunächst ___ – ohne Ort, an den sie gehörten.', ['entwurzelt', 'verwurzelt', 'überliefert'], 0),
    ],
  },
  8: {
    i: "Culture: the concept of Heimat – analysing a culturally loaded word. // Kültür: Heimat kavramı. // Kultura: pojam Heimat.",
    c: "Many languages have similar 'untranslatable' words for belonging; Bosnian 'zavičaj' and Turkish 'memleket' carry comparable emotional weight. // Bosnaca 'zavičaj' ve Türkçe 'memleket' de benzer duygusal yük taşır. // Bosanski 'zavičaj' i turski 'memleket' nose sličan emocionalni naboj.",
    v: [n('Heimatfilm', 'm', 'die Heimatfilme', "Heimat film (genre) // Heimat filmi (tür) // Heimatfilm (žanr)"), w('vereinnahmen', 'verb', "to appropriate, co-opt // sahiplenmek, kendine mal etmek // prisvojiti|instrumentalizirati"), w('aufgeladen', 'adjective', "(emotionally) charged // yüklü // nabijen")],
    rd: rd('Der Heimatbegriff', 'culture', `
„Heimat“ gilt als eines jener deutschen Wörter, die sich kaum übersetzen lassen. „Home“ oder „homeland“ treffen jeweils nur einen Teil dessen, was gemeint ist: einen Ort, an dem man aufgewachsen ist, aber auch eine Landschaft, eine Sprache, Gerüche, Menschen – und ein Gefühl der Geborgenheit, das man oft erst vermisst, wenn es fehlt.

Die Geschichte des Begriffs ist wechselvoll. Im 19. Jahrhundert wurde „Heimat“ im Zuge von Industrialisierung und Landflucht zu einem Gegenbild zur anonymen Großstadt. Die Nationalsozialisten vereinnahmten den Begriff und verbanden ihn mit einer Ideologie von „Blut und Boden“, die Menschen ausschloss und verfolgte. Nach 1945 war „Heimat“ für viele Vertriebene der Ort, den sie verloren hatten; zugleich prägten idyllische Heimatfilme die Kinos der 1950er-Jahre, in denen Krieg und Schuld kaum vorkamen.

Lange galt das Wort deshalb, besonders in linken und intellektuellen Kreisen, als altmodisch oder verdächtig. Seit einigen Jahren erlebt es jedoch eine Renaissance – in Werbung und Politik ebenso wie in der Literatur. 2018 erhielt sogar ein Bundesministerium den Begriff in seinem Namen. Kritiker warnten vor einer Rückkehr ausgrenzender Vorstellungen; andere sahen die Chance, „Heimat“ offen zu definieren: als etwas, das man nicht nur hat, sondern auch finden und gestalten kann.

Gerade Autorinnen und Autoren mit Migrationsgeschichte haben die Debatte bereichert, indem sie fragen, ob man mehrere Heimaten haben kann – und wer eigentlich bestimmt, wer dazugehört. Der Begriff, um dessen Deutung so lange gestritten wurde, ist damit vielleicht pluraler geworden als je zuvor.`,
      [['die Geborgenheit', "sense of security // güven ve sıcaklık duygusu // osjećaj sigurnosti"], ['wechselvoll', "eventful, chequered // inişli çıkışlı // promjenjiv|buran"], ['die Landflucht', "rural exodus // köyden kente göç // napuštanje sela"], ['der/die Vertriebene', "expellee // sürgün edilmiş kişi // prognanik"], ['ausgrenzend', "exclusionary // dışlayıcı // isključujući"]],
      [
        q('main_idea', 'Was zeigt der Text?', ['wie sich Bedeutung und Bewertung des Wortes „Heimat“ historisch verändert haben', 'dass „Heimat“ leicht übersetzbar ist', 'wie man einen Heimatfilm dreht'], 0),
        q('specific_information', 'Wie nutzten die Nationalsozialisten den Begriff?', ['Sie verbanden ihn mit einer ausgrenzenden „Blut und Boden“-Ideologie.', 'Sie verboten ihn.', 'Sie übersetzten ihn ins Englische.'], 0),
        q('mc_comprehension', 'Welche neue Sicht auf Heimat beschreibt der letzte Absatz?', ['Heimat kann plural sein; man kann mehrere Heimaten haben.', 'Heimat gibt es nur einmal.', 'Heimat ist ein veraltetes Wort.'], 0),
        TF('Laut Text wurde 2018 ein Bundesministerium nach dem Begriff „Heimat“ (mit)benannt.', true),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie die Stationen des Begriffs chronologisch.', '19. Jahrhundert: Gegenbild zur anonymen Großstadt || NS-Zeit: Vereinnahmung durch „Blut und Boden“ || 1950er: idyllische Heimatfilme || später: lange als altmodisch oder verdächtig betrachtet || heute: Renaissance und offenere Deutungen'),
    ],
  },
  9: {
    i: "Writing: analysing a cultural phenomenon in an essay. // Yazma: bir kültürel olguyu deneme biçiminde çözümlemek. // Pisanje: analiza kulturnog fenomena u eseju.",
    g: ['de-g-relative-clauses-complex', "Cultural analyses use precise relative clauses to define and connect: ein Brauch, dessen Ursprung …; eine Entwicklung, die zeigt, …; …, was darauf hindeutet, dass … // Kültürel çözümlemelerde kesin ilgi cümleleri. // Kulturne analize koriste precizne odnosne rečenice.",
      [['Der Brauch, dessen Ursprung im Mittelalter liegt, wird heute vor allem von Jugendlichen gepflegt, was viele überrascht.', "The custom, whose origin lies in the Middle Ages, is today kept up mainly by young people, which surprises many. // Kökeni Orta Çağ'a dayanan gelenek bugün özellikle gençler tarafından sürdürülüyor, bu da birçoklarını şaşırtıyor. // Običaj, čije je porijeklo u srednjem vijeku, danas njeguju uglavnom mladi, što mnoge iznenađuje."]]],
    v: [n('Ursprung', 'm', 'die Ursprünge', "origin // köken // porijeklo"), n('Bedeutungswandel', 'm', '(kein Plural)', "change of meaning // anlam değişimi // promjena značenja")],
    r: 'brauchtum erinnerungskultur ritual ueberliefern mehrfachzugehoerigkeit vereinnahmen',
    x: [
      W('essay', "Write a cultural analysis (220–270 words) of a tradition or festival you know well (e.g. New Year, a religious festival, carnival, a wedding custom): origin, how it is practised today, what has changed and why, what it says about the society. Use at least four complex relative clauses (preposition + relative pronoun, dessen/deren, was/wo-). // İyi bildiğiniz bir gelenek ya da bayramın kültürel çözümlemesini yazın (220–270 sözcük). En az dört karmaşık ilgi cümlesi. // Napišite kulturnu analizu (220–270 riječi) tradicije ili praznika koji dobro poznajete. Barem četiri složene odnosne rečenice.", 220, 270, ['structure', 'coherence', 'grammar', 'vocabulary', 'task'],
        'Silvester in Sarajevo – mehr als ein Datum\n\nIn Bosnien und Herzegowina ist Silvester für viele Menschen das wichtigste Fest des Jahres, was Besucher aus Deutschland oft überrascht. Um diese Bedeutung zu verstehen, muss man auf die Geschichte blicken, in der das Fest entstanden ist.\n\nIm sozialistischen Jugoslawien spielten religiöse Feiertage im öffentlichen Leben offiziell eine geringe Rolle. Neujahr dagegen war ein Fest, an dem alle teilnehmen konnten, unabhängig davon, ob sie muslimisch, orthodox, katholisch oder gar nicht religiös waren. Viele Elemente, deren Ursprung eigentlich in Weihnachtsbräuchen liegt – ein geschmückter Baum, Geschenke für Kinder, ein festliches Essen –, wanderten deshalb zum 31. Dezember.\n\nNach dem Zerfall Jugoslawiens und dem Krieg haben religiöse Feste wieder an Bedeutung gewonnen. Dennoch ist Silvester populär geblieben, wodurch sich heute ein interessantes Nebeneinander ergibt: Viele Familien feiern sowohl ihre religiösen Feiertage als auch Neujahr.\n\nDieses Beispiel zeigt, dass Traditionen keine festen Gebilde sind, sondern auf politische und gesellschaftliche Veränderungen reagieren. Ein Fest, mit dem ursprünglich eine gemeinsame, über den Religionen stehende Identität gestiftet werden sollte, ist heute für manche ein Stück Nostalgie, für andere einfach ein Anlass zum Feiern. Gerade diese Offenheit macht es meines Erachtens zu einem verbindenden Element in einer Gesellschaft, die in vielen anderen Fragen gespalten ist.',
        ["origin and history // köken ve tarih // porijeklo i historija", "today's practice // bugünkü uygulama // današnja praksa", "interpretation // yorum // tumačenje", "four complex relative clauses // dört karmaşık ilgi cümlesi // četiri složene odnosne rečenice"]),
    ],
  },
  10: {
    i: "Review: cultural analysis and complex relative clauses. // Tekrar: kültür çözümlemesi ve karmaşık ilgi cümleleri. // Ponavljanje: kulturna analiza i složene odnosne rečenice.",
    g: ['de-g-relative-clauses-genitive', "Genitive relative pronouns: dessen (m/n), deren (f/pl); the following adjective takes the strong ending: deren neues Buch, dessen alte Freunde. // Genitif ilgi zamirleri: dessen, deren. // Genitivne odnosne zamjenice: dessen, deren.",
      [['Die Autorin, deren jüngster Roman von Heimat handelt, liest heute in Graz.', "The author, whose latest novel is about Heimat, is reading in Graz today. // Son romanı memleket üzerine olan yazar bugün Graz'da okuma yapıyor. // Autorica, čiji najnoviji roman govori o domovini, danas čita u Grazu."]]],
    r: 'brauchtum erinnerungskultur gedenkstaette mahnmal vergangenheitsbewaeltigung stolperstein entstehung maibaum wodurch heimatgefuehl verwurzelt entwurzelt verfassungspatriotismus vereinnahmen ursprung',
    x: [
      Z('multiple_blanks', 'Der Verein, ___ Mitglieder aus zwölf Ländern kommen, und die Stadt, ___ Bürgermeisterin das Fest eröffnete, feierten gemeinsam.', [['dessen', ['dessen', 'deren', 'dem']], ['deren', ['deren', 'dessen', 'der']]]),
      I('sentence_transformation', 'Verbinden Sie mit „was“: Das Fest fand zum ersten Mal im Winter statt. Das gefiel nicht allen.', ['Das Fest fand zum ersten Mal im Winter statt, was nicht allen gefiel.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Familie, deren älteste Tochter die Steine recherchierte, wurde eingeladen.', 'Die Familie, deren ältesten Tochter die Steine recherchierte, wurde eingeladen.', 'Die Familie, dessen älteste Tochter die Steine recherchierte, wurde eingeladen.'], 0),
      M('definition_matching', [['das Mahnmal', 'Denkmal, das an Unrecht erinnert und warnt'], ['der Stolperstein', 'Messingplatte im Pflaster für ein NS-Opfer'], ['vereinnahmen', 'etwas für die eigenen Zwecke beanspruchen'], ['der Bedeutungswandel', 'Veränderung der Bedeutung eines Wortes']]),
      C('synonym_selection', 'Welches Wort passt am besten zu „überliefern“?', ['weitergeben', 'vergessen', 'erfinden'], 0),
    ],
  },
};
