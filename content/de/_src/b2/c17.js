const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Precise climate vocabulary: greenhouse gas, global warming, drought. // Kesin iklim sözcükleri: sera gazı, küresel ısınma, kuraklık. // Precizan klimatski vokabular: staklenički plin, globalno zagrijavanje, suša.",
    v: [
      n('Erderwärmung', 'f', '(kein Plural)', "global warming // küresel ısınma // globalno zagrijavanje"),
      n('Emission', 'f', 'die Emissionen', "emission // emisyon // emisija"),
      n('Starkregen', 'm', '(kein Plural)', "heavy rain // şiddetli yağış // obilna kiša|pljusak"),
      n('Extremwetter', 'n', '(kein Plural)', "extreme weather // aşırı hava olayları // ekstremno vrijeme"),
      n('Meeresspiegel', 'm', '(kein Plural)', "sea level // deniz seviyesi // nivo mora"),
      n('Waldbrand', 'm', 'die Waldbrände', "forest fire // orman yangını // šumski požar"),
      n('Artensterben', 'n', '(kein Plural)', "extinction of species // türlerin yok oluşu // izumiranje vrsta"),
      w('fossil', 'adjective', "fossil // fosil // fosilni"),
      n('Ernte', 'f', 'die Ernten', "harvest // hasat // žetva|berba"),
      vb('ausstoßen', 'stößt aus|stieß aus|hat ausgestoßen', "to emit // salmak, yaymak // ispuštati|emitovati"),
      n('Kipppunkt', 'm', 'die Kipppunkte', "tipping point // devrilme noktası // prijelomna tačka"),
    ],
    r: 'treibhausgas duerre klimawandel hitzewelle',
    s: [
      s('Beim Verbrennen fossiler Energieträger werden große Mengen Treibhausgase ausgestoßen.', "Burning fossil fuels emits large amounts of greenhouse gases. // Fosil yakıtların yakılmasıyla büyük miktarda sera gazı salınır. // Pri sagorijevanju fosilnih goriva ispuštaju se velike količine stakleničkih plinova.", 'ausgestoßen'),
      s('Infolge der Erderwärmung steigt der Meeresspiegel.', "As a result of global warming, sea levels are rising. // Küresel ısınmanın sonucu olarak deniz seviyesi yükseliyor. // Uslijed globalnog zagrijavanja raste nivo mora.", 'Meeresspiegel'),
    ],
    x: [
      K('word_categorization', [['Ursachen', ['fossile Energieträger', 'Emissionen', 'Abholzung']], ['Folgen', ['Dürre', 'Starkregen', 'steigender Meeresspiegel', 'Artensterben']]]),
      M('definition_matching', [['der Kipppunkt', 'Ab hier verändert sich ein System plötzlich und oft unumkehrbar.'], ['das Extremwetter', 'ungewöhnlich heftige Wetterereignisse'], ['die Emission', 'Ausstoß von Gasen in die Luft'], ['die Ernte', 'das Einsammeln von Feldfrüchten']]),
      C('vocabulary_in_context', 'Nach Wochen ohne Regen brach im Sommer ein großer ___ aus.', ['Waldbrand', 'Starkregen', 'Meeresspiegel'], 0),
    ],
  },
  2: {
    i: "When the rain doesn't stop: a report on causes and effects of a flood disaster. // Yağmur durmayınca: bir sel felaketinin nedenleri ve sonuçları üzerine rapor. // Kad kiša ne prestaje: izvještaj o uzrocima i posljedicama poplave.",
    g: ['de-g-causal-connectors', "Reports use causal prepositions in nominal style: aufgrund, infolge, wegen + genitive. // Raporlar nominal üslupta neden edatları kullanır: aufgrund, infolge, wegen + genitif. // Izvještaji koriste uzročne prijedloge u nominalnom stilu: aufgrund, infolge, wegen + genitiv.",
      [['Aufgrund der engen Täler stieg das Wasser besonders schnell.', "Because of the narrow valleys, the water rose particularly quickly. // Dar vadiler nedeniyle su özellikle hızlı yükseldi. // Zbog uskih dolina voda je rasla posebno brzo."]]],
    v: [n('Hochwasser', 'n', 'die Hochwasser', "flood, high water // taşkın, sel // poplava|visoki vodostaj"), n('Frühwarnsystem', 'n', 'die Frühwarnsysteme', "early-warning system // erken uyarı sistemi // sistem ranog upozorenja"), n('Wasserdampf', 'm', '(kein Plural)', "water vapour // su buharı // vodena para")],
    r: 'starkregen ueberschwemmung erderwaermung extremwetter',
    rd: rd('Wenn der Regen nicht aufhört', 'news', `
Im Juli 2021 regnete es im Westen Deutschlands innerhalb kurzer Zeit so stark, dass kleine Flüsse zu reißenden Strömen wurden. Besonders schwer betroffen waren das Ahrtal in Rheinland-Pfalz und Regionen in Nordrhein-Westfalen. Viele Menschen kamen ums Leben, ganze Ortschaften wurden zerstört.

Wie konnte es so weit kommen? Fachleute nennen mehrere Ursachen. Zunächst die Wetterlage: Ein Tiefdruckgebiet bewegte sich kaum von der Stelle, sodass es tagelang über derselben Region regnete. Aufgrund der engen Täler und der bereits durchnässten Böden konnte das Wasser nicht versickern und stieg besonders schnell. Hinzu kam, dass Warnungen zwar ausgegeben wurden, aber nicht alle Menschen rechtzeitig erreichten oder nicht ernst genug genommen wurden.

Und welche Rolle spielt der Klimawandel? Ein einzelnes Unwetter lässt sich nicht allein auf die Erderwärmung zurückführen. Physikalisch ist jedoch gut belegt, dass wärmere Luft mehr Wasserdampf aufnehmen kann. Infolge der Erwärmung werden Starkregenereignisse deshalb wahrscheinlicher und heftiger.

Seit der Katastrophe wird darüber diskutiert, wie man sich besser schützen kann: durch bessere Frühwarnsysteme, etwa Warnungen direkt aufs Handy, durch mehr Raum für Flüsse und dadurch, dass in gefährdeten Gebieten nicht mehr gebaut wird. Zumal solche Ereignisse häufiger werden dürften, drängt die Zeit.`,
      [['reißend', "torrential // azgın (akıntı) // nabujao|brz (rijeka)"], ['ums Leben kommen', "to lose one's life // hayatını kaybetmek // izgubiti život"], ['durchnässt', "soaked // sırılsıklam // natopljen"], ['versickern', "to seep away // toprağa sızmak // upiti se (u tlo)"], ['zurückführen auf', "to attribute to // -e bağlamak // pripisati"]],
      [
        q('main_idea', 'Worum geht es in dem Bericht?', ['um die Ursachen und Folgen der Flutkatastrophe 2021 und um Lehren daraus', 'um eine Dürre in Süddeutschland', 'um den Bau neuer Häuser im Ahrtal'], 0),
        q('specific_information', 'Warum stieg das Wasser besonders schnell?', ['wegen der engen Täler und der durchnässten Böden', 'wegen eines Dammbruchs am Meer', 'wegen schmelzenden Schnees'], 0),
        q('mc_comprehension', 'Was sagt der Text über den Zusammenhang mit dem Klimawandel?', ['Wärmere Luft nimmt mehr Wasserdampf auf, deshalb werden Starkregen wahrscheinlicher.', 'Der Klimawandel war die einzige Ursache.', 'Es gibt keinen Zusammenhang.'], 0),
        TF('Laut Text erreichten die Warnungen alle Menschen rechtzeitig.', false),
        q('contextual_vocabulary', '„Zumal solche Ereignisse häufiger werden dürften“ bedeutet:', ['besonders weil solche Ereignisse wahrscheinlich häufiger werden', 'obwohl solche Ereignisse seltener werden', 'damit solche Ereignisse häufiger werden'], 0),
      ]),
    x: [
      K('word_categorization', [['Ursache', ['ein Tief bewegt sich kaum', 'enge Täler', 'durchnässte Böden']], ['Folge', ['zerstörte Ortschaften', 'reißende Ströme']], ['Schutzmaßnahme', ['Warnungen aufs Handy', 'mehr Raum für Flüsse']]]),
    ],
  },
  3: {
    i: "Distinguishing causal conjunctions: weil, da, zumal, denn, nämlich. // Neden bağlaçlarını ayırt etmek: weil, da, zumal, denn, nämlich. // Razlikovanje uzročnih veznika: weil, da, zumal, denn, nämlich.",
    g: ['de-g-causal-connectors', "da = known reason (often at the start); zumal = additional, reinforcing reason; denn (position 0) and nämlich (middle field) in main clauses. // da = bilinen neden; zumal = ek, güçlendirici neden; denn (0. konum) ve nämlich (orta alan) ana cümlede. // da = poznat razlog; zumal = dodatni razlog; denn (pozicija 0) i nämlich (srednje polje) u glavnoj rečenici.",
      [['Wir müssen handeln, zumal die Zeit drängt.', "We must act, especially since time is running out. // Harekete geçmeliyiz, hele ki zaman daralıyor. // Moramo djelovati, tim prije što vrijeme pritišće."], ['Da die Preise für Strom gestiegen sind, sparen viele Haushalte.', "Since electricity prices have risen, many households are saving. // Elektrik fiyatları arttığından birçok hane tasarruf ediyor. // Budući da su cijene struje porasle, mnoga domaćinstva štede."]]],
    v: [vb('drängen', 'drängt|drängte|hat gedrängt', "to press, to be urgent // sıkıştırmak, acil olmak // pritiskati|biti hitno"), w('zumal', 'conjunction', "especially since // hele ki, üstelik … olduğundan // tim prije što|pogotovo što")],
    s: [
      s('Ich fahre im Winter auch mit dem Rad, die Wege sind hier nämlich gut geräumt.', "I cycle in winter too – the paths here are well cleared, you see. // Kışın da bisiklete binerim, çünkü buradaki yollar iyi temizleniyor. // I zimi vozim bicikl, naime, staze su ovdje dobro očišćene.", 'nämlich'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit „zumal“: Ich nehme die Bahn. Sie ist auch noch schneller.', ['Ich nehme die Bahn, zumal sie auch noch schneller ist.']),
      I('sentence_transformation', 'Formen Sie mit „nämlich“ um: Wir bleiben zu Hause, denn es gibt eine Unwetterwarnung.', ['Wir bleiben zu Hause. Es gibt nämlich eine Unwetterwarnung.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Er kommt nicht, er ist nämlich krank.', 'Er kommt nicht, nämlich er ist krank.', 'Er kommt nicht, nämlich ist er krank.'], 0),
      Z('fill_blank', '___ das Thema alle betrifft, sollten auch alle mitreden dürfen.', [['Da', ['Da', 'Denn', 'Nämlich']]]),
    ],
  },
  4: {
    i: "Expressing causes with prepositions in nominal style: infolge, aufgrund, dank, angesichts, aus, vor. // Nominal üslupta neden edatları: infolge, aufgrund, dank, angesichts, aus, vor. // Izražavanje uzroka prijedlozima u nominalnom stilu: infolge, aufgrund, dank, angesichts, aus, vor.",
    g: ['de-g-causal-connectors', "infolge/aufgrund/angesichts + genitive (formal); dank for positive causes; aus + motive (aus Angst), vor + involuntary reaction (vor Kälte zittern). // infolge/aufgrund/angesichts + genitif; dank olumlu neden; aus + güdü; vor + istemsiz tepki. // infolge/aufgrund/angesichts + genitiv; dank za pozitivan uzrok; aus + motiv; vor + nehotična reakcija.",
      [['Infolge der Dürre stiegen die Preise.', "As a result of the drought, prices rose. // Kuraklığın sonucu olarak fiyatlar yükseldi. // Uslijed suše cijene su porasle."], ['Dank der Frühwarnung konnten alle rechtzeitig fliehen.', "Thanks to the early warning, everyone was able to escape in time. // Erken uyarı sayesinde herkes zamanında kaçabildi. // Zahvaljujući ranom upozorenju svi su na vrijeme mogli pobjeći."]]],
    v: [w('infolge', 'preposition', "as a result of // sonucu olarak // uslijed|kao posljedica"), w('angesichts', 'preposition', "in view of // karşısında, göz önünde bulundurularak // s obzirom na|pred")],
    s: [
      s('Angesichts der Hitze wurden die Bauarbeiten auf den frühen Morgen verlegt.', "In view of the heat, construction work was moved to early morning. // Sıcak karşısında inşaat çalışmaları sabahın erken saatlerine kaydırıldı. // S obzirom na vrućinu, građevinski radovi su premješteni na rano jutro.", 'Angesichts'),
    ],
    x: [
      I('sentence_transformation', 'Nominalstil mit „infolge“: Weil es lange nicht geregnet hatte, war die Ernte schlecht.', ['Infolge der langen Trockenheit war die Ernte schlecht.', 'Infolge des fehlenden Regens war die Ernte schlecht.', 'Infolge der Dürre war die Ernte schlecht.']),
      I('sentence_transformation', 'Nominalstil mit „aufgrund“: Weil der Sturm stark war, fielen viele Züge aus.', ['Aufgrund des starken Sturms fielen viele Züge aus.']),
      M('word_matching', [['vor Angst', 'zittern'], ['aus Überzeugung', 'vegan leben'], ['dank der Hilfe', 'es geschafft haben'], ['angesichts der Lage', 'handeln müssen']]),
      C('correct_sentence_selection', 'Welche Präposition passt nicht? „___ des Unwetters wurde das Konzert abgesagt.“', ['Dank', 'Wegen', 'Aufgrund'], 0),
    ],
  },
  5: {
    i: "Protest on the street: understanding positions of activists and critics (fictional interviews). // Sokakta protesto: aktivistlerin ve eleştirmenlerin görüşlerini anlamak (kurgusal röportajlar). // Protest na ulici: razumijevanje stavova aktivista i kritičara (izmišljeni intervjui).",
    v: [n('Klimaaktivist', 'm', 'die Klimaaktivisten', "climate activist // iklim aktivisti // klimatski aktivista", { f: 'Klimaaktivistin' }), n('Blockade', 'f', 'die Blockaden', "blockade // abluka, engelleme // blokada"), n('Verständnis', 'n', '(kein Plural)', "understanding, sympathy // anlayış // razumijevanje"), vb('festkleben', 'klebt fest|klebte fest|hat festgeklebt', "to glue (oneself) to sth // (kendini) yapıştırmak // zalijepiti (se)")],
    d: dl("Protest auf der Straße // Sokakta protesto // Protest na ulici", "A radio reporter at a road blockade in a German city. The people interviewed are fictional. // Bir Alman şehrinde yol blokajında bir radyo muhabiri. Görüşülen kişiler kurgusaldır. // Radio-reporter na blokadi ceste u njemačkom gradu. Intervjuisane osobe su izmišljene.", [
      ['Reporterin', 'Hier an der Kreuzung haben sich heute früh fünf junge Leute auf die Straße geklebt. Warum machen Sie das?', "Here at the crossroads five young people glued themselves to the road early this morning. Why are you doing this? // Burada kavşakta bu sabah erkenden beş genç kendini yola yapıştırdı. Bunu neden yapıyorsunuz? // Ovdje na raskrsnici petoro mladih se jutros rano zalijepilo za cestu. Zašto to radite?"],
      ['Aktivistin Lea', 'Weil uns sonst niemand zuhört. Wir haben demonstriert, Petitionen geschrieben – und es passiert viel zu wenig. Da die Zeit drängt, sehen wir keinen anderen Weg.', "Because otherwise nobody listens to us. We've demonstrated, written petitions – and far too little is happening. Since time is running out, we see no other way. // Çünkü yoksa kimse bizi dinlemiyor. Gösteri yaptık, dilekçeler yazdık – ve çok az şey oluyor. Zaman daraldığından başka yol göremiyoruz. // Jer nas inače niko ne sluša. Demonstrirali smo, pisali peticije – a dešava se premalo. Budući da vrijeme pritišće, ne vidimo drugi put."],
      ['Reporterin', 'Ein Autofahrer wartet schon seit einer halben Stunde. Was sagen Sie?', "A driver has been waiting for half an hour. What do you say? // Bir sürücü yarım saattir bekliyor. Siz ne diyorsunuz? // Jedan vozač čeka već pola sata. Šta vi kažete?"],
      ['Autofahrer', 'Für das Anliegen habe ich ja Verständnis. Aber ich bin Pflegedienst, meine Patienten warten auf mich. Mit solchen Aktionen bringt man die Leute nur gegen den Klimaschutz auf.', "I do have sympathy for the cause. But I'm a home-care nurse, my patients are waiting for me. Actions like this only turn people against climate protection. // Amaca karşı anlayışım var. Ama ben evde bakım hizmetindeyim, hastalarım beni bekliyor. Böyle eylemlerle insanları sadece iklim korumasına karşı kışkırtırsınız. // Za cilj imam razumijevanja. Ali ja sam u službi njege, moji pacijenti me čekaju. Ovakvim akcijama ljude samo okrećete protiv zaštite klime."],
      ['Passantin', 'Ich finde es richtig. Zumal die Regierung ihre eigenen Ziele nicht ernst nimmt. Irgendwer muss ja Druck machen.', "I think it's right. Especially since the government doesn't take its own targets seriously. Someone has to put on pressure. // Bence doğru. Hele ki hükümet kendi hedeflerini ciddiye almıyor. Birinin baskı yapması lazım. // Mislim da je to ispravno. Pogotovo što vlada ne shvata ozbiljno vlastite ciljeve. Neko mora vršiti pritisak."],
      ['Reporterin', 'Die Polizei hat inzwischen begonnen, die Aktivisten vorsichtig von der Straße zu lösen. Die Stimmung bleibt angespannt.', "The police have meanwhile started carefully removing the activists from the road. The atmosphere remains tense. // Polis bu arada aktivistleri dikkatlice yoldan ayırmaya başladı. Hava gergin olmaya devam ediyor. // Policija je u međuvremenu počela pažljivo odvajati aktiviste od ceste. Atmosfera ostaje napeta."],
    ]),
    x: [
      M('listen_match', [['Lea', 'sieht wegen des Zeitdrucks keinen anderen Weg'], ['der Autofahrer', 'versteht das Anliegen, kritisiert aber die Methode'], ['die Passantin', 'unterstützt die Aktion']]),
      C('extended_listening', 'Warum ärgert sich der Autofahrer besonders?', ['Er arbeitet in der Pflege und seine Patienten warten.', 'Er ist gegen Klimaschutz.', 'Er hat seinen Flug verpasst.'], 0),
      C('speaker_intention', 'Was meint der Autofahrer mit „Mit solchen Aktionen bringt man die Leute nur gegen den Klimaschutz auf“?', ['Die Aktionen schaden seiner Meinung nach dem Anliegen.', 'Er will selbst mitmachen.', 'Er lobt die Aktion.'], 0),
      P('answer_spoken_question', { q: 'Halten Sie Straßenblockaden für ein legitimes Mittel des Protests? Begründen Sie mit da, zumal oder nämlich.', model: 'Ich verstehe die Verzweiflung der Aktivisten, halte Blockaden aber nicht für sinnvoll, zumal oft Menschen getroffen werden, die selbst nichts entscheiden können. Demonstrationen finde ich dagegen legitim.' }),
    ],
  },
  6: {
    i: "Flight shame? Discussing personal climate decisions. // Uçuş utancı mı? Kişisel iklim kararlarını tartışmak. // Stid od letenja? Razgovor o ličnim klimatskim odlukama.",
    v: [n('Flugscham', 'f', '(kein Plural)', "flight shame // uçuş utancı // stid od letenja"), vb('verzichten auf', 'verzichtet|verzichtete|hat verzichtet', "to do without, to give up // vazgeçmek // odreći se", { id: 'verzichten' }), w('scheinheilig', 'adjective', "hypocritical // ikiyüzlü // licemjeran")],
    r: 'fussabdruck nachhaltig klimaneutral',
    d: dl("Flugscham? // Uçuş utancı mı? // Stid od letenja?", "Two friends, Jana and Mehmet, plan the summer holidays. // İki arkadaş, Jana ve Mehmet, yaz tatilini planlıyor. // Dvoje prijatelja, Jana i Mehmet, planiraju ljetni odmor.", [
      ['Mehmet', 'Ich habe ein super Angebot gefunden: eine Woche Lissabon, Flug und Hotel. Kommst du mit?', "I've found a great deal: a week in Lisbon, flight and hotel. Are you coming? // Harika bir fırsat buldum: Lizbon'da bir hafta, uçak ve otel. Geliyor musun? // Našao sam super ponudu: sedmica u Lisabonu, let i hotel. Ideš li?"],
      ['Jana', 'Hm, ich versuche eigentlich, aufs Fliegen zu verzichten. Für Kurzstrecken nehme ich schon seit Jahren den Zug.', "Hmm, I'm actually trying to give up flying. For short distances I've been taking the train for years. // Hmm, aslında uçmaktan vazgeçmeye çalışıyorum. Kısa mesafelerde yıllardır tren kullanıyorum. // Hm, ja zapravo pokušavam da se odreknem letenja. Za kratke relacije već godinama idem vozom."],
      ['Mehmet', 'Lissabon ist aber keine Kurzstrecke. Mit dem Zug bist du ewig unterwegs. Und ehrlich: Ob wir beide fliegen oder nicht, ändert am Klima doch nichts.', "But Lisbon isn't a short distance. By train it takes forever. And honestly: whether the two of us fly or not doesn't change anything for the climate. // Ama Lizbon kısa mesafe değil. Trenle yolculuk bitmez. Hem dürüst olalım: İkimizin uçup uçmaması iklimi değiştirmez ki. // Ali Lisabon nije kratka relacija. Vozom putuješ vječno. I iskreno: da li nas dvoje letimo ili ne, ništa ne mijenja za klimu."],
      ['Jana', 'Das sagt jeder – und deshalb ändert sich nichts. Ein einziger Flug macht bei mir nämlich einen großen Teil meines jährlichen Fußabdrucks aus.', "Everyone says that – and that's why nothing changes. A single flight makes up a large part of my annual footprint, you see. // Herkes böyle söylüyor – o yüzden hiçbir şey değişmiyor. Çünkü tek bir uçuş benim yıllık ayak izimin büyük bir kısmını oluşturuyor. // To svako kaže – i zato se ništa ne mijenja. Naime, jedan jedini let čini velik dio mog godišnjeg otiska."],
      ['Mehmet', 'Und du findest nicht, dass das ein bisschen scheinheilig ist? Du bestellst doch auch ständig Sachen im Internet.', "And you don't think that's a bit hypocritical? You're always ordering stuff online too. // Bunun biraz ikiyüzlülük olduğunu düşünmüyor musun? Sen de sürekli internetten bir şeyler sipariş ediyorsun. // I ne misliš da je to malo licemjerno? I ti stalno naručuješ stvari preko interneta."],
      ['Jana', 'Touché. Perfekt ist niemand. Aber ich muss nicht alles richtig machen, um irgendwo anzufangen. Wie wäre es mit einem Kompromiss: Wir fahren mit dem Nachtzug nach Wien?', "Touché. Nobody's perfect. But I don't have to do everything right to start somewhere. How about a compromise: we take the night train to Vienna? // Touché. Kimse mükemmel değil. Ama bir yerden başlamak için her şeyi doğru yapmam gerekmiyor. Bir uzlaşmaya ne dersin: Gece treniyle Viyana'ya gidelim? // Touché. Niko nije savršen. Ali ne moram sve raditi ispravno da bih negdje počela. Kako bi bilo da napravimo kompromis: idemo noćnim vozom u Beč?"],
    ]),
    x: [
      C('dialogue_comprehension', 'Welches Argument bringt Mehmet gegen Janas Haltung?', ['Ihr Verzicht ändere nichts am Klima, und sie sei auch nicht konsequent.', 'Der Zug sei teurer als der Flug.', 'Lissabon sei zu heiß.'], 0),
      C('dialogue_comprehension', 'Welchen Kompromiss schlägt Jana vor?', ['mit dem Nachtzug nach Wien zu fahren', 'nach Lissabon zu fliegen', 'zu Hause zu bleiben'], 0),
      C('speaker_intention', 'Was drückt Jana mit „Touché“ aus?', ['Sie gibt zu, dass Mehmets Einwand berechtigt ist.', 'Sie ist beleidigt.', 'Sie versteht ihn nicht.'], 0),
      R('roleplay', "A colleague says personal decisions don't matter for the climate. Respond with your own position, using causal connectors. // Bir meslektaşınız kişisel kararların iklim için önemli olmadığını söylüyor. Kendi görüşünüzle yanıt verin. // Kolega kaže da lične odluke nisu važne za klimu. Odgovorite svojim stavom.", [
        ['Kollege', 'Ob ich Fleisch esse oder nicht, ist dem Klima doch egal. Das müssen die Industrie und die Politik regeln.', "Whether I eat meat or not makes no difference to the climate. Industry and politics have to sort that out. // Et yiyip yememem iklimin umurunda değil. Bunu sanayi ve siyaset çözmeli. // Da li jedem meso ili ne, klimi je svejedno. To moraju riješiti industrija i politika."],
        { learner: true, speaker: 'Sie', t: 'Da hast du teilweise recht, denn die großen Hebel liegen in der Politik. Trotzdem zählt auch, was wir tun, zumal Politik auf das reagiert, was die Menschen wollen.' },
        ['Kollege', 'Na ja, aber allein kann ich doch nichts bewirken.', "Well, but I can't achieve anything alone. // Yine de tek başıma bir şey değiştiremem. // Pa dobro, ali sam ne mogu ništa postići."],
        { learner: true, speaker: 'Sie', t: 'Allein nicht, aber du bist ja nicht allein. Viele kleine Entscheidungen verändern nämlich auch, was im Supermarkt angeboten wird.' },
      ]),
    ],
  },
  7: {
    i: "Climate protection and adaptation: distinguishing mitigation and adaptation. // İklim koruma ve uyum: azaltım ve uyumu ayırt etmek. // Zaštita klime i prilagođavanje: razlikovanje ublažavanja i prilagođavanja.",
    v: [
      n('Klimaschutz', 'm', '(kein Plural)', "climate protection, mitigation // iklim koruma // zaštita klime"),
      n('Klimaanpassung', 'f', '(kein Plural)', "climate adaptation // iklime uyum // prilagođavanje klimi"),
      w('erneuerbar', 'adjective', "renewable // yenilenebilir // obnovljiv"),
      vb('eindämmen', 'dämmt ein|dämmte ein|hat eingedämmt', "to contain, to curb // sınırlamak, önünü almak // obuzdati|suzbiti"),
      vb('begrünen', 'begrünt|begrünte|hat begrünt', "to green (plant vegetation on) // yeşillendirmek // ozeleniti"),
      n('Deich', 'm', 'die Deiche', "dyke, levee // set, bent // nasip|brana"),
      n('Hitzeschutz', 'm', '(kein Plural)', "heat protection // sıcaktan korunma // zaštita od vrućine"),
      vb('versiegeln', 'versiegelt|versiegelte|hat versiegelt', "to seal (surfaces, e.g. with concrete) // (zemini) betonla kaplamak // zapečatiti|betonirati (površine)"),
      n('Aufforstung', 'f', '(kein Plural)', "reforestation // ağaçlandırma // pošumljavanje"),
      n('Schwammstadt', 'f', 'die Schwammstädte', "sponge city // sünger şehir // grad-spužva"),
    ],
    s: [
      s('Klimaschutz bekämpft die Ursachen, Klimaanpassung bereitet uns auf die Folgen vor.', "Climate protection tackles the causes; adaptation prepares us for the consequences. // İklim koruma nedenlerle mücadele eder, iklime uyum bizi sonuçlara hazırlar. // Zaštita klime se bori protiv uzroka, a prilagođavanje nas priprema na posljedice.", 'Klimaanpassung'),
      s('In einer Schwammstadt werden Flächen entsiegelt und begrünt, damit Regenwasser versickern kann.', "In a sponge city, surfaces are unsealed and planted so that rainwater can seep away. // Sünger şehirde yüzeyler betondan arındırılıp yeşillendirilir, böylece yağmur suyu toprağa sızabilir. // U gradu-spužvi površine se oslobađaju betona i ozelenjavaju kako bi kišnica mogla poniranjem otići u tlo.", 'Schwammstadt'),
    ],
    x: [
      K('word_categorization', [['Klimaschutz (Ursachen)', ['erneuerbare Energien ausbauen', 'Emissionen senken', 'Aufforstung']], ['Klimaanpassung (Folgen)', ['Deiche erhöhen', 'Hitzeschutz in Schulen', 'Flächen begrünen']]]),
      C('antonym_selection', 'Gegenteil von „Flächen versiegeln“:', ['Flächen entsiegeln', 'Flächen bebauen', 'Flächen betonieren'], 0),
      M('word_matching', [['die Erwärmung', 'eindämmen'], ['Dächer', 'begrünen'], ['Deiche', 'erhöhen'], ['Energie', 'erneuerbar erzeugen']]),
    ],
  },
  8: {
    i: "Climate goals and coal phase-out in Germany, Austria and Switzerland. // Almanya, Avusturya ve İsviçre'de iklim hedefleri ve kömürden çıkış. // Klimatski ciljevi i izlazak iz uglja u Njemačkoj, Austriji i Švicarskoj.",
    v: [n('Kohleausstieg', 'm', '(kein Plural)', "coal phase-out // kömürden çıkış // izlazak iz uglja"), n('Klimaneutralität', 'f', '(kein Plural)', "climate neutrality // iklim nötrlüğü // klimatska neutralnost"), n('Volksabstimmung', 'f', 'die Volksabstimmungen', "referendum // halk oylaması // referendum")],
    r: 'klimaneutral erneuerbar emission',
    rd: rd('Klimaziele im deutschsprachigen Raum', 'culture', `
Im Pariser Klimaabkommen von 2015 haben sich fast alle Staaten der Welt darauf geeinigt, die Erderwärmung auf deutlich unter zwei Grad zu begrenzen und Anstrengungen zu unternehmen, sie auf 1,5 Grad zu beschränken. Wie setzen Deutschland, Österreich und die Schweiz dieses Ziel um?

Deutschland hat sich gesetzlich vorgenommen, bis 2045 klimaneutral zu werden. Ein großes Thema ist dabei der Kohleausstieg: Die Kohleverstromung soll spätestens 2038 enden. Besonders in den Kohleregionen, etwa in der Lausitz und im Rheinischen Revier, ist der Wandel umstritten, weil dort viele Arbeitsplätze von der Kohle abhängen.

Die Schweiz hat das Ziel „Netto-Null bis 2050“ in einem Gesetz verankert, das 2023 in einer Volksabstimmung angenommen wurde. Typisch für die Schweiz ist, dass die Bevölkerung über solche Fragen direkt abstimmen kann.

Österreich hat sich politisch das Ziel gesetzt, bereits bis 2040 klimaneutral zu werden. Es profitiert dabei von einem hohen Anteil an Wasserkraft.

Ob die Ziele erreicht werden, ist offen. Umweltverbände kritisieren, dass die Maßnahmen nicht ausreichen; andere warnen dagegen vor zu hohen Kosten für Wirtschaft und Haushalte. Einig sind sich fast alle darin, dass der Weg zur Klimaneutralität tiefgreifende Veränderungen bedeutet.`,
      [['sich einigen auf', "to agree on // üzerinde anlaşmak // dogovoriti se o"], ['die Kohleverstromung', "coal-fired power generation // kömürden elektrik üretimi // proizvodnja struje iz uglja"], ['verankern', "to enshrine, to anchor // yerleştirmek, yasallaştırmak // učvrstiti|ugraditi (u zakon)"], ['die Wasserkraft', "hydropower // hidroelektrik // hidroenergija"], ['tiefgreifend', "far-reaching // köklü // dalekosežan"]],
      [
        q('main_idea', 'Was vergleicht der Text?', ['die Klimaziele von Deutschland, Österreich und der Schweiz', 'das Wetter in den drei Ländern', 'die Energiepreise in Europa'], 0),
        q('specific_information', 'Bis wann soll Deutschland klimaneutral sein?', ['2045', '2038', '2050'], 0),
        q('mc_comprehension', 'Was ist typisch für den Weg der Schweiz?', ['Die Bevölkerung hat in einer Volksabstimmung über das Klimagesetz entschieden.', 'Sie hat keine Klimaziele.', 'Sie steigt bis 2038 aus der Kohle aus.'], 0),
        TF('Laut Text ist der Kohleausstieg in den Kohleregionen völlig unumstritten.', false),
      ]),
    x: [
      M('word_matching', [['Deutschland', 'klimaneutral bis 2045, Kohleausstieg spätestens 2038'], ['Österreich', 'Ziel: klimaneutral bis 2040'], ['die Schweiz', 'Netto-Null bis 2050, per Volksabstimmung bestätigt']]),
      C('scenario_decision', 'In einer Diskussion behauptet jemand: „Die Schweiz hat überhaupt keine Klimaziele.“ Wie reagieren Sie sachlich?', ['Doch – soweit ich weiß, wurde 2023 ein Gesetz mit dem Ziel Netto-Null bis 2050 per Volksabstimmung angenommen.', 'Das stimmt, die Schweiz macht gar nichts.', 'Das ist egal.'], 0),
    ],
  },
  9: {
    i: "Writing a structured text on causes and effects. // Nedenler ve sonuçlar üzerine yapılandırılmış bir metin yazmak. // Pisanje strukturiranog teksta o uzrocima i posljedicama.",
    v: [n('Wechselwirkung', 'f', 'die Wechselwirkungen', "interaction // karşılıklı etki // međudjelovanje"), w('folglich', 'adverb', "consequently // dolayısıyla // shodno tome|prema tome")],
    r: 'infolge angesichts zumal erderwaermung extremwetter klimaanpassung',
    x: [
      W('essay', "Write a structured text (150–180 words) on the causes and effects of ONE climate-related problem (e.g. heat in cities, drought in agriculture, heavy rain). Structure: introduction – causes – effects – possible measures – conclusion. Use at least four different causal/consequence connectors (da, zumal, nämlich, aufgrund, infolge, folglich …). Do not invent figures. // Bir iklim sorununun nedenleri ve sonuçları üzerine yapılandırılmış bir metin yazın (150–180 sözcük). En az dört farklı neden/sonuç bağlacı kullanın. Rakam uydurmayın. // Napišite strukturiran tekst (150–180 riječi) o uzrocima i posljedicama JEDNOG klimatskog problema. Koristite barem četiri različita veznika uzroka/posljedice. Ne izmišljajte brojke.", 150, 180, ['structure', 'coherence', 'grammar', 'vocabulary'],
        'Hitze in der Stadt\n\nIn vielen Städten werden die Sommer immer heißer. Dieses Problem betrifft Millionen Menschen.\n\nDie Ursachen liegen zum einen in der Erderwärmung. Zum anderen heizen sich Städte stärker auf als das Umland, da Beton und Asphalt die Wärme speichern. Aufgrund dichter Bebauung fehlt außerdem frische Luft, zumal es oft zu wenig Grünflächen gibt.\n\nDie Folgen sind ernst. Besonders ältere und kranke Menschen leiden unter Hitze; folglich steigt die Belastung für Ärzte und Krankenhäuser. Infolge der Hitze sinkt zudem die Leistungsfähigkeit in Schulen und Büros.\n\nEs gibt jedoch wirksame Maßnahmen: Dächer und Fassaden lassen sich begrünen, Flächen entsiegeln und Bäume pflanzen. Trinkbrunnen und kühle Räume können vor allem Risikogruppen schützen.\n\nAngesichts der Entwicklung sollten Städte jetzt handeln. Klimaanpassung ersetzt zwar keinen Klimaschutz, sie ist aber nötig, weil sich manche Folgen nicht mehr verhindern lassen.',
        ["clear structure with paragraphs // paragraflarla net yapı // jasna struktura s pasusima", "at least 4 causal/consequence connectors // en az 4 neden/sonuç bağlacı // barem 4 veznika uzroka/posljedice", "nominal style at least once // en az bir kez nominal üslup // barem jednom nominalni stil", "no invented numbers // uydurma rakam yok // bez izmišljenih brojki"]),
    ],
  },
  10: {
    i: "Review: arguing causally about the climate. // Tekrar: iklim hakkında nedensel argümanlar. // Ponavljanje: uzročna argumentacija o klimi.",
    r: 'erderwaermung emission starkregen extremwetter meeresspiegel kipppunkt hochwasser fruehwarnsystem flugscham verzichten klimaschutz klimaanpassung erneuerbar kohleausstieg klimaneutralitaet',
    x: [
      Z('multiple_blanks', '___ der Hitzewelle wurden die Schulen früher geschlossen. Viele Eltern waren verärgert, ___ sie kurzfristig keine Betreuung fanden. Die Stadt plant ___ mehr Grünflächen.', [['Aufgrund', ['Aufgrund', 'Da', 'Folglich']], ['da', ['da', 'aufgrund', 'denn']], ['folglich', ['folglich', 'nämlich', 'zumal']]]),
      I('sentence_transformation', 'Nominalstil mit „infolge“: Weil die Temperaturen steigen, schmelzen die Gletscher.', ['Infolge der steigenden Temperaturen schmelzen die Gletscher.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wir sollten handeln, zumal die Kosten später noch höher sind.', 'Wir sollten handeln, zumal sind die Kosten später noch höher.', 'Wir sollten handeln, nämlich die Kosten später noch höher sind.'], 0),
      K('word_categorization', [['Konjunktion (Verb am Ende)', ['weil', 'da', 'zumal']], ['Adverb / Konnektor', ['nämlich', 'folglich', 'deshalb']], ['Präposition + Genitiv', ['aufgrund', 'infolge', 'angesichts']]]),
      R('free_conversation', "Debate with a partner: 'Should cities ban cars from their centres to protect the climate?' Give reasons and react to counter-arguments. // Bir partnerle tartışın: 'Şehirler iklimi korumak için şehir merkezlerinde arabaları yasaklamalı mı?' // Debatirajte s partnerom: 'Trebaju li gradovi zabraniti automobile u centru radi zaštite klime?'", [
        ['Partnerin', 'Ich bin für autofreie Innenstädte. Die Luft wäre besser, und es gäbe mehr Platz.', "I'm in favour of car-free city centres. The air would be better and there'd be more space. // Arabasız şehir merkezlerinden yanayım. Hava daha iyi olur, daha çok yer olur. // Ja sam za gradske centre bez automobila. Zrak bi bio bolji i bilo bi više prostora."],
        { learner: true, speaker: 'Sie', t: 'Grundsätzlich stimme ich zu. Allerdings brauchen wir dann besseren Nahverkehr, da viele Menschen sonst nicht mehr zur Arbeit kommen.' },
        ['Partnerin', 'Und was ist mit den Geschäften? Die Händler haben Angst, Kunden zu verlieren.', "And what about the shops? The retailers are afraid of losing customers. // Peki dükkânlar ne olacak? Esnaf müşteri kaybetmekten korkuyor. // A šta je s radnjama? Trgovci se boje da će izgubiti kupce."],
        { learner: true, speaker: 'Sie', t: 'Die Sorge verstehe ich. Man könnte es zunächst testen, zumal viele Fußgängerzonen heute sehr belebt sind.' },
      ]),
    ],
  },
};
