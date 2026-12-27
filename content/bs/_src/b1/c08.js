// B1 c08 Putopisi – Travel stories
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Travel problems: lost luggage, delayed flights, theft, customs … // Reiseprobleme: verlorenes Gepäck, Verspätungen, Diebstahl, Zoll … // Seyahat sorunları: kayıp bagaj, rötar, hırsızlık, gümrük …',
    r: 'na-vrijeme',
    v: [
      v('izgubljen', 'adjective', 'lost // verloren // kayıp'),
      vb('ukrasti', 'ukradem,ukradu,ukrao', 'to steal // stehlen // çalmak'),
      v('odgođen', 'adjective', 'postponed|delayed // verschoben // ertelenmiş'),
      n('carina', 'f', 'carine', 'customs // der Zoll // gümrük'),
      n('granični prelaz', 'm', 'granični prelazi', 'border crossing // der Grenzübergang // sınır kapısı'),
      n('putno osiguranje', 'n', 'putna osiguranja', 'travel insurance // die Reiseversicherung // seyahat sigortası'),
      n('nadoknada', 'f', 'nadoknade', 'compensation|refund // die Entschädigung // tazminat'),
      vb('prijaviti nestanak', 'prijavim nestanak,prijave nestanak,prijavio nestanak', 'to report a loss // einen Verlust melden // kaybı bildirmek'),
      n('presjedanje', 'n', 'presjedanja', 'change (of trains/planes)|transfer // das Umsteigen // aktarma'),
    ],
    s: [
      s('Prtljag mi se izgubio pri presjedanju u Istanbulu.', 'My luggage got lost during the transfer in Istanbul. // Mein Gepäck ist beim Umsteigen in Istanbul verloren gegangen. // Bagajım İstanbul’daki aktarmada kayboldu.', 'presjedanju'),
      s('Let je odgođen zbog magle.', 'The flight has been delayed because of fog. // Der Flug wurde wegen Nebel verschoben. // Uçuş sis nedeniyle ertelendi.', 'odgođen'),
      s('Na granici smo čekali dva sata.', 'We waited at the border for two hours. // Wir haben an der Grenze zwei Stunden gewartet. // Sınırda iki saat bekledik.', 'granici'),
      s('U tramvaju su mi ukrali novčanik.', 'My wallet was stolen on the tram. // In der Straßenbahn wurde mir die Geldbörse gestohlen. // Tramvayda cüzdanımı çaldılar.', 'ukrali'),
    ],
    xa: 'o1 t0',
    x: [
      M('word_matching', [['carina', 'customs // Zoll // gümrük'], ['nadoknada', 'compensation // Entschädigung // tazminat'], ['presjedanje', 'transfer // Umsteigen // aktarma'], ['odgođen', 'postponed // verschoben // ertelenmiş']]),
      C('vocabulary_in_context', 'Srećom, imala sam putno ___, pa sam dobila novac nazad. // … // …', ['osiguranje', 'presjedanje', 'carinu'], 0),
      C('scenario_decision', 'Your suitcase didn’t arrive in Sarajevo. What do you do first? // Dein Koffer ist nicht in Sarajevo angekommen. Was tust du zuerst? // Bavulunuz Saraybosna’ya gelmedi. İlk ne yaparsınız?', ['Report the loss at the lost-luggage desk at the airport. // Den Verlust am Gepäckschalter melden. // Havalimanındaki kayıp bagaj gişesine bildirmek.', 'Go home and wait. // Nach Hause fahren und warten. // Eve gidip beklemek.', 'Buy a new suitcase. // Einen neuen Koffer kaufen. // Yeni bavul almak.'], 0),
    ],
  },
  2: {
    i: 'Mehmet and Elif cross the border by car on their way to Bosnia. // Mehmet und Elif fahren mit dem Auto über die Grenze nach Bosnien. // Mehmet ve Elif arabayla Bosna’ya giderken sınırı geçiyor.',
    v: [
      n('policajka', 'f', 'policajke', 'policewoman // die Polizistin // kadın polis', { n: 'Male: policajac. // Männlich: policajac. // Erkek: policajac.' }),
      n('saobraćajna dozvola', 'f', 'saobraćajne dozvole', 'vehicle registration document // der Fahrzeugschein // ruhsat'),
      n('zelena karta', 'f', 'zelene karte', 'green card (car insurance) // die Grüne Versicherungskarte // yeşil kart (araç sigortası)'),
      vb('prijaviti', 'prijavim,prijave,prijavio', 'to declare (at customs)|to report // anmelden|verzollen // beyan etmek|bildirmek', { id: 'prijaviti-declare' }),
    ],
    d: dl('At the border // An der Grenze // Sınırda', 'A border crossing on the way to Bosnia and Herzegovina. // Ein Grenzübergang auf dem Weg nach Bosnien und Herzegowina. // Bosna-Hersek yolunda bir sınır kapısı.', [
      ['Policajka', 'Dobar dan. Pasoše, molim. Odakle dolazite?', 'Good afternoon. Passports, please. Where are you coming from? // Guten Tag. Pässe, bitte. Woher kommen Sie? // İyi günler. Pasaportlar lütfen. Nereden geliyorsunuz?'],
      ['Mehmet', 'Dobar dan. Iz Turske, vozimo već dva dana.', 'Good afternoon. From Turkey, we’ve been driving for two days. // Guten Tag. Aus der Türkei, wir fahren schon seit zwei Tagen. // İyi günler. Türkiye’den, iki gündür yoldayız.'],
      ['Policajka', 'Koliko dugo ostajete u Bosni i Hercegovini i koji je razlog posjete?', 'How long are you staying in Bosnia and Herzegovina, and what is the purpose of the visit? // Wie lange bleiben Sie in Bosnien und Herzegowina, und was ist der Zweck des Besuchs? // Bosna-Hersek’te ne kadar kalacaksınız ve ziyaretin amacı ne?'],
      ['Elif', 'Deset dana, turistički. Idemo u Sarajevo i Mostar, a imamo i prijatelje u Tuzli.', 'Ten days, as tourists. We’re going to Sarajevo and Mostar, and we also have friends in Tuzla. // Zehn Tage, als Touristen. Wir fahren nach Sarajevo und Mostar und haben auch Freunde in Tuzla. // On gün, turistik. Saraybosna ve Mostar’a gidiyoruz, Tuzla’da da arkadaşlarımız var.'],
      ['Policajka', 'Saobraćajnu dozvolu i zelenu kartu za auto, molim.', 'The vehicle registration and the green card for the car, please. // Fahrzeugschein und Grüne Karte für das Auto, bitte. // Aracın ruhsatı ve yeşil kartı lütfen.'],
      ['Mehmet', 'Izvolite. Zelenu kartu smo bili zaboravili kod kuće, ali smo je na sreću dobili mejlom i isprintali u hotelu.', 'Here you are. We had forgotten the green card at home, but luckily we got it by email and printed it at the hotel. // Bitte. Die Grüne Karte hatten wir zu Hause vergessen, aber zum Glück haben wir sie per Mail bekommen und im Hotel ausgedruckt. // Buyurun. Yeşil kartı evde unutmuştuk ama neyse ki e-postayla aldık ve otelde çıktısını aldık.'],
      ['Carinik', 'Imate li nešto za prijaviti? Veće količine novca, cigareta?', 'Do you have anything to declare? Large amounts of money, cigarettes? // Haben Sie etwas zu verzollen? Größere Geldbeträge, Zigaretten? // Beyan edecek bir şeyiniz var mı? Yüksek miktarda para, sigara?'],
      ['Elif', 'Ne, samo lične stvari i malo turskog čaja i lokuma za prijatelje.', 'No, just personal things and a little Turkish tea and Turkish delight for friends. // Nein, nur persönliche Sachen und etwas türkischen Tee und Lokum für Freunde. // Hayır, sadece kişisel eşyalar ve arkadaşlar için biraz Türk çayı ve lokum.'],
      ['Policajka', 'U redu. Sretan put i ugodan boravak!', 'All right. Have a good trip and a pleasant stay! // In Ordnung. Gute Reise und einen angenehmen Aufenthalt! // Tamam. İyi yolculuklar ve hoş bir konaklama!'],
    ]),
    x: [
      C('dialogue_comprehension', 'How long will Mehmet and Elif stay? // Wie lange bleiben Mehmet und Elif? // Mehmet ve Elif ne kadar kalacak?', ['ten days // zehn Tage // on gün', 'two days // zwei Tage // iki gün', 'a month // einen Monat // bir ay'], 0),
      C('dialogue_comprehension', 'What had they forgotten at home? // Was hatten sie zu Hause vergessen? // Evde neyi unutmuşlardı?', ['the green card // die Grüne Karte // yeşil kartı', 'their passports // ihre Pässe // pasaportlarını', 'the tea // den Tee // çayı'], 0),
      C('true_false', 'Elif has something to declare at customs. // Elif muss beim Zoll etwas anmelden. // Elif’in gümrükte beyan edeceği bir şey var.', TF, 1),
      R('roleplay', 'You are at the border. Answer the police officer’s questions. // Du bist an der Grenze. Beantworte die Fragen der Polizistin. // Sınırdasınız. Polisin sorularını cevaplayın.', [
        ['Policajka', 'Koji je razlog vaše posjete?', 'What is the purpose of your visit? // Was ist der Zweck Ihres Besuchs? // Ziyaretinizin amacı nedir?'],
        ['Ti', '…', true],
        ['Policajka', 'Gdje ćete odsjesti?', 'Where will you stay? // Wo werden Sie übernachten? // Nerede kalacaksınız?'],
        ['Ti', '…', true],
        ['Policajka', 'Imate li nešto za prijaviti?', 'Do you have anything to declare? // Haben Sie etwas zu verzollen? // Beyan edecek bir şeyiniz var mı?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  3: {
    i: 'The pluperfect: bio sam otišao – something had happened before another past event. // Das Plusquamperfekt: bio sam otišao. // Miş’li geçmişin geçmişi: bio sam otišao.',
    r: 'vec',
    v: [
      v('prije toga', 'phrase', 'before that // davor // ondan önce'),
      vb('stići', 'stignem,stignu,stigao', 'to arrive|to make it // ankommen|es schaffen // varmak|yetişmek', { id: 'stici-b1' }),
    ],
    s: [
      s('Kad smo stigli na stanicu, voz je već bio otišao.', 'When we arrived at the station, the train had already left. // Als wir am Bahnhof ankamen, war der Zug schon abgefahren. // İstasyona vardığımızda tren çoktan gitmişti.', 'bio otišao'),
      s('Pasoš sam bila ostavila u hotelu, pa sam se morala vratiti.', 'I had left my passport at the hotel, so I had to go back. // Ich hatte meinen Pass im Hotel gelassen, also musste ich zurück. // Pasaportumu otelde bırakmıştım, bu yüzden geri dönmem gerekti.', 'bila ostavila', { alt: ['Pasoš sam bio ostavio u hotelu, pa sam se morao vratiti.'] }),
      s('Nikad prije toga nisam bio u Hercegovini.', 'I had never been to Herzegovina before that. // Davor war ich nie in der Herzegowina gewesen. // Ondan önce hiç Hersek’te bulunmamıştım.', 'prije toga', { alt: ['Nikad prije toga nisam bila u Hercegovini.'] }),
    ],
    g: gn('bs-g-pluperfect-intro', 'The pluperfect (pluskvamperfekat) = perfekat of biti + l-participle: bio sam otišao / bila sam otišla, bio je stigao, bili smo zaboravili. It marks an action that was completed before another past action: Kad smo stigli, voz je već bio otišao. In everyday speech the plain perfekat with već is often used instead (voz je već otišao), so at B1 you mainly need to recognise it. // Plusquamperfekt = Perfekt von biti + l-Partizip: bio sam otišao. Es zeigt Vorzeitigkeit in der Vergangenheit. Im Alltag oft durch Perfekt + već ersetzt; auf B1 vor allem erkennen. // Pluskvamperfekat = biti’nin perfekatı + l-ortacı: bio sam otišao. Geçmişteki bir olaydan önce bitmiş eylemi gösterir. Günlük dilde çoğu zaman već + perfekat kullanılır; B1’de özellikle tanımak yeterlidir.',
      [['Kad je počela kiša, mi smo već bili ušli u muzej.', 'When the rain started, we had already gone into the museum. // Als der Regen begann, waren wir schon ins Museum gegangen. // Yağmur başladığında biz çoktan müzeye girmiştik.']]),
    xa: 'o0 t2',
    x: [
      C('tense_selection', 'Which action happened first? “Kad je Emir nazvao, Amra je već bila zaspala.” // Was geschah zuerst? // Hangisi önce oldu?', ['Amra fell asleep. // Amra schlief ein. // Amra uyudu.', 'Emir called. // Emir rief an. // Emir aradı.', 'at the same time // gleichzeitig // aynı anda'], 0),
      Z('verb_conjugation', 'Kad smo došli u restoran, kuhinja se već ___ ___ (zatvoriti).', ['bila', 'zatvorila'], 'When we came to the restaurant, the kitchen had already closed. // Als wir ins Restaurant kamen, hatte die Küche schon geschlossen. // Restorana geldiğimizde mutfak çoktan kapanmıştı.', { i: FORM }),
      I('sentence_transformation', 'Rewrite in everyday style (perfekat + već): “Film je bio počeo.” → // Alltagssprachlich (Perfekt + već): // Günlük dille (perfekat + već):', 'Film je već počeo.|Film je već bio počeo.'),
      C('correct_sentence_selection', WHICH, ['Bili smo zaboravili ključeve.', 'Bili smo zaboraviti ključeve.', 'Smo bili zaboravili ključeve.'], 0),
    ],
  },
  4: {
    i: 'Read a travelogue through Herzegovina. // Lies einen Reisebericht durch die Herzegowina. // Hersek’i anlatan bir gezi yazısı okuyun.',
    r: 'putopis',
    v: [
      n('izvor', 'm', 'izvori', 'spring (water source)|source // die Quelle // kaynak', { id: 'izvor-spring' }),
      n('tvrđava', 'f', 'tvrđave', 'fortress // die Festung // kale'),
      v('oduševljen', 'adjective', 'thrilled|delighted // begeistert // hayran|çok memnun'),
      n('slap', 'm', 'slapovi', 'waterfall // der Wasserfall // şelale', { n: 'Synonym: vodopad. // Synonym: vodopad. // Eş anlamlısı: vodopad.' }),
      v('šutjeti', 'verb', 'to be silent // schweigen // susmak'),
      v('penjati se', 'verb', 'to climb // klettern|hinaufsteigen // tırmanmak'),
      v('izvirati', 'verb', 'to spring (river) // entspringen // doğmak (nehir)'),
    ],
    rd: rd('Three days in Herzegovina // Drei Tage in der Herzegowina // Hersek’te üç gün', 'story',
      'Prije ovog putovanja Hercegovinu sam poznavala samo s razglednica. Moj prijatelj Tarik mi je bio rekao da je ljeti tamo jako vruće, ali nisam mislila da će biti toliko vruće!\n\nPrvi dan smo proveli u Mostaru. Gledali smo kako mladići skaču sa Starog mosta u Neretvu i jeli smo ćevape u jednoj maloj bašti. Navečer je grad bio pun turista, ali kad su se ugasila svjetla prodavnica, ulice su postale mirne i čarobne.\n\nDrugog dana smo otišli u Blagaj, gdje rijeka Buna izvire ispod visoke stijene. Pored izvora stoji stara tekija. Sjedili smo uz vodu, pili kahvu i šutjeli – to je bilo najljepše jutro cijelog putovanja.\n\nTreći dan je bio rezerviran za Počitelj i slapove Kravice. Penjali smo se do stare tvrđave u Počitelju, a pogled na Neretvu nam je oduzeo dah. Popodne smo se kupali ispod slapova. Voda je bila hladna, ali smo bili oduševljeni.\n\nKad smo se vratili u Sarajevo, shvatila sam da sam vidjela samo mali dio Hercegovine. Sigurno ću se vratiti.',
      'Before this trip I had known Herzegovina only from postcards. My friend Tarik had told me that it is very hot there in summer, but I didn’t think it would be that hot!\n\nWe spent the first day in Mostar. We watched young men jump from the Old Bridge into the Neretva and ate ćevapi in a small garden. In the evening the town was full of tourists, but when the shop lights went out, the streets became quiet and magical.\n\nOn the second day we went to Blagaj, where the river Buna springs from beneath a high rock. Next to the spring stands an old tekke (dervish lodge). We sat by the water, drank coffee and were silent – that was the most beautiful morning of the whole trip.\n\nThe third day was reserved for Počitelj and the Kravice waterfalls. We climbed up to the old fortress in Počitelj, and the view of the Neretva took our breath away. In the afternoon we swam beneath the waterfalls. The water was cold, but we were thrilled.\n\nWhen we returned to Sarajevo, I realised that I had seen only a small part of Herzegovina. I will certainly come back. // Vor dieser Reise kannte ich die Herzegowina nur von Postkarten. Mein Freund Tarik hatte mir gesagt, dass es dort im Sommer sehr heiß ist, aber ich dachte nicht, dass es so heiß sein würde!\n\nDen ersten Tag verbrachten wir in Mostar. Wir sahen zu, wie junge Männer von der Alten Brücke in die Neretva sprangen, und aßen Ćevapi in einem kleinen Garten. Abends war die Stadt voller Touristen, aber als die Lichter der Läden ausgingen, wurden die Straßen ruhig und zauberhaft.\n\nAm zweiten Tag fuhren wir nach Blagaj, wo der Fluss Buna unter einem hohen Felsen entspringt. Neben der Quelle steht eine alte Tekke (Derwischkloster). Wir saßen am Wasser, tranken Kaffee und schwiegen – das war der schönste Morgen der ganzen Reise.\n\nDer dritte Tag war für Počitelj und die Kravice-Wasserfälle reserviert. Wir stiegen zur alten Festung in Počitelj hinauf, und der Blick auf die Neretva raubte uns den Atem. Nachmittags badeten wir unter den Wasserfällen. Das Wasser war kalt, aber wir waren begeistert.\n\nAls wir nach Sarajevo zurückkehrten, wurde mir klar, dass ich nur einen kleinen Teil der Herzegowina gesehen hatte. Ich komme ganz sicher wieder. // Bu geziden önce Hersek’i sadece kartpostallardan tanıyordum. Arkadaşım Tarik bana yazın orada çok sıcak olduğunu söylemişti ama bu kadar sıcak olacağını düşünmemiştim!\n\nİlk günü Mostar’da geçirdik. Gençlerin Eski Köprü’den Neretva’ya atlayışını izledik ve küçük bir bahçede ćevapi yedik. Akşam şehir turistlerle doluydu ama dükkânların ışıkları sönünce sokaklar sakin ve büyülü bir hâl aldı.\n\nİkinci gün Buna nehrinin yüksek bir kayanın altından çıktığı Blagaj’a gittik. Kaynağın yanında eski bir tekke duruyor. Suyun kenarında oturup kahve içtik ve sustuk – bütün gezinin en güzel sabahıydı.\n\nÜçüncü gün Počitelj ve Kravice şelaleleri içindi. Počitelj’deki eski kaleye tırmandık, Neretva manzarası nefesimizi kesti. Öğleden sonra şelalelerin altında yüzdük. Su soğuktu ama hayran kaldık.\n\nSaraybosna’ya döndüğümüzde Hersek’in sadece küçük bir kısmını gördüğümü fark ettim. Mutlaka geri döneceğim.',
      [
        q('specific_information', 'Where does the river Buna spring? // Wo entspringt die Buna? // Buna nehri nerede doğuyor?', ['in Blagaj, beneath a rock // in Blagaj, unter einem Felsen // Blagaj’da, bir kayanın altında', 'in Mostar // in Mostar // Mostar’da', 'at Kravice // bei Kravice // Kravice’de'], 0),
        q('mc_comprehension', 'What was the most beautiful moment for the author? // Was war für die Autorin der schönste Moment? // Yazar için en güzel an neydi?', ['the morning by the spring in Blagaj // der Morgen an der Quelle in Blagaj // Blagaj’da kaynak başındaki sabah', 'swimming at Kravice // Baden bei Kravice // Kravice’de yüzmek', 'the evening in Mostar // der Abend in Mostar // Mostar’daki akşam'], 0),
        q('true_false', 'The author had been to Herzegovina many times before. // Die Autorin war schon oft in der Herzegowina. // Yazar daha önce Hersek’e birçok kez gitmişti.', TF, 1),
        q('contextual_vocabulary', '“oduzeo nam je dah” means … // „oduzeo nam je dah“ bedeutet … // “oduzeo nam je dah” … demek.', ['it took our breath away // es raubte uns den Atem // nefesimizi kesti', 'we were tired // wir waren müde // yorulduk', 'it was boring // es war langweilig // sıkıcıydı'], 0),
      ],
      [['razglednica', 'postcard // die Postkarte // kartpostal'], ['izvirati', 'to spring (river) // entspringen // doğmak (nehir)'], ['tekija', 'tekke (dervish lodge) // die Tekke // tekke'], ['šutjeti', 'to be silent // schweigen // susmak'], ['penjati se', 'to climb // klettern|hinaufsteigen // tırmanmak']]),
    x: [
      O('sentence_ordering', 'Put the trip in order. // Ordne die Reise. // Geziyi sıralayın.', 'Gledali smo skokove sa Starog mosta. || Pili smo kahvu na izvoru Bune. || Popeli smo se na tvrđavu u Počitelju. || Kupali smo se ispod slapova Kravice.'),
      I('complete_sentence', 'Find the pluperfect in the text and complete: “Tarik mi je bio ___ …” // Finde das Plusquamperfekt: // Metindeki pluskvamperfekat’ı bulun:', 'rekao'),
    ],
  },
  5: {
    i: 'Listen to a tour guide in Počitelj (simplified, general information). // Hör einen Reiseführer in Počitelj. // Počitelj’de bir rehberi dinleyin.',
    v: [
      n('vodič', 'm', 'vodiči', 'guide (person) // der Reiseführer (Person) // rehber (kişi)', { id: 'vodic-person' }),
      n('sahat-kula', 'f', 'sahat-kule', 'clock tower // der Uhrturm // saat kulesi'),
      n('umjetnička kolonija', 'f', null, 'artists’ colony // die Künstlerkolonie // sanatçı kolonisi'),
    ],
    s: [
      s('Pratite me, molim vas, idemo prema tvrđavi.', 'Follow me, please, we’re going towards the fortress. // Folgen Sie mir bitte, wir gehen zur Festung. // Lütfen beni takip edin, kaleye doğru gidiyoruz.', 'Pratite me'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the guide recommend at the end? // Was empfiehlt der Führer am Ende? // Rehber sonunda ne öneriyor?', ['to climb up to the tower for the view // zum Turm hinaufsteigen wegen der Aussicht // manzara için kuleye çıkmak', 'to swim in the Neretva // in der Neretva schwimmen // Neretva’da yüzmek', 'to buy paintings // Bilder kaufen // tablo almak'], 0, { i: LISTEN, a: 'Dobro došli u Počitelj! Ovo malo mjesto na Neretvi ima dugu historiju. Tvrđavu iznad nas su gradili još u srednjem vijeku, a u osmanskom periodu su izgrađeni džamija, hamam i sahat-kula. Prije više decenija ovdje je osnovana umjetnička kolonija, pa su slikari dolazili iz cijele bivše Jugoslavije. Sad imate slobodno pola sata. Moj savjet: popnite se do kule na vrhu. Staze su strme i kamene, zato pazite, ali pogled na dolinu Neretve je nezaboravan.' }),
      C('listen_select', 'Which buildings are from the Ottoman period? // Welche Gebäude stammen aus osmanischer Zeit? // Hangi yapılar Osmanlı döneminden?', ['a mosque, a hammam and a clock tower // eine Moschee, ein Hamam und ein Uhrturm // bir cami, bir hamam ve bir saat kulesi', 'a church and a school // eine Kirche und eine Schule // bir kilise ve bir okul', 'a bridge and a hotel // eine Brücke und ein Hotel // bir köprü ve bir otel'], 0, { i: LISTEN, a: 'Tvrđavu iznad nas su gradili još u srednjem vijeku, a u osmanskom periodu su izgrađeni džamija, hamam i sahat-kula.' }),
      Z('listen_complete', 'Staze su ___ i kamene, zato ___.', ['strme', 'pazite'], 'The paths are steep and stony, so be careful. // Die Wege sind steil und steinig, also passen Sie auf. // Yollar dik ve taşlı, o yüzden dikkat edin.', { i: LISTEN, a: 'Staze su strme i kamene, zato pazite.' }),
      C('listen_select', 'How much free time do the tourists have? // Wie viel Freizeit haben die Touristen? // Turistlerin ne kadar serbest zamanı var?', ['half an hour // eine halbe Stunde // yarım saat', 'two hours // zwei Stunden // iki saat', 'ten minutes // zehn Minuten // on dakika'], 0, { i: LISTEN, a: 'Sad imate slobodno pola sata.' }),
    ],
  },
  6: {
    i: 'Old towns of Bosnia and Herzegovina: Počitelj, Jajce, Travnik. // Alte Städte in BiH: Počitelj, Jajce, Travnik. // Bosna-Hersek’in eski şehirleri: Počitelj, Jajce, Travnik.',
    v: [
      n('stari grad', 'm', 'stari gradovi', 'old town|old fortress // die Altstadt|die alte Burg // eski şehir|eski kale'),
      n('vezir', 'm', 'veziri', 'vizier // der Wesir // vezir'),
      n('ušće', 'n', 'ušća', 'confluence|river mouth // die Mündung // nehir ağzı|birleşme yeri'),
    ],
    c: 'Many small historic towns in Bosnia and Herzegovina are worth a visit. Počitelj is a stone town on the Neretva with a fortress and buildings from the Ottoman period. Jajce is known for the waterfall where the Pliva flows into the Vrbas, and for its medieval fortress. Travnik was for a long time the seat of the Bosnian viziers in the Ottoman period; the writer Ivo Andrić was born there. In such towns the term “stari grad” can mean both the old part of town and the old fortress above it. // Viele kleine historische Städte in BiH lohnen einen Besuch. Počitelj ist eine Steinstadt an der Neretva mit Festung und Bauten aus osmanischer Zeit. Jajce ist bekannt für den Wasserfall, wo die Pliva in den Vrbas mündet, und für seine mittelalterliche Festung. Travnik war in osmanischer Zeit lange Sitz der bosnischen Wesire; der Schriftsteller Ivo Andrić wurde dort geboren. „Stari grad“ kann die Altstadt oder die alte Burg darüber bedeuten. // Bosna-Hersek’te birçok küçük tarihî şehir görülmeye değer. Počitelj, Neretva kıyısında, kalesi ve Osmanlı dönemi yapılarıyla taş bir kasabadır. Jajce, Pliva’nın Vrbas’a döküldüğü şelalesi ve Orta Çağ kalesiyle bilinir. Travnik, Osmanlı döneminde uzun süre Bosna vezirlerinin merkeziydi; yazar İvo Andriç orada doğdu. “Stari grad” hem şehrin eski kısmı hem de üstündeki eski kale anlamına gelebilir.',
    s: [
      s('U Jajcu se Pliva ulijeva u Vrbas.', 'In Jajce the Pliva flows into the Vrbas. // In Jajce mündet die Pliva in den Vrbas. // Jajce’de Pliva Vrbas’a dökülür.', 'ulijeva'),
      s('Travnik je bio sjedište bosanskih vezira.', 'Travnik was the seat of the Bosnian viziers. // Travnik war der Sitz der bosnischen Wesire. // Travnik Bosna vezirlerinin merkeziydi.', 'vezira'),
    ],
    xa: 't0',
    x: [
      M('word_matching', [['Jajce', 'waterfall where the Pliva meets the Vrbas // Wasserfall der Pliva in den Vrbas // Pliva’nın Vrbas’a döküldüğü şelale'], ['Travnik', 'seat of the viziers, birthplace of Ivo Andrić // Sitz der Wesire, Geburtsort von Ivo Andrić // vezirlerin merkezi, Andriç’in doğum yeri'], ['Počitelj', 'stone town with a fortress on the Neretva // Steinstadt mit Festung an der Neretva // Neretva kıyısında kaleli taş kasaba']]),
      C('short_reading', 'What can “stari grad” mean? // Was kann „stari grad“ bedeuten? // “stari grad” ne anlama gelebilir?', ['the old part of town or the old fortress // die Altstadt oder die alte Burg // şehrin eski kısmı ya da eski kale', 'only a new town // nur eine neue Stadt // sadece yeni bir şehir', 'a museum // ein Museum // bir müze'], 0, { p: 'Kad u Jajcu ili Travniku kažu „idemo na Stari grad“, obično misle na staru tvrđavu iznad grada. U Sarajevu ili Mostaru „stari grad“ je stari dio grada s čaršijom.' }),
      W('open_question', 'Describe an old town in your country that you would recommend (40–60 words). // Beschreibe eine Altstadt in deinem Land (40–60 Wörter). // Ülkenizde tavsiye edeceğiniz eski bir şehri anlatın (40–60 kelime).', 40, 60,
        'Preporučila bih Safranbolu u Turskoj. To je mali grad sa starim drvenim kućama iz osmanskog perioda. Ulice su uske i kamene, a ima i stari hamam i čaršija. Najljepše je ujesen, kad nema puno turista.', ck('task', 'len'), { rubric: ['task', 'vocabulary'] }),
    ],
  },
  7: {
    i: 'Accommodation: guesthouse, campsite, holiday flat, rural tourism … // Unterkunft: Pension, Campingplatz, Ferienwohnung … // Konaklama: pansiyon, kamp, tatil dairesi …',
    v: [
      n('pansion', 'm', 'pansioni', 'guesthouse|B&B // die Pension // pansiyon'),
      n('apartman', 'm', 'apartmani', 'holiday flat|apartment // die Ferienwohnung // apart daire'),
      n('hostel', 'm', 'hosteli', 'hostel // das Hostel // hostel'),
      n('seosko domaćinstvo', 'n', 'seoska domaćinstva', 'farm stay|rural guesthouse // der Bauernhof (Urlaub) // köy evi (kırsal turizm)'),
      v('doručak uključen', 'phrase', 'breakfast included // Frühstück inklusive // kahvaltı dahil'),
      n('domaćica', 'f', 'domaćice', 'hostess|landlady // die Gastgeberin // ev sahibesi', { id: 'domacica-b1' }),
      vb('odsjesti', 'odsjednem,odsjednu,odsjeo', 'to stay (at a hotel) // absteigen|übernachten // konaklamak'),
      v('u blizini', 'phrase', 'nearby|in the vicinity // in der Nähe // yakınında'),
    ],
    s: [
      s('Odsjeli smo u jednom malom pansionu u blizini Starog mosta.', 'We stayed in a small guesthouse near the Old Bridge. // Wir sind in einer kleinen Pension in der Nähe der Alten Brücke abgestiegen. // Eski Köprü yakınlarında küçük bir pansiyonda kaldık.', 'Odsjeli'),
      s('U seoskom domaćinstvu smo jeli domaći sir i pitu.', 'At the farm stay we ate homemade cheese and pita. // Auf dem Bauernhof aßen wir hausgemachten Käse und Pita. // Köy evinde ev yapımı peynir ve börek yedik.', 'seoskom domaćinstvu'),
      s('Cijena je trideset maraka po noćenju, doručak uključen.', 'The price is thirty marks per night, breakfast included. // Der Preis ist dreißig Mark pro Nacht, Frühstück inklusive. // Fiyat gecelik otuz mark, kahvaltı dahil.', 'doručak uključen'),
    ],
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['cheap // günstig // ucuz', ['hostel', 'kamp']], ['private, with a kitchen // privat, mit Küche // özel, mutfaklı', ['apartman']], ['traditional, in the country // traditionell, auf dem Land // geleneksel, kırsalda', ['seosko domaćinstvo', 'pansion']]]),
      C('vocabulary_in_context', 'Domaćica je rekla da je ___ uključen u cijenu. // … // …', ['doručak', 'pansion', 'apartman'], 0),
      C('appropriate_response', RESP('Gdje ste odsjeli u Sarajevu?'), ['U jednom apartmanu na Baščaršiji.', 'Sjedio sam na stolici.', 'Odsjeli smo autobusom.'], 0),
    ],
  },
  8: {
    i: 'Write a travel blog post. // Schreib einen Reiseblog-Beitrag. // Bir seyahat blog yazısı yazın.',
    r: 'objava',
    v: [
      v('vrijedi posjetiti', 'phrase', 'worth visiting // einen Besuch wert // ziyaret etmeye değer'),
    ],
    s: [
      s('Ako ste u blizini, Jajce svakako vrijedi posjetiti.', 'If you’re nearby, Jajce is definitely worth a visit. // Wenn Sie in der Nähe sind, ist Jajce auf jeden Fall einen Besuch wert. // Yakındaysanız Jajce mutlaka ziyaret etmeye değer.', 'vrijedi posjetiti'),
    ],
    xa: 't0',
    x: [
      W('description', 'Write a blog post (120–150 words) about a trip (real or imagined) in Bosnia and Herzegovina or elsewhere: where you went, where you stayed, one problem that happened, the best moment, a recommendation. Use the perfekat and at least one pluperfect. // Schreib einen Blogbeitrag (120–150 Wörter) über eine Reise: wohin, Unterkunft, ein Problem, schönster Moment, Empfehlung. Perfekt und mindestens ein Plusquamperfekt. // Bir gezi hakkında blog yazısı yazın (120–150 kelime): nereye gittiniz, nerede kaldınız, bir sorun, en güzel an, bir öneri. Perfekat ve en az bir pluskvamperfekat kullanın.', 120, 150,
        'Vikend u Jajcu\nProšlog vikenda smo Emir i ja konačno otišli u Jajce. Odsjeli smo u malom pansionu u blizini starog grada; domaćica nam je svako jutro pravila uštipke za doručak.\nPrvi dan je počeo loše: kad smo stigli na autobusku stanicu u Sarajevu, autobus je već bio otišao! Morali smo čekati sljedeći dva sata, pa smo u Jajce stigli tek popodne.\nAli sve smo zaboravili kad smo vidjeli vodopad. Pliva pada pravo u Vrbas, a ljudi stoje na mostu i fotografišu. Navečer smo se popeli na tvrđavu i gledali zalazak sunca – to je bio najljepši trenutak putovanja.\nMoja preporuka: ostanite barem dvije noći i obavezno posjetite Plivska jezera i mlinice. Jajce svakako vrijedi posjetiti!',
        ck('past', 'At least one pluperfect (bio otišao …). // Mindestens ein Plusquamperfekt. // En az bir pluskvamperfekat.', 'A problem, a best moment and a recommendation. // Ein Problem, ein Highlight, eine Empfehlung. // Bir sorun, en güzel an ve bir öneri.', 'len'), { rubric: ['task', 'grammar', 'vocabulary', 'coherence'] }),
    ],
  },
  9: {
    i: 'Recommend a place to visit. // Einen Ort empfehlen. // Gezilecek bir yer önerin.',
    v: [
      vb('preporučiti', 'preporučim,preporuče,preporučio', 'to recommend (pf.) // empfehlen // tavsiye etmek', { id: 'preporuciti-b1' }),
      v('obavezno', 'adverb', 'definitely|be sure to // unbedingt // mutlaka'),
      v('ne propustite', 'phrase', 'don’t miss // verpassen Sie nicht // kaçırmayın'),
    ],
    s: [
      s('Preporučujem vam da obavezno probate tufahiju.', 'I recommend that you be sure to try tufahija. // Ich empfehle Ihnen, unbedingt Tufahija zu probieren. // Tufahija’yı mutlaka denemenizi tavsiye ederim.', 'obavezno'),
      s('Ne propustite zalazak sunca sa Žute tabije.', 'Don’t miss the sunset from Žuta tabija. // Verpassen Sie nicht den Sonnenuntergang von der Žuta tabija. // Žuta tabija’dan gün batımını kaçırmayın.', 'Ne propustite'),
    ],
    xa: 'r0 r1',
    x: [
      P('presentation', { q: 'Recommend a place in your country to a Bosnian friend (1 minute): what it is, how to get there, where to stay, what not to miss. // Empfiehl einem bosnischen Freund einen Ort in deinem Land (1 Minute). // Boşnak bir arkadaşınıza ülkenizden bir yer önerin (1 dakika).', m: 'Preporučio bih vam Kapadokiju u Turskoj. Iz Istanbula se može letjeti do Kayserija ili ići autobusom. Najbolje je odsjesti u nekom malom hotelu u pećini – to je posebno iskustvo. Obavezno ustanite rano i gledajte balone u zoru. I ne propustite podzemne gradove. Vrijedi posjetiti u proljeće ili na jesen, ljeti je prevruće.' }),
      R('guided_conversation', 'A tourist asks you for a recommendation in Sarajevo. Choose the best answers. // Ein Tourist fragt nach einer Empfehlung in Sarajevo. // Bir turist Saraybosna’da öneri istiyor.', [
        ['Turist', 'Imam samo jedan dan u Sarajevu. Šta biste mi preporučili?', 'I only have one day in Sarajevo. What would you recommend? // Ich habe nur einen Tag in Sarajevo. Was würden Sie empfehlen? // Saraybosna’da sadece bir günüm var. Ne önerirsiniz?'],
        ['Ti', '…', { o: ['Obavezno prošetajte Baščaršijom i popnite se na Žutu tabiju.', 'Preporučim vam spavanje.', 'Ne propustite aerodrom.'], c: 0 }],
        ['Turist', 'A gdje da jedem?', 'And where should I eat? // Und wo soll ich essen? // Peki nerede yemek yiyeyim?'],
        ['Ti', '…', { o: ['Probajte ćevape ili buregdžinicu na Baščaršiji.', 'Jedite u hotelu.', 'Ne preporučujem jesti.'], c: 0 }],
      ]),
    ],
  },
  10: {
    i: 'Review: travel problems, pluperfect, travelogues, recommendations. // Wiederholung: Reiseprobleme, Plusquamperfekt, Reiseberichte, Empfehlungen. // Tekrar: seyahat sorunları, pluskvamperfekat, gezi yazıları, öneriler.',
    r: '*', xm: 6,
    s: [
      s('Kad smo stigli u hotel, recepcija se već bila zatvorila.', 'When we arrived at the hotel, the reception had already closed. // Als wir im Hotel ankamen, hatte die Rezeption schon geschlossen. // Otele vardığımızda resepsiyon çoktan kapanmıştı.', 'bila zatvorila'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Na ___ smo morali pokazati pasoše. // … // …', ['granici', 'izvoru', 'slapu'], 0),
      C('tense_selection', 'Kad je Lejla nazvala, mi smo već ___. // … // …', ['bili otišli', 'otići', 'idemo'], 0, { i: FORM }),
      I('translate_sentence', 'Translate: “I recommend the guesthouse near the river.” // Übersetze: „Ich empfehle die Pension in der Nähe des Flusses.“ // Çevirin: “Nehrin yakınındaki pansiyonu tavsiye ederim.”', 'Preporučujem pansion u blizini rijeke.|Preporučujem pansion blizu rijeke.|Preporučila bih pansion u blizini rijeke.|Preporučio bih pansion u blizini rijeke.'),
      C('listen_select', 'What problem did Tom have? // Welches Problem hatte Tom? // Tom’un sorunu neydi?', ['His flight was cancelled. // Sein Flug wurde gestrichen. // Uçuşu iptal edildi.', 'His bag was stolen. // Seine Tasche wurde gestohlen. // Çantası çalındı.', 'He lost his passport. // Er verlor seinen Pass. // Pasaportunu kaybetti.'], 0, { i: LISTEN, a: 'Ćao Selma, Tom ovdje. Neću stići večeras – let iz Londona je otkazan zbog štrajka. Dobio sam novi let za sutra ujutro, pa ću biti u Sarajevu oko podne. Izvini!' }),
      R('interactive_conversation', 'Your friend is back from a trip. Ask about it and react. // Deine Freundin ist von einer Reise zurück. Frag nach und reagiere. // Arkadaşınız bir geziden döndü. Sorun ve tepki verin.', [
        ['Lejla', 'Vratila sam se iz Crne Gore! Bilo je divno, ali i malo haotično.', 'I’m back from Montenegro! It was wonderful, but also a bit chaotic. // Ich bin aus Montenegro zurück! Es war wunderbar, aber auch etwas chaotisch. // Karadağ’dan döndüm! Harikaydı ama biraz da karmaşıktı.'],
        ['Ti', '…', true],
        ['Lejla', 'Zamisli, na granici smo čekali tri sata, a onda smo shvatili da smo bili zaboravili zelenu kartu!', 'Imagine, we waited at the border for three hours, and then we realised we had forgotten the green card! // Stell dir vor, wir haben an der Grenze drei Stunden gewartet und dann gemerkt, dass wir die Grüne Karte vergessen hatten! // Düşünsene, sınırda üç saat bekledik, sonra yeşil kartı unuttuğumuzu fark ettik!'],
        ['Ti', '…', true],
        ['Lejla', 'A ti, kad ideš negdje?', 'And you, when are you going somewhere? // Und du, wann fährst du irgendwohin? // Ya sen, ne zaman bir yere gidiyorsun?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
