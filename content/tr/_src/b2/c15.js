const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { rev } = require('./_x');

// B2 c15 — Aile ve Toplumsal Cinsiyet (ki-clauses). Interviews, talk show and family scenes are fictional; no statistics.
const ch = {
  1: {
    i: 'Family and society: gender, equality, roles, nuclear and extended family, stereotypes. // Familie und Gesellschaft. // Porodica i društvo.',
    r: 'cinsiyet onyargi evlilik bagimsizlik ev-isi',
    v: [
      ph('toplumsal cinsiyet', 'gender (social) // das soziale Geschlecht|Gender // rod (društveni)'),
      n('eşitlik', 'equality // die Gleichheit|Gleichberechtigung // jednakost|ravnopravnost'),
      n('eşitsizlik', 'inequality // die Ungleichheit // nejednakost'),
      ph('toplumsal rol', 'social role // die gesellschaftliche Rolle // društvena uloga'),
      adj('ataerkil', 'patriarchal // patriarchalisch // patrijarhalan'),
      adj('geleneksel', 'traditional // traditionell // tradicionalan'),
      ph('çekirdek aile', 'nuclear family // die Kernfamilie // nuklearna porodica'),
      ph('geniş aile', 'extended family // die Großfamilie // proširena porodica'),
      n('ebeveyn', 'parent // der Elternteil // roditelj'),
      ph('kalıp yargı', 'stereotype // das Stereotyp|Klischee // stereotip'),
    ],
    s: [
      s('Toplumsal cinsiyet, biyolojik cinsiyetten farklı bir kavramdır.', 'Gender is a different concept from biological sex. // Gender ist ein anderer Begriff als das biologische Geschlecht. // Rod je drugačiji pojam od biološkog spola.', 'Toplumsal cinsiyet'),
      s('Eşitlik sadece yasalarda değil, günlük hayatta da olmalı.', 'Equality should exist not only in law but also in daily life. // Gleichberechtigung muss es auch im Alltag geben. // Ravnopravnost treba postojati ne samo u zakonima nego i u svakodnevnom životu.', 'Eşitlik'),
      s('Gelir eşitsizliği birçok ülkede tartışılıyor.', 'Income inequality is debated in many countries. // Einkommensungleichheit wird in vielen Ländern diskutiert. // O nejednakosti prihoda raspravlja se u mnogim zemljama.', 'eşitsizliği'),
      s('Toplumsal roller kuşaktan kuşağa değişiyor.', 'Social roles change from generation to generation. // Gesellschaftliche Rollen ändern sich von Generation zu Generation. // Društvene uloge mijenjaju se iz generacije u generaciju.', 'Toplumsal roller'),
      s('Ataerkil bir aile yapısında kararları genellikle baba verir.', 'In a patriarchal family structure the father usually makes the decisions. // In einer patriarchalischen Familie entscheidet meist der Vater. // U patrijarhalnoj porodici odluke obično donosi otac.', 'Ataerkil'),
      s('Bayramlar hâlâ geleneksel bir şekilde kutlanıyor.', 'Holidays are still celebrated in a traditional way. // Feiertage werden noch traditionell gefeiert. // Praznici se još slave na tradicionalan način.', 'geleneksel'),
      s('Büyük şehirlerde çekirdek aile yaygınlaştı.', 'In big cities the nuclear family has become common. // In Großstädten ist die Kernfamilie verbreitet. // U velikim gradovima nuklearna porodica je postala uobičajena.', 'çekirdek aile'),
      s('Geniş ailede büyükanne ve büyükbaba da aynı evde yaşar.', 'In an extended family the grandparents live in the same house too. // In der Großfamilie leben auch die Großeltern im Haus. // U proširenoj porodici i nana i djed žive u istoj kući.', 'Geniş ailede'),
      s('Okul toplantısına ebeveynlerden en az biri gelmeli.', 'At least one parent should come to the school meeting. // Mindestens ein Elternteil sollte kommen. // Na roditeljski sastanak treba doći bar jedan roditelj.', 'ebeveynlerden'),
      s('Reklamlar kalıp yargıları güçlendirebiliyor.', 'Adverts can reinforce stereotypes. // Werbung kann Stereotype verstärken. // Reklame mogu jačati stereotipe.', 'kalıp yargıları'),
    ],
    x: [
      M('word_matching', [['eşitlik', 'equality // Gleichheit // jednakost'], ['ebeveyn', 'parent // Elternteil // roditelj'], ['kalıp yargı', 'stereotype // Stereotyp // stereotip'], ['ataerkil', 'patriarchal // patriarchalisch // patrijarhalan'], ['geniş aile', 'extended family // Großfamilie // proširena porodica']]),
      M('definition_matching', [['çekirdek aile', 'Anne, baba ve çocuklardan oluşan aile.'], ['kalıp yargı', 'Bir grup hakkında genelleştirilmiş, basit ve çoğu zaman yanlış düşünce.'], ['toplumsal rol', 'Toplumun bir kişiden beklediği davranışlar.']]),
      C('antonym_selection', 'Opposite of "eşitlik"? // Gegenteil? // Suprotno?', ['eşitsizlik', 'ebeveyn', 'gelenek'], 0),
      C('vocabulary_in_context', '"Erkekler ağlamaz" sözü, yaygın bir ___ örneğidir.', ['kalıp yargı', 'çekirdek aile', 'ebeveyn'], 0),
      I('vocabulary_recall', 'Turkish for "nuclear family"? // Türkisch für „Kernfamilie“? // Turski za „nuklearna porodica“?', 'çekirdek aile'),
    ],
  },
  2: {
    i: 'Reading: working mothers – three (fictional) voices. No statistics, just perspectives. // Lesen: drei (fiktive) berufstätige Mütter. // Čitanje: tri (izmišljene) zaposlene majke.',
    r: 'kres kariyer terfi is-yuku ebeveyn',
    v: [
      ph('çalışan anne', 'working mother // die berufstätige Mutter // zaposlena majka'),
      ph('doğum izni', 'maternity leave // der Mutterschaftsurlaub // porodiljsko odsustvo'),
      ph('babalık izni', 'paternity leave // der Vaterschaftsurlaub // očinsko odsustvo'),
      ph('çocuk bakımı', 'childcare // die Kinderbetreuung // briga o djeci'),
      n('bakıcı', 'babysitter|carer // die Babysitterin|Betreuerin // dadilja|njegovateljica'),
      ph('çifte yük', 'double burden // die Doppelbelastung // dvostruko opterećenje'),
      ph('cam tavan', 'glass ceiling // die gläserne Decke // stakleni plafon'),
    ],
    s: [
      s('Çalışan anneler sabah çok erken kalkmak zorunda.', 'Working mothers have to get up very early in the morning. // Berufstätige Mütter müssen früh aufstehen. // Zaposlene majke moraju ustajati vrlo rano.', 'Çalışan anneler'),
      s('Doğum izninden sonra işe dönmek kolay olmadı.', 'Going back to work after maternity leave wasn\'t easy. // Nach dem Mutterschaftsurlaub war die Rückkehr schwer. // Povratak na posao nakon porodiljskog nije bio lak.', 'Doğum izninden'),
      s('Babalık izni bazı ülkelerde daha uzun.', 'Paternity leave is longer in some countries. // In manchen Ländern ist der Vaterschaftsurlaub länger. // U nekim zemljama očinsko odsustvo je duže.', 'Babalık izni'),
      s('Çocuk bakımı hâlâ çoğunlukla kadınların omuzlarında.', 'Childcare still rests mostly on women\'s shoulders. // Kinderbetreuung lastet meist auf Frauen. // Briga o djeci i dalje je uglavnom na ženskim leđima.', 'Çocuk bakımı'),
      s('Bakıcı hastalanınca annem yardıma geldi.', 'When the babysitter fell ill, my mother came to help. // Als die Babysitterin krank wurde, half meine Mutter. // Kad se dadilja razboljela, majka mi je došla pomoći.', 'Bakıcı'),
      s('İş ve ev arasında çifte yük taşıyorlar.', 'They carry a double burden between work and home. // Sie tragen eine Doppelbelastung. // Nose dvostruko opterećenje između posla i kuće.', 'çifte yük'),
      s('Cam tavanı kırmak için kadınların birbirini desteklemesi gerekiyor.', 'To break the glass ceiling, women need to support each other. // Um die gläserne Decke zu durchbrechen … // Da bi razbile stakleni plafon, žene trebaju podržavati jedna drugu.', 'Cam tavanı'),
    ],
    rd: rd('Çalışan anneler: Üç ses', 'article',
      'ÇALIŞAN ANNELER: ÜÇ SES\n(Bu röportajdaki kişiler kurgusaldır; görüşler farklı deneyimleri yansıtmak için yazılmıştır.)\n\nİş ve aile hayatını dengelemek, birçok ebeveyn için her gün yeniden çözülmesi gereken bir bulmaca. Bu yazıda farklı şehirlerde yaşayan üç çalışan anneyle konuştuk.\n\nZEYNEP (34, mühendis, İstanbul): "Doğum iznim bittiğinde oğlum altı aylıktı. İşe döndüğüm ilk gün tuvalete gidip ağladım, itiraf edeyim. Şirketimin bir kreşi yok, bakıcı da çok pahalı. Neyse ki annem yakında oturuyor. Biliyorum ki pek çok kadının böyle bir şansı yok. Eşim de elinden geleni yapıyor; o yemek yapıyor, ben bulaşık. Ama dürüst olmak gerekirse, çocuk hasta olduğunda izni hâlâ genellikle ben alıyorum."\n\nAYŞE (41, öğretmen, Kayseri): "Biz geniş bir aileyiz. Kayınvalidem çocuklara bakıyor, ben de rahat çalışabiliyorum. Bazıları bunu eski moda bulabilir ama bence büyükanne ile büyüyen çocuklar çok şey öğreniyor. Tabii bunun bir bedeli de var: Evde kararlar konusunda herkesin bir söz hakkı var ve bazen ben kendi evimde misafir gibi hissediyorum."\n\nMELİS (29, yazılımcı, İzmir): "Ben uzaktan çalışıyorum. İlk başta bunun bir çözüm olduğunu düşündüm, ama görüyorum ki ev ile iş arasındaki sınır tamamen kayboldu. Kızım bilgisayarın başında oturduğumu görünce ‘Anne yine çalışıyor\' diyor. Eşim babalık izni aldığında ise çevremizdekilerin tepkisi ilginçti: Herkes onu ‘kahraman\' ilan etti! Oysaki ben aynı şeyi yaptığımda kimse bir şey söylememişti."\n\nÜç kadının hikâyesi birbirinden farklı. Ortak noktaları ise şu: Hepsi, çocuk bakımının sadece annelerin değil, bütün toplumun sorumluluğu olması gerektiğini düşünüyor. Zeynep\'in dediği gibi: "Mesele sadece kreş ya da izin değil; zihniyet değişmeli ki gerçek bir eşitlik olsun."',
      null,
      [
        q('main_idea', 'Metnin ana fikri nedir?', ['Çalışan annelerin farklı deneyimleri olsa da çocuk bakımının toplumsal bir sorumluluk olduğu', 'Annelerin çalışmaması gerektiği', 'Uzaktan çalışmanın her sorunu çözdüğü'], 0),
        q('specific_information', 'Ayşe\'nin çocuklarına kim bakıyor?', ['Kayınvalidesi', 'Bir bakıcı', 'Şirket kreşi'], 0),
        q('mc_comprehension', 'Melis neden çevresinin tepkisini "ilginç" buluyor?', ['Eşi izin alınca övüldü, kendisi alınca kimse bir şey demedi.', 'Kimse eşine inanmadı.', 'Herkes ona kızdı.'], 0),
        q('true_false', 'Zeynep\'e göre çocuk hasta olduğunda izni genellikle eşi alıyor.', ['Doğru', 'Yanlış'], 1, 'She usually takes it herself. // Meistens nimmt sie frei. // Obično ga ona uzima.'),
        q('contextual_vocabulary', '"Zihniyet" kelimesi metinde ne anlama geliyor?', ['düşünme biçimi, bakış açısı', 'yasa', 'maaş'], 0),
      ],
      [['dengelemek', 'to balance // ausgleichen // uravnotežiti'], ['bulmaca', 'puzzle // Rätsel // zagonetka'], ['kayınvalide', 'mother-in-law // Schwiegermutter // svekrva/punica'], ['bedel', 'price, cost // Preis // cijena'], ['ilan etmek', 'to declare // erklären // proglasiti'], ['zihniyet', 'mentality // Mentalität // mentalitet']]),
    x: [
      M('word_matching', [['Zeynep', 'help from her own mother // Hilfe der eigenen Mutter // pomoć vlastite majke'], ['Ayşe', 'extended family, mother-in-law // Großfamilie, Schwiegermutter // proširena porodica, svekrva'], ['Melis', 'remote work, no boundary // Homeoffice, keine Grenze // rad od kuće, nema granice']]),
      C('long_reading', 'Ayşe geniş ailede yaşamanın "bedeli" olarak neyi görüyor?', ['Kendi evinde bazen misafir gibi hissetmeyi', 'Çok para harcamayı', 'İşini kaybetmeyi'], 0),
      K('word_categorization', [['advantages // Vorteile // prednosti', ['annesinin yakında oturması', 'büyükanne ile büyüyen çocuklar', 'evden çalışabilmek']], ['difficulties // Schwierigkeiten // teškoće', ['pahalı bakıcı', 'kreş olmaması', 'ev ile iş arasında sınır kalmaması']]]),
      W('summarization', 'Summarise the three women\'s situations and their common view in 60–80 Turkish words. // Fasse zusammen. // Sažmi.', 60, 80, 'Metinde kurgusal üç çalışan anne konuşuyor. Zeynep, kreş ve bakıcı olmadığı için annesinden yardım alıyor. Ayşe geniş bir ailede yaşıyor; kayınvalidesi çocuklara bakıyor ama evde herkesin söz hakkı var. Melis evden çalışıyor ama iş ile ev arasındaki sınır kaybolmuş. Üçü de çocuk bakımının bütün toplumun sorumluluğu olması gerektiğini düşünüyor.', ['three situations // drei Situationen // tri situacije', 'common view // gemeinsame Sicht // zajednički stav']),
    ],
  },
  3: {
    i: 'ki-clauses: Biliyorum ki…, Görüyorum ki…, Umarım ki…, Öyle görünüyor ki… // ki-Sätze. // Rečenice s ki.',
    r: 'anlasilan meger',
    v: [
      ph('umarım ki', 'I hope that // ich hoffe, dass // nadam se da'),
      ph('görünen o ki', 'it seems that|apparently // offenbar|es scheint, dass // izgleda da'),
    ],
    s: [
      s('Umarım ki bu karar herkes için hayırlı olur.', 'I hope this decision will be good for everyone. // Ich hoffe, diese Entscheidung ist für alle gut. // Nadam se da će ova odluka biti dobra za sve.', 'Umarım ki'),
      s('Görünen o ki toplantı bugün de yapılmayacak.', 'It seems the meeting won\'t take place today either. // Offenbar findet das Meeting auch heute nicht statt. // Izgleda da ni danas neće biti sastanka.', 'Görünen o ki'),
    ],
    g: gn('tr-g-ki-clauses', 'ki (from Persian) links a main clause to a following full clause, like "that" in English – the opposite of the usual Turkish order (-DIğI clause first). Main verb + ki + finite clause: Biliyorum ki haklısın (= Haklı olduğunu biliyorum). Görüyorum ki çok yorgunsun. Umarım ki gelirsin. Anlaşılan o ki / Görünen o ki … (it seems that). Duydum ki taşınıyormuşsun. Use: it puts emphasis on the main statement and sounds a bit more emotional or rhetorical; it is common in speech and in persuasive writing. Pronunciation: ki is never stressed and is written separately (but: hâlbuki, oysaki, mademki, sanki are written together). // ki (aus dem Persischen) verbindet einen Hauptsatz mit einem folgenden vollständigen Satz, wie „dass“ – gegen die übliche Wortfolge. Biliyorum ki haklısın (= Haklı olduğunu biliyorum). Görüyorum ki …, Umarım ki …, Anlaşılan o ki …, Duydum ki … Betont die Hauptaussage, klingt emotionaler/rhetorischer. ki wird getrennt geschrieben (aber: hâlbuki, oysaki, mademki, sanki). // ki (iz perzijskog) povezuje glavnu rečenicu s potpunom rečenicom koja slijedi, kao „da“ – suprotno uobičajenom redu. Biliyorum ki haklısın (= Haklı olduğunu biliyorum). Görüyorum ki …, Umarım ki …, Anlaşılan o ki …, Duydum ki … Naglašava glavnu tvrdnju, zvuči emotivnije/retorički. ki se piše odvojeno (ali: hâlbuki, oysaki, mademki, sanki).', [
      ['Biliyorum ki bu iş kolay olmayacak.', 'I know this won\'t be easy. // Ich weiß, dass das nicht leicht wird. // Znam da ovo neće biti lako.'],
      ['Duydum ki yeni bir işe başlamışsın.', 'I heard that you\'ve started a new job. // Ich habe gehört, du hast einen neuen Job. // Čuo sam da si počeo novi posao.'],
    ]),
    x: [
      I('sentence_transformation', 'Rewrite with ki: Haklı olduğunu biliyorum. → Biliyorum ki … // Mit ki umformen. // Preoblikuj s ki.', 'Biliyorum ki haklısın.'),
      I('sentence_transformation', 'Rewrite without ki: Görüyorum ki çok yorgunsun. → … // Ohne ki. // Bez ki.', 'Çok yorgun olduğunu görüyorum.'),
      C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Umarım ki yarın gelirsin.', 'Umarım ki yarın geldiğini.', 'Umarım yarın gelmeni ki.'], 0),
      Z('fill_blank', 'Duydum ___ İzmir\'e taşınıyormuşsun. · Görünen o ___ herkes bu karardan memnun değil.', ['ki :: ki,de,mi', 'ki :: ki,da,mı']),
      C('mc_comprehension', 'What effect does "Biliyorum ki…" have compared to "…olduğunu biliyorum"? // Welche Wirkung hat „Biliyorum ki“? // Kakav efekat ima „Biliyorum ki“?', ['It emphasises the main statement and sounds more rhetorical. // Es betont und klingt rhetorischer. // Naglašava tvrdnju i zvuči retoričnije.', 'It is more formal and neutral. // Es ist neutraler. // Neutralnije je.', 'It changes the meaning to a question. // Es wird zur Frage. // Postaje pitanje.'], 0),
    ],
  },
  4: {
    i: 'Listening: a TV talk show debate on equal pay and household work (fictional guests). // Hören: Talkshow-Debatte. // Slušanje: TV debata.',
    r: 'esitlik esitsizlik toplumsal-rol cifte-yuk',
    v: [
      ph('ücret eşitliği', 'equal pay // die Lohngleichheit // jednakost plata'),
      ph('söz hakkı', 'the floor|right to speak // das Rederecht // pravo na riječ'),
      ph('toplumsal baskı', 'social pressure // der gesellschaftliche Druck // društveni pritisak'),
    ],
    s: [
      s('Ücret eşitliği yasada var ama uygulamada sorunlar var.', 'Equal pay exists in law, but there are problems in practice. // Lohngleichheit steht im Gesetz, die Praxis hinkt. // Jednakost plata postoji u zakonu, ali u praksi ima problema.', 'Ücret eşitliği'),
      s('Lütfen bekleyin, söz hakkı şimdi Ayşe Hanım\'da.', 'Please wait, Ms Ayşe has the floor now. // Bitte warten Sie, Frau Ayşe hat jetzt das Wort. // Molim pričekajte, sada riječ ima gospođa Ayşe.', 'söz hakkı'),
      s('Gençler evlenmek için toplumsal baskı hissediyor.', 'Young people feel social pressure to get married. // Junge Leute spüren Druck zu heiraten. // Mladi osjećaju društveni pritisak da se vjenčaju.', 'toplumsal baskı'),
    ],
    x: [
      C('extended_listening', 'What do the two guests agree on? // Worin sind sich die Gäste einig? // U čemu se gosti slažu?', ['housework should be shared // Hausarbeit sollte geteilt werden // kućni poslovi trebaju biti podijeljeni', 'women shouldn\'t work // Frauen sollten nicht arbeiten // žene ne trebaju raditi', 'laws are perfect // Gesetze sind perfekt // zakoni su savršeni'], 0, { a: '(Kurgusal bir tartışma programı.) Sunucu: Bu akşam konumuz iş hayatında eşitlik. Söz hakkı önce sosyolog Dr. Elif Kaya\'da. Elif Kaya: Teşekkürler. Biliyorum ki yasalar ücret eşitliğini güvence altına alıyor. Ama kadınlar hâlâ evde çifte yük taşıyor; bu da kariyerlerini etkiliyor. Sunucu: Murat Bey, siz katılıyor musunuz? Murat Demir: Kısmen katılıyorum. Ev işlerinin paylaşılması gerektiği konusunda hemfikiriz. Ama her ailenin kendi tercihlerine de saygı duymak lazım. Toplumsal baskıyla değil, konuşarak değişim olur. Elif Kaya: Haklısınız, ama tercih dediğimiz şey de çoğu zaman toplumsal beklentilerle şekilleniyor.' }),
      C('listen_select', 'What is the debate\'s topic? // Was ist das Thema? // Koja je tema?', ['equality in working life // Gleichberechtigung im Beruf // ravnopravnost na poslu', 'education // Bildung // obrazovanje', 'housing // Wohnen // stanovanje'], 0, { a: 'Bu akşam konumuz iş hayatında eşitlik.' }),
      C('speaker_intention', 'Murat Demir: "Kısmen katılıyorum." – what does he signal? // Was signalisiert er? // Šta signalizira?', ['partial agreement with a reservation // teilweise Zustimmung mit Vorbehalt // djelimično slaganje uz ogradu', 'complete agreement // volle Zustimmung // potpuno slaganje', 'refusal to talk // Gesprächsverweigerung // odbijanje razgovora'], 0, { a: 'Kısmen katılıyorum. Ev işlerinin paylaşılması gerektiği konusunda hemfikiriz.' }),
      Z('listen_complete', 'Toplumsal ___ değil, konuşarak değişim olur.', ['baskıyla :: baskıyla,eşitlikle,yasayla'], null, { a: 'Toplumsal baskıyla değil, konuşarak değişim olur.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Biliyorum ki yasalar ücret eşitliğini güvence altına alıyor.', { a: 'Biliyorum ki yasalar ücret eşitliğini güvence altına alıyor.' }),
    ],
  },
  5: {
    i: 'Writing: a formal opinion essay – thesis, arguments, counter-argument, conclusion; formal connectors. // Schreiben: ein formeller Meinungsaufsatz. // Pisanje: formalni esej s mišljenjem.',
    r: 'umarim-ki gorunen-o-ki ucret-esitligi',
    v: [
      v('oysaki', 'conjunction', 'whereas|however (in fact) // wohingegen|dabei // a ustvari|međutim'),
      v('nitekim', 'conjunction', 'indeed|as a matter of fact (confirming) // tatsächlich|wie sich zeigt // i zaista|što potvrđuje'),
      v('mademki', 'conjunction', 'since|given that // da ja|wenn schon // kad već'),
    ],
    s: [
      s('Herkes onun tembel olduğunu sanıyordu, oysaki iki işte çalışıyordu.', 'Everyone thought he was lazy, whereas in fact he worked two jobs. // Alle hielten ihn für faul, dabei hatte er zwei Jobs. // Svi su mislili da je lijen, a ustvari je radio dva posla.', 'oysaki'),
      s('Esnek çalışma verimliliği artırabilir; nitekim birçok şirket bunu deniyor.', 'Flexible working can increase productivity; indeed, many companies are trying it. // Flexible Arbeit kann die Produktivität steigern; tatsächlich probieren es viele Firmen. // Fleksibilan rad može povećati produktivnost; i zaista, mnoge firme to isprobavaju.', 'nitekim'),
      s('Mademki ikimiz de çalışıyoruz, ev işlerini de paylaşmalıyız.', 'Since we both work, we should share the housework too. // Da wir beide arbeiten, sollten wir auch die Hausarbeit teilen. // Kad već oboje radimo, trebamo dijeliti i kućne poslove.', 'Mademki'),
    ],
    x: [
      K('word_categorization', [['introduce thesis // These einführen // uvod u tezu', ['Bu yazıda … savunacağım.', 'Kanımca …']], ['add / confirm // ergänzen / bestätigen // dodati / potvrditi', ['Ayrıca …', 'Nitekim …', 'Üstelik …']], ['contrast // Gegensatz // kontrast', ['Oysaki …', 'Öte yandan …', 'Buna karşın …']], ['conclude // schließen // zaključiti', ['Sonuç olarak …', 'Özetle …']]]),
      Z('fill_blank', 'Birçok kişi ev işlerinin kolay olduğunu düşünür; ___ günde saatler sürer. · ___ ikimiz de çalışıyoruz, sorumlulukları paylaşmalıyız.', ['oysaki :: oysaki,nitekim,mademki', 'Mademki :: Mademki,Oysaki,Nitekim']),
      W('essay', 'Formal opinion essay (200–250 words): "Babalık izni annelik izni kadar uzun olmalı mı?" Thesis, two arguments, one counter-argument with rebuttal, conclusion. Use at least one ki-clause and two of: oysaki, nitekim, mademki, üstelik. Don\'t invent statistics. // Formeller Meinungsaufsatz (200–250 Wörter). // Formalni esej (200–250 riječi).', 200, 250, 'Son yıllarda pek çok ülkede babalık izninin süresi tartışılıyor. Bu yazıda babalık izninin annelik izni kadar uzun olması gerektiğini savunacağım.\n\nBirincisi, çocuk bakımı iki ebeveynin ortak sorumluluğudur. Mademki çocuk ikisinindir, ilk aylarda bebekle bağ kurma hakkı da ikisine eşit verilmelidir. Uzun bir babalık izni, babaların ev işlerinde ve bakımda daha aktif rol almasını sağlayabilir.\n\nİkincisi, eşit izin iş hayatında eşitliğe katkıda bulunur. Şu anda işverenler bazen genç kadınları "nasılsa uzun izne çıkar" düşüncesiyle işe almaktan kaçınıyor. Oysaki iki ebeveynin de aynı süre izin alabildiği bir sistemde bu ön yargının bir anlamı kalmaz.\n\nElbette karşı görüşler de var. Bazıları, doğum yapan annenin fiziksel olarak iyileşmeye ihtiyacı olduğunu, bu yüzden annelik izninin daha uzun olması gerektiğini söylüyor. Bu görüş haklı bir noktaya dikkat çekiyor. Ancak bu sorun, annelere ek bir sağlık izni verilerek çözülebilir; ortak bakım izni yine eşit olabilir.\n\nSonuç olarak, kanımca eşit izin hem çocuklar hem de toplum için yararlıdır. Umarım ki yakın gelecekte bu konu sadece bir tartışma olmaktan çıkar ve somut adımlar atılır.', ['thesis // These // teza', '2 arguments // 2 Argumente // 2 argumenta', 'counter-argument + rebuttal // Gegenargument + Widerlegung // protuargument + pobijanje', 'ki-clause + 2 connectors // ki-Satz + 2 Konnektoren // ki-rečenica + 2 veznika', 'no invented numbers // keine erfundenen Zahlen // bez izmišljenih brojeva'], { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: generational conflict at the dinner table – marriage, dating, independence. // Dialog: Generationenkonflikt beim Essen. // Dijalog: sukob generacija za stolom.',
    r: 'geleneksel genis-aile ebeveyn toplumsal-baski',
    v: [
      ph('kuşak çatışması', 'generational conflict|generation gap // der Generationenkonflikt // sukob generacija'),
      ph('görücü usulü', 'arranged introduction (for marriage) // die arrangierte Ehe-Anbahnung // ugovoreno upoznavanje (za brak)'),
      n('flört', 'dating|boyfriend/girlfriend // der Flirt|die Beziehung // flert|veza'),
      n('boşanma', 'divorce // die Scheidung // razvod'),
    ],
    s: [
      s('Bayram sofralarında kuşak çatışması kaçınılmaz.', 'At holiday dinners a generational clash is inevitable. // Beim Festessen ist der Generationenkonflikt unvermeidlich. // Za prazničnim stolom sukob generacija je neizbježan.', 'kuşak çatışması'),
      s('Anneannemle dedem görücü usulüyle evlenmiş.', 'My grandparents married through an arranged introduction. // Meine Großeltern heirateten nach traditioneller Vermittlung. // Moji djed i nana vjenčali su se ugovorenim upoznavanjem.', 'görücü usulüyle'),
      s('Babam benim flörtüm olduğunu hâlâ bilmiyor.', 'My father still doesn\'t know I have a boyfriend. // Mein Vater weiß noch nicht, dass ich einen Freund habe. // Otac još ne zna da imam momka.', 'flörtüm'),
      s('Boşanma artık eskisi kadar büyük bir tabu değil.', 'Divorce is no longer as big a taboo as it used to be. // Scheidung ist kein so großes Tabu mehr. // Razvod više nije toliki tabu kao nekad.', 'Boşanma'),
    ],
    d: dl('Sofrada kuşak çatışması // Generationenkonflikt am Tisch // Sukob generacija za stolom', 'Sunday dinner at the Aksoy family: grandmother Nuriye, mother Gül, daughter Deniz (26). // Sonntagsessen bei Familie Aksoy. // Nedjeljni ručak kod porodice Aksoy.', [
      ['Nuriye Nine', 'Deniz, kızım, yirmi altı yaşına geldin. Daha ne bekliyorsun? Komşunun oğlu mühendis, çok terbiyeli bir çocuk…', 'Deniz, dear, you\'re twenty-six. What are you waiting for? The neighbour\'s son is an engineer, a very well-mannered boy… // Deniz, du bist 26. Worauf wartest du? Der Sohn der Nachbarin ist Ingenieur, sehr wohlerzogen … // Deniz, kćeri, imaš dvadeset šest godina. Šta još čekaš? Komšijin sin je inženjer, jako pristojan momak…'],
      ['Deniz', 'Nine, lütfen! Görücü usulü devri geçti. Hem ben önce kariyerime odaklanmak istiyorum.', 'Grandma, please! The days of arranged introductions are over. And I want to focus on my career first. // Oma, bitte! Die Zeit der arrangierten Ehen ist vorbei. Ich will mich erst auf die Karriere konzentrieren. // Nano, molim te! Prošlo je vrijeme ugovorenog upoznavanja. A ja se prvo želim posvetiti karijeri.'],
      ['Nuriye Nine', 'Biz de görücü usulüyle evlendik, elli yıl mutlu yaşadık. Sizin zamanınızda herkes flört ediyor, sonra da boşanma!', 'We married that way too and lived happily for fifty years. In your day everyone dates, and then – divorce! // Wir heirateten auch so und waren fünfzig Jahre glücklich. Heute flirten alle, und dann Scheidung! // I mi smo se tako vjenčali i pedeset godina sretno živjeli. U vaše vrijeme svi se zabavljaju, a onda razvod!'],
      ['Gül', 'Anne, zamanlar değişti. Ben de Deniz\'in babasıyla nişanlanmadan önce onu sadece iki kez görmüştüm, hatırlıyor musun? Deniz\'in seçme hakkı olmalı.', 'Mum, times have changed. I\'d only seen her father twice before we got engaged, remember? Deniz should have the right to choose. // Mama, die Zeiten haben sich geändert. Deniz sollte selbst wählen dürfen. // Mama, vremena su se promijenila. Deniz treba imati pravo izbora.'],
      ['Nuriye Nine', 'Ben de zorla bir şey söylemiyorum ki! Sadece istiyorum ki mutlu olsun, yalnız kalmasın.', 'I\'m not forcing anything! I just want her to be happy and not alone. // Ich zwinge doch niemanden! Ich will nur, dass sie glücklich ist. // Pa ne tjeram ja nikoga! Samo želim da bude sretna i da ne ostane sama.'],
      ['Deniz', 'Biliyorum nine, ve bunun için sana teşekkür ederim. Ama mutluluk sadece evlilikle gelmiyor. Öyle mutluyum ki şu an, inan bana.', 'I know, Grandma, and thank you for that. But happiness doesn\'t only come with marriage. I\'m so happy right now, believe me. // Ich weiß, Oma, danke. Aber Glück kommt nicht nur durch Heirat. Ich bin gerade so glücklich, glaub mir. // Znam, nano, i hvala ti na tome. Ali sreća ne dolazi samo s brakom. Tako sam sretna sad, vjeruj mi.'],
      ['Nuriye Nine', 'Peki peki… Ama o mühendisin numarasını yine de annene veriyorum, haberin olsun!', 'All right, all right… But I\'m still giving that engineer\'s number to your mother, just so you know! // Schon gut … Aber die Nummer des Ingenieurs gebe ich trotzdem deiner Mutter! // Dobro, dobro… Ali broj tog inženjera ipak dajem tvojoj majci, da znaš!'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does the grandmother want? // Was will die Großmutter? // Šta nana želi?', ['for Deniz to marry and not be alone // dass Deniz heiratet // da se Deniz uda i ne bude sama', 'for Deniz to move abroad // dass Deniz auswandert // da Deniz ode u inostranstvo', 'for Deniz to become an engineer // dass Deniz Ingenieurin wird // da Deniz postane inženjerka'], 0),
      C('dialogue_comprehension', 'Whose side is Gül on? // Auf wessen Seite ist Gül? // Na čijoj je strani Gül?', ['Deniz\'s, gently // Deniz\', sanft // Denizinoj, blago', 'her mother\'s // ihrer Mutter // majčinoj', 'nobody\'s // niemandes // ničijoj'], 0),
      C('speaker_intention', 'Nuriye: "Ben de zorla bir şey söylemiyorum ki!" – what does final "ki" add? // Was fügt „ki“ hinzu? // Šta dodaje „ki“?', ['defensive emphasis ("but I\'m not…!") // verteidigende Betonung // odbrambeni naglasak', 'a question // eine Frage // pitanje', 'politeness // Höflichkeit // pristojnost'], 0),
      C('dialogue_completion', 'Grandmother: "Ne zaman evleneceksin?" – Polite but firm answer: "___"', ['Zamanı gelince nine; şimdilik işime odaklanmak istiyorum.', 'Sana ne!', 'Asla evlenmeyeceğim, konuşmayalım.'], 0),
      R('roleplay', 'An older relative questions your life choices (job, marriage, where you live). Respond respectfully but stand your ground. // Ein älterer Verwandter hinterfragt deine Entscheidungen. // Stariji rođak preispituje tvoje izbore.', [
        ['Teyze', 'Hâlâ o küçük şirkette mi çalışıyorsun? Devlet memuru olsaydın, garantili bir işin olurdu!', 'Are you still at that little company? If you were a civil servant you\'d have a secure job! // Arbeitest du noch in der kleinen Firma? Als Beamter wärst du sicher! // Još radiš u onoj maloj firmi? Da si državni službenik, imao bi siguran posao!'],
        ['Sen', 'Haklısın teyze, garantili olurdu. Ama biliyorum ki bu işte çok şey öğreniyorum.', { o: ['Haklısın teyze, garantili olurdu. Ama biliyorum ki bu işte çok şey öğreniyorum.', 'Bu seni ilgilendirmez.', 'Devlet memuru ne demek?'], c: 0 }],
        ['Teyze', 'Peki ya evlilik? Annen çok merak ediyor.', 'And what about marriage? Your mother is very curious. // Und die Ehe? Deine Mutter ist neugierig. // A brak? Majka ti je jako znatiželjna.'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Result and emphasis: öyle / o kadar / öylesine … ki; purpose ki + optative; yeter ki. // Folge und Betonung: öyle … ki. // Posljedica i naglasak: öyle … ki.',
    r: 'oysaki nitekim mademki',
    v: [
      ph('öyle ki', 'so much so that|in such a way that // so sehr, dass // toliko da|tako da'),
      ph('yeter ki', 'as long as|provided that // Hauptsache|solange // samo neka|samo da'),
    ],
    s: [
      s('Salon doluydu, öyle ki ayakta duranlar bile vardı.', 'The hall was full, so much so that some people were standing. // Der Saal war voll, so sehr, dass manche standen. // Sala je bila puna, toliko da su neki stajali.', 'öyle ki'),
      s('Ne istersen yaparım, yeter ki üzülme.', 'I\'ll do whatever you want, as long as you don\'t get upset. // Ich mache alles, Hauptsache, du bist nicht traurig. // Uradit ću šta god hoćeš, samo nemoj biti tužna.', 'yeter ki'),
    ],
    g: gn('tr-g-ki-clauses', '1) Result: öyle / o kadar / öylesine + adjective/verb + ki + result: O kadar yorgundum ki hemen uyudum (I was so tired that I fell asleep at once). Öyle güzel konuştu ki herkes ağladı. Also: … öyle ki … (so much so that). 2) Purpose with imperative/request + ki + optative or -sIn: Kapıyı kapat ki soğuk girmesin (Close the door so the cold doesn\'t come in). Erken çıkalım ki trafiğe kalmayalım. 3) Condition: yeter ki + optative/-sIn (as long as): Gel, yeter ki geç kalma. 4) Final ki for emphasis or surprise in speech: Bilmiyorum ki! (But I don\'t know!) Ne diyeyim ki? 5) Written together: hâlbuki, oysaki (whereas), mademki (since), sanki (as if) – these contain ki. // 1) Folge: öyle / o kadar + Adj./Verb + ki: O kadar yorgundum ki hemen uyudum. 2) Zweck: Imperativ + ki + Optativ: Kapıyı kapat ki soğuk girmesin. 3) Bedingung: yeter ki (Hauptsache): Gel, yeter ki geç kalma. 4) ki am Satzende zur Betonung: Bilmiyorum ki! 5) Zusammengeschrieben: hâlbuki, oysaki, mademki, sanki. // 1) Posljedica: öyle / o kadar + prid./glagol + ki: O kadar yorgundum ki hemen uyudum (Bio sam toliko umoran da sam odmah zaspao). 2) Svrha: imperativ + ki + optativ: Kapıyı kapat ki soğuk girmesin. 3) Uslov: yeter ki (samo da): Gel, yeter ki geç kalma. 4) ki na kraju za naglasak: Bilmiyorum ki! 5) Spojeno: hâlbuki, oysaki, mademki, sanki.', [
      ['Film o kadar uzundu ki yarısında uyuyakaldım.', 'The film was so long that I fell asleep halfway through. // Der Film war so lang, dass ich einschlief. // Film je bio toliko dug da sam zaspao na pola.'],
      ['Yüksek sesle konuş ki arkadakiler de duysun.', 'Speak loudly so the people at the back can hear too. // Sprich laut, damit auch die hinten es hören. // Govori glasno da i oni pozadi čuju.'],
    ]),
    x: [
      I('sentence_transformation', 'Join with o kadar … ki: Çok heyecanlıydım. Uyuyamadım. → … // Verbinde. // Spoji.', 'O kadar heyecanlıydım ki uyuyamadım.|Öyle heyecanlıydım ki uyuyamadım.'),
      Z('fill_blank', 'Pencereyi aç ___ oda havalansın. · Gel, ___ ki geç kalma. · Öyle güldük ___ karnımız ağrıdı.', ['ki :: ki,de,mi', 'yeter :: yeter,öyle,oysa', 'ki :: ki,da,mı']),
      C('correct_sentence_selection', '"Leave early so you don\'t miss the bus." // „Geh früh, damit du den Bus nicht verpasst.“ // „Izađi rano da ne propustiš autobus.“', ['Erken çık ki otobüsü kaçırmayasın.', 'Erken çık ki otobüsü kaçırdın.', 'Erken çıktın ki otobüs.'], 0),
      M('word_matching', [['o kadar … ki', 'so … that // so …, dass // toliko … da'], ['… ki + optative', 'so that // damit // da (svrha)'], ['yeter ki', 'as long as // Hauptsache // samo da'], ['mademki', 'since // da ja // kad već']]),
      I('translate_sentence', 'Translate: The room was so cold that we wore our coats. // Übersetze. // Prevedi.', 'Oda o kadar soğuktu ki montlarımızı giydik.|Oda öyle soğuktu ki montlarımızı giydik.|Oda o kadar soğuktu ki paltolarımızı giydik.|Oda öyle soğuktu ki paltolarımızı giydik.'),
    ],
  },
  8: {
    i: 'Culture: women\'s suffrage in Türkiye (1930/1934) and a comparison with Germany and Yugoslavia/BiH. // Kultur: Frauenwahlrecht in der Türkei. // Kultura: pravo glasa žena u Turskoj.',
    r: 'esitlik esitsizlik',
    v: [
      ph('seçme hakkı', 'the right to vote // das aktive Wahlrecht // pravo glasa'),
      ph('seçilme hakkı', 'the right to stand for election // das passive Wahlrecht // pravo da bude biran'),
      n('milletvekili', 'member of parliament // der/die Abgeordnete // poslanik|zastupnik'),
      ph('oy kullanmak', 'to vote // wählen|abstimmen // glasati'),
      ph('kadın hakları', 'women\'s rights // die Frauenrechte // prava žena'),
    ],
    s: [
      s('Kadınlara seçme hakkı birçok ülkede 20. yüzyılda tanındı.', 'In many countries women were granted the right to vote in the 20th century. // In vielen Ländern bekamen Frauen das Wahlrecht im 20. Jahrhundert. // U mnogim zemljama žene su pravo glasa dobile u 20. stoljeću.', 'seçme hakkı'),
      s('Seçilme hakkı olmadan eşitlik tamamlanmış sayılmaz.', 'Without the right to stand for election, equality can\'t be considered complete. // Ohne passives Wahlrecht ist Gleichheit unvollständig. // Bez prava da bude biran, jednakost se ne može smatrati potpunom.', 'Seçilme hakkı'),
      s('Mecliste kadın milletvekillerinin sayısı tartışılıyor.', 'The number of women MPs in parliament is being debated. // Über die Zahl weiblicher Abgeordneter wird diskutiert. // Raspravlja se o broju žena poslanica u parlamentu.', 'milletvekillerinin'),
      s('Büyükannem ilk kez oy kullandığı günü hiç unutmadı.', 'My grandmother never forgot the day she voted for the first time. // Meine Großmutter vergaß nie ihre erste Wahl. // Nana nikad nije zaboravila dan kad je prvi put glasala.', 'oy kullandığı'),
      s('Kadın hakları için mücadele hâlâ sürüyor.', 'The struggle for women\'s rights still continues. // Der Kampf für Frauenrechte geht weiter. // Borba za prava žena još traje.', 'Kadın hakları'),
    ],
    c: 'In the Republic of Türkiye, women gained the right to vote and stand in municipal elections in 1930, and in national (parliamentary) elections in December 1934. In the 1935 elections, 18 women entered the Grand National Assembly (TBMM). This was earlier than in several Western European countries – for example France (1944) – though later than in Germany, where women first voted in January 1919 under the Weimar Republic. In Yugoslavia, including Bosnia and Herzegovina, women voted in general elections for the first time in 1945. The anniversary of 5 December 1934 is often mentioned in Turkey as "Kadın Hakları Günü". Today debates about equality focus less on the law and more on everyday practice: representation in politics and management, pay, care work and stereotypes. When you discuss these topics in Turkish, a calm, respectful tone and hedging (bence, kanımca, belki, bir ölçüde) are appreciated, as in any language. // In der Republik Türkei erhielten Frauen 1930 das Wahlrecht für Kommunalwahlen und im Dezember 1934 für Parlamentswahlen. Bei der Wahl 1935 zogen 18 Frauen in die Große Nationalversammlung (TBMM) ein. Das war früher als in manchen westeuropäischen Ländern – etwa Frankreich (1944) –, aber später als in Deutschland, wo Frauen im Januar 1919 in der Weimarer Republik erstmals wählten. In Jugoslawien, einschließlich Bosnien und Herzegowina, wählten Frauen 1945 erstmals allgemein. Der 5. Dezember 1934 wird in der Türkei oft als „Kadın Hakları Günü“ erwähnt. Heute geht es weniger um Gesetze als um die Praxis: Vertretung in Politik und Führung, Bezahlung, Sorgearbeit und Stereotype. In Diskussionen schätzt man einen ruhigen, respektvollen Ton und Abschwächungen (bence, kanımca, belki, bir ölçüde). // U Republici Turskoj žene su 1930. dobile pravo glasa i kandidovanja na lokalnim izborima, a u decembru 1934. i na parlamentarnim. Na izborima 1935. u Veliku narodnu skupštinu (TBMM) ušlo je 18 žena. To je bilo ranije nego u nekim zapadnoevropskim zemljama – npr. Francuskoj (1944) – ali kasnije nego u Njemačkoj, gdje su žene prvi put glasale u januaru 1919. u Vajmarskoj republici. U Jugoslaviji, uključujući Bosnu i Hercegovinu, žene su prvi put glasale na općim izborima 1945. Datum 5. decembar 1934. u Turskoj se često spominje kao „Kadın Hakları Günü“. Danas se rasprave manje tiču zakona, a više prakse: zastupljenosti u politici i upravi, plata, brige o drugima i stereotipa. U razgovoru o ovim temama cijeni se smiren, uvažavajući ton i ograđivanje (bence, kanımca, belki, bir ölçüde).',
    x: [
      M('word_matching', [['1930', 'Türkiye: municipal elections // Kommunalwahlen // lokalni izbori'], ['1934', 'Türkiye: national elections // Parlamentswahlen // parlamentarni izbori'], ['1919', 'Germany: first vote // Deutschland: erste Wahl // Njemačka: prvo glasanje'], ['1945', 'Yugoslavia / BiH // Jugoslawien / BiH // Jugoslavija / BiH']]),
      C('true_false', 'In the 1935 elections, 18 women entered the Turkish parliament. // 1935 zogen 18 Frauen ins Parlament ein. // Na izborima 1935. u parlament je ušlo 18 žena.', TF, 0),
      C('mc_comprehension', 'According to the text, what do today\'s debates focus on? // Worum geht es heute? // Na šta se danas fokusiraju rasprave?', ['everyday practice rather than law // Praxis statt Gesetz // praksu, a ne zakon', 'only the right to vote // nur das Wahlrecht // samo pravo glasa', 'nothing – the topic is closed // nichts mehr // ništa – tema je zatvorena'], 0),
      W('short_message', 'Write a short social-media post (60–90 words) for 5 December about a woman (real, from your family, or fictional – say which) who inspired you. Use one ki-clause. // Kurzer Post zum 5. Dezember. // Kratka objava za 5. decembar.', 60, 90, '5 Aralık Kadın Hakları Günü kutlu olsun! Bugün büyükannemi anmak istiyorum. Köyünden şehre okumak için gelen ilk kızlardan biriymiş. O kadar kararlıymış ki ailesi sonunda ikna olmuş. Öğretmen oldu ve kırk yıl boyunca yüzlerce çocuğa okuma yazma öğretti. Umarım ki ben de bir gün onun kadar cesur olurum. #KadınHaklarıGünü', ['person // Person // osoba', 'one ki-clause // ein ki-Satz // jedna ki-rečenica']),
    ],
  },
  9: {
    i: 'Speaking: discussing equality at work – presenting a view, hedging, reacting. // Sprechen: Gleichberechtigung im Beruf diskutieren. // Govor: rasprava o ravnopravnosti na poslu.',
    r: 'ucret-esitligi cam-tavan cifte-yuk babalik-izni',
    v: [
      ph('sorumluluk paylaşımı', 'sharing of responsibilities // die Aufgabenteilung // podjela odgovornosti'),
      n('ebeveynlik', 'parenthood|parenting // die Elternschaft // roditeljstvo'),
    ],
    s: [
      s('Evde adil bir sorumluluk paylaşımı olmalı.', 'There should be a fair sharing of responsibilities at home. // Zu Hause sollte es eine faire Aufgabenteilung geben. // Kod kuće treba postojati pravedna podjela odgovornosti.', 'sorumluluk paylaşımı'),
      s('Ebeveynlik, kimsenin okulda öğrenmediği bir meslek gibi.', 'Parenting is like a profession nobody learns at school. // Elternschaft ist wie ein Beruf, den niemand lernt. // Roditeljstvo je kao zanimanje koje niko ne uči u školi.', 'Ebeveynlik'),
    ],
    x: [
      P('presentation', { q: 'Give a 1–2 minute statement: "İş yerinde eşitlik için en önemli adım nedir?" Present one main idea, one example (no invented numbers), hedge, and end with a clear conclusion. Use one ki-clause. // Kurzes Statement. // Kratka izjava.', m: 'Bence iş yerinde eşitlik için en önemli adım, esnek çalışma ve eşit ebeveyn iznidir. Biliyorum ki bu tek başına her şeyi çözmez, ama önemli bir başlangıç olabilir. Mesela bir arkadaşımın şirketinde hem anneler hem babalar haftada iki gün evden çalışabiliyor. Arkadaşım, bunun sayesinde eşiyle sorumlulukları daha adil paylaştıklarını söylüyor. Elbette her iş evden yapılamaz. Ama kanımca, şirketler esnek olursa hem çalışanlar hem de aileler kazanır. Teşekkür ederim.', e: ['Biliyorum ki', 'mesela', 'kanımca', 'sorumluluk'] }),
      C('appropriate_response', 'In a discussion someone says something you partly disagree with. Best reaction? // Teilweise Widerspruch. // Djelimično neslaganje.', ['Anlıyorum, bir ölçüde haklısınız; ama şunu da düşünmek lazım ki…', 'Saçmalıyorsunuz.', 'Hiç fikrim yok.'], 0),
      R('free_conversation', 'Discuss with a colleague: should companies have a quota for women in management? Give your view and react. // Diskutiere: Frauenquote im Management? // Raspravi: kvote za žene u menadžmentu?', [
        ['Meslektaş', 'Sence şirketlerde yönetici kadrolarında kadın kotası olmalı mı?', 'Do you think companies should have a quota for women in management? // Sollte es eine Frauenquote geben? // Misliš li da firme trebaju imati kvotu za žene u menadžmentu?'],
        ['Sen', '…', true],
        ['Meslektaş', 'Ama bazıları, kotanın liyakati zedelediğini söylüyor. Ne dersin?', 'But some say quotas undermine merit. What do you think? // Manche sagen, Quoten schaden der Leistung. // Ali neki kažu da kvote narušavaju zasluge. Šta kažeš?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: family, gender roles and ki-clauses. // Kapitelwiederholung: Familie, Rollen, ki-Sätze. // Ponavljanje: porodica, uloge, ki-rečenice.',
    v: [],
    s: [
      s('O kadar çok şey değişti ki büyükannem bazen dünyayı tanıyamıyor.', 'So much has changed that my grandmother sometimes doesn\'t recognise the world. // So vieles hat sich verändert, dass Oma die Welt kaum erkennt. // Toliko se toga promijenilo da nana ponekad ne prepoznaje svijet.', 'O kadar'),
    ],
    x: [
      Z('multiple_blanks', 'Biliyorum ___ bu konu hassas. O kadar çok tartıştık ___ sesimiz kısıldı. Mademki ikimiz de çalışıyoruz, ev işlerini paylaşalım; ___ birimiz yorulmasın. Gel, ___ ki geç kalma.', ['ki :: ki,de,mi', 'ki :: ki,da,mı', 'ki :: ki,ama,yani', 'yeter :: yeter,öyle,oysa']),
      M('word_matching', [['çifte yük', 'double burden // Doppelbelastung // dvostruko opterećenje'], ['cam tavan', 'glass ceiling // gläserne Decke // stakleni plafon'], ['seçme hakkı', 'right to vote // Wahlrecht // pravo glasa'], ['kuşak çatışması', 'generational conflict // Generationenkonflikt // sukob generacija'], ['kalıp yargı', 'stereotype // Stereotyp // stereotip']]),
      C('synonym_selection', 'Closest to "oysaki"? // Am nächsten? // Najbliže?', ['hâlbuki', 'mademki', 'nitekim'], 0),
      C('antonym_selection', 'Opposite of "geleneksel"? // Gegenteil? // Suprotno?', ['modern', 'ataerkil', 'geniş'], 0),
      C('listen_select', 'What does the speaker hope? // Was hofft die Sprecherin? // Čemu se govornica nada?', ['that her daughter will have more choices // dass ihre Tochter mehr Wahl hat // da će kći imati više izbora', 'that nothing changes // dass sich nichts ändert // da se ništa ne mijenja', 'to stop working // aufzuhören zu arbeiten // da prestane raditi'], 0, { a: 'Annem hiç çalışmadı, ben hem çalışıyorum hem çocuk büyütüyorum. Umarım ki kızım benden de daha özgür seçimler yapabilir.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Mademki ikimiz de çalışıyoruz, ev işlerini de paylaşmalıyız.', { a: 'Mademki ikimiz de çalışıyoruz, ev işlerini de paylaşmalıyız.' }),
      I('translate_sentence', 'Translate with ki: I hope that you will come. // Übersetze mit ki. // Prevedi s ki.', 'Umarım ki gelirsin.|Umarım ki geleceksin.'),
      R('interactive_conversation', 'A friend asks how household tasks are shared in your home (or your parents\' home). Describe and evaluate. // Wie ist die Hausarbeit bei euch verteilt? // Kako su kod vas podijeljeni kućni poslovi?', [
        ['Arkadaş', 'Sizin evde ev işlerini kim yapıyor? Ya da senin ailende nasıldı?', 'Who does the housework in your home? Or how was it in your family? // Wer macht bei euch die Hausarbeit? // Ko kod vas radi kućne poslove? Ili kako je bilo u tvojoj porodici?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Peki sence bu adil mi? Neyi değiştirirdin?', 'Do you think it\'s fair? What would you change? // Ist das fair? Was würdest du ändern? // Je li to pravedno? Šta bi promijenio?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
ch[10].r = rev(ch);
module.exports = ch;
