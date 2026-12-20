// B2 c02 Ekonomija – Work and economy
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Economy: market, supply and demand, profit and loss. // Wirtschaft: Markt, Angebot und Nachfrage, Gewinn und Verlust. // Ekonomi: piyasa, arz ve talep, kâr ve zarar.',
    r: 'prihod rashod poduzetnik',
    v: [
      n('privreda', 'f', 'privrede', 'economy (of a country) // die Wirtschaft // ekonomi (bir ülkenin)'),
      n('tržište', 'n', 'tržišta', 'market (economic) // der Markt (wirtschaftlich) // piyasa'),
      n('potražnja', 'f', null, 'demand // die Nachfrage // talep'),
      n('dobit', 'f', null, 'profit // der Gewinn // kâr'),
      n('gubitak', 'm', 'gubici', 'loss // der Verlust // zarar|kayıp'),
      n('ulaganje', 'n', 'ulaganja', 'investment // die Investition // yatırım'),
      n('rast', 'm', null, 'growth // das Wachstum // büyüme', { id: 'rast-growth' }),
    ],
    s: [
      s('Kad potražnja raste brže od ponude, cijene obično rastu.', 'When demand grows faster than supply, prices usually rise. // Wenn die Nachfrage schneller wächst als das Angebot, steigen die Preise meist. // Talep arzdan hızlı artınca fiyatlar genellikle yükselir.', 'potražnja'),
      s('Firma je prošle godine imala veće rashode nego prihode.', 'Last year the company had higher expenditure than income. // Die Firma hatte letztes Jahr höhere Ausgaben als Einnahmen. // Şirketin geçen yıl giderleri gelirlerinden fazlaydı.', 'rashode'),
      s('Bez stranih ulaganja privredni rast bi bio sporiji.', 'Without foreign investment, economic growth would be slower. // Ohne ausländische Investitionen wäre das Wirtschaftswachstum langsamer. // Yabancı yatırım olmadan ekonomik büyüme daha yavaş olurdu.', 'ulaganja'),
    ],
    xa: 'o0 t2',
    x: [
      C('antonym_selection', 'dobit', ['gubitak', 'prihod', 'rast'], 0, { i: I2.ant }),
      C('antonym_selection', 'prihod', ['rashod', 'dobit', 'tržište'], 0, { i: I2.ant }),
      M('definition_matching', [['poduzetnik', 'osoba koja pokreće vlastiti posao'], ['potražnja', 'koliko kupci žele kupiti'], ['ulaganje', 'novac uložen da bi donio korist'], ['tržište', 'mjesto susreta ponude i potražnje']], { i: I2.def }),
      C('multiple_choice_translation', 'privreda', ['economy // Wirtschaft // ekonomi', 'privacy // Privatsphäre // mahremiyet', 'industry // Industrie // sanayi'], 0),
    ],
  },
  2: {
    i: 'Read a feature on young people and unemployment. The people quoted are invented. // Lies eine Reportage über junge Menschen und Arbeitslosigkeit. Die zitierten Personen sind erfunden. // Gençler ve işsizlik üzerine bir yazı okuyun. Alıntılanan kişiler uydurmadır.',
    r: 'nezaposlenost',
    v: [
      n('zavod za zapošljavanje', 'm', null, 'employment office // das Arbeitsamt // iş ve işçi bulma kurumu'),
      n('pripravnički staž', 'm', null, 'traineeship|probation period for graduates // das Praktikum|die Probezeit für Absolventen // stajyerlik dönemi'),
      v('na crno', 'phrase', 'off the books|undeclared (work) // schwarz (arbeiten) // kayıt dışı'),
    ],
    rd: rd2('Diploma u ladici', 'article',
      `${FIC}\n\nAmela (26) je završila ekonomiju u Tuzli s prosjekom devet. Već dvije godine je prijavljena na zavodu za zapošljavanje. „Poslala sam preko stotinu prijava. Na većinu nisam dobila ni odgovor“, kaže ona. U međuvremenu radi kao konobarica, i to na crno – bez ugovora i bez zdravstvenog osiguranja.\n\nNjena priča nije izuzetak. Mladi u Bosni i Hercegovini, kao i u drugim zemljama regiona, često navode da je prvi posao najteže naći: poslodavci traže iskustvo, a iskustvo se ne može steći bez prvog posla. Pripravnički staž bi trebao riješiti taj problem, ali mjesta je malo, a plaćen je skromno.\n\nEkonomisti kao razloge spominju sporo otvaranje novih radnih mjesta, nesklad između onoga što se uči na fakultetima i onoga što traži tržište rada, ali i veze i poznanstva pri zapošljavanju. Dio mladih zato odlazi u inostranstvo, a dio pokreće vlastiti biznis, najčešće u IT sektoru, turizmu ili ugostiteljstvu.\n\nAmela još nije odlučila. „Ne želim otići. Ali ne želim ni da mi diploma godinama stoji u ladici“, kaže ona.`,
      [['prosjek', 'average (grade) // der Durchschnitt (Note) // ortalama'], ['izuzetak', 'exception // die Ausnahme // istisna'], ['steći', 'to gain|to acquire // erwerben // edinmek'], ['nesklad', 'mismatch // die Diskrepanz|das Missverhältnis // uyumsuzluk'], ['veze i poznanstva', 'connections|knowing the right people // Beziehungen|Vitamin B // torpil|tanıdıklar']],
      [
        qi('O čemu govori tekst?', ['o teškoćama mladih da nađu prvi posao', 'o tome kako postati konobar', 'o reformi fakulteta u Tuzli'], 0),
        qs('Kako Amela trenutno radi?', ['kao konobarica bez ugovora', 'kao ekonomistica u banci', 'u IT firmi'], 0),
        qm('Koji začarani krug tekst opisuje?', ['Bez iskustva nema posla, a bez posla nema iskustva.', 'Bez novca nema fakulteta.', 'Bez veza nema stana.'], 0),
        qt('Prema tekstu, pripravnički staž je dobro plaćen i lako ga je dobiti.', 1),
        qv('„Diploma u ladici“ znači da …', ['diploma se ne koristi u poslu', 'diploma je izgubljena', 'diploma je falsifikovana'], 0),
      ]),
    x: [
      W('summarization', SUMM + ' (50–70 words / Wörter / kelime)', 50, 70, 'Tekst govori o mladima koji teško nalaze prvi posao, na primjeru izmišljene ekonomistice Amele. Ona dvije godine traži posao u struci, a radi na crno kao konobarica. Problem je što poslodavci traže iskustvo koje mladi nemaju. Ekonomisti spominju sporo otvaranje radnih mjesta, nesklad obrazovanja i tržišta te veze pri zapošljavanju. Neki mladi zato odlaze ili pokreću vlastiti biznis.', ck2('Main problem and causes. // Hauptproblem und Ursachen. // Ana sorun ve nedenleri.', 'I used my own words. // Mit eigenen Worten. // Kendi cümlelerimle.', 'len'), { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
    ],
  },
  3: {
    i: 'Nominal style: “Došlo je do povećanja plata.” // Nominalstil: „Došlo je do povećanja plata.“ // İsim ağırlıklı üslup: “Došlo je do povećanja plata.”',
    v: [
      n('povećanje', 'n', 'povećanja', 'increase|rise // die Erhöhung|der Anstieg // artış'),
      n('smanjenje', 'n', 'smanjenja', 'reduction|cut // die Senkung|die Verringerung // azalma|indirim'),
      n('zapošljavanje', 'n', null, 'hiring|employment // die Einstellung|die Beschäftigung // istihdam|işe alım'),
      v('doći do', 'phrase', 'to come to|to happen (nominal style, + Gen) // zu etwas kommen // (bir şeye) varmak|meydana gelmek'),
    ],
    s: [
      s('U prvoj polovini godine došlo je do povećanja plata u javnom sektoru.', 'In the first half of the year, public-sector wages increased. // In der ersten Jahreshälfte kam es zu Lohnerhöhungen im öffentlichen Sektor. // Yılın ilk yarısında kamu sektöründe maaş artışı oldu.', 'povećanja'),
      s('Cilj programa je smanjenje nezaposlenosti među mladima.', 'The aim of the programme is to reduce youth unemployment. // Ziel des Programms ist die Senkung der Jugendarbeitslosigkeit. // Programın amacı gençler arasında işsizliği azaltmaktır.', 'smanjenje'),
      s('Prilikom zapošljavanja prednost će imati osobe bez radnog iskustva.', 'In hiring, priority will be given to people without work experience. // Bei der Einstellung haben Personen ohne Berufserfahrung Vorrang. // İşe alımda iş deneyimi olmayanlara öncelik verilecek.', 'zapošljavanja'),
    ],
    g: gn('bs-g-nominal-style', 'Written Bosnian (news, reports, administration) often turns verbs into verbal nouns: Plate su porasle → Došlo je do povećanja plata. Useful frames: doći do + Gen (something happened), (iz)vršiti + Acc (izvršiti analizu = analizirati), prepositions + Gen (radi, nakon, prilikom, tokom, u cilju). Perfective nouns name a result (smanjenje), imperfective ones a process (zapošljavanje). In speech, prefer verbs. // Schriftsprache verwandelt Verben in Verbalsubstantive: Plate su porasle → Došlo je do povećanja plata. Rahmen: doći do + Gen., izvršiti + Akk., radi/nakon/prilikom/u cilju + Gen. Perfektiv = Ergebnis, imperfektiv = Prozess. // Yazı dili fiilleri isimleştirir: Plate su porasle → Došlo je do povećanja plata. Kalıplar: doći do + -in hâli, izvršiti + belirtme hâli, radi/nakon/prilikom/u cilju + -in hâli. Bitmiş = sonuç, bitmemiş = süreç.',
      [['Nakon smanjenja poreza došlo je do rasta potrošnje.', 'After the tax cut, consumption grew. // Nach der Steuersenkung stieg der Konsum. // Vergi indiriminden sonra tüketim arttı.']]),
    xa: 'o2 t1',
    x: [
      I('sentence_transformation', 'Nominal style: “Izvoz je porastao.” → Došlo je do … // Nominalstil: // İsim üslubu:', 'Došlo je do rasta izvoza.|Došlo je do povećanja izvoza.'),
      I('sentence_transformation', 'Verbal style (for speech): “Nakon usvajanja zakona …” → Nakon što … // Verbalstil: // Fiil üslubu:', 'Nakon što je zakon usvojen|Nakon što se zakon usvoji|Nakon što je zakon usvojen …|Nakon što usvoje zakon'),
      Z('affix_exercise', 'Radi smanje___ troškova firma je zatvorila dvije poslovnice.', ['nja'], 'To cut costs, the company closed two branches. // Um Kosten zu senken, schloss die Firma zwei Filialen. // Maliyetleri azaltmak için şirket iki şubeyi kapattı.'),
      C('case_selection', 'Tokom ___ ugovora treba biti vrlo pažljiv.', ['pregovaranja', 'pregovaranje', 'pregovarati'], 0),
    ],
  },
  4: {
    i: 'Listen to an economic news bulletin. The company and all figures are invented. // Hör Wirtschaftsnachrichten. Firma und Zahlen sind erfunden. // Ekonomi haberleri dinleyin. Şirket ve rakamlar uydurmadır.',
    v: [
      n('izvoznik', 'm', 'izvoznici', 'exporter // der Exporteur // ihracatçı'),
      n('otpuštanje', 'n', 'otpuštanja', 'dismissal|layoff // die Entlassung // işten çıkarma'),
      n('stečaj', 'm', 'stečajevi', 'bankruptcy|insolvency // die Insolvenz|der Konkurs // iflas'),
    ],
    s: [
      s('Zbog pada narudžbi firma je najavila otpuštanje radnika.', 'Because of falling orders, the company announced layoffs. // Wegen sinkender Aufträge kündigte die Firma Entlassungen an. // Siparişlerin düşmesi nedeniyle şirket işten çıkarma duyurdu.', 'otpuštanje'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What happened to the company “Drvoprodukt”? // Was ist mit der Firma „Drvoprodukt“ passiert? // “Drvoprodukt” şirketine ne oldu?', ['It avoided bankruptcy thanks to a new investor. // Sie hat dank eines neuen Investors die Insolvenz vermieden. // Yeni bir yatırımcı sayesinde iflastan kurtuldu.', 'It went bankrupt. // Sie ging in Konkurs. // İflas etti.', 'It moved to Germany. // Sie zog nach Deutschland. // Almanya’ya taşındı.'], 0, { i: LISTEN, a: 'Ekonomske vijesti. Napomena: firma i podaci u ovoj vijesti su izmišljeni. Drvna industrija „Drvoprodukt“ iz Konjica izbjegla je stečaj. Novi investitor preuzeo je većinski udio i najavio ulaganje u novu proizvodnu liniju. Otpuštanja, kako je rečeno, neće biti; štaviše, planira se zapošljavanje dvadeset novih radnika. Firma je jedan od većih izvoznika namještaja u regiji, a najviše izvozi u Njemačku i Austriju.' }),
      C('listen_select', 'How many new workers are planned? // Wie viele neue Arbeiter sind geplant? // Kaç yeni işçi planlanıyor?', ['20', '12', '200'], 0, { a: 'Otpuštanja neće biti; štaviše, planira se zapošljavanje dvadeset novih radnika.' }),
      Z('listen_complete', 'Novi investitor preuzeo je ___ udio.', ['većinski'], 'The new investor has taken over the majority stake. // Der neue Investor hat die Mehrheitsbeteiligung übernommen. // Yeni yatırımcı çoğunluk hissesini devraldı.', { a: 'Novi investitor preuzeo je većinski udio.' }),
      I('listen_type', 'Write the word you hear (bankruptcy). // Schreib das Wort, das du hörst (Insolvenz). // Duyduğunuz kelimeyi yazın (iflas).', 'stečaj', { a: 'stečaj' }),
    ],
  },
  5: {
    i: 'The biti-passive: Firma je osnovana. Odluka će biti donesena. // Das biti-Passiv: Firma je osnovana. // biti edilgeni: Firma je osnovana.',
    r: 'preuzeti',
    v: [
      vb('osnovati', 'osnujem,osnuju,osnovao', 'to found|to establish // gründen // kurmak|tesis etmek', { f: { 'pass-m': 'osnovan' } }),
      v('od strane', 'phrase', 'by (agent in the passive, formal) // von (Agens im Passiv, formell) // tarafından', { reg: 'formal' }),
    ],
    s: [
      s('Firma je osnovana u garaži, a danas ima stotinu zaposlenih.', 'The company was founded in a garage and today has a hundred employees. // Die Firma wurde in einer Garage gegründet und hat heute hundert Mitarbeiter. // Şirket bir garajda kuruldu, bugün yüz çalışanı var.', 'osnovana'),
      s('Fabrika je preuzeta od strane stranog investitora.', 'The factory was taken over by a foreign investor. // Die Fabrik wurde von einem ausländischen Investor übernommen. // Fabrika yabancı bir yatırımcı tarafından devralındı.', 'od strane', { reg: 'formal' }),
      s('Konačna odluka bit će donesena do kraja mjeseca.', 'The final decision will be made by the end of the month. // Die endgültige Entscheidung wird bis Monatsende getroffen. // Nihai karar ay sonuna kadar verilecek.', 'bit će donesena', { alt: ['Konačna odluka će biti donesena do kraja mjeseca.'] }),
    ],
    g: gn('bs-g-passive-biti', 'biti + passive participle, agreeing with the subject: Firma je osnovana. Ugovori su potpisani. Odluka će biti donesena. It stresses a result (mostly perfective verbs). The agent is expressed with od strane + Gen in formal texts, but an active sentence is often better. Compare se-passive for processes and rules: Ugovori se potpisuju u sekretarijatu. // biti + Passivpartizip, kongruent: Firma je osnovana. Odluka će biti donesena. Betont das Ergebnis. Agens: od strane + Gen. (formell). se-Passiv für Vorgänge. // biti + edilgen ortaç, özneyle uyumlu: Firma je osnovana. Odluka će biti donesena. Sonucu vurgular. Eylemi yapan: od strane + -in hâli (resmî). Süreçler için se edilgeni.',
      [['Radnici su obaviješteni o promjenama.', 'The workers have been informed about the changes. // Die Arbeiter wurden über die Änderungen informiert. // İşçiler değişiklikler hakkında bilgilendirildi.']]),
    xa: 'o0 t2',
    x: [
      Z('affix_exercise', 'Ugovor je potpisa___, a radnici su obaviješte___.', ['n', 'ni'], 'The contract has been signed and the workers have been informed. // Der Vertrag ist unterschrieben, und die Arbeiter sind informiert. // Sözleşme imzalandı ve işçiler bilgilendirildi.'),
      I('sentence_transformation', 'Passive: “Investitor je preuzeo firmu.” → // Passiv: // Edilgen:', 'Firma je preuzeta.|Firma je preuzeta od strane investitora.'),
      C('correct_sentence_selection', WHICH, ['Nova pravila bit će objavljena sutra.', 'Nova pravila bit će objavljen sutra.', 'Nova pravila će biti objavljeni sutra.'], 0),
      C('tense_selection', 'Result, not process: “Most ___.” // Ergebnis, nicht Prozess: // Süreç değil sonuç:', ['je obnovljen', 'se obnavlja', 'obnavlja'], 0),
    ],
  },
  6: {
    i: 'Starting a business: Haris tells his uncle about his plan for a small bakery. // Ein Unternehmen gründen: Haris erzählt seinem Onkel von seiner Bäckereiidee. // Şirket kurmak: Haris amcasına küçük bir fırın planını anlatıyor.',
    r: 'kredit rizik isplatiti-se',
    v: [
      n('poslovni plan', 'm', 'poslovni planovi', 'business plan // der Businessplan // iş planı'),
    ],
    d: dl('Pekara na uglu // Die Bäckerei an der Ecke // Köşedeki fırın', 'Haris (28) visits his uncle Emir, who has run a car-repair shop in Tuzla for twenty years. // Haris besucht seinen Onkel Emir, der seit zwanzig Jahren eine Autowerkstatt in Tuzla hat. // Haris, yirmi yıldır Tuzla’da oto tamirhanesi işleten amcası Emir’i ziyaret ediyor.', [
      ['Haris', 'Daidža, hoću da otvorim pekaru. Napravio sam poslovni plan – evo, pogledaj.', 'Uncle, I want to open a bakery. I’ve made a business plan – here, have a look. // Onkel, ich will eine Bäckerei eröffnen. Ich habe einen Businessplan gemacht – hier, schau. // Dayı, bir fırın açmak istiyorum. Bir iş planı hazırladım – al, bak.'],
      ['Emir', 'Hm, pekara… Kod nas na svakom ćošku ima po jedna. Šta će tvoja imati, a da druge nemaju?', 'Hm, a bakery… There’s one on every corner here. What will yours have that the others don’t? // Hm, eine Bäckerei … Bei uns gibt es an jeder Ecke eine. Was hat deine, was die anderen nicht haben? // Hmm, fırın… Bizde her köşede bir tane var. Seninkinde diğerlerinde olmayan ne olacak?'],
      ['Haris', 'Hljeb od starog žita, bez aditiva, i dostava ujutro na kućnu adresu. Ljudi to traže, a niko to ne nudi.', 'Bread from old grain varieties, no additives, and morning delivery to your door. People want that, and nobody offers it. // Brot aus alten Getreidesorten, ohne Zusatzstoffe, und morgendliche Lieferung bis zur Haustür. Die Leute wollen das, und keiner bietet es an. // Eski buğday türlerinden katkısız ekmek ve sabahları eve teslimat. İnsanlar bunu istiyor ama kimse sunmuyor.'],
      ['Emir', 'Dobro si to smislio. A novac? Kredit je rizik, sine. Ja sam svoj vraćao deset godina.', 'You’ve thought that through well. And the money? A loan is a risk, son. I was paying mine back for ten years. // Das hast du dir gut überlegt. Und das Geld? Ein Kredit ist ein Risiko, mein Junge. Ich habe meinen zehn Jahre lang abbezahlt. // İyi düşünmüşsün. Peki ya para? Kredi risktir oğlum. Ben kendiminkini on yıl ödedim.'],
      ['Haris', 'Znam. Zato bih počeo malo – iznajmio bih mali prostor i prijavio se na program podrške za mlade poduzetnike.', 'I know. That’s why I’d start small – I’d rent a small space and apply for a support programme for young entrepreneurs. // Ich weiß. Deshalb würde ich klein anfangen – einen kleinen Raum mieten und mich für ein Förderprogramm für junge Unternehmer bewerben. // Biliyorum. O yüzden küçük başlardım – küçük bir yer kiralar ve genç girişimcilere destek programına başvururdum.'],
      ['Emir', 'Pametno. Samo nemoj misliti da će se isplatiti odmah. Prve dvije godine radit ćeš više, a zarađivati manje nego sad.', 'Smart. Just don’t think it’ll pay off straight away. For the first two years you’ll work more and earn less than now. // Klug. Denk nur nicht, dass es sich sofort lohnt. Die ersten zwei Jahre wirst du mehr arbeiten und weniger verdienen als jetzt. // Akıllıca. Yalnız hemen kâr edeceğini sanma. İlk iki yıl şimdikinden çok çalışıp az kazanacaksın.'],
      ['Haris', 'Spreman sam na to. Bolje i to nego da cijeli život radim za drugoga.', 'I’m ready for that. Better that than working for someone else all my life. // Dazu bin ich bereit. Besser das, als mein ganzes Leben für jemand anderen zu arbeiten. // Buna hazırım. Hayatım boyunca başkası için çalışmaktansa bu daha iyi.'],
      ['Emir', 'E, to je moj sestrić! Daj mi taj plan, da ga pročitam kako treba, s naočalama.', 'Now that’s my nephew! Give me that plan so I can read it properly, with my glasses on. // Das ist mein Neffe! Gib mir den Plan, damit ich ihn richtig lese, mit Brille. // İşte benim yeğenim! Ver şu planı da gözlüğümle doğru dürüst okuyayım.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What makes Haris’s bakery different? // Was unterscheidet Haris’ Bäckerei? // Haris’in fırınını farklı kılan ne?', ['bread from old grain varieties and home delivery // Brot aus alten Getreidesorten und Lieferung // eski buğdaydan ekmek ve eve teslimat', 'lower prices // niedrigere Preise // daha düşük fiyatlar', 'a café inside // ein Café drinnen // içinde bir kafe'], 0),
      C('speaker_intention', '“Kod nas na svakom ćošku ima po jedna.” – Emir … // Emir … // Emir …', ['questions whether the idea is original // zweifelt, ob die Idee originell ist // fikrin özgün olup olmadığını sorguluyor', 'wants to buy bread // will Brot kaufen // ekmek almak istiyor', 'praises the bakeries // lobt die Bäckereien // fırınları övüyor'], 0),
      C('true_false', 'Emir thinks the bakery will be profitable straight away. // Emir glaubt, die Bäckerei lohnt sich sofort. // Emir fırının hemen kâr edeceğini düşünüyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      R('guided_conversation', 'You want to open a small business. A bank adviser asks about your plan. // Du willst ein kleines Unternehmen gründen. Eine Bankberaterin fragt nach deinem Plan. // Küçük bir işletme açmak istiyorsunuz. Bir banka danışmanı planınızı soruyor.', [
        ['Savjetnica', 'Dobar dan. Recite mi ukratko čime bi se Vaša firma bavila.', 'Good afternoon. Tell me briefly what your company would do. // Guten Tag. Sagen Sie mir kurz, womit sich Ihre Firma beschäftigen würde. // İyi günler. Şirketinizin ne işle uğraşacağını kısaca anlatın.'],
        ['Ti', '…', true],
        ['Savjetnica', 'Koliko Vam je novca potrebno i kako planirate vratiti kredit?', 'How much money do you need and how do you plan to repay the loan? // Wie viel Geld brauchen Sie, und wie wollen Sie den Kredit zurückzahlen? // Ne kadar paraya ihtiyacınız var ve krediyi nasıl geri ödemeyi planlıyorsunuz?'],
        ['Ti', '…', true],
        ['Savjetnica', 'A koji su najveći rizici?', 'And what are the biggest risks? // Und was sind die größten Risiken? // Peki en büyük riskler neler?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Industry in BiH: a short overview. // Industrie in BiH: ein kurzer Überblick. // BiH’de sanayi: kısa bir bakış.',
    v: [
      n('željezara', 'f', 'željezare', 'steelworks|ironworks // das Stahlwerk // demir-çelik fabrikası'),
      n('drvna industrija', 'f', null, 'wood industry // die Holzindustrie // ağaç sanayii'),
      n('rudnik', 'm', 'rudnici', 'mine // das Bergwerk|die Grube // maden ocağı'),
      n('prerada', 'f', 'prerade', 'processing // die Verarbeitung // işleme'),
    ],
    c: 'Bosnia and Herzegovina has a long industrial tradition. Zenica is known for its steelworks, the Tuzla area for salt and the chemical industry, and several regions for coal mining, which also feeds the thermal power plants. Rivers such as the Neretva, Drina and Vrbas are used for hydroelectric power. In socialist Yugoslavia large state companies employed tens of thousands of people; after the war of the 1990s and the privatisation that followed, many of them closed or shrank. Today wood processing and furniture, metal processing, energy, food production and increasingly IT services are important, and many products are exported, especially to EU countries. (Facts to be checked by a reviewer.) // BiH hat eine lange Industrietradition. Zenica ist für sein Stahlwerk bekannt, die Region Tuzla für Salz und Chemie, mehrere Regionen für Kohlebergbau, der auch die Wärmekraftwerke versorgt. Flüsse wie Neretva, Drina und Vrbas dienen der Wasserkraft. Im sozialistischen Jugoslawien beschäftigten große Staatsbetriebe zehntausende Menschen; nach dem Krieg der 1990er und der Privatisierung schlossen oder schrumpften viele. Heute sind Holzverarbeitung und Möbel, Metallverarbeitung, Energie, Lebensmittel und zunehmend IT-Dienstleistungen wichtig; viele Produkte gehen in die EU. (Fakten noch zu prüfen.) // Bosna-Hersek’in köklü bir sanayi geleneği vardır. Zenica demir-çelik fabrikasıyla, Tuzla bölgesi tuz ve kimya sanayiiyle, birçok bölge de termik santralleri besleyen kömür madenciliğiyle bilinir. Neretva, Drina ve Vrbas gibi nehirler hidroelektrik için kullanılır. Sosyalist Yugoslavya’da büyük devlet şirketleri on binlerce kişiyi istihdam ediyordu; 1990’lardaki savaş ve ardından gelen özelleştirmeden sonra bunların birçoğu kapandı ya da küçüldü. Bugün ağaç işleme ve mobilya, metal işleme, enerji, gıda üretimi ve giderek artan biçimde bilişim hizmetleri önemlidir; ürünlerin çoğu özellikle AB ülkelerine ihraç edilir. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Prerada drveta i proizvodnja namještaja važne su izvozne grane.', 'Wood processing and furniture production are important export sectors. // Holzverarbeitung und Möbelproduktion sind wichtige Exportbranchen. // Ağaç işleme ve mobilya üretimi önemli ihracat kollarıdır.', 'Prerada'),
      s('Mnoge velike fabrike su nakon privatizacije zatvorene.', 'Many large factories were closed after privatisation. // Viele große Fabriken wurden nach der Privatisierung geschlossen. // Birçok büyük fabrika özelleştirmeden sonra kapatıldı.', 'zatvorene'),
    ],
    xa: 'r0 t1',
    x: [
      M('word_matching', [['Zenica', 'željezara'], ['Tuzla', 'so i hemijska industrija'], ['Neretva, Drina, Vrbas', 'hidroelektrane'], ['rudnici uglja', 'termoelektrane']], { i: 'Match according to the text. // Ordne nach dem Text zu. // Metne göre eşleştirin.' }),
      C('short_reading', 'Šta je prema tekstu karakteristično za današnju privredu?', ['prerada drveta, metala, energija, hrana i IT', 'samo rudarstvo', 'samo turizam'], 0, { p: 'Danas su važne prerada drveta i proizvodnja namještaja, prerada metala, energetika, proizvodnja hrane i, sve više, IT usluge.' }),
    ],
  },
  8: {
    i: 'Write a short report in nominal, impersonal style. // Schreib einen kurzen Bericht im Nominalstil. // İsim ağırlıklı, kişisiz üslupla kısa bir rapor yazın.',
    r: 'izvjestaj',
    v: [
      n('pokazatelj', 'm', 'pokazatelji', 'indicator // der Indikator|die Kennzahl // gösterge'),
    ],
    s: [
      s('Prema pokazateljima iz izvještaja, prodaja je u blagom porastu.', 'According to the indicators in the report, sales are rising slightly. // Laut den Kennzahlen im Bericht steigt der Umsatz leicht. // Rapordaki göstergelere göre satışlar hafif artışta.', 'pokazateljima'),
    ],
    xa: 't0',
    x: [
      W('description', 'Write a short report (120–160 words) on the first six months of an invented small company (state clearly that it is invented): sales, costs, staff, problems, plans. Use nominal style and at least two biti-passives. // Schreib einen kurzen Bericht (120–160 Wörter) über das erste Halbjahr einer erfundenen kleinen Firma (als erfunden kennzeichnen). Nominalstil, mindestens zwei biti-Passive. // Uydurma küçük bir şirketin ilk altı ayı hakkında kısa bir rapor yazın (120–160 kelime; uydurma olduğunu belirtin). İsim üslubu ve en az iki biti edilgeni kullanın.', 120, 160,
        'Izvještaj o poslovanju za prvih šest mjeseci (izmišljena firma „Zeleni kutak“, Bihać)\n\nU izvještajnom periodu došlo je do povećanja prodaje u odnosu na prethodnu godinu, prvenstveno zahvaljujući pokretanju online trgovine. Istovremeno je zabilježen rast troškova energije i prevoza.\n\nU martu su zaposlena dva nova radnika, a u maju je otvorena mala poslovnica u centru grada. Najveći problem predstavlja kašnjenje dobavljača, zbog čega je dio narudžbi isporučen sa zakašnjenjem.\n\nZa drugu polovinu godine planira se uvođenje novog sistema za praćenje zaliha, kao i ulaganje u obuku zaposlenih. Uprava očekuje stabilizaciju troškova i dalji rast prihoda.\n\nIzvještaj je pripremljen za sastanak uprave.',
        ck2('formal', 'I used nominal style (došlo je do, povećanje, uvođenje …). // Nominalstil verwendet. // İsim üslubu kullandım.', 'I used at least two biti-passives. // Mindestens zwei biti-Passive. // En az iki biti edilgeni kullandım.', 'facts', 'len'), { rubric: ['task', 'formality', 'grammar', 'structure'] }),
      C('vocabulary_in_context', 'Nezaposlenost je važan ___ stanja privrede.', ['pokazatelj', 'poduzetnik', 'izvoznik'], 0),
    ],
  },
  9: {
    i: 'Present a company: real or invented (say which). // Ein Unternehmen vorstellen: echt oder erfunden (sag, was zutrifft). // Bir şirketi tanıtın: gerçek ya da uydurma (hangisi olduğunu söyleyin).',
    v: [
      n('djelatnost', 'f', 'djelatnosti', 'line of business|activity // die Tätigkeit|der Geschäftsbereich // faaliyet alanı'),
      n('konkurencija', 'f', null, 'competition // die Konkurrenz // rekabet|rakipler'),
    ],
    s: [
      s('Osnovna djelatnost naše firme je proizvodnja ambalaže.', 'Our company’s core business is packaging production. // Das Kerngeschäft unserer Firma ist die Herstellung von Verpackungen. // Şirketimizin ana faaliyeti ambalaj üretimidir.', 'djelatnost'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present a company (2 minutes): when and where it was founded, its line of business, products/services, competition and plans. Use the biti-passive at least twice. // Stell ein Unternehmen vor (2 Minuten): Gründung, Tätigkeit, Produkte, Konkurrenz, Pläne. Mindestens zweimal biti-Passiv. // Bir şirketi tanıtın (2 dakika): kuruluş, faaliyet, ürünler, rakipler ve planlar. En az iki kez biti edilgeni kullanın.', m: 'Predstavit ću vam izmišljenu firmu „Sunčani med“ iz Visokog. Firma je osnovana prije osam godina kao mala porodična pčelarska radnja. Osnovna djelatnost je proizvodnja i prerada meda, a od prošle godine nudimo i kozmetiku od pčelinjeg voska. Naši proizvodi prodaju se u desetak trgovina, a dio se izvozi u Sloveniju. Konkurencija je velika, posebno zbog jeftinog uvoznog meda, zato se oslanjamo na kvalitet i domaće porijeklo. Ove godine bit će otvorena i mala prodavnica uz pčelinjak, gdje posjetioci mogu vidjeti kako se med pravi.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      P('answer_spoken_question', { q: 'Koji su, po Vama, najveći rizici kad se pokreće vlastiti biznis?', m: 'Rekao bih da je najveći rizik finansijski – ako uzmete kredit, a posao ne krene, dugo ćete ga vraćati. Drugi rizik je konkurencija. I, naravno, vrijeme: prve godine radite gotovo bez odmora.' }),
    ],
  },
  10: {
    i: 'Review: economic vocabulary, nominal style, biti-passive. // Wiederholung: Wirtschaftswortschatz, Nominalstil, biti-Passiv. // Tekrar: ekonomi kelimeleri, isim üslubu, biti edilgeni.',
    r: '*', xm: 6,
    s: [
      s('Nakon preuzimanja firme nije došlo do otpuštanja radnika.', 'After the company was taken over, there were no layoffs. // Nach der Übernahme der Firma kam es zu keinen Entlassungen. // Şirket devralındıktan sonra işten çıkarma olmadı.', 'preuzimanja'),
    ],
    xa: 'o0 d0',
    x: [
      I('sentence_transformation', 'Nominal style: “Nezaposlenost se smanjila.” → Došlo je do … // Nominalstil: // İsim üslubu:', 'Došlo je do smanjenja nezaposlenosti.|Došlo je do pada nezaposlenosti.'),
      Z('fill_blank', 'Nova fabrika bit će otvore___ u septembru.', ['na'], 'The new factory will be opened in September. // Die neue Fabrik wird im September eröffnet. // Yeni fabrika eylülde açılacak.'),
      C('vocabulary_in_context', 'Firma je zbog velikih dugova otišla u ___.', ['stečaj', 'rast', 'prihod'], 0),
      C('listen_select', 'Why is Selma worried? // Warum macht sich Selma Sorgen? // Selma neden endişeli?', ['Her company may cut staff. // Ihre Firma könnte Personal abbauen. // Şirketi personel azaltabilir.', 'She lost her bag. // Sie hat ihre Tasche verloren. // Çantasını kaybetti.', 'Her rent went up. // Ihre Miete ist gestiegen. // Kirası arttı.'], 0, { i: LISTEN, a: 'Ne znam šta će biti. Kažu da firma ima gubitke već drugu godinu i da se planira smanjenje broja zaposlenih. Niko ništa službeno ne govori.' }),
      W('short_message', 'Write a short message (40–60 words) to a friend explaining why you are thinking of starting your own business, or why not. // Schreib einer Freundin eine kurze Nachricht (40–60 Wörter): Warum du (nicht) selbstständig werden willst. // Bir arkadaşınıza kendi işinizi kurmayı neden düşündüğünüzü ya da düşünmediğinizi anlatan kısa bir mesaj yazın (40–60 kelime).', 40, 60, 'Ćao Selma! Razmišljam da otvorim mali online biznis s ručno rađenim nakitom. Posao u firmi mi je dosadio, a i plata je mala. Znam da je rizik – prve godine sigurno neću puno zaraditi – ali bolje da probam sad nego da se kajem za deset godina. Šta ti misliš?', ck2('opin', 'conn', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
};
