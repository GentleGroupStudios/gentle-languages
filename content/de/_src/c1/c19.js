const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Supply, demand, competition: the vocabulary of market economics. // Arz, talep, rekabet: piyasa ekonomisinin sözcükleri. // Ponuda, potražnja, konkurencija: vokabular tržišne ekonomije.",
    v: [
      n('Preisbildung', 'f', '(kein Plural)', "price formation // fiyat oluşumu // formiranje cijena"),
      n('Marktmacht', 'f', '(kein Plural)', "market power // piyasa gücü // tržišna moć"),
      n('Monopol', 'n', 'die Monopole', "monopoly // tekel // monopol"),
      n('Knappheit', 'f', '(kein Plural)', "scarcity // kıtlık // oskudica|nestašica"),
      w('preiselastisch', 'adjective', "price-elastic // fiyat esnekliği yüksek // cjenovno elastičan"),
      n('Gleichgewichtspreis', 'm', 'die Gleichgewichtspreise', "equilibrium price // denge fiyatı // ravnotežna cijena"),
      n('Verbraucherpreis', 'm', 'die Verbraucherpreise', "consumer price // tüketici fiyatı // potrošačka cijena"),
    ],
    r: 'angebot nachfrage wettbewerb marktwirtschaft',
    s: [
      s('Steigt die Nachfrage bei gleichbleibendem Angebot, steigt in der Regel auch der Preis.', "If demand rises while supply stays the same, the price usually rises as well. // Arz sabitken talep artarsa fiyat da genellikle artar. // Ako potražnja raste uz nepromijenjenu ponudu, obično raste i cijena.", 'Nachfrage'),
      s('Wo ein Unternehmen ein Monopol hat, funktioniert die Preisbildung über den Wettbewerb nicht.', "Where a company has a monopoly, price formation through competition does not work. // Bir şirketin tekel olduğu yerde rekabet yoluyla fiyat oluşumu işlemez. // Gdje preduzeće ima monopol, formiranje cijena putem konkurencije ne funkcioniše.", 'Monopol'),
    ],
    x: [
      M('definition_matching', [['die Knappheit', 'ein Gut ist nicht in ausreichender Menge vorhanden'], ['das Monopol', 'nur ein Anbieter auf einem Markt'], ['der Gleichgewichtspreis', 'Preis, bei dem Angebot und Nachfrage übereinstimmen'], ['die Marktmacht', 'Fähigkeit, Preise maßgeblich zu beeinflussen']]),
      C('vocabulary_in_context', 'Die ___ an Halbleitern führte zu Lieferengpässen in der Autoindustrie.', ['Knappheit', 'Marktmacht', 'Preisbildung'], 0),
      K('word_categorization', [['Preis steigt eher', ['Nachfrage steigt', 'Angebot sinkt', 'Rohstoffe werden knapp']], ['Preis sinkt eher', ['Nachfrage sinkt', 'mehr Wettbewerb', 'Überangebot']]]),
    ],
  },
  2: {
    i: "Reading: the role of the ECB – central banks and monetary policy. // Okuma: AMB'nin rolü – merkez bankaları ve para politikası. // Čitanje: uloga ECB-a – centralne banke i monetarna politika.",
    g: ['de-g-prepositions-formal', "Texts on monetary policy use formal prepositions: gemäß ihrem Mandat, seitens der Regierungen, angesichts steigender Preise. // Para politikası metinlerinde resmî edatlar. // Tekstovi o monetarnoj politici koriste formalne prijedloge.",
      [['Gemäß ihrem Mandat ist die EZB vorrangig der Preisstabilität verpflichtet.', "In accordance with its mandate, the ECB is primarily committed to price stability. // Görevi uyarınca AMB öncelikle fiyat istikrarına bağlıdır. // U skladu sa svojim mandatom, ECB je prvenstveno posvećena stabilnosti cijena."]]],
    v: [n('Geldpolitik', 'f', '(kein Plural)', "monetary policy // para politikası // monetarna politika"), n('Preisstabilität', 'f', '(kein Plural)', "price stability // fiyat istikrarı // stabilnost cijena"), n('Mandat', 'n', 'die Mandate', "mandate // görev, yetki // mandat")],
    r: 'leitzins inflation zentralbank',
    rd: rd('Die Rolle der EZB', 'article', `
Wenn in den Nachrichten von „den Zinsen“ die Rede ist, geht es oft um Entscheidungen der Europäischen Zentralbank (EZB) mit Sitz in Frankfurt am Main. Sie ist seit 1998 für die Geldpolitik in den Ländern zuständig, die den Euro als Währung haben.

Gemäß ihrem Mandat ist die EZB vorrangig der Preisstabilität verpflichtet. Konkret strebt sie mittelfristig eine Inflationsrate von zwei Prozent an. Warum nicht null? Eine leicht positive Rate gilt als Puffer gegen eine Deflation, also einen allgemeinen Preisverfall, der Investitionen und Konsum lähmen kann.

Ihr wichtigstes Instrument sind die Leitzinsen. Erhöht die EZB sie, wird es für Banken teurer, sich Geld zu leihen; Kredite für Unternehmen und Haushalte verteuern sich, die Nachfrage sinkt, und der Preisanstieg soll sich abschwächen. Senkt sie die Zinsen, soll das umgekehrt die Wirtschaft beleben. Diese Wirkung tritt allerdings erst mit Verzögerung ein – häufig ist von ein bis zwei Jahren die Rede.

Die Unabhängigkeit der Zentralbank ist rechtlich abgesichert: Weisungen seitens der Regierungen darf sie nicht entgegennehmen. Befürworter sehen darin einen Schutz vor kurzfristigen politischen Interessen, etwa vor Wahlen. Kritiker bemängeln, dass eine so mächtige Institution nur begrenzt demokratisch kontrolliert werde.

Umstritten waren besonders die Jahre nach der Finanz- und Eurokrise, als die EZB die Zinsen auf null und darunter senkte und in großem Umfang Anleihen kaufte. Sparerinnen und Sparer klagten über fehlende Zinsen, andere hielten die Politik für notwendig, um den Euroraum zu stabilisieren. Angesichts der stark steigenden Preise ab 2022 erhöhte die EZB die Zinsen dann innerhalb kurzer Zeit deutlich.`,
      [['anstreben', "to aim for // hedeflemek // težiti"], ['der Puffer', "buffer // tampon // tampon|zaštitni sloj"], ['lähmen', "to paralyse // felç etmek // paralizirati"], ['die Weisung', "instruction, directive // talimat // uputa|nalog"], ['die Anleihe', "bond // tahvil // obveznica"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Auftrag, Instrumente und Kritik der Europäischen Zentralbank', 'um die Geschichte des Euro-Bargelds', 'um Aktienkurse in Frankfurt'], 0),
        q('specific_information', 'Welche Inflationsrate strebt die EZB mittelfristig an?', ['zwei Prozent', 'null Prozent', 'fünf Prozent'], 0),
        q('mc_comprehension', 'Was soll eine Erhöhung der Leitzinsen bewirken?', ['Kredite werden teurer, die Nachfrage sinkt, der Preisanstieg schwächt sich ab.', 'Die Preise steigen schneller.', 'Banken bekommen Geld geschenkt.'], 0),
        TF('Die EZB darf Weisungen von Regierungen entgegennehmen.', false),
        q('contextual_vocabulary', '„angesichts der stark steigenden Preise“ bedeutet:', ['weil die Preise stark stiegen / im Hinblick darauf', 'trotz stark steigender Preise', 'anstelle steigender Preise'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie die Wirkungskette einer Zinserhöhung.', 'Die EZB erhöht die Leitzinsen. || Banken leihen sich Geld teurer. || Kredite für Unternehmen und Haushalte werden teurer. || Die Nachfrage sinkt. || Der Preisanstieg schwächt sich ab.'),
    ],
  },
  3: {
    i: "Formal genitive prepositions: Mangels Beweisen wurde das Verfahren eingestellt. // Resmî genitif edatlar. // Formalni prijedlozi s genitivom.",
    g: ['de-g-prepositions-formal', "seitens, mangels, zwecks, hinsichtlich, angesichts + genitive; plural without article → dative form (mangels Beweisen). // + genitif. // + genitiv.",
      [['Zwecks Prüfung der Unterlagen bitten wir um Geduld.', "We ask for your patience while we check the documents. // Belgelerin incelenmesi amacıyla sabrınızı rica ediyoruz. // Radi provjere dokumentacije molimo za strpljenje."]]],
    v: [w('zwecks', 'preposition', "for the purpose of (+ Gen.) // ... amacıyla // u svrhu|radi"), w('hinsichtlich', 'preposition', "with regard to (+ Gen.) // ... bakımından // u pogledu"), w('angesichts', 'preposition', "in view of (+ Gen.) // ... karşısında, göz önüne alındığında // s obzirom na")],
    r: 'seitens mangels',
    x: [
      I('sentence_transformation', 'Mit „mangels“: Weil es keine Nachfrage gab, wurde das Produkt eingestellt.', ['Mangels Nachfrage wurde das Produkt eingestellt.']),
      I('sentence_transformation', 'Mit „seitens“: Die Gewerkschaft hat keine Einwände erhoben.', ['Seitens der Gewerkschaft wurden keine Einwände erhoben.', 'Seitens der Gewerkschaft gab es keine Einwände.']),
      Z('multiple_blanks', 'Angesichts ___ hohen Inflation und hinsichtlich ___ Zinsentwicklung sind viele Anleger verunsichert.', [['der', ['der', 'die', 'dem']], ['der', ['der', 'die', 'den']]]),
      C('correct_sentence_selection', 'Welche Form ist korrekt?', ['mangels Beweisen', 'mangels die Beweise', 'mangels den Beweisen'], 0),
    ],
  },
  4: {
    i: "Listening: a stock market report (fictional figures). // Dinleme: bir borsa raporu (kurgusal rakamlar). // Slušanje: berzanski izvještaj (izmišljene brojke).",
    v: [n('Börse', 'f', 'die Börsen', "stock exchange // borsa // berza", { id: 'boerse-finanz' }), n('Leitindex', 'm', 'die Leitindizes', "benchmark index // gösterge endeks // vodeći indeks"), w('nachgeben', 'verb', "to fall, ease (prices) // gerilemek // popustiti|pasti", { id: 'nachgeben-kurs' }), w('zulegen', 'verb', "to gain, rise // artmak, kazanç sağlamak // porasti|dobiti"), n('Anleger', 'm', 'die Anleger', "investor // yatırımcı // investitor")],
    r: 'aktie kurs',
    d: dl("Der Börsenbericht // Borsa raporu // Berzanski izvještaj", "A fictional stock market report on the radio. Companies and figures are invented. // Radyoda kurgusal bir borsa raporu; şirketler ve rakamlar uydurmadır. // Izmišljeni berzanski izvještaj na radiju; preduzeća i brojke su izmišljeni.", [
      ['Sprecher', 'Und nun der Blick auf die Börse. Der deutsche Leitindex hat heute leicht nachgegeben und schloss mit einem Minus von 0,4 Prozent.', "And now a look at the stock exchange. The German benchmark index eased slightly today and closed down 0.4 per cent. // Şimdi borsaya bakış. Alman gösterge endeksi bugün hafifçe geriledi ve yüzde 0,4 düşüşle kapandı. // A sada pogled na berzu. Njemački vodeći indeks danas je blago pao i zatvorio s minusom od 0,4 posto."],
      ['Sprecher', 'Belastet wurde der Markt vor allem durch Autowerte. Dem Branchenverband zufolge sind die Neuzulassungen im vergangenen Monat deutlich zurückgegangen.', "The market was weighed down mainly by car stocks. According to the industry association, new registrations fell significantly last month. // Piyasayı özellikle otomobil hisseleri baskıladı. Sektör birliğine göre geçen ay yeni tescillerde belirgin düşüş oldu. // Tržište su prije svega opteretile dionice automobilske industrije. Prema udruženju branše, nove registracije su prošlog mjeseca znatno opale."],
      ['Sprecher', 'Gegen den Trend legten die Aktien des Medizintechnikherstellers Helvion um gut sechs Prozent zu. Das Unternehmen hatte seine Gewinnprognose angehoben.', "Bucking the trend, shares in medical technology maker Helvion gained a good six per cent. The company had raised its profit forecast. // Eğilimin tersine tıbbi teknoloji üreticisi Helvion'un hisseleri yüzde altıdan fazla değer kazandı. Şirket kâr tahminini yükseltmişti. // Suprotno trendu, dionice proizvođača medicinske tehnike Helvion porasle su za dobrih šest posto. Kompanija je podigla prognozu dobiti."],
      ['Sprecher', 'Anleger warten nun gespannt auf die Zinsentscheidung der Zentralbank am Donnerstag. Beobachter rechnen mehrheitlich mit unveränderten Leitzinsen.', "Investors are now eagerly awaiting the central bank's interest rate decision on Thursday. Most observers expect key rates to remain unchanged. // Yatırımcılar şimdi merkez bankasının perşembe günkü faiz kararını merakla bekliyor. Gözlemcilerin çoğu faizlerin değişmemesini bekliyor. // Investitori sada napeto čekaju odluku centralne banke o kamatama u četvrtak. Većina posmatrača očekuje nepromijenjene referentne stope."],
    ]),
    x: [
      C('listen_select', 'Wie hat der Leitindex heute abgeschlossen?', ['mit einem Minus von 0,4 Prozent', 'mit einem Plus von 4 Prozent', 'unverändert'], 0, { audio: 'Der deutsche Leitindex hat heute leicht nachgegeben und schloss mit einem Minus von 0,4 Prozent.' }),
      C('extended_listening', 'Warum stiegen die Helvion-Aktien?', ['Das Unternehmen hatte seine Gewinnprognose angehoben.', 'Die Zinsen wurden gesenkt.', 'Autos verkauften sich besser.'], 0),
      M('listen_match', [['nachgeben', 'leicht fallen'], ['zulegen', 'steigen'], ['belasten', 'negativ beeinflussen'], ['mehrheitlich', 'die meisten']]),
      Z('listen_complete', '___ Branchenverband zufolge sind die Neuzulassungen zurückgegangen.', [['Dem', ['Dem', 'Des', 'Der']]], null, { audio: 'Dem Branchenverband zufolge sind die Neuzulassungen im vergangenen Monat deutlich zurückgegangen.' }),
    ],
  },
  5: {
    i: "Dative prepositions and postpositions: Dem Bericht zufolge …; gemäß § 5. // Datif edatlar ve son edatlar. // Prijedlozi i postpozicije s dativom.",
    g: ['de-g-prepositions-formal', "gemäß and entsprechend (dative) before or after the noun; zufolge after the noun (dative); laut usually before (dative or no visible case). // gemäß, entsprechend, zufolge, laut. // gemäß, entsprechend, zufolge, laut.",
      [['Den Vorgaben entsprechend wurden alle Zahlen anonymisiert.', "In line with the requirements, all figures were anonymised. // Kurallara uygun olarak tüm rakamlar anonimleştirildi. // U skladu s propisima, sve brojke su anonimizirane."]]],
    v: [w('gemäß', 'preposition', "in accordance with (+ Dat.) // ... uyarınca // u skladu s|prema"), w('entsprechend', 'preposition', "in line with (+ Dat.) // ... uygun olarak // shodno|u skladu s", { id: 'entsprechend-praep' }), n('Vorgabe', 'f', 'die Vorgaben', "requirement, guideline // talimat, kural // smjernica|zadatak")],
    x: [
      I('sentence_transformation', 'Mit „zufolge“: Nach Angaben des Ministeriums sinkt die Arbeitslosigkeit.', ['Den Angaben des Ministeriums zufolge sinkt die Arbeitslosigkeit.']),
      Z('multiple_blanks', 'Gemäß ___ Satzung muss die Versammlung zustimmen. ___ Plan entsprechend beginnen die Arbeiten im Mai.', [['der', ['der', 'die', 'des']], ['Dem', ['Dem', 'Des', 'Den']]]),
      C('correct_sentence_selection', 'Welche Stellung ist korrekt?', ['Der Prognose zufolge steigen die Preise.', 'Zufolge der Prognose steigen die Preise.', 'Zufolge die Prognose steigen die Preise.'], 0),
      K('word_categorization', [['Quelle (Wer sagt das?)', ['laut', 'zufolge', 'nach Angaben']], ['Regel (Was ist vorgeschrieben?)', ['gemäß', 'entsprechend', 'nach Maßgabe']]]),
    ],
  },
  6: {
    i: "Dialogue: shares or savings account? Discussing investment options. // Diyalog: Hisse mi, tasarruf hesabı mı? // Dijalog: Dionice ili štedna knjižica?",
    v: [n('Sparbuch', 'n', 'die Sparbücher', "savings book/account // tasarruf hesabı // štedna knjižica"), n('Tagesgeld', 'n', '(kein Plural)', "instant-access savings // vadesiz faizli hesap // štedni račun bez oročenja"), n('Rendite', 'f', 'die Renditen', "return, yield // getiri // prinos"), n('Streuung', 'f', '(kein Plural)', "diversification // çeşitlendirme // diversifikacija"), n('ETF', 'm', 'die ETFs', "ETF, exchange-traded fund // borsa yatırım fonu // ETF fond", { id: 'etf-fonds' })],
    r: 'aktie anleger',
    d: dl("Aktien oder Sparbuch? // Hisse mi, tasarruf hesabı mı? // Dionice ili štedna knjižica?", "Two siblings, Elif and Can, discuss what to do with savings. This is not financial advice. // İki kardeş, Elif ve Can, birikimleriyle ne yapacaklarını konuşuyor. Bu bir yatırım tavsiyesi değildir. // Dvoje braće i sestara, Elif i Can, razgovaraju šta da rade s ušteđevinom. Ovo nije finansijski savjet.", [
      ['Elif', 'Ich habe jetzt endlich ein bisschen Geld gespart. Oma sagt, Sparbuch, das ist sicher.', "I've finally saved up a bit of money. Grandma says savings book, that's safe. // Sonunda biraz para biriktirdim. Babaannem tasarruf hesabı diyor, güvenliymiş. // Konačno sam uštedjela malo novca. Baka kaže štedna knjižica, to je sigurno."],
      ['Can', 'Sicher schon, aber wenn die Zinsen unter der Inflation liegen, verlierst du real an Kaufkraft.', "Safe, sure, but if the interest is below inflation, you lose purchasing power in real terms. // Güvenli, evet, ama faiz enflasyonun altındaysa reel olarak satın alma gücü kaybedersin. // Sigurno jeste, ali ako su kamate ispod inflacije, realno gubiš kupovnu moć."],
      ['Elif', 'Und Aktien? Da kann ich doch alles verlieren.', "And shares? I could lose everything with those. // Peki hisseler? Orada her şeyi kaybedebilirim. // A dionice? Tu mogu sve izgubiti."],
      ['Can', 'Mit einer einzelnen Aktie schon eher. Viele setzen deshalb auf breit gestreute ETFs – da ist das Risiko auf hunderte Unternehmen verteilt. Aber Schwankungen gibt es trotzdem, und man sollte nur Geld anlegen, das man längere Zeit nicht braucht.', "With a single share, more likely. That's why many go for broadly diversified ETFs – the risk is spread over hundreds of companies. But there are still fluctuations, and you should only invest money you won't need for a longer time. // Tek bir hisseyle daha olası. Bu yüzden birçokları geniş çeşitlendirilmiş ETF'lere yöneliyor – risk yüzlerce şirkete dağılıyor. Ama yine de dalgalanmalar oluyor ve yalnızca uzun süre ihtiyaç duymayacağın parayı yatırmalısın. // S jednom dionicom prije. Zato mnogi biraju široko diversificirane ETF-ove – rizik je raspoređen na stotine kompanija. Ali kolebanja ipak ima, i treba ulagati samo novac koji ti duže vrijeme neće trebati."],
      ['Elif', 'Also ein Teil als Notgroschen aufs Tagesgeldkonto und der Rest langfristig anlegen?', "So part of it as an emergency fund in an instant-access account and invest the rest long-term? // Yani bir kısmını acil durum fonu olarak vadesiz hesaba, kalanını uzun vadeli yatırıma mı? // Dakle dio kao rezervu na dnevno oročeni račun, a ostatak dugoročno uložiti?"],
      ['Can', 'Das ist zumindest ein gängiger Ansatz. Aber lass dich am besten unabhängig beraten – nicht von jemandem, der an deinem Abschluss verdient.', "That's at least a common approach. But ideally get independent advice – not from someone who earns from your contract. // Bu en azından yaygın bir yaklaşım. Ama en iyisi bağımsız danışmanlık al – sözleşmenden para kazanan birinden değil. // To je barem uobičajen pristup. Ali najbolje se posavjetuj nezavisno – ne s nekim ko zarađuje na tvom ugovoru."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum hält Can das Sparbuch nicht für ideal?', ['Wenn die Zinsen unter der Inflation liegen, verliert das Geld real an Kaufkraft.', 'Weil Banken pleitegehen.', 'Weil Oma es empfiehlt.'], 0),
      C('dialogue_comprehension', 'Was ist laut Can der Vorteil breit gestreuter ETFs?', ['Das Risiko ist auf viele Unternehmen verteilt.', 'Sie haben garantiert hohe Gewinne.', 'Sie schwanken nie.'], 0),
      C('speaker_intention', 'Warum rät Can zu „unabhängiger“ Beratung?', ['Wer am Abschluss verdient, könnte eigene Interessen verfolgen.', 'Weil Beratung immer kostenlos ist.', 'Weil Elif keine Freunde hat.'], 0),
      W('short_message', "Write a short message (60–80 words) to a friend who wants to invest all their savings in one company's shares. Warn them politely and suggest alternatives; do not give a definite recommendation. // Tüm birikimini tek bir şirketin hissesine yatırmak isteyen bir arkadaşınıza kısa bir mesaj yazın (60–80 sözcük). // Napišite kratku poruku (60–80 riječi) prijatelju koji želi uložiti svu ušteđevinu u dionice jedne firme.", 60, 80, ['task', 'vocabulary', 'clarity'],
        'Hey Tom, ich habe gehört, dass du dein ganzes Erspartes in Aktien von einer einzigen Firma stecken willst. Ich bin kein Profi, aber das klingt ziemlich riskant: Wenn es der Firma schlecht geht, ist im Extremfall alles weg. Vielleicht wäre eine breitere Streuung sinnvoller, und ein Notgroschen auf dem Tagesgeldkonto schadet auch nicht. Lass dich doch vorher unabhängig beraten, okay? Liebe Grüße, Elif',
        ["polite warning // kibar uyarı // pristojno upozorenje", "alternatives // seçenekler // alternative", "no definite advice // kesin tavsiye yok // bez definitivnog savjeta"]),
    ],
  },
  7: {
    i: "Bubble, crash, rescue package: talking about the causes of financial crises. // Balon, çöküş, kurtarma paketi: finansal krizlerin nedenleri. // Balon, krah, paket spašavanja: uzroci finansijskih kriza.",
    v: [
      n('Spekulationsblase', 'f', 'die Spekulationsblasen', "speculative bubble // spekülatif balon // špekulativni balon"),
      n('Crash', 'm', 'die Crashs', "(stock market) crash // borsa çöküşü // krah"),
      n('Rettungsschirm', 'm', 'die Rettungsschirme', "bailout fund, rescue package // kurtarma şemsiyesi // fond za spašavanje"),
      n('Zahlungsunfähigkeit', 'f', '(kein Plural)', "insolvency // ödeme aczi // nesposobnost plaćanja|insolventnost"),
      w('systemrelevant', 'adjective', "systemically important // sistemik açıdan önemli // sistemski važan"),
      n('Ansteckungsgefahr', 'f', '(kein Plural)', "risk of contagion // bulaşma riski // rizik od zaraze (prelijevanja)"),
      w('platzen', 'verb', "to burst // patlamak // pući"),
    ],
    r: 'finanzkrise',
    s: [
      s('Als die Immobilienblase in den USA platzte, gerieten weltweit Banken in Schwierigkeiten.', "When the housing bubble in the USA burst, banks around the world ran into difficulties. // ABD'de konut balonu patladığında dünya çapında bankalar zor duruma düştü. // Kad je pukao balon nekretnina u SAD-u, banke širom svijeta zapale su u poteškoće.", 'platzte'),
      s('Weil die Bank als systemrelevant galt, wurde sie mit Steuergeld gerettet.', "Because the bank was considered systemically important, it was rescued with taxpayers' money. // Banka sistemik açıdan önemli sayıldığı için vergi parasıyla kurtarıldı. // Budući da je banka smatrana sistemski važnom, spašena je novcem poreznih obveznika.", 'systemrelevant'),
    ],
    x: [
      M('definition_matching', [['die Spekulationsblase', 'Preise steigen weit über den realen Wert'], ['der Rettungsschirm', 'Hilfsfonds für Staaten oder Banken in Not'], ['systemrelevant', 'so wichtig, dass ein Zusammenbruch das ganze System gefährdet'], ['die Ansteckungsgefahr', 'Risiko, dass sich eine Krise ausbreitet']]),
      O('sentence_ordering', 'Ordnen Sie die typische Entwicklung einer Blase.', 'Preise steigen, viele wollen mitverdienen. || Kredite werden leichtfertig vergeben. || Erste Zweifel kommen auf, Anleger verkaufen. || Die Blase platzt, die Preise brechen ein. || Banken geraten in Schwierigkeiten.'),
      C('synonym_selection', 'Welches Wort bedeutet ungefähr „Zahlungsunfähigkeit“?', ['Insolvenz', 'Rendite', 'Dividende'], 0),
    ],
  },
  8: {
    i: "Culture: saving, cash and debt – German attitudes to money. // Kültür: tasarruf, nakit ve borç – Almanların paraya bakışı. // Kultura: štednja, gotovina i dug – odnos Nijemaca prema novcu.",
    c: "In German, 'Schuld' means both 'debt' (Schulden) and 'guilt' – a linguistic link often cited (sometimes too simply) to explain attitudes to debt. // Almancada 'Schuld' hem borç hem suç anlamına gelir. // Na njemačkom 'Schuld' znači i dug i krivica.",
    v: [n('Schuldenbremse', 'f', '(kein Plural)', "debt brake // borç freni // kočnica zaduživanja"), n('Notgroschen', 'm', 'die Notgroschen', "nest egg, emergency fund // kara gün akçesi // rezerva za crne dane"), w('sparsam', 'adjective', "thrifty // tutumlu // štedljiv")],
    r: 'bargeld sparbuch',
    rd: rd('Sparen, Bargeld und Schulden', 'culture', `
Über die Deutschen und ihr Geld kursieren viele Klischees: Sie sparen gern, zahlen am liebsten bar und meiden Schulden. Wie viel ist dran?

Tatsächlich ist Bargeld in Deutschland im europäischen Vergleich lange sehr beliebt gewesen. In manchen Cafés und kleinen Läden wird bis heute keine Karte akzeptiert. Seit der Corona-Pandemie hat das kontaktlose Bezahlen allerdings deutlich zugenommen, besonders bei Jüngeren. Befürworter des Bargelds verweisen auf Datenschutz und Kontrolle über die eigenen Ausgaben, Kritiker auf Kosten und Bequemlichkeit.

Auch das Sparen hat Tradition. Generationen von Kindern bekamen ein Sparbuch; der „Notgroschen“ für schlechte Zeiten gilt vielen als Selbstverständlichkeit. Historiker führen diese Haltung teilweise auf die Erfahrungen mit der Hyperinflation 1923 und der Währungsreform 1948 zurück, bei denen viele Menschen ihr Vermögen verloren. Ob solche Erklärungen über Generationen hinweg tragen, ist allerdings umstritten. Zugleich legen viele Deutsche ihr Geld traditionell eher in Spareinlagen als in Aktien an.

Auf staatlicher Ebene zeigt sich die Skepsis gegenüber Schulden in der „Schuldenbremse“, die 2009 ins Grundgesetz aufgenommen wurde. Sie begrenzt die Neuverschuldung von Bund und Ländern. Ihre Befürworter sehen darin Generationengerechtigkeit, ihre Kritiker eine Investitionsbremse – etwa für Schulen, Bahn und Klimaschutz. Die Debatte über eine Reform wird seit Jahren geführt.

Klischees vereinfachen immer: Auch in Deutschland gibt es überschuldete Haushalte, und das Verhältnis zum Geld unterscheidet sich stark nach Alter, Region und Einkommen.`,
      [['kursieren', "to circulate // dolaşmak // kružiti"], ['die Hyperinflation', "hyperinflation // hiperenflasyon // hiperinflacija"], ['die Währungsreform', "currency reform // para reformu // valutna reforma"], ['die Spareinlage', "savings deposit // tasarruf mevduatı // štedni ulog"], ['überschuldet', "over-indebted // aşırı borçlu // prezadužen"]],
      [
        q('main_idea', 'Was ist die Haltung des Textes zu den Klischees?', ['Sie haben einen wahren Kern, vereinfachen aber und verändern sich.', 'Sie sind alle falsch.', 'Sie sind alle vollkommen richtig.'], 0),
        q('specific_information', 'Wann wurde die Schuldenbremse ins Grundgesetz aufgenommen?', ['2009', '1948', '1923'], 0),
        q('mc_comprehension', 'Womit erklären Historiker teilweise die Sparneigung?', ['mit Erfahrungen wie der Hyperinflation 1923 und der Währungsreform 1948', 'mit dem Wetter', 'mit hohen Zinsen heute'], 0),
        TF('Laut Text hat das kontaktlose Bezahlen seit der Pandemie abgenommen.', false),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Wie wird in Ihrem Herkunftsland mit Geld umgegangen – Bargeld oder Karte, sparen oder ausgeben? Vergleichen Sie vorsichtig mit Deutschland und vermeiden Sie Pauschalurteile.', model: 'Bei uns wird inzwischen sehr viel mit Karte oder Handy bezahlt, vor allem in den Städten. Auf dem Land ist Bargeld aber noch wichtig. Gespart wird oft eher in Gold oder Immobilien als auf dem Sparbuch – das hat sicher auch mit Erfahrungen mit Inflation zu tun. Natürlich ist das nur mein Eindruck; es gibt große Unterschiede zwischen Generationen und Regionen.' }),
    ],
  },
  9: {
    i: "Writing: a short market analysis. // Yazma: kısa bir piyasa analizi. // Pisanje: kratka analiza tržišta.",
    g: ['de-g-prepositions-formal', "Analyses name sources (laut, zufolge, nach Angaben) and reasons (aufgrund, infolge, angesichts) with formal prepositions. // Analizler resmî edatlarla kaynak ve neden belirtir. // Analize formalnim prijedlozima navode izvore i razloge.",
      [['Infolge der gestiegenen Energiekosten erhöhten viele Bäckereien ihre Preise.', "As a result of increased energy costs, many bakeries raised their prices. // Artan enerji maliyetleri sonucunda birçok fırın fiyatlarını artırdı. // Zbog povećanih troškova energije mnoge pekare su podigle cijene."]]],
    v: [w('infolge', 'preposition', "as a result of (+ Gen.) // ... sonucunda // usljed|zbog"), n('Prognose', 'f', 'die Prognosen', "forecast // tahmin, öngörü // prognoza", { id: 'prognose-wirtschaft' })],
    r: 'angebot nachfrage knappheit preisbildung zwecks angesichts gemaess entsprechend-praep',
    x: [
      W('description', "Write a short market analysis (180–220 words) of the (fictional) market for e-bikes in the town of Neustadt: development of demand and supply, prices, reasons, outlook. Use at least five formal prepositions (laut/zufolge, aufgrund/infolge, angesichts, hinsichtlich, gemäß/entsprechend, seitens, mangels). Label the figures as fictional. // Neustadt'taki (kurgusal) e-bisiklet piyasasının kısa analizini yazın (180–220 sözcük). En az beş resmî edat. // Napišite kratku analizu (180–220 riječi) (izmišljenog) tržišta e-bicikala u Neustadtu. Barem pet formalnih prijedloga.", 180, 220, ['structure', 'formality', 'grammar', 'vocabulary', 'task'],
        'Marktanalyse: E-Bikes in Neustadt (fiktive Zahlen)\n\nDer Markt für E-Bikes in Neustadt ist in den vergangenen drei Jahren deutlich gewachsen. Angaben des örtlichen Fahrradhandels zufolge stieg die Zahl der verkauften Räder von rund 800 auf etwa 1.300 pro Jahr.\n\nAufgrund der steigenden Nachfrage reagierten auch die Anbieter: Zwei neue Fachgeschäfte eröffneten, und seitens der Stadtwerke wird inzwischen ein Leasingmodell angeboten. Dennoch kam es infolge von Lieferengpässen zeitweise zu langen Wartezeiten, was die Preise stabil hoch hielt.\n\nAls Gründe für das Wachstum nennen Händler vor allem drei Faktoren: die hügelige Lage der Stadt, gestiegene Spritpreise und den Ausbau der Radwege. Hinsichtlich der Käufergruppen zeigt sich eine Verschiebung: Während früher überwiegend Ältere E-Bikes kauften, entfallen laut Händlern inzwischen rund 40 Prozent der Verkäufe auf Berufspendler unter 45 Jahren.\n\nAngesichts der weiterhin guten Nachfrage dürfte der Markt auch in den kommenden Jahren wachsen, wenn auch langsamer. Ein Risiko besteht darin, dass mangels sicherer Abstellplätze am Bahnhof potenzielle Kunden abgeschreckt werden. Entsprechende Investitionen seitens der Stadt könnten das Wachstum daher zusätzlich fördern.',
        ["demand, supply, prices // talep, arz, fiyatlar // potražnja, ponuda, cijene", "reasons and outlook // nedenler ve görünüm // razlozi i izgledi", "five formal prepositions // beş resmî edat // pet formalnih prijedloga", "figures labelled fictional // rakamlar kurgusal olarak etiketli // brojke označene kao izmišljene"]),
    ],
  },
  10: {
    i: "Review: markets and formal prepositions. // Tekrar: piyasalar ve resmî edatlar. // Ponavljanje: tržišta i formalni prijedlozi.",
    g: ['de-g-genitive-prepositions-advanced', "Genitive prepositions: aufgrund, infolge, angesichts, ungeachtet, zugunsten, zulasten, anlässlich, seitens, mangels, zwecks. // Genitif edatlar. // Prijedlozi s genitivom.",
      [['Ungeachtet aller Warnungen investierten viele in die Kryptowährung.', "Regardless of all warnings, many invested in the cryptocurrency. // Tüm uyarılara rağmen birçok kişi kripto paraya yatırım yaptı. // Uprkos svim upozorenjima, mnogi su uložili u kriptovalutu."]]],
    r: 'preisbildung monopol knappheit geldpolitik preisstabilitaet zwecks hinsichtlich angesichts leitindex rendite streuung spekulationsblase rettungsschirm systemrelevant schuldenbremse infolge',
    x: [
      I('sentence_transformation', 'Mit „infolge“: Weil die Zinsen gestiegen sind, werden weniger Häuser gebaut.', ['Infolge der gestiegenen Zinsen werden weniger Häuser gebaut.', 'Infolge gestiegener Zinsen werden weniger Häuser gebaut.']),
      Z('multiple_blanks', 'Zugunsten ___ Sparer und zulasten ___ Kreditnehmer: So wirken steigende Zinsen.', [['der', ['der', 'den', 'die']], ['der', ['der', 'den', 'die']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Dem Bericht zufolge ist der Markt gewachsen.', 'Zufolge des Berichts ist der Markt gewachsen.', 'Dem Bericht laut ist der Markt gewachsen.'], 0),
      M('definition_matching', [['die Rendite', 'Ertrag einer Geldanlage'], ['die Streuung', 'Verteilung des Geldes auf viele Anlagen'], ['die Schuldenbremse', 'Regel, die die Neuverschuldung begrenzt'], ['der Leitindex', 'wichtigster Aktienindex eines Landes']]),
      C('multiple_choice_translation', "bailout fund // kurtarma fonu // fond za spašavanje", ['der Rettungsschirm', 'der Regenschirm', 'die Rettungsweste'], 0),
    ],
  },
};
