// C1 c35 Održivi život – Sustainability and lifestyle: argument structure, past conditional (regret and responsibility). Podcast, families and data are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Sustainability vocabulary: reuse, repair, composting, greenwashing, systemic change. // Wortschatz Nachhaltigkeit. // Sürdürülebilirlik kelimeleri.',
    r: 'odrzivost odrziv ugljicni-otisak potrosnja potrosacko-drustvo otpad brza-moda aktivista individualna-odgovornost',
    v: [
      n('ponovna upotreba', 'f', null, 'reuse // die Wiederverwendung // yeniden kullanım'),
      n('kompostiranje', 'n', null, 'composting // die Kompostierung // kompostlama'),
      n('zeleno pranje', 'n', null, 'greenwashing // das Greenwashing // yeşil aklama', { n: 'Anglicism greenwashing is also used. // Auch greenwashing. // greenwashing de kullanılır.' }),
      n('štedljivost', 'f', null, 'thrift|frugality // die Sparsamkeit // tutumluluk'),
      n('zimnica', 'f', null, 'winter preserves (pickles, ajvar, jams) // eingemachte Wintervorräte // kışlık (turşu, reçel vb.)'),
      vb('krpiti', 'krpim, krpiš, krpe; krpio', 'to patch|mend // flicken // yamamak'),
      n('sistemska promjena', 'f', 'sistemske promjene', 'systemic change // der systemische Wandel // sistemsel değişim'),
      n('aktivizam', 'm', null, 'activism // der Aktivismus // aktivizm'),
      n('kajanje', 'n', null, 'regret|remorse // die Reue // pişmanlık'),
    ],
    s: [
      s('Kompanija tvrdi da je ambalaža „zelena“, ali kritičari to nazivaju zelenim pranjem.', 'The company claims the packaging is “green”, but critics call it greenwashing. // … Kritiker nennen es Greenwashing. // Şirket ambalajın “yeşil” olduğunu iddia ediyor ama eleştirmenler buna yeşil aklama diyor.', 'zelenim pranjem'),
      s('Naše bake su iz štedljivosti krpile odjeću i pravile zimnicu.', 'Out of thrift our grandmothers mended clothes and made winter preserves. // Aus Sparsamkeit flickten unsere Großmütter … // Büyükannelerimiz tutumluluktan giysileri yamar, kışlık hazırlardı.', 'štedljivosti'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['zeleno pranje', 'lažno predstavljanje proizvoda kao ekološkog'], ['kompostiranje', 'pretvaranje organskog otpada u đubrivo'], ['zimnica', 'hrana pripremljena i spremljena za zimu'], ['sistemska promjena', 'promjena pravila, institucija i infrastrukture']], { i: I3.def }),
      K('word_categorization', [['individual action // individuelles Handeln // bireysel eylem', ['kompostiranje', 'ponovna upotreba', 'krpiti']], ['systemic level // systemische Ebene // sistem düzeyi', ['sistemska promjena', 'zakonska regulativa', 'javni prevoz']]]),
      C('vocabulary_in_context', 'Umjesto da baci jaknu, odlučila je da je ___.', ['zakrpi', 'kompostira', 'reciklira'], 0),
      C('antonym_selection', 'štedljivost ↔ ?', ['rasipništvo', 'zimnica', 'aktivizam'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an essay: can individuals make a difference? // Lies einen Essay: Kann der Einzelne etwas bewirken? // Birey fark yaratabilir mi?',
    v: [
      v('kap u moru', 'phrase', 'a drop in the ocean // ein Tropfen auf den heißen Stein // denizde damla'),
      n('infrastruktura', 'f', null, 'infrastructure // die Infrastruktur // altyapı', { id: 'infrastruktura-c1' }),
    ],
    rd: rd2('Kap u moru ili prvi val?', 'essay',
      'Kada se govori o klimatskim promjenama i zagađenju, često se čuju dvije suprotstavljene tvrdnje. Prema prvoj, svako od nas mora promijeniti svakodnevne navike: manje voziti, manje kupovati, odvajati otpad. Prema drugoj, individualni napori su kap u moru, jer najveći dio emisija i otpada nastaje u industriji, energetici i saobraćaju, o kojima pojedinac ne odlučuje.\n\nObje tvrdnje sadrže dio istine, ali nijedna nije potpuna. Tačno je da odvajanje otpada nema mnogo smisla ako grad nema sistem za reciklažu, i da je teško ostaviti auto kod kuće ako javni prevoz ne postoji. U tom smislu, odgovornost se ne može prebaciti isključivo na pojedinca. Neki autori čak upozoravaju da je naglašavanje lične odgovornosti ponekad služilo kompanijama da skrenu pažnju s vlastitog uticaja.\n\nS druge strane, pojedinci nisu samo potrošači, nego i birači, zaposleni, roditelji i članovi zajednica. Promjene u ponašanju mogu stvoriti potražnju za drugačijim proizvodima, a javni pritisak može natjerati političare na sistemske promjene. Mnoge mjere koje danas smatramo normalnim – od zabrane pušenja u zatvorenim prostorima do odvajanja otpada – počele su kao zahtjevi manjina.\n\nPitanje, dakle, možda nije „pojedinac ili sistem“, nego kako se to dvoje povezuje. Pojedinac koji mijenja samo svoju kupovinu čini malo; pojedinac koji se udružuje s drugima i traži promjene pravila može učiniti mnogo više. Kap u moru može biti i prvi val – ako joj se pridruže druge.',
      [['suprotstavljen', 'opposing // gegensätzlich // karşıt'], ['skrenuti pažnju', 'to divert attention // ablenken // dikkati başka yöne çekmek'], ['potražnja', 'demand // die Nachfrage // talep'], ['udružiti se', 'to join forces // sich zusammenschließen // birleşmek'], ['val', 'wave // die Welle // dalga']],
      [
        qi('Koja je glavna teza eseja?', ['individualna i sistemska promjena se povezuju; pojedinac je jači kad se udruži', 'samo pojedinci mogu riješiti problem', 'ništa se ne može promijeniti'], 0),
        qs('Zašto odvajanje otpada nekad nema mnogo smisla?', ['ako grad nema sistem za reciklažu', 'jer je zabranjeno', 'jer je preskupo'], 0),
        qm('Na šta upozoravaju neki autori?', ['da je naglasak na ličnoj odgovornosti ponekad koristio kompanijama', 'da reciklaža šteti zdravlju', 'da je javni prevoz nepotreban'], 0),
        qt('Autor smatra da je pitanje „pojedinac ili sistem“ najbolji način razmišljanja.', 1),
        qv('„Kap u moru“ znači …', ['nešto premalo da bi imalo uticaja', 'veliki uspjeh', 'zagađenje mora'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'dvije suprotstavljene tvrdnje'], ['2. pasus', 'granice individualne odgovornosti'], ['3. pasus', 'pojedinac kao građanin'], ['4. pasus', 'povezivanje i zaključak']], { i: I3.head }),
      C('long_reading', 'What examples does the author give of minority demands that became normal? // Welche Beispiele? // Hangi örnekler?', ['indoor smoking bans and waste separation // Rauchverbot und Mülltrennung // kapalı alanda sigara yasağı ve atık ayrıştırma', 'mobile phones and cars // Handys und Autos // cep telefonları ve arabalar', 'football and music // Fußball und Musik // futbol ve müzik'], 0),
    ],
  },
  3: {
    i: 'Weighing arguments: concession, counter-argument, rebuttal, synthesis. // Argumente abwägen. // Argümanları tartmak.',
    r: 'to-ne-znaci-da',
    v: [
      v('nesporno je da', 'phrase', 'it is indisputable that // es ist unbestritten, dass // tartışmasız ki', { reg: 'formal' }),
    ],
    s: [
      s('Nesporno je da industrija proizvodi najviše emisija, ali to ne znači da su lične odluke nevažne.', 'It is indisputable that industry produces most emissions, but that does not mean personal decisions are irrelevant. // Unbestritten … das heißt nicht … // Emisyonların çoğunu sanayinin ürettiği tartışmasız, ama bu kişisel kararların önemsiz olduğu anlamına gelmez.', 'Nesporno je da'),
    ],
    g: gn('bs-g-argument-structure', 'Weighing arguments in four moves: (1) concession – Nesporno je da …, Tačno je da …, Mora se priznati da …; (2) counter-argument – Ipak, …, S druge strane, …, Međutim, …; (3) rebuttal or limitation – To ne znači da …, Taj argument zanemaruje …, Ovo važi samo ukoliko …; (4) synthesis – Stoga se čini da …, Rješenje bi moglo biti u …, Obje strane su u pravu utoliko što … . Signal the weight of each argument: ključan, sporedan, odlučujući, nedovoljno uvjerljiv. A strong text represents the opposing view fairly before answering it. // Argumente abwägen: Zugeständnis (Nesporno je da …), Gegenargument (Ipak, Međutim), Widerlegung/Einschränkung (To ne znači da …), Synthese (Stoga se čini da …); Gewicht markieren; Gegenposition fair darstellen. // Argüman tartma: kabul (Nesporno je da …), karşı argüman (Ipak, Međutim), çürütme/sınırlama (To ne znači da …), sentez (Stoga se čini da …); ağırlığı belirtin; karşı görüşü adil sunun.',
      [['Taj argument je uvjerljiv utoliko što …, ali zanemaruje …', 'That argument is convincing insofar as …, but it ignores … // überzeugend insofern … aber … // Bu argüman … ölçüde ikna edici, ama …ı göz ardı ediyor.']]),
    xa: 'o0',
    x: [
      O('sentence_ordering', 'Order the argument: concession → counter → rebuttal → synthesis. // Ordne die Argumentation. // Argümanı sıralayın.', 'Tačno je da pojedinac sam ne može zaustaviti klimatske promjene. || Međutim, pojedinci zajedno stvaraju potražnju i politički pritisak. || To ne znači da treba čekati da sve riješi država. || Stoga se čini da su lična i sistemska promjena međusobno zavisne.'),
      C('correct_sentence_selection', 'Which sentence is a fair concession? // Welcher Satz ist ein faires Zugeständnis? // Hangisi adil bir kabul?', ['Mora se priznati da je javni prevoz u mnogim mjestima nedovoljan.', 'Samo neznalice voze auto.', 'Protivnici ove ideje ne razumiju ništa.'], 0),
      Z('multiple_blanks', '___ je da reciklaža pomaže, ___ to ne znači da je dovoljna.', ['Tačno :: Tačno,Netačno,Teško', 'ali :: ali,jer,pa'], 'It is true that recycling helps, but that doesn’t mean it is enough. // Es stimmt … aber … // Geri dönüşümün yardımcı olduğu doğru, ama bu yeterli olduğu anlamına gelmez.'),
      I('sentence_transformation', 'Add a rebuttal starting with “To ne znači da …”: “Industrija je najveći zagađivač.” // Mit „To ne znači da …“ einschränken. // “To ne znači da …” ile sınırlayın.', 'To ne znači da su naše lične odluke nevažne.|To ne znači da pojedinci nemaju nikakvu odgovornost.|To ne znači da pojedinac ne može ništa učiniti.'),
    ],
  },
  4: {
    i: 'Listen to an invented activist podcast. // Hör einen erfundenen Aktivisten-Podcast. // Uydurma bir aktivist podcast’ini dinleyin.',
    v: [
      n('pregaranje', 'n', null, 'burnout (activist fatigue) // das Ausbrennen // tükenmişlik', { n: 'Also sagorijevanje (burnout). // Auch sagorijevanje. // sagorijevanje da denir.' }),
      v('pridobiti ljude', 'phrase', 'to win people over // Menschen gewinnen // insanları kazanmak'),
    ],
    s: [
      s('Ako ljude stalno plašimo, nećemo ih pridobiti, nego obeshrabriti.', 'If we constantly frighten people, we won’t win them over but discourage them. // Wenn wir Angst machen … entmutigen. // İnsanları sürekli korkutursak onları kazanmayız, cesaretlerini kırarız.', 'pridobiti'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'What does the activist regret? // Was bereut die Aktivistin? // Aktivist neyden pişman?', ['moralising and frightening people instead of offering solutions // Moralisieren statt Lösungen // çözüm sunmak yerine ahlak dersi verip korkutmaktan', 'joining the movement // beigetreten zu sein // harekete katılmaktan', 'using public transport // ÖPNV // toplu taşıma kullanmaktan'], 0, { i: LISTEN, a: 'Ovo je izmišljena epizoda izmišljenog podcasta. – Kad sam počela, mislila sam da je dovoljno ljudima pokazati koliko je stanje loše. Da sam tada znala ono što znam danas, drugačije bih razgovarala. Moralisala sam, plašila ljude, i mnogi su se jednostavno okrenuli. Trebala sam više govoriti o rješenjima koja ljudima olakšavaju život – o biciklističkim stazama, o jeftinijem grijanju, o čistijem zraku za djecu. A trebala sam i paziti na sebe: nakon dvije godine potpuno sam pregorjela. Danas kažem mladim aktivistima: ovo je maraton, ne sprint.' }),
      M('listen_match', [['nekad', 'moralisala i plašila ljude'], ['trebala je', 'govoriti o rješenjima'], ['posljedica za nju', 'pregaranje nakon dvije godine'], ['savjet mladima', 'maraton, ne sprint']], { i: LISTEN, a: 'Nekad sam moralisala i plašila ljude. Trebala sam govoriti o rješenjima. Nakon dvije godine sam pregorjela. Mladima kažem: ovo je maraton, ne sprint.' }),
      C('speaker_intention', 'Why does she list bike lanes, cheaper heating and clean air? // Warum diese Beispiele? // Neden bu örnekleri sayıyor?', ['to show solutions framed as everyday benefits // Lösungen als Alltagsvorteile // çözümleri gündelik fayda olarak sunmak için', 'to complain about the city // Klage über die Stadt // şehirden şikâyet etmek için', 'to sell products // Produkte verkaufen // ürün satmak için'], 0, { a: 'Trebala sam više govoriti o rješenjima koja ljudima olakšavaju život.' }),
      Z('listen_complete', 'Da sam tada znala ono što znam danas, drugačije bih ___.', ['razgovarala :: razgovarala,razgovaram,razgovarat ću'], 'If I had known then what I know today, I would have talked differently. // Hätte ich damals gewusst … // O zaman bugün bildiğimi bilseydim, farklı konuşurdum.', { a: 'Da sam tada znala ono što znam danas, drugačije bih razgovarala.' }),
    ],
  },
  5: {
    i: 'Regret and responsibility: past conditional (bio bih uradio), da sam znao, trebao sam, nije trebalo. // Reue und Verantwortung: Konditional der Vergangenheit. // Pişmanlık ve sorumluluk: geçmiş şart kipi.',
    v: [
      v('da sam znao', 'phrase', 'if I had known // hätte ich gewusst // bilseydim', { id: 'da-sam-znao-c1' }),
      v('nije trebalo', 'phrase', 'it shouldn’t have been done|one shouldn’t have // man hätte nicht sollen // yapılmamalıydı'),
    ],
    s: [
      s('Da smo ranije uložili u javni prevoz, danas bi u gradu bilo manje automobila.', 'If we had invested in public transport earlier, there would be fewer cars in the city today. // Hätten wir früher investiert … // Toplu taşımaya daha önce yatırım yapsaydık bugün şehirde daha az araba olurdu.', 'Da smo ranije uložili'),
      s('Fabriku nije trebalo graditi tako blizu rijeke.', 'The factory should not have been built so close to the river. // Die Fabrik hätte nicht so nah am Fluss gebaut werden sollen. // Fabrika nehre bu kadar yakın inşa edilmemeliydi.', 'nije trebalo graditi'),
    ],
    g: gn('bs-g-conditional-past', 'Unreal past conditions express regret, criticism and responsibility: da + perfect in the condition (Da sam znao …, Da smo uložili …) + conditional I in the main clause, which in modern usage also covers past results (… drugačije bih postupio) or, more formally and explicitly past, conditional II (… bio bih drugačije postupio). Mixed time: Da smo ranije uložili, danas bi bilo … . Criticism of the past: trebao sam / trebalo je + infinitive (Trebalo je reagovati ranije), nije trebalo + inf. (Nije trebalo graditi …), mogao si … (Mogao si me upozoriti). In formal texts responsibility is often impersonal: Propušteno je …, Nisu poduzete mjere koje su mogle … . // Irrealer Vergangenheitskonditional: da + Perfekt + Konditional I (oder formell Konditional II: bio bih postupio); gemischt mit Gegenwartsfolge; Kritik: trebalo je, nije trebalo, mogao si; formell unpersönlich: Propušteno je … . // Gerçek dışı geçmiş koşul: da + perfekt + şart kipi I (resmî: şart kipi II, bio bih postupio); karışık zaman; eleştiri: trebalo je, nije trebalo, mogao si; resmî dilde öznesiz: Propušteno je …',
      [['Propušteno je da se na vrijeme uvede odvajanje otpada.', 'The timely introduction of waste separation was neglected. // Versäumt wurde … // Atık ayrıştırmanın zamanında başlatılması ihmal edildi.']]),
    xa: 'o0 t1',
    x: [
      Z('verb_conjugation', 'Da ___ (mi, znati) koliko je rijeka zagađena, ne bismo se kupali.', ['smo znali :: smo znali,bismo znali,ćemo znati'], 'If we had known how polluted the river was, we wouldn’t have swum. // Hätten wir gewusst … // Nehrin ne kadar kirli olduğunu bilseydik yüzmezdik.'),
      I('sentence_transformation', 'Express regret: “Nisam popravio bicikl, pa sam kupio novi.” → Da sam … // Bedauern ausdrücken. // Pişmanlık ifade edin.', 'Da sam popravio bicikl, ne bih kupio novi.|Da sam popravio bicikl, ne bih morao kupiti novi.|Da sam popravio bicikl, ne bih bio kupio novi.'),
      C('correct_sentence_selection', 'Which sentence criticises a past decision impersonally (formal)? // Unpersönliche Kritik? // Öznesiz (resmî) eleştiri hangisi?', ['Propušteno je da se na vrijeme izgradi prečistač otpadnih voda.', 'Ti si kriv za sve.', 'Da je bar neko nešto uradio, ono.'], 0),
      Z('fill_blank', '___ je reagovati prije deset godina.', ['Trebalo :: Trebalo,Trebao,Treba bi'], 'One should have reacted ten years ago. // Man hätte vor zehn Jahren reagieren sollen. // On yıl önce tepki verilmeliydi.'),
    ],
  },
  6: {
    i: 'A family discussion about changing habits (invented). // Familiendiskussion (erfunden). // Aile tartışması (uydurma).',
    v: [
      v('ne pretjeruj', 'phrase', 'don’t exaggerate|don’t overdo it // übertreib nicht // abartma'),
      v('svako po malo', 'phrase', 'everyone a little // jeder ein bisschen // herkes biraz'),
    ],
    d: dl('Nedjeljni ručak // Sonntagsessen // Pazar yemeği', 'A family debates a teenage daughter’s proposals; names invented. // Eine Familie diskutiert die Vorschläge der Tochter. // Bir aile kızlarının önerilerini tartışıyor.', [
      ['Nejra', 'Predlažem da jedemo meso samo dva puta sedmično i da više ne kupujemo flaširanu vodu.', 'I suggest we eat meat only twice a week and stop buying bottled water. // Fleisch nur zweimal pro Woche, kein Flaschenwasser. // Haftada sadece iki kez et yemeyi ve şişe su almayı bırakmayı öneriyorum.'],
      ['Otac', 'Ne pretjeruj. Naša porodica ne zagađuje svijet – fabrike zagađuju.', 'Don’t exaggerate. Our family doesn’t pollute the world – factories do. // Übertreib nicht. Fabriken verschmutzen. // Abartma. Dünyayı ailemiz değil, fabrikalar kirletiyor.'],
      ['Nejra', 'Tačno je da fabrike zagađuju najviše. Ali to ne znači da mi ne možemo ništa. Svako po malo.', 'It’s true that factories pollute the most. But that doesn’t mean we can’t do anything. Everyone a little. // Stimmt … aber das heißt nicht … Jeder ein bisschen. // Fabrikaların en çok kirlettiği doğru. Ama bu bizim hiçbir şey yapamayacağımız anlamına gelmez. Herkes biraz.'],
      ['Majka', 'Voda iz česme kod nas je dobra, to je istina. A naša nana je cijeli život kuhala bez mesa radnim danima – grah, pita, sataraš.', 'Our tap water is good, that’s true. And our grandma cooked without meat on weekdays her whole life – beans, pie, sataraš. // Unser Leitungswasser ist gut … Oma kochte werktags ohne Fleisch. // Musluk suyumuz iyi, doğru. Ninemiz de bütün hayatı boyunca hafta içi etsiz yemek pişirdi – fasulye, börek, sataraš.'],
      ['Otac', 'Dobro, dobro. Ali nedjeljom ćevapi ostaju!', 'Fine, fine. But on Sundays the ćevapi stay! // Na gut. Aber sonntags bleiben die Ćevapi! // Tamam, tamam. Ama pazar günleri ćevapi kalıyor!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Which argument structure does Nejra use? // Welche Argumentationsstruktur? // Nejra hangi argüman yapısını kullanıyor?', ['concession followed by rebuttal // Zugeständnis, dann Widerlegung // kabul, ardından çürütme', 'insult // Beleidigung // hakaret', 'pure repetition // Wiederholung // tekrar'], 0),
      C('speaker_intention', 'Why does the mother mention grandma’s cooking? // Warum die Oma? // Anne neden ninenin yemeklerinden söz ediyor?', ['to show the change is not new but traditional // Tradition statt Neuerung // değişimin yeni değil geleneksel olduğunu göstermek için', 'to criticise grandma // Oma kritisieren // nineyi eleştirmek için', 'to ask for a recipe // Rezept // tarif istemek için'], 0),
      R('roleplay', 'Convince a sceptical housemate to start composting and buying second-hand. Concede a point, rebut it and propose a small first step. // Überzeuge einen skeptischen Mitbewohner. // Şüpheci bir ev arkadaşını ikna edin.', [
        ['Cimer', 'Kompost smrdi, a polovna odjeća je za siromahe.', 'Compost stinks, and second-hand clothes are for poor people. // Kompost stinkt … // Kompost kokar, ikinci el giysi de yoksullar için.'],
        ['Ti', '…', true],
        ['Cimer', 'Dobro, ali ako bude smrdjelo, bacaš ga ti.', 'Fine, but if it stinks, you throw it out. // Wenn’s stinkt, wirfst du ihn weg. // Peki ama kokarsa sen atıyorsun.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: traditional thrift. // Kultur: traditionelle Sparsamkeit. // Kültür: geleneksel tutumluluk.',
    v: [
      n('obućar', 'm', 'obućari', 'cobbler|shoe repairer // der Schuster // ayakkabı tamircisi'),
      v('ništa se ne baca', 'phrase', 'nothing gets thrown away // nichts wird weggeworfen // hiçbir şey atılmaz'),
    ],
    c: 'Many practices now described as “sustainable” were long part of everyday life in Bosnia and Herzegovina, often out of necessity rather than ideology: preparing zimnica (ajvar, pickles, jams) in autumn, reusing jars and bags, mending clothes, passing children’s clothes on to relatives, repairing shoes and appliances, using stale bread in other dishes, and keeping small gardens even in towns. Older generations often summarise this with the attitude that “nothing gets thrown away”. Some of these habits are declining with changing lifestyles, while repair cafés, second-hand shops and urban gardening are spreading among younger people – sometimes rediscovering what their grandparents did. (General description, for review.) // Viele heute „nachhaltige“ Praktiken gehörten in BiH lange zum Alltag, oft aus Notwendigkeit: Zimnica im Herbst, Gläser und Tüten wiederverwenden, Kleidung flicken, Kinderkleidung weitergeben, Schuhe und Geräte reparieren, altes Brot weiterverwerten, kleine Gärten auch in Städten. Ältere sagen dazu: „Nichts wird weggeworfen.“ Manches geht zurück, während Repair-Cafés, Secondhand und Urban Gardening bei Jüngeren wachsen. (Zur Prüfung.) // Bugün “sürdürülebilir” denen birçok uygulama BiH’de uzun süre gündelik hayatın parçasıydı, çoğu zaman ideolojiden değil ihtiyaçtan: sonbaharda kışlık (ajvar, turşu, reçel) hazırlamak, kavanoz ve poşetleri yeniden kullanmak, giysi yamamak, çocuk giysilerini akrabalara vermek, ayakkabı ve aletleri tamir ettirmek, bayat ekmeği başka yemeklerde kullanmak, şehirde bile küçük bahçeler tutmak. Yaşlı kuşak bunu “hiçbir şey atılmaz” diye özetler. Bu alışkanlıkların bazıları azalırken gençler arasında tamir kafeleri, ikinci el dükkânları ve kent bahçeciliği yayılıyor. (Kontrol için.)',
    s: [
      s('Kod moje nane ništa se ne baca – ni tegle, ni kese, ni stari hljeb.', 'At my grandma’s nothing gets thrown away – not jars, not bags, not stale bread. // Bei meiner Oma wird nichts weggeworfen … // Ninemin evinde hiçbir şey atılmaz – ne kavanoz, ne poşet, ne bayat ekmek.', 'ništa se ne baca'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What is the main point? // Hauptaussage? // Ana fikir?', ['many “sustainable” habits are traditional, born of necessity // traditionell, aus Not // birçok “sürdürülebilir” alışkanlık gelenekseldir, ihtiyaçtan doğmuştur', 'Bosnians invented recycling // Recycling erfunden // geri dönüşümü Bosnalılar icat etti', 'young people waste more than ever // Junge verschwenden // gençler her zamankinden çok israf ediyor'], 0),
      C('specific_information', 'Which new trends among young people are mentioned? // Welche neuen Trends? // Hangi yeni eğilimler?', ['repair cafés, second-hand shops, urban gardening // Repair-Cafés, Secondhand, Urban Gardening // tamir kafeleri, ikinci el, kent bahçeciliği', 'fast fashion // Fast Fashion // hızlı moda', 'private jets // Privatjets // özel jetler'], 0),
      W('open_question', 'Which traditional thrift habit from your family would you like to revive? Why might it have disappeared? (80–110 words, use one past conditional) // Welche Sparsamkeitsgewohnheit wiederbeleben? // Hangi alışkanlığı canlandırmak isterdiniz?', 80, 110, 'U mojoj porodici djed je sve popravljao sam: od cipela do radija. Kad bi se nešto pokvarilo, prvo bi otvorio ladicu s alatom, a tek onda razmišljao o kupovini. Danas to gotovo niko ne radi, djelimično zato što su uređaji napravljeni tako da se teško popravljaju, a djelimično zato što nemamo vremena. Da sam ga više posmatrao dok je bio živ, vjerovatno bih i ja znao popraviti bar jednostavne stvari. Zato bih volio da u našem kvartu postoji kafić za popravke, gdje stariji mogu mlađima pokazati ono što znaju.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write an opinion article (280–330 words). // Schreib einen Meinungsartikel. // Bir görüş yazısı yazın.',
    v: [
      v('pozvati na odgovornost', 'phrase', 'to hold accountable // zur Verantwortung ziehen // hesap sormak'),
      v('krajnje je vrijeme', 'phrase', 'it is high time // es ist höchste Zeit // tam zamanı', { reg: 'formal' }),
    ],
    s: [
      s('Krajnje je vrijeme da grad uvede odvajanje otpada u svim naseljima.', 'It is high time the city introduced waste separation in all neighbourhoods. // Es ist höchste Zeit … // Şehrin tüm mahallelerde atık ayrıştırmayı başlatmasının tam zamanı.', 'Krajnje je vrijeme'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an opinion article (280–330 words) for an invented local newspaper: “Zašto naš grad još nema …?” (e.g. waste separation, bike lanes, a repair café). Structure: hook, problem, concession to the other side, rebuttal, past conditional for missed chances, concrete demands, closing call. No real statistics unless marked as invented. // Meinungsartikel (280–330 Wörter). // Görüş yazısı (280–330 kelime).', 280, 330,
        'Zašto naš grad još nema odvajanje otpada?\n(Ovo je izmišljen tekst za izmišljeni lokalni list.)\n\nSvakog utorka ujutro ista slika: kontejneri puni do vrha, a pored njih kartonske kutije, plastične flaše i staklo, sve izmiješano. Mnogi od nas kod kuće bi rado odvajali otpad – ali gdje da ga odnesemo?\n\nNadležni kažu da je sistem za odvajanje preskup i da građani „nisu spremni“. Mora se priznati da uvođenje novog sistema zahtijeva ulaganja i vrijeme. Tačno je i to da neki građani ni postojeće kontejnere ne koriste kako treba. Ipak, to ne znači da je odvajanje nemoguće. Gradovi slične veličine u regiji već godinama imaju bar osnovne kontejnere za papir, plastiku i staklo, a građani su se navikli brže nego što se očekivalo.\n\nDa smo prije deset godina krenuli makar s jednim naseljem, danas bismo imali iskustvo, podatke i, vjerovatno, manje divljih deponija u okolini. Umjesto toga, odluka se iz godine u godinu odgađa, a troškovi saniranja deponija rastu.\n\nZato tražimo tri konkretne stvari. Prvo, pilot-projekat odvajanja u jednom naselju već naredne godine. Drugo, jasnu informaciju građanima o tome šta se odvaja i gdje završava. Treće, javni izvještaj o rezultatima nakon godinu dana, da bismo mogli pozvati na odgovornost one koji su obećanja dali.\n\nNiko ne očekuje da se sve promijeni preko noći. Ali krajnje je vrijeme da prestanemo slušati da „nismo spremni“. Spremni smo bili i prije deset godina – samo nas niko nije pitao.',
        ck3('counter', 'nuance', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Persuade an audience (2 minutes). // Ein Publikum überzeugen. // Bir dinleyici kitlesini ikna edin.',
    v: [
      v('zamislite', 'verb', 'imagine (formal imperative) // stellen Sie sich vor // hayal edin', { id: 'zamislite-c1' }),
      v('pozivam vas', 'phrase', 'I invite|urge you // ich lade Sie ein|fordere Sie auf // sizi davet ediyorum', { reg: 'formal' }),
    ],
    s: [
      s('Zamislite grad u kojem djeca mogu sama biciklom do škole.', 'Imagine a town where children can cycle to school on their own. // Stellen Sie sich eine Stadt vor … // Çocukların okula tek başlarına bisikletle gidebildiği bir şehir hayal edin.', 'Zamislite'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Persuade a neighbourhood meeting (2 minutes) to support one sustainable project. Include: a vivid opening (“Zamislite …”), a concession to the sceptics, a rebuttal, one past-conditional sentence about a missed chance, and a call to action. // Überzeuge eine Nachbarschaftsversammlung. // Bir mahalle toplantısını ikna edin.', m: 'Zamislite subotu ujutro u našem parku: stolovi, alat, komšije koje popravljaju lampe, bicikle i jakne. To je kafić za popravke. Znam da neki od vas misle da to nema smisla, jer je novo jeftinije od popravka. Ponekad je to tačno. Ali svaka popravljena stvar je manje otpada i manje novca bačenog u vjetar. Da smo ovo pokrenuli ranije, mnoge stvari ne bi završile na deponiji. Pozivam vas: dođite prve subote u mjesecu, donesite nešto pokvareno – i nešto što znate popraviti.' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'Sceptic: “To je sve lijepo, ali ko će to platiti?” Best answer: // Beste Antwort? // En iyi cevap?', ['Dobro pitanje. Prostor je besplatan, alat donose volonteri, a za ostalo tražimo malu podršku općine.', 'Nije važno, platit će neko.', 'Vi uvijek kvarite sve.'], 0),
    ],
  },
  10: {
    i: 'Review: sustainability – argument structure, past conditional. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Da smo ranije počeli s kompostiranjem, imali bismo manje otpada.', 'If we had started composting earlier, we would have less waste. // Hätten wir früher kompostiert … // Kompostlamaya daha önce başlasaydık daha az atığımız olurdu.', 'Da smo ranije počeli'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Lažno predstavljanje proizvoda kao ekološkog zove se ___.', ['zeleno pranje', 'kompostiranje', 'štedljivost'], 0),
      Z('verb_conjugation', 'Da ___ (ja, znati), ne bih kupio flaširanu vodu.', ['sam znao :: sam znao,bih znao,znam'], 'If I had known, I wouldn’t have bought bottled water. // Hätte ich das gewusst … // Bilseydim şişe su almazdım.'),
      C('correct_sentence_selection', 'Which is a concession + rebuttal? // Zugeständnis + Widerlegung? // Kabul + çürütme hangisi?', ['Tačno je da je popravak skuplji, ali to ne znači da se ne isplati.', 'Popravak je glup.', 'Svi koji kupuju nove stvari su krivi.'], 0),
      Z('fill_blank', '___ je vrijeme da grad uvede reciklažu.', ['Krajnje :: Krajnje,Kraj,Krajnji'], 'It is high time the city introduced recycling. // Höchste Zeit … // Tam zamanı …'),
      C('reverse_translation', '“a drop in the ocean”', ['kap u moru', 'ništa se ne baca', 'svako po malo'], 0),
    ],
  },
};
