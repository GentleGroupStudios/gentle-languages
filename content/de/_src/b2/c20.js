const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Statutory or private health insurance: the vocabulary of health insurance. // Yasal mı özel mi sigortalı: sağlık sigortası sözcükleri. // Zakonsko ili privatno osiguranje: vokabular zdravstvenog osiguranja.",
    v: [
      w('gesetzlich versichert', 'phrase', "with statutory health insurance // yasal sağlık sigortalı // zakonski osiguran"),
      n('Krankenkasse', 'f', 'die Krankenkassen', "(statutory) health insurance fund // hastalık sigortası kurumu // zdravstvena blagajna|osiguranje"),
      n('Versichertenkarte', 'f', 'die Versichertenkarten', "health insurance card // sigorta kartı // kartica zdravstvenog osiguranja", { n: "Officially: elektronische Gesundheitskarte (eGK). // Resmî adı: elektronische Gesundheitskarte. // Službeno: elektronische Gesundheitskarte." }),
      n('Leistung', 'f', 'die Leistungen', "benefit, service (covered) // sigortanın karşıladığı hizmet // usluga|davanje (osiguranja)", { id: 'leistung-versicherung' }),
      n('Selbstbeteiligung', 'f', 'die Selbstbeteiligungen', "deductible, excess // katılım payı // učešće u troškovima"),
      vb('erstatten', 'erstattet|erstattete|hat erstattet', "to reimburse // geri ödemek // nadoknaditi|refundirati"),
      n('Solidarprinzip', 'n', '(kein Plural)', "principle of solidarity // dayanışma ilkesi // princip solidarnosti"),
      w('mitversichert', 'adjective', "covered as a dependant // aile sigortasından yararlanan // suosiguran"),
      n('Wartezeit', 'f', 'die Wartezeiten', "waiting time // bekleme süresi // vrijeme čekanja"),
      n('Bescheinigung', 'f', 'die Bescheinigungen', "certificate, confirmation // belge // potvrda"),
    ],
    r: 'krankenversicherung privat versichert beitrag zuzahlung hausarzt facharzt ueberweisung',
    s: [
      s('In der gesetzlichen Krankenversicherung sind Kinder und Ehepartner ohne eigenes Einkommen oft beitragsfrei mitversichert.', "In statutory health insurance, children and spouses without their own income are often covered free of charge. // Yasal sağlık sigortasında çocuklar ve kendi geliri olmayan eşler çoğu zaman prim ödemeden aile sigortasından yararlanır. // U zakonskom zdravstvenom osiguranju djeca i supružnici bez vlastitog prihoda često su besplatno suosigurani.", 'mitversichert'),
      s('Nach dem Solidarprinzip zahlt jeder nach seinem Einkommen und erhält Leistungen nach seinem Bedarf.', "According to the solidarity principle, everyone pays according to their income and receives benefits according to their needs. // Dayanışma ilkesine göre herkes gelirine göre öder ve ihtiyacına göre hizmet alır. // Po principu solidarnosti svako plaća prema svom prihodu, a dobija usluge prema svojim potrebama.", 'Solidarprinzip'),
    ],
    x: [
      K('word_categorization', [['eher gesetzliche Versicherung', ['Beitrag abhängig vom Einkommen', 'Familie oft beitragsfrei mitversichert', 'Versichertenkarte beim Arzt vorlegen']], ['eher private Versicherung', ['Beitrag abhängig von Alter und Gesundheit', 'Rechnung zuerst selbst bezahlen, dann erstatten lassen']]]),
      M('definition_matching', [['erstatten', 'Geld zurückzahlen'], ['die Selbstbeteiligung', 'einen Teil der Kosten selbst tragen'], ['die Bescheinigung', 'ein offizielles Papier, das etwas bestätigt'], ['die Wartezeit', 'die Zeit bis zum Termin']]),
      C('vocabulary_in_context', 'Bei der privaten Versicherung reicht man die Rechnung ein und bekommt das Geld später ___.', ['erstattet', 'mitversichert', 'beschieden'], 0),
    ],
  },
  2: {
    i: "Care crisis: an article on the shortage of nursing staff. // Bakım krizi: bakım personeli eksikliği üzerine bir makale. // Kriza u njezi: članak o nedostatku medicinskog osoblja.",
    g: ['de-g-genitive-prepositions-advanced', "Articles on social topics often use formal genitive prepositions: angesichts, aufgrund, infolge, seitens, zulasten. // Sosyal konulardaki makaleler resmî genitif edatlarını sık kullanır. // Članci o društvenim temama često koriste formalne prijedloge s genitivom.",
      [['Aufgrund des Personalmangels müssen Stationen zeitweise schließen.', "Due to the staff shortage, wards sometimes have to close. // Personel eksikliği nedeniyle servisler zaman zaman kapanmak zorunda kalıyor. // Zbog nedostatka osoblja odjeli moraju povremeno zatvarati."]]],
    v: [n('Pflegenotstand', 'm', '(kein Plural)', "care crisis, nursing shortage // bakım krizi // kriza u njezi"), n('Schichtdienst', 'm', 'die Schichtdienste', "shift work // vardiyalı çalışma // smjenski rad"), w('ausgebrannt', 'adjective', "burnt out // tükenmiş // izgorio|iscrpljen")],
    r: 'pflegekraft pflegeheim pflegebeduerftig',
    rd: rd('Pflegenotstand – wer kümmert sich um uns?', 'article', `
Ob im Krankenhaus, im Pflegeheim oder bei ambulanten Diensten: Überall in Deutschland fehlen Pflegekräfte. Angesichts der alternden Bevölkerung wird der Bedarf in den kommenden Jahren weiter steigen. Fachleute sprechen deshalb seit Langem von einem „Pflegenotstand“.

Die Ursachen sind vielfältig. Viele Pflegekräfte arbeiten im Schichtdienst, auch an Wochenenden und Feiertagen. Aufgrund der hohen Belastung reduzieren manche ihre Arbeitszeit oder verlassen den Beruf ganz – oft schon nach wenigen Jahren. „Ich habe den Beruf geliebt, aber irgendwann war ich nur noch ausgebrannt“, berichtet eine frühere Krankenpflegerin, die nicht namentlich genannt werden möchte. Hinzu kommt, dass die Bezahlung lange als zu niedrig galt, gemessen an der Verantwortung.

Seitens der Politik wurden in den letzten Jahren verschiedene Maßnahmen ergriffen: Die Löhne in der Altenpflege wurden angehoben, die Ausbildung wurde reformiert, und viele Kliniken werben Fachkräfte im Ausland an, unter anderem auf den Philippinen, in Indien oder auf dem Westbalkan. Kritiker weisen darauf hin, dass dadurch in den Herkunftsländern Personal fehlen kann.

Innerhalb der Branche ist man sich weitgehend einig: Mehr Geld allein reicht nicht. Entscheidend seien verlässliche Dienstpläne, weniger Bürokratie und mehr Wertschätzung. Sonst geht der Mangel zulasten derer, die am meisten auf Hilfe angewiesen sind – der Patientinnen und Patienten.`,
      [['der Bedarf', "need, demand // ihtiyaç // potreba"], ['die Belastung', "strain, burden // yük, baskı // opterećenje"], ['anwerben', "to recruit // işe almak // vrbovati|regrutovati"], ['die Wertschätzung', "appreciation // takdir // uvažavanje"], ['angewiesen sein auf', "to depend on // muhtaç olmak // biti upućen na|zavisiti od"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['Ursachen des Pflegenotstands, Maßnahmen und offene Probleme', 'den Alltag in einem Krankenhaus auf den Philippinen', 'die Geschichte der Pflegeversicherung'], 0),
        q('specific_information', 'Warum verlassen viele Pflegekräfte den Beruf?', ['wegen der hohen Belastung, u. a. durch Schichtdienst', 'weil sie zu viel verdienen', 'weil es zu wenige Patienten gibt'], 0),
        q('mc_comprehension', 'Was kritisieren manche an der Anwerbung im Ausland?', ['In den Herkunftsländern kann dadurch Personal fehlen.', 'Die Fachkräfte sprechen zu gut Deutsch.', 'Sie ist verboten.'], 0),
        TF('Laut Text ist man sich in der Branche einig, dass mehr Geld allein das Problem löst.', false),
        q('contextual_vocabulary', '„zulasten derer, die … angewiesen sind“ bedeutet:', ['zum Nachteil der Menschen, die Hilfe brauchen', 'zum Vorteil der Patienten', 'auf Kosten der Krankenkassen'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Formen Sie mit „angesichts“ um: Weil die Bevölkerung altert, steigt der Bedarf an Pflege.', ['Angesichts der alternden Bevölkerung steigt der Bedarf an Pflege.', 'Angesichts der Alterung der Bevölkerung steigt der Bedarf an Pflege.']),
    ],
  },
  3: {
    i: "Formal genitive prepositions: angesichts, aufgrund, zugunsten, zulasten, seitens. // Resmî genitif edatları: angesichts, aufgrund, zugunsten, zulasten, seitens. // Formalni prijedlozi s genitivom: angesichts, aufgrund, zugunsten, zulasten, seitens.",
    g: ['de-g-genitive-prepositions-advanced', "angesichts (in view of), aufgrund (due to), zugunsten/zulasten (in favour of / at the expense of), seitens (on the part of) + genitive – typical of reports and official letters. // Raporlara ve resmî yazılara özgü. // Tipično za izvještaje i službena pisma.",
      [['Angesichts der steigenden Kosten erhöhen viele Krankenkassen ihre Beiträge.', "In view of rising costs, many health insurance funds are raising their contributions. // Artan maliyetler karşısında birçok sigorta kurumu primlerini artırıyor. // S obzirom na rastuće troškove, mnoge zdravstvene blagajne povećavaju doprinose."]]],
    v: [w('zugunsten', 'preposition', "in favour of // lehine // u korist"), w('zulasten', 'preposition', "at the expense of // aleyhine, sırtından // na teret|na štetu"), w('seitens', 'preposition', "on the part of // tarafından // od strane")],
    s: [
      s('Die Reform geht nach Ansicht der Kritiker zulasten der Beitragszahler.', "In the critics' view, the reform is at the expense of contributors. // Eleştirmenlere göre reform prim ödeyenlerin aleyhine. // Prema mišljenju kritičara, reforma ide na teret uplatilaca doprinosa.", 'zulasten'),
    ],
    x: [
      Z('multiple_blanks', '___ der Klinikleitung gab es keine Stellungnahme. Die Entscheidung fiel ___ der Patienten aus: Die Station bleibt offen.', [['Seitens', ['Seitens', 'Zulasten', 'Mangels']], ['zugunsten', ['zugunsten', 'zulasten', 'seitens']]]),
      I('sentence_transformation', 'Nominalstil mit „aufgrund“: Weil die Nachfrage hoch ist, gibt es lange Wartezeiten.', ['Aufgrund der hohen Nachfrage gibt es lange Wartezeiten.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Angesichts der langen Wartezeiten suchen viele einen anderen Arzt.', 'Angesichts die langen Wartezeiten suchen viele einen anderen Arzt.', 'Angesichts den langen Wartezeiten suchen viele einen anderen Arzt.'], 0),
      M('word_matching', [['zugunsten', 'zum Vorteil von'], ['zulasten', 'zum Nachteil von'], ['seitens', 'von Seiten'], ['angesichts', 'wenn man … betrachtet']]),
    ],
  },
  4: {
    i: "Expanding your formal prepositions: mithilfe, anhand, hinsichtlich, mangels, innerhalb. // Resmî edat dağarcığını genişletmek: mithilfe, anhand, hinsichtlich, mangels, innerhalb. // Proširivanje formalnih prijedloga: mithilfe, anhand, hinsichtlich, mangels, innerhalb.",
    g: ['de-g-genitive-prepositions-advanced', "mithilfe (with the help of), anhand (based on), hinsichtlich/bezüglich (regarding), mangels (for lack of), innerhalb (within) + genitive. Invisible genitive → von + dative: mithilfe von Daten. // Görünmeyen genitif → von + datif. // Nevidljiv genitiv → von + dativ.",
      [['Mithilfe neuer Methoden lassen sich Krankheiten früher erkennen.', "With the help of new methods, diseases can be detected earlier. // Yeni yöntemler yardımıyla hastalıklar daha erken tespit edilebiliyor. // Uz pomoć novih metoda bolesti se mogu ranije otkriti."]]],
    v: [w('mithilfe', 'preposition', "with the help of // yardımıyla // uz pomoć"), w('anhand', 'preposition', "on the basis of // -e dayanarak // na osnovu"), w('mangels', 'preposition', "for lack of // yokluğunda // u nedostatku")],
    s: [
      s('Anhand der Blutwerte konnte die Ärztin eine Entzündung ausschließen.', "On the basis of the blood values, the doctor was able to rule out an inflammation. // Kan değerlerine dayanarak doktor bir iltihabı dışlayabildi. // Na osnovu krvnih nalaza doktorica je mogla isključiti upalu.", 'Anhand'),
      s('Mangels freier Termine wurde er an eine andere Praxis verwiesen.', "For lack of free appointments, he was referred to another practice. // Boş randevu olmadığından başka bir muayenehaneye yönlendirildi. // Zbog nedostatka slobodnih termina upućen je u drugu ordinaciju.", 'Mangels'),
    ],
    x: [
      I('sentence_transformation', 'Mit „innerhalb“: Sie müssen den Antrag in einem Monat einreichen.', ['Sie müssen den Antrag innerhalb eines Monats einreichen.']),
      I('sentence_transformation', 'Mit „mithilfe“: Mit einer App können Patienten Termine online buchen.', ['Mithilfe einer App können Patienten Termine online buchen.']),
      C('correct_sentence_selection', 'Welche Form ist korrekt?', ['mithilfe von Röntgenbildern', 'mithilfe Röntgenbilder', 'mithilfe den Röntgenbildern'], 0),
      Z('fill_blank', '___ Ihrer Frage zur Zuzahlung kann ich Ihnen Folgendes mitteilen.', [['Hinsichtlich', ['Hinsichtlich', 'Mangels', 'Innerhalb']]]),
    ],
  },
  5: {
    i: "Everyday life in intensive care: a first-hand account (fictional nurse). // Yoğun bakımda günlük yaşam: birinci ağızdan bir anlatım (kurgusal hemşire). // Svakodnevica na intenzivnoj njezi: lično svjedočanstvo (izmišljeni medicinski tehničar).",
    v: [n('Beatmung', 'f', '(kein Plural)', "ventilation (mechanical) // solunum desteği // vještačko disanje|ventilacija"), n('Übergabe', 'f', 'die Übergaben', "handover (between shifts) // devir teslim // primopredaja (smjene)"), w('belastend', 'adjective', "stressful, distressing // yıpratıcı // opterećujući")],
    r: 'intensivstation schichtdienst ausgebrannt',
    d: dl("Alltag auf der Intensivstation // Yoğun bakımda günlük yaşam // Svakodnevica na intenzivnoj", "A podcast interview with Marco, an intensive-care nurse (fictional person). // Yoğun bakım hemşiresi Marco ile bir podcast röportajı (kurgusal kişi). // Podcast-intervju s Marcom, medicinskim tehničarom na intenzivnoj (izmišljena osoba).", [
      ['Moderatorin', 'Marco, wie sieht ein typischer Frühdienst bei dir aus?', "Marco, what does a typical early shift look like for you? // Marco, senin için tipik bir sabah vardiyası nasıl geçer? // Marco, kako izgleda tvoja tipična jutarnja smjena?"],
      ['Marco', 'Um sechs ist Übergabe: Die Kollegen vom Nachtdienst berichten, was passiert ist. Dann kümmere ich mich meist um zwei Patienten – viele davon werden beatmet. Ich kontrolliere Werte, gebe Medikamente, lagere die Patienten um, spreche mit Angehörigen.', "At six there's handover: the colleagues from the night shift report what happened. Then I usually look after two patients – many of them are on ventilators. I check values, give medication, reposition the patients, talk to relatives. // Saat altıda devir teslim var: Gece vardiyasındaki arkadaşlar ne olduğunu anlatıyor. Sonra genellikle iki hastayla ilgileniyorum – çoğu solunum cihazında. Değerleri kontrol ediyorum, ilaç veriyorum, hastaların pozisyonunu değiştiriyorum, yakınlarıyla konuşuyorum. // U šest je primopredaja: kolege iz noćne smjene izvještavaju šta se desilo. Onda se obično brinem o dva pacijenta – mnogi su na respiratoru. Kontrolišem vrijednosti, dajem lijekove, mijenjam položaj pacijentima, razgovaram s rodbinom."],
      ['Moderatorin', 'Was ist am belastendsten?', "What is most stressful? // En yıpratıcı olan ne? // Šta je najopterećujuće?"],
      ['Marco', 'Nicht die schweren Fälle an sich – dafür habe ich den Beruf gewählt. Belastend ist, wenn wir aufgrund von Personalmangel nicht die Zeit haben, die die Menschen bräuchten. Wenn ich einer Angehörigen sagen muss: Ich komme gleich wieder – und dann wird es eine Stunde.', "Not the serious cases as such – that's why I chose the job. What's stressful is when, because of staff shortages, we don't have the time people would need. When I have to tell a relative: I'll be right back – and then it turns into an hour. // Ağır vakalar değil – bu mesleği onun için seçtim. Yıpratıcı olan, personel eksikliği yüzünden insanların ihtiyaç duyduğu zamanı ayıramamamız. Bir hasta yakınına 'hemen dönüyorum' deyip sonra bir saat sürmesi. // Ne teški slučajevi sami po sebi – zbog toga sam izabrao ovaj posao. Opterećujuće je kad zbog nedostatka osoblja nemamo vremena koliko bi ljudima trebalo. Kad moram reći nekom iz rodbine: odmah se vraćam – a onda prođe sat."],
      ['Moderatorin', 'Hast du schon mal ans Aufhören gedacht?', "Have you ever thought about quitting? // Hiç bırakmayı düşündün mü? // Jesi li ikad razmišljao da odustaneš?"],
      ['Marco', 'Ehrlich gesagt ja, mehr als einmal. Was mich hält, ist das Team – und die Momente, wenn jemand, um den wir wochenlang gekämpft haben, die Station zu Fuß verlässt. Das vergisst man nicht.', "Honestly, yes, more than once. What keeps me going is the team – and the moments when someone we've fought for for weeks leaves the ward on foot. You don't forget that. // Açıkçası evet, birden fazla kez. Beni tutan ekip – ve haftalarca uğruna mücadele ettiğimiz birinin servisten yürüyerek çıktığı anlar. Bunlar unutulmuyor. // Iskreno, da, više puta. Ono što me drži je tim – i trenuci kad neko za koga smo se sedmicama borili napusti odjel na svojim nogama. To se ne zaboravlja."],
    ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie Marcos Frühdienst.', 'Übergabe vom Nachtdienst || Patienten übernehmen || Werte kontrollieren und Medikamente geben || mit Angehörigen sprechen', { unit: 'sentence' }),
      C('extended_listening', 'Was belastet Marco am meisten?', ['dass aufgrund von Personalmangel Zeit für die Menschen fehlt', 'die schweren Fälle an sich', 'die Arbeit mit dem Computer'], 0),
      C('extended_listening', 'Was hält ihn im Beruf?', ['das Team und Momente, in denen Patienten gesund die Station verlassen', 'das hohe Gehalt', 'die freien Wochenenden'], 0),
      C('speaker_intention', 'Warum erzählt Marco das Beispiel „Ich komme gleich wieder“?', ['um zu zeigen, wie der Zeitmangel die Beziehung zu Angehörigen belastet', 'um sich über Angehörige zu beschweren', 'weil er unpünktlich ist'], 0),
    ],
  },
  6: {
    i: "A second opinion: discussing a diagnosis and patient rights. // İkinci görüş: bir teşhisi ve hasta haklarını konuşmak. // Drugo mišljenje: razgovor o dijagnozi i pravima pacijenata.",
    v: [n('Eingriff', 'm', 'die Eingriffe', "procedure, operation // müdahale, ameliyat // zahvat"), n('Patientenakte', 'f', 'die Patientenakten', "patient record // hasta dosyası // karton pacijenta|medicinska dokumentacija"), n('Behandlungsfehler', 'm', 'die Behandlungsfehler', "medical malpractice, treatment error // tedavi hatası // greška u liječenju")],
    r: 'zweitmeinung diagnose facharzt',
    d: dl("Eine zweite Meinung // İkinci bir görüş // Drugo mišljenje", "Elena has been advised to have a knee operation. She talks to her friend Kerem, who works for a patient advice service. // Elena'ya diz ameliyatı önerildi. Hasta danışma servisinde çalışan arkadaşı Kerem'le konuşuyor. // Eleni je preporučena operacija koljena. Razgovara s prijateljem Keremom koji radi u savjetovalištu za pacijente.", [
      ['Elena', 'Der Orthopäde meint, ich soll mich am Knie operieren lassen. Aber ehrlich gesagt bin ich unsicher. Er hat sich kaum Zeit genommen.', "The orthopaedist thinks I should have knee surgery. But honestly I'm unsure. He hardly took any time. // Ortopedist dizimden ameliyat olmam gerektiğini düşünüyor. Ama açıkçası emin değilim. Neredeyse hiç zaman ayırmadı. // Ortoped misli da bih trebala operisati koljeno. Ali iskreno, nisam sigurna. Jedva je odvojio vremena."],
      ['Kerem', 'Dann hol dir eine Zweitmeinung. Bei bestimmten planbaren Eingriffen haben gesetzlich Versicherte sogar ausdrücklich einen Anspruch darauf. Und auch sonst kannst du jederzeit zu einem anderen Facharzt gehen.', "Then get a second opinion. For certain planned procedures, people with statutory insurance even have an explicit right to one. And otherwise you can go to another specialist at any time. // O zaman ikinci bir görüş al. Bazı planlanabilir müdahalelerde yasal sigortalıların buna açıkça hakkı bile var. Onun dışında da istediğin zaman başka bir uzmana gidebilirsin. // Onda zatraži drugo mišljenje. Za određene planirane zahvate zakonski osigurani čak izričito imaju pravo na to. A i inače možeš u bilo koje vrijeme otići drugom specijalisti."],
      ['Elena', 'Muss ich dann alle Untersuchungen wiederholen?', "Do I have to repeat all the examinations then? // O zaman bütün tetkikleri tekrarlamam mı gerekiyor? // Moram li onda ponoviti sve preglede?"],
      ['Kerem', 'Nicht unbedingt. Du hast das Recht, deine Patientenakte einzusehen und Kopien der Befunde zu bekommen – zum Beispiel die MRT-Bilder. Die nimmst du einfach mit.', "Not necessarily. You have the right to see your patient record and get copies of the findings – for example the MRI images. You just take them with you. // Şart değil. Hasta dosyanı görme ve bulguların kopyalarını alma hakkın var – örneğin MR görüntüleri. Onları yanında götürürsün. // Ne nužno. Imaš pravo uvida u svoju medicinsku dokumentaciju i dobijanja kopija nalaza – npr. MR snimaka. Jednostavno ih poneseš."],
      ['Elena', 'Und wenn der zweite Arzt etwas anderes sagt?', "And if the second doctor says something different? // Peki ikinci doktor başka bir şey söylerse? // A ako drugi doktor kaže nešto drugo?"],
      ['Kerem', 'Dann sprichst du mit beiden über die Gründe. Letztlich entscheidest du – es ist dein Knie. Gute Ärzte nehmen es übrigens nicht übel, wenn man sich eine zweite Meinung holt.', "Then you talk to both about the reasons. In the end you decide – it's your knee. Good doctors don't mind, by the way, if you get a second opinion. // O zaman ikisiyle de gerekçeleri konuşursun. Sonuçta karar senin – senin dizin. Bu arada iyi doktorlar ikinci görüş alınmasına alınmaz. // Onda s obojicom razgovaraš o razlozima. Na kraju ti odlučuješ – tvoje je koljeno. Dobri doktori se, usput, ne ljute kad neko zatraži drugo mišljenje."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum zweifelt Elena an der Empfehlung?', ['Der Arzt hat sich kaum Zeit genommen.', 'Die Operation ist verboten.', 'Sie hat keine Schmerzen.'], 0),
      C('dialogue_comprehension', 'Welches Recht nennt Kerem?', ['Einsicht in die Patientenakte und Kopien der Befunde', 'eine kostenlose Operation im Ausland', 'eine Entschädigung für jede Diagnose'], 0),
      C('appropriate_response', 'Ein Arzt reagiert verärgert, als Sie eine Zweitmeinung erwähnen. Was sagen Sie?', ['Ich vertraue Ihnen, möchte aber bei einem so wichtigen Eingriff sichergehen.', 'Sie haben doch keine Ahnung.', 'Dann gehe ich eben nie wieder zum Arzt.'], 0),
      R('guided_conversation', "Call a specialist's practice. Explain that you want a second opinion and ask what documents to bring. // Bir uzman muayenehanesini arayın. İkinci görüş istediğinizi açıklayın ve hangi belgeleri getirmeniz gerektiğini sorun. // Nazovite ordinaciju specijaliste. Objasnite da želite drugo mišljenje i pitajte koje dokumente da ponesete.", [
        ['Praxis', 'Praxis Dr. Schuster, guten Tag. Was kann ich für Sie tun?', "Dr Schuster's practice, good afternoon. What can I do for you? // Dr. Schuster muayenehanesi, iyi günler. Size nasıl yardımcı olabilirim? // Ordinacija dr. Schuster, dobar dan. Šta mogu učiniti za Vas?"],
        { learner: true, speaker: 'Sie', t: 'Guten Tag, mir wurde eine Operation am Knie empfohlen, und ich hätte gern eine Zweitmeinung. Haben Sie dafür in den nächsten Wochen einen Termin?' },
        ['Praxis', 'Ja, am 14. um 9 Uhr. Haben Sie Befunde?', "Yes, on the 14th at 9 o'clock. Do you have any findings? // Evet, ayın 14'ünde saat 9'da. Bulgularınız var mı? // Da, 14. u 9 sati. Imate li nalaze?"],
        { learner: true, speaker: 'Sie', t: 'Ja, ich habe die MRT-Bilder und den Arztbrief. Soll ich hinsichtlich der Unterlagen noch etwas beachten?' },
      ]),
    ],
  },
  7: {
    i: "Check-ups and prevention: talking about health prevention. // Kontroller ve önleme: sağlığı koruma hakkında konuşmak. // Pregledi i prevencija: govor o zdravstvenoj prevenciji.",
    v: [
      n('Prävention', 'f', '(kein Plural)', "prevention // önleme // prevencija"),
      n('Früherkennung', 'f', '(kein Plural)', "early detection // erken teşhis // rano otkrivanje"),
      n('Risikofaktor', 'm', 'die Risikofaktoren', "risk factor // risk faktörü // faktor rizika"),
      vb('vorbeugen', 'beugt vor|beugte vor|hat vorgebeugt', "to prevent (+ dative) // önlemek // spriječiti|preduprijediti"),
      n('Bluthochdruck', 'm', '(kein Plural)', "high blood pressure // yüksek tansiyon // visok krvni pritisak"),
      n('Bewegungsmangel', 'm', '(kein Plural)', "lack of exercise // hareketsizlik // nedostatak kretanja"),
      w('chronisch', 'adjective', "chronic // kronik // hroničan"),
      n('Lebensstil', 'm', 'die Lebensstile', "lifestyle // yaşam tarzı // način života"),
      n('Gesundheitsbewusstsein', 'n', '(kein Plural)', "health awareness // sağlık bilinci // svijest o zdravlju"),
      vb('verschleppen', 'verschleppt|verschleppte|hat verschleppt', "to let (an illness) drag on // (hastalığı) ihmal edip uzatmak // razvući (bolest)|zanemariti"),
    ],
    r: 'vorsorgeuntersuchung impfung',
    s: [
      s('Regelmäßige Bewegung beugt vielen chronischen Krankheiten vor.', "Regular exercise helps prevent many chronic diseases. // Düzenli hareket birçok kronik hastalığı önler. // Redovna fizička aktivnost sprečava mnoge hronične bolesti.", 'beugt'),
      s('Wer eine Erkältung verschleppt, statt sich auszuruhen, riskiert Komplikationen.', "Anyone who lets a cold drag on instead of resting risks complications. // Dinlenmek yerine soğuk algınlığını ihmal eden komplikasyon riskine girer. // Ko razvlači prehladu umjesto da se odmori, rizikuje komplikacije.", 'verschleppt'),
    ],
    x: [
      K('word_categorization', [['Risikofaktoren', ['Bewegungsmangel', 'Rauchen', 'Bluthochdruck']], ['Prävention', ['Vorsorgeuntersuchung', 'Impfung', 'gesunder Lebensstil']]]),
      C('correct_sentence_selection', '„vorbeugen“ steht mit dem Dativ. Welcher Satz ist korrekt?', ['Man kann einer Grippe durch eine Impfung vorbeugen.', 'Man kann eine Grippe durch eine Impfung vorbeugen.', 'Man kann für eine Grippe vorbeugen.'], 0),
      M('definition_matching', [['die Früherkennung', 'eine Krankheit entdecken, bevor sie Beschwerden macht'], ['chronisch', 'lange andauernd'], ['verschleppen', 'eine Krankheit nicht richtig auskurieren'], ['der Lebensstil', 'wie man isst, sich bewegt, schläft usw.']]),
    ],
  },
  8: {
    i: "The history of health insurance: the origins of the German system. // Sağlık sigortasının tarihi: Alman sisteminin kökenleri. // Historija zdravstvenog osiguranja: korijeni njemačkog sistema.",
    v: [n('Sozialgesetzgebung', 'f', '(kein Plural)', "social legislation // sosyal mevzuat // socijalno zakonodavstvo"), n('Arbeiterbewegung', 'f', 'die Arbeiterbewegungen', "labour movement // işçi hareketi // radnički pokret"), w('wegweisend', 'adjective', "pioneering, trend-setting // yol gösterici, öncü // pionirski|putokaz")],
    r: 'krankenversicherung solidarprinzip krankenkasse',
    rd: rd('Wie alles begann: die Krankenversicherung', 'culture', `
Die gesetzliche Krankenversicherung in Deutschland gehört zu den ältesten Sozialversicherungen der Welt. Ihre Geschichte beginnt im 19. Jahrhundert, mitten in der Industrialisierung.

Damals arbeiteten Millionen Menschen unter harten Bedingungen in Fabriken und Bergwerken. Wer krank wurde oder einen Unfall hatte, verlor oft sein Einkommen und geriet in große Not. Gleichzeitig wurde die Arbeiterbewegung immer stärker. Reichskanzler Otto von Bismarck verfolgte eine doppelte Strategie: Einerseits ging er mit Gesetzen gegen die Sozialdemokratie vor, andererseits wollte er die Arbeiter durch soziale Absicherung an den Staat binden.

So entstand 1883 das Gesetz über die Krankenversicherung der Arbeiter. Es folgten 1884 die Unfallversicherung und 1889 die Invaliditäts- und Altersversicherung. Finanziert wurden die Kassen von Arbeitnehmern und Arbeitgebern gemeinsam – ein Prinzip, das bis heute gilt.

Im Laufe der Zeit wurde das System immer wieder erweitert. Die bislang jüngste der großen Säulen ist die Pflegeversicherung, die 1995 eingeführt wurde. Der Grundgedanke ist dabei derselbe geblieben: Die Gemeinschaft trägt gemeinsam die Risiken, die der Einzelne allein nicht tragen könnte. Ob dieses Solidarprinzip angesichts der demografischen Entwicklung dauerhaft finanzierbar ist, gehört heute zu den großen politischen Fragen.`,
      [['die Not', "hardship, distress // sıkıntı, darlık // nevolja|bijeda"], ['vorgehen gegen', "to take action against // -e karşı harekete geçmek // postupiti protiv"], ['die Absicherung', "protection, security // güvence // osiguranje|zaštita"], ['binden an', "to tie to // bağlamak // vezati za"], ['die Säule', "pillar // sütun // stub"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um die Entstehung und Entwicklung der deutschen Sozialversicherung', 'um moderne Krankenhäuser', 'um Bismarcks Außenpolitik'], 0),
        q('specific_information', 'In welchem Jahr wurde das Gesetz zur Krankenversicherung der Arbeiter beschlossen?', ['1883', '1889', '1995'], 0),
        q('mc_comprehension', 'Welche Ziele verfolgte Bismarck laut Text?', ['die Sozialdemokratie bekämpfen und die Arbeiter an den Staat binden', 'die Fabriken schließen', 'die Arbeiterbewegung stärken'], 0),
        TF('Die Pflegeversicherung wurde gleichzeitig mit der Krankenversicherung eingeführt.', false),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie chronologisch.', 'Krankenversicherung der Arbeiter || Unfallversicherung || Invaliditäts- und Altersversicherung || Pflegeversicherung', { unit: 'sentence' }),
      I('sentence_transformation', 'Nominalstil mit „angesichts“: Weil die Bevölkerung altert, ist die Finanzierung eine große Frage.', ['Angesichts der alternden Bevölkerung ist die Finanzierung eine große Frage.', 'Angesichts der Alterung der Bevölkerung ist die Finanzierung eine große Frage.']),
    ],
  },
  9: {
    i: "Writing a formal letter to the health insurance fund in nominal style. // Sağlık sigortasına nominal üslupta resmî bir mektup yazmak. // Pisanje formalnog pisma zdravstvenom osiguranju u nominalnom stilu.",
    v: [n('Widerspruch', 'm', 'die Widersprüche', "objection, appeal // itiraz // prigovor|žalba"), n('Kostenübernahme', 'f', 'die Kostenübernahmen', "assumption of costs // masrafların üstlenilmesi // preuzimanje troškova")],
    r: 'bezueglich hinsichtlich aufgrund innerhalb erstatten bescheinigung',
    x: [
      W('formal_email', "Your health insurance fund has refused to cover the costs of a treatment (e.g. a course of physiotherapy or a special insole) that your doctor prescribed. Write a formal objection (Widerspruch) of 140–170 words: reference (Ihr Schreiben vom …), facts, your reasons (doctor's certificate), request, attachments, closing. Use at least four formal prepositions (bezüglich, aufgrund, angesichts, innerhalb, mithilfe …). Invented names/dates are fine – label them as examples. // Sigorta kurumunuz doktorunuzun yazdığı bir tedavinin masraflarını karşılamayı reddetti. Resmî bir itiraz yazın (140–170 sözcük). // Vaše zdravstveno osiguranje je odbilo pokriti troškove liječenja koje je propisao doktor. Napišite formalni prigovor (140–170 riječi).", 140, 170, ['structure', 'formality', 'grammar', 'task'],
        'Widerspruch gegen Ihren Bescheid vom 12. März (Beispieldaten)\nVersichertennummer: A123456789 (Beispiel)\n\nSehr geehrte Damen und Herren,\n\nhiermit lege ich Widerspruch gegen Ihren Bescheid vom 12. März ein, mit dem Sie die Kostenübernahme für zehn Einheiten Physiotherapie abgelehnt haben.\n\nAufgrund eines Bandscheibenvorfalls leide ich seit Januar unter starken Rückenschmerzen. Mein Hausarzt hat mir deshalb die Behandlung verordnet. Angesichts der Diagnose hält er die Physiotherapie für dringend notwendig, um eine Operation zu vermeiden. Eine entsprechende ärztliche Bescheinigung lege ich bei.\n\nBezüglich Ihrer Begründung, die Behandlung sei nicht ausreichend begründet, verweise ich auf den beigefügten Befund. Mithilfe der Therapie könnte ich zudem schneller an meinen Arbeitsplatz zurückkehren.\n\nIch bitte Sie daher, Ihre Entscheidung zu überprüfen und mir innerhalb von vier Wochen eine schriftliche Antwort zukommen zu lassen.\n\nMit freundlichen Grüßen\nAmina Kovač (Beispielname)\n\nAnlagen: ärztliche Bescheinigung, Befund',
        ["subject line with reference // referanslı konu satırı // naslov s referencom", "clear statement: Widerspruch // açık ifade: itiraz // jasna izjava: prigovor", "reasons with evidence // kanıtlı gerekçeler // razlozi s dokazima", "4+ formal prepositions // 4+ resmî edat // 4+ formalna prijedloga", "request + deadline + attachments // talep + süre + ekler // zahtjev + rok + prilozi"]),
    ],
  },
  10: {
    i: "Review: discussing healthcare in a formal style. // Tekrar: sağlık sistemini resmî üslupla tartışmak. // Ponavljanje: razgovor o zdravstvu formalnim stilom.",
    g: ['de-g-genitive-prepositions', "Basic genitive prepositions (wegen, trotz, während, statt) and advanced ones (angesichts, aufgrund, mithilfe, bezüglich, innerhalb …) – in speech often replaced by simpler alternatives. // Temel ve ileri genitif edatları – konuşmada çoğu zaman daha basit alternatiflerle değiştirilir. // Osnovni i napredni prijedlozi s genitivom – u govoru često zamijenjeni jednostavnijim.",
      [['Trotz der langen Wartezeit war die Behandlung gut. – Angesichts der Wartezeit überlege ich, die Praxis zu wechseln.', "Despite the long wait the treatment was good. – In view of the waiting time I'm considering changing practices. // Uzun beklemeye rağmen tedavi iyiydi. – Bekleme süresi karşısında muayenehane değiştirmeyi düşünüyorum. // Uprkos dugom čekanju liječenje je bilo dobro. – S obzirom na čekanje razmišljam da promijenim ordinaciju."]]],
    r: 'krankenkasse selbstbeteiligung erstatten solidarprinzip pflegenotstand schichtdienst zugunsten zulasten seitens mithilfe anhand mangels praevention vorbeugen chronisch eingriff patientenakte',
    x: [
      Z('multiple_blanks', '___ des Personalmangels wurden Operationen verschoben. ___ der Klinik hieß es, man arbeite an einer Lösung. Die Patienten sollen ___ einer Woche einen neuen Termin bekommen.', [['Aufgrund', ['Aufgrund', 'Seitens', 'Innerhalb']], ['Seitens', ['Aufgrund', 'Seitens', 'Innerhalb']], ['innerhalb', ['aufgrund', 'seitens', 'innerhalb']]]),
      I('sentence_transformation', 'Formell mit „mangels“: Weil es keine freien Betten gab, wurde der Patient verlegt.', ['Mangels freier Betten wurde der Patient verlegt.']),
      K('word_categorization', [['eher gesprochen', ['wegen dem Stau', 'mit Hilfe von Freunden', 'wegen der Kosten']], ['eher formell geschrieben', ['aufgrund des Staus', 'mithilfe moderner Verfahren', 'angesichts der Kosten']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Hinsichtlich der Kosten gibt es noch Fragen.', 'Hinsichtlich die Kosten gibt es noch Fragen.', 'Hinsichtlich den Kosten gibt es noch Fragen.'], 0),
      P('answer_spoken_question', { q: 'Was gefällt Ihnen am Gesundheitssystem in Deutschland (oder in Ihrem Land) – und was würden Sie ändern?', model: 'Mir gefällt, dass nach dem Solidarprinzip alle versichert sind, unabhängig vom Einkommen. Ändern würde ich die langen Wartezeiten bei Fachärzten. Angesichts des Personalmangels müsste man außerdem die Pflegeberufe attraktiver machen.' }),
    ],
  },
};
