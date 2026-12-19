const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Work models: part-time, flexitime, the four-day week and hybrid work. // Çalışma modelleri: yarı zamanlı, esnek mesai, dört günlük hafta ve hibrit çalışma. // Modeli rada: skraćeno radno vrijeme, klizno radno vrijeme, četverodnevna sedmica i hibridni rad.",
    v: [
      n('Gleitzeit', 'f', '(kein Plural)', "flexitime // esnek mesai // klizno radno vrijeme"),
      n('Kernarbeitszeit', 'f', 'die Kernarbeitszeiten', "core working hours // zorunlu çalışma saatleri // obavezno radno vrijeme", { n: "The hours within flexitime when everyone must be present. // Esnek mesaide herkesin bulunması gereken saatler. // Sati u kliznom radnom vremenu kada svi moraju biti prisutni." }),
      n('Viertagewoche', 'f', 'die Viertagewochen', "four-day week // dört günlük çalışma haftası // četverodnevna radna sedmica"),
      n('Arbeitszeitmodell', 'n', 'die Arbeitszeitmodelle', "working-time model // çalışma süresi modeli // model radnog vremena"),
      n('Vertrauensarbeitszeit', 'f', '(kein Plural)', "trust-based working hours // güvene dayalı çalışma süresi // radno vrijeme zasnovano na povjerenju", { n: "No time recording; only results count. // Mesai kaydı yok; yalnızca sonuç önemli. // Nema evidencije vremena; računaju se samo rezultati." }),
      n('Jobsharing', 'n', '(kein Plural)', "job sharing // iş paylaşımı // dijeljenje radnog mjesta"),
      n('Sabbatical', 'n', 'die Sabbaticals', "sabbatical // uzun süreli izin // sabatikal|duži plaćeni ili neplaćeni odmor"),
      n('Präsenzpflicht', 'f', '(kein Plural)', "obligation to be present in the office // ofiste bulunma zorunluluğu // obaveza prisustva u kancelariji"),
      w('hybrid', 'adjective', "hybrid // hibrit // hibridni"),
      n('Arbeitszeiterfassung', 'f', '(kein Plural)', "time recording // mesai kaydı // evidencija radnog vremena"),
    ],
    r: 'teilzeit vollzeit homeoffice ueberstunde',
    s: [
      s('Bei uns gilt Gleitzeit mit einer Kernarbeitszeit von zehn bis fünfzehn Uhr.', "We have flexitime with core hours from ten to three. // Bizde onla on beş arası zorunlu saatlerle esnek mesai var. // Kod nas važi klizno radno vrijeme s obaveznim vremenom od deset do petnaest sati.", 'Kernarbeitszeit'),
      s('Seit dem Frühjahr arbeitet das ganze Team hybrid: drei Tage im Büro, zwei zu Hause.', "Since spring the whole team has worked hybrid: three days in the office, two at home. // İlkbahardan beri tüm ekip hibrit çalışıyor: üç gün ofiste, iki gün evde. // Od proljeća cijeli tim radi hibridno: tri dana u kancelariji, dva kod kuće.", 'hybrid'),
      s('Mit Jobsharing teilen sich zwei Personen eine Führungsstelle.', "With job sharing two people share a management position. // İş paylaşımında iki kişi bir yönetici pozisyonunu paylaşır. // Kod dijeljenja radnog mjesta dvije osobe dijele jedno rukovodeće mjesto.", 'Jobsharing'),
    ],
    x: [
      M('definition_matching', [['Gleitzeit', 'Man bestimmt Beginn und Ende der Arbeit innerhalb fester Grenzen selbst.'], ['Vertrauensarbeitszeit', 'Niemand kontrolliert die Stunden, wichtig ist das Ergebnis.'], ['Sabbatical', 'eine längere Auszeit vom Job, oft mehrere Monate'], ['Jobsharing', 'Zwei Personen teilen sich eine Stelle.']]),
      C('vocabulary_in_context', 'Montags und freitags arbeite ich zu Hause, sonst im Büro. Ich arbeite also ___.', ['hybrid', 'in Vollzeit', 'im Sabbatical'], 0),
      K('word_categorization', [['mehr Flexibilität beim Ort', ['Homeoffice', 'hybrides Arbeiten', 'mobiles Arbeiten']], ['mehr Flexibilität bei der Zeit', ['Gleitzeit', 'Vertrauensarbeitszeit', 'Viertagewoche']]]),
      C('multiple_choice_translation', 'die Präsenzpflicht', ["obligation to be present in the office // ofiste bulunma zorunluluğu // obaveza prisustva u kancelariji", "duty to give presents // hediye verme zorunluluğu // obaveza davanja poklona", "time recording // mesai kaydı // evidencija radnog vremena"], 0),
      P('answer_spoken_question', { q: 'Welches Arbeitszeitmodell würden Sie wählen, wenn Sie frei entscheiden könnten? Warum?', model: 'Ich würde Gleitzeit mit zwei Tagen Homeoffice wählen. So kann ich konzentriert arbeiten und trotzdem regelmäßig mit dem Team im Büro sein.' }),
    ],
  },
  2: {
    i: "A report on a (fictional) company that tested the four-day week. // Dört günlük haftayı deneyen (kurgusal) bir şirket hakkında bir haber. // Izvještaj o (izmišljenoj) firmi koja je testirala četverodnevnu sedmicu.",
    v: [
      n('Produktivität', 'f', '(kein Plural)', "productivity // verimlilik // produktivnost"),
      n('Lohnausgleich', 'm', '(kein Plural)', "wage compensation // ücret kaybının telafisi // nadoknada plate", { n: "bei vollem Lohnausgleich = with no cut in pay // tam ücretle = maaş kesintisi olmadan // uz punu platu" }),
      vb('sich bewähren', 'bewährt sich|bewährte sich|hat sich bewährt', "to prove itself|to prove successful // kendini kanıtlamak|başarılı olmak // pokazati se dobrim|dokazati se"),
      n('Krankenstand', 'm', '(kein Plural)', "sickness rate // hastalık izni oranı // stopa bolovanja"),
    ],
    r: 'viertagewoche arbeitszeitmodell',
    rd: rd('Ein Jahr Viertagewoche – Bilanz einer Schreinerei', 'article', `
(Fiktives Beispiel) Die Schreinerei Holtkamp mit 23 Beschäftigten hat vor einem Jahr ein Experiment gewagt: Alle arbeiten nur noch von Montag bis Donnerstag – bei vollem Lohnausgleich. Statt 40 Stunden sind es nun 36 Stunden pro Woche.

„Am Anfang hatten wir große Bedenken“, erzählt Inhaberin Petra Holtkamp. „Wir haben jeden Ablauf in der Werkstatt prüfen müssen. Besprechungen haben wir radikal gekürzt, und manche Aufträge haben wir anders planen müssen.“

Nach zwölf Monaten fällt die Bilanz überwiegend positiv aus. Die Zahl der Krankheitstage ist gesunken, und zum ersten Mal seit Jahren konnte der Betrieb alle Ausbildungsplätze besetzen. „Junge Leute fragen im Bewerbungsgespräch inzwischen zuerst nach der Viertagewoche“, sagt Holtkamp.

Doch nicht alles hat sich bewährt. Manche Kunden waren verärgert, weil freitags niemand ans Telefon ging. Inzwischen gibt es einen Notdienst, der sich abwechselt. Und einige Beschäftigte berichten, dass die vier Tage anstrengender geworden sind: „Die Pausen sind kürzer, man steht mehr unter Druck“, sagt ein Geselle.

Ob sich das Modell auf größere Unternehmen oder auf Krankenhäuser übertragen lässt, ist umstritten. Wo ständig jemand anwesend sein muss, braucht man für vier Tage pro Person mehr Personal – und genau das fehlt vielen Branchen. Holtkamp jedenfalls will nicht zurück: „Wir hätten das schon früher ausprobieren sollen.“`,
      [['wagen', "to dare, to venture // cesaret etmek, göze almak // usuditi se"], ['die Bedenken (Pl.)', "doubts, concerns // kaygılar, çekinceler // sumnje, zabrinutost"], ['die Bilanz', "balance, (overall) result // bilanço, genel sonuç // bilans, rezultat"], ['überwiegend', "mainly, predominantly // ağırlıklı olarak // pretežno"], ['der Geselle', "journeyman (qualified craftsman) // kalfa // kvalifikovani zanatlija"], ['umstritten', "controversial // tartışmalı // sporan"]],
      [
        q('main_idea', 'Worum geht es im Text vor allem?', ['um die Erfahrungen eines Betriebs mit der Viertagewoche', 'um ein neues Gesetz zur Arbeitszeit', 'um die Kritik von Kunden an Schreinereien'], 0),
        TF('Die Beschäftigten verdienen jetzt weniger Geld.', false),
        q('specific_information', 'Welche positive Folge nennt der Text?', ['Alle Ausbildungsplätze konnten besetzt werden.', 'Die Kunden sind zufriedener.', 'Die Pausen sind länger geworden.'], 0),
        q('mc_comprehension', 'Was war ein Problem?', ['Freitags war niemand für Kunden erreichbar.', 'Die Werkstatt war zu klein.', 'Die Auszubildenden kamen zu spät.'], 0),
        q('contextual_vocabulary', '„Die Bilanz fällt überwiegend positiv aus“ bedeutet:', ['Das Ergebnis ist größtenteils gut.', 'Die Firma macht keinen Gewinn mehr.', 'Die Zahlen sind noch nicht bekannt.'], 0),
        q('mc_comprehension', 'Warum ist das Modell für Krankenhäuser schwierig?', ['Man bräuchte mehr Personal, das ohnehin fehlt.', 'Ärzte wollen keine Viertagewoche.', 'Krankenhäuser haben keine Werkstätten.'], 0),
      ]),
    x: [
      C('synonym_selection', 'Welches Wort passt am besten? Das Modell hat sich bewährt. =', ['Das Modell hat sich als gut erwiesen.', 'Das Modell wurde abgeschafft.', 'Das Modell wurde bewertet.'], 0),
      M('match_headings', [['Absatz 1', 'Das Experiment beginnt'], ['Absatz 2', 'Große Umstellungen am Anfang'], ['Absatz 3', 'Erfreuliche Ergebnisse'], ['Absatz 4', 'Schattenseiten'], ['Absatz 5', 'Übertragbar auf andere Branchen?']]),
      W('summarization', "Summarize the text in 4–5 German sentences (60–80 words): what was tested, the results, and the problems. // Metni 4–5 Almanca cümleyle özetleyin (60–80 sözcük): ne denendi, sonuçlar ve sorunlar. // Sažmite tekst u 4–5 njemačkih rečenica (60–80 riječi): šta je testirano, rezultati i problemi.", 60, 80, ['coherence', 'vocabulary', 'task'],
        'Eine Schreinerei mit 23 Beschäftigten hat ein Jahr lang die Viertagewoche bei vollem Lohn getestet. Dafür mussten Abläufe und Besprechungen verändert werden. Die Ergebnisse sind überwiegend positiv: weniger Krankheitstage und mehr Bewerbungen für Ausbildungsplätze. Allerdings waren Kunden freitags verärgert, und manche Beschäftigte fühlen sich stärker unter Druck. Ob das Modell auch für große Betriebe oder Krankenhäuser funktioniert, ist umstritten.',
        ["the experiment // deney // eksperiment", "two positive results // iki olumlu sonuç // dva pozitivna rezultata", "two problems // iki sorun // dva problema", "own words, no copying // kendi sözcükleriniz // vlastite riječi"]),
    ],
  },
  3: {
    i: "Modal verbs in the Perfekt: Ich habe arbeiten müssen. // Perfekt'te kiplik fiiller: Ich habe arbeiten müssen. // Modalni glagoli u Perfektu: Ich habe arbeiten müssen.",
    g: ['de-g-modal-verbs-perfect', "In the Perfekt a modal verb with another verb becomes an infinitive: haben + main verb + modal verb at the end (double infinitive). The auxiliary is always haben. Without a second verb: participle (Ich habe es nicht gewollt). // Perfekt'te başka bir fiille kullanılan kiplik fiil mastar olur: haben + asıl fiil + kiplik fiil sonda (çift mastar). Yardımcı fiil her zaman haben'dir. İkinci fiil yoksa: ortaç (Ich habe es nicht gewollt). // U Perfektu modalni glagol uz drugi glagol ostaje infinitiv: haben + glavni glagol + modalni glagol na kraju (dvostruki infinitiv). Pomoćni glagol je uvijek haben. Bez drugog glagola: particip (Ich habe es nicht gewollt).",
      [['Wir haben die Besprechung absagen müssen.', "We had to cancel the meeting. // Toplantıyı iptal etmek zorunda kaldık. // Morali smo otkazati sastanak."], ['Sie hat nicht früher gehen dürfen.', "She wasn't allowed to leave earlier. // Daha erken çıkmasına izin verilmedi. // Nije smjela otići ranije."]]],
    r: 'ueberstunde gleitzeit',
    s: [
      s('Im Dezember haben wir fast jeden Samstag arbeiten müssen.', "In December we had to work almost every Saturday. // Aralıkta neredeyse her cumartesi çalışmak zorunda kaldık. // U decembru smo morali raditi skoro svake subote.", 'arbeiten müssen'),
      s('Ich habe die Präsentation leider nicht rechtzeitig fertigstellen können.', "Unfortunately I wasn't able to finish the presentation on time. // Maalesef sunumu zamanında bitiremedim. // Nažalost, nisam mogao na vrijeme završiti prezentaciju.", 'fertigstellen können'),
      s('Früher haben Azubis in vielen Betrieben nicht im Homeoffice arbeiten dürfen.', "In the past, trainees in many companies weren't allowed to work from home. // Eskiden birçok işletmede çıraklar evden çalışamazdı. // Ranije pripravnici u mnogim firmama nisu smjeli raditi od kuće.", 'arbeiten dürfen'),
    ],
    x: [
      Z('verb_conjugation', 'Wegen des Streiks ___ ich gestern mit dem Fahrrad zur Arbeit fahren ___.', [['habe', ['habe', 'bin', 'hat']], ['müssen', ['müssen', 'gemusst', 'gemüsst']]]),
      I('sentence_transformation', 'Setzen Sie ins Perfekt: Sie wollte die Stelle nicht wechseln.', ['Sie hat die Stelle nicht wechseln wollen.']),
      I('sentence_transformation', 'Setzen Sie ins Perfekt: Wir konnten das Problem schnell lösen.', ['Wir haben das Problem schnell lösen können.']),
      I('grammar_correction', 'Korrigieren Sie: Er ist gestern nicht kommen können.', ['Er hat gestern nicht kommen können.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Ich habe das wirklich nicht gewollt.', 'Ich habe das wirklich nicht wollen.', 'Ich bin das wirklich nicht gewollt.'], 0),
      I('translate_sentence', "I had to call the customer three times. // Müşteriyi üç kez aramak zorunda kaldım. // Morao sam tri puta nazvati kupca.", ['Ich habe den Kunden dreimal anrufen müssen.', 'Ich musste den Kunden dreimal anrufen.', 'Ich habe die Kundin dreimal anrufen müssen.', 'Ich musste die Kundin dreimal anrufen.']),
    ],
  },
  4: {
    i: "A (fictional) radio feature on the shortage of skilled workers. // Nitelikli işgücü açığı hakkında (kurgusal) bir radyo programı. // (Izmišljena) radijska emisija o nedostatku stručne radne snage.",
    v: [
      n('Fachkräftemangel', 'm', '(kein Plural)', "shortage of skilled workers // nitelikli işgücü açığı // nedostatak stručne radne snage"),
      n('Fachkraft', 'f', 'die Fachkräfte', "skilled worker // nitelikli eleman, uzman çalışan // stručnjak|kvalifikovani radnik"),
      vb('besetzen', 'besetzt|besetzte|hat besetzt', "to fill (a position) // (bir pozisyonu) doldurmak // popuniti (radno mjesto)", { id: 'besetzen-stelle' }),
      n('Anerkennung', 'f', 'die Anerkennungen', "recognition // tanınma, denklik // priznavanje"),
      n('Abschluss', 'm', 'die Abschlüsse', "qualification, degree // diploma, mezuniyet // diploma|završeno obrazovanje"),
    ],
    r: 'ausbildung branche',
    d: dl("Radiofeature: Wer soll das machen? // Radyo programı: Bunu kim yapacak? // Radijska emisija: Ko će to raditi?", "A (fictional) local radio programme. The presenter talks to a craftsman and to Amra Hodžić, a nurse from Sarajevo. // (Kurgusal) bir yerel radyo programı. Sunucu bir zanaatkârla ve Saraybosnalı hemşire Amra Hodžić ile konuşuyor. // (Izmišljena) lokalna radijska emisija. Voditeljica razgovara sa zanatlijom i s Amrom Hodžić, medicinskom sestrom iz Sarajeva.", [
      ['Moderatorin', 'Überall hört man es: Es fehlen Fachkräfte. Herr Brandl, Sie führen einen Heizungsbaubetrieb. Wie sieht es bei Ihnen aus?', "You hear it everywhere: there's a shortage of skilled workers. Mr Brandl, you run a heating installation business. What's the situation like for you? // Her yerde duyuluyor: Nitelikli eleman eksik. Bay Brandl, bir kalorifer tesisatı işletmesi yönetiyorsunuz. Sizde durum nasıl? // Svuda se čuje: nedostaje stručnjaka. Gospodine Brandl, vi vodite firmu za ugradnju grijanja. Kako je kod vas?"],
      ['Herr Brandl', 'Ehrlich gesagt: schwierig. Zwei Stellen haben wir seit über einem Jahr nicht besetzen können. Ich habe deshalb schon Aufträge ablehnen müssen.', "To be honest: difficult. We haven't been able to fill two positions for over a year. That's why I've already had to turn down orders. // Açıkçası zor. İki pozisyonu bir yıldan uzun süredir dolduramadık. Bu yüzden siparişleri bile reddetmek zorunda kaldım. // Iskreno: teško. Dva radna mjesta nismo mogli popuniti više od godinu dana. Zato sam već morao odbijati narudžbe."],
      ['Moderatorin', 'Woran liegt das Ihrer Meinung nach?', "What do you think is the reason? // Sizce bunun nedeni ne? // Šta je po vašem mišljenju razlog?"],
      ['Herr Brandl', 'Viele junge Leute wollen lieber studieren als ein Handwerk lernen. Und die Älteren gehen in den nächsten Jahren in Rente.', "Many young people would rather go to university than learn a trade. And the older ones will retire in the next few years. // Birçok genç zanaat öğrenmek yerine üniversite okumak istiyor. Yaşlılar da önümüzdeki yıllarda emekli oluyor. // Mnogi mladi radije studiraju nego da uče zanat. A stariji u narednim godinama idu u penziju."],
      ['Moderatorin', 'Frau Hodžić, Sie sind Pflegefachkraft und kommen aus Sarajevo. Wie war Ihr Weg in den deutschen Arbeitsmarkt?', "Ms Hodžić, you're a qualified nurse from Sarajevo. What was your path into the German job market like? // Hodžić Hanım, uzman hemşiresiniz ve Saraybosna'dan geliyorsunuz. Alman iş piyasasına yolunuz nasıl oldu? // Gospođo Hodžić, vi ste medicinska sestra i dolazite iz Sarajeva. Kakav je bio vaš put na njemačko tržište rada?"],
      ['Amra', 'Lang. Mein Abschluss hat erst anerkannt werden müssen. Ich habe Unterlagen übersetzen lassen und eine Sprachprüfung ablegen müssen. Das hat fast ein Jahr gedauert.', "Long. My qualification had to be recognized first. I had documents translated and had to pass a language exam. It took almost a year. // Uzun. Önce diplomamın denkliğinin tanınması gerekiyordu. Belgeleri tercüme ettirdim ve bir dil sınavına girmek zorunda kaldım. Neredeyse bir yıl sürdü. // Dug. Moja diploma prvo je morala biti priznata. Dala sam prevesti dokumente i morala sam položiti jezički ispit. To je trajalo skoro godinu dana."],
      ['Moderatorin', 'Was müsste sich ändern?', "What would have to change? // Ne değişmeli? // Šta bi se trebalo promijeniti?"],
      ['Amra', 'Die Anerkennung müsste schneller gehen. Und Betriebe sollten mehr in Sprachkurse investieren. Viele Kolleginnen hätten sonst gar nicht anfangen können.', "Recognition would have to be faster. And companies should invest more in language courses. Otherwise many colleagues wouldn't have been able to start at all. // Denklik tanıma daha hızlı olmalı. İşletmeler de dil kurslarına daha çok yatırım yapmalı. Yoksa birçok meslektaşım hiç başlayamazdı. // Priznavanje bi moralo ići brže. A firme bi trebale više ulagati u kurseve jezika. Inače mnoge kolegice uopšte ne bi mogle početi."],
      ['Herr Brandl', 'Da stimme ich zu. Wir bilden jetzt auch Quereinsteiger aus – das hätten wir schon vor Jahren machen sollen.', "I agree. We now also train career changers – we should have done that years ago. // Buna katılıyorum. Artık sektöre dışarıdan gelenleri de yetiştiriyoruz – bunu yıllar önce yapmalıydık. // Slažem se. Sada obučavamo i ljude iz drugih struka – to smo trebali uraditi još prije nekoliko godina."],
    ]),
    x: [
      C('extended_listening', 'Welches Problem hat Herr Brandl?', ['Er kann zwei Stellen nicht besetzen und muss Aufträge ablehnen.', 'Er hat zu viele Bewerber.', 'Seine Kunden zahlen nicht.'], 0),
      C('extended_listening', 'Welche Gründe nennt Herr Brandl für den Mangel?', ['Junge Leute studieren lieber, Ältere gehen in Rente.', 'Die Löhne im Handwerk sind zu hoch.', 'Es gibt keine Berufsschulen mehr.'], 0),
      C('extended_listening', 'Was hat bei Amra fast ein Jahr gedauert?', ['die Anerkennung ihres Abschlusses', 'die Wohnungssuche', 'ihr Studium in Deutschland'], 0),
      C('speaker_intention', 'Was drückt Herr Brandl mit „das hätten wir schon vor Jahren machen sollen“ aus?', ['Bedauern', 'Stolz', 'Ärger über Amra'], 0),
      Z('listen_complete', 'Zwei Stellen haben wir seit über einem Jahr nicht ___ ___.', ['besetzen', 'können'], null, { audio: 'Zwei Stellen haben wir seit über einem Jahr nicht besetzen können.' }),
    ],
  },
  5: {
    i: "Double infinitive in subordinate clauses: …, weil ich habe arbeiten müssen. // Yan cümlelerde çift mastar. // Dvostruki infinitiv u zavisnim rečenicama.",
    g: ['de-g-modal-verbs-perfect', "In a subordinate clause the finite auxiliary (habe, hat, hätte …) does not go to the very end: it stands before the double infinitive. …, weil wir den Termin haben verschieben müssen. …, obwohl ich hätte fragen sollen. // Yan cümlede çekimli yardımcı fiil (habe, hat, hätte …) en sona gitmez, çift mastarın önünde durur. …, weil wir den Termin haben verschieben müssen. // U zavisnoj rečenici lični oblik pomoćnog glagola (habe, hat, hätte …) ne ide na sam kraj, nego stoji ispred dvostrukog infinitiva. …, weil wir den Termin haben verschieben müssen.",
      [['Es tut mir leid, dass ich gestern nicht habe kommen können.', "I'm sorry I wasn't able to come yesterday. // Dün gelemediğim için üzgünüm. // Žao mi je što juče nisam mogao doći."], ['Er ärgert sich, weil er die Frist hätte einhalten können.', "He's annoyed because he could have met the deadline. // Teslim tarihine yetişebilecekken yetişmediği için kızgın. // Ljuti se jer je mogao ispoštovati rok."]]],
    v: [w('rechtzeitig', 'adverb', "in time|on time // zamanında // na vrijeme"), vb('einhalten', 'hält ein|hielt ein|hat eingehalten', "to meet, to keep (a deadline, a rule) // (bir süreye, kurala) uymak // ispoštovati|pridržavati se")],
    r: 'frist',
    s: [
      s('Ich war enttäuscht, weil ich das Sabbatical nicht habe nehmen dürfen.', "I was disappointed because I wasn't allowed to take the sabbatical. // Uzun izni almama izin verilmediği için hayal kırıklığına uğradım. // Bio sam razočaran jer nisam smio uzeti sabatikal.", 'habe nehmen dürfen'),
      s('Sie erzählte, dass sie wegen des Umzugs zweimal hat kündigen müssen.', "She said that she'd had to quit twice because of the move. // Taşınma yüzünden iki kez istifa etmek zorunda kaldığını anlattı. // Ispričala je da je zbog selidbe dva puta morala dati otkaz.", 'hat kündigen müssen'),
    ],
    x: [
      O('word_ordering', 'Ordnen Sie den Nebensatz: Der Chef war sauer, weil …', 'weil || wir || die Frist || nicht || haben || einhalten || können', { distractors: ['gekonnt'] }),
      I('sentence_transformation', 'Verbinden Sie mit „obwohl“: Ich habe Überstunden machen müssen. Ich war krank.', ['Ich habe Überstunden machen müssen, obwohl ich krank war.', 'Obwohl ich krank war, habe ich Überstunden machen müssen.']),
      I('sentence_transformation', 'Beginnen Sie mit „Es tut mir leid, dass …“: Ich habe Sie nicht zurückrufen können.', ['Es tut mir leid, dass ich Sie nicht habe zurückrufen können.']),
      C('correct_sentence_selection', 'Welcher Nebensatz ist korrekt?', ['…, weil sie hat länger bleiben müssen.', '…, weil sie länger bleiben müssen hat.', '…, weil sie länger hat geblieben müssen.'], 0),
      Z('multiple_blanks', 'Ich bedaure, dass ich nicht früher ___ ___ ___. (Konjunktiv II: anfangen, sollen)', ['hätte', 'anfangen', 'sollen']),
    ],
  },
  6: {
    i: "From the office to the bakery: a career change. // Ofisten fırına: bir kariyer değişikliği. // Iz kancelarije u pekaru: promjena karijere.",
    v: [
      n('Quereinsteiger', 'm', 'die Quereinsteiger', "career changer, lateral entrant // sektöre dışarıdan gelen kişi // osoba koja prelazi iz druge struke", { f: { feminine: 'die Quereinsteigerin' } }),
      n('Neuorientierung', 'f', 'die Neuorientierungen', "reorientation, new direction // yeniden yönelim // nova orijentacija|preusmjerenje"),
      vb('sich trauen', 'traut sich|traute sich|hat sich getraut', "to dare // cesaret etmek // usuditi se"),
      n('Sinn', 'm', '(kein Plural)', "meaning, purpose // anlam // smisao", { id: 'sinn-meaning' }),
      w('erfüllend', 'adjective', "fulfilling // tatmin edici // ispunjavajući"),
    ],
    r: 'ausbildung umschulung gehalt kuendigen',
    d: dl("Vom Büro in die Backstube // Ofisten fırına // Iz kancelarije u pekaru", "Lena interviews Jonas, 38, for her university podcast. He worked in marketing and is now training as a baker. // Lena üniversite podcast'i için 38 yaşındaki Jonas ile röportaj yapıyor. Jonas pazarlamada çalışıyordu, şimdi fırıncılık eğitimi alıyor. // Lena za svoj univerzitetski podcast intervjuiše Jonasa (38). Radio je u marketingu, a sada se obučava za pekara.", [
      ['Lena', 'Jonas, du hast zwölf Jahre im Marketing gearbeitet. Warum hast du alles hingeschmissen?', "Jonas, you worked in marketing for twelve years. Why did you throw it all in? // Jonas, on iki yıl pazarlamada çalıştın. Neden her şeyi bıraktın? // Jonas, dvanaest godina si radio u marketingu. Zašto si sve bacio?"],
      ['Jonas', 'Hingeschmissen klingt so dramatisch. Ich habe irgendwann keinen Sinn mehr in meiner Arbeit gesehen. Den ganzen Tag Präsentationen über Klickzahlen – das war nicht erfüllend.', "Threw it in sounds so dramatic. At some point I no longer saw any meaning in my work. Presentations about click rates all day – it wasn't fulfilling. // Bıraktım çok dramatik geliyor. Bir noktada işimde artık bir anlam göremedim. Bütün gün tıklama sayıları üzerine sunumlar – tatmin edici değildi. // Bacio zvuči tako dramatično. U nekom trenutku više nisam vidio smisao u svom poslu. Cijeli dan prezentacije o broju klikova – to nije bilo ispunjavajuće."],
      ['Lena', 'Und warum ausgerechnet Bäcker?', "And why a baker of all things? // Peki neden özellikle fırıncılık? // A zašto baš pekar?"],
      ['Jonas', 'Ich habe schon immer gern am Wochenende Brot gebacken. Dann hat mir ein Bäcker in meinem Viertel angeboten, ein Praktikum zu machen. Danach war klar: Das will ich.', "I've always liked baking bread at the weekend. Then a baker in my neighbourhood offered me an internship. After that it was clear: this is what I want. // Hafta sonları ekmek pişirmeyi hep sevmişimdir. Sonra mahallemdeki bir fırıncı bana staj teklif etti. Ondan sonra belliydi: Bunu istiyorum. // Uvijek sam vikendom volio peći hljeb. Onda mi je jedan pekar iz komšiluka ponudio praksu. Poslije toga je bilo jasno: to želim."],
      ['Lena', 'Hast du dich das sofort getraut?', "Did you dare to do it straight away? // Hemen cesaret edebildin mi? // Jesi li se odmah usudio?"],
      ['Jonas', 'Nein, ich habe ein halbes Jahr gezögert. Mit Ende dreißig noch mal eine Ausbildung, dazu nur ein Drittel vom alten Gehalt – das hat mir Angst gemacht. Wir haben auf vieles verzichten müssen.', "No, I hesitated for half a year. Another apprenticeship at nearly forty, plus only a third of my old salary – that scared me. We've had to do without a lot. // Hayır, altı ay tereddüt ettim. Kırklı yaşlara yaklaşırken yeniden çıraklık, üstelik eski maaşımın sadece üçte biri – bu beni korkuttu. Birçok şeyden vazgeçmek zorunda kaldık. // Ne, pola godine sam oklijevao. Pred četrdesetu ponovo zanat, i to za samo trećinu stare plate – to me plašilo. Morali smo se odreći mnogo čega."],
      ['Lena', 'Und bereust du es manchmal?', "And do you sometimes regret it? // Peki bazen pişman oluyor musun? // I kaješ li se ponekad?"],
      ['Jonas', 'Wenn der Wecker um drei Uhr klingelt – kurz. Aber wenn morgens die ersten Kunden mein Brot kaufen, weiß ich, wofür ich das mache. Eigentlich hätte ich mich das schon viel früher trauen sollen.', "When the alarm goes off at three – briefly. But when the first customers buy my bread in the morning, I know what I'm doing it for. Actually I should have dared to do it much earlier. // Çalar saat üçte çaldığında – kısa bir an. Ama sabah ilk müşteriler ekmeğimi aldığında bunu ne için yaptığımı biliyorum. Aslında buna çok daha önce cesaret etmeliydim. // Kad budilnik zazvoni u tri – nakratko. Ali kad ujutro prvi kupci kupe moj hljeb, znam zašto to radim. Zapravo sam se trebao mnogo ranije usuditi."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum hat Jonas das Marketing verlassen?', ['Er sah keinen Sinn mehr in seiner Arbeit.', 'Er wurde entlassen.', 'Er wollte mehr verdienen.'], 0),
      C('dialogue_comprehension', 'Was war für Jonas der schwierigste Punkt?', ['das viel niedrigere Gehalt und der Neuanfang mit Ende dreißig', 'die Prüfung in der Berufsschule', 'der lange Weg zur Bäckerei'], 0),
      C('speaker_intention', 'Jonas sagt: „Hingeschmissen klingt so dramatisch.“ Was will er damit sagen?', ['Er möchte den Wechsel weniger negativ darstellen.', 'Er findet Lenas Frage unhöflich.', 'Er hat tatsächlich etwas kaputt gemacht.'], 0),
      R('interactive_conversation', "A friend tells you about a planned career change. React with interest and ask follow-up questions. // Bir arkadaşınız planladığı kariyer değişikliğini anlatıyor. İlgiyle tepki verin ve sorular sorun. // Prijatelj vam priča o planiranoj promjeni karijere. Reagujte sa zanimanjem i postavite dodatna pitanja.", [
        ['Freundin', 'Ich überlege, meinen Job als Steuerberaterin zu kündigen und Gärtnerin zu werden.', "I'm thinking about quitting my job as a tax adviser and becoming a gardener. // Vergi danışmanlığı işimi bırakıp bahçıvan olmayı düşünüyorum. // Razmišljam da dam otkaz kao porezna savjetnica i postanem vrtlarka."],
        LT(['Wow, das ist ja eine große Neuorientierung! Was hat dich auf die Idee gebracht?', 'Das ist dumm.', 'Wie viel verdient man als Gärtnerin? Sag sofort!'], 0),
        ['Freundin', 'Ich sitze nur noch vor Zahlen. Ich will draußen arbeiten und etwas mit den Händen machen.', "I just sit in front of numbers. I want to work outside and do something with my hands. // Sadece rakamların başında oturuyorum. Dışarıda çalışmak ve elimle bir şey yapmak istiyorum. // Samo sjedim pred brojkama. Želim raditi napolju i nešto raditi rukama."],
        LT(['Das kann ich gut verstehen. Hast du schon mal ein Praktikum in einer Gärtnerei gemacht?', 'Draußen ist es aber oft kalt.', 'Ich arbeite auch mit Zahlen.'], 0),
        ['Freundin', 'Noch nicht. Aber ich habe Angst, dass ich es später bereue.', "Not yet. But I'm afraid I'll regret it later. // Henüz değil. Ama sonra pişman olmaktan korkuyorum. // Još nisam. Ali bojim se da ću se kasnije kajati."],
        LT(['Probier es doch erst mal ein paar Wochen aus. Dann weißt du mehr.', 'Dann lass es lieber.', 'Bereuen ist normal.'], 0),
      ]),
    ],
  },
  7: {
    i: "Soft skills and competences: describing your profile precisely. // Sosyal beceriler ve yetkinlikler: profilinizi net anlatmak. // Meke vještine i kompetencije: precizan opis profila.",
    v: [
      n('Kompetenz', 'f', 'die Kompetenzen', "competence, skill // yetkinlik // kompetencija"),
      n('Eigeninitiative', 'f', '(kein Plural)', "initiative // girişkenlik, inisiyatif // vlastita inicijativa"),
      n('Konfliktfähigkeit', 'f', '(kein Plural)', "ability to handle conflict // çatışmayla başa çıkma becerisi // sposobnost rješavanja sukoba"),
      n('Einfühlungsvermögen', 'n', '(kein Plural)', "empathy // empati // empatija|osjećajnost"),
      n('Durchsetzungsvermögen', 'n', '(kein Plural)', "assertiveness // kendini kabul ettirme gücü // asertivnost|sposobnost da se izbori"),
      n('Anpassungsfähigkeit', 'f', '(kein Plural)', "adaptability // uyum yeteneği // prilagodljivost"),
      n('Kritikfähigkeit', 'f', '(kein Plural)', "ability to give and take criticism // eleştiriye açıklık // sposobnost prihvatanja kritike"),
      w('lösungsorientiert', 'adjective', "solution-oriented // çözüm odaklı // usmjeren na rješenja"),
      n('Zeitmanagement', 'n', '(kein Plural)', "time management // zaman yönetimi // upravljanje vremenom"),
      w('eigenverantwortlich', 'adjective', "on one's own responsibility, autonomously // kendi sorumluluğunda // samostalno|na vlastitu odgovornost"),
    ],
    r: 'teamfaehig belastbar selbststaendig flexibel',
    s: [
      s('In der Stellenanzeige werden Eigeninitiative und Konfliktfähigkeit erwartet.', "The job ad asks for initiative and the ability to handle conflict. // İş ilanında girişkenlik ve çatışmayla başa çıkma becerisi bekleniyor. // U oglasu se očekuju vlastita inicijativa i sposobnost rješavanja sukoba.", 'Eigeninitiative'),
      s('Als Pflegekraft braucht man viel Einfühlungsvermögen.', "As a nurse you need a lot of empathy. // Bakım personeli olarak çok empatiye ihtiyaç vardır. // Kao medicinska sestra treba vam mnogo empatije.", 'Einfühlungsvermögen'),
      s('Sie arbeitet lösungsorientiert und eigenverantwortlich.', "She works in a solution-oriented and autonomous way. // Çözüm odaklı ve kendi sorumluluğunda çalışır. // Radi samostalno i usmjereno na rješenja.", 'lösungsorientiert'),
    ],
    x: [
      M('definition_matching', [['Kritikfähigkeit', 'Man kann Kritik annehmen und sachlich äußern.'], ['Anpassungsfähigkeit', 'Man kommt schnell mit neuen Situationen zurecht.'], ['Durchsetzungsvermögen', 'Man kann eigene Ziele auch gegen Widerstand erreichen.'], ['Einfühlungsvermögen', 'Man versteht, wie sich andere fühlen.']]),
      C('vocabulary_in_context', 'Herr Paul wartet nicht auf Anweisungen, sondern schlägt selbst neue Projekte vor. Er zeigt viel ___.', ['Eigeninitiative', 'Kritikfähigkeit', 'Zeitmanagement'], 0),
      Z('affix_exercise', 'Bilden Sie Nomen: anpassen → Anpassungs___; kritisieren → Kritik___', ['fähigkeit', 'fähigkeit'], null, { hint: "-fähigkeit = ability to … // -fähigkeit = … yeteneği // -fähigkeit = sposobnost …" }),
      I('vocabulary_recall', "Write the German noun: time management // Almanca ismi yazın: zaman yönetimi // Napišite njemačku imenicu: upravljanje vremenom", ['Zeitmanagement', 'das Zeitmanagement']),
      W('open_question', "Describe two of your soft skills, each with a concrete example from work or study (60–80 words). // Sosyal becerilerinizden ikisini, iş veya okuldan somut bir örnekle anlatın (60–80 sözcük). // Opišite dvije svoje meke vještine, svaku s konkretnim primjerom s posla ili studija (60–80 riječi).", 60, 80, ['vocabulary', 'coherence', 'task'],
        'Eine meiner Stärken ist Konfliktfähigkeit. Als in meinem letzten Team zwei Kollegen ständig stritten, habe ich ein Gespräch zu dritt vorgeschlagen und moderiert. Danach lief die Zusammenarbeit deutlich besser. Außerdem habe ich ein gutes Zeitmanagement: Während meines Studiums habe ich zwanzig Stunden pro Woche gearbeitet und trotzdem alle Prüfungen rechtzeitig bestanden.',
        ["two soft skills // iki sosyal beceri // dvije meke vještine", "a concrete example each // her biri için somut örnek // za svaku konkretan primjer"]),
    ],
  },
  8: {
    i: "Feierabend ist Feierabend: attitudes towards work and free time in Germany, Austria and Switzerland. // Feierabend ist Feierabend: Almanya, Avusturya ve İsviçre'de iş ve boş zamana bakış. // Feierabend ist Feierabend: odnos prema poslu i slobodnom vremenu u Njemačkoj, Austriji i Švicarskoj.",
    v: [
      n('Erreichbarkeit', 'f', '(kein Plural)', "availability, being reachable // ulaşılabilirlik // dostupnost"),
      vb('abschalten', 'schaltet ab|schaltete ab|hat abgeschaltet', "to switch off, to unwind // kafayı dinlemek, kapatmak // isključiti se|opustiti se"),
      n('Ruhezeit', 'f', 'die Ruhezeiten', "rest period // dinlenme süresi // vrijeme odmora"),
      n('Vereinbarkeit', 'f', '(kein Plural)', "compatibility (e.g. of work and family) // (iş ve ailenin) bağdaştırılması // usklađenost (npr. posla i porodice)"),
    ],
    r: 'feierabend burnout stress',
    rd: rd('Feierabend ist Feierabend?', 'culture', `
„Feierabend ist Feierabend“ – diesen Satz hört man in Deutschland oft. Er bedeutet: Nach der Arbeit beginnt die Freizeit, und die gehört einem selbst. Viele Beschäftigte trennen Beruf und Privatleben deutlich. Wer abends noch E-Mails vom Chef beantwortet, tut das oft ungern.

Gesetzlich ist die Arbeitszeit in Deutschland begrenzt: In der Regel höchstens acht Stunden pro Werktag, in Ausnahmen bis zu zehn. Zwischen zwei Arbeitstagen muss normalerweise eine Ruhezeit von elf Stunden liegen. Auch der Urlaub ist geregelt: Wer fünf Tage pro Woche arbeitet, hat Anspruch auf mindestens 20 Urlaubstage im Jahr; viele Tarifverträge sehen mehr vor.

Durch Smartphones und Homeoffice verschwimmen die Grenzen allerdings. Viele fühlen sich verpflichtet, ständig erreichbar zu sein. Einige Unternehmen haben deshalb eigene Regeln eingeführt: Nach einer bestimmten Uhrzeit werden keine dienstlichen E-Mails mehr verschickt, oder Nachrichten im Urlaub werden automatisch umgeleitet.

Für Menschen aus anderen Kulturen wirkt diese strikte Trennung manchmal kühl. Wer aus der Türkei oder vom Balkan kommt, ist es vielleicht gewohnt, dass Kolleginnen und Kollegen auch nach der Arbeit zusammensitzen und Arbeit und Freundschaft sich mischen. In Deutschland entstehen solche Freundschaften oft langsamer – aber dann sind sie meist stabil.`,
      [['trennen', "to separate // ayırmak // razdvojiti"], ['der Werktag', "working day (Mon–Sat) // iş günü (Pzt–Cmt) // radni dan (pon–sub)"], ['der Anspruch auf', "entitlement to // -e hakkı // pravo na"], ['der Tarifvertrag', "collective agreement // toplu iş sözleşmesi // kolektivni ugovor"], ['verschwimmen', "to blur // bulanıklaşmak // zamagliti se"], ['umleiten', "to redirect // yönlendirmek // preusmjeriti"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['In Deutschland trennen viele Arbeit und Freizeit klar, aber die Grenzen werden unschärfer.', 'In Deutschland arbeitet man am meisten in Europa.', 'Deutsche Firmen verbieten Smartphones.'], 0),
        q('specific_information', 'Wie lang muss die Ruhezeit zwischen zwei Arbeitstagen normalerweise sein?', ['elf Stunden', 'acht Stunden', 'zehn Stunden'], 0),
        TF('Alle Beschäftigten in Deutschland haben genau 20 Urlaubstage.', false),
        q('mc_comprehension', 'Was haben einige Unternehmen eingeführt?', ['Regeln gegen dienstliche E-Mails am Abend', 'eine Pflicht, abends erreichbar zu sein', 'längere Arbeitstage im Sommer'], 0),
      ]),
    c: "The legal facts in this text (max. 8 hours per working day, up to 10 in exceptions; 11 hours' rest; at least 20 holiday days with a five-day week) refer to German law (Arbeitszeitgesetz, Bundesurlaubsgesetz). Austria and Switzerland have their own rules. // Bu metindeki yasal bilgiler (iş günü başına en fazla 8 saat, istisnai olarak 10; 11 saat dinlenme; beş günlük haftada en az 20 gün izin) Alman yasalarına (Arbeitszeitgesetz, Bundesurlaubsgesetz) dayanır. Avusturya ve İsviçre'nin kendi kuralları vardır. // Pravne činjenice u tekstu (najviše 8 sati po radnom danu, izuzetno do 10; 11 sati odmora; najmanje 20 dana godišnjeg odmora uz petodnevnu sedmicu) odnose se na njemački zakon (Arbeitszeitgesetz, Bundesurlaubsgesetz). Austrija i Švicarska imaju vlastita pravila.",
    x: [
      C('appropriate_response', 'Ihre Teamleiterin schreibt Ihnen um 21 Uhr eine nicht dringende Frage. Was ist in vielen deutschen Firmen eine übliche Reaktion?', ['Man antwortet am nächsten Morgen während der Arbeitszeit.', 'Man ruft sie sofort an.', 'Man antwortet nie.'], 0),
      W('open_question', "Compare attitudes to after-work time in Germany and in your country (70–90 words). Use at least one modal verb in the Perfekt. // Almanya'da ve kendi ülkenizde iş sonrası zamana bakışı karşılaştırın (70–90 sözcük). En az bir kiplik fiili Perfekt'te kullanın. // Uporedite odnos prema vremenu nakon posla u Njemačkoj i u vašoj zemlji (70–90 riječi). Koristite barem jedan modalni glagol u Perfektu.", 70, 90, ['grammar', 'vocabulary', 'coherence'],
        'In Bosnien sitzen Kollegen nach der Arbeit oft noch zusammen, trinken Kaffee und reden auch über Privates. Als ich in Deutschland angefangen habe, habe ich mich an die strikte Trennung erst gewöhnen müssen. Am Anfang fand ich das kühl. Inzwischen schätze ich es aber, dass ich abends wirklich abschalten kann. Trotzdem vermisse ich manchmal die Spontaneität und die enge Verbindung im Team.', []),
      P('repeat_sentence', { text: 'Nach Feierabend möchte ich wirklich abschalten und nicht mehr erreichbar sein.' }),
    ],
  },
  9: {
    i: "Writing an article for a company blog on the future of work. // Bir şirket blogu için çalışmanın geleceği üzerine makale yazmak. // Pisanje članka za blog firme o budućnosti rada.",
    v: [n('Digitalisierung', 'f', '(kein Plural)', "digitalization // dijitalleşme // digitalizacija"), n('Wandel', 'm', '(kein Plural)', "change, transformation // değişim, dönüşüm // promjena|preobražaj")],
    r: 'kompetenz fachkraeftemangel hybrid',
    x: [
      C('scenario_decision', 'Sie schreiben einen Blogbeitrag für Kolleginnen und Kollegen. Welcher Einstieg ist am besten?', ['Erinnern Sie sich noch an das Jahr, in dem wir alle plötzlich zu Hause arbeiten mussten?', 'In diesem Text werde ich über Arbeit schreiben.', 'Arbeit ist wichtig, weil man Geld braucht.'], 0),
      O('sentence_ordering', 'Bringen Sie die Teile des Beitrags in eine sinnvolle Reihenfolge.', 'Vor fünf Jahren hätte kaum jemand gedacht, dass wir heute so flexibel arbeiten. || Damals haben viele von uns jeden Tag ins Büro fahren müssen. || Heute arbeiten zwei Drittel unseres Teams hybrid. || Doch Flexibilität hat auch Nachteile, zum Beispiel weniger spontane Gespräche. || Deshalb schlage ich feste Teamtage im Büro vor.', { unit: 'sentence' }),
      W('essay', "Write a blog article (150–200 words) for your company: 'How will we work in ten years?' Introduction, two developments with examples, one risk, conclusion. Use at least two modal verbs in the Perfekt and one hätte … sollen/können. // Şirketiniz için bir blog yazısı yazın (150–200 sözcük): 'On yıl sonra nasıl çalışacağız?' Giriş, örneklerle iki gelişme, bir risk, sonuç. En az iki Perfekt kiplik fiil ve bir hätte … sollen/können kullanın. // Napišite članak za blog vaše firme (150–200 riječi): 'Kako ćemo raditi za deset godina?' Uvod, dva razvoja s primjerima, jedan rizik, zaključak. Koristite barem dva modalna glagola u Perfektu i jedan hätte … sollen/können.", 150, 200, ['structure', 'grammar', 'vocabulary', 'coherence'],
        'Wie werden wir in zehn Jahren arbeiten?\n\nNoch vor wenigen Jahren haben die meisten von uns jeden Tag ins Büro fahren müssen. Heute arbeiten viele hybrid – und diese Entwicklung wird weitergehen.\n\nErstens wird der Ort der Arbeit immer weniger wichtig. Wer konzentriert schreiben will, bleibt zu Hause; für Workshops trifft man sich im Büro. Zweitens wird sich die Arbeitszeit verändern. Modelle wie die Viertagewoche werden bereits getestet, und manche Betriebe haben dadurch sogar neue Fachkräfte gewinnen können.\n\nEin Risiko sehe ich allerdings: Wenn die Grenzen zwischen Arbeit und Freizeit verschwimmen, können wir schlechter abschalten. Viele von uns haben im Homeoffice abends noch E-Mails beantworten wollen oder müssen.\n\nMein Fazit: Flexibilität ist ein großer Gewinn, aber sie braucht klare Regeln. Diese hätten wir eigentlich schon viel früher aufstellen sollen. Lassen Sie uns gemeinsam darüber sprechen!',
        ["title and introduction // başlık ve giriş // naslov i uvod", "two developments + examples // iki gelişme + örnekler // dva razvoja + primjeri", "one risk // bir risk // jedan rizik", "conclusion // sonuç // zaključak", "2× modal Perfekt + hätte … sollen // 2× kiplik Perfekt + hätte … sollen // 2× modalni Perfekt + hätte … sollen"]),
      W('text_correction', "Correct the four mistakes in this paragraph. // Bu paragraftaki dört hatayı düzeltin. // Ispravite četiri greške u ovom pasusu.", 0, 0, ['grammar'],
        'Letztes Jahr haben wir unsere Arbeitszeiten ändern müssen. Viele Kolleginnen haben nicht mehr so früh anfangen wollen, und wir haben mehr Fachkräfte gewinnen können. Ich finde, dass wir das schon früher hätten machen sollen.',
        ["auxiliary haben // yardımcı fiil haben // pomoćni glagol haben", "double infinitive // çift mastar // dvostruki infinitiv", "word order in the dass-clause // dass-cümlesinde sözcük sırası // red riječi u dass-rečenici"],
        { source: 'Letztes Jahr sind wir unsere Arbeitszeiten ändern müssen. Viele Kolleginnen haben nicht mehr so früh anfangen gewollt, und wir haben mehr Fachkräfte gewinnen gekonnt. Ich finde, dass wir das schon früher machen sollen hätten.' }),
    ],
  },
  10: {
    i: "Review: the changing world of work and modal verbs in the past. // Tekrar: değişen çalışma dünyası ve geçmişte kiplik fiiller. // Ponavljanje: svijet rada u promjeni i modalni glagoli u prošlosti.",
    r: 'gleitzeit kernarbeitszeit viertagewoche vertrauensarbeitszeit jobsharing fachkraeftemangel quereinsteiger eigeninitiative konfliktfaehigkeit erreichbarkeit abschalten lohnausgleich',
    x: [
      M('word_matching', [['die Gleitzeit', "flexitime // esnek mesai // klizno radno vrijeme"], ['der Fachkräftemangel', "skills shortage // nitelikli işgücü açığı // nedostatak stručnjaka"], ['der Quereinsteiger', "career changer // sektöre dışarıdan gelen // osoba iz druge struke"], ['die Erreichbarkeit', "availability // ulaşılabilirlik // dostupnost"], ['der Lohnausgleich', "wage compensation // ücret telafisi // nadoknada plate"]]),
      C('tense_selection', 'Welche Form passt? Gestern ___ ich leider nicht an der Sitzung teilnehmen ___.', ['habe … können', 'bin … können', 'habe … gekonnt'], 0),
      I('sentence_transformation', 'Nebensatz mit „weil“: Wir haben den Auftrag ablehnen müssen. (Grund für: Der Kunde war enttäuscht.)', ['Der Kunde war enttäuscht, weil wir den Auftrag haben ablehnen müssen.']),
      Z('multiple_blanks', 'Jonas ___ sich lange nicht getraut. Rückblickend sagt er: „Ich ___ den Schritt viel früher machen ___.“', [['hat', ['hat', 'ist', 'hätte']], ['hätte', ['hätte', 'habe', 'wäre']], ['sollen', ['sollen', 'gesollt', 'sollte']]]),
      C('antonym_selection', 'Was ist das Gegenteil von „ständig erreichbar sein“?', ['abschalten', 'Überstunden machen', 'hybrid arbeiten'], 0),
      R('free_conversation', "Talk with a colleague about how your working life has changed in recent years. Use modal verbs in the past. // Bir meslektaşınızla son yıllarda iş hayatınızın nasıl değiştiğini konuşun. Geçmişte kiplik fiiller kullanın. // Razgovarajte s kolegom/kolegicom o tome kako se vaš radni život promijenio posljednjih godina. Koristite modalne glagole u prošlosti.", [
        ['Kollege', 'Was hat sich bei deiner Arbeit in den letzten Jahren am meisten verändert?', "What has changed most in your work in recent years? // Son yıllarda işinde en çok ne değişti? // Šta se u tvom poslu posljednjih godina najviše promijenilo?"],
        { learner: true, speaker: 'Sie', t: 'Früher habe ich jeden Tag ins Büro fahren müssen. Heute kann ich zwei Tage im Homeoffice arbeiten.' },
        ['Kollege', 'Und was findest du daran nicht so gut?', "And what don't you like so much about it? // Peki bunun nesini pek iyi bulmuyorsun? // A šta ti se u tome ne sviđa toliko?"],
        { learner: true, speaker: 'Sie', t: 'Manchmal kann ich abends schlecht abschalten. Wir hätten von Anfang an klare Regeln vereinbaren sollen.' },
      ]),
      P('pronunciation', { text: 'Wir haben das Projekt verschieben müssen.' }, { hint: "Stress the main verb: verSCHIEben müssen. // Asıl fiili vurgulayın: verSCHIEben müssen. // Naglasite glavni glagol: verSCHIEben müssen." }),
    ],
  },
};
