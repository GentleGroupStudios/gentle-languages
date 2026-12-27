const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c22 — Metinde Bağdaşıklık (discourse-cohesion). Feature article, talk, drafts and editing dialogue are fictional.
const ch = {
  1: {
    i: 'Cohesive devices: cohesion, reference, in addition, similarly, in this context, namely, accordingly, on the one hand. // Kohäsionsmittel. // Kohezivna sredstva.',
    r: 'tutarlilik soz-konusu ayrica ote-yandan kisacasi',
    v: [
      n('bağdaşıklık', 'cohesion (of a text) // die Kohäsion // kohezija'),
      n('gönderim', 'reference (linguistic) // der Verweis|die Referenz // upućivanje|referenca'),
      ph('bunun yanı sıra', 'in addition to this|besides // darüber hinaus // pored toga|osim toga'),
      ph('benzer biçimde', 'similarly|in a similar way // in ähnlicher Weise // na sličan način'),
      ph('bu bağlamda', 'in this context // in diesem Zusammenhang // u tom kontekstu'),
      ph('şöyle ki', 'namely|that is to say|as follows // und zwar|nämlich // naime|to jest'),
      ph('buna göre', 'accordingly|according to this // demnach|demzufolge // prema tome'),
      ph('bir taraftan', 'on the one hand // einerseits // s jedne strane'),
    ],
    s: [
      s('Metnin bağdaşıklığı, cümleler arasındaki bağlantılardan anlaşılır.', 'A text\'s cohesion can be seen in the links between sentences. // Kohäsion zeigt sich in den Verbindungen. // Kohezija teksta vidi se po vezama između rečenica.', 'bağdaşıklığı'),
      s('"Bu" zamiri, bir önceki cümleye gönderim yapıyor.', 'The pronoun "bu" refers back to the previous sentence. // Verweist auf den vorigen Satz. // Zamjenica „bu“ upućuje na prethodnu rečenicu.', 'gönderim'),
      s('Proje bütçeyi aştı; bunun yanı sıra teslim tarihi de kaçırıldı.', 'The project went over budget; in addition, the deadline was missed. // Darüber hinaus … // Projekat je premašio budžet; pored toga, probijen je i rok.', 'bunun yanı sıra'),
      s('Kuzey bölgelerde yağış azaldı; benzer biçimde göllerin seviyesi de düştü.', 'Rainfall has decreased in the northern regions; similarly, lake levels have fallen. // In ähnlicher Weise … // U sjevernim regijama smanjile su se padavine; na sličan način opao je i nivo jezera.', 'benzer biçimde'),
      s('Bu bağlamda, eğitimin önemi bir kez daha ortaya çıkıyor.', 'In this context, the importance of education becomes clear once again. // In diesem Zusammenhang … // U tom kontekstu, važnost obrazovanja još jednom dolazi do izražaja.', 'Bu bağlamda'),
      s('Planımız basit; şöyle ki, önce verileri toplayacağız, sonra analiz edeceğiz.', 'Our plan is simple, namely: first we\'ll collect the data, then analyse it. // Und zwar … // Naš plan je jednostavan; naime, prvo ćemo prikupiti podatke, pa ih analizirati.', 'şöyle ki'),
      s('Anket sonuçlarına göre katılımcılar memnun; buna göre programa devam edilecek.', 'According to the survey, the participants are satisfied; accordingly, the programme will continue. // Demnach … // Prema rezultatima ankete učesnici su zadovoljni; prema tome, program će se nastaviti.', 'buna göre'),
      s('Bir taraftan yeni işler açılıyor, diğer taraftan nitelikli çalışan bulmak zorlaşıyor.', 'On the one hand new jobs are being created; on the other, finding qualified staff is getting harder. // Einerseits … andererseits … // S jedne strane otvaraju se nova radna mjesta, s druge je sve teže naći kvalifikovane radnike.', 'Bir taraftan'),
    ],
    x: [
      M('word_matching', [['bunun yanı sıra', 'in addition // darüber hinaus // pored toga'], ['benzer biçimde', 'similarly // ähnlich // na sličan način'], ['şöyle ki', 'namely // und zwar // naime'], ['buna göre', 'accordingly // demnach // prema tome'], ['bu bağlamda', 'in this context // in diesem Zusammenhang // u tom kontekstu']]),
      K('word_categorization', [['adding // hinzufügen // dodavanje', ['bunun yanı sıra', 'ayrıca', 'benzer biçimde']], ['explaining / concluding // erklären, folgern // objašnjavanje, zaključivanje', ['şöyle ki', 'buna göre', 'bu bağlamda']], ['contrasting // kontrastieren // suprotstavljanje', ['bir taraftan … diğer taraftan', 'öte yandan']]]),
      C('vocabulary_in_context', 'Kira fiyatları yükseldi; ___ ulaşım ücretlerine de zam geldi.', ['bunun yanı sıra', 'şöyle ki', 'bir taraftan'], 0),
      Z('fill_blank', 'Sorun açık; ___ ki, bütçe ihtiyaçları karşılamıyor. · Bir ___ maliyetler artıyor, diğer taraftan gelirler düşüyor.', ['şöyle :: şöyle,böyle,öyle', 'taraftan :: taraftan,yanda,kere']),
      I('vocabulary_recall', 'Turkish term for "cohesion (of a text)"? // „Kohäsion“? // „kohezija“?', 'bağdaşıklık'),
    ],
  },
  2: {
    i: 'Reading: a well-structured (fictional) feature article – a portrait of a town\'s last watchmaker; notice how the paragraphs are linked. // Lesen: eine gut strukturierte (fiktive) Reportage. // Čitanje: dobro strukturirana (izmišljena) reportaža.',
    v: [
      ph('sözü edilen', 'the … mentioned|in question // der/die erwähnte // spomenuti|pomenuti'),
      n('ilki', 'the first (one)|the former // der/die/das Erste|Ersteres // prvi|prvo (od navedenih)'),
      adj('toparlayıcı', 'summarising|that ties things together // zusammenfassend // sumirajući|koji zaokružuje'),
      ph('bu çerçevede', 'within this framework|in this regard // in diesem Rahmen // u tom okviru'),
    ],
    s: [
      s('Sözü edilen kitap, şehrin kütüphanesinde bulunmuyor.', 'The book mentioned isn\'t available in the city library. // Das erwähnte Buch. // Spomenuta knjiga ne nalazi se u gradskoj biblioteci.', 'Sözü edilen'),
      s('İki teklif aldık; ilki daha cazip görünüyor.', 'We received two offers; the first looks more attractive. // Das erste wirkt attraktiver. // Dobili smo dvije ponude; prva izgleda privlačnije.', 'ilki'),
      s('Yazının son paragrafı toparlayıcı bir işlev görüyor.', 'The last paragraph of the article has a summarising function. // Eine zusammenfassende Funktion. // Posljednji pasus teksta ima sumirajuću funkciju.', 'toparlayıcı'),
      s('Bu çerçevede, gençlere yönelik atölyeler düzenlenecek.', 'Within this framework, workshops for young people will be organised. // In diesem Rahmen … // U tom okviru bit će organizovane radionice za mlade.', 'Bu çerçevede'),
    ],
    rd: rd('Zamanı Tamir Eden Adam', 'article',
      '(Bu kurgusal bir röportaj-yazıdır; kasaba, kişi ve dükkân gerçek değildir.)\n\nKasabanın çarşısındaki küçük dükkânın camında hâlâ elle yazılmış bir not asılı: "Saat tamir edilir." Notu yazan, kırk iki yıldır aynı tezgâhta çalışan Rüştü Usta. Kendisi, kasabada kalan son saatçi.\n\nRüştü Usta mesleğe on üç yaşında, çırak olarak başlamış. O yıllarda çarşıda dört saatçi varmış. Bunların ilki, ustasının dükkânıymış; sonuncusu ise on yıl önce kapanmış. "İnsanlar artık saati telefondan okuyor," diyor usta, gözlüğünü burnunun ucuna indirirken. "Bu da gayet doğal. Ama bir saat sadece zamanı göstermez, bir hatırayı da taşır."\n\nSözü edilen hatıralar, dükkânın raflarında sıra sıra duruyor. Şöyle ki, her saatin üzerinde küçük bir etiket var: Bir dedenin askerlik hatırası, bir gelinin çeyizinden çıkan masa saati, bir öğretmenin emeklilik hediyesi. Bunların yanı sıra, sahibi hiç geri gelmeyen birkaç saat de var. Usta onları satmıyor: "Belki bir gün torunları gelir," diyor.\n\nUstanın işi yalnızca saat tamiri değil. Benzer biçimde, kasabanın gençleri de zaman zaman dükkâna uğruyor. Bir kısmı eski bir saati sosyal medyada satmak için değerini öğrenmek istiyor; bir kısmı ise sadece meraktan geliyor. Rüştü Usta bu ziyaretlerden memnun. Bu çerçevede, belediyeyle birlikte yaz aylarında gençlere yönelik küçük bir atölye düzenlemeyi planlıyor.\n\nYine de geleceğe dair kaygıları var. Bir taraftan, el işçiliğine olan ilginin yeniden arttığını görüyor; diğer taraftan, mesleği öğrenmek için yıllarını verecek bir çırak bulmanın kolay olmadığını biliyor. "Bu iş sabır ister," diyor. "Sabır da artık en nadir parça."\n\nDükkândan çıkarken duvardaki onlarca saat aynı anda öğleni çalıyor. Hepsi aynı dakikada. Rüştü Usta gülümsüyor: "Gördünüz mü? Burada zaman hâlâ birlikte akıyor."',
      null,
      [
        q('main_idea', 'Yazının ana konusu nedir?', ['Kasabanın son saatçisi ve mesleğinin geleceği', 'Akıllı telefonların teknik özellikleri', 'Belediyenin bütçesi'], 0),
        q('contextual_vocabulary', '"Bunların ilki, ustasının dükkânıymış; sonuncusu ise on yıl önce kapanmış." "Bunlar" neye gönderim yapıyor?', ['Çarşıdaki dört saatçiye', 'Saatlere', 'Gençlere'], 0),
        q('specific_information', 'Rüştü Usta neden bazı saatleri satmıyor?', ['Sahiplerinin torunları bir gün gelebilir diye', 'Bozuk oldukları için', 'Çok değerli oldukları için'], 0),
        q('mc_comprehension', '"Şöyle ki" ifadesi üçüncü paragrafta hangi işlevi görüyor?', ['Önceki cümledeki "hatıraları" açıklayıp örneklendiriyor.', 'Karşıtlık bildiriyor.', 'Yazıyı bitiriyor.'], 0),
        q('true_false', 'Usta, insanların saati telefondan okumasını doğal karşılıyor.', ['Doğru', 'Yanlış'], 0),
        q('mc_comprehension', 'Son paragrafın işlevi nedir?', ['Güçlü bir görüntüyle yazıyı toparlamak', 'Yeni bir konu açmak', 'İstatistik vermek'], 0),
      ],
      [['tezgâh', 'workbench // Werkbank // radni sto'], ['çırak', 'apprentice // Lehrling // šegrt'], ['çeyiz', 'dowry, trousseau // Aussteuer // ćeiz, miraz'], ['el işçiliği', 'craftsmanship // Handwerkskunst // ručni rad'], ['öğleni çalmak', 'to strike noon // Mittag schlagen // otkucati podne']]),
    x: [
      K('word_categorization', [['reference // Verweis // upućivanje', ['Kendisi', 'Bunların ilki', 'Sözü edilen hatıralar']], ['connectors // Konnektoren // veznici', ['Şöyle ki', 'Bunların yanı sıra', 'Bir taraftan … diğer taraftan', 'Bu çerçevede']]]),
      C('long_reading', 'How does the writer avoid repeating "Rüştü Usta" in every sentence? // Wie vermeidet der Autor Wiederholung? // Kako pisac izbjegava ponavljanje?', ['with "kendisi", "usta", subject drop // „kendisi“, „usta“, Subjektweglassung // s „kendisi“, „usta“ i izostavljanjem subjekta', 'by using only "o" // nur mit „o“ // samo s „o“', 'by never mentioning him // gar nicht // uopće ga ne spominje'], 0),
      O('sentence_ordering', 'Restore the order of the paragraph topics. // Ordne die Absatzthemen. // Poredaj teme pasusa.', 'Dükkân ve son saatçi tanıtılıyor. || Ustanın mesleğe başlaması ve saatçilerin azalması || Raflardaki saatler ve hatıraları || Gençlerin ziyaretleri ve atölye planı || Geleceğe dair kaygılar || Saatlerin öğleni çaldığı kapanış sahnesi'),
      M('definition_matching', [['çırak', 'bir ustanın yanında meslek öğrenen kişi'], ['çeyiz', 'evlenecek kızın evine götürdüğü eşyalar'], ['tezgâh', 'zanaatkârın üzerinde çalıştığı masa'], ['el işçiliği', 'makineyle değil elle yapılan iş']]),
    ],
  },
  3: {
    i: 'Grammar: reference – bu / o, söz konusu, sözü edilen / geçen, adı geçen, mezkûr, ilki … ikincisi, şöyle ki / şu, kendisi. // Grammatik: Verweise im Text. // Gramatika: upućivanje u tekstu.',
    v: [
      ph('adı geçen', 'aforementioned (person/institution) // oben genannt // gore navedeni|imenovani', { reg: 'formal' }),
      ph('sözü geçen', 'the … mentioned // erwähnt // pomenuti'),
      adj('mevzubahis', 'in question (Ottoman, formal) // betreffend (veraltet) // dotični|o kojem je riječ', { reg: 'formal', n: 'Ottoman equivalent of söz konusu. // = söz konusu. // = söz konusu.' }),
      n('artgönderim', 'anaphora (backward reference) // die Anapher|Rückverweis // anafora'),
    ],
    s: [
      s('Adı geçen kişi, toplantıya katılmadığını beyan etti.', 'The aforementioned person stated that he had not attended the meeting. // Die oben genannte Person. // Imenovana osoba izjavila je da nije prisustvovala sastanku.', 'Adı geçen'),
      s('Sözü geçen olay, yerel basında geniş yer buldu.', 'The incident mentioned was widely covered in the local press. // Der erwähnte Vorfall. // Pomenuti događaj dobio je dosta prostora u lokalnoj štampi.', 'Sözü geçen'),
      s('Mevzubahis olan para değil, güvendir.', 'What\'s at issue is not money but trust. // Es geht um Vertrauen. // Nije riječ o novcu, nego o povjerenju.', 'Mevzubahis'),
      s('"Onu" kelimesi burada bir artgönderim örneğidir.', 'The word "onu" here is an example of anaphora. // Ein Rückverweis. // Riječ „onu“ ovdje je primjer anafore.', 'artgönderim'),
    ],
    g: gn('tr-g-discourse-cohesion', 'Reference devices: bu/bunlar – the item just mentioned (most common in written Turkish); o/onlar – further back, or for people; söz konusu / sözü edilen / sözü geçen – "the … in question/mentioned"; adı geçen – aforementioned (persons, institutions; formal/legal); mevzubahis, mezkûr – Ottoman/legal equivalents; ilki … ikincisi / sonuncusu – the former … the latter; şöyle (ki) / şu – point FORWARD (cataphora): Sorun şu: …; kendisi – polite or formal "he/she" (Kendisiyle görüştük). Choose by register and distance; vary devices to avoid monotony. // Verweise: bu (soeben erwähnt), o (weiter zurück/Person), söz konusu/sözü edilen/geçen, adı geçen (formell), mevzubahis/mezkûr (osmanisch), ilki … ikincisi, şöyle ki/şu (vorausweisend), kendisi (höflich). // Upućivanje: bu (upravo spomenuto), o (dalje/osoba), söz konusu/sözü edilen/geçen, adı geçen (formalno), mevzubahis/mezkûr (osmanski), ilki … ikincisi, şöyle ki/şu (unaprijed), kendisi (učtivo).', [
      ['Şirket iki yeni ürün tanıttı. İlki bir akıllı saat, ikincisi ise kablosuz bir kulaklık.', 'The company presented two new products: the former a smartwatch, the latter wireless headphones. // Ersteres … Letzteres … // Firma je predstavila dva nova proizvoda: prvi je pametni sat, a drugi bežične slušalice.'],
      ['Hocamızı tebrik etmek istedik, ama kendisi tatildeymiş.', 'We wanted to congratulate our professor, but she was on holiday. // Aber sie war im Urlaub. // Htjeli smo čestitati profesorici, ali ona je bila na odmoru.'],
    ]),
    x: [
      Z('multiple_blanks', 'Belediye bir genelge yayımladı. ___ genelgeye göre parklarda mangal yasak. · İki aday var: ___ deneyimli, ikincisi genç. · Asıl sorun ___: Kimse sorumluluk almıyor.', ['Söz konusu :: Söz konusu,Şöyle,Adı geçen kişi', 'İlki :: İlki,Bu,Onlar', 'şu :: şu,bu,o']),
      C('correct_sentence_selection', 'Which sentence fits a formal court report? // Welcher Satz passt zu einem Gerichtsbericht? // Koja rečenica pristaje sudskom izvještaju?', ['Adı geçen şahıs, olay günü şehir dışında olduğunu beyan etmiştir.', 'O adam o gün şehirde değilmiş galiba.', 'Bu tip de şehir dışındaymış işte.'], 0),
      I('sentence_transformation', 'Replace the repeated noun with a reference: "Yeni bir müze açıldı. Yeni müze çok kalabalık." → Yeni bir müze açıldı. … çok kalabalık. // Ersetze die Wiederholung. // Zamijeni ponavljanje.', 'Müze|Bu müze|Söz konusu müze'),
      K('word_categorization', [['backward (anaphora) // rückverweisend // unazad', ['söz konusu', 'bu', 'adı geçen']], ['forward (cataphora) // vorausweisend // unaprijed', ['şöyle ki', 'şu:', 'aşağıdaki']]]),
      M('word_matching', [['mevzubahis', 'söz konusu'], ['mezkûr', 'adı geçen'], ['kendisi', 'o (kibar)'], ['sonuncusu', 'en son sayılan']]),
    ],
  },
  4: {
    i: 'Listening: a (fictional) structured talk on urban trees – signposting, transitions and summaries. // Hören: ein strukturierter (fiktiver) Vortrag über Stadtbäume. // Slušanje: strukturirano (izmišljeno) predavanje o gradskom drveću.',
    v: [
      ph('bir yandan', 'on the one hand|meanwhile // einerseits|nebenbei // s jedne strane|usput'),
      ph('bu noktada', 'at this point // an dieser Stelle // u ovom trenutku|na ovom mjestu'),
      ph('ikinci olarak', 'secondly // zweitens // drugo'),
      ph('konuyu dağıtmak', 'to stray from the topic // vom Thema abschweifen // skrenuti s teme'),
    ],
    s: [
      s('Bir yandan çalışıyor, bir yandan da yüksek lisans yapıyor.', 'On the one hand she works, and at the same time she\'s doing a master\'s. // Einerseits arbeitet sie … // S jedne strane radi, a s druge završava magistarski.', 'Bir yandan'),
      s('Bu noktada size kısa bir soru sormak istiyorum.', 'At this point I\'d like to ask you a short question. // An dieser Stelle … // Na ovom mjestu htio bih vam postaviti kratko pitanje.', 'Bu noktada'),
      s('İkinci olarak, maliyet konusuna değinmek istiyorum.', 'Secondly, I\'d like to touch on the issue of cost. // Zweitens … // Drugo, želim se osvrnuti na pitanje troškova.', 'İkinci olarak'),
      s('Sunum sırasında konuyu dağıtmamak için not kartları kullandı.', 'He used note cards during the presentation so as not to stray from the topic. // Um nicht abzuschweifen. // Tokom prezentacije koristio je kartice da ne bi skrenuo s teme.', 'konuyu dağıtmamak'),
    ],
    x: [
      C('extended_listening', 'How many main points does the speaker announce and cover? // Wie viele Hauptpunkte? // Koliko glavnih tačaka?', ['three: climate, health, economy // drei: Klima, Gesundheit, Wirtschaft // tri: klima, zdravlje, ekonomija', 'two // zwei // dvije', 'five // fünf // pet'], 0, { a: '(Kurgusal bir konuşma.) Değerli dinleyiciler, bugün size şehir ağaçlarının neden önemli olduğunu üç başlık altında anlatacağım: iklim, sağlık ve ekonomi. İlk olarak iklimden başlayalım. Ağaçlar, gölgeleri ve buharlaşma yoluyla çevrelerini serinletir; bu nedenle yazın ağaçlı sokaklar, betonla kaplı alanlara göre daha serin olabilir. İkinci olarak, sağlık boyutuna geçmek istiyorum. Yeşil alanların stresi azaltabildiğini ve insanları yürümeye teşvik ettiğini gösteren pek çok çalışma var. Bu noktada küçük bir parantez açayım: Geçen hafta bana bir dinleyici, ağaçların alerjiye neden olduğunu söyledi. Haklı bir nokta; ancak konuyu dağıtmamak için buna soru-cevap bölümünde döneceğim. Üçüncü ve son olarak ekonomiye değinelim. Ağaçlar, bir yandan binaların soğutma maliyetini düşürebilir, bir yandan da sokakları daha çekici kılarak esnafa katkı sağlayabilir. Özetlemek gerekirse: Şehir ağaçları sadece bir süs değil, iklim, sağlık ve ekonomi açısından bir yatırımdır. Şimdi sorularınızı alabilirim.' }),
      C('specific_information', 'Why does the speaker postpone the allergy question? // Warum verschiebt er die Allergie-Frage? // Zašto odgađa pitanje alergije?', ['so as not to stray from the topic // um nicht abzuschweifen // da ne skrene s teme', 'because it is wrong // weil es falsch ist // jer je pogrešno', 'because he doesn\'t know // weil er es nicht weiß // jer ne zna'], 0, { a: 'Haklı bir nokta; ancak konuyu dağıtmamak için buna soru-cevap bölümünde döneceğim.' }),
      O('sentence_ordering', 'Order the signposting phrases as they appear in the talk. // Ordne die Signalwörter. // Poredaj signalne fraze.', 'üç başlık altında anlatacağım || İlk olarak iklimden başlayalım || İkinci olarak, sağlık boyutuna geçmek istiyorum || Üçüncü ve son olarak ekonomiye değinelim || Özetlemek gerekirse'),
      C('speaker_intention', '"Bu noktada küçük bir parantez açayım" – the speaker… // Der Sprecher … // Govornik…', ['signals a short digression // kündigt einen Exkurs an // najavljuje kratku digresiju', 'ends the talk // beendet // završava', 'changes the topic completely // wechselt das Thema // potpuno mijenja temu'], 0, { a: 'Bu noktada küçük bir parantez açayım.' }),
      I('dictation', 'Write the summary sentence. // Schreib den Zusammenfassungssatz. // Napiši rečenicu sažetka.', 'Şehir ağaçları sadece bir süs değil, bir yatırımdır.', { a: 'Şehir ağaçları sadece bir süs değil, bir yatırımdır.' }),
    ],
  },
  5: {
    i: 'Writing: improving cohesion in a draft – remove repetition, add reference and connectors, combine sentences, check paragraph links. // Schreiben: Kohäsion in einem Entwurf verbessern. // Pisanje: poboljšanje kohezije u nacrtu.',
    v: [
      ph('gereksiz tekrar', 'unnecessary repetition // unnötige Wiederholung // nepotrebno ponavljanje'),
      ph('redakte etmek', 'to edit (a text) // redigieren // redigovati'),
      n('düzelti', 'correction|proofreading // die Korrektur // korektura|ispravka'),
      ph('giriş paragrafı', 'introductory paragraph // der Einleitungsabsatz // uvodni pasus'),
    ],
    s: [
      s('Metindeki gereksiz tekrarları çıkarınca yazı çok daha akıcı oldu.', 'Once the unnecessary repetitions were removed, the piece flowed much better. // Viel flüssiger. // Kad su uklonjena nepotrebna ponavljanja, tekst je postao mnogo tečniji.', 'gereksiz tekrarları'),
      s('Editör, makaleyi yayımlamadan önce redakte etti.', 'The editor edited the article before publishing it. // Redigierte den Artikel. // Urednik je redigovao članak prije objavljivanja.', 'redakte etti'),
      s('Kitabın son düzeltisi yarın yapılacak.', 'The book\'s final proofreading will be done tomorrow. // Die letzte Korrektur. // Posljednja korektura knjige bit će urađena sutra.', 'düzeltisi'),
      s('İyi bir giriş paragrafı, okuru metne çeker.', 'A good introductory paragraph draws the reader into the text. // Ein guter Einleitungsabsatz. // Dobar uvodni pasus uvlači čitaoca u tekst.', 'giriş paragrafı'),
    ],
    x: [
      I('sentence_transformation', 'Rewrite with better cohesion (avoid repetition, add links): "Kasabada bir festival yapıldı. Festival üç gün sürdü. Festivale çok kişi geldi. Festivalde yerel yemekler tanıtıldı." // Verbessere die Kohäsion. // Poboljšaj koheziju.', 'Kasabada üç gün süren bir festival yapıldı. Çok kişinin katıldığı etkinlikte yerel yemekler tanıtıldı.|Kasabada yapılan festival üç gün sürdü. Çok kişinin katıldığı festivalde yerel yemekler tanıtıldı.|Kasabada bir festival yapıldı ve üç gün sürdü. Etkinliğe çok kişi geldi; burada yerel yemekler tanıtıldı.'),
      C('correct_sentence_selection', 'Which version best links two paragraphs (from problem to solution)? // Welche Version verbindet am besten? // Koja verzija najbolje povezuje?', ['Peki bu sorun nasıl çözülebilir? Bu noktada iki öneri öne çıkıyor.', 'Çözümler. İki tane var.', 'Sorun bu. Başka şeyler de var. Öneriler de var.'], 0),
      Z('fill_blank', 'Toplu taşıma pahalı; ___ yanı sıra seferler de seyrek. · Araştırma iki soruya yanıt arıyor: ___ maliyetle, ikincisi verimlilikle ilgili.', ['bunun :: bunun,onun,şunun', 'İlki :: İlki,Biri,Önce']),
      W('text_correction', 'Edit the following draft for cohesion (100–130 words in your final version): "Uzaktan çalışma yaygınlaştı. Uzaktan çalışma çalışanlara esneklik sağlıyor. Uzaktan çalışma yalnızlığa yol açabiliyor. Şirketler uzaktan çalışma için yeni kurallar yazıyor. Şirketler ofisleri küçültüyor. Bazı çalışanlar ofisi özlüyor." Combine sentences, use references (bu, söz konusu), connectors (bunun yanı sıra, bir taraftan … diğer taraftan, bu bağlamda) and vary vocabulary. // Überarbeite den Entwurf. // Preradi nacrt.', 100, 130, 'Son yıllarda uzaktan çalışma giderek yaygınlaştı. Bu model, bir taraftan çalışanlara zamanlarını ve mekânlarını seçme esnekliği sağlıyor; diğer taraftan, iş arkadaşlarıyla yüz yüze görüşmeyen kişilerde yalnızlık duygusuna yol açabiliyor.\n\nŞirketler de bu değişime uyum sağlamaya çalışıyor. Pek çok kurum, evden çalışmaya ilişkin yeni kurallar hazırlıyor; bunun yanı sıra, kullanılmayan ofis alanlarını küçültüyor. Ne var ki söz konusu dönüşüm herkesi memnun etmiyor: Bazı çalışanlar, ofisteki sohbetleri ve ortak çalışma ortamını özlediklerini söylüyor.\n\nBu bağlamda, en sağlıklı çözümün evden ve ofisten çalışmayı birleştiren karma bir model olabileceği tartışılıyor.', ['no repetition // keine Wiederholung // bez ponavljanja', 'references // Verweise // upućivanja', 'connectors // Konnektoren // veznici', 'paragraphs // Absätze // pasusi'], { rubric: ['coherence', 'structure', 'vocabulary', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: editing together – two students revise a group report; suggestions about structure, reference, punctuation and spelling. // Dialog: gemeinsam redigieren. // Dijalog: zajedničko uređivanje.',
    v: [
      n('düzeltmen', 'proofreader // der Korrektor // korektor|lektor'),
      n('noktalama', 'punctuation // die Zeichensetzung // interpunkcija'),
      ph('yazım kılavuzu', 'spelling guide|style manual // das Rechtschreibhandbuch // pravopis|pravopisni priručnik'),
    ],
    s: [
      s('Yayınevi, kitabı basmadan önce bir düzeltmene okutuyor.', 'The publisher has the book read by a proofreader before printing. // Ein Korrektor liest. // Izdavač prije štampanja daje knjigu korektoru.', 'düzeltmene'),
      s('Noktalama hataları, cümlenin anlamını tamamen değiştirebilir.', 'Punctuation errors can completely change the meaning of a sentence. // Zeichensetzungsfehler. // Greške u interpunkciji mogu potpuno promijeniti značenje rečenice.', 'Noktalama'),
      s('"Herkes" mi, "herkez" mi? Emin değilsen yazım kılavuzuna bak.', '"Herkes" or "herkez"? If you\'re not sure, check the spelling guide. // Im Rechtschreibhandbuch nachschauen. // „Herkes“ ili „herkez“? Ako nisi siguran, pogledaj u pravopis.', 'yazım kılavuzuna'),
    ],
    d: dl('Raporu Birlikte Düzeltiyoruz // Wir überarbeiten den Bericht // Zajedno ispravljamo izvještaj', 'Fictional: Nermin and Haris (from Bihać) revise their group report on recycling at the university before the deadline. // Fiktiv. // Izmišljeno.', [
      ['Nermin', 'Haris, giriş paragrafını okudum. İçerik güzel, ama her cümle "Geri dönüşüm" diye başlıyor. Biraz tekrar gibi olmuş.', 'Haris, I\'ve read the introduction. The content is good, but every sentence starts with "Recycling". It\'s a bit repetitive. // Jeder Satz beginnt mit „Recycling“. // Harise, pročitala sam uvod. Sadržaj je dobar, ali svaka rečenica počinje s „Reciklaža“. Malo se ponavlja.'],
      ['Haris', 'Haklısın. İkinci cümlede "Bu uygulama" diyebiliriz, üçüncüde de özneyi tamamen düşürürüz. Türkçede fiil zaten kimi kastettiğimizi gösteriyor.', 'You\'re right. In the second sentence we could say "This practice", and in the third we can drop the subject completely. In Turkish the verb shows who we mean anyway. // Subjekt weglassen. // U pravu si. U drugoj rečenici možemo reći „Ova praksa“, a u trećoj potpuno izostaviti subjekat. U turskom glagol ionako pokazuje na koga mislimo.'],
      ['Nermin', 'Süper. Bir de ikinci bölümle üçüncü bölüm arasında bir kopukluk var. Anketten birden maliyete geçiyoruz.', 'Great. There\'s also a gap between the second and third sections. We jump from the survey straight to costs. // Ein Bruch zwischen den Abschnitten. // Super. Ima i prekid između drugog i trećeg dijela. S ankete odjednom prelazimo na troškove.'],
      ['Haris', 'O zaman bir geçiş cümlesi ekleyelim: "Anket sonuçları öğrencilerin isteğini gösteriyor; peki bu isteği hayata geçirmenin maliyeti nedir?" Nasıl?', 'Then let\'s add a transition sentence: "The survey results show the students\' wish; but what is the cost of putting this wish into practice?" How\'s that? // Ein Übergangssatz. // Onda dodajmo prelaznu rečenicu: „Rezultati ankete pokazuju želju studenata; ali koliko košta ostvariti tu želju?“ Kako ti se čini?'],
      ['Nermin', 'Harika! Son olarak noktalamaya bakalım. Burada "ki" bağlacını bitişik yazmışsın: "Biliyorumki". Ayrı yazılması gerekiyor, değil mi?', 'Brilliant! Finally, let\'s look at the punctuation. Here you\'ve written the conjunction "ki" joined: "Biliyorumki". It should be separate, right? // „ki“ getrennt schreiben. // Odlično! Na kraju pogledajmo interpunkciju. Ovdje si veznik „ki“ napisao spojeno: „Biliyorumki“. Treba se pisati odvojeno, zar ne?'],
      ['Haris', 'Evet, bağlaç olan "ki" ayrı yazılıyor. Ben düzeltmen değilim ama yazım kılavuzuna bakarım, söz! Bizde de "ne" ile "nije" karışır, her dilin kendi derdi var.', 'Yes, "ki" as a conjunction is written separately. I\'m no proofreader, but I\'ll check the spelling guide, promise! In Bosnian we mix up "ne" and "nije" too – every language has its own headaches. // Jede Sprache hat ihre Sorgen. // Da, „ki“ kao veznik piše se odvojeno. Nisam ja korektor, ali pogledat ću u pravopis, obećavam! I kod nas se miješaju „ne“ i „nije“, svaki jezik ima svoju muku.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the problem with the introduction? // Problem der Einleitung? // Problem s uvodom?', ['every sentence starts with the same word // jeder Satz beginnt gleich // svaka rečenica počinje istom riječju', 'it is too short // zu kurz // prekratak je', 'it has no topic // kein Thema // nema temu'], 0),
      C('dialogue_comprehension', 'How do they fix the gap between sections 2 and 3? // Wie lösen sie den Bruch? // Kako rješavaju prekid?', ['with a transition sentence // mit einem Übergangssatz // prelaznom rečenicom', 'by deleting section 3 // Abschnitt 3 löschen // brisanjem trećeg dijela', 'by adding a picture // mit einem Bild // dodavanjem slike'], 0),
      C('correct_sentence_selection', 'Correct the spelling: "Biliyorumki haklısın." // Korrigiere. // Ispravi.', ['Biliyorum ki haklısın.', 'Biliyorumki, haklısın.', 'Biliyor umki haklısın.'], 0),
      K('word_categorization', [['cohesion fixes // Kohäsion // kohezija', ['"Bu uygulama" demek', 'özneyi düşürmek', 'geçiş cümlesi eklemek']], ['spelling / punctuation // Rechtschreibung // pravopis', ['"ki" bağlacını ayrı yazmak', 'yazım kılavuzuna bakmak']]]),
      R('roleplay', 'A classmate asks you to comment on her paragraph: "Sosyal medya çok önemli. Sosyal medya gençleri etkiliyor. Sosyal medya bazen zararlı." Give two polite, concrete suggestions to improve cohesion. // Gib zwei höfliche Vorschläge. // Daj dva učtiva prijedloga.', [
        ['Sınıf arkadaşı', 'Paragrafımı okudun mu? Bir şey eksik gibi ama ne olduğunu bulamadım.', 'Did you read my paragraph? Something seems to be missing, but I can\'t figure out what. // Etwas fehlt. // Jesi li pročitao moj pasus? Kao da nešto nedostaje, ali ne znam šta.'],
        ['Sen', '…', true],
        ['Sınıf arkadaşı', 'Peki son cümleyi nasıl bağlayabilirim?', 'And how can I link the last sentence? // Wie verbinde ich den letzten Satz? // A kako da povežem posljednju rečenicu?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: ellipsis and pronoun dropping in texts – subject drop, shared verbs, shared suffixes (suspended affixation), converbs. // Grammatik: Ellipse und Pronomenweglassung. // Gramatika: elipsa i izostavljanje zamjenica.',
    v: [
      n('eksiltme', 'ellipsis // die Ellipse|Auslassung // elipsa|izostavljanje'),
      adj('eksiltili', 'elliptical (sentence) // elliptisch // eliptičan'),
      n('öngönderim', 'cataphora (forward reference) // der Vorverweis|die Katapher // katafora'),
    ],
    s: [
      s('Eksiltme, metni kısaltır ama anlamı korur.', 'Ellipsis shortens a text but keeps the meaning. // Ellipse kürzt den Text. // Elipsa skraćuje tekst, ali čuva značenje.', 'Eksiltme'),
      s('"Ben çay, sen kahve" eksiltili bir cümledir.', '"Me tea, you coffee" is an elliptical sentence. // Ein elliptischer Satz. // „Ja čaj, ti kafu“ je eliptična rečenica.', 'eksiltili'),
      s('"Size şunu söyleyeyim" cümlesi bir öngönderim içerir.', 'The sentence "Let me tell you this" contains a forward reference. // Ein Vorverweis. // Rečenica „Reći ću vam ovo“ sadrži kataforu.', 'öngönderim'),
    ],
    g: gn('tr-g-discourse-cohesion', 'Ellipsis in Turkish texts: (1) Subject drop – once the subject is clear, pronouns are omitted: Selin eve geldi. Çantasını bıraktı, mutfağa geçti. Using "o" repeatedly sounds unnatural. (2) Shared verb (gapping): Ali İzmir\'e, Ayşe Ankara\'ya gitti. Ben çay, sen kahve. (3) Suspended affixation – one suffix after the last item covers all coordinated items: yorgun ve açım; okumuş ve anlamıştır; kitap ve defterleri; ev ve bahçede. (4) Converbs instead of repeating finite verbs: Eve gelip yemeğini yedi. Kapıyı açarak içeri girdi. (5) In answers: – Kim geldi? – Ahmet. Ellipsis must not create ambiguity: if two people are involved, name the subject again. // Ellipse: Subjektweglassung; gemeinsames Verb (Ali İzmir\'e, Ayşe Ankara\'ya gitti); aufgeschobene Suffigierung (yorgun ve açım, okumuş ve anlamıştır); Konverben (Eve gelip yemeğini yedi); Kurzantworten. Keine Mehrdeutigkeit! // Elipsa: izostavljanje subjekta; zajednički glagol (Ali İzmir\'e, Ayşe Ankara\'ya gitti); odgođeni nastavak (yorgun ve açım, okumuş ve anlamıştır); glagolski prilozi (Eve gelip yemeğini yedi); kratki odgovori. Bez dvosmislenosti!', [
      ['Komisyon raporu incelemiş ve onaylamıştır.', 'The committee has examined and approved the report. // Geprüft und genehmigt. // Komisija je pregledala i odobrila izvještaj.'],
      ['Annem Sarajevo\'yu, babam İstanbul\'u daha çok seviyor.', 'My mother prefers Sarajevo, my father Istanbul. // Mutter Sarajevo, Vater Istanbul. // Mama više voli Sarajevo, a tata Istanbul.'],
    ]),
    x: [
      I('sentence_transformation', 'Use suspended affixation: "Çok yorgunum ve çok açım." → Çok yorgun ve … // Aufgeschobenes Suffix. // Odgođeni nastavak.', 'açım|Çok yorgun ve açım.'),
      I('sentence_transformation', 'Remove the repeated subject and use a converb: "Ahmet sabah kalktı. Ahmet kahvaltı yaptı. Ahmet işe gitti." → … // Subjekt weglassen, Konverb. // Izostavi subjekt, glagolski prilog.', 'Ahmet sabah kalkıp kahvaltı yaptı ve işe gitti.|Ahmet sabah kalkıp kahvaltısını yaptı, sonra işe gitti.|Ahmet sabah kalktı, kahvaltı yapıp işe gitti.'),
      C('correct_sentence_selection', 'Which sentence is ambiguous because of ellipsis? // Welcher Satz ist mehrdeutig? // Koja je rečenica dvosmislena?', ['Ayşe Zeynep\'i aradı; eve geç geldiğini söyledi.', 'Ayşe eve geç geldi; Zeynep\'i arayıp özür diledi.', 'Ayşe Zeynep\'i arayıp kendisinin eve geç geleceğini söyledi.'], 0),
      O('word_ordering', 'Order (shared verb): "I\'ll take the tea, you the coffee." // Ordne. // Poredaj.', 'Ben çayı sen de kahveyi alırsın'),
      Z('multiple_blanks', 'Rapor hazırlanmış ve teslim edilmiş___. · Ali Bursa\'ya, Ayşe ___ İzmir\'e taşındı. · Eve gel___ duş aldı.', ['tir :: tir,ti,ken', 'de :: de,da,ki', 'ip :: ip,ince,erek']),
    ],
  },
  8: {
    i: 'Culture: editorial conventions in Turkish media – headline, spot, lead (5N1K), inverted pyramid, news language, columns and corrections. // Kultur: redaktionelle Konventionen in türkischen Medien. // Kultura: urednička pravila u turskim medijima.',
    v: [
      n('spot', 'standfirst|summary line under a headline // der Vorspann|die Unterzeile // podnaslov sa sažetkom|uvodni sažetak'),
      ph('haber girişi', 'news lead (first paragraph) // der Nachrichteneinstieg|Lead // uvod vijesti|lid'),
      ph('ters piramit', 'inverted pyramid (news structure) // die umgekehrte Pyramide // obrnuta piramida'),
      n('mahlas', 'pen name|pseudonym // das Pseudonym // pseudonim|književno ime'),
      ph('haber dili', 'news language|journalistic style // die Nachrichtensprache // jezik vijesti|novinarski stil'),
    ],
    s: [
      s('Manşetin altındaki spot, haberin özünü iki satırda veriyor.', 'The standfirst under the headline gives the gist of the story in two lines. // Der Vorspann gibt den Kern. // Podnaslov ispod naslova daje suštinu vijesti u dva reda.', 'spot'),
      s('İyi bir haber girişi, en önemli soruları ilk cümlede yanıtlar.', 'A good news lead answers the most important questions in the first sentence. // Ein guter Lead. // Dobar uvod vijesti odgovara na najvažnija pitanja u prvoj rečenici.', 'haber girişi'),
      s('Ters piramit yapısında en önemli bilgi başta, ayrıntılar sonda yer alır.', 'In the inverted pyramid, the most important information comes first and details at the end. // Umgekehrte Pyramide. // U strukturi obrnute piramide najvažnija informacija je na početku, a detalji na kraju.', 'Ters piramit'),
      s('Divan şairleri genellikle bir mahlasla tanınırdı.', 'Divan poets were usually known by a pen name. // Unter einem Pseudonym. // Divanski pjesnici obično su bili poznati po pseudonimu.', 'mahlasla'),
      s('Haber dili tarafsız olmalı; yorum, köşe yazısına bırakılmalı.', 'News language should be neutral; comment should be left to the columns. // Neutral sein. // Jezik vijesti treba biti neutralan; komentar treba ostaviti kolumnama.', 'Haber dili'),
    ],
    c: 'Turkish journalism shares international conventions but has its own terminology. A printed or online news item usually has a headline (manşet for the main front-page story, başlık in general), a short summary line called spot under it, and a lead (haber girişi) that answers the "5N1K" questions: ne? (what), nerede? (where), ne zaman? (when), nasıl? (how), neden? (why) and kim? (who). The body often follows the inverted pyramid (ters piramit): the most important facts first, background and details later, so that editors can shorten from the bottom. News language (haber dili) is expected to be impersonal and neutral: the passive and -mIş/-DIğI bildirildi forms are common ("… olduğu bildirildi", "… açıklandı"), and the reporter\'s opinion should not appear. Opinion belongs in columns (köşe yazısı), which carry the writer\'s name and photo; in the Ottoman and early Republican press some writers used pen names (mahlas), and the tradition of poets\' pen names goes back to classical Divan poetry. Many newspapers and broadcasters base their spelling on the Turkish Language Association\'s (Türk Dil Kurumu, TDK) Yazım Kılavuzu, while some keep their own style guides; small differences (e.g. in capitalisation or the circumflex) can be seen between outlets. Responsible media publish corrections (düzeltme) when they make mistakes, and press ethics codes emphasise accuracy, the presumption of innocence and respect for privacy. As a reader, noticing these conventions helps you separate facts from interpretation. // Türkischer Journalismus: manşet (Hauptschlagzeile), başlık, spot (Unterzeile), haber girişi (Lead) mit „5N1K“ (ne, nerede, ne zaman, nasıl, neden, kim), ters piramit. Nachrichtensprache neutral, oft Passiv und „… olduğu bildirildi“. Meinung in Kolumnen; früher Pseudonyme (mahlas), Tradition aus der Divan-Dichtung. Viele Medien folgen dem Yazım Kılavuzu der TDK, manche eigenen Stilregeln. Verantwortungsvolle Medien veröffentlichen Korrekturen; Pressekodizes betonen Genauigkeit, Unschuldsvermutung, Privatsphäre. // Turski novinarstvo: manşet (glavni naslov), başlık, spot (podnaslov), haber girişi (lid) s „5N1K“ (ne, nerede, ne zaman, nasıl, neden, kim), ters piramit. Jezik vijesti je neutralan, često pasiv i „… olduğu bildirildi“. Mišljenje u kolumnama; ranije pseudonimi (mahlas), tradicija iz divanske poezije. Mnogi mediji slijede TDK-ov Yazım Kılavuzu, neki imaju vlastita pravila. Odgovorni mediji objavljuju ispravke; novinarski kodeksi naglašavaju tačnost, pretpostavku nevinosti i privatnost.',
    x: [
      M('word_matching', [['ne?', 'what // was // šta'], ['nerede?', 'where // wo // gdje'], ['ne zaman?', 'when // wann // kada'], ['kim?', 'who // wer // ko'], ['neden?', 'why // warum // zašto']]),
      C('mc_comprehension', 'Why is the inverted pyramid practical for editors? // Warum praktisch? // Zašto je praktična?', ['they can shorten the text from the bottom // von unten kürzen // mogu skraćivati tekst odozdo', 'it makes texts longer // macht Texte länger // produžava tekstove', 'it hides the main fact // versteckt die Hauptsache // skriva glavnu činjenicu'], 0),
      O('sentence_ordering', 'Order a (fictional) news item in inverted-pyramid form. // Ordne im Pyramidenstil. // Poredaj po obrnutoj piramidi.', 'Kurgusal Liman Belediyesi, dün akşam şehir merkezinde yeni bir bisiklet yolunu hizmete açtı. || Açılışta konuşan belediye yetkilisi, yolun okullarla tren istasyonunu birbirine bağladığını belirtti. || Projenin hazırlık aşamasında mahalle sakinleriyle iki toplantı yapıldığı bildirildi. || Yolun çevresine önümüzdeki aylarda ağaç dikilmesi planlanıyor.'),
      C('correct_sentence_selection', 'Which sentence fits neutral news language? // Welcher Satz ist neutral? // Koja rečenica je neutralna?', ['Kazada iki kişinin hafif yaralandığı bildirildi.', 'Korkunç kazada zavallı iki kişi feci şekilde yaralandı!', 'Bence bu kaza tamamen sürücünün suçu.'], 0),
      W('short_message', 'Write a short (fictional) news item (60–80 words) with a headline, a spot and a lead that answers 5N1K. Keep it neutral; label it "kurgusal". // Schreibe eine kurze Nachricht. // Napiši kratku vijest.', 60, 80, 'Kurgusal haber\nBaşlık: Mahalle Kütüphanesi Gece Açık\nSpot: Kurgusal Çınar Mahallesi\'ndeki kütüphane, sınav döneminde gece yarısına kadar hizmet verecek.\nGiriş: Çınar Mahallesi Kütüphanesi, öğrencilerin talebi üzerine pazartesi gününden itibaren dört hafta boyunca saat 24.00\'e kadar açık kalacak. Kütüphane müdürü, kararın sınavlara hazırlanan gençlere sessiz bir çalışma ortamı sağlamak amacıyla alındığını açıkladı. Uygulamanın talebe göre uzatılabileceği bildirildi.', ['headline & spot // Schlagzeile & Vorspann // naslov i podnaslov', '5N1K lead // 5N1K-Lead // lid s 5N1K', 'neutral // neutral // neutralno'], { rubric: ['task', 'formality', 'structure'] }),
    ],
  },
  9: {
    i: 'Speaking: a coherent extended answer – structuring a 1–2 minute answer with an overview, signposts, references and a closing summary. // Sprechen: eine zusammenhängende ausführliche Antwort. // Govor: koherentan opširan odgovor.',
    v: [
      ph('demek ki', 'so|that means // das heißt|also // znači|dakle'),
      ph('aynı şekilde', 'in the same way|likewise // ebenso // na isti način'),
      ph('derli toplu', 'neat and orderly|well-organised // ordentlich|wohlgeordnet // uredno|sređeno'),
    ],
    s: [
      s('Işıklar yanıyor; demek ki evde biri var.', 'The lights are on; so someone is at home. // Also ist jemand zu Hause. // Svjetla su upaljena; znači da je neko kod kuće.', 'demek ki'),
      s('Sen nasıl sabırlıysan, kardeşin de aynı şekilde sakin.', 'Just as you are patient, your brother is likewise calm. // Ebenso ruhig. // Kao što si ti strpljiv, tako je i tvoj brat miran.', 'aynı şekilde'),
      s('Sunumu derli toplu bir özetle bitirdi.', 'She ended the presentation with a neat summary. // Mit einer geordneten Zusammenfassung. // Prezentaciju je završila urednim sažetkom.', 'derli toplu'),
    ],
    x: [
      P('presentation', { q: 'Give a coherent extended answer (about 90 seconds) to an exam question: "Sizce yabancı dil öğrenmenin en etkili yolu nedir?" Structure: overview of 2–3 points, signposts (ilk olarak, ikinci olarak, bu noktada), references (bu yöntem, söz konusu yaklaşım), and a closing summary (demek ki / özetle). // Zusammenhängende Antwort, 90 Sekunden. // Koherentan odgovor, 90 sekundi.', m: 'Bence yabancı dil öğrenmenin tek bir doğru yolu yok, ama üç unsur özellikle önemli: düzenli maruz kalma, aktif kullanım ve motivasyon. İlk olarak, dili her gün duymak ve okumak gerekiyor. Bu, dizi izlemek, podcast dinlemek ya da kısa haberler okumak olabilir; söz konusu alışkanlık, kelimelerin doğal bağlamda öğrenilmesini sağlıyor. İkinci olarak, dili aktif olarak kullanmak şart. Pasif bilgi, konuşmaya dönüşmezse çabuk unutuluyor. Bu noktada dil değişim buluşmaları ya da bir arkadaşla düzenli yazışma çok işe yarıyor. Son olarak motivasyon var. Aynı şekilde, öğrendiğimiz dilin kültürüne ilgi duymak, zor dönemlerde devam etmemizi kolaylaştırıyor. Özetle, düzenli maruz kalma, aktif kullanım ve motivasyon birleştiğinde öğrenme hızlanıyor; demek ki en etkili yol, dili günlük hayatın bir parçası hâline getirmek.', e: ['overview // Überblick // pregled', 'signposts // Signalwörter // signalne riječi', 'references // Verweise // upućivanja', 'summary // Zusammenfassung // sažetak'] }),
      C('mc_comprehension', 'What is the main function of an overview at the start of an extended answer? // Funktion des Überblicks? // Funkcija pregleda?', ['it helps the listener follow the structure // hilft dem Zuhörer // pomaže slušaocu pratiti strukturu', 'it replaces the conclusion // ersetzt den Schluss // zamjenjuje zaključak', 'it makes the answer longer // verlängert // produžava odgovor'], 0),
      P('read_aloud', { t: 'İlk olarak bu yöntemin avantajlarına, ikinci olarak da söz konusu yaklaşımın sınırlarına değineceğim.' }),
      R('guided_conversation', 'In an oral exam, the examiner asks you about the advantages and disadvantages of living in a big city. Give a structured, cohesive answer, then respond to the follow-up. // Strukturierte Antwort in der mündlichen Prüfung. // Strukturiran odgovor na usmenom ispitu.', [
        ['Sınav görevlisi', 'Büyük şehirde yaşamanın avantajları ve dezavantajları nelerdir? Lütfen ayrıntılı anlatın.', 'What are the advantages and disadvantages of living in a big city? Please explain in detail. // Vor- und Nachteile? // Koje su prednosti i nedostaci života u velikom gradu? Molim vas, objasnite detaljno.'],
        ['Sen', '…', true],
        ['Sınav görevlisi', 'Peki siz kendiniz nerede yaşamayı tercih edersiniz, neden?', 'And where would you yourself prefer to live, and why? // Wo würden Sie lieber leben? // A gdje biste vi radije živjeli, i zašto?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: cohesive devices, reference, ellipsis, editing, media conventions, extended answers. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('İyi bir metinde her cümle bir öncekine bağlanır, her paragraf bir sonrakini hazırlar.', 'In a good text each sentence links to the previous one and each paragraph prepares the next. // Jeder Satz knüpft an. // U dobrom tekstu svaka rečenica se veže za prethodnu, a svaki pasus priprema sljedeći.', 'bağlanır'),
    ],
    x: [
      Z('multiple_blanks', 'Bakanlık bir genelge yayımladı. ___ genelge gelecek ay yürürlüğe girecek. · İki seçenek var: İlki pahalı, ___ yavaş. · Rapor hazırlanmış ve onaylanmış___.', ['Söz konusu :: Söz konusu,Şöyle,Mevzubahisli', 'ikincisi :: ikincisi,ikinci,ikisi', 'tır :: tır,tı,ken']),
      M('word_matching', [['ters piramit', 'inverted pyramid // umgekehrte Pyramide // obrnuta piramida'], ['eksiltme', 'ellipsis // Ellipse // elipsa'], ['spot', 'standfirst // Vorspann // podnaslov'], ['düzeltmen', 'proofreader // Korrektor // korektor'], ['şöyle ki', 'namely // und zwar // naime']]),
      C('reverse_translation', 'The aforementioned company has not yet made a statement. // Die genannte Firma … // Navedena firma još nije dala izjavu.', ['Adı geçen şirket henüz bir açıklama yapmadı.', 'Adı olan şirket henüz açıklamadı mı.', 'Şirketin adı geçti, açıklama yok.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'İyi bir metinde her cümle bir öncekine bağlanır, her paragraf bir sonrakini hazırlar.', { a: 'İyi bir metinde her cümle bir öncekine bağlanır, her paragraf bir sonrakini hazırlar.' }),
      C('listen_select', 'Which device does the speaker use to avoid repetition? // Welches Mittel? // Koje sredstvo?', ['"söz konusu" + a synonym // „söz konusu“ + Synonym // „söz konusu“ + sinonim', 'repeating the noun // Nomen wiederholen // ponavljanje imenice', 'a question // eine Frage // pitanje'], 0, { a: 'Şehirde yeni bir köprü yapılıyor. Söz konusu yapı, iki yakayı birbirine on dakikada bağlayacak.' }),
      W('essay', 'Write a well-structured essay (170–200 words): "Is social media a good source of news?" Focus on cohesion: an introduction with an overview, 2 body paragraphs linked by a transition sentence, varied reference (bu, söz konusu, ilki/ikincisi), at least one case of ellipsis or suspended affixation, and a summarising conclusion. // Gut strukturierter Essay. // Dobro strukturiran esej.', 170, 200, 'Bugün pek çok kişi haberleri gazetelerden değil, sosyal medyadan takip ediyor. Bu yazıda söz konusu eğilimin iki yönünü ele alacağım: hız ve güvenilirlik.\n\nSosyal medyanın en büyük avantajı hızdır. Bir olay yaşandığında ilk görüntüler ve tanıklıklar dakikalar içinde paylaşılabiliyor. Bunun yanı sıra, geleneksel medyada yer bulamayan yerel haberler de bu sayede geniş kitlelere ulaşabiliyor.\n\nPeki bu hız, bilginin doğruluğunu da garanti ediyor mu? Ne yazık ki hayır. Sosyal medyada paylaşılan içeriklerin önemli bir kısmı kontrol edilmeden yayılıyor; bazıları yanlış anlaşılmış, bazıları ise bilerek çarpıtılmış oluyor. Bu durum, özellikle kriz anlarında paniği körükleyebiliyor.\n\nİki yönü birlikte düşündüğümüzde, ilkinin önemli bir fırsat, ikincisinin ise ciddi bir risk olduğu görülüyor. Demek ki sosyal medya, haber almak için bir başlangıç noktası olabilir, ama tek kaynak olmamalıdır. Okurlar, gördükleri bilgiyi güvenilir kaynaklarla karşılaştırmalı ve paylaşmadan önce düşünmelidir.', ['overview // Überblick // pregled', 'transition // Übergang // prijelaz', 'reference variety // Verweisvielfalt // raznovrsno upućivanje', 'conclusion // Schluss // zaključak'], { rubric: ['coherence', 'structure', 'grammar', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
