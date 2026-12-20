const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Elevated business language: phrases for polished professional communication. // Üst düzey iş dili: özenli profesyonel iletişim için kalıplar. // Uzvišen poslovni jezik: fraze za uglađenu profesionalnu komunikaciju.",
    v: [
      w('umgehend', 'adverb', "immediately, promptly // derhal // odmah|bez odlaganja", { reg: 'formal' }),
      w('zeitnah', 'adjective', "promptly, soon // en kısa sürede // u kratkom roku", { reg: 'formal' }),
      w('in Kenntnis setzen', 'phrase', "to inform, notify // bilgilendirmek // obavijestiti", { reg: 'formal' }),
      n('Kulanz', 'f', '(kein Plural)', "goodwill (gesture) // iyi niyet jesti // susretljivost|kulantnost"),
      w('vorbehaltlich', 'preposition', "subject to // ... koşuluyla // uz rezervu|pod uslovom", { reg: 'formal' }),
      w('bedauerlicherweise', 'adverb', "regrettably // ne yazık ki // nažalost", { reg: 'formal' }),
      n('Entgegenkommen', 'n', '(kein Plural)', "accommodation, concession // anlayış, ödün // susretljivost|ustupak"),
      w('verbindlich', 'adjective', "binding; courteous // bağlayıcı; nazik // obavezujući; ljubazan"),
      n('Gepflogenheit', 'f', 'die Gepflogenheiten', "custom, practice // âdet, teamül // običaj|praksa", { reg: 'formal' }),
      w('Rücksprache halten', 'phrase', "to consult, confer // danışmak, görüşmek // konsultovati se"),
      vb('nachhaken', 'hakt nach|hakte nach|hat nachgehakt', "to follow up, probe further // üstelemek, takip etmek // ponovo se raspitati|insistirati"),
      n('Fingerspitzengefühl', 'n', '(kein Plural)', "tact, sensitivity // incelik, sezgi // takt|osjećaj za mjeru"),
      n('Zusicherung', 'f', 'die Zusicherungen', "assurance, guarantee // güvence // jamstvo|uvjeravanje", { reg: 'formal' }),
      n('Beanstandung', 'f', 'die Beanstandungen', "complaint, objection // itiraz, şikâyet // primjedba|prigovor", { reg: 'formal' }),
      n('Floskel', 'f', 'die Floskeln', "empty phrase, set phrase // klişe söz // floskula|fraza"),
    ],
    r: 'anliegen zur-verfuegung-stehen',
    s: [
      s('Aus Kulanz erstatten wir Ihnen die Versandkosten.', "As a goodwill gesture we will refund your shipping costs. // İyi niyet jesti olarak kargo ücretini size iade ediyoruz. // Iz susretljivosti vraćamo vam troškove dostave.", 'Kulanz'),
      s('Das Angebot gilt vorbehaltlich der Zustimmung unserer Geschäftsführung.', "The offer is subject to the approval of our management. // Teklif yönetimimizin onayı koşuluyla geçerlidir. // Ponuda vrijedi uz odobrenje naše uprave.", 'vorbehaltlich'),
    ],
    x: [
      M('word_matching', [['umgehend', 'sofort'], ['zeitnah', 'bald'], ['in Kenntnis setzen', 'informieren'], ['bedauerlicherweise', 'leider'], ['Rücksprache halten', 'sich beraten']]),
      K('word_categorization', [['gehoben / schriftlich', ['bedauerlicherweise', 'umgehend', 'in Kenntnis setzen']], ['neutral / alltäglich', ['leider', 'sofort', 'Bescheid sagen']]]),
      C('vocabulary_in_context', 'Ich muss erst mit meiner Vorgesetzten ___ halten, bevor ich zusagen kann.', ['Rücksprache', 'Rückfrage', 'Rückschau'], 0),
      C('synonym_selection', '„aus Kulanz“ bedeutet:', ['freiwillig, ohne rechtliche Pflicht', 'wegen eines Gesetzes', 'aus Versehen'], 0),
    ],
  },
  2: {
    i: "Conditionals without wenn (1): Sollte sich etwas ändern, melden wir uns. // wenn'siz koşul (1): Sollte sich etwas ändern, melden wir uns. // Uslov bez wenn (1): Sollte sich etwas ändern, melden wir uns.",
    g: ['de-g-conditional-without-wenn', "Sollte + subject + … + infinitive, then the main clause with the verb first. Very common in polite business writing. // Sollte + özne + … + mastar, ardından fiille başlayan ana cümle. // Sollte + subjekat + … + infinitiv, zatim glavna rečenica s glagolom na početku.",
      [['Sollten Sie weitere Unterlagen benötigen, stehe ich Ihnen gern zur Verfügung.', "Should you need any further documents, I am at your disposal. // Başka belgelere ihtiyacınız olursa memnuniyetle yardımcı olurum. // Ukoliko vam budu potrebni dodatni dokumenti, stojim vam na raspolaganju."]]],
    v: [w('sollte', 'verb', "should (in a condition) // -erse, olursa // ukoliko|ako bi", { id: 'sollte-konditional' })],
    s: [s('Sollte sich an der Planung etwas ändern, setzen wir Sie umgehend in Kenntnis.', "Should anything change in the planning, we will inform you immediately. // Planlamada bir şey değişirse sizi derhal bilgilendiririz. // Ukoliko se nešto promijeni u planiranju, odmah ćemo vas obavijestiti.", 'Sollte')],
    x: [
      I('sentence_transformation', 'Ohne „wenn“: Wenn die Ware beschädigt ankommen sollte, kontaktieren Sie bitte unseren Kundendienst.', ['Sollte die Ware beschädigt ankommen, kontaktieren Sie bitte unseren Kundendienst.', 'Sollte die Ware beschädigt ankommen, so kontaktieren Sie bitte unseren Kundendienst.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Sollten Sie verhindert sein, bitten wir um kurze Nachricht.', 'Sollten Sie verhindert sein, wir bitten um kurze Nachricht.', 'Sollten Sie verhindert sein, um kurze Nachricht bitten wir.'], 0),
      Z('fill_blank', '___ der Liefertermin nicht eingehalten werden können, erhalten Sie eine Gutschrift.', [['Sollte', ['Sollte', 'Sollten', 'Wenn']]]),
      O('word_ordering', 'Bilden Sie einen Satz.', 'Haben || Sie || Fragen, || so || wenden || Sie || sich || an || Frau || Kraus'),
    ],
  },
  3: {
    i: "Dialogue: delivering bad news to a client – clearly, empathetically, with a solution. // Diyalog: bir müşteriye kötü haberi vermek – açık, empatik ve çözümle. // Dijalog: saopćavanje loše vijesti klijentu – jasno, empatično, s rješenjem.",
    v: [w('schonend', 'adjective', "gently, considerately // incitmeden // obzirno"), n('Lieferengpass', 'm', 'die Lieferengpässe', "supply bottleneck // tedarik darboğazı // nestašica u isporuci")],
    r: 'bedauerlicherweise kulanz entgegenkommen',
    d: dl("Eine schlechte Nachricht überbringen // Kötü bir haberi iletmek // Saopćavanje loše vijesti", "Project manager Daniel Vogt (fictional furniture company) calls a hotel client: the new furniture will arrive late. // Proje yöneticisi Daniel Vogt (kurgusal mobilya firması) bir otel müşterisini arıyor: yeni mobilyalar gecikecek. // Voditelj projekta Daniel Vogt (izmišljena firma za namještaj) zove klijenta iz hotela: novi namještaj kasni.", [
      ['Herr Vogt', 'Guten Tag, Frau Berisha. Ich rufe an, weil ich Ihnen leider eine unerfreuliche Nachricht überbringen muss: Die Möbel für den zweiten Stock können nicht wie vereinbart Ende Mai geliefert werden.', "Good afternoon, Ms Berisha. I'm calling because, unfortunately, I have some unwelcome news: the furniture for the second floor can't be delivered at the end of May as agreed. // İyi günler Berisha Hanım. Maalesef size hoş olmayan bir haber vermem gerektiği için arıyorum: İkinci kattaki mobilyalar kararlaştırıldığı gibi mayıs sonunda teslim edilemeyecek. // Dobar dan, gospođo Berisha. Zovem jer vam nažalost moram prenijeti neugodnu vijest: namještaj za drugi sprat ne može biti isporučen krajem maja kako je dogovoreno."],
      ['Frau Berisha', 'Wie bitte? Wir eröffnen am ersten Juni! Das kann doch nicht Ihr Ernst sein.', "I beg your pardon? We open on the first of June! You can't be serious. // Efendim? Haziranın birinde açılıyoruz! Ciddi olamazsınız. // Molim? Otvaramo prvog juna! Ne možete biti ozbiljni."],
      ['Herr Vogt', 'Ich verstehe Ihren Ärger vollkommen. Grund ist ein Lieferengpass bei einem Holzlieferanten. Hätten wir das früher gewusst, hätten wir Sie selbstverständlich sofort informiert.', "I completely understand your annoyance. The reason is a supply bottleneck at a timber supplier. Had we known earlier, we would of course have informed you immediately. // Kızgınlığınızı tamamen anlıyorum. Sebep bir kereste tedarikçisindeki darboğaz. Bunu daha önce bilseydik sizi elbette hemen bilgilendirirdik. // Potpuno razumijem vašu ljutnju. Razlog je nestašica kod jednog dobavljača drveta. Da smo to ranije znali, naravno da bismo vas odmah obavijestili."],
      ['Frau Berisha', 'Und was schlagen Sie jetzt vor?', "And what do you propose now? // Peki şimdi ne öneriyorsunuz? // A šta sada predlažete?"],
      ['Herr Vogt', 'Zwei Dinge: Wir liefern bis Ende Mai Leihmöbel für die zehn Zimmer, kostenlos. Und als Entgegenkommen erhalten Sie fünf Prozent Nachlass auf den Gesamtauftrag. Die endgültigen Möbel kommen spätestens Mitte Juni.', "Two things: by the end of May we'll deliver loan furniture for the ten rooms, free of charge. And as a concession you'll receive a five percent discount on the entire order. The final furniture will arrive by mid-June at the latest. // İki şey: Mayıs sonuna kadar on oda için ücretsiz geçici mobilya getiriyoruz. Ayrıca jest olarak tüm siparişte yüzde beş indirim alıyorsunuz. Asıl mobilyalar en geç haziran ortasında gelir. // Dvije stvari: do kraja maja isporučujemo posuđeni namještaj za deset soba, besplatno. I kao ustupak dobijate pet posto popusta na cijelu narudžbu. Konačni namještaj stiže najkasnije sredinom juna."],
      ['Frau Berisha', 'Gut. Das ist zumindest ein Angebot. Schicken Sie mir das bitte schriftlich.', "All right. That's at least an offer. Please send it to me in writing. // Peki. En azından bir teklif. Lütfen bunu yazılı olarak gönderin. // Dobro. To je barem ponuda. Pošaljite mi to, molim, pismeno."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist der Grund für die Verspätung?', ['ein Lieferengpass bei einem Holzlieferanten', 'ein Fehler im Hotel', 'ein Streik der Spediteure'], 0),
      C('dialogue_comprehension', 'Was bietet Herr Vogt an?', ['kostenlose Leihmöbel und fünf Prozent Nachlass', 'einen kompletten Preisnachlass', 'eine Verschiebung der Hoteleröffnung'], 0),
      O('sentence_ordering', 'In welcher Reihenfolge überbringt Herr Vogt die Nachricht?', 'Nachricht klar ankündigen || Ärger anerkennen || Grund nennen || Lösung und Entgegenkommen anbieten || nächste Schritte vereinbaren', { unit: 'sentence' }),
      C('speaker_intention', 'Warum sagt Herr Vogt „Ich verstehe Ihren Ärger vollkommen“?', ['um die Gefühle der Kundin anzuerkennen und die Situation zu beruhigen', 'um sich über die Kundin lustig zu machen', 'um Zeit zu gewinnen, weil er keine Lösung hat'], 0),
    ],
  },
  4: {
    i: "Reading: principles of crisis communication. // Okuma: kriz iletişiminin ilkeleri. // Čitanje: principi kriznog komuniciranja.",
    v: [n('Krisenkommunikation', 'f', '(kein Plural)', "crisis communication // kriz iletişimi // krizno komuniciranje"), n('Glaubwürdigkeit', 'f', '(kein Plural)', "credibility // inandırıcılık // vjerodostojnost"), vb('beschwichtigen', 'beschwichtigt|beschwichtigte|hat beschwichtigt', "to appease, play down // yatıştırmak // umiriti|ublažavati")],
    r: 'transparenz',
    rd: rd('Wenn es brennt: Grundregeln der Krisenkommunikation', 'professional', `
Ein Produktrückruf, ein Datenleck, ein Unfall im Werk: Krisen treffen Unternehmen und Behörden oft unvorbereitet. Wie eine Organisation in den ersten Stunden kommuniziert, kann ihren Ruf auf Jahre prägen. Fachleute für Krisenkommunikation nennen deshalb immer wieder ähnliche Grundregeln.

Erstens: Schnelligkeit. Wer schweigt, überlässt anderen die Deutungshoheit – Gerüchte füllen die Lücke. Eine erste Stellungnahme sollte daher rasch erfolgen, auch wenn noch nicht alle Fakten bekannt sind. Man kann durchaus sagen, was man weiß, was man nicht weiß und wann man sich wieder meldet.

Zweitens: Ehrlichkeit. Nichts schadet der Glaubwürdigkeit so sehr wie eine Darstellung, die später widerlegt wird. Wer beschwichtigt („Es besteht keinerlei Gefahr“), obwohl die Lage unklar ist, riskiert, dass ihm beim nächsten Mal niemand mehr glaubt.

Drittens: Empathie. Betroffene wollen zunächst nicht hören, welche Abteilung zuständig war, sondern dass ihr Schaden ernst genommen wird. Eine aufrichtige Entschuldigung ist kein Schuldeingeständnis im juristischen Sinne, wird aber in der Praxis häufig so befürchtet – ein Spannungsfeld, in dem Kommunikations- und Rechtsabteilung eng zusammenarbeiten müssen.

Viertens: eine Stimme. Sprechen fünf Personen mit fünf verschiedenen Versionen, entsteht der Eindruck von Chaos. Ratsam ist eine klar benannte Sprecherin oder ein Sprecher.

Sind diese Regeln einfach? Auf dem Papier ja. In der Hektik einer echten Krise werden sie dennoch erstaunlich oft missachtet.`,
      [['der Rückruf', "recall (of a product) // geri çağırma // povlačenje (proizvoda)"], ['die Deutungshoheit', "control over interpretation // yorumlama üstünlüğü // prevlast u tumačenju"], ['widerlegen', "to refute // çürütmek // opovrgnuti"], ['das Schuldeingeständnis', "admission of guilt // suçu kabul // priznanje krivice"], ['missachten', "to disregard // hiçe saymak // zanemariti|ne poštovati"]],
      [
        q('main_idea', 'Welche Aussage fasst den Text am besten zusammen?', ['Gute Krisenkommunikation ist schnell, ehrlich, empathisch und einheitlich – wird aber oft missachtet.', 'In einer Krise sollte man möglichst lange schweigen.', 'Krisen betreffen nur große Unternehmen.'], 0),
        q('specific_information', 'Was kann man laut Text sagen, wenn noch nicht alle Fakten bekannt sind?', ['was man weiß, was man nicht weiß und wann man sich wieder meldet', 'dass keinerlei Gefahr besteht', 'nichts, bis alles geklärt ist'], 0),
        q('mc_comprehension', 'Warum ist Beschwichtigen riskant?', ['Wenn die Darstellung später widerlegt wird, verliert man Glaubwürdigkeit.', 'Weil es verboten ist.', 'Weil es zu teuer ist.'], 0),
        TF('Laut Text ist eine Entschuldigung immer auch rechtlich ein Schuldeingeständnis.', false),
        q('contextual_vocabulary', '„überlässt anderen die Deutungshoheit“ bedeutet:', ['Andere bestimmen dann, wie die Ereignisse interpretiert werden.', 'Andere übernehmen die Verantwortung für den Schaden.', 'Andere bezahlen die Kosten.'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Ohne „wenn“: Wenn fünf Personen fünf Versionen erzählen, entsteht Chaos.', ['Erzählen fünf Personen fünf Versionen, entsteht Chaos.', 'Erzählen fünf Personen fünf Versionen, so entsteht Chaos.', 'Erzählen fünf Personen fünf Versionen, dann entsteht Chaos.']),
    ],
  },
  5: {
    i: "Conditionals without wenn (2): Wäre der Auftrag früher gekommen, hätten wir … // wenn'siz koşul (2): Wäre der Auftrag früher gekommen, hätten wir … // Uslov bez wenn (2): Wäre der Auftrag früher gekommen, hätten wir …",
    g: ['de-g-conditional-without-wenn', "Unreal conditions with Konjunktiv II in first position: Hätte …, wäre …; Wäre …, hätte … The main clause also uses Konjunktiv II. // Gerçek dışı koşullar başta Konjunktiv II ile. // Nestvarni uslovi s Konjunktivom II na prvom mjestu.",
      [['Wäre der Auftrag eine Woche früher gekommen, hätten wir ihn problemlos annehmen können.', "Had the order come a week earlier, we could have accepted it without any problem. // Sipariş bir hafta önce gelseydi sorunsuz kabul edebilirdik. // Da je narudžba stigla sedmicu ranije, mogli smo je bez problema prihvatiti."]]],
    v: [w('im Nachhinein', 'phrase', "in hindsight // sonradan bakınca // naknadno|retrospektivno")],
    s: [s('Im Nachhinein ist man immer klüger.', "Hindsight is always twenty-twenty. // Sonradan herkes akıllıdır. // Naknadno je čovjek uvijek pametniji.", 'Nachhinein')],
    x: [
      I('sentence_transformation', 'Ohne „wenn“: Wenn wir die Risiken gekannt hätten, hätten wir den Vertrag nicht unterschrieben.', ['Hätten wir die Risiken gekannt, hätten wir den Vertrag nicht unterschrieben.']),
      Z('multiple_blanks', '___ die Kundin früher angerufen, ___ wir das Problem rechtzeitig lösen können.', [['Hätte', ['Hätte', 'Wäre', 'Würde']], ['hätten', ['hätten', 'wären', 'würden']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wäre der Zug pünktlich gewesen, hätte ich den Termin erreicht.', 'Wäre der Zug pünktlich gewesen, ich hätte den Termin erreicht.', 'Hätte der Zug pünktlich gewesen, wäre ich den Termin erreicht.'], 0),
      I('complete_sentence', 'Ergänzen Sie sinnvoll: Hätten wir mehr Personal gehabt, …', ['hätten wir das Projekt pünktlich abschließen können.', 'wäre das Projekt pünktlich fertig geworden.', 'hätten wir die Frist eingehalten.', 'wären wir schneller gewesen.']),
    ],
  },
  6: {
    i: "Speaking: small talk at a trade fair – opening, keeping and closing a conversation. // Konuşma: fuarda küçük sohbet – başlatmak, sürdürmek, bitirmek. // Govor: ćaskanje na sajmu – započeti, održati i završiti razgovor.",
    v: [n('Messestand', 'm', 'die Messestände', "trade-fair stand // fuar standı // sajamski štand"), n('Visitenkarte', 'f', 'die Visitenkarten', "business card // kartvizit // vizitkarta"), w('ins Gespräch kommen', 'phrase', "to get talking // sohbete başlamak // započeti razgovor")],
    x: [
      R('roleplay', "At a trade fair you meet a visitor at your company's stand. Open the conversation, show interest, mention your product briefly and close politely with an exchange of business cards. // Bir fuarda şirketinizin standında bir ziyaretçiyle karşılaşıyorsunuz. Sohbeti başlatın, ilgi gösterin, ürününüzden kısaca söz edin ve kartvizit alışverişiyle kibarca bitirin. // Na sajmu na štandu svoje firme srećete posjetioca. Započnite razgovor, pokažite interes, ukratko spomenite proizvod i učtivo završite razmjenom vizitkarti.", [
        ['Besucher', 'Guten Tag. Ich schaue mich nur ein bisschen um.', "Hello. I'm just having a look around. // İyi günler. Sadece biraz etrafa bakıyorum. // Dobar dan. Samo malo razgledam."],
        LT(['Gern, schauen Sie sich in Ruhe um. Sind Sie zum ersten Mal auf der Messe?', 'Was wollen Sie hier?', 'Wir schließen gleich.'], 0),
        ['Besucher', 'Nein, schon zum dritten Mal. Aber dieses Jahr ist es besonders voll.', "No, it's my third time. But it's particularly busy this year. // Hayır, üçüncü kez. Ama bu yıl özellikle kalabalık. // Ne, već treći put. Ali ove godine je posebno gužva."],
        LT(['Das stimmt. Darf ich fragen, in welcher Branche Sie tätig sind?', 'Mir ist das zu voll, ich gehe nach Hause.', 'Sie müssen unser Produkt kaufen.'], 0),
        ['Besucher', 'Ich arbeite für eine Hotelkette, im Einkauf.', "I work for a hotel chain, in purchasing. // Bir otel zincirinde satın alma bölümünde çalışıyorum. // Radim za jedan hotelski lanac, u nabavci."],
        LT(['Interessant! Dann könnte unser neues Buchungssystem für Sie relevant sein. Darf ich Ihnen meine Visitenkarte geben? Sollten Sie Fragen haben, melden Sie sich gern.', 'Ach so. Na dann, tschüss.', 'Hotels sind langweilig.'], 0),
      ]),
      C('appropriate_response', 'Sie möchten ein Messegespräch höflich beenden. Was sagen Sie?', ['Es war schön, mit Ihnen ins Gespräch zu kommen. Ich will Sie nicht länger aufhalten – vielleicht hören wir voneinander.', 'Ich muss jetzt weg. Tschüss.', 'Sie reden zu viel.'], 0),
      P('spoken_dialogue', { q: 'Ein Messebesucher fragt: „Und, wie läuft die Messe für Sie bisher?“ Antworten Sie und stellen Sie eine Gegenfrage.', model: 'Danke, sehr gut! Wir hatten schon einige interessante Gespräche, gerade gestern war der Stand richtig voll. Und Sie – haben Sie schon etwas Spannendes entdeckt?' }),
    ],
  },
  7: {
    i: "Listening: a difficult conversation with a dissatisfied client. // Dinleme: memnun olmayan bir müşteriyle zor bir görüşme. // Slušanje: težak razgovor s nezadovoljnim klijentom.",
    v: [n('Reklamation', 'f', 'die Reklamationen', "complaint (about goods) // şikâyet, iade talebi // reklamacija"), w('sachlich bleiben', 'phrase', "to stay objective // nesnel kalmak // ostati smiren i objektivan"), vb('deeskalieren', 'deeskaliert|deeskalierte|hat deeskaliert', "to de-escalate // gerginliği azaltmak // deeskalirati")],
    r: 'kulanz umgehend zeitnah',
    d: dl("Ein schwieriges Kundengespräch // Zor bir müşteri görüşmesi // Težak razgovor s klijentom", "Software support: Mr Hartmann, owner of a small practice, is angry because the invoicing software keeps crashing (fictional). // Yazılım desteği: Küçük bir muayenehanenin sahibi Bay Hartmann, fatura yazılımı sürekli çöktüğü için kızgın (kurgusal). // Podrška za softver: gospodin Hartmann, vlasnik male ordinacije, ljut je jer se softver za fakturisanje stalno ruši (izmišljeno).", [
      ['Herr Hartmann', 'Das ist jetzt das dritte Mal diese Woche! Ich habe ein volles Wartezimmer und kann keine einzige Rechnung schreiben. So geht das nicht weiter!', "This is the third time this week! I have a full waiting room and can't write a single invoice. This can't go on! // Bu hafta üçüncü kez oluyor! Bekleme salonum dolu ve tek bir fatura bile yazamıyorum. Böyle devam edemez! // Ovo je već treći put ove sedmice! Imam punu čekaonicu i ne mogu napisati nijedan račun. Ovako više ne ide!"],
      ['Frau Yıldız', 'Herr Hartmann, ich kann sehr gut nachvollziehen, wie ärgerlich das für Sie ist. Damit ich Ihnen schnell helfen kann: Erscheint eine Fehlermeldung, bevor das Programm abstürzt?', "Mr Hartmann, I can fully understand how annoying this is for you. So that I can help you quickly: does an error message appear before the program crashes? // Bay Hartmann, bunun sizin için ne kadar sinir bozucu olduğunu çok iyi anlıyorum. Size hızlıca yardımcı olabilmem için: Program çökmeden önce bir hata mesajı çıkıyor mu? // Gospodine Hartmann, potpuno razumijem koliko vam je to neugodno. Da bih vam brzo pomogla: pojavljuje li se poruka o grešci prije nego što se program sruši?"],
      ['Herr Hartmann', 'Ja, irgendwas mit „Datenbank“. Ich bin Arzt, kein Informatiker.', "Yes, something about a 'database'. I'm a doctor, not a computer scientist. // Evet, 'veritabanı' ile ilgili bir şey. Ben doktorum, bilgisayarcı değil. // Da, nešto sa 'bazom podataka'. Ja sam ljekar, a ne informatičar."],
      ['Frau Yıldız', 'Das müssen Sie auch nicht sein. Ich schlage Folgendes vor: Ich schalte mich jetzt per Fernwartung auf Ihren Rechner und prüfe die Datenbank. Sollte das Problem damit nicht behoben sein, kommt morgen früh ein Techniker zu Ihnen in die Praxis.', "You don't need to be. I suggest the following: I'll connect to your computer by remote maintenance now and check the database. Should that not fix the problem, a technician will come to your practice tomorrow morning. // Olmanız da gerekmiyor. Şunu öneriyorum: Şimdi uzaktan bağlantıyla bilgisayarınıza bağlanıp veritabanını kontrol ediyorum. Sorun bununla çözülmezse yarın sabah bir teknisyen muayenehanenize gelir. // Ne morate ni biti. Predlažem sljedeće: sada ću se daljinski povezati na vaš računar i provjeriti bazu podataka. Ukoliko to ne riješi problem, sutra ujutro tehničar dolazi u vašu ordinaciju."],
      ['Herr Hartmann', 'Na gut. Und die Ausfälle – muss ich die etwa auch noch bezahlen?', "All right. And the downtime – do I have to pay for that as well? // Peki. Ya bu kesintiler – bunları da mı ödeyeceğim? // Dobro. A zastoji – moram li i njih još platiti?"],
      ['Frau Yıldız', 'Nein. Ich werde intern vorschlagen, Ihnen aus Kulanz die Gebühr für diesen Monat zu erlassen. Zusagen kann ich das noch nicht, aber Sie bekommen zeitnah eine Antwort.', "No. I'll suggest internally that this month's fee be waived for you as a goodwill gesture. I can't promise yet, but you'll get an answer soon. // Hayır. Şirket içinde, iyi niyet jesti olarak bu ayın ücretinin sizden alınmamasını önereceğim. Henüz söz veremem ama kısa sürede yanıt alacaksınız. // Ne. Interno ću predložiti da vam se iz susretljivosti otpiše naknada za ovaj mjesec. Ne mogu to još obećati, ali dobit ćete odgovor u kratkom roku."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was schlägt Frau Yıldız zuerst vor?', ['eine Prüfung per Fernwartung', 'einen neuen Computer', 'den Vertrag zu kündigen'], 0),
      C('dialogue_comprehension', 'Was passiert, wenn die Fernwartung nicht hilft?', ['Am nächsten Morgen kommt ein Techniker in die Praxis.', 'Herr Hartmann bekommt sein Geld zurück.', 'Die Software wird gelöscht.'], 0),
      C('speaker_intention', 'Warum sagt Frau Yıldız „Zusagen kann ich das noch nicht“?', ['Sie will keine Versprechen machen, die sie nicht halten kann.', 'Sie will Herrn Hartmann ärgern.', 'Sie hat keine Lust zu helfen.'], 0),
      M('listen_match', [['Ich kann sehr gut nachvollziehen, wie ärgerlich das ist.', 'Gefühle anerkennen'], ['Erscheint eine Fehlermeldung?', 'Informationen sammeln'], ['Ich schlage Folgendes vor: …', 'Lösung anbieten'], ['Sie bekommen zeitnah eine Antwort.', 'nächsten Schritt zusagen']], { audio: 'Ich kann sehr gut nachvollziehen, wie ärgerlich das ist. Erscheint eine Fehlermeldung? Ich schlage Folgendes vor: … Sie bekommen zeitnah eine Antwort.' }),
    ],
  },
  8: {
    i: "Culture: titles in address – Frau Doktor, Herr Professor, Frau Magistra. // Kültür: hitapta unvanlar – Frau Doktor, Herr Professor, Frau Magistra. // Kultura: titule u oslovljavanju – Frau Doktor, Herr Professor, Frau Magistra.",
    c: "In Germany the doctorate is usually included in formal address (Sehr geehrte Frau Dr. Weber); in Austria academic and professional titles are used even more widely, e.g. Frau Magistra or Herr Diplomingenieur. // Almanya'da doktora unvanı resmî hitapta genellikle kullanılır; Avusturya'da akademik unvanlar daha da yaygındır. // U Njemačkoj se doktorat obično navodi u formalnom oslovljavanju; u Austriji se akademske titule koriste još šire.",
    v: [n('Anrede', 'f', 'die Anreden', "form of address // hitap biçimi // oslovljavanje", { id: 'anrede-titel' }), w('titelbewusst', 'adjective', "title-conscious // unvana önem veren // svjestan titula|držeći do titula")],
    rd: rd('Frau Doktor, Herr Professor – Titel in der Anrede', 'culture', `
„Sehr geehrte Frau Dr. Weber“ – so beginnt in Deutschland ein formeller Brief an eine promovierte Ansprechpartnerin. Der Doktortitel wird in der schriftlichen Anrede üblicherweise genannt, in Gesprächen dagegen immer seltener. Viele Promovierte stellen sich im Berufsalltag nur noch mit ihrem Nachnamen vor. Wer unsicher ist, orientiert sich an der Signatur des Gegenübers: Steht dort „Dr.“, ist man mit „Frau Dr. Weber“ auf der sicheren Seite.

Professorinnen und Professoren werden im Hochschulkontext häufig mit „Frau Professorin“ oder „Herr Professor“ angesprochen, meist ohne Nachnamen. Mehrere Titel werden in der mündlichen Anrede in der Regel nicht kombiniert; man wählt den höchsten.

Deutlich titelbewusster gilt Österreich. Dort werden neben dem Doktorgrad auch akademische Grade wie „Magister“ oder „Diplomingenieur“ in der Anrede verwendet – „Frau Magistra Huber“, „Herr Diplomingenieur“. Hinzu kommen Berufs- und Ehrentitel, die von staatlicher Seite verliehen werden, etwa „Hofrat“ oder „Kommerzialrat“. Für Gäste aus anderen Ländern wirkt das mitunter überraschend; in Österreich selbst gilt es vielerorts als Ausdruck von Respekt.

In der Schweiz ist man dagegen zurückhaltender: Titel werden eher sparsam verwendet.

Ein Tipp für die Praxis: Lieber einmal zu viel als zu wenig – solange man nicht übertreibt. Und wer angeboten bekommt, den Titel wegzulassen („Sagen Sie einfach Frau Weber“), sollte dieses Angebot annehmen.`,
      [['promoviert', "holding a doctorate // doktoralı // s doktoratom"], ['das Gegenüber', "the other person // karşıdaki kişi // sagovornik"], ['auf der sicheren Seite sein', "to be on the safe side // garantiye almak // biti na sigurnoj strani"], ['verleihen', "to award, confer // vermek (unvan) // dodijeliti"], ['mitunter', "sometimes // bazen // ponekad"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um den Gebrauch von Titeln in der Anrede in Deutschland, Österreich und der Schweiz', 'um die Frage, wie man promoviert', 'um die Geschichte der Universitäten'], 0),
        q('specific_information', 'Woran kann man sich orientieren, wenn man unsicher ist?', ['an der Signatur des Gegenübers', 'am Alter der Person', 'an der Kleidung'], 0),
        q('mc_comprehension', 'Was unterscheidet Österreich laut Text?', ['Auch Grade wie Magister und staatlich verliehene Titel werden in der Anrede verwendet.', 'Titel sind dort verboten.', 'Man nennt dort immer alle Titel gleichzeitig.'], 0),
        TF('In der Schweiz werden Titel laut Text eher sparsam verwendet.', true),
      ]),
    x: [
      C('scenario_decision', 'Sie schreiben einer Professorin, die in ihrer Signatur „Prof. Dr. Anna Weiß“ angibt. Welche Anrede ist üblich?', ['Sehr geehrte Frau Professorin Weiß,', 'Sehr geehrte Frau Prof. Dr. Dr. Weiß,', 'Hallo Anna,'], 0),
      P('answer_spoken_question', { q: 'Welche Rolle spielen Titel und Höflichkeitsformen in Ihrem Land – im Beruf und im Alltag?', model: 'In meinem Land spricht man Ärztinnen und Ärzte oft mit „Doktor“ an, auch ohne Nachnamen. An der Universität sagt man „Professor“. Im Büro ist man dagegen schneller beim Vornamen als in Deutschland. Ich finde es wichtig, am Anfang eher formell zu bleiben und abzuwarten, ob das Gegenüber ein lockereres Angebot macht.' }),
    ],
  },
  9: {
    i: "Writing: a diplomatic rejection – saying no politely and keeping the relationship. // Yazma: diplomatik bir ret – kibarca hayır demek ve ilişkiyi korumak. // Pisanje: diplomatsko odbijanje – učtivo reći ne i sačuvati odnos.",
    g: ['de-g-conditional-without-wenn', "Diplomatic letters soften with verb-first conditions: Sollte sich die Lage ändern, kommen wir gern auf Sie zu. Wäre der Zeitpunkt ein anderer, hätten wir … // Diplomatik mektuplar fiille başlayan koşullarla yumuşatılır. // Diplomatska pisma ublažavaju se uslovnim rečenicama s glagolom na početku.",
      [['Sollte sich unsere Kapazität im Herbst ändern, kommen wir gern auf Ihr Angebot zurück.', "Should our capacity change in the autumn, we will gladly come back to your offer. // Sonbaharda kapasitemiz değişirse teklifinize memnuniyetle geri döneriz. // Ukoliko se naš kapacitet na jesen promijeni, rado ćemo se vratiti vašoj ponudi."]]],
    v: [w('zu unserem Bedauern', 'phrase', "to our regret // üzülerek belirtelim ki // na naše žaljenje", { reg: 'formal' }), w('zurückkommen auf', 'phrase', "to come back to // -e geri dönmek // vratiti se na"), n('Absage', 'f', 'die Absagen', "rejection, refusal // ret // odbijenica|otkazivanje", { id: 'absage-c1' })],
    r: 'bedauerlicherweise verbindlich in-kenntnis-setzen',
    x: [
      W('formal_email', "A (fictional) partner company invites your company to co-organise a conference next spring. You must decline (no capacity, other priorities) but want to keep the relationship. Write a diplomatic e-mail (140–180 words): thanks and appreciation, clear but polite refusal with a reason, at least two conditionals without 'wenn' (Sollte …, Wäre …), a constructive alternative, friendly closing. // (Kurgusal) bir ortak şirket, firmanızı gelecek bahar bir konferansı birlikte düzenlemeye davet ediyor. Reddetmek zorundasınız ama ilişkiyi korumak istiyorsunuz. Diplomatik bir e-posta yazın (140–180 sözcük); en az iki wenn'siz koşul kullanın. // (Izmišljena) partnerska firma poziva vašu firmu da zajedno organizuje konferenciju sljedećeg proljeća. Morate odbiti, ali želite sačuvati odnos. Napišite diplomatski e-mail (140–180 riječi) s najmanje dvije uslovne rečenice bez 'wenn'.", 140, 180, ['formality', 'task', 'grammar', 'structure'],
        'Betreff: Ihre Einladung zur gemeinsamen Fachtagung\n\nSehr geehrte Frau Dr. Lehmann,\n\nherzlichen Dank für Ihre Einladung, die Fachtagung im kommenden Frühjahr gemeinsam mit Ihnen auszurichten. Wir haben uns über Ihr Vertrauen sehr gefreut und den Vorschlag intern ausführlich besprochen.\n\nZu unserem Bedauern müssen wir Ihnen jedoch absagen. Da wir im ersten Halbjahr zwei große Kundenprojekte abschließen, fehlen uns in diesem Zeitraum die personellen Kapazitäten, um eine Veranstaltung dieser Größenordnung verlässlich mitzutragen. Wäre der Termin im Herbst, hätten wir sehr gern zugesagt.\n\nGern möchten wir uns dennoch beteiligen: Wir könnten beispielsweise einen Fachvortrag beisteuern oder Ihre Einladung über unseren Newsletter verbreiten. Sollte sich an unserer Planung etwas ändern, kommen wir selbstverständlich umgehend auf Sie zu.\n\nWir wünschen Ihnen viel Erfolg bei der Vorbereitung und freuen uns auf die weitere Zusammenarbeit.\n\nMit freundlichen Grüßen\nMarko Šarić (Beispielname)',
        ["thanks before refusal // retten önce teşekkür // zahvala prije odbijanja", "clear refusal + reason // net ret + gerekçe // jasno odbijanje + razlog", "2+ verb-first conditionals // 2+ fiille başlayan koşul // 2+ uslovne rečenice s glagolom na početku", "alternative offered // alternatif sunuldu // ponuđena alternativa"]),
      C('appropriate_response', 'Welche Formulierung ist eine klare, aber diplomatische Absage?', ['Zu unserem Bedauern können wir Ihr Angebot derzeit nicht annehmen.', 'Nein, das machen wir nicht.', 'Wir überlegen es uns vielleicht irgendwann.'], 0),
    ],
  },
  10: {
    i: "Review: professional communication and conditionals without wenn. // Tekrar: profesyonel iletişim ve wenn'siz koşul cümleleri. // Ponavljanje: profesionalna komunikacija i uslovne rečenice bez wenn.",
    g: ['de-g-conditional-clauses', "Real conditions: wenn, falls, sofern, sollte …; unreal: Konjunktiv II with or without wenn. // Gerçek koşullar: wenn, falls, sofern, sollte …; gerçek dışı: Konjunktiv II. // Stvarni uslovi: wenn, falls, sofern, sollte …; nestvarni: Konjunktiv II.",
      [['Sofern Sie einverstanden sind, schicken wir den Vertrag noch heute. – Wären Sie nicht einverstanden gewesen, hätten wir neu verhandelt.', "Provided you agree, we'll send the contract today. – Had you not agreed, we would have renegotiated. // Kabul ederseniz sözleşmeyi bugün gönderiyoruz. – Kabul etmeseydiniz yeniden müzakere ederdik. // Ako se slažete, šaljemo ugovor još danas. – Da se niste složili, ponovo bismo pregovarali."]]],
    r: 'umgehend zeitnah kulanz vorbehaltlich bedauerlicherweise entgegenkommen gepflogenheit krisenkommunikation glaubwuerdigkeit reklamation deeskalieren im-nachhinein',
    x: [
      I('sentence_transformation', 'Ohne „wenn“: Wenn Sie mit dem Angebot einverstanden sind, unterschreiben Sie bitte bis Freitag.', ['Sind Sie mit dem Angebot einverstanden, unterschreiben Sie bitte bis Freitag.', 'Sind Sie mit dem Angebot einverstanden, so unterschreiben Sie bitte bis Freitag.', 'Sollten Sie mit dem Angebot einverstanden sein, unterschreiben Sie bitte bis Freitag.']),
      C('correct_sentence_selection', 'Welcher Satz ist stilistisch für eine Geschäfts-E-Mail am besten geeignet?', ['Sollten Sie weitere Informationen benötigen, stehe ich Ihnen gern zur Verfügung.', 'Wenn Sie noch was wissen wollen, ruf halt an.', 'Fragen? Melden!'], 0),
      M('word_matching', [['Kulanz', 'freiwilliges Entgegenkommen'], ['Reklamation', 'Beschwerde über eine Ware'], ['vorbehaltlich', 'unter der Bedingung'], ['zeitnah', 'in kurzer Zeit']]),
      R('free_conversation', "You are a team lead. Tell a long-standing client by phone that the price will rise by 8 % next year. Stay diplomatic, explain the reason and offer something. // Ekip liderisiniz. Uzun süredir çalıştığınız bir müşteriye telefonda fiyatın gelecek yıl %8 artacağını söyleyin. Diplomatik kalın, nedenini açıklayın ve bir şey önerin. // Vi ste vođa tima. Telefonom recite dugogodišnjem klijentu da će cijena sljedeće godine porasti za 8 %. Ostanite diplomatični, objasnite razlog i ponudite nešto.", [
        ['Kunde', 'Guten Tag! Sie wollten mich sprechen?', "Hello! You wanted to speak to me? // İyi günler! Benimle konuşmak mı istediniz? // Dobar dan! Htjeli ste razgovarati sa mnom?"],
        { learner: true, speaker: 'Sie', t: 'Guten Tag, ja, danke, dass Sie sich Zeit nehmen. Ich möchte Sie frühzeitig über eine Preisanpassung zum kommenden Jahr informieren.' },
        ['Kunde', 'Eine Preiserhöhung? Um wie viel denn?', "A price increase? By how much? // Zam mı? Ne kadar? // Povećanje cijena? Za koliko?"],
        { learner: true, speaker: 'Sie', t: 'Um acht Prozent. Grund sind deutlich gestiegene Material- und Personalkosten. Sollten Sie bis Ende des Monats verlängern, können wir Ihnen den alten Preis noch für drei Monate garantieren.' },
      ]),
    ],
  },
};
