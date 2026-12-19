const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "University and research: key academic vocabulary. // Üniversite ve araştırma: temel akademik sözcükler. // Univerzitet i istraživanje: ključni akademski vokabular.",
    v: [
      n('Hochschule', 'f', 'die Hochschulen', "university, college (general term) // yükseköğretim kurumu // visokoškolska ustanova"),
      n('Forschung', 'f', 'die Forschungen', "research // araştırma // istraživanje"),
      n('Studie', 'f', 'die Studien', "study (research) // çalışma, araştırma // studija"),
      n('Vorlesung', 'f', 'die Vorlesungen', "lecture // ders (amfi dersi) // predavanje"),
      n('Hausarbeit', 'f', 'die Hausarbeiten', "term paper // dönem ödevi // seminarski rad", { id: 'hausarbeit-paper' }),
      n('Referat', 'n', 'die Referate', "presentation (in a seminar) // sunum (seminerde) // referat|izlaganje"),
      n('Hypothese', 'f', 'die Hypothesen', "hypothesis // hipotez // hipoteza"),
      n('Stichprobe', 'f', 'die Stichproben', "sample (statistics) // örneklem // uzorak"),
      w('repräsentativ', 'adjective', "representative // temsil edici // reprezentativan"),
      n('Lehrstuhl', 'm', 'die Lehrstühle', "(professorial) chair // kürsü // katedra"),
    ],
    r: 'universitaet studium semester umfrage',
    s: [
      s('Für die Studie wurde eine Stichprobe von 2.000 Personen befragt.', "For the study a sample of 2,000 people was surveyed. // Çalışma için 2.000 kişilik bir örneklemle anket yapıldı. // Za studiju je anketiran uzorak od 2.000 osoba.", 'Stichprobe'),
      s('Ich halte nächste Woche ein Referat über Mehrsprachigkeit.', "Next week I'm giving a seminar presentation on multilingualism. // Gelecek hafta çok dillilik üzerine bir sunum yapıyorum. // Sljedeće sedmice držim referat o višejezičnosti.", 'Referat'),
      s('Die Hypothese konnte nicht bestätigt werden.', "The hypothesis could not be confirmed. // Hipotez doğrulanamadı. // Hipoteza nije mogla biti potvrđena.", 'Hypothese'),
    ],
    x: [
      M('definition_matching', [['die Vorlesung', 'Eine Professorin spricht vor vielen Studierenden.'], ['das Referat', 'Eine Studentin präsentiert ein Thema im Seminar.'], ['die Hausarbeit', 'eine schriftliche Arbeit am Ende des Semesters'], ['die Stichprobe', 'eine Auswahl von Personen für eine Untersuchung']]),
      C('vocabulary_in_context', 'Die Umfrage gilt als ___, weil die Befragten die Bevölkerung gut abbilden.', ['repräsentativ', 'hypothetisch', 'unverbindlich'], 0),
      K('word_categorization', [['Lehre', ['Vorlesung', 'Seminar', 'Referat', 'Hausarbeit']], ['Forschung', ['Studie', 'Hypothese', 'Stichprobe', 'Daten']]]),
      C('multiple_choice_translation', 'der Lehrstuhl', ["(professorial) chair // kürsü // katedra", "teacher's desk // öğretmen masası // nastavnički sto", "lecture hall // amfi // amfiteatar"], 0),
    ],
  },
  2: {
    i: "From a lecture on multilingualism: taking structured notes. // Çok dillilik üzerine bir dersten: yapılandırılmış not almak. // Iz predavanja o višejezičnosti: strukturirane bilješke.",
    v: [n('Mehrsprachigkeit', 'f', '(kein Plural)', "multilingualism // çok dillilik // višejezičnost"), n('Erstsprache', 'f', 'die Erstsprachen', "first language // ana dil, birinci dil // prvi jezik"), vb('nachweisen', 'weist nach|wies nach|hat nachgewiesen', "to prove, to demonstrate // kanıtlamak // dokazati")],
    r: 'forschung studie vorlesung',
    d: dl("Aus einer Vorlesung: Mehrsprachigkeit in der Schule // Bir dersten: Okulda çok dillilik // Iz predavanja: višejezičnost u školi", "Prof. Dr. Brenner, a (fictional) linguist, lectures to first-year students. Lena takes notes. // (Kurgusal) dilbilimci Prof. Dr. Brenner birinci sınıf öğrencilerine ders veriyor. Lena not alıyor. // Prof. dr. Brenner, (izmišljena) lingvistkinja, drži predavanje studentima prve godine. Lena hvata bilješke.", [
      ['Prof. Brenner', 'Meine Damen und Herren, heute geht es um die Frage, ob Mehrsprachigkeit Kindern in der Schule schadet oder nützt. Ich gehe in drei Schritten vor: erst die alte Sicht, dann neuere Forschung, und schließlich Folgen für die Praxis.', "Ladies and gentlemen, today we're dealing with the question of whether multilingualism harms or helps children at school. I'll proceed in three steps: first the old view, then more recent research, and finally consequences for practice. // Bayanlar ve baylar, bugün çok dilliliğin okulda çocuklara zarar mı verdiği yoksa yarar mı sağladığı sorusunu ele alıyoruz. Üç adımda ilerleyeceğim: önce eski görüş, sonra daha yeni araştırmalar, son olarak da uygulamaya etkileri. // Dame i gospodo, danas se bavimo pitanjem da li višejezičnost djeci u školi šteti ili koristi. Postupit ću u tri koraka: prvo staro gledište, zatim novija istraživanja i na kraju posljedice za praksu."],
      ['Prof. Brenner', 'Lange Zeit hat man Eltern geraten, mit ihren Kindern nur die Landessprache zu sprechen. Man ging davon aus, dass zwei Sprachen das Kind überfordern.', "For a long time parents were advised to speak only the national language with their children. It was assumed that two languages would overwhelm the child. // Uzun süre ebeveynlere çocuklarıyla yalnızca ülkenin dilini konuşmaları tavsiye edildi. İki dilin çocuğu zorlayacağı varsayılıyordu. // Dugo vremena roditeljima se savjetovalo da s djecom govore samo jezik zemlje. Polazilo se od toga da dva jezika preopterećuju dijete."],
      ['Prof. Brenner', 'Die neuere Forschung zeichnet ein anderes Bild. Viele Studien zeigen, dass eine gut entwickelte Erstsprache das Lernen der Zweitsprache eher unterstützt. Allerdings ist ein allgemeiner Vorteil beim Denken – das heißt, dass Mehrsprachige generell besser denken – umstritten und nicht eindeutig nachgewiesen.', "More recent research paints a different picture. Many studies show that a well-developed first language tends to support learning the second language. However, a general cognitive advantage – meaning that multilingual people generally think better – is controversial and not clearly proven. // Yeni araştırmalar farklı bir tablo çiziyor. Birçok çalışma iyi gelişmiş bir ana dilin ikinci dili öğrenmeyi daha çok desteklediğini gösteriyor. Ancak düşünmede genel bir avantaj – yani çok dillilerin genel olarak daha iyi düşündüğü – tartışmalı ve net biçimde kanıtlanmış değil. // Novija istraživanja daju drugačiju sliku. Mnoge studije pokazuju da dobro razvijen prvi jezik prije podržava učenje drugog jezika. Međutim, opća kognitivna prednost – tj. da višejezični ljudi općenito bolje misle – sporna je i nije jasno dokazana."],
      ['Prof. Brenner', 'Was folgt daraus für die Schule? Erstens: Die Familiensprache sollte nicht abgewertet werden. Zweitens: Kinder brauchen trotzdem gezielte Förderung im Deutschen. Beides schließt sich nicht aus. Nächste Woche schauen wir uns konkrete Schulmodelle an.', "What follows from this for schools? First: the family language should not be devalued. Second: children still need targeted support in German. The two are not mutually exclusive. Next week we'll look at concrete school models. // Bundan okul için ne çıkıyor? Birincisi: Aile dili küçümsenmemeli. İkincisi: Çocukların yine de Almancada hedefli desteğe ihtiyacı var. İkisi birbirini dışlamaz. Gelecek hafta somut okul modellerine bakacağız. // Šta iz toga slijedi za školu? Prvo: jezik porodice ne treba obezvrjeđivati. Drugo: djeci ipak treba ciljana podrška u njemačkom. Jedno ne isključuje drugo. Sljedeće sedmice pogledat ćemo konkretne školske modele."],
    ]),
    x: [
      M('listen_match', [['alte Sicht', 'nur die Landessprache sprechen'], ['neuere Forschung', 'Erstsprache unterstützt die Zweitsprache'], ['umstritten', 'allgemeiner Vorteil beim Denken'], ['Praxis', 'Familiensprache wertschätzen und Deutsch fördern']]),
      C('extended_listening', 'Was ist laut Vorlesung nicht eindeutig nachgewiesen?', ['dass Mehrsprachige generell besser denken', 'dass die Erstsprache beim Lernen der Zweitsprache hilft', 'dass Kinder Deutsch brauchen'], 0),
      C('extended_listening', 'Was bedeutet „Beides schließt sich nicht aus“?', ['Man kann beides gleichzeitig tun.', 'Man muss sich für eins entscheiden.', 'Beides ist verboten.'], 0),
      W('summarization', "Write lecture notes in keywords (40–60 words), structured in three points. // Ders notlarını anahtar sözcüklerle yazın (40–60 sözcük), üç maddede. // Napišite bilješke s predavanja u ključnim riječima (40–60 riječi), u tri tačke.", 40, 60, ['structure', 'clarity'],
        '1. Alte Sicht: Eltern sollten nur Landessprache sprechen; Annahme: zwei Sprachen = Überforderung.\n2. Neuere Forschung: gute Erstsprache unterstützt Zweitsprache; allg. Denkvorteil umstritten, nicht eindeutig nachgewiesen.\n3. Praxis: Familiensprache nicht abwerten + gezielte Deutschförderung – kein Widerspruch.\nNächste Woche: Schulmodelle.', []),
    ],
  },
  3: {
    i: "Konjunktiv I in the third person: Die Forscherin betont, die Ergebnisse seien eindeutig. // Üçüncü şahısta Konjunktiv I. // Konjunktiv I u trećem licu.",
    g: ['de-g-konjunktiv-i-indirect-speech', "Konjunktiv I marks reported speech: stem + -e (er habe, sie könne, es gebe). sein: er sei, sie seien. Past: habe/sei + participle (sie habe gezeigt, er sei gekommen). Future: werde + infinitive. Pronouns and time words shift. // Konjunktiv I aktarılan sözü gösterir: kök + -e (er habe, sie könne, es gebe). sein: er sei, sie seien. Geçmiş: habe/sei + ortaç. Gelecek: werde + mastar. Zamirler ve zaman sözcükleri kayar. // Konjunktiv I označava neupravni govor: osnova + -e (er habe, sie könne, es gebe). sein: er sei, sie seien. Prošlost: habe/sei + particip. Budućnost: werde + infinitiv. Zamjenice i vremenske riječi se pomjeraju.",
      [['Die Autorin betont, die Ergebnisse seien eindeutig.', "The author stresses that the results are clear. // Yazar sonuçların net olduğunu vurguluyor. // Autorica naglašava da su rezultati jasni."], ['Der Forscher erklärt, er habe drei Jahre an der Studie gearbeitet.', "The researcher explains that he worked on the study for three years. // Araştırmacı çalışma üzerinde üç yıl çalıştığını açıklıyor. // Istraživač objašnjava da je tri godine radio na studiji."]]],
    s: [
      s('Laut Professor Brenner sei ein allgemeiner Denkvorteil nicht nachgewiesen.', "According to Professor Brenner, a general cognitive advantage has not been proven. // Profesör Brenner'e göre genel bir düşünme avantajı kanıtlanmış değil. // Prema profesorici Brenner, opća kognitivna prednost nije dokazana.", 'sei'),
      s('Die Studentin fragt, ob die Stichprobe groß genug gewesen sei.', "The student asks whether the sample was big enough. // Öğrenci örneklemin yeterince büyük olup olmadığını soruyor. // Studentica pita je li uzorak bio dovoljno velik.", 'gewesen sei'),
    ],
    x: [
      Z('verb_conjugation', 'Der Autor schreibt, Mehrsprachigkeit ___ kein Nachteil. Es ___ aber Unterschiede zwischen den Kindern. Man ___ das genauer untersuchen.', [['sei', ['sei', 'ist', 'wäre']], ['gebe', ['gebe', 'gibt', 'gäbe']], ['müsse', ['müsse', 'muss', 'musste']]]),
      I('sentence_transformation', 'Indirekte Rede: Die Forscherin sagt: „Wir werden die Studie wiederholen.“ (Singular: Sie sagt, …)', ['Sie sagt, sie werde die Studie wiederholen.', 'Die Forscherin sagt, sie werde die Studie wiederholen.', 'Sie sagt, man werde die Studie wiederholen.']),
      I('sentence_transformation', 'Indirekte Rede: Tom sagt: „Ich bin gestern nicht zur Vorlesung gegangen.“', ['Tom sagt, er sei am Vortag nicht zur Vorlesung gegangen.', 'Tom sagt, er sei gestern nicht zur Vorlesung gegangen.', 'Tom sagt, dass er am Vortag nicht zur Vorlesung gegangen sei.', 'Tom sagt, dass er gestern nicht zur Vorlesung gegangen sei.']),
      C('correct_sentence_selection', 'Welcher Satz ist richtige indirekte Rede?', ['Sie fragt, ob die Daten aktuell seien.', 'Sie fragt, ob seien die Daten aktuell.', 'Sie fragt, die Daten seien aktuell?'], 0),
      M('word_matching', [['„Ich komme morgen.“', 'Er sagt, er komme am nächsten Tag.'], ['„Ich war gestern hier.“', 'Er sagt, er sei am Vortag dort gewesen.'], ['„Ich habe es heute gelesen.“', 'Er sagt, er habe es an diesem Tag gelesen.']]),
    ],
  },
  4: {
    i: "A study summarized: understanding reported findings (fictional study). // Özetlenmiş bir çalışma: aktarılan bulguları anlamak (kurgusal çalışma). // Sažeta studija: razumijevanje prenesenih rezultata (izmišljena studija).",
    v: [n('Befund', 'm', 'die Befunde', "finding // bulgu // nalaz"), n('Befragte', 'm', 'die Befragten', "respondent // ankete katılan kişi // ispitanik", { n: "Adjectival noun: der/die Befragte, ein Befragter. // Sıfattan türeme isim. // Pridjevska imenica." }), w('signifikant', 'adjective', "significant (statistically) // anlamlı (istatistiksel) // značajan (statistički)")],
    r: 'studie stichprobe repraesentativ hypothese',
    rd: rd('Lesen Studierende noch Bücher? – Eine Studie zusammengefasst', 'academic', `
(Fiktive Studie; Zahlen und Namen sind erfunden.)

Eine Forschungsgruppe der Universität Mittelstadt hat untersucht, wie Studierende heute Fachliteratur lesen. Befragt wurden 1.200 Studierende aus vier Fachbereichen; zusätzlich wurden 40 Personen ausführlich interviewt.

Die Leiterin der Studie, Dr. Sanja Petrović, fasst den wichtigsten Befund so zusammen: Die meisten Befragten läsen Texte inzwischen überwiegend am Bildschirm, längere Kapitel aber weiterhin lieber auf Papier. Wer gedruckt lese, gebe häufiger an, sich an Details zu erinnern. Ob das am Medium selbst liege oder an der Art des Lesens, könne die Studie allerdings nicht klären.

Überraschend sei ein anderes Ergebnis gewesen: Fast die Hälfte der Studierenden habe angegeben, Texte für Seminare oft nur zu überfliegen. Als Gründe hätten sie Zeitdruck und Nebenjobs genannt. Petrović betont, man dürfe daraus nicht schließen, dass Studierende weniger motiviert seien als früher. Vielmehr müssten Lehrende genauer überlegen, wie viel Lektüre realistisch sei.

Kritisch merkt sie an, dass die Stichprobe nicht repräsentativ sei, da nur eine Hochschule beteiligt gewesen sei. Eine größere Folgestudie sei geplant.`,
      [['die Fachliteratur', "specialist literature // alan yazını // stručna literatura"], ['ausführlich', "in detail // ayrıntılı // detaljno"], ['angeben', "to state // belirtmek // navesti"], ['überfliegen', "to skim (a text) // göz gezdirmek // preletjeti (tekst)"], ['die Lektüre', "reading (material) // okuma (malzemesi) // lektira|štivo"], ['anmerken', "to remark // belirtmek, not düşmek // primijetiti"]],
      [
        q('main_idea', 'Worum geht es in der Studie?', ['um das Leseverhalten von Studierenden', 'um die Kosten von Büchern', 'um die Motivation von Lehrenden'], 0),
        q('mc_comprehension', 'Welchen Zusammenhang kann die Studie NICHT klären?', ['ob das bessere Erinnern am Papier selbst liegt', 'ob Studierende am Bildschirm lesen', 'wie viele Personen befragt wurden'], 0),
        TF('Laut Petrović sind Studierende heute weniger motiviert als früher.', false),
        q('specific_information', 'Welche Gründe nannten die Studierenden für das Überfliegen?', ['Zeitdruck und Nebenjobs', 'langweilige Texte', 'schlechte Bildschirme'], 0),
        q('mc_comprehension', 'Warum ist die Stichprobe nicht repräsentativ?', ['Nur eine Hochschule war beteiligt.', 'Es wurden zu viele Personen befragt.', 'Die Interviews waren zu kurz.'], 0),
        q('contextual_vocabulary', 'Warum steht im Text „läsen“, „gebe“, „sei“?', ['Es sind Aussagen der Studienleiterin, die wiedergegeben werden.', 'Es sind Wünsche.', 'Es sind Fehler.'], 0),
      ]),
    x: [
      K('word_categorization', [['Konjunktiv I', ['sei', 'gebe', 'habe', 'könne']], ['Konjunktiv II (als Ersatz)', ['läsen', 'hätten', 'müssten']]]),
      I('sentence_transformation', 'Direkte Rede: „Eine größere Folgestudie ist geplant“, sagt Petrović. → Petrović sagt, …', ['Petrović sagt, eine größere Folgestudie sei geplant.', 'Petrović sagt, dass eine größere Folgestudie geplant sei.']),
    ],
  },
  5: {
    i: "When Konjunktiv I looks like the indicative: use Konjunktiv II. // Konjunktiv I haber kipine benzediğinde: Konjunktiv II kullanın. // Kad Konjunktiv I izgleda kao indikativ: koristite Konjunktiv II.",
    g: ['de-g-konjunktiv-i-indirect-speech', "In the plural (and in 1st person) Konjunktiv I often equals the indicative (sie haben, wir kommen). To mark reported speech clearly, use Konjunktiv II: sie hätten, sie kämen – or würde + infinitive for weak verbs: sie würden arbeiten. // Çoğulda (ve 1. şahısta) Konjunktiv I çoğunlukla haber kipiyle aynıdır (sie haben, wir kommen). Aktarımı netleştirmek için Konjunktiv II kullanılır: sie hätten, sie kämen – zayıf fiillerde würde + mastar: sie würden arbeiten. // U množini (i 1. licu) Konjunktiv I često je isti kao indikativ (sie haben, wir kommen). Da bi neupravni govor bio jasan, koristi se Konjunktiv II: sie hätten, sie kämen – ili würde + infinitiv kod slabih glagola: sie würden arbeiten.",
      [['Die Befragten sagen, sie hätten zu wenig Zeit.', "The respondents say they have too little time. // Katılımcılar çok az zamanları olduğunu söylüyor. // Ispitanici kažu da imaju premalo vremena."], ['Viele Studierende erklären, sie würden neben dem Studium arbeiten.', "Many students state that they work alongside their studies. // Birçok öğrenci okurken çalıştıklarını belirtiyor. // Mnogi studenti izjavljuju da rade uz studij."]]],
    v: [n('Ersatzform', 'f', 'die Ersatzformen', "substitute form // yerine kullanılan biçim // zamjenski oblik")],
    s: [
      s('Die Lehrenden meinen, sie hätten das Problem lange unterschätzt.', "The lecturers think they underestimated the problem for a long time. // Öğretim görevlileri sorunu uzun süre hafife aldıklarını düşünüyor. // Predavači misle da su problem dugo potcjenjivali.", 'hätten'),
      s('Die Studierenden betonen, sie kämen gern öfter in die Bibliothek.', "The students emphasize that they would like to come to the library more often. // Öğrenciler kütüphaneye daha sık gelmek istediklerini vurguluyor. // Studenti naglašavaju da bi rado češće dolazili u biblioteku.", 'kämen'),
    ],
    x: [
      C('correct_sentence_selection', 'Welche Form ist eindeutig indirekte Rede?', ['Die Forscher sagen, sie hätten neue Daten.', 'Die Forscher sagen, sie haben neue Daten.', 'Die Forscher sagen, sie hatten neue Daten.'], 0),
      Z('multiple_blanks', 'Die Befragten geben an, sie ___ (lesen) meist am Bildschirm. Sie ___ (haben) wenig Zeit, und viele ___ (arbeiten) nebenbei.', [['läsen/würden lesen', ['läsen', 'lesen', 'lasen']], ['hätten', ['hätten', 'haben', 'hatten']], ['würden arbeiten/arbeiteten', ['würden arbeiten', 'arbeiten', 'arbeite']]]),
      I('sentence_transformation', 'Indirekte Rede: Die Studierenden sagen: „Wir können nicht alles lesen.“', ['Die Studierenden sagen, sie könnten nicht alles lesen.', 'Die Studierenden sagen, dass sie nicht alles lesen könnten.']),
      C('mc_comprehension', 'Warum heißt es „sie hätten“ und nicht „sie haben“?', ['Weil „sie haben“ genauso aussieht wie der Indikativ.', 'Weil es eine Bitte ist.', 'Weil es Vergangenheit ist.'], 0),
    ],
  },
  6: {
    i: "A seminar discussion: referring to sources and responding to others. // Seminer tartışması: kaynaklara atıfta bulunmak ve başkalarına yanıt vermek. // Diskusija na seminaru: pozivanje na izvore i odgovaranje drugima.",
    v: [vb('anknüpfen an', 'knüpft an|knüpfte an|hat angeknüpft', "to follow on from, to build on // -e bağlanmak, -den devam etmek // nadovezati se na", { id: 'anknuepfen-an' }), w('laut', 'preposition', "according to // -e göre // prema|po", { id: 'laut-according' }), n('Einwurf', 'm', 'die Einwürfe', "interjection, comment // araya girme, yorum // upadica|primjedba")],
    r: 'studie referat befund repraesentativ widersprechen',
    d: dl("Diskussion im Seminar // Seminerde tartışma // Diskusija na seminaru", "Seminar on 'Reading in the digital age'. Lena has presented the (fictional) Petrović study; Tom, Selin and the lecturer Dr. Hahn discuss. // 'Dijital çağda okuma' semineri. Lena (kurgusal) Petrović çalışmasını sundu; Tom, Selin ve öğretim görevlisi Dr. Hahn tartışıyor. // Seminar 'Čitanje u digitalnom dobu'. Lena je predstavila (izmišljenu) studiju Petrović; Tom, Selin i predavač dr. Hahn diskutuju.", [
      ['Dr. Hahn', 'Danke, Lena. Wer möchte an das Referat anknüpfen?', "Thank you, Lena. Who would like to follow on from the presentation? // Teşekkürler Lena. Sunuma kim devam etmek ister? // Hvala, Lena. Ko bi se želio nadovezati na referat?"],
      ['Tom', 'Ich. Du hast gesagt, laut Petrović erinnern sich Leute besser, wenn sie auf Papier lesen. Aber sie schreibt doch selbst, das könne die Studie nicht klären.', "Me. You said that according to Petrović people remember better when they read on paper. But she writes herself that the study can't clarify that. // Ben. Petrović'e göre insanların kâğıttan okuduklarında daha iyi hatırladığını söyledin. Ama kendisi de çalışmanın bunu açıklığa kavuşturamadığını yazıyor. // Ja. Rekla si da se prema Petrović ljudi bolje sjećaju kad čitaju na papiru. Ali ona sama piše da studija to ne može razjasniti."],
      ['Lena', 'Das stimmt, da habe ich mich ungenau ausgedrückt. Sie sagt nur, die Befragten gäben an, sich besser zu erinnern. Das ist eine Selbsteinschätzung, kein Test.', "That's right, I expressed that imprecisely. She only says that respondents state they remember better. That's a self-assessment, not a test. // Doğru, orada kendimi tam ifade edemedim. Sadece katılımcıların daha iyi hatırladıklarını belirttiklerini söylüyor. Bu bir öz değerlendirme, test değil. // Tačno, tu sam se neprecizno izrazila. Ona samo kaže da ispitanici navode da se bolje sjećaju. To je samoprocjena, a ne test."],
      ['Selin', 'Darf ich kurz einhaken? Mich hat überrascht, dass fast die Hälfte die Texte nur überfliegt. Ich frage mich, ob das nicht auch an der Menge der Lektüre liegt.', "May I jump in briefly? I was surprised that almost half only skim the texts. I wonder whether that also has to do with the amount of reading. // Kısaca araya girebilir miyim? Neredeyse yarısının metinlere sadece göz gezdirmesine şaşırdım. Bunun okuma miktarıyla da ilgili olup olmadığını merak ediyorum. // Smijem li se kratko ubaciti? Iznenadilo me da skoro polovina tekstove samo preleti. Pitam se nije li to i zbog količine lektire."],
      ['Dr. Hahn', 'Ein berechtigter Einwurf. Die Autorin argumentiert ja genau in diese Richtung. Würden Sie sagen, die Ergebnisse sind auf unser Institut übertragbar?', "A justified comment. The author argues exactly in that direction. Would you say the results can be transferred to our department? // Yerinde bir yorum. Yazar da tam bu yönde savunuyor. Sonuçların bizim enstitümüze uyarlanabileceğini söyler misiniz? // Opravdana primjedba. Autorica argumentuje upravo u tom smjeru. Biste li rekli da su rezultati prenosivi na naš institut?"],
      ['Tom', 'Bedingt. Die Stichprobe war ja nicht repräsentativ. Ich würde vorschlagen, dass wir selbst eine kleine Umfrage im Seminar machen.', "To a limited extent. The sample wasn't representative, after all. I'd suggest we do a small survey in the seminar ourselves. // Sınırlı ölçüde. Örneklem temsil edici değildi sonuçta. Seminerde kendimiz küçük bir anket yapmamızı öneririm. // Uslovno. Uzorak ipak nije bio reprezentativan. Predložio bih da sami napravimo malu anketu na seminaru."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was kritisiert Tom an Lenas Referat?', ['Sie hat einen Befund zu stark formuliert.', 'Sie hat zu lange gesprochen.', 'Sie hat keine Quelle genannt.'], 0),
      C('dialogue_comprehension', 'Wie reagiert Lena auf die Kritik?', ['Sie gibt den Fehler zu und präzisiert.', 'Sie wird wütend.', 'Sie ignoriert sie.'], 0),
      C('appropriate_response', 'Sie möchten im Seminar etwas zu einem Beitrag ergänzen. Was sagen Sie?', ['Darf ich an das anknüpfen, was Selin gesagt hat?', 'Selin, du hast keine Ahnung.', 'Jetzt rede ich.'], 0),
      K('word_categorization', [['auf andere reagieren', ['Darf ich kurz einhaken?', 'Ich möchte an Toms Punkt anknüpfen.', 'Da muss ich widersprechen.']], ['auf Quellen verweisen', ['Laut Petrović …', 'Die Autorin argumentiert, …', 'In der Studie heißt es, …']]]),
    ],
  },
  7: {
    i: "Precise reporting verbs: behaupten, betonen, einräumen … // Kesin aktarım fiilleri: behaupten, betonen, einräumen … // Precizni glagoli izvještavanja: behaupten, betonen, einräumen …",
    v: [
      vb('behaupten', 'behauptet|behauptete|hat behauptet', "to claim // iddia etmek // tvrditi"),
      vb('betonen', 'betont|betonte|hat betont', "to emphasize // vurgulamak // naglasiti"),
      vb('einräumen', 'räumt ein|räumte ein|hat eingeräumt', "to concede, to admit // kabul etmek (itiraf) // priznati|dopustiti"),
      vb('bezweifeln', 'bezweifelt|bezweifelte|hat bezweifelt', "to doubt // şüphe etmek // sumnjati u"),
      vb('erläutern', 'erläutert|erläuterte|hat erläutert', "to explain, to elaborate // açıklamak // pojasniti"),
      vb('vertreten', 'vertritt|vertrat|hat vertreten', "to hold (a view), to represent // (bir görüşü) savunmak // zastupati (stav)", { id: 'vertreten-view', f: { '2sg': 'vertrittst' } }),
      vb('kritisieren', 'kritisiert|kritisierte|hat kritisiert', "to criticize // eleştirmek // kritikovati"),
      vb('zitieren', 'zitiert|zitierte|hat zitiert', "to quote // alıntı yapmak // citirati"),
    ],
    r: 'widersprechen quelle',
    s: [
      s('Die Autorin räumt ein, dass die Stichprobe klein sei.', "The author concedes that the sample is small. // Yazar örneklemin küçük olduğunu kabul ediyor. // Autorica priznaje da je uzorak mali.", 'räumt'),
      s('Kritiker bezweifeln, dass die Methode zuverlässig ist.', "Critics doubt that the method is reliable. // Eleştirmenler yöntemin güvenilir olduğundan şüphe ediyor. // Kritičari sumnjaju da je metoda pouzdana.", 'bezweifeln'),
      s('Er vertritt die These, dass Bildung wichtiger sei als Herkunft.', "He holds the thesis that education is more important than background. // Eğitimin kökenden daha önemli olduğu tezini savunuyor. // On zastupa tezu da je obrazovanje važnije od porijekla.", 'vertritt'),
    ],
    x: [
      M('definition_matching', [['behaupten', 'etwas als wahr darstellen (vielleicht ohne Beweis)'], ['einräumen', 'zugeben, dass der andere teilweise recht hat'], ['betonen', 'etwas als besonders wichtig hervorheben'], ['bezweifeln', 'nicht glauben, dass etwas stimmt']]),
      C('vocabulary_in_context', 'Der Minister gibt zu, dass Fehler gemacht wurden. Er ___, dass Fehler gemacht wurden.', ['räumt ein', 'behauptet', 'bezweifelt'], 0),
      C('synonym_selection', 'Welches Verb passt am besten zu „erläutern“?', ['erklären', 'erlauben', 'erinnern'], 0),
      I('sentence_transformation', 'Geben Sie wieder mit „betonen“: Petrović: „Studierende sind nicht weniger motiviert.“', ['Petrović betont, Studierende seien nicht weniger motiviert.', 'Petrović betont, dass Studierende nicht weniger motiviert seien.']),
    ],
  },
  8: {
    i: "Studying in Germany: universities, degrees and fees. // Almanya'da okumak: üniversiteler, dereceler ve harçlar. // Studiranje u Njemačkoj: univerziteti, diplome i takse.",
    v: [n('Fachhochschule', 'f', 'die Fachhochschulen', "university of applied sciences // uygulamalı bilimler üniversitesi // visoka stručna škola"), n('Studiengebühr', 'f', 'die Studiengebühren', "tuition fee // öğrenim ücreti // školarina"), n('Semesterbeitrag', 'm', 'die Semesterbeiträge', "semester fee (administrative) // dönem katkı payı // semestarska taksa"), n('Studiengang', 'm', 'die Studiengänge', "degree programme // bölüm, program // studijski program")],
    r: 'hochschule bachelor master abschluss semester',
    rd: rd('Studieren in Deutschland – ein Überblick', 'culture', `
In Deutschland gibt es zwei große Typen von Hochschulen: Universitäten und Fachhochschulen, die heute oft „Hochschulen für angewandte Wissenschaften“ heißen. Universitäten sind stärker auf Forschung und Theorie ausgerichtet und vergeben traditionell die Doktortitel; in einigen Bundesländern dürfen inzwischen auch Fachhochschulen in bestimmten Bereichen promovieren. Fachhochschulen sind praxisorientierter; Praktika gehören fest zum Studium.

Seit der sogenannten Bologna-Reform sind die meisten Studiengänge in Bachelor und Master gegliedert. Leistungen werden in ECTS-Punkten gemessen, was den Wechsel zwischen europäischen Hochschulen erleichtern soll. Das akademische Jahr besteht aus Winter- und Sommersemester.

An staatlichen Hochschulen gibt es in den meisten Bundesländern für das erste Studium keine Studiengebühren. Studierende zahlen aber jedes Semester einen Semesterbeitrag, der zum Beispiel Verwaltung und oft ein Ticket für den Nahverkehr umfasst. Ausnahmen gibt es: Baden-Württemberg verlangt etwa von vielen Studierenden aus Nicht-EU-Staaten Gebühren.

Wer aus dem Ausland kommt, wundert sich manchmal über die große Selbstständigkeit: Anwesenheit wird in Vorlesungen oft nicht kontrolliert, und man stellt seinen Stundenplan weitgehend selbst zusammen. Das ist Freiheit – verlangt aber auch viel Selbstorganisation.`,
      [['ausrichten auf', "to orient towards // -e yöneltmek // usmjeriti na"], ['vergeben', "to award // vermek (unvan) // dodijeliti"], ['gliedern', "to structure, to divide // bölümlere ayırmak // podijeliti|strukturirati"], ['umfassen', "to include // kapsamak // obuhvatati"], ['die Anwesenheit', "attendance // devam, katılım // prisustvo"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['die Grundzüge des Hochschulsystems in Deutschland', 'die Geschichte einer Universität', 'die Probleme von Fachhochschulen'], 0),
        q('mc_comprehension', 'Was unterscheidet Universitäten von Fachhochschulen?', ['Universitäten sind forschungsorientierter.', 'Fachhochschulen sind teurer.', 'An Universitäten gibt es keine Praktika.'], 0),
        TF('An staatlichen Hochschulen muss man in allen Bundesländern hohe Studiengebühren zahlen.', false),
        q('specific_information', 'Was ist oft im Semesterbeitrag enthalten?', ['ein Ticket für den Nahverkehr', 'die Miete im Wohnheim', 'das Essen in der Mensa'], 0),
      ]),
    c: "Check the current rules on fees with the university: they differ by federal state and can change. // Harçlarla ilgili güncel kuralları üniversiteye sorun: eyaletten eyalete değişir ve değişebilir. // Provjerite aktuelna pravila o taksama kod univerziteta: razlikuju se po saveznim pokrajinama i mogu se promijeniti.",
    x: [
      W('open_question', "Compare studying in Germany with studying in your country (80–100 words): types of university, fees, freedom. // Almanya'da okumayı kendi ülkenizde okumakla karşılaştırın (80–100 sözcük). // Uporedite studiranje u Njemačkoj sa studiranjem u vašoj zemlji (80–100 riječi).", 80, 100, ['coherence', 'vocabulary', 'grammar'],
        'In Bosnien und Herzegowina gibt es vor allem staatliche Universitäten; Fachhochschulen wie in Deutschland sind seltener. Auch bei uns gibt es Bachelor und Master, weil das Land am Bologna-Prozess teilnimmt. Ein großer Unterschied ist die Struktur des Alltags: Bei uns ist die Anwesenheit oft Pflicht, und der Stundenplan ist meistens vorgegeben. In Deutschland hat man mehr Freiheit, muss sich aber auch selbst organisieren. Für mich war das am Anfang ungewohnt, inzwischen schätze ich es.', []),
      C('scenario_decision', 'Sie möchten Pflege praxisnah studieren und viele Praktika machen. Welche Hochschule passt eher?', ['eine Fachhochschule / Hochschule für angewandte Wissenschaften', 'eine reine Forschungsuniversität', 'eine Musikhochschule'], 0),
    ],
  },
  9: {
    i: "Summarizing an author's position in indirect speech. // Bir yazarın görüşünü dolaylı anlatımla özetlemek. // Sažimanje stava autora u neupravnom govoru.",
    v: [n('These', 'f', 'die Thesen', "thesis, claim // tez // teza"), n('Fazit', 'n', 'die Fazits', "conclusion // sonuç // zaključak")],
    r: 'behaupten betonen einraeumen vertreten-view bezweifeln laut-according',
    x: [
      W('summarization', "Summarize the position of this (fictional) author in indirect speech (100–130 words). Use at least four different reporting verbs and Konjunktiv I/II. // Bu (kurgusal) yazarın görüşünü dolaylı anlatımla özetleyin (100–130 sözcük). En az dört farklı aktarım fiili ve Konjunktiv I/II kullanın. // Sažmite stav ovog (izmišljenog) autora u neupravnom govoru (100–130 riječi). Koristite barem četiri različita glagola izvještavanja i Konjunktiv I/II.", 100, 130, ['grammar', 'vocabulary', 'coherence', 'task'],
        'In seinem Essay vertritt Markus Feld die These, Hausaufgaben seien in der Grundschule überflüssig. Er behauptet, Kinder lernten in der Schule genug, und zu Hause würden sie vor allem Stress erleben. Außerdem betont er, dass Hausaufgaben soziale Ungleichheit verstärkten, denn nicht alle Eltern könnten ihren Kindern helfen. Feld räumt allerdings ein, dass Lesen zu Hause sinnvoll sei. Er schlägt daher vor, Hausaufgaben durch tägliches Lesen zu ersetzen. Kritisch ist anzumerken, dass er für seine Behauptungen kaum Studien zitiert.',
        ["thesis in the first sentence // ilk cümlede tez // teza u prvoj rečenici", "4 reporting verbs // 4 aktarım fiili // 4 glagola izvještavanja", "Konjunktiv I (and II where needed) // Konjunktiv I (gerekirse II) // Konjunktiv I (i II gdje treba)", "no own opinion mixed in (or clearly marked) // kendi görüşünü karıştırmamak (ya da net belirtmek) // bez miješanja vlastitog mišljenja (ili jasno označeno)"],
        { source: '(Fiktiver Text) Markus Feld: „Hausaufgaben in der Grundschule sind überflüssig. Kinder lernen in der Schule genug; zu Hause erleben sie vor allem Stress. Außerdem verstärken Hausaufgaben die soziale Ungleichheit, denn nicht alle Eltern können ihren Kindern helfen. Ich gebe zu: Lesen zu Hause ist sinnvoll. Deshalb sollten wir Hausaufgaben durch tägliches Lesen ersetzen.“' }),
      I('sentence_transformation', 'Indirekte Rede mit „einräumen“: Feld: „Lesen zu Hause ist sinnvoll.“', ['Feld räumt ein, Lesen zu Hause sei sinnvoll.', 'Feld räumt ein, dass Lesen zu Hause sinnvoll sei.']),
    ],
  },
  10: {
    i: "Review: academic discussion and reported speech. // Tekrar: akademik tartışma ve dolaylı anlatım. // Ponavljanje: akademska diskusija i neupravni govor.",
    r: 'hochschule forschung studie vorlesung referat hypothese stichprobe repraesentativ befund behaupten betonen einraeumen bezweifeln erlaeutern zitieren these',
    x: [
      Z('multiple_blanks', 'In dem Interview betont die Forscherin, die Daten ___ zuverlässig. Sie räumt aber ein, es ___ noch offene Fragen. Ihre Kollegen sagen, sie ___ mehr Zeit gebraucht.', [['seien', ['seien', 'sind', 'wären']], ['gebe', ['gebe', 'gibt', 'gab']], ['hätten', ['hätten', 'haben', 'hatten']]]),
      I('sentence_transformation', 'Indirekte Frage: Die Studentin fragt: „Wie groß war die Stichprobe?“', ['Die Studentin fragt, wie groß die Stichprobe gewesen sei.', 'Die Studentin fragt, wie groß die Stichprobe war.']),
      C('mc_comprehension', 'Ein Journalist schreibt: „Der Professor behauptet, die Methode sei neu.“ Was zeigt das Verb „behauptet“?', ['Der Journalist distanziert sich etwas von der Aussage.', 'Der Journalist ist sicher, dass es stimmt.', 'Der Professor hat eine Frage gestellt.'], 0),
      I('translate_sentence', "The author concedes that her study is not representative. // Yazar çalışmasının temsil edici olmadığını kabul ediyor. // Autorica priznaje da njena studija nije reprezentativna.", ['Die Autorin räumt ein, ihre Studie sei nicht repräsentativ.', 'Die Autorin räumt ein, dass ihre Studie nicht repräsentativ sei.', 'Die Autorin räumt ein, dass ihre Studie nicht repräsentativ ist.']),
      P('answer_spoken_question', { q: 'Was hat Ihre Lehrerin oder Ihr Chef zuletzt Wichtiges gesagt? Geben Sie es in indirekter Rede wieder.', model: 'Meine Chefin hat gestern gesagt, das Projekt sei sehr wichtig und wir müssten bis Ende des Monats fertig sein. Sie hat außerdem betont, sie habe volles Vertrauen in das Team.' }),
    ],
  },
};
