const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Travel problems. // Seyahat sorunları. // Problemi na putovanju.',
    v: [
      n('Ausfall', 'm', 'die Ausfälle', 'cancellation|failure // iptal|arıza // otkazivanje|ispad'),
      n('Anschluss', 'm', 'die Anschlüsse', 'connection (train)|connection // aktarma|bağlantı // presjedanje|veza'),
      n('Gepäck', 'n', '(kein Plural)', 'luggage // bagaj // prtljag'),
      n('Gleiswechsel', 'm', 'die Gleiswechsel', 'platform change // peron değişikliği // promjena perona'),
      n('Ersatzverkehr', 'm', '(kein Plural)', 'replacement service // yedek ulaşım (otobüs) // zamjenski prevoz'),
      vb('verpassen', 'verpasst|verpasste|hat verpasst', 'to miss // kaçırmak // propustiti'),
      w('gestrichen', 'adjective', 'cancelled // iptal edilmiş // otkazan'),
      n('Fundbüro', 'n', 'die Fundbüros', 'lost property office // kayıp eşya bürosu // ured za izgubljene stvari'),
      w('überbucht', 'adjective', 'overbooked // fazla rezervasyonlu // prebukiran'),
    ],
    r: 'verspaetung gleis bahnhof koffer',
    s: [
      s('Wegen der Verspätung in Nürnberg habe ich meinen Anschluss verpasst.', 'Because of the delay in Nuremberg I missed my connection. // Nürnberg\'deki rötar yüzünden aktarmamı kaçırdım. // Zbog kašnjenja u Nürnbergu sam propustio presjedanje.', 'Anschluss'),
      s('Zwischen Linz und Salzburg gibt es Schienenersatzverkehr mit Bussen.', 'Between Linz and Salzburg there\'s a rail replacement bus service. // Linz ile Salzburg arasında otobüslerle yedek ulaşım var. // Između Linza i Salzburga postoji zamjenski prevoz autobusima.', 'Schienenersatzverkehr'),
      s('Der Flug war überbucht, deshalb mussten wir einen Tag warten.', 'The flight was overbooked, so we had to wait a day. // Uçuş fazla rezervasyonluydu, bu yüzden bir gün beklemek zorunda kaldık. // Let je bio prebukiran, pa smo morali čekati jedan dan.', 'überbucht'),
    ],
    x: [
      K('word_categorization', [['Bahn', ['Gleiswechsel', 'Ersatzverkehr', 'Anschluss verpasst']], ['Flugzeug', ['überbucht', 'Gepäck verloren', 'Gate geändert']]]),
      M('word_matching', [['verpassen', 'to miss // kaçırmak // propustiti'], ['das Fundbüro', 'lost property office // kayıp eşya bürosu // ured za izgubljene stvari'], ['gestrichen', 'cancelled // iptal // otkazan'], ['der Ausfall', 'cancellation // iptal // otkazivanje']]),
      C('vocabulary_in_context', 'Ich habe meinen Schal im Zug vergessen. Ich frage mal im ___.', ['Fundbüro', 'Ersatzverkehr', 'Gleiswechsel'], 0),
    ],
  },
  2: {
    i: 'Announcements at the station. // İstasyonda anonslar. // Obavještenja na stanici.',
    v: [n('Durchsage', 'f', 'die Durchsagen', 'announcement // anons // obavještenje (razglas)'), n('Bahnsteig', 'm', 'die Bahnsteige', 'platform // peron // peron'), w('voraussichtlich', 'adverb', 'expected|probably // tahminen // predviđeno|vjerovatno')],
    r: 'gleiswechsel ausfall verspaetung ersatzverkehr',
    d: dl('Durchsagen am Bahnhof // İstasyonda anonslar // Obavještenja na stanici', 'Announcements at Frankfurt main station on a Friday afternoon. // Cuma öğleden sonra Frankfurt merkez istasyonunda anonslar. // Obavještenja na glavnoj stanici u Frankfurtu u petak popodne.', [
      ['Durchsage', 'Achtung an Gleis 7: ICE 593 nach München, planmäßige Abfahrt 15:20 Uhr, hat heute voraussichtlich 25 Minuten Verspätung. Grund dafür ist eine Störung am Zug.', 'Attention at platform 7: ICE 593 to Munich, scheduled departure 3:20 pm, is expected to be 25 minutes late today. The reason is a fault on the train. // 7. perondakilerin dikkatine: Münih\'e giden ICE 593, planlanan kalkış 15.20, bugün tahminen 25 dakika rötarlı. Nedeni trendeki bir arıza. // Pažnja na peronu 7: ICE 593 za München, planirani polazak 15:20, danas će predviđeno kasniti 25 minuta. Razlog je kvar na vozu.'],
      ['Durchsage', 'Information zu RE 4250 nach Fulda: Der Zug fällt heute aus. Bitte nutzen Sie die S-Bahn bis Hanau und von dort den Ersatzverkehr mit Bussen.', 'Information about RE 4250 to Fulda: the train is cancelled today. Please take the S-Bahn to Hanau and from there the replacement bus service. // Fulda\'ya giden RE 4250 hakkında bilgi: Tren bugün iptal. Lütfen Hanau\'ya kadar S-Bahn\'ı, oradan da yedek otobüs servisini kullanın. // Informacija o RE 4250 za Fuldu: voz danas ne saobraća. Molimo koristite S-Bahn do Hanaua, a odatle zamjenski prevoz autobusima.'],
      ['Durchsage', 'Gleiswechsel! IC 2025 nach Hamburg fährt heute nicht von Gleis 9, sondern von Gleis 12 ab. Ich wiederhole: IC 2025 nach Hamburg heute von Gleis 12.', 'Platform change! IC 2025 to Hamburg departs today not from platform 9 but from platform 12. I repeat: IC 2025 to Hamburg today from platform 12. // Peron değişikliği! Hamburg\'a giden IC 2025 bugün 9. perondan değil, 12. perondan kalkıyor. Tekrar ediyorum: Hamburg\'a giden IC 2025 bugün 12. perondan. // Promjena perona! IC 2025 za Hamburg danas ne polazi s perona 9, nego s perona 12. Ponavljam: IC 2025 za Hamburg danas s perona 12.'],
      ['Durchsage', 'Reisende mit Anschluss in Würzburg: Ihr Anschlusszug wartet heute nicht. Bitte informieren Sie sich im Zug über Alternativen.', 'Passengers with a connection in Würzburg: your connecting train will not wait today. Please find out about alternatives on the train. // Würzburg\'da aktarması olan yolcular: Aktarma treniniz bugün beklemeyecek. Lütfen trende alternatifler hakkında bilgi alın. // Putnici s presjedanjem u Würzburgu: vaš priključni voz danas neće čekati. Molimo informišite se u vozu o alternativama.'],
    ]),
    x: [
      C('extended_listening', 'Wie viel Verspätung hat der ICE nach München?', ['etwa 25 Minuten', '15 Minuten', 'eine Stunde'], 0),
      C('extended_listening', 'Was müssen Reisende nach Fulda tun?', ['mit der S-Bahn nach Hanau und dann mit dem Bus weiter', 'auf den nächsten RE warten', 'mit dem ICE fahren'], 0),
      I('listen_type', 'Von welchem Gleis fährt der IC nach Hamburg heute ab? (Zahl)', ['12', 'Gleis 12', 'zwölf']),
      C('extended_listening', 'Was gilt für Reisende mit Anschluss in Würzburg?', ['Der Anschlusszug wartet nicht.', 'Der Anschlusszug wartet 10 Minuten.', 'Sie müssen in Frankfurt aussteigen.'], 0),
    ],
  },
  3: {
    i: 'My suitcase is gone! Lost luggage at the airport. // Valizim kayıp! Havalimanında kayıp bagaj. // Kofer mi je nestao! Izgubljeni prtljag na aerodromu.',
    v: [n('Gepäckermittlung', 'f', '(kein Plural)', 'lost luggage service // kayıp bagaj servisi // služba za izgubljeni prtljag'), n('Gepäckabschnitt', 'm', 'die Gepäckabschnitte', 'baggage tag receipt // bagaj etiketi // potvrda za prtljag'), n('Inhalt', 'm', 'die Inhalte', 'content // içerik // sadržaj')],
    r: 'gepaeck koffer flughafen',
    d: dl('Mein Koffer ist weg! // Valizim kayıp! // Kofer mi je nestao!', 'Zehra arrives in Vienna from Istanbul. Her suitcase is not on the belt. // Zehra İstanbul\'dan Viyana\'ya varıyor. Valizi bantta yok. // Zehra stiže u Beč iz Istanbula. Njenog kofera nema na traci.', [
      ['Zehra', 'Guten Tag. Mein Koffer ist nicht angekommen. Ich habe eine Stunde am Band gewartet.', 'Hello. My suitcase hasn\'t arrived. I waited an hour at the belt. // Merhaba. Valizim gelmedi. Bantta bir saat bekledim. // Dobar dan. Moj kofer nije stigao. Čekala sam sat vremena na traci.'],
      ['Mitarbeiter', 'Das tut mir leid. Haben Sie Ihren Gepäckabschnitt und die Bordkarte dabei?', 'I\'m sorry. Do you have your baggage receipt and boarding pass with you? // Üzgünüm. Bagaj etiketiniz ve biniş kartınız yanınızda mı? // Žao mi je. Imate li potvrdu za prtljag i kartu za ukrcavanje?'],
      ['Zehra', 'Ja, hier. Ich bin aus Istanbul gekommen, mit Umsteigen in München.', 'Yes, here. I came from Istanbul, changing in Munich. // Evet, burada. İstanbul\'dan geldim, Münih\'te aktarmalı. // Da, evo. Došla sam iz Istanbula, s presjedanjem u Münchenu.'],
      ['Mitarbeiter', 'Ich sehe, Ihr Koffer ist noch in München. Der Anschluss war wohl zu knapp. Wie sieht der Koffer aus?', 'I can see your suitcase is still in Munich. The connection was probably too tight. What does the suitcase look like? // Valizinizin hâlâ Münih\'te olduğunu görüyorum. Aktarma süresi herhalde çok kısaydı. Valiz neye benziyor? // Vidim da je vaš kofer još u Münchenu. Presjedanje je vjerovatno bilo prekratko. Kako izgleda kofer?'],
      ['Zehra', 'Er ist dunkelblau, mittelgroß, mit Rollen und einem roten Band am Griff.', 'It\'s dark blue, medium-sized, with wheels and a red ribbon on the handle. // Lacivert, orta boy, tekerlekli ve sapında kırmızı bir kurdele var. // Tamnoplav je, srednje veličine, s točkićima i crvenom trakom na ručki.'],
      ['Mitarbeiter', 'Gut. Er kommt voraussichtlich heute Abend mit der letzten Maschine. Wir bringen ihn Ihnen morgen früh ins Hotel. Wenn Sie heute dringend etwas brauchen, Zahnbürste oder Kleidung, heben Sie die Quittungen auf – die Kosten werden bis zu einem bestimmten Betrag erstattet.', 'Good. It\'ll probably come with the last plane this evening. We\'ll bring it to your hotel tomorrow morning. If you urgently need anything today, a toothbrush or clothes, keep the receipts – the costs will be refunded up to a certain amount. // Tamam. Muhtemelen bu akşam son uçakla gelecek. Yarın sabah otelinize getireceğiz. Bugün acilen bir şeye ihtiyacınız olursa, diş fırçası ya da kıyafet, fişleri saklayın – masraflar belli bir miktara kadar karşılanır. // Dobro. Vjerovatno stiže večeras posljednjim avionom. Donijet ćemo vam ga sutra ujutro u hotel. Ako vam danas hitno nešto treba, četkica za zube ili odjeća, sačuvajte račune – troškovi se refundiraju do određenog iznosa.'],
      ['Zehra', 'Danke. Dann gehe ich jetzt erst mal einkaufen!', 'Thanks. Then I\'ll go shopping first! // Teşekkürler. O zaman önce alışverişe gidiyorum! // Hvala. Onda idem prvo u kupovinu!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Wo ist Zehras Koffer?', ['noch in München', 'in Istanbul', 'im Hotel'], 0),
      C('dialogue_comprehension', 'Was soll Zehra mit den Quittungen machen?', ['aufheben, damit die Kosten erstattet werden', 'wegwerfen', 'dem Hotel geben'], 0),
      R('roleplay', 'Report your lost luggage. // Kayıp bagajınızı bildirin. // Prijavite izgubljeni prtljag.', [
        ['Mitarbeiterin', 'Wie kann ich Ihnen helfen?', 'How can I help you? // Size nasıl yardımcı olabilirim? // Kako vam mogu pomoći?'],
        LT(['Mein Rucksack ist nicht angekommen. Ich bin aus Sarajevo über Wien gekommen.', 'Rucksack weg!', 'Ich suche Sarajevo.'], 0),
        ['Mitarbeiterin', 'Wie sieht der Rucksack aus?', 'What does the backpack look like? // Sırt çantası neye benziyor? // Kako izgleda ranac?'],
        LT(['Er ist schwarz und groß, mit einem kleinen bosnischen Wappen vorne.', 'Er ist ein Rucksack.', 'Normal.'], 0),
      ]),
    ],
  },
  4: {
    i: 'hin and her: direction away and towards the speaker. // hin ve her: konuşandan uzağa ve konuşana doğru. // hin i her: smjer od govornika i prema govorniku.',
    g: ['de-g-local-adverbs', 'her = towards the speaker, hin = away from the speaker. Komm her! (come here to me) – Geh hin! (go there). In questions: Wo kommst du her? / Woher kommst du? – Wo gehst du hin? / Wohin gehst du? Combined with prepositions: herein/rein (in, towards me), hinaus/raus (out, away from me), herunter/runter, hinauf/rauf. In everyday speech both hin- and her- often become r-: rein, raus, rauf, runter. // her = konuşana doğru, hin = konuşandan uzağa. Komm her! (buraya gel) – Geh hin! (oraya git). Sorularda: Wo kommst du her? / Woher? – Wo gehst du hin? / Wohin? Edatlarla: herein/rein, hinaus/raus, herunter/runter, hinauf/rauf. Günlük dilde ikisi de genellikle r- olur: rein, raus, rauf, runter. // her = prema govorniku, hin = od govornika. Komm her! (dođi ovamo) – Geh hin! (idi tamo). U pitanjima: Wo kommst du her? / Woher? – Wo gehst du hin? / Wohin? S prijedlozima: herein/rein, hinaus/raus, herunter/runter, hinauf/rauf. U svakodnevnom govoru oba često postaju r-: rein, raus, rauf, runter.',
      [['Komm doch rein! – Nein, danke, ich gehe gleich wieder hinaus.', 'Do come in! – No, thanks, I\'m going straight back out. // Gelsene içeri! – Hayır, teşekkürler, hemen tekrar dışarı çıkıyorum. // Uđi! – Ne, hvala, odmah opet izlazim.']]],
    v: [w('hin', 'adverb', 'there (away from speaker) // oraya (konuşandan uzağa) // tamo (od govornika)'), w('her', 'adverb', 'here (towards speaker) // buraya (konuşana doğru) // ovamo (prema govorniku)'), w('rein', 'adverb', 'in (colloquial) // içeri (gündelik) // unutra (razg.)'), w('raus', 'adverb', 'out (colloquial) // dışarı (gündelik) // van (razg.)')],
    r: 'woher wohin',
    s: [
      s('Komm her, ich zeige dir was!', 'Come here, I\'ll show you something! // Buraya gel, sana bir şey göstereyim! // Dođi ovamo, nešto ću ti pokazati!', 'her'),
      s('Wo fährt dieser Bus hin?', 'Where does this bus go? // Bu otobüs nereye gidiyor? // Kamo ide ovaj autobus?', 'hin'),
      s('Kannst du kurz rauskommen? Ich warte vor der Tür.', 'Can you come out for a moment? I\'m waiting outside the door. // Kısa bir süre dışarı çıkabilir misin? Kapının önünde bekliyorum. // Možeš li kratko izaći? Čekam ispred vrata.', 'rauskommen'),
    ],
    x: [
      Z('multiple_blanks', 'Wo kommst du ___? – Aus Bern. Und wo fährst du jetzt ___? – Nach Basel.', [['her', ['her', 'hin', 'rein']], ['hin', ['hin', 'her', 'raus']]]),
      C('mc_comprehension', 'Sie stehen im Zimmer. Jemand klopft. Was sagen Sie?', ['Herein!', 'Hinein!', 'Hinaus!'], 0),
      K('word_categorization', [['zum Sprecher hin (her-)', ['Komm herein!', 'Komm herunter!', 'Woher?']], ['vom Sprecher weg (hin-)', ['Geh hinaus!', 'Geh hinauf!', 'Wohin?']]]),
      I('sentence_transformation', 'Fragen Sie mit „hin" am Ende: Wohin fahrt ihr im Sommer?', ['Wo fahrt ihr im Sommer hin?']),
    ],
  },
  5: {
    i: 'oben/unten, drinnen/draußen, rauf/runter. // oben/unten, drinnen/draußen, rauf/runter. // oben/unten, drinnen/draußen, rauf/runter.',
    g: ['de-g-local-adverbs', 'Position (Wo?) vs. direction (Wohin?): oben (upstairs/at the top) – rauf/hinauf (up); unten (downstairs) – runter/hinunter (down); drinnen (inside) – rein/hinein (in); draußen (outside) – raus/hinaus (out); vorne/hinten (at the front/back) – nach vorne/nach hinten. Die Toiletten sind unten. Geh doch runter! Die Kinder spielen draußen. Kommt rein, es regnet! // Konum (Wo?) ve yön (Wohin?): oben – rauf/hinauf; unten – runter/hinunter; drinnen – rein/hinein; draußen – raus/hinaus; vorne/hinten – nach vorne/nach hinten. Die Toiletten sind unten. Geh doch runter! // Položaj (Wo?) i smjer (Wohin?): oben – rauf/hinauf; unten – runter/hinunter; drinnen – rein/hinein; draußen – raus/hinaus; vorne/hinten – nach vorne/nach hinten. Die Toiletten sind unten. Geh doch runter!',
      [['Die Toiletten sind unten. Geh die Treppe runter und dann links.', 'The toilets are downstairs. Go down the stairs and then left. // Tuvaletler aşağıda. Merdivenden in, sonra sola. // Toaleti su dolje. Siđi niz stepenice pa lijevo.']]],
    v: [w('oben', 'adverb', 'upstairs|at the top // yukarıda // gore'), w('unten', 'adverb', 'downstairs|at the bottom // aşağıda // dolje'), w('drinnen', 'adverb', 'inside // içeride // unutra'), w('draußen', 'adverb', 'outside // dışarıda // vani'), w('runter', 'adverb', 'down (colloquial) // aşağı (gündelik) // dolje (smjer, razg.)'), w('rauf', 'adverb', 'up (colloquial) // yukarı (gündelik) // gore (smjer, razg.)')],
    r: 'treppe aufzug',
    s: [
      s('Die Toiletten sind unten.', 'The toilets are downstairs. // Tuvaletler aşağıda. // Toaleti su dolje.', 'unten'),
      s('Fahr mit dem Aufzug rauf, die Treppe ist gesperrt.', 'Take the lift up, the stairs are closed. // Asansörle yukarı çık, merdiven kapalı. // Idi liftom gore, stepenice su zatvorene.', 'rauf'),
      s('Bei dem Wetter bleiben wir lieber drinnen.', 'In this weather we\'d rather stay inside. // Bu havada içeride kalalım. // Po ovom vremenu radije ostajemo unutra.', 'drinnen'),
    ],
    x: [
      Z('multiple_blanks', 'Wo ist das Café? – ___ im dritten Stock. Fahr mit dem Aufzug ___! Und die Kinder? – Die spielen ___ im Hof.', [['Oben', ['Oben', 'Rauf', 'Hinauf']], ['rauf', ['rauf', 'oben', 'drinnen']], ['draußen', ['draußen', 'raus', 'hinaus']]]),
      K('word_categorization', [['Wo? (Position)', ['oben', 'unten', 'drinnen', 'draußen']], ['Wohin? (Richtung)', ['rauf', 'runter', 'rein', 'raus']]]),
      M('word_matching', [['oben', 'unten'], ['drinnen', 'draußen'], ['rauf', 'runter'], ['rein', 'raus']], { ins: 'Match the opposites. // Zıtları eşleştirin. // Spojite suprotnosti.' }),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Ich gehe kurz runter in den Keller.', 'Ich gehe kurz unten in den Keller.', 'Ich bin kurz runter im Keller.'], 0),
    ],
  },
  6: {
    i: 'Passenger rights. // Yolcu hakları. // Prava putnika.',
    v: [n('Fahrgastrechte', 'n', '(Plural)', 'passenger rights // yolcu hakları // prava putnika', { id: 'fahrgastrechte' }), n('Entschädigung', 'f', 'die Entschädigungen', 'compensation // tazminat // odšteta'), n('Fahrpreis', 'm', 'die Fahrpreise', 'fare // bilet ücreti // cijena karte')],
    r: 'verspaetung ausfall erstattung',
    rd: rd('Fahrgastrechte', 'professional', `
Ihr Zug hat Verspätung? Dann haben Sie in der EU bestimmte Rechte. Hier die wichtigsten Regeln für Bahnreisen in Deutschland und Österreich.

Ab 60 Minuten Verspätung am Ziel bekommen Sie 25 Prozent des Fahrpreises zurück, ab 120 Minuten 50 Prozent. Entscheidend ist die Ankunft an Ihrem Zielbahnhof, nicht die Verspätung eines einzelnen Zuges. Beträge unter 4 Euro werden nicht ausgezahlt.

Wenn absehbar ist, dass Sie mindestens 20 Minuten zu spät ankommen, dürfen Sie einen anderen Zug nehmen – auch einen schnelleren, zum Beispiel einen ICE statt eines Regionalzugs. Bei Sparpreis-Tickets ist die Zugbindung dann aufgehoben.

Fällt der letzte Zug am Abend aus, sodass Sie Ihr Ziel nicht mehr vor Mitternacht erreichen, können Sie ein Taxi nehmen (bis 120 Euro) oder – wenn eine Weiterfahrt nicht möglich ist – im Hotel übernachten. Die Kosten werden erstattet.

Den Antrag auf Entschädigung stellen Sie online, in der App oder mit dem Fahrgastrechte-Formular im Reisezentrum. Sie haben dafür ein Jahr Zeit. Wichtig: Fahrkarte und Belege aufheben!

Übrigens: Bei Flugreisen gelten andere Regeln. Dort hängt die Entschädigung von der Entfernung ab und kann bis zu 600 Euro betragen.`,
      [['entscheidend', 'decisive // belirleyici // presudno'], ['absehbar', 'foreseeable // öngörülebilir // predvidivo'], ['die Zugbindung', 'restriction to a specific train // belirli trene bağlılık // vezanost za određeni voz'], ['aufheben', 'to cancel (a rule)|to keep // kaldırmak|saklamak // ukinuti|sačuvati'], ['der Beleg', 'receipt // belge, fiş // dokaz, račun']],
      [
        q('specific_information', 'Wie viel bekommt man ab 120 Minuten Verspätung zurück?', ['50 Prozent', '25 Prozent', '100 Prozent'], 0),
        TF('Wenn man mindestens 20 Minuten Verspätung erwartet, darf man einen anderen Zug nehmen.', true),
        q('mc_comprehension', 'Wann darf man ein Taxi nehmen?', ['wenn der letzte Zug ausfällt und man nicht vor Mitternacht ankommt', 'immer bei 30 Minuten Verspätung', 'nie'], 0),
        q('specific_information', 'Wie lange hat man Zeit für den Antrag?', ['ein Jahr', 'einen Monat', 'zwei Wochen'], 0),
        q('contextual_vocabulary', '„Belege aufheben" bedeutet hier:', ['Quittungen nicht wegwerfen', 'Quittungen vom Boden aufheben', 'Quittungen ungültig machen'], 0),
      ]),
    x: [
      C('scenario_decision', 'Ihr Regionalzug hat 40 Minuten Verspätung. Ein ICE fährt in 5 Minuten zum gleichen Ziel. Sie haben ein Sparpreis-Ticket. Was dürfen Sie?', ['den ICE nehmen, weil die Zugbindung aufgehoben ist', 'nichts, ich muss warten', 'ein Taxi auf Kosten der Bahn nehmen'], 0),
      M('match_headings', [['Absatz 2', 'Geld zurück bei Verspätung'], ['Absatz 3', 'Einen anderen Zug nehmen'], ['Absatz 4', 'Taxi und Hotel'], ['Absatz 5', 'So stellen Sie den Antrag']]),
    ],
  },
  7: {
    i: 'Directions inside a building. // Bir bina içinde yol tarifi. // Upute unutar zgrade.',
    v: [
      n('Erdgeschoss', 'n', 'die Erdgeschosse', 'ground floor // zemin kat // prizemlje'),
      n('Untergeschoss', 'n', 'die Untergeschosse', 'basement level // bodrum kat // podrum (etaža)'),
      n('Stockwerk', 'n', 'die Stockwerke', 'floor|storey // kat // sprat'),
      n('Flur', 'm', 'die Flure', 'corridor // koridor // hodnik'),
      n('Rolltreppe', 'f', 'die Rolltreppen', 'escalator // yürüyen merdiven // pokretne stepenice'),
      n('Ausgang', 'm', 'die Ausgänge', 'exit // çıkış // izlaz'),
      w('am Ende des Flurs', 'phrase', 'at the end of the corridor // koridorun sonunda // na kraju hodnika', { id: 'am-ende-des-flurs' }),
    ],
    r: 'aufzug treppe oben unten',
    s: [
      s('Das Reisezentrum ist im Erdgeschoss, gleich neben dem Haupteingang.', 'The travel centre is on the ground floor, right next to the main entrance. // Seyahat merkezi zemin katta, ana girişin hemen yanında. // Putni centar je u prizemlju, odmah pored glavnog ulaza.', 'Erdgeschoss'),
      s('Fahren Sie mit der Rolltreppe ins Untergeschoss.', 'Take the escalator to the basement level. // Yürüyen merdivenle bodrum kata inin. // Idite pokretnim stepenicama u podrum.', 'Rolltreppe'),
      s('Die Schließfächer finden Sie am Ende des Flurs.', 'You\'ll find the lockers at the end of the corridor. // Emanet dolaplarını koridorun sonunda bulursunuz. // Ormariće za prtljag naći ćete na kraju hodnika.', 'Flurs'),
    ],
    x: [
      M('word_matching', [['das Erdgeschoss', 'ground floor // zemin kat // prizemlje'], ['die Rolltreppe', 'escalator // yürüyen merdiven // pokretne stepenice'], ['der Flur', 'corridor // koridor // hodnik'], ['der Ausgang', 'exit // çıkış // izlaz']]),
      O('sentence_ordering', 'Bringen Sie die Wegbeschreibung in die richtige Reihenfolge.', 'Gehen Sie durch den Haupteingang hinein. || Dann fahren Sie mit der Rolltreppe in den ersten Stock. || Oben gehen Sie nach links. || Das Fundbüro ist am Ende des Flurs.'),
    ],
  },
  8: {
    i: 'At the information desk. // Danışma masasında. // Na šalteru za informacije.',
    g: ['de-g-local-adverbs', 'At the information desk you need both position and direction: Wo ist …? – Oben / unten / hinten links. Wie komme ich da hin? – Gehen Sie runter / rauf / nach hinten. // Danışma masasında hem konum hem yön gerekir: Wo ist …? – Oben / unten / hinten links. Wie komme ich da hin? – Gehen Sie runter / rauf / nach hinten. // Na šalteru za informacije trebaju i položaj i smjer: Wo ist …? – Oben / unten / hinten links. Wie komme ich da hin? – Gehen Sie runter / rauf / nach hinten.',
      [['Wie komme ich da hin? – Gehen Sie die Treppe runter und dann nach hinten.', 'How do I get there? – Go down the stairs and then to the back. // Oraya nasıl giderim? – Merdivenden inin, sonra arkaya doğru gidin. // Kako da stignem tamo? – Siđite niz stepenice pa idite nazad.']]],
    r: 'erdgeschoss untergeschoss rolltreppe ausgang fundbuero',
    x: [
      R('guided_conversation', 'You\'re at the station information desk. Ask for help. // İstasyonun danışma masasındasınız. Yardım isteyin. // Na šalteru za informacije ste na stanici. Tražite pomoć.', [
        ['Mitarbeiterin', 'Guten Tag, wie kann ich Ihnen helfen?', 'Hello, how can I help you? // Merhaba, size nasıl yardımcı olabilirim? // Dobar dan, kako vam mogu pomoći?'],
        LT(['Mein Zug nach Graz fällt aus. Wie komme ich heute noch hin?', 'Zug Graz kaputt.', 'Wo ist hin Graz?'], 0),
        ['Mitarbeiterin', 'Sie können um 17:10 Uhr mit dem Bus fahren. Die Haltestelle ist draußen vor dem Nordausgang.', 'You can take the bus at 5:10 pm. The stop is outside in front of the north exit. // Saat 17.10\'da otobüsle gidebilirsiniz. Durak dışarıda, kuzey çıkışının önünde. // Možete ići autobusom u 17:10. Stanica je vani ispred sjevernog izlaza.'],
        LT(['Und wie komme ich zum Nordausgang?', 'Und wo komme ich her Nordausgang?', 'Draußen? Nein.'], 0),
        ['Mitarbeiterin', 'Gehen Sie hier die Treppe runter und dann geradeaus bis ganz nach hinten.', 'Go down the stairs here and then straight ahead all the way to the back. // Buradan merdivenden inin, sonra düz en arkaya kadar gidin. // Siđite ovdje niz stepenice pa ravno skroz do kraja.'],
        LT(['Vielen Dank! Und kann ich meinen Koffer irgendwo lassen?', 'Danke, tschüss.', 'Runter? Ich will rauf!'], 0),
      ]),
      P('answer_spoken_question', { q: 'Erklären Sie einem Fremden, wie er in Ihrem Kursgebäude zur Toilette und zum Ausgang kommt.', model: 'Die Toiletten sind unten im Erdgeschoss. Gehen Sie die Treppe runter und dann rechts. Der Ausgang ist vorne, gleich neben dem Aufzug.' }),
    ],
  },
  9: {
    i: 'Requesting compensation. // Tazminat talep etmek. // Zahtjev za odštetu.',
    v: [n('Antrag', 'm', 'die Anträge', 'application // başvuru // zahtjev'), vb('beantragen', 'beantragt|beantragte|hat beantragt', 'to apply for // başvurmak // podnijeti zahtjev')],
    r: 'entschaedigung fahrgastrechte fahrpreis verspaetung anschluss',
    x: [
      W('formal_email', 'Your train from Vienna to Munich was 2 hours late; you missed a connection and arrived after midnight, so you took a taxi (65 €). Write to the rail company\'s customer service (90–110 words) and request compensation. // Viyana\'dan Münih\'e treniniz 2 saat rötar yaptı; aktarmayı kaçırdınız ve gece yarısından sonra vardınız, bu yüzden taksiye bindiniz (65 €). Demiryolu şirketinin müşteri hizmetlerine yazın (90–110 sözcük) ve tazminat talep edin. // Vaš voz iz Beča za München kasnio je 2 sata; propustili ste presjedanje i stigli poslije ponoći, pa ste uzeli taksi (65 €). Napišite korisničkoj službi željeznice (90–110 riječi) i zatražite odštetu.', 90, 110, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Antrag auf Entschädigung – Verspätung Railjet 62 am 14. März\n\nSehr geehrte Damen und Herren,\n\nam 14. März bin ich mit dem Railjet 62 von Wien nach München gefahren. Planmäßige Ankunft war 21:30 Uhr. Wegen einer Störung hatte der Zug jedoch über zwei Stunden Verspätung, sodass ich meinen Anschlusszug nach Augsburg verpasst habe. Da danach kein Zug mehr fuhr, musste ich ein Taxi nehmen. Ich bin erst um 0:45 Uhr zu Hause angekommen.\n\nIch beantrage hiermit die Erstattung von 50 Prozent des Fahrpreises (Ticket: 89 Euro) sowie der Taxikosten von 65 Euro. Kopien der Fahrkarte und der Taxiquittung finden Sie im Anhang.\n\nMit freundlichen Grüßen\nNermin Halilović',
        ['subject with train and date // tren ve tarihli konu // predmet s vozom i datumom', 'describe what happened // ne olduğunu anlatın // opišite šta se desilo', 'clear demand with amounts // tutarlı açık talep // jasan zahtjev s iznosima', 'attachments mentioned // eklerden bahsedin // spomenite priloge', 'formal style // resmî üslup // formalan stil']),
    ],
  },
  10: {
    i: 'Review: travel problems, local adverbs and two-way prepositions. // Tekrar: seyahat sorunları, yer zarfları ve iki yönlü edatlar. // Ponavljanje: problemi na putovanju, prilozi mjesta i prijedlozi s dva padeža.',
    g: ['de-g-two-way-prepositions', 'Two-way prepositions (in, an, auf, über, unter, vor, hinter, neben, zwischen) take the dative for position (Wo? – Der Koffer liegt im Zug) and the accusative for direction (Wohin? – Ich lege den Koffer in den Zug). Compare with local adverbs: oben/unten (Wo?) – rauf/runter (Wohin?). // İki yönlü edatlar (in, an, auf, über, unter, vor, hinter, neben, zwischen) konum için datif (Wo? – Der Koffer liegt im Zug), yön için akuzatif alır (Wohin? – Ich lege den Koffer in den Zug). // Prijedlozi s dva padeža (in, an, auf, über, unter, vor, hinter, neben, zwischen) uzimaju dativ za položaj (Wo? – Der Koffer liegt im Zug) i akuzativ za smjer (Wohin? – Ich lege den Koffer in den Zug).',
      [['Ich habe meinen Koffer auf die Gepäckablage gelegt – jetzt liegt er nicht mehr auf der Ablage!', 'I put my suitcase on the luggage rack – now it\'s not on the rack anymore! // Valizimi bagaj rafına koydum – şimdi rafta değil! // Stavio sam kofer na policu za prtljag – sad ga više nema na polici!']]],
    r: 'ausfall anschluss gepaeck verpassen fundbuero durchsage entschaedigung fahrgastrechte erdgeschoss rolltreppe oben unten draussen drinnen',
    x: [
      Z('multiple_blanks', 'Ich stelle den Koffer neben ___ Tür. Jetzt steht er neben ___ Tür. Geh mal ___ (nach unten), dort ist das Fundbüro. Es ist ___ (Position) im Untergeschoss.', [['die', ['die', 'der', 'den']], ['der', ['der', 'die', 'den']], ['runter', ['runter', 'unten', 'rauf']], ['unten', ['unten', 'runter', 'oben']]]),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Wo fährt der Zug hin?', 'Wo fährt der Zug her hin?', 'Wohin fährt der Zug hin?'], 0),
      I('sentence_transformation', 'Fragen Sie nach der Herkunft mit „her" am Ende: Woher kommt dieser Zug?', ['Wo kommt dieser Zug her?']),
      M('definition_matching', [['die Durchsage', 'eine Information über Lautsprecher'], ['der Ersatzverkehr', 'Busse statt Züge'], ['überbucht', 'mehr Passagiere als Plätze'], ['das Fundbüro', 'Hier bekommt man verlorene Sachen zurück.']]),
      P('answer_spoken_question', { q: 'Erzählen Sie von einer Reise, bei der etwas schiefgegangen ist.', model: 'Letzten Sommer ist mein Flug nach Antalya ausgefallen. Wir mussten eine Nacht im Hotel am Flughafen bleiben. Am nächsten Tag hat alles geklappt, und später habe ich eine Entschädigung von 400 Euro bekommen.' }),
    ],
  },
};
