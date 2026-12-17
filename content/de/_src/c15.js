const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Devices and their functions. // Cihazlar ve işlevleri. // Uređaji i njihove funkcije.',
    v: [
      n('Gerät', 'n', 'die Geräte', 'device|appliance // cihaz // uređaj|aparat'),
      n('Akku', 'm', 'die Akkus', 'rechargeable battery // şarj edilebilir pil // baterija (punjiva)'),
      n('Ladekabel', 'n', 'die Ladekabel', 'charging cable // şarj kablosu // kabl za punjenje'),
      n('Bildschirm', 'm', 'die Bildschirme', 'screen // ekran // ekran'),
      n('Taste', 'f', 'die Tasten', 'key|button // tuş // tipka'),
      vb('einschalten', 'schaltet ein|schaltete ein|hat eingeschaltet', 'to switch on // açmak (cihaz) // uključiti'),
      vb('ausschalten', 'schaltet aus|schaltete aus|hat ausgeschaltet', 'to switch off // kapatmak (cihaz) // isključiti'),
      vb('aufladen', 'lädt auf|lud auf|hat aufgeladen', 'to charge // şarj etmek // napuniti (bateriju)'),
      vb('installieren', 'installiert|installierte|hat installiert', 'to install // yüklemek, kurmak // instalirati'),
      w('kaputt', 'adjective', 'broken // bozuk // pokvaren'),
      n('Garantie', 'f', 'die Garantien', 'warranty // garanti // garancija'),
    ],
    r: 'handy laptop drucker',
    s: [
      s('Mein Akku ist schon wieder leer, ich muss das Handy aufladen.', 'My battery is empty again, I need to charge my phone. // Pilim yine bitti, telefonu şarj etmem lazım. // Baterija mi je opet prazna, moram napuniti mobitel.', 'aufladen'),
      s('Drücken Sie drei Sekunden lang auf diese Taste.', 'Press this button for three seconds. // Bu tuşa üç saniye basın. // Pritisnite ovu tipku tri sekunde.', 'Taste'),
      s('Der Drucker ist kaputt, aber er hat noch Garantie.', 'The printer is broken, but it\'s still under warranty. // Yazıcı bozuk ama hâlâ garantisi var. // Štampač je pokvaren, ali još ima garanciju.', 'Garantie'),
    ],
    x: [
      M('word_matching', [['einschalten', 'ausschalten'], ['aufladen', 'leer sein'], ['kaputt', 'funktioniert'], ['installieren', 'deinstallieren']], { ins: 'Match the opposites. // Zıtları eşleştirin. // Spojite suprotnosti.' }),
      C('vocabulary_in_context', 'Ich finde mein ___ nicht. Kannst du mir deins leihen? Mein Handy ist fast leer.', ['Ladekabel', 'Bildschirm', 'Garantie'], 0),
      K('word_categorization', [['Teil eines Geräts', ['der Akku', 'der Bildschirm', 'die Taste']], ['Tätigkeit', ['aufladen', 'installieren', 'einschalten']]]),
    ],
  },
  2: {
    i: 'Understanding user instructions. // Kullanım kılavuzunu anlamak. // Razumijevanje uputstva za upotrebu.',
    g: ['de-g-passive-present', 'Instructions often use the passive (werden + participle), because the action matters, not the person: Das Gerät wird eingeschaltet. Die Kapsel wird eingelegt. With modal verbs: Der Filter muss regelmäßig gereinigt werden. // Kılavuzlar sık sık edilgen yapı kullanır (werden + ortaç), çünkü önemli olan eylemdir, kişi değil: Das Gerät wird eingeschaltet. Modal fiillerle: Der Filter muss regelmäßig gereinigt werden. // Uputstva često koriste pasiv (werden + particip), jer je važna radnja, a ne osoba: Das Gerät wird eingeschaltet. S modalnim glagolima: Der Filter muss regelmäßig gereinigt werden.',
      [['Der Wassertank wird bis zur Markierung gefüllt.', 'The water tank is filled up to the mark. // Su haznesi işarete kadar doldurulur. // Rezervoar za vodu puni se do oznake.']]],
    v: [n('Bedienungsanleitung', 'f', 'die Bedienungsanleitungen', 'user manual // kullanım kılavuzu // uputstvo za upotrebu'), n('Wassertank', 'm', 'die Wassertanks', 'water tank // su haznesi // rezervoar za vodu'), vb('entkalken', 'entkalkt|entkalkte|hat entkalkt', 'to descale // kireçten arındırmak // očistiti od kamenca')],
    r: 'geraet einschalten ausschalten taste',
    rd: rd('Die Bedienungsanleitung', 'professional', `
Kaffeemaschine „Aroma Easy" – Kurzanleitung

Vor dem ersten Gebrauch
Die Maschine wird ausgepackt und auf eine gerade, trockene Fläche gestellt. Der Wassertank wird herausgenommen, mit klarem Wasser gespült und bis zur Markierung „MAX" gefüllt.

Kaffee zubereiten
1. Die Maschine wird mit der Taste ⏻ eingeschaltet. Nach etwa 30 Sekunden leuchtet die grüne Lampe.
2. Eine Kapsel wird in die Öffnung oben eingelegt und der Hebel wird geschlossen.
3. Eine Tasse wird unter den Auslauf gestellt.
4. Für einen Espresso wird die kleine Taste gedrückt, für einen großen Kaffee die große Taste.

Reinigung und Pflege
Die Kapselbox muss täglich geleert werden. Alle drei Monate muss die Maschine entkalkt werden; dann blinkt die orange Lampe. Das Gerät darf nicht in die Spülmaschine gestellt werden!

Probleme?
Es kommt kein Kaffee: Ist genug Wasser im Tank? Wurde die Kapsel richtig eingelegt?
Die Maschine schaltet sich aus: Nach 9 Minuten ohne Benutzung wird das Gerät automatisch ausgeschaltet, um Energie zu sparen.`,
      [['der Gebrauch', 'use // kullanım // upotreba'], ['spülen', 'to rinse // durulamak // isprati'], ['der Hebel', 'lever // kol // ručica'], ['der Auslauf', 'spout // akıtma ağzı // izljev'], ['leeren', 'to empty // boşaltmak // isprazniti']],
      [
        q('specific_information', 'Wie oft muss die Maschine entkalkt werden?', ['alle drei Monate', 'täglich', 'einmal im Jahr'], 0),
        TF('Die Maschine darf in die Spülmaschine.', false),
        q('mc_comprehension', 'Warum schaltet sich die Maschine nach 9 Minuten aus?', ['um Energie zu sparen', 'weil sie kaputt ist', 'weil der Tank leer ist'], 0),
        q('contextual_vocabulary', 'Was bedeutet „Die grüne Lampe leuchtet"?', ['Die grüne Lampe ist an.', 'Die grüne Lampe ist kaputt.', 'Die grüne Lampe ist aus.'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Bringen Sie die Schritte in die richtige Reihenfolge.', 'Der Wassertank wird gefüllt. || Die Maschine wird eingeschaltet. || Eine Kapsel wird eingelegt. || Eine Tasse wird unter den Auslauf gestellt. || Die Taste wird gedrückt.'),
      I('sentence_transformation', 'Schreiben Sie im Passiv: Man leert die Kapselbox täglich.', ['Die Kapselbox wird täglich geleert.']),
    ],
  },
  3: {
    i: 'lassen: having something done by someone else. // lassen: bir işi başkasına yaptırmak. // lassen: dati da neko drugi nešto uradi.',
    g: ['de-g-lassen', 'lassen + infinitive means you don\'t do something yourself but have it done: Ich lasse mein Handy reparieren (someone else repairs it). lassen is conjugated (ich lasse, du lässt, er lässt), the infinitive goes to the end. Perfect: Ich habe mein Handy reparieren lassen (double infinitive, not *gelassen). With a person: Ich lasse den Techniker kommen. Compare: Ich repariere das Handy (myself). // lassen + mastar, bir işi kendiniz yapmayıp yaptırdığınızı anlatır: Ich lasse mein Handy reparieren. lassen çekimlenir (ich lasse, du lässt, er lässt), mastar sona gider. Perfekt: Ich habe mein Handy reparieren lassen (çift mastar, *gelassen değil). // lassen + infinitiv znači da nešto ne radite sami, nego date da se uradi: Ich lasse mein Handy reparieren. lassen se konjugira (ich lasse, du lässt, er lässt), infinitiv ide na kraj. Perfekt: Ich habe mein Handy reparieren lassen (dvostruki infinitiv, ne *gelassen).',
      [['Wir lassen die Waschmaschine vom Fachmann anschließen.', 'We\'re having the washing machine connected by a professional. // Çamaşır makinesini bir uzmana bağlatıyoruz. // Dajemo stručnjaku da priključi mašinu za veš.']]],
    v: [vb('lassen', 'lässt|ließ|hat gelassen', 'to let|to have something done // bırakmak|yaptırmak // pustiti|dati da se uradi'), vb('reparieren', 'repariert|reparierte|hat repariert', 'to repair // tamir etmek // popraviti')],
    r: 'kaputt garantie bildschirm',
    s: [
      s('Ich lasse mein Handy reparieren.', 'I\'m having my phone repaired. // Telefonumu tamir ettiriyorum. // Dajem mobitel na popravak.', 'lasse'),
      s('Hast du den Bildschirm schon austauschen lassen?', 'Have you had the screen replaced yet? // Ekranı değiştirttin mi? // Jesi li već dao zamijeniti ekran?', 'austauschen lassen'),
      s('Sie lässt sich die Haare schneiden.', 'She\'s having her hair cut. // Saçını kestiriyor. // Šiša se (kod frizera).', 'lässt'),
    ],
    x: [
      K('word_categorization', [['selbst machen', ['Ich putze die Fenster.', 'Ich repariere das Fahrrad.', 'Ich koche das Essen.']], ['machen lassen', ['Ich lasse die Fenster putzen.', 'Ich lasse das Fahrrad reparieren.', 'Ich lasse das Essen liefern.']]]),
      Z('verb_conjugation', 'Du ___ dein Auto in der Werkstatt prüfen. Er ___ sich eine neue Brille machen.', [['lässt'], ['lässt']]),
      I('sentence_transformation', 'Schreiben Sie im Perfekt: Ich lasse den Laptop reparieren.', ['Ich habe den Laptop reparieren lassen.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Wir haben die Heizung warten lassen.', 'Wir haben die Heizung warten gelassen.', 'Wir haben lassen die Heizung warten.'], 0),
    ],
  },
  4: {
    i: 'lassen: to let, to allow, to leave. // lassen: izin vermek, bırakmak. // lassen: pustiti, dozvoliti, ostaviti.',
    g: ['de-g-lassen', 'lassen also means "allow / let": Lass mich das machen! Meine Eltern lassen mich nicht allein reisen. And "leave (somewhere / unchanged)": Ich habe mein Handy zu Hause gelassen. Lass das! (= stop it). Without a second verb, the perfect is gelassen; with an infinitive it is lassen. // lassen "izin vermek" anlamına da gelir: Lass mich das machen! Meine Eltern lassen mich nicht allein reisen. Ve "bırakmak (bir yerde / olduğu gibi)": Ich habe mein Handy zu Hause gelassen. Lass das! (= bırak şunu). İkinci fiil yoksa Perfekt gelassen, mastar varsa lassen. // lassen znači i "dozvoliti / pustiti": Lass mich das machen! Meine Eltern lassen mich nicht allein reisen. I "ostaviti (negdje / kako jest)": Ich habe mein Handy zu Hause gelassen. Lass das! (= prestani). Bez drugog glagola perfekt je gelassen, s infinitivom lassen.',
      [['Lass mich mal sehen, vielleicht finde ich den Fehler.', 'Let me have a look, maybe I can find the problem. // Bir bakayım, belki hatayı bulurum. // Pusti me da pogledam, možda nađem grešku.']]],
    r: 'lassen handy',
    s: [
      s('Lass mich das machen, ich kenne mich damit aus.', 'Let me do that, I know about these things. // Bırak ben yapayım, bu işten anlarım. // Pusti mene, ja se razumijem u to.', 'Lass mich'),
      s('Ich habe meinen Laptop im Zug gelassen!', 'I left my laptop on the train! // Dizüstü bilgisayarımı trende bıraktım! // Ostavio sam laptop u vozu!', 'gelassen'),
      s('Lassen Sie das Gerät bitte zwei Stunden laden.', 'Please let the device charge for two hours. // Lütfen cihazı iki saat şarjda bırakın. // Molim vas, ostavite uređaj da se puni dva sata.', 'Lassen Sie'),
    ],
    x: [
      C('mc_comprehension', 'Was bedeutet „Meine Eltern lassen mich nicht ins Konzert gehen"?', ['Die Eltern erlauben es nicht.', 'Die Eltern gehen nicht ins Konzert.', 'Die Eltern bringen mich ins Konzert.'], 0),
      Z('multiple_blanks', 'Ich habe meinen Schlüssel im Büro ___. Ich habe die Tür vom Hausmeister öffnen ___.', [['gelassen', ['gelassen', 'lassen', 'gelasst']], ['lassen', ['lassen', 'gelassen', 'gelasst']]]),
      I('translate_sentence', 'Translate: Let me help you! (du) // Çevirin: Sana yardım edeyim! // Prevedite: Pusti da ti pomognem!', ['Lass mich dir helfen!', 'Lass mich dir helfen']),
      M('word_matching', [['Lass das!', 'Hör auf damit!'], ['Lass mich mal!', 'Ich möchte es versuchen.'], ['Ich lasse es reparieren.', 'Jemand anderes repariert es.'], ['Ich habe es zu Hause gelassen.', 'Ich habe es nicht mitgenommen.']]),
    ],
  },
  5: {
    i: 'At the repair shop. // Tamirhanede. // U servisu.',
    v: [n('Kostenvoranschlag', 'm', 'die Kostenvoranschläge', 'cost estimate // fiyat teklifi // predračun'), n('Wasserschaden', 'm', 'die Wasserschäden', 'water damage // su hasarı // oštećenje od vode')],
    r: 'reparieren garantie akku bildschirm lassen',
    d: dl('Im Reparaturservice // Tamir servisinde // U servisu za popravke', 'Lejla brings her phone to a repair shop in Vienna. // Lejla telefonunu Viyana\'daki bir tamirhaneye getiriyor. // Lejla donosi mobitel u servis u Beču.', [
      ['Techniker', 'Grüß Gott! Was kann ich für Sie tun?', 'Hello! What can I do for you? // Merhaba! Sizin için ne yapabilirim? // Dobar dan! Šta mogu učiniti za vas?'],
      ['Lejla', 'Mein Handy ist mir gestern ins Waschbecken gefallen. Seitdem geht der Bildschirm nicht mehr an.', 'My phone fell into the sink yesterday. Since then the screen won\'t turn on. // Telefonum dün lavaboya düştü. O zamandan beri ekran açılmıyor. // Mobitel mi je juče pao u lavabo. Od tada se ekran ne uključuje.'],
      ['Techniker', 'Oje, ein Wasserschaden. Haben Sie es danach noch aufgeladen?', 'Oh dear, water damage. Did you charge it afterwards? // Eyvah, su hasarı. Sonra şarj ettiniz mi? // Joj, oštećenje od vode. Jeste li ga poslije punili?'],
      ['Lejla', 'Nein, ich habe es ausgeschaltet und in Reis gelegt. Das hat mir eine Freundin geraten.', 'No, I switched it off and put it in rice. A friend advised me to. // Hayır, kapattım ve pirincin içine koydum. Bir arkadaşım öyle tavsiye etti. // Ne, isključila sam ga i stavila u rižu. To mi je savjetovala prijateljica.'],
      ['Techniker', 'Das mit dem Reis hilft leider kaum. Aber gut, dass Sie es nicht geladen haben. Ich muss es zuerst öffnen und prüfen. Dann bekommen Sie einen Kostenvoranschlag.', 'The rice thing hardly helps, unfortunately. But it\'s good that you didn\'t charge it. I have to open and check it first. Then you\'ll get a cost estimate. // Pirinç maalesef pek işe yaramaz. Ama şarj etmemeniz iyi olmuş. Önce açıp kontrol etmem gerekiyor. Sonra size bir fiyat teklifi veririm. // Riža nažalost skoro ništa ne pomaže. Ali dobro je što ga niste punili. Moram ga prvo otvoriti i provjeriti. Onda ćete dobiti predračun.'],
      ['Lejla', 'Wie lange dauert das? Und lohnt sich die Reparatur überhaupt? Das Handy ist schon drei Jahre alt.', 'How long will it take? And is the repair even worth it? The phone is already three years old. // Ne kadar sürer? Tamir buna değer mi? Telefon zaten üç yaşında. // Koliko to traje? I isplati li se uopšte popravak? Mobitel je već star tri godine.'],
      ['Techniker', 'Die Prüfung dauert bis morgen. Wenn nur der Bildschirm kaputt ist, kostet es etwa 120 Euro. Wenn die Platine beschädigt ist, würde ich ein neues kaufen.', 'The check will take until tomorrow. If only the screen is broken, it\'ll cost about 120 euros. If the circuit board is damaged, I\'d buy a new one. // Kontrol yarına kadar sürer. Sadece ekran bozuksa yaklaşık 120 Euro tutar. Anakart hasarlıysa yenisini alırdım. // Provjera traje do sutra. Ako je samo ekran pokvaren, koštat će oko 120 eura. Ako je ploča oštećena, ja bih kupio novi.'],
      ['Lejla', 'Okay, dann lasse ich es hier. Können Sie mich anrufen, wenn Sie mehr wissen? Ah – geht ja nicht. Schreiben Sie mir lieber eine E-Mail!', 'Okay, then I\'ll leave it here. Can you call me when you know more? Oh – that won\'t work. Better send me an email! // Tamam, o zaman burada bırakıyorum. Daha fazlasını öğrenince beni arar mısınız? Ah – olmaz tabii. Bana e-posta yazın en iyisi! // U redu, onda ga ostavljam ovdje. Možete li me nazvati kad budete znali više? Ah – pa ne može. Radije mi pošaljite mail!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist mit Lejlas Handy passiert?', ['Es ist ins Waschbecken gefallen.', 'Es ist auf den Boden gefallen.', 'Der Akku ist explodiert.'], 0),
      C('dialogue_comprehension', 'Wann lohnt sich die Reparatur laut Techniker nicht?', ['wenn die Platine beschädigt ist', 'wenn nur der Bildschirm kaputt ist', 'wenn das Handy älter als ein Jahr ist'], 0),
      C('speaker_intention', 'Warum sagt Lejla am Ende „Ah – geht ja nicht"?', ['Ihr Handy ist kaputt, man kann sie nicht anrufen.', 'Der Techniker hat keine Zeit.', 'Sie hat keine E-Mail-Adresse.'], 0),
      R('roleplay', 'Bring your broken laptop to a repair shop. // Bozuk dizüstü bilgisayarınızı tamirhaneye götürün. // Donesite pokvareni laptop u servis.', [
        ['Techniker', 'Was ist denn das Problem?', 'So what\'s the problem? // Sorun ne? // U čemu je problem?'],
        LT(['Mein Laptop geht nicht mehr an, obwohl der Akku voll ist.', 'Laptop kaputt.', 'Ich will einen neuen.'], 0),
        ['Techniker', 'Hm. Soll ich ihn prüfen? Das kostet 30 Euro.', 'Hm. Shall I check it? That costs 30 euros. // Hm. Kontrol edeyim mi? 30 Euro tutar. // Hm. Da ga provjerim? To košta 30 eura.'],
        LT(['Ja, bitte. Und können Sie mir vorher einen Kostenvoranschlag machen?', 'Nein, ich lasse es.', 'Was ist 30?'], 0),
      ]),
    ],
  },
  6: {
    i: 'Calling a support hotline. // Bir destek hattını aramak. // Pozivanje korisničke podrške.',
    v: [n('Hotline', 'f', 'die Hotlines', 'hotline // destek hattı // dežurna linija'), n('Router', 'm', 'die Router', 'router // modem, yönlendirici // ruter'), vb('neu starten', 'startet neu|startete neu|hat neu gestartet', 'to restart // yeniden başlatmak // ponovo pokrenuti', { id: 'neu-starten' })],
    r: 'einschalten ausschalten taste kaputt',
    d: dl('Die Hotline // Destek hattı // Korisnička podrška', 'Yusuf calls his internet provider because the internet isn\'t working. // Yusuf internet çalışmadığı için internet sağlayıcısını arıyor. // Yusuf zove internet provajdera jer internet ne radi.', [
      ['Ansage', 'Willkommen bei NetzPlus. Für Fragen zu Ihrer Rechnung drücken Sie die 1. Bei technischen Problemen drücken Sie die 2.', 'Welcome to NetzPlus. For questions about your bill press 1. For technical problems press 2. // NetzPlus\'a hoş geldiniz. Faturanızla ilgili sorular için 1\'e, teknik sorunlar için 2\'ye basın. // Dobro došli u NetzPlus. Za pitanja o računu pritisnite 1. Za tehničke probleme pritisnite 2.'],
      ['Frau Wolf', 'NetzPlus Technik, Sie sprechen mit Sandra Wolf. Wie kann ich helfen?', 'NetzPlus technical support, you\'re speaking to Sandra Wolf. How can I help? // NetzPlus teknik destek, Sandra Wolf ile görüşüyorsunuz. Nasıl yardımcı olabilirim? // NetzPlus tehnička podrška, razgovarate sa Sandrom Wolf. Kako mogu pomoći?'],
      ['Yusuf', 'Guten Tag, Yusuf Arslan. Seit heute Morgen funktioniert unser Internet nicht.', 'Good afternoon, Yusuf Arslan. Our internet hasn\'t been working since this morning. // İyi günler, Yusuf Arslan. Bu sabahtan beri internetimiz çalışmıyor. // Dobar dan, Yusuf Arslan. Od jutros nam ne radi internet.'],
      ['Frau Wolf', 'Das tut mir leid. Welche Lampen leuchten am Router?', 'I\'m sorry. Which lights are on on the router? // Üzgünüm. Modemde hangi ışıklar yanıyor? // Žao mi je. Koje lampice svijetle na ruteru?'],
      ['Yusuf', 'Die Power-Lampe ist grün, aber die Lampe „Internet" blinkt rot.', 'The power light is green, but the "Internet" light is flashing red. // Güç ışığı yeşil ama "Internet" ışığı kırmızı yanıp sönüyor. // Lampica za napajanje je zelena, ali lampica "Internet" trepće crveno.'],
      ['Frau Wolf', 'Bitte schalten Sie den Router aus, warten Sie 30 Sekunden und schalten Sie ihn wieder ein. Ich bleibe dran.', 'Please switch off the router, wait 30 seconds and switch it on again. I\'ll stay on the line. // Lütfen modemi kapatın, 30 saniye bekleyin ve tekrar açın. Hatta bekliyorum. // Molim vas isključite ruter, sačekajte 30 sekundi i ponovo ga uključite. Ostajem na liniji.'],
      ['Yusuf', '… So, jetzt blinkt sie immer noch rot.', '… Right, it\'s still flashing red. // … Evet, hâlâ kırmızı yanıp sönüyor. // … Evo, i dalje trepće crveno.'],
      ['Frau Wolf', 'Dann liegt es nicht an Ihrem Gerät. Ich sehe gerade, dass in Ihrer Straße die Leitung gestört ist. Ein Techniker wird geschickt, die Störung wird bis morgen 12 Uhr behoben.', 'Then it\'s not your device. I can see that the line in your street is faulty. A technician is being sent; the fault will be fixed by 12 noon tomorrow. // O zaman sorun cihazınızda değil. Şu an sokağınızdaki hatta arıza olduğunu görüyorum. Bir teknisyen gönderiliyor, arıza yarın saat 12\'ye kadar giderilecek. // Onda nije do vašeg uređaja. Vidim da je u vašoj ulici smetnja na liniji. Šalje se tehničar, smetnja će biti otklonjena do sutra u 12 sati.'],
    ]),
    x: [
      C('extended_listening', 'Welche Taste drückt man bei technischen Problemen?', ['die 2', 'die 1', 'die 3'], 0),
      C('extended_listening', 'Was ist die Ursache des Problems?', ['eine Störung der Leitung in der Straße', 'ein kaputter Router', 'eine unbezahlte Rechnung'], 0),
      I('listen_type', 'Bis wann wird die Störung behoben? (Tag und Uhrzeit)', ['morgen 12 Uhr', 'bis morgen 12 Uhr', 'morgen um 12 Uhr']),
      Z('listen_complete', 'Ein Techniker wird ___, die Störung wird bis morgen 12 Uhr ___.', [['geschickt'], ['behoben']], null, { audio: 'Ein Techniker wird geschickt, die Störung wird bis morgen 12 Uhr behoben.' }),
    ],
  },
  7: {
    i: 'Internet and apps. // İnternet ve uygulamalar. // Internet i aplikacije.',
    v: [
      n('Passwort', 'n', 'die Passwörter', 'password // şifre // lozinka'),
      n('Update', 'n', 'die Updates', 'update // güncelleme // ažuriranje'),
      n('Benutzerkonto', 'n', 'die Benutzerkonten', 'user account // kullanıcı hesabı // korisnički račun'),
      vb('herunterladen', 'lädt herunter|lud herunter|hat heruntergeladen', 'to download // indirmek // preuzeti (s interneta)'),
      vb('sich anmelden', 'meldet sich an|meldete sich an|hat sich angemeldet', 'to log in|to register // giriş yapmak|kaydolmak // prijaviti se'),
      n('WLAN', 'n', '(kein Plural)', 'Wi-Fi // kablosuz internet // WiFi'),
      n('Datenvolumen', 'n', '(kein Plural)', 'data allowance // veri miktarı (internet paketi) // količina podataka'),
      vb('speichern', 'speichert|speicherte|hat gespeichert', 'to save // kaydetmek // sačuvati'),
    ],
    r: 'installieren app',
    s: [
      s('Ich habe mein Passwort vergessen und kann mich nicht anmelden.', 'I\'ve forgotten my password and can\'t log in. // Şifremi unuttum ve giriş yapamıyorum. // Zaboravio sam lozinku i ne mogu se prijaviti.', 'Passwort'),
      s('Lade die App lieber im WLAN herunter, sonst ist dein Datenvolumen weg.', 'Better download the app on Wi-Fi, otherwise your data allowance will be gone. // Uygulamayı Wi-Fi\'de indirsen iyi olur, yoksa internet paketin biter. // Radije preuzmi aplikaciju na WiFi-ju, inače ćeš potrošiti podatke.', 'Datenvolumen'),
      s('Das Update wird heute Nacht automatisch installiert.', 'The update will be installed automatically tonight. // Güncelleme bu gece otomatik olarak yüklenecek. // Ažuriranje će se noćas automatski instalirati.', 'Update'),
    ],
    x: [
      M('word_matching', [['herunterladen', 'to download // indirmek // preuzeti'], ['speichern', 'to save // kaydetmek // sačuvati'], ['das Passwort', 'password // şifre // lozinka'], ['das Benutzerkonto', 'user account // kullanıcı hesabı // korisnički račun']]),
      C('vocabulary_in_context', 'Vergiss nicht, das Dokument zu ___, bevor du den Computer ausschaltest.', ['speichern', 'herunterladen', 'anmelden'], 0),
      O('word_ordering', 'Please log in with your password. // Lütfen şifrenizle giriş yapın. // Molim vas prijavite se svojom lozinkom.', 'Bitte || melden || Sie || sich || mit || Ihrem || Passwort || an'),
    ],
  },
  8: {
    i: 'How does it work? Explaining a device or an app. // Nasıl çalışır? Bir cihazı veya uygulamayı açıklamak. // Kako to radi? Objašnjavanje uređaja ili aplikacije.',
    g: ['de-g-passive-present', 'To explain processes, use the passive or "man": Zuerst wird die App geöffnet. / Zuerst öffnet man die App. Connect the steps with zuerst, dann, danach, zum Schluss. // Süreçleri anlatmak için edilgen yapı ya da "man" kullanın: Zuerst wird die App geöffnet. / Zuerst öffnet man die App. Adımları zuerst, dann, danach, zum Schluss ile bağlayın. // Za objašnjavanje procesa koristite pasiv ili "man": Zuerst wird die App geöffnet. / Zuerst öffnet man die App. Korake povežite sa zuerst, dann, danach, zum Schluss.',
      [['Danach wird der Code eingegeben.', 'Then the code is entered. // Sonra kod girilir. // Zatim se unosi kod.']]],
    r: 'herunterladen sich-anmelden passwort speichern',
    x: [
      P('presentation', { q: 'Explain to a classmate how something works – e.g. buying a ticket with a transport app or making a video call. Use the passive at least three times and zuerst/dann/danach/zum Schluss. // Bir sınıf arkadaşınıza bir şeyin nasıl çalıştığını anlatın – örn. ulaşım uygulamasıyla bilet almak ya da görüntülü arama yapmak. En az üç kez edilgen yapı ve zuerst/dann/danach/zum Schluss kullanın. // Objasnite kolegi kako nešto radi – npr. kupovina karte u aplikaciji za prevoz ili video-poziv. Koristite pasiv bar tri puta i zuerst/dann/danach/zum Schluss.', model: 'Ich erkläre, wie man ein Ticket mit der App kauft. Zuerst wird die App heruntergeladen und man meldet sich mit einer E-Mail-Adresse an. Dann wird das Ziel eingegeben, zum Beispiel „Hauptbahnhof". Danach wird das passende Ticket ausgewählt und mit Kreditkarte oder PayPal bezahlt. Zum Schluss wird das Ticket als QR-Code auf dem Handy gespeichert. Bei der Kontrolle zeigt man einfach den Code.' }),
      R('interactive_conversation', 'Your neighbour (70) asks how to make a video call. Explain step by step. // 70 yaşındaki komşunuz nasıl görüntülü arama yapılacağını soruyor. Adım adım anlatın. // Vaš komšija (70) pita kako se obavlja video-poziv. Objasnite korak po korak.', [
        ['Herr Kraus', 'Meine Enkelin will mit mir per Video telefonieren. Aber wie geht das?', 'My granddaughter wants to video call me. But how does that work? // Torunum benimle görüntülü konuşmak istiyor. Ama bu nasıl oluyor? // Unuka želi sa mnom razgovarati putem videa. Ali kako to ide?'],
        LT(['Das ist ganz einfach. Zuerst öffnen Sie die App hier – das grüne Symbol.', 'Keine Ahnung, fragen Sie Ihre Enkelin.', 'Das wird gemacht.'], 0),
        ['Herr Kraus', 'Ah, ja. Und dann?', 'Ah, yes. And then? // Ha, evet. Sonra? // Ah, da. A onda?'],
        LT(['Dann suchen Sie den Namen Ihrer Enkelin und tippen auf die kleine Kamera.', 'Dann ist fertig.', 'Dann wird.'], 0),
        ['Herr Kraus', 'Und wenn sie mich anruft?', 'And when she calls me? // Peki o beni ararsa? // A ako ona mene zove?'],
        LT(['Dann klingelt das Handy, und Sie wischen einfach nach oben, um den Anruf anzunehmen.', 'Dann gehen Sie nicht ran.', 'Dann ausschalten.'], 0),
      ]),
    ],
  },
  9: {
    i: 'Writing a product review. // Ürün yorumu yazmak. // Pisanje recenzije proizvoda.',
    g: ['de-g-lassen', 'In reviews you often tell what you had done: Ich habe den Staubsauger zweimal reparieren lassen. Or what something allows: Die App lässt sich leicht bedienen (= can be operated easily). // Yorumlarda sık sık neyi yaptırdığınızı anlatırsınız: Ich habe den Staubsauger zweimal reparieren lassen. Ya da bir şeyin neye olanak verdiğini: Die App lässt sich leicht bedienen (= kolayca kullanılabilir). // U recenzijama često pričate šta ste dali da se uradi: Ich habe den Staubsauger zweimal reparieren lassen. Ili šta nešto omogućava: Die App lässt sich leicht bedienen (= lako se koristi).',
      [['Das Gerät lässt sich leicht reinigen.', 'The device is easy to clean. // Cihaz kolayca temizlenebiliyor. // Uređaj se lako čisti.']]],
    v: [n('Bewertung', 'f', 'die Bewertungen', 'review|rating // değerlendirme // ocjena|recenzija'), n('Preis-Leistungs-Verhältnis', 'n', '(kein Plural)', 'value for money // fiyat-performans oranı // odnos cijene i kvalitete')],
    r: 'garantie akku kaputt reparieren',
    x: [
      W('description', 'Write an online review of a device you own (80–100 words): what it is, what you like, what problems you had (use lassen at least once), stars and recommendation. // Sahip olduğunuz bir cihaz için çevrimiçi yorum yazın (80–100 sözcük): ne olduğu, neyi beğendiğiniz, hangi sorunları yaşadığınız (en az bir kez lassen kullanın), yıldız ve tavsiye. // Napišite online recenziju uređaja koji imate (80–100 riječi): šta je, šta vam se sviđa, koje ste probleme imali (bar jednom koristite lassen), zvjezdice i preporuka.', 80, 100, ['grammar', 'vocabulary', 'structure', 'task'],
        '★★★☆☆ Gute Idee, aber nicht perfekt\n\nIch habe den Saugroboter „CleanBot 3" vor einem Jahr gekauft. Er lässt sich einfach mit einer App steuern, und die Wohnung ist jeden Tag sauber, auch wenn ich arbeite. Das finde ich super. Leider hat der Akku nach acht Monaten nur noch 20 Minuten gehalten. Ich habe ihn über die Garantie austauschen lassen, aber das hat drei Wochen gedauert. Außerdem bleibt der Roboter oft unter dem Sofa hängen. Das Preis-Leistungs-Verhältnis ist okay. Für kleine Wohnungen kann ich ihn empfehlen, für große eher nicht.',
        ['title and stars // başlık ve yıldız // naslov i zvjezdice', 'positive points // olumlu yönler // pozitivne strane', 'problems // sorunlar // problemi', 'lassen', 'recommendation // tavsiye // preporuka'].map((x) => (x.includes(' // ') ? x : x + ' // ' + x + ' // ' + x))),
      C('correct_sentence_selection', 'Which sentence means "The device is easy to use"? // Hangisi "Cihaz kolay kullanılıyor" demek? // Koja rečenica znači "Uređaj se lako koristi"?', ['Das Gerät lässt sich leicht bedienen.', 'Das Gerät lässt mich leicht.', 'Das Gerät hat sich leicht gelassen.'], 0),
    ],
  },
  10: {
    i: 'Review: technology in everyday life, lassen and the passive. // Tekrar: günlük hayatta teknoloji, lassen ve edilgen yapı. // Ponavljanje: tehnologija u svakodnevici, lassen i pasiv.',
    r: 'geraet akku ladekabel aufladen kaputt garantie bedienungsanleitung kostenvoranschlag passwort herunterladen speichern update',
    x: [
      Z('multiple_blanks', 'Ich repariere mein Fahrrad selbst, aber mein Auto ___ ich in der Werkstatt reparieren. Letztes Jahr habe ich auch die Reifen wechseln ___. Dabei wird auch das Öl ___.', [['lasse', ['lasse', 'lässt', 'lassen']], ['lassen', ['lassen', 'gelassen', 'lasse']], ['geprüft', ['geprüft', 'prüfen', 'prüft']]]),
      I('sentence_transformation', 'Schreiben Sie im Passiv: Man installiert das Update automatisch.', ['Das Update wird automatisch installiert.']),
      I('sentence_transformation', 'Mit lassen: Ein Techniker tauscht meinen Akku aus. → Ich …', ['Ich lasse meinen Akku austauschen.', 'Ich lasse meinen Akku von einem Techniker austauschen.']),
      M('definition_matching', [['der Kostenvoranschlag', 'Information, wie viel eine Reparatur ungefähr kostet'], ['die Garantie', 'Der Hersteller repariert kostenlos, wenn etwas kaputtgeht.'], ['das Ladekabel', 'Damit lädt man den Akku auf.'], ['die Bedienungsanleitung', 'Dort steht, wie ein Gerät funktioniert.']]),
      P('answer_spoken_question', { q: 'Welches Gerät könnten Sie nicht mehr hergeben – und warum?', model: 'Mein Handy, weil ich damit mit meiner Familie in der Türkei telefonieren kann. Außerdem lasse ich mir damit den Weg zeigen, wenn ich mich verlaufe.' }),
    ],
  },
};
