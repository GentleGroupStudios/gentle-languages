const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Names of fallacies: straw man, false cause, conversation-stopper. // Safsata adları. // Nazivi logičkih pogrešaka.",
    v: [
      n('Scheinkausalität', 'f', 'die Scheinkausalitäten', "false cause // sahte nedensellik // prividna kauzalnost"),
      n('Argumentum ad hominem', 'n', '(kein Plural)', "ad hominem argument // kişiye saldırı safsatası // argument ad hominem", { id: 'argumentum-ad-hominem' }),
      n('Dammbruchargument', 'n', 'die Dammbruchargumente', "slippery-slope argument // kaygan zemin argümanı // argument klizavog terena"),
      n('Whataboutism', 'm', '(kein Plural)', "whataboutism // 'ya sen' safsatası // whataboutism|a šta je s …"),
      n('Schwarz-Weiß-Denken', 'n', '(kein Plural)', "black-and-white thinking // siyah-beyaz düşünme // crno-bijelo razmišljanje"),
      n('Scheinalternative', 'f', 'die Scheinalternativen', "false dilemma // yanlış ikilem // lažna dilema"),
    ],
    r: 'strohmann-argument totschlagargument verallgemeinerung fehlschluss',
    s: [
      s('„Wenn wir das erlauben, ist bald alles erlaubt“ ist ein typisches Dammbruchargument.', "'If we allow that, soon everything will be allowed' is a typical slippery-slope argument. // 'Buna izin verirsek yakında her şeye izin verilir' tipik bir kaygan zemin argümanıdır. // 'Ako to dozvolimo, uskoro će sve biti dozvoljeno' tipičan je argument klizavog terena.", 'Dammbruchargument'),
      s('Statt auf die Kritik einzugehen, griff er die Person an – ein klassisches Argumentum ad hominem.', "Instead of addressing the criticism, he attacked the person – a classic ad hominem. // Eleştiriye değinmek yerine kişiye saldırdı – klasik bir ad hominem. // Umjesto da odgovori na kritiku, napao je osobu – klasičan ad hominem.", 'ad hominem'),
    ],
    x: [
      M('definition_matching', [['der Strohmann', 'die Position des Gegners verzerrt darstellen'], ['die Scheinalternative', 'nur zwei Möglichkeiten anbieten, obwohl es mehr gibt'], ['der Whataboutism', 'von Kritik ablenken mit „Und was ist mit …?“'], ['das Totschlagargument', 'Argument, das jede Diskussion beenden soll']]),
      K('word_categorization', [['Angriff auf die Person', ['Du bist doch gar kein Experte!', 'Typisch, dass so jemand das sagt.']], ['Scheinalternative', ['Entweder du bist für uns oder gegen uns.']], ['Dammbruchargument', ['Heute Tempo 30, morgen Autoverbot.']]]),
      C('scenario_decision', '„Sie kritisieren unsere Umweltpolitik? Ihre Partei hat doch selbst Flughäfen gebaut!“ Welcher Fehlschluss ist das?', ['Whataboutism', 'Dammbruchargument', 'Scheinkausalität'], 0),
    ],
  },
  2: {
    i: "Reading: how propaganda works. // Okuma: propaganda nasıl işler. // Čitanje: kako funkcioniše propaganda.",
    g: ['de-g-negation-advanced', "Propaganda analysis needs precise negation: nicht jede Werbung ist Propaganda; weder … noch; keineswegs. // Kesin olumsuzluk gerekir. // Potrebna je precizna negacija.",
      [['Nicht jede einseitige Darstellung ist Propaganda, aber jede Propaganda ist einseitig.', "Not every one-sided account is propaganda, but all propaganda is one-sided. // Her tek taraflı anlatım propaganda değildir, ama her propaganda tek taraflıdır. // Nije svaki jednostrani prikaz propaganda, ali svaka propaganda je jednostrana."]]],
    v: [n('Feindbild', 'n', 'die Feindbilder', "enemy image, bogeyman // düşman imgesi // slika neprijatelja"), vb('emotionalisieren', 'emotionalisiert|emotionalisierte|hat emotionalisiert', "to emotionalise // duygusallaştırmak // emocionalizirati"), n('Wiederholung', 'f', 'die Wiederholungen', "repetition // tekrar // ponavljanje", { id: 'wiederholung-technik' })],
    r: 'propaganda framing desinformation',
    rd: rd('Wie Propaganda funktioniert', 'article', `
Propaganda ist so alt wie die Politik selbst. Der Begriff selbst stammt aus dem kirchlichen Latein des 17. Jahrhunderts und meinte ursprünglich die Verbreitung des Glaubens. Im 20. Jahrhundert wurde er zum Synonym für staatlich gelenkte Manipulation – nicht zuletzt durch die Erfahrungen mit totalitären Regimen. Heute versteht man darunter meist die gezielte Beeinflussung von Meinungen, bei der nicht überzeugt, sondern gelenkt werden soll.

Die Techniken ähneln sich über Epochen und Systeme hinweg erstaunlich stark. Erstens: Vereinfachung. Komplexe Probleme werden auf eine einzige Ursache reduziert. Zweitens: das Feindbild. Eine Gruppe wird für alle Missstände verantwortlich gemacht und oft entmenschlicht – etwa durch Vergleiche mit Tieren oder Krankheiten. Drittens: Emotionalisierung. Angst, Wut oder Stolz sollen das Nachdenken ersetzen. Viertens: Wiederholung. Eine Behauptung wird so oft wiederholt, bis sie vertraut und damit glaubwürdig wirkt. Fünftens: die Scheinalternative. „Wer nicht für uns ist, ist gegen uns“ – Zwischentöne werden nicht zugelassen.

Wichtig ist eine Unterscheidung: Nicht jede einseitige Darstellung ist Propaganda. Eine Werbeanzeige oder eine Parteirede ist zwangsläufig parteiisch, ohne deshalb manipulativ sein zu müssen, solange sie als solche erkennbar ist und andere Stimmen nicht unterdrückt. Propaganda im engeren Sinn zielt dagegen darauf, Widerspruch weder zu widerlegen noch zuzulassen, sondern unmöglich erscheinen zu lassen.

Was kann man tun? Ein bewährter Rat lautet, auf die Techniken statt nur auf die Inhalte zu achten. Wer bemerkt, dass ein Text keine Belege nennt, aber starke Gefühle weckt, eine Gruppe pauschal abwertet und keine Alternativen zulässt, hat guten Grund, skeptisch zu sein – ganz gleich, aus welcher politischen Richtung der Text kommt.`,
      [['gelenkt', "steered, controlled // yönlendirilmiş // usmjeren|upravljan"], ['der Missstand', "grievance, deplorable state // kötü durum // nepravilnost|loše stanje"], ['entmenschlichen', "to dehumanise // insanlıktan çıkarmak // dehumanizirati"], ['parteiisch', "partisan, biased // taraflı // pristran"]],
      [
        q('main_idea', 'Was ist das Hauptanliegen des Textes?', ['typische Propagandatechniken zu erklären und zu zeigen, wie man sie erkennt', 'eine bestimmte Partei zu kritisieren', 'Werbung zu verbieten'], 0),
        q('specific_information', 'Woher stammt der Begriff „Propaganda“?', ['aus dem kirchlichen Latein des 17. Jahrhunderts', 'aus dem Zweiten Weltkrieg', 'aus der Werbebranche'], 0),
        q('mc_comprehension', 'Worin unterscheidet sich eine Parteirede laut Text von Propaganda im engeren Sinn?', ['Sie ist als parteiisch erkennbar und unterdrückt keine anderen Stimmen.', 'Sie ist immer wahr.', 'Sie enthält keine Gefühle.'], 0),
        TF('Laut Text ist jede einseitige Darstellung Propaganda.', false),
      ]),
    x: [
      M('word_matching', [['Vereinfachung', 'ein Problem, eine Ursache'], ['Feindbild', 'eine Gruppe ist an allem schuld'], ['Emotionalisierung', 'Gefühle statt Argumente'], ['Scheinalternative', 'nur zwei Möglichkeiten']]),
    ],
  },
  3: {
    i: "Position and scope of nicht: Ich habe nicht alle gesehen. // nicht'in yeri ve kapsamı. // Položaj i opseg riječi nicht.",
    g: ['de-g-negation-advanced', "Sentence negation: nicht late (before the second verb part); part negation: nicht right before the element, often with sondern. Scope: nicht alle ≠ alle nicht. // Cümle ve öğe olumsuzluğu; kapsam. // Rečenična i djelimična negacija; opseg.",
      [['Er hat absichtlich nicht geantwortet – nicht aus Versehen.', "He deliberately didn't answer – not by accident. // Kasten cevap vermedi – yanlışlıkla değil. // Namjerno nije odgovorio – ne slučajno."]]],
    v: [n('Teilnegation', 'f', 'die Teilnegationen', "partial negation // kısmi olumsuzluk // djelimična negacija"), n('Satznegation', 'f', 'die Satznegationen', "sentence negation // cümle olumsuzluğu // rečenična negacija")],
    x: [
      C('mc_comprehension', 'Welcher Satz bedeutet: Er hat geantwortet, aber ohne Absicht?', ['Er hat nicht absichtlich geantwortet.', 'Er hat absichtlich nicht geantwortet.', 'Er hat nicht geantwortet.'], 0),
      O('word_ordering', 'Bilden Sie einen Satz mit Satznegation.', 'Wir || sind || gestern || nicht || ins Kino || gegangen.'),
      I('sentence_transformation', 'Teilnegation: Nicht morgen, sondern übermorgen – Wir fahren morgen.', ['Wir fahren nicht morgen, sondern übermorgen.']),
      C('correct_sentence_selection', 'Welcher Satz ist natürlich und eindeutig?', ['Nicht jeder Teilnehmer hat das Formular ausgefüllt.', 'Jeder Teilnehmer hat das Formular nicht ausgefüllt.', 'Jeder nicht Teilnehmer hat das Formular ausgefüllt.'], 0),
    ],
  },
  4: {
    i: "Listening: spot the fallacy (fictional talk show). // Dinleme: safsatayı bul. // Slušanje: pronađi pogrešku.",
    g: ['de-g-negation-advanced', "Refuting with precise negation: Das habe ich nicht gesagt. Ich habe nicht alle kritisiert, sondern … // Kesin olumsuzlukla çürütmek. // Pobijanje preciznom negacijom.",
      [['Ich habe nicht gesagt, dass alle Autofahrer rücksichtslos sind, sondern dass es mehr Kontrollen braucht.', "I didn't say all drivers are reckless, but that more checks are needed. // Bütün sürücülerin pervasız olduğunu değil, daha fazla denetim gerektiğini söyledim. // Nisam rekao da su svi vozači bezobzirni, nego da treba više kontrola."]]],
    v: [w('jemandem das Wort im Mund umdrehen', 'phrase', "to twist someone's words // birinin sözünü çarpıtmak // izvrtati nečije riječi"), w('vom Thema ablenken', 'phrase', "to distract from the topic // konudan saptırmak // skretati s teme")],
    r: 'strohmann-argument scheinalternative whataboutism argumentum-ad-hominem',
    d: dl("Finde den Fehlschluss // Safsatayı bul // Pronađi pogrešku", "Fictional talk show about a 30 km/h speed limit in a city. Listen for fallacies. // Bir şehirde saatte 30 km hız sınırı üzerine kurgusal talk show. // Izmišljeni talk-show o ograničenju brzine od 30 km/h u gradu.", [
      ['Moderatorin', 'Frau Demir, Sie fordern Tempo 30 in der ganzen Innenstadt. Warum?', "Ms Demir, you're calling for 30 km/h in the whole city centre. Why? // Bayan Demir, bütün şehir merkezinde saatte 30 km istiyorsunuz. Neden? // Gospođo Demir, tražite 30 km/h u cijelom centru. Zašto?"],
      ['Frau Demir', 'Weil bei niedrigerem Tempo Unfälle in der Regel weniger schwer verlaufen und es leiser wird. Das ist für Anwohner und Kinder wichtig.', "Because at lower speed accidents are usually less severe and it gets quieter. That matters for residents and children. // Çünkü daha düşük hızda kazalar genellikle daha hafif olur ve ortam sessizleşir. Bu, sakinler ve çocuklar için önemli. // Jer su pri manjoj brzini nesreće u pravilu manje teške i tiše je. To je važno za stanare i djecu."],
      ['Herr Kraus', 'Also wollen Sie den Autofahrern das Autofahren verbieten! Heute Tempo 30, morgen dürfen wir gar nicht mehr in die Stadt.', "So you want to ban drivers from driving! Today 30, tomorrow we won't be allowed into the city at all. // Yani sürücülere araba kullanmayı yasaklamak istiyorsunuz! Bugün 30, yarın şehre hiç giremeyeceğiz. // Dakle, želite vozačima zabraniti vožnju! Danas 30, sutra uopće nećemo smjeti u grad."],
      ['Frau Demir', 'Das habe ich nicht gesagt. Ich will niemandem das Autofahren verbieten, sondern das Tempo senken. Bitte drehen Sie mir nicht das Wort im Mund um.', "I didn't say that. I don't want to ban anyone from driving, just reduce the speed. Please don't twist my words. // Bunu söylemedim. Kimseye araba kullanmayı yasaklamak istemiyorum, sadece hızı düşürmek istiyorum. Lütfen sözlerimi çarpıtmayın. // To nisam rekla. Ne želim nikome zabraniti vožnju, nego smanjiti brzinu. Molim vas, ne izvrćite mi riječi."],
      ['Herr Kraus', 'Und überhaupt: Sie fahren doch selbst einen SUV, habe ich gehört.', "And anyway: I've heard you drive an SUV yourself. // Hem zaten: Duydum ki kendiniz de SUV kullanıyormuşsunuz. // I uopće: čuo sam da i sami vozite SUV."],
      ['Frau Demir', 'Selbst wenn das stimmen würde – was es nicht tut –, wäre das kein Argument gegen Tempo 30. Darf ich jetzt zum Thema zurückkommen?', "Even if that were true – which it isn't – it wouldn't be an argument against 30 km/h. May I now return to the topic? // Bu doğru olsa bile – ki değil – saatte 30 km'ye karşı bir argüman olmazdı. Şimdi konuya dönebilir miyim? // Čak i da je to tačno – a nije – to ne bi bio argument protiv 30 km/h. Smijem li se sad vratiti na temu?"],
    ]),
    x: [
      C('extended_listening', 'Welcher Fehlschluss steckt in „Heute Tempo 30, morgen dürfen wir gar nicht mehr in die Stadt“?', ['Dammbruchargument', 'Autoritätsargument', 'Faktenargument'], 0),
      C('extended_listening', 'Welcher Fehlschluss ist „Sie fahren doch selbst einen SUV“?', ['Argumentum ad hominem', 'Scheinalternative', 'Analogieargument'], 0),
      C('speaker_intention', 'Wie reagiert Frau Demir auf den Strohmann?', ['Sie stellt mit einer Teilnegation klar, was sie wirklich gesagt hat.', 'Sie wird laut und beleidigt ihn.', 'Sie gibt ihm recht.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Bitte drehen Sie mir nicht das Wort im Mund um.'], { audio: 'Bitte drehen Sie mir nicht das Wort im Mund um.' }),
    ],
  },
  5: {
    i: "Double negation and litotes: nicht unwichtig, nicht ohne Grund. // Çift olumsuzluk ve litotes. // Dvostruka negacija i litota.",
    g: ['de-g-negation-advanced', "In standard German two negations make a cautious positive: nicht unbegründet (= rather justified), nicht ohne Risiko (= risky). // İki olumsuzluk temkinli bir olumlu yapar. // Dvije negacije daju oprezno pozitivno.",
      [['Nicht ohne Grund wurde die Entscheidung verschoben.', "It was not without reason that the decision was postponed. // Karar boşuna ertelenmedi. // Odluka nije bez razloga odgođena."]]],
    v: [w('nicht ohne Grund', 'phrase', "not without reason // boşuna değil // ne bez razloga"), w('nicht unbegründet', 'phrase', "not unfounded // temelsiz değil // nije neutemeljeno"), w('nicht von ungefähr', 'phrase', "not by chance // tesadüf değil // nije slučajno")],
    r: 'nicht-ganz-unproblematisch',
    x: [
      M('definition_matching', [['nicht unwichtig', 'ziemlich wichtig'], ['nicht ohne Grund', 'aus gutem Grund'], ['nicht von ungefähr', 'nicht zufällig'], ['nicht unbegründet', 'durchaus berechtigt']]),
      I('sentence_transformation', 'Mit doppelter Verneinung abschwächen: Die Sorge ist berechtigt.', ['Die Sorge ist nicht unberechtigt.', 'Die Sorge ist nicht unbegründet.']),
      C('mc_comprehension', '„Niemand hat nichts gemerkt.“ Was bedeutet das im Standarddeutschen?', ['Alle haben etwas gemerkt.', 'Niemand hat etwas gemerkt.', 'Einer hat nichts gemerkt.'], 0),
    ],
  },
  6: {
    i: "Dialogue: arguing fairly – responding to a fallacy without escalating. // Diyalog: adil tartışmak. // Dijalog: fer raspravljati.",
    v: [w('Lass uns beim Thema bleiben.', 'phrase', "Let's stick to the topic. // Konuda kalalım. // Ostanimo na temi.", { id: 'lass-uns-beim-thema-bleiben' }), w('Das ist jetzt unfair.', 'phrase', "That's unfair now. // Bu şimdi haksızlık. // To sad nije fer.", { id: 'das-ist-jetzt-unfair' }), w('sich im Ton vergreifen', 'phrase', "to strike the wrong tone // ölçüyü kaçırmak (üslupta) // pogriješiti u tonu")],
    r: 'deeskalieren sachlich eskalieren',
    d: dl("Fair streiten // Adil tartışmak // Fer raspravljati", "Siblings Lukas and Mia argue about caring for their elderly father; Mia responds to unfair moves calmly. // Kardeşler Lukas ve Mia yaşlı babalarının bakımı konusunda tartışıyor. // Brat i sestra Lukas i Mia raspravljaju o brizi za starijeg oca.", [
      ['Lukas', 'Entweder Papa kommt ins Heim, oder einer von uns gibt den Job auf. Was anderes gibt es nicht.', "Either Dad goes into a home or one of us gives up their job. There's no other option. // Ya babam bakımevine girer ya da birimiz işini bırakır. Başka seçenek yok. // Ili tata ide u dom, ili neko od nas daje otkaz. Druge opcije nema."],
      ['Mia', 'Ich glaube, das sind nicht die einzigen Möglichkeiten. Es gibt zum Beispiel ambulante Pflegedienste oder Tagespflege.', "I don't think those are the only options. There are, for example, home care services or day care. // Bence tek seçenekler bunlar değil. Örneğin evde bakım hizmetleri ya da gündüz bakımı var. // Mislim da to nisu jedine mogućnosti. Postoje npr. kućna njega ili dnevni boravak."],
      ['Lukas', 'Du hast leicht reden, du wohnst ja zwei Stunden weg und kümmerst dich sowieso um nichts.', "It's easy for you to talk, you live two hours away and don't take care of anything anyway. // Senin için söylemesi kolay, iki saat uzakta oturuyorsun ve zaten hiçbir şeyle ilgilenmiyorsun. // Lako je tebi pričati, živiš dva sata daleko i ionako se ni o čemu ne brineš."],
      ['Mia', 'Das ist jetzt unfair – und es stimmt auch nicht ganz. Aber ich verstehe, dass du dich allein gelassen fühlst. Lass uns beim Thema bleiben: Was braucht Papa, und was kann jeder von uns realistisch leisten?', "That's unfair now – and it isn't quite true either. But I understand that you feel left alone. Let's stick to the topic: what does Dad need, and what can each of us realistically do? // Bu şimdi haksızlık – ve tam olarak doğru da değil. Ama yalnız bırakılmış hissettiğini anlıyorum. Konuda kalalım: Babamın neye ihtiyacı var ve her birimiz gerçekçi olarak ne yapabiliriz? // To sad nije fer – a nije ni sasvim tačno. Ali razumijem da se osjećaš ostavljeno. Ostanimo na temi: šta tati treba i šta svako od nas realno može?"],
      ['Lukas', 'Sorry. Ich hab mich im Ton vergriffen. Ich bin einfach total erschöpft.', "Sorry. I struck the wrong tone. I'm just completely exhausted. // Özür dilerim. Ölçüyü kaçırdım. Sadece çok yorgunum. // Izvini. Pogriješio sam u tonu. Jednostavno sam potpuno iscrpljen."],
      ['Mia', 'Das merke ich. Dann lass uns als Erstes überlegen, wie ich dich entlasten kann – auch aus der Ferne.', "I can tell. Then let's first think about how I can relieve you – even from a distance. // Fark ediyorum. O zaman önce sana – uzaktan da olsa – nasıl yardım edebileceğimi düşünelim. // Primjećujem. Onda hajde prvo da razmislimo kako da te rasteretim – i na daljinu."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welchen Fehlschluss verwendet Lukas am Anfang?', ['Scheinalternative', 'Autoritätsargument', 'Statistikfehler'], 0),
      C('speaker_intention', 'Wie reagiert Mia auf den persönlichen Angriff?', ['Sie benennt ihn als unfair, zeigt Verständnis und lenkt zurück zum Thema.', 'Sie greift Lukas ebenfalls persönlich an.', 'Sie beendet das Gespräch.'], 0),
      R('roleplay', "A colleague attacks you personally in a meeting ('You're new, you don't understand how things work here'). Respond fairly without escalating. // Bir meslektaşınız toplantıda size kişisel olarak saldırıyor. Gerilimi artırmadan adil yanıt verin. // Kolega vas lično napada na sastanku. Odgovorite fer bez eskalacije.", [
        ['Kollege', 'Sie sind doch erst seit drei Monaten hier. Sie verstehen gar nicht, wie das bei uns läuft.', "You've only been here three months. You don't understand how things work here at all. // Daha üç aydır buradasınız. Burada işlerin nasıl yürüdüğünü hiç anlamıyorsunuz. // Vi ste ovdje tek tri mjeseca. Uopće ne razumijete kako to kod nas ide."],
        LT(['Es stimmt, dass ich neu bin – gerade deshalb fallen mir manche Dinge auf. Lassen Sie uns beim Vorschlag bleiben: Was spricht inhaltlich dagegen?', 'Und Sie sind schon viel zu lange hier!', 'Okay, dann sag ich nichts mehr.'], 0),
      ]),
    ],
  },
  7: {
    i: "Emphatic negative expressions: keinesfalls, mitnichten, keineswegs. // Vurgulu olumsuz ifadeler. // Naglašeni negativni izrazi.",
    v: [
      w('keinesfalls', 'adverb', "under no circumstances // hiçbir şekilde // ni u kom slučaju"),
      w('mitnichten', 'adverb', "by no means (formal/old-fashioned) // asla (resmî/eski) // nipošto (formalno)"),
      w('ganz und gar nicht', 'phrase', "not at all // hiç mi hiç // nikako|nimalo"),
      w('nicht im Geringsten', 'phrase', "not in the least // zerre kadar // ni najmanje"),
      w('nicht einmal', 'phrase', "not even // bile değil // čak ni", { id: 'nicht-einmal' }),
      w('weder … noch', 'conjunction', "neither … nor // ne … ne de // ni … ni", { id: 'weder-noch' }),
    ],
    r: 'keineswegs alles-andere-als',
    s: [
      s('Die Daten dürfen keinesfalls an Dritte weitergegeben werden.', "The data may under no circumstances be passed on to third parties. // Veriler hiçbir şekilde üçüncü kişilere aktarılamaz. // Podaci se ni u kom slučaju ne smiju proslijediti trećim licima.", 'keinesfalls'),
      s('Er hat sich nicht einmal entschuldigt.', "He didn't even apologise. // Özür bile dilemedi. // Nije se čak ni izvinio.", 'nicht einmal'),
    ],
    x: [
      K('word_categorization', [['formell / schriftlich', ['keinesfalls', 'mitnichten', 'keineswegs']], ['eher mündlich', ['auf keinen Fall', 'ganz und gar nicht', 'null']]]),
      Z('multiple_blanks', 'Das Ergebnis hat mich nicht im ___ überrascht. Er hat ___ einmal angerufen.', [['Geringsten', ['Geringsten', 'Kleinsten', 'Wenigsten']], ['nicht', ['nicht', 'kein', 'nie']]]),
      I('sentence_transformation', 'Mit „weder … noch“: Der Chef war nicht informiert, und das Team war auch nicht informiert.', ['Weder der Chef noch das Team war informiert.', 'Weder der Chef noch das Team waren informiert.']),
    ],
  },
  8: {
    i: "Culture: debate culture in Germany, Austria and Switzerland. // Kültür: D-A-CH'de tartışma kültürü. // Kultura: kultura debate u D-A-CH.",
    c: "Switzerland's direct democracy – with several popular votes a year – means that political debates are often held in public over many weeks before a vote. // İsviçre'nin doğrudan demokrasisi tartışmaları haftalarca kamuoyunda tutar. // Švicarska direktna demokratija znači da se debate često vode javno sedmicama prije glasanja.",
    v: [n('Streitkultur', 'f', '(kein Plural)', "culture of debate // tartışma kültürü // kultura rasprave"), n('Konsensorientierung', 'f', '(kein Plural)', "consensus orientation // uzlaşı yönelimi // orijentacija na konsenzus"), w('polemisch', 'adjective', "polemical // polemik // polemičan")],
    r: 'sachlich konsens',
    rd: rd('Streitkultur', 'culture', `
„Wir müssen wieder lernen, besser zu streiten“ – dieser Satz fällt in deutschsprachigen Feuilletons seit einigen Jahren regelmäßig. Gemeint ist nicht, dass mehr gestritten werden soll, sondern anders: sachlicher, fairer, offener für Zwischentöne.

Dabei gibt es in den drei großen deutschsprachigen Ländern durchaus unterschiedliche Traditionen. In Deutschland gilt die Nachkriegsdemokratie oft als stark konsensorientiert: Koalitionsregierungen sind die Regel, und viele Entscheidungen werden zwischen Parteien, Verbänden und Gewerkschaften ausgehandelt. In der Schweiz prägen die direkte Demokratie mit ihren häufigen Volksabstimmungen und die sogenannte Konkordanz – die Einbindung der großen Parteien in die Regierung – die politische Kultur. Österreich wiederum war lange von der Sozialpartnerschaft geprägt, in der Arbeitgeber- und Arbeitnehmervertreter Konflikte möglichst am Verhandlungstisch lösten.

Konsensorientierung ist allerdings nicht dasselbe wie Konfliktvermeidung. Kritiker bemängeln, dass manche Debatten in Talkshows und sozialen Netzwerken heute eher polarisiert als konsensorientiert verlaufen: Es geht weniger darum, den anderen zu verstehen, als darum, vor dem eigenen Publikum zu punkten. Andere halten dagegen, dass lautstarker Streit nicht neu sei und dass gerade die Sichtbarkeit von Konflikten ein Zeichen lebendiger Demokratie sein könne.

Was eine gute Streitkultur ausmacht, ist ebenfalls umstritten. Häufig genannt werden jedoch einige Grundsätze: die Position des Gegenübers korrekt wiedergeben, zwischen Person und Sache trennen, eigene Irrtümer eingestehen können – und anerkennen, dass Menschen mit anderer Meinung nicht automatisch schlechte Absichten haben.`,
      [['das Feuilleton', "arts and opinion section // kültür-sanat sayfası // kulturna rubrika"], ['aushandeln', "to negotiate // pazarlıkla belirlemek // ispregovarati"], ['die Konkordanz', "concordance (Swiss power-sharing) // uyum (İsviçre güç paylaşımı) // konkordancija (švicarska podjela vlasti)"], ['punkten', "to score points // puan toplamak // osvajati poene"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um unterschiedliche Traditionen der Streitkultur in D-A-CH und Kriterien fairen Streitens', 'um die Geschichte der Talkshow', 'um Wahlergebnisse'], 0),
        q('specific_information', 'Was prägt laut Text die politische Kultur der Schweiz?', ['direkte Demokratie und Konkordanz', 'die Sozialpartnerschaft allein', 'Einparteienregierungen'], 0),
        q('mc_comprehension', 'Welche zwei Sichtweisen auf heutige Debatten stellt der Text gegenüber?', ['zu polarisiert vs. Sichtbarkeit von Konflikten als Zeichen lebendiger Demokratie', 'zu langweilig vs. zu kurz', 'zu teuer vs. zu billig'], 0),
      ]),
    x: [
      W('open_question', "How is disagreement handled in your country or community – in politics, at work, in the family? Compare with what you know about D-A-CH (120–150 words). Avoid generalisations about whole nations. // Ülkenizde anlaşmazlıklar nasıl ele alınıyor? D-A-CH ile karşılaştırın (120–150 sözcük). // Kako se u vašoj zemlji rješavaju neslaganja? Uporedite s D-A-CH (120–150 riječi).", 120, 150, ['coherence', 'vocabulary', 'grammar', 'task'],
        'Natürlich lässt sich das nicht pauschal sagen, aber aus meiner Erfahrung in der Türkei wird in der Familie oft eher indirekt gestritten: Man spricht Konflikte nicht direkt an, besonders nicht gegenüber Älteren. In der Politik dagegen ist der Ton häufig sehr scharf und emotional. Am Arbeitsplatz in Deutschland habe ich erlebt, dass Kritik viel direkter, aber meist sachlich geäußert wird – das hat mich anfangs irritiert, inzwischen schätze ich es. Was ich von der deutschen Diskussionskultur übernehmen möchte, ist die Trennung von Person und Sache. Was mir dagegen manchmal fehlt, ist die Wärme, mit der man in meiner Familie nach einem Streit wieder zusammensitzt, als wäre nichts gewesen.',
        ["no national stereotypes // ulusal klişe yok // bez nacionalnih stereotipa", "personal examples // kişisel örnekler // lični primjeri", "comparison // karşılaştırma // poređenje"]),
    ],
  },
  9: {
    i: "Writing: a refutation identifying fallacies. // Yazma: safsataları belirten bir karşı yazı. // Pisanje: pobijanje s identifikacijom pogrešaka.",
    g: ['de-g-negation-advanced', "A refutation uses precise negation: nicht …, sondern; weder … noch; keineswegs; nicht jeder. // Karşı yazı kesin olumsuzluk kullanır. // Pobijanje koristi preciznu negaciju.",
      [['Der Autor behauptet nicht, dass das Projekt scheitert, sondern dass es scheitern muss – und dafür liefert er keinen Beleg.', "The author doesn't claim the project fails but that it must fail – and he provides no evidence for that. // Yazar projenin başarısız olduğunu değil, olmak zorunda olduğunu iddia ediyor – ve buna kanıt sunmuyor. // Autor ne tvrdi da projekat propada, nego da mora propasti – a za to ne daje dokaz."]]],
    v: [n('Gegenrede', 'f', 'die Gegenreden', "rebuttal, counter-speech // karşı söz // protugovor|replika"), n('Leserbrief', 'm', 'die Leserbriefe', "letter to the editor // okur mektubu // pismo čitalaca", { id: 'leserbrief' })],
    r: 'dammbruchargument scheinalternative argumentum-ad-hominem whataboutism keineswegs',
    x: [
      W('argument', "Read this fictional letter to the editor and write a refutation (180–220 words) that names at least three fallacies and uses precise negation: 'Die Stadt will ein Jugendzentrum bauen. Lächerlich! Wer so etwas fordert, war offenbar nie selbst jung und verantwortungsvoll. Entweder wir investieren in Straßen oder wir verschwenden Geld für Freizeitspaß. Heute ein Jugendzentrum, morgen kostenlose Konzerte für alle. Und die Stadträtin, die das vorschlägt, hat selbst keine Kinder!' // Bu kurgusal okur mektubuna en az üç safsatayı adlandıran bir karşı yazı yazın (180–220 sözcük). // Napišite pobijanje (180–220 riječi) ovog izmišljenog pisma koje imenuje najmanje tri pogreške.", 180, 220, ['structure', 'coherence', 'vocabulary', 'grammar'],
        'Gegenrede zum Leserbrief „Jugendzentrum – lächerlich!“ (fiktives Beispiel)\n\nDer Verfasser lehnt das geplante Jugendzentrum ab. Über diese Frage kann man durchaus streiten – allerdings nicht mit den Mitteln, die er wählt.\n\nErstens baut er eine Scheinalternative auf: Entweder Straßen oder Jugendzentrum. Der städtische Haushalt besteht jedoch nicht nur aus diesen beiden Posten; es geht weder um ein Entweder-oder noch darum, die Straßen verfallen zu lassen.\n\nZweitens bedient er sich eines Dammbrucharguments: Aus einem Jugendzentrum folgen keineswegs automatisch kostenlose Konzerte für alle. Jede Ausgabe wird einzeln beschlossen.\n\nDrittens greift er die Stadträtin persönlich an. Ob sie Kinder hat, sagt nicht das Geringste darüber aus, ob ihr Vorschlag sinnvoll ist. Auch die Unterstellung, Befürworter seien „nie selbst jung und verantwortungsvoll“ gewesen, ist ein Angriff auf Personen, nicht auf Argumente.\n\nWas der Brief dagegen nicht enthält, sind Belege: Weder nennt er die Kosten, noch geht er auf den Bedarf ein. Wer das Projekt ablehnen möchte, sollte zeigen, dass es zu teuer ist oder nicht genutzt würde. Nicht jede Kritik ist unberechtigt – aber diese ist nicht überzeugend begründet.',
        ["three fallacies named // üç safsata adlandırılmış // tri pogreške imenovane", "precise negation // kesin olumsuzluk // precizna negacija", "fair tone // adil ton // fer ton"]),
    ],
  },
  10: {
    i: "Review: critical thinking II. // Tekrar: eleştirel düşünme II. // Ponavljanje: kritičko mišljenje II.",
    g: ['de-g-negation-advanced', "Summary: Satznegation vs. Teilnegation; scope (nicht alle); double negation = positive; weder … noch; keinesfalls. // Özet. // Sažetak.",
      [['Nicht alle Kritiker haben unrecht, aber keiner hat einen Beleg geliefert.', "Not all critics are wrong, but none has provided evidence. // Tüm eleştirmenler haksız değil, ama hiçbiri kanıt sunmadı. // Nisu svi kritičari u krivu, ali nijedan nije pružio dokaz."]]],
    r: 'scheinkausalitaet argumentum-ad-hominem dammbruchargument whataboutism schwarz-weiss-denken scheinalternative feindbild emotionalisieren teilnegation satznegation nicht-ohne-grund nicht-von-ungefaehr keinesfalls mitnichten nicht-einmal weder-noch streitkultur polemisch gegenrede',
    x: [
      C('mc_comprehension', '„Er hat nicht alle Fragen beantwortet.“ Was bedeutet das?', ['Er hat einige Fragen beantwortet, aber nicht alle.', 'Er hat keine Frage beantwortet.', 'Er hat alle beantwortet.'], 0),
      I('sentence_transformation', 'Mit „weder … noch“: Sie hat nicht angerufen und auch nicht geschrieben.', ['Sie hat weder angerufen noch geschrieben.']),
      M('word_matching', [['Heute A, morgen Z!', 'Dammbruchargument'], ['Und was ist mit euch?', 'Whataboutism'], ['Du hast doch keine Ahnung!', 'Argumentum ad hominem'], ['Entweder – oder!', 'Scheinalternative']]),
      C('correct_sentence_selection', 'Welcher Satz ist im Standarddeutschen korrekt?', ['Keiner hat etwas gesagt.', 'Keiner hat nichts gesagt.', 'Keiner hat nicht etwas gesagt.'], 0),
    ],
  },
};
