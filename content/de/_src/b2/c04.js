const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Useful phrases for presentations: introducing, structuring and concluding. // Sunumlar için kalıplar: giriş, yapılandırma ve kapanış. // Korisni izrazi za prezentacije: uvod, struktura i zaključak.",
    v: [
      n('Vortrag', 'm', 'die Vorträge', "talk, lecture // konuşma, sunum // predavanje|izlaganje"),
      n('Folie', 'f', 'die Folien', "slide // slayt // slajd"),
      n('Gliederung', 'f', 'die Gliederungen', "outline, structure // ana hatlar, plan // struktura|plan"),
      n('Überblick', 'm', 'die Überblicke', "overview // genel bakış // pregled"),
      n('Fazit', 'n', 'die Fazits', "conclusion // sonuç // zaključak"),
      n('Publikum', 'n', '(kein Plural)', "audience // dinleyiciler, seyirci // publika"),
      vb('eingehen auf', 'geht ein auf|ging ein auf|ist eingegangen auf', "to go into, to address // -e değinmek, ele almak // osvrnuti se na", { id: 'eingehen-auf' }),
      w('abschließend', 'adverb', "finally, in conclusion // son olarak // na kraju|zaključno"),
    ],
    r: 'einleitung schluss praesentation',
    s: [
      s('Zunächst gebe ich Ihnen einen kurzen Überblick über die Gliederung.', "First I'll give you a short overview of the structure. // Önce size yapı hakkında kısa bir genel bakış sunacağım. // Najprije ću vam dati kratak pregled strukture.", 'Überblick'),
      s('Auf die Kosten gehe ich im dritten Teil genauer ein.', "I'll go into the costs in more detail in the third part. // Maliyetlere üçüncü bölümde daha ayrıntılı değineceğim. // Na troškove ću se detaljnije osvrnuti u trećem dijelu.", 'gehe'),
      s('Abschließend möchte ich das Wichtigste noch einmal zusammenfassen.', "Finally, I'd like to summarize the most important points once more. // Son olarak en önemli noktaları bir kez daha özetlemek istiyorum. // Na kraju bih još jednom sažeo najvažnije.", 'Abschließend'),
    ],
    x: [
      K('word_categorization', [['Einleitung', ['Ich möchte Ihnen heute … vorstellen.', 'Mein Vortrag besteht aus drei Teilen.']], ['Hauptteil', ['Damit komme ich zum zweiten Punkt.', 'Wie Sie auf dieser Folie sehen, …']], ['Schluss', ['Zusammenfassend lässt sich sagen, …', 'Vielen Dank für Ihre Aufmerksamkeit.']]]),
      O('sentence_ordering', 'Ordnen Sie die Sätze einer Präsentation.', 'Guten Tag, mein Thema heute ist die Digitalisierung im Handwerk. || Mein Vortrag besteht aus drei Teilen. || Zuerst zeige ich Ihnen einige aktuelle Beispiele. || Damit komme ich zum zweiten Punkt, den Herausforderungen. || Zusammenfassend lässt sich sagen, dass sich der Wandel lohnt.', { unit: 'sentence' }),
      C('vocabulary_in_context', 'Auf der nächsten ___ sehen Sie die Zahlen aus dem letzten Quartal.', ['Folie', 'Gliederung', 'Fazit'], 0),
      P('read_aloud', { text: 'Meine Damen und Herren, ich freue mich, Ihnen heute unser neues Projekt vorstellen zu dürfen. Mein Vortrag dauert etwa fünfzehn Minuten. Fragen beantworte ich gern am Ende.' }),
    ],
  },
  2: {
    i: "Nominalization: entwickeln → die Entwicklung, sicher → die Sicherheit. // Adlaştırma: entwickeln → die Entwicklung, sicher → die Sicherheit. // Nominalizacija: entwickeln → die Entwicklung, sicher → die Sicherheit.",
    g: ['de-g-nominalization', "Verbs often become nouns with -ung (feminine), with the infinitive (neuter) or with a vowel change (masculine: steigen → der Anstieg). Adjectives take -heit/-keit (feminine). The subject or object becomes a genitive attribute: Die Preise steigen → der Anstieg der Preise. // Fiiller çoğunlukla -ung (dişil), mastar (nötr) ya da ünlü değişimi (eril: steigen → der Anstieg) ile ad olur. Sıfatlar -heit/-keit alır (dişil). Özne ya da nesne genitif tamlayan olur: Die Preise steigen → der Anstieg der Preise. // Glagoli često postaju imenice s -ung (ž. rod), infinitivom (sr. rod) ili promjenom samoglasnika (m. rod: steigen → der Anstieg). Pridjevi dobijaju -heit/-keit (ž. rod). Subjekat ili objekat postaje genitivni atribut: Die Preise steigen → der Anstieg der Preise.",
      [['Die Firma führt ein neues System ein. → die Einführung eines neuen Systems', "The company is introducing a new system. → the introduction of a new system // Şirket yeni bir sistem getiriyor. → yeni bir sistemin getirilmesi // Firma uvodi novi sistem. → uvođenje novog sistema"]]],
    v: [n('Einführung', 'f', 'die Einführungen', "introduction, launch // kullanıma sunma, getirme // uvođenje"), n('Auswertung', 'f', 'die Auswertungen', "evaluation, analysis // değerlendirme, analiz // analiza|evaluacija"), n('Anstieg', 'm', 'die Anstiege', "rise, increase // artış // porast")],
    s: [
      s('Die Auswertung der Umfrage dauert noch zwei Wochen.', "The evaluation of the survey will take another two weeks. // Anketin değerlendirmesi iki hafta daha sürecek. // Analiza ankete trajat će još dvije sedmice.", 'Auswertung'),
      s('Der Anstieg der Energiepreise belastet viele Betriebe.', "The rise in energy prices is a burden for many businesses. // Enerji fiyatlarındaki artış birçok işletmeyi zorluyor. // Porast cijena energije opterećuje mnoge firme.", 'Anstieg'),
    ],
    x: [
      Z('affix_exercise', 'Bilden Sie Nomen: erreichbar → die Erreichbar___; zuverlässig → die Zuverlässig___; frei → die Frei___', ['keit', 'keit', 'heit']),
      M('word_matching', [['einführen', 'die Einführung'], ['verkaufen', 'der Verkauf'], ['beschließen', 'der Beschluss'], ['ankommen', 'die Ankunft'], ['wachsen', 'das Wachstum']]),
      I('sentence_transformation', 'Nominalisieren Sie: Die Kunden sind zufrieden. → die … der Kunden', ['die Zufriedenheit der Kunden']),
      I('sentence_transformation', 'Nominalisieren Sie: Wir erweitern das Lager. → die … des Lagers', ['die Erweiterung des Lagers']),
      C('article_selection', '___ Verkauf der Produkte läuft gut.', ['Der', 'Die', 'Das'], 0),
    ],
  },
  3: {
    i: "A short talk: identify its structure. // Kısa bir konuşma: yapısını belirleyin. // Kratko izlaganje: prepoznajte strukturu.",
    v: [n('Herausforderung', 'f', 'die Herausforderungen', "challenge // zorluk, meydan okuma // izazov"), w('zusammenfassend', 'adverb', "in summary // özetle // ukratko|sažeto")],
    r: 'vortrag gliederung fazit folie',
    d: dl("Kurzvortrag: Lastenräder in der Stadt // Kısa konuşma: Şehirde yük bisikletleri // Kratko izlaganje: teretni bicikli u gradu", "Lena gives a five-minute talk in her urban planning seminar. The (fictional) project took place in her neighbourhood. // Lena şehir planlama seminerinde beş dakikalık bir konuşma yapıyor. (Kurgusal) proje onun mahallesinde yapıldı. // Lena drži petominutno izlaganje na seminaru iz urbanizma. (Izmišljeni) projekat odvijao se u njenom kvartu.", [
      ['Lena', 'Guten Morgen zusammen. Mein Thema heute: Lastenräder als Alternative zum Lieferwagen. Ich gliedere meinen Vortrag in drei Teile: zuerst das Projekt, dann die Ergebnisse und zum Schluss die Herausforderungen.', "Good morning, everyone. My topic today: cargo bikes as an alternative to the delivery van. I've divided my talk into three parts: first the project, then the results and finally the challenges. // Herkese günaydın. Bugünkü konum: teslimat kamyonetine alternatif olarak yük bisikletleri. Konuşmamı üç bölüme ayırıyorum: önce proje, sonra sonuçlar, en son da zorluklar. // Dobro jutro svima. Moja tema danas: teretni bicikli kao alternativa dostavnom kombiju. Izlaganje sam podijelila u tri dijela: prvo projekat, zatim rezultati i na kraju izazovi."],
      ['Lena', 'Zum Projekt: In unserem Viertel haben drei Geschäfte ein halbes Jahr lang ihre Lieferungen mit Lastenrädern erledigt. Die Idee kam von einer Bürgerinitiative.', "On the project: in our neighbourhood three shops made their deliveries by cargo bike for six months. The idea came from a citizens' initiative. // Projeye gelince: Mahallemizde üç dükkân altı ay boyunca teslimatlarını yük bisikletleriyle yaptı. Fikir bir yurttaş girişiminden geldi. // O projektu: u našem kvartu tri radnje su pola godine dostavu obavljale teretnim biciklima. Ideja je potekla od jedne građanske inicijative."],
      ['Lena', 'Damit komme ich zu den Ergebnissen. Wie Sie auf dieser Folie sehen, waren die Räder auf kurzen Strecken oft schneller als Autos, weil sie keinen Parkplatz suchen mussten. Die Geschäfte haben außerdem Kosten für Benzin gespart.', "That brings me to the results. As you can see on this slide, the bikes were often faster than cars over short distances because they didn't have to look for a parking space. The shops also saved on fuel costs. // Böylece sonuçlara geliyorum. Bu slaytta gördüğünüz gibi bisikletler kısa mesafelerde çoğu zaman arabalardan daha hızlıydı, çünkü park yeri aramaları gerekmiyordu. Dükkânlar ayrıca benzin masrafından tasarruf etti. // Time dolazim do rezultata. Kao što vidite na ovom slajdu, bicikli su na kratkim relacijama često bili brži od automobila jer nisu morali tražiti parking. Radnje su osim toga uštedjele na benzinu."],
      ['Lena', 'Jetzt zu den Herausforderungen. Bei Regen und Schnee war die Nutzung deutlich schwieriger, und für schwere Lieferungen sind die Räder nicht geeignet. Außerdem fehlen sichere Abstellplätze.', "Now to the challenges. In rain and snow, use was much more difficult, and the bikes aren't suitable for heavy deliveries. In addition, there's a lack of secure parking spaces. // Şimdi zorluklara geçelim. Yağmur ve karda kullanım çok daha zordu, ağır teslimatlar için de bisikletler uygun değil. Ayrıca güvenli park yerleri eksik. // Sada o izazovima. Po kiši i snijegu korištenje je bilo znatno teže, a za teške isporuke bicikli nisu prikladni. Osim toga, nedostaju sigurna mjesta za parkiranje."],
      ['Lena', 'Zusammenfassend lässt sich sagen: Lastenräder sind kein Ersatz für alle Fahrzeuge, aber eine gute Ergänzung in der Innenstadt. Vielen Dank für Ihre Aufmerksamkeit. Ich freue mich auf Ihre Fragen.', "In summary: cargo bikes are no substitute for all vehicles, but a good addition in the city centre. Thank you for your attention. I look forward to your questions. // Özetle şunu söyleyebiliriz: Yük bisikletleri tüm araçların yerini tutmaz ama şehir merkezinde iyi bir tamamlayıcıdır. İlginiz için teşekkürler. Sorularınızı bekliyorum. // Ukratko se može reći: teretni bicikli nisu zamjena za sva vozila, ali su dobra dopuna u centru grada. Hvala na pažnji. Radujem se vašim pitanjima."],
    ]),
    x: [
      M('listen_match', [['Teil 1', 'das Projekt im Viertel'], ['Teil 2', 'Zeit- und Kostenvorteile'], ['Teil 3', 'Wetter, Gewicht, Abstellplätze'], ['Schluss', 'eine gute Ergänzung, kein Ersatz']], { audio: 'Ich gliedere meinen Vortrag in drei Teile: zuerst das Projekt, dann die Ergebnisse und zum Schluss die Herausforderungen.' }),
      C('extended_listening', 'Warum waren die Lastenräder oft schneller?', ['Sie mussten keinen Parkplatz suchen.', 'Sie fuhren auf der Autobahn.', 'Sie hatten einen starken Motor.'], 0),
      C('extended_listening', 'Was ist Lenas Fazit?', ['Lastenräder ergänzen andere Fahrzeuge sinnvoll.', 'Lastenräder sollen alle Autos ersetzen.', 'Das Projekt war ein Misserfolg.'], 0),
      K('word_categorization', [['strukturiert den Vortrag', ['Ich gliedere meinen Vortrag in drei Teile.', 'Damit komme ich zu den Ergebnissen.', 'Jetzt zu den Herausforderungen.']], ['Inhalt', ['Die Geschäfte haben Kosten gespart.', 'Es fehlen sichere Abstellplätze.']]]),
    ],
  },
  4: {
    i: "Describing charts: rise, fall, double, stagnate. // Grafik betimleme: artmak, düşmek, ikiye katlanmak, durgunlaşmak. // Opisivanje grafikona: rasti, padati, udvostručiti se, stagnirati.",
    v: [
      n('Diagramm', 'n', 'die Diagramme', "chart, diagram // grafik, diyagram // dijagram|grafikon"),
      vb('sinken', 'sinkt|sank|ist gesunken', "to fall, to sink // düşmek, azalmak // padati|opadati"),
      vb('sich verdoppeln', 'verdoppelt sich|verdoppelte sich|hat sich verdoppelt', "to double // ikiye katlanmak // udvostručiti se"),
      vb('stagnieren', 'stagniert|stagnierte|hat stagniert', "to stagnate // durgunlaşmak // stagnirati"),
      vb('schwanken', 'schwankt|schwankte|hat geschwankt', "to fluctuate // dalgalanmak // oscilirati|kolebati se"),
      n('Rückgang', 'm', 'die Rückgänge', "decline, drop // düşüş, gerileme // pad|opadanje"),
      n('Höchststand', 'm', 'die Höchststände', "peak, highest level // en yüksek seviye // najviši nivo"),
      w('deutlich', 'adverb', "clearly, significantly // belirgin şekilde // znatno|jasno", { id: 'deutlich-significantly' }),
      n('Anteil', 'm', 'die Anteile', "share, proportion // pay, oran // udio"),
      n('Umsatz', 'm', 'die Umsätze', "turnover, sales // ciro, satış hasılatı // promet"),
    ],
    r: 'steigen abnehmen prozent',
    s: [
      s('Der Umsatz ist im zweiten Quartal um zwölf Prozent gestiegen.', "Turnover rose by twelve per cent in the second quarter. // Ciro ikinci çeyrekte yüzde on iki arttı. // Promet je u drugom kvartalu porastao za dvanaest posto.", 'gestiegen'),
      s('Seit 2020 hat sich die Zahl der Nutzer fast verdoppelt.', "Since 2020 the number of users has almost doubled. // 2020'den beri kullanıcı sayısı neredeyse ikiye katlandı. // Od 2020. broj korisnika se skoro udvostručio.", 'verdoppelt'),
      s('Im Winter sinkt die Nachfrage deutlich.', "In winter demand falls significantly. // Kışın talep belirgin şekilde düşer. // Zimi potražnja znatno opada.", 'sinkt'),
    ],
    x: [
      M('word_matching', [['steigen um', "to rise by // … kadar artmak // porasti za"], ['steigen auf', "to rise to // …-e çıkmak // porasti na"], ['sich halbieren', "to halve // yarıya inmek // prepoloviti se"], ['schwanken', "to fluctuate // dalgalanmak // oscilirati"]]),
      Z('fill_blank', 'Der Anteil der Lastenräder ist von 2 ___ 5 Prozent gestiegen, also ___ 3 Prozentpunkte.', [['auf', ['auf', 'um', 'bei']], ['um', ['um', 'auf', 'von']]]),
      C('antonym_selection', 'Was ist das Gegenteil von „der Anstieg“?', ['der Rückgang', 'der Höchststand', 'der Anteil'], 0),
      W('description', "Describe this (fictional) chart in 70–90 words: Online orders of a bakery chain 2020–2024: 2020: 5 %, 2021: 9 %, 2022: 10 %, 2023: 10 %, 2024: 18 % of turnover. Use at least four verbs from this lesson. // Bu (kurgusal) grafiği 70–90 sözcükle betimleyin: Bir fırın zincirinin online siparişleri 2020–2024: cironun 2020: %5, 2021: %9, 2022: %10, 2023: %10, 2024: %18'i. Bu dersten en az dört fiil kullanın. // Opišite ovaj (izmišljeni) grafikon u 70–90 riječi: online narudžbe lanca pekara 2020–2024: 2020: 5 %, 2021: 9 %, 2022: 10 %, 2023: 10 %, 2024: 18 % prometa. Koristite barem četiri glagola iz ove lekcije.", 70, 90, ['vocabulary', 'clarity', 'grammar'],
        'Das Diagramm zeigt den Anteil der Online-Bestellungen am Umsatz einer Bäckereikette von 2020 bis 2024. Im Jahr 2020 lag der Anteil bei nur fünf Prozent. Bis 2021 hat er sich fast verdoppelt, nämlich auf neun Prozent. In den Jahren 2022 und 2023 stagnierte der Anteil bei zehn Prozent. 2024 ist er dann deutlich gestiegen und hat mit 18 Prozent seinen Höchststand erreicht. Insgesamt hat sich der Anteil in fünf Jahren mehr als verdreifacht.',
        ["introduction: what the chart shows // giriş: grafik neyi gösteriyor // uvod: šta grafikon prikazuje", "um vs. auf // um ile auf // um i auf", "a final sentence on the overall trend // genel eğilim hakkında son cümle // završna rečenica o opštem trendu"]),
    ],
  },
  5: {
    i: "Turning clauses into prepositional phrases: Nach der Prüfung der Daten … // Yan cümleleri edatlı öbeklere dönüştürmek. // Pretvaranje rečenica u prijedložne fraze.",
    g: ['de-g-nominalization', "nachdem → nach + dative, während → während + genitive, weil → wegen/aufgrund + genitive, obwohl → trotz + genitive, wenn → bei + dative, um … zu → zur/zum + dative, bevor → vor + dative. The verb becomes a noun, its object a genitive attribute. // nachdem → nach + datif, während → während + genitif, weil → wegen/aufgrund + genitif, obwohl → trotz + genitif, wenn → bei + datif, um … zu → zur/zum + datif, bevor → vor + datif. Fiil ad olur, nesnesi genitif tamlayan olur. // nachdem → nach + dativ, während → während + genitiv, weil → wegen/aufgrund + genitiv, obwohl → trotz + genitiv, wenn → bei + dativ, um … zu → zur/zum + dativ, bevor → vor + dativ. Glagol postaje imenica, njegov objekat genitivni atribut.",
      [['Nachdem wir die Daten geprüft hatten, … → Nach der Prüfung der Daten …', "After we had checked the data … → After checking the data … // Verileri inceledikten sonra … → Verilerin incelenmesinden sonra … // Nakon što smo provjerili podatke … → Nakon provjere podataka …"], ['Obwohl es Kritik gab, … → Trotz der Kritik …', "Although there was criticism … → Despite the criticism … // Eleştiri olmasına rağmen … → Eleştiriye rağmen … // Iako je bilo kritike … → Uprkos kritici …"]]],
    v: [w('aufgrund', 'preposition', "due to, because of (+ genitive) // nedeniyle // zbog|na osnovu"), n('Senkung', 'f', 'die Senkungen', "reduction, lowering // düşürme, indirim // smanjenje|sniženje")],
    s: [
      s('Aufgrund der hohen Nachfrage haben wir das Lager erweitert.', "Due to the high demand we have expanded the warehouse. // Yüksek talep nedeniyle depoyu genişlettik. // Zbog velike potražnje proširili smo skladište.", 'Aufgrund'),
      s('Zur Senkung der Kosten wird die Produktion umgestellt.', "Production is being reorganized to reduce costs. // Maliyetleri düşürmek için üretim yeniden düzenleniyor. // Radi smanjenja troškova proizvodnja se mijenja.", 'Zur Senkung'),
    ],
    x: [
      M('word_matching', [['nachdem', 'nach'], ['während', 'während'], ['obwohl', 'trotz'], ['wenn', 'bei'], ['um … zu', 'zur / zum'], ['bevor', 'vor']]),
      I('sentence_transformation', 'Nominalisieren Sie: Bevor das Produkt eingeführt wird, testen wir es gründlich.', ['Vor der Einführung des Produkts testen wir es gründlich.', 'Vor der Einführung des Produktes testen wir es gründlich.']),
      I('sentence_transformation', 'Nominalisieren Sie: Obwohl die Preise gestiegen sind, ist der Umsatz stabil.', ['Trotz der gestiegenen Preise ist der Umsatz stabil.', 'Trotz des Preisanstiegs ist der Umsatz stabil.', 'Trotz des Anstiegs der Preise ist der Umsatz stabil.']),
      I('sentence_transformation', 'Verbalisieren Sie (zurück in den Nebensatz): Bei schlechtem Wetter fällt die Veranstaltung aus.', ['Wenn das Wetter schlecht ist, fällt die Veranstaltung aus.', 'Falls das Wetter schlecht ist, fällt die Veranstaltung aus.']),
      C('case_selection', 'Während ___ Messe ist unser Büro nur vormittags besetzt.', ['der', 'die', 'dem'], 0),
    ],
  },
  6: {
    i: "From a (fictional) annual report: understanding nominal style. // (Kurgusal) bir faaliyet raporundan: ad üslubunu anlamak. // Iz (izmišljenog) godišnjeg izvještaja: razumijevanje nominalnog stila.",
    v: [n('Geschäftsbericht', 'm', 'die Geschäftsberichte', "annual report // faaliyet raporu // godišnji izvještaj"), n('Geschäftsjahr', 'n', 'die Geschäftsjahre', "financial year // mali yıl // poslovna godina"), n('Investition', 'f', 'die Investitionen', "investment // yatırım // investicija"), n('Erweiterung', 'f', 'die Erweiterungen', "expansion, extension // genişletme // proširenje")],
    r: 'umsatz anstieg rueckgang einfuehrung aufgrund',
    rd: rd('Aus dem Geschäftsbericht der Grünwerk GmbH (fiktiv)', 'professional', `
(Fiktives Beispiel; alle Zahlen sind erfunden.)

Im Geschäftsjahr 2024 konnte die Grünwerk GmbH ihren Umsatz trotz schwieriger Marktbedingungen um 6,5 Prozent auf 48 Millionen Euro steigern. Wesentlicher Faktor war die erfolgreiche Einführung der neuen Produktlinie für Balkonsolaranlagen im Frühjahr.

Aufgrund der gestiegenen Rohstoff- und Energiepreise ging das Betriebsergebnis dagegen leicht zurück. Zur Senkung der Kosten wurden im zweiten Halbjahr mehrere Maßnahmen eingeleitet, darunter die Umstellung der Logistik auf ein zentrales Lager sowie die Neuverhandlung von Lieferverträgen.

Die Zahl der Beschäftigten stieg von 310 auf 342. Nach dem Abschluss der Erweiterung des Standorts Bielefeld stehen zusätzliche Produktionsflächen zur Verfügung. Investitionen in die Digitalisierung der Fertigung werden fortgesetzt.

Für das Geschäftsjahr 2025 erwartet die Geschäftsführung bei stabiler Nachfrage ein weiteres moderates Wachstum. Risiken bestehen insbesondere in einer möglichen Verschärfung des Wettbewerbs durch internationale Anbieter.`,
      [['wesentlich', "essential, main // temel, başlıca // bitan|glavni"], ['das Betriebsergebnis', "operating result // faaliyet kârı // poslovni rezultat"], ['einleiten', "to initiate // başlatmak // pokrenuti"], ['die Umstellung', "changeover, conversion // geçiş, dönüşüm // prelazak|preustroj"], ['der Standort', "location, site // tesis, yer // lokacija"], ['die Verschärfung', "intensification // sertleşme, şiddetlenme // zaoštravanje"]],
      [
        q('main_idea', 'Wie war das Geschäftsjahr insgesamt?', ['Der Umsatz ist gestiegen, das Betriebsergebnis leicht gesunken.', 'Umsatz und Ergebnis sind stark gesunken.', 'Die Firma hat Beschäftigte entlassen.'], 0),
        q('specific_information', 'Was war der wichtigste Grund für das Umsatzwachstum?', ['die neue Produktlinie für Balkonsolaranlagen', 'höhere Preise', 'ein neuer Standort im Ausland'], 0),
        TF('Die Firma hat 2024 mehr Mitarbeitende als 2023.', true),
        q('mc_comprehension', 'Welche Maßnahme diente der Kostensenkung?', ['ein zentrales Lager', 'die Einstellung neuer Beschäftigter', 'mehr Werbung'], 0),
        q('contextual_vocabulary', '„Bei stabiler Nachfrage“ bedeutet hier:', ['wenn die Nachfrage stabil bleibt', 'obwohl die Nachfrage stabil ist', 'weil die Nachfrage gesunken ist'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Verbalisieren Sie: Aufgrund der gestiegenen Rohstoffpreise ging das Ergebnis zurück. → Weil …', ['Weil die Rohstoffpreise gestiegen sind, ging das Ergebnis zurück.', 'Weil die Rohstoffpreise gestiegen waren, ging das Ergebnis zurück.']),
      C('short_reading', 'Welcher Satz ist im Nominalstil formuliert?', ['Nach Abschluss der Erweiterung stehen mehr Flächen zur Verfügung.', 'Nachdem wir den Standort erweitert haben, haben wir mehr Platz.', 'Wir haben jetzt mehr Platz, weil wir gebaut haben.'], 0),
    ],
  },
  7: {
    i: "Handling questions and objections confidently. // Soru ve itirazları özgüvenle yanıtlamak. // Suvereno odgovaranje na pitanja i prigovore.",
    v: [n('Einwand', 'm', 'die Einwände', "objection // itiraz // prigovor"), w('berechtigt', 'adjective', "justified, legitimate // haklı, yerinde // opravdan"), vb('nachreichen', 'reicht nach|reichte nach|hat nachgereicht', "to submit later // sonradan iletmek // naknadno dostaviti")],
    r: 'publikum vortrag',
    s: [
      s('Das ist eine berechtigte Frage, vielen Dank.', "That's a legitimate question, thank you. // Bu yerinde bir soru, teşekkürler. // To je opravdano pitanje, hvala.", 'berechtigte'),
      s('Die genauen Zahlen habe ich gerade nicht im Kopf, ich reiche sie gern nach.', "I don't have the exact figures in my head right now; I'll be happy to send them later. // Tam rakamlar şu an aklımda değil, sonradan memnuniyetle iletirim. // Tačne brojke trenutno nemam u glavi, rado ću ih naknadno dostaviti.", 'reiche'),
    ],
    x: [
      C('appropriate_response', 'Jemand fragt nach Zahlen, die Sie nicht kennen. Was sagen Sie?', ['Das kann ich Ihnen im Moment nicht genau sagen, aber ich schicke Ihnen die Zahlen gern nach der Präsentation.', 'Das weiß ich nicht. Nächste Frage.', 'Das ist eine dumme Frage.'], 0),
      C('dialogue_completion', 'Zuhörer: „Ihre Zahlen sind doch viel zu optimistisch!“ – Sie:', ['Ich verstehe Ihren Einwand. Die Annahmen beruhen auf den letzten drei Jahren; ich zeige Ihnen gern die Quelle.', 'Nein, sind sie nicht.', 'Das haben Sie falsch verstanden.'], 0),
      R('guided_conversation', "After your talk on cargo bikes, answer the audience's questions calmly. // Yük bisikletleri hakkındaki konuşmanızdan sonra dinleyicilerin sorularını sakin bir şekilde yanıtlayın. // Nakon izlaganja o teretnim biciklima mirno odgovorite na pitanja publike.", [
        ['Zuhörer', 'Wie viel hat das Projekt denn gekostet?', "So how much did the project cost? // Proje ne kadara mal oldu peki? // Pa koliko je projekat koštao?"],
        LT(['Gute Frage. Die genauen Kosten habe ich nicht dabei, aber ich reiche sie gern per E-Mail nach.', 'Keine Ahnung.', 'Das ist geheim.'], 0),
        ['Zuhörerin', 'Ist das nicht nur etwas für junge, sportliche Leute?', "Isn't that just for young, sporty people? // Bu sadece genç ve sportif insanlar için değil mi? // Nije li to samo za mlade, sportske ljude?"],
        LT(['Das ist ein berechtigter Einwand. Allerdings hatten viele Räder einen Elektromotor, sodass auch ältere Beschäftigte sie nutzen konnten.', 'Ja, genau.', 'Nein, das stimmt nicht.'], 0),
      ]),
      P('answer_spoken_question', { q: 'Sie haben gesagt, die Räder sind schneller. Gilt das auch bei Schnee?', model: 'Danke für die Frage. Nein, bei Schnee waren die Räder deutlich langsamer. Das habe ich bei den Herausforderungen auch erwähnt. Für den Winter bräuchte man also andere Lösungen.' }),
    ],
  },
  8: {
    i: "Convincing with facts: expectations of presentations in German-speaking countries. // Olgularla ikna etmek: Almanca konuşulan ülkelerde sunumlardan beklentiler. // Uvjeravati činjenicama: očekivanja od prezentacija u njemačkom govornom području.",
    v: [n('Quelle', 'f', 'die Quellen', "source // kaynak // izvor"), w('überzeugend', 'adjective', "convincing // ikna edici // uvjerljiv"), vb('belegen', 'belegt|belegte|hat belegt', "to prove, to support with evidence // kanıtlamak, belgelemek // potkrijepiti|dokazati")],
    r: 'sachlich publikum folie',
    rd: rd('Überzeugen mit Fakten', 'culture', `
In vielen Unternehmen in Deutschland, Österreich und der Schweiz erwartet das Publikum von einer Präsentation vor allem eines: Substanz. Eine gute Präsentation beginnt nicht mit einem Witz, sondern mit einer klaren Frage oder einem Problem. Danach folgen Daten, Argumente und eine Empfehlung.

Zahlen sollten belegt sein: Woher stammen sie? Wie aktuell sind sie? Wer auf einer Folie eine Statistik ohne Quelle zeigt, muss mit kritischen Nachfragen rechnen. Auch Übertreibungen kommen selten gut an. Sätze wie „Das ist die beste Lösung aller Zeiten“ wirken eher unseriös als überzeugend.

Das heißt nicht, dass Präsentationen langweilig sein müssen. Ein konkretes Beispiel, eine kurze Geschichte oder eine überraschende Grafik helfen dem Publikum, sich die Inhalte zu merken. Wichtig ist nur, dass Emotionen die Fakten unterstützen und nicht ersetzen.

Ein typischer Unterschied zu anderen Ländern zeigt sich am Ende: Fragen gelten nicht als Angriff, sondern als Zeichen von Interesse. Wer viele kritische Fragen bekommt, hat oft etwas richtig gemacht – das Publikum hat zugehört.`,
      [['die Substanz', "substance // içerik, öz // suština"], ['stammen aus/von', "to come from // -den gelmek // poticati iz/od"], ['die Übertreibung', "exaggeration // abartı // pretjerivanje"], ['unseriös', "unprofessional, dubious // ciddiyetsiz // neozbiljan"], ['ersetzen', "to replace // yerini almak // zamijeniti"]],
      [
        q('main_idea', 'Was erwartet das Publikum laut Text vor allem?', ['Substanz und belegte Fakten', 'viele Witze', 'möglichst viele Folien'], 0),
        TF('Kritische Fragen am Ende gelten oft als Zeichen von Interesse.', true),
        q('mc_comprehension', 'Welche Rolle sollen Emotionen spielen?', ['Sie sollen die Fakten unterstützen.', 'Sie sollen die Fakten ersetzen.', 'Sie sind verboten.'], 0),
      ]),
    x: [
      C('scenario_decision', 'Sie möchten eine beeindruckende Zahl zeigen, kennen aber die Quelle nicht genau. Was tun Sie?', ['Ich suche die Quelle oder lasse die Zahl weg.', 'Ich zeige sie trotzdem, es merkt ja keiner.', 'Ich runde die Zahl noch etwas auf.'], 0),
      W('open_question', "Compare a good presentation in your culture with the expectations described in the text (70–90 words). Use at least two nominalizations. // Kültürünüzdeki iyi bir sunumu metindeki beklentilerle karşılaştırın (70–90 sözcük). En az iki adlaştırma kullanın. // Uporedite dobru prezentaciju u vašoj kulturi s očekivanjima opisanim u tekstu (70–90 riječi). Koristite barem dvije nominalizacije.", 70, 90, ['vocabulary', 'grammar', 'coherence'],
        'In der Türkei beginnt eine Präsentation oft mit einer persönlichen Begrüßung und einer kleinen Geschichte. Die Beziehung zum Publikum ist sehr wichtig. In Deutschland liegt der Schwerpunkt dagegen stärker auf der Darstellung von Fakten und der Nennung von Quellen. Bei meiner ersten Präsentation hier war ich über die vielen kritischen Fragen überrascht. Heute weiß ich: Das ist ein Zeichen von Interesse.', []),
    ],
  },
  9: {
    i: "Your presentation: five minutes with a chart. // Sunumunuz: bir grafikle beş dakika. // Vaša prezentacija: pet minuta s grafikonom.",
    v: [n('Kernaussage', 'f', 'die Kernaussagen', "key message // ana mesaj // ključna poruka"), n('Handlungsempfehlung', 'f', 'die Handlungsempfehlungen', "recommendation for action // eylem önerisi // preporuka za djelovanje")],
    r: 'gliederung diagramm fazit ueberblick zusammenfassend',
    x: [
      O('sentence_ordering', 'Bringen Sie die Teile Ihrer Präsentation in die richtige Reihenfolge.', 'Begrüßung und Thema || Gliederung || Beschreibung der Grafik || Interpretation und Kernaussage || Handlungsempfehlung || Dank und Einladung zu Fragen', { unit: 'sentence' }),
      P('presentation', { q: 'Halten Sie eine Präsentation (ca. 5 Minuten) über die Entwicklung eines Bereichs, den Sie kennen (z. B. Online-Handel, Nutzung von Fahrrädern, Sprachkurse). Zeigen Sie eine selbst erstellte Grafik mit erfundenen, als fiktiv gekennzeichneten Zahlen. Verwenden Sie mindestens drei Nominalisierungen.', model: 'Guten Tag, mein Thema ist die Entwicklung der Online-Sprachkurse an unserer Volkshochschule – die Zahlen sind ein fiktives Beispiel. Zuerst beschreibe ich die Grafik, dann komme ich zu den Gründen und zum Schluss zu meiner Empfehlung. Wie Sie sehen, hat sich die Zahl der Teilnehmenden zwischen 2019 und 2021 verdoppelt. Seitdem stagniert sie. Der Anstieg erklärt sich vor allem durch die Schließung der Kursräume während der Pandemie. Die Stagnation hängt wahrscheinlich mit der Rückkehr vieler Teilnehmender in den Präsenzunterricht zusammen. Meine Kernaussage: Online-Kurse sind eine wichtige Ergänzung. Ich empfehle daher die Einführung hybrider Kurse. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich auf Ihre Fragen.' }),
      W('text_correction', "Rewrite the slide text in nominal style (keywords, nouns). // Slayt metnini ad üslubuyla yeniden yazın (anahtar sözcükler, adlar). // Prepišite tekst slajda u nominalnom stilu (ključne riječi, imenice).", 0, 0, ['vocabulary', 'clarity'],
        '– Senkung der Kosten durch zentrales Lager\n– Einführung eines neuen Bestellsystems im Mai\n– Schulung aller Mitarbeitenden vor dem Start',
        [], { source: '– Wir senken die Kosten, indem wir ein zentrales Lager nutzen.\n– Im Mai führen wir ein neues Bestellsystem ein.\n– Bevor wir starten, schulen wir alle Mitarbeitenden.' }),
    ],
  },
  10: {
    i: "Review: presentations, charts and nominal style. // Tekrar: sunumlar, grafikler ve ad üslubu. // Ponavljanje: prezentacije, grafikoni i nominalni stil.",
    r: 'vortrag folie gliederung fazit diagramm sinken sich-verdoppeln stagnieren rueckgang anteil umsatz einfuehrung auswertung aufgrund berechtigt quelle',
    x: [
      Z('multiple_blanks', '___ der Auswertung der Daten zeigt sich: Der Umsatz ist ___ 8 Prozent ___ 52 Millionen Euro gestiegen. ___ der Krise blieb die Zahl der Beschäftigten stabil.', [['Nach', ['Nach', 'Nachdem', 'Seit']], ['um', ['um', 'auf', 'von']], ['auf', ['auf', 'um', 'bei']], ['Trotz', ['Trotz', 'Obwohl', 'Wegen']]]),
      I('sentence_transformation', 'Nominalisieren Sie: Weil die Nachfrage gestiegen ist, stellen wir neue Leute ein.', ['Wegen der gestiegenen Nachfrage stellen wir neue Leute ein.', 'Aufgrund der gestiegenen Nachfrage stellen wir neue Leute ein.', 'Wegen des Anstiegs der Nachfrage stellen wir neue Leute ein.', 'Aufgrund des Anstiegs der Nachfrage stellen wir neue Leute ein.']),
      C('multiple_choice_translation', 'die Handlungsempfehlung', ["recommendation for action // eylem önerisi // preporuka za djelovanje", "plot summary // olay özeti // sažetak radnje", "trading licence // ticaret ruhsatı // trgovačka dozvola"], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Im dritten Quartal ist der Umsatz deutlich gesunken.'], { audio: 'Im dritten Quartal ist der Umsatz deutlich gesunken.' }),
      W('summarization', "Summarize Lena's talk on cargo bikes (lesson 3) for a newsletter in nominal style (60–80 words). // Lena'nın yük bisikletleri konuşmasını (3. ders) bir bülten için ad üslubuyla özetleyin (60–80 sözcük). // Sažmite Lenino izlaganje o teretnim biciklima (lekcija 3) za bilten u nominalnom stilu (60–80 riječi).", 60, 80, ['vocabulary', 'grammar', 'coherence'],
        'Gegenstand des Vortrags war die Nutzung von Lastenrädern für Lieferungen im Viertel. Nach einer sechsmonatigen Testphase zeigte die Auswertung klare Vorteile: kürzere Lieferzeiten auf kurzen Strecken und eine Senkung der Benzinkosten. Bei Regen und Schnee sowie beim Transport schwerer Waren gab es jedoch Probleme. Hinzu kommt der Mangel an sicheren Abstellplätzen. Fazit: keine vollständige Ersetzung von Fahrzeugen, aber eine sinnvolle Ergänzung in der Innenstadt.', []),
    ],
  },
};
