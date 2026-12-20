const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Chart vocabulary: bar chart, curve, share. // Grafik sözcükleri. // Vokabular grafikona.",
    v: [
      n('Balkendiagramm', 'n', 'die Balkendiagramme', "bar chart // çubuk grafik // stupčasti dijagram"),
      n('Kreisdiagramm', 'n', 'die Kreisdiagramme', "pie chart // pasta grafik // kružni dijagram"),
      n('Liniendiagramm', 'n', 'die Liniendiagramme', "line graph // çizgi grafik // linijski dijagram"),
      n('Kurve', 'f', 'die Kurven', "curve // eğri // kriva", { id: 'kurve-diagramm' }),
      n('Achse', 'f', 'die Achsen', "axis // eksen // osa", { id: 'achse-diagramm' }),
      n('Legende', 'f', 'die Legenden', "legend, key // açıklama, lejant // legenda", { id: 'legende-diagramm' }),
      n('Säule', 'f', 'die Säulen', "column, bar // sütun // stupac", { id: 'saeule-diagramm' }),
    ],
    r: 'anteil befragte',
    s: [
      s('Das Kreisdiagramm zeigt die Anteile der verschiedenen Verkehrsmittel.', "The pie chart shows the shares of the different means of transport. // Pasta grafik farklı ulaşım araçlarının paylarını gösteriyor. // Kružni dijagram prikazuje udjele različitih prijevoznih sredstava.", 'Kreisdiagramm'),
      s('Auf der x-Achse sind die Jahre abgetragen, auf der y-Achse die Umsätze in Millionen Euro.', "The years are plotted on the x-axis, sales in millions of euros on the y-axis. // x ekseninde yıllar, y ekseninde milyon avro cinsinden satışlar gösteriliyor. // Na x-osi su nanesene godine, na y-osi prihodi u milionima eura.", 'Achse'),
    ],
    x: [
      M('definition_matching', [['das Kreisdiagramm', 'zeigt Anteile an einem Ganzen'], ['das Liniendiagramm', 'zeigt Entwicklungen über die Zeit'], ['das Balkendiagramm', 'vergleicht Werte verschiedener Kategorien'], ['die Legende', 'erklärt Farben und Symbole']]),
      C('scenario_decision', 'Sie wollen die Entwicklung der Mieten von 2010 bis 2024 zeigen. Welche Grafik ist am besten?', ['ein Liniendiagramm', 'ein Kreisdiagramm', 'eine Legende'], 0),
      P('describe_image', { q: 'Stellen Sie sich ein Kreisdiagramm vor: „Wie kommen Beschäftigte zur Arbeit?“ (fiktive Zahlen) – Auto 45 %, ÖPNV 25 %, Fahrrad 15 %, zu Fuß 10 %, Sonstiges 5 %. Beschreiben Sie es in drei bis vier Sätzen.', model: 'Das Kreisdiagramm zeigt, mit welchen Verkehrsmitteln Beschäftigte zur Arbeit kommen; die Zahlen sind fiktiv. Knapp die Hälfte, nämlich 45 Prozent, fährt mit dem Auto. Ein Viertel nutzt öffentliche Verkehrsmittel, während 15 Prozent das Fahrrad nehmen. Nur jeder Zehnte geht zu Fuß.' }),
    ],
  },
  2: {
    i: "Verbs of change: steigen um / auf, sich halbieren, stagnieren. // Değişim fiilleri. // Glagoli promjene.",
    g: ['de-g-describing-data', "um = by (difference), auf = to (new value), von … auf = from … to, bei = at (level). // um = fark, auf = yeni değer. // um = razlika, auf = nova vrijednost.",
      [['Die Zahl der Fahrgäste stieg um zwölf Prozent auf 1,4 Millionen.', "The number of passengers rose by twelve per cent to 1.4 million. // Yolcu sayısı yüzde on iki artarak 1,4 milyona ulaştı. // Broj putnika porastao je za dvanaest posto na 1,4 miliona."]]],
    v: [vb('sich halbieren', 'halbiert sich|halbierte sich|hat sich halbiert', "to halve // yarıya inmek // prepoloviti se", { id: 'sich-halbieren' }), vb('einbrechen', 'bricht ein|brach ein|ist eingebrochen', "to collapse, slump // çökmek, sert düşmek // naglo pasti|urušiti se", { id: 'einbrechen-zahlen' }), vb('zurückgehen', 'geht zurück|ging zurück|ist zurückgegangen', "to decline // gerilemek // opadati", { id: 'zurueckgehen' })],
    r: 'stagnieren sinken schwanken sich-verdoppeln',
    x: [
      Z('multiple_blanks', 'Die Arbeitslosenquote sank ___ 0,3 Prozentpunkte ___ 5,7 Prozent. Im Vorjahr hatte sie noch ___ 6 Prozent gelegen.', [['um', ['um', 'auf', 'bei']], ['auf', ['auf', 'um', 'bei']], ['bei', ['bei', 'um', 'auf']]]),
      I('sentence_transformation', 'Mit „sich halbieren“: Früher gab es 400 Filialen, heute nur noch 200.', ['Die Zahl der Filialen hat sich halbiert.']),
      C('correct_sentence_selection', 'Die Werte lagen 2020 bei 50, 2021 bei 51, 2022 bei 50. Was passt?', ['Die Werte stagnierten.', 'Die Werte brachen ein.', 'Die Werte verdoppelten sich.'], 0),
      C('tense_selection', 'Welche Hilfsverbform passt? Die Verkaufszahlen ___ im Frühjahr drastisch eingebrochen.', ['sind', 'haben', 'werden'], 0),
    ],
  },
  3: {
    i: "Reading: results of a survey (fictional report). // Okuma: bir anketin sonuçları. // Čitanje: rezultati ankete.",
    g: ['de-g-describing-data', "Reports combine verbs of change, proportions and interpretation: Gut die Hälfte gab an …; Auffällig ist, dass … // Raporlar değişim fiilleri, oranlar ve yorumu birleştirir. // Izvještaji kombinuju glagole promjene, udjele i tumačenje.",
      [['Auffällig ist, dass der Anteil bei den Jüngeren fast doppelt so hoch liegt.', "It is striking that the share among younger people is almost twice as high. // Dikkat çekici olan, gençlerdeki payın neredeyse iki kat yüksek olması. // Upadljivo je da je udio kod mlađih gotovo dvostruko veći."]]],
    v: [n('Umfrageergebnis', 'n', 'die Umfrageergebnisse', "survey result // anket sonucu // rezultat ankete"), n('Altersgruppe', 'f', 'die Altersgruppen', "age group // yaş grubu // starosna grupa", { id: 'altersgruppe' }), w('auffällig', 'adjective', "striking, conspicuous // dikkat çekici // upadljiv", { id: 'auffaellig' })],
    r: 'befragte stichprobe repraesentativ',
    rd: rd('Ergebnisse einer Umfrage', 'professional', `
Fiktives Beispiel – Kurzbericht: Lesegewohnheiten in der Stadt Nordheim

Im Auftrag der Stadtbibliothek wurden im März 1.200 Einwohnerinnen und Einwohner ab 16 Jahren telefonisch und online befragt. Die Stichprobe wurde nach Alter und Geschlecht gewichtet.

Gut die Hälfte der Befragten (52 %) gab an, mindestens ein Buch pro Monat zu lesen. Im Vergleich zur letzten Befragung vor fünf Jahren ist dieser Anteil um vier Prozentpunkte gesunken. Deutlich gestiegen ist dagegen die Nutzung von Hörbüchern: Hörten damals rund 15 Prozent regelmäßig Hörbücher, sind es heute knapp 30 Prozent – der Anteil hat sich also fast verdoppelt.

Auffällig sind die Unterschiede zwischen den Altersgruppen. Während bei den über 60-Jährigen fast zwei Drittel regelmäßig gedruckte Bücher lesen, ist es bei den 16- bis 29-Jährigen nur gut ein Drittel. Letztere greifen dafür überdurchschnittlich häufig zu E-Books und Hörbüchern. Insgesamt lässt sich also nicht von einem Rückgang des Lesens sprechen, sondern eher von einer Verschiebung zwischen den Medien.

Die Bibliothek selbst nutzen knapp 40 Prozent der Befragten mindestens einmal im Jahr. Als häufigster Grund für die Nichtnutzung wurde „keine Zeit“ genannt (38 %), gefolgt von „Öffnungszeiten passen nicht“ (24 %). Daraus lässt sich schließen, dass längere oder flexiblere Öffnungszeiten die Nutzung erhöhen könnten – ob dies tatsächlich zutrifft, müsste allerdings ein Pilotversuch zeigen.`,
      [['gewichten', "to weight (statistics) // ağırlıklandırmak // ponderisati"], ['überdurchschnittlich', "above average // ortalamanın üstünde // iznadprosječno"], ['die Verschiebung', "shift // kayma // pomak"], ['die Nichtnutzung', "non-use // kullanılmama // nekorištenje"]],
      [
        q('main_idea', 'Was ist das wichtigste Ergebnis?', ['Es wird nicht weniger gelesen, aber die Medien verschieben sich.', 'Niemand liest mehr Bücher.', 'Die Bibliothek ist überfüllt.'], 0),
        q('specific_information', 'Wie hat sich der Anteil der Hörbuch-Nutzer entwickelt?', ['von rund 15 % auf knapp 30 %', 'von 52 % auf 48 %', 'er ist gleich geblieben'], 0),
        q('mc_comprehension', 'Wie formuliert der Bericht die Schlussfolgerung zu den Öffnungszeiten?', ['vorsichtig – ein Pilotversuch müsste es zeigen', 'als bewiesene Tatsache', 'gar nicht'], 0),
        TF('Der Anteil derjenigen, die monatlich ein Buch lesen, ist um vier Prozent gesunken.', false),
      ]),
    x: [
      C('specific_information', 'Was war der zweithäufigste Grund, die Bibliothek nicht zu nutzen?', ['Die Öffnungszeiten passen nicht.', 'Keine Zeit.', 'Zu teuer.'], 0),
    ],
  },
  4: {
    i: "Proportions and approximations: knapp ein Drittel, rund 40 Prozent, gut die Hälfte. // Oranlar ve yaklaşık değerler. // Udjeli i približne vrijednosti.",
    g: ['de-g-describing-data', "knapp = slightly under, gut/über = slightly over, rund/etwa/circa = about; ein Drittel + singular verb. // knapp biraz az, gut biraz fazla. // knapp nešto manje, gut nešto više.",
      [['Knapp ein Drittel der Befragten gab an, nie Sport zu treiben.', "Just under a third of respondents said they never do sport. // Katılımcıların üçte birinden biraz azı hiç spor yapmadığını söyledi. // Nešto manje od trećine ispitanika navelo je da se nikad ne bavi sportom."]]],
    v: [w('knapp', 'adverb', "just under // biraz az, kıl payı // nešto manje od|jedva", { id: 'knapp-zahl' }), w('rund', 'adverb', "around, about // yaklaşık // oko|otprilike", { id: 'rund-zahl' }), n('Drittel', 'n', 'die Drittel', "third // üçte bir // trećina", { id: 'drittel' }), w('jeder Zehnte', 'phrase', "one in ten // her on kişiden biri // svaki deseti", { id: 'jeder-zehnte' })],
    r: 'viertel',
    x: [
      M('word_matching', [['48 %', 'knapp die Hälfte'], ['26 %', 'gut ein Viertel'], ['10 %', 'jeder Zehnte'], ['66 %', 'zwei Drittel']]),
      I('sentence_transformation', 'Mit Bruchzahl und Annäherung: 34 Prozent der Befragten sind unzufrieden.', ['Gut ein Drittel der Befragten ist unzufrieden.', 'Rund ein Drittel der Befragten ist unzufrieden.', 'Etwa ein Drittel der Befragten ist unzufrieden.']),
      C('correct_sentence_selection', 'Welche Formulierung passt zu 74 %?', ['knapp drei Viertel', 'gut drei Viertel', 'die Hälfte'], 0),
      Z('fill_blank', 'Ein Drittel der Teilnehmenden ___ die Schulung abgebrochen.', [['hat', ['hat', 'haben', 'ist']]]),
    ],
  },
  5: {
    i: "Listening: presenting quarterly figures (fictional). // Dinleme: çeyrek rakamlarını sunmak. // Slušanje: predstavljanje kvartalnih brojki.",
    v: [n('Quartal', 'n', 'die Quartale', "quarter (of a year) // çeyrek (yıl) // kvartal"), n('Vorjahreszeitraum', 'm', 'die Vorjahreszeiträume', "same period last year // geçen yılın aynı dönemi // isti period prošle godine"), w('unterm Strich', 'phrase', "bottom line, all in all // sonuç olarak // na kraju krajeva|sve u svemu")],
    r: 'umsatz hoechststand sich-halbieren',
    d: dl("Quartalszahlen präsentieren // Çeyrek rakamlarını sunmak // Predstavljanje kvartalnih brojki", "Fictional: the head of sales of a mid-sized bicycle manufacturer presents the third-quarter figures to staff. // Kurgusal: orta ölçekli bir bisiklet üreticisinin satış müdürü üçüncü çeyrek rakamlarını sunuyor. // Izmišljeno: šefica prodaje srednje velikog proizvođača bicikala predstavlja brojke za treći kvartal.", [
      ['Frau Lang', 'Guten Morgen zusammen. Ich stelle Ihnen kurz die Zahlen für das dritte Quartal vor. Auf der ersten Folie sehen Sie den Umsatz.', "Good morning, everyone. I'll briefly present the figures for the third quarter. On the first slide you see sales. // Herkese günaydın. Üçüncü çeyrek rakamlarını kısaca sunacağım. İlk slaytta satışları görüyorsunuz. // Dobro jutro svima. Ukratko ću vam predstaviti brojke za treći kvartal. Na prvom slajdu vidite prihod."],
      ['Frau Lang', 'Der Umsatz ist im Vergleich zum Vorjahreszeitraum um acht Prozent auf 21 Millionen Euro gestiegen. Das ist der höchste Wert in einem dritten Quartal seit Gründung des Unternehmens.', "Sales rose by eight per cent compared with the same period last year, to 21 million euros. That is the highest value in a third quarter since the company was founded. // Satışlar geçen yılın aynı dönemine göre yüzde sekiz artarak 21 milyon avroya ulaştı. Bu, şirketin kuruluşundan bu yana bir üçüncü çeyrekteki en yüksek değer. // Prihod je u odnosu na isti period prošle godine porastao za osam posto na 21 milion eura. To je najveća vrijednost u trećem kvartalu od osnivanja firme."],
      ['Frau Lang', 'Getragen wurde das Wachstum vor allem von E-Bikes: Sie machen inzwischen knapp zwei Drittel unseres Umsatzes aus. Klassische Fahrräder sind dagegen weiter rückläufig; ihr Absatz ist um rund ein Fünftel zurückgegangen.', "The growth was driven mainly by e-bikes: they now account for just under two thirds of our sales. Classic bicycles, on the other hand, continue to decline; their sales fell by around a fifth. // Büyümeyi özellikle e-bisikletler taşıdı: Artık satışlarımızın üçte ikisinden biraz azını oluşturuyorlar. Klasik bisikletler ise gerilemeye devam ediyor; satışları yaklaşık beşte bir düştü. // Rast su prije svega nosili e-bicikli: oni sada čine nešto manje od dvije trećine našeg prihoda. Klasični bicikli, s druge strane, i dalje opadaju; njihova prodaja pala je za oko petinu."],
      ['Mitarbeiter', 'Und wie sieht es mit dem Gewinn aus?', "And what about profit? // Peki kâr ne durumda? // A kakva je situacija s dobiti?"],
      ['Frau Lang', 'Der ist leider nicht im gleichen Maß gewachsen, weil die Kosten für Batterien gestiegen sind. Unterm Strich liegt der Gewinn etwa auf Vorjahresniveau – er stagniert also.', "Unfortunately it didn't grow to the same extent because battery costs rose. All in all, profit is about at the previous year's level – so it's stagnating. // Ne yazık ki aynı ölçüde artmadı çünkü batarya maliyetleri yükseldi. Sonuç olarak kâr yaklaşık geçen yılın seviyesinde – yani yerinde sayıyor. // Nažalost nije porasla u istoj mjeri jer su troškovi baterija porasli. Sve u svemu, dobit je otprilike na nivou prošle godine – dakle stagnira."],
    ]),
    x: [
      C('extended_listening', 'Um wie viel ist der Umsatz gestiegen?', ['um acht Prozent auf 21 Millionen Euro', 'auf acht Prozent', 'um 21 Millionen Euro'], 0),
      C('extended_listening', 'Welchen Anteil am Umsatz haben E-Bikes?', ['knapp zwei Drittel', 'gut die Hälfte', 'ein Fünftel'], 0),
      C('extended_listening', 'Warum ist der Gewinn nicht gestiegen?', ['Die Kosten für Batterien sind gestiegen.', 'Es wurden weniger E-Bikes verkauft.', 'Die Preise wurden gesenkt.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Unterm Strich liegt der Gewinn etwa auf Vorjahresniveau.'], { audio: 'Unterm Strich liegt der Gewinn etwa auf Vorjahresniveau.' }),
    ],
  },
  6: {
    i: "Speaking: presenting and interpreting a chart. // Konuşma: bir grafiği sunmak ve yorumlamak. // Govor: predstavljanje i tumačenje grafikona.",
    g: ['de-g-describing-data', "Oral chart presentation: topic and source – most important finding – details and comparisons – interpretation (with hedging). // Sözlü grafik sunumu. // Usmeno predstavljanje grafikona.",
      [['Was mir besonders auffällt, ist der starke Anstieg ab 2020.', "What particularly strikes me is the sharp increase from 2020. // Özellikle dikkatimi çeken, 2020'den itibaren görülen sert artış. // Ono što mi posebno upada u oči je snažan porast od 2020."]]],
    v: [n('Anstieg', 'm', 'die Anstiege', "increase, rise // artış // porast", { id: 'anstieg' }), n('Rückgang', 'm', 'die Rückgänge', "decline // düşüş // pad", { id: 'rueckgang' }), w('im Vergleich zu', 'phrase', "compared with // … ile karşılaştırıldığında // u poređenju s", { id: 'im-vergleich-zu' })],
    r: 'kurve-diagramm achse-diagramm auffaellig',
    x: [
      P('presentation', { q: 'Präsentieren Sie folgende (fiktive) Grafik in ca. 90 Sekunden: Liniendiagramm „Anteil der Beschäftigten, die mindestens einen Tag pro Woche im Homeoffice arbeiten“ – 2018: 12 %, 2019: 13 %, 2020: 35 %, 2021: 38 %, 2022: 27 %, 2023: 25 %. Beschreiben Sie die Entwicklung und nennen Sie mögliche Gründe (vorsichtig formuliert).', model: 'Das Liniendiagramm zeigt, wie hoch der Anteil der Beschäftigten war, die mindestens einen Tag pro Woche im Homeoffice arbeiten; die Zahlen sind fiktiv. Bis 2019 lag der Anteil relativ stabil bei rund 12 bis 13 Prozent. Im Jahr 2020 stieg er dann sprunghaft auf 35 Prozent – er hat sich also fast verdreifacht – und erreichte 2021 mit 38 Prozent seinen Höchststand. Seitdem ist er wieder zurückgegangen, auf zuletzt ein Viertel. Auffällig ist, dass der Wert aber deutlich über dem Niveau vor 2020 bleibt. Der starke Anstieg dürfte mit der Pandemie zusammenhängen. Dass der Anteil danach nicht auf das alte Niveau gesunken ist, deutet darauf hin, dass sich das Homeoffice zumindest teilweise dauerhaft etabliert hat.' }),
      O('sentence_ordering', 'Ordnen Sie die Teile einer Grafikbeschreibung.', 'Thema und Quelle der Grafik nennen || die wichtigste Entwicklung beschreiben || Details und Vergleiche ergänzen || Auffälligkeiten hervorheben || vorsichtig interpretieren'),
    ],
  },
  7: {
    i: "Interpreting results: Daraus lässt sich schließen … // Sonuçları yorumlamak. // Tumačenje rezultata.",
    v: [
      w('daraus lässt sich schließen', 'phrase', "from this it can be concluded // buradan şu sonuç çıkarılabilir // iz toga se može zaključiti", { id: 'daraus-laesst-sich-schliessen' }),
      w('Rückschlüsse ziehen auf', 'phrase', "to draw conclusions about // … hakkında sonuç çıkarmak // izvući zaključke o", { id: 'rueckschluesse-ziehen' }),
      w('mit Vorsicht zu genießen', 'phrase', "to be taken with a pinch of salt // ihtiyatla karşılanmalı // treba uzeti s rezervom"),
      vb('hindeuten auf', 'deutet hin|deutete hin|hat hingedeutet', "to point to, indicate // işaret etmek // ukazivati na", { id: 'hindeuten-auf' }),
      w('überproportional', 'adjective', "disproportionately (high) // orantısız biçimde yüksek // nesrazmjerno (visok)"),
      n('Ausreißerwert', 'm', 'die Ausreißerwerte', "outlier value // aykırı değer // ekstremna vrijednost"),
    ],
    r: 'aussagekraeftig selektionsverzerrung',
    s: [
      s('Da nur 80 Personen befragt wurden, sind die Ergebnisse mit Vorsicht zu genießen.', "Since only 80 people were surveyed, the results should be taken with a pinch of salt. // Sadece 80 kişiyle anket yapıldığından sonuçlar ihtiyatla karşılanmalı. // Budući da je anketirano samo 80 osoba, rezultate treba uzeti s rezervom.", 'Vorsicht zu genießen'),
      s('Frauen sind in Führungspositionen weiterhin unterrepräsentiert, in Teilzeitstellen dagegen überproportional vertreten.', "Women remain underrepresented in leadership positions but disproportionately represented in part-time jobs. // Kadınlar yönetim pozisyonlarında hâlâ az temsil ediliyor, yarı zamanlı işlerde ise orantısız biçimde çok. // Žene su i dalje nedovoljno zastupljene na rukovodećim pozicijama, a nesrazmjerno zastupljene na poslovima s nepunim radnim vremenom.", 'überproportional'),
    ],
    x: [
      K('word_categorization', [['sichere Schlussfolgerung', ['Daraus folgt eindeutig, dass …', 'Die Daten belegen, dass …']], ['vorsichtige Interpretation', ['Das deutet darauf hin, dass …', 'Daraus lässt sich vermuten, dass …', 'mit Vorsicht zu genießen']]]),
      C('scenario_decision', 'Eine Online-Umfrage auf einer Gaming-Website ergibt: 90 % spielen täglich. Welche Interpretation ist angemessen?', ['Rückschlüsse auf die Gesamtbevölkerung sind nicht möglich.', 'Daraus lässt sich schließen, dass 90 % aller Menschen täglich spielen.', 'Das Ergebnis ist eindeutig repräsentativ.'], 0),
      I('complete_sentence', "Complete: 'Die steigenden Zahlen deuten darauf …, dass das Angebot gut angenommen wird.' // Tamamlayın. // Dopunite.", ['hin']),
    ],
  },
  8: {
    i: "Dialogue: discussing figures in a team. // Diyalog: rakamları ekipte tartışmak. // Dijalog: razgovor o brojkama u timu.",
    v: [w('Wie kommt dieser Wert zustande?', 'phrase', "How does this figure come about? // Bu değer nasıl oluşuyor? // Kako je nastala ova vrijednost?", { id: 'wie-kommt-dieser-wert-zustande' }), n('Bezugsgröße', 'f', 'die Bezugsgrößen', "reference value, base // referans büyüklük // referentna veličina"), w('hochrechnen', 'verb', "to extrapolate // tahmin yürütmek, projeksiyon yapmak // ekstrapolirati", { id: 'hochrechnen' })],
    r: 'prozentpunkt durchschnittswert',
    d: dl("Die Zahlen im Team besprechen // Rakamları ekipte tartışmak // Razgovor o brojkama u timu", "In an NGO, Tobias presents donation figures; colleague Nadia asks precise questions. // Bir STK'da Tobias bağış rakamlarını sunuyor; meslektaşı Nadia kesin sorular soruyor. // U nevladinoj organizaciji Tobias predstavlja brojke donacija; kolegica Nadia postavlja precizna pitanja.", [
      ['Tobias', 'Super Nachrichten: Die Online-Spenden sind um 60 Prozent gestiegen!', "Great news: online donations are up 60 per cent! // Harika haber: Çevrimiçi bağışlar yüzde 60 arttı! // Odlične vijesti: online donacije porasle su za 60 posto!"],
      ['Nadia', 'Klingt toll. Was ist denn die Bezugsgröße? Von wie viel auf wie viel?', "Sounds great. What's the base? From how much to how much? // Harika görünüyor. Referans nedir? Kaçtan kaça? // Zvuči super. Koja je referentna veličina? Sa koliko na koliko?"],
      ['Tobias', 'Von 5.000 auf 8.000 Euro im Monat.', "From 5,000 to 8,000 euros a month. // Ayda 5.000'den 8.000 avroya. // Sa 5.000 na 8.000 eura mjesečno."],
      ['Nadia', 'Okay, das ist ein schöner Anstieg. Aber wie sieht es mit den Spenden insgesamt aus? Wenn gleichzeitig die Überweisungen zurückgegangen sind, haben wir vielleicht nur eine Verschiebung.', "OK, that's a nice increase. But what about donations overall? If bank transfers fell at the same time, we may just have a shift. // Tamam, güzel bir artış. Ama toplam bağışlar ne durumda? Aynı anda havaleler düştüyse belki sadece bir kayma vardır. // Dobro, to je lijep porast. Ali kako stoje donacije ukupno? Ako su istovremeno uplate opale, možda imamo samo pomak."],
      ['Tobias', 'Hm, gute Frage. Die Gesamtspenden sind … um etwa drei Prozent gestiegen.', "Hm, good question. Total donations rose by … about three per cent. // Hım, iyi soru. Toplam bağışlar … yaklaşık yüzde üç arttı. // Hm, dobro pitanje. Ukupne donacije porasle su za … otprilike tri posto."],
      ['Nadia', 'Dann sollten wir im Bericht beides nennen: das starke Wachstum online und die leichte Steigerung insgesamt. Sonst wirkt es, als hätten wir viel mehr Geld – und das wäre irreführend.', "Then we should mention both in the report: the strong growth online and the slight overall increase. Otherwise it looks as if we have much more money – and that would be misleading. // O zaman raporda ikisini de belirtmeliyiz: çevrimiçi güçlü büyümeyi ve toplamdaki hafif artışı. Yoksa çok daha fazla paramız varmış gibi görünür – bu da yanıltıcı olur. // Onda u izvještaju trebamo navesti oboje: snažan rast online i blagi porast ukupno. Inače izgleda kao da imamo mnogo više novca – a to bi bilo obmanjujuće."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum fragt Nadia nach der Bezugsgröße?', ['Weil ein Prozentwert ohne Ausgangswert wenig aussagt.', 'Weil sie Tobias nicht glaubt.', 'Weil sie rechnen üben will.'], 0),
      C('dialogue_comprehension', 'Was zeigt sich bei den Gesamtspenden?', ['Sie sind nur leicht gestiegen – vermutlich hat sich ein Teil verschoben.', 'Sie haben sich verdoppelt.', 'Sie sind eingebrochen.'], 0),
      R('roleplay', "A colleague says: 'Complaints have tripled!' Ask precise questions about the data before reacting. // Bir meslektaş 'Şikâyetler üç katına çıktı!' diyor. Tepki vermeden önce veriler hakkında kesin sorular sorun. // Kolega kaže: 'Žalbe su se utrostručile!' Postavite precizna pitanja o podacima.", [
        ['Kollege', 'Katastrophe! Die Beschwerden haben sich verdreifacht!', "Disaster! Complaints have tripled! // Felaket! Şikâyetler üç katına çıktı! // Katastrofa! Žalbe su se utrostručile!"],
        LT(['Okay, lass uns genau hinschauen: Von wie vielen auf wie viele? Und in welchem Zeitraum – und hat sich gleichzeitig die Zahl der Kunden verändert?', 'Oh nein, wir sind erledigt!', 'Das glaube ich nicht.'], 0),
        ['Kollege', 'Von vier auf zwölf. Im letzten Monat. Wir hatten aber auch doppelt so viele Bestellungen wegen der Aktion.', "From four to twelve. Last month. But we also had twice as many orders because of the promotion. // Dörtten on ikiye. Geçen ay. Ama kampanya yüzünden iki kat fazla siparişimiz de vardı. // Sa četiri na dvanaest. Prošlog mjeseca. Ali imali smo i duplo više narudžbi zbog akcije."],
        LT(['Dann ist die Beschwerdequote zwar gestiegen, aber bei so kleinen Zahlen sollten wir vorsichtig sein. Schauen wir uns die Gründe der zwölf Beschwerden an.', 'Also ist alles gut.', 'Dann ist alles noch schlimmer.'], 0),
      ]),
    ],
  },
  9: {
    i: "Writing: a data report – describing and interpreting. // Yazma: veri raporu. // Pisanje: izvještaj o podacima.",
    g: ['de-g-describing-data', "Data report: introduction (topic, source) – main trend – details with exact prepositions – comparison – cautious interpretation – conclusion. // Veri raporu yapısı. // Struktura izvještaja o podacima.",
      [['Im Vergleich zu 2019 hat sich der Anteil nahezu verdreifacht, ist seit 2021 jedoch wieder leicht rückläufig.', "Compared with 2019 the share has almost tripled, but has been declining slightly again since 2021. // 2019'a kıyasla pay neredeyse üç katına çıktı, ancak 2021'den beri yeniden hafif düşüşte. // U poređenju s 2019. udio se gotovo utrostručio, ali od 2021. ponovo blago opada."]]],
    v: [w('rückläufig', 'adjective', "declining // gerileyen // opadajući", { id: 'ruecklaeufig' }), w('nahezu', 'adverb', "almost, nearly // neredeyse // gotovo|skoro", { id: 'nahezu' })],
    r: 'anstieg rueckgang im-vergleich-zu daraus-laesst-sich-schliessen knapp-zahl rund-zahl',
    x: [
      W('description', "Write a data report (180–220 words) on this fictional table 'Wie informieren sich Menschen über Politik? (Hauptquelle, in %)': 2015 – Fernsehen 50, Zeitung 25, Online-Nachrichten 18, soziale Medien 7; 2024 – Fernsehen 35, Zeitung 12, Online-Nachrichten 28, soziale Medien 25. Describe the developments with exact prepositions, compare, and interpret cautiously. // Bu kurgusal tablo hakkında bir veri raporu yazın (180–220 sözcük). // Napišite izvještaj (180–220 riječi) o ovoj izmišljenoj tabeli.", 180, 220, ['structure', 'grammar', 'vocabulary', 'clarity'],
        'Die Tabelle (fiktive Daten) zeigt, welche Medien Menschen 2015 und 2024 hauptsächlich nutzten, um sich über Politik zu informieren.\n\nDas Fernsehen ist zwar nach wie vor die wichtigste Quelle, hat aber deutlich an Bedeutung verloren: Sein Anteil sank von der Hälfte auf rund ein Drittel, also um 15 Prozentpunkte. Noch stärker fällt der Rückgang bei der Zeitung aus, deren Anteil sich mehr als halbiert hat – von einem Viertel auf nur noch 12 Prozent.\n\nIm Gegensatz dazu haben digitale Quellen kräftig zugelegt. Online-Nachrichten stiegen um zehn Prozentpunkte auf 28 Prozent. Am auffälligsten ist jedoch die Entwicklung der sozialen Medien: Ihr Anteil hat sich von 7 auf 25 Prozent mehr als verdreifacht, sodass inzwischen jeder Vierte Politik vor allem über soziale Netzwerke verfolgt.\n\nDaraus lässt sich schließen, dass sich die politische Information zunehmend ins Internet verlagert. Ob dies mit einer geringeren Qualität der Informationen einhergeht, lässt sich aus den Zahlen allein nicht ableiten; es deutet jedoch darauf hin, dass Medienkompetenz in Zukunft noch wichtiger werden dürfte. Einschränkend ist anzumerken, dass nur die Hauptquelle erfragt wurde – viele Menschen nutzen vermutlich mehrere Medien parallel.',
        ["exact prepositions (um/auf/von) // doğru edatlar // tačni prijedlozi", "comparison // karşılaştırma // poređenje", "cautious interpretation // temkinli yorum // oprezno tumačenje", "limitation // sınırlılık // ograničenje"]),
    ],
  },
  10: {
    i: "Review: data and reports. // Tekrar: veriler ve raporlar. // Ponavljanje: podaci i izvještaji.",
    g: ['de-g-proportional-comparison', "je … desto/umso with data: Je älter die Befragten, desto häufiger lesen sie gedruckte Zeitungen. // Verilerle je … desto. // je … desto s podacima.",
      [['Je höher das Einkommen, desto größer ist in der Regel der Anteil, der gespart wird.', "The higher the income, the larger, as a rule, the share that is saved. // Gelir ne kadar yüksekse, genellikle tasarruf edilen pay o kadar büyüktür. // Što je viši prihod, to je u pravilu veći udio koji se štedi."]]],
    r: 'balkendiagramm kreisdiagramm liniendiagramm legende-diagramm sich-halbieren einbrechen-zahlen zurueckgehen umfrageergebnis altersgruppe drittel jeder-zehnte quartal vorjahreszeitraum unterm-strich anstieg rueckgang mit-vorsicht-zu-geniessen ueberproportional bezugsgroesse ruecklaeufig nahezu',
    x: [
      Z('multiple_blanks', 'Der Absatz ging ___ 15 % zurück und lag am Ende ___ 3,2 Millionen Stück.', [['um', ['um', 'auf', 'bei']], ['bei', ['bei', 'um', 'von']]]),
      I('sentence_transformation', 'Mit „je … desto“: Die Befragten sind jünger. Sie nutzen häufiger Streamingdienste.', ['Je jünger die Befragten sind, desto häufiger nutzen sie Streamingdienste.']),
      M('definition_matching', [['rückläufig', 'abnehmend'], ['nahezu', 'fast'], ['unterm Strich', 'insgesamt betrachtet'], ['die Bezugsgröße', 'Wert, auf den sich eine Angabe bezieht']]),
      C('correct_sentence_selection', 'Der Anteil stieg von 8 % auf 12 %. Welche Aussage ist korrekt?', ['Der Anteil stieg um 4 Prozentpunkte, also um 50 Prozent.', 'Der Anteil stieg um 4 Prozent.', 'Der Anteil stieg auf 50 Prozent.'], 0),
    ],
  },
};
