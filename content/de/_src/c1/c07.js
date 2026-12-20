const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "BATNA, bargaining chips, stalemate: the vocabulary of complex negotiations. // BATNA, pazarlık payı, kilitlenme: karmaşık müzakerelerin sözcükleri. // BATNA, pregovaračka masa, pat-pozicija: vokabular složenih pregovora.",
    v: [
      n('BATNA', 'f', '(kein Plural)', "BATNA (best alternative to a negotiated agreement) // müzakere edilmiş anlaşmaya en iyi alternatif // BATNA (najbolja alternativa dogovoru)", { id: 'batna', n: "From the Harvard negotiation approach (Fisher/Ury). German: beste Alternative zur Verhandlungslösung. // Harvard müzakere yaklaşımından. // Iz harvardskog pristupa pregovorima." }),
      n('Verhandlungsmasse', 'f', '(kein Plural)', "bargaining chips, room for negotiation // pazarlık payı // pregovaračka masa"),
      n('Patt', 'n', 'die Patts', "stalemate, deadlock // kilitlenme, pat // pat-pozicija|zastoj"),
      n('Verhandlungsposition', 'f', 'die Verhandlungspositionen', "negotiating position // müzakere pozisyonu // pregovaračka pozicija"),
      n('Druckmittel', 'n', 'die Druckmittel', "means of pressure, leverage // baskı aracı // sredstvo pritiska"),
      n('Gegenleistung', 'f', 'die Gegenleistungen', "something in return, consideration // karşılık // protuusluga|protučinidba"),
      n('Paketlösung', 'f', 'die Paketlösungen', "package deal // paket çözüm // paketno rješenje"),
      n('Sackgasse', 'f', 'die Sackgassen', "dead end, impasse // çıkmaz // ćorsokak"),
      n('Ultimatum', 'n', 'die Ultimaten', "ultimatum // ültimatom // ultimatum"),
      vb('sich verhärten', 'verhärtet sich|verhärtete sich|hat sich verhärtet', "to harden (positions) // sertleşmek // otvrdnuti|zaoštriti se"),
    ],
    r: 'zugestaendnis kompromiss schmerzgrenze nachgeben einlenken',
    s: [
      s('Wer eine starke BATNA hat, kann gelassener verhandeln.', "Anyone with a strong BATNA can negotiate more calmly. // Güçlü bir BATNA'ya sahip olan daha sakin müzakere edebilir. // Ko ima jaku BATNA-u, može smirenije pregovarati.", 'BATNA'),
      s('Nach zwölf Stunden hatten sich die Positionen so verhärtet, dass ein Patt drohte.', "After twelve hours, the positions had hardened so much that a stalemate threatened. // On iki saat sonra pozisyonlar o kadar sertleşmişti ki kilitlenme tehlikesi doğdu. // Nakon dvanaest sati pozicije su se toliko zaoštrile da je prijetila pat-pozicija.", 'verhärtet'),
    ],
    x: [
      M('definition_matching', [['die BATNA', 'was man tut, wenn keine Einigung zustande kommt'], ['die Verhandlungsmasse', 'Punkte, bei denen man nachgeben kann'], ['das Patt', 'keine Seite kann sich durchsetzen'], ['die Paketlösung', 'mehrere Fragen werden zusammen gelöst'], ['das Ultimatum', 'letzte Frist mit Drohung']]),
      K('word_categorization', [['hilft der Einigung', ['Paketlösung', 'Gegenleistung', 'Zugeständnis']], ['erschwert die Einigung', ['Ultimatum', 'verhärtete Positionen', 'Sackgasse']]]),
      C('vocabulary_in_context', 'Wir geben beim Preis nach, erwarten aber eine ___: eine längere Vertragslaufzeit.', ['Gegenleistung', 'Gegendarstellung', 'Gegenwehr'], 0),
      C('synonym_selection', '„in eine Sackgasse geraten“ bedeutet in einer Verhandlung:', ['nicht mehr weiterkommen', 'eine Abkürzung finden', 'sich schnell einigen'], 0),
    ],
  },
  2: {
    i: "Concessive clauses: Selbst wenn wir nachgeben, bleibt das Risiko. // Taviz cümleleri: Selbst wenn wir nachgeben, bleibt das Risiko. // Dopusne rečenice: Selbst wenn wir nachgeben, bleibt das Risiko.",
    g: ['de-g-concessive-advanced', "selbst wenn / auch wenn (even if), wenngleich / obgleich (formal although); for unreal cases selbst wenn + Konjunktiv II. // selbst wenn (-se bile), wenngleich (resmî 'gerçi'). // selbst wenn (čak i ako), wenngleich (formalno 'iako').",
      [['Selbst wenn wir den Preis senken, ist der Auftrag nicht sicher.', "Even if we lower the price, the contract is not certain. // Fiyatı düşürsek bile sipariş garanti değil. // Čak i ako snizimo cijenu, posao nije siguran."]]],
    v: [w('wenngleich', 'conjunction', "although (formal) // gerçi, -se de // iako (formalno)", { reg: 'formal' }), w('obgleich', 'conjunction', "although (formal) // -diği hâlde // iako|premda", { reg: 'formal' }), w('selbst wenn', 'conjunction', "even if // -se bile // čak i ako")],
    s: [s('Die Einigung ist ein Fortschritt, wenngleich viele Fragen offen bleiben.', "The agreement is progress, although many questions remain open. // Anlaşma bir ilerleme, gerçi birçok soru açık kalıyor. // Dogovor je napredak, iako mnoga pitanja ostaju otvorena.", 'wenngleich')],
    x: [
      I('sentence_transformation', 'Mit „selbst wenn“: Vielleicht geben wir nach. Das Risiko bleibt trotzdem.', ['Selbst wenn wir nachgeben, bleibt das Risiko.', 'Selbst wenn wir nachgeben, das Risiko bleibt.']),
      I('sentence_transformation', 'Mit „obgleich“: Die Gewerkschaft war kompromissbereit. Trotzdem scheiterten die Gespräche.', ['Obgleich die Gewerkschaft kompromissbereit war, scheiterten die Gespräche.']),
      Z('fill_blank', '___ wir wollten, könnten wir das Angebot nicht mehr erhöhen.', [['Selbst wenn', ['Selbst wenn', 'Wenngleich', 'Obgleich']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Das Ergebnis ist akzeptabel, wenngleich nicht ideal.', 'Das Ergebnis ist akzeptabel, wenngleich ist es nicht ideal.', 'Das Ergebnis ist akzeptabel, obwohl nicht ideal ist.'], 0),
    ],
  },
  3: {
    i: "Reading: why (fictional) collective-bargaining talks failed – an analysis. // Okuma: (kurgusal) toplu sözleşme görüşmeleri neden başarısız oldu – bir analiz. // Čitanje: zašto su (izmišljeni) kolektivni pregovori propali – analiza.",
    v: [n('Tarifverhandlung', 'f', 'die Tarifverhandlungen', "collective-bargaining negotiation // toplu sözleşme görüşmesi // kolektivni pregovori"), n('Tarifpartner', 'm', 'die Tarifpartner', "social partners (unions and employers) // toplu sözleşme tarafları // socijalni partneri"), n('Schlichtung', 'f', 'die Schlichtungen', "arbitration, mediation (labour) // arabuluculuk // arbitraža|posredovanje")],
    r: 'verhandlungsposition druckmittel sackgasse ultimatum',
    rd: rd('Warum die Tarifverhandlungen scheiterten – eine Analyse (fiktiver Fall)', 'article', `
Hinweis: Der folgende Fall ist frei erfunden; er orientiert sich an typischen Abläufen von Tarifverhandlungen.

Drei Verhandlungsrunden, zwei Warnstreiks, null Ergebnis: Die Gespräche zwischen der Gewerkschaft und dem Arbeitgeberverband der Reinigungsbranche in der fiktiven Region Nordtal sind vorerst gescheitert. Wie konnte es so weit kommen?

Bereits zu Beginn lagen die Positionen weit auseinander. Die Gewerkschaft forderte deutliche Lohnerhöhungen und begründete dies mit den gestiegenen Lebenshaltungskosten. Die Arbeitgeber boten zunächst weniger als ein Drittel davon an und verwiesen auf die angespannte Auftragslage. Wenngleich solche Differenzen zum Ritual von Tarifrunden gehören, fehlte diesmal offenbar der Wille, sich aufeinander zuzubewegen.

Entscheidend war die dritte Runde. Die Arbeitgeber legten ein verbessertes Angebot vor, knüpften es aber an eine längere Laufzeit des Vertrags. Die Gewerkschaft lehnte ab: Selbst wenn man beim Lohn entgegenkomme, sei eine so lange Bindung angesichts unsicherer Preise nicht vertretbar. Statt nach einer Paketlösung zu suchen, gingen beide Seiten mit Ultimaten an die Öffentlichkeit. Damit hatten sie sich selbst in eine Sackgasse manövriert: Wer jetzt nachgab, verlor das Gesicht.

Wie man es auch dreht – beide Seiten haben Fehler gemacht. Die Arbeitgeber unterschätzten die Mobilisierungskraft der Beschäftigten, die Gewerkschaft die Bereitschaft der Gegenseite, einen Arbeitskampf in Kauf zu nehmen. Nun soll eine Schlichtung den Weg aus dem Patt weisen. Ob sie gelingt, hängt vor allem davon ab, ob beide Seiten wieder lernen, hinter die Positionen auf die Interessen zu schauen.`,
      [['der Warnstreik', "warning strike // uyarı grevi // upozoravajući štrajk"], ['sich aufeinander zubewegen', "to move towards each other // birbirine yaklaşmak // približiti se jedni drugima"], ['die Laufzeit', "term, duration (of a contract) // geçerlilik süresi // trajanje (ugovora)"], ['das Gesicht verlieren', "to lose face // itibar kaybetmek // izgubiti obraz"], ['in Kauf nehmen', "to accept (a disadvantage) // göze almak // prihvatiti (kao cijenu)"]],
      [
        q('main_idea', 'Welche These vertritt der Text?', ['Beide Seiten haben durch Fehler und öffentliche Ultimaten das Scheitern mitverursacht.', 'Nur die Gewerkschaft ist schuld.', 'Tarifverhandlungen sind grundsätzlich sinnlos.'], 0),
        q('specific_information', 'Woran knüpften die Arbeitgeber ihr verbessertes Angebot?', ['an eine längere Laufzeit des Vertrags', 'an weniger Urlaubstage', 'an das Ende der Warnstreiks'], 0),
        q('mc_comprehension', 'Warum führten die Ultimaten in eine Sackgasse?', ['Wer danach nachgab, hätte das Gesicht verloren.', 'Weil sie illegal waren.', 'Weil die Presse nicht berichtete.'], 0),
        TF('Der beschriebene Fall hat sich tatsächlich so ereignet.', false),
        q('contextual_vocabulary', '„hinter die Positionen auf die Interessen schauen“ bedeutet:', ['herausfinden, was die Seiten eigentlich brauchen, statt nur ihre Forderungen zu wiederholen', 'die Positionen geheim halten', 'nur auf das Geld achten'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie den Verlauf.', 'weit auseinanderliegende Forderungen || verbessertes Angebot mit längerer Laufzeit || Ablehnung durch die Gewerkschaft || Ultimaten in der Öffentlichkeit || Schlichtung', { unit: 'sentence' }),
    ],
  },
  4: {
    i: "Dialogue: out of the impasse – two negotiators look for a package deal. // Diyalog: çıkmazdan çıkış – iki müzakereci paket çözüm arıyor. // Dijalog: izlaz iz ćorsokaka – dva pregovarača traže paketno rješenje.",
    g: ['de-g-concessive-advanced', "In negotiations, concessive clauses acknowledge the other side before insisting: So berechtigt Ihr Anliegen auch ist, … / Selbst wenn wir uns beim Preis einigen, … // Müzakerede taviz cümleleri karşı tarafı kabul edip ardından ısrar eder. // U pregovorima dopusne rečenice priznaju drugu stranu prije insistiranja.",
      [['So berechtigt Ihre Forderung auch ist, in dieser Höhe können wir sie nicht erfüllen.', "However justified your demand may be, we cannot meet it at this level. // Talebiniz ne kadar haklı olursa olsun, bu düzeyde karşılayamayız. // Koliko god vaš zahtjev bio opravdan, u tom iznosu ga ne možemo ispuniti."]]],
    v: [w('entgegenkommen', 'verb', "to meet halfway, accommodate // orta yolda buluşmak // izaći u susret", { id: 'entgegenkommen-verb', f: { '3sg': 'kommt entgegen', perfect: 'ist entgegengekommen' } }), n('Verhandlungsspielraum', 'm', 'die Verhandlungsspielräume', "room for manoeuvre in negotiations // pazarlık alanı // pregovarački prostor")],
    r: 'paketloesung gegenleistung patt verhandlungsmasse',
    d: dl("Aus der Sackgasse // Çıkmazdan çıkış // Izlaz iz ćorsokaka", "A supplier (Ms Kovačević) and a buyer from a car-parts company (Mr Brandl) negotiate a new framework contract (fictional). // Bir tedarikçi (Kovačević Hanım) ile bir otomobil parçası şirketinin satın almacısı (Bay Brandl) yeni bir çerçeve sözleşme müzakere ediyor (kurgusal). // Dobavljačica (gđa Kovačević) i nabavljač firme za autodijelove (g. Brandl) pregovaraju o novom okvirnom ugovoru (izmišljeno).", [
      ['Herr Brandl', 'Frau Kovačević, wir drehen uns im Kreis. So sehr ich Ihre Kostensituation verstehe – fünf Prozent mehr können wir nicht zahlen.', "Ms Kovačević, we're going round in circles. However much I understand your cost situation – we can't pay five percent more. // Kovačević Hanım, yerimizde sayıyoruz. Maliyet durumunuzu ne kadar anlasam da – yüzde beş fazla ödeyemeyiz. // Gospođo Kovačević, vrtimo se u krug. Koliko god razumio vašu situaciju s troškovima – pet posto više ne možemo platiti."],
      ['Frau Kovačević', 'Und selbst wenn wir auf drei Prozent heruntergehen würden, hätten wir kaum noch eine Marge. Lassen Sie uns den Preis kurz beiseitelegen. Was ist Ihnen außer dem Preis wirklich wichtig?', "And even if we went down to three percent, we'd hardly have a margin left. Let's put the price aside for a moment. What really matters to you apart from the price? // Yüzde üçe insek bile neredeyse hiç kâr payımız kalmazdı. Fiyatı bir an kenara koyalım. Fiyat dışında sizin için gerçekten önemli olan ne? // A čak i da spustimo na tri posto, jedva da bi nam ostala marža. Ostavimo cijenu na trenutak po strani. Šta vam je osim cijene zaista važno?"],
      ['Herr Brandl', 'Ehrlich gesagt: Liefersicherheit. Letztes Jahr hatten wir zwei Produktionsstopps wegen fehlender Teile. Das hat uns mehr gekostet als jede Preiserhöhung.', "Honestly: reliability of supply. Last year we had two production stoppages because of missing parts. That cost us more than any price increase. // Açıkçası: tedarik güvenliği. Geçen yıl eksik parçalar yüzünden iki kez üretim durdu. Bu bize her zamdan daha pahalıya mal oldu. // Iskreno: sigurnost isporuke. Prošle godine smo imali dva zastoja u proizvodnji zbog nedostajućih dijelova. To nas je koštalo više od bilo kakvog poskupljenja."],
      ['Frau Kovačević', 'Das ist ein Ansatz. Was halten Sie von einer Paketlösung: Wir garantieren einen Sicherheitsbestand in unserem Lager, mit festen Lieferzeiten. Im Gegenzug akzeptieren Sie vier Prozent und eine Laufzeit von drei Jahren.', "That's a starting point. What do you think of a package deal: we guarantee a safety stock in our warehouse, with fixed delivery times. In return you accept four percent and a term of three years. // Bu bir başlangıç noktası. Paket bir çözüme ne dersiniz: Depomuzda sabit teslim süreleriyle bir güvenlik stoku garanti ediyoruz. Karşılığında siz yüzde dört ve üç yıllık süreyi kabul ediyorsunuz. // To je polazna tačka. Šta mislite o paketnom rješenju: garantujemo sigurnosne zalihe u našem skladištu, s fiksnim rokovima isporuke. Zauzvrat vi prihvatate četiri posto i trajanje od tri godine."],
      ['Herr Brandl', 'Drei Jahre sind lang. Wie man es auch dreht, ich brauche eine Ausstiegsklausel, falls die Qualität nicht stimmt.', "Three years is long. Whichever way you look at it, I need an exit clause in case the quality isn't right. // Üç yıl uzun. Nasıl bakarsanız bakın, kalite tutmazsa bir çıkış maddesine ihtiyacım var. // Tri godine su dugo. Kako god okreneš, treba mi klauzula o izlasku ako kvalitet ne bude odgovarao."],
      ['Frau Kovačević', 'Damit kann ich leben. Dann formulieren wir die Klausel gemeinsam, und ich lege das Paket meiner Geschäftsführung vor.', "I can live with that. Then we'll word the clause together, and I'll present the package to my management. // Bununla yaşayabilirim. O hâlde maddeyi birlikte yazalım, ben de paketi yönetimime sunayım. // S tim mogu živjeti. Onda ćemo zajedno formulisati klauzulu, a ja ću paket predočiti svojoj upravi."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist Herrn Brandl neben dem Preis besonders wichtig?', ['Liefersicherheit', 'eine kürzere Laufzeit', 'ein neues Logo'], 0),
      C('dialogue_comprehension', 'Woraus besteht die Paketlösung?', ['Sicherheitsbestand mit festen Lieferzeiten gegen vier Prozent und drei Jahre Laufzeit', 'fünf Prozent ohne Gegenleistung', 'kostenlose Lieferung für ein Jahr'], 0),
      C('speaker_intention', 'Warum fragt Frau Kovačević: „Was ist Ihnen außer dem Preis wirklich wichtig?“', ['um hinter der Position die Interessen zu erkennen und neue Verhandlungsmasse zu finden', 'um das Gespräch zu beenden', 'um Herrn Brandl unter Druck zu setzen'], 0),
      I('sentence_transformation', 'Mit „so … auch“: Ich verstehe Ihre Lage sehr gut. Fünf Prozent können wir nicht zahlen.', ['So gut ich Ihre Lage auch verstehe, fünf Prozent können wir nicht zahlen.', 'So sehr ich Ihre Lage auch verstehe, fünf Prozent können wir nicht zahlen.']),
    ],
  },
  5: {
    i: "Generalising concessions: Wie man es auch dreht, … Was auch immer passiert, … // Genelleyici taviz: Wie man es auch dreht, … Was auch immer passiert, … // Generalizirajuća dopusnost: Wie man es auch dreht, … Was auch immer passiert, …",
    g: ['de-g-concessive-advanced', "W-word + auch (immer) and so + adjective + auch: the main clause usually keeps normal word order. noch so + adjective = no matter how. // Soru sözcüğü + auch (immer); so + sıfat + auch. Ana cümle normal sırada. // Upitna riječ + auch (immer); so + pridjev + auch. Glavna rečenica u normalnom redu.",
      [['Was auch immer die Gegenseite anbietet, wir prüfen es sorgfältig.', "Whatever the other side offers, we will examine it carefully. // Karşı taraf ne önerirse önersin dikkatle inceleyeceğiz. // Šta god druga strana ponudi, pažljivo ćemo to razmotriti."]]],
    v: [w('noch so', 'phrase', "no matter how // ne kadar … olursa olsun // koliko god"), w('ungeachtet', 'preposition', "notwithstanding, regardless of // -e rağmen, -e bakmaksızın // bez obzira na", { reg: 'formal' }), w('gleichwohl', 'adverb', "nevertheless (formal) // yine de // ipak|uprkos tome", { reg: 'formal' })],
    s: [s('Ungeachtet der Proteste hielt die Geschäftsführung an ihrem Plan fest.', "Notwithstanding the protests, management stuck to its plan. // Protestolara rağmen yönetim planına bağlı kaldı. // Bez obzira na proteste, uprava se držala svog plana.", 'Ungeachtet')],
    x: [
      I('sentence_transformation', 'Mit „wie … auch“: Man kann es drehen, wie man will – das Budget reicht nicht.', ['Wie man es auch dreht, das Budget reicht nicht.', 'Wie man es auch dreht, reicht das Budget nicht.']),
      I('sentence_transformation', 'Mit „noch so“: Er kann drängen, so viel er will – wir unterschreiben nicht.', ['Und wenn er noch so drängt, wir unterschreiben nicht.', 'Mag er noch so drängen, wir unterschreiben nicht.', 'Er mag noch so drängen, wir unterschreiben nicht.']),
      C('case_selection', '___ der schwierigen Lage bleiben wir zuversichtlich.', ['Ungeachtet', 'Gleichwohl', 'Obgleich'], 0),
      Z('multiple_blanks', 'Die Zahlen sind schlecht. ___ sehen wir Chancen. ___ auch immer kommt, wir sind vorbereitet.', [['Gleichwohl', ['Gleichwohl', 'Obgleich', 'Ungeachtet']], ['Was', ['Was', 'Wie', 'Wer']]]),
    ],
  },
  6: {
    i: "Listening: a live radio report from (fictional) collective-bargaining talks. // Dinleme: (kurgusal) toplu sözleşme görüşmelerinden canlı radyo yayını. // Slušanje: radijski izvještaj uživo s (izmišljenih) kolektivnih pregovora.",
    v: [n('Verhandlungsrunde', 'f', 'die Verhandlungsrunden', "round of negotiations // müzakere turu // pregovaračka runda"), n('Warnstreik', 'm', 'die Warnstreiks', "warning strike // uyarı grevi // upozoravajući štrajk"), n('Tarifvertrag', 'm', 'die Tarifverträge', "collective agreement // toplu sözleşme // kolektivni ugovor")],
    r: 'tarifverhandlung tarifpartner schlichtung',
    d: dl("Tarifverhandlungen live // Toplu sözleşme görüşmeleri canlı // Kolektivni pregovori uživo", "A radio reporter at the venue of (fictional) negotiations in the public transport sector, late at night. // Bir radyo muhabiri gece geç saatte (kurgusal) toplu taşıma sektörü görüşmelerinin yapıldığı yerde. // Radijski reporter kasno noću na mjestu (izmišljenih) pregovora u sektoru javnog prevoza.", [
      ['Moderator', 'Wir schalten nach Potsdam. Tanja Römer, wie ist die Lage?', "We're going over to Potsdam. Tanja Römer, what's the situation? // Potsdam'a bağlanıyoruz. Tanja Römer, durum nasıl? // Uključujemo se u Potsdam. Tanja Römer, kakva je situacija?"],
      ['Reporterin', 'Es ist kurz vor Mitternacht, und noch immer wird verhandelt. Seit dem Nachmittag sitzen beide Seiten in der vierten Verhandlungsrunde zusammen. Was man hört: Beim Lohn soll man sich angenähert haben, offen ist vor allem die Laufzeit.', "It's just before midnight, and negotiations are still going on. Both sides have been sitting together since the afternoon in the fourth round. What we hear: they are said to have moved closer on pay; the main open issue is the term. // Gece yarısına az kaldı ve hâlâ müzakere ediliyor. Taraflar öğleden beri dördüncü turda bir arada. Duyduğumuz kadarıyla ücrette birbirlerine yaklaşmışlar, açık olan esas olarak süre. // Skoro je ponoć, a još se pregovara. Od popodneva obje strane sjede zajedno u četvrtoj rundi. Ono što se čuje: oko plata su se navodno približili, otvoreno je prije svega trajanje."],
      ['Moderator', 'Drohen morgen früh neue Warnstreiks?', "Are there new warning strikes threatening tomorrow morning? // Yarın sabah yeni uyarı grevleri olabilir mi? // Prijete li sutra ujutro novi upozoravajući štrajkovi?"],
      ['Reporterin', 'Die Gewerkschaft hat erklärt, sie werde – egal wie die Nacht ausgeht – morgen keine Busse und Bahnen bestreiken, um den Pendlern Planungssicherheit zu geben. Sollte es allerdings bis Freitag keinen Tarifvertrag geben, schließt sie weitere Aktionen nicht aus.', "The union has said that – whatever the outcome of the night – it will not strike buses and trains tomorrow, to give commuters certainty. Should there be no collective agreement by Friday, however, it does not rule out further action. // Sendika, gece nasıl biterse bitsin, yolculara planlama güvencesi vermek için yarın otobüs ve trenlerde grev yapmayacağını açıkladı. Ancak cumaya kadar toplu sözleşme olmazsa başka eylemleri dışlamıyor. // Sindikat je izjavio da – kako god noć završila – sutra neće štrajkovati u autobusima i vozovima, kako bi putnicima dao sigurnost u planiranju. Ukoliko do petka ne bude kolektivnog ugovora, ne isključuje daljnje akcije."],
      ['Moderator', 'Und die Arbeitgeberseite?', "And the employers' side? // Ya işveren tarafı? // A strana poslodavaca?"],
      ['Reporterin', 'Gibt sich vorsichtig optimistisch. Ein Sprecher sagte mir vorhin, wenngleich der Weg noch weit sei, sehe man erstmals eine realistische Chance auf eine Einigung. Wir bleiben dran.', "It's cautiously optimistic. A spokesperson told me earlier that although there was still a long way to go, they saw a realistic chance of agreement for the first time. We'll stay on it. // Temkinli bir iyimserlik içinde. Bir sözcü az önce bana, yol hâlâ uzun olsa da ilk kez gerçekçi bir anlaşma şansı gördüklerini söyledi. Takipteyiz. // Oprezno su optimistični. Jedan glasnogovornik mi je maloprije rekao da, iako je put još dug, prvi put vide realnu šansu za dogovor. Ostajemo na vezi."],
    ]),
    x: [
      C('extended_listening', 'Worüber herrscht laut Reporterin noch keine Einigung?', ['über die Laufzeit', 'über den Ort der Verhandlungen', 'über die Zahl der Busse'], 0),
      C('extended_listening', 'Was hat die Gewerkschaft für den nächsten Morgen angekündigt?', ['keine Streiks, um den Pendlern Planungssicherheit zu geben', 'einen ganztägigen Streik', 'eine Demonstration in Potsdam'], 0),
      C('speaker_intention', 'Warum sagt die Reporterin „Beim Lohn soll man sich angenähert haben“?', ['Sie gibt eine unbestätigte Information weiter.', 'Sie fordert eine Annäherung.', 'Sie weiß es ganz sicher.'], 0),
      Z('listen_complete', 'Es ist kurz vor Mitternacht, und noch immer ___ ___.', ['wird', 'verhandelt'], null, { audio: 'Es ist kurz vor Mitternacht, und noch immer wird verhandelt.' }),
    ],
  },
  7: {
    i: "Exerting pressure and persuading: verbs and phrases. // Baskı uygulamak ve ikna etmek: fiiller ve ifadeler. // Vršenje pritiska i uvjeravanje: glagoli i izrazi.",
    v: [
      w('Druck ausüben', 'phrase', "to exert pressure // baskı uygulamak // vršiti pritisak"),
      vb('pokern', 'pokert|pokerte|hat gepokert', "to play poker, gamble (in talks) // blöf yapmak, kumar oynamak // igrati poker|blefirati", { reg: 'colloquial' }),
      vb('hinhalten', 'hält hin|hielt hin|hat hingehalten', "to stall, put off // oyalamak // zavlačiti|odugovlačiti"),
      vb('nachbessern', 'bessert nach|besserte nach|hat nachgebessert', "to improve (an offer) // (teklifi) iyileştirmek // poboljšati (ponudu)"),
      w('ins Feld führen', 'phrase', "to put forward (arguments) // öne sürmek // iznijeti (argumente)"),
      w('auf Zeit spielen', 'phrase', "to play for time // zaman kazanmaya çalışmak // igrati na vrijeme"),
      n('Überzeugungskraft', 'f', '(kein Plural)', "persuasiveness // ikna gücü // uvjerljivost|moć uvjeravanja"),
      w('die Daumenschrauben anziehen', 'phrase', "to put the screws on // vidaları sıkmak, baskıyı artırmak // pritegnuti nekoga", { reg: 'colloquial' }),
    ],
    s: [
      s('Die Arbeitgeber haben ihr Angebot zweimal nachgebessert.', "The employers improved their offer twice. // İşverenler tekliflerini iki kez iyileştirdi. // Poslodavci su dva puta poboljšali ponudu.", 'nachgebessert'),
      s('Wer nur auf Zeit spielt, verspielt Vertrauen.', "Anyone who only plays for time squanders trust. // Sadece zaman kazanmaya çalışan güveni yitirir. // Ko samo igra na vrijeme, prokocka povjerenje.", 'Zeit'),
    ],
    x: [
      K('word_categorization', [['Druck', ['ein Ultimatum stellen', 'die Daumenschrauben anziehen', 'mit Streik drohen']], ['Überzeugung', ['Argumente ins Feld führen', 'Interessen erfragen', 'Vorteile für beide aufzeigen']], ['Verzögerung', ['auf Zeit spielen', 'jemanden hinhalten']]]),
      M('word_matching', [['nachbessern', 'ein Angebot verbessern'], ['hinhalten', 'jemanden warten lassen'], ['pokern', 'riskant verhandeln und bluffen'], ['ins Feld führen', 'als Argument nennen']]),
      C('vocabulary_in_context', 'Seit Wochen bekommen wir nur vage Antworten – ich habe das Gefühl, man will uns ___.', ['hinhalten', 'nachbessern', 'ausüben'], 0),
    ],
  },
  8: {
    i: "Speaking: a three-party negotiation game. // Konuşma: üç taraflı bir müzakere oyunu. // Govor: igra pregovora s tri strane.",
    g: ['de-g-concessive-advanced', "Use concessive structures to acknowledge before you counter: Auch wenn ich Ihre Sorge teile, … / So nachvollziehbar das ist, … // Karşı çıkmadan önce kabul etmek için taviz yapıları kullanın. // Koristite dopusne strukture da priznate prije nego što se suprotstavite.",
      [['Auch wenn ich Ihre Sorge teile, halte ich eine Verschiebung für falsch.', "Even though I share your concern, I think postponing is wrong. // Endişenizi paylaşsam da ertelemeyi yanlış buluyorum. // Iako dijelim vašu zabrinutost, smatram da je odgađanje pogrešno."]]],
    v: [n('Planspiel', 'n', 'die Planspiele', "simulation game, role-play exercise // canlandırma oyunu // simulacijska igra")],
    r: 'paketloesung gegenleistung druckmittel verhandlungsspielraum',
    x: [
      R('interactive_conversation', "Simulation (fictional): a town, a sports club and a residents' association negotiate the use of a park. The club wants a floodlit pitch, residents want quiet after 8 p.m., the town has a small budget. You represent the club. Acknowledge concerns with concessive clauses and propose a package. // Canlandırma (kurgusal): Bir belediye, bir spor kulübü ve bir mahalle derneği bir parkın kullanımını müzakere ediyor. Kulübü temsil ediyorsunuz. Taviz cümleleriyle kaygıları kabul edin ve bir paket önerin. // Simulacija (izmišljeno): općina, sportski klub i udruženje stanara pregovaraju o korištenju parka. Vi predstavljate klub. Priznajte zabrinutosti dopusnim rečenicama i predložite paket.", [
        ['Anwohnerin', 'Flutlicht bis 22 Uhr? Das kommt für uns nicht infrage. Wir wollen abends unsere Ruhe.', "Floodlights until 10 p.m.? That's out of the question for us. We want peace and quiet in the evening. // Saat 22'ye kadar projektör mü? Bu bizim için söz konusu değil. Akşamları huzur istiyoruz. // Reflektori do 22 sata? To za nas ne dolazi u obzir. Navečer želimo mir."],
        LT(['So gut ich Ihr Ruhebedürfnis verstehe, unsere Jugendteams können erst nach der Schule trainieren. Wie wäre es mit Flutlicht bis 20:30 Uhr an drei Tagen?', 'Das ist uns egal, wir trainieren, wann wir wollen.', 'Dann eben kein Training.'], 0),
        ['Stadt', 'Die Stadt kann das Flutlicht nur bezahlen, wenn der Verein sich an den Kosten beteiligt.', "The town can only pay for the floodlights if the club contributes to the costs. // Belediye projektörleri ancak kulüp masraflara katılırsa ödeyebilir. // Općina može platiti reflektore samo ako klub učestvuje u troškovima."],
        LT(['Selbst wenn unser Budget knapp ist, könnten wir ein Viertel übernehmen – im Gegenzug bräuchten wir einen Nutzungsvertrag über fünf Jahre.', 'Wir zahlen gar nichts.', 'Die Stadt soll alles zahlen, basta.'], 0),
        ['Anwohnerin', 'Und wer kontrolliert, dass um halb neun wirklich Schluss ist?', "And who checks that it really ends at half past eight? // Peki saat sekiz buçukta gerçekten bitip bitmediğini kim denetleyecek? // A ko će kontrolisati da je u pola devet zaista kraj?"],
        LT(['Wir schlagen eine automatische Zeitschaltung vor und eine Ansprechperson im Verein, die Sie jederzeit anrufen können.', 'Niemand, Sie müssen uns einfach vertrauen.', 'Das ist nicht unser Problem.'], 0),
      ]),
      P('presentation', { q: 'Fassen Sie das Ergebnis des Planspiels in etwa einer Minute für die Lokalpresse zusammen: Ausgangslage, Interessen der drei Parteien, Kompromiss.', model: 'Ausgangspunkt war der Wunsch des Sportvereins, im Stadtpark einen Platz mit Flutlicht zu nutzen. Die Anwohner befürchteten Lärm am Abend, die Stadt hat nur ein kleines Budget. Wenngleich die Positionen anfangs weit auseinanderlagen, haben wir uns auf ein Paket geeinigt: Flutlicht an drei Tagen bis 20:30 Uhr mit automatischer Zeitschaltung, eine feste Ansprechperson im Verein, und der Verein trägt ein Viertel der Kosten. Im Gegenzug erhält er einen Nutzungsvertrag über fünf Jahre. Alle Seiten mussten Zugeständnisse machen – aber alle haben auch etwas gewonnen.' }),
    ],
  },
  9: {
    i: "Writing: minutes of a negotiation – neutral, precise, with results. // Yazma: bir müzakere tutanağı – tarafsız, kesin, sonuçlarıyla. // Pisanje: zapisnik s pregovora – neutralan, precizan, s rezultatima.",
    g: ['de-g-concessive-advanced', "Minutes report positions neutrally (Konjunktiv I) and mark conflicts and compromises with concessive connectors: wenngleich, ungeachtet, gleichwohl. // Tutanaklar görüşleri tarafsız aktarır ve uzlaşmaları taviz bağlaçlarıyla belirtir. // Zapisnici neutralno prenose stavove i označavaju kompromise dopusnim veznicima.",
      [['Ungeachtet der unterschiedlichen Ausgangspositionen wurde eine Einigung erzielt.', "Notwithstanding the different starting positions, an agreement was reached. // Farklı başlangıç pozisyonlarına rağmen bir anlaşmaya varıldı. // Bez obzira na različite polazne pozicije, postignut je dogovor."]]],
    v: [n('Verhandlungsprotokoll', 'n', 'die Verhandlungsprotokolle', "minutes of negotiations // müzakere tutanağı // zapisnik s pregovora"), w('Einvernehmen erzielen', 'phrase', "to reach agreement // mutabakata varmak // postići suglasnost", { reg: 'formal' })],
    r: 'ungeachtet gleichwohl wenngleich paketloesung gegenleistung',
    x: [
      W('description', "Write the minutes (150–190 words) of the park negotiation from lesson 8 (fictional): date/participants, positions of the three parties (Konjunktiv I), course of the talks, result, open points, next steps. Use at least three concessive connectors and stay neutral. // 8. dersteki park müzakeresinin tutanağını yazın (150–190 sözcük): tarih/katılımcılar, tarafların görüşleri (Konjunktiv I), süreç, sonuç, açık noktalar, sonraki adımlar. En az üç taviz bağlacı kullanın ve tarafsız kalın. // Napišite zapisnik (150–190 riječi) s pregovora o parku iz lekcije 8: datum/učesnici, stavovi triju strana (Konjunktiv I), tok, rezultat, otvorena pitanja, sljedeći koraci. Koristite barem tri dopusna veznika i ostanite neutralni.", 150, 190, ['structure', 'formality', 'grammar', 'task'],
        'Verhandlungsprotokoll – Nutzung des Stadtparks (fiktiv)\nDatum: 14. Mai, 18:00–20:15 Uhr\nTeilnehmende: Stadtverwaltung (Frau Neumann), Sportverein (Herr Ilić), Anwohnerinitiative (Frau Beck)\n\n1. Positionen\nDer Sportverein erklärte, seine Jugendteams könnten erst nach der Schule trainieren und benötigten daher Flutlicht. Die Anwohnerinitiative betonte, abends sei Ruhe unverzichtbar. Die Stadt wies darauf hin, ihr Budget reiche für die Anlage allein nicht aus.\n\n2. Verlauf\nWenngleich die Positionen zunächst weit auseinanderlagen, zeigten alle Seiten Kompromissbereitschaft. Der Verein schlug eine zeitliche Begrenzung und eine Kostenbeteiligung vor.\n\n3. Ergebnis\nUngeachtet verbleibender Bedenken wurde Einvernehmen über folgende Punkte erzielt: Flutlicht an drei Wochentagen bis 20:30 Uhr mit automatischer Zeitschaltung; Kostenbeteiligung des Vereins von 25 %; Nutzungsvertrag über fünf Jahre.\n\n4. Offene Punkte / Nächste Schritte\nOffen ist die Nutzung am Wochenende. Gleichwohl vereinbarten die Parteien, den Vertragsentwurf bis 1. Juni abzustimmen.',
        ["positions in Konjunktiv I // görüşler Konjunktiv I ile // stavovi u Konjunktivu I", "3+ concessive connectors // 3+ taviz bağlacı // 3+ dopusna veznika", "results and open points separated // sonuçlar ve açık noktalar ayrı // rezultati i otvorena pitanja odvojeni", "neutral tone // tarafsız ton // neutralan ton"]),
    ],
  },
  10: {
    i: "Review: complex negotiations and concessive structures. // Tekrar: karmaşık müzakereler ve taviz yapıları. // Ponavljanje: složeni pregovori i dopusne strukture.",
    g: ['de-g-concessive-obwohl', "B2: obwohl, trotzdem, trotz. C1: wenngleich, obgleich, selbst wenn, wie … auch, was auch immer, so … auch, noch so, ungeachtet, gleichwohl. // B2 ve C1 taviz araçları. // Dopusna sredstva B2 i C1.",
      [['Obwohl der Vertrag fair ist, zögern wir. – Wie fair der Vertrag auch ist, wir zögern.', "Although the contract is fair, we hesitate. – However fair the contract is, we hesitate. // Sözleşme adil olsa da tereddüt ediyoruz. – Sözleşme ne kadar adil olursa olsun tereddüt ediyoruz. // Iako je ugovor pravedan, oklijevamo. – Koliko god ugovor bio pravedan, oklijevamo."]]],
    r: 'batna verhandlungsmasse patt druckmittel gegenleistung paketloesung sackgasse ultimatum tarifverhandlung schlichtung warnstreik tarifvertrag hinhalten nachbessern wenngleich ungeachtet gleichwohl',
    x: [
      Z('multiple_blanks', '___ die Gespräche schwierig waren, wurde ein Kompromiss erzielt. ___ man es auch dreht, beide Seiten mussten nachgeben. ___ wir mehr Zeit gehabt hätten, wäre das Ergebnis kaum anders ausgefallen.', [['Wenngleich', ['Wenngleich', 'Wie', 'Selbst wenn']], ['Wie', ['Wie', 'Was', 'Wenngleich']], ['Selbst wenn', ['Selbst wenn', 'Wenngleich', 'Ungeachtet']]]),
      I('grammar_correction', 'Korrigieren Sie: Ungeachtet den hohen Kosten wurde das Projekt fortgesetzt.', ['Ungeachtet der hohen Kosten wurde das Projekt fortgesetzt.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Gleichwohl halten wir an dem Ziel fest.', 'Gleichwohl wir halten an dem Ziel fest.', 'Gleichwohl an dem Ziel wir festhalten.'], 0),
      C('reverse_translation', "stalemate // kilitlenme // pat-pozicija", ['das Patt', 'der Pakt', 'das Paket'], 0),
      I('translate_sentence', "Whatever happens, we will stick to the agreement. // Ne olursa olsun anlaşmaya bağlı kalacağız. // Šta god se desi, držat ćemo se dogovora.", ['Was auch immer passiert, wir halten uns an die Vereinbarung.', 'Was auch immer geschieht, wir halten uns an die Vereinbarung.', 'Was auch passiert, wir halten uns an die Vereinbarung.', 'Was auch immer passiert, wir halten uns an die Abmachung.']),
    ],
  },
};
