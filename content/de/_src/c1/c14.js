const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Feature, commentary, gloss: the opinion and narrative genres of journalism. // Röportaj, yorum, glos: gazeteciliğin anlatı ve görüş türleri. // Reportaža, komentar, glosa: narativni i mišljenjski žanrovi novinarstva.",
    v: [
      n('Kolumne', 'f', 'die Kolumnen', "column (regular opinion piece) // köşe yazısı // kolumna"),
      n('Meinungsbeitrag', 'm', 'die Meinungsbeiträge', "opinion piece // görüş yazısı // mišljenje|kolumna mišljenja"),
      n('Kommentatorin', 'f', 'die Kommentatorinnen', "commentator (female) // yorumcu (kadın) // komentatorka"),
      w('szenischer Einstieg', 'phrase', "scenic opening (of a feature) // sahneyle giriş // scenski uvod", { id: 'szenischer-einstieg' }),
      w('Stellung beziehen', 'phrase', "to take a stand // tavır almak // zauzeti stav", { id: 'stellung-beziehen' }),
      w('pointiert', 'adjective', "pointed, incisive // keskin, vurucu // poentiran|oštar"),
      n('Satire', 'f', 'die Satiren', "satire // hiciv // satira"),
    ],
    r: 'reportage kommentar glosse leitartikel feuilleton',
    s: [
      s('Eine Reportage zeigt, ein Kommentar urteilt, eine Glosse spottet.', "A feature shows, a commentary judges, a gloss mocks. // Röportaj gösterir, yorum yargılar, glos alay eder. // Reportaža pokazuje, komentar sudi, glosa ismijava.", 'Glosse'),
      s('Im Kommentar darf die Autorin klar Stellung beziehen – in der Nachricht nicht.', "In a commentary the author may clearly take a stand – not in a news item. // Yorumda yazar açıkça tavır alabilir – haberde alamaz. // U komentaru autorica smije jasno zauzeti stav – u vijesti ne.", 'Stellung'),
    ],
    x: [
      M('definition_matching', [['die Reportage', 'erzählt anschaulich von einem Ort oder Ereignis'], ['der Kommentar', 'bewertet ein aktuelles Thema mit klarer Meinung'], ['die Glosse', 'kurzer, ironischer Meinungstext'], ['der Leitartikel', 'Kommentar, der die Linie der Zeitung vertritt'], ['die Kolumne', 'regelmäßiger Beitrag derselben Person']]),
      K('word_categorization', [['informierende Formen', ['Nachricht', 'Bericht', 'Meldung']], ['meinungsbetonte Formen', ['Kommentar', 'Glosse', 'Leitartikel']], ['erzählende Formen', ['Reportage', 'Feature', 'Porträt']]]),
      C('vocabulary_in_context', 'Die Reportage beginnt mit einem ___: Es ist drei Uhr nachts, das Telefon klingelt.', ['szenischen Einstieg', 'Leitartikel', 'Vorspann'], 0),
    ],
  },
  2: {
    i: "Reading: a night in the emergency room – a feature (fictional, written for this course). // Okuma: acil serviste bir gece – röportaj (kurgusal). // Čitanje: noć u hitnoj pomoći – reportaža (izmišljena).",
    v: [n('Augenzeugin', 'f', 'die Augenzeuginnen', "eyewitness (female) // görgü tanığı (kadın) // očevitkinja"), n('Triage', 'f', '(kein Plural)', "triage // triyaj // trijaža"), w('anschaulich', 'adjective', "vivid, illustrative // canlı, somut // slikovit|zoran")],
    r: 'notaufnahme schichtdienst pflegekraft reportage szenischer-einstieg',
    rd: rd('Eine Nacht in der Notaufnahme (Reportage, fiktiv)', 'news', `
Hinweis: Fiktive Reportage. Klinik und Personen wurden für diesen Kurs erfunden.

Um 23.40 Uhr ist der Wartebereich voll. Ein Mann hält sich ein Küchentuch an die Stirn, eine junge Mutter wiegt ein fieberndes Kind, ein älterer Herr starrt auf die Anzeigetafel, auf der seit einer Stunde dieselbe Zahl steht. „Wie lange noch?“, fragt er niemanden im Besonderen.

Hinter der Milchglastür entscheidet Sabine Krüger darüber. Die 46-jährige Pflegekraft ist heute für die Ersteinschätzung zuständig, die Triage: Wer ist lebensbedrohlich krank, wer kann warten? Fünf Farben gibt es, von Rot bis Blau. Der Mann mit dem Küchentuch bekommt Gelb. „Die Wunde muss genäht werden, aber er ist stabil“, sagt Krüger. Für Erklärungen bleibt ihr kaum Zeit. Ihr Funkgerät meldet einen Rettungswagen: Verdacht auf Schlaganfall. Rot.

Gegen ein Uhr wird es ruhiger – zumindest im Wartebereich. Im Behandlungsraum drei sitzt eine Studentin, die seit Tagen Bauchschmerzen hat. Ihre Hausärztin hatte keinen Termin frei. „Ich wusste nicht, wohin sonst“, sagt sie, fast entschuldigend. Fälle wie ihrer machen nach Krügers Schätzung einen erheblichen Teil der Nacht aus. Vorwürfe will sie niemandem machen. „Die Leute kommen, weil sie Angst haben. Das Problem liegt woanders.“

Um 4.15 Uhr isst Krüger zum ersten Mal etwas: einen Apfel, im Stehen. Der ältere Herr ist inzwischen behandelt worden, sein Blutdruck war zu hoch. Beim Hinausgehen bleibt er an der Milchglastür stehen. „Danke“, sagt er. Krüger nickt. Dann klingelt das Funkgerät.`,
      [['die Anzeigetafel', "display board // gösterge panosu // displej|tabla"], ['die Ersteinschätzung', "initial assessment // ilk değerlendirme // prva procjena"], ['der Schlaganfall', "stroke // felç, inme // moždani udar"], ['nähen', "to stitch // dikmek // šiti"], ['entschuldigend', "apologetically // özür diler gibi // ispričavajući se"]],
      [
        q('main_idea', 'Was zeigt die Reportage vor allem?', ['den Arbeitsalltag in einer Notaufnahme aus der Nähe, am Beispiel einer Pflegekraft', 'eine Statistik über Krankenhäuser', 'einen Kommentar zur Gesundheitspolitik'], 0),
        q('specific_information', 'Was ist die Triage?', ['die Ersteinschätzung, wer wie dringend behandelt werden muss', 'eine Operation', 'die Abrechnung mit der Krankenkasse'], 0),
        q('mc_comprehension', 'Warum kommt die Studentin in die Notaufnahme?', ['Ihre Hausärztin hatte keinen Termin frei.', 'Sie hatte einen Unfall.', 'Sie arbeitet dort.'], 0),
        TF('Die Reporterin fordert im Text ausdrücklich eine politische Reform.', false),
        q('contextual_vocabulary', 'Was deutet Krügers Satz „Das Problem liegt woanders“ an?', ['Die Ursache liegt im System, nicht bei den Patienten.', 'Sie weiß nicht, wo das Problem ist.', 'Ein Gerät ist kaputt.'], 0),
      ]),
    x: [
      K('word_categorization', [['typische Mittel der Reportage', ['Präsens', 'genaue Uhrzeiten und Details', 'wörtliche Zitate', 'szenischer Einstieg']], ['eher untypisch für die Reportage', ['Ich-Meinung des Autors im Vordergrund', 'nur Statistiken', 'umgekehrte Pyramide']]]),
      C('main_idea', 'Warum endet die Reportage mit „Dann klingelt das Funkgerät“?', ['Der Kreislauf geht weiter – die Arbeit hört nie wirklich auf.', 'Das Telefon ist kaputt.', 'Die Schicht ist vorbei.'], 0),
    ],
  },
  3: {
    i: "Headline grammar: Kanzlerin in Paris – Gespräche über Energie. // Başlık dilbilgisi. // Gramatika naslova.",
    g: ['de-g-ellipsis-headlines', "Headlines omit articles and auxiliaries; a participle alone usually stands for the passive Perfekt; the colon replaces 'sagt'. // Başlıklar tanımlık ve yardımcı fiilleri atar. // Naslovi izostavljaju članove i pomoćne glagole.",
      [['Kanzlerin in Paris – Gespräche über Energie', "The Chancellor is in Paris – talks on energy are taking place. // Şansölye Paris'te – enerji görüşmeleri. // Kancelarka u Parizu – razgovori o energiji."]]],
    v: [n('Telegrammstil', 'm', '(kein Plural)', "telegram style // telgraf üslubu // telegrafski stil"), n('Ellipse', 'f', 'die Ellipsen', "ellipsis // eksiltili anlatım // elipsa")],
    x: [
      I('sentence_transformation', 'Vollständiger Satz: Einigung im Tarifstreit', ['Im Tarifstreit ist eine Einigung erzielt worden.', 'Im Tarifstreit gibt es eine Einigung.', 'Im Tarifstreit wurde eine Einigung erzielt.', 'Es gibt eine Einigung im Tarifstreit.']),
      I('sentence_transformation', 'Vollständiger Satz: Autobahn nach Unfall gesperrt', ['Die Autobahn ist nach einem Unfall gesperrt worden.', 'Die Autobahn wurde nach einem Unfall gesperrt.', 'Die Autobahn ist nach einem Unfall gesperrt.']),
      I('sentence_transformation', 'Schlagzeile: Die Ministerin hat gesagt: „Wir brauchen mehr Lehrkräfte.“', ['Ministerin: „Wir brauchen mehr Lehrkräfte“', 'Ministerin: „Wir brauchen mehr Lehrkräfte.“']),
      C('correct_sentence_selection', 'Was bedeutet die Schlagzeile „Mieten in Großstädten weiter gestiegen“?', ['Die Mieten in Großstädten sind weiter gestiegen.', 'Die Mieten in Großstädten sollen steigen.', 'Mieter in Großstädten steigen aus.'], 0),
    ],
  },
  4: {
    i: "Reading: a commentary on current affairs (fictional, written for this course). // Okuma: güncel bir konuda yorum (kurgusal). // Čitanje: komentar o aktuelnoj temi (izmišljen).",
    v: [n('These', 'f', 'die Thesen', "thesis, claim // tez // teza", { id: 'these-kommentar' }), w('überzeichnen', 'verb', "to exaggerate, overdraw // abartmak // preuveličati"), w('kurzsichtig', 'adjective', "short-sighted // dar görüşlü // kratkovid")],
    r: 'kommentar stellung-beziehen pointiert',
    rd: rd('Kommentar: Die Innenstadt gehört nicht den Autos (fiktiv)', 'essay', `
Hinweis: Fiktiver Kommentar über eine erfundene Stadt; er gibt die Meinung der (fiktiven) Autorin wieder.

Neustadt streitet über eine autofreie Innenstadt, und wie so oft in solchen Debatten werden die Folgen maßlos überzeichnet. Die eine Seite sieht den Untergang des Einzelhandels voraus, die andere das Paradies auf Erden. Beides ist Unsinn.

Richtig ist: Wo Städte Straßen für Fußgänger öffnen, verlieren einzelne Geschäfte zunächst Kundschaft, die gewohnt war, direkt vor der Tür zu parken. Das ist ein echtes Problem, und wer es kleinredet, macht es sich zu leicht. Richtig ist aber auch, dass Menschen, die zu Fuß gehen, länger bleiben und häufiger wiederkommen. Eine Innenstadt, in der man sich gern aufhält, ist auf Dauer die beste Werbung für ihre Läden.

Kurzsichtig ist deshalb vor allem die Haltung des Stadtrats, der sich seit zwei Jahren um eine Entscheidung drückt. Ein Probejahr mit klaren Kriterien – Umsätze, Besucherzahlen, Lärm, Erreichbarkeit für Menschen mit Behinderung – würde Fakten schaffen, wo bislang nur Befürchtungen herrschen. Und es würde zeigen, ob Ausnahmen für Lieferverkehr und Anwohner funktionieren.

Neustadt muss nicht das Rad neu erfinden. Aber es sollte endlich den Mut haben, es auszuprobieren. Die Innenstadt gehört den Menschen – nicht den Autos und nicht den Bedenkenträgern.`,
      [['maßlos', "excessively // aşırı derecede // pretjerano"], ['kleinreden', "to play down // küçümsemek // umanjivati"], ['sich drücken um', "to dodge // kaçmak, savsaklamak // izbjegavati"], ['der Bedenkenträger', "habitual naysayer // her şeye itiraz eden // vječiti skeptik"]],
      [
        q('main_idea', 'Welche Position vertritt die Autorin?', ['Die Stadt sollte eine autofreie Innenstadt in einem Probejahr testen.', 'Autos sollten überall verboten werden.', 'Alles soll so bleiben, wie es ist.'], 0),
        q('specific_information', 'Welches Gegenargument erkennt die Autorin an?', ['Einzelne Geschäfte verlieren zunächst Kundschaft.', 'Fußgänger kaufen nichts.', 'Autofreie Städte sind teurer.'], 0),
        q('mc_comprehension', 'Wie ist der Kommentar aufgebaut?', ['These – Einräumung – Gegenargument – Forderung – pointierter Schluss', 'nur Statistik ohne Meinung', 'chronologische Erzählung'], 0),
        TF('Die Autorin kritisiert den Stadtrat dafür, dass er keine Entscheidung trifft.', true),
      ]),
    x: [
      C('scenario_decision', 'Welche Funktion hat der Satz „Beides ist Unsinn“ am Anfang?', ['Er grenzt die Autorin von beiden Extremen ab und weckt Interesse.', 'Er beleidigt die Leser.', 'Er fasst den Text zusammen.'], 0),
      W('summarization', "Summarise the commentary in 50–70 words in neutral language (indirect speech where appropriate). // Yorumu 50–70 sözcükle tarafsız bir dille özetleyin. // Sažmite komentar u 50–70 riječi neutralnim jezikom.", 50, 70, ['task', 'clarity', 'grammar'],
        'Die Autorin vertritt die Auffassung, dass die Folgen einer autofreien Innenstadt in Neustadt von beiden Seiten übertrieben dargestellt würden. Sie räumt ein, dass manche Geschäfte zunächst Kundschaft verlieren könnten, betont aber, dass Fußgänger länger blieben. Sie kritisiert den Stadtrat, der seit zwei Jahren keine Entscheidung treffe, und schlägt ein Probejahr mit klaren Kriterien vor.',
        ["neutral, no own opinion // tarafsız, kendi görüşü yok // neutralno, bez vlastitog mišljenja", "main thesis and proposal included // ana tez ve öneri var // glavna teza i prijedlog"]),
    ],
  },
  5: {
    i: "Ellipsis in speech: Kommst du mit? – Klar, gern. // Konuşmada eksiltili anlatım. // Elipsa u govoru.",
    g: ['de-g-ellipsis-headlines', "In conversation we drop what is known: subject (Weiß nicht), verb (Ich auch), everything but the new information (Morgen.). // Konuşmada bilineni atarız. // U razgovoru izostavljamo poznato.",
      [['Schon fertig? – Fast. Noch fünf Minuten.', "Finished already? – Almost. Five more minutes. // Bitti mi? – Neredeyse. Beş dakika daha. // Već gotov? – Skoro. Još pet minuta."]]],
    v: [w('Weiß nicht.', 'phrase', "Dunno. // Bilmem. // Ne znam.", { id: 'weiss-nicht' }), w('Kann sein.', 'phrase', "Could be. // Olabilir. // Može biti.", { id: 'kann-sein' }), w('Na klar.', 'phrase', "Of course. // Tabii ki. // Naravno.", { id: 'na-klar' })],
    x: [
      M('word_matching', [['Kaffee?', 'Gern, mit Milch.'], ['Wie war’s?', 'Super!'], ['Kommst du heute noch vorbei?', 'Mal sehen.'], ['Wer war das?', 'Keine Ahnung.']]),
      I('sentence_transformation', 'Vollständiger Satz: Schon gegessen?', ['Hast du schon gegessen?', 'Habt ihr schon gegessen?', 'Haben Sie schon gegessen?']),
      C('appropriate_response', 'In einer formellen E-Mail an eine Behörde: Welche Formulierung passt?', ['Ich habe Ihr Schreiben erhalten und werde die Unterlagen bis Freitag nachreichen.', 'Schreiben erhalten. Unterlagen kommen Freitag.', 'Jo, passt, Freitag.'], 0),
      P('spoken_dialogue', { q: 'Ein Freund fragt: „Kommst du heute Abend mit ins Kino?“ Antworten Sie kurz und natürlich – mit Ellipse.', model: 'Heute? Klar, gern. Welcher Film? Und wann genau?' }),
    ],
  },
  6: {
    i: "Listening: a radio feature about a night bus (fictional). // Dinleme: gece otobüsü hakkında bir radyo röportajı (kurgusal). // Slušanje: radijska reportaža o noćnom autobusu (izmišljena).",
    v: [n('Radiofeature', 'n', 'die Radiofeatures', "radio feature // radyo röportajı // radijska reportaža"), n('O-Ton', 'm', 'die O-Töne', "original sound, sound bite // orijinal ses kaydı // originalni ton|izjava"), n('Atmo', 'f', 'die Atmos', "ambient sound (radio jargon) // ortam sesi // atmosferski zvuk")],
    r: 'reportage szenischer-einstieg',
    d: dl("Das Radiofeature: Linie N7 // Radyo röportajı: N7 hattı // Radijska reportaža: linija N7", "A fictional radio feature: a reporter rides a night bus and talks to the driver and passengers. // Kurgusal radyo röportajı: muhabir gece otobüsüne biniyor. // Izmišljena radijska reportaža: reporterka se vozi noćnim autobusom.", [
      ['Reporterin', '(Atmo: Motorengeräusch, Türen) Zwei Uhr zwölf, Haltestelle Hauptbahnhof. Die N7 ist der letzte Bus, der die Stadt noch mit den Dörfern im Norden verbindet. Am Steuer: Emre Aydın, seit elf Jahren Nachtfahrer.', "(Ambient: engine noise, doors) Two twelve, main station stop. The N7 is the last bus still connecting the city with the villages in the north. At the wheel: Emre Aydın, a night driver for eleven years. // (Ortam sesi: motor, kapılar) Saat iki on iki, Ana İstasyon durağı. N7, şehri kuzeydeki köylere bağlayan son otobüs. Direksiyonda: on bir yıldır gece şoförü olan Emre Aydın. // (Atmosfera: motor, vrata) Dva i dvanaest, stanica Glavni kolodvor. N7 je posljednji autobus koji grad još povezuje sa selima na sjeveru. Za volanom: Emre Aydın, noćni vozač već jedanaest godina."],
      ['Emre', 'Nachts fahren ganz andere Leute. Krankenschwestern nach der Schicht, Bäcker auf dem Weg zur Arbeit, Studenten nach der Party. Und manche, die einfach nicht nach Hause wollen.', "Completely different people ride at night. Nurses after their shift, bakers on the way to work, students after a party. And some who just don't want to go home. // Gece bambaşka insanlar biner. Vardiyadan çıkan hemşireler, işe giden fırıncılar, partiden dönen öğrenciler. Ve eve gitmek istemeyen bazıları. // Noću se voze sasvim drugi ljudi. Medicinske sestre nakon smjene, pekari na putu na posao, studenti nakon žurke. I neki koji jednostavno ne žele kući."],
      ['Reporterin', 'In der letzten Reihe sitzt eine Frau in Arbeitskleidung, die Augen halb geschlossen.', "In the last row sits a woman in work clothes, eyes half closed. // Son sırada iş kıyafetli bir kadın oturuyor, gözleri yarı kapalı. // U zadnjem redu sjedi žena u radnoj odjeći, poluzatvorenih očiju."],
      ['Fahrgast', 'Ohne die N7 müsste ich mir ein Auto kaufen. Oder kündigen. Ich putze im Flughafen, meine Schicht endet um halb zwei.', "Without the N7 I'd have to buy a car. Or quit. I clean at the airport, my shift ends at half past one. // N7 olmasa araba almak zorunda kalırdım. Ya da istifa etmek. Havalimanında temizlik yapıyorum, vardiyam bir buçukta bitiyor. // Bez N7 morala bih kupiti auto. Ili dati otkaz. Čistim na aerodromu, smjena mi završava u pola dva."],
      ['Reporterin', 'Die Linie steht auf der Streichliste des Verkehrsverbunds. Zu wenige Fahrgäste, zu hohe Kosten, heißt es. Emre Aydın zuckt mit den Schultern.', "The line is on the transport association's list of cuts. Too few passengers, too high costs, they say. Emre Aydın shrugs. // Hat, ulaşım birliğinin iptal listesinde. Yolcu az, maliyet yüksek deniyor. Emre Aydın omuz silkiyor. // Linija je na listi za ukidanje. Premalo putnika, previsoki troškovi, kažu. Emre Aydın sliježe ramenima."],
      ['Emre', 'Klar, der Bus ist nie voll. Aber für die, die drinsitzen, ist er alles.', "Sure, the bus is never full. But for those who sit in it, it's everything. // Tabii, otobüs hiç dolmuyor. Ama içinde oturanlar için o her şey. // Naravno, autobus nikad nije pun. Ali za one koji sjede u njemu, on je sve."],
    ]),
    x: [
      C('extended_listening', 'Warum ist die N7 für den Fahrgast in der letzten Reihe wichtig?', ['Ihre Schicht endet nachts; ohne Bus müsste sie ein Auto kaufen oder kündigen.', 'Sie fährt gern Bus.', 'Sie ist Busfahrerin.'], 0),
      C('extended_listening', 'Warum steht die Linie auf der Streichliste?', ['zu wenige Fahrgäste und zu hohe Kosten', 'Der Fahrer geht in Rente.', 'Die Straße wird gebaut.'], 0),
      C('speaker_intention', 'Was drückt Emre mit „Aber für die, die drinsitzen, ist er alles“ aus?', ['Die Linie hat für wenige Menschen eine große Bedeutung.', 'Er will mehr Gehalt.', 'Der Bus ist zu klein.'], 0),
      K('word_categorization', [['Atmo', ['Motorengeräusch', 'Türen öffnen sich']], ['O-Ton', ['„Ohne die N7 müsste ich mir ein Auto kaufen.“', '„Nachts fahren ganz andere Leute.“']]]),
    ],
  },
  7: {
    i: "Speaking: conducting an interview – open and critical follow-up questions. // Konuşma: röportaj yapmak – açık ve eleştirel takip soruları. // Govor: vođenje intervjua – otvorena i kritička dodatna pitanja.",
    v: [n('Suggestivfrage', 'f', 'die Suggestivfragen', "leading question // yönlendirici soru // sugestivno pitanje"), n('Interviewpartnerin', 'f', 'die Interviewpartnerinnen', "interviewee (female) // röportaj yapılan kişi (kadın) // sagovornica"), w('auf den Punkt bringen', 'phrase', "to get to the point // sadede gelmek // svesti na suštinu", { id: 'auf-den-punkt-bringen' })],
    r: 'nachhaken ausweichen nachfrage interview',
    x: [
      K('word_categorization', [['offene Frage', ['Wie erklären Sie sich die Kostensteigerung?', 'Was bedeutet das konkret für die Anwohner?']], ['Suggestivfrage', ['Sie geben doch zu, dass das ein Fehler war?', 'Ist es nicht so, dass Sie längst Bescheid wussten?']]]),
      C('appropriate_response', 'Die Interviewpartnerin weicht aus: „Dazu kann ich im Moment nichts sagen.“ Wie haken Sie professionell nach?', ['Verstehe. Können Sie dann wenigstens sagen, bis wann eine Entscheidung fällt?', 'Sie lügen doch!', 'Okay, dann nächste Frage.'], 0),
      R('interactive_conversation', "Interview a (fictional) transport official about cutting the night bus N7. Ask open questions and follow up when she evades. // Gece otobüsünün kaldırılması hakkında (kurgusal) bir yetkiliyle röportaj yapın. // Intervjuišite (izmišljenu) službenicu o ukidanju noćnog autobusa N7.", [
        ['Sprecherin Verkehrsverbund', 'Guten Tag. Ich habe zehn Minuten.', "Good afternoon. I have ten minutes. // İyi günler. On dakikam var. // Dobar dan. Imam deset minuta."],
        LT(['Danke. Warum soll ausgerechnet die N7 gestrichen werden?', 'Warum hassen Sie Nachtarbeiter?', 'Wie ist das Wetter?'], 0),
        ['Sprecherin Verkehrsverbund', 'Die Auslastung liegt bei unter zehn Prozent. Wir müssen sparen.', "Occupancy is below ten per cent. We have to save money. // Doluluk yüzde onun altında. Tasarruf etmemiz gerekiyor. // Popunjenost je ispod deset posto. Moramo štedjeti."],
        LT(['Was sagen Sie den Menschen, die nachts keine Alternative haben?', 'Aha, gut.', 'Zehn Prozent ist doch nichts, oder?'], 0),
        ['Sprecherin Verkehrsverbund', 'Wir prüfen verschiedene Optionen.', "We are examining various options. // Çeşitli seçenekleri inceliyoruz. // Razmatramo različite opcije."],
        LT(['Welche Optionen sind das konkret – etwa ein Rufbus?', 'Danke für das Gespräch.', 'Das glaube ich Ihnen nicht.'], 0),
      ]),
      P('answer_spoken_question', { q: 'Was macht ein gutes Interview aus? Nennen Sie drei Regeln und begründen Sie sie kurz.', model: 'Erstens: offene Fragen stellen, damit die Person wirklich erklären muss. Zweitens: zuhören und nachhaken, wenn jemand ausweicht – die wichtigste Frage ist oft die zweite. Drittens: fair bleiben und keine Suggestivfragen stellen, sonst wirkt das Interview wie ein Verhör.' }),
    ],
  },
  8: {
    i: "Culture: the gloss – the art of irony in journalism. // Kültür: glos – gazetecilikte ironi sanatı. // Kultura: glosa – umjetnost ironije u novinarstvu.",
    c: "Irony in German texts is often signalled only subtly – by exaggeration, false praise or a mismatch of style and topic. Readers from other cultures sometimes take glosses literally. // Almanca metinlerde ironi çoğu zaman ince işaretlerle verilir. // Ironija se u njemačkim tekstovima često signalizira vrlo suptilno.",
    v: [w('ironisch', 'adjective', "ironic // ironik // ironičan"), n('Seitenhieb', 'm', 'die Seitenhiebe', "dig, side swipe // iğneleme, taş // bockanje|žaoka"), w('augenzwinkernd', 'adjective', "tongue-in-cheek // göz kırparak, şakayla // namigujući|u šali")],
    rd: rd('Die Glosse – Kunst der Ironie', 'culture', `
Die Glosse ist die kleinste und vielleicht anspruchsvollste Form des Meinungsjournalismus. Auf wenigen Zeilen nimmt sie ein Thema aufs Korn – meist ein Alltagsärgernis oder eine politische Absurdität – und tut dabei oft so, als meine sie das Gegenteil dessen, was sie sagt. Ihre wichtigsten Werkzeuge sind Ironie, Übertreibung und eine überraschende Pointe am Schluss.

Viele deutschsprachige Zeitungen pflegen eine feste Glossen-Rubrik. Besonders bekannt ist das „Streiflicht“ der Süddeutschen Zeitung, das seit Jahrzehnten links oben auf der ersten Seite erscheint. Als ein Meister der kurzen, bissigen Form gilt Kurt Tucholsky (1890–1935), der in der Weimarer Republik unter mehreren Pseudonymen schrieb.

Ein (fiktives) Beispiel für den Ton einer Glosse: „Endlich hat die Stadt das Problem der Radfahrer gelöst. Sie hat einfach keine Radwege mehr gebaut. Wo kein Radweg ist, kann auch niemand falsch darauf fahren – genial.“

Wer eine Glosse liest, muss die Ironie erkennen. Das gelingt nicht immer: Gerade Leserinnen und Leser, die eine Zeitung nur in Ausschnitten in sozialen Netzwerken sehen, nehmen ironische Texte gelegentlich wörtlich. Die Kunst der Glosse besteht deshalb darin, deutlich genug zu sein, ohne die Pointe zu erklären.`,
      [['aufs Korn nehmen', "to target, make fun of // hedef almak, alaya almak // uzeti na nišan|ismijavati"], ['das Alltagsärgernis', "everyday annoyance // gündelik can sıkıcı şey // svakodnevna smetnja"], ['bissig', "biting, caustic // iğneleyici // zajedljiv"], ['das Pseudonym', "pen name // takma ad // pseudonim"]],
      [
        q('main_idea', 'Was charakterisiert eine Glosse laut Text?', ['ein kurzer, ironischer Meinungstext mit überraschender Pointe', 'ein langer, sachlicher Bericht', 'ein Interview mit Fachleuten'], 0),
        q('specific_information', 'Wo erscheint das „Streiflicht“?', ['links oben auf der ersten Seite der Süddeutschen Zeitung', 'im Sportteil', 'nur online'], 0),
        q('mc_comprehension', 'Was meint die fiktive Beispielglosse wirklich?', ['Sie kritisiert, dass die Stadt keine Radwege baut.', 'Sie lobt die Stadt aufrichtig.', 'Sie fordert ein Fahrradverbot.'], 0),
        TF('Laut Text wird Ironie von allen Lesern sicher erkannt.', false),
      ]),
    x: [
      C('speaker_intention', 'Ein Kollege sagt nach einem chaotischen Meeting: „Na, das war ja wieder hocheffizient.“ Was meint er?', ['Das Meeting war ineffizient.', 'Das Meeting war sehr produktiv.', 'Er will ein weiteres Meeting.'], 0, { audio: 'Na, das war ja wieder hocheffizient.' }),
      W('short_message', "Write a short gloss (80–110 words) about an everyday annoyance (e.g. delayed trains, endless meetings, cookie banners). Use irony, exaggeration and a punchline. // Gündelik bir can sıkıcı durum hakkında kısa bir glos yazın (80–110 sözcük). // Napišite kratku glosu (80–110 riječi) o svakodnevnoj smetnji.", 80, 110, ['vocabulary', 'structure', 'task'],
        'Man muss die Cookie-Banner einfach lieben. Wo sonst wird man täglich so höflich um Erlaubnis gefragt? Früher musste man Websites einfach lesen, ohne vorher eine Entscheidung über 247 „Partner“ zu treffen. Wie langweilig! Heute beginnt jeder Besuch mit einem kleinen Abenteuer: Wo ist der Knopf „Alle ablehnen“? Hinter „Einstellungen“? Unter „Mehr erfahren“? Oder gibt es ihn gar nicht? Fortgeschrittene Nutzer trainieren so ganz nebenbei Geduld, Konzentration und Fingerfertigkeit. Man sollte Cookie-Banner eigentlich als Gehirnjogging von der Krankenkasse bezahlen lassen.',
        ["ironic tone // ironik ton // ironičan ton", "exaggeration // abartı // pretjerivanje", "punchline at the end // sonda vurucu cümle // poenta na kraju"]),
    ],
  },
  9: {
    i: "Writing: a commentary with a clear position. // Yazma: net bir tutumu olan bir yorum. // Pisanje: komentar s jasnim stavom.",
    g: ['de-g-ellipsis-headlines', "A commentary needs a short, pointed headline (ellipsis!) and a full-sentence body. // Yorum kısa, vurucu bir başlık (eksiltili!) ve tam cümlelerden oluşan bir gövde ister. // Komentar treba kratak, oštar naslov (elipsa!) i tijelo u punim rečenicama.",
      [['Nachtbus weg, Problem gelöst?', "Night bus gone, problem solved? // Gece otobüsü gitti, sorun çözüldü mü? // Noćni autobus ukinut, problem riješen?"]]],
    v: [w('zugespitzt', 'adjective', "pointed, sharpened // keskinleştirilmiş // zaoštren"), n('Schlusspointe', 'f', 'die Schlusspointen', "final punchline // son vurucu cümle // završna poenta")],
    r: 'kommentar stellung-beziehen these-kommentar pointiert ueberzeichnen kurzsichtig',
    x: [
      W('argument', "Write a commentary (180–230 words) on the planned cut of the night bus N7 (lesson 6, fictional). Elliptical headline, clear thesis, acknowledge a counter-argument, give reasons and a concrete demand, end with a pointed sentence. Label: 'fiktiver Kommentar'. // N7 gece otobüsünün kaldırılması hakkında bir yorum yazın (180–230 sözcük). // Napišite komentar (180–230 riječi) o planiranom ukidanju noćnog autobusa N7.", 180, 230, ['structure', 'coherence', 'vocabulary', 'grammar', 'task'],
        '(Fiktiver Kommentar)\n\nNachtbus weg, Problem gelöst?\n\nDer Verkehrsverbund will die Nachtlinie N7 streichen. Die Begründung klingt vernünftig: Der Bus ist selten voll, jede Fahrt kostet Geld. Doch wer öffentlichen Nahverkehr nur nach Auslastung bewertet, hat seinen Zweck nicht verstanden.\n\nZugegeben: Zehn Prozent Auslastung sind wenig, und auch ein Verkehrsverbund muss mit seinem Budget haushalten. Aber wer nachts mit der N7 fährt, tut das selten zum Vergnügen. Es sind Pflegekräfte, Reinigungskräfte, Bäcker – Menschen, deren Arbeit die Stadt am Laufen hält und die sich ein Taxi nicht leisten können. Für sie ist der Bus keine Annehmlichkeit, sondern die Voraussetzung, ihren Job überhaupt ausüben zu können.\n\nStatt die Linie ersatzlos zu streichen, sollte der Verbund günstigere Alternativen ernsthaft prüfen: kleinere Fahrzeuge, einen Rufbus, eine Beteiligung der großen Arbeitgeber wie des Flughafens. Das kostet Planung, aber deutlich weniger als der Schaden, wenn Menschen ihre Stelle aufgeben müssen.\n\nEine Stadt, die nachts funktionieren will, braucht Menschen, die nachts arbeiten. Und diese Menschen brauchen einen Weg nach Hause.',
        ["elliptical headline // eksiltili başlık // eliptični naslov", "clear thesis // net tez // jasna teza", "counter-argument acknowledged // karşı argüman kabul edildi // priznat protuargument", "concrete demand // somut talep // konkretan zahtjev", "pointed ending // vurucu son // poentiran kraj"]),
      O('word_ordering', 'Bilden Sie eine Schlagzeile.', 'Nachtbus || vor || dem || Aus'),
    ],
  },
  10: {
    i: "Review: features, commentary, gloss and ellipsis. // Tekrar: röportaj, yorum, glos ve eksiltili anlatım. // Ponavljanje: reportaža, komentar, glosa i elipsa.",
    g: ['de-g-ellipsis-headlines', "Headlines: no articles, no auxiliaries; spoken German: only the new information. In running formal text use full sentences. // Başlıklarda ve konuşmada eksiltili anlatım; resmî metinde tam cümle. // Elipsa u naslovima i govoru; u formalnom tekstu pune rečenice.",
      [['Wahl verschoben – Gericht prüft Beschwerde', "Election postponed – court examines complaint // Seçim ertelendi – mahkeme şikâyeti inceliyor // Izbori odgođeni – sud razmatra žalbu"]]],
    r: 'kolumne meinungsbeitrag szenischer-einstieg stellung-beziehen pointiert satire triage anschaulich telegrammstil ellipse these-kommentar suggestivfrage o-ton ironisch seitenhieb augenzwinkernd',
    x: [
      I('sentence_transformation', 'Vollständiger Satz: Neue Brücke eröffnet', ['Die neue Brücke ist eröffnet worden.', 'Die neue Brücke wurde eröffnet.', 'Eine neue Brücke ist eröffnet worden.', 'Eine neue Brücke wurde eröffnet.']),
      I('sentence_transformation', 'Schlagzeile: Der Bürgermeister hat erklärt: „Ich trete nicht zurück.“', ['Bürgermeister: „Ich trete nicht zurück“', 'Bürgermeister: „Ich trete nicht zurück.“']),
      M('definition_matching', [['die Suggestivfrage', 'Frage, die die Antwort schon nahelegt'], ['der O-Ton', 'Originalaufnahme einer Person im Radio'], ['der Seitenhieb', 'kleine, spitze Kritik nebenbei'], ['die Satire', 'Kritik durch Übertreibung und Spott']]),
      C('correct_sentence_selection', 'Welcher Satz gehört in eine Reportage, nicht in eine Nachricht?', ['Um 4.15 Uhr isst sie zum ersten Mal etwas: einen Apfel, im Stehen.', 'Der Stadtrat hat am Dienstag den Haushalt beschlossen.', 'Die Polizei ermittelt.'], 0),
      C('synonym_selection', 'Welches Wort passt am besten zu „augenzwinkernd“?', ['nicht ganz ernst gemeint', 'streng', 'traurig'], 0),
    ],
  },
};
