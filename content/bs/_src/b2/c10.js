// B2 c10 Muzika – Music
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Music: verse, chorus, melody, performer, stage. // Musik: Strophe, Refrain, Melodie, Interpret, Bühne. // Müzik: dize, nakarat, melodi, icracı, sahne.',
    r: 'pjesma sevdalinka koncert publika',
    v: [
      n('stih', 'm', 'stihovi', 'line of verse // der Vers|die Liedzeile // dize|mısra'),
      n('refren', 'm', 'refreni', 'chorus|refrain // der Refrain // nakarat'),
      n('strofa', 'f', 'strofe', 'stanza|verse // die Strophe // kıta'),
      n('melodija', 'f', 'melodije', 'melody|tune // die Melodie // melodi|ezgi'),
      n('izvođač', 'm', 'izvođači', 'performer // der Interpret|der Künstler // icracı|seslendiren', { n: 'Feminine: izvođačica. // Weiblich: izvođačica. // Dişil: izvođačica.' }),
      n('kompozitor', 'm', 'kompozitori', 'composer // der Komponist // besteci'),
      n('tekstopisac', 'm', 'tekstopisci', 'lyricist // der Texter // söz yazarı'),
      n('nastup', 'm', 'nastupi', 'performance|gig // der Auftritt // sahne performansı'),
      n('bina', 'f', 'bine', 'stage // die Bühne // sahne'),
      vb('pjevušiti', 'pjevušim,pjevuše,pjevušio', 'to hum // summen|vor sich hin singen // mırıldanmak (şarkı)'),
    ],
    s: [
      s('Refren je jednostavan, ali stihovi su puni slika.', 'The chorus is simple, but the lines are full of images. // Der Refrain ist einfach, aber die Verse sind voller Bilder. // Nakarat basit ama dizeler imgelerle dolu.', 'Refren'),
      s('Nisam znala ko je kompozitor, ali melodiju sam pjevušila cijeli dan.', 'I didn’t know who the composer was, but I hummed the melody all day. // Ich wusste nicht, wer der Komponist war, aber ich habe die Melodie den ganzen Tag gesummt. // Bestecinin kim olduğunu bilmiyordum ama melodiyi bütün gün mırıldandım.', 'pjevušila', { alt: ['Nisam znao ko je kompozitor, ali melodiju sam pjevušio cijeli dan.'] }),
      s('Nakon nastupa izvođač se vratio na binu i otpjevao još dvije pjesme.', 'After the performance the performer came back on stage and sang two more songs. // Nach dem Auftritt kam der Interpret auf die Bühne zurück und sang noch zwei Lieder. // Performanstan sonra icracı sahneye döndü ve iki şarkı daha söyledi.', 'nastupa'),
    ],
    xa: 'o0 t2',
    x: [
      M('word_matching', [['stih', 'line of verse // Vers // dize'], ['refren', 'chorus // Refrain // nakarat'], ['tekstopisac', 'lyricist // Texter // söz yazarı'], ['bina', 'stage // Bühne // sahne']]),
      K('word_categorization', [['people // Personen // kişiler', ['izvođač', 'kompozitor', 'tekstopisac']], ['parts of a song // Teile eines Liedes // şarkının bölümleri', ['stih', 'refren', 'strofa']]]),
      C('vocabulary_in_context', 'Pjesma ima tri ___ i refren koji se ponavlja.', ['strofe', 'bine', 'nastupa'], 0),
    ],
  },
  2: {
    i: 'Sevdalinka: the traditional love song of Bosnia. // Sevdalinka: das traditionelle Liebeslied Bosniens. // Sevdalinka: Bosna’nın geleneksel aşk şarkısı.',
    r: 'sevdah saz harmonika ceznja merak',
    v: [
      n('dert', 'm', 'derti', 'sorrow|heartache (colloquial, from Turkish) // der Kummer|das Herzeleid // dert', { reg: 'colloquial' }),
      v('tužno-sjetan', 'adjective', 'melancholic|wistful // wehmütig|melancholisch // hüzünlü|melankolik', { f: { f: 'tužno-sjetna', n: 'tužno-sjetno' } }),
      n('narodna pjesma', 'f', 'narodne pjesme', 'folk song // das Volkslied // halk şarkısı'),
    ],
    c: 'Sevdalinka is the best-known traditional song form of Bosnia and Herzegovina. The word comes from “sevdah”, from Turkish “sevda” (love, longing), itself of Arabic origin. Sevdalinke are usually love songs, slow and melancholic, sung in towns and kasabas; their themes are unfulfilled love, longing, beauty, and a girl waiting at a window or a young man passing through the čaršija. Most are anonymous folk songs passed on orally; some are based on poems by known authors, such as “Emina” by Aleksa Šantić. Traditionally they were accompanied by the saz, later by the accordion (harmonika). In the 20th century singers such as Safet Isović and Himzo Polovina recorded many of them, and today younger musicians, for example Damir Imamović and Amira Medunjanin, reinterpret them for audiences in BiH and abroad. Sevdalinka is sung by people of all backgrounds in BiH and the region. (Names and details to be checked by a reviewer.) // Die Sevdalinka ist die bekannteste traditionelle Liedform Bosniens. Das Wort kommt von „Sevdah“, aus dem türkischen „sevda“ (Liebe, Sehnsucht), ursprünglich arabisch. Sevdalinke sind meist langsame, melancholische Liebeslieder aus Städten und Kasabas: unerfüllte Liebe, Sehnsucht, ein Mädchen am Fenster, ein junger Mann in der Čaršija. Die meisten sind anonyme, mündlich überlieferte Volkslieder; manche beruhen auf Gedichten bekannter Autoren, etwa „Emina“ von Aleksa Šantić. Begleitet wurden sie mit der Saz, später mit dem Akkordeon. Im 20. Jahrhundert nahmen Sänger wie Safet Isović und Himzo Polovina viele auf; heute interpretieren jüngere Musiker wie Damir Imamović und Amira Medunjanin sie neu. Sevdalinke werden in BiH von Menschen aller Herkunft gesungen. (Noch zu prüfen.) // Sevdalinka, Bosna-Hersek’in en tanınmış geleneksel şarkı türüdür. Kelime, Arapça kökenli Türkçe “sevda”dan gelen “sevdah”tan türemiştir. Sevdalinkalar genellikle kasabalarda ve şehirlerde söylenen yavaş, hüzünlü aşk şarkılarıdır: kavuşulamayan aşk, özlem, pencerede bekleyen bir kız, çarşıdan geçen bir delikanlı. Çoğu sözlü aktarılan anonim halk şarkılarıdır; bazıları tanınmış yazarların şiirlerine dayanır, örneğin Aleksa Šantić’in “Emina”sı. Geleneksel olarak sazla, sonra akordeonla eşlik edilirdi. 20. yüzyılda Safet Isović ve Himzo Polovina gibi şarkıcılar birçoğunu kaydetti; bugün Damir Imamović ve Amira Medunjanin gibi genç müzisyenler onları yeniden yorumluyor. Sevdalinka BiH’de her kökenden insan tarafından söylenir. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Sevdalinka je tužno-sjetna pjesma o ljubavi i čežnji.', 'A sevdalinka is a melancholic song about love and longing. // Eine Sevdalinka ist ein wehmütiges Lied über Liebe und Sehnsucht. // Sevdalinka aşk ve özlem üzerine hüzünlü bir şarkıdır.', 'tužno-sjetna'),
      s('Većina sevdalinki su narodne pjesme kojima ne znamo autora.', 'Most sevdalinkas are folk songs whose author we don’t know. // Die meisten Sevdalinke sind Volkslieder, deren Autor wir nicht kennen. // Sevdalinkaların çoğu yazarını bilmediğimiz halk şarkılarıdır.', 'narodne pjesme'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Odakle dolazi riječ „sevdah“?', ['iz turskog, a izvorno iz arapskog', 'iz njemačkog', 'iz latinskog'], 0, { p: 'Riječ „sevdah“ dolazi od turske riječi „sevda“ – ljubav, čežnja – koja je arapskog porijekla.' }),
      C('true_false', 'All sevdalinkas have a known author. // Alle Sevdalinke haben einen bekannten Autor. // Bütün sevdalinkaların bilinen bir yazarı var.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      M('word_matching', [['sevdah', 'love, longing // Liebe, Sehnsucht // sevda, özlem'], ['dert', 'heartache // Herzeleid // dert'], ['saz', 'long-necked lute // Langhalslaute // saz'], ['harmonika', 'accordion // Akkordeon // akordeon']]),
    ],
  },
  3: {
    i: 'Read the story behind a sevdalinka about Sarajevo’s Bembaša. // Lies die Geschichte hinter einer Sevdalinka über die Bembaša in Sarajevo. // Saraybosna’nın Bembaša semti hakkındaki bir sevdalinkanın hikâyesini okuyun.',
    v: [
      n('kasaba', 'f', 'kasabe', 'small (Ottoman-era) town // die Kleinstadt (osmanisch geprägt) // kasaba'),
      n('ašik', 'm', 'ašici', 'lover|admirer (archaic) // der Verliebte (veraltet) // âşık', { reg: 'literary' }),
      vb('prenositi', 'prenosim,prenose,prenosio', 'to pass on|to transmit // weitergeben|übertragen // aktarmak'),
    ],
    rd: rd2('Kad ja pođoh na Bembašu', 'culture',
      'Malo koja sevdalinka je tako vezana za jedno mjesto kao „Kad ja pođoh na Bembašu“. Bembaša je dio Sarajeva na istočnom kraju grada, gdje Miljacka izlazi iz kanjona. Nekada je tu bila brana i mjesto na kojem su se ljudi ljeti kupali, šetali i, naravno, gledali jedni druge.\n\nPjesma počinje stihom „Kad ja pođoh na Bembašu, na Bembašu na vodu“. Pjevač, dakle, ide na vodu – a u narodnoj poeziji odlazak na vodu, na izvor ili česmu, često je prilika za susret mladića i djevojke. Nije slučajno što su upravo česme i bunari tako česti u sevdalinkama: to su bila rijetka mjesta gdje su se mladi mogli vidjeti bez nadzora porodice.\n\nKao i većina sevdalinki, ova je pjesma anonimna. Prenosila se s generacije na generaciju, pa postoje različite verzije teksta i melodije. Svaki izvođač je, kako kažu muzičari, „malo svoja“ – dodaje ukras, produžava jedan ton, mijenja tempo.\n\nDanas je Bembaša i dalje omiljeno šetalište Sarajlija. Mnogi koji tamo prošetaju, kažu, nesvjesno zapjevuše prvi stih – čak i oni koji ostatak pjesme ne znaju. (Ovaj tekst je slobodan opis, a ne historijski izvor; detalje treba provjeriti.)',
      [['brana', 'weir|dam // das Wehr|der Damm // bent|baraj'], ['slučajno', 'by chance // zufällig // tesadüfen'], ['bunar', 'well (water) // der Brunnen (Ziehbrunnen) // kuyu'], ['ukras', 'ornament|embellishment // die Verzierung // süs'], ['šetalište', 'promenade // die Promenade // gezinti yeri']],
      [
        qi('Šta je tema teksta?', ['pozadina jedne sevdalinke i mjesta o kojem pjeva', 'kako se gradi brana', 'biografija jednog pjevača'], 0),
        qs('Gdje se nalazi Bembaša?', ['na istočnom kraju Sarajeva, uz Miljacku', 'u Mostaru', 'u centru Tuzle'], 0),
        qm('Zašto se u sevdalinkama često spominju česme i bunari?', ['Bila su mjesta gdje su se mladi mogli sresti.', 'Bili su jedini izvori pitke vode u gradu.', 'Tamo su se održavali koncerti.'], 0),
        qt('Postoji samo jedna, službena verzija ove pjesme.', 1),
        qv('Izraz „svaki izvođač je malo svoja“ znači da …', ['svaka izvedba je pomalo drugačija', 'pjesma pripada jednoj osobi', 'izvođač ne poštuje tekst'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the ideas as in the text. // Ordne die Ideen wie im Text. // Fikirleri metindeki sırayla dizin.', 'Bembaša je mjesto na istoku Sarajeva. || Odlazak na vodu je u narodnoj poeziji prilika za susret. || Pjesma je anonimna i postoji u više verzija. || I danas mnogi na Bembaši zapjevuše prvi stih.'),
      C('contextual_vocabulary', '„Nesvjesno zapjevuše“ – šta znači „nesvjesno“?', ['a da to ni ne primijete', 'vrlo glasno', 'za novac'], 0),
    ],
  },
  4: {
    i: 'Poetic word order: Kad ja pođoh …, srce moje, pjesma tužna. // Poetische Wortstellung. // Şiirsel söz dizimi.',
    v: [
      n('inverzija', 'f', 'inverzije', 'inversion // die Inversion // devrik yapı'),
      n('rima', 'f', 'rime', 'rhyme // der Reim // uyak|kafiye'),
    ],
    s: [
      s('U stihu „dušo moja“ zamjenica dolazi iza imenice.', 'In the line “dušo moja” the pronoun comes after the noun. // In der Zeile „dušo moja“ steht das Pronomen nach dem Nomen. // “dušo moja” dizesinde zamir isimden sonra geliyor.', 'dušo moja'),
      s('Pjesnik koristi inverziju da bi sačuvao rimu.', 'The poet uses inversion to keep the rhyme. // Der Dichter nutzt die Inversion, um den Reim zu erhalten. // Şair uyağı korumak için devrik yapı kullanıyor.', 'inverziju'),
    ],
    g: gn('bs-g-poetic-word-order', 'Songs and poems often change the neutral order: noun before adjective (pjesma tužna), possessive after the noun (srce moje, dušo moja), verb at the start or end, ellipsis of the verb (Ja u čaršiju, a ona na prozor), archaic forms (aorist pođoh, vocative sejo). To understand a line, put it into neutral order first, then ask what is stressed and why (rhythm, rhyme, emotion). // Lieder/Gedichte ändern die neutrale Ordnung: Nomen vor Adjektiv, Possessiv nachgestellt, Verb vorn/hinten, Ellipse, archaische Formen. Erst neutral ordnen, dann fragen, was betont wird. // Şarkı/şiirler nötr sırayı değiştirir: isim sıfattan önce, iyelik sonda, fiil başta/sonda, eksiltme, eski biçimler. Önce nötr sıraya koyun, sonra neyin vurgulandığını sorun.',
      [['Sa prozora gleda djevojka mlada.', 'A young girl is looking from the window. // Vom Fenster schaut ein junges Mädchen. // Pencereden genç bir kız bakıyor.']]),
    xa: 'o1 t0',
    x: [
      I('sentence_transformation', 'Neutral order: “Kuću staru ostavih.” → (perfect, neutral) // Neutrale Ordnung (Perfekt): // Nötr sıra (perfekat):', 'Ostavio sam staru kuću.|Ostavila sam staru kuću.'),
      M('word_matching', [['srce moje', 'moje srce'], ['oči crne', 'crne oči'], ['noći tiha', 'tiha noći'], ['sejo moja', 'moja sejo']], { i: 'Match poetic and neutral order. // Poetisch und neutral zuordnen. // Şiirsel ve nötr sırayı eşleştirin.' }),
      C('correct_sentence_selection', 'Which line contains an ellipsis (missing verb)? // Welche Zeile enthält eine Ellipse? // Hangi dizede eksiltme var?', ['Ja na sabah, a ti u čaršiju.', 'Ja idem na sabah, a ti ideš u čaršiju.', 'Idem na sabah.'], 0),
    ],
  },
  5: {
    i: 'Listen: a musician talks about rock in Sarajevo. The musician is invented. // Hör: ein Musiker über Rock in Sarajevo. Der Musiker ist erfunden. // Dinleyin: bir müzisyen Saraybosna’daki rock’ı anlatıyor. Müzisyen uydurmadır.',
    v: [
      n('rok scena', 'f', null, 'rock scene // die Rockszene // rock sahnesi'),
      n('bend', 'm', 'bendovi', 'band // die Band // müzik grubu', { id: 'bend-b2' }),
      n('turneja', 'f', 'turneje', 'tour (concert) // die Tournee // turne'),
    ],
    s: [
      s('Osamdesetih je sarajevska rok scena bila poznata u cijeloj Jugoslaviji.', 'In the eighties the Sarajevo rock scene was known throughout Yugoslavia. // In den Achtzigern war die Sarajevoer Rockszene in ganz Jugoslawien bekannt. // Seksenlerde Saraybosna rock sahnesi bütün Yugoslavya’da tanınıyordu.', 'rok scena'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the musician say about Sarajevo bands in the 1980s? // Was sagt der Musiker über Sarajevoer Bands der 80er? // Müzisyen 1980’lerin Saraybosna gruplarından ne söylüyor?', ['They mixed rock with local humour and folk elements. // Sie mischten Rock mit lokalem Humor und Folkelementen. // Rock’ı yerel mizah ve halk öğeleriyle karıştırdılar.', 'They only sang in English. // Sie sangen nur auf Englisch. // Sadece İngilizce söylediler.', 'They never played outside Sarajevo. // Sie spielten nie außerhalb Sarajevos. // Saraybosna dışında hiç çalmadılar.'], 0, { i: LISTEN, a: 'Ja sam izmišljeni muzičar, ali ono o čemu pričam mnogi su stvarno doživjeli. Kad sam bio klinac, osamdesetih, Sarajevo je bilo jedan od centara jugoslovenskog roka. Bendovi su miješali rok sa sevdahom, s narodnom muzikom, a najviše s humorom – sarajevskim, onim „iz mahale“. Pjevalo se o komšijama, o tramvaju, o fudbalu. Kad su išli na turneju po Jugoslaviji, publika u Beogradu ili Zagrebu je znala sve tekstove. Ja sam tada pjevušio njihove pjesme pod tušem i sanjao da ću jednog dana stajati na toj bini.' }),
      C('speaker_intention', 'Why does the speaker say he is invented but people really lived this? // Warum sagt er, er sei erfunden, die Leute hätten es aber erlebt? // Konuşmacı neden uydurma olduğunu ama insanların bunu gerçekten yaşadığını söylüyor?', ['to separate fiction from the general historical picture // um Fiktion vom allgemeinen Bild zu trennen // kurguyu genel tarihsel tablodan ayırmak için', 'to joke // um zu scherzen // şaka yapmak için', 'to sell tickets // um Karten zu verkaufen // bilet satmak için'], 0, { a: 'Ja sam izmišljeni muzičar, ali ono o čemu pričam mnogi su stvarno doživjeli.' }),
      C('identify_spoken_word', I2.spot, ['turneja', 'tunel', 'tribina'], 0, { a: 'turneja' }),
    ],
  },
  6: {
    i: 'Going to a concert: Amra and Emir buy tickets and plan the evening. // Ins Konzert gehen: Amra und Emir kaufen Karten. // Konsere gitmek: Amra ve Emir bilet alıyor.',
    r: 'karta rasprodan',
    v: [
      n('predgrupa', 'f', 'predgrupe', 'support act|opening act // die Vorband // ön grup'),
      n('bis', 'm', null, 'encore // die Zugabe // bis', { id: 'bis-b2' }),
      n('aplauz', 'm', 'aplauzi', 'applause // der Applaus // alkış'),
    ],
    d: dl('Karte za Skenderiju // Karten für die Skenderija // Skenderija biletleri', 'Amra and Emir talk on the phone about a concert by an (invented) band, “Sedmi sprat”, at the Skenderija hall. // Amra und Emir telefonieren über ein Konzert der (erfundenen) Band „Sedmi sprat“. // Amra ve Emir (uydurma) “Sedmi sprat” grubunun konseri hakkında telefonda konuşuyor.', [
      ['Amra', 'Emire, jesi li vidio? „Sedmi sprat“ svira u Skenderiji u subotu! Karte su skoro rasprodane.', 'Emir, did you see? “Sedmi sprat” are playing at Skenderija on Saturday! The tickets are almost sold out. // Emir, hast du gesehen? „Sedmi sprat“ spielt am Samstag in der Skenderija! Die Karten sind fast ausverkauft. // Emir, gördün mü? “Sedmi sprat” cumartesi Skenderija’da çalıyor! Biletler neredeyse tükendi.'],
      ['Emir', 'Ozbiljno? Uzmi i meni jednu, vratit ću ti pare. Ko im je predgrupa?', 'Seriously? Get one for me too, I’ll pay you back. Who’s their support act? // Im Ernst? Hol mir auch eine, ich geb dir das Geld zurück. Wer ist die Vorband? // Ciddi misin? Bana da bir tane al, parasını veririm. Ön grupları kim?'],
      ['Amra', 'Neki mladi bend iz Zenice, ne znam ih. Počinju u osam, a „Sedmi sprat“ izlazi oko pola deset.', 'Some young band from Zenica, I don’t know them. They start at eight, and “Sedmi sprat” come on at about half past nine. // Irgendeine junge Band aus Zenica, kenne ich nicht. Sie fangen um acht an, „Sedmi sprat“ kommt gegen halb zehn. // Zenica’dan genç bir grup, tanımıyorum. Sekizde başlıyorlar, “Sedmi sprat” dokuz buçuk gibi çıkıyor.'],
      ['Emir', 'Onda da dođemo ranije, da čujemo i njih? Možda nas iznenade.', 'Shall we come earlier then, to hear them too? Maybe they’ll surprise us. // Sollen wir dann früher kommen, um die auch zu hören? Vielleicht überraschen sie uns. // O zaman daha erken gelelim mi, onları da dinleriz? Belki bizi şaşırtırlar.'],
      ['Amra', 'Važi. I nemoj kao prošli put otići prije bisa! Najbolju pjesmu su svirali tek na kraju.', 'OK. And don’t leave before the encore like last time! They only played the best song at the very end. // Okay. Und geh nicht wie letztes Mal vor der Zugabe! Das beste Lied spielten sie erst ganz am Ende. // Tamam. Ve geçen sefer gibi bisten önce gitme! En iyi şarkıyı en sonda çaldılar.'],
      ['Emir', 'Znam, znam. Ali zadnji tramvaj je bio u jedanaest… Ovaj put idemo pješice, pa makar do ponoći aplauz trajao.', 'I know, I know. But the last tram was at eleven… This time we’ll walk, even if the applause lasts until midnight. // Ich weiß. Aber die letzte Straßenbahn fuhr um elf … Diesmal gehen wir zu Fuß, und wenn der Applaus bis Mitternacht dauert. // Biliyorum, biliyorum. Ama son tramvay on birdeydi… Bu sefer yürüyerek gideriz, alkış gece yarısına kadar sürse bile.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why did Emir leave early last time? // Warum ist Emir letztes Mal früher gegangen? // Emir geçen sefer neden erken çıktı?', ['because of the last tram // wegen der letzten Straßenbahn // son tramvay yüzünden', 'he didn’t like the band // die Band gefiel ihm nicht // grubu beğenmedi', 'he was ill // er war krank // hastaydı'], 0),
      C('dialogue_comprehension', 'When does the main band start? // Wann beginnt die Hauptband? // Ana grup ne zaman başlıyor?', ['around 9:30 // gegen 21:30 // 21.30 civarı', 'at 8 // um 20 Uhr // saat 20.00’de', 'at 11 // um 23 Uhr // saat 23.00’te'], 0),
      I('sentence_transformation', 'Report: Amra: „Karte su skoro rasprodane.“ → Amra je rekla … // Indirekte Rede: // Dolaylı anlatım:', 'Amra je rekla da su karte skoro rasprodane.'),
      C('dialogue_completion', '„Ko im je predgrupa?“ – „___“ // Ergänze den Dialog. // Diyaloğu tamamlayın.', ['Neki mladi bend, ne znam ih još.', 'Predgrupa je u subotu.', 'Karte su skupe.'], 0),
    ],
  },
  7: {
    i: 'The aorist in songs and lively speech: pođoh, rekoh, ode. // Der Aorist in Liedern und lebhafter Rede. // Şarkılarda ve canlı konuşmada aorist.',
    r: 'odoh',
    v: [
      v('pođoh', 'verb', 'I set off (aorist of poći) // ich brach auf (Aorist) // yola çıktım (aorist)', { f: { '3sg': 'pođe', '3pl': 'pođoše' } }),
      vb('zapjevati', 'zapjevam,zapjevaju,zapjevao', 'to start singing|to burst into song // anfangen zu singen // şarkı söylemeye başlamak', { f: { 'aorist-3sg': 'zapjeva' } }),
    ],
    s: [
      s('Uze saz, pogleda kroz prozor i tiho zapjeva.', 'He took the saz, looked out of the window and quietly began to sing. // Er nahm die Saz, schaute aus dem Fenster und begann leise zu singen. // Sazı aldı, pencereden baktı ve usulca şarkıya başladı.', 'zapjeva'),
      s('E, odoh ja, kasno je, sutra radim.', 'Right, I’m off, it’s late, I’m working tomorrow. // So, ich bin weg, es ist spät, ich arbeite morgen. // Eee, ben kaçtım, geç oldu, yarın çalışıyorum.', 'odoh', { reg: 'colloquial' }),
      s('Pođoh na koncert, a ono – rasprodano!', 'I set off for the concert, and what do you know – sold out! // Ich machte mich auf zum Konzert, und siehe da – ausverkauft! // Konsere doğru yola çıktım, bir de ne göreyim – biletler tükenmiş!', 'Pođoh'),
    ],
    g: gn('bs-g-aorist', 'The aorist (mostly perfective verbs, no auxiliary) is typical of songs, literature and lively speech for things that have just happened. Endings: -h/-oh, -e/-∅, -smo/-osmo, -ste/-oste, -še/-oše: pođoh, pođe, pođosmo, pođoste, pođoše; uzeh, uze, uzesmo, uzeše. Consonant change in 2nd/3rd sg.: rekoh – reče, mogoh – može. In speech: Odoh ja! (I’m off), Ode autobus! (The bus has gone.) // Aorist (meist perfektiv, ohne Hilfsverb): Lieder, Literatur, lebhafte Rede. Endungen -h, -e, -smo, -ste, -še; rekoh – reče. Mündlich: Odoh ja! Ode autobus! // Aorist (çoğunlukla bitmiş, yardımcı fiilsiz): şarkılar, edebiyat, canlı konuşma. Ekler -h, -e, -smo, -ste, -še; rekoh – reče. Konuşmada: Odoh ja! Ode autobus!',
      [['Ode zadnji tramvaj, moramo pješice.', 'The last tram has gone, we have to walk. // Die letzte Straßenbahn ist weg, wir müssen laufen. // Son tramvay gitti, yürümek zorundayız.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['pođoh', 'pošao sam'], ['reče', 'rekao je'], ['ode', 'otišao je'], ['dođoše', 'došli su']], { i: 'Match aorist and perfect. // Aorist und Perfekt zuordnen. // Aorist ve perfekatı eşleştirin.' }),
      I('sentence_transformation', 'Perfect → aorist: “Ustao je i otišao.” → // Perfekt → Aorist: // Perfekat → aorist:', 'Usta i ode.|Ustade i ode.'),
      Z('verb_conjugation', 'Kad ja ___ na Bembašu … (poći, aorist, ja)', ['pođoh'], 'When I set off for Bembaša … // Als ich zur Bembaša aufbrach … // Ben Bembaša’ya doğru yola çıkınca …'),
    ],
  },
  8: {
    i: 'Write a concert review. // Schreib eine Konzertkritik. // Bir konser eleştirisi yazın.',
    v: [
      n('kritika', 'f', 'kritike', 'review|criticism // die Kritik|die Rezension // eleştiri'),
      n('ozvučenje', 'n', null, 'sound system|PA // die Beschallung|die Tonanlage // ses sistemi'),
    ],
    s: [
      s('Ozvučenje je bilo loše, pa se tekst gotovo nije čuo.', 'The sound was bad, so the lyrics could hardly be heard. // Die Tonanlage war schlecht, man hörte den Text kaum. // Ses sistemi kötüydü, sözler neredeyse duyulmuyordu.', 'Ozvučenje'),
    ],
    xa: 't0',
    x: [
      W('description', 'Write a concert review (150–190 words) of a real concert you attended or an invented one (say which): who, where, atmosphere, performance, sound, highlights, weaknesses, recommendation. Use at least one aorist or a lively narrative present. // Schreib eine Konzertkritik (150–190 Wörter) über ein echtes oder erfundenes Konzert (sag, welches). // Gerçek ya da uydurma (hangisi olduğunu belirtin) bir konser için eleştiri yazın (150–190 kelime).', 150, 190,
        '„Sedmi sprat“ u Skenderiji: tri sata bez daha (izmišljeni koncert)\n\nKad se u subotu u pola deset ugasiše svjetla, dvorana Skenderija je već bila puna. Predgrupa iz Zenice zagrijala je publiku solidnim, ali predugim nastupom, pa su neki gledali na sat.\n\nA onda – prvi akord, i cijela dvorana zapjeva. „Sedmi sprat“ je odsvirao gotovo sve svoje hitove, ali i nekoliko novih pjesama, koje je publika primila nešto hladnije. Pjevačica je između pjesama pričala s publikom, šalila se na sarajevski način i u jednom trenutku sišla s bine da pjeva među ljudima.\n\nNajveći nedostatak bilo je ozvučenje: u prvom dijelu koncerta tekst se jedva razumio, a bubanj je bio preglasan. U drugom dijelu je bilo bolje.\n\nVrhunac večeri bio je bis: akustična verzija stare sevdalinke, samo uz gitaru i harmoniku. Na nekoliko minuta dvorana je potpuno utihnula.\n\nZaključak: koncert s manama, ali s dušom. Ko ga je propustio, ima se za čim kajati.',
        ck2('Structure: introduction, performance, strengths, weaknesses, conclusion. // Aufbau: Einleitung, Auftritt, Stärken, Schwächen, Fazit. // Yapı: giriş, performans, güçlü ve zayıf yanlar, sonuç.', 'I said clearly whether the concert is real or invented. // Echt oder erfunden angegeben. // Konserin gerçek mi uydurma mı olduğunu belirttim.', 'opin', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('vocabulary_in_context', 'Publika je tražila ___, pa je bend odsvirao još dvije pjesme.', ['bis', 'predgrupu', 'ozvučenje'], 0),
    ],
  },
  9: {
    i: 'Present your favourite song. // Stell dein Lieblingslied vor. // En sevdiğiniz şarkıyı tanıtın.',
    v: [
      vb('dirnuti', 'dirnem,dirnu,dirnuo', 'to move|to touch (emotionally) // berühren|rühren // dokunmak|duygulandırmak'),
    ],
    s: [
      s('Ova pjesma me dirnula kad sam je prvi put čula.', 'This song moved me when I heard it for the first time. // Dieses Lied hat mich berührt, als ich es zum ersten Mal hörte. // Bu şarkı onu ilk duyduğumda beni duygulandırdı.', 'dirnula', { alt: ['Ova pjesma me dirnula kad sam je prvi put čuo.'] }),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present a song that matters to you (2 minutes): title, performer, genre, what it is about, one line you like (translated into Bosnian), why it moves you. // Stell ein Lied vor, das dir viel bedeutet (2 Minuten). // Sizin için önemli bir şarkıyı tanıtın (2 dakika).', m: 'Moja omiljena pjesma je jedna stara turska narodna pjesma, „Uzun ince bir yoldayım“, koju je napisao i pjevao Âşık Veysel. Pjesma govori o životu kao o dugom, uskom putu kojim idemo danju i noću. Jedan stih bih preveo ovako: „Na dugom sam, uskom putu, idem danju i noću.“ Melodija je jednostavna, samo glas i saz, ali upravo zato djeluje tako snažno. Prvi put sam je čuo od djeda, koji ju je pjevušio dok je radio u bašti. Kad je danas čujem, uvijek se sjetim njega. Rekao bih da je to za mene turski sevdah.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      R('free_conversation', 'A friend says traditional music is boring and only for old people. Respond. // Ein Freund sagt, traditionelle Musik sei langweilig und nur für Alte. // Bir arkadaşınız geleneksel müziğin sıkıcı ve sadece yaşlılar için olduğunu söylüyor.', [
        ['Tarik', 'Sevdalinke? Ma to slušaju samo nana i dedo.', 'Sevdalinkas? Oh, only grandma and grandpa listen to those. // Sevdalinke? Das hören doch nur Oma und Opa. // Sevdalinka mı? Onları sadece ninem ve dedem dinler.'],
        ['Ti', '…', true],
        ['Tarik', 'Dobro, a koju bi mi preporučio za početak?', 'OK, and which one would you recommend to start with? // Gut, und welche würdest du mir zum Einstieg empfehlen? // Tamam, başlangıç için hangisini önerirsin?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Review: music vocabulary, poetic word order, the aorist in songs. // Wiederholung: Musikwortschatz, poetische Wortstellung, Aorist. // Tekrar: müzik kelimeleri, şiirsel söz dizimi, aorist.',
    r: '*', xm: 6,
    s: [
      s('Pjevačica uze gitaru i zapjeva staru pjesmu bez ozvučenja.', 'The singer took the guitar and began singing an old song without amplification. // Die Sängerin nahm die Gitarre und sang ein altes Lied ohne Verstärkung. // Şarkıcı gitarı aldı ve ses sistemi olmadan eski bir şarkıya başladı.', 'zapjeva'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Riječi pjesme napisao je poznati ___.', ['tekstopisac', 'refren', 'aplauz'], 0),
      I('sentence_transformation', 'Neutral order: “Pjesmu tužnu pjeva djevojka mlada.” → // Neutrale Ordnung: // Nötr sıra:', 'Mlada djevojka pjeva tužnu pjesmu.'),
      C('tense_selection', 'Lively speech: “The bus has just gone!” // Lebhafte Rede: „Der Bus ist gerade weg!“ // Canlı konuşma: “Otobüs az önce gitti!”', ['Ode autobus!', 'Ići će autobus!', 'Autobus ide.'], 0),
      C('listen_select', 'What does the radio host announce? // Was kündigt die Moderatorin an? // Sunucu neyi duyuruyor?', ['an extra concert because the first is sold out // ein Zusatzkonzert, weil das erste ausverkauft ist // ilki tükendiği için ek bir konser', 'a cancelled tour // eine abgesagte Tournee // iptal edilen bir turne', 'a new album only // nur ein neues Album // sadece yeni bir albüm'], 0, { i: LISTEN, a: 'Dobre vijesti za sve koji nisu stigli kupiti karte: pošto je subotnji koncert rasprodan, bend je najavio i dodatni koncert u nedjelju. Karte su u prodaji od sutra.' }),
      W('short_message', 'Write a message (40–60 words) inviting a friend to a concert: who plays, when, where, tickets, why it is worth going. // Lade einen Freund zu einem Konzert ein (40–60 Wörter). // Bir arkadaşınızı konsere davet eden bir mesaj yazın (40–60 kelime).', 40, 60, 'Hej Lejla! U petak u Narodnom pozorištu nastupa jedna mlada pjevačica sevdalinki – kažu da je fenomenalna uživo. Počinje u osam, karte su još u prodaji, nisu skupe. Hajde sa mnom, garantujem da ćeš pjevušiti cijelu sedmicu poslije! Javi do srijede da kupim dvije.', ck2('task', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
};
