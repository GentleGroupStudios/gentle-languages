const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Life stages: from childhood to old age. // Hayat evreleri: çocukluktan yaşlılığa. // Životne faze: od djetinjstva do starosti.',
    v: [
      n('Kindheit', 'f', '(kein Plural)', 'childhood // çocukluk // djetinjstvo', { ex: ['Ich hatte eine glückliche Kindheit.', 'I had a happy childhood. // Mutlu bir çocukluğum oldu. // Imao sam sretno djetinjstvo.'] }),
      n('Jugend', 'f', '(kein Plural)', 'youth // gençlik // mladost'),
      n('Erwachsene', 'm', 'die Erwachsenen', 'adult // yetişkin // odrasla osoba', { n: 'Adjective noun: der Erwachsene, ein Erwachsener. // Sıfattan isim: der Erwachsene, ein Erwachsener. // Poimeničeni pridjev: der Erwachsene, ein Erwachsener.' }),
      n('Alter', 'n', '(kein Plural)', 'old age|age // yaşlılık|yaş // starost|dob', { ex: ['Im Alter möchte sie am Meer leben.', 'In old age she wants to live by the sea. // Yaşlılığında deniz kenarında yaşamak istiyor. // U starosti želi živjeti na moru.'] }),
      n('Rente', 'f', 'die Renten', 'pension|retirement // emekli maaşı|emeklilik // penzija', { n: 'in Rente gehen = to retire. Austria/Switzerland also: Pension. // in Rente gehen = emekli olmak. Avusturya/İsviçre: Pension. // in Rente gehen = otići u penziju. Austrija/Švicarska: Pension.' }),
      vb('aufwachsen', 'wächst auf|wuchs auf|ist aufgewachsen', 'to grow up // büyümek (yetişmek) // odrasti', { ex: ['Emre ist in Izmir aufgewachsen.', 'Emre grew up in Izmir. // Emre İzmir\'de büyüdü. // Emre je odrastao u Izmiru.'] }),
      vb('geboren werden', 'wird geboren|wurde geboren|ist geboren worden', 'to be born // doğmak // roditi se', { ex: ['Amra wurde 1994 in Sarajevo geboren.', 'Amra was born in Sarajevo in 1994. // Amra 1994\'te Saraybosna\'da doğdu. // Amra je rođena 1994. u Sarajevu.'] }),
      n('Ausbildung', 'f', 'die Ausbildungen', 'vocational training|apprenticeship // meslek eğitimi // stručno obrazovanje|zanat', { n: 'Dual training in a company + vocational school. // Şirket + meslek okulunda ikili eğitim. // Dualno obrazovanje: firma + stručna škola.' }),
      n('Studium', 'n', 'die Studien', 'university studies // üniversite öğrenimi // studij' ),
      vb('heiraten', 'heiratet|heiratete|hat geheiratet', 'to marry|to get married // evlenmek // vjenčati se|oženiti se|udati se'),
      vb('sterben', 'stirbt|starb|ist gestorben', 'to die // ölmek // umrijeti', { f: { '2sg': 'stirbst' } }),
      vb('auswandern', 'wandert aus|wanderte aus|ist ausgewandert', 'to emigrate // göç etmek (yurt dışına) // iseliti se'),
    ],
    r: 'geburtstag familie kind eltern grosseltern schule beruf',
    s: [
      s('Meine Großmutter wuchs auf einem Bauernhof auf.', 'My grandmother grew up on a farm. // Büyükannem bir çiftlikte büyüdü. // Moja nana je odrasla na farmi.', 'wuchs'),
      s('Nach der Schule machte er eine Ausbildung als Elektriker.', 'After school he trained as an electrician. // Okuldan sonra elektrikçi olarak meslek eğitimi aldı. // Poslije škole izučio je za električara.', 'Ausbildung'),
      s('Sie heirateten 1985 und bekamen zwei Kinder.', 'They got married in 1985 and had two children. // 1985\'te evlendiler ve iki çocukları oldu. // Vjenčali su se 1985. i dobili dvoje djece.', 'heirateten'),
      s('Mit 65 ging mein Vater in Rente.', 'My father retired at 65. // Babam 65 yaşında emekli oldu. // Moj otac je otišao u penziju sa 65 godina.', 'Rente'),
      s('In seiner Jugend spielte er in einer Band.', 'In his youth he played in a band. // Gençliğinde bir grupta çalıyordu. // U mladosti je svirao u bendu.', 'Jugend'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Lebensphasen.', 'die Kindheit || die Jugend || das Erwachsenenalter || das Alter'),
      M('word_matching', [['aufwachsen', 'to grow up // büyümek // odrasti'], ['auswandern', 'to emigrate // göç etmek // iseliti se'], ['heiraten', 'to marry // evlenmek // vjenčati se'], ['sterben', 'to die // ölmek // umrijeti'], ['in Rente gehen', 'to retire // emekli olmak // otići u penziju']]),
      C('vocabulary_in_context', 'Nach dem Abitur begann sie ein ___ an der Universität Wien.', ['Studium', 'Ausbildung', 'Rente'], 0),
      K('word_categorization', [['Ausbildung / Studium', ['die Universität', 'die Berufsschule', 'das Praktikum']], ['Familie', ['die Hochzeit', 'die Geburt', 'die Scheidung']]]),
      I('vocabulary_recall', 'German for "childhood" (with article): // "çocukluk" Almancada (artikelle): // "djetinjstvo" na njemačkom (s članom):', ['die Kindheit']),
    ],
  },
  2: {
    i: 'A biography in the Präteritum: Amra\'s grandmother\'s life between Bosnia and Germany. // Präteritum ile bir biyografi: Amra\'nın büyükannesinin Bosna ile Almanya arasındaki hayatı. // Biografija u Präteritumu: život Amrine nane između Bosne i Njemačke.',
    r: 'kindheit auswandern aufwachsen heiraten rente',
    rd: rd('Ein Leben zwischen zwei Ländern', 'story', `
Fatima Hodžić wurde 1948 in einem kleinen Dorf bei Tuzla geboren. Sie wuchs mit fünf Geschwistern auf, und das Geld war immer knapp. Schon als Kind half sie ihren Eltern auf dem Feld. Die Schule besuchte sie nur acht Jahre lang, obwohl sie gern weitergelernt hätte.

1970 las sie in einer Zeitung, dass Firmen in Deutschland Arbeitskräfte suchten. Sie zögerte nicht lange: Im Herbst 1971 stieg sie in Sarajevo in einen Zug nach München. „Ich hatte einen Koffer, ein Wörterbuch und große Angst", erzählte sie später ihrer Enkelin Amra.

In München arbeitete sie zuerst in einer Fabrik, die Elektrogeräte herstellte. Sie wohnte mit drei anderen Frauen in einem Wohnheim. Abends lernte sie Deutsch, meistens mit dem Wörterbuch und dem Radio. Dort lernte sie auch ihren Mann Mehmed kennen, der als Schweißer arbeitete. Die beiden heirateten 1974 und bekamen zwei Kinder.

Eigentlich wollten Fatima und Mehmed nur ein paar Jahre bleiben und dann mit dem gesparten Geld ein Haus in Bosnien bauen. Das Haus bauten sie tatsächlich, aber sie lebten nie darin. Die Kinder gingen in München zur Schule, und später kamen die Enkel. Während des Krieges in den Neunzigerjahren nahmen sie Verwandte bei sich auf.

Heute ist Fatima über siebzig und lebt im Sommer in ihrem Haus bei Tuzla, im Winter bei ihrer Familie in München. „Wo ist meine Heimat?", fragt sie manchmal. „Ich glaube, ich habe zwei."`,
      [['knapp', 'scarce, tight // kıt, az // oskudan'], ['die Arbeitskraft', 'worker, labour // işgücü, işçi // radna snaga'], ['zögern', 'to hesitate // tereddüt etmek // oklijevati'], ['das Wohnheim', 'hostel, dormitory // yurt // dom (za stanovanje)'], ['der Schweißer', 'welder // kaynakçı // varilac'], ['aufnehmen', 'to take in // yanına almak // primiti (kod sebe)'], ['die Heimat', 'home, homeland // memleket, vatan // domovina, zavičaj']],
      [
        q('main_idea', 'Worum geht es im Text?', ['um das Leben einer Gastarbeiterin zwischen Bosnien und Deutschland', 'um die Geschichte einer Fabrik in München', 'um den Hausbau in Bosnien'], 0),
        TF('Fatima ging nach der Schule auf die Universität.', false),
        q('specific_information', 'Wie lernte Fatima Deutsch?', ['abends mit Wörterbuch und Radio', 'in einem Sprachkurs der Firma', 'von ihren Kindern'], 0),
        TF('Fatima und Mehmed haben nie in ihrem Haus in Bosnien gewohnt.', true),
        q('contextual_vocabulary', '„Das Geld war immer knapp" bedeutet:', ['Es gab wenig Geld.', 'Das Geld war sicher.', 'Es gab viel Geld.'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Bringen Sie Fatimas Leben in die richtige Reihenfolge.', 'Sie wurde in der Nähe von Tuzla geboren. || Sie las eine Anzeige in der Zeitung. || Sie fuhr mit dem Zug nach München. || Sie heiratete Mehmed. || Sie lebt heute in zwei Ländern.'),
      W('summarization', 'Summarize the text in 4–5 German sentences (Präteritum). // Metni 4–5 Almanca cümleyle özetleyin (Präteritum). // Sažmite tekst u 4–5 rečenica na njemačkom (Präteritum).', 40, 70, ['grammar', 'structure', 'task'],
        'Fatima wurde 1948 in Bosnien geboren und wuchs in einer armen Familie auf. 1971 ging sie nach München und arbeitete in einer Fabrik. Dort lernte sie Deutsch und ihren Mann kennen. Sie wollten nur kurz bleiben, aber ihre Kinder wuchsen in Deutschland auf. Heute lebt sie in beiden Ländern.',
        ['main stages of her life // hayatının ana evreleri // glavne faze njenog života', 'verbs in the Präteritum // fiiller Präteritum\'da // glagoli u Präteritumu']),
    ],
  },
  3: {
    i: 'Präteritum of regular verbs: stem + -te. // Düzenli fiillerin Präteritum\'u: kök + -te. // Präteritum pravilnih glagola: osnova + -te.',
    g: ['de-g-praeteritum', 'Regular verbs form the Präteritum with -te-: ich lebte, du lebtest, er lebte, wir lebten, ihr lebtet, sie lebten. Stems ending in -t/-d add -ete: arbeitete, redete. The ich- and er-forms are identical. Separable verbs separate: Sie zog 1990 um. (ziehen is irregular!) / Er stellte sich vor. // Düzenli fiiller Präteritum\'u -te- ile kurar: ich lebte, du lebtest, er lebte, wir lebten, ihr lebtet, sie lebten. -t/-d ile biten kökler -ete alır: arbeitete, redete. ich ve er biçimleri aynıdır. Ayrılabilen fiiller ayrılır: Er stellte sich vor. // Pravilni glagoli grade Präteritum s -te-: ich lebte, du lebtest, er lebte, wir lebten, ihr lebtet, sie lebten. Osnove na -t/-d dobijaju -ete: arbeitete, redete. Oblici za ich i er su isti. Odvojivi glagoli se odvajaju: Er stellte sich vor.',
      [['Als Studentin jobbte sie in einem Café.', 'As a student she worked part-time in a café. // Öğrenciyken bir kafede part-time çalıştı. // Kao studentica radila je u kafiću.']]],
    r: 'leben arbeiten wohnen lernen spielen kaufen',
    s: [
      s('Mein Opa arbeitete vierzig Jahre bei der Post.', 'My grandpa worked at the post office for forty years. // Dedem kırk yıl postanede çalıştı. // Moj djed je radio četrdeset godina u pošti.', 'arbeitete'),
      s('Wir wohnten damals in einer kleinen Wohnung.', 'Back then we lived in a small flat. // O zamanlar küçük bir dairede oturuyorduk. // Tada smo stanovali u malom stanu.', 'wohnten'),
      s('Sie lernte ihren Mann im Urlaub kennen.', 'She met her husband on holiday. // Kocasıyla tatilde tanıştı. // Svog muža je upoznala na odmoru.', 'lernte'),
      s('Die Kinder spielten jeden Tag auf der Straße.', 'The children played in the street every day. // Çocuklar her gün sokakta oynardı. // Djeca su se svaki dan igrala na ulici.', 'spielten'),
      s('Er redete nie über den Krieg.', 'He never talked about the war. // Savaş hakkında hiç konuşmazdı. // Nikad nije pričao o ratu.', 'redete'),
    ],
    x: [
      Z('verb_conjugation', 'Herr Weber ___ (leben) zwanzig Jahre in Hamburg. Dort ___ (arbeiten) er als Lehrer. Seine Frau und er ___ (reisen) oft nach Italien.', ['lebte', 'arbeitete', 'reisten']),
      Z('verb_conjugation', 'Du ___ (wohnen) damals in Köln, oder? – Ja, und ihr ___ (besuchen) mich oft.', ['wohntest', 'besuchtet'], null, { hint: 'du -test, ihr -tet // du -test, ihr -tet // du -test, ihr -tet' }),
      I('sentence_transformation', 'Präteritum: Wir machen eine Reise nach Wien.', ['Wir machten eine Reise nach Wien.']),
      C('correct_sentence_selection', 'Which form is correct? // Hangi biçim doğru? // Koji oblik je tačan?', ['Sie öffnete das Fenster.', 'Sie öffnte das Fenster.', 'Sie öffenete das Fenster.'], 0),
      I('grammar_correction', 'Korrigieren Sie: Er arbeite letztes Jahr in Berlin.', ['Er arbeitete letztes Jahr in Berlin.']),
    ],
  },
  4: {
    i: 'Irregular and mixed verbs in the Präteritum: ging, kam, dachte, brachte. // Düzensiz ve karma fiiller: ging, kam, dachte, brachte. // Nepravilni i mješoviti glagoli: ging, kam, dachte, brachte.',
    g: ['de-g-praeteritum', 'Irregular verbs change the stem vowel and have no ending in the ich- and er-forms: gehen – ging, kommen – kam, sehen – sah, finden – fand, bleiben – blieb, ziehen – zog, beginnen – begann, verlieren – verlor, sprechen – sprach. Plural: wir gingen, ihr gingt, sie gingen. Mixed verbs: denken – dachte, bringen – brachte, kennen – kannte, wissen – wusste, nennen – nannte. // Düzensiz fiiller kök ünlüsünü değiştirir; ich ve er biçimleri ek almaz: gehen – ging, kommen – kam, sehen – sah, finden – fand, bleiben – blieb, ziehen – zog, beginnen – begann. Çoğul: wir gingen, ihr gingt. Karma fiiller: denken – dachte, bringen – brachte, kennen – kannte, wissen – wusste. // Nepravilni glagoli mijenjaju samoglasnik osnove i nemaju nastavak u ich i er: gehen – ging, kommen – kam, sehen – sah, finden – fand, bleiben – blieb, ziehen – zog, beginnen – begann. Množina: wir gingen, ihr gingt. Mješoviti glagoli: denken – dachte, bringen – brachte, kennen – kannte, wissen – wusste.',
      [['1990 zog die Familie nach Deutschland.', 'In 1990 the family moved to Germany. // 1990\'da aile Almanya\'ya taşındı. // 1990. porodica se preselila u Njemačku.']]],
    r: 'gehen kommen finden bleiben denken bringen kennen wissen',
    s: [
      s('Er kam mit 19 nach Deutschland und blieb für immer.', 'He came to Germany at 19 and stayed forever. // 19 yaşında Almanya\'ya geldi ve sonsuza dek kaldı. // Došao je u Njemačku s 19 godina i ostao zauvijek.', 'blieb'),
      s('Niemand kannte ihn, als er in Köln ankam.', 'Nobody knew him when he arrived in Cologne. // Köln\'e vardığında kimse onu tanımıyordu. // Niko ga nije poznavao kad je stigao u Köln.', 'kannte'),
      s('Sie dachte oft an ihre Familie in Mostar.', 'She often thought of her family in Mostar. // Sık sık Mostar\'daki ailesini düşünürdü. // Često je mislila na svoju porodicu u Mostaru.', 'dachte'),
      s('Nach dem Studium fand sie schnell eine Stelle.', 'After graduating she quickly found a job. // Üniversiteden sonra çabuk iş buldu. // Poslije studija brzo je našla posao.', 'fand'),
      s('Er brachte seiner Mutter jeden Sonntag Blumen.', 'He brought his mother flowers every Sunday. // Her pazar annesine çiçek getirirdi. // Svake nedjelje donosio je majci cvijeće.', 'brachte'),
    ],
    x: [
      M('word_matching', [['beginnen', 'begann'], ['sprechen', 'sprach'], ['ziehen', 'zog'], ['verlieren', 'verlor'], ['wissen', 'wusste'], ['nennen', 'nannte']]),
      Z('verb_conjugation', 'Mit 18 ___ (verlassen) Emre sein Elternhaus. Er ___ (gehen) nach Ankara und ___ (beginnen) ein Studium.', ['verließ', 'ging', 'begann']),
      K('word_categorization', [['unregelmäßig', ['sah', 'trank', 'schrieb', 'flog']], ['gemischt', ['dachte', 'brachte', 'rannte', 'wusste']]]),
      C('tense_selection', 'In einer Biografie liest man meistens:', ['Er wurde 1960 geboren und studierte in Wien.', 'Er wird 1960 geboren und studiert in Wien.', 'Er ist 1960 geboren worden und hat in Wien studiert worden.'], 0),
      I('sentence_transformation', 'Präteritum: Wir sehen den Film und denken lange darüber nach.', ['Wir sahen den Film und dachten lange darüber nach.']),
    ],
  },
  5: {
    i: 'A radio portrait of the chef Emine Yıldız. Listen for the stages of her life. // Aşçı Emine Yıldız\'ın radyo portresi. Hayat evrelerine dikkat edin. // Radijski portret kuharice Emine Yıldız. Slušajte faze njenog života.',
    r: 'aufwachsen ausbildung auswandern',
    d: dl('Ein Porträt im Radio: Emine Yıldız // Radyoda bir portre: Emine Yıldız // Portret na radiju: Emine Yıldız', 'Radio programme "Lebenswege", Radio Köln. // "Lebenswege" programı, Radio Köln. // Emisija "Lebenswege", Radio Köln.', [
      ['Moderator', 'Willkommen bei „Lebenswege". Heute stellen wir Emine Yıldız vor, die Köchin des bekanntesten anatolischen Restaurants in Köln.', 'Welcome to "Life Paths". Today we introduce Emine Yıldız, the chef of the best-known Anatolian restaurant in Cologne. // "Hayat Yolları"na hoş geldiniz. Bugün Köln\'ün en tanınmış Anadolu restoranının aşçısı Emine Yıldız\'ı tanıtıyoruz. // Dobro došli u "Životne puteve". Danas predstavljamo Emine Yıldız, kuharicu najpoznatijeg anadolskog restorana u Kölnu.'],
      ['Moderator', 'Emine Yıldız wurde 1965 in Kayseri geboren. Ihre Mutter kochte für Hochzeiten im ganzen Dorf, und Emine half ihr schon mit acht Jahren.', 'Emine Yıldız was born in Kayseri in 1965. Her mother cooked for weddings in the whole village, and Emine helped her from the age of eight. // Emine Yıldız 1965\'te Kayseri\'de doğdu. Annesi bütün köyün düğünlerinde yemek yapardı; Emine sekiz yaşından beri ona yardım ediyordu. // Emine Yıldız je rođena 1965. u Kayseriju. Njena majka je kuhala za svadbe u cijelom selu, a Emine joj je pomagala već s osam godina.'],
      ['Moderator', '1979 zog die Familie nach Köln, weil der Vater dort bei Ford arbeitete. Emine sprach kein Wort Deutsch und war in der Schule sehr allein.', 'In 1979 the family moved to Cologne because her father worked for Ford there. Emine didn\'t speak a word of German and was very lonely at school. // 1979\'da aile Köln\'e taşındı, çünkü babası orada Ford\'da çalışıyordu. Emine tek kelime Almanca bilmiyordu ve okulda çok yalnızdı. // 1979. porodica se preselila u Köln jer je otac tamo radio u Fordu. Emine nije znala ni riječ njemačkog i u školi je bila jako usamljena.'],
      ['Emine', 'Das Kochen hat mich gerettet. In der Pause brachte ich Börek mit, und plötzlich wollten alle neben mir sitzen.', 'Cooking saved me. At break time I brought börek, and suddenly everyone wanted to sit next to me. // Yemek yapmak beni kurtardı. Teneffüste börek getirirdim ve birden herkes yanımda oturmak istedi. // Kuhanje me spasilo. Za odmor sam donosila burek i odjednom su svi htjeli sjediti pored mene.'],
      ['Moderator', 'Nach der Schule machte sie eine Ausbildung zur Köchin in einem großen Hotel. Dort lernte sie die französische Küche kennen.', 'After school she trained as a chef in a large hotel. There she got to know French cuisine. // Okuldan sonra büyük bir otelde aşçılık eğitimi aldı. Orada Fransız mutfağını tanıdı. // Poslije škole izučila je za kuharicu u velikom hotelu. Tamo je upoznala francusku kuhinju.'],
      ['Moderator', '1998 eröffnete sie mit ihrem Bruder ein kleines Restaurant in Ehrenfeld. Am Anfang kamen nur wenige Gäste, und fast hätten sie aufgegeben.', 'In 1998 she opened a small restaurant in Ehrenfeld with her brother. At first only a few guests came, and they almost gave up. // 1998\'de kardeşiyle Ehrenfeld\'de küçük bir restoran açtı. Başta çok az misafir geliyordu ve neredeyse vazgeçiyorlardı. // 1998. otvorila je s bratom mali restoran u Ehrenfeldu. U početku je dolazilo malo gostiju i skoro su odustali.'],
      ['Emine', 'Dann schrieb eine Zeitung über uns, und danach war das Restaurant jeden Abend voll. Heute koche ich die Rezepte meiner Mutter – aber mit einer Prise Köln.', 'Then a newspaper wrote about us, and after that the restaurant was full every evening. Today I cook my mother\'s recipes – but with a pinch of Cologne. // Sonra bir gazete hakkımızda yazdı ve ondan sonra restoran her akşam doldu. Bugün annemin tariflerini pişiriyorum – ama bir tutam Köln ile. // Onda je jedne novine pisale o nama i poslije toga restoran je svake večeri bio pun. Danas kuham majčine recepte – ali s malo Kölna.'],
    ]),
    x: [
      C('extended_listening', 'Warum zog die Familie nach Köln?', ['Der Vater arbeitete dort bei Ford.', 'Emine wollte Köchin werden.', 'Die Mutter eröffnete ein Restaurant.'], 0),
      C('dialogue_comprehension', 'Wie fand Emine in der Schule Freunde?', ['Sie brachte Essen mit.', 'Sie lernte schnell Deutsch.', 'Sie spielte Fußball.'], 0),
      O('sentence_ordering', 'Ordnen Sie die Stationen.', 'Geburt in Kayseri || Umzug nach Köln || Ausbildung im Hotel || Eröffnung des Restaurants || Zeitungsartikel'),
      Z('listen_complete', '1998 ___ sie mit ihrem Bruder ein kleines Restaurant. Am Anfang ___ nur wenige Gäste.', ['eröffnete', 'kamen'], null, { audio: '1998 eröffnete sie mit ihrem Bruder ein kleines Restaurant in Ehrenfeld. Am Anfang kamen nur wenige Gäste.' }),
      I('dictation', 'Schreiben Sie, was Sie hören.', ['Das Kochen hat mich gerettet.'], { audio: 'Das Kochen hat mich gerettet.' }),
    ],
  },
  6: {
    i: 'Turning points: decisions that change a life. // Dönüm noktaları: hayatı değiştiren kararlar. // Prekretnice: odluke koje mijenjaju život.',
    v: [
      n('Wendepunkt', 'm', 'die Wendepunkte', 'turning point // dönüm noktası // prekretnica'),
      n('Entscheidung', 'f', 'die Entscheidungen', 'decision // karar // odluka', { ex: ['Das war die beste Entscheidung meines Lebens.', 'That was the best decision of my life. // Bu hayatımın en iyi kararıydı. // To je bila najbolja odluka mog života.'] }),
      vb('sich entscheiden', 'entscheidet sich|entschied sich|hat sich entschieden', 'to decide // karar vermek // odlučiti se', { n: 'sich entscheiden für + A: Sie entschied sich für ein Studium. // sich entscheiden für + A. // sich entscheiden für + A.' }),
      n('Herausforderung', 'f', 'die Herausforderungen', 'challenge // zorluk|meydan okuma // izazov'),
      n('Neuanfang', 'm', 'die Neuanfänge', 'new beginning|fresh start // yeni başlangıç // novi početak'),
      vb('verlassen', 'verlässt|verließ|hat verlassen', 'to leave (a place or person) // terk etmek|ayrılmak // napustiti', { f: { '2sg': 'verlässt' } }),
      n('Erfolg', 'm', 'die Erfolge', 'success // başarı // uspjeh'),
      n('Misserfolg', 'm', 'die Misserfolge', 'failure // başarısızlık // neuspjeh'),
      vb('aufgeben', 'gibt auf|gab auf|hat aufgegeben', 'to give up // vazgeçmek // odustati'),
      w('damals', 'adverb', 'back then|at that time // o zamanlar // tada|u to vrijeme'),
      vb('bereuen', 'bereut|bereute|hat bereut', 'to regret // pişman olmak // požaliti|kajati se'),
    ],
    s: [
      s('Der Umzug nach Deutschland war ein Wendepunkt in meinem Leben.', 'Moving to Germany was a turning point in my life. // Almanya\'ya taşınmak hayatımda bir dönüm noktasıydı. // Preseljenje u Njemačku bilo je prekretnica u mom životu.', 'Wendepunkt'),
      s('Sie entschied sich gegen das Studium und für eine Ausbildung.', 'She decided against university and for vocational training. // Üniversiteye karşı, meslek eğitimi lehine karar verdi. // Odlučila je protiv studija, a za stručno obrazovanje.', 'entschied sich'),
      s('Er verließ seine Heimat mit nur einem Koffer.', 'He left his home country with just one suitcase. // Memleketinden tek bir bavulla ayrıldı. // Napustio je domovinu sa samo jednim koferom.', 'verließ'),
      s('Ich bereue nichts.', 'I don\'t regret anything. // Hiçbir şeyden pişman değilim. // Ne žalim ni za čim.', 'bereue'),
      s('Damals gab es noch keine Handys.', 'Back then there were no mobile phones yet. // O zamanlar henüz cep telefonu yoktu. // Tada još nije bilo mobitela.', 'Damals'),
    ],
    x: [
      M('word_matching', [['Erfolg', 'Misserfolg'], ['aufgeben', 'weitermachen'], ['verlassen', 'bleiben'], ['Neuanfang', 'Ende']], { ins: 'Match the opposites. // Zıt anlamlıları eşleştirin. // Spojite suprotnosti.' }),
      C('synonym_selection', 'Welches Wort passt? „Damals" = …', ['früher, in der Vergangenheit', 'heute', 'bald'], 0),
      Z('fill_blank', 'Mit 30 ___ ich meinen sicheren Job auf und machte mich selbstständig. Es war eine große ___, aber ich ___ es nicht.', [['gab', ['gab', 'gebe', 'gibt']], ['Herausforderung', ['Herausforderung', 'Rente', 'Kindheit']], ['bereue', ['bereue', 'verlasse', 'heirate']]]),
      P('answer_spoken_question', { q: 'Was war ein Wendepunkt in Ihrem Leben?', model: 'Ein Wendepunkt war mein Umzug nach Deutschland. Ich verließ meine Familie und begann ganz neu. Das war schwer, aber ich bereue es nicht.' }),
    ],
  },
  7: {
    i: 'Lena interviews her host grandmother Oma Becker about the old days. // Lena, ev sahibi ailesinin büyükannesi Oma Becker ile eski günler hakkında röportaj yapıyor. // Lena intervjuiše nanu Becker iz porodice kod koje živi o starim danima.',
    v: [
      w('Wie war das damals?', 'phrase', 'What was it like back then? // O zamanlar nasıldı? // Kako je to bilo tada?'),
      n('Mauer', 'f', 'die Mauern', 'wall // duvar // zid', { n: 'die Mauer = the Berlin Wall (1961–1989). // die Mauer = Berlin Duvarı (1961–1989). // die Mauer = Berlinski zid (1961–1989).' }),
      vb('sich erinnern', 'erinnert sich|erinnerte sich|hat sich erinnert', 'to remember // hatırlamak // sjećati se', { n: 'sich erinnern an + A. // sich erinnern an + A (-i hatırlamak). // sich erinnern an + A (sjećati se + G).' }),
      w('kaum', 'adverb', 'hardly|barely // neredeyse hiç|zar zor // jedva|skoro nikako'),
      n('Zeitzeuge', 'm', 'die Zeitzeugen', 'contemporary witness // tanık (döneme tanıklık eden) // svjedok vremena'),
    ],
    r: 'damals kindheit jugend heiraten',
    d: dl('Oma, wie war das damals? // Nine, o zamanlar nasıldı? // Nano, kako je to bilo tada?', 'Lena records an interview for a school project. // Lena bir okul projesi için röportaj kaydediyor. // Lena snima intervju za školski projekat.', [
      ['Lena', 'Oma Becker, darf ich dir ein paar Fragen zu deiner Jugend stellen? Es ist für mein Projekt.', 'Grandma Becker, may I ask you a few questions about your youth? It\'s for my project. // Becker nine, sana gençliğinle ilgili birkaç soru sorabilir miyim? Projem için. // Nano Becker, smijem li ti postaviti nekoliko pitanja o tvojoj mladosti? Za moj projekat je.'],
      ['Oma Becker', 'Natürlich, Kind. Aber ich erinnere mich nicht mehr an alles.', 'Of course, dear. But I don\'t remember everything anymore. // Tabii, yavrum. Ama artık her şeyi hatırlamıyorum. // Naravno, dijete. Ali ne sjećam se više svega.'],
      ['Lena', 'Wo bist du aufgewachsen?', 'Where did you grow up? // Nerede büyüdün? // Gdje si odrasla?'],
      ['Oma Becker', 'In Leipzig, also in der DDR. 1961 wurde die Mauer gebaut, da war ich zwölf.', 'In Leipzig, so in the GDR. In 1961 the Wall was built, I was twelve then. // Leipzig\'de, yani Doğu Almanya\'da. 1961\'de duvar yapıldı, o zaman on iki yaşındaydım. // U Leipzigu, dakle u DDR-u. 1961. je izgrađen zid, tada sam imala dvanaest godina.'],
      ['Lena', 'Wie war das für dich? Hattest du Verwandte im Westen?', 'What was that like for you? Did you have relatives in the West? // Senin için nasıldı? Batı\'da akrabaların var mıydı? // Kako je to bilo za tebe? Jesi li imala rodbinu na Zapadu?'],
      ['Oma Becker', 'Ja, meine Tante lebte in Hamburg. Wir sahen sie fast dreißig Jahre kaum. Sie schickte uns Pakete mit Kaffee und Schokolade.', 'Yes, my aunt lived in Hamburg. We hardly saw her for almost thirty years. She sent us parcels with coffee and chocolate. // Evet, teyzem Hamburg\'da yaşıyordu. Neredeyse otuz yıl onu çok az gördük. Bize kahve ve çikolatalı paketler gönderirdi. // Da, moja tetka je živjela u Hamburgu. Skoro trideset godina smo je jedva viđali. Slala nam je pakete s kafom i čokoladom.'],
      ['Lena', 'Und wie hast du den Mauerfall erlebt?', 'And how did you experience the fall of the Wall? // Peki duvarın yıkılışını nasıl yaşadın? // A kako si doživjela pad zida?'],
      ['Oma Becker', 'Das war der schönste Abend meines Lebens. Wir fuhren mit dem Trabi nach Berlin und weinten vor Glück.', 'That was the most beautiful evening of my life. We drove to Berlin in our Trabi and cried with happiness. // Hayatımın en güzel akşamıydı. Trabi\'yle Berlin\'e gittik ve mutluluktan ağladık. // To je bila najljepša večer mog života. Vozili smo se Trabantom u Berlin i plakali od sreće.'],
      ['Lena', 'Danke, Oma. Das ist ja richtige Geschichte – du bist eine echte Zeitzeugin!', 'Thanks, Grandma. That\'s real history – you\'re a real contemporary witness! // Teşekkürler nine. Bu gerçek tarih – sen gerçek bir tanıksın! // Hvala, nano. To je prava historija – ti si pravi svjedok vremena!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Wo ist Oma Becker aufgewachsen?', ['in Leipzig', 'in Hamburg', 'in Berlin'], 0),
      C('dialogue_comprehension', 'Was schickte die Tante?', ['Pakete mit Kaffee und Schokolade', 'Briefe mit Geld', 'Fotos aus Hamburg'], 0),
      C('speaker_intention', 'Warum sagt Lena „Du bist eine echte Zeitzeugin!"?', ['Sie bewundert Omas Erfahrungen.', 'Sie kritisiert Oma.', 'Sie will das Gespräch beenden.'], 0),
      R('guided_conversation', 'Interview an older person about their childhood. Choose good questions. // Yaşlı birine çocukluğu hakkında röportaj yapın. İyi sorular seçin. // Intervjuišite stariju osobu o djetinjstvu. Izaberite dobra pitanja.', [
        LT(['Wo sind Sie aufgewachsen?', 'Wo wachsen Sie auf?', 'Wo sind Sie aufwachsen?'], 0),
        ['Herr Kaya', 'In einem Dorf an der Schwarzmeerküste.', 'In a village on the Black Sea coast. // Karadeniz kıyısında bir köyde. // U selu na obali Crnog mora.'],
        LT(['Wie war die Schule damals?', 'Wie ist die Schule damals?', 'Wann war die Schule?'], 0),
        ['Herr Kaya', 'Streng! Wir gingen jeden Tag fünf Kilometer zu Fuß.', 'Strict! We walked five kilometres every day. // Sıkı! Her gün beş kilometre yürürdük. // Stroga! Svaki dan smo pješačili pet kilometara.'],
        LT(['Erinnern Sie sich an Ihren ersten Arbeitstag?', 'Erinnern Sie an Ihren ersten Arbeitstag?', 'Erinnern Sie sich auf Ihren ersten Arbeitstag?'], 0),
      ]),
    ],
  },
  8: {
    i: 'Key dates of German history through personal stories. // Kişisel hikâyelerle Alman tarihinin önemli tarihleri. // Ključni datumi njemačke historije kroz lične priče.',
    v: [
      n('Wiedervereinigung', 'f', '(kein Plural)', 'reunification // yeniden birleşme // ponovno ujedinjenje'),
      n('Gastarbeiter', 'm', 'die Gastarbeiter', 'guest worker // misafir işçi // gastarbajter', { n: 'Historical term (1955–1973 recruitment agreements); today people often say Arbeitsmigranten. // Tarihî terim (1955–1973 işçi alım anlaşmaları). // Historijski termin (ugovori 1955–1973).' }),
      n('Anwerbeabkommen', 'n', 'die Anwerbeabkommen', 'recruitment agreement // işçi alım anlaşması // sporazum o zapošljavanju'),
      n('Flucht', 'f', 'die Fluchten', 'flight|escape (as a refugee) // kaçış|iltica // bijeg|izbjeglištvo'),
    ],
    r: 'mauer zeitzeuge gastarbeiter auswandern',
    rd: rd('Geschichte in Lebensgeschichten', 'culture', `
1949: Nach dem Zweiten Weltkrieg entstanden zwei deutsche Staaten, die Bundesrepublik im Westen und die DDR im Osten.

1955–1968: Die westdeutsche Wirtschaft wuchs schnell und brauchte Arbeitskräfte. Deutschland schloss Anwerbeabkommen mit Italien, Spanien, Griechenland, der Türkei (1961) und Jugoslawien (1968). Die „Gastarbeiter" sollten nur ein paar Jahre bleiben – viele blieben für immer.

1961: Die DDR baute die Berliner Mauer. Familien wurden über Nacht getrennt.

1989/1990: Am 9. November 1989 fiel die Mauer. Am 3. Oktober 1990 wurde Deutschland wiedervereinigt – dieser Tag ist heute Nationalfeiertag.

1992–1995: Während des Krieges in Bosnien und Herzegowina flohen etwa 350.000 Menschen nach Deutschland. Viele gingen später zurück, andere bauten sich hier ein neues Leben auf.

Heute hat mehr als jeder vierte Mensch in Deutschland eine Migrationsgeschichte. Die großen Daten der Geschichte sind deshalb oft auch Daten in den Familien.`,
      [['entstehen', 'to come into being // ortaya çıkmak // nastati'], ['trennen', 'to separate // ayırmak // razdvojiti'], ['fliehen (floh)', 'to flee // kaçmak // pobjeći'], ['der Nationalfeiertag', 'national holiday // ulusal bayram // državni praznik']],
      [
        TF('Das Anwerbeabkommen mit der Türkei wurde 1961 geschlossen.', true),
        q('specific_information', 'Was feiert man am 3. Oktober?', ['die Deutsche Einheit', 'den Mauerbau', 'das Ende des Zweiten Weltkriegs'], 0),
        TF('Alle Menschen aus Bosnien blieben in Deutschland.', false),
        q('main_idea', 'Was ist die Hauptaussage des letzten Absatzes?', ['Geschichte ist oft auch Familiengeschichte.', 'Deutschland hat zu viele Feiertage.', 'Migration ist ein neues Thema.'], 0),
      ]),
    c: 'The 9th of November is a complex date in Germany: 1918 (end of the monarchy), 1938 (November pogroms against Jews) and 1989 (fall of the Wall). That is why German Unity Day is celebrated on 3 October. Austria\'s national day is 26 October, Switzerland\'s is 1 August. // 9 Kasım Almanya\'da karmaşık bir tarihtir: 1918 (monarşinin sonu), 1938 (Yahudilere karşı Kasım pogromları) ve 1989 (Duvar\'ın yıkılışı). Bu yüzden Alman Birliği Günü 3 Ekim\'de kutlanır. Avusturya\'nın ulusal bayramı 26 Ekim, İsviçre\'ninki 1 Ağustos\'tur. // 9. novembar je u Njemačkoj složen datum: 1918. (kraj monarhije), 1938. (novembarski pogromi nad Jevrejima) i 1989. (pad zida). Zato se Dan njemačkog jedinstva slavi 3. oktobra. Austrijski državni praznik je 26. oktobra, švicarski 1. augusta.',
    x: [
      M('match_headings', [['1949', 'Zwei deutsche Staaten'], ['1961', 'Der Bau der Mauer'], ['1990', 'Die Wiedervereinigung'], ['1992–1995', 'Flucht aus Bosnien']]),
      W('open_question', 'Which historical event influenced your family\'s life? Write 4–6 sentences in the Präteritum. // Hangi tarihî olay ailenizin hayatını etkiledi? Präteritum ile 4–6 cümle yazın. // Koji historijski događaj je uticao na život vaše porodice? Napišite 4–6 rečenica u Präteritumu.', 40, 80, ['grammar', 'vocabulary', 'task'],
        'Mein Großvater kam 1969 als Gastarbeiter aus Jugoslawien nach Stuttgart. Er arbeitete bei einer Autofirma. Er wollte nur zwei Jahre bleiben, aber dann holte er seine Frau nach. Meine Mutter wurde in Stuttgart geboren.', []),
    ],
  },
  9: {
    i: 'Writing a short biography: structure, dates and the Präteritum. // Kısa biyografi yazmak: yapı, tarihler ve Präteritum. // Pisanje kratke biografije: struktura, datumi i Präteritum.',
    r: 'geboren-werden aufwachsen studium ausbildung heiraten sterben erfolg entscheidung',
    s: [
      s('Sie wurde am 3. Mai 1970 in Graz geboren.', 'She was born on 3 May 1970 in Graz. // 3 Mayıs 1970\'te Graz\'da doğdu. // Rođena je 3. maja 1970. u Grazu.', 'wurde'),
      s('Nach dem Abitur studierte er Medizin in Heidelberg.', 'After his A-levels he studied medicine in Heidelberg. // Liseden sonra Heidelberg\'de tıp okudu. // Poslije mature studirao je medicinu u Heidelbergu.', 'studierte'),
      s('1999 gründete sie ihre eigene Firma.', 'In 1999 she founded her own company. // 1999\'da kendi şirketini kurdu. // 1999. osnovala je vlastitu firmu.', 'gründete'),
      s('Bis zu seinem Tod lebte er in Zürich.', 'He lived in Zurich until his death. // Ölümüne kadar Zürih\'te yaşadı. // Do smrti je živio u Zürichu.', 'lebte'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Teile einer Kurzbiografie.', 'Geburt und Herkunft || Kindheit und Schule || Ausbildung oder Studium || Beruf und Familie || Wichtige Erfolge || Heute'),
      W('story', 'Write a short biography (100–130 words) of a person you admire (famous or from your family) in the Präteritum. Include dates, places and one turning point. // Hayran olduğunuz birinin (ünlü ya da ailenizden) kısa biyografisini Präteritum ile yazın (100–130 sözcük). Tarihler, yerler ve bir dönüm noktası ekleyin. // Napišite kratku biografiju (100–130 riječi) osobe kojoj se divite (poznate ili iz porodice) u Präteritumu. Uključite datume, mjesta i jednu prekretnicu.', 100, 130, ['grammar', 'structure', 'coherence', 'task'],
        'Meine Großmutter Ayşe wurde 1952 in einem Dorf bei Konya geboren. Sie wuchs mit sieben Geschwistern auf und ging nur fünf Jahre zur Schule. Mit 17 heiratete sie meinen Großvater. 1972 kam er als Arbeiter nach Duisburg, zwei Jahre später folgte sie ihm mit zwei kleinen Kindern. Das war der Wendepunkt in ihrem Leben. Sie sprach kein Deutsch und kannte niemanden. Trotzdem gab sie nicht auf: Sie besuchte abends einen Sprachkurs und fand eine Stelle in einer Bäckerei. Später eröffnete sie mit meinem Großvater einen kleinen Laden, den sie zwanzig Jahre führten. Heute lebt sie im Sommer in der Türkei und im Winter bei uns. Für mich ist sie die mutigste Frau der Welt.',
        ['dates and places // tarihler ve yerler // datumi i mjesta', 'Präteritum throughout // baştan sona Präteritum // Präteritum u cijelom tekstu', 'one turning point // bir dönüm noktası // jedna prekretnica', 'connectors: dann, danach, später, schließlich // bağlayıcılar // vezne riječi']),
      W('text_correction', 'Correct the 4 mistakes in this biography. // Bu biyografideki 4 hatayı düzeltin. // Ispravite 4 greške u ovoj biografiji.', 20, 60, ['grammar', 'spelling'],
        'Max Becker wurde 1980 in Bremen geboren. Er ging dort zur Schule und studierte dann in Kiel. 2005 fand er eine Stelle in Wien. Dort lernte er seine Frau kennen. Sie heirateten 2008.',
        [], { source: 'Max Becker wurde 1980 in Bremen geboren. Er gehte dort zur Schule und studierte dann in Kiel. 2005 findete er eine Stelle in Wien. Dort lernt er seine Frau kennen. Sie heiraten 2008.' }),
    ],
  },
  10: {
    i: 'Review: life stages, turning points and the Präteritum. // Tekrar: hayat evreleri, dönüm noktaları ve Präteritum. // Ponavljanje: životne faze, prekretnice i Präteritum.',
    r: 'kindheit jugend rente aufwachsen auswandern wendepunkt entscheidung bereuen damals',
    x: [
      Z('verb_conjugation', 'Mein Vater ___ (kommen) 1991 nach Deutschland. Er ___ (finden) Arbeit auf dem Bau und ___ (sparen) jeden Monat Geld. Er ___ (denken) oft an seine Heimat.', ['kam', 'fand', 'sparte', 'dachte']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Wir zogen im Sommer um.', 'Wir ziehten im Sommer um.', 'Wir umzogen im Sommer.'], 0),
      M('word_matching', [['Kindheit', 'childhood // çocukluk // djetinjstvo'], ['Wendepunkt', 'turning point // dönüm noktası // prekretnica'], ['Rente', 'pension // emeklilik // penzija'], ['Neuanfang', 'fresh start // yeni başlangıç // novi početak']]),
      I('sentence_transformation', 'Präteritum: Sie verlässt ihr Dorf und geht nach Wien.', ['Sie verließ ihr Dorf und ging nach Wien.']),
      Z('fill_blank', 'Als Kind ___ (wissen) ich nicht, was ich werden wollte. Ich ___ (sein) Krankenschwester, dann ___ (werden) ich Ärztin.', [['wusste', ['wusste', 'wisste', 'weißte']], ['war', ['war', 'bin', 'wurde']], ['wurde', ['wurde', 'würde', 'wird']]]),
      P('presentation', { q: 'Erzählen Sie in einer Minute das Leben einer Person aus Ihrer Familie (Präteritum).', model: 'Ich möchte von meinem Großvater erzählen. Er wurde 1945 in einem kleinen Dorf geboren. Als Kind arbeitete er viel auf dem Feld. Mit zwanzig ging er in die Stadt und wurde Busfahrer. Er heiratete meine Großmutter und bekam vier Kinder. Er war immer fröhlich und erzählte gern Geschichten.' }),
    ],
  },
};
