const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Status, measure, recommendation: the vocabulary of reports. // Durum, önlem, öneri: raporların sözcükleri. // Stanje, mjera, preporuka: vokabular izvještaja.",
    v: [
      n('Sachstand', 'm', '(kein Plural)', "current status, state of affairs // mevcut durum // trenutno stanje"),
      n('Abschlussbericht', 'm', 'die Abschlussberichte', "final report // sonuç raporu // završni izvještaj"),
      n('Zwischenbericht', 'm', 'die Zwischenberichte', "interim report // ara rapor // međuizvještaj"),
      n('Meilenstein', 'm', 'die Meilensteine', "milestone // kilometre taşı, aşama // prekretnica|ključna faza"),
      n('Abweichung', 'f', 'die Abweichungen', "deviation, variance // sapma // odstupanje"),
      n('Störfall', 'm', 'die Störfälle', "incident, malfunction // arıza, olay // incident|kvar"),
      n('Handlungsbedarf', 'm', '(kein Plural)', "need for action // harekete geçme gereği // potreba za djelovanjem"),
      n('Risikobewertung', 'f', 'die Risikobewertungen', "risk assessment // risk değerlendirmesi // procjena rizika"),
      n('Ursachenanalyse', 'f', 'die Ursachenanalysen', "root-cause analysis // neden analizi // analiza uzroka"),
      w('fristgerecht', 'adjective', "on time, within the deadline // süresinde // u roku"),
    ],
    r: 'massnahme empfehlung verzoegerung',
    s: [
      s('Der zweite Meilenstein wurde fristgerecht erreicht; beim Budget gibt es jedoch Abweichungen.', "The second milestone was reached on time; there are, however, deviations in the budget. // İkinci aşamaya zamanında ulaşıldı; ancak bütçede sapmalar var. // Druga ključna faza dostignuta je u roku; kod budžeta, međutim, postoje odstupanja.", 'fristgerecht'),
      s('Aus der Risikobewertung ergibt sich dringender Handlungsbedarf.', "The risk assessment shows an urgent need for action. // Risk değerlendirmesinden acil bir harekete geçme gereği ortaya çıkıyor. // Iz procjene rizika proizlazi hitna potreba za djelovanjem.", 'Handlungsbedarf'),
    ],
    x: [
      M('definition_matching', [['der Sachstand', 'wie weit ein Projekt im Moment ist'], ['der Meilenstein', 'wichtiges Zwischenziel'], ['die Abweichung', 'Unterschied zwischen Plan und Wirklichkeit'], ['der Störfall', 'unerwartete technische Störung'], ['der Handlungsbedarf', 'Notwendigkeit, etwas zu tun']]),
      K('word_categorization', [['Berichtsarten', ['Abschlussbericht', 'Zwischenbericht', 'Störfallbericht']], ['Inhalte eines Berichts', ['Sachstand', 'Ursachenanalyse', 'Risikobewertung']]]),
      C('vocabulary_in_context', 'Die Unterlagen wurden ___ eingereicht – also genau vor Ablauf der Frist.', ['fristgerecht', 'fristlos', 'befristet'], 0),
      C('multiple_choice_translation', 'der Handlungsbedarf', ["need for action // harekete geçme gereği // potreba za djelovanjem", "plan of action // eylem planı // akcioni plan", "trade demand // ticari talep // trgovinska potražnja"], 0),
    ],
  },
  2: {
    i: "Reading: the final report of a (fictional) library digitisation project. // Okuma: (kurgusal) bir kütüphane dijitalleştirme projesinin sonuç raporu. // Čitanje: završni izvještaj (izmišljenog) projekta digitalizacije biblioteke.",
    g: ['de-g-passive-advanced', "Reports describe what was done, not who did it: Es wurden … beschafft; die Mitarbeitenden wurden geschult; die Einführung musste verschoben werden. // Raporlar kimin değil neyin yapıldığını anlatır. // Izvještaji opisuju šta je urađeno, a ne ko je to uradio.",
      [['Die Einführung musste um sechs Wochen verschoben werden.', "The introduction had to be postponed by six weeks. // Uygulamaya geçiş altı hafta ertelenmek zorunda kaldı. // Uvođenje je moralo biti odgođeno za šest sedmica."]]],
    v: [n('Ausleihe', 'f', 'die Ausleihen', "lending (library) // ödünç verme // posudba"), vb('beschaffen', 'beschafft|beschaffte|hat beschafft', "to procure // temin etmek // nabaviti"), n('Inbetriebnahme', 'f', 'die Inbetriebnahmen', "commissioning, start of operation // işletmeye alma // puštanje u rad")],
    r: 'abschlussbericht meilenstein abweichung',
    rd: rd('Abschlussbericht: Selbstverbuchung in der Stadtbibliothek (fiktives Projekt)', 'professional', `
1. Ausgangslage
Die Stadtbibliothek Lindenfeld (fiktiv) verzeichnete in den vergangenen Jahren lange Warteschlangen an der Ausleihtheke. Ziel des Projekts war es daher, die Ausleihe und Rückgabe auf Selbstverbuchung umzustellen und das Personal für Beratung und Veranstaltungen freizusetzen.

2. Durchgeführte Maßnahmen
Im ersten Projektabschnitt wurden rund 40.000 Medien mit Funketiketten versehen. Anschließend wurden drei Selbstverbuchungsgeräte und ein Rückgabeautomat beschafft. Alle Mitarbeitenden wurden in zwei halbtägigen Workshops geschult. Parallel dazu wurde die Website um Erklärvideos ergänzt.

3. Abweichungen vom Plan
Die Inbetriebnahme musste um sechs Wochen verschoben werden, da die Lieferung des Rückgabeautomaten durch einen Engpass beim Hersteller verzögert wurde. Zudem stellte sich heraus, dass ältere Medien teilweise nicht mittels der vorhandenen Software erfasst werden konnten; sie mussten von Hand nachbearbeitet werden. Die Kosten lagen dadurch leicht über dem geplanten Budget.

4. Ergebnisse
Seit der Inbetriebnahme werden die meisten Ausleihen über die Geräte abgewickelt. Die Wartezeiten an der Theke haben sich nach Beobachtung des Personals deutlich verkürzt. Rückmeldungen älterer Nutzerinnen und Nutzer zeigen allerdings, dass manche sich mit der Technik unsicher fühlen.

5. Empfehlungen
Es wird empfohlen, in den ersten Monaten zu Stoßzeiten eine Ansprechperson an den Geräten bereitzustellen. Darüber hinaus sollte geprüft werden, ob Einführungskurse für Seniorinnen und Senioren angeboten werden können.`,
      [['das Funketikett', "RFID tag // radyo frekanslı etiket // RFID naljepnica"], ['freisetzen', "to free up // serbest bırakmak // osloboditi"], ['der Engpass', "bottleneck, shortage // darboğaz // usko grlo|nestašica"], ['abwickeln', "to process, handle // yürütmek, işlemek // obaviti|obraditi"], ['die Stoßzeit', "peak time // yoğun saat // špic|vrijeme najveće gužve"]],
      [
        q('main_idea', 'Was ist der Zweck des Berichts?', ['Ablauf, Abweichungen, Ergebnisse und Empfehlungen eines abgeschlossenen Projekts darstellen', 'neue Mitarbeitende anwerben', 'für eine Lesung werben'], 0),
        q('specific_information', 'Warum wurde die Inbetriebnahme verschoben?', ['Die Lieferung des Rückgabeautomaten verzögerte sich durch einen Engpass beim Hersteller.', 'Das Personal war krank.', 'Die Bibliothek wurde renoviert.'], 0),
        q('mc_comprehension', 'Welches Problem zeigen die Rückmeldungen?', ['Manche älteren Menschen fühlen sich mit der Technik unsicher.', 'Die Geräte sind zu langsam.', 'Die Erklärvideos sind zu lang.'], 0),
        TF('Das Projekt blieb genau im geplanten Budget.', false),
        q('contextual_vocabulary', '„durch einen Engpass beim Hersteller verzögert“ – „durch“ nennt hier …', ['die Ursache der Verzögerung', 'die handelnde Person', 'das Ziel'], 0),
      ]),
    x: [
      M('match_headings', [['Abschnitt 1', 'Warum das Projekt nötig war'], ['Abschnitt 2', 'Was umgesetzt wurde'], ['Abschnitt 3', 'Was anders lief als geplant'], ['Abschnitt 5', 'Was künftig getan werden sollte']]),
    ],
  },
  3: {
    i: "von, durch or mittels: naming agents, causes and instruments in the passive. // von, durch ya da mittels: edilgende eden, neden ve aracı belirtmek. // von, durch ili mittels: vršilac, uzrok i sredstvo u pasivu.",
    g: ['de-g-passive-advanced', "von + dat. = person/institution acting; durch + acc. = cause or means; mittels + gen. = instrument (formal). // von = yapan; durch = neden/araç; mittels = alet. // von = vršilac; durch = uzrok/sredstvo; mittels = instrument.",
      [['Die Messwerte wurden mittels eines Sensors erfasst und von zwei Technikern ausgewertet.', "The readings were recorded by means of a sensor and evaluated by two technicians. // Ölçüm değerleri bir sensör aracılığıyla kaydedildi ve iki teknisyen tarafından değerlendirildi. // Izmjerene vrijednosti zabilježene su pomoću senzora, a analizirala su ih dva tehničara."]]],
    v: [w('mittels', 'preposition', "by means of // aracılığıyla // pomoću|putem", { reg: 'formal' }), vb('erfassen', 'erfasst|erfasste|hat erfasst', "to record, capture (data) // kaydetmek, kapsamak // evidentirati|obuhvatiti", { id: 'erfassen-daten' })],
    s: [s('Die Anlage wurde durch einen Kurzschluss beschädigt.', "The installation was damaged by a short circuit. // Tesis bir kısa devre nedeniyle hasar gördü. // Postrojenje je oštećeno uslijed kratkog spoja.", 'durch')],
    x: [
      Z('multiple_blanks', 'Der Brand wurde ___ einen defekten Akku ausgelöst und ___ der Werksfeuerwehr gelöscht. Die Temperatur wurde ___ einer Wärmebildkamera überwacht.', [['durch', ['durch', 'von', 'mittels']], ['von', ['von', 'durch', 'mittels']], ['mittels', ['mittels', 'von', 'durch']]]),
      C('case_selection', 'Die Daten wurden mittels ___ erhoben.', ['eines Online-Fragebogens', 'einen Online-Fragebogen', 'einem Online-Fragebogen'], 0),
      I('sentence_transformation', 'Passiv mit Agens: Die Geschäftsführung hat den Bericht freigegeben.', ['Der Bericht ist von der Geschäftsführung freigegeben worden.', 'Der Bericht wurde von der Geschäftsführung freigegeben.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Verbindung wurde durch ein Unwetter unterbrochen.', 'Die Verbindung wurde von ein Unwetter unterbrochen.', 'Die Verbindung wurde mittels ein Unwetter unterbrochen.'], 0),
    ],
  },
  4: {
    i: "Complex passive: …, da die Anlage hätte gewartet werden müssen. // Karmaşık edilgen: …, da die Anlage hätte gewartet werden müssen. // Složeni pasiv: …, da die Anlage hätte gewartet werden müssen.",
    g: ['de-g-passive-advanced', "Passive Perfekt: ist … worden. With a modal: hat/hätte … werden müssen – in subordinate clauses the auxiliary stands before the verb cluster. // Edilgen Perfekt: ist … worden; kiplikle: hat/hätte … werden müssen. // Pasivni Perfekt: ist … worden; s modalnim: hat/hätte … werden müssen.",
      [['Es ist bedauerlich, dass die Kunden nicht früher haben informiert werden können.', "It is regrettable that the customers could not be informed earlier. // Müşterilerin daha erken bilgilendirilememesi üzücü. // Žalosno je što kupci nisu mogli biti ranije obaviješteni."]]],
    v: [vb('warten', 'wartet|wartete|hat gewartet', "to service, maintain // bakımını yapmak // servisirati|održavati", { id: 'warten-technik' }), n('Wartungsintervall', 'n', 'die Wartungsintervalle', "maintenance interval // bakım aralığı // interval održavanja")],
    s: [s('Laut Gutachten hätte die Pumpe spätestens im Frühjahr gewartet werden müssen.', "According to the expert report, the pump should have been serviced by spring at the latest. // Bilirkişi raporuna göre pompanın en geç ilkbaharda bakımının yapılması gerekirdi. // Prema vještačenju, pumpu je trebalo servisirati najkasnije na proljeće.", 'gewartet')],
    x: [
      I('sentence_transformation', 'Passiv Perfekt: Man hat die Software gestern aktualisiert.', ['Die Software ist gestern aktualisiert worden.']),
      I('sentence_transformation', 'Passiv + „müssen“ im Konjunktiv II Vergangenheit: Man hätte das Wartungsintervall einhalten müssen.', ['Das Wartungsintervall hätte eingehalten werden müssen.']),
      O('word_ordering', 'Bilden Sie den Nebensatz: Der Ausfall war vermeidbar, weil …', 'weil || der || Fehler || hätte || früher || erkannt || werden || können'),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wir bedauern, dass die Lieferung nicht hat ausgeführt werden können.', 'Wir bedauern, dass die Lieferung nicht ausgeführt werden können hat.', 'Wir bedauern, dass die Lieferung nicht ausgeführt geworden ist.'], 0),
      C('listen_select', 'Was haben Sie gehört?', ['Die Anlage hätte gewartet werden müssen.', 'Die Anlage hat gewartet werden müssen.', 'Die Anlage wird gewartet werden müssen.'], 0, { audio: 'Die Anlage hätte gewartet werden müssen.' }),
    ],
  },
  5: {
    i: "Writing: an incident report – facts, causes, consequences, measures. // Yazma: bir arıza raporu – olgular, nedenler, sonuçlar, önlemler. // Pisanje: izvještaj o incidentu – činjenice, uzroci, posljedice, mjere.",
    g: ['de-g-passive-advanced', "Incident reports are factual and impersonal: passive, past tense, exact times. Causes with durch/aufgrund, missed duties with hätte … werden müssen. // Arıza raporları nesnel ve kişisizdir. // Izvještaji o incidentima su činjenični i bezlični.",
      [['Um 14:20 Uhr wurde der Server durch einen Stromausfall heruntergefahren.', "At 2:20 p.m. the server was shut down by a power failure. // Saat 14:20'de sunucu bir elektrik kesintisi nedeniyle kapandı. // U 14:20 server je isključen uslijed nestanka struje."]]],
    v: [n('Ausfallzeit', 'f', 'die Ausfallzeiten', "downtime // kesinti süresi // vrijeme zastoja"), vb('beheben', 'behebt|behob|hat behoben', "to remedy, fix // gidermek // otkloniti")],
    r: 'stoerfall ursachenanalyse handlungsbedarf',
    x: [
      W('description', "Write an incident report (130–170 words) for this (fictional) event: Tuesday, 9:15 – the online shop of your company was unavailable for 3 hours; cause: an update was installed without a test; customers could not order; IT restored the old version at 12:10; measures: tests on a test server, updates only at night, information to customers. Use headings (Vorfall – Ursache – Auswirkungen – Maßnahmen), passive forms (at least five) and one 'hätte … werden müssen'. // Bu (kurgusal) olay için bir arıza raporu yazın (130–170 sözcük). Başlıklar, en az beş edilgen yapı ve bir 'hätte … werden müssen' kullanın. // Napišite izvještaj o incidentu (130–170 riječi) za ovaj (izmišljeni) događaj. Koristite naslove, najmanje pet pasivnih oblika i jedno 'hätte … werden müssen'.", 130, 170, ['structure', 'grammar', 'formality', 'task'],
        'Störfallbericht – Ausfall des Onlineshops (fiktives Beispiel)\n\nVorfall: Am Dienstag um 9:15 Uhr war der Onlineshop für rund drei Stunden nicht erreichbar. Der Fehler wurde von einer Kundin über die Hotline gemeldet.\n\nUrsache: Am Vormittag war ein Software-Update installiert worden, ohne dass es zuvor getestet worden war. Durch einen Konflikt mit dem Zahlungsmodul wurde der Shop vollständig blockiert. Das Update hätte vor der Installation auf einem Testserver geprüft werden müssen.\n\nAuswirkungen: Während der Ausfallzeit konnten keine Bestellungen aufgegeben werden. Der Umsatzverlust wird derzeit ermittelt.\n\nMaßnahmen: Um 12:10 Uhr wurde die vorherige Version von der IT-Abteilung wiederhergestellt; der Fehler war damit behoben. Künftig werden alle Updates zunächst auf einem Testserver geprüft und nur nachts eingespielt. Betroffene Kundinnen und Kunden werden per E-Mail informiert.',
        ["four headings // dört başlık // četiri naslova", "5+ passive forms // 5+ edilgen yapı // 5+ pasivnih oblika", "one 'hätte … werden müssen' // bir 'hätte … werden müssen' // jedno 'hätte … werden müssen'", "exact times, no speculation // kesin saatler, tahmin yok // tačna vremena, bez nagađanja"]),
      O('sentence_ordering', 'Ordnen Sie die Teile eines Störfallberichts.', 'Vorfall: Was ist wann passiert? || Ursache: Wodurch wurde der Fehler ausgelöst? || Auswirkungen: Wer war betroffen? || Maßnahmen: Was wurde getan, was wird geändert?', { unit: 'sentence' }),
    ],
  },
  6: {
    i: "Listening: a project status meeting – who reports what, and what is decided. // Dinleme: bir proje durum toplantısı – kim neyi raporluyor, ne karar veriliyor. // Slušanje: sastanak o statusu projekta – ko šta izvještava i šta se odlučuje.",
    v: [n('Statusmeeting', 'n', 'die Statusmeetings', "status meeting // durum toplantısı // statusni sastanak"), w('im Verzug sein', 'phrase', "to be behind schedule // gecikmede olmak // kasniti (s rokom)"), vb('eskalieren', 'eskaliert|eskalierte|hat eskaliert', "to escalate (to management) // üst yönetime taşımak // eskalirati (prema upravi)", { id: 'eskalieren-management' })],
    r: 'sachstand meilenstein abweichung',
    d: dl("Projektstatus-Meeting // Proje durum toplantısı // Sastanak o statusu projekta", "Weekly status meeting of a (fictional) team introducing a new ticket system in a municipal administration. // Bir belediyede yeni bir başvuru sistemi kuran (kurgusal) bir ekibin haftalık durum toplantısı. // Sedmični sastanak (izmišljenog) tima koji uvodi novi sistem zahtjeva u gradskoj upravi.", [
      ['Frau Petrović', 'Guten Morgen zusammen. Kurzer Sachstand bitte, Herr Lang – wie sieht es mit der Datenmigration aus?', "Good morning, everyone. A brief status update please, Mr Lang – how's the data migration going? // Herkese günaydın. Kısa bir durum bilgisi lütfen, Bay Lang – veri taşıma ne durumda? // Dobro jutro svima. Kratko stanje, molim, gospodine Lang – kako stoji migracija podataka?"],
      ['Herr Lang', 'Rund achtzig Prozent der Altdaten sind übertragen worden. Bei den restlichen gibt es Formatprobleme; die müssen teilweise von Hand korrigiert werden. Wir sind damit etwa eine Woche im Verzug.', "Around eighty percent of the old data has been transferred. The rest has format problems; some of it has to be corrected by hand. That puts us about a week behind schedule. // Eski verilerin yaklaşık yüzde sekseni aktarıldı. Geri kalanında format sorunları var; bir kısmının elle düzeltilmesi gerekiyor. Bu yüzden yaklaşık bir hafta gerideyiz. // Otprilike osamdeset posto starih podataka je preneseno. Kod ostatka postoje problemi s formatom; dio se mora ručno ispraviti. Time kasnimo otprilike sedmicu."],
      ['Frau Petrović', 'Gefährdet das den Meilenstein Ende März?', "Does that put the end-of-March milestone at risk? // Bu mart sonu aşamasını tehlikeye atıyor mu? // Ugrožava li to ključnu fazu krajem marta?"],
      ['Herr Lang', 'Nicht, wenn wir für zwei Wochen eine zusätzliche Person bekommen. Sonst wird es knapp.', "Not if we get an additional person for two weeks. Otherwise it'll be tight. // İki haftalığına ek bir kişi alırsak hayır. Yoksa sıkışık olur. // Ne, ako dobijemo jednu osobu više na dvije sedmice. Inače će biti tijesno."],
      ['Frau Ahmed', 'Die Schulungen für die Sachbearbeiter sind übrigens alle durchgeführt worden. Die Rückmeldungen waren überwiegend positiv.', "By the way, all the training sessions for the case workers have been held. The feedback was mostly positive. // Bu arada memurlar için tüm eğitimler yapıldı. Geri bildirimler çoğunlukla olumluydu. // Usput, sve obuke za referente su održane. Povratne informacije su uglavnom pozitivne."],
      ['Frau Petrović', 'Sehr gut. Dann halte ich fest: Schulungen abgeschlossen, Migration eine Woche im Verzug. Die Personalfrage eskaliere ich heute noch an die Amtsleitung.', "Very good. Then I'll note: training completed, migration one week behind. I'll escalate the staffing question to the head of department today. // Çok iyi. O hâlde kaydediyorum: Eğitimler tamamlandı, taşıma bir hafta geride. Personel meselesini bugün daire başkanlığına iletiyorum. // Vrlo dobro. Onda konstatujem: obuke završene, migracija kasni sedmicu. Kadrovsko pitanje danas ću eskalirati prema rukovodstvu."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist die Datenmigration im Verzug?', ['Ein Teil der Daten hat Formatprobleme und muss von Hand korrigiert werden.', 'Der Server ist ausgefallen.', 'Herr Lang war im Urlaub.'], 0),
      C('dialogue_comprehension', 'Unter welcher Bedingung ist der Meilenstein nicht gefährdet?', ['wenn das Team für zwei Wochen eine zusätzliche Person bekommt', 'wenn die Schulungen verschoben werden', 'wenn man auf die Altdaten verzichtet'], 0),
      C('speaker_intention', 'Was bedeutet „Die Personalfrage eskaliere ich an die Amtsleitung“?', ['Sie gibt das Problem an die höhere Leitungsebene weiter, damit dort entschieden wird.', 'Sie macht einen Streit daraus.', 'Sie löst das Problem selbst.'], 0),
      W('short_message', "Write the short results note (Ergebnisprotokoll, 50–70 words) of this meeting in the passive. // Bu toplantının kısa sonuç tutanağını edilgen yapıyla yazın (50–70 sözcük). // Napišite kratki zapisnik s rezultatima ovog sastanka u pasivu (50–70 riječi).", 50, 70, ['grammar', 'task', 'formality'],
        'Ergebnisprotokoll Statusmeeting (fiktiv)\n1. Datenmigration: Rund 80 % der Altdaten sind übertragen worden; der Rest muss teilweise von Hand korrigiert werden. Verzug: ca. eine Woche.\n2. Schulungen: Alle Schulungen wurden durchgeführt; Rückmeldungen überwiegend positiv.\n3. Personal: Eine zusätzliche Person für zwei Wochen wird bei der Amtsleitung beantragt (Frau Petrović).',
        ["only results, no discussion // yalnızca sonuçlar // samo rezultati", "passive forms // edilgen yapılar // pasivni oblici"]),
    ],
  },
  7: {
    i: "The impersonal passive: Hier wird nicht geraucht. Es wurde lange diskutiert. // Kişisiz edilgen: Hier wird nicht geraucht. Es wurde lange diskutiert. // Bezlični pasiv: Hier wird nicht geraucht. Es wurde lange diskutiert.",
    g: ['de-g-passive-advanced', "Verbs without an accusative object can form an impersonal passive. es fills the Vorfeld only if nothing else is there: Es wird gearbeitet. / Heute wird gearbeitet. // Nesnesiz fiiller kişisiz edilgen kurabilir. // Glagoli bez akuzativnog objekta mogu graditi bezlični pasiv.",
      [['Am Wochenende wird in der Werkstatt nicht gearbeitet.', "There is no work in the workshop at the weekend. // Hafta sonu atölyede çalışılmaz. // Vikendom se u radionici ne radi."], ['Es wurde bis Mitternacht verhandelt.', "Negotiations went on until midnight. // Gece yarısına kadar müzakere edildi. // Pregovaralo se do ponoći."]]],
    v: [w('unpersönlich', 'adjective', "impersonal // kişisiz // bezličan")],
    s: [s('Im Lesesaal wird nicht telefoniert.', "There is no phoning in the reading room. // Okuma salonunda telefonla konuşulmaz. // U čitaonici se ne telefonira.", 'telefoniert')],
    x: [
      I('sentence_transformation', 'Unpersönliches Passiv ohne „es“: Man hat in der Sitzung viel gelacht.', ['In der Sitzung wurde viel gelacht.', 'In der Sitzung ist viel gelacht worden.']),
      C('correct_sentence_selection', 'Welche Formulierung passt auf ein Schild in einer Klinik?', ['Hier wird nicht geraucht.', 'Hier raucht man nicht, okay?', 'Es wird hier nicht geraucht werden.'], 0),
      Z('fill_blank', 'Nach dem Vortrag ___ lebhaft diskutiert.', [['wurde', ['wurde', 'wurde es', 'hat']]]),
      K('word_categorization', [['unpersönliches Passiv möglich', ['arbeiten', 'tanzen', 'helfen', 'diskutieren']], ['normales Passiv mit Subjekt', ['den Bericht schreiben', 'die Anlage warten', 'den Kunden informieren']]]),
    ],
  },
  8: {
    i: "Recommendations for action: vocabulary for the final section of a report. // Eylem önerileri: bir raporun son bölümü için sözcükler. // Preporuke za djelovanje: vokabular za završni dio izvještaja.",
    v: [
      n('Handlungsempfehlung', 'f', 'die Handlungsempfehlungen', "recommendation for action // eylem önerisi // preporuka za djelovanje"),
      w('ratsam', 'adjective', "advisable // tavsiye edilir // preporučljiv|uputan"),
      vb('priorisieren', 'priorisiert|priorisierte|hat priorisiert', "to prioritise // önceliklendirmek // dati prioritet"),
      vb('nachjustieren', 'justiert nach|justierte nach|hat nachjustiert', "to readjust, fine-tune // yeniden ayarlamak // doregulisati|prilagoditi"),
      w('flankierend', 'adjective', "accompanying, supporting // destekleyici // prateći|popratni", { reg: 'formal' }),
      w('mittelfristig', 'adjective', "medium-term // orta vadeli // srednjoročan"),
      w('sich empfehlen', 'phrase', "to be advisable // tavsiye edilmek // preporučivati se", { ex: ['Es empfiehlt sich, die Zuständigkeiten schriftlich festzulegen.', "It is advisable to set out responsibilities in writing. // Sorumlulukların yazılı olarak belirlenmesi tavsiye edilir. // Preporučuje se da se nadležnosti pismeno utvrde."] }),
      n('Umsetzbarkeit', 'f', '(kein Plural)', "feasibility, practicability // uygulanabilirlik // provodljivost"),
    ],
    r: 'zustaendigkeit umsetzen langfristig kurzfristig',
    x: [
      K('word_categorization', [['kurzfristig (Wochen)', ['Ansprechperson an den Geräten bereitstellen', 'Anleitung neben das Gerät hängen']], ['mittelfristig (Monate)', ['Einführungskurse für Senioren anbieten', 'Software nachjustieren']], ['langfristig (Jahre)', ['gesamten Medienbestand umstellen', 'Bibliothek umbauen']]]),
      Z('multiple_blanks', 'Es ___ sich, die Maßnahmen zu ___: Zuerst sollte die Schulung erfolgen. ___ wäre eine Informationskampagne sinnvoll.', [['empfiehlt', ['empfiehlt', 'empfahl', 'rät']], ['priorisieren', ['priorisieren', 'privatisieren', 'polarisieren']], ['Flankierend', ['Flankierend', 'Fristgerecht', 'Fehlerhaft']]]),
      C('synonym_selection', '„ratsam“ bedeutet:', ['empfehlenswert', 'rätselhaft', 'verboten'], 0),
      C('vocabulary_in_context', 'Bevor wir die Maßnahme beschließen, prüfen wir ihre ___: Haben wir Geld, Personal und Zeit dafür?', ['Umsetzbarkeit', 'Umgangsform', 'Umweltbilanz'], 0),
    ],
  },
  9: {
    i: "Writing: a report with recommendations for action. // Yazma: eylem önerileri içeren bir rapor. // Pisanje: izvještaj s preporukama za djelovanje.",
    g: ['de-g-passive-advanced', "Recommendations are phrased impersonally: Es wird empfohlen, …; … sollte geprüft werden; Es empfiehlt sich, … // Öneriler kişisiz ifade edilir. // Preporuke se formulišu bezlično.",
      [['Es wird empfohlen, die Öffnungszeiten probeweise zu verlängern.', "It is recommended that opening hours be extended on a trial basis. // Açılış saatlerinin deneme amaçlı uzatılması önerilir. // Preporučuje se da se radno vrijeme probno produži."]]],
    r: 'handlungsempfehlung ratsam priorisieren flankierend mittelfristig sachstand abweichung',
    x: [
      W('essay', "Your (fictional) language school ran a one-semester pilot with online courses. Data you may use: 120 participants; 70 % completed the course (in-person courses: 85 %); participants praise flexibility but miss contact; technical problems in the first weeks. Write a report (180–230 words) with sections: Ausgangslage – Durchführung – Ergebnisse – Handlungsempfehlungen. Use passive forms, at least three recommendations (short/medium-term), and mark the data as an example. // (Kurgusal) dil okulunuz bir dönem çevrim içi kurs denedi. Bölümlere ayrılmış bir rapor yazın (180–230 sözcük); edilgen yapılar ve en az üç öneri kullanın. // Vaša (izmišljena) škola jezika provela je jednosemestralni pilot s online kursevima. Napišite izvještaj (180–230 riječi) s poglavljima; koristite pasiv i najmanje tri preporuke.", 180, 230, ['structure', 'formality', 'grammar', 'coherence', 'task'],
        'Bericht: Pilotprojekt Onlinekurse (Beispieldaten)\n\n1. Ausgangslage\nAufgrund wachsender Nachfrage nach flexiblen Lernangeboten wurde im Wintersemester ein Pilotprojekt mit Onlinekursen durchgeführt.\n\n2. Durchführung\nInsgesamt wurden sechs Kurse mit 120 Teilnehmenden angeboten. Die Lehrkräfte wurden vorab in einem Workshop geschult. In den ersten Wochen kam es zu technischen Problemen, die durch ein Update der Lernplattform behoben werden konnten.\n\n3. Ergebnisse\n70 % der Teilnehmenden haben den Kurs abgeschlossen; in Präsenzkursen liegt dieser Wert bei 85 %. In der Abschlussbefragung wurde vor allem die Flexibilität gelobt, während der fehlende persönliche Kontakt häufig bemängelt wurde.\n\n4. Handlungsempfehlungen\nKurzfristig wird empfohlen, vor Kursbeginn einen Technik-Check anzubieten. Darüber hinaus sollten regelmäßige Kleingruppenphasen eingeplant werden, um den Austausch zu fördern. Mittelfristig empfiehlt es sich, ein hybrides Modell zu prüfen, bei dem Online- und Präsenztermine kombiniert werden. Flankierend wäre eine Betreuung per Sprechstunde sinnvoll, um Abbrüche frühzeitig zu erkennen.',
        ["four sections with headings // başlıklı dört bölüm // četiri dijela s naslovima", "results with numbers, no exaggeration // sayılarla sonuçlar // rezultati s brojevima", "3+ recommendations, prioritised // 3+ öncelikli öneri // 3+ preporuke s prioritetima", "passive and impersonal forms // edilgen ve kişisiz yapılar // pasivni i bezlični oblici"]),
    ],
  },
  10: {
    i: "Review: reports and the advanced passive. // Tekrar: raporlar ve ileri edilgen. // Ponavljanje: izvještaji i napredni pasiv.",
    g: ['de-g-passive-modal', "Passive with modal verbs (muss geprüft werden) is the basis; C1 adds past and Konjunktiv II forms (hätte geprüft werden müssen) and the agent with von/durch/mittels. // Kiplik fiilli edilgen temeldir; C1 geçmiş ve Konjunktiv II biçimlerini ekler. // Pasiv s modalnim glagolima je osnova; C1 dodaje prošle oblike i Konjunktiv II.",
      [['Der Fehler hätte durch einen einfachen Test entdeckt werden können.', "The error could have been discovered by a simple test. // Hata basit bir testle fark edilebilirdi. // Greška se mogla otkriti jednostavnim testom."]]],
    r: 'sachstand abschlussbericht meilenstein abweichung stoerfall handlungsbedarf fristgerecht mittels beheben ausfallzeit ratsam priorisieren umsetzbarkeit',
    x: [
      I('sentence_transformation', 'Passiv Perfekt: Die Firma hat alle Kunden informiert.', ['Alle Kunden sind von der Firma informiert worden.', 'Alle Kunden sind informiert worden.']),
      I('grammar_correction', 'Korrigieren Sie: Die Daten sind gestern gesichert geworden.', ['Die Daten sind gestern gesichert worden.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Der Schaden ist entstanden, weil das Kabel hätte ersetzt werden müssen.', 'Der Schaden ist entstanden, weil das Kabel ersetzt werden müssen hätte.', 'Der Schaden ist entstanden, weil das Kabel hätte ersetzt müssen werden.'], 0),
      M('word_matching', [['von', 'handelnde Person'], ['durch', 'Ursache oder Vermittler'], ['mittels', 'Instrument, formell'], ['es (unpersönlich)', 'nur im Vorfeld als Platzhalter']]),
      P('repeat_sentence', { text: 'Die Kundinnen und Kunden hätten früher informiert werden müssen.' }),
    ],
  },
};
