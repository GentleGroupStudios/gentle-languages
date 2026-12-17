const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Key terms in a tenancy agreement. // Kira sözleşmesindeki temel terimler. // Ključni pojmovi u ugovoru o najmu.',
    v: [
      n('Mieter', 'm', 'die Mieter', 'tenant // kiracı // stanar|zakupac'),
      n('Hausverwaltung', 'f', 'die Hausverwaltungen', 'property management // site/bina yönetimi // upravitelj zgrade'),
      n('Kündigungsfrist', 'f', 'die Kündigungsfristen', 'notice period // fesih bildirim süresi // otkazni rok', { n: 'For tenants usually 3 months. // Kiracılar için genellikle 3 ay. // Za stanare obično 3 mjeseca.' }),
      n('Mieterhöhung', 'f', 'die Mieterhöhungen', 'rent increase // kira artışı // povećanje kirije'),
      n('Nebenkostenabrechnung', 'f', 'die Nebenkostenabrechnungen', 'annual utility bill statement // yıllık aidat hesabı // godišnji obračun režija'),
      n('Schönheitsreparaturen', 'f', '(nur Plural)', 'cosmetic repairs (painting etc.) // boya-badana gibi küçük onarımlar // kozmetičke popravke (krečenje itd.)', { id: 'schoenheitsreparaturen' }),
      n('Untermiete', 'f', '(kein Plural)', 'subletting // alt kiralama // podnajam'),
      n('Haustier', 'n', 'die Haustiere', 'pet // evcil hayvan // kućni ljubimac'),
      vb('einziehen', 'zieht ein|zog ein|ist eingezogen', 'to move in // taşınmak (eve) // useliti se'),
      vb('ausziehen', 'zieht aus|zog aus|ist ausgezogen', 'to move out // taşınmak (evden çıkmak) // iseliti se', { n: 'Also: to take off clothes (hat ausgezogen). // Ayrıca: giysi çıkarmak. // Također: skinuti odjeću.' }),
      w('befristet', 'adjective', 'fixed-term|temporary // süreli // na određeno vrijeme'),
    ],
    r: 'mietvertrag kuendigen nebenkosten kaution vermieter hausordnung',
    s: [
      s('Der Mietvertrag ist unbefristet.', 'The tenancy agreement is open-ended. // Kira sözleşmesi süresizdir. // Ugovor o najmu je na neodređeno.', 'unbefristet'),
      s('Die Kündigungsfrist beträgt drei Monate.', 'The notice period is three months. // Fesih süresi üç aydır. // Otkazni rok je tri mjeseca.', 'Kündigungsfrist'),
      s('Haustiere sind nur nach Absprache mit dem Vermieter erlaubt.', 'Pets are only allowed after agreement with the landlord. // Evcil hayvanlara yalnızca ev sahibiyle anlaşarak izin verilir. // Kućni ljubimci su dozvoljeni samo uz dogovor sa stanodavcem.', 'Haustiere'),
      s('Wir ziehen am Ersten aus und die neuen Mieter ziehen am Zweiten ein.', 'We move out on the first and the new tenants move in on the second. // Ayın birinde çıkıyoruz, yeni kiracılar ikisinde taşınıyor. // Mi se iseljavamo prvog, a novi stanari se useljavaju drugog.', 'ziehen'),
    ],
    x: [
      M('word_matching', [['einziehen', 'ausziehen'], ['befristet', 'unbefristet'], ['der Mieter', 'der Vermieter'], ['die Mieterhöhung', 'die Mietsenkung']], { ins: 'Match the pairs. // Çiftleri eşleştirin. // Spojite parove.' }),
      C('vocabulary_in_context', 'Einmal im Jahr bekommt man die ___ und muss vielleicht Geld nachzahlen.', ['Nebenkostenabrechnung', 'Kündigungsfrist', 'Untermiete'], 0),
      C('vocabulary_in_context', 'Ich bin drei Monate im Ausland. Ein Freund wohnt in dieser Zeit in meiner Wohnung. Das ist eine ___.', ['Untermiete', 'Mieterhöhung', 'Kaution'], 0),
      I('vocabulary_recall', 'German for "pet" (with article): // "Evcil hayvan" Almancada (artikelle): // "Kućni ljubimac" na njemačkom (s članom):', ['das Haustier']),
    ],
  },
  2: {
    i: 'House rules: rules are often written in the passive. // Bina kuralları: kurallar çoğu zaman edilgen çatıyla yazılır. // Kućni red: pravila su često napisana u pasivu.',
    v: [n('Ruhezeit', 'f', 'die Ruhezeiten', 'quiet hours // sessizlik saatleri // vrijeme mira', { n: 'Usually 22–6 h, often also 13–15 h and Sundays. // Genellikle 22–6, sıklıkla 13–15 ve pazar günleri. // Obično 22–6 h, često i 13–15 h i nedjeljom.' }), n('Treppenhaus', 'n', 'die Treppenhäuser', 'stairwell // merdiven boşluğu // stubište'), vb('lüften', 'lüftet|lüftete|hat gelüftet', 'to air (a room) // havalandırmak // provjetriti'), vb('trennen', 'trennt|trennte|hat getrennt', 'to separate (e.g. rubbish) // ayırmak (çöpleri) // razvrstati|odvojiti', { id: 'trennen-separate' })],
    r: 'hausordnung muell laerm treppenhaus',
    rd: rd('Hausordnung – Lindenstraße 12', 'professional', `
Liebe Mieterinnen und Mieter,

damit sich alle in unserem Haus wohlfühlen, bitten wir Sie, folgende Regeln zu beachten:

1. Ruhezeiten: Von 22 bis 6 Uhr und von 13 bis 15 Uhr wird im Haus nicht gebohrt, gehämmert oder laut Musik gehört. An Sonn- und Feiertagen gilt die Ruhezeit den ganzen Tag.

2. Treppenhaus: Das Treppenhaus wird wöchentlich von den Mietern geputzt (siehe Putzplan am Schwarzen Brett). Kinderwagen und Fahrräder dürfen nicht im Treppenhaus abgestellt werden, weil es ein Fluchtweg ist.

3. Müll: Der Müll wird getrennt. Papier kommt in die blaue Tonne, Verpackungen in die gelbe, Bioabfall in die braune und Restmüll in die schwarze Tonne. Glas wird zum Container an der Ecke gebracht. Sperrmüll muss bei der Stadt angemeldet werden.

4. Lüften: Die Wohnungen sollen mehrmals täglich kurz gelüftet werden (Stoßlüften), damit sich kein Schimmel bildet.

5. Grillen: Auf den Balkonen wird nur mit Elektrogrills gegrillt.

6. Haustür: Die Haustür wird ab 22 Uhr abgeschlossen.

Bei Schäden oder Problemen wenden Sie sich bitte an den Hausmeister, Herrn Özdemir (Tel. 0221 / 45 67 89).

Ihre Hausverwaltung Schneider`,
      [['bohren', 'to drill // delmek (matkapla) // bušiti'], ['das Schwarze Brett', 'notice board // ilan panosu // oglasna tabla'], ['der Fluchtweg', 'escape route // kaçış yolu // put za evakuaciju'], ['der Sperrmüll', 'bulky waste // büyük eşya atığı // glomazni otpad'], ['der Schimmel', 'mould // küf // buđ'], ['abschließen', 'to lock // kilitlemek // zaključati']],
      [
        TF('Am Sonntag darf man um 16 Uhr bohren.', false),
        q('specific_information', 'Wohin kommt Papier?', ['in die blaue Tonne', 'in die gelbe Tonne', 'in die braune Tonne'], 0),
        q('mc_comprehension', 'Warum dürfen Fahrräder nicht im Treppenhaus stehen?', ['Es ist ein Fluchtweg.', 'Sie machen das Treppenhaus schmutzig.', 'Der Hausmeister mag keine Fahrräder.'], 0),
        TF('Man soll lüften, damit sich kein Schimmel bildet.', true),
        q('specific_information', 'Wer ist bei Problemen zuständig?', ['der Hausmeister', 'die Stadt', 'die Nachbarn'], 0),
      ]),
    x: [
      K('word_categorization', [['blaue Tonne', ['Zeitungen', 'Kartons']], ['gelbe Tonne', ['Joghurtbecher', 'Plastikflaschen']], ['braune Tonne', ['Kartoffelschalen', 'Kaffeesatz']]]),
      I('sentence_transformation', 'Aus der Hausordnung: Man putzt das Treppenhaus wöchentlich. → Passiv:', ['Das Treppenhaus wird wöchentlich geputzt.']),
    ],
  },
  3: {
    i: 'The passive: werden + participle. Der Müll wird getrennt. // Edilgen çatı: werden + ortaç. // Pasiv: werden + particip.',
    g: ['de-g-passive-present', 'The present passive is formed with werden (conjugated) + past participle at the end: Der Müll wird getrennt. Die Mülltonnen werden am Dienstag geleert. It focuses on the action; the agent is usually not mentioned (if needed: von + dative). In general rules, the passive is an alternative to man: Man trennt den Müll = Der Müll wird getrennt. // Şimdiki zaman edilgeni werden (çekimli) + sonda ortaç ile kurulur: Der Müll wird getrennt. — Çöp ayrıştırılır. Eyleme odaklanır; eylemi yapan genelde söylenmez (gerekirse: von + Dativ). Genel kurallarda man\'a alternatiftir. // Pasiv prezenta gradi se s werden (konjugirano) + particip na kraju: Der Müll wird getrennt. — Smeće se razvrstava. Fokus je na radnji; vršilac se obično ne spominje (ako treba: von + dativ). U općim pravilima je alternativa za man.',
      [['Die Post wird um 11 Uhr gebracht.', 'The post is delivered at 11 o\'clock. // Posta saat 11\'de getirilir. // Pošta se donosi u 11 sati.']]],
    r: 'trennen-separate luften treppenhaus muelltonne',
    s: [
      s('Die gelben Säcke werden alle zwei Wochen abgeholt.', 'The yellow bags are collected every two weeks. // Sarı torbalar iki haftada bir toplanır. // Žute vreće se odvoze svake dvije sedmice.', 'werden'),
      s('Im Treppenhaus wird nicht geraucht.', 'There is no smoking in the stairwell. // Merdiven boşluğunda sigara içilmez. // U stubištu se ne puši.', 'wird nicht geraucht'),
      s('Der Rasen wird vom Hausmeister gemäht.', 'The lawn is mowed by the caretaker. // Çimler kapıcı tarafından biçilir. // Travnjak kosi domar.', 'vom Hausmeister'),
      s('Wann wird die Heizung eingeschaltet?', 'When is the heating switched on? // Kalorifer ne zaman açılır? // Kad se uključuje grijanje?', 'eingeschaltet'),
    ],
    x: [
      Z('verb_conjugation', 'Bei uns ___ die Treppe jeden Samstag geputzt. Die Fenster ___ zweimal im Jahr gereinigt.', ['wird', 'werden']),
      I('sentence_transformation', 'Passiv: Man leert die Mülltonnen am Montag.', ['Die Mülltonnen werden am Montag geleert.']),
      I('sentence_transformation', 'Passiv: Der Hausmeister repariert das Licht.', ['Das Licht wird vom Hausmeister repariert.', 'Das Licht wird von dem Hausmeister repariert.']),
      C('correct_sentence_selection', 'Which sentence is passive? // Hangi cümle edilgen? // Koja rečenica je u pasivu?', ['Die Wohnung wird renoviert.', 'Die Wohnung wird schöner.', 'Die Wohnung ist schön.'], 0),
      O('word_ordering', 'Glass is taken to the container. // Cam konteynere götürülür. // Staklo se nosi u kontejner.', 'Glas || wird || zum || Container || gebracht'),
    ],
  },
  4: {
    i: 'Passive with modal verbs: Die Heizung muss repariert werden. // Modal fiillerle edilgen. // Pasiv s modalnim glagolima.',
    g: ['de-g-passive-present', 'Modal verb + passive: the modal is conjugated in position 2; at the end come participle + werden: Die Heizung muss repariert werden. Fahrräder dürfen nicht im Flur abgestellt werden. Kann das Fenster geöffnet werden? In subordinate clauses the modal goes last: …, dass die Heizung repariert werden muss. // Modal fiil + edilgen: modal 2. sırada çekimlenir; sonda ortaç + werden gelir: Die Heizung muss repariert werden. — Kaloriferin tamir edilmesi gerekiyor. Yan cümlede modal en sona gider: …, dass die Heizung repariert werden muss. // Modalni glagol + pasiv: modal je konjugiran na 2. mjestu; na kraju particip + werden: Die Heizung muss repariert werden. — Grijanje se mora popraviti. U zavisnoj rečenici modal ide na sam kraj: …, dass die Heizung repariert werden muss.',
      [['Der Sperrmüll muss vorher angemeldet werden.', 'Bulky waste must be registered in advance. // Büyük eşya atığı önceden bildirilmelidir. // Glomazni otpad mora se prethodno prijaviti.']]],
    v: [w('defekt', 'adjective', 'defective|broken // arızalı // neispravan|pokvaren'), vb('austauschen', 'tauscht aus|tauschte aus|hat ausgetauscht', 'to replace|to exchange // değiştirmek // zamijeniti')],
    r: 'heizung reparieren kaputt hausmeister',
    s: [
      s('Das Fenster im Bad kann nicht mehr geöffnet werden.', 'The bathroom window can no longer be opened. // Banyo penceresi artık açılamıyor. // Prozor u kupatilu više se ne može otvoriti.', 'kann'),
      s('Die alte Waschmaschine muss ausgetauscht werden.', 'The old washing machine has to be replaced. // Eski çamaşır makinesinin değiştirilmesi gerekiyor. // Stara veš-mašina mora se zamijeniti.', 'ausgetauscht werden'),
      s('Hier dürfen keine Autos geparkt werden.', 'No cars may be parked here. // Buraya araba park edilemez. // Ovdje se ne smiju parkirati automobili.', 'dürfen'),
      s('Ich hoffe, dass der Schaden schnell repariert werden kann.', 'I hope the damage can be repaired quickly. // Hasarın çabuk onarılabileceğini umuyorum. // Nadam se da se šteta može brzo popraviti.', 'repariert werden kann'),
    ],
    x: [
      I('sentence_transformation', 'Passiv mit Modalverb: Man muss die Rechnung bis Freitag bezahlen.', ['Die Rechnung muss bis Freitag bezahlt werden.']),
      I('sentence_transformation', 'Passiv mit Modalverb: Man darf die Kinderwagen nicht im Flur abstellen.', ['Die Kinderwagen dürfen nicht im Flur abgestellt werden.']),
      Z('fill_blank', 'Der Wasserhahn tropft. Er muss repariert ___. Ich glaube, dass die Dichtung ausgetauscht werden ___.', [['werden', ['werden', 'wird', 'worden']], ['muss', ['muss', 'werden', 'wird']]]),
      C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Die Heizung muss dringend repariert werden.', 'Die Heizung muss dringend werden repariert.', 'Die Heizung wird dringend repariert müssen.'], 0),
    ],
  },
  5: {
    i: 'Reporting a defect to the caretaker. // Kapıcıya bir arızayı bildirmek. // Prijava kvara domaru.',
    v: [n('Schaden', 'm', 'die Schäden', 'damage // hasar // šteta'), vb('tropfen', 'tropft|tropfte|hat getropft', 'to drip // damlamak // kapati'), n('Handwerker', 'm', 'die Handwerker', 'tradesman|repair person // usta // majstor|zanatlija')],
    r: 'heizung defekt hausmeister reparieren',
    d: dl('Die Heizung ist kaputt. // Kalorifer bozuk. // Grijanje je pokvareno.', 'Amra calls the caretaker, Herr Özdemir, on a cold Saturday morning. // Amra soğuk bir cumartesi sabahı kapıcı Bay Özdemir\'i arıyor. // Amra u hladno subotnje jutro zove domara, gospodina Özdemira.', [
      ['Herr Özdemir', 'Özdemir, Hausmeisterservice, guten Morgen.', 'Özdemir, caretaker service, good morning. // Özdemir, kapıcı hizmeti, günaydın. // Özdemir, domarska služba, dobro jutro.'],
      ['Amra', 'Guten Morgen, hier ist Hodžić aus der Lindenstraße 12, zweiter Stock links. Meine Heizung funktioniert seit gestern Abend nicht mehr.', 'Good morning, this is Hodžić from Lindenstraße 12, second floor left. My heating hasn\'t worked since last night. // Günaydın, ben Lindenstraße 12, ikinci kat soldan Hodžić. Kaloriferim dün akşamdan beri çalışmıyor. // Dobro jutro, ovdje Hodžić iz Lindenstraße 12, drugi sprat lijevo. Grijanje mi ne radi od sinoć.'],
      ['Herr Özdemir', 'Oh, das ist unangenehm bei der Kälte. Sind alle Heizkörper kalt oder nur einer?', 'Oh, that\'s unpleasant in this cold. Are all radiators cold or just one? // Bu soğukta hiç hoş değil. Bütün petekler mi soğuk yoksa sadece biri mi? // Uh, to je neugodno po ovoj hladnoći. Jesu li svi radijatori hladni ili samo jedan?'],
      ['Amra', 'Alle. Und warmes Wasser habe ich auch nicht. Außerdem tropft es im Bad aus der Decke.', 'All of them. And I don\'t have hot water either. Also, water is dripping from the bathroom ceiling. // Hepsi. Sıcak suyum da yok. Ayrıca banyoda tavandan su damlıyor. // Svi. A nemam ni tople vode. Osim toga, u kupatilu kaplje sa stropa.'],
      ['Herr Özdemir', 'Das klingt, als ob die Leitung beim Nachbarn oben kaputt ist. Das muss sofort geprüft werden. Ich komme in einer halben Stunde vorbei.', 'That sounds as if the pipe at the neighbour\'s upstairs is broken. That has to be checked immediately. I\'ll come by in half an hour. // Üstteki komşunun borusu patlamış gibi görünüyor. Hemen kontrol edilmesi gerek. Yarım saat içinde uğrarım. // Zvuči kao da je cijev kod komšije iznad pokvarena. To se mora odmah provjeriti. Doći ću za pola sata.'],
      ['Amra', 'Vielen Dank! Und wer bezahlt die Reparatur?', 'Thank you very much! And who pays for the repair? // Çok teşekkürler! Peki tamiri kim ödüyor? // Hvala puno! A ko plaća popravku?'],
      ['Herr Özdemir', 'Keine Sorge, Schäden an der Heizung und an den Leitungen werden vom Vermieter bezahlt. Wenn ein Handwerker kommen muss, wird das von der Hausverwaltung organisiert.', 'Don\'t worry, damage to the heating and pipes is paid for by the landlord. If a tradesman has to come, that is organized by the property management. // Merak etmeyin, kalorifer ve borulardaki hasarlar ev sahibi tarafından ödenir. Bir usta gelmesi gerekirse bunu yönetim ayarlar. // Bez brige, štetu na grijanju i cijevima plaća stanodavac. Ako mora doći majstor, to organizuje upravitelj zgrade.'],
      ['Amra', 'Gut zu wissen. Bis gleich!', 'Good to know. See you soon! // Bunu bilmek iyi. Birazdan görüşürüz! // Dobro je znati. Vidimo se uskoro!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche Probleme hat Amra? (zwei)', ['keine Heizung und Wasser tropft im Bad', 'kein Strom und laute Nachbarn', 'kaputtes Fenster und kein Internet'], 0),
      C('dialogue_comprehension', 'Wer bezahlt die Reparatur?', ['der Vermieter', 'Amra', 'der Nachbar oben'], 0),
      R('roleplay', 'Your washing machine connection is leaking. Call the caretaker. // Çamaşır makinenizin bağlantısı su kaçırıyor. Kapıcıyı arayın. // Priključak veš-mašine curi. Nazovite domara.', [
        ['Hausmeister', 'Hausmeisterservice, guten Tag.', 'Caretaker service, hello. // Kapıcı hizmeti, iyi günler. // Domarska služba, dobar dan.'],
        LT(['Guten Tag, hier ist … aus dem dritten Stock. Bei mir tropft Wasser aus dem Anschluss der Waschmaschine.', 'Hallo, Wasser, kaputt, kommen Sie!', 'Guten Tag, ich möchte eine Wohnung mieten.'], 0),
        ['Hausmeister', 'Seit wann ist das so?', 'Since when has it been like that? // Ne zamandan beri böyle? // Od kada je tako?'],
        LT(['Seit heute Morgen. Könnten Sie bitte heute noch vorbeikommen?', 'Seit morgen.', 'Das ist egal.'], 0),
      ]),
      Z('fill_blank', 'Schäden an der Heizung ___ vom Vermieter bezahlt. Das muss sofort geprüft ___.', [['werden', ['werden', 'wird', 'sind']], ['werden', ['werden', 'wird', 'worden']]]),
    ],
  },
  6: {
    i: 'Noise in the building: a conversation between neighbours. // Binada gürültü: komşular arasında bir konuşma. // Buka u zgradi: razgovor između komšija.',
    v: [w('rücksichtslos', 'adjective', 'inconsiderate // düşüncesiz // bezobziran'), vb('sich beschweren über', 'beschwert sich über|beschwerte sich über|hat sich beschwert über', 'to complain about // -den şikâyet etmek // žaliti se na', { id: 'sich-beschweren-ueber' })],
    r: 'laerm ruhezeit nachbar nachbarin',
    d: dl('Lärm im Haus // Binada gürültü // Buka u zgradi', 'Herr Weber knocks on the door of the new neighbours, Anna and Max. // Bay Weber yeni komşular Anna ve Max\'in kapısını çalıyor. // Gospodin Weber kuca na vrata novih komšija, Anne i Maxa.', [
      ['Herr Weber', 'Guten Abend. Entschuldigung, ich wohne unter Ihnen. Es ist schon nach elf, und die Musik ist sehr laut.', 'Good evening. Excuse me, I live below you. It\'s already after eleven and the music is very loud. // İyi akşamlar. Affedersiniz, altınızda oturuyorum. Saat on biri geçti ve müzik çok yüksek. // Dobro veče. Izvinite, stanujem ispod vas. Već je prošlo jedanaest, a muzika je jako glasna.'],
      ['Anna', 'Oh, das tut mir leid! Mein Bruder hat Geburtstag, und wir haben die Zeit vergessen.', 'Oh, I\'m sorry! It\'s my brother\'s birthday and we forgot the time. // Ah, çok üzgünüm! Kardeşimin doğum günü ve saati unuttuk. // Oh, žao mi je! Moj brat ima rođendan i zaboravili smo na vrijeme.'],
      ['Herr Weber', 'Herzlichen Glückwunsch. Aber ich muss morgen um fünf aufstehen. Und letzte Woche war es auch schon zweimal so laut.', 'Happy birthday. But I have to get up at five tomorrow. And last week it was already this loud twice. // Doğum günü kutlu olsun. Ama yarın beşte kalkmam lazım. Geçen hafta da iki kez bu kadar gürültü vardı. // Sretan rođendan. Ali sutra moram ustati u pet. A prošle sedmice je već dvaput bilo ovako glasno.'],
      ['Max', 'Zweimal? Da haben wir eigentlich nur Möbel aufgebaut …', 'Twice? We were actually just assembling furniture … // İki kez mi? Aslında sadece mobilya kuruyorduk … // Dvaput? Pa mi smo zapravo samo sastavljali namještaj …'],
      ['Herr Weber', 'Um zehn Uhr abends wird nicht mehr gebohrt. So steht es in der Hausordnung.', 'There\'s no drilling at ten in the evening. That\'s what the house rules say. // Akşam saat onda artık matkap kullanılmaz. Bina kurallarında böyle yazıyor. // U deset uveče se više ne buši. Tako piše u kućnom redu.'],
      ['Anna', 'Sie haben recht, das war rücksichtslos. Wir machen die Musik sofort leiser. Und beim nächsten Mal sagen wir vorher Bescheid.', 'You\'re right, that was inconsiderate. We\'ll turn the music down right away. And next time we\'ll let you know in advance. // Haklısınız, düşüncesizlikti. Müziği hemen kısıyoruz. Bir dahaki sefere önceden haber veririz. // U pravu ste, to je bilo bezobzirno. Odmah ćemo stišati muziku. A sljedeći put ćemo vam unaprijed javiti.'],
      ['Herr Weber', 'Danke, das ist nett. Dann noch einen schönen Abend – aber leise, bitte!', 'Thanks, that\'s kind. Have a nice evening – but quietly, please! // Teşekkürler, çok naziksiniz. İyi akşamlar – ama sessizce lütfen! // Hvala, to je lijepo. Ugodno veče – ali tiho, molim!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum kommt Herr Weber?', ['Die Musik ist nach 23 Uhr zu laut.', 'Er möchte mitfeiern.', 'Er braucht eine Bohrmaschine.'], 0),
      C('speaker_intention', 'Was ist Annas Reaktion?', ['Sie entschuldigt sich und verspricht, leiser zu sein.', 'Sie ärgert sich über Herrn Weber.', 'Sie ignoriert ihn.'], 0),
      C('extended_listening', 'Was machten Anna und Max letzte Woche?', ['Sie bauten Möbel auf.', 'Sie feierten eine Party.', 'Sie zogen aus.'], 0),
      C('appropriate_response', 'A neighbour complains politely about noise. What is the best answer? // Bir komşu kibarca gürültüden şikâyet ediyor. En iyi cevap hangisi? // Komšija se pristojno žali na buku. Koji je najbolji odgovor?', ['Entschuldigung, das wusste ich nicht. Wir sind ab jetzt leiser.', 'Das ist mein Problem nicht.', 'Dann ziehen Sie doch aus!'], 0),
    ],
  },
  7: {
    i: 'Tenants\' rights and where to get help. // Kiracı hakları ve nereden yardım alınır. // Prava stanara i gdje dobiti pomoć.',
    v: [n('Mieterverein', 'm', 'die Mietervereine', 'tenants\' association // kiracılar derneği // udruženje stanara'), n('Mietminderung', 'f', 'die Mietminderungen', 'rent reduction // kira indirimi // smanjenje kirije')],
    r: 'mieter mieterhoehung kuendigungsfrist kaution schaden',
    rd: rd('Mieterrechte – kurz erklärt', 'culture', `
In Deutschland mieten mehr als die Hälfte aller Haushalte ihre Wohnung – so viele wie in kaum einem anderen Land Europas. Deshalb sind Mieter gesetzlich gut geschützt.

Kündigung: Mieter können mit einer Frist von drei Monaten kündigen. Vermieter brauchen dagegen einen wichtigen Grund, zum Beispiel Eigenbedarf (der Vermieter will selbst einziehen).

Mieterhöhung: Die Miete darf nicht beliebig erhöht werden. Innerhalb von drei Jahren sind meist höchstens 15 bis 20 Prozent erlaubt.

Mängel: Wenn die Heizung im Winter nicht funktioniert oder es Schimmel gibt, muss der Vermieter das reparieren. Wird der Mangel nicht beseitigt, kann man unter Umständen die Miete mindern. Wichtig: Den Mangel immer schriftlich melden!

Kaution: Die Kaution darf höchstens drei Kaltmieten betragen und muss nach dem Auszug zurückgezahlt werden, wenn es keine Schäden gibt.

Hilfe bekommt man beim Mieterverein. Für einen kleinen Jahresbeitrag wird man dort beraten – auch in vielen Sprachen.

In Österreich gibt es ähnliche Regeln (Mietrechtsgesetz) und Beratung bei der Mietervereinigung. In der Schweiz hilft der Mieterinnen- und Mieterverband.`,
      [['der Eigenbedarf', 'personal use (by the landlord) // ev sahibinin kendi ihtiyacı // vlastite potrebe (stanodavca)'], ['beliebig', 'as one likes // keyfî // proizvoljno'], ['der Mangel', 'defect // kusur, arıza // nedostatak, kvar'], ['mindern', 'to reduce // azaltmak // smanjiti'], ['schriftlich', 'in writing // yazılı // pismeno']],
      [
        TF('Vermieter können ohne Grund kündigen.', false),
        q('specific_information', 'Wie hoch darf die Kaution höchstens sein?', ['drei Kaltmieten', 'zwei Warmmieten', 'eine Monatsmiete'], 0),
        q('mc_comprehension', 'Was soll man bei einem Mangel immer tun?', ['ihn schriftlich melden', 'sofort ausziehen', 'selbst einen Handwerker bezahlen'], 0),
        TF('Beim Mieterverein bekommt man Beratung gegen einen Jahresbeitrag.', true),
      ]),
    c: 'Germany is a nation of renters: about 53% of households rent (in Switzerland even about 60%), compared with roughly 30% in Turkey and under 20% in Bosnia and Herzegovina, where most people own their home. // Almanya bir kiracılar ülkesidir: hanelerin yaklaşık %53\'ü kirada oturur (İsviçre\'de %60 civarı); Türkiye\'de bu oran yaklaşık %30, Bosna-Hersek\'te ise %20\'nin altındadır. // Njemačka je zemlja stanara: oko 53% domaćinstava živi u najmu (u Švicarskoj čak oko 60%), dok je u Turskoj to oko 30%, a u Bosni i Hercegovini ispod 20% – većina ljudi tamo posjeduje stan ili kuću.',
    x: [
      M('match_headings', [['Kündigung', 'Wer darf wann kündigen?'], ['Mieterhöhung', 'Wie viel teurer darf es werden?'], ['Mängel', 'Wenn etwas kaputt ist'], ['Kaution', 'Geld zurück nach dem Auszug']]),
      C('scenario_decision', 'Im Januar funktioniert Ihre Heizung seit zwei Wochen nicht. Der Vermieter reagiert nicht. Was tun Sie zuerst?', ['den Mangel schriftlich melden und den Mieterverein fragen', 'keine Miete mehr zahlen', 'die Wohnung sofort kündigen'], 0),
    ],
  },
  8: {
    i: 'Explaining a process step by step with the passive. // Bir süreci edilgen çatıyla adım adım anlatmak. // Objašnjavanje procesa korak po korak pasivom.',
    r: 'zuerst dann danach schliesslich trennen-separate',
    x: [
      O('sentence_ordering', 'Wie wird Altpapier recycelt? Ordnen Sie.', 'Zuerst wird das Papier gesammelt. || Dann wird es zur Fabrik gebracht. || Dort wird es mit Wasser gemischt. || Danach wird die Masse gereinigt. || Schließlich wird neues Papier hergestellt.'),
      P('presentation', { q: 'Erklären Sie im Passiv, wie bei Ihnen zu Hause ein typisches Gericht zubereitet wird (z. B. Börek, Ćevapi, Pfannkuchen). Benutzen Sie zuerst, dann, danach, schließlich.', model: 'Ich erkläre, wie Börek gemacht wird. Zuerst wird der Teig dünn ausgerollt. Dann wird die Füllung vorbereitet: Hackfleisch und Zwiebeln werden gebraten. Danach wird der Teig mit der Füllung gerollt. Schließlich wird der Börek etwa vierzig Minuten im Ofen gebacken.' }),
      P('answer_spoken_question', { q: 'Wie wird bei Ihnen der Müll getrennt?', model: 'Bei uns wird der Müll in vier Tonnen getrennt: Papier, Verpackungen, Bioabfall und Restmüll. Glas wird zum Container gebracht.' }),
      I('sentence_transformation', 'Passiv: Dann schneidet man die Zwiebeln.', ['Dann werden die Zwiebeln geschnitten.']),
    ],
  },
  9: {
    i: 'A formal letter to the property management about a defect. // Bir arıza hakkında yönetime resmî mektup. // Formalno pismo upravitelju zgrade o kvaru.',
    v: [w('mit freundlichen Grüßen', 'phrase', 'kind regards|sincerely // saygılarımla // s poštovanjem', { id: 'mit-freundlichen-gruessen' }), w('umgehend', 'adverb', 'immediately|promptly // derhal // odmah|hitno')],
    r: 'schaden mangel hausverwaltung mietminderung',
    x: [
      W('formal_email', 'Write a formal letter (120–150 words) to the Hausverwaltung: there is mould in your bedroom and the window does not close. Describe the problem (since when, what you have done), set a deadline for the repair and mention possible rent reduction. Use the passive at least twice. // Yönetime resmî bir mektup yazın (120–150 sözcük): yatak odanızda küf var ve pencere kapanmıyor. Sorunu anlatın (ne zamandan beri, ne yaptınız), tamir için süre verin ve olası kira indiriminden söz edin. En az iki kez edilgen kullanın. // Napišite formalno pismo (120–150 riječi) upravitelju zgrade: u spavaćoj sobi ima buđi i prozor se ne zatvara. Opišite problem (od kada, šta ste uradili), postavite rok za popravku i spomenite moguće smanjenje kirije. Koristite pasiv najmanje dvaput.', 120, 150, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Mängel in meiner Wohnung, Lindenstraße 12, 2. OG links\n\nSehr geehrte Damen und Herren,\n\nhiermit möchte ich Ihnen zwei Mängel in meiner Wohnung melden. Seit etwa vier Wochen bildet sich im Schlafzimmer an der Außenwand Schimmel, obwohl täglich mehrmals gelüftet wird. Außerdem kann das Schlafzimmerfenster seit dem Sturm am 3. November nicht mehr richtig geschlossen werden. Dadurch ist es nachts sehr kalt.\n\nIch habe den Hausmeister bereits am 5. November informiert, aber bisher wurde nichts unternommen.\n\nIch bitte Sie, die Schäden bis zum 30. November beseitigen zu lassen. Sollte das nicht möglich sein, behalte ich mir eine Mietminderung vor.\n\nFür Rückfragen bin ich telefonisch unter 0176 1234567 erreichbar.\n\nMit freundlichen Grüßen\nAmra Hodžić',
        ['subject line with address // adresli konu satırı // naslov s adresom', 'clear description: what, where, since when // net açıklama: ne, nerede, ne zamandan beri // jasan opis: šta, gdje, od kada', 'deadline // süre // rok', 'two passive sentences // iki edilgen cümle // dvije rečenice u pasivu', 'formal closing // resmî kapanış // formalni završetak']),
      K('word_categorization', [['formell', ['Sehr geehrte Damen und Herren,', 'Mit freundlichen Grüßen', 'Ich bitte Sie, …']], ['informell', ['Hallo Max,', 'Liebe Grüße', 'Kannst du mal …?']]]),
    ],
  },
  10: {
    i: 'Review: renting, neighbours and the passive. // Tekrar: kiralama, komşular ve edilgen. // Ponavljanje: najam, komšije i pasiv.',
    r: 'mieter kuendigungsfrist mieterhoehung einziehen ausziehen ruhezeit treppenhaus schaden handwerker mieterverein',
    x: [
      Z('multiple_blanks', 'In unserem Haus ___ der Müll getrennt. Das Treppenhaus ___ von allen Mietern geputzt. Die kaputte Lampe muss repariert ___.', [['wird', ['wird', 'werden', 'ist']], ['wird', ['wird', 'werden', 'hat']], ['werden', ['werden', 'wird', 'worden']]]),
      I('sentence_transformation', 'Passiv: Man darf hier nicht grillen.', ['Hier darf nicht gegrillt werden.']),
      M('word_matching', [['die Ruhezeit', 'quiet hours // sessizlik saatleri // vrijeme mira'], ['der Mieterverein', 'tenants\' association // kiracılar derneği // udruženje stanara'], ['der Schaden', 'damage // hasar // šteta'], ['einziehen', 'to move in // taşınmak // useliti se']]),
      C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Ich hoffe, dass das Fenster bald repariert wird.', 'Ich hoffe, dass das Fenster wird bald repariert.', 'Ich hoffe, dass das Fenster bald wird repariert.'], 0),
      C('scenario_decision', 'Ihr Nachbar bohrt am Sonntag um 8 Uhr. Was sagen Sie?', ['Entschuldigung, heute ist Sonntag. Könnten Sie bitte später bohren?', 'Hören Sie sofort auf!', 'Ich rufe die Polizei.'], 0),
    ],
  },
};
