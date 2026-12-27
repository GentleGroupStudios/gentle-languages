const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Habit, drive, reward: talking about motivation and habits. // Alışkanlık, dürtü, ödül: motivasyon ve alışkanlıklar. // Navika, poriv, nagrada: govor o motivaciji i navikama.",
    v: [
      n('Antrieb', 'm', 'die Antriebe', "drive, motivation // dürtü, itici güç // poriv|pokretačka snaga"),
      n('Belohnung', 'f', 'die Belohnungen', "reward // ödül // nagrada"),
      n('Auslöser', 'm', 'die Auslöser', "trigger // tetikleyici // okidač"),
      n('Routine', 'f', 'die Routinen', "routine // rutin // rutina"),
      n('Willenskraft', 'f', '(kein Plural)', "willpower // irade gücü // snaga volje"),
      n('Verhaltensänderung', 'f', 'die Verhaltensänderungen', "behaviour change // davranış değişikliği // promjena ponašanja"),
      w('intrinsisch', 'adjective', "intrinsic // içsel // intrinzičan|unutrašnji"),
      w('extrinsisch', 'adjective', "extrinsic // dışsal // ekstrinzičan|vanjski"),
    ],
    r: 'gewohnheit vorsatz',
    s: [
      s('Intrinsisch motivierte Menschen lernen, weil sie die Sache selbst interessiert – nicht wegen einer Belohnung.', "Intrinsically motivated people learn because the subject itself interests them – not because of a reward. // İçsel motivasyonlu insanlar ödül için değil, konu ilgilerini çektiği için öğrenir. // Intrinzično motivisani ljudi uče jer ih sama stvar zanima – ne zbog nagrade.", 'Intrinsisch'),
      s('Auf Willenskraft allein sollte man sich bei einer Verhaltensänderung nicht verlassen.', "You shouldn't rely on willpower alone when changing behaviour. // Davranış değişikliğinde yalnızca irade gücüne güvenilmemeli. // Pri promjeni ponašanja ne treba se oslanjati samo na snagu volje.", 'Willenskraft'),
    ],
    x: [
      M('definition_matching', [['der Auslöser', 'Situation, die ein Verhalten startet'], ['die Routine', 'automatisch ablaufende Handlung'], ['die Belohnung', 'angenehme Folge, die ein Verhalten verstärkt'], ['intrinsisch', 'von innen heraus motiviert']]),
      K('word_categorization', [['intrinsische Motivation', ['Neugier', 'Freude an der Sache', 'Sinn']], ['extrinsische Motivation', ['Bonus', 'Lob vom Chef', 'Angst vor Strafe']]]),
      C('vocabulary_in_context', 'Der Geruch von Kaffee ist für viele ein ___ für die erste Zigarette.', ['Auslöser', 'Antrieb', 'Vorsatz'], 0),
    ],
  },
  2: {
    i: "Reading: how habits form – and how to change them. // Okuma: alışkanlıklar nasıl oluşur ve nasıl değiştirilir. // Čitanje: kako nastaju navike i kako ih promijeniti.",
    v: [w('verankern', 'verb', "to anchor, embed // yerleştirmek, sabitlemek // usidriti|ukorijeniti"), n('Rückfall', 'm', 'die Rückfälle', "relapse // nüks, eski hâle dönüş // recidiv|povratak"), w('beharrlich', 'adjective', "persistent // azimli, sebatkâr // uporan")],
    r: 'gewohnheit ausloeser routine belohnung willenskraft',
    rd: rd('Wie Gewohnheiten entstehen', 'article', `
Ein großer Teil dessen, was wir täglich tun, geschieht nicht aus bewussten Entscheidungen, sondern aus Gewohnheit: der Griff zum Handy nach dem Aufwachen, der Weg zur Arbeit, der Keks zum Nachmittagskaffee. Psychologen beschreiben Gewohnheiten oft als Kreislauf aus drei Elementen: einem Auslöser (etwa einer Uhrzeit, einem Ort oder einem Gefühl), einer Routine – dem eigentlichen Verhalten – und einer Belohnung, die das Gehirn dazu bewegt, die Verbindung zu speichern.

Je öfter dieser Kreislauf durchlaufen wird, desto stärker verankert sich das Verhalten. Irgendwann läuft es automatisch ab, ohne dass wir darüber nachdenken müssen. Das ist an sich nützlich: Das Gehirn spart Energie. Problematisch wird es, wenn wir uns an Verhaltensweisen gewöhnt haben, die uns schaden.

Wie lange es dauert, eine neue Gewohnheit aufzubauen, lässt sich nicht pauschal sagen. Eine viel zitierte Londoner Studie kam auf durchschnittlich rund zwei Monate, wobei die Spanne je nach Person und Verhalten sehr groß war. Die populäre Behauptung, nach 21 Tagen sei alles automatisch, ist jedenfalls nicht belegt.

Fachleute raten, nicht gegen Gewohnheiten anzukämpfen, sondern sie umzubauen. Wer abends aus Langeweile Süßes isst, kann den Auslöser beibehalten und die Routine ersetzen – etwa durch einen Spaziergang. Hilfreich ist außerdem, die Umgebung zu verändern: Was nicht im Schrank liegt, kann nicht gegessen werden. Rückfälle sind dabei normal und kein Grund, aufzugeben. Wer beharrlich bleibt und einen einzelnen Ausrutscher nicht als Scheitern deutet, hat bessere Chancen.`,
      [['der Kreislauf', "cycle, loop // döngü // krug|ciklus"], ['pauschal', "in general terms // genel olarak // paušalno|uopćeno"], ['die Spanne', "range // aralık // raspon"], ['der Ausrutscher', "slip, lapse // küçük hata, kayma // posrtaj|omaška"]],
      [
        q('main_idea', 'Was erklärt der Text?', ['wie Gewohnheiten entstehen und wie man sie verändern kann', 'warum Kekse ungesund sind', 'wie das Gehirn aufgebaut ist'], 0),
        q('specific_information', 'Welche drei Elemente hat der Gewohnheitskreislauf?', ['Auslöser, Routine, Belohnung', 'Wunsch, Plan, Erfolg', 'Uhrzeit, Ort, Gefühl'], 0),
        q('mc_comprehension', 'Was sagt der Text über die „21 Tage“?', ['Die Behauptung ist nicht belegt.', 'Nach 21 Tagen ist jede Gewohnheit automatisch.', 'Die Londoner Studie hat 21 Tage gemessen.'], 0),
        TF('Fachleute raten, Rückfälle als Zeichen des Scheiterns zu sehen.', false),
        q('contextual_vocabulary', '„Gewohnheiten umbauen“ heißt hier:', ['den Auslöser behalten, aber das Verhalten ersetzen', 'Gewohnheiten vollständig verbieten', 'ein Haus renovieren'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie den Gewohnheitskreislauf am Beispiel.', 'Auslöser: Ich komme müde von der Arbeit nach Hause. || Routine: Ich setze mich aufs Sofa und scrolle durchs Handy. || Belohnung: Ich fühle mich kurz entspannt. || Verankerung: Am nächsten Tag greife ich automatisch wieder zum Handy.'),
      C('scenario_decision', 'Sie wollen abends weniger Süßes essen. Welche Strategie empfiehlt der Text?', ['den Auslöser beibehalten und die Routine durch etwas anderes ersetzen', 'sich mit purer Willenskraft zwingen', 'nach einem Rückfall ganz aufgeben'], 0),
    ],
  },
  3: {
    i: "Verbs with two objects and prepositions: jemanden einer Sache verdächtigen, jemanden zu etwas bewegen. // İki nesneli ve edatlı fiiller. // Glagoli s dva objekta i prijedlozima.",
    g: ['de-g-case-government-advanced', "Acc. person + gen. thing (verdächtigen, beschuldigen); dat. person + acc. thing (vorwerfen, zutrauen); acc. person + preposition (bewegen zu, abhalten von, warnen vor). // Kişi ve şeyin durumları. // Padeži osobe i stvari.",
      [['Man verdächtigte die Kassiererin des Diebstahls und warf ihr Unehrlichkeit vor.', "The cashier was suspected of theft and accused of dishonesty. // Kasiyerden hırsızlık şüphesiyle kuşkulanıldı ve sahtekârlıkla suçlandı. // Blagajnicu su sumnjičili za krađu i predbacivali joj nepoštenje."]]],
    v: [vb('verdächtigen', 'verdächtigt|verdächtigte|hat verdächtigt', "to suspect (jdn. + Gen.) // şüphelenmek // sumnjičiti"), vb('abhalten', 'hält ab|hielt ab|hat abgehalten', "to keep from, prevent (von) // alıkoymak // spriječiti|odvratiti", { id: 'abhalten-von' }), vb('zutrauen', 'traut zu|traute zu|hat zugetraut', "to believe sb. capable of (jdm. etw.) // birinin bir şeyi yapabileceğine inanmak // smatrati sposobnim"), vb('ersparen', 'erspart|ersparte|hat erspart', "to spare (jdm. etw.) // esirgemek, kurtarmak // poštedjeti")],
    x: [
      Z('multiple_blanks', 'Das hätte ich ___ nie zugetraut! Erspar ___ bitte die Details.', [['dir', ['dir', 'dich', 'deiner']], ['mir', ['mir', 'mich', 'meiner']]]),
      C('case_selection', 'Die Polizei verdächtigt ___ des Betrugs.', ['den Geschäftsführer', 'dem Geschäftsführer', 'des Geschäftsführers'], 0),
      I('complete_sentence', 'Ergänzen Sie die Präposition: Nichts konnte sie ___ abhalten, weiterzumachen.', ['davon']),
      M('word_matching', [['jdn. warnen', 'vor + Dat.'], ['jdn. bewegen', 'zu + Dat.'], ['jdn. hindern', 'an + Dat.'], ['jdn. beneiden', 'um + Akk.']]),
    ],
  },
  4: {
    i: "Listening: the conformity experiment – how group pressure works. // Dinleme: uyum deneyi – grup baskısı nasıl işler. // Slušanje: eksperiment konformizma – kako djeluje pritisak grupe.",
    v: [n('Gruppendruck', 'm', '(kein Plural)', "peer/group pressure // grup baskısı // pritisak grupe"), n('Konformität', 'f', '(kein Plural)', "conformity // uyumculuk // konformizam"), n('Versuchsleiter', 'm', 'die Versuchsleiter', "experimenter // deney yöneticisi // voditelj eksperimenta")],
    r: 'gruppenzwang',
    d: dl("Das Konformitätsexperiment // Uyum deneyi // Eksperiment konformizma", "Part of a fictional radio science show explaining Solomon Asch's experiments. // Solomon Asch'ın deneylerini anlatan (kurgusal) bir radyo bilim programından bölüm. // Dio (izmišljene) radijske naučne emisije koja objašnjava eksperimente Solomona Ascha.", [
      ['Moderator', 'In den 1950er-Jahren führte der Psychologe Solomon Asch in den USA ein Experiment durch, das bis heute zitiert wird. Wie lief das ab?', "In the 1950s the psychologist Solomon Asch carried out an experiment in the USA that is still cited today. How did it work? // 1950'lerde psikolog Solomon Asch ABD'de bugün hâlâ alıntılanan bir deney yaptı. Nasıl işliyordu? // Pedesetih godina psiholog Solomon Asch proveo je u SAD-u eksperiment koji se i danas citira. Kako je tekao?"],
      ['Expertin', 'Ganz einfach: Eine Gruppe sollte vergleichen, welche von drei Linien genauso lang ist wie eine Referenzlinie. Die Aufgabe war eindeutig. Aber nur eine Person in der Gruppe war eine echte Versuchsperson – alle anderen waren eingeweiht und gaben bei bestimmten Durchgängen absichtlich die falsche Antwort.', "Quite simple: a group was to compare which of three lines was the same length as a reference line. The task was unambiguous. But only one person in the group was a real participant – all the others were in on it and deliberately gave the wrong answer in certain rounds. // Çok basit: Bir grup, üç çizgiden hangisinin referans çizgiyle aynı uzunlukta olduğunu karşılaştıracaktı. Görev açıktı. Ama gruptaki yalnızca bir kişi gerçek katılımcıydı – diğerleri durumdan haberdardı ve bazı turlarda bilerek yanlış cevap verdi. // Sasvim jednostavno: grupa je trebala uporediti koja je od tri linije iste dužine kao referentna. Zadatak je bio jednoznačan. Ali samo je jedna osoba u grupi bila pravi ispitanik – svi ostali su bili upućeni i u određenim krugovima namjerno davali pogrešan odgovor."],
      ['Moderator', 'Und die echte Versuchsperson?', "And the real participant? // Peki gerçek katılımcı? // A pravi ispitanik?"],
      ['Expertin', 'Ein erheblicher Teil der Antworten passte sich der falschen Mehrheit an – und die meisten Versuchspersonen taten das mindestens einmal. Viele sagten hinterher, sie hätten gezweifelt, aber nicht als Einzige abweichen wollen.', "A considerable share of answers conformed to the wrong majority – and most participants did so at least once. Many said afterwards that they had had doubts but didn't want to be the only one to deviate. // Yanıtların önemli bir kısmı yanlış çoğunluğa uydu – ve katılımcıların çoğu en az bir kez böyle yaptı. Birçoğu sonradan şüphe duyduklarını ama tek aykırı kişi olmak istemediklerini söyledi. // Znatan dio odgovora prilagodio se pogrešnoj većini – a većina ispitanika to je uradila barem jednom. Mnogi su poslije rekli da su sumnjali, ali nisu htjeli biti jedini koji odstupa."],
      ['Moderator', 'Gab es etwas, das sie davor bewahrt hat?', "Was there anything that protected them from it? // Onları bundan koruyan bir şey var mıydı? // Je li ih nešto od toga zaštitilo?"],
      ['Expertin', 'Ja, und das ist die gute Nachricht: Sobald nur eine andere Person in der Gruppe die richtige Antwort gab, sank die Anpassung deutlich. Ein einziger Verbündeter genügt, um Menschen zu ermutigen, bei ihrer eigenen Wahrnehmung zu bleiben.', "Yes, and that's the good news: as soon as just one other person in the group gave the right answer, conformity dropped markedly. A single ally is enough to encourage people to stick to their own perception. // Evet, iyi haber de bu: Gruptan yalnızca bir kişi doğru cevabı verdiği anda uyum belirgin biçimde azaldı. Tek bir müttefik, insanları kendi algılarına bağlı kalmaya cesaretlendirmeye yeter. // Da, i to je dobra vijest: čim je samo još jedna osoba u grupi dala tačan odgovor, prilagođavanje je znatno opalo. Jedan jedini saveznik dovoljan je da ohrabri ljude da ostanu pri vlastitoj percepciji."],
    ]),
    x: [
      C('extended_listening', 'Warum war die Aufgabe im Experiment besonders aufschlussreich?', ['Sie war eindeutig – Abweichungen ließen sich also nur durch Gruppendruck erklären.', 'Sie war sehr schwer.', 'Sie dauerte mehrere Tage.'], 0),
      C('extended_listening', 'Was verringerte die Anpassung deutlich?', ['eine einzige weitere Person, die richtig antwortete', 'Geld als Belohnung', 'eine längere Pause'], 0),
      C('speaker_intention', 'Warum nennt die Expertin das Ergebnis mit dem Verbündeten „die gute Nachricht“?', ['Es zeigt, dass schon eine abweichende Stimme anderen Mut machen kann.', 'Weil das Experiment dann vorbei war.', 'Weil die Versuchspersonen Geld bekamen.'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Ein einziger Verbündeter genügt.'], { audio: 'Ein einziger Verbündeter genügt.' }),
    ],
  },
  5: {
    i: "Nouns with prepositions: die Angst vor, das Interesse an, der Verzicht auf. // Edatlı adlar. // Imenice s prijedlozima.",
    g: ['de-g-case-government-advanced', "Nouns usually keep the verb's preposition (verzichten auf → Verzicht auf), but note: sich interessieren für → Interesse an; kritisieren → Kritik an; hoffen auf → Hoffnung auf. // Adlar çoğunlukla fiilin edatını korur; istisnalara dikkat. // Imenice obično zadržavaju prijedlog glagola; pazite na izuzetke.",
      [['Der Verzicht auf Zucker fiel ihm schwerer als die Teilnahme am Marathon.', "Giving up sugar was harder for him than taking part in the marathon. // Şekerden vazgeçmek ona maratona katılmaktan daha zor geldi. // Odricanje od šećera bilo mu je teže od učešća na maratonu."]]],
    v: [n('Teilnahme', 'f', '(kein Plural)', "participation // katılım // učešće", { id: 'teilnahme-an' }), n('Sehnsucht', 'f', 'die Sehnsüchte', "longing (nach) // özlem // čežnja")],
    r: 'verzicht-auf forderung-nach abstieg',
    x: [
      Z('multiple_blanks', 'Das Interesse ___ Achtsamkeit wächst, ebenso die Kritik ___ teuren Kursen. Die Sehnsucht ___ Ruhe ist groß.', [['an', ['an', 'für', 'über']], ['an', ['an', 'über', 'gegen']], ['nach', ['nach', 'auf', 'für']]]),
      I('sentence_transformation', 'Nominalisieren Sie: Viele fürchten sich vor Veränderungen. → Die Furcht …', ['Die Furcht vor Veränderungen']),
      C('correct_sentence_selection', 'Welche Verbindung ist korrekt?', ['die Hoffnung auf Besserung', 'die Hoffnung an Besserung', 'die Hoffnung für Besserung'], 0),
      K('word_categorization', [['+ an', ['Interesse', 'Kritik', 'Teilnahme']], ['+ auf', ['Verzicht', 'Hoffnung', 'Anspruch']], ['+ vor', ['Angst', 'Furcht', 'Respekt']]]),
    ],
  },
  6: {
    i: "Dialogue: 'I want to stop at last' – strategies for breaking a habit. // Diyalog: 'Sonunda bırakmak istiyorum'. // Dijalog: 'Konačno želim prestati'.",
    v: [w('sich etwas abgewöhnen', 'phrase', "to break a habit, give sth. up // bir alışkanlığı bırakmak // odviknuti se od nečega", { id: 'sich-etwas-abgewoehnen' }), n('Ersatzhandlung', 'f', 'die Ersatzhandlungen', "substitute activity // ikame davranış // zamjenska radnja")],
    r: 'rueckfall ausloeser routine willenskraft abhalten-von',
    d: dl("Ich will endlich aufhören // Sonunda bırakmak istiyorum // Konačno želim prestati", "Two flatmates talk about giving up late-night phone use. // İki ev arkadaşı gece geç saatlerde telefon kullanımını bırakmayı konuşuyor. // Dvoje cimera razgovaraju o prestanku korištenja mobitela kasno noću.", [
      ['Jonas', 'Ich will mir endlich abgewöhnen, nachts stundenlang am Handy zu hängen. Ich schlafe kaum noch.', "I finally want to break the habit of spending hours on my phone at night. I hardly sleep any more. // Sonunda geceleri saatlerce telefona takılma alışkanlığını bırakmak istiyorum. Neredeyse hiç uyumuyorum. // Konačno želim da se odviknem od toga da noću satima visim na mobitelu. Skoro da i ne spavam."],
      ['Mira', 'Was ist denn der Auslöser? Wann greifst du danach?', "So what's the trigger? When do you reach for it? // Peki tetikleyici ne? Ne zaman eline alıyorsun? // A šta je okidač? Kad posegneš za njim?"],
      ['Jonas', 'Sobald ich im Bett liege. Eigentlich will ich nur kurz den Wecker stellen …', "As soon as I'm in bed. Actually I only want to set the alarm quickly … // Yatağa uzanır uzanmaz. Aslında sadece çalar saati kurmak istiyorum … // Čim legnem u krevet. Zapravo samo hoću brzo navijati alarm …"],
      ['Mira', 'Dann kauf dir einen richtigen Wecker und lass das Handy in der Küche. Was nicht neben dem Bett liegt, kann dich auch nicht davon abhalten zu schlafen.', "Then buy yourself a real alarm clock and leave the phone in the kitchen. What isn't next to the bed can't keep you from sleeping. // O zaman kendine gerçek bir çalar saat al ve telefonu mutfakta bırak. Yatağın yanında olmayan şey seni uyumaktan alıkoyamaz. // Onda kupi pravi budilnik i ostavi mobitel u kuhinji. Ono što nije pored kreveta ne može te ni spriječiti da spavaš."],
      ['Jonas', 'Und wenn ich dann wach liege und mich langweile?', "And if I then lie awake and get bored? // Peki ya uyanık yatıp sıkılırsam? // A ako onda ležim budan i dosađujem se?"],
      ['Mira', 'Brauchst du eine Ersatzhandlung. Ein Buch, ein Hörspiel mit Timer. Und wenn du doch mal rückfällig wirst – kein Drama. Ein Ausrutscher ist kein Scheitern.', "You need a substitute activity. A book, a radio play with a timer. And if you do relapse – no drama. A slip isn't failure. // Bir ikame davranışa ihtiyacın var. Bir kitap, zamanlayıcılı bir radyo oyunu. Ve yine de eski hâline dönersen – dram yok. Küçük bir kayma başarısızlık değildir. // Treba ti zamjenska radnja. Knjiga, radio-drama s tajmerom. A ako ipak recidiviraš – bez drame. Posrtaj nije neuspjeh."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist Jonas’ Auslöser?', ['Er nimmt das Handy, sobald er im Bett liegt, um den Wecker zu stellen.', 'Er kann nicht einschlafen, weil es laut ist.', 'Er arbeitet nachts.'], 0),
      C('dialogue_comprehension', 'Welche zwei Strategien schlägt Mira vor?', ['die Umgebung ändern und eine Ersatzhandlung finden', 'Schlaftabletten und Sport', 'das Handy verkaufen und umziehen'], 0),
      R('roleplay', "A friend wants to give up something (e.g. sugar, smoking, social media). Ask about triggers and suggest strategies, using precise verb government. // Bir arkadaşınız bir şeyi bırakmak istiyor. Tetikleyicileri sorun ve strateji önerin. // Prijatelj se želi odviknuti od nečega. Pitajte o okidačima i predložite strategije.", [
        ['Freundin', 'Ich schaffe es einfach nicht, weniger Süßes zu essen.', "I just can't manage to eat fewer sweets. // Bir türlü daha az tatlı yiyemiyorum. // Jednostavno ne uspijevam jesti manje slatkiša."],
        LT(['Wann bekommst du denn Lust darauf? Gibt es einen bestimmten Auslöser?', 'Dann iss halt weniger.', 'Ich esse auch gern Schokolade.'], 0),
        ['Freundin', 'Meistens nachmittags im Büro, wenn ich müde bin.', "Mostly in the afternoon at the office when I'm tired. // Çoğunlukla öğleden sonra ofiste, yorgunken. // Uglavnom popodne u kancelariji, kad sam umorna."],
        LT(['Vielleicht hält dich ein kurzer Spaziergang davon ab – und du hast eine Alternative zur Schokolade.', 'Hör auf zu arbeiten.', 'Das ist dein Problem.'], 0),
      ]),
    ],
  },
  7: {
    i: "Resilience and stress: talking about stress and coping. // Dayanıklılık ve stres: stres ve başa çıkma. // Otpornost i stres: govor o stresu i suočavanju.",
    v: [
      n('Resilienz', 'f', '(kein Plural)', "resilience // psikolojik dayanıklılık // otpornost|rezilijencija"),
      n('Bewältigungsstrategie', 'f', 'die Bewältigungsstrategien', "coping strategy // başa çıkma stratejisi // strategija suočavanja"),
      n('Stressor', 'm', 'die Stressoren', "stressor // stres etkeni // stresor"),
      w('belastbar', 'adjective', "resilient, able to cope with pressure // dayanıklı, strese dayanabilen // otporan na opterećenje"),
      n('Überforderung', 'f', 'die Überforderungen', "being overwhelmed // aşırı yüklenme // preopterećenost"),
      w('abschalten', 'verb', "to switch off, unwind // kafayı dinlemek // isključiti se|opustiti se", { id: 'abschalten-entspannen' }),
    ],
    r: 'gewohnheit routine',
    s: [
      s('Resilienz ist keine angeborene Eigenschaft, sondern lässt sich zum Teil trainieren.', "Resilience isn't an innate trait but can partly be trained. // Dayanıklılık doğuştan bir özellik değil, kısmen geliştirilebilir. // Otpornost nije urođena osobina, nego se dijelom može trenirati.", 'Resilienz'),
      s('Ständige Erreichbarkeit ist für viele ein zentraler Stressor.', "Being constantly reachable is a key stressor for many. // Sürekli ulaşılabilir olmak birçokları için önemli bir stres etkenidir. // Stalna dostupnost za mnoge je ključni stresor.", 'Stressor'),
    ],
    x: [
      M('definition_matching', [['die Resilienz', 'psychische Widerstandskraft in Krisen'], ['der Stressor', 'Faktor, der Stress auslöst'], ['die Überforderung', 'Zustand, in dem Anforderungen zu groß sind'], ['abschalten', 'sich innerlich von der Arbeit lösen']]),
      K('word_categorization', [['hilfreiche Bewältigungsstrategien', ['Bewegung', 'mit Freunden sprechen', 'Prioritäten setzen']], ['eher schädliche Strategien', ['Probleme verdrängen', 'mehr Alkohol trinken', 'Schlaf reduzieren']]]),
      P('answer_spoken_question', { q: 'Was hilft Ihnen persönlich, nach einem stressigen Tag abzuschalten? Nennen Sie zwei Strategien und begründen Sie sie.', model: 'Mir hilft vor allem Bewegung. Wenn ich nach der Arbeit eine halbe Stunde laufe, bin ich danach viel ruhiger, weil ich nicht mehr grüble. Außerdem habe ich mir angewöhnt, abends keine beruflichen Mails mehr zu lesen. Am Anfang war das schwer, aber inzwischen merke ich, dass ich besser schlafe.' }),
    ],
  },
  8: {
    i: "Culture: nudging – gentle pressure? Behavioural economics in policy. // Kültür: dürtme – nazik zorlama mı? // Kultura: nudging – blaga prisila?",
    c: "Opt-in vs. opt-out is debated in Germany, e.g. for organ donation: in 2020 the Bundestag decided against an opt-out ('Widerspruchslösung') and for strengthening the decision-based model. // Almanya'da organ bağışında karşı çıkma çözümü 2020'de reddedildi. // U Njemačkoj je 2020. odbijeno rješenje s izričitim protivljenjem za doniranje organa.",
    v: [n('Anreiz', 'm', 'die Anreize', "incentive // teşvik // poticaj"), n('Verhaltensökonomie', 'f', '(kein Plural)', "behavioural economics // davranışsal iktisat // bihevioralna ekonomija"), n('Voreinstellung', 'f', 'die Voreinstellungen', "default setting // varsayılan ayar // zadana postavka"), w('bevormunden', 'verb', "to patronise, treat paternalistically // vesayet altına almak // tutorisati|odlučivati umjesto nekoga")],
    rd: rd('Nudging – sanfter Zwang?', 'culture', `
In einer Kantine steht das Obst auf Augenhöhe, die Süßigkeiten ganz unten. Auf der Stromrechnung steht, wie viel die Nachbarn im Schnitt verbrauchen. Bei der Altersvorsorge ist man automatisch angemeldet, kann aber jederzeit austreten. All das sind Beispiele für „Nudging“ – vom englischen „nudge“, einem sanften Stups.

Bekannt wurde das Konzept durch das gleichnamige Buch des Ökonomen Richard Thaler und des Juristen Cass Sunstein aus dem Jahr 2008. Thaler erhielt 2017 den Wirtschaftsnobelpreis, unter anderem für seine Beiträge zur Verhaltensökonomie. Die Grundidee: Menschen entscheiden nicht immer rational, sondern lassen sich von der Art beeinflussen, wie Optionen präsentiert werden. Besonders wirksam sind Voreinstellungen, weil viele Menschen einfach bei dem bleiben, was vorgegeben ist. Statt mit Verboten oder finanziellen Anreizen zu arbeiten, könne man die „Entscheidungsarchitektur“ so gestalten, dass gute Entscheidungen leichter fallen – ohne Wahlmöglichkeiten wegzunehmen.

Auch Regierungen in Europa haben solche Ansätze getestet; im Bundeskanzleramt beschäftigte sich ab 2015 eine Arbeitsgruppe damit, wie staatliche Angebote verständlicher und wirksamer werden können. Ein in Deutschland intensiv diskutiertes Beispiel ist die Organspende: Sollte jeder automatisch Spender sein, solange er nicht widerspricht? Der Bundestag entschied sich 2020 dagegen.

Kritiker sehen im Nudging eine subtile Form der Bevormundung: Wer bestimmt, was eine „gute“ Entscheidung ist? Und wie transparent sind die Methoden? Befürworter halten dagegen, dass es keine neutrale Präsentation gibt – irgendwo muss das Obst ja stehen. Dann solle es lieber dort stehen, wo es den Menschen nützt.`,
      [['auf Augenhöhe', "at eye level // göz hizasında // u visini očiju"], ['der Stups', "nudge, poke // dürtme // gurkanje|blagi udarac"], ['die Altersvorsorge', "retirement provision // emeklilik birikimi // penzijska štednja"], ['widersprechen', "to object, opt out // itiraz etmek // usprotiviti se"]],
      [
        q('main_idea', 'Was ist Nudging laut Text?', ['die Gestaltung von Entscheidungssituationen, die bestimmte Entscheidungen erleichtert, ohne sie zu erzwingen', 'ein Verbot ungesunder Lebensmittel', 'eine neue Steuer'], 0),
        q('specific_information', 'Warum sind Voreinstellungen besonders wirksam?', ['Viele Menschen bleiben einfach bei dem, was vorgegeben ist.', 'Sie sind gesetzlich vorgeschrieben.', 'Sie kosten nichts.'], 0),
        q('mc_comprehension', 'Welches Argument bringen Befürworter gegen den Vorwurf der Bevormundung?', ['Es gibt keine neutrale Präsentation von Optionen.', 'Menschen entscheiden immer rational.', 'Nudging ist geheim.'], 0),
        TF('Der Bundestag führte 2020 die Widerspruchslösung bei der Organspende ein.', false),
      ]),
    x: [
      W('argument', "Is nudging legitimate for the state? Write 120–160 words presenting both views and your position. Use at least three expressions with fixed government (e.g. jdn. zu etw. bewegen, jdn. vor etw. bewahren, Kritik an). // Devletin dürtme yöntemleri meşru mu? 120–160 sözcük. // Je li nudging legitiman za državu? 120–160 riječi.", 120, 160, ['structure', 'grammar', 'coherence', 'task'],
        'Darf der Staat seine Bürger mit Nudges zu besseren Entscheidungen bewegen? Befürworter betonen, dass Nudging niemandem etwas verbietet. Wer zur Altersvorsorge automatisch angemeldet wird, kann jederzeit austreten, wird aber vor späterer Altersarmut eher bewahrt. Außerdem gebe es keine neutrale Gestaltung: Irgendeine Voreinstellung existiert immer.\n\nDie Kritik an diesem Konzept richtet sich vor allem gegen die mangelnde Transparenz. Wer nicht merkt, dass er beeinflusst wird, kann sich auch nicht dagegen wehren. Zudem stellt sich die Frage, wer darüber entscheidet, was für andere gut ist.\n\nIch halte Nudging für legitim, wenn es offen kommuniziert wird und Ziele verfolgt, über die ein breiter gesellschaftlicher Konsens besteht – etwa Gesundheit oder Vorsorge. Bei umstrittenen Fragen sollte der Staat dagegen auf Information und offene Debatte setzen.',
        ["both views // iki görüş // oba stava", "own position // kendi görüş // vlastiti stav", "three fixed government expressions // üç sabit yönetimli ifade // tri izraza s fiksnom rekcijom"]),
    ],
  },
  9: {
    i: "Writing: a reflective report on a behaviour change. // Yazma: bir davranış değişikliği hakkında düşünsel rapor. // Pisanje: refleksivni izvještaj o promjeni ponašanja.",
    g: ['de-g-case-government-advanced', "Reflective reports use verbs with complex government: sich an etw. gewöhnen, jdn. zu etw. motivieren, sich einer Sache bewusst werden, auf etw. verzichten. // Düşünsel raporlarda karmaşık yönetimli fiiller. // Refleksivni izvještaji koriste glagole sa složenom rekcijom.",
      [['Erst nach zwei Wochen wurde ich mir meiner Gewohnheit wirklich bewusst.', "Only after two weeks did I really become aware of my habit. // Ancak iki hafta sonra alışkanlığımın gerçekten farkına vardım. // Tek nakon dvije sedmice zaista sam postao svjestan svoje navike."]]],
    v: [n('Erfahrungsbericht', 'm', 'die Erfahrungsberichte', "experience report, testimonial // deneyim raporu // izvještaj o iskustvu"), w('sich einer Sache bewusst werden', 'phrase', "to become aware of sth. // bir şeyin farkına varmak // postati svjestan nečega", { id: 'sich-einer-sache-bewusst-werden' })],
    r: 'gewohnheit ausloeser rueckfall beharrlich verhaltensaenderung sich-etwas-abgewoehnen',
    x: [
      W('essay', "Write a reflective report (200–250 words) on a behaviour change you tried (real or imagined): starting point and trigger, strategies, setbacks, what you learned. Use at least five constructions with fixed government (e.g. sich gewöhnen an, jdn. abhalten von, verzichten auf, sich einer Sache bewusst werden, Interesse an). // Denediğiniz bir davranış değişikliği hakkında düşünsel bir rapor yazın (200–250 sözcük). En az beş sabit yönetimli yapı. // Napišite refleksivni izvještaj (200–250 riječi) o promjeni ponašanja. Barem pet konstrukcija s fiksnom rekcijom.", 200, 250, ['structure', 'grammar', 'vocabulary', 'coherence', 'task'],
        'Vier Wochen ohne Aufzug – ein Erfahrungsbericht\n\nIm Frühjahr wurde mir bewusst, dass ich mich kaum noch bewege. Ich arbeite im siebten Stock, und der Aufzug war längst zur Gewohnheit geworden. Ich beschloss deshalb, vier Wochen lang auf den Aufzug zu verzichten.\n\nDer Auslöser für die alte Gewohnheit war eindeutig: Ich betrat das Gebäude, sah den Aufzug und drückte automatisch auf den Knopf. Um mich davon abzuhalten, klebte ich mir einen Zettel aufs Handy: „Treppe!“ Außerdem bat ich eine Kollegin um Unterstützung; wir gingen morgens gemeinsam hoch.\n\nDie erste Woche war anstrengender als erwartet. Mehrmals war ich kurz davor, aufzugeben, und an einem Regentag mit schwerer Tasche wurde ich tatsächlich rückfällig. Statt mir das vorzuwerfen, versuchte ich, den Ausrutscher nicht als Scheitern zu deuten.\n\nNach etwa drei Wochen hatte ich mich an die Treppe gewöhnt. Ich kam weniger außer Atem an, und mein Interesse an weiteren kleinen Veränderungen wuchs: Inzwischen fahre ich auch öfter mit dem Rad.\n\nGelernt habe ich vor allem, dass Willenskraft allein nicht reicht. Entscheidend war, den Auslöser zu erkennen und die Umgebung so zu gestalten, dass die neue Gewohnheit leichter fällt als die alte. Die Unterstützung meiner Kollegin hat mich mehr motiviert als jeder gute Vorsatz.',
        ["starting point and trigger // başlangıç ve tetikleyici // polazište i okidač", "strategies and setbacks // stratejiler ve aksilikler // strategije i neuspjesi", "five fixed-government constructions // beş sabit yönetimli yapı // pet konstrukcija s fiksnom rekcijom", "reflection // değerlendirme // refleksija"]),
    ],
  },
  10: {
    i: "Review: behaviour, motivation and case government. // Tekrar: davranış, motivasyon ve durum yönetimi. // Ponavljanje: ponašanje, motivacija i rekcija.",
    g: ['de-g-verbs-with-prepositions', "Verbs with fixed prepositions + prepositional adverbs (darauf, daran, davon) as placeholders for clauses. // Sabit edatlı fiiller ve yer tutucu edat zarfları. // Glagoli s fiksnim prijedlozima i prijedložni prilozi.",
      [['Ich habe mich noch nicht daran gewöhnt, ohne Handy einzuschlafen.', "I haven't got used to falling asleep without my phone yet. // Telefonsuz uykuya dalmaya henüz alışmadım. // Još se nisam navikao da zaspem bez mobitela."]]],
    r: 'antrieb belohnung ausloeser willenskraft intrinsisch extrinsisch rueckfall verdaechtigen zutrauen gruppendruck konformitaet resilienz stressor belastbar anreiz voreinstellung',
    x: [
      Z('multiple_blanks', 'Sie hat ihn ___ überredet, mitzukommen. Er war sich ___ Risikos nicht bewusst.', [['dazu', ['dazu', 'darauf', 'davon']], ['des', ['des', 'dem', 'das']]]),
      I('grammar_correction', 'Korrigieren Sie: Sein Interesse für Psychologie ist groß.', ['Sein Interesse an Psychologie ist groß.', 'Sein Interesse an der Psychologie ist groß.']),
      C('case_selection', 'Niemand hätte ___ das zugetraut.', ['ihr', 'sie', 'ihrer'], 0),
      M('definition_matching', [['die Konformität', 'Anpassung an die Gruppe'], ['die Voreinstellung', 'Option, die gilt, wenn man nichts ändert'], ['belastbar', 'kann viel Druck aushalten'], ['extrinsisch', 'von außen motiviert']]),
      C('antonym_selection', 'Was ist das Gegenteil von „intrinsisch“?', ['extrinsisch', 'beharrlich', 'belastbar'], 0),
    ],
  },
};
