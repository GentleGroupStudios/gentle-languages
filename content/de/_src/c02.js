const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Remembering and forgetting: verbs and phrases for memories. // Hatırlamak ve unutmak: anılarla ilgili fiiller ve ifadeler. // Sjećanje i zaboravljanje: glagoli i izrazi za uspomene.',
    v: [
      n('Erinnerung', 'f', 'die Erinnerungen', 'memory (of sth)|souvenir // anı|hatıra // uspomena|sjećanje', { ex: ['Ich habe schöne Erinnerungen an meine Schulzeit.', 'I have nice memories of my school days. // Okul yıllarıma dair güzel anılarım var. // Imam lijepe uspomene na školske dane.'] }),
      n('Gedächtnis', 'n', 'die Gedächtnisse', 'memory (ability) // hafıza|bellek // pamćenje', { n: 'ein gutes Gedächtnis haben = to have a good memory. Erinnerung = a particular memory. // ein gutes Gedächtnis haben = hafızası iyi olmak. Erinnerung = belirli bir anı. // ein gutes Gedächtnis haben = imati dobro pamćenje. Erinnerung = određena uspomena.' }),
      vb('vergessen', 'vergisst|vergaß|hat vergessen', 'to forget // unutmak // zaboraviti', { f: { '2sg': 'vergisst' } }),
      vb('sich erinnern an', 'erinnert sich an|erinnerte sich an|hat sich erinnert an', 'to remember // hatırlamak // sjećati se', { id: 'sich-erinnern-an' }),
      vb('jemanden erinnern an', 'erinnert an|erinnerte an|hat erinnert an', 'to remind sb of // birine bir şeyi hatırlatmak // podsjetiti nekoga na', { id: 'erinnern-an-remind', ex: ['Der Geruch erinnert mich an meine Oma.', 'The smell reminds me of my grandma. // Bu koku bana ninemi hatırlatıyor. // Taj miris me podsjeća na nanu.'] }),
      vb('sich verlieben', 'verliebt sich|verliebte sich|hat sich verliebt', 'to fall in love // âşık olmak // zaljubiti se', { n: 'sich verlieben in + A. // sich verlieben in + A (-e âşık olmak). // sich verlieben in + A (zaljubiti se u).' }),
      w('unvergesslich', 'adjective', 'unforgettable // unutulmaz // nezaboravan'),
      w('als Kind', 'phrase', 'as a child // çocukken // kao dijete'),
      w('früher', 'adverb', 'in the past|formerly // eskiden // prije|ranije'),
      n('Heimweh', 'n', '(kein Plural)', 'homesickness // memleket özlemi|sıla hasreti // čežnja za domom', { n: 'Heimweh haben. Opposite: Fernweh (longing to travel). // Heimweh haben. Zıttı: Fernweh (uzaklara özlem). // Heimweh haben. Suprotno: Fernweh (čežnja za dalekim).' }),
      w('vermissen', 'verb', 'to miss (sb/sth) // özlemek // nedostajati|čeznuti za', { f: { '3sg': 'vermisst', praeteritum: 'vermisste', perfect: 'hat vermisst' }, n: 'Ich vermisse dich = I miss you (the person missing is the object!). // Ich vermisse dich = Seni özlüyorum. // Ich vermisse dich = Nedostaješ mi (obrnuta konstrukcija!).' }),
    ],
    s: [
      s('Ich erinnere mich gut an meinen ersten Schultag.', 'I remember my first day at school well. // Okuldaki ilk günümü iyi hatırlıyorum. // Dobro se sjećam svog prvog dana u školi.', 'erinnere mich'),
      s('Dieses Lied erinnert mich an den Sommer in Dubrovnik.', 'This song reminds me of the summer in Dubrovnik. // Bu şarkı bana Dubrovnik\'teki yazı hatırlatıyor. // Ova pjesma me podsjeća na ljeto u Dubrovniku.', 'erinnert mich'),
      s('Ich habe seinen Namen leider vergessen.', 'Unfortunately I\'ve forgotten his name. // Maalesef adını unuttum. // Nažalost, zaboravio sam njegovo ime.', 'vergessen'),
      s('In den ersten Monaten hatte ich oft Heimweh.', 'In the first months I was often homesick. // İlk aylarda sık sık memleketimi özlüyordum. // Prvih mjeseci sam često čeznuo za domom.', 'Heimweh'),
      s('Früher gab es hier einen kleinen Markt.', 'There used to be a small market here. // Eskiden burada küçük bir pazar vardı. // Ranije je ovdje bila mala pijaca.', 'Früher'),
    ],
    x: [
      C('vocabulary_in_context', 'Meine Oma weiß noch alle Telefonnummern. Sie hat ein sehr gutes ___.', ['Gedächtnis', 'Erinnerung', 'Heimweh'], 0),
      Z('fill_blank', 'Erinnerst du dich ___ unseren Lehrer? – Ja! Du ___ mich an ihn, du redest genauso viel!', [['an', ['an', 'auf', 'über']], ['erinnerst', ['erinnerst', 'vergisst', 'vermisst']]]),
      M('word_matching', [['vergessen', 'to forget // unutmak // zaboraviti'], ['vermissen', 'to miss // özlemek // nedostajati'], ['sich verlieben', 'to fall in love // âşık olmak // zaljubiti se'], ['unvergesslich', 'unforgettable // unutulmaz // nezaboravan']]),
      I('translate_sentence', 'Translate: I miss my family. // Çevirin: Ailemi özlüyorum. // Prevedite: Nedostaje mi porodica.', ['Ich vermisse meine Familie.']),
    ],
  },
  2: {
    i: 'als or wenn? One event in the past → als; repeated or present/future → wenn. // als mı wenn mi? Geçmişte tek olay → als; tekrar ya da şimdi/gelecek → wenn. // als ili wenn? Jedan događaj u prošlosti → als; ponavljanje ili sadašnjost/budućnost → wenn.',
    g: ['de-g-als-wenn', 'als = one event or one period in the past (Als ich zehn war, …). wenn = repeated events in the past (Immer wenn …), and anything in the present or future. Both send the verb to the end. If the clause comes first, the main clause starts with the verb: Als ich ankam, regnete es. // als = geçmişte tek olay ya da dönem (Als ich zehn war, …). wenn = geçmişte tekrarlanan olaylar (Immer wenn …) ve şimdi/gelecek. İkisi de fiili sona gönderir. Yan cümle önce gelirse ana cümle fiille başlar: Als ich ankam, regnete es. // als = jedan događaj ili period u prošlosti (Als ich zehn war, …). wenn = ponavljanje u prošlosti (Immer wenn …) i sve u sadašnjosti ili budućnosti. Oba šalju glagol na kraj. Ako je ta rečenica prva, glavna počinje glagolom: Als ich ankam, regnete es.',
      [['Immer wenn wir in Izmir waren, gingen wir ans Meer.', 'Whenever we were in Izmir, we went to the sea. // İzmir\'e her gittiğimizde denize giderdik. // Kad god smo bili u Izmiru, išli smo na more.']]],
    r: 'als-when wenn als-kind',
    s: [
      s('Als ich sechs war, kam ich in die Schule.', 'When I was six, I started school. // Altı yaşındayken okula başladım. // Kad sam imao šest godina, krenuo sam u školu.', 'Als'),
      s('Wenn es im Winter schneite, fuhren wir Schlitten.', 'When(ever) it snowed in winter, we went sledging. // Kışın kar yağdığında kızakla kayardık. // Kad je zimi padao snijeg, sankali smo se.', 'Wenn'),
      s('Als wir in Berlin ankamen, war es schon dunkel.', 'When we arrived in Berlin, it was already dark. // Berlin\'e vardığımızda hava kararmıştı bile. // Kad smo stigli u Berlin, već je bio mrak.', 'Als'),
      s('Wenn du nächste Woche kommst, zeige ich dir meine alten Fotos.', 'When you come next week, I\'ll show you my old photos. // Gelecek hafta geldiğinde sana eski fotoğraflarımı göstereceğim. // Kad dođeš sljedeće sedmice, pokazat ću ti svoje stare fotografije.', 'Wenn'),
    ],
    x: [
      Z('fill_blank', '___ ich das erste Mal Schnee sah, war ich fünf Jahre alt.', [['Als', ['Als', 'Wenn', 'Wann']]]),
      Z('fill_blank', '___ meine Großeltern zu Besuch kamen, brachten sie immer Süßigkeiten mit.', [['Wenn', ['Als', 'Wenn', 'Wann']]], null, { hint: 'immer → repeated // immer → tekrar // immer → ponavljanje' }),
      K('word_categorization', [['als', ['Als ich geboren wurde, …', 'Als wir 2010 umzogen, …']], ['wenn', ['Jedes Mal, wenn ich ihn sah, …', 'Wenn ich groß bin, …']]]),
      I('sentence_transformation', 'Verbinden Sie: Ich war 16. Ich verliebte mich zum ersten Mal. (als)', ['Als ich 16 war, verliebte ich mich zum ersten Mal.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Als ich klein war, wohnten wir in Tuzla.', 'Wenn ich klein war, wohnten wir in Tuzla.', 'Als ich klein war, wir wohnten in Tuzla.'], 0),
    ],
  },
  3: {
    i: 'A childhood memory about a special teacher. // Özel bir öğretmenle ilgili çocukluk anısı. // Uspomena iz djetinjstva na posebnu učiteljicu.',
    v: [n('Lehrerin', 'f', 'die Lehrerinnen', 'teacher (female) // kadın öğretmen // učiteljica|nastavnica')],
    r: 'erinnerung als-kind vergessen unvergesslich',
    rd: rd('Meine erste Lehrerin', 'story', `
Wenn ich an meine Grundschule in Zenica denke, sehe ich sofort Frau Begić vor mir: eine kleine Frau mit grauen Haaren und einer riesigen Tasche. Als ich in die erste Klasse kam, hatte ich große Angst. Ich war schüchtern und sprach kaum. Frau Begić merkte das sofort.

Am ersten Tag gab sie mir eine Aufgabe: Ich sollte jeden Morgen die Blumen am Fenster gießen. Das klingt nicht besonders wichtig, aber für mich war es eine Ehre. Immer wenn ich die Gießkanne holte, fühlte ich mich ein bisschen größer.

Frau Begić war streng, aber gerecht. Wenn jemand seine Hausaufgaben vergessen hatte, schimpfte sie nicht. Sie fragte nur: „Und was machst du morgen anders?" Wenn wir gute Noten hatten, erzählte sie uns am Freitag eine Geschichte aus ihrer eigenen Kindheit.

Als ich zehn war, zog meine Familie nach Deutschland. Am letzten Schultag schenkte mir Frau Begić ein kleines Heft. Auf der ersten Seite stand: „Für deine neuen Wörter." Ich schrieb in dieses Heft meine ersten deutschen Vokabeln.

Heute bin ich selbst Lehrerin in Stuttgart. Und in meinem Klassenzimmer gibt es Blumen am Fenster – und jedes Jahr ein Kind, das sie gießen darf.`,
      [['schüchtern', 'shy // utangaç // stidljiv'], ['gießen', 'to water // sulamak // zalijevati'], ['die Ehre', 'honour // onur, şeref // čast'], ['gerecht', 'fair, just // adil // pravedan'], ['schimpfen', 'to scold // azarlamak // grditi']],
      [
        q('main_idea', 'Was ist das Thema des Textes?', ['eine Lehrerin, die das Leben der Autorin geprägt hat', 'die Probleme an Schulen in Bosnien', 'wie man Blumen richtig gießt'], 0),
        TF('Die Autorin war als Kind sehr mutig und gesprächig.', false),
        q('specific_information', 'Was machte Frau Begić, wenn jemand die Hausaufgaben vergessen hatte?', ['Sie fragte, was das Kind morgen anders macht.', 'Sie schimpfte laut.', 'Sie rief die Eltern an.'], 0),
        TF('Die Autorin benutzte das Heft für deutsche Wörter.', true),
        q('contextual_vocabulary', '„streng, aber gerecht" bedeutet:', ['Sie hatte klare Regeln, behandelte aber alle fair.', 'Sie war unfreundlich und unfair.', 'Sie hatte keine Regeln.'], 0),
      ]),
    x: [
      C('missing_paragraph', 'Which sentence fits best at the end of paragraph 2? // 2. paragrafın sonuna en iyi hangi cümle uyar? // Koja rečenica najbolje pristaje na kraj 2. pasusa?', ['Nach ein paar Wochen sprach ich auch mit den anderen Kindern.', 'Frau Begić hatte drei Kinder.', 'Die Schule hatte einen großen Sportplatz.'], 0),
      Z('fill_blank', '___ jemand seine Hausaufgaben vergessen hatte, schimpfte sie nicht. ___ ich zehn war, zogen wir um.', [['Wenn', ['Wenn', 'Als']], ['Als', ['Wenn', 'Als']]]),
    ],
  },
  4: {
    i: 'Emre and Amra share childhood memories over coffee. // Emre ve Amra kahve içerken çocukluk anılarını paylaşıyor. // Emre i Amra uz kafu dijele uspomene iz djetinjstva.',
    r: 'erinnerung sich-erinnern-an als-kind frueher vermissen heimweh',
    d: dl('Kindheitserinnerungen // Çocukluk anıları // Uspomene iz djetinjstva', 'In a café in Munich. // Münih\'te bir kafede. // U kafiću u Münchenu.', [
      ['Amra', 'Dieser Kuchen schmeckt genau wie die Tufahije von meiner Oma!', 'This cake tastes exactly like my grandma\'s tufahije! // Bu pasta tam büyükannemin tufahijesi gibi! // Ovaj kolač ima isti ukus kao nanine tufahije!'],
      ['Emre', 'Tufahije? Was ist das?', 'Tufahije? What\'s that? // Tufahije mi? O ne? // Tufahije? Šta je to?'],
      ['Amra', 'Gefüllte Äpfel mit Walnüssen. Immer wenn wir sonntags bei ihr waren, gab es die. Als Kind habe ich drei auf einmal gegessen.', 'Stuffed apples with walnuts. Whenever we were at hers on Sundays, she made them. As a child I ate three at once. // Cevizli dolma elma. Pazarları her onlara gittiğimizde bu olurdu. Çocukken bir seferde üç tane yerdim. // Punjene jabuke s orasima. Kad god smo nedjeljom bili kod nje, bilo ih je. Kao dijete pojela sam tri odjednom.'],
      ['Emre', 'Bei uns war das der Sütlaç von meiner Mutter. Wenn ich krank war, kochte sie ihn extra für mich.', 'For us it was my mother\'s sütlaç. When I was ill, she cooked it especially for me. // Bizde annemin sütlacıydı. Hasta olduğumda özellikle benim için yapardı. // Kod nas je to bio majčin sutlijaš. Kad sam bio bolestan, kuhala ga je posebno za mene.'],
      ['Amra', 'Vermisst du das manchmal?', 'Do you miss that sometimes? // Bazen özlüyor musun? // Nedostaje li ti to ponekad?'],
      ['Emre', 'Klar. Als ich nach Köln kam, hatte ich im ersten Winter richtig Heimweh. Ich rief meine Mutter an und fragte nach dem Rezept.', 'Sure. When I came to Cologne, I was really homesick in the first winter. I called my mother and asked for the recipe. // Tabii. Köln\'e geldiğimde ilk kış gerçekten çok özledim. Annemi aradım ve tarifi sordum. // Naravno. Kad sam došao u Köln, prve zime sam baš čeznuo za domom. Nazvao sam majku i pitao za recept.'],
      ['Amra', 'Und? Hat es geklappt?', 'And? Did it work? // Ee? Oldu mu? // I? Je li uspjelo?'],
      ['Emre', 'Nein, er war total angebrannt! Aber die Küche roch danach wie zu Hause.', 'No, it was completely burnt! But afterwards the kitchen smelled like home. // Hayır, tamamen yandı! Ama sonra mutfak ev gibi kokuyordu. // Ne, potpuno je zagorio! Ali poslije je kuhinja mirisala kao kod kuće.'],
      ['Amra', 'Das erinnert mich an meinen ersten Versuch mit Burek. Komm, das erzähle ich dir beim nächsten Kaffee.', 'That reminds me of my first try at burek. Come on, I\'ll tell you over the next coffee. // Bu bana ilk börek denememi hatırlatıyor. Hadi, onu bir sonraki kahvede anlatırım. // To me podsjeća na moj prvi pokušaj s burekom. Hajde, to ću ti ispričati uz sljedeću kafu.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Wann gab es bei Amras Oma Tufahije?', ['immer sonntags', 'nur an Geburtstagen', 'wenn Amra krank war'], 0),
      C('dialogue_comprehension', 'Was passierte mit Emres Sütlaç?', ['Er brannte an.', 'Er schmeckte wie bei der Mutter.', 'Er war zu süß.'], 0),
      C('speaker_intention', 'Warum sagt Amra am Ende „Das erzähle ich dir beim nächsten Kaffee"?', ['Sie möchte sich wieder treffen.', 'Sie hat keine Lust zu reden.', 'Sie ist beleidigt.'], 0),
      R('guided_conversation', 'A friend asks about your childhood. Choose the right answers. // Bir arkadaşınız çocukluğunuzu soruyor. Doğru cevapları seçin. // Prijatelj pita o vašem djetinjstvu. Izaberite tačne odgovore.', [
        ['Tom', 'Was war dein Lieblingsessen, als du klein warst?', 'What was your favourite food when you were little? // Küçükken en sevdiğin yemek neydi? // Šta ti je bilo omiljeno jelo kad si bio mali?'],
        LT(['Pita mit Spinat. Wenn meine Mutter sie backte, war ich glücklich.', 'Pita mit Spinat. Als meine Mutter sie immer backte, war ich glücklich.', 'Pita mit Spinat. Wann meine Mutter sie backte, war ich glücklich.'], 0, 'Du'),
        ['Tom', 'Und vermisst du das?', 'And do you miss it? // Özlüyor musun? // Nedostaje li ti?'],
        LT(['Ja, sehr. Es erinnert mich an zu Hause.', 'Ja, sehr. Ich erinnere es an zu Hause.', 'Ja, sehr. Es vergisst mich an zu Hause.'], 0, 'Du'),
      ]),
    ],
  },
  5: {
    i: 'Tell a vivid story about your best holiday. // En güzel tatilinizle ilgili canlı bir hikâye anlatın. // Ispričajte živu priču o svom najljepšem odmoru.',
    v: [
      w('zuerst', 'adverb', 'first|at first // önce|ilk olarak // prvo|najprije'),
      w('plötzlich', 'adverb', 'suddenly // aniden|birden // iznenada|odjednom'),
      w('zum Glück', 'phrase', 'luckily|fortunately // neyse ki|şans eseri // srećom'),
      w('am Ende', 'phrase', 'in the end // sonunda // na kraju'),
      n('Abenteuer', 'n', 'die Abenteuer', 'adventure // macera // avantura'),
    ],
    r: 'unvergesslich erinnerung als-when',
    s: [
      s('Zuerst wollten wir nur einen Tag bleiben.', 'At first we only wanted to stay one day. // Önce sadece bir gün kalmak istiyorduk. // Prvo smo htjeli ostati samo jedan dan.', 'Zuerst'),
      s('Plötzlich fing es an zu regnen.', 'Suddenly it started to rain. // Birden yağmur yağmaya başladı. // Odjednom je počela kiša.', 'Plötzlich'),
      s('Zum Glück fanden wir eine kleine Hütte.', 'Luckily we found a small hut. // Neyse ki küçük bir kulübe bulduk. // Srećom smo našli malu kolibu.', 'Zum Glück'),
      s('Am Ende war es der schönste Urlaub meines Lebens.', 'In the end it was the best holiday of my life. // Sonunda hayatımın en güzel tatili oldu. // Na kraju je to bio najljepši odmor mog života.', 'Am Ende'),
    ],
    x: [
      O('sentence_ordering', 'Bringen Sie die Geschichte in eine logische Reihenfolge.', 'Letzten Sommer fuhren wir in die Berge. || Zuerst war das Wetter wunderbar. || Plötzlich kam ein Gewitter. || Zum Glück fanden wir eine Hütte. || Am Ende lachten wir über unser Abenteuer.'),
      P('presentation', { q: 'Erzählen Sie von Ihrem schönsten Urlaub (1–2 Minuten): Wann? Wo? Mit wem? Was ist passiert? Warum war er so schön? Benutzen Sie zuerst, dann, plötzlich, zum Glück, am Ende.', model: 'Mein schönster Urlaub war vor fünf Jahren in Kappadokien. Ich fuhr mit meiner Schwester dorthin. Zuerst besichtigten wir die Höhlen. Dann machten wir eine Ballonfahrt. Plötzlich wurde es sehr windig, und wir hatten Angst. Zum Glück landeten wir sicher auf einem Feld. Am Ende tranken wir mit dem Bauern Tee. Das war ein unvergessliches Abenteuer!' }, { skill: 'speaking' }),
      P('answer_spoken_question', { q: 'Was war das größte Abenteuer in Ihrem Leben?', model: 'Das größte Abenteuer war meine erste Reise allein. Ich war achtzehn und fuhr mit dem Zug nach Wien.' }),
      C('appropriate_response', 'Your friend finished a story: "… und dann war der Pass weg!" What do you say? // Arkadaşınız hikâyesini bitirdi. Ne dersiniz? // Prijatelj je završio priču. Šta kažete?', ['Oh nein! Und was hast du dann gemacht?', 'Das ist mir egal.', 'Wann ist der Pass?'], 0),
    ],
  },
  6: {
    i: 'Plusquamperfekt: the past before the past (hatte/war + participle). // Plusquamperfekt: geçmişin geçmişi (hatte/war + ortaç). // Plusquamperfekt: prošlost prije prošlosti (hatte/war + particip).',
    g: ['de-g-plusquamperfekt', 'Use the Plusquamperfekt for an action that was already completed before another past action: Als ich ankam, war der Zug schon abgefahren. Form: hatte/war + past participle (same choice as in the Perfekt). Typical words: schon, vorher, noch nie, bereits. // Geçmişteki başka bir eylemden önce tamamlanmış eylem için Plusquamperfekt kullanılır: Als ich ankam, war der Zug schon abgefahren. Yapı: hatte/war + ortaç (Perfekt\'teki seçimle aynı). Tipik sözcükler: schon, vorher, noch nie, bereits. // Plusquamperfekt se koristi za radnju koja je bila završena prije druge prošle radnje: Als ich ankam, war der Zug schon abgefahren. Gradnja: hatte/war + particip (isti izbor kao u Perfektu). Tipične riječi: schon, vorher, noch nie, bereits.',
      [['Ich hatte vorher noch nie Schnee gesehen.', 'I had never seen snow before. // Daha önce hiç kar görmemiştim. // Nikad prije nisam bio vidio snijeg.']]],
    v: [w('vorher', 'adverb', 'before|beforehand // önceden|daha önce // prije|unaprijed'), w('bereits', 'adverb', 'already // zaten|çoktan // već')],
    s: [
      s('Als ich ins Kino kam, hatte der Film schon begonnen.', 'When I got to the cinema, the film had already started. // Sinemaya geldiğimde film çoktan başlamıştı. // Kad sam došao u kino, film je već bio počeo.', 'hatte'),
      s('Sie war vorher noch nie im Ausland gewesen.', 'She had never been abroad before. // Daha önce hiç yurt dışında bulunmamıştı. // Nikad prije nije bila u inostranstvu.', 'gewesen'),
      s('Wir hatten den Tisch bereits reserviert.', 'We had already reserved the table. // Masayı zaten ayırtmıştık. // Već smo bili rezervisali sto.', 'reserviert'),
      s('Er war gerade eingeschlafen, als das Telefon klingelte.', 'He had just fallen asleep when the phone rang. // Telefon çaldığında daha yeni uyumuştu. // Upravo je bio zaspao kad je zazvonio telefon.', 'eingeschlafen'),
    ],
    x: [
      Z('fill_blank', 'Als die Polizei kam, ___ der Dieb schon ___.', [['war', ['war', 'hatte']], 'geflohen']),
      Z('fill_blank', 'Ich ___ mein Portemonnaie zu Hause ___, deshalb konnte ich nicht bezahlen.', [['hatte', ['war', 'hatte']], 'vergessen']),
      I('sentence_transformation', 'Plusquamperfekt: Wir essen schon.', ['Wir hatten schon gegessen.']),
      I('sentence_transformation', 'Plusquamperfekt: Der Bus fährt ab.', ['Der Bus war abgefahren.']),
      C('tense_selection', 'Lena war müde, weil sie die ganze Nacht ___.', ['gelernt hatte', 'gelernt war', 'lernen hatte'], 0),
    ],
  },
  7: {
    i: 'nachdem and bevor: connecting past events in the right order. // nachdem ve bevor: geçmiş olayları doğru sırayla bağlamak. // nachdem i bevor: povezivanje prošlih događaja pravilnim redom.',
    g: ['de-g-plusquamperfekt', 'nachdem (after) introduces the EARLIER action: past main clause → Plusquamperfekt after nachdem. Nachdem wir gegessen hatten, gingen wir spazieren. bevor (before) introduces the LATER action and uses the same tense as the main clause: Bevor ich nach Deutschland kam, lernte ich ein Jahr Deutsch. Both send the verb to the end. // nachdem (-dıktan sonra) ÖNCEKİ eylemi verir: ana cümle geçmişteyse nachdem\'den sonra Plusquamperfekt. bevor (-meden önce) SONRAKİ eylemi verir, ana cümleyle aynı zamanı kullanır. İkisi de fiili sona gönderir. // nachdem (nakon što) uvodi RANIJU radnju: glavna u prošlosti → poslije nachdem Plusquamperfekt. bevor (prije nego što) uvodi KASNIJU radnju i koristi isto vrijeme kao glavna rečenica. Oba šalju glagol na kraj.',
      [['Nachdem sie das Abitur gemacht hatte, reiste sie ein Jahr durch Asien.', 'After she had finished school, she travelled through Asia for a year. // Liseyi bitirdikten sonra bir yıl Asya\'yı gezdi. // Nakon što je završila maturu, godinu dana je putovala po Aziji.']]],
    v: [w('nachdem', 'conjunction', 'after (conj.) // -dıktan sonra // nakon što'), w('bevor', 'conjunction', 'before (conj.) // -meden önce // prije nego što')],
    s: [
      s('Nachdem ich angekommen war, rief ich meine Eltern an.', 'After I had arrived, I called my parents. // Vardıktan sonra ailemi aradım. // Nakon što sam stigao, nazvao sam roditelje.', 'Nachdem'),
      s('Bevor wir losfuhren, packten wir das Auto.', 'Before we set off, we packed the car. // Yola çıkmadan önce arabayı yükledik. // Prije nego što smo krenuli, spakovali smo auto.', 'Bevor'),
      s('Nachdem er die Prüfung bestanden hatte, feierte er die ganze Nacht.', 'After he had passed the exam, he celebrated all night. // Sınavı geçtikten sonra bütün gece kutladı. // Nakon što je položio ispit, slavio je cijelu noć.', 'bestanden hatte'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit nachdem: Ich hatte gefrühstückt. Ich ging zur Arbeit.', ['Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.']),
      I('sentence_transformation', 'Verbinden Sie mit bevor: Ich ging ins Bett. Ich putzte mir die Zähne. → Bevor ich …', ['Bevor ich ins Bett ging, putzte ich mir die Zähne.']),
      Z('fill_blank', '___ sie den Brief gelesen hatte, weinte sie. ___ sie antwortete, dachte sie lange nach.', [['Nachdem', ['Nachdem', 'Bevor', 'Nach']], ['Bevor', ['Nachdem', 'Bevor', 'Vor']]]),
      O('word_ordering', 'After we had found a flat, we moved. // Daire bulduktan sonra taşındık. // Nakon što smo našli stan, preselili smo se.', 'Nachdem || wir || eine || Wohnung || gefunden || hatten || , || zogen || wir || um'),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Nach dem Essen gingen wir spazieren.', 'Nach wir gegessen hatten, gingen wir spazieren.', 'Nachdem dem Essen gingen wir spazieren.'], 0),
    ],
  },
  8: {
    i: 'A strange day: follow the order of events in a spoken story. // Garip bir gün: sözlü bir hikâyede olayların sırasını takip edin. // Čudan dan: pratite redoslijed događaja u ispričanoj priči.',
    r: 'ploetzlich zum-glueck am-ende nachdem bevor vorher',
    d: dl('Ein seltsamer Tag // Garip bir gün // Čudan dan', 'Tom tells Lena about his day. // Tom, Lena\'ya gününü anlatıyor. // Tom priča Leni o svom danu.', [
      ['Tom', 'Du glaubst nicht, was mir heute passiert ist! Ich hatte vergessen, den Wecker zu stellen, und bin erst um neun aufgewacht.', 'You won\'t believe what happened to me today! I had forgotten to set the alarm and didn\'t wake up until nine. // Bugün başıma geleni inanmayacaksın! Alarmı kurmayı unutmuştum ve ancak dokuzda uyandım. // Nećeš vjerovati šta mi se danas desilo! Zaboravio sam navijati budilnik i probudio sam se tek u devet.'],
      ['Lena', 'Oh nein, und dein Vorstellungsgespräch?', 'Oh no, and your job interview? // Eyvah, ya iş görüşmen? // O ne, a tvoj razgovor za posao?'],
      ['Tom', 'Genau! Ich rannte zur U-Bahn, aber die war gerade abgefahren. Also nahm ich ein Taxi.', 'Exactly! I ran to the underground, but it had just left. So I took a taxi. // Aynen! Metroya koştum ama tam kalkmıştı. Ben de taksiye bindim. // Tačno! Otrčao sam do metroa, ali je upravo bio otišao. Pa sam uzeo taksi.'],
      ['Tom', 'Als ich bezahlen wollte, merkte ich, dass ich mein Portemonnaie zu Hause gelassen hatte.', 'When I wanted to pay, I noticed that I had left my wallet at home. // Ödemek istediğimde cüzdanımı evde bıraktığımı fark ettim. // Kad sam htio platiti, primijetio sam da sam novčanik ostavio kod kuće.'],
      ['Lena', 'Das gibt\'s doch nicht! Was hast du gemacht?', 'No way! What did you do? // Olamaz! Ne yaptın? // Nemoguće! Šta si uradio?'],
      ['Tom', 'Zum Glück konnte ich mit dem Handy bezahlen. Ich kam zehn Minuten zu spät an. Aber die Chefin war auch noch nicht da – sie hatte im Stau gestanden!', 'Luckily I could pay with my phone. I arrived ten minutes late. But the boss wasn\'t there yet either – she had been stuck in traffic! // Neyse ki telefonla ödeyebildim. On dakika geç vardım. Ama patron da henüz gelmemişti – trafikte kalmıştı! // Srećom, mogao sam platiti mobitelom. Stigao sam deset minuta kasno. Ali ni šefica još nije bila tu – bila je zaglavila u gužvi!'],
      ['Lena', 'Und? Wie ist es gelaufen?', 'And? How did it go? // Ee? Nasıl geçti? // I? Kako je prošlo?'],
      ['Tom', 'Super. Nachdem wir beide über unseren Morgen gelacht hatten, war die Stimmung total entspannt. Nächste Woche fange ich an!', 'Great. After we had both laughed about our mornings, the atmosphere was totally relaxed. I start next week! // Harika. İkimiz de sabahımıza güldükten sonra hava tamamen rahatladı. Gelecek hafta başlıyorum! // Super. Nakon što smo se oboje nasmijali svojim jutrima, atmosfera je bila potpuno opuštena. Počinjem sljedeće sedmice!'],
    ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie Toms Tag.', 'Tom wachte zu spät auf. || Die U-Bahn war weg. || Er nahm ein Taxi. || Er bezahlte mit dem Handy. || Er lachte mit der Chefin. || Er bekam die Stelle.'),
      C('extended_listening', 'Warum war die Chefin auch zu spät?', ['Sie hatte im Stau gestanden.', 'Sie hatte verschlafen.', 'Sie hatte ihr Portemonnaie vergessen.'], 0),
      C('dialogue_comprehension', 'Wie endet die Geschichte?', ['Tom bekommt die Stelle.', 'Tom muss das Taxi nicht bezahlen.', 'Das Gespräch wird verschoben.'], 0),
      I('listen_type', 'Was hatte Tom zu Hause gelassen? (ein Wort mit Artikel)', ['sein Portemonnaie', 'das Portemonnaie', 'Portemonnaie'], { audio: 'Als ich bezahlen wollte, merkte ich, dass ich mein Portemonnaie zu Hause gelassen hatte.' }),
    ],
  },
  9: {
    i: 'Write a story from your life with a clear time sequence. // Hayatınızdan, zaman sırası net bir hikâye yazın. // Napišite priču iz svog života s jasnim vremenskim slijedom.',
    r: 'zuerst ploetzlich zum-glueck am-ende nachdem bevor als-when unvergesslich',
    x: [
      W('story', 'Write a story (120–150 words) about a day you will never forget. Use the Präteritum, at least one Plusquamperfekt, als/wenn, and nachdem or bevor. // Asla unutmayacağınız bir gün hakkında bir hikâye yazın (120–150 sözcük). Präteritum, en az bir Plusquamperfekt, als/wenn ve nachdem ya da bevor kullanın. // Napišite priču (120–150 riječi) o danu koji nikad nećete zaboraviti. Koristite Präteritum, barem jedan Plusquamperfekt, als/wenn i nachdem ili bevor.', 120, 150, ['grammar', 'structure', 'coherence', 'task'],
        'Den 14. August 2016 werde ich nie vergessen. An diesem Tag flog ich zum ersten Mal allein nach Deutschland. Bevor ich zum Flughafen fuhr, umarmte ich meine Mutter lange. Sie weinte, und ich auch. Als ich in Frankfurt ankam, war alles fremd. Ich hatte vorher drei Jahre Deutsch gelernt, aber ich verstand die Durchsagen kaum. Plötzlich merkte ich, dass mein Koffer nicht da war. Ich war verzweifelt. Zum Glück half mir eine ältere Frau. Sie sprach langsam mit mir und begleitete mich zum Schalter. Nachdem wir das Formular ausgefüllt hatten, lud sie mich zu einem Kaffee ein. Am Ende kam mein Koffer zwei Tage später an – und die Frau ist heute eine gute Freundin. Immer wenn ich in Frankfurt lande, denke ich an sie.',
        ['clear beginning, middle and end // net bir giriş, gelişme ve sonuç // jasan početak, sredina i kraj', 'Präteritum + Plusquamperfekt // Präteritum + Plusquamperfekt // Präteritum + Plusquamperfekt', 'als / wenn / nachdem / bevor used correctly // als / wenn / nachdem / bevor doğru kullanılmış // als / wenn / nachdem / bevor ispravno upotrijebljeni', 'time words: zuerst, dann, plötzlich, am Ende // zaman sözcükleri // vremenske riječi']),
      W('text_correction', 'Correct the 4 mistakes (als/wenn, Plusquamperfekt, word order). // 4 hatayı düzeltin (als/wenn, Plusquamperfekt, sözcük sırası). // Ispravite 4 greške (als/wenn, Plusquamperfekt, red riječi).', 20, 60, ['grammar'],
        'Als ich 2019 nach Wien kam, kannte ich niemanden. Nachdem ich eine Wohnung gefunden hatte, meldete ich mich an. Immer wenn ich Heimweh hatte, rief ich meine Schwester an. Bevor ich schlafen ging, las ich deutsche Bücher.', [],
        { source: 'Wenn ich 2019 nach Wien kam, kannte ich niemanden. Nachdem ich eine Wohnung gefunden habe, meldete ich mich an. Immer als ich Heimweh hatte, rief ich meine Schwester an. Bevor ich ging schlafen, las ich deutsche Bücher.' }),
    ],
  },
  10: {
    i: 'Review: memories, als/wenn, Plusquamperfekt, nachdem/bevor. // Tekrar: anılar, als/wenn, Plusquamperfekt, nachdem/bevor. // Ponavljanje: uspomene, als/wenn, Plusquamperfekt, nachdem/bevor.',
    r: 'erinnerung gedaechtnis vergessen vermissen heimweh nachdem bevor vorher bereits',
    x: [
      Z('multiple_blanks', '___ ich ein Kind war, wohnten wir in Sarajevo. ___ es im Winter schneite, gingen wir auf die Trebević. ___ wir nach Deutschland gezogen waren, vermisste ich die Berge sehr.', [['Als', ['Als', 'Wenn', 'Nachdem']], ['Wenn', ['Als', 'Wenn', 'Bevor']], ['Nachdem', ['Als', 'Nachdem', 'Bevor']]]),
      C('tense_selection', 'Als wir am Bahnhof ankamen, ___ der Zug schon weg.', ['war', 'ist', 'hatte'], 0),
      I('sentence_transformation', 'Plusquamperfekt: Ich vergesse den Schlüssel.', ['Ich hatte den Schlüssel vergessen.']),
      M('word_matching', [['das Gedächtnis', 'memory (ability) // hafıza // pamćenje'], ['die Erinnerung', 'a memory // anı // uspomena'], ['das Heimweh', 'homesickness // sıla hasreti // čežnja za domom'], ['vermissen', 'to miss // özlemek // nedostajati']]),
      I('grammar_correction', 'Korrigieren Sie: Nach ich gegessen hatte, ging ich schlafen.', ['Nachdem ich gegessen hatte, ging ich schlafen.']),
      P('answer_spoken_question', { q: 'Woran erinnern Sie sich gern aus Ihrer Kindheit?', model: 'Ich erinnere mich gern an die Sommer bei meinen Großeltern. Wenn wir dort waren, spielten wir den ganzen Tag draußen.' }),
    ],
  },
};
