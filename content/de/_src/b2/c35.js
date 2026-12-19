const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Reporting and distancing: indirect speech and sollen/wollen. // Aktarma ve mesafe koyma: dolaylı anlatım ve sollen/wollen. // Prenošenje i ograđivanje: indirektni govor i sollen/wollen.",
    g: ['de-g-konjunktiv-i-indirect-speech', "Report others' statements with Konjunktiv I (sie sei, er habe, es werde) or with laut/zufolge; distance yourself with sollen (Laut Bericht soll … = it is said) and wollen (Er will … = he claims). // Başkalarının sözlerini Konjunktiv I ile aktarın; sollen/wollen ile mesafe koyun. // Tuđe izjave prenosite konjunktivom I; ogradite se sa sollen/wollen.",
      [['Die Ministerin sagte, sie sei mit dem Ergebnis zufrieden. Laut Bericht soll das Projekt aber teurer werden.', "The minister said she was satisfied with the result. According to the report, however, the project is said to be getting more expensive. // Bakan sonuçtan memnun olduğunu söyledi. Ancak rapora göre projenin daha pahalı olacağı söyleniyor. // Ministrica je rekla da je zadovoljna rezultatom. Prema izvještaju, međutim, projekat bi trebao biti skuplji."]]],
    v: [
      w('zufolge', 'preposition', "according to (+ Dat., often after the noun) // -e göre // prema (+ dativ, često iza imenice)"),
      vb('sich distanzieren', 'distanziert sich|distanzierte sich|hat sich distanziert', "to distance oneself // mesafe koymak // ograditi se"),
      w('eigenen Angaben zufolge', 'phrase', "according to his/her/their own statements // kendi beyanına göre // prema vlastitim navodima"),
    ],
    r: 'angeblich laut wiedergeben',
    s: [
      s('Dem Unternehmen zufolge wurden keine Daten gestohlen.', "According to the company, no data was stolen. // Şirkete göre hiçbir veri çalınmadı. // Prema navodima preduzeća, nikakvi podaci nisu ukradeni.", 'zufolge'),
      s('Der Zeuge will den Täter genau gesehen haben.', "The witness claims to have seen the perpetrator clearly. // Tanık faili açıkça gördüğünü iddia ediyor. // Svjedok tvrdi da je jasno vidio počinioca.", 'will'),
    ],
    x: [
      I('sentence_transformation', 'Indirekte Rede: Der Sprecher sagt: „Die Verhandlungen laufen gut.“ → Der Sprecher sagt, die Verhandlungen …', ['Der Sprecher sagt, die Verhandlungen liefen gut.', 'Der Sprecher sagt, die Verhandlungen würden gut laufen.', 'die Verhandlungen liefen gut', 'die Verhandlungen würden gut laufen']),
      I('sentence_transformation', 'Indirekte Rede: Sie sagte: „Ich habe keine Zeit.“ → Sie sagte, sie …', ['Sie sagte, sie habe keine Zeit.', 'sie habe keine Zeit']),
      C('mc_comprehension', 'Was bedeutet „Der Politiker soll Geld angenommen haben“?', ['Man sagt/berichtet, dass er Geld angenommen hat – es ist nicht bewiesen.', 'Er muss Geld annehmen.', 'Er behauptet selbst, Geld angenommen zu haben.'], 0),
      C('mc_comprehension', 'Was bedeutet „Er will das nicht gewusst haben“?', ['Er behauptet, es nicht gewusst zu haben (man zweifelt daran).', 'Er möchte es nicht wissen.', 'Man sagt, dass er es nicht wusste.'], 0),
      Z('fill_blank', 'Dem Bericht ___ ist die Zahl der Unfälle gesunken.', [['zufolge', ['zufolge', 'laut', 'gemäß']]]),
    ],
  },
  2: {
    i: "All forms of the passive at a glance. // Edilgenin tüm biçimleri bir bakışta. // Svi oblici pasiva na jedan pogled.",
    g: ['de-g-passive-modal', "Vorgangspassiv: wird geprüft; Zustandspassiv: ist geprüft; with modal: muss geprüft werden; alternatives: lässt sich prüfen, ist zu prüfen, ist prüfbar. // Süreç: wird geprüft; durum: ist geprüft; modal: muss geprüft werden; alternatifler: lässt sich prüfen, ist zu prüfen. // Radnja: wird geprüft; stanje: ist geprüft; modal: muss geprüft werden; alternative: lässt sich prüfen, ist zu prüfen.",
      [['Der Antrag muss bis Freitag geprüft werden. – Er ist schon geprüft. – Das lässt sich schnell prüfen.', "The application must be checked by Friday. – It has already been checked. – That can be checked quickly. // Başvuru cumaya kadar incelenmeli. – Zaten incelendi. – Bu hızlıca incelenebilir. // Zahtjev mora biti provjeren do petka. – Već je provjeren. – To se može brzo provjeriti."]]],
    v: [
      w('prüfbar', 'adjective', "checkable, verifiable // kontrol edilebilir // provjerljiv"),
      w('umsetzbar', 'adjective', "feasible, implementable // uygulanabilir // provodiv|izvodljiv"),
    ],
    r: 'genehmigen untersagt gestattet',
    s: [
      s('Der Vorschlag ist kurzfristig kaum umsetzbar.', "The proposal is hardly feasible in the short term. // Öneri kısa vadede pek uygulanabilir değil. // Prijedlog je kratkoročno teško provodiv.", 'umsetzbar'),
    ],
    x: [
      K('word_categorization', [['Vorgang', ['Die Straße wird gesperrt.', 'Die Daten wurden geprüft.']], ['Zustand', ['Die Straße ist gesperrt.', 'Die Daten sind geprüft.']], ['Passiv-Alternative', ['Das lässt sich ändern.', 'Die Frist ist einzuhalten.', 'Das ist machbar.']]]),
      I('sentence_transformation', 'Passiv mit Modalverb: Man muss die Rechnung bis Montag bezahlen. → Die Rechnung …', ['Die Rechnung muss bis Montag bezahlt werden.']),
      I('sentence_transformation', 'Alternative mit „sich lassen“: Das Problem kann gelöst werden. → Das Problem …', ['Das Problem lässt sich lösen.']),
      I('sentence_transformation', 'Alternative mit „sein + zu“: Die Regeln müssen beachtet werden. → Die Regeln …', ['Die Regeln sind zu beachten.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Unterlagen hätten früher eingereicht werden müssen.', 'Die Unterlagen hätten früher eingereicht müssen werden.', 'Die Unterlagen hätten früher eingereicht worden müssen.'], 0),
    ],
  },
  3: {
    i: "Nominal style: decoding and producing dense phrases. // İsim ağırlıklı üslup: yoğun ifadeleri çözmek ve üretmek. // Nominalni stil: dešifrovanje i stvaranje gustih izraza.",
    g: ['de-g-nominalization', "Verbal → nominal: weil die Preise steigen → wegen steigender Preise; nachdem man lange diskutiert hatte → nach langer Diskussion; with participial attribute: die nach langer Diskussion getroffene Entscheidung. // Fiil → isim: weil die Preise steigen → wegen steigender Preise. // Glagolski → nominalni: weil die Preise steigen → wegen steigender Preise.",
      [['Die nach langer Diskussion getroffene Entscheidung wurde von allen akzeptiert.', "The decision taken after long discussion was accepted by everyone. // Uzun bir tartışmadan sonra alınan karar herkes tarafından kabul edildi. // Odluka donesena nakon duge rasprave prihvaćena je od svih."]]],
    v: [
      n('Nominalstil', 'm', '(kein Plural)', "nominal style // isim ağırlıklı üslup // nominalni stil"),
      n('Verbalstil', 'm', '(kein Plural)', "verbal style // fiil ağırlıklı üslup // glagolski stil"),
    ],
    r: 'fachbegriff',
    s: [
      s('Nach Abschluss der Bauarbeiten wird die Straße wieder freigegeben.', "After completion of the construction work, the road will be reopened. // İnşaat çalışmalarının tamamlanmasının ardından yol yeniden açılacak. // Nakon završetka građevinskih radova ulica će ponovo biti otvorena.", 'Nach Abschluss'),
    ],
    x: [
      I('sentence_transformation', 'Nominalisieren Sie: Weil es stark regnete, fiel das Konzert aus. → Wegen …', ['Wegen starken Regens fiel das Konzert aus.', 'Wegen des starken Regens fiel das Konzert aus.']),
      I('sentence_transformation', 'Verbalisieren Sie: Nach Eingang Ihrer Zahlung versenden wir die Ware. → Nachdem …', ['Nachdem Ihre Zahlung eingegangen ist, versenden wir die Ware.']),
      I('sentence_transformation', 'Funktionsverbgefüge: Wir müssen eine Entscheidung treffen. → Wir müssen …', ['Wir müssen entscheiden.', 'Wir müssen uns entscheiden.']),
      C('mc_comprehension', 'Was bedeutet „die von der Regierung geplante Reform“?', ['die Reform, die die Regierung plant/geplant hat', 'die Regierung, die eine Reform plant', 'eine Reform gegen die Regierung'], 0),
      M('word_matching', [['in Kraft treten', 'gültig werden'], ['zur Verfügung stellen', 'geben, bereitstellen'], ['Kritik üben', 'kritisieren'], ['in Frage kommen', 'möglich sein']]),
    ],
  },
  4: {
    i: "Exam training: reading – a practice text in exam style (original practice material). // Sınav hazırlığı: okuma – sınav tarzında bir alıştırma metni (özgün alıştırma materyali). // Priprema za ispit: čitanje – vježbovni tekst u stilu ispita (originalni materijal za vježbu).",
    v: [
      n('Leseverstehen', 'n', '(kein Plural)', "reading comprehension // okuduğunu anlama // razumijevanje pročitanog"),
      n('Aufgabenstellung', 'f', 'die Aufgabenstellungen', "task instructions // görev tanımı // postavka zadatka"),
      n('Prüfungsteil', 'm', 'die Prüfungsteile', "part of the exam // sınav bölümü // dio ispita"),
      vb('ankreuzen', 'kreuzt an|kreuzte an|hat angekreuzt', "to tick, to mark with a cross // işaretlemek // označiti krstićem"),
    ],
    r: 'ueberfliegen gezielt lesestrategie kernaussage',
    rd: rd('Vier-Tage-Woche: Modell der Zukunft?', 'article', `
Übungstext im Stil einer Prüfung. Die genannten Firmen und Personen sind fiktiv.

Seit einigen Jahren wird in vielen Ländern über die Vier-Tage-Woche diskutiert. Die Idee: Beschäftigte arbeiten an vier statt an fünf Tagen – je nach Modell bei gleicher Wochenarbeitszeit, also mit längeren Arbeitstagen, oder bei reduzierter Stundenzahl und gleichem Lohn.

Befürworter argumentieren, ein zusätzlicher freier Tag steigere Motivation und Gesundheit. Wer ausgeruht sei, arbeite konzentrierter und mache weniger Fehler. Zudem könnten Unternehmen damit im Wettbewerb um Fachkräfte punkten. Die fiktive Softwarefirma „Nordlicht“ etwa berichtet, seit der Umstellung gingen deutlich mehr Bewerbungen ein.

Kritiker geben dagegen zu bedenken, dass sich das Modell nicht auf alle Branchen übertragen lasse. In Krankenhäusern, im Handel oder in der Pflege müsse der Betrieb an allen Tagen weiterlaufen; eine Verkürzung der Arbeitszeit erfordere dort zusätzliches Personal, das ohnehin fehle. Auch die Verdichtung der Arbeit sei ein Risiko: Wer dieselbe Arbeit in weniger Zeit erledigen solle, gerate womöglich stärker unter Druck.

Die bisherigen Erfahrungen aus Pilotprojekten in verschiedenen Ländern werden unterschiedlich interpretiert. Viele beteiligte Unternehmen wollten das Modell beibehalten; allerdings nahmen an solchen Projekten meist Firmen teil, die ohnehin offen für Veränderungen waren. Ob die Ergebnisse verallgemeinerbar sind, ist daher umstritten. Einig sind sich die meisten Fachleute nur in einem Punkt: Eine Lösung für alle wird es kaum geben.`,
      [['die Umstellung', "changeover // geçiş // prelazak|promjena"], ['punkten', "to score points // puan kazanmak, öne çıkmak // bodovati|ostvariti prednost"], ['die Verdichtung', "intensification // yoğunlaşma // zgušnjavanje|intenziviranje"], ['beibehalten', "to keep, to retain // sürdürmek // zadržati"], ['verallgemeinerbar', "generalizable // genellenebilir // moguće uopštiti"]],
      [
        q('main_idea', 'Welche Aussage fasst den Text am besten zusammen?', ['Die Vier-Tage-Woche hat Vor- und Nachteile; ob sie für alle passt, ist offen.', 'Die Vier-Tage-Woche ist für alle Branchen die beste Lösung.', 'Die Vier-Tage-Woche wurde überall abgeschafft.'], 0),
        q('specific_information', 'Was berichtet die fiktive Firma „Nordlicht“?', ['Seit der Umstellung gehen deutlich mehr Bewerbungen ein.', 'Die Mitarbeiter sind häufiger krank.', 'Sie hat die Vier-Tage-Woche wieder abgeschafft.'], 0),
        q('mc_comprehension', 'Warum sind die Ergebnisse der Pilotprojekte laut Text umstritten?', ['Weil meist Firmen teilnahmen, die ohnehin offen für Veränderungen waren.', 'Weil es keine Ergebnisse gab.', 'Weil alle Firmen dagegen waren.'], 0),
        TF('Laut Kritikern lässt sich das Modell leicht auf Krankenhäuser übertragen.', false),
        q('contextual_vocabulary', 'Was bedeutet „Verdichtung der Arbeit“?', ['dieselbe Arbeit in weniger Zeit erledigen müssen', 'weniger Arbeit haben', 'Arbeit im Büro statt zu Hause'], 0),
      ]),
    x: [
      C('scenario_decision', 'Sie haben im Leseteil noch fünf Minuten und zwei offene Aufgaben. Was ist meist die beste Strategie?', ['beide Fragen lesen, gezielt nach Schlüsselwörtern suchen und auf jeden Fall eine Antwort ankreuzen', 'den ganzen Text noch einmal Wort für Wort lesen', 'die Aufgaben leer lassen'], 0),
    ],
  },
  5: {
    i: "Exam training: listening – a radio discussion in exam style (practice material). // Sınav hazırlığı: dinleme – sınav tarzında bir radyo tartışması. // Priprema za ispit: slušanje – radio-diskusija u stilu ispita.",
    v: [
      n('Hörverstehen', 'n', '(kein Plural)', "listening comprehension // dinlediğini anlama // razumijevanje slušanog"),
      n('Stichpunkt', 'm', 'die Stichpunkte', "key point, note // not, anahtar nokta // natuknica"),
      vb('mitschreiben', 'schreibt mit|schrieb mit|hat mitgeschrieben', "to take notes // not almak // bilježiti (dok slušaš)"),
    ],
    r: 'zwischen-den-zeilen ausweichend',
    d: dl("Prüfungstraining Hören: Ehrenamt im Wandel // Dinleme alıştırması: Değişen gönüllülük // Vježba slušanja: volontiranje u promjeni", "Practice in exam style: a radio discussion with a presenter, a club chairwoman and a student. All persons are fictional. // Sınav tarzında alıştırma: sunucu, bir dernek başkanı ve bir öğrenciyle radyo tartışması. Tüm kişiler kurgusaldır. // Vježba u stilu ispita: radio-diskusija s voditeljem, predsjednicom udruženja i studentom. Sve osobe su izmišljene.", [
      ['Moderator', 'Viele Vereine klagen, dass ihnen die Ehrenamtlichen ausgehen. Frau Lenz, Sie leiten einen Sportverein. Stimmt das?', "Many clubs complain that they're running out of volunteers. Ms Lenz, you run a sports club. Is that true? // Birçok dernek gönüllülerin tükendiğinden yakınıyor. Bayan Lenz, bir spor kulübü yönetiyorsunuz. Bu doğru mu? // Mnoga udruženja se žale da im ponestaje volontera. Gospođo Lenz, vi vodite sportski klub. Je li to tačno?"],
      ['Frau Lenz', 'Zum Teil. Für einzelne Aktionen, etwa ein Sommerfest, finden wir sofort Helfer. Schwierig wird es bei Ämtern, die man über Jahre übernehmen soll – Kassenwart zum Beispiel. Dafür meldet sich kaum jemand.', "Partly. For individual events, such as a summer party, we find helpers immediately. It gets difficult with positions that people are supposed to take on for years – treasurer, for example. Hardly anyone volunteers for that. // Kısmen. Yaz şenliği gibi tek seferlik etkinlikler için hemen yardımcı buluyoruz. Zor olan, yıllarca üstlenilmesi gereken görevler – mesela saymanlık. Buna neredeyse kimse gönüllü olmuyor. // Djelimično. Za pojedinačne akcije, recimo ljetnu zabavu, odmah nađemo pomagače. Teško postaje kod funkcija koje treba preuzeti godinama – blagajnik, na primjer. Za to se skoro niko ne javlja."],
      ['Moderator', 'Herr Ahmadi, Sie engagieren sich in einer Initiative für Nachhilfe. Warum nicht im Verein?', "Mr Ahmadi, you're involved in a tutoring initiative. Why not in a club? // Bay Ahmadi, bir ders desteği girişiminde gönüllüsünüz. Neden bir dernekte değil? // Gospodine Ahmadi, angažovani ste u inicijativi za instrukcije. Zašto ne u udruženju?"],
      ['Herr Ahmadi', 'Weil ich flexibel bleiben muss. Ich studiere und jobbe nebenbei. Bei unserer Initiative trage ich mich online ein, wenn ich Zeit habe. Das passt besser zu meinem Leben als eine feste Verpflichtung.', "Because I have to stay flexible. I study and have a part-time job. With our initiative I sign up online when I have time. That fits my life better than a fixed commitment. // Çünkü esnek kalmam gerekiyor. Okuyorum ve yanında çalışıyorum. Girişimimizde vaktim olduğunda çevrim içi kaydoluyorum. Bu, benim hayatıma sabit bir yükümlülükten daha iyi uyuyor. // Zato što moram ostati fleksibilan. Studiram i usput radim. U našoj inicijativi se upišem online kad imam vremena. To bolje odgovara mom životu nego stalna obaveza."],
      ['Frau Lenz', 'Das verstehe ich gut. Wir überlegen deshalb, Aufgaben in kleinere Projekte aufzuteilen. Zumal viele junge Leute sich durchaus engagieren wollen – nur eben anders als früher.', "I understand that well. That's why we're considering splitting tasks into smaller projects. Especially as many young people do want to get involved – just differently from before. // Bunu çok iyi anlıyorum. Bu yüzden görevleri daha küçük projelere bölmeyi düşünüyoruz. Üstelik birçok genç gerçekten katılmak istiyor – sadece eskisinden farklı şekilde. // To dobro razumijem. Zato razmišljamo da zadatke podijelimo u manje projekte. Pogotovo što mnogi mladi itekako žele da se angažuju – samo drugačije nego ranije."],
      ['Moderator', 'Also kein Rückgang, sondern ein Wandel?', "So not a decline, but a change? // Yani bir azalma değil, bir değişim mi? // Dakle, ne pad, nego promjena?"],
      ['Frau Lenz', 'So würde ich es formulieren, ja.', "That's how I'd put it, yes. // Evet, ben de böyle ifade ederdim. // Tako bih to formulisala, da."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wofür findet der Verein laut Frau Lenz schwer Freiwillige?', ['für Ämter, die man über Jahre übernehmen soll', 'für das Sommerfest', 'für Sportkurse'], 0),
      C('dialogue_comprehension', 'Warum engagiert sich Herr Ahmadi lieber in einer Initiative?', ['Er muss wegen Studium und Job flexibel bleiben.', 'Er mag keine Vereine.', 'Er bekommt dort Geld.'], 0),
      C('listen_select', 'Was plant der Verein?', ['Aufgaben in kleinere Projekte aufzuteilen', 'den Verein zu schließen', 'neue Mitglieder zu bezahlen'], 0),
      C('main_idea', 'Was ist das Fazit der Diskussion?', ['Das Ehrenamt geht nicht zurück, sondern verändert sich.', 'Junge Leute engagieren sich gar nicht mehr.', 'Vereine sind überflüssig.'], 0),
      I('listen_type', 'Welches Amt nennt Frau Lenz als Beispiel? (ein Wort)', ['Kassenwart']),
    ],
  },
  6: {
    i: "Connectors overview: deshalb, dennoch, folglich, wohingegen, zumal. // Bağlaçlara genel bakış. // Pregled veznika.",
    g: ['de-g-argumentation-connectors', "Position matters: adverbs (deshalb, dennoch, folglich) take position 1 with inversion; subordinating conjunctions (wohingegen, zumal, obwohl) send the verb to the end. // Konum önemlidir: zarflar 1. konumda devrik; yan cümle bağlaçları fiili sona gönderir. // Pozicija je važna: prilozi na prvom mjestu s inverzijom; veznici zavisnih rečenica šalju glagol na kraj.",
      [['Die Kosten sind gestiegen; dennoch halten wir am Projekt fest, zumal die Nachfrage groß ist.', "Costs have risen; nevertheless we're sticking to the project, especially as demand is high. // Maliyetler arttı; yine de projeye bağlı kalıyoruz, üstelik talep büyük. // Troškovi su porasli; ipak se držimo projekta, pogotovo što je potražnja velika."]]],
    v: [
      w('gleichwohl', 'adverb', "nevertheless (formal) // yine de (resmî) // ipak|uprkos tome (formalno)"),
      w('demzufolge', 'adverb', "consequently, accordingly // bunun sonucunda // shodno tome"),
    ],
    r: 'dennoch folglich wohingegen zumal infolgedessen',
    s: [
      s('Die Umfrage war nicht repräsentativ; gleichwohl liefert sie interessante Hinweise.', "The survey was not representative; nevertheless it provides interesting indications. // Anket temsil edici değildi; yine de ilginç ipuçları veriyor. // Anketa nije bila reprezentativna; ipak pruža zanimljive naznake.", 'gleichwohl'),
    ],
    x: [
      K('word_categorization', [['Grund', ['zumal', 'da', 'weil']], ['Folge', ['deshalb', 'folglich', 'demzufolge']], ['Gegensatz / Einschränkung', ['dennoch', 'wohingegen', 'gleichwohl']]]),
      Z('multiple_blanks', 'Das Angebot ist günstig; ___ lehnen wir es ab, ___ die Qualität nicht stimmt.', [['dennoch', ['dennoch', 'folglich', 'zumal']], ['zumal', ['zumal', 'dennoch', 'deshalb']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Er arbeitet gern im Team, wohingegen sie lieber allein arbeitet.', 'Er arbeitet gern im Team, wohingegen arbeitet sie lieber allein.', 'Er arbeitet gern im Team, wohingegen sie arbeitet lieber allein.'], 0),
      I('sentence_transformation', 'Verbinden Sie mit „folglich“: Der Zug hatte Verspätung. Wir haben den Anschluss verpasst.', ['Der Zug hatte Verspätung, folglich haben wir den Anschluss verpasst.', 'Der Zug hatte Verspätung; folglich haben wir den Anschluss verpasst.', 'Der Zug hatte Verspätung. Folglich haben wir den Anschluss verpasst.']),
      M('word_matching', [['deshalb', 'aus diesem Grund'], ['dennoch', 'trotzdem'], ['zumal', 'besonders weil'], ['wohingegen', 'während dagegen']]),
    ],
  },
  7: {
    i: "Exam training: writing a forum post with a clear opinion. // Sınav hazırlığı: net bir görüş içeren forum yazısı. // Priprema za ispit: pisanje objave na forumu s jasnim mišljenjem.",
    g: ['de-g-argumentation-connectors', "A forum post needs: reference to the topic, own opinion, two to three arguments with connectors (zum einen … zum anderen, außerdem, allerdings), an example, a conclusion. // Forum yazısı: konuya atıf, görüş, bağlaçlarla argümanlar, örnek, sonuç. // Objava na forumu: osvrt na temu, mišljenje, argumenti s veznicima, primjer, zaključak.",
      [['Zum einen spart man Zeit, zum anderen ist man flexibler – allerdings fehlt der persönliche Kontakt.', "On the one hand you save time, on the other you're more flexible – however, personal contact is lacking. // Bir yandan zaman kazanılır, öte yandan daha esnek olunur – ancak kişisel temas eksik kalır. // S jedne strane štedi se vrijeme, s druge strane je čovjek fleksibilniji – ali nedostaje lični kontakt."]]],
    v: [n('Forumsbeitrag', 'm', 'die Forumsbeiträge', "forum post // forum yazısı // objava na forumu"), n('Bewertungskriterium', 'n', 'die Bewertungskriterien', "assessment criterion // değerlendirme ölçütü // kriterij ocjenjivanja")],
    r: 'argument einwand meinung',
    x: [
      W('argument', "Exam-style task (practice): In an online forum the question is 'Sollten Schulen das Handy im Unterricht komplett verbieten?' Write a forum post (150–200 words): state your opinion, give at least two arguments with examples, address a counterargument, conclude. Use connectors (zum einen … zum anderen, außerdem, allerdings, folglich, zumal). Write about 150 words or more, as in many B2 exams. // Sınav tarzı görev: forum yazısı (150–200 sözcük). // Zadatak u stilu ispita: objava na forumu (150–200 riječi).", 150, 200, ['task', 'coherence', 'grammar', 'vocabulary', 'structure'],
        'Ich habe die Diskussion hier mit Interesse gelesen und möchte meine Sicht ergänzen.\n\nMeiner Meinung nach sollten Schulen das Handy nicht komplett verbieten, aber klare Regeln aufstellen. Zum einen gehört das Smartphone heute zum Alltag, und Schülerinnen und Schüler müssen lernen, verantwortungsvoll damit umzugehen. Ein Verbot verschiebt dieses Problem nur auf die Zeit nach der Schule. Zum anderen kann das Handy im Unterricht sinnvoll sein, zum Beispiel für Recherchen oder Vokabel-Apps.\n\nAllerdings verstehe ich die Lehrkräfte, die sich über ständige Ablenkung beschweren. Wenn während einer Klassenarbeit Nachrichten ankommen, leidet die Konzentration – zumal viele Jugendliche ohnehin schwer abschalten können.\n\nFolglich halte ich eine Mittellösung für am besten: Handys bleiben im Unterricht ausgeschaltet in der Tasche, außer die Lehrkraft erlaubt die Nutzung ausdrücklich für eine Aufgabe. In den Pausen könnte es handyfreie Zonen geben.\n\nSo lernen junge Menschen, das Gerät bewusst zu nutzen, statt es nur zu verbieten.',
        ["reference to the discussion // tartışmaya atıf // osvrt na diskusiju", "clear opinion // net görüş // jasno mišljenje", "two arguments with examples // örnekli iki argüman // dva argumenta s primjerima", "counterargument addressed // karşı argümana değinme // osvrt na protuargument", "connectors // bağlaçlar // veznici", "conclusion // sonuç // zaključak"]),
      M('word_matching', [['Erfüllung der Aufgabe', 'Sind alle Punkte der Aufgabe bearbeitet?'], ['Kohärenz', 'Ist der Text logisch verbunden?'], ['Wortschatz', 'Ist die Wortwahl passend und vielfältig?'], ['Strukturen', 'Ist die Grammatik korrekt und abwechslungsreich?']]),
    ],
  },
  8: {
    i: "Exam training: writing a formal letter. // Sınav hazırlığı: resmî mektup yazmak. // Priprema za ispit: pisanje formalnog pisma.",
    g: ['de-g-funktionsverbgefuege', "Formal letters often use Funktionsverbgefüge: eine Beschwerde einreichen, in Anspruch nehmen, zur Verfügung stehen, Bezug nehmen auf, eine Entscheidung treffen. // Resmî mektuplarda sık kullanılan isim-fiil yapıları. // Formalna pisma često koriste funkcionalne glagolske spojeve.",
      [['Ich nehme Bezug auf Ihr Schreiben vom 12. Mai und möchte Sie um eine Stellungnahme bitten.', "I refer to your letter of 12 May and would like to ask you for a statement. // 12 Mayıs tarihli yazınıza atıfta bulunarak bir açıklama yapmanızı rica ediyorum. // Pozivam se na Vaše pismo od 12. maja i želio bih Vas zamoliti za izjašnjenje."]]],
    v: [w('bezugnehmend auf', 'phrase', "with reference to // -e atfen // pozivajući se na"), w('diesbezüglich', 'adverb', "in this regard // bu konuda // s tim u vezi")],
    r: 'anliegen aktenzeichen',
    x: [
      W('formal_email', "Exam-style task (practice): You took part in a weekend language course (fictional: 'Sprachschule Am Markt'). Several things were not as advertised: the group was much bigger, the excursion was cancelled, the certificate has not arrived. Write a formal complaint (150–190 words): reference, description of the problems, your expectations (e.g. partial refund), deadline, polite closing. Use at least three Funktionsverbgefüge. // Sınav tarzı görev: resmî şikâyet mektubu (150–190 sözcük). // Zadatak u stilu ispita: formalna žalba (150–190 riječi).", 150, 190, ['task', 'formality', 'structure', 'grammar'],
        'Betreff: Beschwerde zum Wochenendkurs vom 4.–5. Oktober\n\nSehr geehrte Damen und Herren,\n\nbezugnehmend auf meine Teilnahme an Ihrem Wochenendkurs „Deutsch für den Beruf“ möchte ich hiermit eine Beschwerde einreichen.\n\nIn Ihrer Anzeige wurde eine Gruppengröße von höchstens acht Personen versprochen. Tatsächlich nahmen sechzehn Personen teil, sodass kaum Zeit für individuelle Fragen blieb. Darüber hinaus wurde die angekündigte Stadtführung ohne Begründung abgesagt. Schließlich habe ich die Teilnahmebestätigung, die mir zum Kursende zugesagt worden war, bis heute nicht erhalten.\n\nIch bin von der Qualität Ihrer Schule eigentlich überzeugt und habe bereits zwei Kurse bei Ihnen besucht. Umso mehr hat mich dieser Kurs enttäuscht. Ich bitte Sie daher, mir einen angemessenen Teil der Kursgebühr zu erstatten und mir die Bestätigung umgehend zuzusenden. Diesbezüglich erwarte ich Ihre Antwort bis zum 31. Oktober.\n\nFür Rückfragen stehe ich Ihnen gern zur Verfügung.\n\nMit freundlichen Grüßen\nIvana Marković',
        ["subject line and reference // konu satırı ve atıf // predmet i poziv", "three problems described // üç sorun açıklandı // opisana tri problema", "clear expectation // net beklenti // jasno očekivanje", "deadline // son tarih // rok", "three Funktionsverbgefüge // üç isim-fiil yapısı // tri funkcionalna glagolska spoja", "formal register throughout // baştan sona resmî dil // formalni registar od početka do kraja"]),
      C('correct_sentence_selection', 'Welche Formulierung passt in einen formellen Brief?', ['Ich bitte Sie, mir die Unterlagen umgehend zuzusenden.', 'Schick mir mal schnell die Unterlagen.', 'Her mit den Unterlagen!'], 0),
    ],
  },
  9: {
    i: "Exam training: speaking – presenting a topic and discussing diplomatically. // Sınav hazırlığı: konuşma – bir konuyu sunmak ve diplomatik tartışmak. // Priprema za ispit: govor – predstavljanje teme i diplomatska diskusija.",
    g: ['de-g-konjunktiv-ii-hedging', "In the speaking exam, hedging helps in discussions: Da würde ich Ihnen teilweise zustimmen, allerdings … Es wäre zu überlegen, ob … Ich hätte da Bedenken. // Konuşma sınavında yumuşatma tartışmaya yardımcı olur. // Na usmenom ispitu ublažavanje pomaže u diskusiji.",
      [['Ich würde eher sagen, dass beide Lösungen Vor- und Nachteile haben.', "I'd rather say that both solutions have advantages and disadvantages. // Daha çok her iki çözümün de artıları ve eksileri olduğunu söylerdim. // Prije bih rekao da oba rješenja imaju prednosti i nedostatke."]]],
    v: [n('Prüfungsangst', 'f', '(kein Plural)', "exam anxiety // sınav kaygısı // strah od ispita"), n('Lampenfieber', 'n', '(kein Plural)', "stage fright // sahne heyecanı // trema")],
    r: 'bedenken nachvollziehbar zu-bedenken-geben',
    x: [
      P('presentation', { text: 'Prüfungsähnliche Aufgabe (Übung): Halten Sie einen kurzen Vortrag (ca. 3 Minuten) zum Thema „Soll Fleisch teurer werden?“. Struktur: Einleitung und Bezug zum Thema – Situation in Ihrem Heimatland – zwei Argumente dafür, zwei dagegen – Ihre Meinung – Schluss. Verwenden Sie keine erfundenen Zahlen.', model: 'In meinem Vortrag geht es um die Frage, ob Fleisch teurer werden sollte. Das Thema wird immer wieder diskutiert, weil es Umwelt, Tierwohl und Geldbeutel betrifft. In meinem Heimatland ist Fleisch ein wichtiger Teil vieler traditioneller Gerichte, besonders bei Familienfesten. Für höhere Preise spricht zum einen, dass Tiere dann vielleicht besser gehalten werden könnten. Zum anderen würden die Umweltkosten der Produktion besser abgebildet. Dagegen spricht, dass Menschen mit wenig Geld sich Fleisch kaum noch leisten könnten. Außerdem könnten Kunden auf billigeres Fleisch aus dem Ausland ausweichen. Ich persönlich würde eher sagen, dass moderat höhere Preise sinnvoll wären – allerdings nur, wenn das zusätzliche Geld wirklich den Tieren und den Landwirten zugutekommt. Vielen Dank für Ihre Aufmerksamkeit. Haben Sie Fragen?' }, { hint: 'Einleitung – Heimatland – Pro – Contra – Meinung – Schluss // Giriş – memleket – lehte – aleyhte – görüş – sonuç // Uvod – domovina – za – protiv – mišljenje – zaključak' }),
      R('interactive_conversation', "Exam-style discussion (practice): your partner proposes that the course organises a joint farewell trip to the mountains. You have reservations (costs, not everyone can hike). Discuss diplomatically and agree on a plan. // Sınav tarzı tartışma: partneriniz dağlara bir veda gezisi öneriyor. Çekincelerinizi diplomatik şekilde dile getirin ve bir plan üzerinde anlaşın. // Diskusija u stilu ispita: partner predlaže oproštajni izlet u planine. Diplomatski izrazite rezerve i dogovorite plan.", [
        ['Partnerin', 'Ich fände es toll, wenn wir zum Kursende alle zusammen in die Berge fahren und wandern.', "I'd think it great if we all went to the mountains together and hiked at the end of the course. // Kurs sonunda hep birlikte dağlara gidip yürüyüş yapsak harika olurdu bence. // Bilo bi super kad bismo na kraju kursa svi zajedno otišli u planine i planinarili."],
        { learner: true, speaker: 'Sie', t: 'Die Idee gefällt mir im Prinzip. Ich hätte allerdings Bedenken wegen der Kosten, und nicht alle können lange wandern.' },
        ['Partnerin', 'Hm, das stimmt. Was würdest du vorschlagen?', "Hm, that's true. What would you suggest? // Hmm, doğru. Sen ne önerirdin? // Hm, tačno. Šta bi ti predložio?"],
        { learner: true, speaker: 'Sie', t: 'Es wäre zu überlegen, ob wir mit dem Zug an einen See fahren. Wer will, kann wandern, die anderen machen ein Picknick.' },
        ['Partnerin', 'Gute Idee! Dann fragen wir die anderen morgen, ob sie einverstanden sind.', "Good idea! Then we'll ask the others tomorrow whether they agree. // İyi fikir! O zaman yarın diğerlerine razı olup olmadıklarını soralım. // Dobra ideja! Onda ćemo sutra pitati ostale da li se slažu."],
      ]),
    ],
  },
  10: {
    i: "Final review B2: indirect speech, passive, nominal style, participial attributes and connectors. // B2 genel tekrar. // Završno ponavljanje B2.",
    g: ['de-g-extended-participial-attributes', "Final check: resolve participial attributes into relative clauses to understand them, and build them to write compactly: die seit Jahren steigenden Kosten = die Kosten, die seit Jahren steigen. // Son kontrol: ortaç sıfatlarını ilgi cümlesine çözün. // Završna provjera: razložite participske atribute u odnosne rečenice.",
      [['Die im Bericht genannten Zahlen müssen noch geprüft werden.', "The figures mentioned in the report still have to be checked. // Raporda belirtilen rakamların henüz kontrol edilmesi gerekiyor. // Brojke navedene u izvještaju još moraju biti provjerene."]]],
    r: 'zufolge sich-distanzieren angeblich pruefbar umsetzbar nominalstil leseverstehen aufgabenstellung pruefungsteil ankreuzen hoerverstehen stichpunkt mitschreiben gleichwohl demzufolge forumsbeitrag bewertungskriterium bezugnehmend-auf diesbezueglich pruefungsangst lampenfieber',
    x: [
      I('sentence_transformation', 'Indirekte Rede: Der Minister erklärte: „Wir werden die Steuern nicht erhöhen.“ → Der Minister erklärte, sie …', ['Der Minister erklärte, sie würden die Steuern nicht erhöhen.', 'sie würden die Steuern nicht erhöhen']),
      I('sentence_transformation', 'Passiv mit Modalverb (Präteritum): Man musste das Konzert absagen. → Das Konzert …', ['Das Konzert musste abgesagt werden.']),
      I('sentence_transformation', 'Lösen Sie auf: die von vielen Fachleuten kritisierte Reform', ['die Reform, die von vielen Fachleuten kritisiert wird', 'die Reform, die von vielen Fachleuten kritisiert wurde', 'die Reform, die viele Fachleute kritisieren', 'die Reform, die viele Fachleute kritisiert haben']),
      Z('multiple_blanks', 'Die Ergebnisse sind vorläufig; ___ sollte man vorsichtig sein, ___ die Stichprobe klein war.', [['deshalb', ['deshalb', 'dennoch', 'wohingegen']], ['zumal', ['zumal', 'deshalb', 'dennoch']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Frist ist unbedingt einzuhalten.', 'Die Frist ist unbedingt eingehalten zu werden.', 'Die Frist lässt sich unbedingt einhalten werden.'], 0),
      C('mc_comprehension', 'Welche Aussage drückt Distanz zur Information aus?', ['Die Firma soll Millionen verloren haben.', 'Die Firma hat Millionen verloren.', 'Die Firma muss Millionen verlieren.'], 0),
      W('summarization', "Final task: Summarize the practice text 'Vier-Tage-Woche: Modell der Zukunft?' from lesson 4 in 80–110 words in nominal, neutral style. Report the positions with indirect speech (Befürworter meinen, … sei …) and finish with the open question. // Son görev: 4. dersteki metni 80–110 sözcükle özetleyin. // Završni zadatak: sažmite tekst iz lekcije 4 u 80–110 riječi.", 80, 110, ['task', 'grammar', 'clarity', 'coherence'],
        'Der (fiktive) Übungstext behandelt die Debatte über die Vier-Tage-Woche. Befürworter argumentieren, ein zusätzlicher freier Tag steigere Motivation und Gesundheit und verschaffe Unternehmen Vorteile bei der Suche nach Fachkräften. Kritiker wenden dagegen ein, das Modell sei nicht auf alle Branchen übertragbar, etwa auf Pflege oder Handel, und führe womöglich zu einer Verdichtung der Arbeit. Die Ergebnisse bisheriger Pilotprojekte gelten als umstritten, da vor allem veränderungsbereite Firmen teilgenommen hätten. Nach Ansicht der meisten Fachleute wird es keine Einheitslösung geben.',
        ["neutral, nominal style // nesnel, isim ağırlıklı üslup // neutralan, nominalni stil", "both positions in indirect speech // iki görüş dolaylı anlatımla // oba stava u indirektnom govoru", "pilot projects mentioned // pilot projelerden söz edildi // spomenuti pilot-projekti", "open conclusion // açık sonuç // otvoren zaključak"]),
    ],
  },
};
