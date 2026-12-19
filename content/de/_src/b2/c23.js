const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "The parts of an argument: thesis, argument, evidence, objection. // Bir argümanın parçaları: tez, argüman, kanıt, itiraz. // Dijelovi argumenta: teza, argument, dokaz, prigovor.",
    v: [
      n('Begründung', 'f', 'die Begründungen', "justification, reasoning // gerekçe // obrazloženje"),
      n('Schlussfolgerung', 'f', 'die Schlussfolgerungen', "conclusion // sonuç, çıkarım // zaključak"),
      n('Prämisse', 'f', 'die Prämissen', "premise // öncül // premisa"),
      w('stichhaltig', 'adjective', "sound, valid (argument) // sağlam, geçerli // valjan|uvjerljiv (argument)"),
      w('schlüssig', 'adjective', "logical, conclusive // tutarlı, mantıklı // logičan|dosljedan"),
      vb('untermauern', 'untermauert|untermauerte|hat untermauert', "to underpin, to back up // desteklemek, temellendirmek // potkrijepiti"),
      n('Gegenposition', 'f', 'die Gegenpositionen', "opposing position // karşı görüş // suprotan stav"),
      vb('einwenden', 'wendet ein|wandte ein|hat eingewandt', "to object // itiraz etmek // prigovoriti"),
      n('Scheinargument', 'n', 'die Scheinargumente', "specious argument // sözde argüman // prividan argument"),
      n('Totschlagargument', 'n', 'die Totschlagargumente', "conversation-stopper argument // tartışmayı kesip atan argüman // argument koji guši raspravu"),
    ],
    r: 'these argument einwand gegenargument beleg-nachweis standpunkt',
    s: [
      s('Eine These allein überzeugt nicht – man muss sie mit stichhaltigen Argumenten und Belegen untermauern.', "A thesis alone doesn't convince – you have to back it up with sound arguments and evidence. // Tek başına bir tez ikna etmez – onu sağlam argümanlar ve kanıtlarla desteklemek gerekir. // Sama teza ne uvjerava – mora se potkrijepiti valjanim argumentima i dokazima.", 'untermauern'),
      s('„Das war schon immer so“ ist ein typisches Totschlagargument.', "'It's always been like that' is a typical conversation-stopper. // 'Hep böyleydi' tipik bir tartışma kesici argümandır. // 'Tako je oduvijek bilo' tipičan je argument koji guši raspravu.", 'Totschlagargument'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Bausteine eines Arguments.', 'These: Das Wahlalter sollte auf 16 gesenkt werden. || Begründung: Junge Menschen sind von politischen Entscheidungen lange betroffen. || Beleg: Das zeigt etwa die Klimapolitik, deren Folgen sie besonders lange tragen. || Schlussfolgerung: Deshalb sollten sie mitentscheiden dürfen.', { unit: 'sentence' }),
      M('definition_matching', [['die These', 'eine Behauptung, die man begründen will'], ['der Einwand', 'ein Argument, das widerspricht'], ['der Beleg', 'ein Beispiel, eine Zahl oder Studie als Stütze'], ['das Totschlagargument', 'ein Satz, der die Diskussion beendet, ohne zu argumentieren']]),
      C('vocabulary_in_context', 'Ihr Argument ist logisch aufgebaut und ___.', ['schlüssig', 'scheinbar', 'eingewandt'], 0),
    ],
  },
  2: {
    i: "Adding and concluding with connectors: zudem, darüber hinaus, folglich. // Bağlaçlarla ekleme ve sonuçlandırma: zudem, darüber hinaus, folglich. // Dodavanje i zaključivanje veznicima: zudem, darüber hinaus, folglich.",
    g: ['de-g-argumentation-connectors', "Adding: zudem, außerdem, darüber hinaus, ferner; ordering: erstens, zum einen … zum anderen; concluding: folglich, somit, daher. As adverbs in position 1 → inversion. // Ekleme: zudem, darüber hinaus; sıralama: erstens; sonuç: folglich, somit. 1. konumda devrik yapı. // Dodavanje: zudem, darüber hinaus; redoslijed: erstens; zaključak: folglich, somit. Na prvom mjestu inverzija.",
      [['Zudem spricht die Statistik dafür; folglich sollten wir handeln.', "Moreover, the statistics support it; consequently we should act. // Üstelik istatistikler de bunu destekliyor; dolayısıyla harekete geçmeliyiz. // Osim toga, statistika govori u prilog; prema tome, trebali bismo djelovati."]]],
    v: [w('zudem', 'adverb', "moreover, in addition // üstelik // osim toga|uz to"), w('darüber hinaus', 'adverb', "furthermore, beyond that // bunun ötesinde // pored toga|štaviše"), w('somit', 'adverb', "thus, therefore // böylece, dolayısıyla // dakle|time")],
    r: 'folglich',
    s: [
      s('Zum einen sparen wir Kosten, zum anderen schonen wir die Umwelt.', "On the one hand we save costs, on the other we protect the environment. // Bir yandan maliyetten tasarruf ediyoruz, öte yandan çevreyi koruyoruz. // S jedne strane štedimo troškove, s druge štitimo okoliš.", 'Zum einen'),
    ],
    x: [
      Z('multiple_blanks', '___ ist das Angebot günstig. ___ ist es gut erreichbar. ___ empfehle ich es.', [['Erstens', ['Erstens', 'Darüber hinaus', 'Somit']], ['Darüber hinaus', ['Erstens', 'Darüber hinaus', 'Somit']], ['Somit', ['Erstens', 'Darüber hinaus', 'Somit']]]),
      I('grammar_correction', 'Korrigieren Sie: Darüber hinaus die Methode ist günstig.', ['Darüber hinaus ist die Methode günstig.']),
      I('sentence_transformation', 'Mit „zum einen … zum anderen“: Das Projekt ist teuer und es dauert lange.', ['Zum einen ist das Projekt teuer, zum anderen dauert es lange.']),
      C('correct_sentence_selection', 'Welcher Konnektor leitet eine Schlussfolgerung ein?', ['folglich', 'zudem', 'zum einen'], 0),
    ],
  },
  3: {
    i: "Should the voting age be lowered? Analysing an argumentative text. // Seçme yaşı düşürülmeli mi? Tartışmacı bir metni çözümlemek. // Treba li sniziti starosnu granicu za glasanje? Analiza argumentativnog teksta.",
    g: ['de-g-argumentation-connectors', "Argumentative texts are structured with connectors: Dafür spricht … Zudem … Demgegenüber … Wägt man ab, so … // Tartışmacı metinler bağlaçlarla yapılandırılır. // Argumentativni tekstovi strukturiraju se veznicima.",
      [['Dafür spricht vor allem, dass junge Menschen die Folgen politischer Entscheidungen am längsten tragen.', "The main argument in favour is that young people bear the consequences of political decisions longest. // Lehte konuşan en önemli şey, gençlerin siyasi kararların sonuçlarını en uzun süre taşıması. // U prilog tome prije svega govori to što mladi najduže snose posljedice političkih odluka."]]],
    v: [n('Wahlalter', 'n', '(kein Plural)', "voting age // seçme yaşı // starosna granica za glasanje"), w('mündig', 'adjective', "of age; responsible, mature // reşit; olgun // punoljetan|zreo"), n('Wahlbeteiligung', 'f', '(kein Plural)', "voter turnout // seçime katılım // izlaznost na izbore")],
    r: 'these einwand untermauern zudem',
    rd: rd('Sollte das Wahlalter sinken?', 'essay', `
Ab welchem Alter sollte man wählen dürfen? Bei Bundestagswahlen liegt die Grenze in Deutschland bei 18 Jahren. Bei der Europawahl 2024 durften dagegen erstmals auch 16- und 17-Jährige ihre Stimme abgeben, und auch in mehreren Bundesländern ist das Wählen bei Landtags- oder Kommunalwahlen ab 16 möglich. In Österreich liegt das Wahlalter schon seit Längerem auf allen Ebenen bei 16.

Dafür, das Wahlalter auch bei Bundestagswahlen zu senken, spricht vor allem ein Gerechtigkeitsargument: Junge Menschen sind von Entscheidungen über Klima, Rente oder Bildung besonders lange betroffen. Zudem dürfen 16-Jährige bereits arbeiten, Steuern zahlen und Verantwortung übernehmen. Darüber hinaus erhoffen sich Befürworter, dass früheres Wählen zu einer stärkeren politischen Bindung führt – wer früh beginnt, bleibt vielleicht dabei.

Demgegenüber steht das Argument der Reife: Kritiker bezweifeln, dass alle 16-Jährigen politische Zusammenhänge ausreichend überblicken. Ferner wird eingewandt, dass Volljährigkeit und Wahlrecht zusammengehören sollten – wer noch nicht voll geschäftsfähig ist, solle auch nicht über die Zukunft des Landes entscheiden. Dem lässt sich allerdings entgegenhalten, dass auch bei Erwachsenen niemand die politische Kompetenz prüft.

Wägt man die Argumente ab, so überwiegen meines Erachtens die Gründe für eine Senkung. Entscheidend ist jedoch, dass sie mit mehr politischer Bildung in den Schulen verbunden wird. Somit wäre das Wählen ab 16 nicht nur ein Recht, sondern auch eine Chance.`,
      [['die Ebene', "level // düzey // nivo"], ['überblicken', "to have an overview of // kavramak // imati pregled|sagledati"], ['die Volljährigkeit', "legal age, majority // reşitlik // punoljetnost"], ['geschäftsfähig', "having legal capacity // ehliyetli (hukuken) // poslovno sposoban"], ['entgegenhalten', "to counter // karşı çıkmak, karşılık vermek // suprotstaviti"]],
      [
        q('main_idea', 'Welche Position vertritt der Autor am Ende?', ['Die Gründe für eine Senkung überwiegen, wenn sie mit politischer Bildung verbunden ist.', 'Das Wahlalter sollte auf 21 steigen.', 'Er hat keine Meinung.'], 0),
        q('specific_information', 'Wo liegt das Wahlalter laut Text bereits auf allen Ebenen bei 16?', ['in Österreich', 'bei Bundestagswahlen in Deutschland', 'in allen Bundesländern'], 0),
        q('mc_comprehension', 'Mit welchem Konnektor wird die Gegenposition eingeleitet?', ['Demgegenüber', 'Zudem', 'Somit'], 0),
        q('mc_comprehension', 'Wie entkräftet der Autor das Argument der Reife?', ['Auch bei Erwachsenen prüft niemand die politische Kompetenz.', 'Alle 16-Jährigen sind sehr reif.', 'Er geht nicht darauf ein.'], 0),
        TF('Bei der Europawahl 2024 durften 16-Jährige in Deutschland erstmals wählen.', true),
      ]),
    x: [
      M('match_headings', [['Absatz 1', 'Ausgangslage'], ['Absatz 2', 'Argumente dafür'], ['Absatz 3', 'Argumente dagegen und Entkräftung'], ['Absatz 4', 'Abwägung und Fazit']]),
    ],
  },
  4: {
    i: "Youth debates: following a formal debate (fictional school debate). // Gençler tartışıyor: resmî bir münazarayı takip etmek (kurgusal okul münazarası). // Mladi debatuju: praćenje formalne debate (izmišljena školska debata).",
    v: [n('Eröffnungsrede', 'f', 'die Eröffnungsreden', "opening speech // açılış konuşması // uvodni govor"), n('Schlussrunde', 'f', 'die Schlussrunden', "closing round // kapanış turu // završni krug"), vb('erwidern', 'erwidert|erwiderte|hat erwidert', "to reply, to respond // karşılık vermek // uzvratiti|odgovoriti")],
    r: 'wahlalter muendig zudem demgegenueber',
    d: dl("Jugend debattiert // Gençler tartışıyor // Mladi debatuju", "A (fictional) school debate. The question: 'Should a four-day school week be introduced?' Pro: Hannah; contra: Yusuf. // (Kurgusal) bir okul münazarası. Soru: 'Dört günlük okul haftası getirilmeli mi?' Lehte: Hannah; aleyhte: Yusuf. // (Izmišljena) školska debata. Pitanje: 'Treba li uvesti četverodnevnu školsku sedmicu?' Za: Hannah; protiv: Yusuf.", [
      ['Jurorin', 'Die Streitfrage lautet: Soll an unserer Schule die Vier-Tage-Woche eingeführt werden? Hannah, Sie eröffnen für die Pro-Seite.', "The motion is: should the four-day week be introduced at our school? Hannah, you open for the proposition. // Tartışma sorusu: Okulumuzda dört günlük hafta uygulanmalı mı? Hannah, lehte tarafı siz açıyorsunuz. // Sporno pitanje glasi: Treba li u našoj školi uvesti četverodnevnu sedmicu? Hannah, vi otvarate za stranu 'za'."],
      ['Hannah', 'Vielen Dank. Ich bin für die Vier-Tage-Woche, und zwar aus zwei Gründen. Erstens wären wir ausgeruhter und könnten uns besser konzentrieren. Zweitens hätten wir einen Tag für Projekte, Praktika oder ehrenamtliches Engagement. Somit würde Schule nicht kürzer, sondern vielfältiger.', "Thank you. I'm in favour of the four-day week, for two reasons. First, we'd be more rested and could concentrate better. Second, we'd have a day for projects, internships or voluntary work. So school wouldn't be shorter, but more varied. // Teşekkürler. Dört günlük haftadan yanayım, iki nedenle. Birincisi, daha dinlenmiş olur ve daha iyi odaklanabilirdik. İkincisi, projeler, stajlar ya da gönüllü çalışmalar için bir günümüz olurdu. Böylece okul kısalmaz, aksine daha çeşitli olurdu. // Hvala. Ja sam za četverodnevnu sedmicu, i to iz dva razloga. Prvo, bili bismo odmorniji i mogli bismo se bolje koncentrisati. Drugo, imali bismo dan za projekte, prakse ili volonterski rad. Time škola ne bi bila kraća, nego raznovrsnija."],
      ['Jurorin', 'Danke. Yusuf, Ihre Eröffnungsrede für die Contra-Seite.', "Thank you. Yusuf, your opening speech for the opposition. // Teşekkürler. Yusuf, aleyhte taraf için açılış konuşmanız. // Hvala. Yusuf, vaš uvodni govor za stranu 'protiv'."],
      ['Yusuf', 'Ich möchte Hannah in einem Punkt zustimmen: Wir sind oft müde. Daraus folgt aber nicht, dass ein Tag weniger hilft. Der Stoff bliebe ja derselbe – folglich hätten wir an den anderen Tagen noch längeren Unterricht. Darüber hinaus wäre ein freier Tag für Familien, in denen beide Eltern arbeiten, ein echtes Problem. Wer betreut die jüngeren Geschwister?', "I'd like to agree with Hannah on one point: we're often tired. But it doesn't follow that one day less helps. The material would remain the same – consequently we'd have even longer lessons on the other days. Furthermore, a free day would be a real problem for families where both parents work. Who looks after the younger siblings? // Hannah'ya bir noktada katılıyorum: Çoğu zaman yorgunuz. Ama bundan bir gün eksiğin yardımcı olacağı sonucu çıkmaz. Konular aynı kalırdı – dolayısıyla diğer günlerde daha da uzun ders yapardık. Bunun ötesinde, iki ebeveynin de çalıştığı aileler için boş bir gün ciddi bir sorun olurdu. Küçük kardeşlere kim bakacak? // Želim se složiti s Hannah u jednoj tački: često smo umorni. Ali iz toga ne slijedi da jedan dan manje pomaže. Gradivo bi ostalo isto – prema tome, imali bismo ostalih dana još duže časove. Pored toga, slobodan dan bi bio pravi problem za porodice u kojima oba roditelja rade. Ko čuva mlađu braću i sestre?"],
      ['Hannah', 'Darf ich erwidern? Der freie Tag müsste ja kein leerer Tag sein. Die Schule könnte Angebote machen – wer will, kommt, wer nicht, bleibt zu Hause.', "May I reply? The free day wouldn't have to be an empty day. The school could offer activities – whoever wants to come comes, whoever doesn't stays at home. // Karşılık verebilir miyim? Boş gün boş geçmek zorunda değil. Okul etkinlikler sunabilir – isteyen gelir, istemeyen evde kalır. // Smijem li odgovoriti? Slobodan dan ne bi morao biti prazan dan. Škola bi mogla nuditi aktivnosti – ko želi, dođe, ko ne želi, ostane kod kuće."],
      ['Yusuf', 'Dann ist es aber keine Vier-Tage-Woche mehr, sondern eine Fünf-Tage-Woche mit einem freiwilligen Tag. Das ist ein interessanter Kompromiss – aber nicht das, worüber wir abstimmen.', "But then it's no longer a four-day week, but a five-day week with one voluntary day. That's an interesting compromise – but not what we're voting on. // Ama o zaman bu artık dört günlük hafta değil, bir günü isteğe bağlı beş günlük hafta olur. İlginç bir uzlaşma – ama oylamaya sunulan bu değil. // Ali onda to više nije četverodnevna sedmica, nego petodnevna s jednim dobrovoljnim danom. To je zanimljiv kompromis – ali nije ono o čemu glasamo."],
    ]),
    x: [
      C('extended_listening', 'Welche zwei Argumente nennt Hannah?', ['mehr Konzentration durch Erholung und ein Tag für Projekte', 'weniger Kosten und weniger Lehrer', 'längere Ferien und mehr Sport'], 0),
      C('extended_listening', 'Wie entkräftet Yusuf Hannahs erstes Argument?', ['Der Stoff bliebe gleich, daher wären die anderen Tage länger.', 'Er sagt, niemand sei müde.', 'Er stimmt völlig zu.'], 0),
      C('speaker_intention', 'Was macht Yusuf mit seinem letzten Beitrag?', ['Er zeigt, dass Hannahs Vorschlag die Streitfrage verändert.', 'Er gibt auf.', 'Er wechselt das Thema.'], 0),
      M('listen_match', [['Erstens …, zweitens …', 'Argumente ordnen'], ['Daraus folgt aber nicht, dass …', 'einen logischen Schluss bestreiten'], ['Darf ich erwidern?', 'um das Wort bitten']]),
    ],
  },
  5: {
    i: "Contrasting and weighing positions: demgegenüber, andererseits, dem steht entgegen. // Görüşleri karşılaştırmak ve tartmak. // Suprotstavljanje i odvagivanje stavova.",
    g: ['de-g-argumentation-connectors', "To weigh positions: demgegenüber, andererseits, dem steht entgegen, dass …; zwar … aber; es mag sein, dass … // Görüşleri tartmak için: demgegenüber, andererseits, dem steht entgegen, dass … // Za odvagivanje stavova: demgegenüber, andererseits, dem steht entgegen, dass …",
      [['Demgegenüber steht das Argument der Kosten.', "Against this stands the argument of cost. // Buna karşı maliyet argümanı duruyor. // Nasuprot tome stoji argument troškova."], ['Es mag sein, dass die Umstellung Zeit kostet; dem steht jedoch ein langfristiger Nutzen gegenüber.', "It may be that the changeover takes time; however, this is offset by a long-term benefit. // Geçişin zaman alacağı doğru olabilir; buna karşın uzun vadeli bir fayda var. // Može biti da prelazak oduzima vrijeme; tome, međutim, stoji nasuprot dugoročna korist."]]],
    v: [w('demgegenüber', 'adverb', "in contrast, on the other hand // buna karşılık // nasuprot tome"), vb('überwiegen', 'überwiegt|überwog|hat überwogen', "to outweigh, to predominate // ağır basmak // prevladati|nadjačati")],
    s: [
      s('Wägt man Vor- und Nachteile ab, so überwiegen meines Erachtens die Vorteile.', "If you weigh up the pros and cons, in my view the advantages outweigh. // Artıları ve eksileri tartınca bence avantajlar ağır basıyor. // Ako se odvagnu prednosti i nedostaci, po mom mišljenju prevladavaju prednosti.", 'überwiegen'),
    ],
    x: [
      I('sentence_transformation', 'Mit „demgegenüber“: Die Befürworter loben die Flexibilität. Die Kritiker warnen vor Mehrkosten.', ['Die Befürworter loben die Flexibilität. Demgegenüber warnen die Kritiker vor Mehrkosten.']),
      I('sentence_transformation', 'Mit „Es mag sein, dass …“: Die Reform ist teuer. Sie lohnt sich langfristig.', ['Es mag sein, dass die Reform teuer ist, aber sie lohnt sich langfristig.', 'Es mag sein, dass die Reform teuer ist; langfristig lohnt sie sich aber.', 'Es mag sein, dass die Reform teuer ist, langfristig lohnt sie sich jedoch.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Dem steht entgegen, dass viele Eltern arbeiten.', 'Dem steht entgegen, dass viele Eltern arbeiten müssen werden.', 'Dem entgegen steht, viele Eltern arbeiten.'], 0),
      K('word_categorization', [['Gegenposition einleiten', ['demgegenüber', 'andererseits', 'dem steht entgegen']], ['Zugeständnis', ['zugegeben', 'es mag sein, dass', 'zwar']], ['Abwägen / Fazit', ['wägt man ab, so', 'unterm Strich', 'alles in allem']]]),
    ],
  },
  6: {
    i: "Refuting arguments politely and clearly. // Argümanları kibar ve net biçimde çürütmek. // Pristojno i jasno opovrgavanje argumenata.",
    v: [
      vb('entkräften', 'entkräftet|entkräftete|hat entkräftet', "to invalidate, to refute // geçersiz kılmak, çürütmek // oslabiti|opovrgnuti"),
      vb('relativieren', 'relativiert|relativierte|hat relativiert', "to put into perspective, to qualify // göreceleştirmek // relativizirati"),
      vb('zugestehen', 'gesteht zu|gestand zu|hat zugestanden', "to concede // kabul etmek, teslim etmek // priznati|dopustiti"),
      vb('verallgemeinern', 'verallgemeinert|verallgemeinerte|hat verallgemeinert', "to generalize // genellemek // generalizirati"),
      n('Trugschluss', 'm', 'die Trugschlüsse', "fallacy // safsata, yanlış çıkarım // pogrešan zaključak|zabluda"),
      n('Zirkelschluss', 'm', 'die Zirkelschlüsse', "circular reasoning // kısır döngü argümanı // kružni zaključak"),
      w('zutreffend', 'adjective', "accurate, correct // doğru, isabetli // tačan|ispravan"),
      w('unzulässig', 'adjective', "inadmissible // geçersiz, kabul edilemez // nedopustiv"),
      n('Einzelfall', 'm', 'die Einzelfälle', "individual case // tekil durum // pojedinačan slučaj"),
      vb('vorbringen', 'bringt vor|brachte vor|hat vorgebracht', "to put forward (an argument) // ileri sürmek // iznijeti (argument)"),
    ],
    r: 'widerlegen einwenden',
    s: [
      s('Ich gestehe Ihnen zu, dass das Beispiel zutreffend ist, aber es handelt sich um einen Einzelfall.', "I concede that the example is accurate, but it's an individual case. // Örneğin doğru olduğunu kabul ediyorum ama bu tekil bir durum. // Priznajem da je primjer tačan, ali radi se o pojedinačnom slučaju.", 'gestehe'),
      s('Aus einem Einzelfall auf alle zu schließen, ist eine unzulässige Verallgemeinerung.', "Drawing conclusions about everyone from a single case is an inadmissible generalization. // Tek bir durumdan herkes hakkında sonuç çıkarmak kabul edilemez bir genellemedir. // Iz pojedinačnog slučaja zaključivati o svima je nedopustiva generalizacija.", 'unzulässige'),
    ],
    x: [
      M('word_matching', [['ein Argument', 'entkräften'], ['einen Einwand', 'vorbringen'], ['einen Punkt', 'zugestehen'], ['eine Aussage', 'relativieren']]),
      C('appropriate_response', 'Ihr Gegenüber sagt: „Mein Nachbar ist arbeitslos und faul – also sind alle Arbeitslosen faul.“ Wie widersprechen Sie sachlich?', ['Aus einem Einzelfall kann man nicht auf alle schließen – das ist eine Verallgemeinerung.', 'Sie sind dumm.', 'Das stimmt, leider.'], 0),
      M('definition_matching', [['der Zirkelschluss', 'Die Begründung setzt das voraus, was bewiesen werden soll.'], ['der Trugschluss', 'eine falsche Schlussfolgerung, die richtig wirkt'], ['verallgemeinern', 'von wenigen Fällen auf alle schließen'], ['relativieren', 'eine Aussage einschränken oder in einen Zusammenhang stellen']]),
    ],
  },
  7: {
    i: "The preparation: preparing a debate position in a team. // Hazırlık: bir ekipte münazara pozisyonu hazırlamak. // Priprema: priprema stava za debatu u timu.",
    v: [n('Rollenverteilung', 'f', '(kein Plural)', "division of roles // rol dağılımı // podjela uloga"), vb('vorwegnehmen', 'nimmt vorweg|nahm vorweg|hat vorweggenommen', "to anticipate // önceden tahmin edip ele almak // predvidjeti|preduhitriti")],
    r: 'gegenargument entkraeften zudem schluessig',
    d: dl("Die Vorbereitung // Hazırlık // Priprema", "Three students prepare the contra position for a debate: 'Should social networks be banned for under-16s?' // Üç öğrenci bir münazara için aleyhte pozisyonu hazırlıyor: '16 yaş altına sosyal ağlar yasaklanmalı mı?' // Troje učenika priprema stav 'protiv' za debatu: 'Trebaju li društvene mreže biti zabranjene mlađima od 16?'", [
      ['Jana', 'Okay, wir sind Contra, also gegen ein Verbot. Was ist unser stärkstes Argument?', "OK, we're the opposition, so against a ban. What's our strongest argument? // Tamam, biz aleyhteyiz, yani yasağa karşıyız. En güçlü argümanımız ne? // Okej, mi smo 'protiv', dakle protiv zabrane. Koji je naš najjači argument?"],
      ['Ilias', 'Dass sich ein Verbot kaum kontrollieren lässt. Die Jüngeren würden einfach ein falsches Alter angeben. Folglich würde es nur auf dem Papier existieren.', "That a ban can hardly be enforced. Younger kids would simply give a false age. Consequently, it would only exist on paper. // Bir yasağın pek denetlenemeyeceği. Küçükler sadece yanlış yaş yazarlar. Dolayısıyla sadece kâğıt üzerinde kalır. // To da se zabrana teško može kontrolisati. Mlađi bi jednostavno upisali pogrešnu dob. Prema tome, postojala bi samo na papiru."],
      ['Marie', 'Gut, aber wir sollten auch ein inhaltliches Argument haben, nicht nur ein praktisches. Zum Beispiel: Jugendliche nutzen die Netzwerke auch, um sich zu informieren und Kontakte zu halten.', "Good, but we should also have an argument about substance, not just a practical one. For example: young people also use the networks to inform themselves and keep in touch. // İyi ama sadece pratik değil, içeriğe dair bir argümanımız da olmalı. Örneğin: Gençler ağları bilgi edinmek ve iletişimi sürdürmek için de kullanıyor. // Dobro, ali trebali bismo imati i sadržajni argument, ne samo praktični. Na primjer: mladi koriste mreže i da se informišu i održavaju kontakte."],
      ['Jana', 'Und wir müssen die Gegenseite vorwegnehmen. Die Pro-Seite wird mit psychischer Gesundheit argumentieren. Das sollten wir nicht bestreiten, sondern relativieren.', "And we have to anticipate the other side. The proposition will argue with mental health. We shouldn't deny that, but put it into perspective. // Karşı tarafı da önceden düşünmeliyiz. Lehte taraf ruh sağlığıyla argüman getirecek. Bunu inkâr etmemeli, göreceleştirmeliyiz. // I moramo predvidjeti drugu stranu. Strana 'za' će argumentirati psihičkim zdravljem. To ne bismo trebali poricati, nego relativizirati."],
      ['Ilias', 'Genau: Wir gestehen zu, dass es Risiken gibt, und sagen dann, dass Medienkompetenz besser schützt als ein Verbot.', "Exactly: we concede there are risks and then say that media literacy protects better than a ban. // Aynen: Risklerin olduğunu kabul ediyoruz, sonra medya okuryazarlığının yasaktan daha iyi koruduğunu söylüyoruz. // Tačno: priznajemo da postoje rizici i onda kažemo da medijska pismenost štiti bolje od zabrane."],
      ['Marie', 'Dann die Rollenverteilung: Jana hält die Eröffnungsrede, ich übernehme die Erwiderungen, Ilias die Schlussrunde.', "Then the division of roles: Jana gives the opening speech, I'll take the rebuttals, Ilias the closing round. // O zaman rol dağılımı: Açılış konuşmasını Jana yapar, karşılıkları ben üstlenirim, kapanışı Ilias. // Onda podjela uloga: Jana drži uvodni govor, ja preuzimam odgovore, Ilias završni krug."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist Ilias’ praktisches Argument?', ['Ein Verbot lässt sich kaum kontrollieren.', 'Soziale Netzwerke sind teuer.', 'Jugendliche lesen keine Zeitung.'], 0),
      C('dialogue_comprehension', 'Wie wollen sie mit dem Argument der psychischen Gesundheit umgehen?', ['es nicht bestreiten, sondern relativieren', 'es ignorieren', 'es lächerlich machen'], 0),
      M('word_matching', [['Jana', 'Eröffnungsrede'], ['Marie', 'Erwiderungen'], ['Ilias', 'Schlussrunde']]),
    ],
  },
  8: {
    i: "Speaking: delivering a two-minute opening statement. // Konuşma: iki dakikalık bir açılış konuşması yapmak. // Govor: dvominutni uvodni govor.",
    g: ['de-g-argumentation-connectors', "An opening statement: thesis – 2–3 arguments with connectors (erstens, zudem, darüber hinaus) – anticipating a counter-argument (Man könnte einwenden, …) – conclusion (Somit …). // Açılış konuşması: tez – bağlaçlarla 2–3 argüman – karşı argümanı önceden ele alma – sonuç. // Uvodni govor: teza – 2–3 argumenta s veznicima – predviđanje protuargumenta – zaključak.",
      [['Man könnte einwenden, dass das teuer ist. Langfristig spart es jedoch Geld.', "One could object that it's expensive. In the long term, however, it saves money. // Bunun pahalı olduğu ileri sürülebilir. Ancak uzun vadede para kazandırır. // Moglo bi se prigovoriti da je to skupo. Dugoročno, međutim, štedi novac."]]],
    v: [n('Redezeit', 'f', '(kein Plural)', "speaking time // konuşma süresi // vrijeme za govor")],
    r: 'eroeffnungsrede these zudem somit vorwegnehmen',
    x: [
      P('presentation', { text: 'Halten Sie eine Eröffnungsrede (ca. 2 Minuten) zu einer dieser Fragen: (a) Soll das Wahlalter bei Bundestagswahlen auf 16 sinken? (b) Soll es an Schulen ein Handyverbot geben? (c) Soll der öffentliche Nahverkehr kostenlos sein? Struktur: These – zwei bis drei Argumente – ein vorweggenommener Einwand – Schluss.', model: 'Sehr geehrte Jury, liebe Zuhörende, ich bin der Meinung, dass der öffentliche Nahverkehr kostenlos sein sollte. Erstens würden dann mehr Menschen das Auto stehen lassen, was die Luft in den Städten verbessert. Zudem wäre Mobilität nicht länger eine Frage des Geldbeutels. Darüber hinaus spart man Kosten für Fahrkartenautomaten und Kontrollen. Man könnte einwenden, dass das Ganze zu teuer ist. Dem steht jedoch entgegen, dass auch Staus und Umweltschäden die Gesellschaft viel Geld kosten. Somit ist ein kostenloser Nahverkehr keine Utopie, sondern eine Investition. Vielen Dank.' }, { hint: 'These – Argumente (erstens, zudem, darüber hinaus) – Einwand (Man könnte einwenden …) – Schluss (Somit …) // Tez – argümanlar – itiraz – sonuç // Teza – argumenti – prigovor – zaključak' }),
      P('read_aloud', { text: 'Sehr geehrte Jury, liebe Zuhörende: Ich bin der Meinung, dass wir handeln müssen – und zwar jetzt. Erstens … zweitens … Somit komme ich zu dem Schluss, dass …' }),
    ],
  },
  9: {
    i: "Writing a dialectical essay with a conclusion. // Sonuçlu diyalektik bir deneme yazmak. // Pisanje dijalektičkog eseja sa zaključkom.",
    v: [w('dialektisch', 'adjective', "dialectical (pro and contra) // diyalektik (lehte ve aleyhte) // dijalektički (za i protiv)"), w('meines Erachtens', 'phrase', "in my view // bence // po mom mišljenju")],
    r: 'eroerterung abwaegen ueberwiegen demgegenueber folglich zudem',
    x: [
      W('essay', "Write a dialectical essay (220–260 words) on ONE question: (a) 'Should the voting age be lowered to 16 for all elections?' (b) 'Should schools introduce a four-day week?' (c) 'Should social networks be banned for under-16s?' Structure: introduction (relevance, question) – arguments for (at least 2) – arguments against (at least 2) – weighing and own conclusion. Use a wide range of argumentation connectors. Do not invent statistics. // Bir soru üzerine diyalektik bir deneme yazın (220–260 sözcük). Çok çeşitli bağlaçlar kullanın. İstatistik uydurmayın. // Napišite dijalektički esej (220–260 riječi) o JEDNOM pitanju. Koristite raznolike veznike. Ne izmišljajte statistike.", 220, 260, ['structure', 'coherence', 'grammar', 'vocabulary', 'task'],
        'Soziale Netzwerke erst ab 16?\n\nFast alle Jugendlichen nutzen soziale Netzwerke – viele schon lange vor ihrem 16. Geburtstag. Gleichzeitig wächst die Sorge über die Folgen für ihre Gesundheit. Deshalb wird diskutiert, ob man die Nutzung für unter 16-Jährige verbieten sollte.\n\nFür ein Verbot spricht zunächst der Schutz der psychischen Gesundheit. Ständige Vergleiche mit scheinbar perfekten Leben können das Selbstwertgefühl belasten. Zudem sind Kinder Inhalten ausgesetzt, die nicht für sie geeignet sind, etwa Gewalt oder Hass. Darüber hinaus würde ein Verbot Eltern den Rücken stärken, die ihren Kindern das Smartphone nicht ganz verbieten wollen, aber Grenzen setzen möchten.\n\nDemgegenüber steht vor allem ein praktisches Argument: Ein Verbot ließe sich kaum kontrollieren, da Kinder ihr Alter leicht falsch angeben können. Ferner nutzen Jugendliche die Netzwerke nicht nur zur Unterhaltung, sondern auch, um sich zu informieren, kreativ zu sein und Freundschaften zu pflegen. Ein Verbot würde sie von diesen Möglichkeiten ausschließen, statt sie auf einen verantwortungsvollen Umgang vorzubereiten.\n\nWägt man die Argumente ab, so halte ich ein vollständiges Verbot meines Erachtens nicht für die beste Lösung. Sinnvoller wären strengere Pflichten für die Plattformen, etwa beim Jugendschutz, sowie mehr Medienbildung in der Schule. Folglich sollte man nicht die Jugendlichen aussperren, sondern die Netzwerke sicherer machen.',
        ["introduction with relevance and question // önem ve soru içeren giriş // uvod s relevantnošću i pitanjem", "2+ arguments for, 2+ against // 2+ lehte, 2+ aleyhte // 2+ za, 2+ protiv", "connectors: zunächst, zudem, darüber hinaus, demgegenüber, ferner, folglich // bağlaçlar: zunächst, zudem, darüber hinaus, demgegenüber, ferner, folglich // veznici: zunächst, zudem, darüber hinaus, demgegenüber, ferner, folglich", "weighing + own position // tartma + kendi görüş // odvagivanje + vlastiti stav", "neutral, formal register // nötr, resmî üslup // neutralan, formalan registar"]),
    ],
  },
  10: {
    i: "Review: debating with structured argumentation. // Tekrar: yapılandırılmış argümanlarla tartışmak. // Ponavljanje: debatovanje strukturiranom argumentacijom.",
    r: 'begruendung schlussfolgerung stichhaltig schluessig untermauern einwenden totschlagargument zudem somit demgegenueber ueberwiegen entkraeften relativieren zugestehen verallgemeinern einzelfall',
    x: [
      Z('multiple_blanks', '___ ist die Maßnahme günstig. ___ lässt sie sich schnell umsetzen. ___ steht das Argument, dass sie wenig bewirkt. ___ überwiegen die Vorteile.', [['Erstens', ['Erstens', 'Darüber hinaus', 'Demgegenüber', 'Alles in allem']], ['Darüber hinaus', ['Erstens', 'Darüber hinaus', 'Demgegenüber', 'Alles in allem']], ['Demgegenüber', ['Erstens', 'Darüber hinaus', 'Demgegenüber', 'Alles in allem']], ['Alles in allem', ['Erstens', 'Darüber hinaus', 'Demgegenüber', 'Alles in allem']]]),
      C('correct_sentence_selection', 'Welche Reaktion entkräftet ein Argument, statt den Gegner anzugreifen?', ['Ihr Beispiel ist ein Einzelfall; die Mehrheit erlebt es anders.', 'Sie haben doch keine Ahnung.', 'Darüber rede ich nicht.'], 0),
      K('word_categorization', [['stichhaltig', ['ein Argument mit Beleg', 'eine schlüssige Begründung']], ['Scheinargument / Fehlschluss', ['„Das war schon immer so.“', '„Mein Nachbar …, also alle …“', 'ein Zirkelschluss']]]),
      R('free_conversation', "Hold a short debate with a partner on: 'Should homework be abolished?' Take the contra side. Use argumentation connectors and react to the other side. // Bir partnerle kısa bir münazara yapın: 'Ev ödevi kaldırılmalı mı?' Aleyhte tarafı alın. // Održite kratku debatu s partnerom: 'Treba li ukinuti domaće zadaće?' Zauzmite stranu 'protiv'.", [
        ['Partner', 'Hausaufgaben sollten abgeschafft werden. Erstens sind die Schüler nach der Schule erschöpft, zweitens hängt der Erfolg zu sehr von den Eltern ab.', "Homework should be abolished. First, students are exhausted after school; second, success depends too much on the parents. // Ev ödevi kaldırılmalı. Birincisi öğrenciler okuldan sonra bitkin, ikincisi başarı fazlasıyla ebeveynlere bağlı. // Domaće zadaće treba ukinuti. Prvo, učenici su nakon škole iscrpljeni, drugo, uspjeh previše zavisi od roditelja."],
        { learner: true, speaker: 'Sie', t: 'Ich gestehe Ihnen zu, dass nicht alle Eltern gleich helfen können. Daraus folgt aber nicht, dass Hausaufgaben abgeschafft werden müssen. Man könnte sie zum Beispiel in der Schule erledigen lassen.' },
        ['Partner', 'Dann sind es aber keine Hausaufgaben mehr.', "But then they're no longer homework. // Ama o zaman artık ev ödevi olmaz. // Ali onda to više nisu domaće zadaće."],
        { learner: true, speaker: 'Sie', t: 'Mag sein – entscheidend ist doch, dass geübt wird. Zudem lernen Schüler dabei, selbstständig zu arbeiten. Somit hat das Üben einen Wert, egal wo es stattfindet.' },
      ]),
    ],
  },
};
