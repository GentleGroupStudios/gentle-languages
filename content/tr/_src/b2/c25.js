const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { rev } = require('./_x');

// B2 c25 — İş Dünyası ve Girişimcilik (indirect-questions). Start-up, pitch, survey and products are fictional.
const ch = {
  1: {
    i: 'Business vocabulary: start-up, investor, capital, turnover, risk, bankruptcy, partner, cost, marketing, brand. // Wirtschaftswortschatz. // Poslovni vokabular.',
    r: 'girisimci yatirim gelir gider rekabet',
    v: [
      n('girişim', 'start-up|venture|initiative // das Start-up|Unternehmen|die Initiative // startup|poduhvat|inicijativa'),
      n('yatırımcı', 'investor // der Investor // investitor'),
      n('sermaye', 'capital // das Kapital // kapital'),
      n('ciro', 'turnover|revenue // der Umsatz // promet'),
      n('risk', 'risk // das Risiko // rizik'),
      n('iflas', 'bankruptcy // die Insolvenz|der Bankrott // bankrot|stečaj'),
      n('ortak', 'partner|shareholder; common // der Partner|Teilhaber; gemeinsam // partner|ortak; zajednički'),
      n('maliyet', 'cost // die Kosten // trošak'),
      n('pazarlama', 'marketing // das Marketing // marketing'),
      n('marka', 'brand // die Marke // brend|marka'),
    ],
    s: [
      s('Üç arkadaş birlikte küçük bir girişim kurdu.', 'Three friends set up a small start-up together. // Drei Freunde gründeten ein Start-up. // Tri prijatelja zajedno su osnovala mali startup.', 'girişim'),
      s('Yatırımcılar önce iş modelini görmek istiyor.', 'Investors want to see the business model first. // Investoren wollen zuerst das Geschäftsmodell sehen. // Investitori prvo žele vidjeti poslovni model.', 'Yatırımcılar'),
      s('Başlangıç için yeterli sermayemiz yoktu.', 'We didn\'t have enough capital to start. // Uns fehlte das Startkapital. // Nismo imali dovoljno kapitala za početak.', 'sermayemiz'),
      s('Şirketin cirosu geçen yıl iki katına çıktı.', 'The company\'s turnover doubled last year. // Der Umsatz verdoppelte sich. // Promet firme se prošle godine udvostručio.', 'cirosu'),
      s('Her yeni işte bir miktar risk vardır.', 'Every new business involves some risk. // Jedes neue Geschäft birgt Risiken. // Svaki novi posao nosi određeni rizik.', 'risk'),
      s('Pandemi döneminde birçok küçük işletme iflas etti.', 'During the pandemic many small businesses went bankrupt. // In der Pandemie gingen viele Kleinbetriebe pleite. // Tokom pandemije mnoge male firme su bankrotirale.', 'iflas'),
      s('İş ortağımla her konuda aynı fikirde değiliz.', 'My business partner and I don\'t agree on everything. // Mein Geschäftspartner und ich sind nicht immer einig. // Poslovni partner i ja se ne slažemo oko svega.', 'ortağımla'),
      s('Hammadde fiyatları artınca maliyetler de yükseldi.', 'When raw material prices rose, costs went up too. // Mit den Rohstoffpreisen stiegen die Kosten. // Kad su porasle cijene sirovina, porasli su i troškovi.', 'maliyetler'),
      s('Pazarlama bütçemizin çoğunu sosyal medyaya ayırıyoruz.', 'We spend most of our marketing budget on social media. // Das meiste Marketingbudget geht in Social Media. // Većinu marketinškog budžeta izdvajamo za društvene mreže.', 'Pazarlama'),
      s('Güçlü bir marka yaratmak yıllar alır.', 'Building a strong brand takes years. // Eine starke Marke braucht Jahre. // Izgradnja jakog brenda traje godinama.', 'marka'),
    ],
    x: [
      M('word_matching', [['yatırımcı', 'investor // Investor // investitor'], ['sermaye', 'capital // Kapital // kapital'], ['ciro', 'turnover // Umsatz // promet'], ['iflas', 'bankruptcy // Insolvenz // bankrot'], ['maliyet', 'cost // Kosten // trošak']]),
      K('word_categorization', [['money in // Einnahmen // prihod', ['ciro', 'gelir', 'yatırım']], ['money out // Ausgaben // rashod', ['maliyet', 'gider', 'reklam bütçesi']]]),
      C('vocabulary_in_context', 'Şirket borçlarını ödeyemeyince ___ etti.', ['iflas', 'marka', 'risk'], 0),
      M('definition_matching', [['girişim', 'Yeni kurulmuş, büyümeyi hedefleyen şirket.'], ['marka', 'Bir ürünü ya da şirketi tanıtan isim ve kimlik.'], ['ortak', 'Bir işte başkasıyla birlikte sahip olan kişi.']]),
      C('synonym_selection', 'Closest to "ciro"? // Am nächsten? // Najbliže?', ['satış hasılatı', 'maliyet', 'borç'], 0),
      I('vocabulary_recall', 'Turkish for "investor"? // Türkisch für „Investor“? // Turski za „investitor“?', 'yatırımcı'),
    ],
  },
  2: {
    i: 'Reading: a (fictional) start-up story – from idea to first investors. // Lesen: eine (fiktive) Gründungsgeschichte. // Čitanje: (izmišljena) priča o startupu.',
    r: 'girisim yatirimci sermaye risk geri-bildirim',
    v: [
      n('kurucu', 'founder // der Gründer // osnivač'),
      n('kullanıcı', 'user // der Nutzer // korisnik'),
      n('prototip', 'prototype // der Prototyp // prototip'),
      ph('hedef kitle', 'target group|audience // die Zielgruppe // ciljna grupa'),
      ph('istihdam etmek', 'to employ // beschäftigen|einstellen // zaposliti'),
    ],
    s: [
      s('Şirketin kurucusu henüz yirmi beş yaşında.', 'The company\'s founder is only twenty-five. // Die Gründerin ist erst 25. // Osnivačica firme ima tek dvadeset pet godina.', 'kurucusu'),
      s('Uygulamanın kullanıcı sayısı bir yılda on katına çıktı.', 'The app\'s user numbers grew tenfold in a year. // Die Nutzerzahl verzehnfachte sich. // Broj korisnika aplikacije za godinu se udeseterostručio.', 'kullanıcı'),
      s('İlk prototipi mutfak masasında yaptık.', 'We built the first prototype on the kitchen table. // Den ersten Prototyp bauten wir am Küchentisch. // Prvi prototip smo napravili na kuhinjskom stolu.', 'prototipi'),
      s('Ürünümüzün hedef kitlesi üniversite öğrencileri.', 'Our product\'s target group is university students. // Zielgruppe sind Studierende. // Ciljna grupa našeg proizvoda su studenti.', 'hedef kitlesi'),
      s('Fabrika bölgede iki yüz kişiyi istihdam ediyor.', 'The factory employs two hundred people in the region. // Die Fabrik beschäftigt 200 Menschen. // Fabrika u regiji zapošljava dvjesto ljudi.', 'istihdam ediyor'),
    ],
    rd: rd('Mutfak masasından yatırımcıya', 'story',
      'MUTFAK MASASINDAN YATIRIMCIYA\n(Kurgusal bir girişim hikâyesi)\n\nZeynep ile Edin, İzmir\'de aynı üniversitede okurken tanıştı. Zeynep bilgisayar mühendisliği, Edin ise işletme okuyordu. İkisinin de ortak bir derdi vardı: Yurtta kalan öğrenciler, ev yemeği yapan komşu teyzelere nasıl ulaşabileceklerini bilmiyordu. Teyzeler de fazladan pişirdikleri yemekleri kime satabileceklerini bilmiyordu.\n\n"Neden bu iki grubu buluşturan bir uygulama yapmıyoruz?" diye sordu Zeynep bir akşam. Edin önce bu fikrin işe yarayıp yaramayacağından emin değildi. Gıda güvenliği, vergi, hijyen… Bir sürü soru vardı. Yine de bir hafta sonu oturup kâğıt üzerinde ilk prototipi çizdiler.\n\nİlk aşamada uygulamayı sadece kendi yurtlarında denediler. Kırk öğrenci ve beş ev aşçısı katıldı. Kullanıcılardan gelen geri bildirimler hem cesaret verici hem öğreticiydi: Öğrenciler fiyatları uygun buluyor ama teslimatın gecikmesinden şikâyet ediyordu. Ev aşçıları ise ödemelerin ne zaman yapılacağını bilmek istiyordu.\n\nİki kurucu, bu geri bildirimlere göre uygulamayı altı kez değiştirdi. Bir yıl sonra kullanıcı sayısı üç bine ulaşmıştı. Bu noktada büyümek için sermayeye ihtiyaç vardı. Zeynep ile Edin on iki yatırımcıya sunum yaptı; on biri "hayır" dedi. Bazıları hedef kitlenin fazla dar olduğunu, bazıları da gıda sektöründeki risklerin çok yüksek olduğunu düşünüyordu.\n\nOn ikinci yatırımcı ise farklı bir soru sordu: "Bu uygulama sadece öğrenciler için mi, yoksa yalnız yaşayan yaşlılar için de çalışır mı?" Bu soru, girişimin yönünü değiştirdi. Bugün şirket, öğrencilerin yanı sıra yaşlılara da hizmet veriyor ve on beş kişiyi istihdam ediyor.\n\nEdin\'e en önemli dersin ne olduğunu sorduğumuzda şöyle cevap veriyor: "Bir fikrin iyi olup olmadığını masa başında bilemezsiniz. Kullanıcıya sormanız lazım. Ve \'hayır\' cevabından korkmamanız."',
      null,
      [
        q('main_idea', 'Hikâye daha çok neyi anlatıyor?', ['Bir fikrin geri bildirimlerle gelişip şirkete dönüşmesini', 'Yemek tariflerini', 'Bir üniversitenin tarihini'], 0),
        q('specific_information', 'Kaç yatırımcı "hayır" dedi?', ['On bir', 'On iki', 'Beş'], 0),
        q('mc_comprehension', 'On ikinci yatırımcının sorusu neyi değiştirdi?', ['Girişimin hedef kitlesini', 'Şirketin adını', 'Uygulamanın fiyatını'], 0),
        q('true_false', 'Kullanıcılar uygulamanın fiyatlarını pahalı buldu.', ['Doğru', 'Yanlış'], 1, 'They found prices fair but complained about delivery delays. // Preise fair, Lieferung langsam. // Cijene su bile prihvatljive, ali dostava je kasnila.'),
        q('contextual_vocabulary', '"Cesaret verici" metinde ne anlama geliyor?', ['insanı umutlandıran, motive eden', 'korkutucu', 'sıkıcı'], 0),
      ],
      [['yurt', 'dormitory // Wohnheim // studentski dom'], ['ev aşçısı', 'home cook // Hobbykoch // kućni kuhar'], ['gıda güvenliği', 'food safety // Lebensmittelsicherheit // sigurnost hrane'], ['aşama', 'stage, phase // Phase // faza'], ['yön', 'direction // Richtung // smjer'], ['masa başında', 'at the desk, in theory // am Schreibtisch // za stolom, u teoriji']]),
    x: [
      O('sentence_ordering', 'Order the start-up\'s story. // Ordne die Geschichte. // Poredaj priču.', 'Zeynep ile Edin üniversitede tanıştı. || Kâğıt üzerinde ilk prototipi çizdiler. || Uygulamayı kendi yurtlarında denediler. || On iki yatırımcıya sunum yaptılar. || Şirket bugün on beş kişiyi istihdam ediyor.'),
      C('long_reading', 'What is Edin\'s most important lesson? // Edins wichtigste Lektion? // Edinova najvažnija lekcija?', ['ask users and don\'t fear "no" // Nutzer fragen, kein Angst vor „Nein“ // pitati korisnike i ne bojati se „ne“', 'never change the product // nie ändern // nikad ne mijenjati proizvod', 'find investors first // zuerst Investoren // prvo naći investitore'], 0),
      I('sentence_transformation', 'Report the question indirectly: Zeynep: "Bu fikir işe yarar mı?" → Zeynep bu fikrin işe … bilmiyordu. // Indirekt. // Indirektno.', 'Zeynep bu fikrin işe yarayıp yaramayacağını bilmiyordu.|Zeynep bu fikrin işe yarayıp yaramadığını bilmiyordu.'),
      W('summarization', 'Summarise the story in 60–80 words, including at least one indirect question. // Fasse zusammen (mit indirekter Frage). // Sažmi priču (s indirektnim pitanjem).', 60, 80, 'Zeynep ile Edin, öğrencileri ev yemeği yapan komşularla buluşturan bir uygulama kurdu. Başta fikrin işe yarayıp yaramayacağını bilmiyorlardı. Uygulamayı önce kendi yurtlarında denediler ve kullanıcıların geri bildirimlerine göre geliştirdiler. On iki yatırımcıdan on biri reddetti. Son yatırımcı, uygulamanın yaşlılar için de çalışıp çalışmayacağını sordu. Bu soru girişimi değiştirdi.', ['main steps // Hauptschritte // glavni koraci', 'indirect question // indirekte Frage // indirektno pitanje']),
    ],
  },
  3: {
    i: 'Indirect questions: -(y)Ip -mAdIğInI / -(y)Ip -mAyAcAğInI, question word + -DIğInI / -AcAğInI. // Indirekte Fragen. // Indirektna pitanja.',
    r: 'kurucu kullanici hedef-kitle',
    v: [
      ph('iş planı', 'business plan // der Businessplan // poslovni plan'),
      ph('iş modeli', 'business model // das Geschäftsmodell // poslovni model'),
    ],
    s: [
      s('Bankaya kredi için ayrıntılı bir iş planı sunduk.', 'We submitted a detailed business plan to the bank for a loan. // Wir legten der Bank einen Businessplan vor. // Banci smo za kredit predali detaljan poslovni plan.', 'iş planı'),
      s('Abonelik, bugün en popüler iş modellerinden biri.', 'Subscription is one of today\'s most popular business models. // Abos sind ein beliebtes Geschäftsmodell. // Pretplata je danas jedan od najpopularnijih poslovnih modela.', 'iş modellerinden'),
    ],
    g: gn('tr-g-indirect-questions', 'Indirect questions are nominalised with -DIK (past/present) or -(y)AcAK (future) + possessive + case, usually accusative: 1) Yes/no questions use the pattern V-(y)Ip V-mA-DIK / V-mA-yAcAK: Gelecek mi? → Gelip gelmeyeceğini bilmiyorum (I don\'t know whether he will come). Doğru mu? → Doğru olup olmadığını sordu. 2) Question-word questions: Ne zaman başlıyor? → Ne zaman başladığını biliyor musun? Kaç kişi geldi? → Kaç kişinin geldiğini sordum (note the genitive subject: kişinin). Nerede oturuyor? → Nerede oturduğunu öğrendim. 3) Future: Ne yapacaksın? → Ne yapacağını söyledi. The main verb is typically bilmek, sormak, merak etmek, öğrenmek, anlamak, emin olmak (+ dan: …olup olmadığından emin değilim). Informal alternative: direct question + diye: "Gelecek mi?" diye sordu. // Indirekte Fragen werden mit -DIK / -(y)AcAK + Possessiv + Kasus nominalisiert. 1) Ja/Nein: V-(y)Ip V-mA-DIK/-mA-yAcAK: Gelip gelmeyeceğini bilmiyorum (ob er kommt). Doğru olup olmadığını sordu. 2) Fragewort: Ne zaman başladığını biliyor musun? Kaç kişinin geldiğini sordum (Genitiv-Subjekt). 3) Zukunft: Ne yapacağını söyledi. Hauptverben: bilmek, sormak, merak etmek, öğrenmek, emin olmak (+ -dAn). Umgangssprachlich: „Gelecek mi?“ diye sordu. // Indirektna pitanja se nominalizuju s -DIK / -(y)AcAK + posvojni nastavak + padež. 1) Da/ne: V-(y)Ip V-mA-DIK/-mA-yAcAK: Gelip gelmeyeceğini bilmiyorum (da li će doći). Doğru olup olmadığını sordu. 2) Upitna riječ: Ne zaman başladığını biliyor musun? Kaç kişinin geldiğini sordum (subjekat u genitivu). 3) Budućnost: Ne yapacağını söyledi. Glavni glagoli: bilmek, sormak, merak etmek, öğrenmek, emin olmak (+ -dAn). Kolokvijalno: „Gelecek mi?“ diye sordu.', [
      ['Yatırımcı, şirketin kâr edip etmediğini sordu.', 'The investor asked whether the company was making a profit. // Der Investor fragte, ob die Firma Gewinn macht. // Investitor je pitao da li firma ostvaruje profit.'],
      ['Ürünün ne zaman piyasaya çıkacağını henüz bilmiyoruz.', 'We don\'t know yet when the product will be launched. // Wir wissen noch nicht, wann das Produkt erscheint. // Još ne znamo kada će proizvod izaći na tržište.'],
    ]),
    x: [
      I('sentence_transformation', 'Indirect: "Toplantı saat kaçta?" → Toplantının saat kaçta … bilmiyorum. // Indirekt. // Indirektno.', 'Toplantının saat kaçta olduğunu bilmiyorum.|Toplantının saat kaçta başladığını bilmiyorum.|Toplantının saat kaçta olacağını bilmiyorum.|Toplantının saat kaçta başlayacağını bilmiyorum.'),
      I('sentence_transformation', 'Indirect yes/no: "Proje başarılı olacak mı?" → Projenin başarılı … emin değilim. // Indirekt ja/nein. // Indirektno da/ne.', 'Projenin başarılı olup olmayacağından emin değilim.'),
      Z('affix_exercise', 'Ne zaman gel___ söylemedi. · Fiyatın doğru ol___ ol___ kontrol ettim.', ['eceğini :: eceğini,diğini,ip', 'up :: up,duğunu,mayıp', 'madığını :: madığını,mayacak,mıyor']),
      C('case_selection', '___ geldiğini bilmiyorum. (how many people)', ['Kaç kişinin', 'Kaç kişi', 'Kaç kişiyi'], 0),
      C('correct_sentence_selection', 'Which is correct? // Welcher Satz ist korrekt? // Koja je tačna?', ['Haberin doğru olup olmadığını bilmiyorum.', 'Haber doğru mu bilmiyorum olup.', 'Haberin doğru olmadığını olup bilmiyorum.'], 0),
    ],
  },
  4: {
    i: 'Listening: a start-up pitch to investors (fictional company and figures). // Hören: ein Pitch vor Investoren (fiktiv). // Slušanje: prezentacija investitorima (izmišljeno).',
    r: 'yatirimci ciro maliyet sunum',
    v: [
      ph('pazar payı', 'market share // der Marktanteil // tržišni udio'),
      ph('nakit akışı', 'cash flow // der Cashflow // novčani tok'),
      n('hisse', 'share|stake // der Anteil|die Aktie // udio|dionica'),
    ],
    s: [
      s('Üç yıl içinde yüzde on pazar payına ulaşmayı hedefliyoruz.', 'We aim to reach a ten percent market share within three years. // Ziel: 10 % Marktanteil in drei Jahren. // Cilj nam je za tri godine dostići deset posto tržišnog udjela.', 'pazar payına'),
      s('Kâr etsek bile nakit akışı sorunu yaşayabiliriz.', 'Even if we make a profit, we may have cash-flow problems. // Trotz Gewinn kann der Cashflow knapp sein. // Čak i ako ostvarimo profit, možemo imati problema s novčanim tokom.', 'nakit akışı'),
      s('Yatırımcı, şirketin yüzde yirmi hissesini istiyor.', 'The investor wants a twenty percent stake in the company. // Der Investor will 20 % der Anteile. // Investitor želi dvadeset posto udjela u firmi.', 'hissesini'),
    ],
    x: [
      C('extended_listening', 'What does the start-up offer? // Was bietet das Start-up? // Šta startup nudi?', ['an app that rents out unused farm machinery // App zum Vermieten von Landmaschinen // aplikaciju za iznajmljivanje poljoprivrednih mašina', 'cheap flights // billige Flüge // jeftine letove', 'online language lessons // Online-Sprachkurse // online časove jezika'], 0, { a: '(Kurgusal bir sunum.) Kurucu: İyi günler. Ben Selim, "TarlaPaylaş"ın kurucusuyum. Bir soruyla başlamak istiyorum: Türkiye\'de bir traktörün yılda kaç gün çalıştığını biliyor musunuz? Bizim yaptığımız görüşmelere göre küçük çiftliklerde bu sayı çoğu zaman birkaç haftayı geçmiyor. Geri kalan zamanda makineler boş duruyor. Uygulamamız, makinesi boş duran çiftçilerle makineye ihtiyacı olan çiftçileri buluşturuyor. Şu an iki ilde altı yüz kullanıcımız var ve aylık cirom hızla büyüyor. Gelir modelimiz basit: Her kiralamadan yüzde sekiz komisyon alıyoruz. Sizden istediğimiz, şirketin yüzde on beş hissesi karşılığında bir yatırım. Bu parayla üç yeni ile açılmayı ve sigorta altyapımızı kurmayı planlıyoruz. Sorularınızı memnuniyetle cevaplarım.' }),
      C('listen_select', 'How does the company make money? // Wie verdient die Firma? // Kako firma zarađuje?', ['an 8% commission on each rental // 8 % Provision je Vermietung // 8% provizije po iznajmljivanju', 'monthly subscriptions // Monatsabos // mjesečne pretplate', 'advertising // Werbung // reklame'], 0, { a: 'Gelir modelimiz basit: Her kiralamadan yüzde sekiz komisyon alıyoruz.' }),
      M('listen_match', [['kullanıcı sayısı', 'altı yüz'], ['faaliyet gösterilen il', 'iki'], ['komisyon', 'yüzde sekiz'], ['teklif edilen hisse', 'yüzde on beş']], { a: 'Şu an iki ilde altı yüz kullanıcımız var. Her kiralamadan yüzde sekiz komisyon alıyoruz. Şirketin yüzde on beş hissesi karşılığında bir yatırım.' }),
      C('speaker_intention', 'Why does Selim start with a question? // Warum beginnt er mit einer Frage? // Zašto počinje pitanjem?', ['to catch attention and show the problem // Aufmerksamkeit wecken, Problem zeigen // privući pažnju i pokazati problem', 'because he doesn\'t know the answer // er weiß es nicht // jer ne zna odgovor', 'to test the investors // Investoren prüfen // testirati investitore'], 0, { a: 'Bir soruyla başlamak istiyorum: Türkiye\'de bir traktörün yılda kaç gün çalıştığını biliyor musunuz?' }),
      Z('listen_complete', 'Türkiye\'de bir traktörün yılda kaç gün ___ biliyor musunuz?', ['çalıştığını :: çalıştığını,çalışıp,çalışır mı'], null, { a: 'Türkiye\'de bir traktörün yılda kaç gün çalıştığını biliyor musunuz?' }),
    ],
  },
  5: {
    i: 'Writing: a short business plan summary – problem, solution, target group, revenue, costs, risks. // Schreiben: ein kurzer Businessplan. // Pisanje: kratki poslovni plan.',
    r: 'is-plani is-modeli hedef-kitle maliyet risk',
    v: [
      ph('kâr marjı', 'profit margin // die Gewinnmarge // profitna marža'),
      n('fiyatlandırma', 'pricing // die Preisgestaltung // formiranje cijena'),
    ],
    s: [
      s('El yapımı ürünlerde kâr marjı genelde düşük.', 'Profit margins on handmade products are usually low. // Bei Handgemachtem ist die Marge meist gering. // Kod ručno rađenih proizvoda profitna marža je obično niska.', 'kâr marjı'),
      s('Doğru fiyatlandırma, bir girişimin başarısında çok önemli.', 'Correct pricing is crucial to a start-up\'s success. // Die richtige Preisgestaltung ist entscheidend. // Pravilno formiranje cijena ključno je za uspjeh startupa.', 'fiyatlandırma'),
    ],
    x: [
      M('match_headings', [['Sorun', 'Yaşlı insanlar dijital bankacılığı kullanmakta zorlanıyor.'], ['Çözüm', 'Evde birebir dijital eğitim hizmeti.'], ['Hedef kitle', '65 yaş üstü, şehirde yaşayan kişiler.'], ['Gelir modeli', 'Ders başına ücret ve belediyelerle iş birliği.']]),
      K('word_categorization', [['costs // Kosten // troškovi', ['eğitmen maaşları', 'ulaşım', 'reklam']], ['revenue // Einnahmen // prihodi', ['ders ücretleri', 'belediye sözleşmeleri', 'kurumsal paketler']]]),
      I('sentence_transformation', 'Formal plan style: Çok satacağız. → Yüksek satış … hedeflenmektedir. // Formeller Stil. // Formalni stil.', 'Yüksek satış rakamlarına ulaşılması hedeflenmektedir.|Yüksek satış hacmine ulaşılması hedeflenmektedir.|Yüksek satış elde edilmesi hedeflenmektedir.'),
      W('description', 'Write a one-page business plan summary (130–170 words) for a (fictional) small business: problem, solution, target group, revenue model and pricing, main costs, one risk and how you\'ll handle it. Use at least one indirect question (… olup olmadığını / … ne kadar …ğını). // Kurzer Businessplan (130–170 Wörter). // Kratki poslovni plan (130–170 riječi).', 130, 170, 'İŞ PLANI ÖZETİ: "Komşu Bisiklet" (kurgusal)\n\nSorun: Şehrimizde bisiklet kullananların sayısı artıyor, ancak mahallelerde hızlı ve uygun fiyatlı tamir hizmeti bulmak zor.\n\nÇözüm: Elektrikli bir kargo bisikletiyle mahalle mahalle dolaşan mobil bir tamir servisi. Müşteriler randevuyu uygulamadan alıyor, tamir kapıda yapılıyor.\n\nHedef kitle: Bisikletle işe giden çalışanlar ve üniversite öğrencileri.\n\nGelir modeli ve fiyatlandırma: Basit tamirler için sabit ücret, yıllık bakım paketi ve şirketlerle anlaşmalar. Kâr marjımızın yüzde otuz civarında olması bekleniyor.\n\nMaliyetler: Kargo bisikleti, yedek parça, uygulama geliştirme ve iki teknisyenin maaşı.\n\nRisk: En büyük risk, kış aylarında talebin düşmesi. Kışın talebin ne kadar azalacağını henüz bilmiyoruz; bu yüzden ilk yıl bu dönemde bakım paketleri ve kurumsal anlaşmalara odaklanmayı planlıyoruz. Ayrıca pilot dönemde müşterilerin yıllık paketi tercih edip etmediğini düzenli olarak ölçeceğiz.', ['problem + solution // Problem + Lösung // problem + rješenje', 'revenue + costs // Einnahmen + Kosten // prihodi + troškovi', 'risk // Risiko // rizik', 'indirect question // indirekte Frage // indirektno pitanje'], { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: designing market research questions – asking customers the right way (fictional). // Dialog: Fragen für eine Marktforschung (fiktiv). // Dijalog: pitanja za istraživanje tržišta (izmišljeno).',
    r: 'anket musteri hedef-kitle geri-bildirim',
    v: [
      ph('pazar araştırması', 'market research // die Marktforschung // istraživanje tržišta'),
      n('görüşme', 'interview|meeting|conversation // das Gespräch|Interview // razgovor|intervju'),
      n('abone', 'subscriber // der Abonnent // pretplatnik'),
    ],
    s: [
      s('Ürünü piyasaya sürmeden önce küçük bir pazar araştırması yaptık.', 'Before launching the product we did a small market research. // Vor dem Launch machten wir eine kleine Marktforschung. // Prije izlaska proizvoda na tržište uradili smo malo istraživanje tržišta.', 'pazar araştırması'),
      s('Yirmi müşteriyle birebir görüşme yaptık.', 'We did one-to-one interviews with twenty customers. // Wir führten zwanzig Einzelgespräche. // Obavili smo razgovore s dvadeset kupaca.', 'görüşme'),
      s('Dergimizin abone sayısı her ay artıyor.', 'Our magazine\'s subscriber numbers grow every month. // Die Abonnentenzahl steigt monatlich. // Broj pretplatnika našeg časopisa raste svakog mjeseca.', 'abone'),
    ],
    d: dl('Doğru soru nasıl sorulur? // Wie fragt man richtig? // Kako postaviti pravo pitanje?', 'Fictional: Melike and Haris plan interviews for their (fictional) plant-subscription box. // Fiktiv: Melike und Haris planen Interviews für ihre Pflanzen-Abobox. // Izmišljeno: Melike i Haris planiraju intervjue za pretplatu na biljke.', [
      ['Melike', 'Anketin ilk sorusunu yazdım: "Ürünümüzü beğenir misiniz?" Nasıl?', 'I\'ve written the first survey question: "Would you like our product?" How is it? // Erste Frage: „Würden Sie unser Produkt mögen?“ // Napisala sam prvo pitanje ankete: „Da li bi vam se svidio naš proizvod?“ Kako ti se čini?'],
      ['Haris', 'Bence bu soru insanları "evet" demeye yönlendiriyor. Kimse karşısındakini kırmak istemez. Onun yerine, şu an bitki alırken neler yaptıklarını sormalıyız.', 'I think this question pushes people to say "yes". Nobody wants to offend the person in front of them. Instead, we should ask what they do now when they buy plants. // Die Frage verleitet zum „Ja“. Besser: Wie kaufen Sie heute Pflanzen? // Mislim da ovo pitanje navodi ljude da kažu „da“. Niko ne želi uvrijediti sagovornika. Umjesto toga, trebamo pitati šta sada rade kad kupuju biljke.'],
      ['Melike', 'Haklısın. O zaman: "En son ne zaman bitki aldınız ve nereden aldınız?" Böylece gerçekten bitki alıp almadıklarını da öğreniriz.', 'You\'re right. Then: "When did you last buy a plant and where?" That way we also find out whether they actually buy plants. // „Wann und wo haben Sie zuletzt eine Pflanze gekauft?“ So erfahren wir, ob sie überhaupt kaufen. // Imaš pravo. Onda: „Kada ste zadnji put kupili biljku i gdje?“ Tako ćemo saznati i da li uopšte kupuju biljke.'],
      ['Haris', 'Çok iyi. Bir de, bitkileri neden kuruttuklarını merak ediyorum. Sorunun bakım bilgisi mi yoksa zaman mı olduğunu anlamamız lazım.', 'Very good. And I wonder why they let plants dry out. We need to understand whether the problem is care knowledge or time. // Und warum vertrocknen die Pflanzen? Wissen oder Zeit? // Odlično. I zanima me zašto im se biljke osuše. Moramo shvatiti je li problem znanje o njezi ili vrijeme.'],
      ['Melike', 'Fiyat sorusunu nasıl soralım? "Ayda ne kadar ödersiniz?" diye sorarsak herkes düşük bir rakam söyler.', 'How shall we ask about price? If we ask "How much would you pay a month?", everyone will give a low figure. // Wie fragen wir nach dem Preis? Alle nennen niedrige Zahlen. // Kako da pitamo za cijenu? Ako pitamo „Koliko biste plaćali mjesečno?“, svi će reći nisku cifru.'],
      ['Haris', 'Doğru. Belki geçen ay bitkiye, saksıya, toprağa toplam ne kadar harcadıklarını sorarız. Gerçek davranış, tahminden daha güvenilir.', 'True. Maybe we ask how much they spent in total on plants, pots and soil last month. Real behaviour is more reliable than guesses. // Lieber fragen, was sie letzten Monat ausgegeben haben. Echtes Verhalten ist zuverlässiger. // Tačno. Možda da pitamo koliko su prošlog mjeseca ukupno potrošili na biljke, saksije i zemlju. Stvarno ponašanje je pouzdanije od pretpostavki.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is wrong with Melike\'s first question? // Was ist falsch an der ersten Frage? // Šta nije u redu s prvim pitanjem?', ['it leads people to answer "yes" // es führt zu „Ja“ // navodi ljude da kažu „da“', 'it\'s too long // zu lang // predugo je', 'it\'s rude // unhöflich // nepristojno je'], 0),
      C('dialogue_comprehension', 'How do they decide to ask about price? // Wie fragen sie nach dem Preis? // Kako će pitati za cijenu?', ['ask how much people actually spent last month // tatsächliche Ausgaben // pitati koliko su stvarno potrošili', 'ask for the ideal price // idealer Preis // pitati za idealnu cijenu', 'not ask at all // gar nicht // nikako ne pitati'], 0),
      K('word_categorization', [['good research question // gute Frage // dobro pitanje', ['En son ne zaman bitki aldınız?', 'Geçen ay bitkiye ne kadar harcadınız?']], ['leading question // Suggestivfrage // sugestivno pitanje', ['Ürünümüzü beğenir misiniz?', 'Bu harika fikri desteklemez misiniz?']]]),
      I('sentence_transformation', 'Indirect: Haris: "Sorun zaman mı?" → Haris sorunun zaman olup … merak ediyor. // Indirekt. // Indirektno.', 'Haris sorunun zaman olup olmadığını merak ediyor.'),
      R('roleplay', 'You interview a potential customer for a (fictional) app that helps people share cars with neighbours. Ask three open questions about their real behaviour. // Kundeninterview für eine Carsharing-App. // Intervju s potencijalnim korisnikom.', [
        ['Müşteri', 'Merhaba, anket için mi geldiniz? Buyurun, sorun.', 'Hello, are you here for the survey? Go ahead, ask. // Hallo, für die Umfrage? Bitte. // Zdravo, zbog ankete ste? Izvolite, pitajte.'],
        ['Sen', '…', true],
        ['Müşteri', 'Arabamı genelde sadece hafta sonları kullanıyorum.', 'I usually use my car only at weekends. // Ich fahre meist nur am Wochenende. // Auto obično koristim samo vikendom.'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Embedded questions with acaba and diye: "… mı acaba?" and "Gelecek mi diye sordu". // Eingebettete Fragen mit acaba und diye. // Uklopljena pitanja s acaba i diye.',
    r: 'pazar-arastirmasi gorusme abone',
    v: [
      n('platform', 'platform // die Plattform // platforma'),
      n('ticaret', 'trade|commerce // der Handel // trgovina'),
    ],
    s: [
      s('Ürünlerimizi büyük bir online platformda satmaya başladık.', 'We started selling our products on a big online platform. // Wir verkaufen jetzt auf einer großen Plattform. // Počeli smo prodavati proizvode na velikoj online platformi.', 'platformda'),
      s('Türkiye ile Bosna-Hersek arasındaki ticaret son yıllarda arttı.', 'Trade between Türkiye and Bosnia and Herzegovina has increased in recent years. // Der Handel zwischen beiden Ländern wuchs. // Trgovina između Turske i BiH posljednjih godina je porasla.', 'ticaret'),
    ],
    g: gn('tr-g-indirect-questions', 'Two everyday alternatives to the nominalised indirect question: 1) diye + direct question: the question keeps its original form and is followed by diye + a verb of saying/thinking: "Ne zaman geleceksin?" diye sordu (He asked, "When will you come?"). Gelir mi diye bekledim (I waited, wondering whether he would come). Bu iş olur mu diye düşünüyorum. This is very common in speech and simpler than -DIğInI. 2) acaba (I wonder) makes a question softer, tentative or polite: Acaba yarın müsait misiniz? (Would you perhaps be free tomorrow?) Bu fiyat biraz yüksek mi acaba? (Is this price a bit high, I wonder?) Acaba can stand at the start or near the end. Combined: Acaba yatırım yapar mı diye merak ediyorum. Compare formal: Yatırım yapıp yapmayacağını merak ediyorum. // Zwei Alltagsvarianten zur nominalisierten Frage: 1) diye + direkte Frage: „Ne zaman geleceksin?“ diye sordu. Gelir mi diye bekledim. Bu iş olur mu diye düşünüyorum. 2) acaba (ob wohl) macht Fragen weicher/höflicher: Acaba yarın müsait misiniz? Bu fiyat biraz yüksek mi acaba? Kombiniert: Acaba yatırım yapar mı diye merak ediyorum. Formell: Yatırım yapıp yapmayacağını merak ediyorum. // Dvije svakodnevne alternative nominalizovanom pitanju: 1) diye + direktno pitanje: „Ne zaman geleceksin?“ diye sordu. Gelir mi diye bekledim. Bu iş olur mu diye düşünüyorum. 2) acaba (pitam se) čini pitanje mekšim/pristojnijim: Acaba yarın müsait misiniz? Bu fiyat biraz yüksek mi acaba? Kombinovano: Acaba yatırım yapar mı diye merak ediyorum. Formalno: Yatırım yapıp yapmayacağını merak ediyorum.', [
      ['Müşteri, "Kargo ücretsiz mi?" diye sordu.', 'The customer asked, "Is shipping free?" // Der Kunde fragte: „Ist der Versand gratis?“ // Kupac je pitao: „Je li dostava besplatna?“'],
      ['Acaba bu toplantıyı perşembeye alabilir miyiz?', 'Could we perhaps move this meeting to Thursday? // Könnten wir das Treffen vielleicht auf Donnerstag legen? // Možemo li možda ovaj sastanak pomjeriti na četvrtak?'],
    ]),
    x: [
      I('sentence_transformation', 'Use diye: Müşteri sordu: "İndirim var mı?" → Müşteri … // Mit diye. // S diye.', 'Müşteri "İndirim var mı?" diye sordu.|Müşteri indirim var mı diye sordu.'),
      I('sentence_transformation', 'Formal version: Acaba fiyatı düşürür mü diye merak ediyorum. → Fiyatı düşürüp … merak ediyorum. // Formell. // Formalno.', 'Fiyatı düşürüp düşürmeyeceğini merak ediyorum.'),
      C('appropriate_response', 'Most polite way to ask a supplier for a discount? // Höflichste Bitte um Rabatt? // Najpristojniji način?', ['Acaba büyük siparişlerde bir indirim yapabilir misiniz?', 'İndirim yapın!', 'İndirim var mı yok mu?'], 0),
      K('word_categorization', [['formal (nominalised) // formell // formalno', ['Gelip gelmeyeceğini bilmiyorum.', 'Fiyatın ne kadar olduğunu sordu.']], ['spoken (diye / acaba) // gesprochen // govorno', ['Gelir mi diye bekledim.', 'Fiyat ne kadar acaba?']]]),
      Z('fill_blank', '"Yarın açık mısınız?" ___ sordum. · Bu fikir işe yarar mı ___?', ['diye :: diye,ki,gibi', 'acaba :: acaba,bile,hani']),
    ],
  },
  8: {
    i: 'Culture: family businesses in Türkiye – from corner shop to holding. // Kultur: Familienunternehmen in der Türkei. // Kultura: porodične firme u Turskoj.',
    r: 'esnaf patron kusak ortak',
    v: [
      ph('aile şirketi', 'family business // das Familienunternehmen // porodična firma'),
      n('holding', 'holding company|conglomerate // die Holding // holding'),
      vb('kurumsallaşmak', 'kurumsallaşıyorum', 'to become institutionalised|professionalised (company) // sich professionalisieren // institucionalizirati se'),
      vb('devretmek', 'devrediyorum', 'to hand over|to transfer // übergeben|übertragen // predati|prenijeti'),
      ph('yönetim kurulu', 'board of directors // der Vorstand|Verwaltungsrat // upravni odbor'),
    ],
    s: [
      s('Türkiye\'de şirketlerin büyük çoğunluğu aile şirketidir.', 'In Türkiye the great majority of companies are family businesses. // Die meisten Firmen sind Familienunternehmen. // U Turskoj je velika većina firmi porodična.', 'aile şirketidir'),
      s('Holding; enerji, otomotiv ve perakende sektörlerinde faaliyet gösteriyor.', 'The holding operates in the energy, automotive and retail sectors. // Die Holding ist in Energie, Auto und Handel tätig. // Holding posluje u sektorima energije, automobila i maloprodaje.', 'Holding'),
      s('Şirket büyüdükçe kurumsallaşmak zorunda kaldı.', 'As the company grew it had to professionalise. // Mit dem Wachstum musste sich die Firma professionalisieren. // Kako je firma rasla, morala se institucionalizirati.', 'kurumsallaşmak'),
      s('Babası dükkânı ona yetmiş yaşında devretti.', 'His father handed the shop over to him at seventy. // Mit 70 übergab der Vater ihm den Laden. // Otac mu je radnju predao sa sedamdeset godina.', 'devretti'),
      s('Yönetim kurulunda ilk kez aileden olmayan bir üye var.', 'For the first time there\'s a non-family member on the board. // Erstmals sitzt ein Nicht-Familienmitglied im Vorstand. // Prvi put u upravnom odboru ima član koji nije iz porodice.', 'Yönetim kurulunda'),
    ],
    c: 'Family businesses are the backbone of the Turkish economy – from the neighbourhood bakery or hardware shop run by father and son to some of the country\'s biggest conglomerates. Several of Türkiye\'s largest business groups, such as Koç and Sabancı, began as family enterprises in the 20th century and are still controlled by the founding families, now organised as holdings (holding) with many companies in different sectors. In small businesses the family and the firm are often hard to separate: the shop is next to or below the home, children help after school, and important decisions are made at the dinner table. A well-known saying describes the classic risk of generational change: "Dede kurar, oğul büyütür, torun batırır" (the grandfather founds it, the son grows it, the grandson sinks it). For this reason many larger family firms try to "institutionalise" (kurumsallaşmak): they bring in professional managers, create a board of directors with outside members, and sometimes write a "family constitution" (aile anayasası) that sets rules on who can work in the company and how the business is handed over (devretmek). Trust (güven) and personal relationships also play a big role in Turkish business culture – deals often begin with tea, conversation and getting to know each other before talking numbers. In Bosnia and Herzegovina, too, many small businesses – bakeries, ćevabdžinice, craft workshops in the čaršija – are family-run, sometimes for several generations. // Familienunternehmen sind das Rückgrat der türkischen Wirtschaft – vom Bäcker im Viertel bis zu großen Konzernen. Mehrere der größten Gruppen, etwa Koç und Sabancı, begannen im 20. Jahrhundert als Familienbetriebe und werden noch von den Gründerfamilien kontrolliert, heute als Holdings. In kleinen Betrieben sind Familie und Firma kaum zu trennen. Ein Sprichwort: „Dede kurar, oğul büyütür, torun batırır“ (der Großvater gründet, der Sohn baut aus, der Enkel ruiniert). Deshalb professionalisieren sich viele Firmen (kurumsallaşmak): externe Manager, Vorstand mit Externen, manchmal eine „Familienverfassung“ (aile anayasası) mit Regeln zur Nachfolge. Vertrauen und persönliche Beziehungen sind wichtig – Geschäfte beginnen oft mit Tee und Gespräch. Auch in Bosnien sind viele kleine Betriebe – Bäckereien, Ćevabdžinicas, Werkstätten in der Čaršija – Familienbetriebe, teils seit Generationen. // Porodične firme su kičma turske ekonomije – od pekare u mahali do velikih konglomerata. Nekoliko najvećih grupa, poput Koça i Sabancıja, počelo je u 20. stoljeću kao porodične firme i i dalje ih kontrolišu porodice osnivača, danas organizovane kao holdinzi. U malim firmama porodicu i posao teško je razdvojiti. Poslovica kaže: „Dede kurar, oğul büyütür, torun batırır“ (djed osnuje, sin razvije, unuk upropasti). Zato se mnoge firme institucionaliziraju (kurumsallaşmak): dovode profesionalne menadžere, upravni odbor s vanjskim članovima, ponekad „porodični ustav“ (aile anayasası) s pravilima o nasljeđivanju. Povjerenje i lični odnosi su važni – poslovi često počinju čajem i razgovorom. I u Bosni i Hercegovini mnoge male firme – pekare, ćevabdžinice, zanatske radnje na čaršiji – porodične su, ponekad generacijama.',
    x: [
      C('mc_comprehension', '"Dede kurar, oğul büyütür, torun batırır" warns about… // warnt vor … // upozorava na…', ['risks of handing a business to the next generations // Risiken der Nachfolge // rizike prenošenja posla generacijama', 'working too hard // zu viel Arbeit // previše rada', 'foreign competition // ausländische Konkurrenz // stranu konkurenciju'], 0),
      M('word_matching', [['kurumsallaşmak', 'to professionalise // sich professionalisieren // institucionalizirati se'], ['aile anayasası', 'family constitution // Familienverfassung // porodični ustav'], ['devretmek', 'to hand over // übergeben // predati'], ['yönetim kurulu', 'board // Vorstand // upravni odbor']]),
      C('true_false', 'According to the text, Turkish business deals often begin directly with numbers. // Geschäfte beginnen direkt mit Zahlen. // Poslovi počinju odmah brojkama.', TF, 1),
      C('specific_information', 'What do institutionalising family firms often do? // Was tun sie? // Šta rade?', ['bring in professional managers and outside board members // externe Manager und Vorstände // dovode profesionalne menadžere i vanjske članove', 'close the company // schließen // zatvaraju firmu', 'sell to the state // an den Staat verkaufen // prodaju državi'], 0),
      W('open_question', 'Do you know a family business (real or invented)? Describe it and say whether it should "institutionalise" (80–110 words). Use one indirect question. // Kennst du ein Familienunternehmen? // Poznaješ li porodičnu firmu?', 80, 110, 'Mahallemizde üç kuşaktır aynı aileye ait bir fırın var. Dedesi fırını 1970\'lerde açmış, bugün torunu işletiyor. Sabah beşte ekmek kokusu bütün sokağa yayılıyor. Torun, Instagram\'da fırının hesabını açtı ve satışlar arttı. Ama babası, işin bu kadar büyümesinin doğru olup olmadığından emin değil. Bence fırının tamamen kurumsallaşmasına gerek yok, ama muhasebe ve sosyal medya gibi konularda profesyonel destek alması faydalı olur. Böylece aile, en iyi bildiği işe, yani ekmek yapmaya odaklanabilir.', ['description // Beschreibung // opis', 'opinion // Meinung // mišljenje', 'indirect question // indirekte Frage // indirektno pitanje']),
    ],
  },
  9: {
    i: 'Speaking: presenting a product clearly and persuasively. // Sprechen: ein Produkt präsentieren. // Govor: predstavljanje proizvoda.',
    r: 'marka pazarlama fiyatlandirma kullanici',
    v: [
      adj('şeffaf', 'transparent // transparent // transparentan'),
      adj('kurumsal', 'corporate|institutional // Unternehmens-|institutionell // korporativni|institucionalni'),
    ],
    s: [
      s('Müşterilerimize karşı fiyatlar konusunda tamamen şeffafız.', 'We\'re completely transparent with our customers about prices. // Wir sind bei Preisen völlig transparent. // Prema kupcima smo potpuno transparentni po pitanju cijena.', 'şeffafız'),
      s('Kurumsal müşteriler için özel paketlerimiz var.', 'We have special packages for corporate customers. // Für Firmenkunden gibt es Sonderpakete. // Za korporativne klijente imamo posebne pakete.', 'Kurumsal'),
    ],
    x: [
      O('sentence_ordering', 'Order a product presentation. // Ordne die Präsentation. // Poredaj prezentaciju.', 'Hiç evden çıkarken anahtarlarınızı bulamadığınız oldu mu? || İşte bu sorunu çözmek için "Bulbak"ı geliştirdik. || Küçük bir etiketi anahtarlığınıza takıyorsunuz ve telefonunuz yerini gösteriyor. || Fiyatı tek seferlik 299 lira; abonelik yok. || Sorularınızı memnuniyetle cevaplarım.'),
      P('presentation', { q: 'Present a (fictional) product in 1–2 minutes: start with a question, describe the problem and solution, target group, price, and invite questions. Use at least one indirect question. // Präsentiere ein Produkt. // Predstavi proizvod.', m: 'Günde kaç saat ekrana baktığınızı hiç ölçtünüz mü? Çoğumuz bunun ne kadar olduğunu bilmiyoruz bile. "Mola" adlı uygulamamız tam bu sorun için tasarlandı. Uygulama, ekran sürenizi takip ediyor ve her elli dakikada bir size kısa bir mola önerisi gönderiyor: beş dakikalık bir yürüyüş, bir nefes egzersizi ya da bir bardak su. Hedef kitlemiz, bilgisayar başında çalışan profesyoneller ve öğrenciler. Temel sürüm ücretsiz; kurumsal müşteriler için ise ekip raporları sunan ücretli bir paketimiz var. Fiyatlarımız tamamen şeffaf, gizli ücret yok. Şimdi sorularınızı almak isterim.', e: ['hiç … mü?', 'hedef kitlemiz', 'şeffaf', 'sorularınızı'] }),
      C('appropriate_response', 'An investor asks a question you can\'t answer. Best reply? // Frage, die du nicht beantworten kannst. // Pitanje na koje ne znaš odgovor.', ['Çok iyi bir soru; şu an kesin bir rakam veremem, ama araştırıp size yazılı olarak dönebilirim.', 'Bunu bilmek zorunda değilim.', 'Herhalde yüzde elli, bilmiyorum.'], 0),
      P('read_aloud', { t: 'Ürünün ne zaman piyasaya çıkacağını ve fiyatının ne olacağını önümüzdeki ay açıklayacağız.' }),
    ],
  },
  10: {
    i: 'Chapter review: business, entrepreneurship and indirect questions. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Yatırımcılar şirketin kâr edip etmeyeceğini değil, ne kadar hızlı büyüyeceğini soruyordu.', 'The investors weren\'t asking whether the company would make a profit, but how fast it would grow. // Investoren fragten nicht nach Gewinn, sondern nach Wachstum. // Investitori nisu pitali hoće li firma ostvariti profit, nego koliko će brzo rasti.', 'edip etmeyeceğini'),
    ],
    x: [
      Z('multiple_blanks', 'Yatırımcı, şirketin kâr edip et___ sordu. Ürünün ne zaman çık___ henüz bilmiyoruz. "Kargo ücretsiz mi?" ___ sordu. Büyük siparişlerde ___ indirim yapabilir misiniz?', ['mediğini :: mediğini,meyecek,medi', 'acağını :: acağını,tığını,ıp', 'diye :: diye,ki,gibi', 'acaba :: acaba,hani,bile']),
      M('word_matching', [['sermaye', 'capital // Kapital // kapital'], ['pazar payı', 'market share // Marktanteil // tržišni udio'], ['kurucu', 'founder // Gründer // osnivač'], ['hedef kitle', 'target group // Zielgruppe // ciljna grupa'], ['devretmek', 'to hand over // übergeben // predati']]),
      I('grammar_correction', 'Correct: Kaç kişi geldiğini bilmiyorum. // Korrigiere. // Ispravi.', 'Kaç kişinin geldiğini bilmiyorum.'),
      C('reverse_translation', 'I\'m not sure whether the plan will work. // Ich weiß nicht, ob der Plan klappt. // Nisam siguran hoće li plan uspjeti.', ['Planın işe yarayıp yaramayacağından emin değilim.', 'Plan işe yarar mı emin değilim olup.', 'Planın işe yarayacağından emin değilim mi.'], 0),
      C('listen_select', 'What does the caller want to know? // Was will der Anrufer wissen? // Šta pozivalac želi znati?', ['whether the order shipped and when it arrives // ob verschickt und wann // da li je narudžba poslana i kada stiže', 'the company\'s turnover // den Umsatz // promet firme', 'job vacancies // Stellen // slobodna radna mjesta'], 0, { a: 'Merhaba, siparişimin kargoya verilip verilmediğini ve ne zaman elime ulaşacağını öğrenmek istiyorum.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Bir fikrin iyi olup olmadığını masa başında bilemezsiniz.', { a: 'Bir fikrin iyi olup olmadığını masa başında bilemezsiniz.' }),
      C('scenario_decision', 'Your family wants you to take over the family shop, but you have your own start-up idea. Best approach? // Familie will, dass du den Laden übernimmst. // Porodica želi da preuzmeš radnju.', ['Talk openly, explain your plan, look for a compromise (e.g. outside manager). // Offen reden, Kompromiss suchen. // Otvoreno razgovarati i tražiti kompromis.', 'Say nothing and leave. // Schweigen und gehen. // Šutjeti i otići.', 'Sell the shop secretly. // Heimlich verkaufen. // Krišom prodati radnju.'], 0),
      R('interactive_conversation', 'A friend asks your opinion on starting their own business vs. staying in a secure job. // Selbstständig oder sicherer Job? // Vlastiti posao ili sigurno radno mjesto?', [
        ['Arkadaş', 'Kendi işimi kurmak istiyorum ama işimden ayrılıp ayrılmamak konusunda kararsızım. Sen olsan ne yapardın?', 'I want to start my own business but I\'m undecided whether to leave my job. What would you do? // Ich weiß nicht, ob ich kündigen soll. Was würdest du tun? // Želim pokrenuti vlastiti posao, ali sam neodlučan da li da napustim posao. Šta bi ti uradio?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Peki ya iflas edersem?', 'And what if I go bankrupt? // Und wenn ich pleitegehe? // A ako bankrotiram?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
ch[10].r = rev(ch);
module.exports = ch;
