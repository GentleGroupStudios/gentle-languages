const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Speech, address, audience: the vocabulary of public speaking. // Konuşma, hitap, dinleyiciler: topluluk önünde konuşmanın sözcükleri. // Govor, obraćanje, publika: vokabular javnog govora.",
    v: [
      n('Rede', 'f', 'die Reden', "speech // konuşma, nutuk // govor", { id: 'rede-oeffentlich' }),
      n('Ansprache', 'f', 'die Ansprachen', "address, short speech // hitap, kısa konuşma // obraćanje|kratki govor"),
      n('Rednerin', 'f', 'die Rednerinnen', "speaker (female) // konuşmacı (kadın) // govornica", { n: "masc.: der Redner // eril: der Redner // muški rod: der Redner" }),
      n('Redepult', 'n', 'die Redepulte', "lectern // kürsü // govornica (pult)"),
      n('Festrede', 'f', 'die Festreden', "ceremonial speech // tören konuşması // svečani govor"),
      n('Laudatio', 'f', 'die Laudationes', "laudatory speech (for an award) // övgü konuşması // laudacija|pohvalni govor"),
      n('Schlusswort', 'n', 'die Schlussworte', "closing words // kapanış sözü // završna riječ"),
      n('Appell', 'm', 'die Appelle', "appeal, call // çağrı // apel|poziv"),
      vb('würdigen', 'würdigt|würdigte|hat gewürdigt', "to honour, pay tribute to // takdir etmek, onurlandırmak // odati priznanje|uvažiti"),
      n('Ehrengast', 'm', 'die Ehrengäste', "guest of honour // onur konuğu // počasni gost"),
    ],
    r: 'publikum lampenfieber pointe',
    s: [
      s('In ihrer Laudatio würdigte die Rednerin das Lebenswerk der Preisträgerin.', "In her laudatory speech, the speaker paid tribute to the prizewinner's life's work. // Konuşmacı övgü konuşmasında ödül sahibinin yaşam boyu emeğini takdir etti. // U svojoj laudaciji govornica je odala priznanje životnom djelu dobitnice nagrade.", 'würdigte'),
      s('Die Rede endete mit einem Appell an die Jugend, sich einzumischen.', "The speech ended with an appeal to young people to get involved. // Konuşma gençlere işe karışmaları çağrısıyla sona erdi. // Govor je završio apelom mladima da se uključe.", 'Appell'),
    ],
    x: [
      M('definition_matching', [['die Laudatio', 'Rede zu Ehren einer Person, oft bei einer Preisverleihung'], ['das Redepult', 'Möbelstück, hinter dem man eine Rede hält'], ['der Appell', 'eindringliche Aufforderung'], ['das Schlusswort', 'letzte Sätze einer Rede oder Debatte'], ['der Ehrengast', 'besonders geehrter Gast']]),
      K('word_categorization', [['Anlässe', ['Festrede', 'Laudatio', 'Ansprache zum Jubiläum']], ['Teile einer Rede', ['Einstieg', 'Hauptteil', 'Schlusswort']]]),
      C('vocabulary_in_context', 'Der Bürgermeister hielt eine kurze ___ zur Eröffnung der Brücke.', ['Ansprache', 'Anspruch', 'Absprache'], 0),
    ],
  },
  2: {
    i: "Listening: analysing a (fictional) mayor's speech – which devices does she use? // Dinleme: (kurgusal) bir belediye başkanının konuşmasını çözümlemek. // Slušanje: analiza govora (izmišljene) gradonačelnice.",
    g: ['de-g-rhetorical-structures', "Listen for patterns: three parallel parts (tricolon), repeated openings (anaphora), contrasts with nicht … sondern (antithesis) and questions that need no answer. // Örüntülere kulak verin: üçleme, anafora, karşıtlık, retorik soru. // Slušajte obrasce: trikolon, anafora, antiteza, retoričko pitanje.",
      [['Wir haben gestritten, wir haben gerungen, wir haben uns geeinigt.', "We argued, we struggled, we reached agreement. // Tartıştık, uğraştık, anlaştık. // Svađali smo se, borili smo se, dogovorili smo se."]]],
    v: [vb('ringen', 'ringt|rang|hat gerungen', "to struggle, wrestle // uğraşmak, boğuşmak // boriti se|rvati se"), n('Wirkung', 'f', 'die Wirkungen', "effect // etki // učinak|djelovanje", { id: 'wirkung-rede' })],
    r: 'rede-oeffentlich appell',
    d: dl("Eine Rede analysieren // Bir konuşmayı çözümlemek // Analiza govora", "Mayor Hanna Rauch (fictional) opens a renovated public library. Afterwards two rhetoric students discuss the speech. // Belediye başkanı Hanna Rauch (kurgusal) yenilenen halk kütüphanesini açıyor. Ardından iki retorik öğrencisi konuşmayı tartışıyor. // Gradonačelnica Hanna Rauch (izmišljena) otvara obnovljenu javnu biblioteku. Nakon toga dvoje studenata retorike razgovara o govoru.", [
      ['Bürgermeisterin', 'Liebe Bürgerinnen und Bürger, vor drei Jahren stand hier ein Gebäude mit undichtem Dach, kalten Räumen und leeren Regalen. Heute steht hier ein Ort zum Lesen, zum Lernen, zum Leben.', "Dear citizens, three years ago there was a building here with a leaking roof, cold rooms and empty shelves. Today there is a place for reading, for learning, for living. // Sevgili hemşehrilerim, üç yıl önce burada çatısı akan, odaları soğuk, rafları boş bir bina vardı. Bugün burada okumak, öğrenmek, yaşamak için bir yer var. // Drage sugrađanke i sugrađani, prije tri godine ovdje je stajala zgrada s krovom koji prokišnjava, hladnim prostorijama i praznim policama. Danas ovdje stoji mjesto za čitanje, za učenje, za život."],
      ['Bürgermeisterin', 'Manche haben gefragt: Braucht man im digitalen Zeitalter noch Bibliotheken? Ich frage zurück: Wo sonst treffen sich die Schülerin, der Rentner und die Familie, die gerade erst angekommen ist? Nicht das Buch macht die Bibliothek aus, sondern die Menschen, die sich hier begegnen.', "Some have asked: do we still need libraries in the digital age? I ask in return: where else do the schoolgirl, the pensioner and the family who has just arrived meet? It is not the book that makes a library, but the people who meet here. // Bazıları sordu: Dijital çağda kütüphanelere hâlâ ihtiyaç var mı? Ben de soruyorum: Öğrenci kız, emekli ve daha yeni gelmiş aile başka nerede buluşur? Kütüphaneyi kitap değil, burada karşılaşan insanlar oluşturur. // Neki su pitali: trebaju li nam u digitalnom dobu još biblioteke? Ja pitam zauzvrat: gdje se drugdje susreću učenica, penzioner i porodica koja je tek stigla? Ne čini knjiga biblioteku, nego ljudi koji se ovdje susreću."],
      ['Lukas', 'Das war gut gebaut. Gleich am Anfang dieses „zum Lesen, zum Lernen, zum Leben“ – ein klassisches Trikolon, und dazu noch Alliteration.', "That was well constructed. Right at the beginning this 'for reading, for learning, for living' – a classic tricolon, plus alliteration. // Bu iyi kurgulanmıştı. Daha başta 'okumak, öğrenmek, yaşamak için' – klasik bir üçleme, üstelik aliterasyonlu. // To je bilo dobro sastavljeno. Odmah na početku ono 'za čitanje, za učenje, za život' – klasičan trikolon, a uz to i aliteracija."],
      ['Mira', 'Und die rhetorische Frage war geschickt: Sie greift die Kritik auf, statt sie zu ignorieren. Danach die Antithese – nicht das Buch, sondern die Menschen. Das bleibt hängen.', "And the rhetorical question was clever: she takes up the criticism instead of ignoring it. Then the antithesis – not the book, but the people. That sticks. // Retorik soru da ustacaydı: Eleştiriyi görmezden gelmek yerine ele alıyor. Ardından karşıtlık – kitap değil, insanlar. Bu akılda kalıyor. // A retoričko pitanje je bilo vješto: preuzima kritiku umjesto da je ignoriše. Zatim antiteza – ne knjiga, nego ljudi. To ostaje u sjećanju."],
      ['Lukas', 'Mir war es fast schon etwas zu glatt. Aber für eine Eröffnung ist das wohl genau richtig.', "For me it was almost a bit too slick. But for an opening it's probably just right. // Bana neredeyse biraz fazla cilalı geldi. Ama bir açılış için herhalde tam yerinde. // Meni je bilo skoro malo preuglađeno. Ali za otvaranje je to vjerovatno baš kako treba."],
    ]),
    x: [
      C('extended_listening', 'Wie beschreibt die Bürgermeisterin das alte Gebäude?', ['undichtes Dach, kalte Räume, leere Regale', 'zu klein und zu teuer', 'modern, aber leer'], 0),
      C('extended_listening', 'Was macht laut Rede eine Bibliothek aus?', ['die Menschen, die sich dort begegnen', 'die Zahl der Bücher', 'die digitale Ausstattung'], 0),
      M('listen_match', [['zum Lesen, zum Lernen, zum Leben', 'Trikolon'], ['Braucht man noch Bibliotheken?', 'aufgegriffene Frage der Kritiker'], ['Wo sonst treffen sich …?', 'rhetorische Frage'], ['Nicht das Buch …, sondern die Menschen', 'Antithese']], { audio: 'Zum Lesen, zum Lernen, zum Leben. Braucht man noch Bibliotheken? Wo sonst treffen sich die Schülerin, der Rentner und die Familie? Nicht das Buch macht die Bibliothek aus, sondern die Menschen.' }),
      C('speaker_intention', 'Was meint Lukas mit „etwas zu glatt“?', ['Die Rede wirkte sehr perfekt geformt, fast künstlich.', 'Der Boden war rutschig.', 'Die Rede war zu kurz.'], 0),
    ],
  },
  3: {
    i: "Tricolon and anaphora: Wir wollen nicht klagen, nicht zögern, nicht warten. // Üçleme ve anafora: Wir wollen nicht klagen, nicht zögern, nicht warten. // Trikolon i anafora: Wir wollen nicht klagen, nicht zögern, nicht warten.",
    g: ['de-g-rhetorical-structures', "Tricolon: three parallel elements in the same grammatical form, often with the longest last. Anaphora: the same words at the start of consecutive clauses. // Üçleme ve anafora. // Trikolon i anafora.",
      [['Wir brauchen Ideen. Wir brauchen Geld. Vor allem aber brauchen wir Menschen, die anpacken.', "We need ideas. We need money. But above all we need people who get stuck in. // Fikre ihtiyacımız var. Paraya ihtiyacımız var. Ama her şeyden önce işe koyulan insanlara ihtiyacımız var. // Trebaju nam ideje. Treba nam novac. Ali prije svega trebaju nam ljudi koji će zasukati rukave."]]],
    v: [n('Trikolon', 'n', 'die Trikola', "tricolon // üçleme // trikolon", { reg: 'technical' }), n('Anapher', 'f', 'die Anaphern', "anaphora (repetition at the start) // anafora (baş yinelemesi) // anafora", { reg: 'technical' }), vb('anpacken', 'packt an|packte an|hat angepackt', "to tackle, get stuck in // işe koyulmak // prihvatiti se posla|zasukati rukave")],
    x: [
      C('correct_sentence_selection', 'Welcher Satz ist ein gelungenes Trikolon?', ['Wir wollen zuhören, wir wollen verstehen, wir wollen gemeinsam handeln.', 'Wir wollen zuhören, Verständnis und dass wir handeln.', 'Zuhören wollen wir, verstehen und Handlung.'], 0),
      I('sentence_transformation', 'Formulieren Sie als Anapher (Satzanfang „Es geht um“): Es geht um unsere Kinder, unsere Eltern und unsere Nachbarn.', ['Es geht um unsere Kinder. Es geht um unsere Eltern. Es geht um unsere Nachbarn.', 'Es geht um unsere Kinder, es geht um unsere Eltern, es geht um unsere Nachbarn.']),
      O('word_ordering', 'Bilden Sie ein Trikolon mit steigender Länge.', 'Wir || haben || geplant, || wir || haben || gebaut, || und || heute || feiern || wir || gemeinsam || mit || allen, || die || geholfen || haben'),
      I('complete_sentence', 'Ergänzen Sie den dritten Teil: Diese Schule soll ein Ort des Lernens sein, ein Ort der Begegnung und …', ['ein Ort, an dem sich alle willkommen fühlen.', 'ein Ort der Hoffnung.', 'ein Ort des Vertrauens.', 'ein Ort der Freundschaft.']),
    ],
  },
  4: {
    i: "Speaking: the first sentence – openings that capture attention. // Konuşma: ilk cümle – dikkat çeken açılışlar. // Govor: prva rečenica – uvodi koji privlače pažnju.",
    v: [n('Aufhänger', 'm', 'die Aufhänger', "hook, peg (for a story or speech) // dikkat çekici giriş // udica|povod (za priču)"), w('fesseln', 'verb', "to captivate // büyülemek, sürüklemek // očarati|zaokupiti", { id: 'fesseln-publikum', f: { '3sg': 'fesselt', perfect: 'hat gefesselt' } })],
    r: 'einstieg publikum lampenfieber',
    x: [
      K('word_categorization', [['starker Einstieg', ['eine überraschende Frage ans Publikum', 'eine kurze persönliche Geschichte', 'ein unerwartetes Bild']], ['schwacher Einstieg', ['„Ich habe leider nicht viel Zeit vorbereitet …“', '„Mein Thema ist …“ ohne Aufhänger', 'eine lange Danksagung an alle Anwesenden']]]),
      P('spoken_dialogue', { q: 'Sie halten eine Rede zum zehnjährigen Jubiläum eines Sportvereins. Sprechen Sie Ihren ersten Satz – er soll das Publikum sofort fesseln.', model: 'Vor zehn Jahren standen hier sieben Menschen auf einem matschigen Acker und hatten einen Ball, eine Idee und sehr viel Optimismus.' }),
      C('scenario_decision', 'Sie eröffnen einen Vortrag über Lebensmittelverschwendung. Welcher Einstieg wirkt am stärksten?', ['Bitte schauen Sie kurz auf Ihren Teller vom Mittagessen. Was ist davon übrig geblieben?', 'Guten Tag, mein Thema heute ist Lebensmittelverschwendung.', 'Ich weiß, das Thema ist langweilig, aber …'], 0),
      P('read_aloud', { text: 'Stellen Sie sich vor, Sie wachen morgen auf, und keiner Ihrer Bildschirme funktioniert mehr. Was tun Sie als Erstes?' }),
    ],
  },
  5: {
    i: "Rhetorical questions: Ist das gerecht? Ist das klug? Ist das notwendig? // Retorik sorular: Ist das gerecht? Ist das klug? Ist das notwendig? // Retorička pitanja: Ist das gerecht? Ist das klug? Ist das notwendig?",
    g: ['de-g-rhetorical-structures', "Rhetorical questions imply their answer. Particles signal the expected answer: etwa / wirklich (no), denn nicht / etwa nicht (yes). A chain of questions can form an anaphora. // Retorik sorular yanıtlarını ima eder. // Retorička pitanja impliciraju odgovor.",
      [['Ist es denn nicht unsere Pflicht, hier zu helfen?', "Isn't it our duty to help here? // Burada yardım etmek bizim görevimiz değil mi? // Zar nije naša dužnost da ovdje pomognemo?"]]],
    v: [w('suggestiv', 'adjective', "suggestive, leading (question) // yönlendirici // sugestivan"), n('Scheinfrage', 'f', 'die Scheinfragen', "rhetorical (pseudo) question // görünüşte soru // prividno pitanje")],
    s: [s('Wer von uns hat nicht schon einmal eine Frist verpasst?', "Which of us hasn't missed a deadline at some point? // Hangimiz bir kez olsun bir süreyi kaçırmadık ki? // Ko od nas nije nekad propustio rok?", 'Wer')],
    x: [
      K('word_categorization', [['erwartete Antwort: Nein', ['Ist das etwa gerecht?', 'Wollen wir wirklich so weitermachen?']], ['erwartete Antwort: Ja', ['Ist das denn nicht offensichtlich?', 'Haben wir nicht alle davon profitiert?']]]),
      I('sentence_transformation', 'Formulieren Sie als rhetorische Frage mit „etwa“: Es ist nicht fair, dass nur wenige profitieren.', ['Ist es etwa fair, dass nur wenige profitieren?']),
      C('correct_sentence_selection', 'Welche Frage ist eine rhetorische Frage?', ['Wer möchte schon in einer Stadt ohne Bäume leben?', 'Um wie viel Uhr beginnt die Sitzung?', 'Haben Sie die Unterlagen bekommen?'], 0),
      C('speaker_intention', 'Eine Politikerin fragt: „Sollen unsere Kinder etwa die Schulden bezahlen, die wir heute machen?“ Was will sie erreichen?', ['Das Publikum soll innerlich „Nein“ sagen und ihrer Position zustimmen.', 'Sie möchte eine Umfrage durchführen.', 'Sie weiß die Antwort nicht.'], 0, { audio: 'Sollen unsere Kinder etwa die Schulden bezahlen, die wir heute machen?' }),
    ],
  },
  6: {
    i: "Reading: from the workshop of a (fictional) speechwriter. // Okuma: (kurgusal) bir konuşma yazarının atölyesinden. // Čitanje: iz radionice (izmišljene) piščice govora.",
    v: [n('Redenschreiberin', 'f', 'die Redenschreiberinnen', "speechwriter (female) // konuşma yazarı (kadın) // piščica govora"), n('Manuskript', 'n', 'die Manuskripte', "manuscript, script // metin, müsvedde // rukopis"), w('vortragen', 'verb', "to deliver, recite // sunmak, okumak // izložiti|recitovati", { f: { '3sg': 'trägt vor', perfect: 'hat vorgetragen' } })],
    r: 'rede-oeffentlich trikolon anapher pointe',
    rd: rd('Schreiben für die Stimme eines anderen', 'article', `
Hinweis: Das Porträt ist fiktiv; die beschriebene Person ist erfunden.

Marion Dahl (fiktiv) schreibt seit fünfzehn Jahren Reden – für Ministerinnen, Unternehmenschefs und Bürgermeister. Ihr Name steht auf keinem Manuskript, und das ist ihr recht. „Eine gute Rede gehört dem, der sie hält“, sagt sie. „Wenn das Publikum merkt, dass jemand anderes sie geschrieben hat, habe ich etwas falsch gemacht.“

Ihr wichtigstes Werkzeug ist nicht der Computer, sondern das Gespräch. Bevor sie eine Zeile schreibt, trifft sie die Person, für die sie schreibt, und hört zu: Wie spricht sie? Welche Wörter benutzt sie nie? Welche Geschichten erzählt sie gern beim Abendessen? „Ich schreibe für eine Stimme, nicht für ein Blatt Papier.“

Deshalb liest Dahl jeden Entwurf laut. Sätze, bei denen sie Luft holen muss, werden gekürzt. Schachtelsätze, die auf dem Papier elegant aussehen, zerlegt sie in zwei oder drei kurze Sätze. Das Verb soll früh kommen, damit das Publikum nicht bis zum Satzende warten muss, um den Sinn zu verstehen. Rhetorische Figuren setzt sie gezielt ein – „ein Trikolon an der richtigen Stelle, eine Frage, die das Publikum selbst beantwortet“ –, aber sparsam. „Zu viel Rhetorik wirkt wie zu viel Parfüm.“

Und wenn eine Rede misslingt? „Dann meistens, weil sie zu lang war“, sagt Dahl und lacht. „Niemand hat sich je beschwert, dass eine Rede zu kurz war.“`,
      [['jemandem recht sein', "to be fine with someone // birinin işine gelmek // biti u redu nekome"], ['der Entwurf', "draft // taslak // nacrt"], ['der Schachtelsatz', "long, convoluted sentence // iç içe uzun cümle // dugačka složena rečenica"], ['zerlegen', "to break down, dismantle // parçalara ayırmak // rastaviti"], ['misslingen', "to fail // başarısız olmak // ne uspjeti"]],
      [
        q('main_idea', 'Was steht im Mittelpunkt des Porträts?', ['die Arbeitsweise einer Redenschreiberin, die für die Stimme anderer schreibt', 'die Geschichte der Rhetorik', 'die Karriere einer Ministerin'], 0),
        q('specific_information', 'Warum liest Dahl ihre Entwürfe laut?', ['um zu lange Sätze zu erkennen und zu kürzen', 'um sie auswendig zu lernen', 'weil ihr Computer kaputt ist'], 0),
        q('mc_comprehension', 'Was meint Dahl mit dem Vergleich „wie zu viel Parfüm“?', ['Übertriebene Rhetorik wirkt aufdringlich und unangenehm.', 'Reden sollten gut riechen.', 'Rhetorik ist teuer.'], 0),
        TF('Dahl möchte, dass ihr Name auf den Manuskripten steht.', false),
        q('contextual_vocabulary', '„Das Verb soll früh kommen“ – warum?', ['damit Zuhörende den Sinn nicht erst am Satzende verstehen', 'weil es eine Grammatikregel ist', 'weil Verben kurz sind'], 0),
      ]),
    x: [
      W('text_correction', "Rewrite this sentence for listening: split it into 2–3 short sentences, bring the verbs forward. // Bu cümleyi dinleme için yeniden yazın: 2–3 kısa cümleye bölün, fiilleri öne alın. // Prepišite ovu rečenicu za slušanje: podijelite je u 2–3 kratke rečenice, glagole stavite naprijed.", 20, 50, ['clarity', 'structure'],
        'Unsere Stadt hat in den letzten zehn Jahren viel erreicht. Wir haben Schulen saniert, Radwege gebaut und neue Wohnungen geschaffen. Darauf können wir stolz sein.',
        ["short sentences // kısa cümleler // kratke rečenice", "verb early // fiil erken // glagol rano"],
        { source: 'Dass unsere Stadt, die in den letzten zehn Jahren durch die Sanierung zahlreicher Schulen, den Bau neuer Radwege und die Schaffung von Wohnraum viel erreicht hat, darauf stolz sein kann, steht außer Frage.' }),
    ],
  },
  7: {
    i: "Voice, pauses, gestures: vocabulary for delivery. // Ses, duraklamalar, jestler: sunuş için sözcükler. // Glas, pauze, gestikulacija: vokabular za izlaganje.",
    v: [
      n('Stimmlage', 'f', 'die Stimmlagen', "pitch (of voice) // ses perdesi // visina glasa"),
      n('Sprechtempo', 'n', '(kein Plural)', "speaking pace // konuşma hızı // tempo govora"),
      n('Betonung', 'f', 'die Betonungen', "stress, emphasis // vurgu // naglasak"),
      n('Gestik', 'f', '(kein Plural)', "gestures // jestler // gestikulacija"),
      n('Mimik', 'f', '(kein Plural)', "facial expression // mimik // mimika"),
      n('Körperhaltung', 'f', 'die Körperhaltungen', "posture // duruş // držanje tijela"),
      w('eine Kunstpause machen', 'phrase', "to pause for effect // etkileyici bir duraklama yapmak // napraviti dramatsku pauzu"),
      vb('nuscheln', 'nuschelt|nuschelte|hat genuschelt', "to mumble // ağzında gevelemek // mumljati"),
      w('monoton', 'adjective', "monotonous // tekdüze // monoton"),
    ],
    s: [
      s('Vor der Pointe machte sie eine Kunstpause – und der Saal lachte.', "Before the punchline she paused for effect – and the hall laughed. // Esprinin hemen öncesinde etkileyici bir duraklama yaptı ve salon güldü. // Prije poente napravila je dramatsku pauzu – i sala se nasmijala.", 'Kunstpause'),
      s('Wer nuschelt oder monoton spricht, verliert sein Publikum.', "Anyone who mumbles or speaks monotonously loses their audience. // Ağzında geveleyen ya da tekdüze konuşan dinleyicisini kaybeder. // Ko mumlja ili govori monotono, gubi publiku.", 'nuschelt'),
    ],
    x: [
      K('word_categorization', [['Stimme', ['Stimmlage', 'Sprechtempo', 'Betonung']], ['Körper', ['Gestik', 'Mimik', 'Körperhaltung']]]),
      C('antonym_selection', 'Gegenteil von „monoton sprechen“:', ['lebendig und abwechslungsreich sprechen', 'leise sprechen', 'schnell sprechen'], 0),
      M('definition_matching', [['nuscheln', 'undeutlich sprechen'], ['die Kunstpause', 'bewusste Pause für eine Wirkung'], ['die Mimik', 'Ausdruck des Gesichts'], ['das Sprechtempo', 'wie schnell man spricht']]),
      I('vocabulary_recall', "Write the German noun: posture // Almanca ismi yazın: duruş // Napišite njemačku imenicu: držanje tijela", ['Körperhaltung', 'die Körperhaltung', 'Haltung', 'die Haltung']),
    ],
  },
  8: {
    i: "Culture: ceremonial speeches and laudations in German-speaking countries. // Kültür: Almanca konuşulan ülkelerde tören konuşmaları ve övgüler. // Kultura: svečani govori i laudacije u zemljama njemačkog govornog područja.",
    c: "Ceremonial speeches (Festreden) are part of many occasions: weddings, anniversaries, award ceremonies, the opening of buildings. At award ceremonies, a laudation by another person usually precedes the prizewinner's acceptance speech. // Tören konuşmaları düğün, yıldönümü, ödül töreni ve açılış gibi birçok vesilenin parçasıdır. Ödül törenlerinde genellikle önce başka birinin övgü konuşması, ardından ödül sahibinin teşekkür konuşması gelir. // Svečani govori dio su mnogih prilika. Na dodjelama nagrada laudacija druge osobe obično prethodi zahvalnom govoru dobitnika.",
    v: [n('Preisverleihung', 'f', 'die Preisverleihungen', "award ceremony // ödül töreni // dodjela nagrade"), n('Dankesrede', 'f', 'die Dankesreden', "acceptance speech, speech of thanks // teşekkür konuşması // zahvalni govor"), n('Trinkspruch', 'm', 'die Trinksprüche', "toast // kadeh kaldırma sözü // zdravica")],
    r: 'festrede laudatio wuerdigen ehrengast',
    rd: rd('Von der Hochzeitsrede bis zur Laudatio', 'culture', `
Ob runder Geburtstag, Firmenjubiläum oder Hochzeit – im deutschsprachigen Raum gehört zu vielen Feiern mindestens eine Rede. Bei Hochzeiten sprechen oft die Eltern, die Trauzeugen oder Freunde; manchmal endet die Rede mit einem Trinkspruch, bei dem alle die Gläser erheben. Bei Geburtstagen ab einem gewissen Alter ist es üblich, das Leben der gefeierten Person in einer kurzen Rede zu würdigen, gern mit Anekdoten.

Eine besondere Form ist die Laudatio. Bei Preisverleihungen – ob Literaturpreis, Ehrenamtspreis oder Wissenschaftspreis – stellt meist eine andere Person die Preisträgerin oder den Preisträger vor und begründet, warum die Auszeichnung verdient ist. Danach folgt die Dankesrede der geehrten Person. Für die Laudatio gilt eine ungeschriebene Regel: Sie soll loben, ohne zu übertreiben, und persönlich sein, ohne peinlich zu werden.

Viele Festreden folgen einem ähnlichen Muster: eine Begrüßung (bei offiziellen Anlässen oft nach Rang, etwa „Sehr geehrte Frau Bürgermeisterin, sehr geehrte Damen und Herren“), ein persönlicher Einstieg, ein Rückblick, ein Blick nach vorn und ein Dank oder Wunsch zum Schluss.

Und die Länge? Darüber wird gern gescherzt. Ein verbreiteter Ratschlag lautet, eine gute Festrede solle wie ein Rock sein – lang genug, um das Wichtigste zu bedecken, und kurz genug, um interessant zu bleiben. Ob man diesen Vergleich heute noch verwenden sollte, ist allerdings Geschmackssache.`,
      [['der Trauzeuge', "best man, witness (at a wedding) // nikâh şahidi // kum|svjedok na vjenčanju"], ['erheben', "to raise // kaldırmak // podići"], ['die Auszeichnung', "award, distinction // ödül, nişan // odlikovanje|nagrada"], ['peinlich', "embarrassing // utandırıcı // neugodan|sramotan"], ['Geschmackssache', "a matter of taste // zevk meselesi // stvar ukusa"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Anlässe, Formen und typische Muster von Festreden', 'um die Organisation von Hochzeiten', 'um Literaturpreise'], 0),
        q('specific_information', 'Was folgt bei Preisverleihungen auf die Laudatio?', ['die Dankesrede der geehrten Person', 'ein Trinkspruch', 'die Begrüßung'], 0),
        q('mc_comprehension', 'Welche „ungeschriebene Regel“ gilt für die Laudatio?', ['loben, ohne zu übertreiben; persönlich, ohne peinlich zu werden', 'möglichst lang reden', 'nur über sich selbst sprechen'], 0),
        TF('Der Text hält den Rock-Vergleich für zeitlos angemessen.', false),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie die typischen Teile einer Festrede.', 'Begrüßung || persönlicher Einstieg || Rückblick || Blick nach vorn || Dank und Wunsch zum Schluss', { unit: 'sentence' }),
      P('answer_spoken_question', { q: 'Welche Reden sind bei Feiern in Ihrem Land üblich? Gibt es Trinksprüche oder feste Formeln?', model: 'Bei Hochzeiten in meiner Familie gibt es meistens mehrere Reden, oft von älteren Verwandten. Trinksprüche sind üblich, man wünscht dem Paar Gesundheit und Glück. Im Vergleich zu Deutschland sind die Reden vielleicht etwas emotionaler und weniger strukturiert – aber sie sind auch oft länger!' }),
    ],
  },
  9: {
    i: "Speaking: giving a ceremonial speech with rhetorical devices. // Konuşma: retorik araçlarla bir tören konuşması yapmak. // Govor: održati svečani govor s retoričkim sredstvima.",
    g: ['de-g-rhetorical-structures', "Plan three or four devices: a tricolon in the opening, an antithesis in the middle, a rhetorical question before the conclusion. // Üç-dört araç planlayın. // Planirajte tri-četiri sredstva.",
      [['Nicht Preise machen dieses Team stark, sondern der Zusammenhalt.', "It is not prizes that make this team strong, but its cohesion. // Bu ekibi güçlü kılan ödüller değil, birlikteliktir. // Ovaj tim ne čine jakim nagrade, nego zajedništvo."]]],
    r: 'festrede laudatio wuerdigen appell schlusswort kunstpause',
    x: [
      P('presentation', { q: 'Halten Sie eine Festrede (ca. 2 Minuten) zum 25-jährigen Bestehen eines (fiktiven) Nachbarschaftsvereins. Verwenden Sie mindestens ein Trikolon, eine Antithese und eine rhetorische Frage. Begrüßung – Rückblick – Würdigung – Blick nach vorn – Dank.', model: 'Liebe Mitglieder, liebe Nachbarinnen und Nachbarn, sehr geehrte Frau Bezirksbürgermeisterin, vor fünfundzwanzig Jahren saßen fünf Menschen in einer Küche und hatten eine einfache Idee: Wer nebeneinander wohnt, soll auch miteinander leben. Aus dieser Idee wurden ein Straßenfest, ein Gemeinschaftsgarten und eine Hausaufgabenhilfe, die heute dreißig Kinder betreut. Was wäre unser Viertel ohne diesen Verein? Es wäre ärmer, stiller und einsamer. Nicht große Summen haben das möglich gemacht, sondern unzählige Stunden ehrenamtlicher Arbeit. Dafür möchte ich heute Danke sagen – den Gründerinnen und Gründern, den Helferinnen und Helfern und allen, die einfach mitgemacht haben. Die nächsten fünfundzwanzig Jahre werden nicht leichter: Die Mieten steigen, viele Menschen ziehen weg, andere kommen neu dazu. Gerade deshalb brauchen wir Orte, an denen man sich kennenlernt. Ich wünsche dem Verein Mut, Geduld und viele neue Gesichter. Herzlichen Glückwunsch!' }),
      R('guided_conversation', "After your speech, a journalist from the local paper asks you two questions. Answer briefly and precisely. // Konuşmanızdan sonra yerel gazeteden bir gazeteci size iki soru soruyor. Kısa ve net yanıt verin. // Nakon vašeg govora novinar lokalnih novina postavlja vam dva pitanja. Odgovorite kratko i precizno.", [
        ['Journalist', 'Was war für Sie der wichtigste Erfolg des Vereins?', "What was the association's most important success for you? // Sizce derneğin en önemli başarısı neydi? // Šta je za vas bio najvažniji uspjeh udruženja?"],
        { learner: true, speaker: 'Sie', t: 'Ganz klar die Hausaufgabenhilfe. Sie zeigt, dass Nachbarschaft nicht nur feiern heißt, sondern auch Verantwortung übernehmen.' },
        ['Journalist', 'Und was wünschen Sie sich für die Zukunft?', "And what do you wish for the future? // Peki gelecek için ne diliyorsunuz? // A šta želite za budućnost?"],
        { learner: true, speaker: 'Sie', t: 'Dass mehr junge Menschen mitmachen – und dass die Stadt uns weiterhin einen Raum zur Verfügung stellt.' },
      ]),
    ],
  },
  10: {
    i: "Review: public speaking and rhetorical structures. // Tekrar: topluluk önünde konuşma ve retorik yapılar. // Ponavljanje: javni govor i retorske strukture.",
    g: ['de-g-rhetorical-structures', "Tricolon, anaphora, parallelism, antithesis, climax, rhetorical question, chiasmus – effective when used sparingly and in a consistent grammatical form. // Ölçülü ve tutarlı biçimde kullanıldığında etkilidir. // Djelotvorne kad se koriste umjereno i u dosljednom obliku.",
      [['Wer aufhört, besser zu werden, hört auf, gut zu sein.', "Whoever stops getting better stops being good. // Daha iyi olmayı bırakan, iyi olmayı bırakır. // Ko prestane postajati bolji, prestaje biti dobar."]]],
    r: 'ansprache laudatio appell wuerdigen trikolon anapher anpacken aufhaenger suggestiv redenschreiberin stimmlage sprechtempo betonung gestik mimik nuscheln monoton preisverleihung trinkspruch',
    x: [
      M('word_matching', [['Wir haben gekämpft, gehofft, gewonnen.', 'Trikolon'], ['Nicht Angst, sondern Mut.', 'Antithese'], ['Ist das etwa gerecht?', 'rhetorische Frage'], ['Für dich, für mich, für uns.', 'Anapher und Klimax']]),
      C('correct_sentence_selection', 'Welcher Satz eignet sich am besten zum Vortragen (für das Ohr)?', ['Wir haben viel erreicht. Und wir haben noch viel vor.', 'Dass wir, die wir viel erreicht haben, noch viel vorhaben, ist klar.', 'Das Erreichte, welches viel ist, sowie das Vorhaben sind zu nennen.'], 0),
      I('translate_sentence', "It is not the loudest who is right, but the one with the better arguments. // Haklı olan en yüksek sesle konuşan değil, daha iyi argümanları olandır. // Nije u pravu najglasniji, nego onaj s boljim argumentima.", ['Nicht der Lauteste hat recht, sondern der mit den besseren Argumenten.', 'Nicht der Lauteste hat recht, sondern derjenige mit den besseren Argumenten.']),
      C('reverse_translation', "to mumble // ağzında gevelemek // mumljati", ['nuscheln', 'nicken', 'nörgeln'], 0),
      P('repeat_sentence', { text: 'Wir wollen nicht klagen, nicht zögern, nicht warten – wir wollen handeln.' }),
    ],
  },
};
