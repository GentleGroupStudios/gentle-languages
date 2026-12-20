const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Academic publishing: journal, review, methodology. // Akademik yayıncılık: dergi, değerlendirme, yöntem. // Akademsko objavljivanje: časopis, recenzija, metodologija.",
    v: [
      n('Gutachten', 'n', 'die Gutachten', "expert report, review // bilirkişi raporu, değerlendirme // stručno mišljenje|recenzija"),
      n('Methodik', 'f', 'die Methodiken', "methodology // yöntembilim // metodologija"),
      n('Replikation', 'f', 'die Replikationen', "replication // tekrarlama (çalışma) // replikacija"),
      n('Fachkollegin', 'f', 'die Fachkolleginnen', "colleague in the same field (female) // meslektaş (kadın) // kolegica iz struke"),
      n('Quellenangabe', 'f', 'die Quellenangaben', "reference, citation // kaynak gösterme // navođenje izvora"),
      vb('überarbeiten', 'überarbeitet|überarbeitete|hat überarbeitet', "to revise // gözden geçirmek, düzeltmek // preraditi|revidirati"),
      n('Einschränkung', 'f', 'die Einschränkungen', "limitation // sınırlılık // ograničenje", { id: 'einschraenkung-studie' }),
      w('randomisiert', 'adjective', "randomised // rastgele atanmış // randomiziran"),
    ],
    r: 'fachzeitschrift manuskript einreichen gutachterin abstract',
    s: [
      s('Das Manuskript wurde nach zwei kritischen Gutachten gründlich überarbeitet.', "The manuscript was thoroughly revised after two critical reviews. // Makale iki eleştirel değerlendirmenin ardından baştan sona gözden geçirildi. // Rukopis je nakon dvije kritične recenzije temeljito prerađen.", 'Gutachten'),
      s('Eine wichtige Einschränkung der Studie ist die geringe Zahl der Teilnehmenden.', "An important limitation of the study is the small number of participants. // Çalışmanın önemli bir sınırlılığı katılımcı sayısının azlığıdır. // Važno ograničenje studije je mali broj učesnika.", 'Einschränkung'),
    ],
    x: [
      O('sentence_ordering', 'Bringen Sie den Weg eines Artikels in die richtige Reihenfolge.', 'Das Manuskript wird bei einer Fachzeitschrift eingereicht. || Die Redaktion schickt es an zwei Gutachterinnen. || Die Gutachten verlangen Änderungen. || Die Autoren überarbeiten das Manuskript. || Der Artikel wird angenommen und veröffentlicht.'),
      M('definition_matching', [['die Replikation', 'Wiederholung einer Studie, um das Ergebnis zu prüfen'], ['die Methodik', 'Gesamtheit der Verfahren einer Untersuchung'], ['die Quellenangabe', 'Hinweis, woher ein Zitat oder eine Information stammt'], ['randomisiert', 'Teilnehmende werden zufällig Gruppen zugeteilt']]),
      I('write_word', "Write the German noun: a limitation of a study (with article). // Bir çalışmanın sınırlılığı (artikelli). // Ograničenje studije (s članom).", ['die Einschränkung', 'Einschränkung']),
    ],
  },
  2: {
    i: "Reading: comparing two abstracts. // Okuma: iki özeti karşılaştırmak. // Čitanje: poređenje dva sažetka.",
    g: ['de-g-impersonal-constructions', "Abstracts use the text as subject and the passive: Die Studie untersucht …; Es wurden … befragt; Es zeigt sich … // Özetlerde metin özne ve edilgen kullanılır. // Sažeci koriste tekst kao subjekt i pasiv.",
      [['Es wurden 312 Studierende online befragt.', "312 students were surveyed online. // 312 öğrenciye çevrimiçi anket yapıldı. // Online je anketirano 312 studenata."]]],
    v: [n('Zielsetzung', 'f', 'die Zielsetzungen', "aim, objective // amaç // cilj|svrha"), vb('erheben', 'erhebt|erhob|hat erhoben', "to collect (data) // (veri) toplamak // prikupiti (podatke)", { id: 'erheben-daten' }), w('vorliegend', 'adjective', "present, at hand // mevcut, elimizdeki // ovaj|predmetni")],
    r: 'fragestellung methodik befund fazit',
    rd: rd('Abstracts im Vergleich', 'academic', `
Fiktives Beispiel. Die beiden folgenden Kurzfassungen beziehen sich auf ausgedachte Studien zum gleichen Thema.

Abstract A
Die vorliegende Studie untersucht, ob die Nutzung von Smartphones während Vorlesungen mit schlechteren Prüfungsergebnissen zusammenhängt. Hierzu wurden 312 Studierende einer mittelgroßen Universität zu Beginn und am Ende eines Semesters online befragt; zusätzlich wurden mit ihrer Zustimmung die Noten der Abschlussklausur erhoben. Es zeigt sich ein schwacher, aber statistisch signifikanter negativer Zusammenhang zwischen der selbst angegebenen Nutzungsdauer und der Klausurnote. Da es sich um eine Beobachtungsstudie handelt, lassen sich keine kausalen Schlüsse ziehen. Als Einschränkung ist zudem zu nennen, dass die Nutzungsdauer nicht gemessen, sondern erfragt wurde. Weitere, experimentelle Untersuchungen sind erforderlich.

Abstract B
Smartphones sind in Hörsälen allgegenwärtig – doch schaden sie dem Lernen? In einem Experiment mit 96 Studierenden wurde eine Gruppe gebeten, ihr Telefon während einer 45-minütigen Vorlesung abzugeben, während die Kontrollgruppe es behalten durfte. Anschließend wurde das Verständnis mit einem kurzen Test geprüft. Die Gruppe ohne Telefon schnitt im Durchschnitt etwas besser ab. Die Ergebnisse deuten darauf hin, dass bereits die Anwesenheit des Geräts die Aufmerksamkeit beeinträchtigen kann. Ob sich der Effekt über ein ganzes Semester bestätigt, bleibt zu prüfen.`,
      [['die Kurzfassung', "abstract, summary // özet // sažetak"], ['allgegenwärtig', "omnipresent // her yerde bulunan // sveprisutan"], ['abschneiden', "to perform (in a test) // (sınavda) başarı göstermek // proći (na testu)"], ['erfragen', "to ask for, obtain by asking // sorarak öğrenmek // saznati pitanjem"]],
      [
        q('mc_comprehension', 'Worin unterscheiden sich die Methoden der beiden Studien?', ['A ist eine Befragung (Beobachtungsstudie), B ist ein Experiment mit Kontrollgruppe.', 'Beide sind Experimente.', 'A ist ein Experiment, B eine Umfrage.'], 0),
        q('specific_information', 'Welche Einschränkung nennt Abstract A?', ['Die Nutzungsdauer wurde nur erfragt, nicht gemessen.', 'Die Stichprobe war zu groß.', 'Es gab keine Klausur.'], 0),
        q('main_idea', 'Was ist beiden Abstracts gemeinsam?', ['Beide finden Hinweise auf einen negativen Zusammenhang und betonen offene Fragen.', 'Beide beweisen, dass Smartphones dumm machen.', 'Beide finden keinen Effekt.'], 0),
        TF('Abstract B beginnt mit einer Frage, um Interesse zu wecken.', true),
      ]),
    x: [
      M('match_headings', [['Hintergrund/Ziel', 'Die vorliegende Studie untersucht, ob …'], ['Methode', 'Hierzu wurden 312 Studierende … befragt.'], ['Ergebnis', 'Es zeigt sich ein schwacher, aber signifikanter Zusammenhang.'], ['Einschränkung/Ausblick', 'Weitere, experimentelle Untersuchungen sind erforderlich.']]),
    ],
  },
  3: {
    i: "Writing without 'ich': Es wird gezeigt, dass … / Im Folgenden ist zu klären, … // 'Ich' olmadan yazmak. // Pisati bez 'ich'.",
    g: ['de-g-impersonal-constructions', "Announce the structure impersonally: Im Folgenden wird … dargestellt; Zunächst ist zu klären …; Abschließend wird diskutiert … // Yapıyı kişisiz duyurmak. // Bezlično najaviti strukturu.",
      [['Zunächst wird der Forschungsstand dargestellt; anschließend ist zu klären, welche Methode sich eignet.', "First the state of research is presented; then it has to be clarified which method is suitable. // Önce araştırmanın durumu sunuluyor; ardından hangi yöntemin uygun olduğu açıklığa kavuşturulmalı. // Najprije se predstavlja stanje istraživanja; zatim treba razjasniti koja je metoda prikladna."]]],
    v: [w('im Folgenden', 'phrase', "in the following // aşağıda, bundan sonra // u nastavku", { id: 'im-folgenden' }), vb('darlegen', 'legt dar|legte dar|hat dargelegt', "to set out, explain // ortaya koymak, açıklamak // izložiti|obrazložiti")],
    x: [
      I('sentence_transformation', 'Unpersönlich: Ich zeige im zweiten Kapitel, dass die Theorie Lücken hat.', ['Im zweiten Kapitel wird gezeigt, dass die Theorie Lücken hat.', 'Im zweiten Kapitel wird gezeigt, dass die Theorie Lücken aufweist.']),
      I('sentence_transformation', 'Mit „sein zu“: Wir müssen zunächst klären, was „Erfolg“ bedeutet.', ['Zunächst ist zu klären, was „Erfolg“ bedeutet.', 'Es ist zunächst zu klären, was „Erfolg“ bedeutet.']),
      I('sentence_transformation', 'Text als Subjekt: In dieser Arbeit untersuche ich die Sprache von Werbung.', ['Die vorliegende Arbeit untersucht die Sprache von Werbung.', 'Diese Arbeit untersucht die Sprache von Werbung.']),
      Z('multiple_blanks', '___ Folgenden wird der Aufbau der Arbeit ___.', [['Im', ['Im', 'In', 'Am']], ['dargelegt', ['dargelegt', 'darlegen', 'dargelegen']]]),
    ],
  },
  4: {
    i: "Writing: compose a structured abstract. // Yazma: yapılandırılmış bir özet yazın. // Pisanje: napišite strukturirani sažetak.",
    v: [n('Kurzfassung', 'f', 'die Kurzfassungen', "abstract // özet // sažetak"), w('auf etwas eingehen', 'phrase', "to address, go into // bir konuya değinmek // osvrnuti se na", { id: 'auf-etwas-eingehen' })],
    r: 'zielsetzung erheben-daten vorliegend einschraenkung-studie',
    x: [
      W('description', "Write a structured abstract (120–150 words) for a real or invented small study (e.g. a survey in your course or workplace). Include aim, method, result, limitation. Impersonal style. Label invented data as fictional. // Gerçek ya da uydurma küçük bir çalışma için yapılandırılmış özet yazın (120–150 sözcük). // Napišite strukturirani sažetak (120–150 riječi) za stvarnu ili izmišljenu malu studiju.", 120, 150, ['structure', 'formality', 'grammar', 'task'],
        'Fiktives Beispiel. Die vorliegende Untersuchung geht der Frage nach, ob ein fester „bildschirmfreier“ Abend pro Woche das Wohlbefinden von Berufstätigen verbessert. Hierzu wurden 40 Beschäftigte eines mittelständischen Unternehmens gebeten, vier Wochen lang an einem Abend pro Woche auf private Bildschirmnutzung zu verzichten. Vor und nach dem Zeitraum wurde das Wohlbefinden mit einem standardisierten Fragebogen erhoben. Es zeigt sich eine leichte Verbesserung, insbesondere bei der Schlafqualität. Da keine Kontrollgruppe gebildet wurde und die Teilnahme freiwillig war, lassen sich die Ergebnisse nicht verallgemeinern; es ist anzunehmen, dass vor allem motivierte Personen teilnahmen. Eine randomisierte Studie mit größerer Stichprobe wäre der nächste Schritt.',
        ["aim – method – result – limitation // amaç – yöntem – sonuç – sınırlılık // cilj – metoda – rezultat – ograničenje", "no 'ich' // 'ich' yok // bez 'ich'", "hedged result // temkinli sonuç // oprezan rezultat"]),
      C('correct_sentence_selection', 'Welcher Satz passt NICHT in ein Abstract?', ['Ehrlich gesagt war ich vom Ergebnis total überrascht!', 'Es zeigt sich ein moderater Zusammenhang.', 'Weitere Untersuchungen sind erforderlich.'], 0),
    ],
  },
  5: {
    i: "Comparing man, passive, sich lassen and -bar. // man, edilgen, sich lassen ve -bar karşılaştırması. // Poređenje man, pasiva, sich lassen i -bar.",
    g: ['de-g-impersonal-constructions', "Same content, different nuance: Man kann das messen / Das kann gemessen werden / Das lässt sich messen / Das ist messbar. // Aynı içerik, farklı ton. // Isti sadržaj, različita nijansa.",
      [['Der Effekt lässt sich messen, ist aber kaum sichtbar.', "The effect can be measured but is hardly visible. // Etki ölçülebiliyor ama neredeyse görünmüyor. // Efekat se može izmjeriti, ali je jedva vidljiv."]]],
    v: [w('verallgemeinerbar', 'adjective', "generalisable // genellenebilir // uopštiv"), w('überprüfbar', 'adjective', "verifiable // doğrulanabilir // provjerljiv")],
    r: 'messbar nachvollziehbar',
    x: [
      K('word_categorization', [['Möglichkeit', ['Das lässt sich überprüfen.', 'Das ist überprüfbar.', 'Das kann überprüft werden.']], ['Notwendigkeit', ['Das ist noch zu überprüfen.', 'Das muss überprüft werden.']]]),
      Z('affix_exercise', 'Ergebnisse, die man nicht verallgemeinern kann, sind nicht verallgemein___.', [['erbar', ['erbar', 'lich', 'sam']]]),
      I('sentence_transformation', 'Mit „sich lassen“: Die Hypothese kann leicht überprüft werden.', ['Die Hypothese lässt sich leicht überprüfen.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Daten sind nachvollziehbar dokumentiert.', 'Die Daten lassen sich nachvollziehbar.', 'Die Daten sind sich nachvollziehen.'], 0),
    ],
  },
  6: {
    i: "Listening: a dispute between experts (fictional radio debate). // Dinleme: uzmanlar arasında tartışma (kurgusal). // Slušanje: spor među stručnjacima (izmišljeno).",
    v: [n('Kontroverse', 'f', 'die Kontroversen', "controversy // tartışma, anlaşmazlık // kontroverza"), n('Konsens', 'm', 'die Konsense', "consensus // fikir birliği // konsenzus"), n('Replikationskrise', 'f', '(kein Plural)', "replication crisis // tekrarlama krizi // kriza replikacije")],
    r: 'replikation methodik stichprobe',
    d: dl("Streit unter Experten // Uzmanlar arasında tartışma // Spor među stručnjacima", "Fictional radio debate: a psychologist and a statistician disagree about a famous finding that failed to replicate. // Kurgusal radyo tartışması: bir psikolog ve bir istatistikçi tekrarlanamayan ünlü bir bulgu hakkında anlaşamıyor. // Izmišljena radio-debata: psihologinja i statističar ne slažu se oko poznatog nalaza koji nije repliciran.", [
      ['Moderatorin', 'Frau Dr. Engel, Ihr bekanntester Befund – dass ein kurzes Training die Selbstkontrolle stärkt – ließ sich in einer großen Replikation nicht bestätigen. Ist er damit widerlegt?', "Dr Engel, your best-known finding – that a short training strengthens self-control – could not be confirmed in a large replication. Is it refuted? // Dr. Engel, en bilinen bulgunuz – kısa bir eğitimin öz denetimi güçlendirdiği – büyük bir tekrarlama çalışmasında doğrulanamadı. Çürütülmüş mü oldu? // Dr. Engel, vaš najpoznatiji nalaz – da kratki trening jača samokontrolu – nije potvrđen u velikoj replikaciji. Je li time opovrgnut?"],
      ['Dr. Engel', 'Widerlegt würde ich nicht sagen. Die Replikation wurde mit einer anderen Zielgruppe durchgeführt, und das Training war deutlich kürzer. Da lassen sich die Ergebnisse nur eingeschränkt vergleichen.', "I wouldn't say refuted. The replication was done with a different target group, and the training was much shorter. The results can only be compared to a limited extent. // Çürütüldü demem. Tekrarlama farklı bir hedef grupla yapıldı ve eğitim çok daha kısaydı. Sonuçlar ancak sınırlı ölçüde karşılaştırılabilir. // Ne bih rekla opovrgnut. Replikacija je provedena s drugom ciljnom grupom, a trening je bio znatno kraći. Rezultati se mogu tek ograničeno porediti."],
      ['Prof. Brandt', 'Bei allem Respekt: Diese Argumentation hört man in der Replikationskrise sehr oft. Ihre Originalstudie hatte 40 Teilnehmende, die Replikation über 2000, und sie wurde vorab registriert. Wenn ein Effekt nur unter ganz bestimmten Bedingungen auftritt, ist er für die Praxis kaum relevant.', "With all due respect: one hears this argument very often in the replication crisis. Your original study had 40 participants, the replication over 2,000, and it was preregistered. If an effect only appears under very specific conditions, it's hardly relevant in practice. // Saygılarımla: Bu argüman tekrarlama krizinde çok sık duyuluyor. Orijinal çalışmanızda 40 katılımcı vardı, tekrarlamada 2000'den fazla ve önceden kayıt edildi. Bir etki yalnızca çok özel koşullarda ortaya çıkıyorsa pratikte pek önemi yoktur. // Uz dužno poštovanje: ovaj argument se u krizi replikacije čuje vrlo često. Vaša originalna studija imala je 40 učesnika, replikacija preko 2000, i bila je unaprijed registrovana. Ako se efekat javlja samo pod sasvim određenim uslovima, za praksu je jedva relevantan."],
      ['Dr. Engel', 'Da gebe ich Ihnen teilweise recht. Kleine Stichproben waren damals üblich – das war ein Fehler des ganzen Fachs, nicht nur meiner. Aber daraus zu schließen, dass es den Effekt gar nicht gibt, halte ich für voreilig.', "I partly agree with you. Small samples were common back then – that was a mistake of the whole field, not just mine. But to conclude that the effect doesn't exist at all seems premature to me. // Kısmen size hak veriyorum. Küçük örneklemler o zaman yaygındı – bu sadece benim değil bütün alanın hatasıydı. Ama etkinin hiç olmadığı sonucunu çıkarmak bence aceleci. // Djelimično vam dajem za pravo. Mali uzorci su tada bili uobičajeni – to je bila greška cijele struke, ne samo moja. Ali zaključiti da efekat uopće ne postoji smatram ishitrenim."],
      ['Prof. Brandt', 'Einverstanden. Dann sollten wir gemeinsam eine weitere Studie planen – mit Ihren Bedingungen und meiner Stichprobengröße.', "Agreed. Then we should plan another study together – with your conditions and my sample size. // Anlaştık. O halde birlikte yeni bir çalışma planlayalım – sizin koşullarınız ve benim örneklem büyüklüğümle. // Slažem se. Onda bismo zajedno trebali planirati novu studiju – s vašim uslovima i mojom veličinom uzorka."],
    ]),
    x: [
      C('extended_listening', 'Warum hält Dr. Engel ihren Befund nicht für widerlegt?', ['Die Replikation unterschied sich in Zielgruppe und Trainingsdauer.', 'Die Replikation hatte zu wenige Teilnehmende.', 'Sie hält die Replikation für gefälscht.'], 0),
      C('extended_listening', 'Was ist Prof. Brandts Hauptargument?', ['Die Replikation war viel größer und vorab registriert; ein so bedingter Effekt ist kaum praxisrelevant.', 'Dr. Engel hat Daten erfunden.', 'Selbstkontrolle kann man nicht messen.'], 0),
      C('speaker_intention', 'Was bewirkt Prof. Brandts letzter Vorschlag?', ['Er macht aus dem Streit eine konstruktive Zusammenarbeit.', 'Er beendet das Gespräch beleidigt.', 'Er gibt zu, dass er sich geirrt hat.'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Da lassen sich die Ergebnisse nur eingeschränkt vergleichen.'], { audio: 'Da lassen sich die Ergebnisse nur eingeschränkt vergleichen.' }),
    ],
  },
  7: {
    i: "The language of peer review: polite but clear criticism. // Hakem dili: kibar ama açık eleştiri. // Jezik recenzije: pristojna, ali jasna kritika.",
    v: [
      w('nicht hinreichend', 'phrase', "not sufficiently // yeterince değil // nedovoljno", { id: 'nicht-hinreichend' }),
      vb('anregen', 'regt an|regte an|hat angeregt', "to suggest, propose // önermek // predložiti|potaknuti", { id: 'anregen-vorschlagen' }),
      w('nachvollziehbar begründet', 'phrase', "comprehensibly justified // anlaşılır biçimde gerekçelendirilmiş // razumljivo obrazložen", { id: 'nachvollziehbar-begruendet' }),
      n('Desiderat', 'n', 'die Desiderate', "desideratum, gap to be filled // eksiklik, istenen şey // deziderat|nedostatak koji treba popuniti"),
      w('wünschenswert', 'adjective', "desirable // arzu edilir // poželjan"),
      n('Überarbeitung', 'f', 'die Überarbeitungen', "revision // düzeltme, revizyon // prerada|revizija"),
    ],
    r: 'stichhaltig schluessig einwand ueberarbeiten',
    s: [
      s('Die Wahl der Methode ist nicht hinreichend begründet; hier wäre eine kurze Erläuterung wünschenswert.', "The choice of method is not sufficiently justified; a short explanation would be desirable here. // Yöntem seçimi yeterince gerekçelendirilmemiş; burada kısa bir açıklama arzu edilir. // Izbor metode nije dovoljno obrazložen; ovdje bi bilo poželjno kratko objašnjenje.", 'nicht hinreichend'),
      s('Ich rege an, die Einschränkungen der Studie im Fazit deutlicher zu benennen.', "I suggest naming the study's limitations more clearly in the conclusion. // Çalışmanın sınırlılıklarının sonuç bölümünde daha açık belirtilmesini öneriyorum. // Predlažem da se ograničenja studije jasnije navedu u zaključku.", 'rege an'),
    ],
    x: [
      C('appropriate_response', 'Welche Formulierung ist für ein Gutachten angemessen?', ['Die Argumentation in Abschnitt 3 ist an einigen Stellen nicht ganz schlüssig; insbesondere wäre zu klären, …', 'Abschnitt 3 ist Unsinn.', 'Keine Ahnung, was die Autoren da wollen.'], 0),
      K('word_categorization', [['Lob', ['Die Fragestellung ist originell.', 'Der Beitrag schließt ein Desiderat der Forschung.']], ['Kritik', ['Die Stichprobe ist nicht hinreichend beschrieben.', 'Die Schlussfolgerungen gehen über die Daten hinaus.']], ['Vorschlag', ['Ich rege an, …', 'Wünschenswert wäre …']]]),
      I('sentence_transformation', 'Höflicher formulieren: Das Fazit ist falsch.', ['Das Fazit geht meines Erachtens über die Daten hinaus.', 'Das Fazit ist aus meiner Sicht nicht hinreichend durch die Daten gedeckt.', 'Das Fazit scheint mir nicht ganz schlüssig.']),
    ],
  },
  8: {
    i: "Speaking: presenting a poster at a conference. // Konuşma: konferansta poster sunmak. // Govor: predstavljanje postera na konferenciji.",
    c: "At many German-speaking conferences, poster sessions are where early-career researchers present first results and get feedback in conversation. // Birçok konferansta poster oturumları genç araştırmacıların ilk sonuçlarını sunduğu yerdir. // Na mnogim konferencijama posterske sesije su mjesto gdje mladi istraživači predstavljaju prve rezultate.",
    v: [n('Poster', 'n', 'die Poster', "poster // poster // poster", { id: 'poster-wissenschaft' }), n('Tagung', 'f', 'die Tagungen', "conference // konferans, toplantı // konferencija|skup", { id: 'tagung' })],
    r: 'kurzfassung im-folgenden',
    x: [
      P('presentation', { q: 'Stellen Sie ein (reales oder fiktives) Forschungsposter in 90 Sekunden vor: Frage – Methode – zentrales Ergebnis – offene Frage. Laden Sie am Ende zu Fragen ein.', model: 'Guten Tag! Auf meinem Poster geht es um die Frage, ob zweisprachige Schilder in Museen die Verweildauer von Besucherinnen und Besuchern verändern. Dazu wurden in einem kleinen Stadtmuseum – das Beispiel ist fiktiv – an zwei Wochenenden die Besuchenden an zehn Exponaten beobachtet, einmal mit einsprachigen, einmal mit zweisprachigen Texten. Hier in der Grafik sehen Sie das zentrale Ergebnis: Mit zweisprachigen Schildern blieben die Besuchenden im Schnitt etwas länger stehen. Ob das an der Sprache oder schlicht an der neuen Gestaltung liegt, lässt sich noch nicht sagen – das wäre der nächste Schritt. Ich freue mich über Fragen und Anregungen!' }),
      R('roleplay', "A visitor asks critical questions at your poster. Answer politely and honestly. // Posterinizde bir ziyaretçi eleştirel sorular soruyor. // Posjetilac postavlja kritična pitanja na vašem posteru.", [
        ['Besucher', 'Interessant. Aber zwei Wochenenden – ist das nicht sehr wenig?', "Interesting. But two weekends – isn't that very little? // İlginç. Ama iki hafta sonu – çok az değil mi? // Zanimljivo. Ali dva vikenda – nije li to vrlo malo?"],
        LT(['Da haben Sie recht, das ist eine klare Einschränkung. Es handelt sich um eine Pilotstudie; eine längere Erhebung ist geplant.', 'Nein, das reicht völlig.', 'Das ist nicht mein Problem.'], 0),
        ['Besucher', 'Und wie haben Sie die Verweildauer gemessen?', "And how did you measure the dwell time? // Peki kalma süresini nasıl ölçtünüz? // A kako ste mjerili vrijeme zadržavanja?"],
        LT(['Sie wurde von zwei geschulten Beobachterinnen mit der Stoppuhr erfasst; die Übereinstimmung zwischen beiden war hoch.', 'Irgendwie halt.', 'Das ist geheim.'], 0),
      ]),
    ],
  },
  9: {
    i: "Writing: a constructive peer review. // Yazma: yapıcı bir hakem raporu. // Pisanje: konstruktivna recenzija.",
    g: ['de-g-impersonal-constructions', "A review mixes impersonal style with clearly marked personal judgement: Es wird nicht deutlich, … / Meines Erachtens … / Ich rege an, … // Hakem raporu kişisiz üslubu açıkça belirtilmiş kişisel yargıyla birleştirir. // Recenzija spaja bezlični stil s jasno označenim ličnim sudom.",
      [['Es wird nicht ganz deutlich, nach welchen Kriterien die Interviews ausgewählt wurden.', "It does not become quite clear by which criteria the interviews were selected. // Görüşmelerin hangi ölçütlere göre seçildiği tam olarak anlaşılmıyor. // Nije sasvim jasno po kojim su kriterijima intervjui odabrani."]]],
    v: [w('meines Erachtens', 'phrase', "in my view // kanımca // po mom mišljenju", { id: 'meines-erachtens' }), w('insgesamt', 'adverb', "overall // genel olarak // sveukupno", { id: 'insgesamt-fazit' })],
    r: 'nicht-hinreichend anregen-vorschlagen wuenschenswert desiderat ueberarbeitung gutachten',
    x: [
      W('text_correction', "Write a short peer review (150–180 words) of Abstract B from lesson 2 (or of the model abstract in lesson 4): summary in one sentence, two strengths, two weaknesses with suggestions, recommendation (accept / minor revision / major revision). // Ders 2'deki B özetine kısa bir hakem raporu yazın (150–180 sözcük). // Napišite kratku recenziju (150–180 riječi) sažetka B iz lekcije 2.", 150, 180, ['structure', 'formality', 'clarity', 'grammar'],
        'Der Beitrag untersucht in einem Experiment, ob die bloße Anwesenheit eines Smartphones das Verständnis einer Vorlesung beeinträchtigt. Positiv hervorzuheben ist zunächst das experimentelle Design mit Kontrollgruppe, das – anders als reine Befragungen – vorsichtige Aussagen über Ursachen erlaubt. Zudem ist die Fragestellung praxisrelevant und klar formuliert. Allerdings wird nicht deutlich, wie die Teilnehmenden den Gruppen zugeteilt wurden; sollte dies nicht zufällig geschehen sein, wäre das eine erhebliche Einschränkung. Ich rege an, das Verfahren genauer zu beschreiben. Darüber hinaus ist die Formulierung „schnitt etwas besser ab“ nicht hinreichend präzise: Wünschenswert wären Angaben zur Effektgröße und zur statistischen Absicherung. Insgesamt handelt es sich meines Erachtens um einen interessanten Beitrag, dessen Schlussfolgerungen angemessen vorsichtig formuliert sind. Ich empfehle eine Annahme nach kleinerer Überarbeitung.',
        ["one-sentence summary // tek cümlelik özet // sažetak u jednoj rečenici", "strengths before weaknesses // önce güçlü yönler // prvo prednosti", "concrete suggestions // somut öneriler // konkretni prijedlozi", "clear recommendation // açık tavsiye // jasna preporuka"]),
    ],
  },
  10: {
    i: "Review: science communication II – objective academic writing. // Tekrar: bilim iletişimi II. // Ponavljanje: naučna komunikacija II.",
    g: ['de-g-passive-advanced', "The passive keeps the process in focus; Zustandspassiv describes the result: Die Daten wurden erhoben (process) – Die Daten sind erhoben (state). // Edilgen süreci, durum edilgeni sonucu vurgular. // Pasiv naglašava proces, stanjski pasiv rezultat.",
      [['Nachdem die Daten erhoben worden waren, wurden sie anonymisiert.', "After the data had been collected, they were anonymised. // Veriler toplandıktan sonra anonimleştirildi. // Nakon što su podaci prikupljeni, anonimizirani su."]]],
    r: 'gutachten methodik replikation quellenangabe einschraenkung-studie randomisiert zielsetzung erheben-daten verallgemeinerbar ueberpruefbar kontroverse konsens nicht-hinreichend wuenschenswert meines-erachtens darlegen',
    x: [
      I('sentence_transformation', 'Plusquamperfekt Passiv: Man hatte die Studie schon zweimal abgelehnt.', ['Die Studie war schon zweimal abgelehnt worden.']),
      Z('multiple_blanks', 'Die Ergebnisse sind nicht ohne Weiteres ___; zudem ___ sich die Messungen schwer überprüfen.', [['verallgemeinerbar', ['verallgemeinerbar', 'verallgemeinern', 'verallgemeinert']], ['lassen', ['lassen', 'sind', 'werden']]]),
      M('definition_matching', [['der Konsens', 'Übereinstimmung der meisten Fachleute'], ['die Kontroverse', 'wissenschaftlicher Streit'], ['das Gutachten', 'fachliche Beurteilung eines Manuskripts'], ['die Replikation', 'Wiederholung einer Studie']]),
      C('tense_selection', 'Welche Form passt? Die Proben ___ bereits im Labor ___, als der Fehler auffiel.', ['waren … untersucht worden', 'werden … untersucht', 'hatten … untersucht'], 0),
    ],
  },
};
