const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Scenario, assumption, dilemma: the language of hypotheses. // Senaryo, varsayım, ikilem: hipotez dili. // Scenarij, pretpostavka, dilema: jezik hipoteza.",
    v: [
      n('Szenario', 'n', 'die Szenarien', "scenario // senaryo // scenarij"),
      n('Annahme', 'f', 'die Annahmen', "assumption // varsayım // pretpostavka", { id: 'annahme-hypothese' }),
      n('Gedankenexperiment', 'n', 'die Gedankenexperimente', "thought experiment // düşünce deneyi // misaoni eksperiment"),
      w('hypothetisch', 'adjective', "hypothetical // varsayımsal // hipotetički"),
      w('kontrafaktisch', 'adjective', "counterfactual // olgu karşıtı // kontrafaktički"),
      n('Intuition', 'f', 'die Intuitionen', "intuition // sezgi // intuicija"),
      w('in Kauf nehmen', 'phrase', "to accept (a downside) // göze almak, katlanmak // prihvatiti (kao cijenu)", { id: 'in-kauf-nehmen' }),
    ],
    r: 'dilemma hypothese abwaegen vorausgesetzt',
    s: [
      s('Ein Gedankenexperiment isoliert eine Frage, indem es alle störenden Details weglässt.', "A thought experiment isolates a question by leaving out all distracting details. // Bir düşünce deneyi rahatsız edici tüm ayrıntıları dışarıda bırakarak bir soruyu yalıtır. // Misaoni eksperiment izoluje pitanje tako što izostavlja sve ometajuće detalje.", 'Gedankenexperiment'),
      s('Wer so entscheidet, nimmt den Tod eines Menschen in Kauf.', "Whoever decides like that accepts the death of a person. // Böyle karar veren bir insanın ölümünü göze alır. // Ko tako odluči, prihvata smrt jednog čovjeka.", 'in Kauf'),
    ],
    x: [
      M('definition_matching', [['das Dilemma', 'Lage, in der jede Wahl einen Nachteil hat'], ['die Annahme', 'etwas, das man als gegeben voraussetzt'], ['kontrafaktisch', 'was wäre, wenn es anders gewesen wäre'], ['die Intuition', 'spontanes Gefühl, was richtig ist']]),
      C('vocabulary_in_context', 'Rein ___ gefragt: Würden Sie für eine Million Euro Ihr Gedächtnis verkaufen?', ['hypothetisch', 'kontrafaktisch gewesen', 'intuitiv'], 0),
      I('write_word', "thought experiment // düşünce deneyi // misaoni eksperiment", ['Gedankenexperiment', 'das Gedankenexperiment']),
    ],
  },
  2: {
    i: "Reading: the trolley problem – a classic moral dilemma. // Okuma: tramvay problemi – klasik bir ahlaki ikilem. // Čitanje: problem tramvaja – klasična moralna dilema.",
    v: [n('Weiche', 'f', 'die Weichen', "(railway) switch, points // makas // skretnica"), w('umlenken', 'verb', "to divert // yönünü değiştirmek // preusmjeriti"), w('vertretbar', 'adjective', "justifiable // savunulabilir // opravdan|prihvatljiv")],
    r: 'gedankenexperiment intuition dilemma',
    rd: rd('Das Trolley-Problem', 'academic', `
Eine Straßenbahn rast führerlos auf fünf Gleisarbeiter zu. Sie stehen an einer Weiche, und wenn Sie den Hebel umlegen, lenken Sie die Bahn auf ein Nebengleis um – wo allerdings ein einzelner Arbeiter steht. Würden Sie den Hebel umlegen?

Dieses Gedankenexperiment geht auf die britische Philosophin Philippa Foot zurück, die es 1967 in einem Aufsatz verwendete; bekannt unter dem Namen „Trolley-Problem“ wurde es vor allem durch die amerikanische Philosophin Judith Jarvis Thomson. In Umfragen antwortet eine Mehrheit, sie würde umlenken: Fünf Leben wiegen schwerer als eines.

Doch die Intuition kippt, sobald man das Szenario leicht verändert. Angenommen, Sie stehen auf einer Brücke über dem Gleis, neben Ihnen ein sehr schwerer Mann. Nur wenn Sie ihn hinunterstoßen, wird die Bahn gestoppt. Die Zahlen sind dieselben – fünf gegen einen –, und doch lehnen die meisten Befragten diese Handlung ab. Warum?

Eine mögliche Erklärung ist der Unterschied zwischen Tun und Zulassen oder zwischen einer Nebenfolge und einem Mittel: Im ersten Fall wird der Tod des Einzelnen in Kauf genommen, im zweiten wird der Mensch selbst als Werkzeug benutzt. Kritiker halten solche Unterscheidungen für Rationalisierungen eines bloßen Bauchgefühls.

Wirklich theoretisch ist die Frage nicht. In Deutschland erklärte das Bundesverfassungsgericht 2006 eine Regelung für verfassungswidrig, nach der ein entführtes Passagierflugzeug hätte abgeschossen werden dürfen, um andere Menschen zu retten: Der Staat dürfe Leben nicht gegen Leben aufrechnen. Und Fragen nach der Programmierung autonomer Fahrzeuge werden oft mit dem Trolley-Problem verglichen – auch wenn Fachleute bezweifeln, dass reale Unfallsituationen so klar sind.`,
      [['führerlos', "driverless // sürücüsüz // bez vozača"], ['den Hebel umlegen', "to pull the lever // kolu çevirmek // povući polugu"], ['kippen', "to tip over, reverse // tersine dönmek // preokrenuti se"], ['aufrechnen', "to offset, weigh against // karşılıklı hesaplamak // prebijati|uračunati"], ['verfassungswidrig', "unconstitutional // anayasaya aykırı // neustavan"]],
      [
        q('main_idea', 'Was zeigt das Trolley-Problem laut Text?', ['dass unsere moralischen Intuitionen von scheinbar kleinen Unterschieden im Szenario abhängen', 'dass Straßenbahnen gefährlich sind', 'dass man immer die Mehrheit retten muss'], 0),
        q('specific_information', 'Wie reagieren die meisten Befragten auf die Brücken-Variante?', ['Sie lehnen es ab, den Mann hinunterzustoßen.', 'Sie würden ihn sofort hinunterstoßen.', 'Sie haben keine Meinung.'], 0),
        q('mc_comprehension', 'Welche Unterscheidung soll den Unterschied erklären?', ['zwischen einer in Kauf genommenen Nebenfolge und der Benutzung eines Menschen als Mittel', 'zwischen jungen und alten Menschen', 'zwischen Brücke und Weiche als Ort'], 0),
        TF('Das Bundesverfassungsgericht erlaubte 2006 den Abschuss entführter Passagierflugzeuge.', false),
        q('contextual_vocabulary', '„Leben gegen Leben aufrechnen“ heißt hier:', ['den Wert von Menschenleben gegeneinander abwägen und verrechnen', 'Leben retten', 'Rechnungen bezahlen'], 0),
      ]),
    x: [
      K('word_categorization', [['Argument für das Umlenken', ['Fünf Leben wiegen mehr als eines.', 'Man minimiert den Schaden.']], ['Argument gegen das Hinunterstoßen', ['Ein Mensch darf nicht als Mittel benutzt werden.', 'Leben darf nicht gegen Leben aufgerechnet werden.']]]),
    ],
  },
  3: {
    i: "Introducing scenarios: Gesetzt den Fall, du könntest …, würdest du …? // Senaryo sunmak. // Uvođenje scenarija.",
    g: ['de-g-hypothetical-constructions', "angenommen / gesetzt den Fall / nehmen wir an + verb-second clause; unreal scenarios in Konjunktiv II. // + fiil ikinci cümle; Konjunktiv II. // + glagol na drugom mjestu; Konjunktiv II.",
      [['Gesetzt den Fall, du könntest unsichtbar sein – was würdest du als Erstes tun?', "Suppose you could be invisible – what would you do first? // Görünmez olabildiğini varsayalım – ilk ne yapardın? // Pretpostavimo da možeš biti nevidljiv – šta bi prvo uradio?"]]],
    v: [w('gesetzt den Fall', 'phrase', "suppose, assuming that // varsayalım ki // uzmimo da", { id: 'gesetzt-den-fall' }), w('angenommen', 'conjunction', "supposing, assuming // diyelim ki // pretpostavimo", { id: 'angenommen-hypothese' }), w('es sei denn', 'conjunction', "unless // ... olmadıkça // osim ako", { id: 'es-sei-denn' })],
    x: [
      Z('multiple_blanks', 'Gesetzt den Fall, die Maschine ___ (funktionieren) – ___ (werden) du dich anschließen lassen?', [['funktionierte', ['funktionierte', 'funktioniert hatte', 'funktionieren']], ['würdest', ['würdest', 'wirst', 'wurdest']]]),
      I('sentence_transformation', 'Mit „angenommen“: Stell dir vor, du hättest eine Million Euro.', ['Angenommen, du hättest eine Million Euro.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wir gehen wandern, es sei denn, es regnet.', 'Wir gehen wandern, es sei denn, dass regnet es.', 'Wir gehen wandern, es sei denn, regnet es.'], 0),
      O('word_ordering', 'Bilden Sie den Satz.', 'Nehmen || wir || an, || niemand || würde || je || erfahren, || was || du || getan || hast'),
    ],
  },
  4: {
    i: "Dialogue: what would you do? Discussing a moral dilemma. // Diyalog: Sen ne yapardın? // Dijalog: Šta bi ti uradio?",
    g: ['de-g-hypothetical-constructions', "In discussion: Angenommen, … / Und wenn nun … ? / Vorausgesetzt, … / Es sei denn, … // Tartışmada varsayım ifadeleri. // Hipotetički izrazi u raspravi.",
      [['Und wenn nun niemand davon erfahren würde?', "And what if nobody ever found out? // Peki ya kimse bunu öğrenmeseydi? // A šta ako niko nikad ne bi saznao?"]]],
    v: [n('Fundbüro', 'n', 'die Fundbüros', "lost property office // kayıp eşya bürosu // ured za izgubljene stvari"), w('ehrlich gesagt', 'phrase', "to be honest // açıkçası // iskreno rečeno", { id: 'ehrlich-gesagt' })],
    r: 'gesetzt-den-fall angenommen-hypothese es-sei-denn',
    d: dl("Was würdest du tun? // Sen ne yapardın? // Šta bi ti uradio?", "Two friends, Nora and Luka, discuss a found wallet. // İki arkadaş, Nora ve Luka, bulunan bir cüzdanı tartışıyor. // Dvoje prijatelja, Nora i Luka, raspravljaju o pronađenom novčaniku.", [
      ['Nora', 'Angenommen, du findest eine Geldbörse mit 500 Euro, aber ohne Ausweis. Was machst du?', "Suppose you find a wallet with 500 euros but no ID. What do you do? // Diyelim ki içinde 500 avro olan ama kimliği olmayan bir cüzdan buldun. Ne yaparsın? // Pretpostavimo da nađeš novčanik s 500 eura, ali bez lične karte. Šta radiš?"],
      ['Luka', 'Ich bringe sie zum Fundbüro, ist doch klar.', "I'd take it to the lost property office, obviously. // Kayıp eşya bürosuna götürürüm, belli. // Odnesem ga u ured za izgubljene stvari, jasno."],
      ['Nora', 'Und wenn du gerade selbst pleite wärst und die Miete nicht zahlen könntest?', "And if you were broke yourself and couldn't pay the rent? // Peki ya sen de beş parasız olsaydın ve kirayı ödeyemeseydin? // A da si sam švorc i ne možeš platiti kiriju?"],
      ['Luka', 'Hm. Ehrlich gesagt würde ich dann zögern. Aber ich glaube, ich würde sie trotzdem abgeben – es sei denn, ich wüsste, dass sie einem Millionär gehört.', "Hm. To be honest, I'd hesitate then. But I think I'd still hand it in – unless I knew it belonged to a millionaire. // Hmm. Açıkçası o zaman tereddüt ederdim. Ama sanırım yine de teslim ederdim – bir milyonere ait olduğunu bilmedikçe. // Hm. Iskreno, onda bih oklijevao. Ali mislim da bih ga ipak predao – osim ako bih znao da pripada nekom milioneru."],
      ['Nora', 'Interessant! Also hängt deine Moral davon ab, wem das Geld gehört?', "Interesting! So your morality depends on who the money belongs to? // İlginç! Yani ahlakın paranın kime ait olduğuna mı bağlı? // Zanimljivo! Znači tvoj moral zavisi od toga čiji je novac?"],
      ['Luka', 'Erwischt. Vorausgesetzt, ich bin konsequent, müsste ich sie natürlich immer abgeben.', "Caught out. Assuming I'm consistent, I'd of course always have to hand it in. // Yakalandım. Tutarlı olacaksam elbette her zaman teslim etmem gerekir. // Uhvaćen. Pod uslovom da sam dosljedan, naravno da bih ga uvijek morao predati."],
    ]),
    x: [
      C('dialogue_comprehension', 'Unter welcher Bedingung würde Luka zögern?', ['wenn er selbst kein Geld hätte und die Miete nicht zahlen könnte', 'wenn es regnen würde', 'wenn das Fundbüro geschlossen wäre'], 0),
      C('speaker_intention', 'Was will Nora mit ihrer Frage „Also hängt deine Moral davon ab, wem das Geld gehört?“ zeigen?', ['dass Lukas Position nicht ganz konsequent ist', 'dass sie das Geld behalten will', 'dass sie Millionäre nicht mag'], 0),
      R('free_conversation', "Discuss the wallet dilemma with Nora. Use at least two hypothetical constructions (angenommen, es sei denn, vorausgesetzt). // Cüzdan ikilemini Nora ile tartışın. // Raspravite dilemu o novčaniku s Norom.", [
        ['Nora', 'Und du? Was würdest du mit der Geldbörse machen?', "And you? What would you do with the wallet? // Ya sen? Cüzdanı ne yapardın? // A ti? Šta bi uradio s novčanikom?"],
        LT(['Ich würde sie abgeben, es sei denn, ich könnte den Besitzer direkt finden.', 'Weiß nicht.', 'Ich habe keine Geldbörse.'], 0),
        ['Nora', 'Und angenommen, du würdest das Geld dringend brauchen?', "And suppose you urgently needed the money? // Peki ya paraya acilen ihtiyacın olsaydı? // A pretpostavimo da ti novac hitno treba?"],
        LT(['Dann wäre es schwerer, aber ich hätte trotzdem ein schlechtes Gewissen, wenn ich es behielte.', 'Dann ist es mir egal.', 'Ja.'], 0),
      ]),
    ],
  },
  5: {
    i: "Mixed unreal conditions: Hätte ich damals studiert, wäre ich heute … // Karma gerçek dışı koşullar. // Miješane nestvarne pogodbe.",
    g: ['de-g-hypothetical-constructions', "Past condition + present result: Wenn ich damals … hätte/wäre + Partizip II, wäre/würde ich heute … // Geçmiş koşul + şimdiki sonuç. // Prošli uslov + sadašnja posljedica.",
      [['Hätte ich damals nicht diesen Zug genommen, hätte ich meine Frau nie kennengelernt.', "If I hadn't taken that train back then, I would never have met my wife. // O zaman o trene binmeseydim karımla hiç tanışmazdım. // Da tada nisam uzeo taj voz, nikad ne bih upoznao svoju ženu."]]],
    v: [w('im Nachhinein', 'phrase', "in hindsight // sonradan bakınca // naknadno|retrospektivno", { id: 'im-nachhinein' }), vb('bereuen', 'bereut|bereute|hat bereut', "to regret // pişman olmak // žaliti|kajati se")],
    x: [
      Z('multiple_blanks', 'Wenn ich damals Medizin studiert ___, ___ ich heute Ärztin.', [['hätte', ['hätte', 'wäre', 'würde']], ['wäre', ['wäre', 'hätte', 'würde gewesen']]]),
      I('sentence_transformation', 'Ohne „wenn“: Wenn sie den Vertrag nicht unterschrieben hätte, hätte sie jetzt keine Schulden.', ['Hätte sie den Vertrag nicht unterschrieben, hätte sie jetzt keine Schulden.']),
      C('tense_selection', 'Wenn ich nicht so schüchtern wäre, ___ ich sie damals angesprochen.', ['hätte', 'würde', 'habe'], 0),
      I('complete_sentence', 'Ergänzen Sie frei: Wäre ich in einem anderen Land geboren, …', ['würde ich heute eine andere Sprache sprechen.', 'hätte ich heute ein anderes Leben.', 'wäre ich heute ein anderer Mensch.', 'würde ich vielleicht anders denken.']),
    ],
  },
  6: {
    i: "Listening: the veil of ignorance – Rawls' idea explained (fictional lecture). // Dinleme: bilgisizlik peçesi – Rawls'un fikri. // Slušanje: veo neznanja – Rawlsova ideja.",
    v: [n('Schleier des Nichtwissens', 'm', '(kein Plural)', "veil of ignorance // bilgisizlik peçesi // veo neznanja", { id: 'schleier-des-nichtwissens' }), n('Urzustand', 'm', '(kein Plural)', "original position // ilk durum // izvorni položaj"), w('benachteiligt', 'adjective', "disadvantaged // dezavantajlı // zapostavljen|u nepovoljnom položaju")],
    r: 'gerechtigkeit gedankenexperiment',
    d: dl("Der Schleier des Nichtwissens // Bilgisizlik peçesi // Veo neznanja", "Part of a fictional introductory lecture on political philosophy. // Siyaset felsefesine giriş dersinden (kurgusal) bir bölüm. // Dio izmišljenog uvodnog predavanja iz političke filozofije.", [
      ['Dozentin', 'Der amerikanische Philosoph John Rawls hat 1971 in seinem Buch „Eine Theorie der Gerechtigkeit“ ein berühmtes Gedankenexperiment vorgeschlagen.', "The American philosopher John Rawls proposed a famous thought experiment in his 1971 book 'A Theory of Justice'. // Amerikalı filozof John Rawls 1971'de 'Bir Adalet Teorisi' kitabında ünlü bir düşünce deneyi önerdi. // Američki filozof John Rawls predložio je 1971. u knjizi 'Teorija pravde' čuveni misaoni eksperiment."],
      ['Dozentin', 'Stellen Sie sich vor, Sie sollen die Grundregeln einer Gesellschaft festlegen. Allerdings hinter einem „Schleier des Nichtwissens“: Sie wissen nicht, ob Sie reich oder arm, gesund oder krank, Mann oder Frau sein werden, welche Begabungen oder welche Herkunft Sie haben.', "Imagine you are to set the basic rules of a society. But behind a 'veil of ignorance': you don't know whether you'll be rich or poor, healthy or ill, a man or a woman, what talents or what background you'll have. // Bir toplumun temel kurallarını belirleyeceğinizi düşünün. Ama bir 'bilgisizlik peçesi' ardında: Zengin mi yoksul mu, sağlıklı mı hasta mı, kadın mı erkek mi olacağınızı, hangi yeteneklere ya da kökene sahip olacağınızı bilmiyorsunuz. // Zamislite da trebate odrediti osnovna pravila društva. Ali iza 'vela neznanja': ne znate hoćete li biti bogati ili siromašni, zdravi ili bolesni, muškarac ili žena, kakve ćete talente ili porijeklo imati."],
      ['Dozentin', 'Rawls argumentiert, dass vernünftige Menschen in diesem Urzustand Regeln wählen würden, die gleiche Grundfreiheiten sichern. Ungleichheiten würden sie nur akzeptieren, wenn auch die am stärksten Benachteiligten davon profitieren – denn man könnte ja selbst zu ihnen gehören.', "Rawls argues that rational people in this original position would choose rules securing equal basic liberties. They would accept inequalities only if the most disadvantaged also benefit – after all, you could be one of them yourself. // Rawls, bu ilk durumdaki akıllı insanların eşit temel özgürlükleri güvenceye alan kuralları seçeceğini savunur. Eşitsizlikleri ancak en dezavantajlılar da yararlanırsa kabul ederler – çünkü insan kendisi de onlardan biri olabilir. // Rawls tvrdi da bi razumni ljudi u tom izvornom položaju izabrali pravila koja osiguravaju jednake osnovne slobode. Nejednakosti bi prihvatili samo ako od njih imaju koristi i najugroženiji – jer i sami bi mogli biti među njima."],
      ['Student', 'Aber ist das nicht zu optimistisch? Manche würden vielleicht lieber auf Risiko spielen.', "But isn't that too optimistic? Some might prefer to gamble. // Ama bu fazla iyimser değil mi? Bazıları belki risk almayı tercih eder. // Ali nije li to previše optimistično? Neki bi možda radije riskirali."],
      ['Dozentin', 'Genau das ist einer der wichtigsten Einwände. Kritiker sagen, Rawls setze eine sehr vorsichtige Haltung voraus. Trotzdem ist das Experiment ein starkes Werkzeug: Es zwingt uns, von unseren eigenen Interessen abzusehen.', "That is exactly one of the most important objections. Critics say Rawls presupposes a very cautious attitude. Nevertheless the experiment is a powerful tool: it forces us to disregard our own interests. // Bu tam da en önemli itirazlardan biri. Eleştirmenler Rawls'un çok temkinli bir tutumu varsaydığını söylüyor. Yine de deney güçlü bir araç: Bizi kendi çıkarlarımızdan soyutlanmaya zorluyor. // Upravo je to jedan od najvažnijih prigovora. Kritičari kažu da Rawls pretpostavlja vrlo opreznu poziciju. Ipak, eksperiment je snažan alat: tjera nas da zanemarimo vlastite interese."],
    ]),
    x: [
      C('extended_listening', 'Was wissen die Menschen hinter dem „Schleier des Nichtwissens“ nicht?', ['welche Position sie selbst in der Gesellschaft haben werden', 'welche Sprache sie sprechen', 'wie spät es ist'], 0),
      C('extended_listening', 'Wann würden sie laut Rawls Ungleichheiten akzeptieren?', ['wenn auch die am stärksten Benachteiligten davon profitieren', 'nie', 'wenn die Reichsten profitieren'], 0),
      C('speaker_intention', 'Welche Funktion hat der Einwand des Studenten?', ['Er stellt eine zentrale Annahme Rawls’ in Frage – die Risikoscheu.', 'Er will die Vorlesung beenden.', 'Er stimmt Rawls vollständig zu.'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Es zwingt uns, von unseren eigenen Interessen abzusehen.'], { audio: 'Es zwingt uns, von unseren eigenen Interessen abzusehen.' }),
    ],
  },
  7: {
    i: "Reading: the experience machine – is happiness just a feeling? // Okuma: deneyim makinesi – mutluluk sadece bir his mi? // Čitanje: mašina iskustva – je li sreća samo osjećaj?",
    v: [n('Erlebnismaschine', 'f', '(kein Plural)', "experience machine // deneyim makinesi // mašina iskustva"), n('Hedonismus', 'm', '(kein Plural)', "hedonism // hazcılık // hedonizam"), w('vorgaukeln', 'verb', "to delude, simulate // aldatıcı biçimde göstermek // zavaravati|prikazivati lažno")],
    r: 'glueck gedankenexperiment intuition',
    rd: rd('Die Erlebnismaschine', 'essay', `
Gesetzt den Fall, Neurowissenschaftler hätten eine Maschine entwickelt, die Ihrem Gehirn jedes gewünschte Erlebnis vorgaukeln kann. Sie könnten glauben, einen Roman zu schreiben, Freunde zu finden oder einen Berg zu besteigen – während Sie in Wirklichkeit in einem Tank liegen, an Elektroden angeschlossen. Sie würden den Unterschied nicht bemerken. Würden Sie sich für den Rest Ihres Lebens anschließen lassen?

Dieses Gedankenexperiment stellte der amerikanische Philosoph Robert Nozick 1974 vor. Es richtet sich gegen den Hedonismus, also die Auffassung, dass allein angenehme Empfindungen ein Leben gut machen. Wäre das richtig, müssten wir die Maschine eigentlich wählen: Sie liefert garantiert mehr Freude als das echte Leben mit all seinen Enttäuschungen.

Die meisten Menschen lehnen jedoch ab. Nozick nennt mögliche Gründe: Wir wollen Dinge tatsächlich tun, nicht nur das Gefühl haben, sie zu tun. Wir wollen eine bestimmte Art von Mensch sein – mutig, freundlich, klug –, und ein Körper im Tank ist niemand. Und wir wollen mit einer Wirklichkeit in Kontakt stehen, die über von Menschen gemachte Simulationen hinausgeht.

Ganz unumstritten ist der Schluss nicht. Einige Psychologen vermuten, die Ablehnung beruhe teilweise auf Gewohnheit: Wer sein bisheriges Leben aufgeben soll, zögert – egal, wie gut die Alternative ist. In Varianten des Experiments, in denen man erfährt, man liege bereits in der Maschine, wollen nämlich überraschend viele gar nicht „aufwachen“. Angesichts virtueller Welten und sozialer Medien ist die Frage aktueller denn je: Wie viel Simulation verträgt ein gutes Leben?`,
      [['der Tank', "tank // tank // rezervoar|kada"], ['sich anschließen lassen', "to have oneself connected // kendini bağlatmak // dati se priključiti"], ['die Empfindung', "sensation, feeling // duyum, his // osjet|osjećaj"], ['verkraften / vertragen', "to cope with, tolerate // kaldırmak // podnijeti"]],
      [
        q('main_idea', 'Gegen welche Auffassung richtet sich Nozicks Gedankenexperiment?', ['gegen den Hedonismus: allein angenehme Gefühle machen ein Leben gut', 'gegen die Neurowissenschaft', 'gegen soziale Medien'], 0),
        q('specific_information', 'Welchen Grund für die Ablehnung nennt Nozick?', ['Wir wollen Dinge wirklich tun, nicht nur das Gefühl haben, sie zu tun.', 'Die Maschine ist zu teuer.', 'Die Maschine ist gefährlich.'], 0),
        q('mc_comprehension', 'Was legen die Varianten des Experiments nahe?', ['Die Ablehnung könnte auch auf Gewohnheit beruhen.', 'Alle Menschen wollen in die Maschine.', 'Nozick hatte in allem recht.'], 0),
        TF('Laut Text würden die meisten Menschen die Maschine wählen.', false),
      ]),
    x: [
      W('open_question', "Would you connect to the experience machine? Answer in 70–100 words with at least one hypothetical construction and one reason from the text. // Deneyim makinesine bağlanır mıydınız? 70–100 sözcükle yanıtlayın. // Biste li se priključili na mašinu iskustva? Odgovorite u 70–100 riječi.", 70, 100, ['task', 'grammar', 'coherence'],
        'Ich würde mich nicht anschließen lassen. Angenommen, die Maschine würde mir das perfekte Leben vorgaukeln – ich hätte trotzdem nichts wirklich erreicht. Wenn ich in der Maschine einen Roman „schreibe“, existiert dieser Roman nicht, und niemand liest ihn. Mir ist wichtig, dass meine Beziehungen echt sind: Ein Freund in der Simulation sorgt sich nicht wirklich um mich. Es sei denn, ich wäre unheilbar krank und hätte nur noch Schmerzen – dann würde ich vielleicht anders entscheiden.',
        ["clear position // net tutum // jasan stav", "hypothetical construction // varsayım yapısı // hipotetička konstrukcija", "reason from the text // metinden gerekçe // razlog iz teksta"]),
    ],
  },
  8: {
    i: "Speaking: present and discuss your own thought experiment. // Konuşma: kendi düşünce deneyinizi sunun ve tartışın. // Govor: predstavite i raspravite vlastiti misaoni eksperiment.",
    g: ['de-g-hypothetical-constructions', "Structure: Stellen Sie sich vor … / Angenommen … → Frage → mögliche Antworten → Was zeigt das Experiment? // Yapı: senaryo → soru → yanıtlar → sonuç. // Struktura: scenarij → pitanje → odgovori → zaključak.",
      [['Stellen Sie sich vor, Sie könnten jede Lüge sofort erkennen. Würde Ihr Leben dadurch besser?', "Imagine you could recognise every lie immediately. Would your life be better as a result? // Her yalanı hemen anlayabildiğinizi düşünün. Hayatınız bu sayede daha iyi olur muydu? // Zamislite da možete odmah prepoznati svaku laž. Bi li vam život bio bolji?"]]],
    v: [w('rein hypothetisch', 'phrase', "purely hypothetically // tamamen varsayımsal olarak // čisto hipotetički", { id: 'rein-hypothetisch' }), w('im Extremfall', 'phrase', "in the extreme case // en uç durumda // u krajnjem slučaju", { id: 'im-extremfall' })],
    r: 'szenario gedankenexperiment intuition gesetzt-den-fall angenommen-hypothese',
    x: [
      P('presentation', { q: 'Stellen Sie in 1–2 Minuten ein eigenes Gedankenexperiment vor: Szenario (mit „Stellen Sie sich vor“ oder „Angenommen“), die zentrale Frage, zwei mögliche Antworten und was das Experiment über uns zeigt.', model: 'Stellen Sie sich vor, es gäbe eine Pille, die Sie für immer von jeder Angst befreit. Sie hätte keine Nebenwirkungen. Würden Sie sie nehmen? Auf den ersten Blick klingt das wunderbar: keine Prüfungsangst, keine Sorgen mehr. Andererseits schützt uns Angst auch – wer keine Angst hat, geht vielleicht unnötige Risiken ein. Und angenommen, alle nähmen die Pille: Wäre eine Gesellschaft ohne Angst überhaupt noch vorsichtig genug? Das Experiment zeigt meines Erachtens, dass wir negative Gefühle nicht nur als Problem sehen sollten, sondern auch als Informationsquelle.' }),
      C('appropriate_response', 'Jemand wirft ein: „Aber das ist doch völlig unrealistisch!“ Wie reagieren Sie angemessen?', ['Das stimmt, aber gerade weil das Szenario vereinfacht ist, sehen wir die eigentliche Frage klarer.', 'Dann eben nicht.', 'Sie haben keine Fantasie.'], 0),
      P('answer_spoken_question', { q: 'Rein hypothetisch: Wenn Sie eine einzige Entscheidung in Ihrem Leben rückgängig machen könnten – würden Sie es tun? Warum (nicht)?', model: 'Rein hypothetisch würde ich vielleicht meine Studienwahl ändern. Hätte ich damals etwas Technisches studiert, hätte ich heute wahrscheinlich bessere Jobchancen. Andererseits hätte ich dann meine besten Freunde nicht kennengelernt. Im Nachhinein bin ich deshalb nicht sicher, ob ich es wirklich tun würde.' }),
    ],
  },
  9: {
    i: "Writing: 'What if …?' – an essay exploring a hypothetical scenario. // Yazma: 'Ya … olsaydı?' – varsayımsal bir senaryo denemesi. // Pisanje: 'Šta bi bilo kad bi …?' – esej o hipotetičkom scenariju.",
    g: ['de-g-hypothetical-constructions', "Vary hypothetical forms: angenommen, gesetzt den Fall, vorausgesetzt, es sei denn, verb-first conditionals, mixed conditionals. // Varsayım biçimlerini çeşitlendirin. // Variirajte hipotetičke oblike.",
      [['Vorausgesetzt, die Technik wäre sicher, bliebe immer noch die Frage der Gerechtigkeit.', "Assuming the technology were safe, the question of fairness would still remain. // Teknolojinin güvenli olduğunu varsaysak bile adalet sorusu kalırdı. // Pod pretpostavkom da je tehnika sigurna, i dalje bi ostalo pitanje pravednosti."]]],
    v: [n('Gedankenspiel', 'n', 'die Gedankenspiele', "mental exercise, thought game // düşünce oyunu // misaona igra")],
    r: 'gesetzt-den-fall es-sei-denn kontrafaktisch in-kauf-nehmen rein-hypothetisch im-extremfall',
    x: [
      W('essay', "Write an essay (220–270 words): 'Was wäre, wenn niemand mehr arbeiten müsste?' (e.g. because machines do everything). Describe the scenario, consider benefits and dangers, test with an extreme case, and conclude. Use at least four different hypothetical constructions. // 'Kimse çalışmak zorunda olmasaydı ne olurdu?' konulu deneme (220–270 sözcük). En az dört farklı varsayım yapısı. // Esej (220–270 riječi): 'Šta bi bilo kad niko više ne bi morao raditi?' Barem četiri različite hipotetičke konstrukcije.", 220, 270, ['structure', 'grammar', 'coherence', 'vocabulary', 'task'],
        'Was wäre, wenn niemand mehr arbeiten müsste?\n\nAngenommen, Maschinen könnten alle notwendigen Arbeiten übernehmen – von der Landwirtschaft bis zur Pflege – und jeder Mensch erhielte genug zum Leben. Wäre das ein Paradies?\n\nAuf den ersten Blick spricht vieles dafür. Niemand müsste mehr eine Tätigkeit ausüben, die ihn krank macht oder langweilt. Menschen hätten Zeit für Familie, Kunst, Wissenschaft und Ehrenamt. Hätte es diese Möglichkeit schon früher gegeben, wären vielleicht viele Talente nicht in monotonen Jobs verloren gegangen.\n\nAllerdings gibt Arbeit vielen Menschen mehr als Geld: Struktur, Anerkennung und Kontakte. Gesetzt den Fall, diese Funktionen fielen weg, ohne dass etwas Neues an ihre Stelle träte, könnten Einsamkeit und Sinnlosigkeit zunehmen. Im Extremfall entstünde eine Gesellschaft, in der wenige die Maschinen besitzen und alle anderen von ihnen abhängig sind.\n\nEntscheidend ist daher nicht die Technik, sondern die Organisation. Vorausgesetzt, Eigentum und Entscheidungen über die Maschinen wären demokratisch verteilt, könnte eine Welt ohne Arbeitszwang mehr Freiheit bringen. Es sei denn, wir verwechseln Freiheit mit bloßer Freizeit.\n\nMeiner Ansicht nach wäre eine solche Welt also weder Paradies noch Albtraum, sondern eine Aufgabe: Wir müssten neu lernen, was ein sinnvolles Leben ausmacht, wenn es nicht mehr durch Erwerbsarbeit bestimmt wird.',
        ["four different hypothetical constructions // dört farklı varsayım yapısı // četiri različite hipotetičke konstrukcije", "benefits and dangers // yararlar ve tehlikeler // koristi i opasnosti", "extreme case // uç durum // krajnji slučaj", "conclusion // sonuç // zaključak"]),
    ],
  },
  10: {
    i: "Review: thought experiments and hypothetical language. // Tekrar: düşünce deneyleri ve varsayım dili. // Ponavljanje: misaoni eksperimenti i hipotetički jezik.",
    g: ['de-g-konjunktiv-ii-past', "Konjunktiv II past: hätte/wäre + Partizip II for unreal past: Ich hätte anders entschieden. // Geçmişte gerçek dışı: hätte/wäre + Ortaç II. // Nestvarna prošlost: hätte/wäre + particip II.",
      [['An deiner Stelle hätte ich den Hebel nicht umgelegt.', "In your place I wouldn't have pulled the lever. // Senin yerinde olsam kolu çevirmezdim. // Na tvom mjestu ne bih povukao polugu."]]],
    r: 'szenario annahme-hypothese gedankenexperiment hypothetisch kontrafaktisch weiche vertretbar gesetzt-den-fall es-sei-denn im-nachhinein bereuen schleier-des-nichtwissens urzustand erlebnismaschine hedonismus',
    x: [
      Z('multiple_blanks', 'Wäre ich an deiner Stelle ___ (sein), ___ ich anders entschieden.', [['gewesen', ['gewesen', 'sein', 'geworden']], ['hätte', ['hätte', 'wäre', 'würde']]]),
      I('sentence_transformation', 'Mit „es sei denn“: Wir sagen das Fest nicht ab, außer wenn es stürmt.', ['Wir sagen das Fest nicht ab, es sei denn, es stürmt.']),
      M('word_matching', [['Philippa Foot', 'Trolley-Problem'], ['John Rawls', 'Schleier des Nichtwissens'], ['Robert Nozick', 'Erlebnismaschine']]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Hätte ich das gewusst, wäre ich heute nicht hier.', 'Hätte ich das gewusst, würde ich heute nicht hier gewesen.', 'Würde ich das gewusst, wäre ich heute nicht hier.'], 0),
      C('reverse_translation', "veil of ignorance // bilgisizlik peçesi // veo neznanja", ['der Schleier des Nichtwissens', 'der Vorhang der Unwissenheit', 'die Maske der Dummheit'], 0),
    ],
  },
};
