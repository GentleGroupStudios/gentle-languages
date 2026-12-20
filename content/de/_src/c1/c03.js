const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Phrases for summaries: Der Text behandelt …, Die Autorin geht der Frage nach …, Abschließend … // Özet kalıpları: Der Text behandelt …, Die Autorin geht der Frage nach … // Fraze za sažetke: Der Text behandelt …, Die Autorin geht der Frage nach …",
    v: [
      vb('thematisieren', 'thematisiert|thematisierte|hat thematisiert', "to address, make a topic of // konu edinmek // tematizovati|obraditi"),
      w('sich befassen mit', 'phrase', "to deal with // ile ilgilenmek, ele almak // baviti se"),
      n('Kernaussage', 'f', 'die Kernaussagen', "key statement, core message // ana mesaj // ključna poruka|srž"),
      w('eingehen auf', 'phrase', "to go into, address (a point) // (bir noktaya) değinmek // osvrnuti se na", { id: 'eingehen-auf-punkt' }),
      vb('resümieren', 'resümiert|resümierte|hat resümiert', "to sum up // özetlemek // rezimirati", { reg: 'formal' }),
      n('Quintessenz', 'f', 'die Quintessenzen', "quintessence, gist // öz, ana fikir // suština|kvintesencija"),
      w('auf den Punkt bringen', 'phrase', "to put in a nutshell // özetle söylemek // svesti na suštinu"),
      vb('veranschaulichen', 'veranschaulicht|veranschaulichte|hat veranschaulicht', "to illustrate // somutlaştırmak // ilustrovati|predočiti"),
      w('eingangs erwähnt', 'phrase', "mentioned at the beginning // başta değinilen // na početku spomenut"),
      w('im Wesentlichen', 'phrase', "essentially, in essence // esas olarak // u suštini"),
    ],
    s: [
      s('Der Artikel befasst sich mit der Frage, warum Reparaturen wieder beliebter werden.', "The article deals with the question of why repairs are becoming more popular again. // Makale onarımların neden yeniden rağbet gördüğü sorusunu ele alıyor. // Članak se bavi pitanjem zašto popravci ponovo postaju popularniji.", 'befasst'),
      s('Die Autorin veranschaulicht ihre These an zwei Beispielen aus dem Alltag.', "The author illustrates her thesis with two everyday examples. // Yazar tezini gündelik hayattan iki örnekle somutlaştırıyor. // Autorica ilustruje svoju tezu dvama primjerima iz svakodnevice.", 'veranschaulicht'),
    ],
    x: [
      K('word_categorization', [['Einstieg in die Zusammenfassung', ['Der Text behandelt …', 'Der Artikel befasst sich mit …', 'Im Mittelpunkt steht …']], ['Wiedergabe des Inhalts', ['Die Autorin geht zunächst auf … ein.', 'Sie veranschaulicht dies an …']], ['Schluss', ['Abschließend resümiert sie, …', 'Die Quintessenz lautet: …']]]),
      C('vocabulary_in_context', 'Kurz gesagt, die ___ des Textes lautet: Reparieren schont Ressourcen.', ['Kernaussage', 'Kernzeit', 'Kernfrage'], 0),
      M('definition_matching', [['thematisieren', 'zum Thema machen'], ['resümieren', 'kurz zusammenfassen'], ['veranschaulichen', 'mit Beispielen deutlich machen'], ['auf den Punkt bringen', 'kurz und klar das Wichtigste sagen']]),
      C('synonym_selection', '„im Wesentlichen“ bedeutet:', ['in der Hauptsache', 'im Einzelnen', 'im Gegenteil'], 0),
    ],
  },
  2: {
    i: "Reading: recognising the key statements of an article about repair cafés. // Okuma: tamir kafeleri hakkındaki bir makalenin ana fikirlerini tanımak. // Čitanje: prepoznavanje ključnih tvrdnji članka o kafeima za popravke.",
    v: [n('Reparaturcafé', 'n', 'die Reparaturcafés', "repair café // tamir kafe // kafić za popravke"), n('Wegwerfgesellschaft', 'f', '(kein Plural)', "throwaway society // tüket-at toplumu // društvo bacanja"), w('ehrenamtlich tätig', 'phrase', "working as a volunteer // gönüllü çalışan // volonterski angažovan")],
    r: 'kernaussage nachhaltigkeit',
    rd: rd('Schrauben statt wegwerfen', 'article', `
Samstagnachmittag in einem Gemeindezentrum: Auf langen Tischen liegen ein Toaster, eine Nähmaschine, ein Fahrradlicht. Daneben sitzen Menschen, die nicht wissen, warum ihre Geräte nicht mehr funktionieren – und solche, die es herausfinden wollen. Reparaturcafés gibt es inzwischen in vielen Städten und Dörfern im deutschsprachigen Raum. Die Idee ist einfach: Ehrenamtlich tätige Helferinnen und Helfer reparieren gemeinsam mit den Besitzern kaputte Gegenstände, kostenlos oder gegen eine Spende.

Hinter diesem Trend steht mehr als Sparsamkeit. Viele Besucher berichten, sie hätten genug von der Wegwerfgesellschaft. Ein Gerät, das nach wenigen Jahren im Müll landet, empfinden sie als Verschwendung von Rohstoffen und Energie. Hinzu kommt ein Gefühl, das in einer hochtechnisierten Welt selten geworden ist: zu verstehen, wie etwas funktioniert.

Allerdings stoßen die Reparaturcafés auch an Grenzen. Manche Geräte sind verklebt statt verschraubt, Ersatzteile sind schwer erhältlich oder teurer als ein Neugerät. Hier sind die Hersteller gefragt. Die Europäische Union hat in den vergangenen Jahren Regeln beschlossen, die Reparaturen erleichtern sollen – etwa zur Verfügbarkeit von Ersatzteilen bei bestimmten Haushaltsgeräten. Wie wirksam diese Regeln in der Praxis sind, wird sich erst noch zeigen.

Letztlich, so der Tenor vieler Engagierter, gehe es um eine Haltung: Dinge wertzuschätzen, statt sie als Wegwerfware zu betrachten. Derartige Haltungen ändern sich nicht über Nacht. Doch jeder reparierte Toaster ist ein kleiner Schritt.`,
      [['die Sparsamkeit', "thrift // tutumluluk // štedljivost"], ['an Grenzen stoßen', "to reach limits // sınırlara dayanmak // naići na granice"], ['verklebt', "glued // yapıştırılmış // zalijepljen"], ['erhältlich', "available // bulunabilir // dostupan"], ['der Tenor', "gist, general tenor // genel ton, ana fikir // osnovni ton|smisao"]],
      [
        q('main_idea', 'Welche Kernaussage trifft den Text am besten?', ['Reparaturcafés stehen für eine Haltung gegen die Wegwerfgesellschaft, stoßen aber an technische Grenzen.', 'Reparaturcafés sind ein Geschäftsmodell für Handwerker.', 'Die EU hat Reparaturcafés verboten.'], 0),
        q('specific_information', 'Welche Motive der Besucher nennt der Text?', ['Ablehnung der Wegwerfgesellschaft und der Wunsch zu verstehen, wie etwas funktioniert', 'nur Geld sparen', 'neue Leute kennenlernen'], 0),
        q('mc_comprehension', 'Wo sieht der Text die Hersteller in der Pflicht?', ['Geräte reparierbar bauen und Ersatzteile verfügbar machen', 'Reparaturcafés finanzieren', 'Geräte billiger machen'], 0),
        TF('Laut Text ist bereits erwiesen, dass die EU-Regeln in der Praxis sehr wirksam sind.', false),
        q('contextual_vocabulary', 'Worauf bezieht sich „Derartige Haltungen“?', ['Dinge wertzuschätzen, statt sie wegzuwerfen', 'auf Reparaturen von Toastern', 'auf die Regeln der EU'], 0),
      ]),
    x: [
      M('match_headings', [['Absatz 1', 'So funktioniert ein Reparaturcafé'], ['Absatz 2', 'Motive der Besucher'], ['Absatz 3', 'Grenzen und politische Regeln'], ['Absatz 4', 'Eine Frage der Haltung']]),
      C('missing_paragraph', 'Welcher Satz würde am besten an das Ende von Absatz 3 passen?', ['Bis dahin bleibt Improvisation gefragt.', 'Der Toaster war übrigens rot.', 'Samstagnachmittag ist ein guter Termin.'], 0),
    ],
  },
  3: {
    i: "Linking sentences: dieser, jener, Letzterer, derartig, hierbei. // Cümleleri bağlamak: dieser, jener, Letzterer, derartig, hierbei. // Povezivanje rečenica: dieser, jener, Letzterer, derartig, hierbei.",
    g: ['de-g-textual-cohesion', "dieser (just mentioned), jener (formal: that), Ersterer/Letzterer (the former/the latter), derartig/solch (such), hierbei/hierzu/hierfür (formal pronominal adverbs). // Gönderim sözcükleri ve resmî edat zarfları. // Riječi za upućivanje i formalni zamjenički prilozi.",
      [['Untersucht wurden Kinder und Erwachsene; Letztere reagierten deutlich langsamer.', "Children and adults were studied; the latter reacted much more slowly. // Çocuklar ve yetişkinler incelendi; ikinciler belirgin biçimde daha yavaş tepki verdi. // Ispitivana su djeca i odrasli; potonji su reagovali znatno sporije."]]],
    v: [w('Ersterer', 'pronoun', "the former // ilki // prvi (od dvojice)"), w('Letzterer', 'pronoun', "the latter // sonuncusu // potonji|drugi"), w('derartig', 'adjective', "such, of this kind // bu tür // takav|ovakav"), w('hierbei', 'adverb', "in doing so, here // bu sırada, bu konuda // pri tome")],
    x: [
      Z('multiple_blanks', 'Zur Wahl standen ein Bus und ein Zug. ___ war billiger, ___ schneller.', [['Ersterer', ['Ersterer', 'Erstere', 'Ersteres']], ['Letzterer', ['Letzterer', 'Letztere', 'Letzteres']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Derartige Probleme lassen sich vermeiden.', 'Derartig Probleme lassen sich vermeiden.', 'Derartiges Probleme lassen sich vermeiden.'], 0),
      Z('fill_blank', 'Die Interviews wurden aufgezeichnet. ___ wurde streng auf Datenschutz geachtet.', [['Hierbei', ['Hierbei', 'Hierher', 'Wobei']]]),
      I('sentence_transformation', 'Verbinden Sie mit „Letzteres“: Man unterscheidet Kurzzeit- und Langzeitgedächtnis. Das Langzeitgedächtnis speichert Informationen dauerhaft.', ['Man unterscheidet Kurzzeit- und Langzeitgedächtnis. Letzteres speichert Informationen dauerhaft.', 'Man unterscheidet Kurzzeit- und Langzeitgedächtnis; Letzteres speichert Informationen dauerhaft.']),
    ],
  },
  4: {
    i: "Writing: summarising a newspaper article in about 100 words. // Yazma: bir gazete makalesini yaklaşık 100 sözcükte özetlemek. // Pisanje: sažetak novinskog članka u oko 100 riječi.",
    g: ['de-g-textual-cohesion', "A summary needs cohesion: refer back with dieser/hierbei, mark steps with zunächst – darüber hinaus – abschließend, and report views with Konjunktiv I. // Bir özet bağdaşıklık ister. // Sažetak traži koheziju.",
      [['Zunächst beschreibt der Autor das Problem; darüber hinaus nennt er mögliche Lösungen.', "First the author describes the problem; in addition, he names possible solutions. // Önce yazar sorunu tanımlıyor; ayrıca olası çözümleri sayıyor. // Autor najprije opisuje problem; osim toga navodi moguća rješenja."]]],
    v: [n('Kurzfassung', 'f', 'die Kurzfassungen', "short version, summary // kısa versiyon // kratka verzija|sažetak")],
    r: 'kernaussage thematisieren veranschaulichen',
    x: [
      W('summarization', "Summarise the article 'Schrauben statt wegwerfen' (lesson 2) in 90–120 words. Do not copy sentences; start with author/title/topic, give the key statements in a logical order, use at least two cohesion devices (dieser, hierbei, Letzterer …) and one sentence in Konjunktiv I. No personal opinion. // 'Schrauben statt wegwerfen' makalesini (2. ders) 90–120 sözcükte özetleyin. Cümle kopyalamayın; başlık/konuyla başlayın, ana fikirleri mantıklı sırayla verin, en az iki bağdaşıklık aracı ve bir Konjunktiv I cümlesi kullanın. Kişisel görüş yok. // Sažmite članak 'Schrauben statt wegwerfen' (lekcija 2) u 90–120 riječi. Ne prepisujte rečenice; počnite naslovom/temom, navedite ključne tvrdnje logičnim redom, koristite barem dva sredstva kohezije i jednu rečenicu u Konjunktivu I. Bez ličnog mišljenja.", 90, 120, ['task', 'coherence', 'vocabulary', 'grammar'],
        'Der Artikel „Schrauben statt wegwerfen“ befasst sich mit Reparaturcafés, in denen Ehrenamtliche gemeinsam mit Besitzern defekte Geräte instand setzen. Zunächst beschreibt der Text dieses Konzept am Beispiel eines Samstagnachmittags. Anschließend geht er auf die Motive der Besucher ein: Viele lehnten die Wegwerfgesellschaft ab und wollten verstehen, wie ihre Geräte funktionierten. Darüber hinaus thematisiert der Artikel die Grenzen derartiger Initiativen, etwa verklebte Bauteile und fehlende Ersatzteile. Hierbei sieht er vor allem die Hersteller in der Verantwortung und verweist auf neue EU-Regeln, deren Wirksamkeit noch offen sei. Abschließend resümiert der Text, es gehe letztlich um eine Haltung der Wertschätzung gegenüber Dingen.',
        ["title, topic and text type in the first sentence // ilk cümlede başlık, konu ve metin türü // naslov, tema i vrsta teksta u prvoj rečenici", "no quotations copied // kopyalanmış cümle yok // nema prepisanih rečenica", "connectors for the order of ideas // fikir sırası için bağlaçlar // veznici za redoslijed ideja", "no personal opinion // kişisel görüş yok // bez ličnog mišljenja"]),
      K('word_categorization', [['gehört in eine Zusammenfassung', ['Hauptthema', 'Kernaussagen', 'Ergebnis des Textes']], ['gehört nicht hinein', ['eigene Meinung', 'wörtliche Zitate ganzer Absätze', 'Nebensächliche Details wie die Farbe des Toasters']]]),
    ],
  },
  5: {
    i: "Theme and rheme: what comes first in a German sentence and why. // Tema ve rema: Almanca bir cümlede neyin önce geldiği ve nedeni. // Tema i rema: šta dolazi prvo u njemačkoj rečenici i zašto.",
    g: ['de-g-textual-cohesion', "Known information first (Vorfeld), new and important information last. The rheme of one sentence often becomes the theme of the next. // Bilinen bilgi başta, yeni bilgi sonda. // Poznata informacija naprijed, nova na kraju.",
      [['Die Firma entwickelte einen neuen Akku. Diesen Akku testete sie zwei Jahre lang.', "The company developed a new battery. It tested this battery for two years. // Şirket yeni bir pil geliştirdi. Bu pili iki yıl boyunca test etti. // Firma je razvila novu bateriju. Tu bateriju testirala je dvije godine."]]],
    v: [n('Informationsstruktur', 'f', 'die Informationsstrukturen', "information structure // bilgi yapısı // informaciona struktura", { reg: 'technical' }), w('anknüpfen an', 'phrase', "to link to, follow on from // -e bağlanmak // nadovezati se na")],
    s: [s('Ein guter Satz knüpft an das an, was der Leser bereits weiß.', "A good sentence links to what the reader already knows. // İyi bir cümle okurun zaten bildiğine bağlanır. // Dobra rečenica nadovezuje se na ono što čitalac već zna.", 'knüpft')],
    x: [
      C('correct_sentence_selection', 'Kontext: „Im Jahr 2022 gründete Mira ein Start-up.“ Welcher Folgesatz knüpft am besten an?', ['Dieses Start-up entwickelt Software für Arztpraxen.', 'Software für Arztpraxen entwickelt ein Start-up dieses.', 'Arztpraxen bekommen Software, die ein Start-up entwickelt, nämlich dieses.'], 0),
      O('word_ordering', 'Bilden Sie einen Satz, der an „…ein neues Medikament“ anknüpft (Thema zuerst).', 'Dieses || Medikament || wird || zurzeit || an || 300 || Patienten || getestet'),
      O('sentence_ordering', 'Bringen Sie die Sätze in die kohärente Reihenfolge.', 'In vielen Städten fehlen bezahlbare Wohnungen. || Dieser Mangel trifft vor allem junge Familien. || Für sie wird es immer schwieriger, in der Nähe ihres Arbeitsplatzes zu wohnen. || Hierdurch verlängern sich Pendelwege.', { unit: 'sentence' }),
      I('sentence_transformation', 'Stellen Sie die bekannte Information (das Ergebnis) an den Anfang: Eine Befragung von 500 Eltern ergab dieses Ergebnis.', ['Dieses Ergebnis ergab eine Befragung von 500 Eltern.']),
    ],
  },
  6: {
    i: "Listening: a lecture extract on the forgetting curve – and how to summarise it. // Dinleme: unutma eğrisi üzerine bir ders kesiti ve nasıl özetleneceği. // Slušanje: odlomak predavanja o krivulji zaboravljanja i kako ga sažeti.",
    v: [n('Vorlesung', 'f', 'die Vorlesungen', "lecture (university) // (üniversite) ders, konferans // predavanje", { id: 'vorlesung-uni' }), n('Vergessenskurve', 'f', 'die Vergessenskurven', "forgetting curve // unutma eğrisi // krivulja zaboravljanja"), vb('mitschreiben', 'schreibt mit|schrieb mit|hat mitgeschrieben', "to take notes // not almak // pisati bilješke")],
    r: 'kernaussage im-wesentlichen',
    d: dl("Eine Vorlesung zusammenfassen // Bir dersi özetlemek // Sažimanje predavanja", "An extract from an introductory psychology lecture, followed by two students comparing notes. // Giriş düzeyi bir psikoloji dersinden bir bölüm; ardından iki öğrenci notlarını karşılaştırıyor. // Odlomak iz uvodnog predavanja iz psihologije, nakon čega dvoje studenata upoređuje bilješke.", [
      ['Professorin', 'Schon im 19. Jahrhundert untersuchte der Psychologe Hermann Ebbinghaus, wie schnell wir Gelerntes vergessen. Er lernte dazu Reihen sinnloser Silben auswendig und prüfte später, wie viel er noch wusste.', "As early as the 19th century, the psychologist Hermann Ebbinghaus studied how quickly we forget what we have learned. To do this, he memorised series of nonsense syllables and later tested how much he still knew. // Daha 19. yüzyılda psikolog Hermann Ebbinghaus öğrendiklerimizi ne kadar hızlı unuttuğumuzu inceledi. Bunun için anlamsız hece dizilerini ezberledi ve sonra ne kadarını hâlâ bildiğini test etti. // Već u 19. stoljeću psiholog Hermann Ebbinghaus istraživao je koliko brzo zaboravljamo naučeno. U tu svrhu učio je napamet nizove besmislenih slogova i kasnije provjeravao koliko još zna."],
      ['Professorin', 'Das Ergebnis ist die sogenannte Vergessenskurve: Ein großer Teil geht in den ersten Stunden und Tagen verloren, danach verlangsamt sich das Vergessen. Wer allerdings in Abständen wiederholt, flacht diese Kurve deutlich ab. Hierauf beruhen viele Lern-Apps.', "The result is the so-called forgetting curve: a large part is lost in the first hours and days, after which forgetting slows down. But anyone who revises at intervals flattens this curve considerably. Many learning apps are based on this. // Sonuç, unutma eğrisi denen şeydir: Büyük bir kısım ilk saatlerde ve günlerde kaybolur, sonra unutma yavaşlar. Ancak aralıklarla tekrar eden kişi bu eğriyi belirgin biçimde düzleştirir. Birçok öğrenme uygulaması buna dayanır. // Rezultat je takozvana krivulja zaboravljanja: velik dio se izgubi u prvim satima i danima, a onda se zaboravljanje usporava. Ko, međutim, ponavlja u razmacima, znatno izravnava tu krivulju. Na tome se zasnivaju mnoge aplikacije za učenje."],
      ['Jonas', 'Hast du mitgeschrieben? Ich hab nur „Ebbinghaus – Silben – Kurve“ auf dem Zettel.', "Did you take notes? I've only got 'Ebbinghaus – syllables – curve' on my sheet. // Not aldın mı? Benim kâğıdımda sadece 'Ebbinghaus – heceler – eğri' var. // Jesi li pisala bilješke? Ja na papiru imam samo 'Ebbinghaus – slogovi – krivulja'."],
      ['Aylin', 'Im Wesentlichen ging es um drei Punkte: Wir vergessen am Anfang am schnellsten, danach langsamer, und Wiederholen in Abständen hilft. Die Kernaussage für uns: lieber regelmäßig kurz lernen als einmal lang.', "Essentially it was about three points: we forget fastest at the beginning, more slowly later, and spaced repetition helps. The key message for us: better to study briefly and regularly than once for a long time. // Esasen üç nokta vardı: Başta en hızlı unutuyoruz, sonra daha yavaş ve aralıklı tekrar yardımcı oluyor. Bizim için ana mesaj: Bir kerede uzun değil, düzenli ve kısa çalışmak. // U suštini su bile tri tačke: najbrže zaboravljamo na početku, kasnije sporije, a ponavljanje u razmacima pomaže. Ključna poruka za nas: bolje redovno kratko učiti nego jednom dugo."],
    ]),
    x: [
      C('extended_listening', 'Wie ging Ebbinghaus vor?', ['Er lernte sinnlose Silben und prüfte später, wie viel er noch wusste.', 'Er befragte Studierende nach ihren Lernzeiten.', 'Er maß Gehirnströme.'], 0),
      C('extended_listening', 'Was beschreibt die Vergessenskurve?', ['Am Anfang wird schnell vergessen, später langsamer.', 'Man vergisst gleichmäßig jeden Tag gleich viel.', 'Man vergisst nichts, wenn man müde ist.'], 0),
      Z('listen_complete', 'Wer allerdings in Abständen wiederholt, ___ diese Kurve deutlich ___.', ['flacht', 'ab'], null, { audio: 'Wer allerdings in Abständen wiederholt, flacht diese Kurve deutlich ab.' }),
      C('speaker_intention', 'Was macht Aylin in ihrer Antwort?', ['Sie fasst die Vorlesung in drei Punkten und einer Kernaussage zusammen.', 'Sie kritisiert die Professorin.', 'Sie erzählt von ihrem Wochenende.'], 0),
    ],
  },
  7: {
    i: "Condensing and cutting: vocabulary for making texts shorter. // Yoğunlaştırma ve kısaltma: metinleri kısaltmak için sözcükler. // Sažimanje i skraćivanje: vokabular za kraće tekstove.",
    v: [
      vb('verdichten', 'verdichtet|verdichtete|hat verdichtet', "to condense // yoğunlaştırmak // zgusnuti|sažeti"),
      vb('straffen', 'strafft|straffte|hat gestrafft', "to tighten, streamline (a text) // sıkılaştırmak, toparlamak // skratiti|zategnuti (tekst)"),
      vb('weglassen', 'lässt weg|ließ weg|hat weggelassen', "to leave out // çıkarmak, atlamak // izostaviti"),
      n('Redundanz', 'f', 'die Redundanzen', "redundancy // gereksiz tekrar // redundancija|suvišnost"),
      w('nebensächlich', 'adjective', "secondary, incidental // önemsiz, ikincil // sporedan"),
      w('ausschweifend', 'adjective', "rambling, long-winded // ayrıntıya boğan // razvučen|opširan"),
      w('prägnant', 'adjective', "concise, succinct // öz, kısa ve net // sažet|jezgrovit"),
      vb('raffen', 'rafft|raffte|hat gerafft', "to compress (a text or story) // toparlamak, kısaltmak // zgusnuti (tekst)"),
    ],
    s: [s('Streichen Sie alles Nebensächliche und formulieren Sie prägnant.', "Delete everything secondary and phrase things concisely. // Önemsiz olan her şeyi silin ve öz bir biçimde yazın. // Izbrišite sve sporedno i formulišite jezgrovito.", 'prägnant')],
    x: [
      C('antonym_selection', 'Gegenteil von „prägnant“:', ['ausschweifend', 'knapp', 'treffend'], 0),
      K('word_categorization', [['Text kürzen', ['straffen', 'verdichten', 'weglassen', 'raffen']], ['Text verlängern', ['ausführen', 'ergänzen', 'ausschmücken']]]),
      W('text_correction', "Shorten the paragraph to about half its length. Remove redundancies, keep the key statement. // Paragrafı yaklaşık yarıya indirin. Tekrarları çıkarın, ana fikri koruyun. // Skratite pasus na otprilike pola. Uklonite suvišnosti, zadržite ključnu tvrdnju.", 25, 45, ['clarity', 'task'],
        'Lernende vergessen neuen Stoff anfangs sehr schnell. Wer jedoch in wachsenden Abständen wiederholt, behält deutlich mehr. Kurze, regelmäßige Lerneinheiten sind daher wirksamer als lange, seltene.',
        ["key statement kept // ana fikir korundu // ključna tvrdnja zadržana", "no repetition // tekrar yok // bez ponavljanja"],
        { source: 'Es ist eine Tatsache, dass Menschen, die etwas Neues lernen, dieses Neue am Anfang ganz besonders schnell und rasch wieder vergessen, was man ja auch selbst kennt. Wenn man aber den Lernstoff immer wieder wiederholt, und zwar in Abständen, die immer größer werden, dann behält man im Großen und Ganzen deutlich mehr. Deshalb und aus diesem Grund kann man sagen, dass kurze Lerneinheiten, die man regelmäßig macht, insgesamt wirksamer sind als lange Lerneinheiten, die man nur selten macht.' }),
    ],
  },
  8: {
    i: "Speaking: summarising orally – a text, a talk or a meeting in one minute. // Konuşma: bir metni, konuşmayı ya da toplantıyı bir dakikada sözlü özetlemek. // Govor: usmeno sažimanje teksta, izlaganja ili sastanka za jednu minutu.",
    v: [w('kurz gesagt', 'phrase', "in short // kısacası // ukratko"), w('unterm Strich', 'phrase', "all in all, at the end of the day // sonuç olarak // na kraju krajeva|sve u svemu", { reg: 'colloquial' })],
    r: 'im-wesentlichen auf-den-punkt-bringen kernaussage quintessenz',
    x: [
      P('presentation', { q: 'Fassen Sie den Artikel „Schrauben statt wegwerfen“ mündlich in etwa einer Minute zusammen: Thema, drei Kernaussagen, Schluss.', model: 'In dem Artikel geht es um Reparaturcafés, also Treffpunkte, an denen Ehrenamtliche zusammen mit den Besitzern kaputte Geräte reparieren. Im Wesentlichen macht der Text drei Punkte: Erstens wollen viele Besucher nicht mehr Teil der Wegwerfgesellschaft sein. Zweitens geht es ihnen auch darum zu verstehen, wie Technik funktioniert. Drittens stoßen die Cafés an Grenzen, weil Geräte verklebt sind oder Ersatzteile fehlen – hier sieht der Autor die Hersteller und die Politik gefordert. Unterm Strich lautet die Quintessenz: Es geht um eine Haltung der Wertschätzung gegenüber Dingen.' }),
      C('appropriate_response', 'Ihr Chef fragt nach einer langen Besprechung: „Was ist denn nun rausgekommen?“ Wie beginnen Sie?', ['Kurz gesagt: Wir verschieben den Start um zwei Wochen, weil die Tests noch nicht abgeschlossen sind.', 'Also, zuerst hat Frau Weber etwas über das Wetter gesagt, dann …', 'Das war eine Besprechung.'], 0),
      P('read_aloud', { text: 'Kurz gesagt: Die Studie zeigt, dass regelmäßiges Wiederholen wirksamer ist als langes Pauken. Unterm Strich lohnt es sich also, jeden Tag ein wenig zu lernen.' }),
    ],
  },
  9: {
    i: "Writing: a summary followed by a reasoned personal statement. // Yazma: özet ve ardından gerekçeli kişisel görüş. // Pisanje: sažetak praćen argumentovanim ličnim stavom.",
    g: ['de-g-textual-cohesion', "Mark the switch from summary to opinion clearly (Abschließend möchte ich … Stellung nehmen) and link arguments with demgegenüber, darüber hinaus, folglich. // Özetten görüşe geçişi açıkça belirtin. // Jasno označite prelaz sa sažetka na mišljenje.",
      [['Demgegenüber halte ich die Rolle der Hersteller für entscheidend.', "By contrast, I consider the role of the manufacturers to be decisive. // Buna karşılık üreticilerin rolünü belirleyici buluyorum. // Nasuprot tome, ulogu proizvođača smatram presudnom."]]],
    v: [w('Stellung nehmen zu', 'phrase', "to comment on, take a position // görüş bildirmek // zauzeti stav o"), w('demgegenüber', 'adverb', "in contrast, on the other hand // buna karşılık // nasuprot tome")],
    r: 'resuemieren thematisieren hierbei derartig',
    x: [
      W('essay', "Read the (fictional) short text and write (1) a summary of 70–90 words and (2) a statement of 90–120 words. Mark the transition clearly. Text: 'Eine Stadt (fiktiv) plant, ihre Innenstadt ab 2027 für Autos zu sperren. Befürworter versprechen bessere Luft und mehr Platz für Cafés, Bäume und Fahrräder. Händler befürchten dagegen, dass Kundschaft aus dem Umland ausbleibt. Die Stadt will Park-and-Ride-Plätze am Stadtrand bauen und Busse häufiger fahren lassen.' // (Kurgusal) kısa metni okuyun ve (1) 70–90 sözcüklük bir özet, (2) 90–120 sözcüklük bir görüş yazın. Geçişi açıkça belirtin. // Pročitajte (izmišljeni) kratki tekst i napišite (1) sažetak od 70–90 riječi i (2) stav od 90–120 riječi. Jasno označite prelaz.", 160, 210, ['structure', 'coherence', 'task', 'vocabulary', 'grammar'],
        'Der Text befasst sich mit dem Plan einer (fiktiven) Stadt, ihre Innenstadt ab 2027 für Autos zu sperren. Zunächst werden die Argumente der Befürworter genannt: bessere Luft sowie mehr Raum für Cafés, Bäume und Radverkehr. Demgegenüber befürchten Händler, Kundschaft aus dem Umland könne ausbleiben. Abschließend erwähnt der Text die geplanten Gegenmaßnahmen, nämlich Park-and-Ride-Plätze und einen dichteren Bustakt.\n\nIm Folgenden möchte ich zu dem Vorhaben Stellung nehmen. Grundsätzlich halte ich eine autofreie Innenstadt für sinnvoll, da sie die Aufenthaltsqualität deutlich erhöht. Die Sorgen der Händler sind allerdings ernst zu nehmen. Entscheidend ist meiner Ansicht nach, dass die Alternativen bereitstehen, bevor die Sperrung beginnt: Wer aus dem Umland kommt, muss bequem und günstig in die Stadt gelangen. Hierfür reichen zusätzliche Parkplätze allein nicht aus; nötig wären auch Lieferdienste für schwere Einkäufe. Gelingt dies, kann die Innenstadt folglich sogar mehr Menschen anziehen als bisher.',
        ["summary neutral, statement personal // özet tarafsız, görüş kişisel // sažetak neutralan, stav lični", "transition sentence // geçiş cümlesi // prijelazna rečenica", "4+ cohesion devices // 4+ bağdaşıklık aracı // 4+ sredstva kohezije"]),
      C('correct_sentence_selection', 'Welcher Satz leitet am besten von der Zusammenfassung zur Stellungnahme über?', ['Im Folgenden möchte ich zu dem Vorhaben Stellung nehmen.', 'Der Text hat vier Sätze.', 'Abschließend fasse ich den Text zusammen.'], 0),
    ],
  },
  10: {
    i: "Review: summarising and textual cohesion. // Tekrar: özetleme ve metin bağdaşıklığı. // Ponavljanje: sažimanje i kohezija teksta.",
    g: ['de-g-textual-cohesion', "Cohesion = referring words + pronominal adverbs + theme–rheme order + connectors. // Bağdaşıklık = gönderim sözcükleri + edat zarfları + tema–rema + bağlaçlar. // Kohezija = riječi za upućivanje + zamjenički prilozi + tema–rema + veznici.",
      [['Hierzu wurden zwei Gruppen gebildet; Letztere erhielt kein Training.', "For this, two groups were formed; the latter received no training. // Bunun için iki grup oluşturuldu; ikincisi eğitim almadı. // U tu svrhu formirane su dvije grupe; potonja nije dobila obuku."]]],
    r: 'thematisieren kernaussage resuemieren veranschaulichen ersterer letzterer derartig hierbei verdichten straffen praegnant redundanz demgegenueber',
    x: [
      Z('multiple_blanks', 'Der Text ___ sich mit Lernstrategien. ___ geht die Autorin auf die Vergessenskurve ein. ___ resümiert sie, regelmäßiges Wiederholen sei entscheidend.', [['befasst', ['befasst', 'behandelt', 'thematisiert']], ['Zunächst', ['Zunächst', 'Abschließend', 'Demgegenüber']], ['Abschließend', ['Zunächst', 'Abschließend', 'Hierbei']]]),
      C('correct_sentence_selection', 'Welcher Satz gehört NICHT in eine neutrale Zusammenfassung?', ['Ich finde den Artikel total überzeugend.', 'Der Autor geht auf drei Ursachen ein.', 'Abschließend nennt er mögliche Lösungen.'], 0),
      M('word_matching', [['straffen', 'kürzer und dichter machen'], ['die Redundanz', 'überflüssige Wiederholung'], ['nebensächlich', 'unwichtig'], ['prägnant', 'kurz und treffend']]),
      I('translate_sentence', "The article deals with the question of why we forget. // Makale neden unuttuğumuz sorusunu ele alıyor. // Članak se bavi pitanjem zašto zaboravljamo.", ['Der Artikel befasst sich mit der Frage, warum wir vergessen.', 'Der Artikel beschäftigt sich mit der Frage, warum wir vergessen.', 'Der Artikel behandelt die Frage, warum wir vergessen.']),
    ],
  },
};
