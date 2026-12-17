const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Complaining: words and phrases. // Şikâyet etmek: sözcükler ve kalıplar. // Žalba: riječi i izrazi.',
    v: [
      n('Beschwerde', 'f', 'die Beschwerden', 'complaint // şikâyet // žalba'),
      n('Reklamation', 'f', 'die Reklamationen', 'complaint about goods|return // ürün şikâyeti, iade // reklamacija'),
      vb('reklamieren', 'reklamiert|reklamierte|hat reklamiert', 'to complain about (goods) // ürün için şikâyette bulunmak // reklamirati'),
      vb('umtauschen', 'tauscht um|tauschte um|hat umgetauscht', 'to exchange (goods) // değiştirmek (ürün) // zamijeniti (robu)'),
      n('Erstattung', 'f', 'die Erstattungen', 'refund // geri ödeme // povrat novca'),
      n('Mangel', 'm', 'die Mängel', 'defect|shortage // kusur|eksiklik // nedostatak|mana'),
      w('enttäuscht', 'adjective', 'disappointed // hayal kırıklığına uğramış // razočaran'),
      w('beschädigt', 'adjective', 'damaged // hasarlı // oštećen'),
      n('Kundenservice', 'm', '(kein Plural)', 'customer service // müşteri hizmetleri // korisnička služba'),
      n('Quittung', 'f', 'die Quittungen', 'receipt // fiş, makbuz // račun|priznanica'),
    ],
    r: 'sich-beschweren kassenbon garantie',
    s: [
      s('Ich möchte diese Jacke reklamieren, der Reißverschluss ist kaputt.', 'I\'d like to return this jacket, the zip is broken. // Bu ceketi iade etmek istiyorum, fermuarı bozuk. // Želim reklamirati ovu jaknu, rajsfešlus je pokvaren.', 'reklamieren'),
      s('Das Paket kam beschädigt an.', 'The parcel arrived damaged. // Paket hasarlı geldi. // Paket je stigao oštećen.', 'beschädigt'),
      s('Ohne Quittung können wir die Ware leider nicht umtauschen.', 'Without a receipt we unfortunately can\'t exchange the goods. // Fiş olmadan ürünü maalesef değiştiremiyoruz. // Bez računa nažalost ne možemo zamijeniti robu.', 'Quittung'),
    ],
    x: [
      M('word_matching', [['die Erstattung', 'refund // geri ödeme // povrat novca'], ['umtauschen', 'to exchange // değiştirmek // zamijeniti'], ['der Mangel', 'defect // kusur // nedostatak'], ['die Quittung', 'receipt // fiş // račun']]),
      C('vocabulary_in_context', 'Die neue Waschmaschine hat einen ___: Sie verliert Wasser.', ['Mangel', 'Kundenservice', 'Erstattung'], 0),
      K('word_categorization', [['Problem', ['beschädigt', 'kaputt', 'zu spät geliefert']], ['Lösung', ['umtauschen', 'Geld zurück', 'reparieren']]]),
    ],
  },
  2: {
    i: 'At the customer service desk. // Müşteri hizmetleri masasında. // Na šalteru korisničke službe.',
    v: [n('Gutschein', 'm', 'die Gutscheine', 'voucher // hediye çeki // vaučer|poklon-bon'), w('Das kann doch nicht wahr sein!', 'phrase', 'That can\'t be true! // Bu doğru olamaz! // To ne može biti istina!', { id: 'das-kann-doch-nicht-wahr-sein' })],
    r: 'reklamation umtauschen quittung',
    d: dl('Beim Kundenservice // Müşteri hizmetlerinde // Na korisničkoj službi', 'Nermina returns a coffee machine to an electronics store. // Nermina bir elektronik mağazasına kahve makinesini iade ediyor. // Nermina vraća aparat za kafu u prodavnicu elektronike.', [
      ['Verkäufer', 'Guten Tag, was kann ich für Sie tun?', 'Good afternoon, what can I do for you? // İyi günler, sizin için ne yapabilirim? // Dobar dan, šta mogu učiniti za vas?'],
      ['Nermina', 'Ich habe diese Kaffeemaschine vor zwei Wochen hier gekauft. Seit gestern kommt nur noch lauwarmes Wasser heraus.', 'I bought this coffee machine here two weeks ago. Since yesterday only lukewarm water comes out. // Bu kahve makinesini iki hafta önce buradan aldım. Dünden beri sadece ılık su çıkıyor. // Kupila sam ovaj aparat za kafu ovdje prije dvije sedmice. Od juče izlazi samo mlaka voda.'],
      ['Verkäufer', 'Das tut mir leid. Haben Sie den Kassenbon dabei?', 'I\'m sorry. Do you have the receipt with you? // Üzgünüm. Fişiniz yanınızda mı? // Žao mi je. Imate li račun kod sebe?'],
      ['Nermina', 'Ja, hier. Ich hätte gern das Geld zurück.', 'Yes, here. I would like my money back. // Evet, burada. Paramı geri almak isterim. // Da, evo. Htjela bih povrat novca.'],
      ['Verkäufer', 'Bei einem Defekt schicken wir das Gerät normalerweise zuerst zur Reparatur. Das dauert etwa drei Wochen.', 'With a defect we normally send the device for repair first. That takes about three weeks. // Arıza durumunda cihazı normalde önce tamire göndeririz. Bu yaklaşık üç hafta sürer. // Kod kvara uređaj obično prvo šaljemo na popravak. To traje oko tri sedmice.'],
      ['Nermina', 'Drei Wochen ohne Kaffee? Das kann doch nicht wahr sein! Könnten Sie mir nicht wenigstens ein neues Gerät geben? Es ist ja ganz neu.', 'Three weeks without coffee? That can\'t be true! Couldn\'t you at least give me a new device? It\'s brand new after all. // Üç hafta kahvesiz mi? Bu olamaz! Hiç değilse bana yeni bir cihaz veremez misiniz? Daha yepyeni. // Tri sedmice bez kafe? To ne može biti istina! Zar mi ne biste mogli barem dati novi aparat? Pa potpuno je nov.'],
      ['Verkäufer', 'Einen Moment, ich frage meine Chefin … Gut, weil es weniger als 30 Tage sind, tauschen wir es um. Möchten Sie dasselbe Modell?', 'One moment, I\'ll ask my manager … Fine, because it\'s less than 30 days, we\'ll exchange it. Would you like the same model? // Bir dakika, müdürüme soruyorum… Tamam, 30 günden az olduğu için değiştiriyoruz. Aynı modeli mi istersiniz? // Trenutak, pitat ću šeficu … Dobro, pošto je manje od 30 dana, zamijenit ćemo ga. Želite li isti model?'],
      ['Nermina', 'Ehrlich gesagt hätte ich lieber das etwas teurere Modell. Ich würde den Unterschied natürlich bezahlen.', 'To be honest, I\'d prefer the slightly more expensive model. I would of course pay the difference. // Açıkçası biraz daha pahalı modeli tercih ederim. Farkı tabii ki öderim. // Iskreno, radije bih uzela malo skuplji model. Naravno, platila bih razliku.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist das Problem mit der Kaffeemaschine?', ['Es kommt nur lauwarmes Wasser heraus.', 'Sie macht zu viel Lärm.', 'Sie ist zu klein.'], 0),
      C('dialogue_comprehension', 'Warum bekommt Nermina ein neues Gerät?', ['weil sie es vor weniger als 30 Tagen gekauft hat', 'weil sie laut geworden ist', 'weil die Reparatur zu teuer ist'], 0),
      R('roleplay', 'Return a pair of shoes that broke after a week. // Bir hafta sonra bozulan bir çift ayakkabıyı iade edin. // Vratite cipele koje su se pokvarile nakon sedmicu dana.', [
        ['Verkäuferin', 'Guten Tag! Wie kann ich helfen?', 'Hello! How can I help? // Merhaba! Nasıl yardımcı olabilirim? // Dobar dan! Kako mogu pomoći?'],
        LT(['Ich möchte diese Schuhe reklamieren. Die Sohle hat sich nach einer Woche gelöst.', 'Schuhe kaputt, Geld!', 'Ich will diese Schuhe haben.'], 0),
        ['Verkäuferin', 'Oh. Haben Sie die Quittung?', 'Oh. Do you have the receipt? // Ah. Fişiniz var mı? // Oh. Imate li račun?'],
        LT(['Ja, hier ist sie. Ich hätte gern ein neues Paar oder mein Geld zurück.', 'Nein, aber egal.', 'Ja, ich hätte.'], 0),
      ]),
    ],
  },
  3: {
    i: 'Konjunktiv II past: Ich hätte das Hotel nicht buchen sollen. // Geçmiş Konjunktiv II: Ich hätte das Hotel nicht buchen sollen. // Konjunktiv II prošlosti: Ich hätte das Hotel nicht buchen sollen.',
    g: ['de-g-konjunktiv-ii-past', 'For unreal situations in the past (regret, missed chances, reproach), use hätte or wäre + past participle: Ich hätte früher buchen müssen … Wir wären lieber zu Hause geblieben. Verbs with sein in the perfect take wäre (gegangen, gefahren, geblieben), all others hätte. With modal verbs: hätte + infinitive + modal infinitive: Ich hätte das Hotel nicht buchen sollen. Du hättest mich anrufen können. // Geçmişteki gerçek dışı durumlar (pişmanlık, kaçırılan fırsat, sitem) için hätte veya wäre + ortaç kullanılır: Wir wären lieber zu Hause geblieben. Perfekt\'te sein alan fiiller wäre (gegangen, gefahren), diğerleri hätte alır. Modal fiillerle: hätte + mastar + modal mastar: Ich hätte das Hotel nicht buchen sollen. Du hättest mich anrufen können. // Za nestvarne situacije u prošlosti (žaljenje, propuštene prilike, prigovor) koristi se hätte ili wäre + particip: Wir wären lieber zu Hause geblieben. Glagoli sa sein u perfektu uzimaju wäre (gegangen, gefahren), ostali hätte. S modalnim glagolima: hätte + infinitiv + infinitiv modalnog: Ich hätte das Hotel nicht buchen sollen. Du hättest mich anrufen können.',
      [['Ich hätte die Bewertungen vorher lesen sollen.', 'I should have read the reviews beforehand. // Yorumları önceden okumalıydım. // Trebao sam prije pročitati recenzije.']]],
    v: [vb('bereuen', 'bereut|bereute|hat bereut', 'to regret // pişman olmak // žaliti (zbog nečega)')],
    r: 'buchen enttaeuscht',
    s: [
      s('Ich hätte das Hotel nicht buchen sollen.', 'I shouldn\'t have booked the hotel. // O oteli ayırtmamalıydım. // Nisam trebao rezervisati taj hotel.', 'hätte'),
      s('Wir wären lieber mit dem Zug gefahren.', 'We would rather have gone by train. // Trenle gitmeyi tercih ederdik. // Radije bismo išli vozom.', 'wären'),
      s('Du hättest mir sagen können, dass du später kommst!', 'You could have told me you were coming later! // Geç geleceğini bana söyleyebilirdin! // Mogao si mi reći da dolaziš kasnije!', 'hättest'),
    ],
    x: [
      Z('multiple_blanks', 'Ich ___ früher aufstehen sollen. Dann ___ ich den Bus nicht verpasst und ___ pünktlich gekommen.', [['hätte', ['hätte', 'wäre', 'würde']], ['hätte', ['hätte', 'wäre', 'habe']], ['wäre', ['wäre', 'hätte', 'bin']]]),
      K('word_categorization', [['hätte …', ['gegessen', 'gekauft', 'gewusst']], ['wäre …', ['gefahren', 'geblieben', 'gekommen']]]),
      I('sentence_transformation', 'Drücken Sie Bedauern aus: Ich habe nicht genug gelernt. → Ich hätte …', ['Ich hätte mehr lernen sollen.', 'Ich hätte mehr gelernt.', 'Ich hätte mehr lernen müssen.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Wir hätten das Auto mieten sollen.', 'Wir hätten das Auto gemietet sollen.', 'Wir wären das Auto mieten sollen.'], 0),
    ],
  },
  4: {
    i: 'Unreal conditions in the past: Wenn ich das gewusst hätte, … // Geçmişte gerçek dışı koşullar: Wenn ich das gewusst hätte, … // Nestvarni uslovi u prošlosti: Wenn ich das gewusst hätte, …',
    g: ['de-g-konjunktiv-ii-past', 'Unreal past conditions: Wenn + hätte/wäre + participle, hätte/wäre + participle: Wenn ich das gewusst hätte, wäre ich zu Hause geblieben. Without wenn, the verb comes first: Hätte ich das gewusst, … Wishes: Wenn ich doch nur früher gebucht hätte! Mixed: Wenn ich damals Deutsch gelernt hätte, hätte ich jetzt einen besseren Job (past condition, present result). // Geçmişte gerçek dışı koşul: Wenn + hätte/wäre + ortaç, hätte/wäre + ortaç: Wenn ich das gewusst hätte, wäre ich zu Hause geblieben. wenn olmadan fiil başa gelir: Hätte ich das gewusst, … Dilek: Wenn ich doch nur früher gebucht hätte! Karışık: Wenn ich damals Deutsch gelernt hätte, hätte ich jetzt einen besseren Job. // Nestvarni uslov u prošlosti: Wenn + hätte/wäre + particip, hätte/wäre + particip: Wenn ich das gewusst hätte, wäre ich zu Hause geblieben. Bez wenn glagol ide na početak: Hätte ich das gewusst, … Želja: Wenn ich doch nur früher gebucht hätte! Miješano: Wenn ich damals Deutsch gelernt hätte, hätte ich jetzt einen besseren Job.',
      [['Wenn das Wetter besser gewesen wäre, hätten wir am Strand gegrillt.', 'If the weather had been better, we would have had a barbecue on the beach. // Hava daha iyi olsaydı sahilde mangal yapardık. // Da je vrijeme bilo bolje, roštiljali bismo na plaži.']]],
    r: 'bereuen buchen',
    s: [
      s('Wenn ich das gewusst hätte, wäre ich zu Hause geblieben.', 'If I had known that, I would have stayed at home. // Bunu bilseydim evde kalırdım. // Da sam to znao, ostao bih kod kuće.', 'gewusst hätte'),
      s('Hätten wir früher gebucht, hätten wir ein besseres Zimmer bekommen.', 'If we had booked earlier, we would have got a better room. // Daha erken rezervasyon yapsaydık daha iyi bir oda alırdık. // Da smo ranije rezervisali, dobili bismo bolju sobu.', 'Hätten'),
      s('Wenn ich doch nur auf meine Mutter gehört hätte!', 'If only I had listened to my mother! // Keşke anneme kulak verseydim! // Da sam bar poslušao majku!', 'doch nur'),
    ],
    x: [
      I('sentence_transformation', 'Bilden Sie einen irrealen Bedingungssatz: Der Wecker hat nicht geklingelt. Ich bin zu spät gekommen.', ['Wenn der Wecker geklingelt hätte, wäre ich nicht zu spät gekommen.', 'Hätte der Wecker geklingelt, wäre ich nicht zu spät gekommen.']),
      Z('multiple_blanks', 'Wenn du mich ___ (fragen), ___ ich dir ___ (helfen).', [['gefragt hättest'], ['hätte'], ['geholfen']]),
      O('word_ordering', 'If it hadn\'t rained, we would have gone hiking. // Yağmur yağmasaydı yürüyüşe giderdik. // Da nije padala kiša, išli bismo planinariti.', 'Wenn || es || nicht || geregnet || hätte || , || wären || wir || wandern || gegangen'),
      C('mc_comprehension', '„Hätte ich das Angebot nur angenommen!" Was bedeutet das?', ['Ich habe das Angebot nicht angenommen und bereue es.', 'Ich nehme das Angebot jetzt an.', 'Ich habe das Angebot angenommen und bin froh.'], 0),
    ],
  },
  5: {
    i: 'A holiday from hell. // Cehennem gibi bir tatil. // Odmor iz pakla.',
    v: [n('Pauschalreise', 'f', 'die Pauschalreisen', 'package holiday // paket tur // paket-aranžman'), n('Reiseveranstalter', 'm', 'die Reiseveranstalter', 'tour operator // tur operatörü // turistička agencija|organizator putovanja'), n('Prospekt', 'm', 'die Prospekte', 'brochure // broşür // prospekt')],
    r: 'beschwerde enttaeuscht mangel',
    rd: rd('Der Horrorurlaub', 'story', `
Zwei Wochen Sonne, Strand und Erholung – das hatten sich Branka und Marko aus Graz für ihre Hochzeitsreise gewünscht. Sie buchten eine Pauschalreise nach Spanien: Hotel „Mar Azul", vier Sterne, Meerblick, All-inclusive.

Schon bei der Ankunft gab es die erste Überraschung. Statt eines Zimmers mit Meerblick bekamen sie eines mit Blick auf eine Baustelle. „Ab sieben Uhr morgens wurde dort gebohrt", erzählt Marko. „An Ausschlafen war nicht zu denken."

Der Pool, der im Prospekt so schön ausgesehen hatte, war wegen Reparaturarbeiten geschlossen. Das Essen am Buffet war oft kalt, und zweimal wurde Branka nach dem Abendessen schlecht. Der Strand war nicht „direkt am Hotel", wie es im Katalog stand, sondern zwanzig Minuten zu Fuß entfernt – über eine stark befahrene Straße.

„Wir hätten die Bewertungen im Internet lesen sollen", sagt Branka heute. „Dann hätten wir gewusst, dass das Hotel seit Monaten eine Baustelle ist."

Nach der Rückkehr schrieben die beiden einen Beschwerdebrief an den Reiseveranstalter. Sie listeten alle Mängel auf und schickten Fotos mit. Nach sechs Wochen kam die Antwort: Der Veranstalter erstattete ihnen 30 Prozent des Reisepreises. „Das macht den Urlaub nicht besser", meint Marko. „Aber immerhin haben sie den Fehler zugegeben."

Ihr Tipp: Mängel immer sofort vor Ort bei der Reiseleitung melden und mit Fotos dokumentieren. Und: Wenn sie gewusst hätten, wie viel Ärger es gibt, wären sie lieber zu Hause geblieben – am Grazer Schlossberg ist es nämlich auch schön.`,
      [['die Hochzeitsreise', 'honeymoon // balayı // medeni mjesec'], ['bohren', 'to drill // delmek // bušiti'], ['stark befahren', 'busy (road) // yoğun trafikli // prometan'], ['zugeben', 'to admit // kabul etmek, itiraf etmek // priznati'], ['vor Ort', 'on site // yerinde // na licu mjesta'], ['die Reiseleitung', 'tour guide/rep // tur rehberliği // vodič|predstavnik agencije']],
      [
        q('main_idea', 'Worum geht es im Text?', ['um eine schlechte Hochzeitsreise und die Beschwerde danach', 'um ein schönes Hotel in Spanien', 'um eine Hochzeit in Graz'], 0),
        q('specific_information', 'Wie weit war der Strand wirklich entfernt?', ['zwanzig Minuten zu Fuß', 'direkt am Hotel', 'zwei Kilometer mit dem Bus'], 0),
        q('specific_information', 'Wie viel Geld haben sie zurückbekommen?', ['30 Prozent des Reisepreises', 'den ganzen Reisepreis', 'nichts'], 0),
        TF('Branka und Marko haben die Mängel sofort vor Ort gemeldet.', false),
        q('contextual_vocabulary', '„An Ausschlafen war nicht zu denken." bedeutet:', ['Man konnte nicht lange schlafen.', 'Man durfte nicht an Schlaf denken.', 'Sie haben sehr gut geschlafen.'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Was hätten Branka und Marko anders machen sollen? Schreiben Sie einen Satz mit „hätten … sollen".', ['Sie hätten die Bewertungen lesen sollen.', 'Sie hätten die Bewertungen im Internet lesen sollen.', 'Sie hätten die Mängel sofort melden sollen.']),
      M('match_headings', [['Absatz 2', 'Ein Zimmer mit Lärm'], ['Absatz 3', 'Pool, Essen und Strand'], ['Absatz 5', 'Die Antwort des Veranstalters'], ['Absatz 6', 'Tipps für andere Reisende']]),
    ],
  },
  6: {
    i: 'A complaint on the phone. // Telefonda şikâyet. // Žalba telefonom.',
    g: ['de-g-konjunktiv-ii-past', 'Listen for hätte/wäre + participle in the complaint: Das Paket hätte am Montag kommen sollen. Wenn Sie mich informiert hätten, … // Şikâyette hätte/wäre + ortaça dikkat edin: Das Paket hätte am Montag kommen sollen. // Obratite pažnju na hätte/wäre + particip u žalbi: Das Paket hätte am Montag kommen sollen.',
      [['Die Lieferung hätte schon letzte Woche kommen sollen.', 'The delivery should have come last week. // Teslimat geçen hafta gelmiş olmalıydı. // Isporuka je trebala stići još prošle sedmice.']]],
    v: [n('Bestellnummer', 'f', 'die Bestellnummern', 'order number // sipariş numarası // broj narudžbe'), n('Lieferung', 'f', 'die Lieferungen', 'delivery // teslimat // isporuka')],
    r: 'reklamation kundenservice erstattung',
    d: dl('Reklamation am Telefon // Telefonda şikâyet // Reklamacija telefonom', 'Ömer calls an online furniture shop. // Ömer bir çevrimiçi mobilya mağazasını arıyor. // Ömer zove online prodavnicu namještaja.', [
      ['Mitarbeiterin', 'Möbelwelt Kundenservice, mein Name ist Schäfer. Wie kann ich Ihnen helfen?', 'Möbelwelt customer service, my name is Schäfer. How can I help you? // Möbelwelt müşteri hizmetleri, adım Schäfer. Size nasıl yardımcı olabilirim? // Möbelwelt korisnička služba, moje ime je Schäfer. Kako vam mogu pomoći?'],
      ['Ömer', 'Guten Tag, Ömer Şahin. Ich habe vor drei Wochen ein Sofa bestellt, Bestellnummer 4471-B. Es hätte letzten Freitag geliefert werden sollen, aber es ist nichts gekommen.', 'Good afternoon, Ömer Şahin. I ordered a sofa three weeks ago, order number 4471-B. It should have been delivered last Friday, but nothing came. // İyi günler, Ömer Şahin. Üç hafta önce bir kanepe sipariş ettim, sipariş numarası 4471-B. Geçen cuma teslim edilmesi gerekiyordu ama hiçbir şey gelmedi. // Dobar dan, Ömer Şahin. Prije tri sedmice naručio sam kauč, broj narudžbe 4471-B. Trebao je biti isporučen prošlog petka, ali ništa nije stiglo.'],
      ['Mitarbeiterin', 'Einen Moment … Ja, ich sehe es. Leider gab es ein Problem beim Hersteller. Das Sofa kommt erst in vier Wochen.', 'One moment … Yes, I see it. Unfortunately there was a problem at the manufacturer. The sofa won\'t arrive for another four weeks. // Bir dakika… Evet, görüyorum. Maalesef üreticide bir sorun olmuş. Kanepe ancak dört hafta sonra gelecek. // Trenutak … Da, vidim. Nažalost, bio je problem kod proizvođača. Kauč stiže tek za četiri sedmice.'],
      ['Ömer', 'Vier Wochen? Ich habe extra einen Tag Urlaub genommen und den ganzen Tag gewartet! Wenn Sie mich informiert hätten, hätte ich ganz normal arbeiten können.', 'Four weeks? I took a day off specially and waited all day! If you had informed me, I could have worked as normal. // Dört hafta mı? Özellikle bir gün izin aldım ve bütün gün bekledim! Bana haber verseydiniz normal şekilde çalışabilirdim. // Četiri sedmice? Posebno sam uzeo slobodan dan i čekao cijeli dan! Da ste me obavijestili, mogao sam normalno raditi.'],
      ['Mitarbeiterin', 'Das tut mir wirklich leid. Sie hätten eigentlich eine E-Mail bekommen sollen. Als Entschuldigung kann ich Ihnen einen Gutschein über 50 Euro anbieten.', 'I\'m really sorry. You should actually have received an email. As an apology I can offer you a 50-euro voucher. // Gerçekten çok üzgünüm. Aslında size bir e-posta gitmesi gerekiyordu. Özür olarak size 50 Euro\'luk bir hediye çeki önerebilirim. // Zaista mi je žao. Trebali ste zapravo dobiti mail. Kao izvinjenje mogu vam ponuditi vaučer od 50 eura.'],
      ['Ömer', 'Ein Gutschein hilft mir nicht viel. Ich hätte lieber die Lieferkosten zurück – das waren 79 Euro.', 'A voucher doesn\'t help me much. I\'d rather have the delivery costs back – that was 79 euros. // Hediye çeki bana pek yardımcı olmaz. Teslimat ücretini geri almayı tercih ederim – 79 Euro idi. // Vaučer mi ne pomaže mnogo. Radije bih vratio troškove dostave – to je bilo 79 eura.'],
      ['Mitarbeiterin', 'Verstehe. Ich leite das an meine Teamleitung weiter. Sie bekommen bis Mittwoch eine schriftliche Antwort.', 'I understand. I\'ll pass this on to my team leader. You\'ll get a written answer by Wednesday. // Anlıyorum. Bunu ekip liderime ileteceğim. Çarşambaya kadar yazılı bir cevap alacaksınız. // Razumijem. Proslijedit ću to svojoj voditeljici tima. Do srijede ćete dobiti pisani odgovor.'],
    ]),
    x: [
      C('extended_listening', 'Wann hätte das Sofa geliefert werden sollen?', ['letzten Freitag', 'vor drei Wochen', 'in vier Wochen'], 0),
      C('extended_listening', 'Was möchte Ömer statt des Gutscheins?', ['die Lieferkosten zurück', 'ein anderes Sofa', 'einen Rabatt von 50 Prozent'], 0),
      I('listen_type', 'Wie hoch waren die Lieferkosten? (in Euro)', ['79', '79 Euro']),
      Z('listen_complete', 'Wenn Sie mich informiert ___, ___ ich ganz normal arbeiten können.', [['hätten'], ['hätte']], null, { audio: 'Wenn Sie mich informiert hätten, hätte ich ganz normal arbeiten können.' }),
    ],
  },
  7: {
    i: 'Consumer rights. // Tüketici hakları. // Prava potrošača.',
    v: [
      n('Verbraucher', 'm', 'die Verbraucher', 'consumer // tüketici // potrošač', { f: 'Verbraucherin' }),
      n('Widerrufsrecht', 'n', '(kein Plural)', 'right of withdrawal // cayma hakkı // pravo na odustanak'),
      n('Gewährleistung', 'f', '(kein Plural)', 'statutory warranty // yasal garanti // zakonska garancija'),
      vb('zurückschicken', 'schickt zurück|schickte zurück|hat zurückgeschickt', 'to send back // geri göndermek // vratiti (poštom)'),
      n('Frist', 'f', 'die Fristen', 'deadline|period // süre // rok'),
      n('Verbraucherzentrale', 'f', 'die Verbraucherzentralen', 'consumer advice centre // tüketici danışma merkezi // centar za zaštitu potrošača'),
    ],
    r: 'garantie erstattung umtauschen',
    s: [
      s('Bei Online-Käufen haben Sie ein Widerrufsrecht von 14 Tagen.', 'For online purchases you have a 14-day right of withdrawal. // Çevrimiçi alışverişlerde 14 günlük cayma hakkınız var. // Kod online kupovine imate pravo na odustanak od 14 dana.', 'Widerrufsrecht'),
      s('Die gesetzliche Gewährleistung gilt zwei Jahre.', 'The statutory warranty applies for two years. // Yasal garanti iki yıl geçerlidir. // Zakonska garancija važi dvije godine.', 'Gewährleistung'),
      s('Wenn der Händler nicht reagiert, hilft die Verbraucherzentrale.', 'If the retailer doesn\'t respond, the consumer advice centre can help. // Satıcı tepki vermezse tüketici danışma merkezi yardım eder. // Ako trgovac ne reaguje, pomaže centar za zaštitu potrošača.', 'Verbraucherzentrale'),
    ],
    c: 'In the EU, online purchases can be returned within 14 days without giving reasons (Widerrufsrecht). The legal warranty (Gewährleistung) of 2 years is different from the voluntary manufacturer\'s guarantee (Garantie). Switzerland has no general right of withdrawal for online shopping. // AB\'de çevrimiçi alışverişler 14 gün içinde gerekçesiz iade edilebilir (Widerrufsrecht). 2 yıllık yasal garanti (Gewährleistung), üreticinin gönüllü garantisinden (Garantie) farklıdır. İsviçre\'de çevrimiçi alışveriş için genel bir cayma hakkı yoktur. // U EU se online kupovina može vratiti u roku od 14 dana bez obrazloženja (Widerrufsrecht). Zakonska garancija (Gewährleistung) od 2 godine razlikuje se od dobrovoljne garancije proizvođača (Garantie). Švicarska nema opće pravo na odustanak za online kupovinu.',
    x: [
      M('definition_matching', [['das Widerrufsrecht', 'Man kann online gekaufte Ware innerhalb von 14 Tagen zurückgeben.'], ['die Gewährleistung', 'Der Verkäufer muss zwei Jahre für Mängel haften.'], ['die Verbraucherzentrale', 'eine Organisation, die Kunden berät'], ['die Frist', 'die Zeit, bis wann man etwas tun muss']]),
      C('scenario_decision', 'Sie haben online ein Kleid gekauft. Es gefällt Ihnen nicht, ist aber nicht kaputt. Es ist 10 Tage her. Was können Sie tun?', ['Ich nutze das Widerrufsrecht und schicke es zurück.', 'Nichts, weil es nicht kaputt ist.', 'Ich gehe zur Polizei.'], 0),
      I('vocabulary_recall', 'Wie heißt die Person, die Produkte kauft und benutzt?', ['der Verbraucher', 'Verbraucher', 'die Verbraucherin']),
    ],
  },
  8: {
    i: 'Writing a letter of complaint. // Şikâyet mektubu yazmak. // Pisanje žalbe.',
    g: ['de-g-konjunktiv-ii-past', 'In a complaint letter, Konjunktiv II past expresses what should have happened: Laut Katalog hätte das Zimmer Meerblick haben sollen. Ich hätte erwartet, dass … Wenn man uns informiert hätte, … // Şikâyet mektubunda geçmiş Konjunktiv II olması gerekeni ifade eder: Laut Katalog hätte das Zimmer Meerblick haben sollen. Ich hätte erwartet, dass … // U žalbi konjunktiv II prošlosti izražava šta je trebalo biti: Laut Katalog hätte das Zimmer Meerblick haben sollen. Ich hätte erwartet, dass …',
      [['Ich hätte erwartet, dass Sie mich rechtzeitig informieren.', 'I would have expected you to inform me in good time. // Beni zamanında bilgilendirmenizi beklerdim. // Očekivao bih da me na vrijeme obavijestite.']]],
    r: 'beschwerde mangel erstattung reiseveranstalter frist',
    x: [
      W('formal_email', 'Write a letter of complaint to a tour operator (100–130 words) about a holiday that was not as described: describe 2–3 problems, say what you had expected (Konjunktiv II past), demand a partial refund and set a deadline. // Bir tur operatörüne, anlatıldığı gibi olmayan bir tatil hakkında şikâyet mektubu yazın (100–130 sözcük): 2–3 sorunu anlatın, ne beklediğinizi söyleyin (geçmiş Konjunktiv II), kısmi iade talep edin ve süre verin. // Napišite žalbu turističkoj agenciji (100–130 riječi) o odmoru koji nije bio kako je opisano: opišite 2–3 problema, recite šta ste očekivali (konjunktiv II prošlosti), zatražite djelimični povrat novca i postavite rok.', 100, 130, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Beschwerde – Pauschalreise Hotel „Mar Azul", 3.–17. Juni, Buchungsnummer 55821\n\nSehr geehrte Damen und Herren,\n\nvom 3. bis 17. Juni haben meine Frau und ich bei Ihnen eine Pauschalreise nach Spanien gemacht. Leider entsprach der Urlaub nicht Ihrer Beschreibung.\n\nLaut Katalog hätte unser Zimmer Meerblick haben sollen. Stattdessen blickten wir auf eine Baustelle, auf der ab 7 Uhr gearbeitet wurde. Außerdem war der Pool die ganze Zeit geschlossen, und der Strand lag nicht „direkt am Hotel", sondern 20 Minuten entfernt. Ich hätte erwartet, dass Sie uns vor der Reise über die Bauarbeiten informieren.\n\nAus diesen Gründen fordere ich eine Erstattung von 40 Prozent des Reisepreises. Fotos lege ich bei. Bitte antworten Sie mir bis zum 15. Juli.\n\nMit freundlichen Grüßen\nMarko Perić',
        ['subject with booking number // rezervasyon numaralı konu // predmet s brojem rezervacije', '2–3 problems // 2–3 sorun // 2–3 problema', 'Konjunktiv II past', 'clear demand and deadline // açık talep ve süre // jasan zahtjev i rok', 'formal style // resmî üslup // formalan stil'].map((x) => (x.includes(' // ') ? x : x + ' // ' + x + ' // ' + x))),
      O('sentence_ordering', 'Bringen Sie die Teile des Beschwerdebriefs in die richtige Reihenfolge.', 'Sehr geehrte Damen und Herren, || am 3. Mai habe ich bei Ihnen einen Laptop bestellt. || Leider war das Gerät bei der Lieferung beschädigt. || Ich hätte erwartet, dass die Ware besser verpackt ist. || Bitte schicken Sie mir bis zum 20. Mai ein neues Gerät. || Mit freundlichen Grüßen'),
    ],
  },
  9: {
    i: 'Staying polite but firm. // Kibar ama kararlı olmak. // Biti pristojan, ali odlučan.',
    g: ['de-g-konjunktiv-ii-present', 'Konjunktiv II makes complaints polite without being weak: Ich hätte gern … / Könnten Sie bitte … / Ich würde Sie bitten, … / Wäre es möglich, dass …? Combine with clear statements: Das akzeptiere ich nicht. // Konjunktiv II şikâyetleri zayıf göstermeden kibar yapar: Ich hätte gern … / Könnten Sie bitte … / Ich würde Sie bitten, … / Wäre es möglich, dass …? Net ifadelerle birleştirin: Das akzeptiere ich nicht. // Konjunktiv II čini žalbe pristojnim, a ne slabim: Ich hätte gern … / Könnten Sie bitte … / Ich würde Sie bitten, … / Wäre es möglich, dass …? Kombinujte s jasnim izjavama: Das akzeptiere ich nicht.',
      [['Ich würde Sie bitten, das Problem bis Freitag zu lösen.', 'I would ask you to solve the problem by Friday. // Sorunu cumaya kadar çözmenizi rica ederim. // Zamolio bih vas da riješite problem do petka.']]],
    v: [w('bestimmt', 'adjective', 'firm|certain // kararlı|kesin // odlučan|siguran'), w('Das akzeptiere ich nicht.', 'phrase', 'I don\'t accept that. // Bunu kabul etmiyorum. // To ne prihvatam.', { id: 'das-akzeptiere-ich-nicht' })],
    r: 'beschwerde reklamation',
    x: [
      K('word_categorization', [['höflich und bestimmt', ['Könnten Sie mir bitte erklären, warum …?', 'Ich würde Sie bitten, das zu prüfen.', 'Das akzeptiere ich so nicht.']], ['zu unhöflich', ['Sie sind total inkompetent!', 'Das ist mir egal, machen Sie das sofort!', 'So ein Mist!']], ['zu schwach', ['Ach, ist schon okay …', 'Vielleicht, wenn es keine Umstände macht …', 'Egal, dann nicht.']]]),
      R('interactive_conversation', 'Your hotel room is dirty and the air conditioning doesn\'t work. Complain at reception – politely but firmly. // Otel odanız kirli ve klima çalışmıyor. Resepsiyonda kibar ama kararlı bir şekilde şikâyet edin. // Hotelska soba je prljava, a klima ne radi. Požalite se na recepciji – pristojno, ali odlučno.', [
        ['Rezeption', 'Guten Abend! Ist alles in Ordnung mit Ihrem Zimmer?', 'Good evening! Is everything all right with your room? // İyi akşamlar! Odanızla ilgili her şey yolunda mı? // Dobro veče! Je li sve u redu sa sobom?'],
        LT(['Leider nicht. Das Bad ist schmutzig, und die Klimaanlage funktioniert nicht.', 'Alles schlecht! Furchtbar!', 'Ja, ja, alles gut.'], 0),
        ['Rezeption', 'Oh, das tut mir leid. Ich schicke morgen früh jemanden.', 'Oh, I\'m sorry. I\'ll send someone tomorrow morning. // Ah, üzgünüm. Yarın sabah birini göndereceğim. // Oh, žao mi je. Poslat ću nekoga sutra ujutro.'],
        LT(['Das ist mir leider zu spät. Könnten Sie uns bitte heute noch ein anderes Zimmer geben?', 'Okay, kein Problem.', 'Morgen? Sie sind ja verrückt!'], 0),
        ['Rezeption', 'Hm, wir sind fast ausgebucht …', 'Hm, we\'re almost fully booked … // Hm, neredeyse tamamen doluyuz… // Hm, skoro smo popunjeni …'],
        LT(['Ich verstehe. Trotzdem würde ich Sie bitten, eine Lösung zu finden. Bei 35 Grad können wir so nicht schlafen.', 'Dann eben nicht.', 'Ich will den Chef!'], 0),
      ]),
      P('repeat_sentence', { text: 'Ich würde Sie bitten, das Problem bis morgen zu lösen.' }),
    ],
  },
  10: {
    i: 'Review: complaints and Konjunktiv II. // Tekrar: şikâyetler ve Konjunktiv II. // Ponavljanje: žalbe i konjunktiv II.',
    r: 'beschwerde reklamation reklamieren umtauschen erstattung mangel quittung widerrufsrecht gewaehrleistung verbraucherzentrale bereuen pauschalreise',
    x: [
      Z('multiple_blanks', 'Wenn ich die Quittung nicht verloren ___, ___ ich die Jacke umtauschen können. Ich ___ besser aufpassen sollen!', [['hätte', ['hätte', 'wäre', 'würde']], ['hätte', ['hätte', 'wäre', 'würde']], ['hätte', ['hätte', 'wäre', 'habe']]]),
      I('sentence_transformation', 'Irrealer Satz: Wir sind nicht pünktlich losgefahren. Wir haben den Flug verpasst.', ['Wenn wir pünktlich losgefahren wären, hätten wir den Flug nicht verpasst.', 'Wären wir pünktlich losgefahren, hätten wir den Flug nicht verpasst.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Wenn ich das gewusst hätte, wäre ich nicht gekommen.', 'Wenn ich das gewusst wäre, hätte ich nicht gekommen.', 'Wenn ich das wissen hätte, wäre ich nicht kommen.'], 0),
      W('text_correction', 'Find and correct the 4 mistakes. // 4 hatayı bulun ve düzeltin. // Pronađite i ispravite 4 greške.', 20, 60, ['grammar'],
        'Sehr geehrte Damen und Herren, das Paket hätte am Montag kommen sollen. Wenn Sie mich informiert hätten, wäre ich nicht zu Hause geblieben. Ich hätte gern mein Geld zurück.',
        ['hätte … sollen', 'hätten, not wären // wären değil hätten // hätten, ne wären', 'wäre … geblieben', 'hätte gern'].map((x) => (x.includes(' // ') ? x : x + ' // ' + x + ' // ' + x)), { source: 'Sehr geehrte Damen und Herren, das Paket wäre am Montag kommen sollen. Wenn Sie mich informiert wären, hätte ich nicht zu Hause geblieben. Ich würde gern mein Geld zurück.' }),
      P('answer_spoken_question', { q: 'Worüber haben Sie sich zuletzt beschwert? Was ist passiert?', model: 'Ich habe mich letzten Monat beim Internetanbieter beschwert, weil das Internet eine Woche nicht funktioniert hat. Ich hätte erwartet, dass sie schneller reagieren.' }),
    ],
  },
};
