const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Term paper, abstract, exposé: the genres and building blocks of academic writing. // Dönem ödevi, özet, ön proje: akademik yazının türleri ve yapı taşları. // Seminarski rad, sažetak, eksposé: žanrovi i dijelovi akademskog pisanja.",
    v: [
      n('Exposé', 'n', 'die Exposés', "research proposal, exposé // ön proje taslağı // eksposé|nacrt istraživanja", { id: 'expose', n: "A short plan of a thesis: question, method, schedule. // Bir tezin kısa planı: soru, yöntem, takvim. // Kratki plan rada: pitanje, metoda, vremenski plan." }),
      n('Abstract', 'n', 'die Abstracts', "abstract (summary of a paper) // özet (makale özeti) // apstrakt|sažetak rada"),
      n('Fragestellung', 'f', 'die Fragestellungen', "research question, problem // soru, problem tanımı // postavka problema|pitanje"),
      n('Erkenntnisinteresse', 'n', 'die Erkenntnisinteressen', "research interest, what one wants to find out // bilgi edinme ilgisi // spoznajni interes"),
      n('Forschungslücke', 'f', 'die Forschungslücken', "research gap // araştırma boşluğu // istraživačka praznina"),
      n('Untersuchungsgegenstand', 'm', 'die Untersuchungsgegenstände', "object of study // inceleme konusu // predmet istraživanja"),
      n('Eingrenzung', 'f', 'die Eingrenzungen', "narrowing down, delimitation (of a topic) // (konuyu) sınırlandırma // ograničavanje|suženje (teme)"),
      n('Hausarbeit', 'f', 'die Hausarbeiten', "term paper, seminar paper // dönem ödevi // seminarski rad", { id: 'hausarbeit-uni' }),
      n('Gliederungspunkt', 'm', 'die Gliederungspunkte', "section (in an outline) // ana hat başlığı // tačka plana|poglavlje"),
      w('stringent', 'adjective', "rigorous, logically tight // tutarlı, sıkı // strog|dosljedan", { reg: 'formal' }),
    ],
    r: 'fazit gliederung hypothese',
    s: [
      s('Die Fragestellung sollte so eng gefasst sein, dass sie sich auf fünfzehn Seiten beantworten lässt.', "The research question should be narrow enough to be answered in fifteen pages. // Soru, on beş sayfada yanıtlanabilecek kadar dar tutulmalıdır. // Pitanje treba biti dovoljno usko da se može odgovoriti na petnaest stranica.", 'Fragestellung'),
      s('Im Exposé skizziert man Erkenntnisinteresse, Methode und Zeitplan der geplanten Arbeit.', "In the exposé you outline the research interest, method and schedule of the planned work. // Ön projede planlanan çalışmanın amacı, yöntemi ve takvimi ana hatlarıyla anlatılır. // U eksposéu se skiciraju spoznajni interes, metoda i vremenski plan planiranog rada.", 'skizziert'),
    ],
    x: [
      M('definition_matching', [['das Exposé', 'Plan einer Abschlussarbeit vor Beginn'], ['das Abstract', 'kurze Zusammenfassung eines Artikels'], ['die Forschungslücke', 'eine Frage, die bisher nicht untersucht wurde'], ['das Fazit', 'abschließende Bewertung der Ergebnisse'], ['die Eingrenzung', 'ein Thema auf einen Aspekt beschränken']]),
      K('word_categorization', [['Teil der Einleitung', ['Fragestellung', 'Forschungslücke', 'Aufbau der Arbeit']], ['Teil des Schlusses', ['Fazit', 'Ausblick', 'Grenzen der Untersuchung']]]),
      C('vocabulary_in_context', 'Ihr Thema „Migration in Europa“ ist zu breit. Sie brauchen eine klare ___.', ['Eingrenzung', 'Erweiterung', 'Eingebung'], 0),
      C('synonym_selection', '„stringent argumentieren“ bedeutet:', ['folgerichtig und ohne Lücken argumentieren', 'besonders laut argumentieren', 'sehr kurz argumentieren'], 0),
    ],
  },
  2: {
    i: "Reading: the introduction of a (fictional) term paper, analysed step by step. // Okuma: (kurgusal) bir dönem ödevinin girişi adım adım çözümleniyor. // Čitanje: uvod (izmišljenog) seminarskog rada, analiziran korak po korak.",
    g: ['de-g-nominal-style', "Introductions use nominal phrases to announce content compactly: Gegenstand der Arbeit ist …, Nach einer Darstellung des Forschungsstands … // Girişler içeriği kısaca duyurmak için ad öbekleri kullanır. // Uvodi koriste nominalne sintagme da sažeto najave sadržaj.",
      [['Nach einer kurzen Darstellung des Forschungsstands wird die Methode erläutert.', "After a brief account of the state of research, the method is explained. // Araştırma durumunun kısa bir sunumundan sonra yöntem açıklanır. // Nakon kratkog prikaza stanja istraživanja objašnjava se metoda."]]],
    v: [n('Forschungsstand', 'm', '(kein Plural)', "state of research // araştırmanın mevcut durumu // stanje istraživanja"), vb('erläutern', 'erläutert|erläuterte|hat erläutert', "to explain, elucidate // açıklamak // objasniti|pojasniti"), n('Ausblick', 'm', 'die Ausblicke', "outlook (final section) // ileriye bakış // pogled unaprijed|perspektiva")],
    r: 'fragestellung forschungsluecke untersuchungsgegenstand',
    rd: rd('Einleitung: Lesen junge Erwachsene noch Zeitung? (fiktives Beispiel)', 'academic', `
Die folgende Einleitung stammt aus einer fiktiven Hausarbeit im Fach Medienwissenschaft. Sie dient als Beispiel.

„Wer morgens in der Straßenbahn die Fahrgäste beobachtet, sieht kaum noch gedruckte Zeitungen. Nachrichten werden auf dem Smartphone gelesen, oft nur als Überschrift in einem sozialen Netzwerk. Diese Beobachtung ist alltäglich, wirft aber eine wissenschaftlich relevante Frage auf: Wie informieren sich junge Erwachsene heute über das politische Geschehen?

Zur Mediennutzung junger Menschen liegen zahlreiche Untersuchungen vor. Weitgehend unbeachtet blieb bislang jedoch, wie Studierende die Glaubwürdigkeit von Nachrichten in sozialen Netzwerken einschätzen. Genau an dieser Forschungslücke setzt die vorliegende Arbeit an.

Gegenstand der Arbeit ist daher die Frage, nach welchen Kriterien Studierende einer mittelgroßen Universität die Vertrauenswürdigkeit von Nachrichtenbeiträgen beurteilen. Die Untersuchung beschränkt sich auf Beiträge zu politischen Themen; Unterhaltungs- und Sportnachrichten werden bewusst ausgeklammert.

Die Arbeit gliedert sich wie folgt: Nach einer Darstellung des Forschungsstands in Kapitel 2 werden in Kapitel 3 Methode und Stichprobe erläutert. Kapitel 4 präsentiert die Ergebnisse einer Befragung, die anschließend in Kapitel 5 diskutiert werden. Ein Fazit mit Ausblick auf weiterführende Fragen schließt die Arbeit ab.“`,
      [['eine Frage aufwerfen', "to raise a question // bir soru doğurmak // pokrenuti pitanje"], ['weitgehend unbeachtet', "largely overlooked // büyük ölçüde göz ardı edilmiş // uglavnom zanemaren"], ['ansetzen an', "to start from, address // -den yola çıkmak // nadovezati se na"], ['ausklammern', "to leave aside, exclude // kapsam dışı bırakmak // izostaviti"], ['die Vertrauenswürdigkeit', "trustworthiness // güvenilirlik // vjerodostojnost"]],
      [
        q('main_idea', 'Welche Funktion hat der erste Absatz?', ['Er weckt Interesse durch eine Alltagsbeobachtung und führt zur Frage hin.', 'Er fasst die Ergebnisse zusammen.', 'Er beschreibt die Methode.'], 0),
        q('specific_information', 'Welche Forschungslücke nennt die Verfasserin?', ['wie Studierende die Glaubwürdigkeit von Nachrichten in sozialen Netzwerken einschätzen', 'wie viele Zeitungen gedruckt werden', 'warum Straßenbahnen voll sind'], 0),
        q('mc_comprehension', 'Wie wird das Thema eingegrenzt?', ['auf politische Beiträge; Unterhaltung und Sport werden ausgeklammert', 'auf Sportnachrichten', 'auf gedruckte Zeitungen'], 0),
        TF('Die Ergebnisse werden in Kapitel 3 diskutiert.', false),
        q('contextual_vocabulary', '„Genau an dieser Forschungslücke setzt die vorliegende Arbeit an.“ bedeutet:', ['Die Arbeit beschäftigt sich gezielt mit dieser offenen Frage.', 'Die Arbeit kritisiert diese Lücke.', 'Die Arbeit ignoriert diese Lücke.'], 0),
      ]),
    x: [
      M('match_headings', [['Absatz 1', 'Hinführung zum Thema'], ['Absatz 2', 'Forschungsstand und Lücke'], ['Absatz 3', 'Fragestellung und Eingrenzung'], ['Absatz 4', 'Aufbau der Arbeit']]),
      I('sentence_transformation', 'Nominalstil: Nachdem der Forschungsstand dargestellt worden ist, wird die Methode erläutert.', ['Nach der Darstellung des Forschungsstands wird die Methode erläutert.', 'Nach Darstellung des Forschungsstands wird die Methode erläutert.', 'Nach einer Darstellung des Forschungsstands wird die Methode erläutert.']),
    ],
  },
  3: {
    i: "From clause to noun phrase: Weil die Daten fehlten → Aufgrund fehlender Daten. // Yan cümleden ad öbeğine: Weil die Daten fehlten → Aufgrund fehlender Daten. // Od rečenice do imeničke sintagme: Weil die Daten fehlten → Aufgrund fehlender Daten.",
    g: ['de-g-nominal-style', "Turn the verb into a noun, the conjunction into a preposition (weil → aufgrund, wenn → bei, um … zu → zur) and the object into a genitive. // Fiili isme, bağlacı edata, nesneyi genitife çevirin. // Glagol u imenicu, veznik u prijedlog, objekat u genitiv.",
      [['Bei der Auswertung der Fragebögen fielen Widersprüche auf.', "When the questionnaires were evaluated, contradictions became apparent. // Anketler değerlendirilirken çelişkiler göze çarptı. // Pri analizi upitnika uočene su kontradikcije."]]],
    v: [n('Erhebung', 'f', 'die Erhebungen', "survey, data collection // veri toplama, anket // istraživanje|prikupljanje podataka", { id: 'erhebung-daten' }), n('Auswertung', 'f', 'die Auswertungen', "evaluation, analysis (of data) // değerlendirme, analiz // analiza|obrada (podataka)"), w('aufschlussreich', 'adjective', "revealing, informative // aydınlatıcı // poučan|informativan")],
    r: 'aufgrund',
    s: [s('Aufgrund fehlender Vergleichsdaten lassen sich die Ergebnisse nur eingeschränkt verallgemeinern.', "Owing to a lack of comparative data, the results can only be generalised to a limited extent. // Karşılaştırma verisi bulunmadığından sonuçlar ancak sınırlı ölçüde genellenebilir. // Zbog nedostatka podataka za poređenje rezultati se mogu samo ograničeno generalizovati.", 'Aufgrund')],
    x: [
      I('sentence_transformation', 'Nominalisieren Sie: Weil die Teilnehmenden kaum Zeit hatten, wurde der Fragebogen gekürzt.', ['Aufgrund des Zeitmangels der Teilnehmenden wurde der Fragebogen gekürzt.', 'Wegen des Zeitmangels der Teilnehmenden wurde der Fragebogen gekürzt.', 'Aufgrund des geringen Zeitbudgets der Teilnehmenden wurde der Fragebogen gekürzt.']),
      I('sentence_transformation', 'Nominalisieren Sie: Um die Daten zu schützen, wurden alle Namen anonymisiert.', ['Zum Schutz der Daten wurden alle Namen anonymisiert.']),
      Z('multiple_blanks', '___ Erhebung der Daten wurde ein Online-Fragebogen eingesetzt. ___ Auswertung zeigte sich ein klares Muster.', [['Zur', ['Zur', 'Zum', 'Um']], ['Bei der', ['Bei der', 'Bei dem', 'Wenn die']]]),
      C('case_selection', 'Trotz ___ Rücklaufquote sind die Ergebnisse aufschlussreich.', ['der niedrigen', 'die niedrige', 'den niedrigen'], 0),
      M('word_matching', [['vergleichen', 'der Vergleich'], ['erheben', 'die Erhebung'], ['fehlen', 'das Fehlen'], ['befragen', 'die Befragung'], ['beitragen', 'der Beitrag']]),
    ],
  },
  4: {
    i: "Writing: from a topic to a precise research question. // Yazma: bir konudan kesin bir araştırma sorusuna. // Pisanje: od teme do preciznog istraživačkog pitanja.",
    v: [w('operationalisierbar', 'adjective', "operationalisable, measurable // ölçülebilir hâle getirilebilir // operacionalizabilan|mjerljiv", { reg: 'technical' }), w('beantwortbar', 'adjective', "answerable // yanıtlanabilir // odgovorljiv")],
    r: 'fragestellung eingrenzung erkenntnisinteresse',
    x: [
      C('scenario_decision', 'Welche Forschungsfrage ist für eine Hausarbeit von 15 Seiten am besten geeignet?', ['Wie begründen drei überregionale Tageszeitungen 2023 ihre Haltung zum Tempolimit in Leitartikeln?', 'Was ist Journalismus?', 'Wie hat sich die Presse seit Gutenberg entwickelt?'], 0),
      K('word_categorization', [['zu breit', ['Die Geschichte der Migration', 'Klimawandel und Gesellschaft']], ['angemessen eingegrenzt', ['Wie stellen zwei Schulbücher der 9. Klasse die Gastarbeitermigration dar?', 'Welche Argumente nennen Studierende einer Universität für das Deutschlandticket?']]]),
      W('open_question', "Choose a topic from your field (or: 'Social media and politics'). Write (1) the broad topic, (2) a narrowed topic, (3) a precise research question, (4) one sentence on the research gap. 60–90 words. // Alanınızdan bir konu seçin. (1) Geniş konuyu, (2) daraltılmış konuyu, (3) kesin bir araştırma sorusunu, (4) araştırma boşluğu hakkında bir cümle yazın. 60–90 sözcük. // Izaberite temu iz svoje oblasti. Napišite (1) široku temu, (2) suženu temu, (3) precizno istraživačko pitanje, (4) jednu rečenicu o istraživačkoj praznini. 60–90 riječi.", 60, 90, ['task', 'clarity', 'vocabulary'],
        'Thema: Soziale Medien und Politik.\nEingrenzung: Politische Kommunikation von Kommunalpolitikerinnen und -politikern auf Instagram.\nForschungsfrage: Welche Themen und Darstellungsformen nutzen Bürgermeisterinnen und Bürgermeister dreier mittelgroßer Städte in ihren Instagram-Beiträgen während eines Wahlkampfs?\nForschungslücke: Während die Social-Media-Kommunikation von Bundespolitikern gut untersucht ist, wurde die kommunale Ebene bislang kaum betrachtet.',
        ["topic narrowed in time, place or group // konu zaman, yer ya da grupla daraltıldı // tema sužena vremenom, mjestom ili grupom", "question is answerable with your means // soru imkânlarınızla yanıtlanabilir // pitanje je odgovorljivo vašim sredstvima", "research gap stated // araştırma boşluğu belirtildi // istraživačka praznina navedena"]),
    ],
  },
  5: {
    i: "Avoiding noun chains: when nominal style becomes unreadable. // Ad zincirlerinden kaçınmak: ad üslubu okunamaz hâle geldiğinde. // Izbjegavanje imeničkih lanaca: kad nominalni stil postane nečitljiv.",
    g: ['de-g-nominal-style', "More than two genitives in a row or several -ung nouns in one clause overload a sentence. Turn one noun back into a verb or split the sentence. // Art arda ikiden fazla genitif cümleyi aşırı yükler; bir ismi yeniden fiile çevirin. // Više od dva genitiva zaredom pretrpava rečenicu; jednu imenicu vratite u glagol.",
      [['Untersucht wird, wie sich die Umstellung auf die Zufriedenheit der Beschäftigten auswirkt.', "The study examines how the changeover affects employee satisfaction. // Geçişin çalışan memnuniyetini nasıl etkilediği incelenmektedir. // Ispituje se kako prelazak utiče na zadovoljstvo zaposlenih."]]],
    v: [n('Verständlichkeit', 'f', '(kein Plural)', "comprehensibility // anlaşılırlık // razumljivost"), n('Substantivierung', 'f', 'die Substantivierungen', "nominalisation // isimleştirme // poimeničenje")],
    s: [s('Zu viele Substantivierungen gehen auf Kosten der Verständlichkeit.', "Too many nominalisations come at the expense of comprehensibility. // Çok fazla isimleştirme anlaşılırlığın aleyhine olur. // Previše poimeničenja ide na štetu razumljivosti.", 'Substantivierungen')],
    x: [
      I('sentence_transformation', 'Vereinfachen Sie (ein Nomen wieder als Verb): Die Untersuchung der Auswirkungen der Einführung der Maßnahme ist Ziel der Arbeit.', ['Ziel der Arbeit ist es zu untersuchen, wie sich die Einführung der Maßnahme auswirkt.', 'Die Arbeit untersucht, wie sich die Einführung der Maßnahme auswirkt.', 'Die Arbeit untersucht, wie sich die eingeführte Maßnahme auswirkt.']),
      C('correct_sentence_selection', 'Welche Version ist am besten lesbar?', ['Nachdem die Daten bereinigt waren, wurden sie statistisch ausgewertet.', 'Nach Durchführung der Bereinigung der Daten erfolgte die Vornahme der Auswertung.', 'Die Daten wurden nach der Durchführung einer Bereinigung einer Auswertung unterzogen.'], 0),
      W('text_correction', "Rewrite this overloaded sentence in a clearer academic style (one or two sentences). // Bu aşırı yüklü cümleyi daha açık bir akademik üslupla yeniden yazın (bir ya da iki cümle). // Prepišite ovu pretrpanu rečenicu jasnijim akademskim stilom (jedna ili dvije rečenice).", 15, 45, ['clarity', 'grammar', 'structure'],
        'Die Arbeit untersucht, ob sich die Zufriedenheit der Mitarbeitenden verändert, nachdem die Gleitzeit eingeführt worden ist. Dazu werden die Ergebnisse zweier Befragungen verglichen.',
        ["max. two genitives in a row // art arda en fazla iki genitif // najviše dva genitiva zaredom", "at least one verbal clause // en az bir fiil cümlesi // barem jedna glagolska rečenica"],
        { source: 'Gegenstand der Arbeit ist die Untersuchung der Veränderung der Zufriedenheit der Mitarbeitenden nach Einführung der Gleitzeit durch den Vergleich der Ergebnisse zweier Befragungen.' }),
      C('short_reading', 'Welcher Satz enthält eine Nominalkette mit drei Genitiven?', ['Die Analyse der Ursachen des Scheiterns der Reform steht im Mittelpunkt.', 'Die Analyse der Ursachen steht im Mittelpunkt.', 'Warum die Reform scheiterte, steht im Mittelpunkt.'], 0),
    ],
  },
  6: {
    i: "Listening: a student discusses her exposé in a professor's office hours. // Dinleme: bir öğrenci ön projesini hocasının görüşme saatinde konuşuyor. // Slušanje: studentica razgovara o eksposéu u konsultacijama s profesorom.",
    v: [n('Sprechstunde', 'f', 'die Sprechstunden', "office hours // görüşme saati // konsultacije|termin za konsultacije"), n('Betreuer', 'm', 'die Betreuer', "supervisor (of a thesis) // danışman (tez) // mentor", { id: 'betreuer-arbeit' }), w('zielführend', 'adjective', "expedient, useful for the goal // amaca uygun // svrsishodan")],
    r: 'expose fragestellung eingrenzung',
    d: dl("In der Sprechstunde // Görüşme saatinde // Na konsultacijama", "Lea (student) shows Prof. Brandt her exposé for a bachelor thesis on short-time work (fictional persons). // Lea (öğrenci) Prof. Brandt'a kısa çalışma ödeneği üzerine lisans tezinin ön projesini gösteriyor (kurgusal kişiler). // Lea (studentica) pokazuje prof. Brandtu eksposé za završni rad o skraćenom radnom vremenu (izmišljene osobe).", [
      ['Prof. Brandt', 'Frau Kaya, ich habe Ihr Exposé gelesen. Das Thema ist spannend, aber in dieser Form zu umfassend.', "Ms Kaya, I've read your exposé. The topic is exciting, but too broad in this form. // Kaya Hanım, ön projenizi okudum. Konu ilginç ama bu hâliyle fazla geniş. // Gospođo Kaya, pročitao sam vaš eksposé. Tema je zanimljiva, ali je u ovom obliku preširoka."],
      ['Lea', 'Das habe ich befürchtet. Sie meinen, ich sollte mich auf eine Branche beschränken?', "I was afraid of that. You mean I should limit myself to one industry? // Bundan korkuyordum. Tek bir sektörle mi sınırlamalıyım demek istiyorsunuz? // Toga sam se i bojala. Mislite da bih se trebala ograničiti na jednu branšu?"],
      ['Prof. Brandt', 'Zum Beispiel. Oder auf einen Zeitraum. Eine Bachelorarbeit kann nicht die gesamte Arbeitsmarktpolitik abdecken. Fragen Sie sich: Was genau wollen Sie herausfinden, das man noch nicht weiß?', "For example. Or to one period. A bachelor thesis cannot cover the entire labour-market policy. Ask yourself: what exactly do you want to find out that isn't known yet? // Örneğin. Ya da bir döneme. Bir lisans tezi tüm istihdam politikasını kapsayamaz. Kendinize sorun: Henüz bilinmeyen tam olarak neyi öğrenmek istiyorsunuz? // Na primjer. Ili na jedan period. Završni rad ne može obuhvatiti cijelu politiku tržišta rada. Zapitajte se: šta tačno želite saznati, a što se još ne zna?"],
      ['Lea', 'Mich interessiert, wie kleine Betriebe die Entscheidung erlebt haben. Ich könnte Interviews mit Inhabern aus der Gastronomie führen.', "I'm interested in how small businesses experienced the decision. I could interview owners in the restaurant sector. // Küçük işletmelerin bu kararı nasıl yaşadığı ilgimi çekiyor. Gastronomi sektöründen işletme sahipleriyle görüşme yapabilirim. // Zanima me kako su mali pogoni doživjeli tu odluku. Mogla bih intervjuisati vlasnike iz ugostiteljstva."],
      ['Prof. Brandt', 'Das halte ich für zielführend. Qualitative Interviews passen gut zu dieser Fragestellung. Acht bis zehn Gespräche reichen für eine Bachelorarbeit völlig aus.', "I think that's a good way forward. Qualitative interviews suit this question well. Eight to ten conversations are perfectly sufficient for a bachelor thesis. // Bunu amaca uygun buluyorum. Nitel görüşmeler bu soruya iyi uyar. Bir lisans tezi için sekiz-on görüşme yeterli. // To smatram svrsishodnim. Kvalitativni intervjui dobro odgovaraju tom pitanju. Osam do deset razgovora sasvim je dovoljno za završni rad."],
      ['Lea', 'Gut. Dann überarbeite ich das Exposé und schicke es Ihnen bis Ende des Monats.', "Good. Then I'll revise the exposé and send it to you by the end of the month. // Tamam. O zaman ön projeyi gözden geçirip ay sonuna kadar size gönderirim. // Dobro. Onda ću preraditi eksposé i poslati vam ga do kraja mjeseca."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was kritisiert der Professor?', ['Das Thema ist zu umfassend.', 'Das Exposé ist zu kurz.', 'Das Thema ist langweilig.'], 0),
      C('dialogue_comprehension', 'Welche Methode schlägt Lea vor?', ['Interviews mit Inhabern aus der Gastronomie', 'eine Umfrage unter Studierenden', 'eine Analyse von Gesetzestexten'], 0),
      C('speaker_intention', 'Warum fragt der Professor: „Was genau wollen Sie herausfinden, das man noch nicht weiß?“', ['Er will Lea helfen, eine Forschungslücke zu formulieren.', 'Er will Lea prüfen.', 'Er hat das Exposé nicht verstanden.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Eine Bachelorarbeit kann nicht die gesamte Arbeitsmarktpolitik abdecken.'], { audio: 'Eine Bachelorarbeit kann nicht die gesamte Arbeitsmarktpolitik abdecken.' }),
    ],
  },
  7: {
    i: "Academic phrases: Im Folgenden wird … dargestellt, Abschließend lässt sich festhalten … // Akademik kalıplar: Im Folgenden wird … dargestellt, Abschließend lässt sich festhalten … // Akademske fraze: Im Folgenden wird … dargestellt, Abschließend lässt sich festhalten …",
    v: [
      w('im Folgenden', 'phrase', "in the following // aşağıda, bundan sonra // u nastavku"),
      w('vorliegend', 'adjective', "present (this) // mevcut, elinizdeki // ovaj|predmetni", { reg: 'formal', ex: ['Die vorliegende Arbeit untersucht …', "The present paper examines … // Bu çalışma … inceliyor. // Ovaj rad istražuje …"] }),
      w('festhalten', 'verb', "to state, record (a result) // tespit etmek, belirtmek // utvrditi|konstatovati", { id: 'festhalten-ergebnis', f: { '3sg': 'hält fest', perfect: 'hat festgehalten' } }),
      w('eingangs', 'adverb', "at the beginning, initially // başta // na početku", { reg: 'formal' }),
      w('abschließend', 'adverb', "in conclusion // son olarak // zaključno"),
      vb('darlegen', 'legt dar|legte dar|hat dargelegt', "to set out, explain // ortaya koymak // izložiti"),
      vb('beleuchten', 'beleuchtet|beleuchtete|hat beleuchtet', "to shed light on, examine // ışık tutmak // osvijetliti|razmotriti"),
      w('in den Blick nehmen', 'phrase', "to focus on // ele almak // uzeti u obzir|fokusirati se na"),
    ],
    s: [
      s('Abschließend lässt sich festhalten, dass die Hypothese nur teilweise bestätigt wurde.', "In conclusion, it can be stated that the hypothesis was only partly confirmed. // Son olarak hipotezin yalnızca kısmen doğrulandığı belirtilebilir. // Zaključno se može konstatovati da je hipoteza samo djelimično potvrđena.", 'festhalten'),
      s('Wie eingangs erwähnt, beschränkt sich die Untersuchung auf Großstädte.', "As mentioned at the beginning, the study is limited to large cities. // Başta belirtildiği gibi inceleme büyük şehirlerle sınırlıdır. // Kao što je na početku spomenuto, istraživanje je ograničeno na velike gradove.", 'eingangs'),
    ],
    x: [
      K('word_categorization', [['Einleitung', ['Die vorliegende Arbeit geht der Frage nach, …', 'Im Folgenden wird zunächst … dargestellt.']], ['Hauptteil', ['Wie Tabelle 2 zeigt, …', 'Im Gegensatz dazu …']], ['Schluss', ['Abschließend lässt sich festhalten, …', 'Offen bleibt die Frage, …']]]),
      Z('multiple_blanks', '___ wird der Forschungsstand dargelegt. Kapitel 3 ___ die Rolle der Eltern. ___ lässt sich festhalten, dass weitere Forschung nötig ist.', [['Im Folgenden', ['Im Folgenden', 'Abschließend', 'Eingangs']], ['beleuchtet', ['beleuchtet', 'erleuchtet', 'leuchtet']], ['Abschließend', ['Im Folgenden', 'Abschließend', 'Vorliegend']]]),
      C('appropriate_response', 'Sie wollen in einer Hausarbeit den Aufbau ankündigen. Was schreiben Sie?', ['Im Folgenden wird zunächst der Forschungsstand dargestellt.', 'So, jetzt erzähl ich erst mal was zur Forschung.', 'Ich denke, Forschung ist wichtig.'], 0),
      I('vocabulary_recall', "Write the German adverb: in conclusion // Almanca zarfı yazın: son olarak // Napišite njemački prilog: zaključno", ['abschließend', 'Abschließend']),
    ],
  },
  8: {
    i: "Culture: academic integrity – good scientific practice at German-speaking universities. // Kültür: bilimsel dürüstlük – Almanca konuşulan üniversitelerde iyi bilimsel uygulama. // Kultura: akademsko poštenje – dobra naučna praksa na univerzitetima njemačkog govornog područja.",
    c: "At German universities students usually sign a declaration of independent work (Eigenständigkeitserklärung) with every term paper and thesis. Many universities have ombudspersons for questions of good scientific practice. // Alman üniversitelerinde öğrenciler genellikle her ödev ve tezle birlikte bir bağımsız çalışma beyanı imzalar. Birçok üniversitede iyi bilimsel uygulama konusunda ombudsmanlar vardır. // Na njemačkim univerzitetima studenti uz svaki seminarski i završni rad obično potpisuju izjavu o samostalnom radu. Mnogi univerziteti imaju ombudsmane za pitanja dobre naučne prakse.",
    v: [n('Redlichkeit', 'f', '(kein Plural)', "honesty, integrity // dürüstlük // poštenje|čestitost", { reg: 'formal' }), n('Eigenständigkeitserklärung', 'f', 'die Eigenständigkeitserklärungen', "declaration of independent work // bağımsız çalışma beyanı // izjava o samostalnom radu"), n('Ombudsperson', 'f', 'die Ombudspersonen', "ombudsperson // ombudsman // ombudsman|pravobranitelj")],
    r: 'quelle',
    rd: rd('Gute wissenschaftliche Praxis', 'culture', `
Wissenschaft lebt vom Vertrauen. Wer einen Fachartikel liest, muss sich darauf verlassen können, dass die Daten tatsächlich erhoben und nicht erfunden wurden und dass fremde Gedanken als solche gekennzeichnet sind. Deshalb haben Hochschulen und Forschungsorganisationen Regeln für die sogenannte gute wissenschaftliche Praxis aufgestellt. In Deutschland hat etwa die Deutsche Forschungsgemeinschaft (DFG) Leitlinien dazu veröffentlicht, die Hochschulen in ihre eigenen Satzungen übernehmen.

Zu den Grundsätzen gehört, alle Quellen offenzulegen, Ergebnisse nachvollziehbar zu dokumentieren und Forschungsdaten aufzubewahren. Als Fehlverhalten gelten insbesondere das Erfinden oder Verfälschen von Daten sowie Plagiate, also die Übernahme fremder Texte oder Ideen ohne Kennzeichnung.

Für Studierende wird das Thema spätestens bei der ersten Hausarbeit konkret: Am Ende steht meist eine Eigenständigkeitserklärung. Man versichert darin, die Arbeit selbstständig verfasst und keine anderen als die angegebenen Hilfsmittel benutzt zu haben. Viele Hochschulen verlangen inzwischen außerdem, dass der Einsatz von KI-Werkzeugen offengelegt wird – die Regeln dazu unterscheiden sich allerdings je nach Hochschule und Fach.

Wer unsicher ist, kann sich an die Betreuerin oder an eine Ombudsperson wenden. Diese berät vertraulich bei Fragen und Konflikten rund um wissenschaftliche Redlichkeit.`,
      [['die Satzung', "statutes, by-laws // tüzük // statut"], ['offenlegen', "to disclose // açıklamak // otkriti|navesti"], ['nachvollziehbar', "comprehensible, traceable // izlenebilir // provjerljiv|razumljiv"], ['verfälschen', "to falsify // tahrif etmek // krivotvoriti"], ['versichern', "to affirm, assure // teyit etmek // izjaviti|potvrditi"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Regeln und Grundsätze wissenschaftlicher Redlichkeit', 'um die Finanzierung von Hochschulen', 'um die Geschichte der DFG'], 0),
        q('specific_information', 'Was versichert man in der Eigenständigkeitserklärung?', ['die Arbeit selbstständig und nur mit angegebenen Hilfsmitteln verfasst zu haben', 'alle Daten gelöscht zu haben', 'die Arbeit veröffentlichen zu wollen'], 0),
        TF('Laut Text gelten an allen Hochschulen dieselben Regeln für KI-Werkzeuge.', false),
        q('mc_comprehension', 'Was macht eine Ombudsperson?', ['Sie berät vertraulich bei Fragen zur wissenschaftlichen Redlichkeit.', 'Sie bewertet Hausarbeiten.', 'Sie verteilt Forschungsgelder.'], 0),
      ]),
    x: [
      K('word_categorization', [['gute Praxis', ['Quellen offenlegen', 'Daten aufbewahren', 'Ergebnisse dokumentieren']], ['Fehlverhalten', ['Daten erfinden', 'Ergebnisse verfälschen', 'fremde Texte ohne Kennzeichnung übernehmen']]]),
      P('answer_spoken_question', { q: 'Welche Regeln für wissenschaftliches Arbeiten kennen Sie aus Ihrem Land oder Studium? Wie wird mit KI-Werkzeugen umgegangen?', model: 'An meiner Universität musste man ebenfalls eine Erklärung unterschreiben, dass man die Arbeit selbst geschrieben hat. Plagiate wurden mit einer Software geprüft. Zum Umgang mit KI gab es damals noch keine klaren Regeln; heute muss man, soweit ich weiß, angeben, wofür man solche Werkzeuge benutzt hat.' }),
    ],
  },
  9: {
    i: "Writing: an introduction for a term paper – hook, research gap, question, structure. // Yazma: bir dönem ödevi için giriş – dikkat çekme, boşluk, soru, yapı. // Pisanje: uvod za seminarski rad – uvodni detalj, praznina, pitanje, struktura.",
    g: ['de-g-nominal-style', "Use nominal phrases for the outline (Nach einer Darstellung …, Zur Beantwortung der Frage …) but keep the research question as a clear clause. // Ana hat için ad öbekleri kullanın, araştırma sorusunu ise açık bir cümle olarak bırakın. // Za pregled koristite nominalne sintagme, a istraživačko pitanje ostavite kao jasnu rečenicu.",
      [['Zur Beantwortung dieser Frage werden zehn Leitfadeninterviews ausgewertet.', "To answer this question, ten guided interviews are analysed. // Bu soruyu yanıtlamak için on yarı yapılandırılmış görüşme değerlendirilmektedir. // Da bi se odgovorilo na ovo pitanje, analizira se deset vođenih intervjua."]]],
    v: [n('Leitfadeninterview', 'n', 'die Leitfadeninterviews', "semi-structured (guided) interview // yarı yapılandırılmış görüşme // polustrukturirani intervju")],
    r: 'forschungsstand fragestellung forschungsluecke im-folgenden vorliegend ausblick',
    x: [
      O('sentence_ordering', 'Bringen Sie die Bausteine einer Einleitung in eine sinnvolle Reihenfolge.', 'Alltagsbeobachtung als Einstieg || Forschungsstand und Forschungslücke || Fragestellung und Eingrenzung || Methode || Aufbau der Arbeit', { unit: 'sentence' }),
      W('essay', "Write the introduction (180–230 words) for a term paper on a topic of your choice, or on: 'How do international students choose their place of study?' Include: an opening, the state of research and gap, a narrowed research question, method, and the structure of the paper. Use at least three nominal phrases (Nach …, Zur …, Aufgrund …) and the phrases from this chapter. You may invent the study but label it as an example. // İstediğiniz bir konuda ya da 'Uluslararası öğrenciler okuyacakları yeri nasıl seçiyor?' konusunda bir dönem ödevinin girişini yazın (180–230 sözcük). Giriş cümlesi, araştırma durumu ve boşluk, daraltılmış soru, yöntem ve yapı olsun. // Napišite uvod (180–230 riječi) za seminarski rad o temi po izboru ili o temi 'Kako strani studenti biraju mjesto studija?'. Uključite uvodni dio, stanje istraživanja i prazninu, suženo pitanje, metodu i strukturu rada.", 180, 230, ['structure', 'coherence', 'vocabulary', 'grammar', 'task'],
        'Wer an einer deutschen Hochschule ein Seminar besucht, sitzt oft neben Kommilitoninnen und Kommilitonen aus vielen Ländern. Doch warum haben sie sich gerade für diesen Studienort entschieden?\n\nZur Mobilität internationaler Studierender liegen zahlreiche Untersuchungen vor, die vor allem Studiengebühren und Arbeitsmarktchancen als Gründe nennen. Weitgehend unbeachtet blieb bislang jedoch die Rolle persönlicher Netzwerke, etwa von Verwandten oder Freunden, die bereits in Deutschland leben.\n\nDie vorliegende Arbeit geht daher der Frage nach, welchen Einfluss soziale Netzwerke auf die Wahl des Studienorts haben. Die Untersuchung beschränkt sich auf Studierende aus Südosteuropa an einer mittelgroßen Universität (fiktives Beispiel). Zur Beantwortung der Frage werden zehn Leitfadeninterviews ausgewertet.\n\nDie Arbeit gliedert sich wie folgt: Nach einer Darstellung des Forschungsstands in Kapitel 2 werden in Kapitel 3 Methode und Stichprobe erläutert. Kapitel 4 präsentiert die Ergebnisse, die in Kapitel 5 diskutiert werden. Ein Fazit mit Ausblick schließt die Arbeit ab.',
        ["opening that leads to the topic // konuya götüren giriş // uvod koji vodi do teme", "research gap with 'bislang jedoch' // 'bislang jedoch' ile araştırma boşluğu // praznina s 'bislang jedoch'", "one precise question // tek ve kesin bir soru // jedno precizno pitanje", "structure announced chapter by chapter // bölüm bölüm yapı // struktura po poglavljima"]),
      C('missing_paragraph', 'Welcher Satz fehlt zwischen „Zur Mobilität … liegen zahlreiche Untersuchungen vor.“ und „Die vorliegende Arbeit geht daher der Frage nach, …“?', ['Weitgehend unbeachtet blieb bislang jedoch die Rolle persönlicher Netzwerke.', 'Abschließend lässt sich festhalten, dass Netzwerke wichtig sind.', 'Kapitel 4 präsentiert die Ergebnisse.'], 0),
    ],
  },
  10: {
    i: "Review: structure of academic papers and nominal style. // Tekrar: akademik çalışmaların yapısı ve ad üslubu. // Ponavljanje: struktura akademskih radova i nominalni stil.",
    g: ['de-g-nominalization', "Nominal style builds on nominalisation: -ung, -heit/-keit, -ion and nominalised infinitives (das Lesen). C1 adds the conversion of whole clauses into prepositional phrases. // Ad üslubu isimleştirmeye dayanır; C1'de bütün yan cümleler edat öbeklerine dönüştürülür. // Nominalni stil se zasniva na poimeničenju; na C1 cijele rečenice postaju prijedložne sintagme.",
      [['Vor Beginn der Befragung wurden alle Teilnehmenden informiert.', "Before the survey began, all participants were informed. // Anket başlamadan önce tüm katılımcılar bilgilendirildi. // Prije početka ankete svi učesnici su informisani."]]],
    r: 'expose abstract fragestellung forschungsluecke eingrenzung fazit erhebung-daten auswertung aufschlussreich vorliegend darlegen beleuchten redlichkeit',
    x: [
      I('sentence_transformation', 'Nominalisieren Sie: Bevor die Befragung begann, wurde der Fragebogen getestet.', ['Vor Beginn der Befragung wurde der Fragebogen getestet.', 'Vor dem Beginn der Befragung wurde der Fragebogen getestet.']),
      I('sentence_transformation', 'Verbalisieren Sie: Durch die Verkürzung des Fragebogens stieg die Rücklaufquote.', ['Indem der Fragebogen verkürzt wurde, stieg die Rücklaufquote.', 'Weil der Fragebogen verkürzt wurde, stieg die Rücklaufquote.', 'Dadurch, dass der Fragebogen verkürzt wurde, stieg die Rücklaufquote.']),
      Z('fill_blank', 'Die vorliegende Arbeit ___ der Frage nach, wie Studierende Nachrichten bewerten.', [['geht', ['geht', 'kommt', 'steht']]]),
      C('multiple_choice_translation', 'die Forschungslücke', ["research gap // araştırma boşluğu // istraživačka praznina", "research break // araştırma arası // istraživačka pauza", "research error // araştırma hatası // istraživačka greška"], 0),
      I('translate_sentence', "In conclusion, it can be stated that further research is needed. // Son olarak daha fazla araştırmaya ihtiyaç olduğu belirtilebilir. // Zaključno se može konstatovati da je potrebno daljnje istraživanje.", ['Abschließend lässt sich festhalten, dass weitere Forschung nötig ist.', 'Abschließend lässt sich festhalten, dass weitere Forschung notwendig ist.', 'Abschließend kann festgehalten werden, dass weitere Forschung nötig ist.', 'Abschließend lässt sich festhalten, dass weitere Forschung erforderlich ist.']),
    ],
  },
};
