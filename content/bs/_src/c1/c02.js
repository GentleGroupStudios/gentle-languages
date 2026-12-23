// C1 c02 Argumentacija – Citing and arguing
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'The vocabulary of argument: premises, counter-examples, refuting and substantiating. // Wortschatz der Argumentation: Prämissen, Gegenbeispiele, widerlegen, untermauern. // Tartışma dili: öncüller, karşı örnekler, çürütmek, desteklemek.',
    r: 'tvrdnja dokaz argument opovrgnuti stav protuargument',
    v: [
      n('premisa', 'f', 'premise', 'premise // die Prämisse // öncül'),
      n('sofizam', 'm', 'sofizmi', 'sophism|specious argument // der Sophismus|der Scheinbeweis // safsata'),
      n('kontraprimjer', 'm', 'kontraprimjeri', 'counter-example // das Gegenbeispiel // karşı örnek'),
      n('uopćavanje', 'n', 'uopćavanja', 'generalisation // die Verallgemeinerung // genelleme'),
      n('zaključivanje', 'n', null, 'reasoning|inference // das Schlussfolgern // akıl yürütme|çıkarım'),
      v('valjan', 'adjective', 'valid|sound // gültig|stichhaltig // geçerli', { f: { f: 'valjana', n: 'valjano' } }),
      vb('potkrijepiti', 'potkrijepim,potkrijepe,potkrijepio', 'to substantiate|to back up // untermauern|belegen // desteklemek|kanıtlamak'),
      vb('pobiti', 'pobijem,pobiju,pobio', 'to refute|to rebut // widerlegen // çürütmek', { n: 'pobiti argument / tezu; do not confuse with pobiti = to kill (many). // Nicht verwechseln mit pobiti = töten (viele). // pobiti (çok kişiyi) öldürmek anlamıyla karıştırmayın.' }),
      n('logička greška', 'f', 'logičke greške', 'logical fallacy // der Fehlschluss // mantık hatası'),
      vb('pozivati se', 'pozivam se,pozivaju se,pozivao se', 'to invoke|to appeal to (a source) // sich berufen auf // (bir kaynağa) dayanmak', { n: 'pozivati se na + acc.: pozivati se na autoritet // sich auf eine Autorität berufen // bir otoriteye dayanmak' }),
    ],
    s: [
      s('Jedan kontraprimjer dovoljan je da se pobije uopćavanje „svi studenti varaju“.', 'A single counter-example is enough to refute the generalisation “all students cheat”. // Ein Gegenbeispiel genügt, um die Verallgemeinerung „alle Studierenden schummeln“ zu widerlegen. // “Bütün öğrenciler kopya çeker” genellemesini çürütmek için tek bir karşı örnek yeterlidir.', 'kontraprimjer'),
      s('Tvrdnju morate potkrijepiti podacima, a ne pozivanjem na autoritet.', 'You must back up your claim with data, not by appealing to authority. // Sie müssen Ihre Behauptung mit Daten belegen, nicht mit Berufung auf eine Autorität. // İddianızı otoriteye dayanarak değil, verilerle desteklemelisiniz.', 'potkrijepiti'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['premisa', 'pretpostavka iz koje se izvodi zaključak'], ['kontraprimjer', 'slučaj koji pokazuje da pravilo ne važi uvijek'], ['uopćavanje', 'zaključak o svima na osnovu nekolicine'], ['logička greška', 'pogrešan način zaključivanja']], { i: I3.def }),
      C('antonym_selection', 'potkrijepiti tvrdnju ↔ ?', ['pobiti tvrdnju', 'iznijeti tvrdnju', 'ponoviti tvrdnju'], 0, { i: I3.ant }),
      C('vocabulary_in_context', 'Argument je ___ samo ako zaključak zaista slijedi iz premisa.', ['valjan', 'opširan', 'zanimljiv'], 0),
      K('word_categorization', [['strengthens an argument // stärkt ein Argument // argümanı güçlendirir', ['potkrijepiti podacima', 'navesti primjer', 'valjano zaključivanje']], ['weakens an argument // schwächt ein Argument // argümanı zayıflatır', ['kontraprimjer', 'logička greška', 'brzopleto uopćavanje']]]),
    ],
  },
  2: {
    i: 'Reporting sources: prema autoru, kako navodi, autorica ističe, prema mišljenju … // Quellen wiedergeben: prema autoru, kako navodi … // Kaynak aktarma: prema autoru, kako navodi …',
    r: 'kako-navodi istice-se tvrdi-se-da',
    v: [
      n('parafraza', 'f', 'parafraze', 'paraphrase // die Paraphrase // başka sözcüklerle anlatım'),
      vb('citirati', 'citiram,citiraju,citirao', 'to quote|to cite // zitieren // alıntılamak'),
      v('prema mišljenju', 'phrase', 'in the opinion of // nach Meinung von // … görüşüne göre', { n: 'prema mišljenju + gen.: prema mišljenju autorice // nach Meinung der Autorin // yazarın görüşüne göre' }),
      v('u tom smislu', 'phrase', 'in this sense|in that respect // in diesem Sinne // bu anlamda'),
    ],
    s: [
      s('Prema mišljenju autorice, jezička politika ne može se razumjeti bez historijskog konteksta.', 'In the author’s opinion, language policy cannot be understood without its historical context. // Nach Meinung der Autorin lässt sich Sprachpolitik nicht ohne historischen Kontext verstehen. // Yazara göre dil politikası tarihsel bağlam olmadan anlaşılamaz.', 'Prema mišljenju'),
      s('Autor ne tvrdi da je reforma propala, nego da su njeni rezultati ostali ispod očekivanja.', 'The author does not claim the reform failed, but that its results fell short of expectations. // Der Autor behauptet nicht, die Reform sei gescheitert, sondern dass ihre Ergebnisse hinter den Erwartungen blieben. // Yazar reformun başarısız olduğunu değil, sonuçlarının beklentilerin altında kaldığını öne sürüyor.', 'ne tvrdi'),
    ],
    g: gn('bs-g-reported-speech-academic', 'Reporting verbs carry the writer’s stance. Neutral: navodi, kaže, piše, opisuje. Agreement or strength: ističe, naglašava, pokazuje, dokazuje (only if it is really proven!). Distance: tvrdi, smatra, prema njemu, navodno. Frames: Prema X-u …; Kako navodi X, …; X ističe da …; Prema mišljenju X-a … After „da“ keep the original tense; the citation (autor, godina, stranica) goes in brackets or a footnote. // Redeeinleitende Verben zeigen die Haltung: neutral navodi, kaže; zustimmend ističe, pokazuje; distanziert tvrdi, navodno. Rahmen: Prema X-u …; Kako navodi X … // Aktarma fiilleri yazarın tutumunu taşır: tarafsız navodi, kaže; onaylayan ističe, pokazuje; mesafeli tvrdi, navodno. Kalıplar: Prema X-u …; Kako navodi X …',
      [['Kako navodi Hodžić (izmišljen autor), većina ispitanika čita na mobitelu.', 'As Hodžić (an invented author) states, most respondents read on their phones. // Wie Hodžić (erfunden) angibt, lesen die meisten Befragten am Handy. // Hodžić’in (uydurma yazar) belirttiği gibi, katılımcıların çoğu telefonda okuyor.'], ['Autorica ističe da su rezultati preliminarni.', 'The author stresses that the results are preliminary. // Die Autorin betont, dass die Ergebnisse vorläufig sind. // Yazar sonuçların ön bulgular olduğunu vurguluyor.']]),
    xa: 'o0 t1',
    x: [
      C('correct_sentence_selection', 'Which verb shows that the writer keeps a distance from the claim? // Welches Verb zeigt Distanz? // Hangi fiil yazarın iddiaya mesafeli olduğunu gösterir?', ['Autor tvrdi da su mladi nezainteresovani za politiku.', 'Autor pokazuje da su mladi nezainteresovani za politiku.', 'Autor dokazuje da su mladi nezainteresovani za politiku.'], 0, { x: 'tvrdi = claims (the writer does not necessarily agree); pokazuje/dokazuje = the writer accepts it as shown. // tvrdi = behauptet; pokazuje/dokazuje = akzeptiert. // tvrdi = iddia ediyor; pokazuje/dokazuje = kabul edilmiş.' }),
      I('sentence_transformation', 'Report it: Hasanović: “Čitanje je u krizi.” → Prema Hasanoviću … // Gib wieder: // Aktarın:', 'Prema Hasanoviću, čitanje je u krizi.'),
      I('sentence_transformation', 'Report it with “kako navodi”: Bećirević: “Uzorak je mali.” → // Mit „kako navodi“: // “kako navodi” ile:', 'Kako navodi Bećirević, uzorak je mali.'),
      C('case_selection', 'Prema mišljenju ___ (profesorica Begić), tekst je preopširan.', ['profesorice Begić', 'profesorici Begić', 'profesoricu Begić'], 0),
    ],
  },
  3: {
    i: 'Hedging: moglo bi se reći, čini se, donekle, u izvjesnoj mjeri. // Abschwächen: moglo bi se reći, čini se … // Yumuşatma: moglo bi se reći, čini se …',
    r: 'po-svemu-sudeci donekle vjerovatno',
    v: [
      v('moglo bi se reći', 'phrase', 'one could say // man könnte sagen // denebilir ki', { reg: 'formal' }),
      v('u izvjesnoj mjeri', 'phrase', 'to a certain extent // in gewissem Maße // belli bir ölçüde'),
      v('ne bi se moglo isključiti', 'phrase', 'it cannot be ruled out // es ist nicht auszuschließen // göz ardı edilemez|ihtimal dışı değildir', { reg: 'formal' }),
    ],
    s: [
      s('Moglo bi se reći da je reforma u izvjesnoj mjeri uspjela.', 'One could say the reform succeeded to a certain extent. // Man könnte sagen, die Reform sei in gewissem Maße gelungen. // Reformun belli bir ölçüde başarılı olduğu söylenebilir.', 'Moglo bi se reći'),
      s('Ne bi se moglo isključiti da su ispitanici davali društveno poželjne odgovore.', 'It cannot be ruled out that the respondents gave socially desirable answers. // Es ist nicht auszuschließen, dass die Befragten sozial erwünschte Antworten gaben. // Katılımcıların sosyal açıdan arzu edilen cevaplar vermiş olması ihtimal dışı değildir.', 'Ne bi se moglo isključiti'),
    ],
    g: gn('bs-g-hedging', 'Hedging softens a claim so that it matches the evidence. Tools: conditional (moglo bi se reći, rekla bih), impersonal verbs (čini se, izgleda, pokazuje se), adverbs (vjerovatno, donekle, uglavnom, po svemu sudeći), limiting phrases (u izvjesnoj mjeri, barem u ovom uzorku), double negation (nije nevažno, ne bi se moglo isključiti). Too much hedging sounds evasive: hedge the uncertain part, not every sentence. // Abschwächen passt die Aussage an die Beweislage an: Konditional, čini se, vjerovatno, donekle, u izvjesnoj mjeri, doppelte Verneinung (nije nevažno). Zu viel wirkt ausweichend. // Yumuşatma iddiayı kanıta uydurur: şart kipi, čini se, vjerovatno, donekle, u izvjesnoj mjeri, çift olumsuz (nije nevažno). Fazlası kaçamak görünür.',
      [['Čini se da su mlađi ispitanici nešto skloniji promjenama.', 'Younger respondents seem somewhat more open to change. // Jüngere Befragte scheinen etwas offener für Veränderungen. // Genç katılımcılar değişime biraz daha yatkın görünüyor.'], ['Nije nevažno ni to što je anketa bila anonimna.', 'It is not unimportant either that the survey was anonymous. // Nicht unwichtig ist auch, dass die Umfrage anonym war. // Anketin anonim olması da önemsiz değil.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Hedge it: “Reforma je uspjela.” → Moglo bi se reći … // Schwäche ab: // Yumuşatın:', 'Moglo bi se reći da je reforma uspjela.|Moglo bi se reći da je reforma donekle uspjela.'),
      C('correct_sentence_selection', 'Which sentence is best hedged for a small, non-representative study? // Welcher Satz ist für eine kleine Studie angemessen? // Küçük bir çalışma için hangi cümle uygun?', ['Rezultati upućuju na to da bi, barem u ovom uzorku, čitanje moglo biti povezano s uspjehom.', 'Rezultati dokazuju da čitanje uvijek dovodi do uspjeha.', 'Možda se možda čini da bi možda moglo biti tako.'], 0),
      M('word_matching', [['vjerovatno', 'probably // wahrscheinlich // muhtemelen'], ['donekle', 'to some extent // einigermaßen // bir dereceye kadar'], ['uglavnom', 'mostly // größtenteils // çoğunlukla'], ['čini se', 'it seems // es scheint // görünüyor ki']]),
      Z('multiple_blanks', 'Rezultati su ___ ohrabrujući, ali ___ bi se reći da je problem riješen.', ['donekle :: donekle,potpuno,nikako', 'teško :: teško,lako,sigurno'], 'The results are somewhat encouraging, but it could hardly be said the problem is solved. // Die Ergebnisse sind einigermaßen ermutigend, aber man könnte kaum sagen, das Problem sei gelöst. // Sonuçlar bir ölçüde cesaret verici ama sorunun çözüldüğü pek söylenemez.'),
    ],
  },
  4: {
    i: 'Read a polemic: two invented commentators disagree about grading in schools. // Lies eine Polemik zweier erfundener Kommentatoren über Schulnoten. // Okuyun: iki uydurma yorumcu okul notları konusunda tartışıyor.',
    v: [
      n('polemika', 'f', 'polemike', 'polemic|public debate in writing // die Polemik|die Streitschrift // polemik|yazılı tartışma'),
      n('oponent', 'm', 'oponenti', 'opponent (in a debate) // der Kontrahent // karşı taraf|muhatap', { n: 'Feminine: oponentica. // Weiblich: oponentica. // Dişil: oponentica.' }),
      v('podmetnuti tezu', 'phrase', 'to attribute a claim falsely (straw man) // jemandem eine These unterschieben // birine söylemediği bir iddia yakıştırmak'),
    ],
    rd: rd2('Petice nisu problem – ili jesu?', 'essay',
      FIC + ' Prije dvije sedmice kolega Adnan Mešić (izmišljen kolumnista) napisao je da su „petice obezvrijeđene“ i da „danas svako dijete ima sve petice“. Njegov tekst je izazvao burne reakcije, pa mi dozvolite da se uključim u polemiku.\n\nPrvo, oponent polazi od uopćavanja koje nije potkrijepljeno nikakvim podacima. „Svako dijete“ nije isto što i „mnogo djece u nekim školama“. Ako se želi tvrditi da ocjene rastu, treba pokazati kako su se mijenjale kroz godine, i to u više škola, a ne se pozivati na lični utisak iz roditeljskih sastanaka.\n\nDrugo, kolega Mešić mi je, odgovarajući na moj raniji komentar, podmetnuo tezu da sam „protiv ocjenjivanja“. Nisam. Tvrdila sam samo da ocjena sama po sebi malo govori o tome šta dijete zaista zna. To je bitna razlika.\n\nTreće – i tu se moramo složiti – postoji stvaran problem: ako se ocjene u različitim školama dodjeljuju po različitim kriterijima, onda upis u srednju školu ili na fakultet nije pravedan. Ali rješenje nije u tome da se djeci „uzmu petice“, nego u jasnijim i zajedničkim kriterijima.\n\nZaključno, u polemici bi trebalo raspravljati o argumentima, a ne o tome ko je „mekan“, a ko „strog“. Djeci to ne pomaže.',
      [['obezvrijediti', 'to devalue // entwerten // değersizleştirmek'], ['buran', 'stormy|heated // stürmisch|heftig // fırtınalı|hararetli'], ['utisak', 'impression // der Eindruck // izlenim'], ['dodjeljivati', 'to award|to assign // vergeben // vermek|tahsis etmek'], ['upis', 'enrolment // die Einschreibung // kayıt']],
      [
        qi('Šta je cilj teksta?', ['odgovoriti na tuđi tekst i ispraviti njegove argumente', 'pohvaliti kolumnistu Mešića', 'objasniti historiju ocjenjivanja'], 0),
        qs('Koju logičku grešku autorica prvo pripisuje oponentu?', ['nepotkrijepljeno uopćavanje', 'pozivanje na statistiku', 'previše primjera'], 0),
        qm('Šta autorica zapravo tvrdi o ocjenama?', ['da ocjena sama malo govori o stvarnom znanju', 'da ocjene treba ukinuti', 'da su sve ocjene pravedne'], 0),
        qt('Autorica se ni u čemu ne slaže s oponentom.', 1, 'She agrees there is a real problem with differing criteria. // Sie stimmt zu, dass es ein Problem gibt. // Farklı ölçütlerle ilgili gerçek bir sorun olduğunu kabul ediyor.'),
        qv('„Podmetnuti tezu“ u drugom pasusu znači …', ['pripisati nekome stav koji nije iznio', 'ukrasti nečiji tekst', 'citirati nekoga tačno'], 0),
      ]),
    x: [
      C('main_idea', 'What is the tone of the text? // Welchen Ton hat der Text? // Metnin tonu nasıl?', ['firm but fair // bestimmt, aber fair // kararlı ama adil', 'insulting // beleidigend // hakaret dolu', 'indifferent // gleichgültig // kayıtsız'], 0),
      O('sentence_ordering', 'Order the steps of the author’s argument. // Ordne die Schritte der Argumentation. // Yazarın argümanının adımlarını sıralayın.', 'Upozorava na nepotkrijepljeno uopćavanje. || Odbacuje tezu koja joj je podmetnuta. || Priznaje stvaran problem. || Predlaže rješenje i poziva na raspravu o argumentima.'),
      C('missing_paragraph', 'Which sentence would best continue paragraph 3 (“Treće …”)? // Welcher Satz setzt Absatz 3 fort? // 3. paragrafı hangi cümle en iyi sürdürür?', ['Zajednički kriteriji omogućili bi da ista petica znači isto u Zenici i u Mostaru.', 'Moj sin uvijek dobija petice.', 'Mešić inače piše loše.'], 0, { i: I3.miss }),
    ],
  },
  5: {
    i: 'Listen to an invented TV debate on banning phones in schools. // Hör eine erfundene TV-Debatte über ein Handyverbot an Schulen. // Okullarda telefon yasağı üzerine uydurma bir TV tartışması dinleyin.',
    r: 'debata voditeljica',
    v: [
      n('sagovornik', 'm', 'sagovornici', 'interlocutor|guest (in a talk) // der Gesprächspartner // muhatap|konuk', { n: 'Feminine: sagovornica. // Weiblich: sagovornica. // Dişil: sagovornica.' }),
      v('upasti u riječ', 'phrase', 'to interrupt (cut in) // ins Wort fallen // sözünü kesmek', { reg: 'informal' }),
      v('pustite me da završim', 'phrase', 'let me finish // lassen Sie mich ausreden // bitirmeme izin verin'),
    ],
    s: [
      s('Izvinite što upadam u riječ, ali to jednostavno nije tačno.', 'Sorry to interrupt, but that simply isn’t true. // Entschuldigung, dass ich unterbreche, aber das stimmt einfach nicht. // Sözünüzü kestiğim için özür dilerim ama bu düpedüz doğru değil.', 'upadam u riječ'),
      s('Pustite me da završim misao, pa ćete onda odgovoriti.', 'Let me finish my thought, and then you can reply. // Lassen Sie mich den Gedanken zu Ende führen, dann können Sie antworten. // Düşüncemi bitirmeme izin verin, sonra cevap verirsiniz.', 'Pustite me da završim'),
    ],
    xa: 'd0 r1',
    x: [
      C('extended_listening', 'Which compromise does the presenter suggest at the end? // Welchen Kompromiss schlägt die Moderatorin vor? // Sunucu sonunda hangi uzlaşmayı öneriyor?', ['phones allowed only for lessons that need them // Handys nur für Unterricht, der sie braucht // telefonlar yalnızca gerektiren derslerde', 'a total ban // ein totales Verbot // tam yasak', 'no rules at all // gar keine Regeln // hiç kural yok'], 0, { i: LISTEN, a: 'Ovo je izmišljena debata. Voditeljica: Dobro veče. Moji sagovornici večeras su direktorica jedne gimnazije i predstavnik udruženja učenika. Gospođo direktorice? Direktorica: Mi smo mobitele zabranili na odmorima i, iskreno, djeca se ponovo razgovaraju. Učenik: Izvinite što upadam u riječ, ali to je anegdota, a ne dokaz. Osim toga, mobitel je i alat za učenje. Direktorica: Pustite me da završim. Ne tvrdim da je mobitel zlo, nego da ga treba koristiti s mjerom. Voditeljica: Da li bi kompromis mogao biti da se mobiteli koriste samo na časovima na kojima su zaista potrebni?' }),
      C('speaker_intention', 'Why does the student call the principal’s point “an anecdote”? // Warum nennt der Schüler es „Anekdote“? // Öğrenci neden buna “anekdot” diyor?', ['to say it is a personal impression, not evidence // um zu sagen, es sei kein Beweis // bunun kanıt değil kişisel izlenim olduğunu söylemek için', 'to praise her story // um ihre Geschichte zu loben // hikâyesini övmek için', 'to change the topic // um das Thema zu wechseln // konuyu değiştirmek için'], 0, { a: 'Izvinite što upadam u riječ, ali to je anegdota, a ne dokaz.' }),
      I('listen_type', I3.listen, 'Ne tvrdim da je mobitel zlo, nego da ga treba koristiti s mjerom.', { a: 'Ne tvrdim da je mobitel zlo, nego da ga treba koristiti s mjerom.' }),
      C('identify_spoken_word', 'Which word do you hear? // Welches Wort hörst du? // Hangi kelimeyi duyuyorsunuz?', ['sagovornici', 'savjetnici', 'saradnici'], 0, { a: 'Moji sagovornici večeras su direktorica jedne gimnazije i predstavnik udruženja učenika.', i: 'Which word do you hear? // Welches Wort hörst du? // Hangi kelimeyi duyuyorsunuz?' }),
    ],
  },
  6: {
    i: 'Disagreeing politely and firmly: Dozvolite da se ne složim … // Höflich und bestimmt widersprechen. // Kibar ama kararlı biçimde karşı çıkmak.',
    r: 'dozvolite-da-se-ne-slozim slazem-se-samo-djelimicno to-ne-stoji',
    v: [
      v('uz dužno poštovanje', 'phrase', 'with all due respect // bei allem Respekt // tüm saygımla', { reg: 'formal' }),
      v('fer primjedba', 'phrase', 'a fair point // ein fairer Einwand // haklı bir itiraz', { reg: 'informal' }),
      v('svodi se na', 'phrase', 'it comes down to // es läuft hinaus auf // … meselesine varıyor'),
    ],
    d: dl('Dozvolite da se ne složim // Erlauben Sie mir zu widersprechen // Katılmadığımı söylememe izin verin', 'Two colleagues, Emina and Dario, at a staff meeting about online teaching (invented). // Zwei Kollegen bei einer Teamsitzung über Online-Unterricht (erfunden). // İki meslektaş, çevrim içi eğitim üzerine bir toplantıda (uydurma).', [
      ['Dario', 'Online nastava se pokazala kao neuspjeh. Studenti ništa nisu naučili.', 'Online teaching turned out to be a failure. The students learned nothing. // Online-Unterricht war ein Misserfolg. Die Studierenden haben nichts gelernt. // Çevrim içi eğitim başarısız oldu. Öğrenciler hiçbir şey öğrenmedi.'],
      ['Emina', 'Uz dužno poštovanje, dozvolite da se ne složim. „Ništa nisu naučili“ – to ne stoji. Rezultati ispita na mom predmetu bili su slični kao ranije.', 'With all due respect, allow me to disagree. “They learned nothing” – that doesn’t hold. Exam results in my course were similar to before. // Bei allem Respekt, erlauben Sie mir zu widersprechen. „Nichts gelernt“ – das stimmt so nicht. Die Prüfungsergebnisse in meinem Fach waren ähnlich wie früher. // Tüm saygımla katılmadığımı söylememe izin verin. “Hiçbir şey öğrenmediler” doğru değil. Benim dersimde sınav sonuçları öncekine benzerdi.'],
      ['Dario', 'Možda kod vas. Ali na praktičnim predmetima razlika je ogromna.', 'Maybe in your course. But in practical subjects the difference is huge. // Vielleicht bei Ihnen. Aber in praktischen Fächern ist der Unterschied enorm. // Belki sizde. Ama uygulamalı derslerde fark çok büyük.'],
      ['Emina', 'To je fer primjedba i tu se slažem. Onda se, zapravo, sve svodi na pitanje koji predmeti mogu online, a koji ne.', 'That’s a fair point and I agree there. So it really comes down to which subjects can work online and which can’t. // Das ist ein fairer Einwand, da stimme ich zu. Dann läuft alles auf die Frage hinaus, welche Fächer online gehen und welche nicht. // Haklı bir itiraz, orada katılıyorum. O zaman mesele hangi derslerin çevrim içi olabileceğine varıyor.'],
      ['Dario', 'Dobro, to je preciznije nego što sam ja rekao. Mogli bismo napraviti pregled po predmetima.', 'Fine, that’s more precise than what I said. We could do an overview by subject. // Gut, das ist präziser als meine Aussage. Wir könnten eine Übersicht nach Fächern machen. // Peki, bu benim söylediğimden daha kesin. Derslere göre bir değerlendirme yapabiliriz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'How does Emina weaken Dario’s claim? // Wie schwächt Emina Darios Behauptung? // Emina, Dario’nun iddiasını nasıl zayıflatıyor?', ['with a counter-example from her own course // mit einem Gegenbeispiel aus ihrem Fach // kendi dersinden bir karşı örnekle', 'by insulting him // indem sie ihn beleidigt // ona hakaret ederek', 'by changing the topic // durch Themenwechsel // konuyu değiştirerek'], 0),
      C('dialogue_comprehension', 'What do they agree on at the end? // Worauf einigen sie sich? // Sonunda neyde anlaşıyorlar?', ['to analyse the question subject by subject // die Frage nach Fächern zu prüfen // soruyu ders ders incelemekte', 'to end online teaching // Online-Unterricht zu beenden // çevrim içi eğitimi bitirmekte', 'nothing // auf nichts // hiçbir şeyde'], 0),
      C('appropriate_response', 'Your colleague says: “Svi znaju da je to tako.” You disagree politely. // Dein Kollege sagt: „Alle wissen, dass es so ist.“ // Meslektaşınız “Herkes bunun böyle olduğunu biliyor” diyor.', ['Uz dužno poštovanje, „svi znaju“ nije argument. Imate li neke podatke?', 'Niko ništa ne zna.', 'Ćuti.'], 0),
      R('roleplay', 'Disagree with a colleague who claims “Mladi danas ne čitaju.” Use a polite opener, a counter-argument and find partial agreement. // Widersprich einem Kollegen, der behauptet „Junge Leute lesen heute nicht“. // “Gençler bugün okumuyor” diyen meslektaşınıza karşı çıkın.', [
        ['Kolega', 'Mladi danas uopće ne čitaju, samo gledaju video-snimke.', 'Young people today don’t read at all, they just watch videos. // Junge Leute lesen überhaupt nicht, sie schauen nur Videos. // Gençler bugün hiç okumuyor, sadece video izliyor.'],
        ['Ti', '…', true],
        ['Kolega', 'Dobro, ali ne čitaju knjige, nego poruke i objave.', 'OK, but they don’t read books, they read messages and posts. // Gut, aber keine Bücher, nur Nachrichten und Posts. // Tamam ama kitap değil, mesaj ve gönderi okuyorlar.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: the tradition of polemics in the region – and the rules of a fair debate. // Kultur: die Tradition der Polemik in der Region. // Kültür: bölgedeki polemik geleneği ve adil tartışmanın kuralları.',
    v: [
      n('polemičar', 'm', 'polemičari', 'polemicist|debater // der Polemiker // polemikçi', { n: 'Feminine: polemičarka. // Weiblich: polemičarka. // Dişil: polemičarka.' }),
      v('napad na ličnost', 'phrase', 'personal attack (ad hominem) // der persönliche Angriff // kişiye saldırı'),
    ],
    c: 'In the former Yugoslav space, written polemics were long a respected public genre: writers, critics and scholars answered each other in newspapers and journals, sometimes over months. A well-known example from the region is the so-called “conflict on the literary left” in the 1930s, in which Miroslav Krleža took part, among others with his text “Dijalektički antibarbarus” (1939). Polemics in Bosnian newspapers and on public broadcasters still often concern language, education and history. Teachers of rhetoric usually stress the same rules: answer the argument, not the person (no napad na ličnost); quote your opponent accurately; separate facts from opinion; admit where the other side is right. These rules matter especially when the topic is sensitive and the public is divided. (Facts to be checked by a reviewer.) // Im ehemaligen jugoslawischen Raum war die schriftliche Polemik lange ein angesehenes Genre: Schriftsteller, Kritiker und Wissenschaftler antworteten einander in Zeitungen und Zeitschriften, manchmal monatelang. Ein bekanntes Beispiel ist der sogenannte „Konflikt auf der literarischen Linken“ in den 1930er-Jahren, an dem u. a. Miroslav Krleža mit dem Text „Dijalektički antibarbarus“ (1939) beteiligt war. Polemiken in bosnischen Medien betreffen heute oft Sprache, Bildung und Geschichte. Regeln: auf das Argument antworten, nicht auf die Person; genau zitieren; Fakten und Meinungen trennen; zugeben, wo die andere Seite recht hat – besonders bei sensiblen Themen. (Noch zu prüfen.) // Eski Yugoslavya coğrafyasında yazılı polemik uzun süre saygın bir türdü: yazarlar, eleştirmenler ve bilim insanları gazete ve dergilerde, bazen aylarca birbirlerine cevap verdi. Bölgeden bilinen bir örnek, 1930’lardaki “edebî solda çatışma”dır; Miroslav Krleža da buna 1939’da “Dijalektički antibarbarus” metniyle katıldı. Bugün Bosna medyasındaki polemikler çoğunlukla dil, eğitim ve tarih üzerinedir. Kurallar: kişiye değil argümana cevap verin; karşı tarafı doğru alıntılayın; olguyu görüşten ayırın; karşı tarafın haklı olduğu yeri kabul edin – özellikle hassas konularda. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Dobar polemičar odgovara na argument, a ne na ličnost oponenta.', 'A good polemicist responds to the argument, not to the opponent as a person. // Ein guter Polemiker antwortet auf das Argument, nicht auf die Person. // İyi bir polemikçi karşı tarafın kişiliğine değil argümanına cevap verir.', 'polemičar'),
      s('Napad na ličnost obično znači da govorniku nedostaje argumenata.', 'A personal attack usually means the speaker is short of arguments. // Ein persönlicher Angriff bedeutet meist, dass dem Sprecher Argumente fehlen. // Kişiye saldırı genellikle konuşmacının argümanının kalmadığı anlamına gelir.', 'Napad na ličnost'),
    ],
    xa: 't0 a1',
    x: [
      K('word_categorization', [['fair debate // faire Debatte // adil tartışma', ['tačno citirati oponenta', 'priznati dobar argument', 'razdvojiti činjenice i mišljenja']], ['unfair debate // unfaire Debatte // adil olmayan tartışma', ['napad na ličnost', 'podmetnuti tezu', 'upadati stalno u riječ']]]),
      C('scenario_decision', 'In a polemic, your opponent quotes you wrongly. What do you do? // Dein Gegner zitiert dich falsch. Was tust du? // Karşı taraf sizi yanlış alıntılıyor. Ne yaparsınız?', ['Navedem šta sam tačno napisao i ostanem kod teme.', 'Napišem nešto o njegovoj porodici.', 'Prestanem pisati i nikad ne odgovorim.'], 0),
      C('true_false', 'According to the note, admitting the other side is right weakens a polemicist. // Laut Text schwächt es, der Gegenseite recht zu geben. // Metne göre karşı tarafı haklı bulmak polemikçiyi zayıflatır.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write an argumentative essay (280–350 words) with sources, hedging and a counter-argument. // Schreib eine Erörterung (280–350 Wörter). // Bir tartışma yazısı yazın (280–350 kelime).',
    v: [
      v('nameće se pitanje', 'phrase', 'the question arises // es stellt sich die Frage // şu soru akla geliyor', { reg: 'formal' }),
      v('s tim u vezi', 'phrase', 'in this connection|in this regard // in diesem Zusammenhang // bununla bağlantılı olarak'),
    ],
    s: [
      s('S tim u vezi nameće se pitanje ko treba snositi troškove.', 'In this connection the question arises of who should bear the costs. // In diesem Zusammenhang stellt sich die Frage, wer die Kosten tragen soll. // Bununla bağlantılı olarak masrafları kimin üstleneceği sorusu akla geliyor.', 'nameće se pitanje'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an argumentative essay (280–350 words): “Treba li ocjene u osnovnoj školi zamijeniti opisnim ocjenjivanjem?” Introduction with thesis, two arguments supported by reasoning (do not invent statistics; you may refer to “neka istraživanja” only in hedged form), one counter-argument and your rebuttal, conclusion. Use reporting phrases and hedging. // Schreib eine Erörterung (280–350 Wörter): Sollen Noten durch Beschreibungen ersetzt werden? Keine erfundenen Statistiken. // Tartışmacı bir yazı yazın (280–350 kelime): İlkokulda notlar sözlü değerlendirmeyle değiştirilmeli mi? İstatistik uydurmayın.', 280, 350,
        'Ocjena ili opis?\n\nU javnosti se sve češće postavlja pitanje da li brojčane ocjene u prvim razredima osnovne škole više štete nego koriste. Moja teza je da bi u prve tri godine opisno ocjenjivanje bilo primjerenije, ali samo ako nastavnici za to dobiju jasne kriterije i dovoljno vremena.\n\nPrvi argument tiče se motivacije. Malo dijete ocjenu često doživljava kao sud o sebi, a ne o svom radu. Opis poput „Lijepo čita, ali još griješi kod dugih riječi“ daje mu informaciju šta treba vježbati. Kako ističu mnogi pedagozi, povratna informacija je korisna tek kada je konkretna.\n\nDrugi argument odnosi se na roditelje. Petica ili trojka malo govore o tome šta dijete zna. Opisna ocjena omogućila bi roditeljima da prate napredak i da djetetu pomognu na pravom mjestu.\n\nS druge strane, moglo bi se prigovoriti da je opisno ocjenjivanje subjektivno i da oduzima mnogo vremena. Ta primjedba nije neopravdana: nastavnik s trideset učenika teško može svakome napisati detaljan opis. Međutim, to nije argument protiv opisa, nego argument za manje razrede i za jednostavne, zajedničke obrasce.\n\nS tim u vezi nameće se i pitanje prelaska na brojčane ocjene. Čini se razumnim da se ono uvede postepeno, od četvrtog razreda, kada djeca bolje razumiju šta ocjena znači.\n\nZaključno, opisno ocjenjivanje nije čarobno rješenje, ali bi, uz dobre uslove, u izvjesnoj mjeri moglo smanjiti strah od škole i pomoći da se učenje vrati u središte nastave.',
        ck3('struct', 'counter', 'src', 'nuance', 'coh', 'len'), { rubric: R4 }),
      C('correct_sentence_selection', 'Which sentence introduces a counter-argument? // Welcher Satz leitet ein Gegenargument ein? // Hangi cümle bir karşı argüman başlatır?', ['Moglo bi se prigovoriti da je takvo ocjenjivanje subjektivno.', 'Zaključno, opis je bolji.', 'Prvi argument tiče se motivacije.'], 0),
    ],
  },
  9: {
    i: 'Speaking: answer a counter-argument on the spot. // Sprechen: spontan auf ein Gegenargument antworten. // Konuşma: bir karşı argümana anında cevap verin.',
    v: [
      v('ne bih rekao da', 'phrase', 'I wouldn’t say that // ich würde nicht sagen, dass // … diyemem', { n: 'Feminine speaker: ne bih rekla da. // Sprecherin: ne bih rekla da. // Kadın konuşmacı: ne bih rekla da.' }),
      v('upravo suprotno', 'phrase', 'quite the opposite // ganz im Gegenteil // tam tersine'),
    ],
    s: [
      s('Ne bih rekla da je to razlog; upravo suprotno, to je posljedica.', 'I wouldn’t say that’s the cause; quite the opposite, it’s a consequence. // Ich würde nicht sagen, dass das die Ursache ist; ganz im Gegenteil, es ist eine Folge. // Bunun neden olduğunu söyleyemem; tam tersine, bir sonuç.', 'upravo suprotno'),
    ],
    xa: 'r0',
    x: [
      R('free_conversation', 'A debate partner says: “Besplatan javni prevoz je populizam – neko ga mora platiti.” Respond in 4–6 sentences: acknowledge, rebut with reasoning, hedge, and conclude. // Antworte auf das Gegenargument „Kostenloser Nahverkehr ist Populismus“. // “Ücretsiz toplu taşıma popülizmdir” argümanına cevap verin.', [
        ['Oponentica', 'Besplatan javni prevoz je čisti populizam. Neko ga mora platiti, a to su opet građani.', 'Free public transport is pure populism. Someone has to pay, and that’s the citizens again. // Kostenloser ÖPNV ist reiner Populismus. Irgendwer muss zahlen, und das sind wieder die Bürger. // Ücretsiz toplu taşıma saf popülizm. Birileri ödemek zorunda ve bu yine vatandaşlar.'],
        ['Ti', '…', true],
        ['Oponentica', 'A šta ako se novac uzme iz budžeta za škole?', 'And what if the money is taken from the school budget? // Und wenn das Geld aus dem Schulbudget kommt? // Peki ya para okul bütçesinden alınırsa?'],
        ['Ti', '…', true],
      ]),
      P('spoken_dialogue', { q: 'Answer the objection in 3–4 sentences, using “Ne bih rekao/rekla da …” and “upravo suprotno”. // Antworte in 3–4 Sätzen. // 3–4 cümleyle cevap verin.', t: 'Strani jezici u osnovnoj školi samo opterećuju djecu.', m: 'Ne bih rekla da ih opterećuju; upravo suprotno, mlađa djeca jezike često uče lakše i s manje straha. Naravno, sve zavisi od načina nastave. Ako se uči kroz igru i pjesmu, teško je govoriti o opterećenju.' }),
      C('appropriate_response', 'Which reply first acknowledges, then rebuts? // Welche Antwort erkennt erst an und widerlegt dann? // Hangi cevap önce kabul edip sonra çürütüyor?', ['Djelimično ste u pravu kad je riječ o troškovima, ali dugoročno bi uštede mogle biti veće.', 'Niste u pravu i tačka.', 'Slažem se u svemu.'], 0),
    ],
  },
  10: {
    i: 'Review: arguing, reporting sources, hedging, disagreeing. // Wiederholung: argumentieren, Quellen wiedergeben, abschwächen, widersprechen. // Tekrar: tartışma, kaynak aktarma, yumuşatma, karşı çıkma.',
    r: '*', xm: 6,
    s: [
      s('Kako navodi autorica, ovo uopćavanje nije potkrijepljeno podacima.', 'As the author states, this generalisation is not supported by data. // Wie die Autorin angibt, ist diese Verallgemeinerung nicht durch Daten belegt. // Yazarın belirttiği gibi bu genelleme verilerle desteklenmiyor.', 'uopćavanje'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Ako oponentu pripišete stav koji nije iznio, ___ ste mu tezu.', ['podmetnuli', 'potkrijepili', 'citirali'], 0),
      I('sentence_transformation', 'Hedge: “Ovo je glavni uzrok.” → Čini se … // Schwäche ab: // Yumuşatın:', 'Čini se da je ovo glavni uzrok.'),
      I('grammar_correction', 'Correct: “Prema autorici, tekst je preopširan, kako navodi njoj.” // Korrigiere: // Düzeltin:', 'Prema autorici, tekst je preopširan.|Kako navodi autorica, tekst je preopširan.'),
      C('synonym_selection', 'pobiti argument = ?', ['opovrgnuti argument', 'iznijeti argument', 'zapamtiti argument'], 0, { i: I3.syn }),
      W('argument', 'Write a short reply (80–120 words) to the claim “Ocjene su postale besmislene.” Acknowledge one point, rebut one, use one reporting phrase and one hedge. // Antworte kurz (80–120 Wörter) auf die Behauptung. // İddiaya kısa bir cevap yazın (80–120 kelime).', 80, 120, 'Tačno je da se ocjene u nekim školama dodjeljuju po različitim kriterijima, i to je stvaran problem. Ipak, ne bih rekao da su ocjene postale besmislene. Kako ističu i sami nastavnici, ocjena je i dalje važna informacija, samo nije jedina. Moglo bi se reći da problem nije u ocjenama, nego u tome što nemamo zajedničke kriterije. Zato bi rješenje prije bilo u jasnijim pravilima nego u ukidanju ocjena.', ck3('counter', 'nuance', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
};
