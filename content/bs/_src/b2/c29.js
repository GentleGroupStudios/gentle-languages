// B2 c29 Poslovna komunikacija – Business communication (all companies and prices invented)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Business vocabulary: invoice, advance payment, payment terms, VAT. // Geschäftswortschatz: Rechnung, Anzahlung, Zahlungsbedingungen, MwSt. // İş kelimeleri: fatura, avans, ödeme koşulları, KDV.',
    r: 'ponuda ugovor narudzba isporuka dobavljac klijent',
    v: [
      n('faktura', 'f', 'fakture', 'invoice // die Rechnung (geschäftlich) // fatura'),
      n('avans', 'm', 'avansi', 'advance payment // die Anzahlung // avans|peşinat'),
      n('uslovi plaćanja', 'm', null, 'payment terms // die Zahlungsbedingungen // ödeme koşulları', { n: 'Plural. Also: uvjeti plaćanja. // Plural. Auch: uvjeti plaćanja. // Çoğul. Ayrıca: uvjeti plaćanja.' }),
      n('rok isporuke', 'm', null, 'delivery time|deadline // die Lieferfrist // teslim süresi'),
      n('PDV', 'm', null, 'VAT (porez na dodanu vrijednost) // die MwSt. // KDV', { n: 'Pronounced pe-de-ve. // Gesprochen pe-de-ve. // pe-de-ve okunur.' }),
      n('cjenovnik', 'm', 'cjenovnici', 'price list // die Preisliste // fiyat listesi'),
      n('nabavka', 'f', 'nabavke', 'procurement|purchasing // die Beschaffung|der Einkauf // satın alma|tedarik'),
      n('preduzeće', 'n', 'preduzeća', 'company|enterprise // das Unternehmen // işletme|şirket'),
      n('poslovni partner', 'm', 'poslovni partneri', 'business partner // der Geschäftspartner // iş ortağı', { n: 'Feminine: poslovna partnerica. // Weiblich: poslovna partnerica. // Dişil: poslovna partnerica.' }),
    ],
    s: [
      s('Faktura se plaća u roku od trideset dana, a avans od trideset posto unaprijed.', 'The invoice is payable within thirty days, with a thirty per cent advance payment up front. // Die Rechnung ist binnen dreißig Tagen zahlbar, dreißig Prozent Anzahlung im Voraus. // Fatura otuz gün içinde ödenir, yüzde otuz avans ise peşin.', 'avans'),
      s('Sve cijene u cjenovniku navedene su bez PDV-a.', 'All prices in the price list are stated excluding VAT. // Alle Preise in der Preisliste verstehen sich ohne MwSt. // Fiyat listesindeki tüm fiyatlar KDV hariçtir.', 'PDV-a'),
      s('Odjel nabavke traži da se rok isporuke skrati na dvije sedmice.', 'The purchasing department is asking for the delivery time to be shortened to two weeks. // Der Einkauf möchte die Lieferfrist auf zwei Wochen verkürzen. // Satın alma bölümü teslim süresinin iki haftaya kısaltılmasını istiyor.', 'rok isporuke'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['faktura', 'dokument kojim se traži plaćanje za robu ili uslugu'], ['avans', 'dio iznosa koji se plaća unaprijed'], ['cjenovnik', 'spisak proizvoda i cijena'], ['rok isporuke', 'vrijeme do kojeg roba mora stići']], { i: I2.def }),
      K('word_categorization', [['money // Geld // para', ['faktura', 'avans', 'PDV', 'uslovi plaćanja']], ['organisation // Organisation // kurum', ['preduzeće', 'nabavka', 'poslovni partner']]]),
      C('vocabulary_in_context', 'Cijena od 100 KM je bez ___, pa će konačni iznos biti veći.', ['PDV-a', 'avansa', 'nabavke'], 0),
      C('synonym_selection', 'preduzeće = ?', ['firma', 'faktura', 'ponuda'], 0, { i: I2.syn }),
    ],
  },
  2: {
    i: 'Business letter formulas: openings, references, closings. // Formeln im Geschäftsbrief. // İş mektubu kalıpları.',
    r: 's-postovanjem postovani-b1 u-prilogu predmet',
    v: [
      v('pozivajući se na', 'phrase', 'with reference to // Bezug nehmend auf // … atfen|… ile ilgili olarak', { reg: 'formal' }),
      v('srdačan pozdrav', 'phrase', 'kind regards // herzliche Grüße // saygılarımla|sevgiler', { reg: 'formal' }),
      v('stojimo Vam na raspolaganju', 'phrase', 'we are at your disposal // wir stehen Ihnen zur Verfügung // emrinizdeyiz', { reg: 'formal' }),
      v('zahvaljujemo na upitu', 'phrase', 'thank you for your enquiry // wir danken für Ihre Anfrage // talebiniz için teşekkür ederiz', { reg: 'formal' }),
    ],
    s: [
      s('Pozivajući se na naš telefonski razgovor, u prilogu Vam šaljemo ponudu.', 'With reference to our telephone conversation, please find our offer attached. // Bezug nehmend auf unser Telefonat senden wir Ihnen anbei das Angebot. // Telefon görüşmemize atfen teklifimizi ekte gönderiyoruz.', 'Pozivajući se na', { reg: 'formal' }),
      s('Za sve dodatne informacije stojimo Vam na raspolaganju.', 'We are at your disposal for any further information. // Für weitere Informationen stehen wir Ihnen gern zur Verfügung. // Ek bilgi için emrinizdeyiz.', 'stojimo Vam na raspolaganju', { reg: 'formal' }),
    ],
    g: gn('bs-g-formal-register', 'Business letter: Predmet (subject); opening Poštovani/Poštovana + title and surname (Poštovana gospođo Hodžić,) or Poštovani, for unknown recipients; reference (Pozivajući se na Vaš upit od …, Zahvaljujemo na upitu); body in 1st person plural for the company; Vi/Vas/Vaš capitalised; closing (Stojimo Vam na raspolaganju za sva dodatna pitanja. / Radujemo se saradnji.) and sign-off S poštovanjem (formal) or Srdačan pozdrav (friendlier). After the comma of the salutation, start with a small letter. // Geschäftsbrief: Betreff, Anrede, Bezug, 1. Pl., Vi groß, Schluss, S poštovanjem / Srdačan pozdrav; nach Anrede-Komma klein weiter. // İş mektubu: konu, hitap, atıf, 1. çoğul, büyük harf Vi, kapanış, S poštovanjem / Srdačan pozdrav; hitaptaki virgülden sonra küçük harf.',
      [['Poštovani gospodine Mehmedoviću,\nzahvaljujemo na Vašem upitu od 3. marta.', 'Dear Mr Mehmedović, thank you for your enquiry of 3 March. // Sehr geehrter Herr Mehmedović, wir danken für Ihre Anfrage vom 3. März. // Sayın Bay Mehmedović, 3 Mart tarihli talebiniz için teşekkür ederiz.']]),
    xa: 'o0 t1',
    x: [
      O('sentence_ordering', 'Order the parts of a business letter. // Ordne den Geschäftsbrief. // İş mektubunu sıralayın.', 'Predmet: Ponuda za kancelarijski namještaj || Poštovana gospođo Hodžić, || zahvaljujemo na Vašem upitu. || U prilogu Vam šaljemo ponudu i cjenovnik. || Stojimo Vam na raspolaganju za sva pitanja. || S poštovanjem,'),
      C('correct_sentence_selection', 'Which salutation is correct for an unknown recipient? // Welche Anrede für einen unbekannten Empfänger? // Bilinmeyen alıcı için hangi hitap doğru?', ['Poštovani,', 'Ćao,', 'Dragi moj,'], 0),
      I('grammar_correction', 'Correct the capitalisation: “Zahvaljujemo na vašem upitu.” (formal letter) // Korrigiere die Großschreibung. // Büyük harfi düzeltin.', 'Zahvaljujemo na Vašem upitu.'),
      C('appropriate_response', 'Which closing is friendlier but still professional? // Welcher Schluss ist freundlicher, aber professionell? // Hangisi daha samimi ama profesyonel?', ['Srdačan pozdrav,', 'Vidimo se, ćao!', 'Ništa više.'], 0),
    ],
  },
  3: {
    i: 'Read a business offer from an invented company. // Lies ein Angebot einer erfundenen Firma. // Uydurma bir firmanın teklifini okuyun.',
    r: 'popust placanje garancija',
    v: [
      n('količinski popust', 'm', null, 'volume discount // der Mengenrabatt // miktar indirimi'),
      n('važenje ponude', 'n', null, 'validity of the offer // die Gültigkeit des Angebots // teklifin geçerliliği'),
      v('franko', 'adverb', 'free delivered (to) // frei Haus|franko // teslim masrafsız'),
      n('ponuđač', 'm', 'ponuđači', 'bidder|supplier making an offer // der Anbieter // teklif veren'),
    ],
    rd: rd2('Ponuda br. 17/2', 'professional',
      'Ovo je izmišljena ponuda izmišljenog preduzeća, napisana kao primjer. Cijene su izmišljene.\n\nPredmet: Ponuda za isporuku kancelarijskih stolica\n\nPoštovana gospođo Hodžić,\n\nzahvaljujemo na Vašem upitu i interesu za naše proizvode. U skladu s Vašim zahtjevom, dostavljamo Vam sljedeću ponudu:\n\n– 40 ergonomskih kancelarijskih stolica, model „Uspravno“, crne boje\n– cijena po komadu: 180 KM bez PDV-a\n– količinski popust: 8 % za narudžbe iznad 30 komada\n– rok isporuke: 21 dan od uplate avansa\n– isporuka franko Vaš ured u Sarajevu\n– uslovi plaćanja: 30 % avansa, ostatak u roku od 15 dana od isporuke\n– garancija: tri godine\n\nPonuda važi trideset dana od danas. Na zahtjev Vam možemo dostaviti uzorak stolice na testiranje bez obaveze kupovine.\n\nRadujemo se mogućoj saradnji i stojimo Vam na raspolaganju za sva dodatna pitanja.\n\nS poštovanjem,\nAida Kovač, odjel prodaje\n(izmišljeno preduzeće)',
      [['u skladu s', 'in accordance with // gemäß // … uyarınca'], ['dostaviti', 'to submit|deliver // übermitteln|liefern // teslim etmek|iletmek'], ['ergonomski', 'ergonomic // ergonomisch // ergonomik'], ['uplata', 'payment (deposit) // die Einzahlung // ödeme|yatırma'], ['bez obaveze', 'without obligation // unverbindlich // yükümlülük olmadan']],
      [
        qi('Šta je svrha ovog dopisa?', ['ponuditi stolice i navesti uslove', 'reklamirati pokvarene stolice', 'otkazati narudžbu'], 0),
        qs('Koliki je količinski popust?', ['8 %', '30 %', '15 %'], 0),
        qs('Kada počinje rok isporuke?', ['od uplate avansa', 'od potpisa ugovora', 'od danas'], 0),
        qt('Kupac mora platiti cijeli iznos unaprijed.', 1),
        qv('„Franko Vaš ured“ znači da …', ['ponuđač plaća dostavu do ureda', 'kupac sam preuzima robu', 'roba se šalje u inostranstvo'], 0),
      ]),
    x: [
      C('specific_information', 'How long is the offer valid? // Wie lange gilt das Angebot? // Teklif ne kadar geçerli?', ['thirty days // dreißig Tage // otuz gün', 'three years // drei Jahre // üç yıl', '21 days // 21 Tage // 21 gün'], 0),
      I('complete_sentence', 'Complete: Na zahtjev Vam možemo dostaviti ___ stolice na testiranje. // Ergänze. // Tamamlayın.', 'uzorak'),
      C('main_idea', 'Which element makes the offer more attractive without obligation? // Was macht das Angebot unverbindlich attraktiver? // Teklifi yükümlülüksüz cazip kılan ne?', ['a free sample chair to test // ein Probestuhl zum Testen // denemek için ücretsiz numune sandalye', 'a higher price // ein höherer Preis // daha yüksek fiyat', 'a shorter warranty // eine kürzere Garantie // daha kısa garanti'], 0),
    ],
  },
  4: {
    i: 'Listen to an (invented) sales call. // Hör ein (erfundenes) Verkaufsgespräch. // (Uydurma) bir satış görüşmesi dinleyin.',
    r: 'kupac zakazati',
    v: [
      n('prodajni razgovor', 'm', 'prodajni razgovori', 'sales call|conversation // das Verkaufsgespräch // satış görüşmesi'),
      v('ne bih Vam oduzimao vrijeme', 'phrase', 'I won’t take up your time // ich will Ihnen keine Zeit stehlen // vaktinizi almayayım', { reg: 'formal' }),
    ],
    s: [
      s('Ne bih Vam oduzimao previše vremena – mogu li zakazati kratak sastanak?', 'I won’t take up too much of your time – may I schedule a short meeting? // Ich will Ihnen nicht zu viel Zeit stehlen – darf ich einen kurzen Termin vereinbaren? // Vaktinizi fazla almayayım – kısa bir toplantı ayarlayabilir miyim?', 'zakazati'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the result of the call? // Was ist das Ergebnis des Anrufs? // Görüşmenin sonucu ne?', ['a meeting is arranged for next week // ein Termin nächste Woche wird vereinbart // gelecek haftaya bir toplantı ayarlanıyor', 'an order is placed immediately // sofort wird bestellt // hemen sipariş veriliyor', 'the customer refuses // der Kunde lehnt ab // müşteri reddediyor'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor. – Dobar dan, Emir Halilović iz firme „Zelena kancelarija“. Da li razgovaram s gospođom Hodžić? – Da, izvolite. – Ne bih Vam oduzimao vrijeme. Nudimo reciklirani papir i kancelarijski materijal po povoljnim uslovima. Da li Vas to zanima? – Iskreno, imamo stalnog dobavljača. – Razumijem. Ipak, mogu li Vam poslati katalog i zakazati kratak sastanak od petnaest minuta, bez ikakve obaveze? – Dobro, pošaljite katalog. Može sastanak sljedeće srijede u deset. – Odlično, hvala Vam.' }),
      C('speaker_intention', 'How does the salesman react to the objection “we have a regular supplier”? // Wie reagiert der Verkäufer auf den Einwand? // Satıcı itiraza nasıl tepki veriyor?', ['he accepts it and suggests a short meeting without obligation // er akzeptiert und schlägt einen unverbindlichen Termin vor // kabul ediyor ve yükümlülüksüz kısa bir toplantı öneriyor', 'he insists aggressively // er drängt aggressiv // ısrarla zorluyor', 'he ends the call // er beendet das Gespräch // görüşmeyi bitiriyor'], 0, { a: 'Razumijem. Ipak, mogu li Vam poslati katalog i zakazati kratak sastanak od petnaest minuta, bez ikakve obaveze?' }),
      C('listen_select', 'When is the meeting? // Wann ist der Termin? // Toplantı ne zaman?', ['next Wednesday at ten // nächsten Mittwoch um zehn // gelecek çarşamba saat onda', 'tomorrow at ten // morgen um zehn // yarın saat onda', 'next Friday // nächsten Freitag // gelecek cuma'], 0, { a: 'Može sastanak sljedeće srijede u deset.' }),
      I('listen_type', I2.listen, 'Nudimo reciklirani papir po povoljnim uslovima.', { a: 'Nudimo reciklirani papir po povoljnim uslovima.' }),
    ],
  },
  5: {
    i: 'Negotiating a price: concessions and conditions. // Preisverhandlung: Zugeständnisse und Bedingungen. // Fiyat pazarlığı: tavizler ve koşullar.',
    r: 'pregovarati kompromis cijena ustupak',
    v: [
      v('pod uslovom da', 'phrase', 'on condition that // unter der Bedingung, dass // … şartıyla', { reg: 'formal' }),
      v('to je naša krajnja cijena', 'phrase', 'that’s our final price // das ist unser letzter Preis // bu son fiyatımız'),
      v('izaći u susret', 'phrase', 'to accommodate|meet halfway // entgegenkommen // yardımcı olmak|orta yolu bulmak'),
    ],
    d: dl('Pregovaranje o cijeni // Preisverhandlung // Fiyat pazarlığı', 'Mrs Hodžić (buyer) and Mrs Kovač (seller) negotiate the invented offer from lesson 3. // Verhandlung über das erfundene Angebot. // Uydurma teklif üzerine pazarlık.', [
      ['Hodžić', 'Vaša ponuda nam se dopada, ali cijena je iznad našeg budžeta. Možete li nam izaći u susret?', 'We like your offer, but the price is above our budget. Can you meet us halfway? // Ihr Angebot gefällt uns, aber der Preis liegt über unserem Budget. Können Sie uns entgegenkommen? // Teklifinizi beğendik ama fiyat bütçemizin üstünde. Bize yardımcı olabilir misiniz?'],
      ['Kovač', 'Razumijem. Ako biste naručili pedeset stolica umjesto četrdeset, popust bismo povećali na deset posto.', 'I understand. If you ordered fifty chairs instead of forty, we would increase the discount to ten per cent. // Verstehe. Bei fünfzig statt vierzig Stühlen würden wir den Rabatt auf zehn Prozent erhöhen. // Anlıyorum. Kırk yerine elli sandalye sipariş ederseniz indirimi yüzde ona çıkarırız.'],
      ['Hodžić', 'Pedeset nam ne treba. Ali mogli bismo platiti veći avans – recimo pola iznosa – pod uslovom da popust bude deset posto.', 'We don’t need fifty. But we could pay a bigger advance – say half – on condition that the discount is ten per cent. // Fünfzig brauchen wir nicht. Aber wir könnten eine höhere Anzahlung leisten – etwa die Hälfte –, unter der Bedingung, dass der Rabatt zehn Prozent beträgt. // Elliye ihtiyacımız yok. Ama indirimin yüzde on olması şartıyla daha yüksek avans – diyelim yarısını – ödeyebiliriz.'],
      ['Kovač', 'Moram to provjeriti s direktorom. Ako on pristane, bila bih spremna i rok isporuke skratiti na dvije sedmice.', 'I need to check that with the director. If he agrees, I’d also be ready to shorten the delivery time to two weeks. // Das muss ich mit dem Direktor klären. Wenn er zustimmt, könnte ich auch die Lieferfrist auf zwei Wochen verkürzen. // Bunu müdürle konuşmam gerek. Kabul ederse teslim süresini de iki haftaya indirmeye hazırım.'],
      ['Hodžić', 'To bi nam puno značilo. Kada mogu očekivati odgovor?', 'That would mean a lot to us. When can I expect an answer? // Das wäre uns viel wert. Wann kann ich mit einer Antwort rechnen? // Bu bizim için çok önemli olur. Ne zaman cevap bekleyebilirim?'],
      ['Kovač', 'Do sutra u podne Vam šaljem izmijenjenu ponudu.', 'I’ll send you a revised offer by noon tomorrow. // Bis morgen Mittag schicke ich Ihnen ein geändertes Angebot. // Yarın öğlene kadar size değiştirilmiş teklifi gönderirim.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What concession does the buyer offer? // Welches Zugeständnis macht die Käuferin? // Alıcı hangi tavizi veriyor?', ['a larger advance payment // eine höhere Anzahlung // daha yüksek avans', 'a larger order // eine größere Bestellung // daha büyük sipariş', 'a longer delivery time // eine längere Lieferfrist // daha uzun teslim süresi'], 0),
      C('dialogue_comprehension', 'Why can’t the seller agree immediately? // Warum kann die Verkäuferin nicht sofort zustimmen? // Satıcı neden hemen kabul edemiyor?', ['she has to check with the director // sie muss mit dem Direktor sprechen // müdürle konuşması gerekiyor', 'she doesn’t like the buyer // sie mag die Käuferin nicht // alıcıyı sevmiyor', 'the chairs are sold out // die Stühle sind ausverkauft // sandalyeler tükendi'], 0),
      Z('fill_blank', 'Spremni smo dati popust ___ uslovom da platite avans. :: pod,na,za', ['pod'], 'We’re ready to give a discount on condition that you pay an advance. // Wir geben Rabatt unter der Bedingung einer Anzahlung. // Avans ödemeniz şartıyla indirim yapmaya hazırız.'),
    ],
  },
  6: {
    i: 'Diplomatic language: “Bilo bi nam drago kad biste …”. // Diplomatische Sprache. // Diplomatik dil.',
    v: [
      v('bilo bi nam drago kad biste', 'phrase', 'we would be glad if you would // wir würden uns freuen, wenn Sie // … memnun oluruz', { reg: 'formal' }),
      v('nažalost, nismo u mogućnosti', 'phrase', 'unfortunately we are not able to // leider sind wir nicht in der Lage // maalesef … olanağımız yok', { reg: 'formal' }),
      v('da li biste bili ljubazni', 'phrase', 'would you be so kind // wären Sie so freundlich // … nazik olur musunuz', { reg: 'formal' }),
    ],
    s: [
      s('Bilo bi nam drago kad biste nam ponudu dostavili do petka.', 'We would be glad if you could send us the offer by Friday. // Wir würden uns freuen, wenn Sie uns das Angebot bis Freitag schicken könnten. // Teklifi cumaya kadar gönderirseniz memnun oluruz.', 'Bilo bi nam drago', { reg: 'formal' }),
      s('Nažalost, nismo u mogućnosti prihvatiti tako kratak rok isporuke.', 'Unfortunately we are not able to accept such a short delivery time. // Leider können wir eine so kurze Lieferfrist nicht akzeptieren. // Maalesef bu kadar kısa bir teslim süresini kabul etme olanağımız yok.', 'nismo u mogućnosti', { reg: 'formal' }),
    ],
    g: gn('bs-g-conditional-polite', 'Diplomatic requests and refusals soften with the conditional and impersonal forms: Bilo bi nam drago kad biste … (instead of Pošaljite!), Da li biste bili ljubazni da … , Molili bismo Vas da … Refusals: Nažalost, nismo u mogućnosti …, Bojim se da to trenutno ne možemo …, followed by an alternative: Ono što bismo mogli ponuditi je … Criticism: Čini se da je došlo do nesporazuma (not: Pogriješili ste). // Diplomatisch: Konditional und unpersönliche Formen; Absage + Alternative; Kritik indirekt. // Diplomatik: şart kipi ve kişisiz yapılar; ret + alternatif; eleştiri dolaylı.',
      [['Čini se da je došlo do nesporazuma oko roka isporuke.', 'There seems to have been a misunderstanding about the delivery time. // Es scheint ein Missverständnis bei der Lieferfrist gegeben zu haben. // Teslim süresi konusunda bir yanlış anlaşılma olmuş gibi görünüyor.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Diplomatic: “Pošaljite fakturu odmah!” → Bilo bi nam drago kad biste … // Diplomatisch: // Diplomatik:', 'Bilo bi nam drago kad biste nam poslali fakturu što prije.|Bilo bi nam drago kad biste poslali fakturu što prije.|Bilo bi nam drago kad biste nam poslali fakturu.'),
      I('sentence_transformation', 'Diplomatic criticism: “Pogriješili ste u fakturi.” → Čini se da je u fakturi došlo do … // Diplomatische Kritik: // Diplomatik eleştiri:', 'Čini se da je u fakturi došlo do greške.'),
      C('correct_sentence_selection', 'Which refusal is the most diplomatic? // Welche Absage ist am diplomatischsten? // En diplomatik ret hangisi?', ['Nažalost, nismo u mogućnosti dati veći popust, ali možemo ponuditi besplatnu dostavu.', 'Ne, nema popusta.', 'Vaš zahtjev je smiješan.'], 0),
      Z('verb_conjugation', 'Da li ___ (biti) ljubazni da nam pošaljete uzorak? :: biste,bi,bismo', ['biste'], 'Would you be so kind as to send us a sample? // Wären Sie so freundlich, uns ein Muster zu schicken? // Bize bir numune gönderme nezaketini gösterir misiniz?'),
    ],
  },
  7: {
    i: 'Culture: doing business in BiH. // Kultur: Geschäfte in BiH. // Kültür: BiH’de iş yapmak.',
    r: 'saradnja sastanak',
    v: [
      n('poslovna kultura', 'f', null, 'business culture // die Geschäftskultur // iş kültürü'),
      n('vizitka', 'f', 'vizitke', 'business card // die Visitenkarte // kartvizit'),
      n('lični kontakt', 'm', null, 'personal contact // der persönliche Kontakt // kişisel ilişki'),
      v('ugovoriti posao', 'phrase', 'to close a deal // ein Geschäft abschließen // anlaşma yapmak'),
    ],
    c: 'Many people who do business in Bosnia and Herzegovina say that personal relationships and trust play a big role: a deal is often prepared over coffee, and a first meeting may be more about getting to know each other than about numbers. A firm handshake, eye contact and the formal “Vi” with titles (gospodine, gospođo, or professional titles) are expected at first; people may switch to “ti” quickly, but it is better to wait until your partner offers it. Business cards are common. Hospitality is important, and refusing a coffee can seem cold. At the same time, BiH has many modern, international companies (for example in IT) whose style is more informal and fast. These are general observations, not rules – practices differ between companies, sectors and people. (To be checked by a reviewer.) // Viele, die in BiH Geschäfte machen, sagen, dass persönliche Beziehungen und Vertrauen wichtig sind: Geschäfte werden oft beim Kaffee vorbereitet, das erste Treffen dient eher dem Kennenlernen. Händedruck, Blickkontakt und „Vi“ mit Titeln werden anfangs erwartet; zum „ti“ wechselt man besser, wenn es angeboten wird. Visitenkarten sind üblich; einen Kaffee abzulehnen kann kühl wirken. Zugleich gibt es viele moderne, internationale Firmen (z. B. IT) mit lockererem Stil. Allgemeine Beobachtungen, keine Regeln. (Noch zu prüfen.) // BiH’de iş yapan birçok kişi kişisel ilişkilerin ve güvenin büyük rol oynadığını söylüyor: anlaşmalar çoğu zaman kahve eşliğinde hazırlanır, ilk toplantı rakamlardan çok tanışmaya yöneliktir. Başta sıkı bir el sıkışma, göz teması ve unvanlarla resmî “Vi” beklenir; “ti”ye karşı taraf önerince geçmek daha iyidir. Kartvizit yaygındır; kahveyi reddetmek soğuk görünebilir. Öte yandan BiH’de daha samimi ve hızlı bir üsluba sahip birçok modern, uluslararası şirket (örneğin BT’de) var. Bunlar genel gözlemlerdir, kural değil. (Gözden geçirilmelidir.)',
    s: [
      s('Prvi sastanak je često više upoznavanje nego pregovaranje.', 'The first meeting is often more getting to know each other than negotiating. // Das erste Treffen ist oft eher Kennenlernen als Verhandeln. // İlk toplantı çoğu zaman pazarlıktan çok tanışmadır.', 'upoznavanje'),
      s('Bez ličnog kontakta teško je ugovoriti veći posao.', 'Without personal contact it’s hard to close a bigger deal. // Ohne persönlichen Kontakt ist ein größeres Geschäft schwer abzuschließen. // Kişisel ilişki olmadan büyük bir anlaşma yapmak zor.', 'ličnog kontakta'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Kada je bolje preći na „ti“ s poslovnim partnerom?', ['kad partner to ponudi', 'odmah na početku', 'nikada'], 0, { p: 'Na prvom sastanku očekuje se obraćanje sa „Vi“. Mnogi brzo pređu na „ti“, ali bolje je sačekati da to partner ponudi.' }),
      C('appropriate_response', 'A business partner offers you coffee before the meeting. You … // Ein Partner bietet Kaffee an. Du … // İş ortağı toplantıdan önce kahve ikram ediyor. Siz …', ['Rado, hvala.', 'Ne, odmah da pređemo na cijene.', 'Ne pijem ništa s klijentima.'], 0),
      C('true_false', 'According to the note, all companies in BiH have the same business style. // Alle Firmen in BiH haben denselben Stil. // Nota göre BiH’deki tüm şirketlerin üslubu aynı.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write a formal business offer. // Schreib ein formelles Angebot. // Resmî bir teklif yazın.',
    r: 'garancija placanje',
    v: [
      v('u skladu s Vašim zahtjevom', 'phrase', 'in accordance with your request // gemäß Ihrer Anfrage // talebiniz doğrultusunda', { reg: 'formal' }),
      v('radujemo se saradnji', 'phrase', 'we look forward to working with you // wir freuen uns auf die Zusammenarbeit // işbirliğimizi dört gözle bekliyoruz', { reg: 'formal' }),
    ],
    s: [
      s('U skladu s Vašim zahtjevom, dostavljamo Vam izmijenjenu ponudu.', 'In accordance with your request, we are sending you a revised offer. // Gemäß Ihrer Anfrage übermitteln wir Ihnen ein geändertes Angebot. // Talebiniz doğrultusunda değiştirilmiş teklifimizi iletiyoruz.', 'U skladu s Vašim zahtjevom', { reg: 'formal' }),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Write a formal offer (150–190 words) from an invented company (e.g. catering for a conference, translation services, web design). Include: subject, salutation, reference to the enquiry, offer details (price, discount, delivery/deadline, payment terms, validity), one diplomatic sentence, closing. Mark prices as invented. // Schreib ein formelles Angebot (150–190 Wörter). // Resmî bir teklif yazın (150–190 kelime).', 150, 190,
        'Predmet: Ponuda za ketering – konferencija „Zeleni grad“\n\nPoštovani gospodine Mehmedoviću,\n\nzahvaljujemo na Vašem upitu od 5. maja. U skladu s Vašim zahtjevom, dostavljamo Vam ponudu za ketering za konferenciju sa 120 učesnika (cijene su izmišljene, primjer za vježbu):\n\n– jutarnja kafa i peciva: 6 KM po osobi\n– ručak (tri jela, uključujući vegetarijansku opciju): 22 KM po osobi\n– popodnevna pauza s voćem i sokovima: 5 KM po osobi\n– sve cijene su bez PDV-a\n– za više od 100 osoba odobravamo popust od 5 %\n– uslovi plaćanja: 30 % avansa, ostatak u roku od 15 dana nakon događaja\n\nPonuda važi do 31. maja. Bilo bi nam drago kad biste nam konačan broj učesnika javili najkasnije sedam dana prije konferencije, kako bismo mogli planirati nabavku.\n\nStojimo Vam na raspolaganju za sva pitanja i radujemo se saradnji.\n\nS poštovanjem,\nLejla Mujić\n(izmišljeno preduzeće „Okusi“)',
        ck2('formal', 'All offer details and a diplomatic sentence. // Alle Angebotsdetails und ein diplomatischer Satz. // Tüm teklif ayrıntıları ve diplomatik bir cümle.', 'Prices marked as invented. // Preise als erfunden markiert. // Fiyatlar uydurma olarak işaretli.', 'len'), { rubric: ['task', 'structure', 'formality', 'grammar'] }),
      C('appropriate_response', 'Which sentence best ends a business offer? // Welcher Satz beendet ein Angebot am besten? // Hangi cümle bir teklifi en iyi bitirir?', ['Radujemo se mogućoj saradnji.', 'Javite se ako hoćete.', 'Nadam se da ćete kupiti.'], 0),
    ],
  },
  9: {
    i: 'Give a short business presentation. // Halte eine kurze Geschäftspräsentation. // Kısa bir iş sunumu yapın.',
    r: 'trziste ciljna-grupa',
    v: [
      v('dozvolite da Vam predstavim', 'phrase', 'allow me to present to you // erlauben Sie mir, Ihnen vorzustellen // size … tanıtmama izin verin', { reg: 'formal' }),
    ],
    s: [
      s('Naša ciljna grupa su mala preduzeća koja tek ulaze na tržište.', 'Our target group is small companies that are just entering the market. // Unsere Zielgruppe sind kleine Firmen, die gerade in den Markt eintreten. // Hedef kitlemiz pazara yeni giren küçük işletmeler.', 'ciljna grupa'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Present an invented product or service to potential business partners in 2 minutes: introduction, problem, solution, target group, advantages, conditions, call to action. Formal register, no invented statistics presented as real. // Präsentiere ein erfundenes Produkt (2 Minuten). // Uydurma bir ürünü sunun (2 dakika).', m: 'Poštovane dame i gospodo, dozvolite da Vam predstavim „Raspored“ – izmišljenu aplikaciju za planiranje smjena u malim preduzećima. Mnoga mala preduzeća, kao pekare ili kafići, još uvijek prave raspored rada na papiru, što oduzima vrijeme i dovodi do grešaka. Naša aplikacija omogućava da se raspored napravi za nekoliko minuta, a zaposleni ga vide na telefonu i mogu zamijeniti smjenu jednim klikom. Ciljna grupa su preduzeća s pet do pedeset zaposlenih. Prvi mjesec korištenja je besplatan, a nakon toga nudimo mjesečnu pretplatu. Bilo bi nam drago kad biste aplikaciju isprobali u svom preduzeću. Hvala na pažnji – rado ću odgovoriti na pitanja.' }, { rubric: ['task', 'structure', 'formality', 'grammar'] }),
      C('appropriate_response', 'A partner asks a question you can’t answer. You say: // Ein Partner stellt eine Frage, die du nicht beantworten kannst. // Bir ortak yanıtlayamayacağınız bir soru soruyor.', ['Dobro pitanje – provjerit ću i javiti Vam se do sutra.', 'To nije važno.', 'Ne znam, nije moj posao.'], 0),
    ],
  },
  10: {
    i: 'Review: business vocabulary, letter formulas, diplomatic language. // Wiederholung: Geschäftswortschatz, Briefformeln, diplomatische Sprache. // Tekrar: iş kelimeleri, mektup kalıpları, diplomatik dil.',
    r: '*', xm: 6,
    s: [
      s('Nažalost, nismo u mogućnosti prihvatiti Vaše uslove, ali predlažemo kompromis.', 'Unfortunately we cannot accept your conditions, but we propose a compromise. // Leider können wir Ihre Bedingungen nicht annehmen, schlagen aber einen Kompromiss vor. // Maalesef koşullarınızı kabul edemiyoruz ama bir uzlaşma öneriyoruz.', 'predlažemo kompromis'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Dio iznosa koji se plaća unaprijed zove se ___.', ['avans', 'faktura', 'ustupak'], 0),
      I('sentence_transformation', 'Diplomatic: “Hoćemo popust.” → Bilo bi nam drago kad biste … // Diplomatisch: // Diplomatik:', 'Bilo bi nam drago kad biste nam odobrili popust.|Bilo bi nam drago kad biste nam dali popust.'),
      C('synonym_selection', 'faktura = ?', ['račun', 'ponuda', 'ugovor'], 0, { i: I2.syn }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Stojimo Vam na raspolaganju za sva dodatna pitanja.', { a: 'Stojimo Vam na raspolaganju za sva dodatna pitanja.' }),
      C('listen_select', 'What does the voicemail ask for? // Worum bittet die Sprachnachricht? // Sesli mesaj ne istiyor?', ['a corrected invoice // eine korrigierte Rechnung // düzeltilmiş fatura', 'a new catalogue // einen neuen Katalog // yeni katalog', 'a meeting on Monday // einen Termin am Montag // pazartesi toplantı'], 0, { i: LISTEN, a: 'Ovo je izmišljena poruka. Dobar dan, ovdje Amra Hodžić. Čini se da je u fakturi došlo do greške – popust nije obračunat. Da li biste bili ljubazni da nam pošaljete ispravljenu fakturu? Hvala.' }),
    ],
  },
};
