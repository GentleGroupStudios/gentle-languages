const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c13 — Hukuk ve İdare Dili (legal-administrative-language). The constitution articles, hearing, lawyer dialogue and petitions are fictional models written for the course. This is language teaching, not legal advice.
const ch = {
  1: {
    i: 'Legal terms: legislation, provision, entry into force, repeal, obligation, judiciary, legislature, executive. // Rechtsbegriffe. // Pravni pojmovi.',
    r: 'anayasa kanun yonetmelik hak hukuk',
    v: [
      n('mevzuat', 'legislation|body of law // die Gesetzgebung|Rechtsvorschriften // zakonodavstvo|propisi'),
      n('hüküm', 'provision|ruling|judgement // die Bestimmung|das Urteil // odredba|presuda'),
      n('yürürlük', 'force|effect (of a law) // die Geltung|das Inkrafttreten // snaga|stupanje na snagu'),
      ph('yürürlükten kaldırmak', 'to repeal|to abolish (a law) // aufheben // staviti van snage'),
      n('yükümlülük', 'obligation|liability // die Verpflichtung // obaveza'),
      n('yargı', 'judiciary|jurisdiction|judgement // die Justiz|Rechtsprechung // sudstvo|sudska vlast'),
      n('yasama', 'legislature|legislation (power) // die Gesetzgebung (Gewalt) // zakonodavna vlast'),
      n('yürütme', 'executive (power) // die Exekutive // izvršna vlast'),
    ],
    s: [
      s('Mevzuatta sık yapılan değişiklikler vatandaşların kafasını karıştırıyor.', 'Frequent changes in the legislation confuse citizens. // Häufige Gesetzesänderungen verwirren. // Česte izmjene propisa zbunjuju građane.', 'Mevzuatta'),
      s('Sözleşmenin bu hükmü tarafların ikisini de bağlar.', 'This provision of the contract binds both parties. // Diese Bestimmung bindet beide Parteien. // Ova odredba ugovora obavezuje obje strane.', 'hükmü'),
      s('Yeni yönetmelik gelecek ayın başında yürürlüğe girecek.', 'The new regulation will enter into force at the beginning of next month. // Die Verordnung tritt nächsten Monat in Kraft. // Novi pravilnik stupa na snagu početkom idućeg mjeseca.', 'yürürlüğe'),
      s('Eski düzenleme geçen yıl yürürlükten kaldırıldı.', 'The old regulation was repealed last year. // Die alte Regelung wurde aufgehoben. // Stara odredba stavljena je van snage prošle godine.', 'yürürlükten kaldırıldı'),
      s('Kiracının en temel yükümlülüğü kirayı zamanında ödemektir.', 'The tenant\'s most basic obligation is to pay the rent on time. // Die wichtigste Pflicht des Mieters. // Osnovna obaveza zakupca je da kiriju plati na vrijeme.', 'yükümlülüğü'),
      s('Bağımsız bir yargı, hukuk devletinin temel şartlarından biridir.', 'An independent judiciary is one of the basic conditions of the rule of law. // Eine unabhängige Justiz ist Grundbedingung. // Nezavisno sudstvo jedan je od osnovnih uslova pravne države.', 'yargı'),
      s('Yasama yetkisi parlamentoya aittir.', 'Legislative power belongs to parliament. // Die Gesetzgebung liegt beim Parlament. // Zakonodavna vlast pripada parlamentu.', 'Yasama'),
      s('Yürütme, yasaların uygulanmasından sorumludur.', 'The executive is responsible for implementing laws. // Die Exekutive setzt Gesetze um. // Izvršna vlast odgovorna je za provođenje zakona.', 'Yürütme'),
    ],
    x: [
      M('word_matching', [['yasama', 'legislature // Legislative // zakonodavna vlast'], ['yürütme', 'executive // Exekutive // izvršna vlast'], ['yargı', 'judiciary // Judikative // sudska vlast'], ['mevzuat', 'legislation // Rechtsvorschriften // propisi'], ['yükümlülük', 'obligation // Pflicht // obaveza']]),
      Z('fill_blank', 'Kanun, Resmî Gazete\'de yayımlandığı gün ___ girer. · Bu eski madde ___ kaldırıldı.', ['yürürlüğe :: yürürlüğe,yürütmeye,yargıya', 'yürürlükten :: yürürlükten,yargıdan,hükümden']),
      K('word_categorization', [['powers of the state // Staatsgewalten // grane vlasti', ['yasama', 'yürütme', 'yargı']], ['legal texts // Rechtstexte // pravni tekstovi', ['kanun', 'yönetmelik', 'mevzuat']]]),
      C('vocabulary_in_context', 'Sözleşmenin 7. maddesindeki ___ göre, depozito iki ay içinde iade edilir.', ['hükme', 'yargıya', 'yürütmeye'], 0),
      I('vocabulary_recall', 'Turkish for "to enter into force"? // Türkisch für „in Kraft treten“? // Turski za „stupiti na snagu“?', 'yürürlüğe girmek'),
    ],
  },
  2: {
    i: 'Reading: two model articles in constitutional language (fictional, written for the course) with a short commentary on their structure. // Lesen: zwei fiktive Verfassungsartikel. // Čitanje: dva izmišljena ustavna člana.',
    v: [
      n('madde', 'article (of a law)|clause // der Artikel|Paragraf // član (zakona)', { id: 'madde-hukuk' }),
      n('bent', 'sub-paragraph|item (in a law) // die Ziffer|der Buchstabe // tačka|alineja', { id: 'bent-hukuk' }),
      ph('temel haklar', 'fundamental rights // die Grundrechte // osnovna prava'),
      ph('kamu düzeni', 'public order // die öffentliche Ordnung // javni red'),
      ph('kuvvetler ayrılığı', 'separation of powers // die Gewaltenteilung // podjela vlasti'),
    ],
    s: [
      s('Bu konu, kanunun 12. maddesinde düzenleniyor.', 'This matter is regulated in Article 12 of the law. // In Artikel 12 geregelt. // Ovo pitanje uređeno je članom 12 zakona.', 'maddesinde'),
      s('Maddenin (b) bendinde istisnalar sayılmış.', 'Exceptions are listed in item (b) of the article. // In Buchstabe (b) stehen Ausnahmen. // U tački (b) člana navedeni su izuzeci.', 'bendinde'),
      s('Temel haklar ancak kanunla sınırlanabilir.', 'Fundamental rights may only be restricted by law. // Grundrechte nur durch Gesetz. // Osnovna prava mogu se ograničiti samo zakonom.', 'Temel haklar'),
      s('Gösteri, kamu düzenini bozmadan sona erdi.', 'The demonstration ended without disturbing public order. // Ohne Störung der öffentlichen Ordnung. // Demonstracije su završile bez narušavanja javnog reda.', 'kamu düzenini'),
      s('Kuvvetler ayrılığı ilkesi pek çok anayasada yer alır.', 'The principle of separation of powers appears in many constitutions. // Gewaltenteilung steht in vielen Verfassungen. // Načelo podjele vlasti nalazi se u mnogim ustavima.', 'Kuvvetler ayrılığı'),
    ],
    rd: rd('Anayasa dili: İki örnek madde', 'professional',
      '(Aşağıdaki maddeler, anayasa dilini tanıtmak amacıyla bu ders için yazılmış kurgusal örneklerdir; herhangi bir ülkenin yürürlükteki anayasasından alınmamıştır.)\n\nMADDE 21 – Haberleşme hürriyeti\n\n(1) Herkes, haberleşme hürriyetine sahiptir. Haberleşmenin gizliliği esastır.\n\n(2) Millî güvenlik, kamu düzeni veya suç işlenmesinin önlenmesi sebeplerinden biri veya birkaçına bağlı olarak, usulüne göre verilmiş hâkim kararı olmadıkça haberleşme engellenemez ve gizliliğine dokunulamaz.\n\n(3) Bu hakkın kullanılmasına ilişkin usul ve esaslar kanunla düzenlenir.\n\nMADDE 34 – Eğitim hakkı\n\n(1) Kimse, eğitim ve öğrenim hakkından yoksun bırakılamaz.\n\n(2) İlköğretim, kız ve erkek bütün vatandaşlar için zorunludur ve devlet okullarında parasızdır.\n\n(3) Devlet, maddî imkânlardan yoksun başarılı öğrencilerin öğrenimlerini sürdürebilmeleri amacıyla burslar ve başka yollarla gerekli yardımları yapar.\n\n* * *\n\nKISA BİR DEĞERLENDİRME\n\nBu iki örnek madde, anayasa dilinin bazı tipik özelliklerini gösteriyor. İlk olarak, hakları tanıyan cümleler genellikle "Herkes … sahiptir" kalıbıyla kurulur ve geniş zaman ya da -DIr ekiyle genel bir kural ifade edilir. İkinci olarak, yasaklar çoğunlukla "Kimse … -(y)AmAz" ya da edilgen "-(y)AmAz" biçiminde verilir: "engellenemez", "dokunulamaz", "yoksun bırakılamaz". Üçüncü olarak, bir hak tanındıktan hemen sonra o hakkın hangi şartlarla sınırlanabileceği belirtilir; burada "olmadıkça", "bağlı olarak" gibi bağlayıcılar öne çıkar. Son olarak, ayrıntılar çoğu zaman "kanunla düzenlenir" ifadesiyle alt mevzuata bırakılır. Bu yapı, metne hem kesinlik hem de esneklik kazandırır; ancak sınırlama gerekçelerinin ne kadar geniş yorumlanacağı, hukukçular arasında her zaman tartışma konusu olmuştur.',
      null,
      [
        q('main_idea', 'Değerlendirme bölümünün amacı nedir?', ['Anayasa dilinin tipik yapılarını açıklamak', 'Bu maddelerin yanlış olduğunu kanıtlamak', 'Eğitim sistemini eleştirmek'], 0),
        q('specific_information', 'Örnek 21. maddeye göre haberleşmenin gizliliğine hangi durumda dokunulabilir?', ['Belirtilen sebeplerden birine dayanan, usulüne göre verilmiş hâkim kararı varsa', 'Polis isterse', 'Hiçbir durumda'], 0),
        q('specific_information', 'Örnek 34. maddeye göre ilköğretim devlet okullarında nasıldır?', ['Zorunlu ve parasızdır', 'İsteğe bağlı ve ücretlidir', 'Yalnızca erkekler için zorunludur'], 0),
        q('contextual_vocabulary', '"Yoksun bırakılamaz" ne anlama gelir?', ['Bu haktan mahrum edilemez', 'Bu hak satın alınamaz', 'Bu hak sınırsızdır'], 0),
        q('mc_comprehension', 'Yazara göre "kanunla düzenlenir" ifadesi ne işe yarar?', ['Ayrıntıları alt mevzuata bırakarak metne esneklik kazandırır', 'Hakkı tamamen kaldırır', 'Maddeyi geçersiz kılar'], 0),
        q('true_false', 'Okuma metnindeki maddeler Türkiye Cumhuriyeti Anayasası\'ndan aynen alınmıştır.', ['Doğru', 'Yanlış'], 1),
      ],
      [['hürriyet', 'freedom (formal) // Freiheit // sloboda'], ['esastır', 'is the rule, is fundamental // ist Grundsatz // osnovno je načelo'], ['usulüne göre', 'in due form // ordnungsgemäß // propisno'], ['olmadıkça', 'unless there is // sofern nicht // osim ako nema'], ['yoksun bırakmak', 'to deprive // vorenthalten // lišiti'], ['parasız', 'free of charge // kostenlos // besplatan']]),
    x: [
      K('word_categorization', [['granting a right // Recht gewähren // priznavanje prava', ['Herkes, … hürriyetine sahiptir.', 'Haberleşmenin gizliliği esastır.']], ['prohibition // Verbot // zabrana', ['Kimse … yoksun bırakılamaz.', 'Haberleşme engellenemez.']], ['delegation // Delegation // prenošenje', ['… kanunla düzenlenir.']]]),
      C('long_reading', 'What pattern does the writer describe? // Welches Muster? // Koji obrazac?', ['right → limits → details left to ordinary law // Recht → Grenzen → Details per Gesetz // pravo → ograničenja → detalji zakonom', 'only prohibitions // nur Verbote // samo zabrane', 'only details // nur Details // samo detalji'], 0),
      M('definition_matching', [['madde', 'bir kanunun numaralı bölümü'], ['fıkra', 'bir maddenin numaralı paragrafı'], ['bent', 'bir fıkranın harfli alt bölümü'], ['mevzuat', 'yürürlükteki kanun ve yönetmeliklerin bütünü']]),
      W('summarization', 'Explain the two model articles in plain everyday Turkish for a 15-year-old (60–80 words). // Erkläre in einfacher Sprache. // Objasni jednostavnim jezikom.', 60, 80, 'Birinci madde şunu söylüyor: Herkes mektup, telefon ya da mesajla özgürce iletişim kurabilir ve bu iletişim gizlidir. Bir hâkim, ciddi bir sebep olduğu için usulüne uygun bir karar vermedikçe kimse mesajlarını engelleyemez ya da okuyamaz. İkinci madde ise kimsenin eğitimden mahrum bırakılamayacağını söylüyor. İlkokul herkes için zorunlu ve devlet okullarında ücretsiz. Devlet, parası olmayan başarılı öğrencilere burs gibi yardımlar yapmak zorunda.', ['plain language // einfache Sprache // jednostavan jezik', 'both articles // beide Artikel // oba člana']),
    ],
  },
  3: {
    i: 'Grammar: legal structures – -mAk kaydıyla, -DIğI takdirde, -mAsI hâlinde, aksi takdirde, saklı kalmak üzere, işbu, mezkûr. // Grammatik: juristische Strukturen. // Gramatika: pravne strukture.',
    v: [
      adj('saklı', 'reserved|preserved (rights) // vorbehalten // zadržan|nepovrijeđen (pravo)', { id: 'sakli-hukuk', n: '"… hükümleri saklıdır" = without prejudice to … // unbeschadet // ne dovodeći u pitanje' }),
      v('işbu', 'determiner', 'this (present) (legal) // vorliegend|dieser // ovaj (pravno)', { reg: 'formal' }),
      adj('mezkûr', 'the said|aforementioned // besagt|oben erwähnt // navedeni|spomenuti', { reg: 'formal' }),
    ],
    s: [
      s('Tarafların tazminat talep etme hakkı saklıdır.', 'The parties\' right to claim damages is reserved. // Das Recht auf Schadensersatz bleibt vorbehalten. // Pravo strana da traže naknadu štete ostaje zadržano.', 'saklıdır'),
      s('İşbu sözleşme iki nüsha olarak düzenlenmiştir.', 'This contract has been drawn up in two copies. // Dieser Vertrag wurde zweifach ausgefertigt. // Ovaj ugovor sačinjen je u dva primjerka.', 'İşbu'),
      s('Mezkûr taşınmaz, davacı adına tapuya tescil edilsin.', 'Let the said property be registered in the land registry in the plaintiff\'s name. // Das besagte Grundstück … // Neka se navedena nekretnina upiše u zemljišne knjige na ime tužioca.', 'Mezkûr'),
    ],
    g: gn('tr-g-legal-administrative-language', 'Conditions: -mAk kaydıyla / -mAk şartıyla (provided that): Süresinde başvurmak kaydıyla… ; -DIğI takdirde (in the event that): Ödeme yapılmadığı takdirde sözleşme feshedilir.; -mAsI hâlinde / durumunda (in case of); aksi takdirde (otherwise); -mAk üzere (for the purpose of / on condition that): bir yıl geçerli olmak üzere. Reservation: … hükümleri saklıdır / saklı kalmak üzere (without prejudice to). Text deixis: işbu (this present), mezkûr / söz konusu / anılan (the said). Verb forms: rules with aorist or -DIr (Herkes … sahiptir), prohibitions with -(y)AmAz (Kimse … zorlanamaz), delegation with passive (kanunla düzenlenir). // Bedingungen: -mAk kaydıyla / şartıyla; -DIğI takdirde; -mAsI hâlinde; aksi takdirde; -mAk üzere. Vorbehalt: … hükümleri saklıdır. Textverweise: işbu, mezkûr / söz konusu / anılan. Verbformen: Regeln mit Aorist/-DIr, Verbote mit -(y)AmAz, Delegation mit Passiv. // Uslovi: -mAk kaydıyla / şartıyla; -DIğI takdirde; -mAsI hâlinde; aksi takdirde; -mAk üzere. Rezerva: … hükümleri saklıdır. Upućivanje: işbu, mezkûr / söz konusu / anılan. Glagolski oblici: pravila aoristom/-DIr, zabrane s -(y)AmAz, delegiranje pasivom.', [
      ['Kiracı, kira bedelini her ayın beşine kadar ödemek kaydıyla daireyi kullanmaya devam edebilir.', 'The tenant may continue to use the flat provided that the rent is paid by the fifth of each month. // Vorausgesetzt, die Miete wird bis zum 5. gezahlt. // Zakupac može nastaviti koristiti stan pod uslovom da kiriju plaća do petog u mjesecu.'],
      ['Belgelerin eksik olması hâlinde başvuru işleme alınmaz; aksi takdirde on gün içinde sonuçlandırılır.', 'If documents are missing, the application is not processed; otherwise it is concluded within ten days. // Andernfalls innerhalb von zehn Tagen. // Ako dokumenti nedostaju, zahtjev se ne obrađuje; u suprotnom se rješava u roku od deset dana.'],
    ]),
    x: [
      I('sentence_transformation', 'Make it legal (-DIğI takdirde): Eğer kiracı kirayı ödemezse, sözleşme feshedilir. → Kiracı kirayı … sözleşme feshedilir. // Juristisch. // Pravno.', 'ödemediği takdirde|Kiracı kirayı ödemediği takdirde sözleşme feshedilir.'),
      Z('multiple_blanks', 'Bir yıl süreyle geçerli olmak ___ izin verilmiştir. · Belgeleri eksiksiz getirin; ___ takdirde başvurunuz reddedilir. · ___ sözleşme, imza tarihinde yürürlüğe girer.', ['üzere :: üzere,kaydıyla,hâlinde', 'aksi :: aksi,işbu,mezkûr', 'İşbu :: İşbu,Aksi,Saklı']),
      M('word_matching', [['-mAk kaydıyla', 'provided that // vorausgesetzt // pod uslovom'], ['-DIğI takdirde', 'in the event that // im Falle // u slučaju'], ['aksi takdirde', 'otherwise // andernfalls // u suprotnom'], ['hükümleri saklıdır', 'without prejudice to // unbeschadet // ne dovodeći u pitanje']]),
      C('correct_sentence_selection', 'Which sentence is correct legal Turkish? // Welcher Satz ist korrekt? // Koja rečenica je ispravna?', ['Süresi içinde itiraz edilmediği takdirde karar kesinleşir.', 'Süresi içinde itiraz edilmediği kaydıyla takdirde karar kesinleşir.', 'Süresi içinde itiraz edilmezse takdirde karar kesinleşir.'], 0),
      C('scenario_decision', 'You explain a rental clause to a friend over coffee. Which version? // Erkläre einem Freund. // Objasni prijatelju.', ['"Kirayı her ayın beşine kadar ödersen sorun yok, ödemezsen ev sahibi sözleşmeyi bitirebilir."', '"Kira bedelinin ödenmediği takdirde işbu sözleşme feshedilir."', '"Mezkûr bedel saklıdır."'], 0),
    ],
  },
  4: {
    i: 'Listening: a short (fictional) civil court hearing about a deposit dispute between a tenant and a landlord. // Hören: eine fiktive Gerichtsverhandlung. // Slušanje: izmišljeno ročište.',
    v: [
      n('duruşma', 'hearing (court) // die Verhandlung // ročište|rasprava'),
      n('davacı', 'plaintiff|claimant // der Kläger // tužilac (u parnici)'),
      n('davalı', 'defendant (civil) // der Beklagte // tuženi'),
      n('temyiz', 'appeal (to the court of cassation) // die Revision // revizija|žalba vrhovnom sudu'),
    ],
    s: [
      s('Duruşma, tanıkların dinlenmesi için gelecek aya ertelendi.', 'The hearing was postponed to next month so the witnesses can be heard. // Die Verhandlung wurde vertagt. // Ročište je odgođeno za idući mjesec radi saslušanja svjedoka.', 'Duruşma'),
      s('Davacı, uğradığı zararın tazmin edilmesini talep ediyor.', 'The plaintiff demands compensation for the damage suffered. // Der Kläger verlangt Schadensersatz. // Tužilac traži naknadu pretrpljene štete.', 'Davacı'),
      s('Davalı taraf, iddiaların tamamını reddetti.', 'The defendant rejected all the allegations. // Der Beklagte wies alles zurück. // Tužena strana odbacila je sve navode.', 'Davalı'),
      s('Taraflar, karara karşı temyiz yoluna başvurabilir.', 'The parties may appeal against the decision. // Die Parteien können Revision einlegen. // Strane mogu uložiti reviziju protiv odluke.', 'temyiz'),
    ],
    x: [
      C('extended_listening', 'What is the dispute about? // Worum geht es? // O čemu je spor?', ['whether the landlord must return the deposit // ob die Kaution zurückgezahlt wird // da li stanodavac mora vratiti depozit', 'unpaid rent for a year // ein Jahr Mietschulden // neplaćena kirija za godinu', 'noise from neighbours // Lärm // buka komšija'], 0, { a: '(Kurgusal bir duruşmadır.) Hâkim: Duruşmaya başlandı. Davacı Ayşe Kaya ve vekili hazır. Davalı Murat Demir hazır. Davacı vekili, iddialarınızı kısaca özetler misiniz? Davacı vekili: Sayın Hâkim, müvekkilim iki yıl boyunca davalıya ait dairede kiracı olarak oturmuş, kira bedellerini eksiksiz ödemiştir. Daireyi teslim ederken alınan fotoğraflar da dosyaya sunulmuştur. Buna rağmen davalı, iki aylık kira tutarındaki depozitoyu iade etmemektedir. Depozitonun yasal faiziyle birlikte iadesini talep ediyoruz. Hâkim: Davalı, ne diyorsunuz? Davalı: Sayın Hâkim, dairenin mutfak dolapları hasarlıydı, onarım için masraf yaptım. Hâkim: Bu masrafı gösteren bir belgeniz var mı? Davalı: Faturası evde, getirebilirim. Hâkim: Davalıya, onarım masraflarını gösteren belgeleri sunması için iki hafta süre verilmesine; gerekirse bilirkişi incelemesi yaptırılmasına; duruşmanın ertelenmesine karar verildi.' }),
      C('specific_information', 'What does the judge decide? // Was entscheidet die Richterin? // Šta sudija odlučuje?', ['two weeks for the defendant to submit receipts; hearing postponed // zwei Wochen für Belege; Vertagung // dvije sedmice za račune; ročište odgođeno', 'the plaintiff loses // Klägerin verliert // tužiteljica gubi', 'the defendant pays immediately // sofortige Zahlung // tuženi odmah plaća'], 0, { a: 'Davalıya, onarım masraflarını gösteren belgeleri sunması için iki hafta süre verilmesine; gerekirse bilirkişi incelemesi yaptırılmasına; duruşmanın ertelenmesine karar verildi.' }),
      C('speaker_intention', 'Why does the plaintiff\'s lawyer mention the photos? // Warum die Fotos? // Zašto fotografije?', ['to prove the flat was returned in good condition // Beweis für guten Zustand // kao dokaz da je stan vraćen u dobrom stanju', 'to show the view // Aussicht zeigen // pokazati pogled', 'to sell the flat // Wohnung verkaufen // prodati stan'], 0, { a: 'Daireyi teslim ederken alınan fotoğraflar da dosyaya sunulmuştur.' }),
      M('word_matching', [['davacı', 'Ayşe Kaya'], ['davalı', 'Murat Demir'], ['vekil', 'avukat (taraf adına)'], ['bilirkişi', 'uzman (mahkeme adına)']], { a: 'Davacı Ayşe Kaya ve vekili hazır. Davalı Murat Demir hazır. Gerekirse bilirkişi incelemesi yaptırılacak.' }),
      I('listen_type', 'Write the demand. // Schreib die Forderung. // Napiši zahtjev.', 'Depozitonun yasal faiziyle birlikte iadesini talep ediyoruz.|Depozitonun yasal faiziyle birlikte iadesini talep ediyoruz', { a: 'Depozitonun yasal faiziyle birlikte iadesini talep ediyoruz.' }),
    ],
  },
  5: {
    i: 'Writing: a petition (dilekçe) to a public office – correct layout, formulas and attachments. // Schreiben: eine Petition (dilekçe). // Pisanje: molba (dilekçe).',
    v: [
      n('ek', 'attachment|enclosure (in a letter) // die Anlage // prilog', { id: 'ek-belge' }),
      n('tebligat', 'official notification|service (of documents) // die Zustellung // službena dostava|obavještenje'),
      ph('onaylı suret', 'certified copy // die beglaubigte Abschrift // ovjerena kopija'),
    ],
    s: [
      s('Dilekçenin ekinde kimlik fotokopisi bulunmalı.', 'A copy of the ID card should be attached to the petition. // Als Anlage eine Ausweiskopie. // Uz molbu treba priložiti kopiju lične karte.', 'ekinde'),
      s('Tebligat adresinizi değiştirdiyseniz kuruma bildirmeyi unutmayın.', 'If you\'ve changed your address for service, don\'t forget to inform the institution. // Zustelladresse melden. // Ako ste promijenili adresu za dostavu, ne zaboravite obavijestiti ustanovu.', 'Tebligat'),
      s('Diplomanızın onaylı suretini getirmeniz gerekiyor.', 'You need to bring a certified copy of your diploma. // Eine beglaubigte Kopie des Diploms. // Trebate donijeti ovjerenu kopiju diplome.', 'onaylı suretini'),
    ],
    x: [
      O('sentence_ordering', 'Order the parts of a petition. // Ordne die Teile. // Poredaj dijelove molbe.', 'KADIKÖY BELEDİYE BAŞKANLIĞINA || Mahallemizdeki çocuk parkının oyun aletleri uzun süredir kırık durumdadır. || Bu durum çocukların güvenliğini tehdit etmektedir. || Gereğinin yapılmasını saygılarımla arz ederim. || Ad Soyad, İmza, Adres || Ek: Fotoğraflar (3 adet)'),
      C('correct_sentence_selection', 'Which opening line is correct for a petition to a district directorate of education? // Welche Anrede? // Koje obraćanje?', ['İLÇE MİLLÎ EĞİTİM MÜDÜRLÜĞÜNE', 'Sevgili Müdürlük,', 'Merhaba Millî Eğitim,'], 0),
      I('sentence_transformation', 'Make it formal: Lütfen bu sorunu çözün. → Gereğinin … // Formell. // Formalno.', 'yapılmasını saygılarımla arz ederim|yapılmasını arz ederim|Gereğinin yapılmasını saygılarımla arz ederim.'),
      W('formal_email', 'Write a petition (dilekçe, 120–150 words) to a (fictional) university\'s Student Affairs Office: your exam result was recorded incorrectly; ask for a correction. Include addressee, facts, request, closing formula, date, name/signature placeholders and attachments. // Schreibe eine Petition (120–150 Wörter). // Napiši molbu (120–150 riječi).', 120, 150, 'KURGUSAL ÜNİVERSİTESİ\nÖĞRENCİ İŞLERİ DAİRE BAŞKANLIĞINA\n\nFakülteniz İktisat Bölümü 2. sınıf öğrencisiyim (Öğrenci No: 20231234). 2024-2025 öğretim yılı güz döneminde aldığım "Makro İktisat I" dersinin final sınavından 78 puan aldığım, dersin öğretim üyesi tarafından tarafıma e-posta ile bildirilmiştir. Ancak öğrenci bilgi sisteminde notum 58 olarak görünmekte olup bu durumun bir veri girişi hatasından kaynaklandığını düşünmekteyim.\n\nSöz konusu notun incelenerek sistemdeki kaydın düzeltilmesi hususunda gereğinin yapılmasını saygılarımla arz ederim.\n\n15.01.2025\n\nAd Soyad\nİmza\n\nAdres: …\nTelefon: …\n\nEkler:\n1) Öğretim üyesinin e-posta çıktısı\n2) Öğrenci bilgi sistemi ekran görüntüsü', ['layout // Aufbau // izgled', 'facts + request // Fakten + Antrag // činjenice + zahtjev', 'closing formula // Schlussformel // završna formula', 'attachments // Anlagen // prilozi'], { rubric: ['formality', 'structure', 'task', 'spelling'] }),
    ],
  },
  6: {
    i: 'Dialogue: a tenant consults a lawyer about terminating a contract and a warning letter. (Fictional; language practice, not legal advice.) // Dialog: Beratung bei einer Anwältin. // Dijalog: savjet kod advokatice.',
    v: [
      n('fesih', 'termination|cancellation (of a contract) // die Kündigung|Aufhebung // raskid (ugovora)'),
      n('ihtar', 'formal warning|notice // die Abmahnung|Mahnung // upozorenje|opomena'),
      ph('hak düşürücü süre', 'preclusive time limit|deadline after which a right lapses // die Ausschlussfrist // prekluzivni rok'),
    ],
    s: [
      s('Sözleşmenin feshi için karşı tarafa yazılı bildirimde bulunmak gerekir.', 'To terminate the contract, written notice must be given to the other party. // Für die Kündigung braucht es eine schriftliche Mitteilung. // Za raskid ugovora potrebno je pismeno obavijestiti drugu stranu.', 'feshi'),
      s('Ev sahibi, noter aracılığıyla bir ihtar gönderdi.', 'The landlord sent a formal warning through a notary. // Der Vermieter schickte eine Mahnung per Notar. // Stanodavac je preko notara poslao opomenu.', 'ihtar'),
      s('Hak düşürücü süre geçtikten sonra dava açmak mümkün değil.', 'Once the preclusive time limit has passed, it is not possible to file a lawsuit. // Nach Ablauf der Ausschlussfrist … // Nakon isteka prekluzivnog roka nije moguće podnijeti tužbu.', 'Hak düşürücü süre'),
    ],
    d: dl('Avukatla görüşme // Beim Anwalt // Kod advokata', 'Fictional: Kerem has received a warning letter from his landlord and visits lawyer Av. Selin Aydın. // Fiktiv: Kerem bei der Anwältin. // Izmišljeno: Kerem kod advokatice.', [
      ['Kerem', 'Selin Hanım, ev sahibim noterden bir ihtar gönderdi. Kirayı iki kez geç ödediğim için sözleşmeyi feshedeceğini yazıyor. Gerçekten yapabilir mi?', 'Ms Selin, my landlord sent a formal warning via a notary. He writes that he will terminate the contract because I paid the rent late twice. Can he really do that? // Kann er das wirklich? // Gospođo Selin, stanodavac mi je preko notara poslao opomenu. Piše da će raskinuti ugovor jer sam dva puta kasnio s kirijom. Može li to zaista?'],
      ['Av. Selin Aydın', 'Önce sözleşmenize ve ihtarın içeriğine bakmam lazım. Genel olarak söyleyebileceğim şu: Bu tür durumlarda kanunda belirli şartlar ve süreler var. Bu süreleri kaçırmamak çok önemli, çünkü bazıları hak düşürücü süre niteliğinde.', 'First I need to look at your contract and the content of the warning. In general I can say this: in such cases the law sets certain conditions and time limits. It\'s very important not to miss them, because some of them are preclusive. // Fristen nicht verpassen! // Prvo moram pogledati vaš ugovor i sadržaj opomene. Uopšteno mogu reći: zakon za takve slučajeve propisuje određene uslove i rokove. Vrlo je važno ne propustiti ih, jer su neki prekluzivni.'],
      ['Kerem', 'Yani hemen bir şey yapmam mı gerekiyor?', 'So do I need to do something right away? // Muss ich sofort handeln? // Znači, trebam odmah nešto uraditi?'],
      ['Av. Selin Aydın', 'Panik yapmayın ama beklemeyin de. İhtarnamenin size tebliğ edildiği tarihi not edin. Gecikmeli ödemeleri ve sonrasında yaptığınız ödemeleri gösteren dekontları toplayın. Bunlar sizin lehinize delil olabilir.', 'Don\'t panic, but don\'t wait either. Note the date the warning was served on you. Collect the receipts showing the late payments and the payments you made afterwards. They may be evidence in your favour. // Datum notieren, Belege sammeln. // Ne paničite, ali ni ne čekajte. Zabilježite datum kad vam je opomena uručena. Skupite potvrde o uplatama.'],
      ['Kerem', 'Peki, ben de sözleşmeyi kendim feshetmek istersem? Zaten taşınmayı düşünüyordum.', 'And if I want to terminate the contract myself? I was thinking of moving anyway. // Und wenn ich selbst kündige? // A ako ja sam želim raskinuti ugovor? Ionako sam razmišljao o selidbi.'],
      ['Av. Selin Aydın', 'O da bir seçenek. Sözleşmenizde fesih bildirimi için bir süre öngörülmüş olabilir. Önce belgeleri inceleyelim, sonra iki yolun avantaj ve risklerini birlikte değerlendiririz. Kararı her durumda siz vereceksiniz.', 'That\'s also an option. Your contract may set a notice period for termination. Let\'s examine the documents first, then we\'ll weigh up the advantages and risks of both routes together. In any case, you will make the decision. // Sie entscheiden. // To je također opcija. U ugovoru je možda predviđen otkazni rok. Prvo pregledajmo dokumente, pa ćemo zajedno procijeniti prednosti i rizike oba puta. Odluku ćete u svakom slučaju donijeti vi.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does the lawyer stress the deadlines? // Warum die Fristen? // Zašto rokovi?', ['some are preclusive – a right can be lost if they are missed // Ausschlussfristen // neki su prekluzivni', 'because she is in a hurry // sie hat es eilig // žuri', 'because the landlord is her friend // Freund // stanodavac joj je prijatelj'], 0),
      C('dialogue_comprehension', 'What does she ask Kerem to collect? // Was soll Kerem sammeln? // Šta Kerem treba skupiti?', ['payment receipts and the date the warning was served // Zahlungsbelege und Zustelldatum // potvrde o uplatama i datum dostave', 'photos of the flat // Fotos // fotografije stana', 'neighbours\' signatures // Unterschriften // potpise komšija'], 0),
      C('speaker_intention', '"Kararı her durumda siz vereceksiniz." The lawyer… // Die Anwältin … // Advokatica…', ['respects the client\'s autonomy // respektiert die Autonomie // poštuje klijentovu autonomiju', 'refuses to help // verweigert Hilfe // odbija pomoći', 'is angry // ist wütend // ljuta je'], 0),
      M('word_matching', [['fesih', 'termination // Kündigung // raskid'], ['ihtar', 'formal warning // Mahnung // opomena'], ['tebliğ edilmek', 'to be served // zugestellt werden // biti uručen'], ['dekont', 'bank receipt // Bankbeleg // potvrda o uplati']]),
      R('roleplay', 'You are a tenant. Call your landlord\'s office to ask politely but firmly about your deposit, which has not been returned after six weeks. Use formal language. // Frage formell nach der Kaution. // Formalno pitaj za depozit.', [
        ['Sekreter', 'Demir Emlak, buyurun.', 'Demir Real Estate, how can I help? // Demir Immobilien, bitte? // Demir nekretnine, izvolite.'],
        ['Sen', '…', true],
        ['Sekreter', 'Murat Bey şu an toplantıda. Size dönüş yapılmasını mı istersiniz?', 'Mr Murat is in a meeting right now. Would you like him to call you back? // Soll er zurückrufen? // Gospodin Murat je trenutno na sastanku. Želite li da vas nazove?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: formulaic phrases in official letters – addressing offices, "İlgi", arz vs. rica, attachments, passive-impersonal style. // Grammatik: Formeln in Amtsbriefen. // Gramatika: formule u službenim dopisima.',
    v: [
      n('genelge', 'circular (official) // das Rundschreiben // okružnica|cirkular'),
      ph('tebliğ etmek', 'to notify officially|to serve // amtlich mitteilen|zustellen // službeno obavijestiti|uručiti'),
      n('ilgi', 'reference (in official letters) // der Bezug // veza (u dopisu)', { id: 'ilgi-resmi', n: 'Also "interest" in everyday language. // Alltags: Interesse. // U svakodnevnom jeziku: interes.' }),
    ],
    s: [
      s('Bakanlık, okullara yeni bir genelge gönderdi.', 'The ministry sent a new circular to schools. // Das Ministerium schickte ein Rundschreiben. // Ministarstvo je školama poslalo novu okružnicu.', 'genelge'),
      s('Karar, taraflara posta yoluyla tebliğ edildi.', 'The decision was served on the parties by post. // Die Entscheidung wurde zugestellt. // Odluka je strankama uručena poštom.', 'tebliğ edildi'),
      s('İlgi yazınızda belirtilen hususlar incelenmiştir.', 'The matters stated in your letter referenced above have been examined. // Die im Bezugsschreiben genannten Punkte wurden geprüft. // Pitanja navedena u vašem dopisu iz veze su razmotrena.', 'İlgi'),
    ],
    g: gn('tr-g-legal-administrative-language', 'Official letter formulas. Addressee in dative caps: … MÜDÜRLÜĞÜNE / … VALİLİĞİNE / … BAŞKANLIĞINA. Subject line: Konu: … Reference: İlgi: (a) 12.03.20.. tarihli ve 345 sayılı yazınız. Body in impersonal passive and -mIştIr / -mAktAdIr: … incelenmiştir; … değerlendirilmektedir. Closings: to a higher authority "Gereğini / Bilgilerinize arz ederim"; to an equal or lower one "Gereğini / Bilgilerinize rica ederim"; citizen petition "… gereğinin yapılmasını saygılarımla arz ederim." Attachments: Ek: 1) … 2) … Common phrases: "hususunda" (regarding), "tarafınıza" (to you), "tarafımca" (by me), "ekte sunulmuştur" (is attached), "bilgi edinilmiştir" (it has been learned). // Amtsbrief-Formeln. Adressat im Dativ, Großbuchstaben: … MÜDÜRLÜĞÜNE. Konu: … İlgi: (a) … tarihli ve … sayılı yazınız. Text unpersönlich passiv: … incelenmiştir. Schluss: an Höhere „arz ederim“, an Gleich-/Niedrigere „rica ederim“; Bürgerpetition „… gereğinin yapılmasını saygılarımla arz ederim“. Ek: 1) … Wendungen: hususunda, tarafınıza, tarafımca, ekte sunulmuştur. // Formule službenih dopisa. Adresat u dativu, velikim slovima: … MÜDÜRLÜĞÜNE. Konu: … İlgi: (a) … tarihli ve … sayılı yazınız. Tekst bezličan, pasiv: … incelenmiştir. Završetak: višem organu „arz ederim“, jednakom/nižem „rica ederim“; molba građanina „… gereğinin yapılmasını saygılarımla arz ederim“. Ek: 1) … Izrazi: hususunda, tarafınıza, tarafımca, ekte sunulmuştur.', [
      ['Talebiniz hakkında yapılan inceleme sonucu ekte sunulmuştur. Bilgilerinizi rica ederim.', 'The result of the review of your request is attached. For your information. // Das Ergebnis liegt bei. Zur Kenntnisnahme. // Rezultat razmatranja vašeg zahtjeva nalazi se u prilogu. Na znanje.'],
      ['Konu ile ilgili gereğinin yapılmasını arz ederim.', 'I submit the matter for the necessary action. // Mit der Bitte um Erledigung. // Molim da se u vezi s tim poduzme potrebno.'],
    ]),
    x: [
      C('appropriate_response', 'A school principal writes to the provincial directorate (higher). Closing? // Schulleiter an Provinzdirektion. // Direktor škole pokrajinskoj direkciji.', ['Bilgilerinize arz ederim.', 'Bilgilerinize rica ederim.', 'Kolay gelsin.'], 0),
      C('appropriate_response', 'The directorate replies to the school (lower). Closing? // Direktion an Schule. // Direkcija školi.', ['Gereğini rica ederim.', 'Gereğini arz ederim.', 'Saygılarımla arz ederim, efendim.'], 0),
      I('sentence_transformation', 'Make it impersonal and formal: Sizin talebinizi inceledik. → Talebiniz … // Unpersönlich. // Bezlično.', 'incelenmiştir|Talebiniz incelenmiştir.'),
      Z('fill_blank', 'Konu ___ gereğinin yapılmasını arz ederim. · Belgeler ___ sunulmuştur.', ['hakkında :: hakkında,tarafımca,ilgi', 'ekte :: ekte,ilgide,konuda']),
      O('sentence_ordering', 'Order the parts of an official letter. // Ordne die Teile. // Poredaj dijelove dopisa.', 'Sayı: 2025/145 || Konu: Kütüphane çalışma saatleri || İLÇE MİLLÎ EĞİTİM MÜDÜRLÜĞÜNE || İlgi: 10.01.2025 tarihli yazınız. || İlgi yazınız gereğince okul kütüphanesinin çalışma saatleri ekte sunulmuştur. || Bilgilerinize arz ederim.'),
    ],
  },
  8: {
    i: 'Culture: e-Devlet and Turkish bureaucracy – what you can do online, what still needs a "wet signature", and the vocabulary of the counter. // Kultur: e-Devlet und Bürokratie. // Kultura: e-Devlet i birokratija.',
    v: [
      ph('adli sicil kaydı', 'criminal record (certificate) // das Führungszeugnis // uvjerenje o nekažnjavanju'),
      ph('hizmet dökümü', 'record of insured employment (SGK) // die Versicherungszeitenübersicht // pregled radnog staža'),
      n('e-imza', 'electronic signature // die elektronische Signatur // elektronski potpis'),
      n('bürokrasi', 'bureaucracy // die Bürokratie // birokratija'),
      n('kırtasiyecilik', 'red tape|paperwork-mania // der Amtsschimmel // birokratsko cjepidlačenje|papirologija'),
    ],
    s: [
      s('İş başvurusu için adli sicil kaydı istendi.', 'A criminal record certificate was requested for the job application. // Ein Führungszeugnis wurde verlangt. // Za prijavu na posao zatraženo je uvjerenje o nekažnjavanju.', 'adli sicil kaydı'),
      s('Emeklilik için hizmet dökümünüzü kontrol etmenizi öneririm.', 'I recommend checking your employment record for your pension. // Prüfen Sie Ihre Versicherungszeiten. // Preporučujem da provjerite pregled radnog staža zbog penzije.', 'hizmet dökümünüzü'),
      s('Sözleşmeyi e-imza ile onayladım.', 'I approved the contract with an electronic signature. // Mit e-Signatur bestätigt. // Ugovor sam potvrdio elektronskim potpisom.', 'e-imza'),
      s('Dijitalleşme bürokrasiyi azaltabilir ama tamamen ortadan kaldırmaz.', 'Digitalisation can reduce bureaucracy but does not eliminate it completely. // Digitalisierung verringert Bürokratie. // Digitalizacija može smanjiti birokratiju, ali je ne uklanja potpuno.', 'bürokrasiyi'),
      s('Bir belge için beş ayrı imza istenmesi tam bir kırtasiyecilik.', 'Requiring five separate signatures for one document is sheer red tape. // Reiner Amtsschimmel. // Traženje pet potpisa za jedan dokument čista je papirologija.', 'kırtasiyecilik'),
    ],
    c: 'In Türkiye a large share of everyday administration now runs through e-Devlet Kapısı (the "e-Government Gateway", turkiye.gov.tr), which brings together services from many public institutions. Citizens and foreign residents with a Turkish identification number can log in with an e-Devlet password (traditionally obtained in person at a PTT post office), a mobile signature, an e-signature or, for many banks, via internet banking. Typical services include printing a criminal record certificate (adli sicil kaydı), a residence certificate (yerleşim yeri belgesi), checking one\'s social security record (SGK hizmet dökümü), seeing land-registry information, and tracking court files or applications; many documents carry a barcode so that institutions can verify them online. Even so, certain procedures still require appearing in person, a "wet signature" (ıslak imza) or certified copies, and the counter culture (gişe, sıra numarası, "Bu evrak eksik, yarın gelin") has not disappeared. The Turkish word kırtasiyecilik – literally "stationery-ism" – mocks excessive paperwork. A practical C1 skill is reading the formal Turkish on these pages: "Belgenin doğruluğunu barkod numarası ile sorgulayabilirsiniz", "İşleminiz başarıyla tamamlanmıştır", "Bu hizmeti kullanabilmek için kimlik doğrulaması gerekmektedir". Bosnian readers may compare the gradual digitalisation of services in Bosnia and Herzegovina, where many procedures still require visits to the općina (municipality) office. // In der Türkei läuft viel Verwaltung über das e-Devlet-Portal (turkiye.gov.tr), das Dienste vieler Behörden bündelt. Mit türkischer Identifikationsnummer meldet man sich mit e-Devlet-Passwort (traditionell persönlich bei der PTT), Mobilsignatur, e-Signatur oder über viele Banken an. Typisch: Führungszeugnis, Wohnsitzbescheinigung, SGK-Versicherungszeiten, Grundbuchinformationen, Gerichtsakten; viele Dokumente haben einen Barcode zur Online-Prüfung. Manche Vorgänge verlangen weiterhin persönliches Erscheinen, „nasse Unterschrift“ (ıslak imza) oder beglaubigte Kopien. „kırtasiyecilik“ verspottet Papierkram. C1-Fähigkeit: das formelle Türkisch dieser Seiten lesen („İşleminiz başarıyla tamamlanmıştır“). Bosnische Leser können die schrittweise Digitalisierung in Bosnien und Herzegowina vergleichen. // U Turskoj se velik dio svakodnevne administracije odvija preko portala e-Devlet (turkiye.gov.tr), koji objedinjuje usluge mnogih institucija. S turskim identifikacionim brojem prijavljuje se e-Devlet šifrom (tradicionalno lično u pošti PTT), mobilnim potpisom, e-potpisom ili preko mnogih banaka. Tipične usluge: uvjerenje o nekažnjavanju, uvjerenje o prebivalištu, SGK pregled staža, podaci iz zemljišnih knjiga, praćenje sudskih predmeta; mnogi dokumenti imaju barkod za online provjeru. Neki postupci i dalje traže lični dolazak, „mokri potpis“ (ıslak imza) ili ovjerene kopije. Riječ „kırtasiyecilik“ ismijava papirologiju. C1 vještina: čitati formalni turski na tim stranicama („İşleminiz başarıyla tamamlanmıştır“). Bosanski čitaoci mogu uporediti postepenu digitalizaciju u BiH, gdje se mnoge stvari i dalje rješavaju u općini.',
    x: [
      C('mc_comprehension', 'How can institutions check an e-Devlet document? // Wie prüft man ein e-Devlet-Dokument? // Kako se provjerava e-Devlet dokument?', ['with its barcode number online // über die Barcodenummer // preko barkoda online', 'by phoning the president // Anruf beim Präsidenten // pozivom predsjedniku', 'they cannot // gar nicht // ne mogu'], 0),
      C('specific_information', 'Where was the e-Devlet password traditionally obtained? // Wo bekam man das Passwort? // Gdje se dobijala šifra?', ['at a PTT post office, in person // persönlich bei der PTT // lično u pošti PTT', 'by e-mail // per E-Mail // e-mailom', 'at a bank only // nur bei der Bank // samo u banci'], 0),
      C('true_false', 'According to the text, wet signatures are no longer used anywhere. // Nasse Unterschriften gibt es nicht mehr. // Mokri potpisi se više nigdje ne koriste.', TF, 1),
      M('word_matching', [['İşleminiz başarıyla tamamlanmıştır.', 'Your transaction was completed successfully. // Vorgang erfolgreich. // Transakcija je uspješno završena.'], ['Kimlik doğrulaması gerekmektedir.', 'Identity verification is required. // Identitätsprüfung nötig. // Potrebna je provjera identiteta.'], ['Bu evrak eksik.', 'This document is missing / incomplete. // Unterlage fehlt. // Ovaj dokument nedostaje.']]),
      W('open_question', 'Describe (80–100 words) a bureaucratic experience you had – online or at a counter. What worked, what didn\'t? Use at least three formal expressions from this chapter. // Beschreibe eine Behördenerfahrung. // Opiši iskustvo s birokratijom.', 80, 100, 'Geçen yıl ikamet iznimi uzatmam gerekti. Başvurunun ilk adımını internet üzerinden yaptım; sistem oldukça açıktı ve randevumu birkaç dakikada aldım. Ancak randevu günü gişedeki memur, sağlık sigortası belgemin onaylı suretinin eksik olduğunu söyledi. Oysa internet sayfasında bu belgenin aslının yeterli olduğu yazıyordu. Ertesi gün belgeyi tamamlayıp yeniden gittim ve işlemim kısa sürede tamamlandı. Bu deneyimden şunu öğrendim: Dijital hizmetler büyük kolaylık sağlıyor, ama kırtasiyecilik tamamen ortadan kalkmış değil.', ['personal experience // eigene Erfahrung // lično iskustvo', 'formal expressions // formelle Ausdrücke // formalni izrazi']),
    ],
  },
  9: {
    i: 'Speaking: explaining a regulation in plain language – turning legal Turkish into clear everyday Turkish for a neighbour. // Sprechen: eine Vorschrift einfach erklären. // Govor: objasniti propis jednostavnim jezikom.',
    v: [
      n('hukukçu', 'lawyer|jurist // der Jurist // pravnik'),
      adj('yetkisiz', 'unauthorised // unbefugt // neovlašten'),
      ph('Resmî Gazete', 'Official Gazette // das Amtsblatt // Službeni list'),
    ],
    s: [
      s('Bu metni bir hukukçuya okutmadan imzalama.', 'Don\'t sign this text without having a lawyer read it. // Lass es von einem Juristen lesen. // Ne potpisuj ovaj tekst a da ga ne pročita pravnik.', 'hukukçuya'),
      s('Yetkisiz kişilerin bu alana girmesi yasaktır.', 'Unauthorised persons are not allowed to enter this area. // Unbefugten ist der Zutritt verboten. // Neovlaštenim osobama zabranjen je ulaz u ovaj prostor.', 'Yetkisiz'),
      s('Kanunlar, Resmî Gazete\'de yayımlanarak yürürlüğe girer.', 'Laws enter into force by being published in the Official Gazette. // Gesetze treten mit Veröffentlichung im Amtsblatt in Kraft. // Zakoni stupaju na snagu objavljivanjem u Službenom listu.', 'Resmî Gazete'),
    ],
    x: [
      P('presentation', { q: 'Explain this (fictional) building regulation to an elderly neighbour in plain Turkish (about 60 seconds): "Apartman ortak alanlarına, yangın merdivenlerine ve kaçış yollarına eşya konulması yasaktır. Aksi takdirde yönetim, yazılı uyarıyı müteakip yedi gün içinde kaldırılmayan eşyaları sahibine bildirimde bulunarak kaldırmaya yetkilidir." // Erkläre die Regel einfach. // Objasni pravilo jednostavno.', m: 'Ayşe Teyze, bu kural aslında çok basit bir şey söylüyor: Apartmanın ortak yerlerine, özellikle yangın merdivenine ve çıkış yollarına hiçbir eşya koymamamız gerekiyor. Çünkü yangın gibi bir acil durumda herkesin hızlıca çıkabilmesi lazım. Eğer biri oraya bir şey koyarsa, yönetim önce ona yazılı olarak haber veriyor. Yedi gün içinde eşyayı kaldırmazsa, yönetim sahibine haber vererek o eşyayı kendisi kaldırabiliyor. Yani kapının önündeki o eski dolabı birlikte başka bir yere taşıyalım, olur mu?', e: ['ortak', 'yangın', 'yazılı', 'yedi gün', 'kaldırabiliyor'] }),
      C('correct_sentence_selection', 'Best plain-language version of "Başvurular, ilanın yayımını müteakip on beş gün içinde yapılır."? // Beste einfache Version? // Najbolja jednostavna verzija?', ['İlan yayımlandıktan sonra on beş gün içinde başvurmanız gerekiyor.', 'Başvurular ilanın yayımını müteakip yapılır.', 'İlan on beş gün sonra yayımlanır.'], 0),
      P('read_aloud', { t: 'Aksi takdirde yönetim, yazılı uyarıyı müteakip yedi gün içinde kaldırılmayan eşyaları kaldırmaya yetkilidir.' }),
      R('guided_conversation', 'A friend received a letter saying "Hakkınızda idari para cezası uygulanmıştır. Tebliğ tarihinden itibaren on beş gün içinde itiraz edebilirsiniz." Explain it plainly and suggest next steps (without giving legal advice). // Erkläre den Brief. // Objasni pismo.', [
        ['Arkadaş', 'Bu mektubu anlamadım. Ne diyor? Korkmalı mıyım?', 'I don\'t understand this letter. What does it say? Should I be scared? // Muss ich Angst haben? // Ne razumijem ovo pismo. Šta kaže? Trebam li se bojati?'],
        ['Sen', '…', true],
        ['Arkadaş', 'İtiraz etmek istersem ne yapmalıyım?', 'What should I do if I want to object? // Was tun, wenn ich widersprechen will? // Šta da radim ako želim uložiti prigovor?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: legal vocabulary, constitutional language, conditions, official letters, e-Devlet. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Kanunu bilmemek mazeret sayılmaz.', 'Ignorance of the law is no excuse. // Unkenntnis schützt nicht vor Strafe. // Nepoznavanje zakona nije opravdanje.', 'mazeret sayılmaz'),
    ],
    x: [
      Z('multiple_blanks', 'Ödeme yapılmadığı ___ sözleşme feshedilir. · ___ sözleşme iki nüsha olarak düzenlenmiştir. · Kimse eğitim hakkından yoksun ___.', ['takdirde :: takdirde,kaydıyla,üzere', 'İşbu :: İşbu,Mezkûr,Aksi', 'bırakılamaz :: bırakılamaz,bırakılmaz mı,bırakılsın']),
      M('word_matching', [['davacı', 'plaintiff // Kläger // tužilac'], ['davalı', 'defendant // Beklagter // tuženi'], ['genelge', 'circular // Rundschreiben // okružnica'], ['fesih', 'termination // Kündigung // raskid'], ['tebligat', 'service of documents // Zustellung // dostava']]),
      C('reverse_translation', 'Applications are made within ten days following the announcement. // Anträge innerhalb von zehn Tagen nach der Bekanntmachung. // Prijave se podnose u roku od deset dana nakon objave.', ['Başvurular, ilanı müteakip on gün içinde yapılır.', 'Başvurular, ilandan önce on gün yapılır.', 'Başvurular on gün sonra ilan edilir.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Kanunu bilmemek mazeret sayılmaz.|Kanunu bilmemek mazeret sayılmaz', { a: 'Kanunu bilmemek mazeret sayılmaz.' }),
      C('listen_select', 'What is the caller told? // Was wird dem Anrufer gesagt? // Šta je rečeno pozivaocu?', ['a document is missing and must be brought in person // Unterlage fehlt, persönlich bringen // nedostaje dokument koji treba lično donijeti', 'the application is approved // genehmigt // zahtjev je odobren', 'the office is closed forever // für immer geschlossen // ured je zauvijek zatvoren'], 0, { a: 'Başvurunuz incelenmiş, ancak diplomanızın onaylı suretinin eksik olduğu tespit edilmiştir. Belgenin şahsen getirilmesi gerekmektedir.' }),
      W('formal_email', 'Write a formal letter (130–160 words) from a (fictional) residents\' association to the municipality, referencing an earlier letter (İlgi), reporting that the street lighting has been broken for a month and requesting repair. Use at least two legal/administrative structures from this chapter. // Formeller Brief an die Gemeinde. // Formalno pismo općini.', 130, 160, 'Konu: Sokak aydınlatması arızası\n\nKURGUSAL BELEDİYE BAŞKANLIĞINA\n\nİlgi: 05.02.2025 tarihli dilekçemiz.\n\nİlgi dilekçemizle, Çınar Sokak\'taki sokak lambalarının arızalı olduğu tarafınıza bildirilmişti. Ancak aradan bir ay geçmesine rağmen herhangi bir onarım yapılmamıştır. Sokağımızda yaşlılar ve küçük çocuklar bulunmakta olup akşam saatlerinde yeterli aydınlatma olmaması ciddi bir güvenlik riski oluşturmaktadır. Nitekim geçen hafta bir sakinimiz karanlıkta düşerek yaralanmıştır.\n\nArızanın en kısa sürede giderilmesini, aksi takdirde konuyu ilgili diğer mercilere de iletmek zorunda kalacağımızı bilgilerinize sunarız. Söz konusu sokağa ilişkin fotoğraflar ekte sunulmuştur.\n\nGereğinin yapılmasını saygılarımızla arz ederiz.\n\nÇınar Sokak Sakinleri Derneği adına\nAd Soyad – İmza\n\nEk: Fotoğraflar (4 adet)', ['İlgi reference // Bezug // veza', 'two legal structures // zwei Strukturen // dvije strukture', 'correct closing // richtiger Schluss // ispravan završetak'], { rubric: ['formality', 'structure', 'task', 'grammar'] }),
    ],
  },
};
module.exports = fin(ch);
