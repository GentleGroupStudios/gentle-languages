const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { rev } = require('./_x');

// B2 c24 — Psikoloji ve Duygular (emphasis-particles). Therapist, friends and diary are fictional; not medical advice.
const ch = {
  1: {
    i: 'Emotion vocabulary: anxiety, restless, hope, despair, grateful, emotional, mood, shame, joy, out of sorts. // Gefühlswortschatz. // Vokabular emocija.',
    r: 'endise yalnizlik tukenmislik hayal-kirikligi ozguven',
    v: [
      n('kaygı', 'anxiety|worry // die Angst|Sorge // anksioznost|briga'),
      adj('huzursuz', 'restless|uneasy // unruhig // nemiran|nespokojan'),
      n('umut', 'hope // die Hoffnung // nada'),
      n('umutsuzluk', 'despair|hopelessness // die Hoffnungslosigkeit // beznađe|očaj'),
      adj('minnettar', 'grateful // dankbar // zahvalan'),
      adj('duygusal', 'emotional // emotional|gefühlvoll // emotivan'),
      ph('ruh hâli', 'mood|state of mind // die Stimmung|Gemütsverfassung // raspoloženje'),
      n('utanç', 'shame|embarrassment // die Scham // stid|sramota'),
      n('neşe', 'joy|cheerfulness // die Fröhlichkeit // radost|veselje'),
      adj('keyifsiz', 'out of sorts|in low spirits // lustlos|unpässlich // bezvoljan|neraspoložen'),
    ],
    s: [
      s('Sınav kaygısı birçok öğrencinin performansını düşürüyor.', 'Exam anxiety lowers many students\' performance. // Prüfungsangst senkt die Leistung vieler Schüler. // Ispitna anksioznost mnogim učenicima smanjuje uspjeh.', 'kaygısı'),
      s('Bütün gece huzursuz uyudum.', 'I slept restlessly all night. // Ich schlief die ganze Nacht unruhig. // Cijelu noć sam nemirno spavao.', 'huzursuz'),
      s('Umut, insanı ayakta tutan şeydir.', 'Hope is what keeps a person going. // Hoffnung hält den Menschen aufrecht. // Nada je ono što čovjeka drži na nogama.', 'Umut'),
      s('Uzun süre iş bulamayınca umutsuzluğa kapıldı.', 'When she couldn\'t find a job for a long time, she fell into despair. // Nach langer Arbeitslosigkeit verzweifelte sie. // Kad dugo nije mogla naći posao, zapala je u očaj.', 'umutsuzluğa'),
      s('Zor günlerimde yanımda olduğun için sana minnettarım.', 'I\'m grateful to you for being by my side in my hard days. // Ich bin dir dankbar, dass du da warst. // Zahvalan sam ti što si bio uz mene u teškim danima.', 'minnettarım'),
      s('Düğünlerde hep duygusal oluyorum ve ağlıyorum.', 'I always get emotional at weddings and cry. // Bei Hochzeiten werde ich immer emotional. // Na svadbama uvijek postanem emotivna i plačem.', 'duygusal'),
      s('Hava kapalı olunca ruh hâlim de değişiyor.', 'When the sky is overcast, my mood changes too. // Bei grauem Himmel ändert sich meine Stimmung. // Kad je oblačno, mijenja mi se i raspoloženje.', 'ruh hâlim'),
      s('Hatasını herkesin önünde kabul etmek ona utanç verdi.', 'Admitting his mistake in front of everyone embarrassed him. // Den Fehler vor allen zuzugeben beschämte ihn. // Bilo ga je stid priznati grešku pred svima.', 'utanç'),
      s('Çocukların neşesi bütün evi doldurdu.', 'The children\'s joy filled the whole house. // Die Fröhlichkeit der Kinder füllte das Haus. // Dječija radost ispunila je cijelu kuću.', 'neşesi'),
      s('Bugün biraz keyifsizim, erken yatacağım.', 'I\'m a bit out of sorts today; I\'ll go to bed early. // Ich bin heute lustlos, ich gehe früh schlafen. // Danas sam malo bezvoljan, rano ću leći.', 'keyifsizim'),
    ],
    x: [
      M('word_matching', [['kaygı', 'anxiety // Angst // anksioznost'], ['umut', 'hope // Hoffnung // nada'], ['minnettar', 'grateful // dankbar // zahvalan'], ['utanç', 'shame // Scham // stid'], ['ruh hâli', 'mood // Stimmung // raspoloženje']]),
      C('antonym_selection', 'Opposite of "umut"? // Gegenteil? // Suprotno?', ['umutsuzluk', 'neşe', 'kaygı'], 0),
      K('word_categorization', [['pleasant // angenehm // ugodno', ['neşe', 'umut', 'minnettarlık']], ['unpleasant // unangenehm // neugodno', ['kaygı', 'utanç', 'umutsuzluk']]]),
      C('vocabulary_in_context', 'Mülakattan önce çok ___ hissettim, ellerim titriyordu.', ['huzursuz', 'minnettar', 'neşeli'], 0),
      M('definition_matching', [['keyifsiz', 'Canı hiçbir şey istemeyen, biraz moralsiz.'], ['duygusal', 'Duygularından kolay etkilenen.'], ['umutsuzluk', 'Hiçbir şeyin düzelmeyeceğini düşünme hâli.']]),
      I('vocabulary_recall', 'Turkish for "grateful"? // Türkisch für „dankbar“? // Turski za „zahvalan“?', 'minnettar'),
    ],
  },
  2: {
    i: 'Reading: what happiness research says (popular science article; studies named are real, details simplified). // Lesen: Glücksforschung. // Čitanje: istraživanja sreće.',
    r: 'mutluluk arastirmaci anket bulgu katilimci',
    v: [
      n('memnuniyet', 'satisfaction|contentment // die Zufriedenheit // zadovoljstvo'),
      n('refah', 'prosperity|well-being // der Wohlstand // blagostanje'),
      vb('kıyaslamak', 'kıyaslıyorum', 'to compare // vergleichen // porediti'),
      ph('iç huzuru', 'inner peace // der innere Frieden // unutarnji mir'),
      n('tatmin', 'fulfilment|satisfaction // die Erfüllung|Befriedigung // ispunjenje|zadovoljenje'),
    ],
    s: [
      s('Çalışanların iş memnuniyeti son yıllarda düştü.', 'Employees\' job satisfaction has fallen in recent years. // Die Arbeitszufriedenheit ist gesunken. // Zadovoljstvo zaposlenih poslom posljednjih godina je opalo.', 'memnuniyeti'),
      s('Ekonomik refah tek başına mutluluk getirmiyor.', 'Economic prosperity alone doesn\'t bring happiness. // Wohlstand allein macht nicht glücklich. // Ekonomsko blagostanje samo po sebi ne donosi sreću.', 'refah'),
      s('Kendini sürekli başkalarıyla kıyaslamak insanı mutsuz eder.', 'Constantly comparing yourself to others makes you unhappy. // Ständiges Vergleichen macht unglücklich. // Stalno poređenje s drugima čini čovjeka nesretnim.', 'kıyaslamak'),
      s('Dağda geçirdiğim bir hafta bana iç huzuru verdi.', 'A week in the mountains gave me inner peace. // Eine Woche in den Bergen gab mir inneren Frieden. // Sedmica u planini dala mi je unutarnji mir.', 'iç huzuru'),
      s('Para kazanmak ona hiçbir zaman tatmin vermedi.', 'Earning money never gave him fulfilment. // Geld verdienen erfüllte ihn nie. // Zarađivanje novca nikad mu nije donijelo ispunjenje.', 'tatmin'),
    ],
    rd: rd('Mutluluğun formülü var mı?', 'article',
      'MUTLULUĞUN FORMÜLÜ VAR MI?\n\nMutluluk, felsefenin en eski konularından biridir; ancak son yıllarda psikologlar ve ekonomistler de bu soruya bilimsel yöntemlerle cevap arıyor. Peki araştırmalar bize ne söylüyor?\n\nHer yıl yayımlanan Dünya Mutluluk Raporu (World Happiness Report), ülkeleri insanların kendi hayatlarından ne kadar memnun olduklarına göre sıralıyor. 2012\'den beri yayımlanan raporda Finlandiya, Danimarka ve İzlanda gibi Kuzey Avrupa ülkeleri genellikle ilk sıralarda yer alıyor. Araştırmacılar bunu yalnızca refahla değil, sosyal güvenle, kurumlara duyulan güvenle ve insanların zor zamanda güvenebilecekleri birinin olmasıyla açıklıyor.\n\nBireysel düzeyde ise en çok alıntılanan çalışmalardan biri, ABD\'de 1938\'de başlayan ve onlarca yıl boyunca aynı kişileri izleyen Harvard Yetişkin Gelişimi Araştırması\'dır. Araştırmanın en bilinen bulgusu şudur: Uzun ve sağlıklı bir hayatın en güçlü göstergelerinden biri, para ya da şöhret değil, yakın ilişkilerin kalitesidir.\n\nPsikologların "hedonik uyum" dediği bir olgu da ilginçtir. İnsanlar yeni bir araba, daha büyük bir ev ya da maaş artışı gibi olumlu değişikliklere zamanla alışır ve memnuniyet düzeyleri bir süre sonra eski seviyesine yaklaşır. Bu yüzden sürekli "bir sonraki şeyi" kovalamak, kalıcı bir tatmin sağlamayabilir.\n\nBunlar, mutluluğun bir formülü olduğu anlamına gelmiyor. Ama birçok uzman bazı alışkanlıkların işe yaradığını düşünüyor: ilişkilere zaman ayırmak, düzenli hareket etmek, kendini sürekli başkalarıyla kıyaslamamak ve sahip olduklarımız için minnettar olmak. Belki de mutluluk, aranan bir hedeften çok, gündelik hayatta fark edilen küçük anların toplamıdır.\n\n(Bu metin genel bir bilgi yazısıdır; ruh sağlığıyla ilgili sorunlarda bir uzmana başvurulması önerilir.)',
      null,
      [
        q('main_idea', 'Metnin ana fikri nedir?', ['Mutluluk araştırmalarının bazı önemli bulguları', 'Finlandiya\'nın ekonomisi', 'Mutluluk için en iyi diyet'], 0),
        q('specific_information', 'Harvard araştırmasının en bilinen bulgusu nedir?', ['Yakın ilişkilerin kalitesinin çok önemli olduğu', 'Zenginlerin daha mutlu olduğu', 'Spor yapmanın gereksiz olduğu'], 0),
        q('mc_comprehension', '"Hedonik uyum" ne demek?', ['İnsanların olumlu değişikliklere zamanla alışması', 'Mutlu insanların birbirine benzemesi', 'Herkesin aynı şeyden hoşlanması'], 0),
        q('true_false', 'Metne göre Kuzey Avrupa ülkelerinin mutluluğu sadece zenginlikle açıklanıyor.', ['Doğru', 'Yanlış'], 1, 'Also social trust, trust in institutions and support. // Auch Vertrauen und Unterstützung. // I povjerenje i podrška.'),
        q('contextual_vocabulary', '"Kovalamak" metinde ne anlama geliyor?', ['sürekli peşinden koşmak', 'bir şeyden kaçmak', 'satın almak'], 0),
      ],
      [['sıralamak', 'to rank // einordnen // rangirati'], ['alıntılanmak', 'to be cited // zitiert werden // biti citiran'], ['şöhret', 'fame // Ruhm // slava'], ['olgu', 'phenomenon // Phänomen // pojava'], ['uyum', 'adaptation // Anpassung // prilagodba'], ['gündelik', 'everyday // alltäglich // svakodnevni']]),
    x: [
      C('long_reading', 'Which habits do experts recommend? // Welche Gewohnheiten? // Koje navike?', ['time for relationships, movement, not comparing, gratitude // Beziehungen, Bewegung, nicht vergleichen, Dankbarkeit // vrijeme za odnose, kretanje, ne porediti se, zahvalnost', 'working more and earning more // mehr arbeiten // više raditi', 'buying a bigger house // größeres Haus // kupiti veću kuću'], 0),
      M('match_headings', [['2. paragraf', 'Ülkeler arası karşılaştırma'], ['3. paragraf', 'Uzun soluklu bir araştırma'], ['4. paragraf', 'Alışmanın tuzağı'], ['5. paragraf', 'Formül yok ama ipuçları var']]),
      I('sentence_transformation', 'Hedge it (B2 style): Para mutluluk getirmez. → Para tek başına … // Abschwächen. // Ublaži.', 'Para tek başına mutluluk getirmeyebilir.|Para tek başına mutluluk getirmez.|Para tek başına mutluluk getirmiyor.'),
      W('open_question', 'Which finding surprised you most, and do you agree with it? (80–110 words) // Welcher Befund überraschte dich? // Koji nalaz te najviše iznenadio?', 80, 110, 'Beni en çok şaşırtan bulgu, hedonik uyum oldu. Gerçekten de iki yıl önce çok istediğim bir telefonu aldığımda haftalarca mutluydum, ama şimdi onu fark etmiyorum bile. Bence bu bulgu doğru, ama her şey için geçerli değil. Örneğin yakın bir arkadaşla geçirilen zamana alıştığımızı düşünmüyorum; tam tersine, ilişkiler zamanla daha değerli oluyor. Belki de bu yüzden Harvard araştırması ilişkilerin önemini vurguluyor.', ['finding // Befund // nalaz', 'own experience // eigene Erfahrung // vlastito iskustvo', 'opinion // Meinung // mišljenje']),
    ],
  },
  3: {
    i: 'Emphasis particles: ya, işte, bile, de/da (emphatic), hele, ki (Öyle yorgunum ki…). // Betonungspartikeln. // Naglasne riječce.',
    r: 'nese umut keyifsiz',
    v: [
      vb('gülümsemek', 'gülümsüyorum', 'to smile // lächeln // nasmiješiti se'),
      n('gözyaşı', 'tear (from crying) // die Träne // suza'),
    ],
    s: [
      s('Kötü haberi duyunca bile gülümsemeye çalıştı.', 'Even on hearing the bad news, she tried to smile. // Selbst bei der schlechten Nachricht versuchte sie zu lächeln. // Čak i kad je čula lošu vijest, pokušala se nasmiješiti.', 'gülümsemeye'),
      s('Gözyaşlarını kimseye göstermek istemedi.', 'He didn\'t want to show his tears to anyone. // Er wollte seine Tränen niemandem zeigen. // Nije želio nikome pokazati suze.', 'Gözyaşlarını'),
    ],
    g: gn('tr-g-emphasis-particles', 'Particles add emphasis and attitude, especially in speech. bile = even: Teşekkür bile etmedi (He didn\'t even say thanks). de/da (emphatic, written separately) = also, even, and stressing: Sen de mi? (You too?) Çok da güzel oldu! (And it turned out really nice!) işte = there you go / exactly / you see: İşte bu yüzden yoruldum (That\'s exactly why I\'m tired). İşte geldi! ya = 1) after a statement, "you know / after all": Biliyorsun ya, sınavım var. 2) exclamation, surprise or protest: Ya, ne güzel! Gelmedi ya! hele = especially / at least / just (let me): Hele kış aylarında çok zor. Hele bir otur, sonra konuşuruz. ki (intensifying, after öyle/o kadar/ne): Öyle yorgunum ki… (I\'m so tired that…). Position matters: the particle follows the word it emphasises: Ali bile geldi (even Ali came) vs Ali geldi bile (Ali has already come). // Partikeln verleihen Betonung und Haltung. bile = sogar: Teşekkür bile etmedi. de/da (getrennt) = auch, sogar, betonend: Sen de mi? Çok da güzel oldu! işte = genau, siehst du: İşte bu yüzden yoruldum. ya = „weißt du“ / Ausruf: Biliyorsun ya, sınavım var. Ya, ne güzel! hele = besonders / erst mal: Hele kış aylarında… Hele bir otur. ki (Verstärkung): Öyle yorgunum ki… Stellung zählt: Ali bile geldi (sogar Ali) vs. Ali geldi bile (schon gekommen). // Riječce dodaju naglasak i stav. bile = čak: Teşekkür bile etmedi. de/da (odvojeno) = i, čak, naglašavanje: Sen de mi? Çok da güzel oldu! işte = eto, upravo: İşte bu yüzden yoruldum. ya = „znaš“ / uzvik: Biliyorsun ya, sınavım var. Ya, ne güzel! hele = naročito / de prvo: Hele kış aylarında… Hele bir otur. ki (pojačanje): Öyle yorgunum ki… Položaj je važan: Ali bile geldi (čak je Ali došao) vs. Ali geldi bile (Ali je već došao).', [
      ['O kadar mutluydum ki gözyaşlarımı tutamadım.', 'I was so happy that I couldn\'t hold back my tears. // Ich war so glücklich, dass ich weinen musste. // Bila sam toliko sretna da nisam mogla zadržati suze.'],
      ['Bunu ben bile anladım, sen nasıl anlamadın?', 'Even I understood this – how didn\'t you? // Sogar ich habe es verstanden! // Čak sam i ja ovo shvatio, kako ti nisi?'],
    ]),
    x: [
      C('mc_comprehension', '"Yemek hazır bile." means… // bedeutet … // znači…', ['The food is already ready. // Das Essen ist schon fertig. // Jelo je već gotovo.', 'Even the food is ready. // Sogar das Essen ist fertig. // Čak je i jelo gotovo.', 'The food isn\'t ready. // Nicht fertig. // Jelo nije gotovo.'], 0),
      Z('fill_blank', 'O kadar yorgunum ___ gözlerimi açamıyorum. · Bana bir teşekkür ___ etmedi!', ['ki :: ki,ya,da', 'bile :: bile,işte,hele']),
      K('word_categorization', [['bile (even/already) // sogar/schon // čak/već', ['Selam bile vermedi.', 'Bitirdim bile!']], ['işte (exactly/there) // genau/da // eto', ['İşte bu yüzden geç kaldım.', 'İşte otobüs geldi!']]]),
      I('sentence_transformation', 'Intensify with "öyle … ki": Çok mutluydum, ağladım. → Öyle … // Verstärke. // Pojačaj.', 'Öyle mutluydum ki ağladım.'),
      C('correct_sentence_selection', 'Which shows emphatic "de" correctly? // Welcher Satz ist korrekt? // Koja je tačna?', ['Sen de mi bilmiyordun?', 'Sende mi bilmiyordun?', 'Sen-de mi bilmiyordun?'], 0),
    ],
  },
  4: {
    i: 'Listening: a therapist talks about coping with stress (fictional programme; general information only). // Hören: eine Therapeutin über Stress (fiktiv). // Slušanje: terapeutkinja o stresu (izmišljeno).',
    r: 'nefes-egzersizi farkindalik aliskanlik tukenmislik',
    v: [
      ph('başa çıkmak', 'to cope (with) // bewältigen|zurechtkommen // nositi se (s)'),
      ph('ruh sağlığı', 'mental health // die psychische Gesundheit // mentalno zdravlje'),
      n('terapist', 'therapist // der Therapeut // terapeut'),
    ],
    s: [
      s('Herkesin stresle başa çıkma yolu farklıdır.', 'Everyone has a different way of coping with stress. // Jeder bewältigt Stress anders. // Svako se na drugačiji način nosi sa stresom.', 'başa çıkma'),
      s('Ruh sağlığı da beden sağlığı kadar önemlidir.', 'Mental health is as important as physical health. // Psychische Gesundheit ist so wichtig wie körperliche. // Mentalno zdravlje je jednako važno kao fizičko.', 'Ruh sağlığı'),
      s('Terapistim bana her akşam kısa notlar yazmamı önerdi.', 'My therapist suggested I write short notes every evening. // Meine Therapeutin riet mir, abends Notizen zu schreiben. // Terapeutkinja mi je predložila da svako veče pišem kratke bilješke.', 'Terapistim'),
    ],
    x: [
      C('extended_listening', 'What is the therapist\'s first piece of advice? // Erster Rat? // Prvi savjet?', ['notice your body\'s stress signals // Stresssignale des Körpers bemerken // primijetiti tjelesne znakove stresa', 'never feel stress // nie Stress haben // nikad ne osjećati stres', 'take medication // Medikamente nehmen // uzimati lijekove'], 0, { a: '(Kurgusal bir program; genel bilgi amaçlıdır.) Sunucu: Stres hepimizin hayatında var. Terapist Elif Hanım, nereden başlamalıyız? Terapist: Önce şunu söyleyeyim: Stres tamamen kötü bir şey değil ya; bazen bizi harekete geçirir. Sorun, uzun süren ve kontrol edemediğimizi hissettiğimiz stres. İlk önerim, bedenin sinyallerini fark etmek: omuzlarda gerginlik, hızlı nefes, uykusuzluk. İkincisi, küçük ama düzenli alışkanlıklar: Her gün yirmi dakika yürümek bile fark yaratır. Üçüncüsü, düşüncelerimizi yazmak. Kafamızda dönen her şeyi kâğıda dökünce çoğu zaman o kadar büyük olmadığını görürüz. Sunucu: Peki ne zaman profesyonel yardım almalı? Terapist: Uyku, iştah ya da iş hayatı haftalarca etkileniyorsa, bir uzmana başvurmaktan çekinmeyin. Yardım istemek zayıflık değil, işte tam tersine bir güç göstergesidir.' }),
      M('listen_match', [['bedenin sinyalleri', 'omuzlarda gerginlik, hızlı nefes'], ['düzenli alışkanlık', 'her gün yirmi dakika yürümek'], ['yazmak', 'düşünceleri kâğıda dökmek'], ['profesyonel yardım', 'sorunlar haftalarca sürerse']], { a: 'İlk önerim, bedenin sinyallerini fark etmek. İkincisi, her gün yirmi dakika yürümek. Üçüncüsü, düşüncelerimizi yazmak. Uyku, iştah ya da iş hayatı haftalarca etkileniyorsa bir uzmana başvurun.' }),
      C('speaker_intention', '"Yardım istemek zayıflık değil, işte tam tersine bir güç göstergesidir." – the therapist… // Die Therapeutin … // Terapeutkinja…', ['removes the stigma of asking for help // nimmt das Stigma // uklanja stigmu traženja pomoći', 'criticises weak people // kritisiert Schwache // kritikuje slabe', 'advertises her practice // wirbt für ihre Praxis // reklamira svoju praksu'], 0, { a: 'Yardım istemek zayıflık değil, işte tam tersine bir güç göstergesidir.' }),
      Z('listen_complete', 'Her gün yirmi dakika yürümek ___ fark yaratır.', ['bile :: bile,ya,işte'], null, { a: 'Her gün yirmi dakika yürümek bile fark yaratır.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Stres tamamen kötü bir şey değil.', { a: 'Stres tamamen kötü bir şey değil.' }),
    ],
  },
  5: {
    i: 'Writing: a reflective diary entry – what happened, how I felt, what I learned. // Schreiben: ein reflektierender Tagebucheintrag. // Pisanje: refleksivni dnevnički zapis.',
    r: 'mukemmeliyetci ozguven duygusal ruh-hali',
    v: [
      ph('öz şefkat', 'self-compassion // das Selbstmitgefühl // samosaosjećanje'),
      n('mükemmeliyetçilik', 'perfectionism // der Perfektionismus // perfekcionizam'),
      vb('yargılamak', 'yargılıyorum', 'to judge // urteilen|verurteilen // osuđivati|suditi'),
    ],
    s: [
      s('Hata yaptığımızda kendimize biraz öz şefkat göstermeliyiz.', 'When we make mistakes we should show ourselves some self-compassion. // Bei Fehlern sollten wir Selbstmitgefühl zeigen. // Kad pogriješimo, trebamo pokazati malo samosaosjećanja.', 'öz şefkat'),
      s('Mükemmeliyetçilik yüzünden hiçbir işi zamanında bitiremiyorum.', 'Because of perfectionism I can\'t finish anything on time. // Wegen Perfektionismus werde ich nie rechtzeitig fertig. // Zbog perfekcionizma ništa ne mogu završiti na vrijeme.', 'Mükemmeliyetçilik'),
      s('İnsanları dış görünüşlerine göre yargılamamalıyız.', 'We shouldn\'t judge people by their appearance. // Man soll Menschen nicht nach dem Aussehen beurteilen. // Ne trebamo osuđivati ljude po izgledu.', 'yargılamamalıyız'),
    ],
    x: [
      O('sentence_ordering', 'Order the diary entry. // Ordne den Eintrag. // Poredaj zapis.', 'Bugün sunumda bir an her şeyi unuttum. || O anda yüzüm kızardı ve kalbim hızla çarpmaya başladı. || Akşam kendimi çok sert bir şekilde yargıladım. || Sonra düşündüm: Herkes hata yapabilir. || Bir dahaki sefere notlarımı yanıma alacağım.'),
      K('word_categorization', [['harsh self-talk // harte Selbstkritik // oštar unutarnji glas', ['Ben hiçbir şeyi beceremiyorum.', 'Herkes benimle dalga geçiyordur.']], ['self-compassion // Selbstmitgefühl // samosaosjećanje', ['Zor bir gündü, bu normal.', 'Bir hata yaptım ama bundan öğrenebilirim.']]]),
      I('sentence_transformation', 'Rewrite with self-compassion: Ben çok aptalım, yine unuttum. → … // Mit Selbstmitgefühl. // Sa samosaosjećanjem.', 'Unuttum ama bu herkesin başına gelebilir.|Yine unuttum ama bu normal, bir dahaki sefere not alırım.|Unuttum, ama kendime karşı bu kadar sert olmamalıyım.'),
      W('description', 'Write a reflective diary entry (130–170 words) about a recent difficult moment (real or invented): what happened, what you felt (use at least four emotion words), what you thought, and what you learned. Use at least two particles (bile, ya, işte, öyle … ki). // Reflektierender Tagebucheintrag. // Refleksivni dnevnički zapis.', 130, 170, '14 Mart, gece\n\nBugün öyle bir gün geçirdim ki hâlâ kalbim hızlı çarpıyor. Sabah toplantısında müdürüm projemin bir bölümünü herkesin önünde eleştirdi. O anda yüzüm kızardı, utançtan ne diyeceğimi bilemedim. Teşekkür bile edemedim, sadece başımı salladım.\n\nÖğleden sonra kendimi çok keyifsiz hissettim. Kafamda hep aynı cümleler dönüyordu: "Yine beceremedim. Herkes benim yetersiz olduğumu düşünüyordur." Mükemmeliyetçiliğim işte tam böyle anlarda ortaya çıkıyor.\n\nAkşam yürüyüşe çıktım ve biraz sakinleşince olaylara başka bir açıdan baktım. Müdürüm aslında sadece bir bölümü eleştirmişti, projenin geri kalanını beğenmişti ya! Bunu neden hiç duymadım?\n\nBugünden öğrendiğim şey şu: Eleştiri, kişiliğime değil, işime yönelikti. Yarın müdürüme gidip önerilerini soracağım. Ve kendime biraz daha öz şefkat göstermeye çalışacağım.', ['what happened // was geschah // šta se desilo', 'emotion words ×4 // Gefühlswörter ×4 // riječi emocija ×4', 'what I learned // was ich lernte // šta sam naučio', 'particles ×2 // Partikeln ×2 // riječce ×2'], { rubric: ['task', 'vocabulary', 'coherence', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: supporting a friend who is going through a hard time – listening, not judging, suggesting help (fictional). // Dialog: eine Freundin unterstützen (fiktiv). // Dijalog: podrška prijateljici (izmišljeno).',
    r: 'destek-olmak dinlemek sarilmak yalnizlik',
    v: [
      ph('yanında olmak', 'to be there for someone // für jemanden da sein // biti uz nekoga'),
      ph('profesyonel yardım', 'professional help // professionelle Hilfe // stručna pomoć'),
      n('psikolog', 'psychologist // der Psychologe // psiholog'),
      adj('dertli', 'troubled|sorrowful // bekümmert // zabrinut|tužan|„dertli“'),
    ],
    s: [
      s('Ne olursa olsun, ben senin yanındayım.', 'Whatever happens, I\'m here for you. // Was auch passiert, ich bin für dich da. // Šta god da se desi, ja sam uz tebe.', 'yanındayım'),
      s('Bazen arkadaş desteği yetmez, profesyonel yardım gerekir.', 'Sometimes a friend\'s support isn\'t enough; professional help is needed. // Manchmal braucht es professionelle Hilfe. // Ponekad podrška prijatelja nije dovoljna, potrebna je stručna pomoć.', 'profesyonel yardım'),
      s('Üniversitenin ücretsiz bir psikolog hizmeti var.', 'The university has a free psychologist service. // Die Uni hat eine kostenlose psychologische Beratung. // Univerzitet ima besplatnu uslugu psihologa.', 'psikolog'),
      s('Bu aralar biraz dertli görünüyorsun, bir şey mi var?', 'You look a bit troubled these days – is something wrong? // Du wirkst bekümmert, ist etwas? // Ovih dana djeluješ zabrinuto, je li nešto u pitanju?', 'dertli'),
    ],
    d: dl('Bir arkadaşa destek // Eine Freundin unterstützen // Podrška prijateljici', 'Fictional: Dženana notices that her friend Ceren has been withdrawn for weeks. // Fiktiv: Dženana bemerkt, dass Ceren sich zurückzieht. // Izmišljeno: Dženana primjećuje da se Ceren sedmicama povlači.', [
      ['Dženana', 'Ceren, son zamanlarda seni pek göremiyorum. Mesajlara da kısa cevaplar veriyorsun. Her şey yolunda mı?', 'Ceren, I hardly see you lately. You give short answers to messages too. Is everything OK? // Ich sehe dich kaum, du antwortest knapp. Alles gut? // Ceren, u posljednje vrijeme te skoro ne viđam. I na poruke odgovaraš kratko. Je li sve u redu?'],
      ['Ceren', 'Bilmiyorum ya… Her sabah kalkmak çok zor geliyor. Derslere bile gitmek istemiyorum. Hiçbir şeyden keyif almıyorum.', 'I don\'t know… Getting up every morning feels so hard. I don\'t even want to go to classes. I don\'t enjoy anything. // Ich weiß nicht … Aufstehen fällt so schwer. Ich will nicht mal zur Uni. // Ne znam… Svako jutro mi je jako teško ustati. Ne želim ići čak ni na predavanja. Ništa me ne veseli.'],
      ['Dženana', 'Bunu anlattığın için teşekkür ederim. Kolay değil, biliyorum. Ne zamandır böyle hissediyorsun?', 'Thank you for telling me. It\'s not easy, I know. How long have you been feeling like this? // Danke, dass du es erzählst. Seit wann fühlst du dich so? // Hvala ti što si mi rekla. Znam da nije lako. Otkad se tako osjećaš?'],
      ['Ceren', 'Bir buçuk aydır falan. Herkese "iyiyim" diyorum, çünkü dertlerimle kimseyi yormak istemiyorum.', 'For about a month and a half. I tell everyone "I\'m fine" because I don\'t want to burden anyone with my troubles. // Etwa sechs Wochen. Ich sage allen „mir geht\'s gut“. // Otprilike mjesec i po. Svima kažem „dobro sam“, jer ne želim nikoga opterećivati svojim brigama.'],
      ['Dženana', 'Beni yormuyorsun, işte arkadaşlık bunun için var. Ama şunu da söylemek istiyorum: Bu kadar uzun sürdüyse, bir psikologla konuşmak iyi gelebilir. Üniversitenin ücretsiz danışma merkezi var; istersen randevuyu birlikte alalım.', 'You\'re not burdening me – that\'s exactly what friendship is for. But I also want to say this: if it\'s lasted this long, talking to a psychologist might help. The university has a free counselling centre; if you like, we can make the appointment together. // Du belastest mich nicht. Aber nach so langer Zeit könnte ein Psychologe helfen. Wir können zusammen einen Termin machen. // Ne opterećuješ me, upravo za to postoji prijateljstvo. Ali želim reći i ovo: ako traje ovako dugo, razgovor s psihologom bi mogao pomoći. Univerzitet ima besplatno savjetovalište; ako hoćeš, zakažimo termin zajedno.'],
      ['Ceren', 'Açıkçası bunu düşünmüştüm ama utanıyordum. Sen de gelir misin?', 'Honestly, I\'d thought about it but I was embarrassed. Would you come too? // Ich hatte daran gedacht, mich aber geschämt. Kommst du mit? // Iskreno, mislila sam o tome, ali me bilo stid. Hoćeš li i ti doći?'],
      ['Dženana', 'Tabii ki. Kapıya kadar gelirim, sonra seni beklerim. Sonra da bir kahve içeriz, ne dersin?', 'Of course. I\'ll come to the door and wait for you. Then we\'ll have a coffee – what do you say? // Natürlich. Ich warte draußen, dann trinken wir Kaffee. // Naravno. Doći ću do vrata i čekati te. Poslije ćemo popiti kafu, šta kažeš?'],
    ]),
    x: [
      C('dialogue_comprehension', 'How long has Ceren felt like this? // Seit wann? // Otkad?', ['about six weeks // etwa sechs Wochen // oko šest sedmica', 'two days // zwei Tage // dva dana', 'two years // zwei Jahre // dvije godine'], 0),
      C('dialogue_comprehension', 'What does Dženana suggest? // Was schlägt Dženana vor? // Šta Dženana predlaže?', ['going to the university counselling centre together // gemeinsam zur Beratung // zajedno otići u savjetovalište', 'ignoring the problem // Problem ignorieren // ignorisati problem', 'going on holiday // in Urlaub fahren // otići na odmor'], 0),
      K('word_categorization', [['supportive // unterstützend // podržavajuće', ['Bunu anlattığın için teşekkür ederim.', 'Ne zamandır böyle hissediyorsun?', 'İstersen birlikte gidelim.']], ['unhelpful // wenig hilfreich // nepomažuće', ['Abartıyorsun, herkes yorgun.', 'Neşelen biraz!', 'Benim sorunlarım daha büyük.']]]),
      C('speaker_intention', 'Dženana: "Ne zamandır böyle hissediyorsun?" – function? // Funktion? // Funkcija?', ['showing interest and understanding the situation // Interesse zeigen // pokazuje interes i želi razumjeti', 'judging Ceren // urteilen // osuđuje', 'changing the topic // Thema wechseln // mijenja temu'], 0),
      R('roleplay', 'A friend tells you they feel very stressed and lonely since moving to a new city. Listen, show understanding, and suggest one concrete step. // Ein Freund fühlt sich einsam. // Prijatelj se osjeća usamljeno.', [
        ['Arkadaş', 'Yeni şehre taşınalı üç ay oldu ama hâlâ kimseyi tanımıyorum. Akşamları çok yalnız hissediyorum.', 'It\'s been three months since I moved to the new city, but I still don\'t know anyone. I feel very lonely in the evenings. // Seit drei Monaten hier, kenne niemanden. // Prošla su tri mjeseca otkako sam se preselio, a još nikoga ne poznajem. Navečer se osjećam jako usamljeno.'],
        ['Sen', '…', true],
        ['Arkadaş', 'Haklısın belki, ama nereden başlayacağımı bilmiyorum.', 'Maybe you\'re right, but I don\'t know where to start. // Ich weiß nicht, wo anfangen. // Možda si u pravu, ali ne znam odakle početi.'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Tone and attitude: mI ki (I wonder if…), ya (protest/reminder), ki (doubt, irony), hani, sanki. // Haltung: mI ki, ya, hani, sanki. // Stav: mI ki, ya, hani, sanki.',
    r: 'umut kaygi huzursuz',
    v: [
      ph('canı sıkılmak', 'to be bored|to feel down // sich langweilen|bedrückt sein // dosađivati se|biti neraspoložen'),
      n('keyif', 'pleasure|good mood // das Vergnügen|die gute Laune // užitak|ćejf'),
    ],
    s: [
      s('Pazar günleri evde canım çok sıkılıyor.', 'On Sundays I get really bored at home. // Sonntags langweile ich mich zu Hause. // Nedjeljom mi je kod kuće jako dosadno.', 'canım çok sıkılıyor'),
      s('Sabah kahvesini balkonda içmek benim en büyük keyfim.', 'Drinking my morning coffee on the balcony is my greatest pleasure. // Morgenkaffee auf dem Balkon ist mein größtes Vergnügen. // Jutarnja kafa na balkonu moj je najveći ćejf.', 'keyfim'),
    ],
    g: gn('tr-g-emphasis-particles', 'Some particles mainly express the speaker\'s attitude. mI ki = "I wonder if…" (doubt, worry): Gelir mi ki? (I wonder if he\'ll come.) Doğru mu söylüyor ki? ki at the end = doubt, irony, "after all": Ne yapabilirim ki? (What can I do, after all?) Kim bilir ki? ya at the end = reminder or protest: Söylemiştim ya! (I told you!) Sen gelecektin ya? (You were supposed to come, weren\'t you?) hani = "remember? / where is it?": Hani bana yardım edecektin? (Weren\'t you going to help me?) Hani o kafe, kapanmış. sanki = "as if": Sanki beni tanımıyormuş gibi davrandı. These particles are typical of speech; intonation carries a lot of the meaning, and they can sound reproachful if used carelessly. // Manche Partikeln drücken vor allem Haltung aus. mI ki = „ob wohl …?“ (Zweifel): Gelir mi ki? ki am Ende = Zweifel, Ironie: Ne yapabilirim ki? ya am Ende = Erinnerung/Protest: Söylemiştim ya! hani = „weißt du noch? / wo bleibt…?“: Hani bana yardım edecektin? sanki = „als ob“: Sanki beni tanımıyormuş gibi davrandı. Typisch gesprochen; Intonation ist entscheidend, kann vorwurfsvoll klingen. // Neke riječce uglavnom izražavaju stav. mI ki = „da li će…?“ (sumnja): Gelir mi ki? ki na kraju = sumnja, ironija: Ne yapabilirim ki? ya na kraju = podsjećanje/protest: Söylemiştim ya! hani = „sjećaš se? / gdje je…?“: Hani bana yardım edecektin? sanki = „kao da“: Sanki beni tanımıyormuş gibi davrandı. Tipično govorno; intonacija je presudna, može zvučati prijekorno.', [
      ['Bu kadar çalıştım, sınavı geçer miyim ki?', 'I\'ve studied so much – I wonder if I\'ll pass the exam. // Ob ich wohl bestehe? // Toliko sam učio, hoću li uopšte proći ispit?'],
      ['Hani bu hafta erken yatacaktın?', 'Weren\'t you going to go to bed early this week? // Wolltest du nicht früh schlafen gehen? // Zar nisi ove sedmice trebao rano lijegati?'],
    ]),
    x: [
      M('word_matching', [['mI ki', 'I wonder if… // ob wohl … // da li uopšte…'], ['hani', 'remember? / weren\'t you…? // weißt du noch? // sjećaš se? / zar nisi…?'], ['sanki', 'as if // als ob // kao da'], ['… ya!', 'I told you! (protest) // Hab ich doch gesagt! // Rekao sam ti!']]),
      C('mc_comprehension', '"Ne yapabilirim ki?" expresses… // drückt aus … // izražava…', ['helplessness / doubt // Hilflosigkeit // bespomoćnost / sumnju', 'a concrete plan // einen Plan // konkretan plan', 'joy // Freude // radost'], 0),
      Z('fill_blank', 'Yarın hava güzel olur mu ___? · ___ bana kitabı getirecektin? Unuttun mu?', ['ki :: ki,ya,bile', 'Hani :: Hani,Sanki,İşte']),
      I('sentence_transformation', 'Express doubt with "mI ki": Acaba bizi arayacak mı? → Bizi … // Zweifel. // Sumnja.', 'Bizi arar mı ki?|Bizi arayacak mı ki?'),
      C('appropriate_response', 'Your friend forgot again to return your book. Least reproachful? // Am wenigsten vorwurfsvoll? // Najmanje prijekorno?', ['Kitabı getirmeyi unutmuşsun galiba, yarın getirebilir misin?', 'Hani getirecektin ya!', 'Sanki hiç söz vermemişsin gibi!'], 0),
    ],
  },
  8: {
    i: 'Culture: hüzün – melancholy as a shared feeling in Turkish culture (and Bosnian sevdah). // Kultur: Hüzün – Melancholie als Kultur. // Kultura: hüzün – melanholija kao kultura.',
    r: 'huzunlu ozlem dert',
    v: [
      n('hüzün', 'melancholy|sadness (gentle, shared) // die Melancholie|Wehmut // sjeta|tuga'),
      n('melankoli', 'melancholy // die Melancholie // melanholija'),
      ph('iç sıkıntısı', 'inner unease|vague anxiety // die innere Unruhe|Bedrücktheit // unutarnji nemir|teskoba'),
    ],
    s: [
      s('Sonbaharda şehrin üzerine hafif bir hüzün çöker.', 'In autumn a gentle melancholy settles over the city. // Im Herbst legt sich Wehmut über die Stadt. // U jesen se nad grad spusti blaga sjeta.', 'hüzün'),
      s('Bu şarkıdaki melankoli beni her seferinde etkiliyor.', 'The melancholy in this song moves me every time. // Die Melancholie dieses Lieds berührt mich jedes Mal. // Melanholija u ovoj pjesmi svaki put me dirne.', 'melankoli'),
      s('Pazar akşamları hep bir iç sıkıntısı hissederim.', 'On Sunday evenings I always feel a vague unease. // Sonntagabends habe ich immer eine innere Unruhe. // Nedjeljom navečer uvijek osjećam neku teskobu.', 'iç sıkıntısı'),
    ],
    c: '"Hüzün" (from Arabic huzn) is usually translated as "sadness" or "melancholy", but in Turkish culture it has a special, almost positive colour: a quiet, shared, even beautiful sadness. Orhan Pamuk, who received the Nobel Prize in Literature in 2006, devoted a well-known chapter of his memoir "İstanbul: Hatıralar ve Şehir" (2003) to hüzün, describing it as a feeling that the whole city of Istanbul shares – in its old wooden houses, ruined mansions, ferries in the fog and black-and-white photographs. For Pamuk, hüzün is not one person\'s grief but a collective mood. You meet hüzün everywhere: in Turkish classical and folk music, in arabesk songs, in old films and in everyday expressions such as "hüzünlü bir akşam" or "içim hüzünlendi". Related words show a whole emotional vocabulary: "özlem" (longing), "gurbet" (being far from home), "dert" (trouble, sorrow – and something you share by "dertleşmek"), "iç sıkıntısı" (a vague inner unease). In Bosnia, a similar cultural feeling lives in "sevdah" (from Turkish sevda): the longing, love and melancholy expressed in sevdalinka songs. Both cultures share the idea that sadness can be sung, shared and even enjoyed – which is different from the idea of sadness as only a problem to be "fixed". At the same time, psychologists stress that cultural melancholy is not the same as clinical depression, which needs proper care. // „Hüzün“ (von arab. huzn) heißt Traurigkeit oder Melancholie, hat aber in der türkischen Kultur eine fast positive Färbung: eine stille, geteilte, sogar schöne Traurigkeit. Orhan Pamuk (Nobelpreis 2006) widmete in „Istanbul: Erinnerungen an eine Stadt“ (2003) dem Hüzün ein bekanntes Kapitel und beschreibt ihn als Gefühl, das die ganze Stadt teilt – Holzhäuser, verfallene Villen, Fähren im Nebel. Hüzün begegnet man in Musik, Arabesk, alten Filmen und Redewendungen. Verwandte Wörter: özlem (Sehnsucht), gurbet (Fremde), dert (Kummer), iç sıkıntısı (innere Unruhe). In Bosnien lebt ein ähnliches Gefühl im „Sevdah“ (von türk. sevda) und den Sevdalinkas. Beide Kulturen kennen die Idee, dass man Traurigkeit singen, teilen und sogar genießen kann. Psychologen betonen jedoch, dass kulturelle Melancholie keine Depression ist, die Behandlung braucht. // „Hüzün“ (od arap. huzn) prevodi se kao tuga ili sjeta, ali u turskoj kulturi ima posebnu, gotovo pozitivnu boju: tiha, zajednička, čak lijepa tuga. Orhan Pamuk (Nobelova nagrada 2006) posvetio je hüzünu poznato poglavlje memoara „Istanbul: sjećanja i grad“ (2003), opisujući ga kao osjećaj koji dijeli cijeli grad – drvene kuće, ruševne vile, trajekti u magli. Hüzün je svuda: u muzici, arabesku, starim filmovima i izrazima. Srodne riječi: özlem (čežnja), gurbet (tuđina), dert (briga, jad), iç sıkıntısı (teskoba). U Bosni sličan osjećaj živi u „sevdahu“ (od tur. sevda) i sevdalinkama. Obje kulture dijele ideju da se tuga može pjevati, dijeliti, pa i uživati u njoj. Psiholozi ipak ističu da kulturna sjeta nije isto što i klinička depresija, koja traži liječenje.',
    x: [
      C('mc_comprehension', 'How does Pamuk describe hüzün? // Wie beschreibt Pamuk Hüzün? // Kako Pamuk opisuje hüzün?', ['as a collective mood of a whole city // kollektive Stimmung einer Stadt // kao kolektivno raspoloženje cijelog grada', 'as an illness // als Krankheit // kao bolest', 'as a type of food // als Gericht // kao jelo'], 0),
      M('word_matching', [['özlem', 'longing // Sehnsucht // čežnja'], ['gurbet', 'being far from home // Fremde // tuđina'], ['sevda', 'sevdah'], ['iç sıkıntısı', 'inner unease // innere Unruhe // teskoba']]),
      C('true_false', 'According to the text, cultural melancholy is the same as clinical depression. // Kulturelle Melancholie = Depression? // Kulturna sjeta = depresija?', TF, 1),
      C('specific_information', 'In which year did Pamuk receive the Nobel Prize? // Wann bekam Pamuk den Nobelpreis? // Kada je Pamuk dobio Nobelovu nagradu?', ['2006', '2003', '1996'], 0),
      W('open_question', 'Is there a feeling or word in your culture similar to hüzün (e.g. sevdah, Sehnsucht, saudade)? Describe it (80–110 words). // Gibt es ein ähnliches Gefühl? // Postoji li sličan osjećaj?', 80, 110, 'Bosna\'da hüzne en yakın duygu bence "sevdah". Sevdah hem aşk hem özlem hem de hüzün demek. Bir sevdalinka dinlerken insan üzülür ama bu üzüntü acı vermez; tam tersine, insanı rahatlatır. Büyükannem akşamları radyoda sevdalinka dinlerdi, gözleri dolardı ama gülümserdi. Bence hüzün ile sevdahın ortak noktası, tek başına yaşanan bir acı değil, paylaşılan bir duygu olmaları. Almancadaki "Sehnsucht" da benzer, ama bana daha bireysel geliyor.', ['the word // das Wort // riječ', 'description // Beschreibung // opis', 'comparison with hüzün // Vergleich // poređenje']),
    ],
  },
  9: {
    i: 'Speaking: describing how you feel – nuance, intensity, causes. // Sprechen: Gefühle beschreiben. // Govor: opisati osjećanja.',
    r: 'ruh-hali duygusal kaygi',
    v: [
      adj('duyarlı', 'sensitive|responsive (to others, issues) // feinfühlig|sensibel // osjetljiv|senzibilan'),
      ph('moral bozukluğu', 'low spirits|feeling down // die Niedergeschlagenheit // potištenost'),
    ],
    s: [
      s('Çevre sorunlarına karşı çok duyarlı bir insan.', 'She\'s very sensitive to environmental issues. // Sie ist für Umweltthemen sehr sensibel. // Jako je osjetljiva na ekološke probleme.', 'duyarlı'),
      s('Bu küçük bir moral bozukluğu, yarın geçer.', 'It\'s just feeling a bit down; it\'ll pass tomorrow. // Nur ein kleines Tief, morgen ist es vorbei. // Ovo je samo mala potištenost, sutra će proći.', 'moral bozukluğu'),
    ],
    x: [
      K('word_categorization', [['mild // leicht // blago', ['biraz keyifsiz', 'hafif bir iç sıkıntısı', 'canım biraz sıkkın']], ['strong // stark // jako', ['büyük bir umutsuzluk', 'derin bir kaygı', 'çok mutsuz']]]),
      P('answer_spoken_question', { q: 'Bu hafta kendinizi nasıl hissediyorsunuz? Nedenlerini de anlatın.', m: 'Bu hafta karışık duygular içindeyim. Bir yandan biraz kaygılıyım, çünkü cuma günü önemli bir sınavım var. Öte yandan çok minnettarım, çünkü kardeşim uzun bir aradan sonra bizi ziyarete geldi. Akşamları onunla sohbet etmek bana iyi geliyor. Yani genel olarak ruh hâlim iyi diyebilirim, ama sınav bitince işte o zaman gerçekten rahatlayacağım.', e: ['bir yandan', 'öte yandan', 'ruh hâlim', 'işte'] }),
      P('describe_image', { q: 'Imagine a photo: a person sitting alone by the sea at sunset, looking at the horizon. Describe the scene and guess what they feel (use bile, sanki, belki). // Stell dir ein Foto vor. // Zamisli fotografiju.', m: 'Fotoğrafta denizin kenarında tek başına oturan bir kadın görüyorum. Güneş batıyor, gökyüzü turuncu. Kadın ufka bakıyor; sanki çok uzaklardaki birini düşünüyor gibi. Belki gurbette yaşıyor ve ailesini özlüyor. Yüzünde hafif bir hüzün var ama mutsuz görünmüyor; hatta biraz huzurlu bile diyebilirim. Bence bu fotoğraf "hüzün" kelimesini çok iyi anlatıyor.', e: ['sanki', 'belki', 'bile', 'bence'] }),
      P('read_aloud', { t: 'Bir yandan biraz kaygılıyım, öte yandan çok minnettarım; yani ruh hâlim karışık.' }),
    ],
  },
  10: {
    i: 'Chapter review: emotions, psychology and particles. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Öyle yorgundum ki teşekkür etmeyi bile unuttum.', 'I was so tired that I even forgot to say thank you. // Ich war so müde, dass ich sogar das Danke vergaß. // Bila sam toliko umorna da sam zaboravila čak i zahvaliti.', 'bile'),
    ],
    x: [
      Z('multiple_blanks', 'O kadar mutluydum ___ ağladım. Selam ___ vermeden gitti. Yarın gelir mi ___? ___ bana yardım edecektin?', ['ki :: ki,ya,bile', 'bile :: bile,işte,hani', 'ki :: ki,bile,işte', 'Hani :: Hani,Sanki,İşte']),
      M('word_matching', [['kaygı', 'anxiety // Angst // anksioznost'], ['öz şefkat', 'self-compassion // Selbstmitgefühl // samosaosjećanje'], ['hüzün', 'melancholy // Wehmut // sjeta'], ['başa çıkmak', 'to cope // bewältigen // nositi se'], ['minnettar', 'grateful // dankbar // zahvalan']]),
      I('grammar_correction', 'Correct the spelling: Sende mi yoruldun? // Korrigiere. // Ispravi.', 'Sen de mi yoruldun?'),
      C('reverse_translation', 'He didn\'t even say hello. // Er hat nicht mal gegrüßt. // Nije se čak ni javio.', ['Selam bile vermedi.', 'Selam ya vermedi.', 'Selam hani vermedi.'], 0),
      C('listen_select', 'What is the speaker worried about? // Worüber sorgt sich die Sprecherin? // Šta brine govornicu?', ['whether her brother arrived safely // ob ihr Bruder gut ankam // je li joj brat stigao živ i zdrav', 'an exam // eine Prüfung // ispit', 'money // Geld // novac'], 0, { a: 'Kardeşim sabah yola çıktı, hâlâ aramadı. Varmış mıdır ki? Biraz kaygılıyım açıkçası.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Yardım istemek zayıflık değil, güç göstergesidir.', { a: 'Yardım istemek zayıflık değil, güç göstergesidir.' }),
      C('scenario_decision', 'A colleague has seemed exhausted and tearful for weeks. Best first step? // Ein Kollege wirkt seit Wochen erschöpft. // Kolega sedmicama djeluje iscrpljeno.', ['Talk privately, listen, and mention that professional support exists. // Privat sprechen, zuhören, auf Hilfe hinweisen. // Razgovarati nasamo, saslušati i spomenuti stručnu pomoć.', 'Tell everyone in the office. // Allen erzählen. // Reći svima u kancelariji.', 'Say "Cheer up!" and move on. // „Kopf hoch!“ sagen. // Reći „Razvedri se!“ i nastaviti.'], 0),
      R('free_conversation', 'Discuss: Does social media make people less happy? Give your view and an example. // Macht Social Media unglücklich? // Da li društvene mreže čine ljude manje sretnim?', [
        ['Arkadaş', 'Bence sosyal medya herkesi mutsuz ediyor; herkes kendini başkalarıyla kıyaslıyor.', 'I think social media makes everyone unhappy; everyone compares themselves with others. // Alle vergleichen sich. // Mislim da društvene mreže sve čine nesretnim; svi se porede s drugima.'],
        ['Sen', '…', true],
        ['Arkadaş', 'Peki sen kendi kullanımını nasıl dengeliyorsun?', 'So how do you balance your own use? // Wie balancierst du deine Nutzung? // A kako ti balansiraš svoje korištenje?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
ch[10].r = rev(ch);
module.exports = ch;
