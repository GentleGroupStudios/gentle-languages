const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "GDP, unemployment rate, inflation rate: naming and explaining economic indicators. // GSYH, işsizlik oranı, enflasyon oranı: ekonomik göstergeler. // BDP, stopa nezaposlenosti, stopa inflacije: ekonomski pokazatelji.",
    v: [
      n('Bruttoinlandsprodukt', 'n', '(kein Plural)', "gross domestic product (GDP) // gayrisafi yurt içi hasıla (GSYH) // bruto domaći proizvod (BDP)", { n: "abbr. BIP // kısaltma BIP // skraćeno BIP" }),
      n('Arbeitslosenquote', 'f', 'die Arbeitslosenquoten', "unemployment rate // işsizlik oranı // stopa nezaposlenosti"),
      n('Inflationsrate', 'f', 'die Inflationsraten', "inflation rate // enflasyon oranı // stopa inflacije"),
      n('Kennzahl', 'f', 'die Kennzahlen', "key figure, indicator // gösterge, temel rakam // ključni pokazatelj"),
      n('Wachstumsrate', 'f', 'die Wachstumsraten', "growth rate // büyüme oranı // stopa rasta"),
      n('Aufschwung', 'm', 'die Aufschwünge', "upswing, recovery // canlanma, yükseliş // uzlet|oporavak"),
      w('saisonbereinigt', 'adjective', "seasonally adjusted // mevsimsellikten arındırılmış // sezonski prilagođen"),
      w('real', 'adjective', "real (adjusted for inflation) // reel // realan", { id: 'real-wirtschaft' }),
    ],
    r: 'konjunktur wachstum rezession',
    s: [
      s('Real, also preisbereinigt, ist das Bruttoinlandsprodukt im letzten Quartal leicht gesunken.', "In real terms, i.e. adjusted for prices, gross domestic product fell slightly in the last quarter. // Reel olarak, yani fiyat etkisinden arındırılmış hâliyle, GSYH son çeyrekte hafifçe düştü. // Realno, dakle prilagođeno cijenama, bruto domaći proizvod je u posljednjem kvartalu blago opao.", 'Bruttoinlandsprodukt'),
      s('Die saisonbereinigte Arbeitslosenquote blieb unverändert.', "The seasonally adjusted unemployment rate remained unchanged. // Mevsimsellikten arındırılmış işsizlik oranı değişmedi. // Sezonski prilagođena stopa nezaposlenosti ostala je nepromijenjena.", 'saisonbereinigte'),
    ],
    x: [
      M('definition_matching', [['das Bruttoinlandsprodukt', 'Wert aller in einem Land produzierten Waren und Dienstleistungen'], ['die Arbeitslosenquote', 'Anteil der Arbeitslosen an den Erwerbspersonen'], ['die Inflationsrate', 'prozentualer Anstieg des Preisniveaus'], ['saisonbereinigt', 'ohne typische jahreszeitliche Schwankungen'], ['real', 'um Preissteigerungen bereinigt']]),
      K('word_categorization', [['gute Nachricht (meistens)', ['Aufschwung', 'sinkende Arbeitslosenquote', 'steigende Reallöhne']], ['schlechte Nachricht (meistens)', ['Rezession', 'hohe Inflationsrate', 'sinkendes BIP']]]),
      C('vocabulary_in_context', 'Die wichtigste ___ für die Wirtschaftsleistung eines Landes ist immer noch das BIP.', ['Kennzahl', 'Wachstumsrate', 'Arbeitslosenquote'], 0),
    ],
  },
  2: {
    i: "Reading: beyond GDP – growth or wellbeing? // Okuma: GSYH'nin ötesinde – büyüme mi, refah mı? // Čitanje: izvan BDP-a – rast ili blagostanje?",
    v: [n('Wohlergehen', 'n', '(kein Plural)', "wellbeing // esenlik, iyi oluş // dobrobit"), n('Messgröße', 'f', 'die Messgrößen', "measure, metric // ölçüt // mjerna veličina"), w('ausklammern', 'verb', "to leave out, exclude // dışarıda bırakmak // izostaviti")],
    r: 'wohlstand lebensqualitaet bruttoinlandsprodukt',
    rd: rd('Jenseits des BIP', 'article', `
Wenn nach einem Verkehrsunfall Autos repariert, Verletzte behandelt und Anwälte beauftragt werden, steigt das Bruttoinlandsprodukt. Wenn dagegen jemand ehrenamtlich alte Nachbarn pflegt oder Kinder zu Hause betreut, taucht das in der Statistik nicht auf. Solche Beispiele werden gern angeführt, um eine alte Kritik zu illustrieren: Das BIP misst wirtschaftliche Aktivität, nicht Wohlergehen.

Das BIP erfasst den Wert aller Waren und Dienstleistungen, die in einem Land in einem bestimmten Zeitraum produziert werden. Es ist international vergleichbar und schnell verfügbar – Gründe, warum es zur wichtigsten Kennzahl der Wirtschaftspolitik geworden ist. Ausgeklammert werden jedoch unbezahlte Arbeit, die Verteilung des Einkommens, die Qualität der Umwelt und die Frage, ob heutiger Wohlstand auf Kosten künftiger Generationen erwirtschaftet wird.

Seit Jahrzehnten wird deshalb nach ergänzenden Messgrößen gesucht. Eine Kommission um die Ökonomen Joseph Stiglitz und Amartya Sen empfahl 2009 in einem viel beachteten Bericht, neben der Produktion stärker das Einkommen und den Konsum der Haushalte, die Verteilung sowie Nachhaltigkeit zu messen. In Deutschland befasste sich eine Enquete-Kommission des Bundestags von 2011 bis 2013 mit dem Thema „Wachstum, Wohlstand, Lebensqualität“. Andere Länder veröffentlichen inzwischen regelmäßig Indikatoren zu Gesundheit, Bildung oder Lebenszufriedenheit.

Ganz ersetzen will das BIP kaum jemand. Je mehr Faktoren ein Index jedoch berücksichtigt, desto schwieriger wird es, ihn zu vergleichen und zu interpretieren – und desto größer wird der Streit darüber, wie die einzelnen Faktoren zu gewichten sind. Die Debatte dreht sich daher weniger um die Abschaffung als um die Ergänzung: Welche Zahlen brauchen wir, um zu wissen, ob es uns wirklich besser geht?`,
      [['anführen', "to cite, quote // örnek göstermek // navesti"], ['erfassen', "to record, capture // kaydetmek, kapsamak // obuhvatiti"], ['erwirtschaften', "to generate (economically) // kazanmak, üretmek // privrediti|ostvariti"], ['gewichten', "to weight // ağırlıklandırmak // ponderisati|vrednovati"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Das BIP misst wirtschaftliche Aktivität, aber nicht Wohlergehen; deshalb werden ergänzende Indikatoren diskutiert.', 'Das BIP sollte sofort abgeschafft werden.', 'Verkehrsunfälle sind gut für die Wirtschaft.'], 0),
        q('specific_information', 'Was empfahl die Kommission um Stiglitz und Sen 2009?', ['Einkommen und Konsum der Haushalte, Verteilung und Nachhaltigkeit stärker zu messen', 'das BIP zu verdoppeln', 'keine Statistiken mehr zu veröffentlichen'], 0),
        q('mc_comprehension', 'Warum ist das BIP trotz Kritik so wichtig?', ['Es ist international vergleichbar und schnell verfügbar.', 'Es misst Glück direkt.', 'Es berücksichtigt die Umwelt.'], 0),
        TF('Laut Text wird unbezahlte Pflegearbeit im BIP erfasst.', false),
        q('contextual_vocabulary', '„wie die einzelnen Faktoren zu gewichten sind“ bedeutet:', ['wie wichtig jeder Faktor im Index sein soll', 'wie schwer die Faktoren sind', 'wann die Faktoren gemessen werden'], 0),
      ]),
    x: [
      K('word_categorization', [['im BIP erfasst', ['Reparatur eines Autos', 'Arztbesuch', 'Bau einer Straße']], ['nicht im BIP erfasst', ['ehrenamtliche Pflege', 'Kinderbetreuung durch Eltern', 'saubere Luft']]]),
      W('summarization', "Summarise the text in 50–70 words. // Metni 50–70 sözcükle özetleyin. // Sažmite tekst u 50–70 riječi.", 50, 70, ['task', 'clarity', 'grammar'],
        'Der Text erklärt, dass das BIP zwar die wirtschaftliche Aktivität eines Landes misst und international gut vergleichbar ist, aber unbezahlte Arbeit, Verteilung, Umwelt und Nachhaltigkeit ausklammert. Deshalb werden seit Langem ergänzende Indikatoren gesucht, etwa von der Stiglitz-Sen-Kommission oder einer Enquete-Kommission des Bundestags. Ziel ist nicht die Abschaffung des BIP, sondern seine Ergänzung.',
        ["main criticism // ana eleştiri // glavna kritika", "examples of alternatives // alternatif örnekleri // primjeri alternativa", "conclusion: supplement, not replace // sonuç: tamamlamak // zaključak: dopuna"]),
    ],
  },
  3: {
    i: "Formal proportional connectors: In dem Maße, wie die Löhne steigen, steigt der Konsum. // Resmî orantı bağlaçları. // Formalni proporcionalni veznici.",
    g: ['de-g-proportional-comparison', "in dem Maße, wie … (verb-final), main clause inverted; in zunehmendem Maße = increasingly. // in dem Maße, wie; in zunehmendem Maße. // in dem Maße, wie; in zunehmendem Maße.",
      [['In dem Maße, wie die Digitalisierung voranschreitet, verändern sich auch die Berufsbilder.', "As digitalisation advances, job profiles change too. // Dijitalleşme ilerledikçe meslek profilleri de değişiyor. // Kako digitalizacija napreduje, mijenjaju se i profili zanimanja."]]],
    v: [w('in dem Maße, wie', 'conjunction', "to the extent that, as // ... ölçüde, ... oldukça // u onoj mjeri u kojoj|kako", { id: 'in-dem-masse-wie' }), w('in zunehmendem Maße', 'phrase', "increasingly // giderek artan ölçüde // u sve većoj mjeri", { id: 'in-zunehmendem-masse' }), w('überproportional', 'adjective', "disproportionately (high) // orantısız biçimde (fazla) // natproporcionalno")],
    x: [
      I('sentence_transformation', 'Mit „in dem Maße, wie“: Je mehr die Energiepreise steigen, desto mehr sinkt die Kaufkraft.', ['In dem Maße, wie die Energiepreise steigen, sinkt die Kaufkraft.']),
      O('word_ordering', 'Bilden Sie den Satz.', 'In || dem || Maße, || wie || die || Bevölkerung || altert, || steigen || die || Gesundheitskosten'),
      Z('multiple_blanks', 'Je länger die Krise dauert, ___ größer wird die Unsicherheit. Die Kosten steigen ___ zunehmendem Maße.', [['desto/umso', ['desto', 'als', 'so']], ['in', ['in', 'im', 'mit']]]),
      C('correct_sentence_selection', 'Welcher Satz bedeutet „Die Ausgaben steigen stärker als das Einkommen“?', ['Die Ausgaben steigen überproportional zum Einkommen.', 'Die Ausgaben steigen unterproportional zum Einkommen.', 'Die Ausgaben steigen in dem Maße wie das Einkommen.'], 0),
    ],
  },
  4: {
    i: "Listening: an economic forecast (fictional institute and figures). // Dinleme: bir ekonomik tahmin (kurgusal enstitü ve rakamlar). // Slušanje: ekonomska prognoza (izmišljeni institut i brojke).",
    v: [n('Konjunkturprognose', 'f', 'die Konjunkturprognosen', "economic forecast // konjonktür tahmini // konjunkturna prognoza"), w('nach unten korrigieren', 'phrase', "to revise downwards // aşağı yönlü düzeltmek // korigovati naniže", { id: 'nach-unten-korrigieren' }), n('Unsicherheitsfaktor', 'm', 'die Unsicherheitsfaktoren', "source of uncertainty // belirsizlik etkeni // faktor nesigurnosti")],
    r: 'prognose wachstumsrate inflationsrate',
    d: dl("Die Konjunkturprognose // Konjonktür tahmini // Konjunkturna prognoza", "A fictional radio interview with an economist from the invented 'Institut für Wirtschaftsforschung Nordstadt'. All figures are invented. // Kurgusal 'Nordstadt Ekonomi Araştırma Enstitüsü'nden bir ekonomistle radyo röportajı; tüm rakamlar uydurmadır. // Izmišljeni radijski intervju s ekonomistkinjom iz izmišljenog instituta; sve brojke su izmišljene.", [
      ['Moderatorin', 'Frau Dr. Seidel, Ihr Institut hat seine Prognose für das kommende Jahr nach unten korrigiert. Warum?', "Dr Seidel, your institute has revised its forecast for next year downwards. Why? // Dr. Seidel, enstitünüz gelecek yıl için tahminini aşağı yönlü düzeltti. Neden? // Dr. Seidel, vaš institut je korigovao prognozu za narednu godinu naniže. Zašto?"],
      ['Dr. Seidel', 'Wir rechnen jetzt nur noch mit einem Wachstum von 0,6 statt 1,1 Prozent. Hauptgrund ist die schwache Nachfrage aus dem Ausland. Je stärker eine Volkswirtschaft vom Export abhängt, desto stärker trifft sie das.', "We now expect growth of only 0.6 instead of 1.1 per cent. The main reason is weak demand from abroad. The more an economy depends on exports, the harder it is hit. // Artık yüzde 1,1 yerine yalnızca yüzde 0,6 büyüme bekliyoruz. Ana neden yurt dışından gelen zayıf talep. Bir ekonomi ihracata ne kadar bağımlıysa o kadar sert etkilenir. // Sada očekujemo rast od samo 0,6 umjesto 1,1 posto. Glavni razlog je slaba potražnja iz inostranstva. Što više privreda zavisi od izvoza, to je jače pogađa."],
      ['Moderatorin', 'Und die Inflation?', "And inflation? // Peki enflasyon? // A inflacija?"],
      ['Dr. Seidel', 'Da sind wir optimistischer. Wir erwarten, dass die Inflationsrate auf rund zwei Prozent sinkt – je nachdem, wie sich die Energiepreise entwickeln. Das ist der größte Unsicherheitsfaktor.', "We're more optimistic there. We expect the inflation rate to fall to around two per cent – depending on how energy prices develop. That's the biggest uncertainty. // Orada daha iyimseriz. Enflasyon oranının yüzde iki civarına düşmesini bekliyoruz – enerji fiyatlarının nasıl gelişeceğine bağlı olarak. En büyük belirsizlik etkeni bu. // Tu smo optimističniji. Očekujemo da će stopa inflacije pasti na oko dva posto – zavisno od toga kako se budu kretale cijene energije. To je najveći faktor nesigurnosti."],
      ['Moderatorin', 'Was heißt das für den Arbeitsmarkt?', "What does that mean for the labour market? // Bu, iş piyasası için ne anlama geliyor? // Šta to znači za tržište rada?"],
      ['Dr. Seidel', 'Der Arbeitsmarkt bleibt erstaunlich robust. Das ist umso bemerkenswerter, als viele Unternehmen über schlechte Aufträge klagen. Ein Grund ist der Fachkräftemangel: Wer Personal hat, hält es – selbst in schwachen Phasen.', "The labour market remains surprisingly robust. That's all the more remarkable as many companies are complaining about poor orders. One reason is the skills shortage: those who have staff keep them – even in weak phases. // İş piyasası şaşırtıcı biçimde sağlam kalıyor. Birçok şirketin siparişlerin kötü olduğundan yakınması düşünülünce bu daha da dikkat çekici. Bir neden nitelikli eleman açığı: Personeli olan, zayıf dönemlerde bile onu tutuyor. // Tržište rada ostaje iznenađujuće robusno. To je utoliko upadljivije što se mnoga preduzeća žale na slabe narudžbe. Jedan razlog je nedostatak stručnjaka: ko ima osoblje, zadržava ga – čak i u slabim fazama."],
    ]),
    x: [
      C('extended_listening', 'Was ist der Hauptgrund für die gesenkte Prognose?', ['die schwache Nachfrage aus dem Ausland', 'hohe Arbeitslosigkeit', 'steigende Zinsen'], 0),
      C('listen_select', 'Welche Wachstumsrate erwartet das Institut jetzt?', ['0,6 Prozent', '1,1 Prozent', '2 Prozent'], 0, { audio: 'Wir rechnen jetzt nur noch mit einem Wachstum von 0,6 statt 1,1 Prozent.' }),
      C('speaker_intention', 'Warum sagt Dr. Seidel „umso bemerkenswerter“?', ['Der robuste Arbeitsmarkt ist überraschend, weil die Auftragslage schlecht ist.', 'Sie lobt die Unternehmen.', 'Sie kritisiert den Moderator.'], 0),
      Z('listen_complete', '___ nachdem, wie sich die Energiepreise entwickeln.', [['Je', ['Je', 'Desto', 'Umso']]], null, { audio: 'Wir erwarten, dass die Inflationsrate auf rund zwei Prozent sinkt – je nachdem, wie sich die Energiepreise entwickeln.' }),
    ],
  },
  5: {
    i: "Intensifying reasons: Das ist umso wichtiger, als die Zeit drängt; je nachdem. // Güçlendirici nedenler. // Pojačavajući razlozi.",
    g: ['de-g-proportional-comparison', "umso + comparative, als …: the als-clause gives a reason that makes the statement even stronger. je nachdem, ob/wie … = depending on. // umso … als; je nachdem. // umso … als; je nachdem.",
      [['Die Einigung ist umso erfreulicher, als die Verhandlungen lange festgefahren waren.', "The agreement is all the more welcome as the negotiations had long been deadlocked. // Müzakereler uzun süre tıkanmış olduğundan anlaşma daha da sevindirici. // Dogovor je utoliko radosniji što su pregovori dugo bili u ćorsokaku."]]],
    v: [w('umso mehr, als', 'conjunction', "all the more because // ... olduğu için daha da // utoliko više što", { id: 'umso-mehr-als' }), w('je nachdem', 'conjunction', "depending on // ... göre // zavisno od", { id: 'je-nachdem' }), w('festgefahren', 'adjective', "deadlocked // tıkanmış // zapeo|u ćorsokaku")],
    x: [
      I('sentence_transformation', 'Mit „umso …, als“: Der Erfolg ist überraschend, vor allem weil niemand damit gerechnet hat.', ['Der Erfolg ist umso überraschender, als niemand damit gerechnet hat.']),
      I('sentence_transformation', 'Mit „je nachdem“: Ob wir draußen essen, hängt vom Wetter ab.', ['Je nachdem, wie das Wetter ist, essen wir draußen.', 'Je nachdem, wie das Wetter wird, essen wir draußen.', 'Je nach Wetter essen wir draußen.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Kritik wiegt umso schwerer, als sie aus den eigenen Reihen kommt.', 'Die Kritik wiegt umso schwerer, wie sie aus den eigenen Reihen kommt.', 'Die Kritik wiegt umso schwerer, als kommt sie aus den eigenen Reihen.'], 0),
      Z('fill_blank', 'Die Preise unterscheiden sich stark ___ nach Region.', [['je', ['je', 'desto', 'umso']]]),
    ],
  },
  6: {
    i: "Gini coefficient, wealth distribution: discussing inequality. // Gini katsayısı, servet dağılımı: eşitsizliği tartışmak. // Gini koeficijent, raspodjela bogatstva: rasprava o nejednakosti.",
    v: [
      n('Gini-Koeffizient', 'm', 'die Gini-Koeffizienten', "Gini coefficient // Gini katsayısı // Gini koeficijent"),
      n('Vermögensverteilung', 'f', '(kein Plural)', "wealth distribution // servet dağılımı // raspodjela bogatstva"),
      n('Einkommensverteilung', 'f', '(kein Plural)', "income distribution // gelir dağılımı // raspodjela dohotka"),
      n('Umverteilung', 'f', '(kein Plural)', "redistribution // yeniden dağıtım // preraspodjela"),
      n('Medianeinkommen', 'n', 'die Medianeinkommen', "median income // medyan gelir // medijalni dohodak"),
      w('ungleich verteilt', 'phrase', "unequally distributed // eşitsiz dağılmış // nejednako raspoređen", { id: 'ungleich-verteilt' }),
    ],
    r: 'ungleichheit vermoegen',
    s: [
      s('Ein Gini-Koeffizient von null bedeutet völlige Gleichheit, ein Wert von eins, dass eine Person alles besitzt.', "A Gini coefficient of zero means complete equality, a value of one that one person owns everything. // Sıfır Gini katsayısı tam eşitlik, bir değeri ise her şeyin tek kişiye ait olduğu anlamına gelir. // Gini koeficijent nula znači potpunu jednakost, vrijednost jedan da jedna osoba posjeduje sve.", 'Gini-Koeffizient'),
      s('In vielen Ländern sind Vermögen deutlich ungleicher verteilt als Einkommen.', "In many countries wealth is distributed much more unequally than income. // Birçok ülkede servet gelirden çok daha eşitsiz dağılmıştır. // U mnogim zemljama bogatstvo je mnogo nejednakije raspoređeno od dohotka.", 'Vermögen'),
    ],
    x: [
      M('definition_matching', [['der Gini-Koeffizient', 'Maß für Ungleichheit zwischen 0 und 1'], ['das Medianeinkommen', 'Einkommen, das genau in der Mitte liegt'], ['die Umverteilung', 'Steuern und Sozialleistungen verändern die Verteilung'], ['die Vermögensverteilung', 'wer wie viel besitzt']]),
      C('scenario_decision', 'Warum nennt man in Berichten oft das Medianeinkommen statt des Durchschnittseinkommens?', ['Weil sehr hohe Einkommen den Durchschnitt nach oben verzerren können.', 'Weil der Median immer höher ist.', 'Weil der Durchschnitt verboten ist.'], 0),
      I('write_word', "redistribution // yeniden dağıtım // preraspodjela", ['Umverteilung', 'die Umverteilung']),
    ],
  },
  7: {
    i: "Dialogue: what does this curve tell us? Interpreting a chart with a colleague. // Diyalog: Bu eğri bize ne söylüyor? // Dijalog: Šta nam govori ova kriva?",
    v: [n('Kurve', 'f', 'die Kurven', "curve // eğri // kriva|krivulja", { id: 'kurve-grafik' }), n('Ausreißer', 'm', 'die Ausreißer', "outlier // aykırı değer // ekstremna vrijednost"), w('abflachen', 'verb', "to flatten out // düzleşmek // izravnati se"), n('Korrelation', 'f', 'die Korrelationen', "correlation // korelasyon // korelacija")],
    r: 'in-dem-masse-wie ueberproportional',
    d: dl("Was sagt uns diese Kurve? // Bu eğri bize ne söylüyor? // Šta nam govori ova kriva?", "Two colleagues in a (fictional) consultancy look at a chart of income and life satisfaction. // (Kurgusal) bir danışmanlık şirketinde iki iş arkadaşı gelir ve yaşam memnuniyeti grafiğine bakıyor. // Dvoje kolega u (izmišljenoj) konsultantskoj firmi gledaju grafikon dohotka i zadovoljstva životom.", [
      ['Paula', 'Schau mal: Auf der x-Achse das Haushaltseinkommen, auf der y-Achse die Lebenszufriedenheit. Am Anfang steigt die Kurve steil an.', "Look: household income on the x-axis, life satisfaction on the y-axis. At the beginning the curve rises steeply. // Bak: x ekseninde hane geliri, y ekseninde yaşam memnuniyeti. Başta eğri dik bir şekilde yükseliyor. // Pogledaj: na x-osi dohodak domaćinstva, na y-osi zadovoljstvo životom. Na početku kriva strmo raste."],
      ['Malik', 'Und dann flacht sie ab. Je höher das Einkommen, desto weniger bringt jeder zusätzliche Euro an Zufriedenheit.', "And then it flattens out. The higher the income, the less each additional euro adds in satisfaction. // Sonra düzleşiyor. Gelir ne kadar yüksekse, her ek avro memnuniyete o kadar az katkı sağlıyor. // A onda se izravnava. Što je dohodak veći, to svaki dodatni euro manje doprinosi zadovoljstvu."],
      ['Paula', 'Genau. Aber Vorsicht: Das ist eine Korrelation. Daraus folgt nicht, dass Geld glücklich macht – vielleicht sind zufriedene Menschen auch einfach erfolgreicher im Beruf.', "Exactly. But careful: that's a correlation. It doesn't follow that money makes you happy – maybe satisfied people are simply more successful at work. // Aynen. Ama dikkat: Bu bir korelasyon. Paranın mutlu ettiği sonucu çıkmaz – belki memnun insanlar işte daha başarılıdır. // Tačno. Ali oprez: to je korelacija. Iz toga ne slijedi da novac čini sretnim – možda su zadovoljni ljudi jednostavno uspješniji na poslu."],
      ['Malik', 'Stimmt. Und was ist mit dem Punkt hier ganz oben links?', "True. And what about this point at the top left? // Doğru. Peki sol üstteki bu nokta? // Tačno. A šta je s ovom tačkom gore lijevo?"],
      ['Paula', 'Ein Ausreißer – wahrscheinlich eine sehr kleine Gruppe. Den sollten wir im Bericht erwähnen, aber nicht überbewerten.', "An outlier – probably a very small group. We should mention it in the report but not overrate it. // Bir aykırı değer – muhtemelen çok küçük bir grup. Raporda belirtmeliyiz ama abartmamalıyız. // Ekstremna vrijednost – vjerovatno vrlo mala grupa. Trebamo je spomenuti u izvještaju, ali ne precjenjivati."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wie verläuft die Kurve?', ['Zuerst steigt sie steil an, dann flacht sie ab.', 'Sie fällt konstant.', 'Sie bleibt immer gleich.'], 0),
      C('speaker_intention', 'Warum betont Paula, dass es „eine Korrelation“ ist?', ['Ein Zusammenhang beweist noch keine Ursache.', 'Sie mag keine Statistik.', 'Die Daten sind gefälscht.'], 0),
      R('interactive_conversation', "Interpret a chart with a colleague: describe the trend, use je … desto / in dem Maße, wie, and warn against overinterpretation. // Bir iş arkadaşınızla grafik yorumlayın. // Tumačite grafikon s kolegom.", [
        ['Kollege', 'Die Grafik zeigt Bildungsjahre und Einkommen. Was siehst du?', "The chart shows years of education and income. What do you see? // Grafik eğitim yılları ve geliri gösteriyor. Ne görüyorsun? // Grafikon pokazuje godine obrazovanja i dohodak. Šta vidiš?"],
        LT(['Je mehr Bildungsjahre, desto höher im Schnitt das Einkommen – der Zusammenhang ist deutlich.', 'Eine Grafik.', 'Bildung ist langweilig.'], 0),
        ['Kollege', 'Also macht Bildung reich?', "So education makes you rich? // Yani eğitim zengin mi ediyor? // Dakle obrazovanje čini bogatim?"],
        LT(['Nicht unbedingt: Das ist eine Korrelation. Auch die Herkunft könnte beides beeinflussen.', 'Ja, auf jeden Fall.', 'Keine Ahnung.'], 0),
      ]),
    ],
  },
  8: {
    i: "Culture: ordoliberalism – an influential German economic idea. // Kültür: ordoliberalizm – etkili bir Alman ekonomi fikri. // Kultura: ordoliberalizam – utjecajna njemačka ekonomska ideja.",
    c: "The 'Soziale Marktwirtschaft' is often described as Germany's economic model; the Federal Cartel Office (Bundeskartellamt) in Bonn reflects the ordoliberal idea that the state must protect competition. // 'Sosyal piyasa ekonomisi' çoğu zaman Almanya'nın ekonomik modeli olarak anılır. // 'Socijalna tržišna ekonomija' često se opisuje kao njemački ekonomski model.",
    v: [n('Ordoliberalismus', 'm', '(kein Plural)', "ordoliberalism // ordoliberalizm // ordoliberalizam"), n('Ordnungspolitik', 'f', '(kein Plural)', "regulatory policy (framework) // düzen politikası // politika regulatornog okvira"), n('Kartellamt', 'n', '(kein Plural)', "competition authority // rekabet kurumu // ured za zaštitu konkurencije"), w('soziale Marktwirtschaft', 'phrase', "social market economy // sosyal piyasa ekonomisi // socijalna tržišna ekonomija", { id: 'soziale-marktwirtschaft' })],
    rd: rd('Ordoliberalismus', 'culture', `
In internationalen Debatten über Wirtschaftspolitik fällt im Zusammenhang mit Deutschland oft ein Begriff, den man außerhalb des deutschsprachigen Raums selten hört: Ordoliberalismus.

Die Denkschule entstand in den 1930er- und 1940er-Jahren an der Universität Freiburg; zu ihren bekanntesten Vertretern gehören der Ökonom Walter Eucken und der Jurist Franz Böhm. Ihre Grundidee: Ein freier Markt funktioniert nicht von selbst. Ohne Regeln neigen Unternehmen dazu, Kartelle zu bilden und Macht zu konzentrieren – und wirtschaftliche Macht kann leicht in politische Macht umschlagen. Der Staat soll deshalb nicht in einzelne Marktprozesse eingreifen, wohl aber einen festen Ordnungsrahmen setzen: Wettbewerb schützen, Monopole verhindern, für stabiles Geld und verlässliches Recht sorgen.

Diese Ideen beeinflussten nach 1945 die „soziale Marktwirtschaft“, deren Begriff auf den Ökonomen Alfred Müller-Armack zurückgeht und die vor allem mit dem damaligen Wirtschaftsminister und späteren Bundeskanzler Ludwig Erhard verbunden wird. Zur sozialen Marktwirtschaft gehört allerdings auch ein sozialer Ausgleich, der über das ordoliberale Programm hinausgeht.

Bis heute zeigen sich ordoliberale Spuren: in der starken Stellung des Bundeskartellamts, in der Betonung von Preisstabilität und solider Haushaltsführung. Kritiker – auch im europäischen Ausland – werfen dieser Tradition vor, sie setze in Krisen zu sehr auf Regeln und Sparsamkeit und zu wenig auf aktive staatliche Investitionen. Befürworter halten dagegen, dass verlässliche Regeln gerade in Krisen Vertrauen schaffen. In dem Maße, wie neue Herausforderungen wie Klimawandel und Digitalisierung große Investitionen erfordern, wird diese Debatte wohl weitergehen.`,
      [['die Denkschule', "school of thought // düşünce okulu // škola mišljenja"], ['das Kartell', "cartel // kartel // kartel"], ['umschlagen in', "to turn into // -e dönüşmek // preći u|pretvoriti se u"], ['der Ordnungsrahmen', "regulatory framework // düzenleyici çerçeve // regulatorni okvir"], ['die Haushaltsführung', "budget management // bütçe yönetimi // upravljanje budžetom"]],
      [
        q('main_idea', 'Was ist die Grundidee des Ordoliberalismus?', ['Der Staat soll einen festen Rahmen setzen, der Wettbewerb schützt, aber nicht in einzelne Marktprozesse eingreifen.', 'Der Staat soll alle Preise festlegen.', 'Der Markt braucht überhaupt keine Regeln.'], 0),
        q('specific_information', 'Wo entstand die Denkschule?', ['an der Universität Freiburg', 'in Bonn', 'in Berlin'], 0),
        q('mc_comprehension', 'Was kritisieren Gegner an der ordoliberalen Tradition?', ['Sie setze in Krisen zu sehr auf Regeln und Sparsamkeit und zu wenig auf Investitionen.', 'Sie verbiete den Wettbewerb.', 'Sie sei zu neu.'], 0),
        TF('Laut Text ist die soziale Marktwirtschaft genau dasselbe wie das ordoliberale Programm.', false),
      ]),
    x: [
      M('word_matching', [['Walter Eucken', 'Freiburger Schule'], ['Alfred Müller-Armack', 'Begriff „soziale Marktwirtschaft“'], ['Ludwig Erhard', 'Wirtschaftsminister, später Bundeskanzler'], ['Bundeskartellamt', 'Schutz des Wettbewerbs']]),
      P('answer_spoken_question', { q: 'Soll der Staat in Krisen eher sparen oder eher investieren? Nehmen Sie Stellung und nutzen Sie mindestens eine Proportionalkonstruktion.', model: 'Ich denke, das hängt von der Art der Krise ab. Je tiefer eine Rezession ist, desto wichtiger sind staatliche Investitionen, weil private Unternehmen dann kaum investieren. Gleichzeitig sollte der Staat in guten Zeiten sparen, damit er in Krisen handlungsfähig ist. Das ist umso wichtiger, als die Zinsen nicht immer niedrig sind.' }),
    ],
  },
  9: {
    i: "Writing: interpreting economic statistics. // Yazma: ekonomik istatistikleri yorumlamak. // Pisanje: tumačenje ekonomske statistike.",
    g: ['de-g-proportional-comparison', "Interpretations use proportional structures (je … desto, in dem Maße, wie, überproportional) and cautious language (deutet darauf hin, lässt vermuten). // Yorumlarda orantı yapıları ve temkinli dil. // Tumačenja koriste proporcionalne strukture i oprezan jezik.",
      [['Die Daten deuten darauf hin, dass die Ungleichheit in dem Maße zunimmt, wie die Vermögenspreise steigen.', "The data suggest that inequality increases as asset prices rise. // Veriler, varlık fiyatları arttıkça eşitsizliğin arttığına işaret ediyor. // Podaci ukazuju na to da nejednakost raste kako rastu cijene imovine."]]],
    v: [w('darauf hindeuten', 'phrase', "to suggest, indicate // işaret etmek // ukazivati na", { id: 'darauf-hindeuten' }), n('Datenlage', 'f', '(kein Plural)', "available data // veri durumu // stanje podataka")],
    r: 'gini-koeffizient medianeinkommen korrelation ausreisser abflachen in-dem-masse-wie umso-mehr-als',
    x: [
      W('description', "Interpret the following fictional data (180–220 words): In the (fictional) country 'Nordland', median household income rose by 8 % between 2014 and 2024 (real), the income of the top 10 % by 21 %, the bottom 10 % by 2 %. The Gini coefficient rose from 0.28 to 0.31. Describe, compare, interpret cautiously and name limitations. Use at least three proportional constructions. Label the data as fictional. // Kurgusal verileri yorumlayın (180–220 sözcük). En az üç orantı yapısı. // Protumačite izmišljene podatke (180–220 riječi). Barem tri proporcionalne konstrukcije.", 180, 220, ['structure', 'clarity', 'grammar', 'vocabulary', 'task'],
        'Einkommensentwicklung in Nordland 2014–2024 (fiktive Daten)\n\nDie vorliegenden Daten zeigen, dass die realen Haushaltseinkommen in Nordland zwischen 2014 und 2024 insgesamt gestiegen sind: Das Medianeinkommen erhöhte sich um acht Prozent. Allerdings verlief die Entwicklung sehr ungleich. Während die oberen zehn Prozent ein Plus von 21 Prozent verzeichneten, stiegen die Einkommen der unteren zehn Prozent nur um zwei Prozent.\n\nDie Spitzeneinkommen sind also überproportional gewachsen. Je höher das Einkommen zu Beginn des Zeitraums war, desto stärker fiel offenbar der Zuwachs aus. Entsprechend stieg der Gini-Koeffizient von 0,28 auf 0,31, was auf eine wachsende Ungleichheit hindeutet.\n\nDieser Befund ist umso bemerkenswerter, als das Land in diesem Zeitraum ein stabiles Wirtschaftswachstum verzeichnete. Offenbar kam der Aufschwung nicht allen Gruppen in gleichem Maße zugute.\n\nBei der Interpretation ist jedoch Vorsicht geboten. Die Daten sagen nichts über die Ursachen aus; denkbar sind etwa Veränderungen am Arbeitsmarkt, steigende Kapitaleinkommen oder Reformen im Steuersystem. Zudem werden Vermögen nicht erfasst, die in der Regel noch ungleicher verteilt sind. Für belastbare Schlussfolgerungen wären daher weitere Analysen erforderlich.',
        ["describes and compares // anlatır ve karşılaştırır // opisuje i upoređuje", "cautious interpretation // temkinli yorum // oprezno tumačenje", "limitations // sınırlılıklar // ograničenja", "three proportional constructions // üç orantı yapısı // tri proporcionalne konstrukcije"]),
    ],
  },
  10: {
    i: "Review: economic analysis and proportional structures. // Tekrar: ekonomik analiz ve orantı yapıları. // Ponavljanje: ekonomska analiza i proporcionalne strukture.",
    g: ['de-g-je-desto', "je + comparative (verb-final), desto/umso + comparative (verb follows): Je länger, desto besser. // je … desto. // je … desto.",
      [['Je früher man investiert, desto stärker wirkt der Zinseszins.', "The earlier you invest, the stronger the effect of compound interest. // Ne kadar erken yatırım yapılırsa bileşik faizin etkisi o kadar güçlü olur. // Što ranije uložiš, to jače djeluje složena kamata."]]],
    r: 'bruttoinlandsprodukt arbeitslosenquote inflationsrate kennzahl saisonbereinigt real-wirtschaft wohlergehen in-zunehmendem-masse ueberproportional konjunkturprognose umso-mehr-als je-nachdem gini-koeffizient umverteilung ordoliberalismus',
    x: [
      Z('multiple_blanks', 'Je älter die Bevölkerung wird, ___ höher steigen die Rentenausgaben. Das ist umso problematischer, ___ weniger junge Menschen einzahlen.', [['desto/umso', ['desto', 'als', 'wie']], ['als', ['als', 'wie', 'desto']]]),
      I('sentence_transformation', 'Mit „in dem Maße, wie“: Je mehr Menschen online einkaufen, desto mehr Läden schließen.', ['In dem Maße, wie mehr Menschen online einkaufen, schließen mehr Läden.', 'In dem Maße, wie Menschen online einkaufen, schließen Läden.']),
      M('definition_matching', [['real', 'preisbereinigt'], ['saisonbereinigt', 'ohne jahreszeitliche Effekte'], ['der Ausreißer', 'auffälliger Einzelwert'], ['abflachen', 'weniger steil werden']]),
      C('correct_sentence_selection', 'Welcher Satz drückt eine Abhängigkeit aus?', ['Je nachdem, wie hoch die Zinsen sind, lohnt sich das Sparen mehr oder weniger.', 'Obwohl die Zinsen hoch sind, lohnt sich das Sparen.', 'Die Zinsen sind hoch, und das Sparen lohnt sich.'], 0),
      C('reverse_translation', "gross domestic product // gayrisafi yurt içi hasıla // bruto domaći proizvod", ['das Bruttoinlandsprodukt', 'das Bruttosozialamt', 'der Inlandsbruttowert'], 0),
    ],
  },
};
