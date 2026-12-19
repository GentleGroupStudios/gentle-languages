const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Basic economic vocabulary: inflation, economic situation, turnover. // Temel ekonomi sözcükleri: enflasyon, konjonktür, ciro. // Osnovni ekonomski vokabular: inflacija, konjunktura, promet.",
    v: [
      n('Inflation', 'f', '(kein Plural)', "inflation // enflasyon // inflacija"),
      n('Konjunktur', 'f', 'die Konjunkturen', "economic situation, business cycle // konjonktür, ekonomik durum // privredna konjunktura"),
      n('Kaufkraft', 'f', '(kein Plural)', "purchasing power // satın alma gücü // kupovna moć"),
      n('Nachfrage', 'f', '(kein Plural)', "demand // talep // potražnja"),
      n('Gewinn', 'm', 'die Gewinne', "profit // kâr // dobit"),
      n('Verlust', 'm', 'die Verluste', "loss // zarar // gubitak"),
      n('Wettbewerb', 'm', 'die Wettbewerbe', "competition // rekabet // konkurencija"),
      n('Arbeitslosigkeit', 'f', '(kein Plural)', "unemployment // işsizlik // nezaposlenost"),
      n('Rezession', 'f', 'die Rezessionen', "recession // durgunluk, resesyon // recesija"),
      n('Wachstum', 'n', '(kein Plural)', "growth // büyüme // rast"),
    ],
    r: 'wirtschaft preis markt zinsen',
    s: [
      s('Bei hoher Inflation sinkt die Kaufkraft der Verbraucher.', "When inflation is high, consumers' purchasing power falls. // Enflasyon yüksek olduğunda tüketicilerin satın alma gücü düşer. // Kad je inflacija visoka, kupovna moć potrošača opada.", 'Kaufkraft'),
      s('Das Unternehmen hat im letzten Jahr erstmals Verlust gemacht.', "The company made a loss for the first time last year. // Şirket geçen yıl ilk kez zarar etti. // Preduzeće je prošle godine prvi put ostvarilo gubitak.", 'Verlust'),
      s('Der Wettbewerb in der Branche ist härter geworden.', "Competition in the industry has become tougher. // Sektördeki rekabet sertleşti. // Konkurencija u branši je postala oštrija.", 'Wettbewerb'),
    ],
    x: [
      C('antonym_selection', 'Was ist das Gegenteil von „Gewinn“?', ['Verlust', 'Wachstum', 'Nachfrage'], 0),
      M('word_matching', [['die Inflation', "inflation // enflasyon // inflacija"], ['die Kaufkraft', "purchasing power // satın alma gücü // kupovna moć"], ['die Nachfrage', "demand // talep // potražnja"], ['die Rezession', "recession // resesyon // recesija"], ['der Wettbewerb', "competition // rekabet // konkurencija"]]),
      K('word_categorization', [['gute Nachricht für die Wirtschaft', ['Wachstum', 'Gewinn', 'steigende Nachfrage']], ['schlechte Nachricht', ['Rezession', 'Arbeitslosigkeit', 'Verlust']]]),
      C('vocabulary_in_context', 'Wenn die Preise schneller steigen als die Löhne, sinkt die ___.', ['Kaufkraft', 'Konjunktur', 'Arbeitslosigkeit'], 0),
    ],
  },
  2: {
    i: "Rising prices, falling purchasing power: an explanatory article. // Artan fiyatlar, düşen satın alma gücü: açıklayıcı bir makale. // Rastuće cijene, opadajuća kupovna moć: objašnjavajući članak.",
    v: [n('Verbraucher', 'm', 'die Verbraucher', "consumer // tüketici // potrošač", { f: { feminine: 'die Verbraucherin' } }), n('Zentralbank', 'f', 'die Zentralbanken', "central bank // merkez bankası // centralna banka"), n('Leitzins', 'm', 'die Leitzinsen', "key interest rate // politika faizi // referentna kamatna stopa")],
    r: 'inflation kaufkraft nachfrage zinsen',
    rd: rd('Steigende Preise, sinkende Kaufkraft – wie Inflation funktioniert', 'article', `
Wenn Brot, Miete und Strom teurer werden, spüren das alle. Ökonomen sprechen von Inflation, wenn das allgemeine Preisniveau über längere Zeit steigt. Gemessen wird sie meist mit einem „Warenkorb“: Man vergleicht, wie viel ein typischer Mix aus Lebensmitteln, Energie, Mieten und Dienstleistungen heute im Vergleich zum Vorjahr kostet.

Eine niedrige, stabile Inflation gilt als normal. Die Europäische Zentralbank strebt mittelfristig eine Rate von zwei Prozent an. Problematisch wird es, wenn die Preise deutlich schneller steigen. Dann verlieren gesparte Euros an Wert, und bei nicht angepassten Löhnen sinkt die Kaufkraft: Man kann sich für dasselbe Geld weniger leisten.

Die Ursachen können unterschiedlich sein. Manchmal steigt die Nachfrage schneller als das Angebot. Manchmal werden wichtige Rohstoffe wie Öl oder Gas plötzlich teurer, etwa durch Krisen oder Kriege. Die gestiegenen Kosten geben Unternehmen dann an ihre Kunden weiter.

Um eine hohe Inflation zu bremsen, kann die Zentralbank den Leitzins erhöhen. Kredite werden dadurch teurer, Unternehmen und Haushalte geben weniger aus, und der Preisdruck lässt nach. Der Nachteil: Steigende Zinsen können auch das Wachstum bremsen und Arbeitsplätze kosten. Die Zentralbank muss also eine schwierige Balance finden.`,
      [['das Preisniveau', "price level // fiyat düzeyi // nivo cijena"], ['der Warenkorb', "basket of goods // mal sepeti // potrošačka korpa"], ['anstreben', "to aim for // hedeflemek // težiti"], ['sich leisten', "to afford // gücü yetmek // priuštiti sebi"], ['weitergeben an', "to pass on to // -e yansıtmak // prenijeti na"], ['nachlassen', "to ease, to decrease // azalmak // popustiti|smanjiti se"]],
      [
        q('main_idea', 'Was ist das Ziel des Textes?', ['zu erklären, was Inflation ist und wie man sie bekämpft', 'vor dem Kauf von Aktien zu warnen', 'eine neue Steuer vorzustellen'], 0),
        q('specific_information', 'Welche Inflationsrate strebt die Europäische Zentralbank mittelfristig an?', ['zwei Prozent', 'null Prozent', 'fünf Prozent'], 0),
        q('mc_comprehension', 'Was passiert, wenn die Löhne nicht angepasst werden?', ['Die Kaufkraft sinkt.', 'Die Zinsen sinken.', 'Die Nachfrage steigt stark.'], 0),
        TF('Höhere Leitzinsen machen Kredite billiger.', false),
        q('mc_comprehension', 'Welcher Nachteil höherer Zinsen wird genannt?', ['Sie können das Wachstum bremsen und Arbeitsplätze kosten.', 'Sie erhöhen die Inflation.', 'Sie machen Sparen sinnlos.'], 0),
        q('contextual_vocabulary', '„Die gestiegenen Kosten“ sind Kosten, …', ['die gestiegen sind', 'die steigen werden', 'die man steigern möchte'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Bringen Sie die Wirkungskette in die richtige Reihenfolge.', 'Die Zentralbank erhöht den Leitzins. || Kredite werden teurer. || Unternehmen und Haushalte geben weniger aus. || Die Nachfrage sinkt. || Der Preisdruck lässt nach.', { unit: 'sentence' }),
      I('sentence_transformation', 'Partizipialattribut: die Löhne, die nicht angepasst werden → die nicht …', ['die nicht angepassten Löhne']),
    ],
  },
  3: {
    i: "Partizip I as an adjective: die steigenden Kosten. // Sıfat olarak Partizip I: die steigenden Kosten. // Partizip I kao pridjev: die steigenden Kosten.",
    g: ['de-g-participles-as-adjectives', "Partizip I = infinitive + d (steigend, wachsend, fehlend). Before a noun it takes adjective endings and means something ongoing, active: die steigenden Kosten = die Kosten, die steigen. // Partizip I = mastar + d (steigend, wachsend, fehlend). İsimden önce sıfat eki alır ve süren, etken bir şeyi anlatır: die steigenden Kosten = artan maliyetler. // Partizip I = infinitiv + d (steigend, wachsend, fehlend). Ispred imenice dobija pridjevske nastavke i znači nešto što traje, aktivno: die steigenden Kosten = rastući troškovi.",
      [['Die fehlenden Fachkräfte sind ein großes Problem.', "The missing skilled workers are a big problem. // Eksik nitelikli elemanlar büyük bir sorun. // Stručnjaci koji nedostaju su veliki problem."], ['Mit wachsender Sorge beobachten die Händler die Entwicklung.', "Retailers are watching the development with growing concern. // Tüccarlar gelişmeyi artan bir endişeyle izliyor. // Trgovci sa sve većom zabrinutošću prate razvoj."]]],
    v: [w('zunehmend', 'adjective', "increasing; increasingly // giderek artan // sve veći|sve više"), w('anhaltend', 'adjective', "continuing, persistent // süregelen // trajan|uporan")],
    s: [
      s('Die anhaltende Trockenheit gefährdet die Ernte.', "The ongoing drought is endangering the harvest. // Süregelen kuraklık hasadı tehlikeye atıyor. // Trajna suša ugrožava žetvu.", 'anhaltende'),
      s('Immer mehr Betriebe klagen über zunehmenden Wettbewerb aus dem Ausland.', "More and more businesses are complaining about increasing competition from abroad. // Giderek daha fazla işletme yurt dışından artan rekabetten şikâyet ediyor. // Sve više firmi se žali na sve veću konkurenciju iz inostranstva.", 'zunehmenden'),
    ],
    x: [
      Z('fill_blank', 'Wegen der ___ (steigen) Mieten suchen viele Familien eine Wohnung auf dem Land.', [['steigenden', ['steigenden', 'steigende', 'gestiegenen']]]),
      Z('multiple_blanks', 'ein wachsend___ Markt; mit zunehmend___ Geschwindigkeit; die fehlend___ Teile', ['er', 'er', 'en']),
      I('sentence_transformation', 'Partizip I: der Umsatz, der wächst → der …', ['der wachsende Umsatz']),
      C('case_selection', 'Trotz ___ Nachfrage bleiben die Preise stabil.', ['steigender', 'steigende', 'steigendem'], 0),
    ],
  },
  4: {
    i: "Partizip II as an adjective: die verkauften Produkte. // Sıfat olarak Partizip II: die verkauften Produkte. // Partizip II kao pridjev: die verkauften Produkte.",
    g: ['de-g-participles-as-adjectives', "Partizip II before a noun = passive (die verkauften Produkte = products that were sold) or, with sein-verbs of change, completed (die gesunkene Nachfrage = demand that has fallen). Compare: die steigenden Preise (now rising) vs. die gestiegenen Preise (have risen). // İsimden önce Partizip II = edilgen (die verkauften Produkte = satılan ürünler) ya da sein ile kullanılan değişim fiillerinde tamamlanmış (die gesunkene Nachfrage = düşmüş talep). Karşılaştırın: die steigenden Preise (şu an artan) / die gestiegenen Preise (artmış). // Partizip II ispred imenice = pasiv (die verkauften Produkte = prodani proizvodi) ili, kod glagola promjene sa sein, završeno (die gesunkene Nachfrage = potražnja koja je opala). Uporedite: die steigenden Preise (sada rastu) / die gestiegenen Preise (porasle su).",
      [['Die bestellte Ware ist gestern angekommen.', "The ordered goods arrived yesterday. // Sipariş edilen mallar dün geldi. // Naručena roba je stigla juče."]]],
    v: [w('veröffentlicht', 'adjective', "published // yayımlanmış // objavljen"), w('geplant', 'adjective', "planned // planlanmış // planiran")],
    s: [
      s('Die gestern veröffentlichten Zahlen überraschen viele Experten.', "The figures published yesterday are surprising many experts. // Dün yayımlanan rakamlar birçok uzmanı şaşırtıyor. // Brojke objavljene juče iznenađuju mnoge stručnjake.", 'veröffentlichten'),
      s('Die geplante Fusion der beiden Banken ist gescheitert.', "The planned merger of the two banks has failed. // İki bankanın planlanan birleşmesi başarısız oldu. // Planirano spajanje dviju banaka je propalo.", 'geplante'),
    ],
    x: [
      C('correct_sentence_selection', 'Welche Form passt? „die Preise, die gestiegen sind“ = …', ['die gestiegenen Preise', 'die steigenden Preise', 'die steigende Preise'], 0),
      I('sentence_transformation', 'Partizipialattribut: die Rechnung, die bezahlt wurde', ['die bezahlte Rechnung']),
      I('sentence_transformation', 'Partizipialattribut: die Arbeitslosigkeit, die gesunken ist', ['die gesunkene Arbeitslosigkeit']),
      K('word_categorization', [['gerade im Prozess', ['die sinkenden Zinsen', 'die laufenden Verhandlungen']], ['abgeschlossen / passiv', ['die gesunkenen Zinsen', 'die abgeschlossenen Verhandlungen']]]),
      I('translate_sentence', "The products sold last year were more expensive. // Geçen yıl satılan ürünler daha pahalıydı. // Proizvodi prodani prošle godine bili su skuplji.", ['Die im letzten Jahr verkauften Produkte waren teurer.', 'Die letztes Jahr verkauften Produkte waren teurer.', 'Die im vergangenen Jahr verkauften Produkte waren teurer.']),
    ],
  },
  5: {
    i: "Business news on the radio: figures and trends (fictional report). // Radyoda ekonomi haberleri: rakamlar ve eğilimler (kurgusal haber). // Ekonomske vijesti na radiju: brojke i trendovi (izmišljeni izvještaj).",
    v: [n('Prognose', 'f', 'die Prognosen', "forecast // tahmin, öngörü // prognoza"), n('Export', 'm', 'die Exporte', "export // ihracat // izvoz", { id: 'export' }), vb('zulegen', 'legt zu|legte zu|hat zugelegt', "to increase, to gain // artış göstermek // porasti|dobiti")],
    r: 'konjunktur arbeitslosigkeit wachstum umsatz',
    d: dl("Wirtschaftsnachrichten // Ekonomi haberleri // Ekonomske vijesti", "A (fictional) business news bulletin. All figures are invented for practice. // (Kurgusal) bir ekonomi bülteni. Tüm rakamlar alıştırma için uydurulmuştur. // (Izmišljeni) ekonomski bilten. Sve brojke su izmišljene za vježbu.", [
      ['Sprecherin', 'Und nun die Wirtschaftsnachrichten. Die Stimmung in der regionalen Industrie hat sich leicht verbessert. Laut einer Umfrage der Industrie- und Handelskammer Talstadt erwarten 38 Prozent der Betriebe steigende Umsätze – vor einem Jahr waren es nur 25 Prozent.', "And now the business news. The mood in regional industry has improved slightly. According to a survey by the Talstadt Chamber of Industry and Commerce, 38 per cent of businesses expect rising sales – a year ago it was only 25 per cent. // Şimdi ekonomi haberleri. Bölgesel sanayide hava biraz iyileşti. Talstadt Sanayi ve Ticaret Odası'nın bir anketine göre işletmelerin yüzde 38'i artan satış bekliyor – bir yıl önce bu oran yalnızca yüzde 25'ti. // A sada ekonomske vijesti. Raspoloženje u regionalnoj industriji se blago popravilo. Prema anketi Privredne komore Talstadt, 38 posto firmi očekuje rastući promet – prije godinu dana bilo ih je samo 25 posto."],
      ['Sprecherin', 'Besonders die Maschinenbauer legen zu: Die Exporte nach Asien sind im dritten Quartal um sieben Prozent gestiegen. Dagegen klagt der Einzelhandel über die gesunkene Kauflaune.', "Machine builders in particular are gaining: exports to Asia rose by seven per cent in the third quarter. Retail, by contrast, is complaining about the decline in consumers' willingness to spend. // Özellikle makine üreticileri artış gösteriyor: Asya'ya ihracat üçüncü çeyrekte yüzde yedi arttı. Buna karşılık perakende sektörü azalan alışveriş isteğinden şikâyet ediyor. // Posebno proizvođači mašina rastu: izvoz u Aziju porastao je u trećem kvartalu za sedam posto. Nasuprot tome, maloprodaja se žali na smanjenu volju za kupovinom."],
      ['Sprecherin', 'Auf dem Arbeitsmarkt bleibt die Lage stabil. Die Arbeitslosenquote in der Region liegt unverändert bei 5,2 Prozent. Gleichzeitig sind über 3.000 Stellen unbesetzt, vor allem in Pflege und Handwerk.', "The situation on the labour market remains stable. The unemployment rate in the region is unchanged at 5.2 per cent. At the same time over 3,000 positions are unfilled, especially in care and skilled trades. // İş piyasasında durum istikrarlı. Bölgedeki işsizlik oranı değişmeden yüzde 5,2'de. Aynı zamanda özellikle bakım ve zanaat alanlarında 3.000'den fazla pozisyon boş. // Na tržištu rada situacija ostaje stabilna. Stopa nezaposlenosti u regiji nepromijenjeno iznosi 5,2 posto. Istovremeno je više od 3.000 radnih mjesta nepopunjeno, prije svega u njezi i zanatstvu."],
      ['Sprecherin', 'Die Prognose für das kommende Jahr: Die Kammer rechnet mit einem moderaten Wachstum von etwa einem Prozent – vorausgesetzt, die Energiepreise steigen nicht erneut stark an.', "The forecast for next year: the chamber expects moderate growth of about one per cent – provided energy prices don't rise sharply again. // Gelecek yıl için tahmin: Oda yaklaşık yüzde birlik ılımlı bir büyüme bekliyor – enerji fiyatlarının yeniden sert yükselmemesi koşuluyla. // Prognoza za narednu godinu: komora očekuje umjeren rast od oko jedan posto – pod uslovom da cijene energije ponovo ne porastu snažno."],
    ]),
    x: [
      M('listen_match', [['Betriebe mit Umsatzerwartung', '38 Prozent'], ['Exporte nach Asien', 'plus 7 Prozent'], ['Arbeitslosenquote', '5,2 Prozent'], ['unbesetzte Stellen', 'über 3.000'], ['Wachstumsprognose', 'etwa 1 Prozent']]),
      C('extended_listening', 'Welche Branche hat Probleme?', ['der Einzelhandel', 'der Maschinenbau', 'die Pflege'], 0),
      C('extended_listening', 'Unter welcher Bedingung gilt die Prognose?', ['wenn die Energiepreise nicht wieder stark steigen', 'wenn die Exporte sinken', 'wenn mehr Menschen arbeitslos werden'], 0),
      C('identify_spoken_word', 'Welches Wort hören Sie?', ['Arbeitslosenquote', 'Arbeitszeitmodell', 'Arbeitsvertrag'], 0, { audio: 'Die Arbeitslosenquote in der Region liegt unverändert bei 5,2 Prozent.' }),
    ],
  },
  6: {
    i: "A start-up idea: discussing chances and risks. // Bir girişim fikri: fırsatları ve riskleri tartışmak. // Ideja za startup: razgovor o šansama i rizicima.",
    v: [n('Gründung', 'f', 'die Gründungen', "founding, start-up // kuruluş // osnivanje"), n('Risiko', 'n', 'die Risiken', "risk // risk // rizik"), n('Zielgruppe', 'f', 'die Zielgruppen', "target group // hedef kitle // ciljna grupa"), n('Startkapital', 'n', '(kein Plural)', "start-up capital // başlangıç sermayesi // početni kapital")],
    r: 'gruenden kredit gewinn wettbewerb',
    d: dl("Die Gründungsidee // Kuruluş fikri // Ideja za osnivanje", "Emre and his friend Deniz discuss Deniz's idea of a repair café with a shop for used electronics. // Emre ve arkadaşı Deniz, Deniz'in kullanılmış elektronik dükkânı olan bir tamir kafesi fikrini tartışıyor. // Emre i njegov prijatelj Deniz razgovaraju o Denizovoj ideji kafića za popravke s prodavnicom polovne elektronike.", [
      ['Deniz', 'Ich will mich selbstständig machen. Ein Laden, in dem man kaputte Handys und Laptops reparieren lassen und gebrauchte Geräte kaufen kann.', "I want to go self-employed. A shop where you can have broken phones and laptops repaired and buy used devices. // Kendi işimi kurmak istiyorum. Bozuk telefon ve dizüstü bilgisayarları tamir ettirip kullanılmış cihazlar satın alabileceğin bir dükkân. // Želim se osamostaliti. Radnja u kojoj se mogu popraviti pokvareni mobiteli i laptopi i kupiti polovni uređaji."],
      ['Emre', 'Klingt gut. Wer ist deine Zielgruppe?', "Sounds good. Who's your target group? // Kulağa iyi geliyor. Hedef kitlen kim? // Zvuči dobro. Ko je tvoja ciljna grupa?"],
      ['Deniz', 'Studierende, Familien, alle, die nicht ständig neue Geräte kaufen wollen. Die steigenden Preise für Neugeräte spielen mir in die Karten.', "Students, families, everyone who doesn't want to keep buying new devices. The rising prices of new devices play into my hands. // Öğrenciler, aileler, sürekli yeni cihaz almak istemeyen herkes. Yeni cihazların artan fiyatları işime yarıyor. // Studenti, porodice, svi koji ne žele stalno kupovati nove uređaje. Rastuće cijene novih uređaja idu mi naruku."],
      ['Emre', 'Und das Risiko? Die Ladenmieten in der Innenstadt sind doch enorm. Hast du genug Startkapital?', "And the risk? Shop rents in the city centre are enormous. Do you have enough start-up capital? // Peki risk? Şehir merkezindeki dükkân kiraları çok yüksek. Yeterli başlangıç sermayen var mı? // A rizik? Kirije za radnje u centru su ogromne. Imaš li dovoljno početnog kapitala?"],
      ['Deniz', 'Ich habe etwas gespart, und ich will einen Gründungszuschuss beantragen. Aber ehrlich gesagt: Die ersten zwei Jahre mache ich wahrscheinlich keinen Gewinn.', "I've saved a bit, and I want to apply for a start-up grant. But to be honest: I probably won't make a profit for the first two years. // Biraz biriktirdim ve bir kuruluş desteğine başvurmak istiyorum. Ama açıkçası ilk iki yıl muhtemelen kâr etmeyeceğim. // Uštedio sam nešto i želim podnijeti zahtjev za podsticaj za osnivanje. Ali iskreno: prve dvije godine vjerovatno neću imati dobit."],
      ['Emre', 'Dann würde ich klein anfangen. Vielleicht erst einmal mit einem Stand auf dem Wochenmarkt und einem Online-Shop? So testest du, ob die Nachfrage wirklich da ist.', "Then I'd start small. Maybe first with a stall at the weekly market and an online shop? That way you test whether the demand is really there. // O zaman küçük başlardım. Belki önce haftalık pazarda bir tezgâh ve bir online mağazayla? Böylece talebin gerçekten olup olmadığını test edersin. // Onda bih počeo s malim. Možda prvo štand na sedmičnoj pijaci i online prodavnica? Tako testiraš da li potražnja stvarno postoji."],
      ['Deniz', 'Hm, das ist kein schlechter Gedanke. Weniger Risiko, und ich lerne die Kunden kennen.', "Hm, that's not a bad thought. Less risk, and I get to know the customers. // Hmm, fena bir düşünce değil. Daha az risk ve müşterileri tanırım. // Hm, to nije loša misao. Manje rizika, a upoznam kupce."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche Entwicklung hilft Deniz’ Idee?', ['die steigenden Preise für neue Geräte', 'sinkende Ladenmieten', 'mehr Arbeitslosigkeit'], 0),
      C('dialogue_comprehension', 'Was schlägt Emre vor?', ['klein anfangen und die Nachfrage testen', 'sofort einen großen Laden mieten', 'die Idee aufgeben'], 0),
      R('guided_conversation', "A friend presents a business idea. Ask about target group, risks and financing. // Bir arkadaş bir iş fikri sunuyor. Hedef kitle, riskler ve finansmanı sorun. // Prijatelj predstavlja poslovnu ideju. Pitajte o ciljnoj grupi, rizicima i finansiranju.", [
        ['Freundin', 'Ich will ein Café mit veganem Frühstück eröffnen.', "I want to open a café with vegan breakfasts. // Vegan kahvaltı sunan bir kafe açmak istiyorum. // Želim otvoriti kafić s veganskim doručkom."],
        LT(['Spannend! Wen willst du damit vor allem erreichen?', 'Vegan? Das isst doch keiner.', 'Okay.'], 0),
        ['Freundin', 'Vor allem junge Leute und Familien im Viertel.', "Mainly young people and families in the neighbourhood. // Özellikle mahalledeki gençler ve aileler. // Prije svega mlade i porodice u kvartu."],
        LT(['Und wie willst du das finanzieren? Ein Café braucht ja einiges an Startkapital.', 'Schön.', 'Ich mag lieber Fleisch.'], 0),
        ['Freundin', 'Mit einem Kredit und etwas Erspartem.', "With a loan and some savings. // Bir kredi ve biraz birikimle. // Kreditom i nešto ušteđevine."],
        LT(['Hast du auch überlegt, was passiert, wenn es im ersten Jahr nicht so gut läuft?', 'Kredite sind immer gut.', 'Dann machst du eben zu.'], 0),
      ]),
    ],
  },
  7: {
    i: "Company forms and departments: GmbH, AG, Mittelstand. // Şirket türleri ve departmanlar: GmbH, AG, Mittelstand. // Oblici preduzeća i odjeljenja: GmbH, AG, Mittelstand.",
    v: [
      n('Gesellschaft mit beschränkter Haftung', 'f', 'die Gesellschaften mit beschränkter Haftung', "limited liability company (GmbH) // limited şirket // društvo s ograničenom odgovornošću (d.o.o.)", { id: 'gmbh', n: "Abbreviation: GmbH // Kısaltma: GmbH // Skraćenica: GmbH" }),
      n('Aktiengesellschaft', 'f', 'die Aktiengesellschaften', "public limited company (AG) // anonim şirket // dioničko društvo"),
      n('Mittelstand', 'm', '(kein Plural)', "small and medium-sized businesses // küçük ve orta ölçekli işletmeler // srednja i mala preduzeća"),
      n('Geschäftsführer', 'm', 'die Geschäftsführer', "managing director // genel müdür // direktor", { f: { feminine: 'die Geschäftsführerin' } }),
      n('Vertrieb', 'm', '(kein Plural)', "sales (department) // satış (bölümü) // prodaja (odjel)"),
      n('Buchhaltung', 'f', '(kein Plural)', "accounting // muhasebe // knjigovodstvo"),
      n('Personalabteilung', 'f', 'die Personalabteilungen', "HR department // insan kaynakları departmanı // kadrovska služba"),
      n('Aktie', 'f', 'die Aktien', "share // hisse senedi // dionica"),
      n('Familienunternehmen', 'n', 'die Familienunternehmen', "family business // aile şirketi // porodično preduzeće"),
    ],
    r: 'abteilung firma unternehmen',
    s: [
      s('Für die Gründung einer GmbH braucht man ein Stammkapital von mindestens 25.000 Euro.', "To found a GmbH you need share capital of at least 25,000 euros. // Bir GmbH kurmak için en az 25.000 Euro sermaye gerekir. // Za osnivanje GmbH potreban je osnovni kapital od najmanje 25.000 eura.", 'GmbH'),
      s('Die Rechnung liegt noch bei der Buchhaltung.', "The invoice is still with accounting. // Fatura hâlâ muhasebede. // Račun je još u knjigovodstvu.", 'Buchhaltung'),
      s('Bei Fragen zum Urlaub wenden Sie sich bitte an die Personalabteilung.', "For questions about holidays please contact the HR department. // İzinle ilgili sorular için lütfen insan kaynaklarına başvurun. // Za pitanja o godišnjem odmoru obratite se kadrovskoj službi.", 'Personalabteilung'),
    ],
    x: [
      M('definition_matching', [['der Vertrieb', 'verkauft die Produkte an Kunden'], ['die Buchhaltung', 'kümmert sich um Rechnungen und Zahlen'], ['die Personalabteilung', 'stellt neue Mitarbeitende ein'], ['die Geschäftsführung', 'leitet das ganze Unternehmen']]),
      C('vocabulary_in_context', 'Die Firma gehört seit drei Generationen derselben Familie. Sie ist ein ___.', ['Familienunternehmen', 'Aktiengesellschaft', 'Startup'], 0),
      I('vocabulary_recall', "What does GmbH stand for? // GmbH neyin kısaltmasıdır? // Šta znači GmbH?", ['Gesellschaft mit beschränkter Haftung']),
    ],
  },
  8: {
    i: "The German Mittelstand: the role of medium-sized companies. // Alman Mittelstand'ı: orta ölçekli şirketlerin rolü. // Njemački Mittelstand: uloga srednjih preduzeća.",
    v: [n('Weltmarktführer', 'm', 'die Weltmarktführer', "world market leader // dünya pazar lideri // svjetski lider na tržištu"), w('bodenständig', 'adjective', "down-to-earth, rooted // köklü, yerel, ayağı yere basan // prizemljen|ukorijenjen")],
    r: 'mittelstand familienunternehmen geschaeftsfuehrer',
    rd: rd('Der Mittelstand – Rückgrat der Wirtschaft?', 'culture', `
Wer an die deutsche Wirtschaft denkt, denkt oft an große Autokonzerne. Doch die allermeisten Unternehmen in Deutschland sind kleine und mittlere Betriebe – vom Bäcker über den Handwerksbetrieb bis zum Maschinenbauer mit einigen hundert Beschäftigten. Man nennt sie zusammen den „Mittelstand“. Eine verbreitete Definition zählt dazu Unternehmen mit weniger als 500 Beschäftigten; der Begriff wird aber nicht einheitlich verwendet.

Typisch für viele mittelständische Firmen ist, dass sie seit Generationen in Familienbesitz sind. Die Eigentümer leiten das Unternehmen oft selbst und denken eher in Jahrzehnten als in Quartalen. Viele sitzen nicht in Großstädten, sondern in kleinen Orten, wo sie wichtige Arbeitgeber sind.

Einige dieser Firmen sind in ihrer Nische Weltmarktführer, ohne dass die Öffentlichkeit ihren Namen kennt. Der Ökonom Hermann Simon prägte dafür den Begriff „Hidden Champions“ – heimliche Gewinner.

Der Mittelstand steht aber auch vor Herausforderungen: Viele Inhaber suchen eine Nachfolge, weil die eigenen Kinder das Unternehmen nicht übernehmen wollen. Hinzu kommen fehlende Fachkräfte und die Digitalisierung, die gerade für kleinere Betriebe teuer ist.`,
      [['das Rückgrat', "backbone // omurga, belkemiği // kičma"], ['einheitlich', "uniform(ly) // tek tip, standart // jedinstveno"], ['die Nische', "niche // niş // niša"], ['prägen', "to coin, to shape // ortaya atmak, biçimlendirmek // skovati|oblikovati"], ['die Nachfolge', "succession // halef, devir // nasljeđivanje"]],
      [
        q('main_idea', 'Was ist die Hauptaussage?', ['Kleine und mittlere, oft familiengeführte Firmen prägen die Wirtschaft, stehen aber vor Herausforderungen.', 'Der Mittelstand besteht nur aus Autokonzernen.', 'Mittelständische Firmen sitzen vor allem in Großstädten.'], 0),
        q('mc_comprehension', 'Was sind „Hidden Champions“?', ['wenig bekannte Weltmarktführer in einer Nische', 'geheime Sportler', 'große Konzerne mit bekannten Marken'], 0),
        TF('Die Definition des Mittelstands ist überall gleich.', false),
        q('specific_information', 'Welche Herausforderung wird genannt?', ['Viele Inhaber finden keine Nachfolge.', 'Die Firmen haben zu viele Fachkräfte.', 'Die Digitalisierung ist kostenlos.'], 0),
      ]),
    x: [
      W('open_question', "Is there something like the German Mittelstand in your country? Describe a typical company of this kind (70–90 words). Use at least two participle adjectives. // Ülkenizde Alman Mittelstand'ına benzer bir şey var mı? Bu türden tipik bir şirketi anlatın (70–90 sözcük). En az iki ortaç sıfatı kullanın. // Postoji li u vašoj zemlji nešto slično njemačkom Mittelstandu? Opišite tipično takvo preduzeće (70–90 riječi). Koristite barem dva participska pridjeva.", 70, 90, ['vocabulary', 'grammar', 'coherence'],
        'In der Türkei gibt es viele familiengeführte Betriebe, zum Beispiel in der Textil- oder Möbelbranche. Ein typischer Betrieb hat vielleicht hundert Beschäftigte und wird vom Gründer und seinen Kindern geleitet. Die gewachsenen Beziehungen zu Kunden sind sehr wichtig. Ein Problem ist aber oft die fehlende Planung für die Zukunft: Wenn der Gründer aufhört, gibt es manchmal Streit in der Familie.', []),
      C('contextual_vocabulary', '„Sie denken eher in Jahrzehnten als in Quartalen“ bedeutet:', ['Sie planen langfristig.', 'Sie arbeiten langsam.', 'Sie sind schon sehr alt.'], 0),
    ],
  },
  9: {
    i: "Describing and explaining an economic trend. // Ekonomik bir eğilimi betimlemek ve açıklamak. // Opisivanje i objašnjavanje ekonomskog trenda.",
    v: [n('Ursache', 'f', 'die Ursachen', "cause // neden // uzrok"), n('Folge', 'f', 'die Folgen', "consequence // sonuç // posljedica", { id: 'folge-consequence' })],
    r: 'inflation kaufkraft nachfrage anhaltend zunehmend',
    x: [
      W('description', "Describe and explain an economic trend you have noticed (e.g. rising rents, second-hand shopping, online grocery shopping) in 120–150 words: what is happening, causes, consequences, your assessment. Use at least three participle adjectives (Partizip I and II). Mark any figures you are not sure about as estimates. // Fark ettiğiniz ekonomik bir eğilimi 120–150 sözcükle betimleyin ve açıklayın: ne oluyor, nedenler, sonuçlar, değerlendirmeniz. En az üç ortaç sıfatı kullanın. Emin olmadığınız rakamları tahmin olarak belirtin. // Opišite i objasnite ekonomski trend koji ste primijetili (120–150 riječi): šta se dešava, uzroci, posljedice, vaša procjena. Koristite barem tri participska pridjeva. Brojke u koje niste sigurni označite kao procjene.", 120, 150, ['structure', 'grammar', 'vocabulary', 'coherence'],
        'Gebraucht statt neu\n\nIn meiner Stadt beobachte ich einen wachsenden Markt für gebrauchte Kleidung und Elektronik. Immer mehr Menschen kaufen auf Online-Plattformen oder in Secondhand-Läden.\n\nEine wichtige Ursache sind die gestiegenen Preise: Wer weniger Geld zur Verfügung hat, sucht günstige Alternativen. Außerdem spielt das zunehmende Umweltbewusstsein eine Rolle, besonders bei jungen Leuten.\n\nDie Folgen sind spürbar. In der Innenstadt haben mehrere Secondhand-Läden eröffnet, während einige traditionelle Geschäfte über sinkende Umsätze klagen. Gleichzeitig entstehen neue Jobs, zum Beispiel in Reparaturwerkstätten.\n\nIch halte diese Entwicklung insgesamt für positiv, weil weniger Ressourcen verbraucht werden. Allerdings sollte man nicht vergessen, dass der wachsende Online-Handel auch viel Verpackung und Verkehr verursacht.',
        ["trend – causes – consequences – opinion // eğilim – nedenler – sonuçlar – görüş // trend – uzroci – posljedice – mišljenje", "3 participle adjectives // 3 ortaç sıfatı // 3 participska pridjeva", "no invented figures presented as facts // gerçekmiş gibi sunulan uydurma rakam yok // bez izmišljenih brojki predstavljenih kao činjenice"]),
      K('word_categorization', [['Ursache', ['aufgrund', 'wegen', 'eine Ursache ist']], ['Folge', ['infolgedessen', 'deshalb', 'das führt zu']]]),
    ],
  },
  10: {
    i: "Review: the economy and participle adjectives. // Tekrar: ekonomi ve ortaç sıfatları. // Ponavljanje: ekonomija i participski pridjevi.",
    r: 'inflation konjunktur kaufkraft nachfrage gewinn verlust wettbewerb rezession wachstum mittelstand vertrieb buchhaltung gruendung risiko zielgruppe',
    x: [
      Z('multiple_blanks', 'Die ___ (steigen) Energiepreise und die ___ (sinken) Nachfrage belasten viele Betriebe. Die im Frühjahr ___ (planen) Investitionen wurden verschoben.', [['steigenden', ['steigenden', 'gestiegenen', 'steigende']], ['sinkende', ['sinkende', 'gesunkene', 'sinkenden']], ['geplanten', ['geplanten', 'planenden', 'geplante']]]),
      I('sentence_transformation', 'Partizipialattribut: die Mitarbeitenden, die neu eingestellt wurden', ['die neu eingestellten Mitarbeitenden']),
      C('synonym_selection', 'Welches Wort bedeutet fast dasselbe wie „Wettbewerb“?', ['Konkurrenz', 'Konjunktur', 'Kaufkraft'], 0),
      C('tense_selection', 'Welche Partizipform passt? „Die ___ Waren werden morgen geliefert.“ (Jemand hat sie bestellt.)', ['bestellten', 'bestellenden', 'bestellende'], 0),
      P('answer_spoken_question', { q: 'Welche wirtschaftliche Entwicklung beschäftigt Sie im Moment persönlich am meisten?', model: 'Mich beschäftigen vor allem die gestiegenen Mieten. In meiner Stadt sind sie in den letzten Jahren deutlich teurer geworden, und viele Freunde suchen eine bezahlbare Wohnung. Die wachsende Nachfrage trifft auf ein zu kleines Angebot.' }),
    ],
  },
};
