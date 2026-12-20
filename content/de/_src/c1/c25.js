const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Study, evidence, uncertainty: the vocabulary of science communication. // Çalışma, kanıt, belirsizlik: bilim iletişiminin sözcükleri. // Studija, dokazi, nesigurnost: vokabular naučne komunikacije.",
    v: [
      n('Evidenz', 'f', '(kein Plural)', "evidence (scientific) // kanıt (bilimsel) // dokazi (naučni)"),
      n('Unsicherheit', 'f', 'die Unsicherheiten', "uncertainty // belirsizlik // nesigurnost", { id: 'unsicherheit-wissenschaft' }),
      n('Kausalität', 'f', 'die Kausalitäten', "causality // nedensellik // kauzalnost"),
      n('Kontrollgruppe', 'f', 'die Kontrollgruppen', "control group // kontrol grubu // kontrolna grupa"),
      n('Begutachtung', 'f', 'die Begutachtungen', "peer review, assessment // hakem değerlendirmesi // recenzija|stručna ocjena"),
      n('Forschungsstand', 'm', '(kein Plural)', "state of research // araştırmanın mevcut durumu // stanje istraživanja"),
      n('Placebo', 'n', 'die Placebos', "placebo // plasebo // placebo"),
      w('repräsentativ', 'adjective', "representative // temsili // reprezentativan"),
    ],
    r: 'studie stichprobe korrelation fachzeitschrift',
    s: [
      s('Eine Korrelation ist noch keine Kausalität.', "A correlation is not yet causality. // Korelasyon henüz nedensellik değildir. // Korelacija još nije kauzalnost.", 'Kausalität'),
      s('Erst nach der Begutachtung durch unabhängige Fachleute wird die Studie in einer Fachzeitschrift veröffentlicht.', "Only after review by independent experts is the study published in a journal. // Çalışma ancak bağımsız uzmanların değerlendirmesinden sonra bir dergide yayımlanır. // Tek nakon recenzije nezavisnih stručnjaka studija se objavljuje u stručnom časopisu.", 'Begutachtung'),
    ],
    x: [
      M('definition_matching', [['die Kontrollgruppe', 'Gruppe, die keine Behandlung bekommt, zum Vergleich'], ['das Placebo', 'Scheinmedikament ohne Wirkstoff'], ['repräsentativ', 'die Stichprobe spiegelt die Gesamtbevölkerung wider'], ['der Forschungsstand', 'was man aktuell zu einem Thema weiß']]),
      C('scenario_decision', 'Eine Studie zeigt: Menschen, die viel Kaffee trinken, leben länger. Was folgt daraus?', ['Es gibt einen Zusammenhang, aber noch keinen Beweis für Kausalität.', 'Kaffee verlängert sicher das Leben.', 'Die Studie ist falsch.'], 0),
      K('word_categorization', [['erhöht die Aussagekraft', ['große Stichprobe', 'Kontrollgruppe', 'unabhängige Begutachtung']], ['schwächt die Aussagekraft', ['nur zehn Teilnehmende', 'keine Vergleichsgruppe', 'vom Hersteller bezahlt und nicht offengelegt']]]),
    ],
  },
  2: {
    i: "Reading: what we know about sleep – and what we don't. // Okuma: Uyku hakkında bildiklerimiz ve bilmediklerimiz. // Čitanje: šta znamo o snu – a šta ne.",
    g: ['de-g-hedging-academic', "Popular science marks certainty: gilt als gesichert, deutet darauf hin, ist umstritten, lässt sich nicht ausschließen. // Kesinlik derecelerini işaretlemek. // Označavanje stepena sigurnosti.",
      [['Als gesichert gilt, dass Schlaf für das Gedächtnis wichtig ist.', "It is considered certain that sleep is important for memory. // Uykunun bellek için önemli olduğu kesin kabul ediliyor. // Smatra se sigurnim da je san važan za pamćenje."]]],
    v: [n('Tiefschlaf', 'm', '(kein Plural)', "deep sleep // derin uyku // duboki san"), n('Schlafphase', 'f', 'die Schlafphasen', "sleep stage // uyku evresi // faza sna"), w('gesichert', 'adjective', "established, certain // kesinleşmiş // utvrđen|siguran")],
    r: 'evidenz forschungsstand',
    rd: rd('Was wir über Schlaf wissen – und was nicht', 'article', `
Wir verbringen rund ein Drittel unseres Lebens im Schlaf. Trotzdem ist die Frage, wozu wir eigentlich schlafen, bis heute nicht vollständig beantwortet. Ein Blick auf den Forschungsstand zeigt, wie unterschiedlich gesichert verschiedene Erkenntnisse sind.

Als weitgehend gesichert gilt, dass Schlaf in mehreren Phasen verläuft, die sich im Lauf der Nacht mehrfach wiederholen: Leichtschlaf, Tiefschlaf und REM-Schlaf, in dem wir besonders lebhaft träumen. Gut belegt ist auch, dass chronischer Schlafmangel Konzentration und Reaktionsfähigkeit beeinträchtigt. Fachgesellschaften empfehlen Erwachsenen deshalb meist sieben bis neun Stunden Schlaf pro Nacht – wobei der individuelle Bedarf schwankt.

Weniger eindeutig ist die Lage bei vielen Detailfragen. Es deutet einiges darauf hin, dass im Tiefschlaf Gedächtnisinhalte gefestigt werden; wie genau dieser Prozess abläuft, ist jedoch Gegenstand laufender Forschung. Ebenso legen Studien nahe, dass dauerhafter Schlafmangel mit einem erhöhten Risiko für Übergewicht und Herz-Kreislauf-Erkrankungen zusammenhängt. Ob er diese Erkrankungen verursacht oder ob gemeinsame Faktoren – etwa Stress oder Schichtarbeit – dahinterstehen, lässt sich aus Beobachtungsstudien allein nicht sicher ableiten.

Umstritten sind schließlich manche populären Behauptungen. Dass das blaue Licht von Bildschirmen den Schlaf massiv störe, wird häufig wiederholt; neuere Untersuchungen deuten allerdings darauf hin, dass der Effekt eher klein sein dürfte und der Inhalt – spannende Serien, aufregende Nachrichten – womöglich eine größere Rolle spielt.

Für Leserinnen und Leser heißt das: Nicht jede Schlagzeile über Schlaf beruht auf gleich starker Evidenz. Es lohnt sich, auf Formulierungen wie „gilt als belegt“, „deutet darauf hin“ oder „ist umstritten“ zu achten.`,
      [['beeinträchtigen', "to impair // bozmak, olumsuz etkilemek // narušiti|umanjiti"], ['festigen', "to consolidate // pekiştirmek // učvrstiti"], ['die Beobachtungsstudie', "observational study // gözlemsel çalışma // opservacijska studija"], ['ableiten', "to derive, infer // çıkarmak // izvesti (zaključak)"], ['womöglich', "possibly // belki de // možda"]],
      [
        q('main_idea', 'Was ist das Ziel des Textes?', ['zu zeigen, wie gesichert verschiedene Erkenntnisse über Schlaf sind', 'Schlaftabletten zu empfehlen', 'die Geschichte der Schlafforschung zu erzählen'], 0),
        q('specific_information', 'Wie viele Stunden Schlaf empfehlen Fachgesellschaften Erwachsenen meist?', ['sieben bis neun Stunden', 'fünf Stunden', 'zehn bis zwölf Stunden'], 0),
        q('mc_comprehension', 'Warum lässt sich nicht sicher sagen, dass Schlafmangel Übergewicht verursacht?', ['Beobachtungsstudien zeigen Zusammenhänge, aber gemeinsame Faktoren könnten dahinterstehen.', 'Weil es keine Studien gibt.', 'Weil Schlafmangel gesund ist.'], 0),
        TF('Laut Text ist eindeutig bewiesen, dass blaues Licht den Schlaf massiv stört.', false),
        q('contextual_vocabulary', '„der Effekt dürfte eher klein sein“ bedeutet:', ['Der Effekt ist wahrscheinlich eher klein.', 'Der Effekt darf nicht groß sein.', 'Der Effekt ist sicher groß.'], 0),
      ]),
    x: [
      K('word_categorization', [['gesichert', ['Schlaf verläuft in Phasen.', 'Schlafmangel beeinträchtigt die Konzentration.']], ['wahrscheinlich / Hinweise', ['Im Tiefschlaf werden Erinnerungen gefestigt.', 'Schlafmangel hängt mit Übergewicht zusammen.']], ['umstritten', ['Blaues Licht stört den Schlaf massiv.']]]),
    ],
  },
  3: {
    i: "Hedging devices: Es deutet einiges darauf hin, dass … // Temkin ifadeleri. // Izrazi ograđivanja.",
    g: ['de-g-hedging-academic', "Hedge according to evidence: es ist anzunehmen, dass; es deutet darauf hin; die Daten legen nahe; dürfte; möglicherweise; nach bisherigem Kenntnisstand. // Kanıta göre temkin. // Ograđivanje prema dokazima.",
      [['Nach bisherigem Kenntnisstand dürfte der Effekt bei Kindern geringer sein.', "According to current knowledge, the effect is likely to be smaller in children. // Mevcut bilgilere göre etki çocuklarda muhtemelen daha küçüktür. // Prema dosadašnjim saznanjima, efekat je kod djece vjerovatno manji."]]],
    v: [w('nach bisherigem Kenntnisstand', 'phrase', "according to current knowledge // mevcut bilgilere göre // prema dosadašnjim saznanjima", { id: 'nach-bisherigem-kenntnisstand' }), w('nahelegen', 'verb', "to suggest // düşündürmek, işaret etmek // sugerisati"), w('voreilig', 'adjective', "premature, hasty // aceleci // preuranjen|ishitren")],
    x: [
      I('sentence_transformation', 'Vorsichtiger formulieren mit „Es ist anzunehmen, dass …“: Die Zahl der Fälle wird steigen.', ['Es ist anzunehmen, dass die Zahl der Fälle steigen wird.', 'Es ist anzunehmen, dass die Zahl der Fälle steigt.']),
      I('sentence_transformation', 'Mit „dürfte“: Wahrscheinlich liegt das am Wetter.', ['Das dürfte am Wetter liegen.']),
      C('correct_sentence_selection', 'Welche Formulierung passt zu einer einzigen kleinen Pilotstudie?', ['Erste Hinweise deuten darauf hin, dass …', 'Es ist eindeutig bewiesen, dass …', 'Zweifellos steht fest, dass …'], 0),
      Z('fill_blank', 'Es wäre ___, aus einer einzigen Studie allgemeine Empfehlungen abzuleiten.', [['voreilig', ['voreilig', 'gesichert', 'repräsentativ']]]),
    ],
  },
  4: {
    i: "Listening: at a science slam – an entertaining research talk (fictional). // Dinleme: bir bilim slam'inde. // Slušanje: na science slamu.",
    v: [n('Science Slam', 'm', 'die Science Slams', "science slam // bilim slam'i // naučni slam", { id: 'science-slam' }), n('Doktorandin', 'f', 'die Doktorandinnen', "doctoral student (female) // doktora öğrencisi (kadın) // doktorandica"), n('Pointe', 'f', 'die Pointen', "punchline // espri, vurucu son // poenta", { id: 'pointe-vortrag' })],
    r: 'kontrollgruppe evidenz',
    d: dl("Beim Science Slam // Bilim slam'inde // Na science slamu", "A fictional doctoral student presents her research on bees in ten minutes; the audience votes. // Kurgusal bir doktora öğrencisi arılar üzerine araştırmasını on dakikada sunuyor. // Izmišljena doktorandica za deset minuta predstavlja istraživanje o pčelama.", [
      ['Moderator', 'Und jetzt: Marta Kowalski, Doktorandin in Biologie, mit dem Thema „Warum Bienen Koffein mögen“!', "And now: Marta Kowalski, PhD student in biology, on 'Why bees like caffeine'! // Ve şimdi: biyoloji doktora öğrencisi Marta Kowalski, 'Arılar neden kafeini sever' konusuyla! // A sada: Marta Kowalski, doktorandica biologije, s temom 'Zašto pčele vole kofein'!"],
      ['Marta', 'Danke! Stellen Sie sich vor, Sie sind eine Biene. Sie haben ein Gehirn so groß wie ein Sesamkorn und müssen sich trotzdem merken, welche von tausend Blüten gerade Nektar hat. Klingt stressig? Ist es auch.', "Thanks! Imagine you're a bee. You have a brain the size of a sesame seed and still have to remember which of a thousand flowers has nectar right now. Sounds stressful? It is. // Teşekkürler! Bir arı olduğunuzu düşünün. Susam tanesi büyüklüğünde bir beyniniz var ve yine de bin çiçekten hangisinde şu an nektar olduğunu hatırlamanız gerekiyor. Stresli mi geliyor? Öyle. // Hvala! Zamislite da ste pčela. Imate mozak veličine zrna susama, a ipak morate zapamtiti koji od hiljadu cvjetova upravo ima nektar. Zvuči stresno? I jeste."],
      ['Marta', 'Manche Pflanzen, zum Beispiel Kaffee und Zitrusarten, haben winzige Mengen Koffein im Nektar. Wir haben Bienen im Labor trainiert – eine Gruppe mit Koffein, eine Kontrollgruppe ohne. Ergebnis: Die Koffein-Bienen erinnerten sich deutlich länger an den Duft der Blüte.', "Some plants, for example coffee and citrus species, have tiny amounts of caffeine in their nectar. We trained bees in the lab – one group with caffeine, a control group without. Result: the caffeine bees remembered the scent of the flower significantly longer. // Bazı bitkilerin, örneğin kahve ve narenciye türlerinin, nektarında çok az kafein var. Laboratuvarda arıları eğittik – bir grup kafeinli, bir kontrol grubu kafeinsiz. Sonuç: Kafeinli arılar çiçeğin kokusunu belirgin biçimde daha uzun hatırladı. // Neke biljke, npr. kafa i citrusi, imaju sićušne količine kofeina u nektaru. Trenirali smo pčele u laboratoriji – jedna grupa s kofeinom, kontrolna bez. Rezultat: pčele s kofeinom znatno su duže pamtile miris cvijeta."],
      ['Marta', 'Heißt das, die Pflanze manipuliert die Biene? Vielleicht. Es deutet einiges darauf hin, dass sie so öfter besucht wird. Aber Vorsicht: Im Labor ist nicht in der Wildnis. Und nein – das ist kein Beweis, dass Sie mit drei Espresso die Prüfung bestehen!', "Does that mean the plant manipulates the bee? Maybe. Some evidence suggests it gets visited more often that way. But careful: the lab isn't the wild. And no – this is no proof that you'll pass your exam with three espressos! // Bu, bitkinin arıyı manipüle ettiği anlamına mı geliyor? Belki. Bazı bulgular bu şekilde daha sık ziyaret edildiğine işaret ediyor. Ama dikkat: Laboratuvar doğa değildir. Ve hayır – üç espressoyla sınavı geçeceğinizin kanıtı değil bu! // Znači li to da biljka manipuliše pčelom? Možda. Ponešto ukazuje na to da je tako češće posjećuju. Ali oprez: laboratorija nije divljina. I ne – to nije dokaz da ćete s tri espressa položiti ispit!"],
      ['Publikum', '(Lachen, Applaus)', "(laughter, applause) // (kahkaha, alkış) // (smijeh, aplauz)"],
    ]),
    x: [
      C('extended_listening', 'Was war das Ergebnis des Experiments?', ['Bienen mit Koffein erinnerten sich länger an den Blütenduft.', 'Bienen mögen kein Koffein.', 'Koffein macht Bienen aggressiv.'], 0),
      C('extended_listening', 'Welche Einschränkung nennt Marta?', ['Laborergebnisse lassen sich nicht direkt auf die Wildnis übertragen.', 'Die Kontrollgruppe war zu groß.', 'Die Bienen waren krank.'], 0),
      C('speaker_intention', 'Warum macht Marta den Witz mit den drei Espresso?', ['Sie warnt humorvoll vor voreiligen Übertragungen auf Menschen.', 'Sie empfiehlt Kaffee vor Prüfungen.', 'Sie verkauft Kaffee.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Im Labor ist nicht in der Wildnis.'], { audio: 'Im Labor ist nicht in der Wildnis.' }),
    ],
  },
  5: {
    i: "Distancing from sources: Den Autoren zufolge …; angeblich, vermeintlich. // Kaynaklardan mesafe koymak. // Distanciranje od izvora.",
    g: ['de-g-hedging-academic', "Mark reported information: zufolge, laut, nach Angaben, Konjunktiv I; angeblich (claim, doubt), vermeintlich (believed but false), offenbar (apparently). // Aktarılan bilgiyi işaretlemek. // Označavanje prenesenih informacija.",
      [['Den Autoren zufolge sei der Effekt klein, aber messbar.', "According to the authors, the effect is small but measurable. // Yazarlara göre etki küçük ama ölçülebilir. // Prema autorima, efekat je malen, ali mjerljiv."]]],
    v: [w('vermeintlich', 'adjective', "supposed, alleged (but wrong) // sözde, sanılan // tobožnji|navodni"), w('offenbar', 'adverb', "apparently // anlaşılan, görünüşe göre // očito|izgleda")],
    r: 'angeblich mutmasslich',
    x: [
      Z('multiple_blanks', 'Das ___ Superfood erwies sich als ganz normales Obst. ___ hatten die Hersteller die Studie selbst bezahlt.', [['vermeintliche', ['vermeintliche', 'nachweisliche', 'gesicherte']], ['Offenbar', ['Offenbar', 'Zweifellos', 'Vermeintlich']]]),
      I('sentence_transformation', 'Mit „zufolge“ und Konjunktiv I: Die Forscherinnen sagen: „Die Methode ist zuverlässig.“', ['Den Forscherinnen zufolge sei die Methode zuverlässig.', 'Den Forscherinnen zufolge ist die Methode zuverlässig.']),
      M('word_matching', [['angeblich', 'jemand behauptet es, aber es ist fraglich'], ['vermeintlich', 'man glaubte es, aber es stimmt nicht'], ['offenbar', 'so scheint es nach den Anzeichen'], ['nachweislich', 'es ist belegt']]),
      C('correct_sentence_selection', 'Welcher Satz drückt Zweifel an einer Behauptung aus?', ['Das Mittel soll angeblich gegen Erkältungen helfen.', 'Das Mittel hilft nachweislich gegen Erkältungen.', 'Das Mittel hilft gegen Erkältungen.'], 0),
    ],
  },
  6: {
    i: "Dialogue: And what exactly do you research? Explaining research simply to a layperson. // Diyalog: Peki sen tam olarak ne araştırıyorsun? // Dijalog: A šta tačno istražuješ?",
    v: [n('Fachjargon', 'm', '(kein Plural)', "jargon // uzmanlık jargonu // stručni žargon"), n('Grundlagenforschung', 'f', '(kein Plural)', "basic research // temel araştırma // fundamentalno istraživanje"), w('auf den Punkt bringen', 'phrase', "to get to the point // sadede gelmek // svesti na suštinu", { id: 'auf-den-punkt-bringen' })],
    r: 'laie vereinfachen veranschaulichen',
    d: dl("Und was genau erforschst du? // Peki sen tam olarak ne araştırıyorsun? // A šta tačno istražuješ?", "At a family party, Amir (a materials scientist) tries to explain his research to his aunt. // Bir aile toplantısında malzeme bilimci Amir araştırmasını teyzesine anlatmaya çalışıyor. // Na porodičnom okupljanju Amir (naučnik za materijale) pokušava tetki objasniti svoje istraživanje.", [
      ['Tante', 'Amir, du bist doch jetzt Doktor. Was machst du da eigentlich den ganzen Tag?', "Amir, you're a doctor now. What do you actually do all day? // Amir, artık doktorsun ya. Bütün gün aslında ne yapıyorsun? // Amire, sad si doktor. Šta ti zapravo radiš cijeli dan?"],
      ['Amir', 'Ich untersuche die Grenzflächenenergie von Perowskit-Dünnschichten … okay, anders. Kennst du Solarzellen auf Dächern?', "I study the interfacial energy of perovskite thin films … OK, differently. You know solar cells on roofs? // Perovskit ince filmlerin arayüz enerjisini inceliyorum … tamam, başka türlü anlatayım. Çatılardaki güneş panellerini biliyor musun? // Istražujem energiju granične površine perovskitnih tankih slojeva … dobro, drugačije. Znaš solarne ćelije na krovovima?"],
      ['Tante', 'Natürlich, der Nachbar hat welche.', "Of course, the neighbour has some. // Tabii, komşuda var. // Naravno, komšija ih ima."],
      ['Amir', 'Die meisten sind aus Silizium. Ich arbeite an einem anderen Material, das man vielleicht einmal wie Farbe auf Folien drucken kann. Das wäre billiger und leichter. Das Problem: Es geht noch zu schnell kaputt – ungefähr wie ein Keks, der an der Luft weich wird. Ich versuche herauszufinden, warum.', "Most are made of silicon. I work on another material that might one day be printed onto films like paint. That would be cheaper and lighter. The problem: it still breaks down too quickly – a bit like a biscuit going soft in the air. I'm trying to find out why. // Çoğu silikondan. Ben belki bir gün boya gibi folyolara basılabilecek başka bir malzeme üzerinde çalışıyorum. Bu daha ucuz ve hafif olurdu. Sorun şu: Hâlâ çok çabuk bozuluyor – havada yumuşayan bir bisküvi gibi. Nedenini bulmaya çalışıyorum. // Većina je od silicija. Ja radim na drugom materijalu koji bi se možda jednog dana mogao štampati na folije kao boja. To bi bilo jeftinije i lakše. Problem je što se još prebrzo kvari – otprilike kao keks koji na zraku omekša. Pokušavam otkriti zašto."],
      ['Tante', 'Ah! Und wann kann ich das kaufen?', "Ah! And when can I buy it? // Ah! Peki ne zaman satın alabilirim? // Ah! A kad to mogu kupiti?"],
      ['Amir', 'Ehrlich gesagt: Das weiß niemand. Das ist Grundlagenforschung. Vielleicht in zehn Jahren, vielleicht nie. Aber ohne solche Fragen gäbe es auch die heutigen Solarzellen nicht.', "Honestly: nobody knows. This is basic research. Maybe in ten years, maybe never. But without such questions today's solar cells wouldn't exist either. // Açıkçası kimse bilmiyor. Bu temel araştırma. Belki on yıl sonra, belki hiç. Ama bu tür sorular olmasaydı bugünkü güneş panelleri de olmazdı. // Iskreno: to niko ne zna. To je fundamentalno istraživanje. Možda za deset godina, možda nikad. Ali bez takvih pitanja ne bi bilo ni današnjih solarnih ćelija."],
    ]),
    x: [
      C('dialogue_comprehension', 'Mit welcher Analogie erklärt Amir das Problem?', ['mit einem Keks, der an der Luft weich wird', 'mit einem Auto, das rostet', 'mit Farbe, die trocknet'], 0),
      C('speaker_intention', 'Warum sagt Amir „Das weiß niemand“?', ['Er ist ehrlich über die Unsicherheit der Grundlagenforschung.', 'Er hat keine Lust zu antworten.', 'Er will seine Tante ärgern.'], 0),
      R('guided_conversation', "Explain your job, studies or a topic you know well to a layperson: avoid jargon, use an analogy, mark uncertainty honestly. // Mesleğinizi ya da iyi bildiğiniz bir konuyu sıradan birine anlatın. // Objasnite svoj posao ili temu laiku.", [
        ['Nachbar', 'Was machst du eigentlich beruflich? Ich hab das nie verstanden.', "What do you actually do for a living? I never understood. // Aslında ne iş yapıyorsun? Hiç anlamadım. // Čime se ti zapravo baviš? Nikad nisam shvatio."],
        LT(['Kurz gesagt: Ich sorge dafür, dass Apps auch für Menschen mit Sehbehinderung nutzbar sind – ungefähr wie eine Rampe neben einer Treppe, nur digital.', 'Software-Accessibility-Compliance-Testing nach WCAG 2.2 AA.', 'Ist kompliziert.'], 0),
        ['Nachbar', 'Und bringt das wirklich was?', "And does it really help? // Gerçekten bir faydası var mı? // I pomaže li to stvarno?"],
        LT(['Für viele Betroffene sehr viel. Wie viele genau profitieren, lässt sich schwer sagen, aber die Rückmeldungen sind eindeutig positiv.', 'Nein.', 'Weiß nicht, ist halt mein Job.'], 0),
      ]),
    ],
  },
  7: {
    i: "Explaining clearly: simplifying without distorting – analogies and examples. // Anlaşılır açıklamak: çarpıtmadan sadeleştirmek. // Jasno objašnjavati: pojednostaviti bez iskrivljavanja.",
    v: [
      n('Analogie', 'f', 'die Analogien', "analogy // benzetme // analogija"),
      w('anschaulich', 'adjective', "vivid, clear // somut, anlaşılır // zoran|slikovit", { id: 'anschaulich' }),
      w('verkürzen', 'verb', "to oversimplify, abbreviate // kısaltmak, aşırı basitleştirmek // skratiti|pojednostaviti"),
      w('verzerren', 'verb', "to distort // çarpıtmak // iskriviti"),
      n('Faustregel', 'f', 'die Faustregeln', "rule of thumb // genel kural // pravilo palca|okvirno pravilo"),
      w('allgemeinverständlich', 'adjective', "comprehensible to the general public // herkesçe anlaşılır // razumljiv svima"),
    ],
    r: 'vereinfachen veranschaulichen fachjargon',
    s: [
      s('Eine gute Analogie macht etwas anschaulich, ohne den Sachverhalt zu verzerren.', "A good analogy makes something vivid without distorting the facts. // İyi bir benzetme, gerçeği çarpıtmadan bir şeyi somutlaştırır. // Dobra analogija čini nešto zornim, a da ne iskrivljuje činjenice.", 'Analogie'),
      s('Als Faustregel gilt: ein Gedanke pro Satz, ein Fachbegriff pro Absatz – und den erklären.', "As a rule of thumb: one idea per sentence, one technical term per paragraph – and explain it. // Genel kural: cümle başına bir düşünce, paragraf başına bir terim – ve onu açıklayın. // Okvirno pravilo: jedna misao po rečenici, jedan stručni pojam po pasusu – i objasnite ga.", 'Faustregel'),
    ],
    x: [
      M('definition_matching', [['die Analogie', 'Vergleich mit etwas Bekanntem'], ['verzerren', 'falsch oder einseitig darstellen'], ['allgemeinverständlich', 'für Laien verständlich'], ['die Faustregel', 'einfache, ungefähre Regel']]),
      C('scenario_decision', 'Welche Analogie für das Immunsystem ist anschaulich, ohne stark zu verzerren?', ['Es funktioniert ähnlich wie ein Sicherheitsdienst, der Eindringlinge erkennt und sich ihre Merkmale merkt.', 'Es ist ein Zauberer, der alle Krankheiten heilt.', 'Es ist wie ein Kühlschrank.'], 0),
      W('short_message', "Explain a scientific concept you know (e.g. vaccination, inflation, photosynthesis) in 60–80 words for a 12-year-old. Use one analogy and avoid jargon. // Bildiğiniz bilimsel bir kavramı 12 yaşındaki birine 60–80 sözcükle açıklayın. // Objasnite naučni pojam (60–80 riječi) dvanaestogodišnjaku.", 60, 80, ['clarity', 'vocabulary', 'task'],
        'Stell dir vor, dein Körper hat eine Art Sicherheitsdienst. Wenn ein Krankheitserreger eindringt, muss dieser Dienst ihn erst kennenlernen – das dauert, und in der Zeit wirst du krank. Eine Impfung ist wie ein Fahndungsfoto: Sie zeigt dem Sicherheitsdienst vorher, wie der Eindringling aussieht, ohne dass du richtig krank wirst. Kommt der echte Erreger dann, erkennt dein Körper ihn viel schneller. Ganz perfekt ist der Schutz nicht immer, aber meistens sehr gut.',
        ["analogy // benzetme // analogija", "no jargon // jargon yok // bez žargona", "honest about limits // sınırlar konusunda dürüst // iskreno o ograničenjima"]),
    ],
  },
  8: {
    i: "Culture: the Science Barometer – public trust in research. // Kültür: Bilim Barometresi – araştırmaya kamu güveni. // Kultura: Barometar nauke – povjerenje javnosti u istraživanje.",
    c: "Science slams have been popular in German-speaking countries since the mid-2000s; many universities and cities host them regularly. // Bilim slam'leri 2000'lerin ortasından beri Almanca konuşulan ülkelerde popüler. // Science slamovi popularni su u njemačkom govornom području od sredine 2000-ih.",
    v: [n('Wissenschaftsbarometer', 'n', '(kein Plural)', "Science Barometer (survey) // Bilim Barometresi // Barometar nauke"), n('Wissenschaftsskepsis', 'f', '(kein Plural)', "scepticism towards science // bilime şüpheyle bakma // skepticizam prema nauci"), w('unentschieden', 'adjective', "undecided // kararsız // neodlučan")],
    r: 'evidenz unsicherheit-wissenschaft',
    rd: rd('Wissenschaftsbarometer', 'culture', `
Wie sehr vertrauen die Menschen in Deutschland Wissenschaft und Forschung? Dieser Frage geht seit 2014 jährlich das „Wissenschaftsbarometer“ nach, eine repräsentative Umfrage der gemeinnützigen Organisation Wissenschaft im Dialog.

Die Ergebnisse zeichnen ein differenziertes Bild. In den meisten Jahren gab rund die Hälfte bis gut 60 Prozent der Befragten an, Wissenschaft und Forschung eher oder voll und ganz zu vertrauen. Einen auffälligen Ausschlag nach oben gab es zu Beginn der Corona-Pandemie im Frühjahr 2020, als Forschende täglich in den Medien präsent waren. Danach sanken die Werte wieder etwas. Ein erheblicher Teil der Befragten zeigt sich regelmäßig „unentschieden“ – eine Gruppe, die für die Wissenschaftskommunikation besonders interessant ist.

Aufschlussreich sind auch die Gründe für Misstrauen. Häufig genannt wird etwa, Wissenschaftlerinnen und Wissenschaftler seien stark von ihren Geldgebern abhängig. Ein Teil der Befragten meint zudem, Forschende passten ihre Ergebnisse den eigenen Erwartungen an. Solche Einschätzungen lassen sich nicht einfach als Wissenschaftsskepsis abtun; sie zeigen vielmehr, dass Transparenz über Finanzierung und Methoden für das Vertrauen entscheidend sein dürfte.

Für Forschende ergibt sich daraus eine doppelte Aufgabe: Sie sollen verständlich erklären, was sie wissen – und ebenso offen sagen, was sie nicht wissen. Gerade während der Pandemie zeigte sich, wie schwierig das ist: Wenn sich Empfehlungen mit neuen Daten ändern, deuten manche das als Unzuverlässigkeit, obwohl es eigentlich zeigt, dass Wissenschaft so funktionieren soll.`,
      [['nachgehen', "to look into, investigate // araştırmak // istraživati"], ['der Ausschlag', "spike, swing // sıçrama // skok|otklon"], ['aufschlussreich', "revealing, informative // aydınlatıcı // poučan|otkrivajući"], ['abtun als', "to dismiss as // ... diye geçiştirmek // odbaciti kao"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Das Vertrauen in Wissenschaft ist mittelhoch und hängt stark von Transparenz und ehrlicher Kommunikation ab.', 'Niemand vertraut der Wissenschaft.', 'Alle vertrauen der Wissenschaft vollständig.'], 0),
        q('specific_information', 'Wann gab es einen auffälligen Anstieg des Vertrauens?', ['zu Beginn der Corona-Pandemie im Frühjahr 2020', '2014', 'nie'], 0),
        q('mc_comprehension', 'Wie deutet der Text sich ändernde Empfehlungen während der Pandemie?', ['als normalen Teil wissenschaftlicher Arbeit, den manche fälschlich als Unzuverlässigkeit deuten', 'als Beweis für Betrug', 'als Fehler der Medien'], 0),
        TF('Laut Text kann man jedes Misstrauen einfach als Wissenschaftsskepsis abtun.', false),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Wie sehr vertrauen Sie wissenschaftlichen Aussagen in den Medien? Wovon hängt Ihr Vertrauen ab? Antworten Sie mit mindestens zwei Vorsichtsformulierungen.', model: 'Grundsätzlich vertraue ich der Wissenschaft eher, aber nicht jeder Schlagzeile. Wenn ich lese, dass eine einzige Studie etwas „beweist“, bin ich skeptisch, weil es sich vermutlich um vorläufige Ergebnisse handelt. Mein Vertrauen hängt davon ab, ob klar ist, wer die Forschung finanziert hat, und ob unabhängige Fachleute zu Wort kommen. Wenn mehrere Studien in dieselbe Richtung deuten, dürfte die Aussage ziemlich verlässlich sein.' }),
    ],
  },
  9: {
    i: "Speaking: your research in three minutes – a short pitch. // Konuşma: Üç dakikada araştırmanız. // Govor: vaše istraživanje za tri minute.",
    g: ['de-g-hedging-academic', "In a pitch, be clear about what you found and honest about what is still open: Unsere Ergebnisse zeigen …, allerdings ist noch offen, ob … // Sunumda bulguları net, açık soruları dürüstçe belirtin. // U prezentaciji jasno o nalazima, iskreno o otvorenim pitanjima.",
      [['Unsere Daten legen nahe, dass das Verfahren funktioniert; ob es sich im großen Maßstab bewährt, müssen weitere Studien zeigen.', "Our data suggest the method works; whether it proves itself on a large scale must be shown by further studies. // Verilerimiz yöntemin işe yaradığını düşündürüyor; büyük ölçekte başarılı olup olmayacağını başka çalışmalar gösterecek. // Naši podaci sugerišu da postupak funkcioniše; hoće li se pokazati u velikom mjerilu, moraju pokazati daljnje studije."]]],
    v: [n('Pitch', 'm', 'die Pitches', "pitch (short presentation) // kısa sunum // kratka prezentacija|pitch"), w('im großen Maßstab', 'phrase', "on a large scale // büyük ölçekte // u velikom mjerilu", { id: 'im-grossen-massstab' })],
    r: 'analogie nahelegen nach-bisherigem-kenntnisstand voreilig allgemeinverstaendlich',
    x: [
      P('presentation', { q: 'Halten Sie einen 3-Minuten-Pitch über ein Projekt, eine Studie oder eine Idee (real oder ausgedacht): Problem – Ihre Frage – Methode in einem Satz – Ergebnis mit angemessener Vorsicht – Warum ist das wichtig? Nutzen Sie eine Analogie.', model: 'Jedes Jahr landen in Deutschland Millionen Tonnen Lebensmittel im Müll – ein großer Teil davon in Privathaushalten. In meinem Projekt habe ich gefragt: Hilft eine einfache App, die an das Ablaufdatum erinnert, weniger wegzuwerfen? Wir haben 200 Haushalte vier Wochen begleitet, die Hälfte mit App, die Hälfte ohne. Die Ergebnisse legen nahe, dass die App-Haushalte etwa ein Fünftel weniger weggeworfen haben. Allerdings war die Stichprobe klein, und wir wissen noch nicht, ob der Effekt nach einigen Monaten nachlässt – wie bei einem Fitnessstudio-Abo, das man im Januar begeistert nutzt. Trotzdem zeigt das Projekt: Schon kleine Erinnerungen können einen Unterschied machen, und genau das wollen wir jetzt in einer größeren Studie prüfen.' }),
      O('sentence_ordering', 'Ordnen Sie einen Pitch.', 'Problem: Warum ist das Thema wichtig? || Frage: Was wollten wir herausfinden? || Methode: Wie sind wir vorgegangen? || Ergebnis: Was legen die Daten nahe? || Ausblick: Was ist noch offen?'),
    ],
  },
  10: {
    i: "Review: science communication and hedging. // Tekrar: bilim iletişimi ve temkin dili. // Ponavljanje: naučna komunikacija i ograđivanje.",
    g: ['de-g-konjunktiv-ii-hedging', "Konjunktiv II softens claims: Das würde bedeuten …; Man könnte argumentieren …; Es wäre denkbar, dass … // Konjunktiv II iddiaları yumuşatır. // Konjunktiv II ublažava tvrdnje.",
      [['Man könnte einwenden, dass die Stichprobe zu klein war.', "One could object that the sample was too small. // Örneklemin çok küçük olduğu itiraz edilebilir. // Moglo bi se prigovoriti da je uzorak bio premalen."]]],
    r: 'evidenz kausalitaet kontrollgruppe begutachtung forschungsstand repraesentativ tiefschlaf gesichert nahelegen voreilig vermeintlich offenbar fachjargon grundlagenforschung analogie verzerren',
    x: [
      I('sentence_transformation', 'Vorsichtiger mit Konjunktiv II: Das bedeutet, dass die Theorie falsch ist.', ['Das würde bedeuten, dass die Theorie falsch ist.', 'Das könnte bedeuten, dass die Theorie falsch ist.']),
      K('word_categorization', [['Distanz zur Quelle', ['angeblich', 'den Autoren zufolge', 'laut Studie']], ['eigene vorsichtige Einschätzung', ['vermutlich', 'es ist anzunehmen', 'dürfte']]]),
      Z('multiple_blanks', 'Die Ergebnisse legen ___, dass das Medikament wirkt. Es ist jedoch nicht ___, dass Nebenwirkungen auftreten.', [['nahe', ['nahe', 'dar', 'fest']], ['auszuschließen', ['auszuschließen', 'ausgeschlossen', 'ausschließen']]]),
      M('definition_matching', [['die Kausalität', 'Ursache-Wirkungs-Beziehung'], ['repräsentativ', 'spiegelt die Gesamtheit wider'], ['die Begutachtung', 'Prüfung durch unabhängige Fachleute'], ['voreilig', 'zu früh, ohne ausreichende Grundlage']]),
      C('antonym_selection', 'Was ist das Gegenteil von „gesichert“?', ['umstritten', 'belegt', 'nachweislich'], 0),
    ],
  },
};
