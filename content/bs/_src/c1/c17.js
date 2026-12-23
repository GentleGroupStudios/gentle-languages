// C1 c17 Likovna kritika – Art criticism: descriptive and evaluative language, metaphor. Artists and exhibitions are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Art-criticism vocabulary: colour scheme, figurative/abstract, setting of an exhibition, striking, understated. // Wortschatz der Kunstkritik. // Sanat eleştirisi kelimeleri.',
    r: 'kompozicija ulje-na-platnu instalacija kustos izlozba perspektiva potez-kistom motiv',
    v: [
      n('kolorit', 'm', null, 'colour scheme|palette // das Kolorit // renk düzeni'),
      v('figurativan', 'adjective', 'figurative (representational) // figurativ|gegenständlich // figüratif', { f: { f: 'figurativna', n: 'figurativno' } }),
      v('apstraktan', 'adjective', 'abstract // abstrakt // soyut', { f: { f: 'apstraktna', n: 'apstraktno' }, id: 'apstraktan-art' }),
      n('postav', 'm', 'postavi', 'display|installation (of an exhibition) // die Ausstellungsgestaltung // sergi düzeni', { n: 'stalni postav = permanent collection display. // stalni postav = Dauerausstellung. // stalni postav = kalıcı sergi.' }),
      v('upečatljiv', 'adjective', 'striking|memorable // eindrucksvoll|einprägsam // çarpıcı', { f: { f: 'upečatljiva', n: 'upečatljivo' } }),
      v('nedorečen', 'adjective', 'understated|unfinished in expression (can be + or −) // unausgesprochen|unvollendet // yarım bırakılmış|imalı', { f: { f: 'nedorečena', n: 'nedorečeno' } }),
      n('skulptura', 'f', 'skulpture', 'sculpture // die Skulptur // heykel'),
      n('grafika', 'f', 'grafike', 'print (graphic art) // die Grafik|Druckgrafik // baskı resim'),
      n('platno', 'n', 'platna', 'canvas // die Leinwand // tuval'),
      n('svjetlost i sjena', 'f', null, 'light and shadow // Licht und Schatten // ışık ve gölge', { id: 'svjetlost-i-sjena' }),
    ],
    s: [
      s('Kolorit je prigušen, ali kompozicija je upečatljiva.', 'The colour scheme is muted, but the composition is striking. // Das Kolorit ist gedämpft, die Komposition eindrucksvoll. // Renk düzeni bastırılmış ama kompozisyon çarpıcı.', 'Kolorit'),
      s('Umjetnica namjerno ostavlja sliku nedorečenom, kao da poziva gledaoca da je dovrši.', 'The artist deliberately leaves the painting understated, as if inviting the viewer to complete it. // Die Künstlerin lässt das Bild bewusst offen … // Sanatçı tabloyu bilerek yarım bırakıyor, sanki izleyiciyi tamamlamaya davet ediyor.', 'nedorečenom'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['kolorit', 'ukupni odnos boja na slici'], ['postav', 'način na koji su djela raspoređena u prostoru'], ['figurativan', 'koji prikazuje prepoznatljive oblike i likove'], ['platno', 'tkanina na kojoj se slika']], { i: I3.def }),
      K('word_categorization', [['media // Medien // teknikler', ['skulptura', 'grafika', 'ulje na platnu', 'instalacija']], ['formal qualities // formale Qualitäten // biçimsel nitelikler', ['kolorit', 'kompozicija', 'svjetlost i sjena', 'perspektiva']]]),
      C('vocabulary_in_context', 'Novi ___ muzeja ističe vezu između starih i savremenih djela.', ['postav', 'kolorit', 'kist'], 0),
      C('antonym_selection', 'figurativan ↔ ?', ['apstraktan', 'upečatljiv', 'nedorečen'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read a review of an invented exhibition. // Lies eine Rezension einer erfundenen Ausstellung. // Uydurma bir serginin eleştirisini okuyun.',
    r: 'retrospektiva',
    v: [
      v('ostaviti utisak', 'phrase', 'to make an impression // Eindruck hinterlassen // izlenim bırakmak', { id: 'ostaviti-utisak-c1' }),
    ],
    rd: rd2('Tišina koja govori', 'culture',
      'Ovo je izmišljen prikaz izložbe izmišljene umjetnice.\n\nRetrospektiva slikarke Mirsade Kurt u gradskoj galeriji obuhvata četrdesetak radova nastalih u posljednje tri decenije. Već na ulazu posjetioca dočekuje veliko platno „Prozor“: tamnoplava površina, u čijem se gornjem uglu nazire tek tanka linija svjetlosti. Upravo ta linija – nedorečena, gotovo krhka – postaje ključ za čitanje cijele izložbe.\n\nRani radovi su figurativni: portreti žena u kuhinjama, djeca na ulici, izlozi zatvorenih radnji. Kolorit je topao, ali kompozicija ostavlja utisak praznine, kao da je nešto upravo nestalo iz kadra. U kasnijim fazama figure postepeno nestaju, a ostaju samo boja, svjetlost i sjena.\n\nPostav prati taj razvoj hronološki, što je logično, ali pomalo predvidljivo. Bilo bi zanimljivije da su rani i kasni radovi povremeno postavljeni jedni naspram drugih, kako bi se jasnije vidjelo šta je iz figurativnog ostalo u apstraktnom.\n\nIpak, izložba ostavlja snažan utisak. Kurt ne slika glasno; njena tišina je, međutim, upečatljivija od mnogih bučnih savremenih instalacija. To je izložba koju ne treba „razumjeti“ – treba joj dati vremena.',
      [['obuhvatati', 'to include|comprise // umfassen // kapsamak'], ['nazirati se', 'to be faintly visible // sich abzeichnen // belli belirsiz görünmek'], ['krhak', 'fragile // zerbrechlich // kırılgan'], ['izlog', 'shop window // das Schaufenster // vitrin'], ['naspram', 'opposite|facing // gegenüber // karşısında']],
      [
        qi('Kakav je ukupni sud kritičarke?', ['pozitivan, uz jednu zamjerku postavu', 'potpuno negativan', 'neutralan, bez ocjene'], 0),
        qs('Šta je zajedničko ranim radovima?', ['figurativni su, topao kolorit, utisak praznine', 'apstraktni su i bučni', 'to su skulpture'], 0),
        qm('Šta kritičarka zamjera postavu?', ['hronološki je i pomalo predvidljiv', 'previše je mračan', 'nema dovoljno radova'], 0),
        qt('Prema tekstu, kasni radovi su figurativniji od ranih.', 1),
        qv('„Nazire se tek tanka linija“ znači da je linija …', ['jedva vidljiva', 'vrlo debela', 'nacrtana olovkom'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'uvod i ključno djelo'], ['2. pasus', 'razvoj od figurativnog ka apstraktnom'], ['3. pasus', 'kritika postava'], ['4. pasus', 'konačna ocjena']], { i: I3.head }),
      C('mc_comprehension', 'What does the critic suggest instead of a chronological display? // Was schlägt die Kritikerin vor? // Eleştirmen ne öneriyor?', ['placing early and late works opposite each other // frühe und späte Werke gegenüberstellen // erken ve geç eserleri karşılıklı yerleştirmek', 'removing early works // frühe Werke entfernen // erken eserleri kaldırmak', 'adding sound // Ton hinzufügen // ses eklemek'], 0),
      C('contextual_vocabulary', '„Kurt ne slika glasno“ is … // ist … // … dir', ['a metaphor for a restrained style // Metapher für zurückhaltenden Stil // ölçülü üslup için bir metafor', 'a literal statement about noise // wörtlich // gürültüye dair gerçek bir ifade', 'a criticism of the artist // Kritik // sanatçıya eleştiri'], 0),
    ],
  },
  3: {
    i: 'Evaluative language: graded adjectives and hedged judgments (pomalo predvidljiv, izuzetno upečatljiv, ne sasvim uvjerljiv). // Wertende Sprache. // Değerlendirici dil.',
    r: 'predvidljiv',
    v: [
      v('pomalo', 'adverb', 'somewhat|a little // etwas|ein wenig // biraz', { id: 'pomalo-c1' }),
      v('ne sasvim uvjerljiv', 'phrase', 'not entirely convincing // nicht ganz überzeugend // tam ikna edici değil'),
      v('izvanredan', 'adjective', 'outstanding|extraordinary // hervorragend // olağanüstü', { f: { f: 'izvanredna', n: 'izvanredno' }, id: 'izvanredan-c1' }),
    ],
    s: [
      s('Koncept je zanimljiv, ali izvedba nije sasvim uvjerljiva.', 'The concept is interesting, but the execution is not entirely convincing. // Das Konzept ist interessant, die Umsetzung nicht ganz überzeugend. // Konsept ilginç ama uygulama tam ikna edici değil.', 'sasvim uvjerljiva'),
      s('Postav je pomalo predvidljiv, ali nekoliko radova je zaista izvanredno.', 'The display is somewhat predictable, but several works are truly outstanding. // Die Präsentation ist etwas vorhersehbar, einige Werke aber hervorragend. // Sergi düzeni biraz tahmin edilebilir ama birkaç eser gerçekten olağanüstü.', 'pomalo predvidljiv'),
    ],
    g: gn('bs-g-descriptive-style', 'Art criticism combines description and evaluation. Description: neutral, precise, present tense (U prvom planu je …, Lijevo se nazire …, Boje su prigušene). Evaluation is graded with adverbs (pomalo, prilično, izuzetno, nimalo), litotes (nije nezanimljiv = fairly interesting), and hedges (čini se, rekla bih, ostaje dojam da …). Balanced judgment: positive + reservation (Iako je koncept jak, izvedba …). Avoid empty adjectives (lijep, dobar) – prefer specific ones (upečatljiv, sugestivan, nedorečen, monoton, pretenciozan). // Kunstkritik: Beschreibung (neutral, Präsens) + Wertung (abgestuft: pomalo, prilično, izuzetno; Litotes; Abschwächung). Spezifische Adjektive statt lijep, dobar. // Sanat eleştirisi: betimleme (tarafsız, şimdiki zaman) + değerlendirme (derecelendirilmiş: pomalo, prilično, izuzetno; litotes; ihtiyat). lijep, dobar yerine belirgin sıfatlar.',
      [['Instalacija nije nezanimljiva, ali ostaje dojam da je pomalo pretenciozna.', 'The installation is not uninteresting, but one is left with the impression that it is somewhat pretentious. // Die Installation ist nicht uninteressant, wirkt aber etwas prätentiös. // Enstalasyon ilginç olmayan değil ama biraz iddialı olduğu izlenimi kalıyor.']]),
    xa: 'o1 t0',
    x: [
      O('sentence_ordering', 'Order from most negative to most positive. // Von negativ nach positiv. // En olumsuzdan en olumluya.', 'nimalo uvjerljiv || ne sasvim uvjerljiv || prilično uvjerljiv || izuzetno uvjerljiv'),
      I('sentence_transformation', 'Replace the vague adjective: “Slika je lijepa.” → (use a specific evaluative adjective) // Ersetze das vage Adjektiv. // Belirsiz sıfatı değiştirin.', 'Slika je upečatljiva.|Slika je sugestivna.|Slika je izvanredna.|Kompozicija je upečatljiva.'),
      C('correct_sentence_selection', 'Which is a balanced judgment? // Welches Urteil ist ausgewogen? // Hangisi dengeli bir yargı?', ['Iako je koncept snažan, izvedba je ponegdje nedorečena.', 'Ovo je smeće.', 'Sve je savršeno.'], 0),
      M('word_matching', [['nije nezanimljiv', 'prilično zanimljiv'], ['pretenciozan', 'koji želi djelovati važnije nego što jeste'], ['sugestivan', 'koji snažno djeluje na maštu'], ['monoton', 'jednoličan, bez promjena']], { i: 'Match. // Ordne zu. // Eşleştirin.' }),
    ],
  },
  4: {
    i: 'Listen to an invented artist talk about her installation. // Hör eine erfundene Künstlerin über ihre Installation. // Uydurma bir sanatçının konuşmasını dinleyin.',
    v: [
      n('ready-made', 'm', null, 'readymade (found object as art) // das Readymade // hazır nesne', { n: 'Pronounced “redi-mejd”; also pronađeni predmet. // Aussprache „redi-mejd“. // “redi-meyd” okunur.' }),
      v('poigravati se', 'verb', 'to play with (ideas, forms) // spielen mit // ile oynamak (fikir, biçim)'),
    ],
    s: [
      s('Instalacija se poigrava odnosom između privatnog i javnog prostora.', 'The installation plays with the relationship between private and public space. // Die Installation spielt mit dem Verhältnis von privatem und öffentlichem Raum. // Enstalasyon özel ve kamusal alan arasındaki ilişkiyle oynuyor.', 'poigrava'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What objects does the installation use? // Welche Gegenstände? // Enstalasyon hangi nesneleri kullanıyor?', ['old keys collected from residents // alte Schlüssel von Bewohnern // sakinlerden toplanan eski anahtarlar', 'new furniture // neue Möbel // yeni mobilya', 'paintings from a museum // Museumsbilder // müze tabloları'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor s izmišljenom umjetnicom. – Moja instalacija zove se „Ključevi“. Godinu dana sam od ljudi iz svog kvarta skupljala stare ključeve – od stanova u koje se više ne vraćaju, od podruma, od kuća koje su prodane ili porušene. Skupila sam ih oko tri hiljade. Objesila sam ih na tanke niti, tako da se pomjeraju kad posjetilac prođe i tiho zveckaju. Ne želim nikome nametati tumačenje. Za nekoga su to sjećanja, za nekoga gubitak, a za nekoga, možda, samo zvuk. Zanima me taj trenutak kad se privatni predmet nađe u javnom prostoru.' }),
      C('speaker_intention', 'Why does the artist say “Ne želim nikome nametati tumačenje”? // Warum sagt sie das? // Sanatçı neden bunu söylüyor?', ['she wants the work to stay open to different readings // das Werk soll offen bleiben // eserin farklı yorumlara açık kalmasını istiyor', 'she doesn’t understand her work // sie versteht es nicht // eserini anlamıyor', 'she is tired // sie ist müde // yorgun'], 0, { a: 'Ne želim nikome nametati tumačenje. Za nekoga su to sjećanja, za nekoga gubitak.' }),
      Z('listen_complete', 'Objesila sam ih na tanke niti, tako da se ___ kad posjetilac prođe.', ['pomjeraju :: pomjeraju,lome,gase'], 'I hung them on thin threads so that they move when a visitor passes. // … damit sie sich bewegen … // … ziyaretçi geçince hareket etsinler diye.', { i: LISTEN, a: 'Objesila sam ih na tanke niti, tako da se pomjeraju kad posjetilac prođe.' }),
      C('specific_information', 'How many keys did she collect? // Wie viele Schlüssel? // Kaç anahtar topladı?', ['about three thousand // etwa dreitausend // yaklaşık üç bin', 'three hundred // dreihundert // üç yüz', 'thirty // dreißig // otuz'], 0, { i: LISTEN, a: 'Skupila sam ih oko tri hiljade.' }),
    ],
  },
  5: {
    i: 'Metaphor and imagery in criticism: “tišina koja govori”, “boja diše”, “slika vrišti”. // Metaphern in der Kritik. // Eleştiride metafor.',
    r: 'metafora simbol personifikacija',
    v: [
      n('sinestezija', 'f', null, 'synaesthesia // die Synästhesie // duyu aktarımı'),
      n('oksimoron', 'm', null, 'oxymoron // das Oxymoron // oksimoron'),
    ],
    s: [
      s('„Glasna tišina“ je oksimoron koji kritičari rado koriste.', '“Loud silence” is an oxymoron critics like to use. // „Laute Stille“ ist ein beliebtes Oxymoron. // “Gürültülü sessizlik” eleştirmenlerin sevdiği bir oksimorondur.', 'oksimoron'),
      s('„Tople boje“ su primjer sinestezije, jer boji pripisujemo temperaturu.', '“Warm colours” are an example of synaesthesia, because we attribute temperature to colour. // „Warme Farben“ sind Synästhesie. // “Sıcak renkler” duyu aktarımına örnektir.', 'sinestezije'),
    ],
    g: gn('bs-g-stylistic-devices', 'Critics use figurative language to make visual experience verbal: metaphor (Ova slika je prozor u djetinjstvo), personification (Boje dišu, platno vrišti), synaesthesia (topli tonovi, oštra žuta, tihi kolorit), oxymoron (glasna tišina, blistava tama), and comparison with kao da + present/conditional (kao da se svjetlost probija iznutra). Use them sparingly and support them with description, so that the image explains rather than decorates. // Kritiker nutzen Metapher, Personifikation (Boje dišu), Synästhesie (topli tonovi), Oxymoron (glasna tišina), Vergleich mit kao da. Sparsam und mit Beschreibung belegt. // Eleştirmenler metafor, kişileştirme (Boje dišu), duyu aktarımı (topli tonovi), oksimoron (glasna tišina), kao da ile benzetme kullanır. Ölçülü ve betimlemeyle desteklenerek.',
      [['Kao da se svjetlost probija iznutra, iz samog platna.', 'As if the light were breaking through from within, from the canvas itself. // Als bräche das Licht von innen hervor. // Sanki ışık içeriden, tuvalin kendisinden sızıyor.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['personification // Personifikation // kişileştirme', ['boje dišu', 'platno vrišti', 'zidovi pamte']], ['synaesthesia // Synästhesie // duyu aktarımı', ['topli tonovi', 'oštra žuta', 'tihi kolorit']], ['oxymoron // Oxymoron // oksimoron', ['glasna tišina', 'blistava tama']]]),
      C('correct_sentence_selection', 'Which sentence supports a metaphor with description? // Welcher Satz stützt die Metapher? // Hangi cümle metaforu betimlemeyle destekliyor?', ['Slika „diše“: široki, svijetli potezi kista ostavljaju mnogo praznog prostora.', 'Slika diše.', 'Slika je lijepa i diše.'], 0),
      Z('fill_blank', 'Kao ___ se svjetlost probija iznutra.', ['da :: da,što,kad'], 'As if the light were breaking through from within. // Als ob … // Sanki …'),
      I('complete_sentence', 'Complete the oxymoron: “glasna ___” // Ergänze das Oxymoron. // Oksimoronu tamamlayın.', 'tišina'),
    ],
  },
  6: {
    i: 'At an exhibition opening: small talk and opinions (invented). // Bei einer Vernissage. // Bir sergi açılışında.',
    v: [
      n('vernisaž', 'm', 'vernisaži', 'exhibition opening (vernissage) // die Vernissage // sergi açılışı'),
      v('šta vi kažete na', 'phrase', 'what do you say about|what do you think of // was sagen Sie zu // … hakkında ne dersiniz'),
    ],
    d: dl('Na vernisažu // Bei der Vernissage // Açılışta', 'Two visitors at the opening of an invented exhibition. // Zwei Besucher bei einer erfundenen Vernissage. // Uydurma bir açılışta iki ziyaretçi.', [
      ['Selma', 'Šta vi kažete na ovo veliko platno? Meni je pomalo zbunjujuće.', 'What do you say about this large canvas? I find it a little confusing. // Was sagen Sie zu dieser großen Leinwand? Mich verwirrt sie etwas. // Bu büyük tuval hakkında ne dersiniz? Bana biraz kafa karıştırıcı geliyor.'],
      ['Damir', 'Iskreno, i meni je bilo, dok nisam stao malo dalje. Odavde se vidi da te mrlje zapravo čine lice.', 'Honestly, me too, until I stepped back a bit. From here you can see that the blots actually form a face. // Ehrlich gesagt, mir auch – bis ich zurücktrat … // Açıkçası bana da öyleydi, biraz geri çekilene kadar. Buradan lekelerin aslında bir yüz oluşturduğu görülüyor.'],
      ['Selma', 'Stvarno! Nisam to primijetila. Kao da se lice pojavljuje i nestaje.', 'Really! I hadn’t noticed. It’s as if the face appears and disappears. // Tatsächlich! Als ob das Gesicht erscheint und verschwindet. // Gerçekten! Fark etmemiştim. Sanki yüz beliriyor ve kayboluyor.'],
      ['Damir', 'Tačno. Mada mi se cijela serija čini pomalo ponavljajućom – kad vidite jednu, kao da ste vidjeli sve.', 'Exactly. Although the whole series seems a bit repetitive to me – when you’ve seen one, it’s as if you’ve seen them all. // Allerdings wirkt die Serie etwas repetitiv … // Aynen. Gerçi bütün seri bana biraz tekrarlayıcı geliyor …'],
      ['Selma', 'Ne bih se složila. Svaka ima drugačije svjetlo. Ali dobro, zato i dolazimo na izložbe – da ne vidimo svi isto.', 'I wouldn’t agree. Each has a different light. But fine, that’s why we come to exhibitions – so we don’t all see the same thing. // Da stimme ich nicht zu … deshalb gehen wir ja zu Ausstellungen. // Katılmazdım. Her birinin ışığı farklı. Ama olsun, sergilere bu yüzden geliyoruz – herkes aynı şeyi görmesin diye.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What helped Damir understand the painting? // Was half Damir? // Damir’e ne yardımcı oldu?', ['stepping back // zurücktreten // geri çekilmek', 'reading the catalogue // Katalog lesen // kataloğu okumak', 'asking the artist // die Künstlerin fragen // sanatçıya sormak'], 0),
      C('speaker_intention', 'How does Selma disagree? // Wie widerspricht Selma? // Selma nasıl itiraz ediyor?', ['politely, with a reason and a conciliatory remark // höflich, mit Grund und versöhnlich // kibarca, gerekçeyle ve uzlaştırıcı bir sözle', 'aggressively // aggressiv // saldırgan biçimde', 'she doesn’t disagree // gar nicht // itiraz etmiyor'], 0),
      R('roleplay', 'At a vernissage, ask a stranger’s opinion about a work, give your own (graded) view and politely disagree once. // Frage nach der Meinung, widersprich höflich. // Fikir sorun, kibarca itiraz edin.', [
        ['Posjetilac', 'Ova instalacija mi je potpuno besmislena.', 'I find this installation completely pointless. // Diese Installation ist sinnlos. // Bu enstalasyon bence tamamen anlamsız.'],
        ['Ti', '…', true],
        ['Posjetilac', 'Možda, ali zašto onda ključevi, a ne nešto drugo?', 'Maybe, but why keys and not something else? // Vielleicht, aber warum Schlüssel? // Belki ama neden anahtar da başka bir şey değil?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: Ars Aevi – a contemporary art collection born during the siege. // Kultur: Ars Aevi. // Kültür: Ars Aevi.',
    r: 'donacija',
    v: [
      v('savremena umjetnost', 'phrase', 'contemporary art // die zeitgenössische Kunst // çağdaş sanat'),
    ],
    c: 'Ars Aevi (Latin for “art of the epoch”) is a project to create a museum of contemporary art in Sarajevo. It was launched in 1992, during the siege of the city, as a gesture of cultural resistance: artists from many countries were invited to donate works to a future museum. Over the years a large collection was built up with contributions by internationally known artists, and the Italian architect Renzo Piano became involved in the project, designing among other things a pedestrian bridge over the Miljacka (the Ars Aevi bridge, early 2000s) and a concept for the museum building. Parts of the collection have been shown in temporary venues while the permanent building has long remained unrealised. (Founding year, artists, dates and the current status to be checked by a reviewer.) // Ars Aevi (lat. „Kunst der Epoche“) ist ein Projekt für ein Museum zeitgenössischer Kunst in Sarajevo, 1992 während der Belagerung als Geste kulturellen Widerstands gestartet: Künstler aus vielen Ländern stifteten Werke für ein künftiges Museum. Es entstand eine große Sammlung; der italienische Architekt Renzo Piano entwarf u. a. eine Fußgängerbrücke über die Miljacka (Anfang der 2000er) und ein Museumskonzept. Teile der Sammlung waren in provisorischen Räumen zu sehen, das feste Gebäude blieb lange unverwirklicht. (Zu prüfen.) // Ars Aevi (Latince “çağın sanatı”) Saraybosna’da bir çağdaş sanat müzesi kurma projesidir. 1992’de, kuşatma sırasında kültürel direniş jesti olarak başlatıldı: birçok ülkeden sanatçılar gelecekteki müzeye eser bağışladı. Yıllar içinde büyük bir koleksiyon oluştu; İtalyan mimar Renzo Piano Miljacka üzerinde bir yaya köprüsü (2000’lerin başı) ve müze binası için bir konsept tasarladı. Koleksiyonun bir kısmı geçici mekânlarda sergilendi, kalıcı bina uzun süre gerçekleşmedi. (Kontrol edilmelidir.)',
    s: [
      s('Umjetnici iz cijelog svijeta poklonili su djela muzeju koji tada još nije postojao.', 'Artists from all over the world donated works to a museum that did not yet exist. // Künstler aus aller Welt schenkten Werke einem Museum, das es noch nicht gab. // Dünyanın her yerinden sanatçılar henüz var olmayan bir müzeye eser bağışladı.', 'poklonili'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'When and in what circumstances was Ars Aevi launched? // Wann und unter welchen Umständen? // Ne zaman ve hangi koşullarda başlatıldı?', ['in 1992, during the siege // 1992, während der Belagerung // 1992’de, kuşatma sırasında', 'in 2010, after EU accession // 2010 // 2010’da', 'in 1984, for the Olympics // 1984, Olympiade // 1984’te, olimpiyatlar için'], 0),
      C('main_idea', 'What does the project symbolise according to the note? // Was symbolisiert das Projekt? // Proje neyi simgeliyor?', ['cultural resistance and international solidarity // kulturellen Widerstand und Solidarität // kültürel direniş ve uluslararası dayanışma', 'commercial success // kommerziellen Erfolg // ticari başarı', 'a political party // eine Partei // bir siyasi parti'], 0),
      W('open_question', 'Can art be a form of resistance? Answer with one example (real and well known, or invented and marked) in 70–100 words. // Kann Kunst Widerstand sein? // Sanat bir direniş biçimi olabilir mi?', 70, 100, 'Mislim da umjetnost može biti oblik otpora, iako ne može zaustaviti rat. Primjer je Ars Aevi: u vrijeme kada je grad bio pod opsadom, ideja o muzeju savremene umjetnosti bila je poruka da kultura i budućnost postoje i u najtežim okolnostima. Takav otpor nije vojni, nego simbolički – on čuva dostojanstvo i vezu sa svijetom. Ipak, simbolički gestovi imaju smisla samo ako ih prate i konkretna djela solidarnosti.', ck3('nuance', 'facts', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write an exhibition critique (250–300 words) of an invented (or real) exhibition. // Schreib eine Ausstellungskritik. // Bir sergi eleştirisi yazın.',
    r: 'na-prvi-pogled-c1',
    v: [
      v('ostaje dojam da', 'phrase', 'one is left with the impression that // es bleibt der Eindruck, dass // … izlenimi kalıyor'),
    ],
    s: [
      s('Na prvi pogled radovi djeluju jednostavno, ali ostaje dojam da iza njih stoji dugo promišljanje.', 'At first glance the works seem simple, but one is left with the impression that long reflection lies behind them. // Auf den ersten Blick wirken die Werke einfach … // İlk bakışta eserler basit görünüyor ama arkalarında uzun bir düşünme olduğu izlenimi kalıyor.', 'ostaje dojam da'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an exhibition critique (250–300 words): title, context (artist, venue – may be invented, then say so), description of 2–3 key works, analysis with at least two figures of speech, graded evaluation with one reservation, recommendation. // Schreib eine Kritik (250–300 Wörter). // Bir eleştiri yazın (250–300 kelime).', 250, 300,
        'Gradovi od papira\n\n(Prikaz izmišljene izložbe.)\n\nU maloj galeriji na Bistriku mladi umjetnik Nermin Pašić predstavlja dvadesetak skulptura od recikliranog papira. Na prvi pogled riječ je o maketama gradova: kuće, mostovi, minareti i tornjevi, sve u bijeloj i sivoj boji, poredano na niskim postoljima.\n\nNajupečatljiviji rad je „Most“: tanka papirna konstrukcija koja se proteže preko cijele prostorije i čini se kao da bi se srušila od jednog daha. Posjetioci instinktivno usporavaju i govore tiše – kao da papir od njih traži pažnju. U drugom radu, „Kvart“, kuće su napravljene od starih novina, pa se između prozora mogu čitati fragmenti naslova iz prošlih decenija. Grad tako doslovno postaje tekst, a historija – građevinski materijal.\n\nPašić se vješto poigrava kontrastom između krhkog materijala i monumentalnih motiva. Svjetlost iz visokih prozora galerije stvara meke sjene koje udvostručuju gradove na zidovima, pa izložba u različito doba dana izgleda drugačije.\n\nIpak, ostaje dojam da je postav pomalo pretrpan. Manji radovi u uglovima gube se pored velikih, a nekim skulpturama bi trebalo više praznog prostora oko sebe da bi „disale“.\n\nUprkos toj zamjerci, „Gradovi od papira“ su jedna od najzanimljivijih izložbi ove sezone: tiha, promišljena i nimalo pretenciozna. Preporučujem posjetu u kasno popodne, kada sjene najljepše govore.',
        ck3('Description + graded evaluation + figures of speech; say if invented. // Beschreibung + Wertung + Stilmittel. // Betimleme + değerlendirme + söz sanatı.', 'fic', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar', 'coherence'] }),
    ],
  },
  9: {
    i: 'Interpret an artwork orally: describe, analyse, interpret, evaluate. // Ein Kunstwerk mündlich interpretieren. // Bir eseri sözlü yorumlayın.',
    r: 'u-prvom-planu u-pozadini',
    v: [
    ],
    s: [
      s('U prvom planu je žena koja čita, a u pozadini se nazire otvoren prozor.', 'In the foreground is a woman reading, and in the background an open window is faintly visible. // Im Vordergrund liest eine Frau, im Hintergrund ein offenes Fenster. // Ön planda kitap okuyan bir kadın, arka planda belli belirsiz açık bir pencere var.', 'U prvom planu'),
    ],
    xa: 'r0',
    x: [
      P('describe_image', { q: 'Describe and interpret an imagined painting in 90 seconds: a woman reading at a table, an open window in the background, a single red apple on the table, muted blue tones. Describe (u prvom planu, u pozadini), analyse colour and light, offer an interpretation with a hedge, give a graded evaluation. // Beschreibe und interpretiere ein vorgestelltes Gemälde (90 Sekunden). // Hayalî bir tabloyu 90 saniyede betimleyip yorumlayın.', m: 'U prvom planu je žena koja sjedi za stolom i čita. Lice joj je djelimično u sjeni, pa ne vidimo njen izraz. U pozadini se nazire otvoren prozor, kroz koji ulazi blijeda svjetlost. Kolorit je prigušen, gotovo sav u plavim tonovima – jedini topli akcenat je crvena jabuka na stolu. Rekla bih da jabuka privlači pogled i stvara napetost: kao da nešto živo prekida tišinu sobe. Moguće je da slika govori o samoći, ali i o unutrašnjem svijetu čitanja. Kompozicija je jednostavna, pomalo statična, ali upravo ta mirnoća ostavlja snažan dojam.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Someone asks: “A šta je umjetnik htio reći?” A good critic answers: // Was wollte der Künstler sagen? // Sanatçı ne demek istedi?', ['Ne znam šta je htio, ali meni slika sugerira samoću – evo zašto …', 'To je jasno svima.', 'Ništa, to je samo slika.'], 0),
    ],
  },
  10: {
    i: 'Review: art vocabulary, evaluative language, metaphor. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Iako je kolorit prigušen, slika djeluje izuzetno živo.', 'Although the colour scheme is muted, the painting seems extremely lively. // Obwohl das Kolorit gedämpft ist, wirkt das Bild sehr lebendig. // Renk düzeni bastırılmış olsa da tablo son derece canlı görünüyor.', 'izuzetno živo'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Način na koji su djela raspoređena u galeriji zove se ___.', ['postav', 'kolorit', 'platno'], 0),
      C('correct_sentence_selection', 'Which contains an oxymoron? // Welcher Satz enthält ein Oxymoron? // Hangisinde oksimoron var?', ['Na slici vlada blistava tama.', 'Na slici je tamno.', 'Slika je tamna, ali lijepa.'], 0),
      Z('fill_blank', 'U ___ planu je stol, a u pozadini prozor.', ['prvom :: prvom,prvi,prvoj'], 'In the foreground there is a table, and in the background a window. // Im Vordergrund ein Tisch … // Ön planda bir masa …'),
      I('sentence_transformation', 'Litotes: “Izložba je prilično zanimljiva.” → Izložba nije … // Litotes. // Litotes.', 'Izložba nije nezanimljiva.'),
      C('synonym_selection', 'upečatljiv ≈ ?', ['koji se lako pamti, snažnog dojma', 'predvidljiv', 'nedorečen'], 0, { i: I3.syn }),
    ],
  },
};
