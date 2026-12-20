const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Near-synonyms: sagen, äußern, behaupten, bemerken. // Yakın anlamlılar. // Bliski sinonimi.",
    v: [
      vb('anmerken', 'merkt an|merkte an|hat angemerkt', "to remark, note // belirtmek, not düşmek // primijetiti|napomenuti"),
      vb('erwähnen', 'erwähnt|erwähnte|hat erwähnt', "to mention // söz etmek // spomenuti"),
      vb('einräumen', 'räumt ein|räumte ein|hat eingeräumt', "to concede, admit // kabul etmek // priznati|dopustiti", { id: 'einraeumen-zugeben' }),
      vb('beteuern', 'beteuert|beteuerte|hat beteuert', "to assert, protest (innocence) // ısrarla söylemek, temin etmek // uvjeravati|zaklinjati se"),
      vb('unterstellen', 'unterstellt|unterstellte|hat unterstellt', "to insinuate, impute // iftira atmak, ima etmek // podmetnuti|imputirati"),
      w('bemerken', 'verb', "to remark; to notice // belirtmek; fark etmek // primijetiti", { id: 'bemerken' }),
    ],
    r: 'aeussern behaupten betonen',
    s: [
      s('Der Minister beteuerte, er habe von den Zahlungen nichts gewusst.', "The minister insisted he had known nothing about the payments. // Bakan ödemelerden haberi olmadığını ısrarla söyledi. // Ministar je uvjeravao da nije ništa znao o uplatama.", 'beteuerte'),
      s('Sie räumte ein, dass der Zeitplan zu ehrgeizig gewesen sei.', "She conceded that the schedule had been too ambitious. // Takvimin fazla iddialı olduğunu kabul etti. // Priznala je da je raspored bio preambiciozan.", 'räumte'),
    ],
    x: [
      M('definition_matching', [['behaupten', 'etwas als wahr hinstellen, ohne Beweis'], ['einräumen', 'etwas zugeben, oft widerwillig'], ['beteuern', 'nachdrücklich versichern'], ['unterstellen', 'jemandem etwas Negatives zuschreiben']]),
      C('vocabulary_in_context', 'Der Angeklagte ___ immer wieder seine Unschuld.', ['beteuerte', 'erwähnte', 'bemerkte'], 0),
      C('synonym_selection', 'Welches Verb ist am neutralsten?', ['sagen', 'unterstellen', 'beteuern'], 0),
    ],
  },
  2: {
    i: "The prefix be-: antworten auf → beantworten; den Garten bepflanzen. // be- öneki. // Prefiks be-.",
    g: ['de-g-verb-prefixes-advanced', "be- makes a verb transitive: antworten auf etwas → etwas beantworten; often the object is affected completely: den Garten bepflanzen. // be- fiili geçişli yapar. // be- čini glagol prelaznim.",
      [['Die Firma beliefert über hundert Restaurants.', "The company supplies over a hundred restaurants. // Şirket yüzden fazla restorana tedarik sağlıyor. // Firma snabdijeva preko stotinu restorana."]]],
    v: [vb('bepflanzen', 'bepflanzt|bepflanzte|hat bepflanzt', "to plant (an area) // (bir alanı) ağaçlandırmak, dikmek // zasaditi"), vb('beliefern', 'beliefert|belieferte|hat beliefert', "to supply // tedarik etmek // snabdijevati"), vb('bewohnen', 'bewohnt|bewohnte|hat bewohnt', "to inhabit // ikamet etmek // nastanjivati")],
    x: [
      I('sentence_transformation', 'Mit be-Verb: Sie hat lange über das Problem nachgedacht und dann mit dem Team darüber gesprochen.', ['Sie hat lange über das Problem nachgedacht und es dann mit dem Team besprochen.']),
      I('sentence_transformation', 'Mit be-Verb: In der Villa wohnt seit Jahren niemand mehr.', ['Die Villa wird seit Jahren nicht mehr bewohnt.', 'Niemand bewohnt die Villa seit Jahren.']),
      Z('multiple_blanks', 'Wir ___ jede Anfrage innerhalb von 24 Stunden. Unser Lager ___ Kunden in ganz Europa.', [['beantworten', ['beantworten', 'antworten', 'antworten auf']], ['beliefert', ['beliefert', 'liefert an', 'belieferte an']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Der Arzt behandelte die Patientin sofort.', 'Der Arzt behandelte mit der Patientin sofort.', 'Der Arzt behandelte auf die Patientin sofort.'], 0),
    ],
  },
  3: {
    i: "Reading: before and after – a draft and its edited version. // Okuma: önce ve sonra – taslak ve düzeltilmiş hali. // Čitanje: prije i poslije – nacrt i uređena verzija.",
    v: [n('Rohfassung', 'f', 'die Rohfassungen', "first draft // ilk taslak // prva verzija|sirova verzija"), w('weitschweifig', 'adjective', "long-winded // lafı uzatan // razvučen|opširan"), n('Füllsel', 'n', 'die Füllsel', "padding, filler // dolgu // punjenje|suvišne riječi")],
    r: 'redundanz praegnant straffen',
    rd: rd('Vorher – nachher', 'professional', `
Fiktives Beispiel – Rohfassung und überarbeitete Fassung einer Mitteilung im Intranet

Rohfassung
Liebe Kolleginnen und Kollegen, wir möchten euch hiermit gerne darüber informieren, dass es im Moment so ist, dass aufgrund von verschiedenen Gründen, die mit der Sanierung zu tun haben, die Kantine im Erdgeschoss ab dem kommenden Montag, dem 4. März, für einen Zeitraum von voraussichtlich ungefähr etwa drei Wochen nicht geöffnet sein wird. In dieser Zeit wird es so sein, dass als Ersatz in der Eingangshalle eine Art provisorische Ausgabestelle aufgebaut werden wird, wo man dann ein eingeschränktes Angebot an Speisen bekommen kann. Wir bitten um euer Verständnis dafür und danken euch für euer Verständnis.

Überarbeitete Fassung
Liebe Kolleginnen und Kollegen,
wegen Sanierungsarbeiten bleibt die Kantine im Erdgeschoss ab Montag, 4. März, voraussichtlich drei Wochen geschlossen. In dieser Zeit bieten wir in der Eingangshalle eine provisorische Essensausgabe mit kleinerem Angebot an.
Danke für euer Verständnis!

Was wurde verändert? Erstens wurden Füllsel gestrichen: „hiermit gerne“, „im Moment so ist, dass“, „es wird so sein, dass“. Zweitens wurde Doppeltes beseitigt: „aufgrund von verschiedenen Gründen“ ist eine Tautologie, „voraussichtlich ungefähr etwa“ eine dreifache Abschwächung, und der Dank für das Verständnis stand zweimal da. Drittens wurden schwache Verben durch präzisere ersetzt: Statt „nicht geöffnet sein wird“ heißt es „bleibt geschlossen“, statt „aufgebaut werden wird, wo man bekommen kann“ einfach „bieten wir an“. Das Ergebnis ist um mehr als die Hälfte kürzer – und enthält trotzdem alle Informationen.`,
      [['die Sanierung', "renovation // tadilat, yenileme // sanacija|renovacija"], ['provisorisch', "temporary, makeshift // geçici // privremen"], ['streichen', "to delete, cross out // silmek, çıkarmak // izbrisati|precrtati"], ['die Tautologie', "tautology // totoloji, gereksiz tekrar // tautologija"]],
      [
        q('main_idea', 'Was zeigt der Vergleich?', ['Ein Text kann deutlich kürzer werden, ohne Informationen zu verlieren.', 'Lange Texte sind höflicher.', 'Die Kantine wird für immer geschlossen.'], 0),
        q('specific_information', 'Wie lange bleibt die Kantine voraussichtlich geschlossen?', ['drei Wochen', 'drei Monate', 'eine Woche'], 0),
        q('mc_comprehension', 'Warum ist „aufgrund von verschiedenen Gründen“ problematisch?', ['Es sagt zweimal dasselbe (Tautologie).', 'Es ist grammatisch falsch.', 'Es ist zu kurz.'], 0),
        TF('Die überarbeitete Fassung nennt das Datum nicht mehr.', false),
      ]),
    x: [
      K('word_categorization', [['Füllsel', ['hiermit gerne', 'es ist so, dass', 'eine Art']], ['Doppelung', ['aufgrund von verschiedenen Gründen', 'voraussichtlich ungefähr etwa']], ['präzises Verb', ['bleibt geschlossen', 'bieten an']]]),
    ],
  },
  4: {
    i: "ent-, er-, miss-, zer-: nuances of inseparable prefixes. // ent-, er-, miss-, zer- nüansları. // Nijanse prefiksa ent-, er-, miss-, zer-.",
    g: ['de-g-verb-prefixes-advanced', "er- = achieve/result, ent- = remove/escape, miss- = wrong, zer- = into pieces (also figurative: zerreden). // er- sonuç, ent- uzaklaştırma, miss- yanlış, zer- parçalama. // er- rezultat, ent- uklanjanje, miss- pogrešno, zer- razbijanje.",
      [['Das Thema wurde in der Sitzung so lange zerredet, dass am Ende niemand mehr wusste, worum es ging.', "The topic was talked to death in the meeting so long that in the end nobody knew what it was about. // Konu toplantıda o kadar uzun konuşuldu ki sonunda kimse neyin söz konusu olduğunu bilmiyordu. // Tema je na sastanku toliko raspričana da na kraju niko više nije znao o čemu se radi."]]],
    v: [vb('zerreden', 'zerredet|zerredete|hat zerredet', "to talk to death // konuşa konuşa tüketmek // raspričati do besmisla"), vb('erkämpfen', 'erkämpft|erkämpfte|hat erkämpft', "to win through struggle // mücadeleyle kazanmak // izboriti"), vb('missachten', 'missachtet|missachtete|hat missachtet', "to disregard // hiçe saymak // ne poštovati|ignorisati"), vb('entlasten', 'entlastet|entlastete|hat entlastet', "to relieve, ease the burden // yükünü hafifletmek // rasteretiti")],
    x: [
      Z('multiple_blanks', 'Die Gewerkschaft hat höhere Löhne ___. Wer die Regeln ___, muss mit Strafen rechnen.', [['erkämpft', ['erkämpft', 'bekämpft', 'zerkämpft']], ['missachtet', ['missachtet', 'beachtet', 'verachtet']]]),
      C('correct_sentence_selection', 'Welches Partizip ist korrekt?', ['Er hat die Frage missverstanden.', 'Er hat die Frage gemissverstanden.', 'Er hat die Frage missgeverstanden.'], 0),
      M('word_matching', [['entlasten', 'eine Last wegnehmen'], ['zerreißen', 'in Stücke reißen'], ['erfrieren', 'durch Kälte sterben'], ['misstrauen', 'nicht vertrauen']]),
      C('vocabulary_in_context', 'Welche Vorsilbe passt? Der Dieb konnte der Polizei ___kommen.', ['ent', 'er', 'zer'], 0),
    ],
  },
  5: {
    i: "Writing: cutting and tightening a text. // Yazma: metni kısaltmak ve sıkılaştırmak. // Pisanje: skraćivanje i zatezanje teksta.",
    v: [n('Pleonasmus', 'm', 'die Pleonasmen', "pleonasm (e.g. weißer Schimmel) // gereksiz söz tekrarı // pleonazam"), vb('kürzen', 'kürzt|kürzte|hat gekürzt', "to shorten, cut // kısaltmak // skratiti", { id: 'kuerzen-text' })],
    r: 'rohfassung fuellsel weitschweifig straffen',
    x: [
      W('text_correction', "Tighten this text to about half its length (target 40–60 words) without losing information: 'Ich möchte Ihnen hiermit gerne mitteilen, dass ich es leider aufgrund von zeitlichen Gründen nicht schaffen werde, an dem geplanten Treffen, das am Donnerstag stattfinden soll, teilzunehmen, und ich möchte mich dafür in aller Form entschuldigen. Ich wäre aber sehr froh und dankbar, wenn es eventuell vielleicht möglich wäre, mir das Protokoll im Anschluss an das Treffen zukommen zu lassen, damit ich informiert bin.' // Bu metni bilgi kaybetmeden yarıya indirin (40–60 sözcük). // Skratite ovaj tekst na oko pola (40–60 riječi) bez gubitka informacija.", 40, 60, ['clarity', 'grammar', 'formality', 'task'],
        'Leider kann ich aus Zeitgründen nicht am Treffen am Donnerstag teilnehmen und bitte dafür um Entschuldigung. Ich wäre Ihnen dankbar, wenn Sie mir anschließend das Protokoll schicken könnten. Vielen Dank und freundliche Grüße',
        ["no fillers // dolgu yok // bez punjenja", "no double hedges // çift temkin yok // bez dvostrukih ograda", "all information kept // tüm bilgiler korunmuş // sve informacije zadržane"]),
      C('contextual_vocabulary', 'Welcher Ausdruck ist ein Pleonasmus?', ['ein weißer Schimmel', 'ein grauer Himmel', 'ein schneller Zug'], 0),
    ],
  },
  6: {
    i: "Listening: an editor at work (fictional). // Dinleme: iş başında bir editör. // Slušanje: urednica na poslu.",
    v: [n('Lektorat', 'n', 'die Lektorate', "editing (department) // editörlük // lektorat"), vb('redigieren', 'redigiert|redigierte|hat redigiert', "to edit // redakte etmek // redigovati"), w('auf den Punkt', 'phrase', "to the point // tam yerinde, öz // precizno|direktno", { id: 'auf-den-punkt' })],
    r: 'lektorin weitschweifig praegnant',
    d: dl("Im Lektorat // Editörlükte // U lektoratu", "Fictional: editor Frau Okoye discusses a non-fiction manuscript with author Herr Schulte. // Kurgusal: editör Frau Okoye yazar Herr Schulte ile bir kurgu dışı müsveddeyi konuşuyor. // Izmišljeno: urednica gospođa Okoye razgovara s autorom gospodinom Schulteom o rukopisu.", [
      ['Frau Okoye', 'Herr Schulte, insgesamt gefällt mir das Kapitel sehr. Die Grundidee ist stark. Ich habe aber drei Anmerkungen.', "Mr Schulte, overall I like the chapter a lot. The basic idea is strong. But I have three comments. // Herr Schulte, genel olarak bölümü çok beğendim. Temel fikir güçlü. Ama üç notum var. // Gospodine Schulte, sveukupno mi se poglavlje jako sviđa. Osnovna ideja je jaka. Ali imam tri napomene."],
      ['Herr Schulte', 'Nur zu.', "Go ahead. // Buyurun. // Samo izvolite."],
      ['Frau Okoye', 'Erstens: Der Einstieg ist zu weitschweifig. Sie brauchen anderthalb Seiten, bis man weiß, worum es geht. Ich würde mit der Anekdote auf Seite zwei beginnen – die bringt es auf den Punkt.', "First: the opening is too long-winded. You need a page and a half before one knows what it's about. I'd start with the anecdote on page two – it gets to the point. // Birincisi: Giriş çok uzun. Konunun ne olduğu anlaşılana kadar bir buçuk sayfa gerekiyor. Ben ikinci sayfadaki anekdotla başlardım – tam yerine oturuyor. // Prvo: uvod je previše razvučen. Treba vam stranica i po dok se shvati o čemu se radi. Ja bih počela anegdotom sa druge strane – ona je precizna."],
      ['Herr Schulte', 'Hm. Die Einleitung war mir eigentlich wichtig, aber gut, ich verstehe den Punkt.', "Hm. The introduction actually mattered to me, but fine, I see the point. // Hım. Giriş aslında benim için önemliydi ama peki, anlıyorum. // Hm. Uvod mi je zapravo bio važan, ali dobro, razumijem."],
      ['Frau Okoye', 'Zweitens verwenden Sie sehr oft „machen“: eine Studie machen, eine Analyse machen, Probleme machen. Da ginge es präziser: durchführen, erstellen, verursachen. Und drittens – das ist eher eine Frage: Die Zahl auf Seite acht, woher stammt die? Da fehlt die Quelle.', "Second, you use 'machen' very often: make a study, make an analysis, make problems. That could be more precise: conduct, prepare, cause. And third – this is more a question: the figure on page eight, where does it come from? The source is missing. // İkincisi, çok sık 'machen' kullanıyorsunuz. Daha kesin olabilir: durchführen, erstellen, verursachen. Ve üçüncüsü – bu daha çok bir soru: sekizinci sayfadaki rakam nereden geliyor? Kaynak eksik. // Drugo, vrlo često koristite 'machen'. To bi moglo preciznije: durchführen, erstellen, verursachen. I treće – to je više pitanje: broj na osmoj strani, odakle je? Nedostaje izvor."],
      ['Herr Schulte', 'Oh – gut, dass Sie das sehen. Die reiche ich nach.', "Oh – good that you noticed. I'll provide it later. // Ah – iyi ki fark ettiniz. Sonra gönderirim. // Oh – dobro da ste primijetili. Naknadno ću ga dostaviti."],
    ]),
    x: [
      C('extended_listening', 'Was schlägt Frau Okoye für den Einstieg vor?', ['mit der Anekdote von Seite zwei zu beginnen', 'die Anekdote zu streichen', 'eine längere Einleitung zu schreiben'], 0),
      C('extended_listening', 'Welches Verb verwendet Herr Schulte zu oft?', ['machen', 'sagen', 'geben'], 0),
      C('speaker_intention', 'Wie formuliert Frau Okoye ihre Kritik?', ['Sie beginnt mit Lob, nummeriert ihre Punkte und macht konkrete Vorschläge.', 'Sie kritisiert nur pauschal.', 'Sie lobt nur.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Der Einstieg ist zu weitschweifig.'], { audio: 'Der Einstieg ist zu weitschweifig.' }),
    ],
  },
  7: {
    i: "Precise verbs: machen → erstellen, durchführen, verursachen. // Kesin fiiller. // Precizni glagoli.",
    v: [
      vb('erstellen', 'erstellt|erstellte|hat erstellt', "to create, draw up // hazırlamak, oluşturmak // izraditi|sastaviti"),
      vb('durchführen', 'führt durch|führte durch|hat durchgeführt', "to carry out, conduct // yürütmek, gerçekleştirmek // provesti"),
      vb('verursachen', 'verursacht|verursachte|hat verursacht', "to cause // neden olmak // prouzrokovati"),
      vb('anfertigen', 'fertigt an|fertigte an|hat angefertigt', "to make, produce (by hand) // yapmak, üretmek // izraditi"),
      vb('ablegen', 'legt ab|legte ab|hat abgelegt', "to take (an exam); to file // (sınav) vermek; dosyalamak // položiti (ispit); arhivirati", { id: 'ablegen-pruefung' }),
      vb('vornehmen', 'nimmt vor|nahm vor|hat vorgenommen', "to carry out (changes) // (değişiklik) yapmak // izvršiti (promjene)", { id: 'vornehmen-aenderung' }),
    ],
    r: 'praegnant',
    s: [
      s('Bis Freitag erstellen wir einen Zeitplan und führen anschließend eine Umfrage durch.', "By Friday we'll draw up a schedule and then conduct a survey. // Cumaya kadar bir takvim hazırlayıp ardından bir anket yapacağız. // Do petka izradit ćemo raspored, a zatim provesti anketu.", 'erstellen'),
      s('Die neue Software hat mehr Probleme verursacht, als sie gelöst hat.', "The new software caused more problems than it solved. // Yeni yazılım çözdüğünden çok sorun yarattı. // Novi softver je prouzrokovao više problema nego što ih je riješio.", 'verursacht'),
    ],
    x: [
      M('word_matching', [['einen Bericht machen', 'einen Bericht erstellen'], ['eine Prüfung machen', 'eine Prüfung ablegen'], ['Änderungen machen', 'Änderungen vornehmen'], ['Schaden machen', 'Schaden verursachen']]),
      I('sentence_transformation', 'Präziser (ohne „machen“): Wir haben eine Befragung von 200 Kunden gemacht.', ['Wir haben eine Befragung von 200 Kunden durchgeführt.']),
      C('vocabulary_in_context', 'Der Schneider hat den Anzug nach Maß ___.', ['angefertigt', 'durchgeführt', 'vorgenommen'], 0),
    ],
  },
  8: {
    i: "Dialogue: giving and receiving feedback on a text. // Diyalog: metin hakkında geri bildirim vermek ve almak. // Dijalog: davanje i primanje povratne informacije o tekstu.",
    v: [w('Mir ist aufgefallen, dass …', 'phrase', "I noticed that … // … dikkatimi çekti // Primijetio/la sam da …", { id: 'mir-ist-aufgefallen-dass' }), w('Wie wäre es, wenn …', 'phrase', "How about … // … olsa nasıl olur // Kako bi bilo da …", { id: 'wie-waere-es-wenn' }), n('Rückmeldung', 'f', 'die Rückmeldungen', "feedback // geri bildirim // povratna informacija", { id: 'rueckmeldung' })],
    r: 'anmerken weitschweifig',
    d: dl("Textfeedback geben // Metin geri bildirimi // Povratna informacija o tekstu", "Students Paula and Noah exchange feedback on their seminar papers. // Öğrenciler Paula ve Noah seminer ödevleri hakkında geri bildirim alışverişi yapıyor. // Studenti Paula i Noah razmjenjuju povratne informacije o seminarskim radovima.", [
      ['Paula', 'Danke, dass du meinen Text gelesen hast. Sei ruhig ehrlich!', "Thanks for reading my text. Feel free to be honest! // Metnimi okuduğun için teşekkürler. Dürüst olmaktan çekinme! // Hvala što si pročitao moj tekst. Slobodno budi iskren!"],
      ['Noah', 'Gern. Also, die Argumentation finde ich echt überzeugend, vor allem den zweiten Teil. Mir ist aber aufgefallen, dass du in der Einleitung drei Fragen stellst, aber nur zwei beantwortest.', "Sure. So, I find the argument really convincing, especially the second part. But I noticed that you ask three questions in the introduction but only answer two. // Tabii. Argümanı gerçekten ikna edici buluyorum, özellikle ikinci kısmı. Ama girişte üç soru sorduğunu ama sadece ikisini yanıtladığını fark ettim. // Rado. Dakle, argumentacija mi je stvarno uvjerljiva, posebno drugi dio. Ali primijetio sam da u uvodu postavljaš tri pitanja, a odgovaraš samo na dva."],
      ['Paula', 'Oh, stimmt. Die dritte hab ich irgendwann gestrichen und vergessen, sie oben rauszunehmen.', "Oh, right. I deleted the third at some point and forgot to take it out up top. // Ah, doğru. Üçüncüsünü bir noktada çıkardım ve yukarıdan silmeyi unuttum. // Oh, tačno. Treće sam u nekom trenutku izbrisala i zaboravila ga ukloniti gore."],
      ['Noah', 'Und wie wäre es, wenn du die langen Zitate kürzt? Manche gehen über eine halbe Seite – da verliert man den roten Faden.', "And how about shortening the long quotations? Some go over half a page – you lose the thread there. // Uzun alıntıları kısaltsan nasıl olur? Bazıları yarım sayfadan uzun – orada ana fikir kayboluyor. // A kako bi bilo da skratiš duge citate? Neki prelaze pola strane – tu se izgubi nit."],
      ['Paula', 'Guter Punkt. Ich paraphrasiere lieber und zitiere nur die Kernsätze. Und jetzt du – soll ich bei dir auf etwas Bestimmtes achten?', "Good point. I'd rather paraphrase and only quote the key sentences. And now you – should I look out for anything in particular in yours? // İyi nokta. Başka sözlerle anlatıp sadece ana cümleleri alıntılarım. Şimdi sen – seninkinde özellikle neye dikkat edeyim? // Dobra primjedba. Radije ću parafrazirati i citirati samo ključne rečenice. A sad ti – da li da kod tebe obratim pažnju na nešto posebno?"],
      ['Noah', 'Ja, auf die Übergänge zwischen den Kapiteln. Ich hab das Gefühl, die sind ziemlich holprig.', "Yes, the transitions between the chapters. I feel they're pretty bumpy. // Evet, bölümler arasındaki geçişlere. Bence oldukça kopuk. // Da, na prijelaze između poglavlja. Imam osjećaj da su prilično rogobatni."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welchen inhaltlichen Fehler findet Noah?', ['In der Einleitung werden drei Fragen gestellt, aber nur zwei beantwortet.', 'Die Argumentation ist falsch.', 'Es fehlt das Literaturverzeichnis.'], 0),
      C('appropriate_response', 'Wie gibt man konstruktives Feedback?', ['Mir ist aufgefallen, dass … Wie wäre es, wenn …?', 'Das ist alles schlecht.', 'Keine Ahnung, passt schon.'], 0),
      R('roleplay', "A colleague asks for feedback on their presentation slides. Give balanced feedback: one strength, two concrete suggestions. // Bir meslektaşınız sunum slaytları hakkında geri bildirim istiyor. // Kolega traži povratnu informaciju o slajdovima.", [
        ['Kollegin', 'Und? Was sagst du zu meinen Folien?', "Well? What do you think of my slides? // Eee? Slaytlarım hakkında ne diyorsun? // I? Šta kažeš na moje slajdove?"],
        LT(['Die Struktur ist sehr klar, das gefällt mir. Mir ist aber aufgefallen, dass auf manchen Folien sehr viel Text steht. Wie wäre es, wenn du nur Stichpunkte zeigst und den Rest erzählst?', 'Passt schon.', 'Viel zu viel Text, total unlesbar.'], 0),
      ]),
    ],
  },
  9: {
    i: "Writing: revising your own text for precision and style. // Yazma: kendi metnini kesinlik ve üslup açısından düzeltmek. // Pisanje: revidiranje vlastitog teksta.",
    g: ['de-g-verb-prefixes-advanced', "Prefixed verbs make texts more precise and concise: über etwas sprechen → etwas besprechen; Fehler machen → sich verrechnen / sich verschreiben. // Önekli fiiller metni daha kesin ve kısa yapar. // Prefiksirani glagoli čine tekst preciznijim i sažetijim.",
      [['Statt „Wir haben über die Ergebnisse gesprochen und sie besser gemacht“: Wir haben die Ergebnisse besprochen und verbessert.', "Instead of 'We talked about the results and made them better': We discussed and improved the results. // … // …"]]],
    v: [n('Checkliste', 'f', 'die Checklisten', "checklist // kontrol listesi // kontrolna lista", { id: 'checkliste' }), w('der rote Faden', 'phrase', "the common thread // ana fikir, ana çizgi // crvena nit")],
    r: 'erstellen durchfuehren verursachen kuerzen-text pleonasmus rohfassung',
    x: [
      W('text_correction', "Revise this paragraph (keep 60–90 words): replace vague verbs, remove redundancy, use at least two prefixed verbs. Text: 'In unserem Projekt haben wir eine Umfrage gemacht. Wir haben über die Ergebnisse gesprochen. Dabei haben wir gemerkt, dass wir uns bei einer Zahl falsch gerechnet hatten. Wir haben den Fehler weggemacht und den Bericht besser gemacht. Viele Leute haben auf die Umfrage geantwortet, so ungefähr etwa 300. Das Ergebnis ist, dass die meisten mit dem Angebot zufrieden sind, aber manche Sachen besser werden müssen.' // Bu paragrafı düzeltin (60–90 sözcük). // Revidirajte ovaj pasus (60–90 riječi).", 60, 90, ['vocabulary', 'clarity', 'grammar', 'task'],
        'Im Rahmen unseres Projekts führten wir eine Umfrage durch, die rund 300 Personen beantworteten. Bei der Besprechung der Ergebnisse stellten wir fest, dass wir uns bei einer Zahl verrechnet hatten. Wir berichtigten den Fehler und überarbeiteten den Bericht. Das Ergebnis: Die meisten Befragten sind mit dem Angebot zufrieden, wünschen sich jedoch Verbesserungen bei den Öffnungszeiten und der Beratung.',
        ["no 'machen' // 'machen' yok // bez 'machen'", "two prefixed verbs // iki önekli fiil // dva prefiksirana glagola", "no double hedges // çift temkin yok // bez dvostrukih ograda"]),
    ],
  },
  10: {
    i: "Review: precision. // Tekrar: kesinlik. // Ponavljanje: preciznost.",
    g: ['de-g-verb-prefixes', "Separable (stressed: ánrufen, ich rufe an) vs. inseparable (unstressed: verstéhen, ich verstehe); durch-, über-, um-, unter- can be both. // Ayrılan ve ayrılmayan önekler. // Odvojivi i neodvojivi prefiksi.",
      [['Er übersetzt den Text. – Der Fährmann setzt uns über.', "He translates the text. – The ferryman takes us across. // Metni çeviriyor. – Kayıkçı bizi karşıya geçiriyor. // On prevodi tekst. – Skeledžija nas prevozi preko."]]],
    r: 'anmerken erwaehnen einraeumen-zugeben beteuern unterstellen bepflanzen beliefern bewohnen weitschweifig fuellsel zerreden erkaempfen missachten entlasten redigieren erstellen durchfuehren verursachen ablegen-pruefung vornehmen-aenderung',
    x: [
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Firma hat die Kunden pünktlich beliefert.', 'Die Firma hat die Kunden pünktlich gebeliefert.', 'Die Firma hat an die Kunden pünktlich beliefert.'], 0),
      Z('multiple_blanks', 'Nach langer Diskussion ___ der Vorstand Änderungen am Plan ___.', [['nahm', ['nahm', 'machte', 'führte']], ['vor', ['vor', 'durch', 'an']]]),
      M('definition_matching', [['weitschweifig', 'zu ausführlich, umständlich'], ['zerreden', 'so lange diskutieren, bis nichts mehr bleibt'], ['unterstellen', 'jemandem etwas Negatives zuschreiben'], ['entlasten', 'von einer Last befreien']]),
      O('word_ordering', 'Bilden Sie den Satz.', 'Die Ärztin || hat || den Patienten || sofort || behandelt.'),
    ],
  },
};
