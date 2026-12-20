const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Narrator, character, plot, motif: the vocabulary of prose analysis. // Anlatıcı, karakter, olay örgüsü, motif: düzyazı çözümlemesinin sözcükleri. // Pripovjedač, lik, radnja, motiv: vokabular analize proze.",
    v: [
      n('Erzähler', 'm', 'die Erzähler', "narrator // anlatıcı // pripovjedač"),
      n('Figur', 'f', 'die Figuren', "character (in fiction) // karakter, kişi // lik", { id: 'figur-literatur' }),
      n('Protagonistin', 'f', 'die Protagonistinnen', "protagonist (female) // başkahraman (kadın) // protagonistkinja", { n: "masc.: der Protagonist // eril: der Protagonist // muški rod: der Protagonist" }),
      n('Motiv', 'n', 'die Motive', "motif // motif // motiv", { id: 'motiv-literatur' }),
      n('Leitmotiv', 'n', 'die Leitmotive', "leitmotif, recurring theme // ana motif // lajtmotiv"),
      n('Kurzgeschichte', 'f', 'die Kurzgeschichten', "short story // kısa öykü // kratka priča"),
      n('Novelle', 'f', 'die Novellen', "novella // uzun öykü, novella // novela"),
      n('Rückblende', 'f', 'die Rückblenden', "flashback // geriye dönüş // retrospekcija|flešbek"),
      n('Schauplatz', 'm', 'die Schauplätze', "setting, scene // olay yeri // mjesto radnje"),
      w('offenes Ende', 'phrase', "open ending // açık son // otvoren kraj", { id: 'offenes-ende' }),
    ],
    r: 'handlung roman pointe',
    s: [
      s('Die Kurzgeschichte beginnt unvermittelt und endet offen – typisch für die Gattung.', "The short story begins abruptly and ends openly – typical of the genre. // Kısa öykü aniden başlıyor ve açık biçimde bitiyor – türe özgü. // Kratka priča počinje naglo i završava otvoreno – tipično za žanr.", 'Kurzgeschichte'),
      s('Das Fenster kehrt als Leitmotiv in jedem Kapitel wieder.', "The window recurs as a leitmotif in every chapter. // Pencere her bölümde ana motif olarak yeniden karşımıza çıkıyor. // Prozor se kao lajtmotiv vraća u svakom poglavlju.", 'Leitmotiv'),
    ],
    x: [
      M('definition_matching', [['die Figur', 'eine Person in einem literarischen Text'], ['das Leitmotiv', 'ein Bild oder Satz, der immer wiederkehrt'], ['die Rückblende', 'Sprung in die Vergangenheit der Handlung'], ['der Schauplatz', 'Ort, an dem die Handlung spielt'], ['das offene Ende', 'Schluss ohne eindeutige Auflösung']]),
      K('word_categorization', [['Gattungen', ['Kurzgeschichte', 'Novelle', 'Roman']], ['Elemente eines Textes', ['Figur', 'Schauplatz', 'Motiv']]]),
      C('vocabulary_in_context', 'In der Geschichte erfährt man durch eine ___, was der Vater dreißig Jahre zuvor erlebt hat.', ['Rückblende', 'Rückmeldung', 'Rückfrage'], 0),
    ],
  },
  2: {
    i: "Reading: an original short story written for this course. // Okuma: bu kurs için yazılmış özgün bir kısa öykü. // Čitanje: originalna kratka priča napisana za ovaj kurs.",
    v: [w('unvermittelt', 'adjective', "abrupt, sudden // ani, birden // nagao|iznenadan"), n('Schweigen', 'n', '(kein Plural)', "silence // sessizlik // šutnja|tišina", { id: 'schweigen-nomen' }), w('beiläufig', 'adjective', "casual, incidental // laf arasında // usputan")],
    r: 'kurzgeschichte figur-literatur offenes-ende motiv-literatur',
    rd: rd('Die Thermoskanne (Kurzgeschichte, für diesen Kurs geschrieben)', 'story', `
Der Zug hatte schon zwanzig Minuten Verspätung, als der alte Mann gegenüber seine Thermoskanne auspackte. Sie war grün, verbeult, mit einem Aufkleber, der längst unleserlich geworden war. Lena sah von ihrem Laptop auf.

„Auch einen?“, fragte er und hielt ihr einen Plastikbecher hin. Den Becher zögernd entgegennehmend, merkte sie, dass sie seit dem Morgen nichts getrunken hatte.

Der Tee war zu süß. Sie sagte nichts.

„Meine Frau hat ihn immer so gemacht“, sagte der Mann beiläufig, als hätte er ihren Gesichtsausdruck gelesen. „Ich habe es nie geschafft, weniger Zucker zu nehmen. Sechsundvierzig Jahre Gewohnheit.“

Draußen zogen Felder vorbei, braun und nass. Lena klappte den Laptop zu. Auf dem Bildschirm hatte eine Mail gestanden, die sie seit einer Stunde nicht abschickte. Drei Sätze an ihre Schwester, mit der sie seit dem Begräbnis ihres Vaters nicht mehr gesprochen hatte.

„Fahren Sie nach Hause?“, fragte der Mann.

„Ich weiß es nicht genau“, sagte Lena, und erst als sie es gesagt hatte, merkte sie, dass es stimmte.

Er nickte, als sei das eine ganz normale Antwort. Dann schraubte er die Kanne zu, langsam, mit beiden Händen.

In Hannover stieg er aus. Den Becher noch in der Hand haltend, sah Lena ihm nach, bis er im Gedränge verschwunden war. Dann öffnete sie den Laptop wieder.`,
      [['verbeult', "dented // göçük // ulubljen"], ['unleserlich', "illegible // okunaksız // nečitljiv"], ['entgegennehmen', "to accept, take // almak, kabul etmek // primiti|uzeti"], ['das Begräbnis', "funeral // cenaze // sahrana|pogreb"], ['das Gedränge', "crowd, throng // kalabalık, izdiham // gužva"]],
      [
        q('main_idea', 'Worum geht es in der Geschichte im Kern?', ['Eine kurze Begegnung im Zug bringt Lena dazu, über den Kontakt zu ihrer Schwester nachzudenken.', 'Ein alter Mann verkauft Tee im Zug.', 'Lena verpasst ihren Zug.'], 0),
        q('specific_information', 'Warum ist der Tee so süß?', ['Die verstorbene Frau des Mannes hat ihn immer so gemacht; er hat die Gewohnheit beibehalten.', 'Der Mann mag keinen Tee.', 'Lena hat Zucker hineingetan.'], 0),
        q('mc_comprehension', 'Was bedeutet Lenas Antwort „Ich weiß es nicht genau“ für die Figur?', ['Sie merkt, dass sie unsicher ist, wohin sie gehört.', 'Sie hat ihr Ticket verloren.', 'Sie kennt den Fahrplan nicht.'], 0),
        TF('Am Ende wird ausdrücklich gesagt, dass Lena die Mail abschickt.', false),
        q('contextual_vocabulary', 'Was suggeriert das Ende „Dann öffnete sie den Laptop wieder“?', ['Lena wird die Mail an ihre Schwester vielleicht doch abschicken – das Ende bleibt offen.', 'Lena arbeitet einfach weiter.', 'Der Laptop ist kaputt.'], 0),
      ]),
    x: [
      K('word_categorization', [['typisch für die Kurzgeschichte', ['unvermittelter Anfang', 'Alltagssituation', 'offenes Ende']], ['eher untypisch', ['lange Vorgeschichte', 'viele Schauplätze', 'ausführliche Erklärung am Schluss']]]),
      C('main_idea', 'Welche Funktion hat die Thermoskanne?', ['Sie ist ein Dingsymbol für Erinnerung, Verlust und Gewohnheit.', 'Sie ist nur Dekoration.', 'Sie zeigt, dass der Zug Verspätung hat.'], 0),
    ],
  },
  3: {
    i: "Participial clauses (1): Den Brief in der Hand haltend, stand sie am Fenster. // Ortaç cümleleri (1): Den Brief in der Hand haltend, stand sie am Fenster. // Participske konstrukcije (1): Den Brief in der Hand haltend, stand sie am Fenster.",
    g: ['de-g-participial-clauses', "Participle I + objects/adverbials at the start: simultaneous action of the main-clause subject. The participle stands at the end of its group. // Ortaç I öbeği: ana cümle öznesinin eşzamanlı eylemi. // Skupina s participom I: istovremena radnja subjekta glavne rečenice.",
      [['Nervös auf die Uhr blickend, wartete er auf den Anruf.', "Glancing nervously at the clock, he waited for the call. // Gergin bir şekilde saate bakarak telefonu bekledi. // Nervozno gledajući na sat, čekao je poziv."]]],
    v: [w('zögernd', 'adjective', "hesitant(ly) // tereddütle // oklijevajući|neodlučno"), vb('nachsehen', 'sieht nach|sah nach|hat nachgesehen', "to look after (someone leaving), follow with one's eyes // arkasından bakmak // gledati za nekim", { id: 'nachsehen-blick' })],
    x: [
      I('sentence_transformation', 'Partizipialsatz: Während sie leise ein Lied summte, ging sie durch den Park.', ['Leise ein Lied summend, ging sie durch den Park.', 'Ein Lied leise summend, ging sie durch den Park.']),
      O('word_ordering', 'Bilden Sie den Satz.', 'Die || Hände || in || den || Taschen || vergraben, || stand || er || an || der || Haltestelle'),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Den Koffer hinter sich herziehend, eilte sie zum Gleis.', 'Herziehend den Koffer hinter sich, eilte sie zum Gleis.', 'Den Koffer hinter sich herziehend, eilte zum Gleis sie.'], 0),
      I('sentence_transformation', 'Nebensatz: Laut lachend verließ er das Büro.', ['Während er laut lachte, verließ er das Büro.', 'Er lachte laut, als er das Büro verließ.', 'Er verließ laut lachend das Büro.']),
    ],
  },
  4: {
    i: "First-person and omniscient narrators: narrative perspective. // Birinci tekil şahıs ve her şeyi bilen anlatıcı: anlatı bakış açısı. // Pripovjedač u prvom licu i sveznajući pripovjedač: perspektiva pripovijedanja.",
    v: [
      n('Ich-Erzähler', 'm', 'die Ich-Erzähler', "first-person narrator // birinci tekil şahıs anlatıcı // pripovjedač u prvom licu"),
      w('auktorial', 'adjective', "omniscient (narrator) // her şeyi bilen (anlatıcı) // auktorijalni|sveznajući"),
      w('personal', 'adjective', "figural, third-person limited (narrator) // kişisel (anlatıcı) // personalni (pripovjedač)", { id: 'personal-erzaehler' }),
      n('Erzählperspektive', 'f', 'die Erzählperspektiven', "narrative perspective // anlatı bakış açısı // perspektiva pripovijedanja"),
      n('innerer Monolog', 'm', 'die inneren Monologe', "interior monologue // iç monolog // unutrašnji monolog", { id: 'innerer-monolog' }),
      n('erlebte Rede', 'f', '(kein Plural)', "free indirect speech // serbest dolaylı anlatım // slobodni neupravni govor", { id: 'erlebte-rede' }),
      n('Erzählzeit', 'f', '(kein Plural)', "narrating time (time to read) // anlatma süresi // vrijeme pripovijedanja"),
      n('erzählte Zeit', 'f', '(kein Plural)', "narrated time (time span of the story) // anlatılan süre // ispripovijedano vrijeme", { id: 'erzaehlte-zeit' }),
    ],
    s: [
      s('Ein auktorialer Erzähler weiß mehr als die Figuren und kommentiert das Geschehen.', "An omniscient narrator knows more than the characters and comments on the action. // Her şeyi bilen anlatıcı karakterlerden fazlasını bilir ve olayları yorumlar. // Auktorijalni pripovjedač zna više od likova i komentariše radnju.", 'auktorialer'),
      s('Die erzählte Zeit umfasst nur eine Zugfahrt, die Erzählzeit wenige Minuten.', "The narrated time covers only one train journey, the narrating time a few minutes. // Anlatılan süre yalnızca bir tren yolculuğunu, anlatma süresi birkaç dakikayı kapsıyor. // Ispripovijedano vrijeme obuhvata samo jednu vožnju vozom, vrijeme pripovijedanja nekoliko minuta.", 'Erzählzeit'),
    ],
    x: [
      K('word_categorization', [['Ich-Erzähler', ['Ich wusste nicht, was ich sagen sollte.']], ['auktorialer Erzähler', ['Sie ahnte nicht, dass sie ihn nie wiedersehen würde.']], ['personaler Erzähler / erlebte Rede', ['Lena sah aus dem Fenster. Warum hatte sie die Mail nicht abgeschickt?']]]),
      C('correct_sentence_selection', 'Aus welcher Perspektive ist „Die Thermoskanne“ (Lektion 2) erzählt?', ['personal: in der 3. Person, nah an Lenas Wahrnehmung', 'als Ich-Erzählung des alten Mannes', 'auktorial mit vielen Kommentaren'], 0),
      M('definition_matching', [['der innere Monolog', 'Gedanken einer Figur in der 1. Person, ohne Anführungszeichen'], ['die erlebte Rede', 'Gedanken einer Figur in der 3. Person und im Präteritum'], ['die Erzählzeit', 'Zeit, die man zum Lesen braucht'], ['die erzählte Zeit', 'Zeitraum, über den sich die Handlung erstreckt']]),
      I('sentence_transformation', 'Formen Sie in erlebte Rede um: Sie dachte: „Warum habe ich nicht angerufen?“', ['Warum hatte sie nicht angerufen?']),
    ],
  },
  5: {
    i: "Participial clauses (2): In Berlin angekommen, … → Als er in Berlin angekommen war, … // Ortaç cümleleri (2): In Berlin angekommen, … // Participske konstrukcije (2): In Berlin angekommen, …",
    g: ['de-g-participial-clauses', "Participle II groups express a completed action or a passive meaning. When resolving them, choose the fitting conjunction: als/nachdem, weil, obwohl. // Ortaç II öbekleri tamamlanmış eylem ya da edilgen anlam bildirir. // Skupine s participom II izražavaju završenu radnju ili pasivno značenje.",
      [['Vom Erfolg ermutigt, schrieb sie einen zweiten Roman.', "Encouraged by the success, she wrote a second novel. // Başarıdan cesaret alarak ikinci bir roman yazdı. // Ohrabrena uspjehom, napisala je drugi roman."]]],
    v: [w('ermutigt', 'adjective', "encouraged // cesaretlenmiş // ohrabren"), w('streng genommen', 'phrase', "strictly speaking // kesin konuşmak gerekirse // strogo uzevši")],
    s: [s('Streng genommen ist die Erzählung eher eine Novelle als eine Kurzgeschichte.', "Strictly speaking, the story is more a novella than a short story. // Kesin konuşmak gerekirse anlatı kısa öyküden çok bir novelladır. // Strogo uzevši, ova pripovijetka je prije novela nego kratka priča.", 'Streng')],
    x: [
      I('sentence_transformation', 'Partizipialsatz: Nachdem sie aus dem Urlaub zurückgekehrt war, fand sie einen Brief vor.', ['Aus dem Urlaub zurückgekehrt, fand sie einen Brief vor.']),
      I('sentence_transformation', 'Nebensatz mit „obwohl“: Von allen gewarnt, unterschrieb er den Vertrag.', ['Obwohl er von allen gewarnt worden war, unterschrieb er den Vertrag.', 'Obwohl alle ihn gewarnt hatten, unterschrieb er den Vertrag.', 'Obwohl er von allen gewarnt wurde, unterschrieb er den Vertrag.']),
      Z('multiple_blanks', 'Zu Hause ___ (ankommen), zog sie die nassen Schuhe aus. Vom Regen völlig ___ (durchnässen), stellte sie sich unter die Dusche.', [['angekommen', ['angekommen', 'ankommend', 'anzukommen']], ['durchnässt', ['durchnässt', 'durchnässend', 'durchzunässen']]]),
      C('correct_sentence_selection', 'Was bedeutet „Durch den Lärm geweckt, stand er auf“?', ['Weil er durch den Lärm geweckt worden war, stand er auf.', 'Obwohl er den Lärm machte, stand er auf.', 'Während er Lärm machte, stand er auf.'], 0),
    ],
  },
  6: {
    i: "Listening: an interview with a (fictional) author about her writing. // Dinleme: (kurgusal) bir yazarla yazma süreci hakkında röportaj. // Slušanje: intervju s (izmišljenom) autoricom o pisanju.",
    v: [n('Schreibprozess', 'm', 'die Schreibprozesse', "writing process // yazma süreci // proces pisanja"), n('Schreibblockade', 'f', 'die Schreibblockaden', "writer's block // yazar tıkanıklığı // spisateljska blokada"), n('Lektorin', 'f', 'die Lektorinnen', "editor (publishing) // editör (yayınevi) // lektorica|urednica")],
    r: 'figur-literatur erzaehlperspektive ich-erzaehler',
    d: dl("Im Gespräch mit einer Autorin // Bir yazarla sohbet // Razgovor s autoricom", "A radio interview with novelist Dragana Weiß (fictional), whose debut novel tells a family story between Mostar and Stuttgart. // Romancı Dragana Weiß (kurgusal) ile radyo röportajı; ilk romanı Mostar ile Stuttgart arasında geçen bir aile hikâyesi anlatıyor. // Radijski intervju sa spisateljicom Draganom Weiß (izmišljena), čiji prvi roman priča porodičnu priču između Mostara i Stuttgarta.", [
      ['Moderator', 'Frau Weiß, Ihr Roman wird aus der Sicht von drei Frauen erzählt – Großmutter, Mutter, Tochter. Warum diese Form?', "Ms Weiß, your novel is told from the perspective of three women – grandmother, mother, daughter. Why this form? // Weiß Hanım, romanınız üç kadının bakış açısından anlatılıyor – büyükanne, anne, kız. Neden bu biçim? // Gospođo Weiß, vaš roman je ispričan iz perspektive tri žene – bake, majke, kćerke. Zašto ta forma?"],
      ['Frau Weiß', 'Weil jede Generation eine andere Wahrheit über dieselben Ereignisse hat. Ein auktorialer Erzähler hätte entschieden, wer recht hat. Das wollte ich nicht. Die Leser sollen die Lücken zwischen den Stimmen selbst füllen.', "Because each generation has a different truth about the same events. An omniscient narrator would have decided who is right. I didn't want that. Readers should fill the gaps between the voices themselves. // Çünkü her kuşağın aynı olaylar hakkında farklı bir gerçeği var. Her şeyi bilen bir anlatıcı kimin haklı olduğuna karar verirdi. Bunu istemedim. Sesler arasındaki boşlukları okurlar kendileri doldurmalı. // Jer svaka generacija ima drugačiju istinu o istim događajima. Sveznajući pripovjedač bi odlučio ko je u pravu. To nisam htjela. Čitaoci trebaju sami popuniti praznine između glasova."],
      ['Moderator', 'Wie viel von Ihnen selbst steckt in der Tochter?', "How much of yourself is in the daughter? // Kızda sizden ne kadar var? // Koliko vas same ima u kćerki?"],
      ['Frau Weiß', 'Das werde ich oft gefragt. Ehrlich gesagt: weniger, als man denkt. Natürlich kenne ich das Gefühl, zwischen zwei Sprachen zu leben. Aber die Figur hat sich beim Schreiben verselbstständigt – irgendwann hat sie Dinge getan, die ich nie tun würde.', "I'm often asked that. Honestly: less than people think. Of course I know the feeling of living between two languages. But the character took on a life of her own while I was writing – at some point she did things I would never do. // Bunu sık sık soruyorlar. Açıkçası: sanıldığından az. Elbette iki dil arasında yaşama hissini biliyorum. Ama karakter yazarken bağımsızlaştı – bir noktada benim asla yapmayacağım şeyler yaptı. // To me često pitaju. Iskreno: manje nego što se misli. Naravno da znam taj osjećaj života između dva jezika. Ali lik se tokom pisanja osamostalio – u jednom trenutku je radila stvari koje ja nikad ne bih uradila."],
      ['Moderator', 'Hatten Sie beim Schreiben eine Schreibblockade?', "Did you have writer's block while writing? // Yazarken tıkandığınız oldu mu? // Jeste li tokom pisanja imali blokadu?"],
      ['Frau Weiß', 'Eine lange, ja. Fast ein Jahr. Geholfen hat meine Lektorin. Sie sagte: Schreib nicht das Buch, schreib nur die nächste Szene. Mit diesem Satz im Kopf habe ich weitergemacht.', "A long one, yes. Almost a year. My editor helped. She said: don't write the book, just write the next scene. With that sentence in my head I carried on. // Uzun bir tane, evet. Neredeyse bir yıl. Editörüm yardımcı oldu. 'Kitabı yazma, sadece bir sonraki sahneyi yaz' dedi. Bu cümleyle devam ettim. // Dugu, da. Skoro godinu dana. Pomogla mi je lektorica. Rekla je: ne piši knjigu, piši samo sljedeću scenu. S tom rečenicom u glavi nastavila sam."],
    ]),
    x: [
      C('extended_listening', 'Warum hat die Autorin keinen auktorialen Erzähler gewählt?', ['Er hätte entschieden, wer recht hat; die Leser sollen die Lücken selbst füllen.', 'Weil er zu schwer zu schreiben ist.', 'Weil ihr Verlag es verboten hat.'], 0),
      C('extended_listening', 'Was half gegen die Schreibblockade?', ['der Rat, nur die nächste Szene zu schreiben', 'eine lange Reise', 'ein neuer Computer'], 0),
      C('speaker_intention', 'Was meint die Autorin mit „Die Figur hat sich verselbstständigt“?', ['Die Figur entwickelte beim Schreiben eine Eigenlogik, die die Autorin selbst überraschte.', 'Die Figur ist ein echter Mensch.', 'Sie hat die Figur gestrichen.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Schreib nicht das Buch, schreib nur die nächste Szene.'], { audio: 'Schreib nicht das Buch, schreib nur die nächste Szene.' }),
    ],
  },
  7: {
    i: "Reading: an extract from a novel (original text, written for this course). // Okuma: bir romandan bölüm (bu kurs için yazılmış özgün metin). // Čitanje: odlomak iz romana (originalni tekst napisan za ovaj kurs).",
    g: ['de-g-participial-clauses', "Literary prose uses participial clauses to compress description and keep the narrative flowing. // Edebî düzyazı betimlemeyi yoğunlaştırmak için ortaç cümleleri kullanır. // Književna proza koristi participske konstrukcije da sažme opis.",
      [['Die Stirn an die kalte Scheibe gelehnt, zählte sie die Lichter im Tal.', "Her forehead leaning against the cold pane, she counted the lights in the valley. // Alnını soğuk cama dayamış, vadideki ışıkları sayıyordu. // Naslonivši čelo na hladno staklo, brojala je svjetla u dolini."]]],
    v: [n('Romanauszug', 'm', 'die Romanauszüge', "extract from a novel // roman bölümü // odlomak iz romana"), w('verwittert', 'adjective', "weathered // yıpranmış // izlizan|izložen zubu vremena")],
    r: 'rueckblende schauplatz erlebte-rede',
    rd: rd('Das Haus am Hang (Romanauszug, für diesen Kurs geschrieben)', 'story', `
Hinweis: Der Text ist ein eigens geschriebener Übungstext im Stil eines Romanauszugs; Roman und Autorin existieren nicht.

Als Mara den Schlüssel im Schloss drehte, wusste sie schon, dass die Tür klemmen würde. Sie hatte immer geklemmt, auch damals, als ihr Großvater sie mit der Schulter aufgedrückt und dabei leise geflucht hatte, in einer Sprache, die sie als Kind nur halb verstand.

Das Haus roch nach Staub und kaltem Holz. Die Fensterläden geschlossen, lag die Küche im Halbdunkel. Mara stellte die Tasche ab und blieb stehen. Auf dem Tisch stand noch die Zuckerdose mit dem abgeschlagenen Henkel, daneben ein Stapel verwitterter Zeitungen, sorgfältig gefaltet, als hätte jemand vorgehabt, sie noch zu lesen.

Zwanzig Jahre. Hatte sich wirklich nichts verändert? Oder hatte sie nur vergessen, wie klein alles war?

Sie öffnete die Läden. Licht fiel herein, weiß und hart, und mit ihm kam das Tal: die Terrassen mit den Weinstöcken, die Straße, die sich in Serpentinen nach unten wand, und ganz hinten, kaum zu erkennen, der Fluss. Ihr Großvater hatte behauptet, man könne ihn bei Westwind hören. Sie hatte ihm nie geglaubt.

Jetzt, die Hände auf das rissige Fensterbrett gestützt, lauschte sie. Nichts. Nur eine Fliege, die gegen das Glas stieß, wieder und wieder.

Und dann, ganz leise, doch – ein Rauschen.`,
      [['klemmen', "to stick, jam // sıkışmak // zapinjati|zaglaviti se"], ['der Fensterladen', "shutter // panjur // škura|kapak prozora"], ['der Henkel', "handle (of a cup) // kulp // drška"], ['sich winden', "to wind, meander // kıvrılmak // vijugati"], ['lauschen', "to listen intently // kulak kesilmek // osluškivati"]],
      [
        q('main_idea', 'Was wird in dem Auszug dargestellt?', ['Mara kehrt nach zwanzig Jahren in das Haus ihres Großvaters zurück, und Erinnerungen werden lebendig.', 'Mara kauft ein neues Haus.', 'Mara repariert eine Tür.'], 0),
        q('specific_information', 'Was hatte der Großvater über den Fluss behauptet?', ['Man könne ihn bei Westwind hören.', 'Er sei gefährlich.', 'Er sei ausgetrocknet.'], 0),
        q('mc_comprehension', 'Welche Funktion hat die Frage „Hatte sich wirklich nichts verändert?“', ['Es ist erlebte Rede: Wir erfahren Maras Gedanken.', 'Der Erzähler stellt dem Leser eine Quizfrage.', 'Es ist ein Zitat des Großvaters.'], 0),
        TF('Am Ende ist eindeutig klar, dass Mara den Fluss hört.', false),
        q('contextual_vocabulary', '„Die Fensterläden geschlossen, lag die Küche im Halbdunkel.“ Wie lässt sich der Partizipialsatz auflösen?', ['Weil die Fensterläden geschlossen waren, …', 'Obwohl die Fensterläden geschlossen wurden, …', 'Nachdem sie die Fensterläden schließen wollte, …'], 0),
      ]),
    x: [
      K('word_categorization', [['Gegenwart der Handlung', ['Mara dreht den Schlüssel.', 'Sie öffnet die Läden.']], ['Rückblende / Erinnerung', ['Der Großvater drückte die Tür mit der Schulter auf.', 'Er behauptete, man könne den Fluss hören.']]]),
    ],
  },
  8: {
    i: "Culture: from Kafka to today – milestones of German-language prose. // Kültür: Kafka'dan bugüne – Almanca düzyazının dönüm noktaları. // Kultura: od Kafke do danas – prekretnice proze na njemačkom jeziku.",
    c: "German-language literature includes writers from Germany, Austria, Switzerland and beyond – Kafka wrote in German in Prague, Herta Müller grew up in the German-speaking minority in Romania. // Almanca edebiyat Almanya, Avusturya, İsviçre ve ötesinden yazarları kapsar. // Književnost na njemačkom jeziku uključuje pisce iz Njemačke, Austrije, Švicarske i šire.",
    v: [n('Gattung', 'f', 'die Gattungen', "genre // tür // žanr|rod"), w('kafkaesk', 'adjective', "Kafkaesque // Kafkaesk // kafkijanski"), n('Nachkriegsliteratur', 'f', '(kein Plural)', "post-war literature // savaş sonrası edebiyat // poslijeratna književnost")],
    rd: rd('Von Kafka bis heute', 'culture', `
Wenn eine Situation absurd, bedrohlich und bürokratisch undurchschaubar ist, nennt man sie im Deutschen – und in vielen anderen Sprachen – „kafkaesk“. Das Wort geht auf Franz Kafka zurück, der 1883 in Prag geboren wurde und auf Deutsch schrieb. In seiner Erzählung „Die Verwandlung“ erwacht der Handlungsreisende Gregor Samsa eines Morgens als riesiges Ungeziefer. Kafka veröffentlichte zu Lebzeiten nur wenig; viele seiner Texte, darunter die Romane „Der Process“ und „Das Schloss“, erschienen erst nach seinem Tod 1924, weil sein Freund Max Brod sie entgegen Kafkas Wunsch nicht vernichtete.

Ein anderer Wendepunkt war die Zeit nach 1945. Junge Autoren wie Wolfgang Borchert oder Heinrich Böll suchten nach einer neuen, nüchternen Sprache für die Erfahrungen von Krieg und Zerstörung. Die Kurzgeschichte, beeinflusst von amerikanischen Vorbildern, wurde in dieser Zeit zu einer prägenden Gattung. Böll erhielt 1972 den Literaturnobelpreis.

Die deutschsprachige Literatur war dabei nie auf Deutschland beschränkt. Mit Elfriede Jelinek (2004) und Peter Handke (2019) wurden zwei österreichische Schriftsteller mit dem Nobelpreis ausgezeichnet; Herta Müller (2009) wuchs in der deutschsprachigen Minderheit in Rumänien auf. Heute prägen viele Autorinnen und Autoren mit Migrationsgeschichte die Literaturszene und erweitern die Frage, was „deutsche“ Literatur eigentlich ist.`,
      [['undurchschaubar', "impenetrable, opaque // içinden çıkılmaz // neproziran"], ['der Handlungsreisende', "travelling salesman // gezgin satıcı // trgovački putnik"], ['das Ungeziefer', "vermin // haşere // gamad|štetočina"], ['zu Lebzeiten', "during one's lifetime // sağlığında // za života"], ['nüchtern', "sober, matter-of-fact // yalın, ölçülü // trijezan|suzdržan"]],
      [
        q('main_idea', 'Was ist das Thema des Textes?', ['wichtige Stationen und Autoren der deutschsprachigen Prosa seit Kafka', 'die Geschichte Prags', 'wie man einen Nobelpreis bekommt'], 0),
        q('specific_information', 'Warum sind viele Werke Kafkas erhalten?', ['Max Brod vernichtete sie nicht, obwohl Kafka es sich gewünscht hatte.', 'Kafka veröffentlichte sie alle selbst.', 'Sie wurden in einem Archiv gefunden.'], 0),
        q('mc_comprehension', 'Was kennzeichnete die Literatur nach 1945?', ['die Suche nach einer nüchternen Sprache für Kriegserfahrungen', 'lange historische Romane', 'Gedichte über die Natur'], 0),
        TF('Laut Text ist deutschsprachige Literatur auf Deutschland beschränkt.', false),
      ]),
    x: [
      M('word_matching', [['Franz Kafka', '„Die Verwandlung“'], ['Heinrich Böll', 'Nobelpreis 1972'], ['Elfriede Jelinek', 'österreichische Nobelpreisträgerin 2004'], ['Herta Müller', 'aufgewachsen in Rumänien']]),
      P('answer_spoken_question', { q: 'Kennen Sie ein Werk der deutschsprachigen Literatur – oder einen Autor bzw. eine Autorin aus Ihrem Land, der/die auch auf Deutsch gelesen wird? Erzählen Sie kurz davon.', model: 'Ich habe in der Schule „Die Verwandlung“ von Kafka gelesen, allerdings in Übersetzung. Mich hat beeindruckt, wie nüchtern das Unglaubliche erzählt wird: Gregor ist ein Käfer, und seine erste Sorge ist, dass er den Zug zur Arbeit verpasst. Das ist absurd und gleichzeitig sehr traurig.' }),
    ],
  },
  9: {
    i: "Writing: a literary interpretation of a short story. // Yazma: bir kısa öykünün edebî yorumu. // Pisanje: književna interpretacija kratke priče.",
    g: ['de-g-participial-clauses', "Interpretations combine present-tense analysis with quotations; participial phrases help to describe briefly: Von der Begegnung bewegt, öffnet Lena den Laptop wieder. // Yorumlar şimdiki zamanla yazılır; ortaç öbekleri kısa betimleme sağlar. // Interpretacije se pišu u prezentu; participske skupine omogućuju sažet opis.",
      [['Von der Begegnung berührt, öffnet Lena am Ende den Laptop wieder.', "Moved by the encounter, Lena opens the laptop again at the end. // Karşılaşmadan etkilenen Lena sonunda laptopu yeniden açıyor. // Dirnuta susretom, Lena na kraju ponovo otvara laptop."]]],
    v: [n('Deutung', 'f', 'die Deutungen', "interpretation, reading // yorum // tumačenje"), w('sich deuten lassen', 'phrase', "can be interpreted // yorumlanabilir // dati se protumačiti")],
    r: 'kurzgeschichte figur-literatur offenes-ende motiv-literatur erzaehlperspektive erlebte-rede',
    x: [
      W('essay', "Write an interpretation (200–250 words) of the short story 'Die Thermoskanne' (lesson 2): introduction (title, genre, topic), short summary, analysis (narrative perspective, the thermos flask as a symbol, the dialogue, the open ending), your interpretation, conclusion. Use the present tense, at least two short quotations and two participial clauses. // 'Die Thermoskanne' öyküsünün yorumunu yazın (200–250 sözcük). Şimdiki zaman, en az iki kısa alıntı ve iki ortaç yapısı kullanın. // Napišite interpretaciju (200–250 riječi) kratke priče 'Die Thermoskanne'. Koristite prezent, barem dva kratka citata i dvije participske konstrukcije.", 200, 250, ['structure', 'coherence', 'vocabulary', 'grammar', 'task'],
        'Die Kurzgeschichte „Die Thermoskanne“ handelt von einer flüchtigen Begegnung zwischen einer jungen Frau und einem älteren Mann in einem verspäteten Zug. Im Mittelpunkt steht die Frage, wie ein kleiner Moment der Nähe einen inneren Wendepunkt auslösen kann.\n\nLena, die Protagonistin, sitzt mit ihrem Laptop im Zug; eine Mail an ihre Schwester, mit der sie seit dem Begräbnis des Vaters keinen Kontakt hat, schickt sie nicht ab. Ein Mann bietet ihr Tee an und erzählt beiläufig von seiner verstorbenen Frau. Nachdem er ausgestiegen ist, öffnet Lena den Laptop wieder.\n\nErzählt wird personal, nah an Lenas Wahrnehmung. Ihre Gefühle werden kaum benannt, sondern über Details angedeutet: „Der Tee war zu süß. Sie sagte nichts.“ Die Thermoskanne fungiert als Dingsymbol: Verbeult und alt, steht sie für eine Beziehung, die über den Tod hinaus im Alltag weiterlebt („Sechsundvierzig Jahre Gewohnheit“).\n\nDer Mann wird so zum Gegenbild Lenas: Er hält an der Verbindung zu einem Menschen fest, den er verloren hat, während Lena eine lebende Schwester meidet. Von dieser Begegnung bewegt, scheint sie ihre eigene Lage zu erkennen – darauf deutet ihre Antwort „Ich weiß es nicht genau“ hin.\n\nDas offene Ende lässt sich so deuten, dass Lena den ersten Schritt zur Versöhnung wagen wird. Gewissheit gibt der Text jedoch nicht; gerade darin liegt seine Stärke.',
        ["present tense throughout // baştan sona şimdiki zaman // sve u prezentu", "short quotations with quotation marks // tırnak içinde kısa alıntılar // kratki citati pod navodnicima", "perspective and symbol analysed // bakış açısı ve simge çözümlendi // analizirani perspektiva i simbol", "interpretation of the ending // sonun yorumu // tumačenje kraja"]),
    ],
  },
  10: {
    i: "Review: literary prose and participial clauses. // Tekrar: edebî düzyazı ve ortaç cümleleri. // Ponavljanje: književna proza i participske konstrukcije.",
    g: ['de-g-praeteritum', "Narrative prose is written in the Präteritum; participial clauses and erlebte Rede (Präteritum, 3rd person) are typical literary devices. // Anlatı düzyazısı Präteritum'da yazılır. // Pripovjedna proza piše se u Präteritumu.",
      [['Sie schwieg. Hatte er sie überhaupt erkannt?', "She was silent. Had he even recognised her? // Sustu. Onu tanımış mıydı ki? // Šutjela je. Je li je on uopšte prepoznao?"]]],
    r: 'erzaehler figur-literatur leitmotiv kurzgeschichte rueckblende schauplatz offenes-ende auktorial innerer-monolog erlebte-rede erzaehlzeit gattung kafkaesk deutung',
    x: [
      I('sentence_transformation', 'Partizipialsatz: Weil er von der langen Fahrt erschöpft war, schlief er sofort ein.', ['Von der langen Fahrt erschöpft, schlief er sofort ein.']),
      I('sentence_transformation', 'Partizipialsatz: Während sie den Brief zum dritten Mal las, begann sie zu weinen.', ['Den Brief zum dritten Mal lesend, begann sie zu weinen.']),
      C('correct_sentence_selection', 'Welcher Satz enthält erlebte Rede?', ['Mara blieb stehen. War das wirklich ihr altes Zimmer?', 'Mara sagte: „Das ist mein altes Zimmer.“', 'Ich blieb stehen und sah mich um.'], 0),
      K('word_categorization', [['Erzähltechnik', ['Rückblende', 'innerer Monolog', 'erlebte Rede']], ['Gattung', ['Novelle', 'Kurzgeschichte', 'Roman']]]),
      C('reverse_translation', "flashback // geriye dönüş // retrospekcija", ['die Rückblende', 'der Rückblick', 'die Rückkehr'], 0),
    ],
  },
};
