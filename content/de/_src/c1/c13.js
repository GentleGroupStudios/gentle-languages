const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Newsroom, report, news value: the vocabulary of news journalism. // Haber merkezi, haber, haber değeri: haber gazeteciliğinin sözcükleri. // Redakcija, vijest, vrijednost vijesti: vokabular novinarstva.",
    v: [
      n('Nachrichtenwert', 'm', 'die Nachrichtenwerte', "news value // haber değeri // vrijednost vijesti"),
      n('Nachrichtenagentur', 'f', 'die Nachrichtenagenturen', "news agency // haber ajansı // novinska agencija"),
      n('Korrespondentin', 'f', 'die Korrespondentinnen', "correspondent (female) // muhabir (kadın) // dopisnica"),
      n('Ressort', 'n', 'die Ressorts', "section, desk (politics, sports…) // servis, bölüm // rubrika|resor"),
      n('Aufmacher', 'm', 'die Aufmacher', "lead story // manşet haberi // glavna vijest"),
      w('verifizieren', 'verb', "to verify // doğrulamak // verifikovati|provjeriti"),
      n('Relevanz', 'f', '(kein Plural)', "relevance // ilgililik, önem // relevantnost"),
      n('Aktualität', 'f', '(kein Plural)', "topicality, currency // güncellik // aktuelnost"),
    ],
    r: 'redaktion meldung quelle schlagzeile',
    s: [
      s('Der Aufmacher wurde kurz vor Redaktionsschluss noch ausgetauscht.', "The lead story was replaced shortly before the editorial deadline. // Manşet haberi baskıya girmeden hemen önce değiştirildi. // Glavna vijest je zamijenjena neposredno pred zaključenje izdanja.", 'Aufmacher'),
      s('Bevor wir die Meldung bringen, muss sie aus einer zweiten Quelle verifiziert werden.', "Before we run the report, it must be verified by a second source. // Haberi yayımlamadan önce ikinci bir kaynaktan doğrulanmalı. // Prije nego što objavimo vijest, mora biti provjerena iz drugog izvora.", 'verifiziert'),
    ],
    x: [
      M('definition_matching', [['der Nachrichtenwert', 'wie wichtig ein Ereignis für eine Meldung ist'], ['die Nachrichtenagentur', 'Unternehmen, das Meldungen an Medien liefert'], ['das Ressort', 'Abteilung einer Redaktion, z. B. Politik oder Sport'], ['der Aufmacher', 'wichtigste Geschichte einer Ausgabe']]),
      K('word_categorization', [['Kriterien für Nachrichtenwert', ['Aktualität', 'Relevanz', 'Nähe', 'Prominenz']], ['Arbeitsschritte', ['recherchieren', 'verifizieren', 'redigieren']]]),
      C('vocabulary_in_context', 'Unsere ___ in Brüssel berichtet live vom Gipfel.', ['Korrespondentin', 'Nachrichtenagentur', 'Aufmacherin'], 0),
    ],
  },
  2: {
    i: "Reading: the inverted pyramid – why the most important information comes first. // Okuma: ters piramit – en önemli bilgi neden başta gelir. // Čitanje: obrnuta piramida – zašto najvažnija informacija dolazi prva.",
    v: [n('umgekehrte Pyramide', 'f', '(kein Plural)', "inverted pyramid // ters piramit // obrnuta piramida", { id: 'umgekehrte-pyramide' }), n('W-Frage', 'f', 'die W-Fragen', "W-question (who, what, when…) // 5N1K sorusu // W-pitanje (ko, šta, kada…)"), n('Vorspann', 'm', 'die Vorspanne', "lead paragraph, standfirst // haber girişi, spot // uvodni pasus|lid")],
    r: 'nachrichtenwert meldung',
    rd: rd('Das Wichtigste zuerst', 'article', `
Wer eine Nachricht schreibt, muss damit rechnen, dass niemand sie zu Ende liest. Leserinnen und Leser überfliegen Texte, Redaktionen kürzen sie, Apps zeigen nur die ersten Zeilen an. Deshalb folgt die klassische Nachricht dem Prinzip der „umgekehrten Pyramide“: Das Wichtigste steht am Anfang, Details und Hintergründe folgen nach und nach.

Der erste Satz, oft auch der sogenannte Vorspann, beantwortet die zentralen W-Fragen: Wer hat was wann und wo getan? Wie und warum es geschah, wird – sofern bekannt – unmittelbar danach ergänzt. Woher die Information stammt, gehört ebenfalls an eine frühe Stelle; die Quelle ist für die Glaubwürdigkeit entscheidend. Ein Beispiel (fiktiv): „Der Stadtrat von Neustadt hat am Dienstag den Bau einer neuen Straßenbahnlinie beschlossen. Die rund acht Kilometer lange Strecke soll ab 2030 die Innenstadt mit dem Klinikum verbinden, teilte die Stadtverwaltung mit.“

Je weiter man im Text nach unten kommt, desto weniger wichtig werden die Informationen: Zitate, Reaktionen, Vorgeschichte. Der Vorteil: Man kann eine Nachricht von unten kürzen, ohne dass Wesentliches verloren geht.

Das Modell hat allerdings auch Kritiker. Es verführe zu einem schematischen, gleichförmigen Stil, heißt es, und mache Zusammenhänge unsichtbar, weil Hintergründe ans Ende rutschen. Längere Formen wie Reportage oder Analyse folgen deshalb anderen Regeln. Für die schnelle, sachliche Information jedoch ist die umgekehrte Pyramide bis heute der Standard.`,
      [['überfliegen', "to skim // göz gezdirmek // preletjeti (pogledom)"], ['kürzen', "to shorten, cut // kısaltmak // skratiti"], ['die Glaubwürdigkeit', "credibility // güvenilirlik // vjerodostojnost"], ['verführen zu', "to tempt into // -e yöneltmek // navesti na"], ['schematisch', "formulaic // kalıpçı // šablonski"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['Aufbau, Vorteile und Grenzen der „umgekehrten Pyramide“ in Nachrichten', 'die Geschichte der Zeitung', 'wie man Reportagen schreibt'], 0),
        q('specific_information', 'Welchen Vorteil hat das Modell laut Text?', ['Man kann die Nachricht von unten kürzen, ohne Wesentliches zu verlieren.', 'Es macht Texte besonders spannend.', 'Es spart Recherchezeit.'], 0),
        q('mc_comprehension', 'Was gehört laut Text früh in die Nachricht?', ['die Quelle der Information', 'ein persönlicher Kommentar', 'die ausführliche Vorgeschichte'], 0),
        TF('Laut Text folgen auch Reportagen meistens der umgekehrten Pyramide.', false),
        q('contextual_vocabulary', '„Hintergründe rutschen ans Ende“ bedeutet hier:', ['Hintergrundinformationen landen am Schluss des Textes.', 'Die Hintergründe werden gelöscht.', 'Hintergründe sind falsch.'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie die Sätze nach der umgekehrten Pyramide (fiktive Meldung).', 'Bei einem Brand in einer Lagerhalle in Hafenstadt ist am Montagabend ein Schaden von mehreren Millionen Euro entstanden. || Verletzt wurde nach Angaben der Feuerwehr niemand. || Die Ursache des Feuers ist noch unklar; die Polizei ermittelt. || Die Halle war erst vor zwei Jahren renoviert worden.'),
      C('short_reading', 'Welcher Vorspann folgt am besten der umgekehrten Pyramide?', ['Die Landesregierung hat am Freitag ein Verbot von Einwegverpackungen an Schulen beschlossen, wie das Umweltministerium mitteilte.', 'Schon lange wurde darüber diskutiert, und viele Eltern hatten Briefe geschrieben.', 'Was ist eigentlich mit dem Müll an unseren Schulen los?'], 0),
    ],
  },
  3: {
    i: "From clause to attribute: der Minister, der gestern zurückgetreten ist → der gestern zurückgetretene Minister. // Cümleden niteleyiciye. // Od rečenice do atributa.",
    g: ['de-g-attribute-transformation', "Relative clauses become participial attributes: P I (active, simultaneous), P II (completed/passive), zu + P I (necessity). // İlgi cümleleri ortaçlı niteleyiciye dönüşür. // Odnosne rečenice postaju participski atributi.",
      [['Die am Montag vorgestellte Studie sorgt für Diskussionen.', "The study presented on Monday is causing debate. // Pazartesi sunulan çalışma tartışmalara yol açıyor. // Studija predstavljena u ponedjeljak izaziva rasprave."]]],
    v: [n('Rücktritt', 'm', 'die Rücktritte', "resignation (from office) // istifa // ostavka"), n('Stellungnahme', 'f', 'die Stellungnahmen', "statement, comment // açıklama, görüş // izjava|stav", { id: 'stellungnahme-presse' })],
    x: [
      I('sentence_transformation', 'Attribut: die Ministerin, die gestern zurückgetreten ist', ['die gestern zurückgetretene Ministerin']),
      I('sentence_transformation', 'Attribut: die Zahl der Menschen, die vom Hochwasser betroffen sind', ['die Zahl der vom Hochwasser betroffenen Menschen']),
      I('sentence_transformation', 'Relativsatz: die bis heute nicht veröffentlichte Stellungnahme', ['die Stellungnahme, die bis heute nicht veröffentlicht wurde', 'die Stellungnahme, die bis heute nicht veröffentlicht worden ist', 'die Stellungnahme, die bis heute nicht veröffentlicht ist']),
      Z('multiple_blanks', 'Die seit Wochen ___ (andauern) Streiks und die noch nicht ___ (lösen) Tariffrage belasten die Wirtschaft.', [['andauernden', ['andauernden', 'angedauerten', 'andauernde']], ['gelöste', ['gelöste', 'lösende', 'gelösten']]]),
    ],
  },
  4: {
    i: "Listening: dense radio news on the hour (fictional bulletin). // Dinleme: saat başı yoğun radyo haberleri (kurgusal bülten). // Slušanje: guste radijske vijesti (izmišljeni bilten).",
    v: [n('Nachrichtensprecherin', 'f', 'die Nachrichtensprecherinnen', "newsreader (female) // haber spikeri (kadın) // voditeljica vijesti"), w('nach Angaben', 'phrase', "according to (information from) // ... açıklamasına göre // prema navodima", { id: 'nach-angaben' })],
    r: 'ruecktritt nachrichtenagentur',
    d: dl("Die Nachrichten um acht // Saat sekiz haberleri // Vijesti u osam", "A fictional radio news bulletin. All events, places and names are invented. // Kurgusal bir radyo haber bülteni; tüm olaylar, yerler ve adlar uydurmadır. // Izmišljeni radijski bilten; svi događaji, mjesta i imena su izmišljeni.", [
      ['Sprecherin', 'Acht Uhr. Die Nachrichten. Hafenstadt: Der wegen der Kostenexplosion beim Hafenausbau unter Druck geratene Bürgermeister Peter Lindqvist ist zurückgetreten. Er übernehme die politische Verantwortung, erklärte er am Morgen.', "Eight o'clock. The news. Hafenstadt: Mayor Peter Lindqvist, who had come under pressure over the cost explosion in the port expansion, has resigned. He was taking political responsibility, he said this morning. // Saat sekiz. Haberler. Hafenstadt: Liman genişletmesindeki maliyet patlaması nedeniyle baskı altına giren Belediye Başkanı Peter Lindqvist istifa etti. Sabah yaptığı açıklamada siyasi sorumluluğu üstlendiğini söyledi. // Osam sati. Vijesti. Hafenstadt: Gradonačelnik Peter Lindqvist, koji je došao pod pritisak zbog eksplozije troškova pri proširenju luke, podnio je ostavku. Kako je izjavio jutros, preuzima političku odgovornost."],
      ['Sprecherin', 'Nach Angaben des Landesamts für Statistik ist die Zahl der Auszubildenden im Land im vergangenen Jahr erstmals seit zehn Jahren wieder gestiegen – um knapp drei Prozent.', "According to the state statistics office, the number of apprentices in the state rose last year for the first time in ten years – by almost three per cent. // Eyalet İstatistik Dairesi'ne göre eyaletteki çırak sayısı geçen yıl on yıldır ilk kez arttı – yaklaşık yüzde üç. // Prema navodima zemaljskog zavoda za statistiku, broj šegrta u pokrajini prošle godine prvi put nakon deset godina ponovo je porastao – za gotovo tri posto."],
      ['Sprecherin', 'Sport: Der FC Nordufer hat das am Abend ausgetragene Pokalspiel gegen Grünwald mit zwei zu eins gewonnen.', "Sport: FC Nordufer won the cup match played in the evening against Grünwald two to one. // Spor: FC Nordufer akşam oynanan kupa maçında Grünwald'ı 2-1 yendi. // Sport: FC Nordufer je pobijedio Grünwald 2:1 u kup-utakmici odigranoj navečer."],
      ['Sprecherin', 'Das Wetter: Zunächst stark bewölkt, im Tagesverlauf von Westen her Regen. Höchstwerte zwischen acht und zwölf Grad.', "The weather: initially very cloudy, rain from the west in the course of the day. Highs between eight and twelve degrees. // Hava durumu: Önce çok bulutlu, gün içinde batıdan yağmur. En yüksek sıcaklıklar sekiz ile on iki derece arası. // Vrijeme: u početku pretežno oblačno, tokom dana sa zapada kiša. Najviše temperature između osam i dvanaest stepeni."],
    ]),
    x: [
      C('listen_select', 'Warum ist der Bürgermeister zurückgetreten?', ['wegen der Kostenexplosion beim Hafenausbau', 'aus gesundheitlichen Gründen', 'wegen eines Fußballspiels'], 0, { audio: 'Der wegen der Kostenexplosion beim Hafenausbau unter Druck geratene Bürgermeister Peter Lindqvist ist zurückgetreten.' }),
      C('extended_listening', 'Die Zahl der Auszubildenden ist ___ gestiegen.', ['um knapp drei Prozent', 'um dreißig Prozent', 'gar nicht'], 0, { audio: 'Nach Angaben des Landesamts für Statistik ist die Zahl der Auszubildenden im Land im vergangenen Jahr erstmals seit zehn Jahren wieder gestiegen – um knapp drei Prozent.' }),
      I('sentence_transformation', 'Lösen Sie das Attribut auf: der wegen der Kostenexplosion unter Druck geratene Bürgermeister', ['der Bürgermeister, der wegen der Kostenexplosion unter Druck geraten ist', 'der Bürgermeister, der wegen der Kostenexplosion unter Druck geraten war']),
      C('dialogue_comprehension', 'Warum steht in der Meldung „erklärte er“ und „nach Angaben des Landesamts“?', ['Nachrichten nennen die Quelle der Information.', 'Die Sprecherin glaubt die Informationen nicht.', 'Das ist nur ein Füllwort.'], 0),
    ],
  },
  5: {
    i: "Prepositional attributes after nouns: der Streit um die Reform, die Angst vor dem Abstieg. // Adlardan sonra edatlı niteleyiciler. // Prijedložni atributi iza imenica.",
    g: ['de-g-attribute-transformation', "Nouns derived from verbs/adjectives keep their preposition: sich streiten um → der Streit um; Angst haben vor → die Angst vor; fordern → die Forderung nach. // Fiilden türeyen adlar edatı korur. // Imenice izvedene od glagola zadržavaju prijedlog.",
      [['Die Debatte über den Ausbau der Windkraft wird immer schärfer.', "The debate on expanding wind power is becoming increasingly heated. // Rüzgâr enerjisinin genişletilmesi üzerine tartışma giderek sertleşiyor. // Rasprava o širenju energije vjetra postaje sve oštrija."]]],
    v: [n('Abstieg', 'm', 'die Abstiege', "decline, relegation // düşüş, küme düşme // pad|ispadanje"), n('Forderung', 'f', 'die Forderungen', "demand // talep // zahtjev", { id: 'forderung-nach' }), n('Verzicht', 'm', '(kein Plural)', "renunciation, doing without // vazgeçme // odricanje", { id: 'verzicht-auf' })],
    x: [
      M('word_matching', [['die Forderung', 'nach'], ['die Angst', 'vor'], ['der Verzicht', 'auf'], ['die Abhängigkeit', 'von'], ['der Streit', 'um']]),
      I('sentence_transformation', 'Nominalisieren Sie: Die Beschäftigten fordern höhere Löhne. → Die Forderung …', ['Die Forderung der Beschäftigten nach höheren Löhnen']),
      Z('multiple_blanks', 'Der Verzicht ___ Plastiktüten und die Debatte ___ ein Pfandsystem prägen die Sitzung.', [['auf', ['auf', 'von', 'für']], ['über', ['über', 'auf', 'an']]]),
      C('correct_sentence_selection', 'Welche Formulierung ist korrekt?', ['die Sorge um die Arbeitsplätze', 'die Sorge über die Arbeitsplätze von', 'die Sorge für die Arbeitsplätze'], 0),
    ],
  },
  6: {
    i: "Neutral reporting: avoiding evaluative words in news. // Tarafsız haber: haberlerde değerlendirici sözcüklerden kaçınmak. // Neutralno izvještavanje: izbjegavanje vrednujućih riječi u vijestima.",
    v: [
      w('wertend', 'adjective', "evaluative, judgemental // değer yargılı // vrednujući"),
      w('wertneutral', 'adjective', "value-neutral // değer yargısız // vrijednosno neutralan"),
      vb('behaupten', 'behauptet|behauptete|hat behauptet', "to claim // iddia etmek // tvrditi", { id: 'behaupten-presse', n: "signals doubt in news // haberde şüphe bildirir // u vijestima signalizira sumnju" }),
      w('laut', 'preposition', "according to (+ Dat./Gen.) // -e göre // prema", { id: 'laut-quelle' }),
      w('mutmaßlich', 'adjective', "alleged, suspected // iddia edilen, muhtemel // navodni|osumnjičeni"),
      n('Unschuldsvermutung', 'f', '(kein Plural)', "presumption of innocence // masumiyet karinesi // pretpostavka nevinosti"),
    ],
    r: 'ausgewogen tendenzioes sachlich zuspitzen',
    s: [
      s('Bis zu einem Urteil gilt die Unschuldsvermutung; wir schreiben deshalb „der mutmaßliche Täter“.', "Until a verdict, the presumption of innocence applies; so we write 'the alleged perpetrator'. // Karara kadar masumiyet karinesi geçerlidir; bu yüzden 'iddia edilen fail' yazıyoruz. // Do presude vrijedi pretpostavka nevinosti; zato pišemo 'navodni počinilac'.", 'Unschuldsvermutung'),
    ],
    x: [
      K('word_categorization', [['wertend', ['skandalös', 'die Chaos-Regierung', 'ein peinlicher Auftritt']], ['eher neutral', ['umstritten', 'die Regierung', 'ein kritisierter Auftritt']]]),
      C('scenario_decision', 'Welche Formulierung passt in eine neutrale Nachricht?', ['Der Konzern teilte mit, man werde 300 Stellen abbauen.', 'Der gierige Konzern vernichtet eiskalt 300 Jobs.', 'Endlich greift der Konzern durch und baut 300 Stellen ab.'], 0),
      I('sentence_transformation', 'Formulieren Sie neutral: Die Ministerin behauptete frech, alles sei in Ordnung.', ['Die Ministerin erklärte, alles sei in Ordnung.', 'Die Ministerin sagte, alles sei in Ordnung.', 'Laut der Ministerin ist alles in Ordnung.']),
      C('antonym_selection', 'Was ist das Gegenteil von „wertend“?', ['wertneutral', 'wertvoll', 'bewertet'], 0),
    ],
  },
  7: {
    i: "Dialogue: an editorial meeting – deciding which stories to run. // Diyalog: yazı işleri toplantısı – hangi haberlerin yayımlanacağına karar vermek. // Dijalog: sastanak redakcije – odlučivanje koje priče objaviti.",
    v: [n('Redaktionskonferenz', 'f', 'die Redaktionskonferenzen', "editorial meeting // yazı işleri toplantısı // sastanak redakcije"), n('Chefredakteurin', 'f', 'die Chefredakteurinnen', "editor-in-chief (female) // genel yayın yönetmeni (kadın) // glavna urednica"), n('Gegenrecherche', 'f', 'die Gegenrecherchen', "cross-check // çapraz kontrol // provjera iz drugog izvora")],
    r: 'aufmacher nachrichtenwert verifizieren relevanz',
    d: dl("In der Redaktionskonferenz // Yazı işleri toplantısında // Na sastanku redakcije", "A fictional regional newspaper decides on tomorrow's lead story. // Kurgusal bir bölgesel gazete yarının manşetine karar veriyor. // Izmišljene regionalne novine odlučuju o sutrašnjoj glavnoj vijesti.", [
      ['Chefredakteurin', 'Also, was machen wir morgen auf? Lokales: der zurückgetretene Bürgermeister. Oder die neue Ausbildungsstatistik?', "So, what's our lead tomorrow? Local: the mayor who resigned. Or the new apprenticeship statistics? // Peki yarın manşete ne koyuyoruz? Yerel: istifa eden belediye başkanı. Yoksa yeni çıraklık istatistikleri mi? // Dakle, šta stavljamo sutra na naslovnicu? Lokalno: gradonačelnik koji je dao ostavku. Ili nova statistika o šegrtima?"],
      ['Tarek', 'Ganz klar der Rücktritt. Das betrifft jeden in der Stadt, und wir haben ein exklusives Zitat aus dem Rathaus.', "Clearly the resignation. It affects everyone in the city, and we have an exclusive quote from the town hall. // Kesinlikle istifa. Şehirdeki herkesi ilgilendiriyor ve belediyeden özel bir alıntımız var. // Jasno, ostavka. To se tiče svih u gradu, a imamo i ekskluzivan citat iz općine."],
      ['Chefredakteurin', 'Von wem genau? Ist das gegenrecherchiert?', "From whom exactly? Has it been cross-checked? // Tam olarak kimden? Çapraz kontrol yapıldı mı? // Od koga tačno? Je li provjereno?"],
      ['Tarek', 'Noch nicht. Die Quelle will anonym bleiben.', "Not yet. The source wants to remain anonymous. // Henüz değil. Kaynak anonim kalmak istiyor. // Još nije. Izvor želi ostati anoniman."],
      ['Chefredakteurin', 'Dann bringen wir es so nicht. Eine Quelle ohne Gegenrecherche reicht mir für einen Aufmacher nicht. Wir machen den Rücktritt auf, mit den bestätigten Fakten, und das Zitat kommt erst, wenn wir es absichern können.', "Then we won't run it like that. One source without a cross-check isn't enough for a lead story. We lead with the resignation, with the confirmed facts, and the quote comes only once we can secure it. // O zaman böyle yayımlamayız. Çapraz kontrolsüz tek kaynak manşet için yeterli değil. İstifayı doğrulanmış bilgilerle manşete koyuyoruz, alıntı ise ancak doğrulayabildiğimizde gelir. // Onda to ne objavljujemo tako. Jedan izvor bez provjere nije dovoljan za glavnu vijest. Stavljamo ostavku na naslovnicu, s potvrđenim činjenicama, a citat ide tek kad ga možemo potvrditi."],
      ['Lina', 'Und die Ausbildungszahlen? Die sind eigentlich eine gute Nachricht – das geht sonst immer unter.', "And the apprenticeship figures? They're actually good news – that always gets lost otherwise. // Peki çıraklık rakamları? Aslında iyi bir haber – yoksa hep gözden kaçıyor. // A brojke o šegrtima? To je zapravo dobra vijest – inače uvijek prođe nezapaženo."],
      ['Chefredakteurin', 'Gutes Argument. Seite drei, mit Grafik und einer Stimme aus einem Betrieb hier vor Ort.', "Good point. Page three, with a chart and a voice from a local company. // İyi argüman. Üçüncü sayfa, grafikle ve buradan bir işletmeden bir görüşle. // Dobar argument. Treća stranica, s grafikom i izjavom iz jednog lokalnog preduzeća."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum wird das exklusive Zitat zunächst nicht gebracht?', ['Es ist noch nicht durch eine zweite Quelle bestätigt.', 'Es ist zu langweilig.', 'Der Bürgermeister hat es verboten.'], 0),
      C('speaker_intention', 'Was will Lina mit „das geht sonst immer unter“ erreichen?', ['dass auch die positive Nachricht prominent erscheint', 'dass die Statistik gestrichen wird', 'dass sie frei bekommt'], 0),
      R('roleplay', "You are in an editorial meeting. Argue for which story should be the lead and respond to the editor's questions about sources. // Bir yazı işleri toplantısındasınız. Hangi haberin manşet olması gerektiğini savunun. // Na sastanku redakcije ste. Argumentujte koja priča treba biti glavna.", [
        ['Chefredakteurin', 'Was schlagen Sie für morgen vor?', "What do you suggest for tomorrow? // Yarın için ne öneriyorsunuz? // Šta predlažete za sutra?"],
        LT(['Ich würde den Rücktritt aufmachen, weil er die meisten Leser direkt betrifft.', 'Egal, irgendwas.', 'Ich will heute früher gehen.'], 0),
        ['Chefredakteurin', 'Und woher haben Sie die Informationen?', "And where do you have the information from? // Bilgileri nereden aldınız? // A odakle vam informacije?"],
        LT(['Die Fakten stammen aus der offiziellen Erklärung; zusätzlich prüfe ich ein Zitat bei einer zweiten Quelle.', 'Das hat mir jemand erzählt, das reicht.', 'Aus dem Internet.'], 0),
      ]),
    ],
  },
  8: {
    i: "Culture: the Tagesschau and the broadcasting licence fee. // Kültür: Tagesschau ve yayın katkı payı. // Kultura: Tagesschau i radiodifuzna pristojba.",
    c: "Public broadcasters in Germany (ARD, ZDF, Deutschlandradio) are financed mainly by a household levy and are meant to be independent of the state ('staatsfern'). Austria (ORF) and Switzerland (SRG SSR) have comparable systems. // Almanya'daki kamu yayıncıları esas olarak hane başına katkı payıyla finanse edilir. // Javni servisi u Njemačkoj finansiraju se uglavnom pristojbom po domaćinstvu.",
    v: [n('Rundfunk', 'm', '(kein Plural)', "broadcasting // radyo-televizyon yayıncılığı // radiodifuzija"), w('staatsfern', 'adjective', "independent of the state // devletten bağımsız // nezavisan od države"), n('Grundversorgung', 'f', '(kein Plural)', "basic provision (of information) // temel hizmet // osnovna opskrba (informacijama)")],
    r: 'oeffentlich-rechtlich rundfunkbeitrag',
    rd: rd('Tagesschau und Rundfunkbeitrag', 'culture', `
Für viele Menschen in Deutschland gehört sie zum Abendritual: die „Tagesschau“ um 20 Uhr. Die Nachrichtensendung der ARD wurde erstmals Ende 1952 ausgestrahlt und ist damit eine der ältesten Sendungen im deutschen Fernsehen. Ihr Stil gilt als nüchtern: Sprecherinnen und Sprecher lesen die Meldungen vor, Meinungen werden in eigenen Formaten wie dem Kommentar klar gekennzeichnet.

Die Tagesschau ist Teil des öffentlich-rechtlichen Rundfunks. Dazu gehören in Deutschland vor allem die ARD mit ihren Landesrundfunkanstalten, das ZDF und das Deutschlandradio. Sie sollen eine „Grundversorgung“ mit Information, Bildung, Kultur und Unterhaltung leisten und dabei staatsfern und unabhängig von wirtschaftlichen Interessen arbeiten. Finanziert werden sie überwiegend durch den Rundfunkbeitrag. Seit 2013 wird er pro Wohnung erhoben – unabhängig davon, ob und wie viele Fernseh- oder Radiogeräte man besitzt.

Das System ist umstritten. Befürworter betonen, dass unabhängiger, werbefreier Journalismus eine Voraussetzung für die Demokratie sei, gerade in Zeiten von Desinformation. Kritiker bemängeln die Höhe des Beitrags, die Größe der Anstalten und manche Gehälter; einige werfen den Sendern zudem vor, politisch einseitig zu berichten. Diese Debatte wird in Politik, Medien und vor Gericht immer wieder geführt.`,
      [['ausstrahlen', "to broadcast // yayınlamak // emitovati"], ['kennzeichnen', "to label, mark // işaretlemek // označiti"], ['die Landesrundfunkanstalt', "regional public broadcaster // eyalet yayın kuruluşu // regionalni javni emiter"], ['erheben', "to levy, charge // tahsil etmek // naplaćivati"], ['bemängeln', "to criticise, find fault with // eleştirmek // kritikovati|zamjerati"]],
      [
        q('main_idea', 'Was ist das Thema des Textes?', ['die Tagesschau und die Finanzierung und Debatte um den öffentlich-rechtlichen Rundfunk', 'wie man Nachrichtensprecherin wird', 'private Fernsehsender'], 0),
        q('specific_information', 'Wie wird der Rundfunkbeitrag seit 2013 erhoben?', ['pro Wohnung, unabhängig von der Zahl der Geräte', 'pro Fernsehgerät', 'nur von Menschen, die die Tagesschau sehen'], 0),
        q('mc_comprehension', 'Welche Position nimmt der Text ein?', ['Er stellt Argumente von Befürwortern und Kritikern dar, ohne selbst zu urteilen.', 'Er fordert die Abschaffung des Beitrags.', 'Er lobt ausschließlich die Sender.'], 0),
        TF('Laut Text werden in der Tagesschau Meinungen klar gekennzeichnet.', true),
      ]),
    x: [
      W('argument', "Write 120–160 words: Should public broadcasting be financed by a compulsory levy? Present both sides neutrally, then give your own position clearly marked as opinion. // Kamu yayıncılığı zorunlu bir katkı payıyla mı finanse edilmeli? 120–160 sözcük; iki tarafı tarafsızca sunun, sonra görüşünüzü belirtin. // Treba li javni servis finansirati obaveznom pristojbom? 120–160 riječi; neutralno predstavite obje strane, zatim jasno označite svoje mišljenje.", 120, 160, ['structure', 'coherence', 'vocabulary', 'task'],
        'Ob der öffentlich-rechtliche Rundfunk über einen Pflichtbeitrag finanziert werden soll, ist umstritten. Befürworter argumentieren, dass nur eine von Werbung und Staat unabhängige Finanzierung kritischen Journalismus ermöglicht, der auch unbequeme Themen aufgreift. Zudem profitiere die ganze Gesellschaft von verlässlichen Informationen, nicht nur diejenigen, die selbst zuschauen. Kritiker halten dagegen, dass ein Pflichtbeitrag Menschen zwinge, für Angebote zu zahlen, die sie nicht nutzen. Außerdem fehle durch die sichere Finanzierung der Druck, sparsam zu wirtschaften.\n\nMeiner Meinung nach ist eine gemeinsame Finanzierung grundsätzlich sinnvoll, weil unabhängige Information ein öffentliches Gut ist. Allerdings sollten die Sender transparenter mit dem Geld umgehen und ihr Angebot stärker auf ihren Kernauftrag konzentrieren.',
        ["both sides presented neutrally // iki taraf tarafsızca sunuldu // obje strane neutralno predstavljene", "opinion clearly marked // görüş açıkça belirtildi // mišljenje jasno označeno"]),
    ],
  },
  9: {
    i: "Writing: a news item following the inverted pyramid. // Yazma: ters piramide uygun bir haber. // Pisanje: vijest po modelu obrnute piramide.",
    g: ['de-g-attribute-transformation', "News style uses attributes in the lead to pack information: die am Dienstag beschlossene Reform. Do not overload: one extended attribute per sentence. // Haber dili girişte niteleyiciler kullanır; aşırı yüklemeyin. // Vijesti koriste atribute u lidu; ne pretjerujte.",
      [['Die am Dienstag beschlossene Reform soll im Januar in Kraft treten.', "The reform adopted on Tuesday is to come into force in January. // Salı günü kabul edilen reform ocakta yürürlüğe girecek. // Reforma usvojena u utorak treba stupiti na snagu u januaru."]]],
    v: [vb('mitteilen', 'teilt mit|teilte mit|hat mitgeteilt', "to announce, inform // bildirmek // saopćiti", { id: 'mitteilen-presse' }), w('in Kraft treten', 'phrase', "to come into force // yürürlüğe girmek // stupiti na snagu", { id: 'in-kraft-treten' })],
    r: 'umgekehrte-pyramide w-frage vorspann wertneutral laut-quelle nach-angaben',
    x: [
      W('description', "Write a news item (120–150 words) about this fictional event: The town of Neustadt opens its first free public library for tools ('Werkzeugbibliothek') on Saturday; 400 tools, run by volunteers; financed by the town and a foundation; reaction of a visitor. Follow the inverted pyramid, name sources, stay neutral, use at least one participial attribute. Label it 'fiktive Meldung'. // Kurgusal bir olay hakkında haber yazın (120–150 sözcük). Ters piramit, kaynak, tarafsızlık, en az bir ortaçlı niteleyici. // Napišite vijest (120–150 riječi) o izmišljenom događaju. Obrnuta piramida, izvori, neutralnost, barem jedan participski atribut.", 120, 150, ['structure', 'formality', 'grammar', 'task'],
        '(Fiktive Meldung)\n\nNeustadt erhält eine Werkzeugbibliothek\n\nIn Neustadt hat am Samstag die erste kostenlose Werkzeugbibliothek der Stadt eröffnet. Bürgerinnen und Bürger können dort rund 400 Werkzeuge – von der Bohrmaschine bis zur Leiter – für bis zu zwei Wochen ausleihen, wie die Stadtverwaltung mitteilte.\n\nBetrieben wird die in einem ehemaligen Ladenlokal untergebrachte Bibliothek von ehrenamtlichen Helferinnen und Helfern. Die Kosten für Einrichtung und Miete übernehmen nach Angaben der Stadt die Kommune und eine örtliche Stiftung gemeinsam.\n\nZiel sei es, Ressourcen zu schonen und Geld zu sparen, sagte eine Sprecherin der Initiative. Viele Geräte würden in Privathaushalten nur wenige Minuten im Jahr genutzt.\n\nEine Besucherin, die sich am Eröffnungstag eine Stichsäge auslieh, sagte: „Ich hätte mir dafür nie ein eigenes Gerät gekauft.“',
        ["W-questions answered in first sentence // ilk cümlede 5N1K // W-pitanja u prvoj rečenici", "sources named // kaynaklar belirtildi // navedeni izvori", "no evaluative words // değer yargısı yok // bez vrednujućih riječi", "labelled as fictional // kurgusal olarak etiketlendi // označeno kao izmišljeno"]),
      C('correct_sentence_selection', 'Welcher erste Satz ist für eine Nachricht am besten geeignet?', ['In Neustadt hat am Samstag die erste Werkzeugbibliothek eröffnet.', 'Werkzeuge sind etwas Tolles, das wissen alle.', 'Am Samstag war es sonnig, als viele Menschen kamen.'], 0),
    ],
  },
  10: {
    i: "Review: news journalism and attribute transformation. // Tekrar: haber gazeteciliği ve niteleyici dönüşümü. // Ponavljanje: novinarstvo vijesti i transformacija atributa.",
    g: ['de-g-extended-participial-attributes', "Extended attributes stand between article and noun: die [seit Jahren steigenden] Mieten. Read them from the noun backwards. // Genişletilmiş niteleyiciler tanımlık ile ad arasında durur. // Prošireni atributi stoje između člana i imenice.",
      [['Die von der Redaktion nicht überprüfte Meldung wurde zurückgezogen.', "The report, which the editors had not checked, was withdrawn. // Yazı işlerinin kontrol etmediği haber geri çekildi. // Vijest koju redakcija nije provjerila povučena je."]]],
    r: 'nachrichtenwert nachrichtenagentur aufmacher verifizieren umgekehrte-pyramide vorspann ruecktritt forderung-nach wertend wertneutral mutmasslich unschuldsvermutung redaktionskonferenz staatsfern',
    x: [
      I('sentence_transformation', 'Attribut: Die Meldung, die von der Agentur verbreitet wurde, war falsch.', ['Die von der Agentur verbreitete Meldung war falsch.']),
      I('sentence_transformation', 'Attribut: die Probleme, die noch zu lösen sind', ['die noch zu lösenden Probleme']),
      Z('fill_blank', 'die Abhängigkeit ___ russischem Gas', [['von', ['von', 'an', 'aus']]]),
      C('scenario_decision', 'Eine einzige anonyme Quelle behauptet etwas Spektakuläres. Was tun Sie?', ['Gegenrecherche machen, bevor die Meldung erscheint', 'sofort als Aufmacher bringen', 'die Quelle öffentlich nennen'], 0),
      C('multiple_choice_translation', "presumption of innocence // masumiyet karinesi // pretpostavka nevinosti", ['die Unschuldsvermutung', 'die Schuldfrage', 'die Unschuldserklärung'], 0),
    ],
  },
};
