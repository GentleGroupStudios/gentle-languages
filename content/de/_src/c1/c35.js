const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Critical thinking vocabulary: claim, evidence, conclusion. // Eleştirel düşünme sözcükleri. // Vokabular kritičkog mišljenja.",
    v: [
      n('Behauptung', 'f', 'die Behauptungen', "claim, assertion // iddia // tvrdnja", { id: 'behauptung' }),
      n('Prämisse', 'f', 'die Prämissen', "premise // öncül // premisa"),
      n('Fehlschluss', 'm', 'die Fehlschlüsse', "fallacy, wrong conclusion // yanlış çıkarım, safsata // pogrešan zaključak"),
      w('schlüssig', 'adjective', "logical, coherent // tutarlı, mantıklı // logičan|dosljedan", { id: 'schluessig-argument' }),
      w('stichhaltig belegt', 'phrase', "soundly substantiated // sağlam biçimde kanıtlanmış // valjano potkrijepljen"),
      vb('überprüfen', 'überprüft|überprüfte|hat überprüft', "to verify, check // doğrulamak // provjeriti", { id: 'ueberpruefen' }),
      w('leichtgläubig', 'adjective', "gullible // saf, her şeye inanan // lakovjeran"),
    ],
    r: 'schlussfolgerung hinterfragen skeptisch quelle',
    s: [
      s('Aus richtigen Prämissen kann trotzdem ein Fehlschluss folgen, wenn die Logik nicht stimmt.', "A fallacy can still follow from correct premises if the logic is wrong. // Mantık yanlışsa doğru öncüllerden bile yanlış bir sonuç çıkabilir. // Iz tačnih premisa ipak može slijediti pogrešan zaključak ako logika ne valja.", 'Fehlschluss'),
      s('Wer jede Schlagzeile glaubt, ohne die Quelle zu überprüfen, ist leichtgläubig.', "Anyone who believes every headline without checking the source is gullible. // Kaynağı kontrol etmeden her manşete inanan saftır. // Ko vjeruje svakom naslovu bez provjere izvora, lakovjeran je.", 'leichtgläubig'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Schritte einer kritischen Prüfung.', 'Was genau wird behauptet? || Welche Belege werden angeführt? || Woher stammen die Belege? || Folgt die Schlussfolgerung wirklich aus den Belegen? || Gibt es alternative Erklärungen?'),
      M('definition_matching', [['die Prämisse', 'Voraussetzung eines Arguments'], ['der Fehlschluss', 'logisch falsche Folgerung'], ['schlüssig', 'logisch nachvollziehbar'], ['leichtgläubig', 'glaubt zu schnell alles']]),
      C('scenario_decision', 'Ein Post behauptet: „Ärzte verschweigen dieses Hausmittel!“ Was ist die beste erste Frage?', ['Welche Belege gibt es, und woher stammen sie?', 'Wie viele Likes hat der Post?', 'Ist das Hausmittel teuer?'], 0),
    ],
  },
  2: {
    i: "Reading: storks and births – correlation and causation. // Okuma: leylekler ve doğumlar. // Čitanje: rode i rođenja.",
    g: ['de-g-epistemic-expressions', "Critical texts mark certainty precisely: offenbar, zweifellos, keineswegs, alles andere als. // Eleştirel metinler kesinliği hassas işaretler. // Kritički tekstovi precizno označavaju sigurnost.",
      [['Ein Zusammenhang ist zweifellos vorhanden – ein Beweis für Ursache und Wirkung ist er keineswegs.', "A connection undoubtedly exists – but it is by no means proof of cause and effect. // Bir bağlantı şüphesiz var – ama kesinlikle neden-sonuç kanıtı değil. // Veza nesumnjivo postoji – ali ona nikako nije dokaz uzroka i posljedice."]]],
    v: [n('Scheinkorrelation', 'f', 'die Scheinkorrelationen', "spurious correlation // sahte korelasyon // prividna korelacija"), n('Drittvariable', 'f', 'die Drittvariablen', "confounding variable // üçüncü değişken // treća varijabla"), n('Storch', 'm', 'die Störche', "stork // leylek // roda")],
    r: 'korrelation kausalitaet',
    rd: rd('Störche und Geburten', 'article', `
Es ist eines der berühmtesten Lehrbuchbeispiele der Statistik: In manchen Regionen Europas, in denen viele Störche nisten, werden auch viele Kinder geboren. Zwischen der Zahl der Storchenpaare und der Geburtenzahl lässt sich in bestimmten Datensätzen tatsächlich ein statistischer Zusammenhang nachweisen. Bringt also doch der Storch die Kinder?

Selbstverständlich nicht. Das Beispiel zeigt anschaulich den Unterschied zwischen Korrelation und Kausalität. Zwei Größen können gemeinsam steigen und fallen, ohne dass die eine die andere verursacht. Häufig steckt eine dritte Größe dahinter, die beide beeinflusst – eine sogenannte Drittvariable. Im Fall der Störche könnte das etwa der Grad der Ländlichkeit sein: In ländlichen Gegenden gibt es mehr Lebensraum für Störche, und gleichzeitig waren dort die Familien lange Zeit im Durchschnitt größer.

Manchmal ist der Zusammenhang auch reiner Zufall. Wer genügend Datenreihen miteinander vergleicht, findet zwangsläufig einige, die scheinbar perfekt zusammenpassen – etwa den Käsekonsum eines Landes und die Zahl der Menschen, die sich im Bettlaken verheddern. Solche Scheinkorrelationen sind statistisch zweifellos vorhanden, inhaltlich aber alles andere als bedeutsam.

Im Alltag ist der Fehlschluss von Korrelation auf Kausalität erstaunlich verbreitet. „Kinder, die viel Fernsehen schauen, haben schlechtere Noten“ – also macht Fernsehen dumm? Möglicherweise. Es könnte aber auch umgekehrt sein: Kinder, die in der Schule Schwierigkeiten haben, flüchten sich vielleicht eher vor den Bildschirm. Oder beide Faktoren hängen mit der familiären Situation zusammen.

Wer also eine Schlagzeile der Form „X führt zu Y“ liest, sollte drei Fragen stellen: Wurde ein Zusammenhang nur beobachtet oder in einem Experiment geprüft? Könnte die Richtung umgekehrt sein? Und gibt es eine Drittvariable, die beides erklärt?`,
      [['nisten', "to nest // yuva yapmak // gnijezditi se"], ['zwangsläufig', "inevitably // kaçınılmaz olarak // neizbježno"], ['sich verheddern', "to get tangled up // dolanmak // zaplesti se"], ['sich flüchten', "to escape into // sığınmak // pobjeći (u nešto)"]],
      [
        q('main_idea', 'Was soll das Storchenbeispiel zeigen?', ['Ein statistischer Zusammenhang beweist keine Ursache.', 'Störche bringen tatsächlich Kinder.', 'Statistik ist immer falsch.'], 0),
        q('specific_information', 'Welche Drittvariable nennt der Text als mögliche Erklärung?', ['den Grad der Ländlichkeit', 'das Wetter', 'den Käsekonsum'], 0),
        q('mc_comprehension', 'Welche drei Fragen empfiehlt der Text?', ['Beobachtung oder Experiment? Umgekehrte Richtung? Drittvariable?', 'Wer, wann, wo?', 'Wie teuer, wie schnell, wie sicher?'], 0),
        TF('Laut Text können Scheinkorrelationen auch durch Zufall entstehen.', true),
      ]),
    x: [
      K('word_categorization', [['umgekehrte Kausalität möglich', ['Wer mehr Sport treibt, ist gesünder.', 'Kinder mit schlechten Noten sehen mehr fern.']], ['Drittvariable wahrscheinlich', ['Wenn mehr Eis verkauft wird, gibt es mehr Sonnenbrände.', 'Wo mehr Feuerwehrleute im Einsatz sind, ist der Brandschaden höher.']]]),
    ],
  },
  3: {
    i: "offenbar, anscheinend, scheinbar – similar but different. // Benzer ama farklı. // Slično, ali različito.",
    g: ['de-g-epistemic-expressions', "anscheinend/offenbar = the signs suggest it is true; scheinbar = it only looks so (but isn't). // anscheinend/offenbar = işaretler doğru olduğunu gösteriyor; scheinbar = sadece öyle görünüyor. // anscheinend/offenbar = znakovi ukazuju da je tačno; scheinbar = samo izgleda.",
      [['Er ist scheinbar ruhig – anscheinend ist er sehr nervös.', "He is seemingly calm – apparently he is very nervous. // Görünüşte sakin – anlaşılan çok gergin. // Prividno je miran – izgleda da je vrlo nervozan."]]],
    v: [w('anscheinend', 'adverb', "apparently // görünüşe göre // izgleda|po svemu sudeći"), w('scheinbar', 'adjective', "seemingly (but not really) // görünüşte // prividno"), w('allem Anschein nach', 'phrase', "to all appearances // her şeye bakılırsa // po svemu sudeći")],
    r: 'offenbar',
    x: [
      Z('multiple_blanks', 'Die Lösung war nur ___ einfach – in Wahrheit hatte sie viele Haken. ___ hat niemand die Anleitung gelesen, denn alle haben denselben Fehler gemacht.', [['scheinbar', ['scheinbar', 'anscheinend', 'offenbar']], ['Anscheinend', ['Anscheinend', 'Scheinbar', 'Keineswegs']]]),
      C('correct_sentence_selection', 'Welcher Satz ist im strengen Sinn korrekt?', ['Die Tür ist anscheinend abgeschlossen – sie geht nicht auf.', 'Die Tür ist scheinbar abgeschlossen – sie geht nicht auf.', 'Die Tür ist keineswegs abgeschlossen – sie geht nicht auf.'], 0),
      I('sentence_transformation', 'Mit „allem Anschein nach“: Es sieht so aus, als hätte das Team gewonnen.', ['Allem Anschein nach hat das Team gewonnen.']),
    ],
  },
  4: {
    i: "Listening: a statistics column in the news (fictional radio feature). // Dinleme: haberlerde istatistik. // Slušanje: statistika u vijestima.",
    v: [n('Prozentpunkt', 'm', 'die Prozentpunkte', "percentage point // yüzde puan // procentni poen"), n('Risiko', 'n', 'die Risiken', "risk // risk // rizik", { id: 'risiko-statistik' }), w('irreführend', 'adjective', "misleading // yanıltıcı // obmanjujući")],
    r: 'stichprobe signifikant verzerrung',
    d: dl("Die Unstatistik des Monats // Ayın yanlış istatistiği // Nestatistika mjeseca", "Fictional radio feature modelled on columns that criticise misleading statistics: a statistician explains relative vs. absolute risk. // Yanıltıcı istatistikleri eleştiren köşelerden esinlenen kurgusal radyo programı. // Izmišljena radio-rubrika po uzoru na kolumne koje kritikuju obmanjujuću statistiku.", [
      ['Moderator', 'Diese Woche titelte ein Onlineportal: „Wurst erhöht Krebsrisiko um 18 Prozent!“ Frau Professor Aydın, müssen wir jetzt alle Vegetarier werden?', "This week an online portal headlined: 'Sausage increases cancer risk by 18 per cent!' Professor Aydın, do we all have to become vegetarians now? // Bu hafta bir çevrimiçi portal şu başlığı attı: 'Sucuk kanser riskini yüzde 18 artırıyor!' Profesör Aydın, hepimiz vejetaryen mi olmalıyız? // Ove sedmice jedan portal je naslovio: 'Kobasica povećava rizik od raka za 18 posto!' Profesorice Aydın, moramo li sad svi postati vegetarijanci?"],
      ['Prof. Aydın', 'Nicht so schnell. Die 18 Prozent sind ein relatives Risiko. Das klingt dramatisch, sagt aber allein wenig. Entscheidend ist: 18 Prozent wovon?', "Not so fast. The 18 per cent is a relative risk. It sounds dramatic but on its own says little. What matters is: 18 per cent of what? // O kadar hızlı değil. Yüzde 18 göreli bir risk. Dramatik görünüyor ama tek başına pek bir şey söylemiyor. Önemli olan: neyin yüzde 18'i? // Ne tako brzo. Tih 18 posto je relativni rizik. Zvuči dramatično, ali samo po sebi govori malo. Odlučujuće je: 18 posto od čega?"],
      ['Moderator', 'Und wovon?', "And of what? // Peki neyin? // A od čega?"],
      ['Prof. Aydın', 'Nehmen wir ein vereinfachtes Rechenbeispiel: Wenn von hundert Menschen ohne täglichen Wurstkonsum etwa fünf im Lauf ihres Lebens an einer bestimmten Krebsart erkranken, wären es bei täglichem Konsum knapp sechs. Das absolute Risiko steigt also um etwa einen Prozentpunkt. Das ist keineswegs nichts – aber alles andere als ein Grund zur Panik.', "Let's take a simplified example: if about five in a hundred people without daily sausage consumption develop a certain type of cancer in their lifetime, with daily consumption it would be almost six. So the absolute risk rises by about one percentage point. That's by no means nothing – but anything but a reason to panic. // Basitleştirilmiş bir hesap örneği alalım: Her gün sucuk yemeyen yüz kişiden yaklaşık beşi hayatı boyunca belli bir kanser türüne yakalanıyorsa, her gün yiyenlerde bu altıya yakın olur. Yani mutlak risk yaklaşık bir yüzde puan artıyor. Bu kesinlikle hiç değil – ama panik için hiç de sebep değil. // Uzmimo pojednostavljen primjer: ako od sto ljudi koji ne jedu kobasicu svakodnevno njih oko pet tokom života oboli od određene vrste raka, kod svakodnevne konzumacije bilo bi ih skoro šest. Apsolutni rizik dakle raste za oko jedan procentni poen. To nikako nije ništa – ali je sve samo ne razlog za paniku."],
      ['Moderator', 'Warum schreibt dann niemand „ein Prozentpunkt“?', "Then why does nobody write 'one percentage point'? // O zaman neden kimse 'bir yüzde puan' yazmıyor? // Zašto onda niko ne piše 'jedan procentni poen'?"],
      ['Prof. Aydın', 'Weil das offenbar keine Klicks bringt. Mein Rat: Wenn eine Schlagzeile nur relative Zahlen nennt, ist sie mit Sicherheit unvollständig – und oft irreführend.', "Because evidently that doesn't get clicks. My advice: if a headline only gives relative numbers, it's certainly incomplete – and often misleading. // Çünkü anlaşılan bu tıklama getirmiyor. Tavsiyem: Bir manşet sadece göreli rakamlar veriyorsa kesinlikle eksiktir – ve çoğu zaman yanıltıcıdır. // Jer to očito ne donosi klikove. Moj savjet: ako naslov navodi samo relativne brojke, sigurno je nepotpun – i često obmanjujući."],
    ]),
    x: [
      C('extended_listening', 'Was kritisiert Prof. Aydın an der Schlagzeile?', ['Sie nennt nur das relative, nicht das absolute Risiko.', 'Die Zahl ist erfunden.', 'Wurst ist gesund.'], 0),
      C('extended_listening', 'Um wie viel steigt das absolute Risiko im Rechenbeispiel?', ['um etwa einen Prozentpunkt', 'um 18 Prozentpunkte', 'gar nicht'], 0),
      C('speaker_intention', 'Was meint sie mit „Das ist keineswegs nichts – aber alles andere als ein Grund zur Panik“?', ['Der Effekt ist real, aber klein.', 'Der Effekt ist riesig.', 'Es gibt keinen Effekt.'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Das absolute Risiko steigt also um etwa einen Prozentpunkt.'], { audio: 'Das absolute Risiko steigt also um etwa einen Prozentpunkt.' }),
    ],
  },
  5: {
    i: "Strong certainty and denial: zweifellos, keineswegs, mit Sicherheit. // Güçlü kesinlik ve ret. // Snažna sigurnost i poricanje.",
    g: ['de-g-epistemic-expressions', "Certainty: zweifellos, mit Sicherheit, unbestreitbar. Denial: keineswegs, keinesfalls, alles andere als, mitnichten. // Kesinlik ve ret. // Sigurnost i poricanje.",
      [['Das Medikament ist keineswegs wirkungslos, aber seine Wirkung wird zweifellos überschätzt.', "The drug is by no means ineffective, but its effect is undoubtedly overestimated. // İlaç kesinlikle etkisiz değil, ama etkisi şüphesiz abartılıyor. // Lijek nikako nije bez učinka, ali se njegov učinak nesumnjivo precjenjuje."]]],
    v: [w('zweifellos', 'adverb', "undoubtedly // şüphesiz // nesumnjivo"), w('keineswegs', 'adverb', "by no means // asla, hiç de // nikako"), w('unbestreitbar', 'adjective', "indisputable // tartışılmaz // neosporan"), w('alles andere als', 'phrase', "anything but // hiç de … değil // sve samo ne")],
    x: [
      I('sentence_transformation', 'Verstärken Sie die Verneinung mit „keineswegs“: Das Problem ist nicht gelöst.', ['Das Problem ist keineswegs gelöst.']),
      I('sentence_transformation', 'Mit „alles andere als“: Die Stimmung war überhaupt nicht gut.', ['Die Stimmung war alles andere als gut.']),
      C('scenario_decision', 'In einem Kommentar steht ohne Beleg: „Zweifellos ist die Reform gescheitert.“ Wie bewerten Sie das?', ['Die Sicherheit wird behauptet, aber nicht belegt – ein rhetorischer Trick.', 'Da „zweifellos“ steht, ist es bewiesen.', 'Das ist eine vorsichtige Formulierung.'], 0),
      M('word_matching', [['zweifellos', 'ganz sicher'], ['keineswegs', 'überhaupt nicht'], ['womöglich', 'vielleicht'], ['kaum', 'fast nicht']]),
    ],
  },
  6: {
    i: "Dialogue: Is that proven? Challenging claims in a discussion. // Diyalog: Bu kanıtlanmış mı? // Dijalog: Je li to dokazano?",
    v: [w('Woher weißt du das?', 'phrase', "How do you know that? // Bunu nereden biliyorsun? // Odakle to znaš?", { id: 'woher-weisst-du-das' }), w('Ist das belegt?', 'phrase', "Is there evidence for that? // Bu kanıtlanmış mı? // Je li to potkrijepljeno?", { id: 'ist-das-belegt' }), n('Einzelfall', 'm', 'die Einzelfälle', "isolated case // tekil vaka // pojedinačan slučaj")],
    r: 'behauptung ueberpruefen quelle',
    d: dl("Ist das belegt? // Bu kanıtlanmış mı? // Je li to potkrijepljeno?", "At lunch, colleague Rolf makes a strong claim; Yasmin asks critical questions without being rude. // Öğle yemeğinde Rolf güçlü bir iddiada bulunuyor; Yasmin kaba olmadan eleştirel sorular soruyor. // Na ručku kolega Rolf iznosi snažnu tvrdnju; Yasmin postavlja kritička pitanja bez grubosti.", [
      ['Rolf', 'Ich sag euch, Homeoffice macht faul. Das ist mittlerweile wissenschaftlich bewiesen.', "I'm telling you, working from home makes people lazy. That's scientifically proven by now. // Size söylüyorum, evden çalışmak tembelleştiriyor. Artık bilimsel olarak kanıtlandı. // Kažem vam, rad od kuće čini ljude lijenim. To je sad već naučno dokazano."],
      ['Yasmin', 'Interessant. Woher weißt du das? Gibt es eine bestimmte Studie?', "Interesting. How do you know that? Is there a particular study? // İlginç. Bunu nereden biliyorsun? Belli bir çalışma var mı? // Zanimljivo. Odakle to znaš? Postoji li neka određena studija?"],
      ['Rolf', 'Ja, hab ich neulich gelesen. Da stand, die Produktivität sinkt.', "Yes, I read it recently. It said productivity is falling. // Evet, geçenlerde okudum. Üretkenliğin düştüğü yazıyordu. // Da, nedavno sam pročitao. Pisalo je da produktivnost opada."],
      ['Yasmin', 'Hm, soweit ich weiß, sind die Ergebnisse da ziemlich gemischt. Manche Studien finden Rückgänge, andere sogar Zuwächse – je nach Branche und Tätigkeit. Und „faul“ ist ja nochmal etwas anderes als „weniger produktiv“, oder?', "Hm, as far as I know the results are pretty mixed. Some studies find declines, others even increases – depending on industry and task. And 'lazy' is something different from 'less productive', isn't it? // Hım, bildiğim kadarıyla sonuçlar oldukça karışık. Bazı çalışmalar düşüş, bazıları artış buluyor – sektöre ve işe göre. Ve 'tembel' 'daha az üretken'den farklı bir şey, değil mi? // Hm, koliko ja znam, rezultati su prilično mješoviti. Neke studije nalaze pad, druge čak rast – zavisno od branše i posla. A 'lijen' je ipak nešto drugo od 'manje produktivan', zar ne?"],
      ['Rolf', 'Na ja … bei uns im Team klappt es jedenfalls nicht.', "Well … in our team it doesn't work, anyway. // Eh … bizim ekipte en azından işe yaramıyor. // Pa … kod nas u timu u svakom slučaju ne funkcioniše."],
      ['Yasmin', 'Das kann gut sein, und das sollten wir dann auch ernst nehmen. Aber das ist ein Einzelfall, kein wissenschaftlicher Beweis. Vielleicht liegt es auch an unseren Absprachen?', "That may well be, and we should take it seriously. But that's an isolated case, not scientific proof. Maybe it's also down to how we coordinate? // Olabilir, ve bunu ciddiye almalıyız. Ama bu tekil bir vaka, bilimsel kanıt değil. Belki de iletişimimizden kaynaklanıyordur? // Moguće je, i to onda trebamo shvatiti ozbiljno. Ali to je pojedinačan slučaj, ne naučni dokaz. Možda je i do naših dogovora?"],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche zwei Schwächen zeigt Yasmin in Rolfs Argument auf?', ['Die Studienlage ist gemischt, und „faul“ ist nicht dasselbe wie „weniger produktiv“.', 'Rolf hat keine Ahnung, und er ist faul.', 'Homeoffice ist verboten.'], 0),
      C('speaker_intention', 'Wie reagiert Yasmin auf Rolfs persönliche Erfahrung?', ['Sie nimmt sie ernst, stellt aber klar, dass ein Einzelfall kein Beweis ist.', 'Sie lacht ihn aus.', 'Sie ignoriert sie.'], 0),
      R('guided_conversation', "Someone claims: 'Coffee dehydrates you – everyone knows that.' Ask critical but friendly questions. // Biri 'Kahve vücudu susuz bırakır – herkes bilir' diyor. Eleştirel ama dostça sorular sorun. // Neko tvrdi: 'Kafa dehidrira – to svi znaju.' Postavite kritička, ali prijateljska pitanja.", [
        ['Bekannter', 'Kaffee entzieht dem Körper Wasser, das weiß doch jeder.', "Coffee draws water from the body, everyone knows that. // Kahve vücuttan su çeker, bunu herkes bilir. // Kafa izvlači vodu iz tijela, to svako zna."],
        LT(['Das höre ich oft. Weißt du, ob das belegt ist? Ich habe gelesen, dass der Effekt bei normalen Mengen eher gering sein soll.', 'Das ist Quatsch.', 'Stimmt, dann trink ich keinen mehr.'], 0),
      ]),
    ],
  },
  7: {
    i: "Describing data critically: sample, significance, bias. // Verileri eleştirel tanımlamak. // Kritičko opisivanje podataka.",
    v: [
      n('Signifikanz', 'f', '(kein Plural)', "(statistical) significance // anlamlılık // signifikantnost"),
      n('Effektstärke', 'f', 'die Effektstärken', "effect size // etki büyüklüğü // veličina efekta"),
      n('Ausreißer', 'm', 'die Ausreißer', "outlier // aykırı değer // ekstremna vrijednost"),
      n('Selektionsverzerrung', 'f', 'die Selektionsverzerrungen', "selection bias // seçim yanlılığı // pristranost uzorkovanja"),
      n('Durchschnittswert', 'm', 'die Durchschnittswerte', "average value // ortalama değer // prosječna vrijednost"),
      w('aussagekräftig', 'adjective', "meaningful, significant // anlamlı, açıklayıcı // značajan|smislen"),
    ],
    r: 'stichprobe signifikant verzerrung repraesentativ',
    s: [
      s('Ein Ergebnis kann statistisch signifikant sein und trotzdem eine sehr kleine Effektstärke haben.', "A result can be statistically significant and still have a very small effect size. // Bir sonuç istatistiksel olarak anlamlı olup yine de çok küçük bir etki büyüklüğüne sahip olabilir. // Rezultat može biti statistički značajan, a ipak imati vrlo malu veličinu efekta.", 'Effektstärke'),
      s('Weil nur Fans befragt wurden, ist die Umfrage wegen der Selektionsverzerrung wenig aussagekräftig.', "Because only fans were surveyed, the poll says little due to selection bias. // Sadece hayranlarla anket yapıldığından, seçim yanlılığı nedeniyle anket pek anlamlı değil. // Budući da su anketirani samo navijači, anketa zbog pristranosti uzorka malo govori.", 'Selektionsverzerrung'),
    ],
    x: [
      M('definition_matching', [['der Ausreißer', 'Wert, der stark vom Rest abweicht'], ['die Selektionsverzerrung', 'die Stichprobe ist nicht zufällig ausgewählt'], ['die Effektstärke', 'wie groß ein Unterschied tatsächlich ist'], ['aussagekräftig', 'mit klarer Bedeutung']]),
      C('scenario_decision', 'Ein Unternehmen wirbt: „97 % unserer Kunden sind zufrieden“ – befragt wurden Kunden, die freiwillig eine Bewertung abgegeben haben. Was ist das Problem?', ['Selektionsverzerrung: Zufriedene bewerten eher.', 'Die Zahl ist zu klein.', 'Es gibt kein Problem.'], 0),
      I('complete_sentence', "Complete: 'Ein einzelner extremer Wert heißt …' // Tamamlayın. // Dopunite.", ['Ausreißer', 'ein Ausreißer']),
    ],
  },
  8: {
    i: "Culture: Sapere aude! – the Enlightenment and critique. // Kültür: Sapere aude! – Aydınlanma. // Kultura: Sapere aude! – prosvjetiteljstvo.",
    c: "Kant's essay was a response to a question raised in the 'Berlinische Monatsschrift' in 1783; Moses Mendelssohn published an answer to the same question in 1784. // Kant'ın makalesi 'Berlinische Monatsschrift'te sorulan bir soruya yanıttı. // Kantov esej bio je odgovor na pitanje postavljeno u 'Berlinische Monatsschrift'.",
    v: [n('Aufklärung', 'f', '(kein Plural)', "the Enlightenment; clarification // Aydınlanma // prosvjetiteljstvo"), n('Mündigkeit', 'f', '(kein Plural)', "maturity, autonomy (of judgement) // ergin olma, özerklik // zrelost|samostalnost"), w('sich seines Verstandes bedienen', 'phrase', "to use one's own understanding // aklını kullanmak // služiti se vlastitim razumom")],
    r: 'unmuendigkeit vorurteil hinterfragen',
    rd: rd('Sapere aude!', 'culture', `
„Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit.“ Mit diesem Satz beginnt Immanuel Kant 1784 seinen Aufsatz „Beantwortung der Frage: Was ist Aufklärung?“. Unmündigkeit, so Kant, sei das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen. Selbstverschuldet sei sie dann, wenn es nicht am Verstand fehle, sondern an Entschlossenheit und Mut. Sein Wahlspruch der Aufklärung lautet daher: „Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen!“ Die lateinische Formel stammt ursprünglich vom römischen Dichter Horaz.

Kant nennt auch Gründe, warum so viele Menschen lieber unmündig bleiben: Faulheit und Feigheit. Es sei bequem, ein Buch zu haben, das für einen denkt, einen Seelsorger, der für einen Gewissen hat, oder einen Arzt, der für einen die Diät beurteilt. Bemerkenswert ist, dass Kant nicht die Bildung einzelner Genies fordert, sondern die Freiheit, „von seiner Vernunft in allen Stücken öffentlichen Gebrauch zu machen“.

Mehr als zweihundert Jahre später klingt der Text erstaunlich aktuell. Wer heute Informationen bewerten muss, steht vor einer Flut von Quellen, Meinungen und Algorithmen, die vorsortieren, was wir zu sehen bekommen. Kritisches Denken im Sinne Kants heißt dabei nicht, allem zu misstrauen. Auch Kant vertraute auf Fachleute. Es heißt vielmehr, die Gründe einer Behauptung prüfen zu wollen und Autorität nicht mit Wahrheit zu verwechseln.

Gleichzeitig wird die Aufklärung heute auch kritisch gesehen: Ihre Vertreter schlossen Frauen und große Teile der Welt oft aus dem Kreis der „Mündigen“ aus. Gerade diese Kritik ist allerdings selbst ein Kind der Aufklärung – sie wendet deren Maßstäbe auf die Aufklärung selbst an.`,
      [['selbstverschuldet', "self-inflicted // kendi kusuru olan // samoskrivljen"], ['das Unvermögen', "inability // yetersizlik // nesposobnost"], ['der Wahlspruch', "motto // düstur, şiar // moto|geslo"], ['die Feigheit', "cowardice // korkaklık // kukavičluk"]],
      [
        q('main_idea', 'Was versteht Kant unter Aufklärung?', ['den Mut, selbst zu denken, statt sich von anderen leiten zu lassen', 'das Lesen möglichst vieler Bücher', 'das Misstrauen gegenüber allen Experten'], 0),
        q('specific_information', 'Welche zwei Gründe für Unmündigkeit nennt Kant?', ['Faulheit und Feigheit', 'Armut und Krankheit', 'Religion und Politik'], 0),
        q('mc_comprehension', 'Welche Kritik an der Aufklärung erwähnt der Text?', ['Ihre Vertreter schlossen Frauen und große Teile der Welt oft aus.', 'Sie war zu religiös.', 'Sie hat nie stattgefunden.'], 0),
        TF('Die Formel „Sapere aude“ hat Kant selbst erfunden.', false),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Was bedeutet „Sapere aude“ für Sie im Zeitalter von Social Media? Nennen Sie ein konkretes Beispiel.', model: 'Für mich bedeutet der Satz heute vor allem: nicht einfach teilen, was in mein Weltbild passt. Neulich wurde in meiner Familiengruppe ein Video weitergeleitet, angeblich von einem Arzt, der vor einem Impfstoff warnte. Bevor ich reagiert habe, habe ich nachgesehen: Der Mann war gar kein Arzt, und das Video war Jahre alt. Kant würde wohl sagen: Es ist bequem, andere für sich denken zu lassen – aber es kostet nur wenige Minuten, selbst zu prüfen.' }),
    ],
  },
  9: {
    i: "Writing: a critical review of a study or article. // Yazma: bir çalışma veya makalenin eleştirel incelemesi. // Pisanje: kritički osvrt na studiju ili članak.",
    g: ['de-g-epistemic-expressions', "A critical review balances certainty: what is zweifellos shown, what is offenbar assumed, what is keineswegs proven. // Eleştirel inceleme kesinliği dengeler. // Kritički osvrt balansira sigurnost.",
      [['Die Studie zeigt zweifellos einen Zusammenhang; dass dieser ursächlich ist, ist jedoch keineswegs belegt.', "The study undoubtedly shows a connection; that it is causal, however, is by no means proven. // Çalışma şüphesiz bir bağlantı gösteriyor; ancak bunun nedensel olduğu kesinlikle kanıtlanmış değil. // Studija nesumnjivo pokazuje vezu; ali da je ona uzročna, nikako nije dokazano."]]],
    v: [n('Rezension', 'f', 'die Rezensionen', "review // eleştiri yazısı // recenzija|prikaz", { id: 'rezension' }), w('kurzschlüssig', 'adjective', "hasty, ill-considered (conclusion) // aceleci (sonuç) // ishitren (zaključak)")],
    r: 'schluessig-argument fehlschluss aussagekraeftig selektionsverzerrung drittvariable',
    x: [
      W('argument', "Write a critical review (180–220 words) of this fictional news report: 'Eine Umfrage eines Fitnessstudios unter 500 Mitgliedern ergab: Wer dreimal pro Woche trainiert, ist glücklicher. Fazit: Sport macht glücklich – und das Studio bietet jetzt ein Glücks-Abo an.' Name strengths, weaknesses (sample, causality, interests) and what a better study would look like. // Bu kurgusal haberi eleştirel olarak değerlendirin (180–220 sözcük). // Napišite kritički osvrt (180–220 riječi) na ovu izmišljenu vijest.", 180, 220, ['structure', 'coherence', 'vocabulary', 'grammar'],
        'Der Bericht (fiktives Beispiel) stellt eine plausible These auf: Regelmäßiger Sport hängt mit höherer Zufriedenheit zusammen. Positiv ist, dass mit 500 Personen eine nicht ganz kleine Stichprobe befragt wurde.\n\nDie Schlussfolgerung ist dennoch keineswegs gedeckt. Erstens wurden ausschließlich Mitglieder eines Fitnessstudios befragt; die Stichprobe ist damit alles andere als repräsentativ, und Menschen, die mit dem Training unzufrieden waren, haben das Studio womöglich längst verlassen – eine klassische Selektionsverzerrung. Zweitens zeigt eine Umfrage allenfalls eine Korrelation. Es ist ebenso denkbar, dass glücklichere Menschen eher die Energie haben, dreimal pro Woche zu trainieren. Auch Drittvariablen wie Einkommen oder freie Zeit könnten beides beeinflussen. Drittens hat der Auftraggeber offenbar ein wirtschaftliches Interesse am Ergebnis, was die Glaubwürdigkeit zusätzlich schwächt.\n\nZweifellos gibt es seriöse Hinweise darauf, dass Bewegung das Wohlbefinden fördern kann. Diese Umfrage trägt dazu aber wenig bei. Aussagekräftiger wäre eine randomisierte Studie, in der zufällig ausgewählte Personen über einen längeren Zeitraum trainieren oder nicht, mit unabhängiger Finanzierung. Fazit: Der Schluss „Sport macht glücklich“ ist auf dieser Grundlage kurzschlüssig.',
        ["strength first // önce güçlü yön // prvo prednost", "sample + causality + interests // örneklem + nedensellik + çıkarlar // uzorak + kauzalnost + interesi", "better design // daha iyi tasarım // bolji dizajn"]),
    ],
  },
  10: {
    i: "Review: critical thinking I. // Tekrar: eleştirel düşünme I. // Ponavljanje: kritičko mišljenje I.",
    g: ['de-g-modal-verbs-subjective', "Subjective modal verbs: muss (sure conclusion), dürfte (probable), könnte (possible), soll (hearsay), will (own claim). // Öznel kiplik fiilleri. // Subjektivni modalni glagoli.",
      [['Der Politiker will von nichts gewusst haben; Zeugen sollen ihn aber bei dem Treffen gesehen haben.', "The politician claims to have known nothing; but witnesses are said to have seen him at the meeting. // Politikacı hiçbir şey bilmediğini iddia ediyor; ama tanıkların onu toplantıda gördüğü söyleniyor. // Političar tvrdi da ništa nije znao; ali svjedoci su ga navodno vidjeli na sastanku."]]],
    r: 'behauptung praemisse fehlschluss leichtglaeubig scheinkorrelation drittvariable anscheinend scheinbar zweifellos keineswegs unbestreitbar alles-andere-als prozentpunkt irrefuehrend signifikanz effektstaerke ausreisser selektionsverzerrung aussagekraeftig muendigkeit',
    x: [
      I('sentence_transformation', 'Mit „wollen“ (eigene Behauptung): Er behauptet, er sei zu Hause gewesen.', ['Er will zu Hause gewesen sein.']),
      I('sentence_transformation', 'Mit „sollen“ (Hörensagen): Man sagt, die Firma stehe kurz vor der Pleite.', ['Die Firma soll kurz vor der Pleite stehen.']),
      Z('multiple_blanks', 'Die Methode ist nur ___ einfach. Ihr Nutzen ist ___ bewiesen.', [['scheinbar', ['scheinbar', 'anscheinend', 'zweifellos']], ['keineswegs', ['keineswegs', 'zweifellos', 'anscheinend']]]),
      M('definition_matching', [['die Drittvariable', 'Faktor, der zwei andere beeinflusst'], ['der Prozentpunkt', 'absolute Differenz zwischen Prozentwerten'], ['irreführend', 'führt zu falschen Schlüssen'], ['die Mündigkeit', 'Fähigkeit, selbst zu urteilen']]),
    ],
  },
};
