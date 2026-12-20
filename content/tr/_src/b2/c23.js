const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { rev } = require('./_x');

// B2 c23 — Dil ve Kimlik (word-formation). Podcast expert, dialogue speakers and biographies are fictional.
const ch = {
  1: {
    i: 'Linguistic vocabulary: linguistics, root, word, derivational and inflectional suffixes, dialect, accent, mother tongue, synonym, vocabulary. // Linguistischer Wortschatz. // Lingvistički vokabular.',
    r: 'kelime alinti-kelime iki-dilli vurgu osmanlica',
    v: [
      ph('dil bilimi', 'linguistics // die Sprachwissenschaft // lingvistika'),
      n('kök', 'root (of a word; also plant) // die Wurzel // korijen'),
      n('sözcük', 'word (Öz Türkçe synonym of kelime) // das Wort // riječ'),
      ph('yapım eki', 'derivational suffix // das Ableitungssuffix // tvorbeni nastavak'),
      ph('çekim eki', 'inflectional suffix // das Flexionssuffix // gramatički (oblični) nastavak'),
      n('lehçe', 'dialect|Turkic language variety // der Dialekt|die Mundart // dijalekt|narječje'),
      n('aksan', 'accent // der Akzent // naglasak|akcenat'),
      ph('ana dili', 'mother tongue // die Muttersprache // maternji jezik'),
      ph('eş anlamlı', 'synonymous|synonym // gleichbedeutend|Synonym // sinonim'),
      ph('söz varlığı', 'vocabulary (of a language)|lexicon // der Wortschatz // leksika|vokabular'),
    ],
    s: [
      s('Dil bilimi, dillerin yapısını ve değişimini inceler.', 'Linguistics studies the structure and change of languages. // Sprachwissenschaft untersucht Struktur und Wandel von Sprachen. // Lingvistika proučava strukturu i promjene jezika.', 'Dil bilimi'),
      s('"Gözlük" kelimesinin kökü "göz"dür.', 'The root of the word "gözlük" is "göz". // Die Wurzel von „gözlük“ ist „göz“. // Korijen riječi „gözlük“ je „göz“.', 'kökü'),
      s('Bazı yazarlar "kelime" yerine "sözcük" demeyi tercih eder.', 'Some writers prefer to say "sözcük" instead of "kelime". // Manche Autoren sagen lieber „sözcük“. // Neki pisci radije kažu „sözcük“ umjesto „kelime“.', 'sözcük'),
      s('"-lık" bir yapım ekidir; kelimeden yeni bir kelime yapar.', '"-lık" is a derivational suffix; it makes a new word from a word. // „-lık“ ist ein Ableitungssuffix. // „-lık“ je tvorbeni nastavak; od riječi pravi novu riječ.', 'yapım ekidir'),
      s('Çoğul eki "-ler" bir çekim ekidir; kelimenin anlamını değiştirmez.', 'The plural suffix "-ler" is inflectional; it doesn\'t change the word\'s meaning. // Das Pluralsuffix ist ein Flexionssuffix. // Nastavak za množinu „-ler“ je oblični; ne mijenja značenje riječi.', 'çekim ekidir'),
      s('Azerbaycan Türkçesi, Türkiye Türkçesine en yakın lehçelerden biridir.', 'Azerbaijani is one of the Turkic varieties closest to Turkish. // Aserbaidschanisch ist dem Türkeitürkischen sehr nah. // Azerbejdžanski je jedan od tursko-jezičkih varijeteta najbližih turskom.', 'lehçelerden'),
      s('Türkçeyi çok iyi konuşuyor ama hafif bir aksanı var.', 'She speaks Turkish very well but has a slight accent. // Sie spricht sehr gut Türkisch, mit leichtem Akzent. // Odlično govori turski, ali ima blagi naglasak.', 'aksanı'),
      s('Çocuklarımın ana dili Boşnakça, ama okulda Almanca konuşuyorlar.', 'My children\'s mother tongue is Bosnian, but at school they speak German. // Die Muttersprache meiner Kinder ist Bosnisch. // Maternji jezik moje djece je bosanski, ali u školi govore njemački.', 'ana dili'),
      s('"Öğrenci" ile "talebe" eş anlamlı ama aynı tonda değil.', '"Öğrenci" and "talebe" are synonyms but don\'t have the same tone. // Synonym, aber andere Färbung. // „Öğrenci“ i „talebe“ su sinonimi, ali nisu istog tona.', 'eş anlamlı'),
      s('Türkçenin söz varlığında Arapça ve Farsça kökenli pek çok kelime var.', 'Turkish vocabulary contains many words of Arabic and Persian origin. // Der türkische Wortschatz enthält viele arabische und persische Wörter. // U leksici turskog jezika ima mnogo riječi arapskog i perzijskog porijekla.', 'söz varlığında'),
    ],
    x: [
      M('word_matching', [['kök', 'root // Wurzel // korijen'], ['yapım eki', 'derivational suffix // Ableitungssuffix // tvorbeni nastavak'], ['çekim eki', 'inflectional suffix // Flexionssuffix // oblični nastavak'], ['lehçe', 'dialect // Dialekt // dijalekt'], ['ana dili', 'mother tongue // Muttersprache // maternji jezik']]),
      K('word_categorization', [['derivational (new word) // Ableitung // tvorbeni', ['göz → gözlük', 'iş → işçi', 'tuz → tuzsuz']], ['inflectional (same word) // Flexion // oblični', ['göz → gözler', 'iş → işte', 'tuz → tuzu']]]),
      C('synonym_selection', 'Closest to "sözcük"? // Am nächsten? // Najbliže?', ['kelime', 'cümle', 'harf'], 0),
      M('definition_matching', [['aksan', 'Bir kişinin konuşmasındaki yöresel ya da yabancı söyleyiş özelliği.'], ['eş anlamlı', 'Anlamları aynı ya da çok yakın olan.'], ['söz varlığı', 'Bir dildeki kelimelerin tamamı.']]),
      C('vocabulary_in_context', '"Kitaplık" kelimesinin ___ "kitap"tır.', ['kökü', 'aksanı', 'lehçesi'], 0),
      I('vocabulary_recall', 'Turkish for "mother tongue"? // Türkisch für „Muttersprache“? // Turski za „maternji jezik“?', 'ana dili|anadili|ana dil'),
    ],
  },
  2: {
    i: 'Reading: the Turkish alphabet and language reforms of 1928 and after. // Lesen: Schrift- und Sprachreform. // Čitanje: reforma pisma i jezika.',
    r: 'alfabe osmanlica soz-varligi sozcuk',
    v: [
      ph('harf devrimi', 'alphabet reform (1928) // die Schriftreform // reforma pisma'),
      ph('dil devrimi', 'language reform // die Sprachreform // jezička reforma'),
      n('sadeleşme', 'simplification|purification (of language) // die Vereinfachung // pojednostavljenje'),
      ph('öz Türkçe', 'pure Turkish (native Turkish words) // das „reine“ Türkisch // „čisti“ turski'),
      n('karşılık', 'equivalent|counterpart // die Entsprechung // ekvivalent|odgovarajuća riječ'),
    ],
    s: [
      s('Harf devrimiyle Türkçe Latin alfabesiyle yazılmaya başlandı.', 'With the alphabet reform, Turkish began to be written in the Latin alphabet. // Mit der Schriftreform schrieb man Türkisch lateinisch. // Reformom pisma turski se počeo pisati latinicom.', 'Harf devrimiyle'),
      s('Dil devrimi bugün hâlâ tartışılan bir konu.', 'The language reform is still a debated topic today. // Die Sprachreform wird noch heute diskutiert. // Jezička reforma je i danas tema rasprava.', 'Dil devrimi'),
      s('Dilde sadeleşme, metinleri daha anlaşılır hâle getirdi.', 'Simplification of the language made texts more understandable. // Die Vereinfachung machte Texte verständlicher. // Pojednostavljenje jezika učinilo je tekstove razumljivijim.', 'sadeleşme'),
      s('Bazı öz Türkçe kelimeler halk arasında hiç tutmadı.', 'Some pure-Turkish coinages never caught on with the public. // Manche Neubildungen setzten sich nie durch. // Neke „čisto turske“ riječi nikad se nisu primile među narodom.', 'öz Türkçe'),
      s('Bu yabancı kelimenin Türkçede tam bir karşılığı yok.', 'This foreign word has no exact equivalent in Turkish. // Für dieses Wort gibt es keine genaue Entsprechung. // Ova strana riječ nema tačan ekvivalent u turskom.', 'karşılığı'),
    ],
    rd: rd('Harf devriminden dil devrimine', 'academic',
      'HARF DEVRİMİNDEN DİL DEVRİMİNE\n\nOsmanlı döneminde Türkçe, Arap alfabesinin uyarlanmış bir biçimiyle yazılıyordu. Bu alfabe, Arapça ve Farsçanın ses yapısına uygundu; ancak Türkçenin zengin ünlü sistemini göstermekte zorlanıyordu. Örneğin aynı harf, farklı ünlüleri gösterebiliyor ve bir kelimenin nasıl okunacağı çoğu zaman bağlamdan anlaşılıyordu.\n\nCumhuriyetin ilanından beş yıl sonra, 1 Kasım 1928\'de kabul edilen bir kanunla Türk harfleri, yani Latin temelli yeni alfabe resmen kabul edildi. Yeni alfabe, Türkçenin seslerine göre düzenlenmişti: Her harf bir sese karşılık geliyordu ve ç, ş, ğ, ı, ö, ü gibi harfler Türkçeye özgü sesler için kullanılıyordu. Ülke genelinde "Millet Mektepleri" açılarak yetişkinlere yeni alfabe öğretildi.\n\nAlfabe değişikliğini, söz varlığını değiştirmeye yönelik çalışmalar izledi. 1932\'de bugünkü Türk Dil Kurumunun temeli atıldı. Amaç, yazı dilini halkın konuştuğu dile yaklaştırmak ve Arapça ile Farsçadan gelen kelimelerin yerine Türkçe kökenli karşılıklar bulmaktı. Bu amaçla Anadolu ağızlarından, eski Türkçe metinlerden ve diğer Türk lehçelerinden kelimeler derlendi; birçok kelime de yapım ekleriyle yeniden türetildi. Bugün herkesin kullandığı "okul", "öğrenci", "uçak", "sözcük" ya da "bilim" gibi kelimeler bu dönemde yaygınlaştı.\n\nYeni kelimelerin hepsi aynı başarıyı göstermedi. Bazıları kısa sürede dile yerleşirken bazıları hiç tutmadı ve unutuldu. Bazı durumlarda ise eski ve yeni kelime yan yana yaşamaya devam etti: "Kelime" ile "sözcük", "ilim" ile "bilim", "talebe" ile "öğrenci" bunlara örnektir. Bu çiftler çoğu zaman tamamen eş anlamlı değildir; aralarında üslup, bağlam ya da çağrışım farkı bulunur.\n\nDil devriminin değerlendirilmesi hâlâ tartışma konusudur. Kimilerine göre bu süreç, okuma yazmayı kolaylaştırmış ve yazı dilini halka açmıştır. Kimileri ise yeni nesillerin Osmanlıca metinleri okuyamamasının, geçmişle bağın zayıflaması anlamına geldiğini düşünür. Kesin olan bir şey var: Bugün konuştuğumuz Türkçe, bu dönemin izlerini her cümlede taşımaktadır.',
      null,
      [
        q('main_idea', 'Metnin ana konusu nedir?', ['Alfabe değişikliği ve söz varlığındaki sadeleşme', 'Osmanlı edebiyatının şairleri', 'Türkçenin dünyadaki yeri'], 0),
        q('specific_information', 'Yeni alfabe hangi tarihte kabul edildi?', ['1 Kasım 1928', '29 Ekim 1923', '1932'], 0),
        q('mc_comprehension', 'Metne göre eski alfabenin Türkçe için sorunu neydi?', ['Türkçenin ünlülerini göstermekte zorlanması', 'Çok fazla harfi olması', 'Soldan sağa yazılması'], 0),
        q('true_false', 'Metne göre dil devrimi sırasında türetilen bütün kelimeler dile yerleşti.', ['Doğru', 'Yanlış'], 1, 'Some never caught on and were forgotten. // Manche setzten sich nie durch. // Neke se nikad nisu primile.'),
        q('contextual_vocabulary', '"Tutmak" metinde ("hiç tutmadı") ne anlama geliyor?', ['kabul görmek, yaygınlaşmak', 'elle tutmak', 'saklamak'], 0),
      ],
      [['uyarlamak', 'to adapt // anpassen // prilagoditi'], ['ünlü', 'vowel // Vokal // samoglasnik'], ['Millet Mektepleri', 'Nation\'s Schools (adult literacy) // Volksschulen // narodne škole'], ['derlemek', 'to compile, collect // sammeln // prikupiti'], ['üslup', 'style // Stil // stil'], ['çağrışım', 'connotation // Konnotation // konotacija']]),
    x: [
      C('long_reading', 'What do critics say about the reform? // Was sagen Kritiker? // Šta kažu kritičari?', ['new generations can\'t read Ottoman texts, weakening the link to the past // Bruch mit der Vergangenheit // nove generacije ne mogu čitati osmanske tekstove', 'it made reading harder // Lesen wurde schwerer // otežala je čitanje', 'it banned dialects // Dialekte verboten // zabranila je dijalekte'], 0),
      M('word_matching', [['kelime', 'sözcük'], ['ilim', 'bilim'], ['talebe', 'öğrenci'], ['mektep', 'okul']]),
      O('sentence_ordering', 'Order the events. // Ordne die Ereignisse. // Poredaj događaje.', 'Türkçe Arap alfabesiyle yazılıyordu. || 1928\'de yeni alfabe kabul edildi. || Millet Mektepleri açıldı. || 1932\'de Türk Dil Kurumunun temeli atıldı.'),
      W('summarization', 'Summarise the text in 60–80 Turkish words. // Fasse den Text zusammen. // Sažmi tekst.', 60, 80, 'Osmanlı döneminde Türkçe Arap alfabesiyle yazılıyordu, ama bu alfabe Türkçenin ünlülerini iyi gösteremiyordu. 1928\'de Latin temelli yeni bir alfabe kabul edildi ve yetişkinlere Millet Mekteplerinde öğretildi. 1932\'den itibaren Arapça ve Farsça kelimelere Türkçe karşılıklar bulundu. Bunların bazıları tuttu, bazıları unutuldu. Dil devrimi bugün hâlâ tartışılıyor.', ['alphabet // Alphabet // pismo', 'vocabulary reform // Wortschatzreform // reforma leksike', 'debate // Debatte // rasprava']),
    ],
  },
  3: {
    i: 'Word formation (nouns and adjectives): -lIk, -CI, -lI, -sIz, -sAl, -Im, -GI, -IcI. // Wortbildung: Nomen und Adjektive. // Tvorba riječi: imenice i pridjevi.',
    r: 'kok yapim-eki sozcuk',
    v: [
      vb('türetmek', 'türetiyorum', 'to derive|to coin (a word) // ableiten|bilden // izvesti|skovati (riječ)'),
      n('gövde', 'stem (of a word); trunk; body // der Stamm // osnova (riječi)|deblo'),
    ],
    s: [
      s('"Bilgisayar" kelimesi "bilgi" ve "saymak"tan türetilmiştir.', 'The word "bilgisayar" was derived from "bilgi" and "saymak". // „Bilgisayar“ wurde aus „bilgi“ und „saymak“ gebildet. // Riječ „bilgisayar“ izvedena je od „bilgi“ i „saymak“.', 'türetilmiştir'),
      s('"Gözlükçü" kelimesinin gövdesi "gözlük"tür.', 'The stem of "gözlükçü" is "gözlük". // Der Stamm von „gözlükçü“ ist „gözlük“. // Osnova riječi „gözlükçü“ je „gözlük“.', 'gövdesi'),
    ],
    g: gn('tr-g-word-formation', 'Turkish builds words by adding derivational suffixes (yapım ekleri) to a root (kök); the result is a stem (gövde) that can take more suffixes: göz → göz-lük → göz-lük-çü → göz-lük-çü-lük. Main noun/adjective suffixes: -lIk (place, tool, abstract noun: kitaplık, gözlük, iyilik), -CI (profession, person: kitapçı, yalancı, Atatürkçü), -lI (having, from: tuzlu, Ankaralı), -sIz (without: tuzsuz, evsiz), -sAl (relating to; mostly from the reform era: toplumsal, kişisel, bilimsel), -(I)m (result of a verb: seçim, ölçüm, yapım), -GI (result/thing from a verb: sevgi, bilgi, silgi), -IcI (doer, -ing: yapıcı, yorucu, öğretici), -(y)IcI and -mAn (öğretmen, danışman). Knowing these suffixes lets you guess the meaning of new words: kararsızlık = kar-ar-sız-lık = indecision. // Türkisch bildet Wörter durch Ableitungssuffixe an der Wurzel: göz → gözlük → gözlükçü → gözlükçülük. Wichtige Suffixe: -lIk (Ort, Werkzeug, Abstraktum: kitaplık, gözlük, iyilik), -CI (Beruf, Person: kitapçı, yalancı), -lI (mit, aus: tuzlu, Ankaralı), -sIz (ohne: tuzsuz), -sAl (bezogen auf: toplumsal, kişisel), -(I)m (Ergebnis: seçim, ölçüm), -GI (sevgi, bilgi, silgi), -IcI (yapıcı, yorucu), -mAn (öğretmen, danışman). So errät man neue Wörter: kararsızlık = Unentschlossenheit. // Turski gradi riječi tvorbenim nastavcima na korijen: göz → gözlük → gözlükçü → gözlükçülük. Važni nastavci: -lIk (mjesto, sredstvo, apstraktno: kitaplık, gözlük, iyilik), -CI (zanimanje, osoba: kitapçı, yalancı), -lI (sa, iz: tuzlu, Ankaralı), -sIz (bez: tuzsuz), -sAl (koji se odnosi na: toplumsal, kişisel), -(I)m (rezultat: seçim, ölçüm), -GI (sevgi, bilgi, silgi), -IcI (yapıcı, yorucu), -mAn (öğretmen, danışman). Tako se pogađaju nove riječi: kararsızlık = neodlučnost.', [
      ['Bu iş çok yorucu ama öğretici.', 'This work is very tiring but instructive. // Diese Arbeit ist anstrengend, aber lehrreich. // Ovaj posao je jako zamoran, ali poučan.'],
      ['Toplumsal sorunlar bireysel çözümlerle bitmez.', 'Social problems don\'t end with individual solutions. // Soziale Probleme lösen sich nicht individuell. // Društveni problemi ne rješavaju se individualnim rješenjima.'],
    ]),
    x: [
      M('word_matching', [['-lIk', 'kitaplık, iyilik'], ['-CI', 'kitapçı, yalancı'], ['-sIz', 'tuzsuz, evsiz'], ['-sAl', 'toplumsal, kişisel'], ['-GI', 'sevgi, bilgi']]),
      Z('affix_exercise', 'Göz problemi olanlar göz___ takar. · Şekeri olmayan çay şeker___ çaydır. · Kitap satan kişi kitap___dır.', ['lük :: lük,çü,süz', 'siz :: siz,li,lik', 'çı :: çı,lık,sız']),
      I('vocabulary_recall', 'Guess the meaning and write the Turkish word for "homeless" (ev + -sIz). // Bilde „obdachlos“. // Napravi „beskućnik“.', 'evsiz'),
      C('mc_comprehension', '"Kararsızlık" most likely means… // bedeutet wohl … // vjerovatno znači…', ['indecision // Unentschlossenheit // neodlučnost', 'a decision // Entscheidung // odluka', 'a decisive person // entschlossene Person // odlučna osoba'], 0),
      K('word_categorization', [['person // Person // osoba', ['gözlükçü', 'öğretmen', 'danışman']], ['abstract noun // Abstraktum // apstraktna imenica', ['iyilik', 'sevgi', 'kararsızlık']]]),
    ],
  },
  4: {
    i: 'Listening: a radio interview about bilingual children (fictional expert). // Hören: Interview über zweisprachige Kinder (fiktiv). // Slušanje: intervju o dvojezičnoj djeci (izmišljeno).',
    r: 'iki-dilli ana-dili gurbetci kusak',
    v: [
      adj('çok dilli', 'multilingual // mehrsprachig // višejezičan'),
      ph('kod değiştirme', 'code-switching // das Code-Switching // prebacivanje kodova'),
      ph('dil kaybı', 'language loss|attrition // der Sprachverlust // gubitak jezika'),
    ],
    s: [
      s('Saraybosna\'da çok dilli aileler giderek artıyor.', 'Multilingual families are increasing in Sarajevo. // In Sarajevo gibt es immer mehr mehrsprachige Familien. // U Sarajevu je sve više višejezičnih porodica.', 'çok dilli'),
      s('Kod değiştirme, iki dilli konuşmacılarda çok doğal bir durumdur.', 'Code-switching is very natural for bilingual speakers. // Code-Switching ist bei Zweisprachigen ganz natürlich. // Prebacivanje kodova je vrlo prirodno kod dvojezičnih govornika.', 'Kod değiştirme'),
      s('Üçüncü kuşakta dil kaybı daha sık görülüyor.', 'Language loss is more common in the third generation. // In der dritten Generation häufiger Sprachverlust. // U trećoj generaciji gubitak jezika je češći.', 'dil kaybı'),
    ],
    x: [
      C('extended_listening', 'What is the expert\'s main message? // Hauptbotschaft? // Glavna poruka?', ['bilingualism is an advantage; parents should keep speaking their language // Zweisprachigkeit ist ein Vorteil // dvojezičnost je prednost; roditelji trebaju govoriti svoj jezik', 'children should learn only one language // nur eine Sprache // djeca trebaju učiti samo jedan jezik', 'bilingual children always speak late // sprechen immer spät // uvijek kasno progovore'], 0, { a: '(Kurgusal bir radyo programı.) Sunucu: Bugün konuğumuz, çocuk gelişimi uzmanı Dr. Nesrin Aydın. Hocam, yurt dışında yaşayan aileler çok soruyor: Çocuğa iki dil birden öğretmek onun kafasını karıştırır mı? Uzman: Bu çok yaygın bir korku, ama araştırmaların büyük bölümü bunun tersini gösteriyor. İki dilli çocuklar bazen bir dönem iki dili karıştırabilir, bir cümleye Türkçe başlayıp Almanca bitirebilir. Buna kod değiştirme diyoruz ve bu bir sorun değil, iki dili de kullandıklarının göstergesi. Sunucu: Peki aileler ne yapmalı? Uzman: En önemlisi, anne babanın kendini en rahat ifade ettiği dili konuşması. Çocuk okula başladı mı, çevre dili zaten güçlenir. Asıl risk, evde de çevre dilinin konuşulmaya başlanması. O zaman özellikle üçüncü kuşakta dil kaybı yaşanıyor. Sunucu: Yani "evde Türkçe" mi diyorsunuz? Uzman: Evde ana dili, dışarıda çevre dili; ama katı kurallar yerine sevgiyle. Kitap okumak, şarkı söylemek, büyükanne büyükbabayla görüntülü konuşmak çok işe yarar.' }),
      C('listen_select', 'What is code-switching, according to the expert? // Was ist Code-Switching? // Šta je prebacivanje kodova?', ['mixing two languages in one sentence – a sign of using both // zwei Sprachen mischen – Zeichen, beide zu nutzen // miješanje dva jezika – znak da se koriste oba', 'a speech disorder // eine Sprachstörung // govorni poremećaj', 'forgetting a language // eine Sprache vergessen // zaboravljanje jezika'], 0, { a: 'Bir cümleye Türkçe başlayıp Almanca bitirebilir. Buna kod değiştirme diyoruz ve bu bir sorun değil.' }),
      C('specific_information', 'When does language loss usually happen? // Wann kommt Sprachverlust? // Kada dolazi do gubitka jezika?', ['when the surrounding language is also spoken at home // wenn auch zu Hause die Umgebungssprache gesprochen wird // kad se i kod kuće govori jezik okoline', 'when children read too much // wenn Kinder viel lesen // kad djeca previše čitaju', 'when grandparents visit // bei Besuch der Großeltern // kad dođu djed i nena'], 0, { a: 'Asıl risk, evde de çevre dilinin konuşulmaya başlanması. O zaman özellikle üçüncü kuşakta dil kaybı yaşanıyor.' }),
      Z('listen_complete', 'Çocuk okula ___ ___, çevre dili zaten güçlenir.', ['başladı :: başladı,başlarsa,başlayınca', 'mı :: mı,mi,ki'], null, { a: 'Çocuk okula başladı mı, çevre dili zaten güçlenir.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Evde ana dili, dışarıda çevre dili.', { a: 'Evde ana dili, dışarıda çevre dili.' }),
    ],
  },
  5: {
    i: 'Writing: my language biography – which languages, when, how, feelings. // Schreiben: meine Sprachbiografie. // Pisanje: moja jezička biografija.',
    r: 'akici seviye ilerleme hata-yapmak',
    v: [
      n('telaffuz', 'pronunciation // die Aussprache // izgovor'),
      n('akıcılık', 'fluency // die Flüssigkeit (beim Sprechen) // tečnost (govora)'),
    ],
    s: [
      s('"Ğ" harfinin telaffuzu başta bana çok garip gelmişti.', 'At first the pronunciation of the letter "ğ" seemed very strange to me. // Die Aussprache von „ğ“ fand ich anfangs seltsam. // Izgovor slova „ğ“ mi je u početku bio jako čudan.', 'telaffuzu'),
      s('Akıcılık için her gün biraz konuşmak, haftada bir çok konuşmaktan daha etkili.', 'For fluency, speaking a little every day works better than a lot once a week. // Für flüssiges Sprechen ist täglich etwas besser als einmal viel. // Za tečnost je svaki dan malo govora djelotvornije nego jednom sedmično mnogo.', 'Akıcılık'),
    ],
    x: [
      C('correct_sentence_selection', 'Best opening for a language biography? // Bester Einstieg? // Najbolji početak?', ['Benim dil hikâyem, büyükannemin söylediği Türkçe bir ninniyle başladı.', 'Dil öğrendim.', 'Dil biyografisi yazmam gerekiyor.'], 0),
      I('sentence_transformation', 'Use -DIğIndAn beri: Türkçe öğrenmeye başladım. Hayatım değişti. → Türkçe … hayatım değişti. // Verbinde. // Spoji.', 'Türkçe öğrenmeye başladığımdan beri hayatım değişti.|Türkçe öğrenmeye başlayalı hayatım değişti.'),
      K('word_categorization', [['facts // Fakten // činjenice', ['Almancayı okulda öğrendim.', 'Türkçeye 2022\'de başladım.']], ['feelings // Gefühle // osjećanja', ['Türkçe konuşurken kendimi daha sıcak hissediyorum.', 'İngilizce bana hep biraz yabancı geldi.']]]),
      W('description', 'Write your language biography (150–200 words): languages in your life (home, school, work), how and when you learned them, what each means to you, difficulties (telaffuz, akıcılık…), and your goals with Turkish. Use at least three words formed with -lIk, -CI, -sIz or -sAl. // Sprachbiografie (150–200 Wörter). // Jezička biografija (150–200 riječi).', 150, 200, 'Benim dil biyografim\n\nAna dilim Boşnakça. Tuzla\'da büyüdüm ve evde hep Boşnakça konuştuk. Çocukluğumda büyükannemden birkaç Türkçe kökenli kelime öğrendim ama bunların Türkçe olduğunu bilmiyordum: "komšija", "avlija", "pendžer"…\n\nOkulda İngilizce ve Almanca öğrendim. İngilizce benim için hep bir iş dili oldu; kişisel bir bağım yok. Almancayı ise üniversiteden sonra Viyana\'da çalışırken gerçekten öğrendim. Başlarda telaffuz konusunda çok sıkıntı çektim ve konuşurken kendimi güvensiz hissediyordum.\n\nTürkçeye üç yıl önce, bir yaz tatilinde İstanbul\'a gittikten sonra başladım. Türkçe öğrenmeye başladığımdan beri hem yeni arkadaşlar edindim hem de kendi dilimi daha iyi anlamaya başladım. En zor bulduğum şey, uzun ve ekli kelimeler; ama yapım eklerini öğrendikçe bilinmeyen kelimeleri tahmin edebiliyorum.\n\nHedefim, iki yıl içinde akıcılığımı geliştirip Türk edebiyatını orijinalinden okumak. Dil öğrenmek benim için bir sorumluluk değil, bir mutluluk.', ['languages + when // Sprachen + wann // jezici + kada', 'feelings // Gefühle // osjećanja', 'difficulties + goals // Schwierigkeiten + Ziele // poteškoće + ciljevi', 'word formation ×3 // Wortbildung ×3 // tvorba ×3'], { rubric: ['task', 'vocabulary', 'coherence', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: "öğrenci or talebe?" – old and new words, loanwords and style (fictional). // Dialog: „öğrenci“ oder „talebe“? (fiktiv). // Dijalog: „öğrenci“ ili „talebe“? (izmišljeno).',
    r: 'oz-turkce karsilik sadelesme alinti-kelime',
    v: [
      n('talebe', 'student (older/formal-religious word) // der Schüler|Student (älter) // učenik|student (starija riječ)'),
      n('mektep', 'school (Ottoman-era word) // die Schule (veraltet) // mekteb|škola (staro)'),
      n('tayyare', 'aeroplane (old word, now "uçak") // das Flugzeug (veraltet) // avion (stara riječ)'),
      n('Arapça', 'Arabic (language) // Arabisch // arapski'),
      n('Farsça', 'Persian (language) // Persisch // perzijski'),
    ],
    s: [
      s('Dedem hâlâ "öğrenci" yerine "talebe" diyor.', 'My grandfather still says "talebe" instead of "öğrenci". // Mein Opa sagt noch „talebe“. // Moj djed još kaže „talebe“ umjesto „öğrenci“.', 'talebe'),
      s('Bosna\'da "mekteb" kelimesi bugün daha çok dinî eğitim için kullanılıyor.', 'In Bosnia "mekteb" is now used mostly for religious instruction. // In Bosnien heißt „mekteb“ heute meist Religionsunterricht. // U Bosni se riječ „mekteb“ danas uglavnom koristi za vjersku pouku.', 'mekteb'),
      s('Eski gazetelerde uçağa "tayyare" denirdi.', 'In old newspapers aeroplanes were called "tayyare". // In alten Zeitungen hieß das Flugzeug „tayyare“. // U starim novinama avion se zvao „tayyare“.', 'tayyare'),
      s('Bu kelime Arapça kökenli ama Türkçede anlamı biraz değişmiş.', 'This word is of Arabic origin but its meaning has shifted a little in Turkish. // Arabischen Ursprungs, Bedeutung leicht verändert. // Ova riječ je arapskog porijekla, ali joj se značenje u turskom malo promijenilo.', 'Arapça'),
      s('Divan şiirinde Farsça kelimeler çok sık kullanılırdı.', 'Persian words were used very often in Ottoman court poetry. // In der Diwan-Dichtung gab es viele persische Wörter. // U divanskoj poeziji perzijske riječi su se jako često koristile.', 'Farsça'),
    ],
    d: dl('Öğrenci mi, talebe mi? // Öğrenci oder talebe? // Öğrenci ili talebe?', 'Fictional: Kenan (a Turkish literature student) and his Bosnian friend Amina talk about words. // Fiktiv: Kenan und Amina sprechen über Wörter. // Izmišljeno: Kenan i Amina razgovaraju o riječima.', [
      ['Amina', 'Kenan, dün bir yaşlı amca bana "Talebe misin kızım?" diye sordu. Ben "öğrenci" diye öğrenmiştim. Hangisi doğru?', 'Kenan, yesterday an old man asked me "Talebe misin kızım?". I\'d learned "öğrenci". Which is correct? // Gestern fragte mich ein alter Mann „Talebe misin?“. Was ist richtig? // Kenane, jučer me jedan stariji čovjek pitao „Talebe misin kızım?“. Ja sam naučila „öğrenci“. Šta je tačno?'],
      ['Kenan', 'İkisi de doğru. "Talebe" Arapçadan gelen eski bir kelime. Dil devriminden sonra "öğrenci" yaygınlaştı. Bugün gençler "talebe" demez, ama yaşlılar ya da dinî ortamlarda hâlâ duyarsın.', 'Both are correct. "Talebe" is an old word from Arabic. After the language reform "öğrenci" spread. Young people don\'t say "talebe" today, but you still hear it from older people or in religious settings. // Beides ist richtig. „Talebe“ ist alt und arabisch; heute sagt man „öğrenci“. // Obje su tačne. „Talebe“ je stara riječ iz arapskog. Nakon jezičke reforme raširila se „öğrenci“. Mladi danas ne kažu „talebe“, ali od starijih ili u vjerskom kontekstu je još čuješ.'],
      ['Amina', 'İlginç! Bizde de "talebe" var, ama sadece medresede okuyanlar için. Bir de "mekteb" var, o da çocukların din dersi aldığı yer.', 'Interesting! We have "talebe" too, but only for those studying at a madrasa. And "mekteb", the place where children have religious lessons. // Interessant! Bei uns gibt es „talebe“ nur für Medresse-Schüler, und „mekteb“ für Religionsunterricht. // Zanimljivo! I mi imamo „talebe“, ali samo za one koji uče u medresi. A tu je i „mekteb“, gdje djeca idu na vjersku pouku.'],
      ['Kenan', 'Gördün mü, aynı kelime iki dilde farklı yollara girmiş. Bizde "mektep" artık hiç kullanılmıyor; "okul" diyoruz. "Okul" da dil devriminde türetilen bir kelime.', 'You see, the same word went different ways in the two languages. We don\'t use "mektep" any more; we say "okul". "Okul" is also a word coined in the language reform. // Siehst du, dasselbe Wort ging verschiedene Wege. „Mektep“ ist bei uns weg; „okul“ ist eine Neubildung. // Vidiš, ista riječ je u dva jezika krenula različitim putevima. Mi „mektep“ više uopšte ne koristimo; kažemo „okul“. I „okul“ je riječ nastala u jezičkoj reformi.'],
      ['Amina', 'Peki sen hangisini tercih ediyorsun: "kelime" mi, "sözcük" mü?', 'And which do you prefer: "kelime" or "sözcük"? // Und was magst du lieber? // A šta ti više voliš: „kelime“ ili „sözcük“?'],
      ['Kenan', 'Konuşurken "kelime" derim, daha doğal geliyor. Ama akademik bir makalede bazen "sözcük" yazarım. Bence ikisi de Türkçe; biri Arapçadan gelmiş, biri Türkçe kökten türetilmiş, o kadar. Önemli olan, kelimenin yerinde kullanılması.', 'When I speak I say "kelime"; it sounds more natural. But in an academic article I sometimes write "sözcük". I think both are Turkish; one came from Arabic, the other was derived from a Turkish root, that\'s all. What matters is using the word in the right place. // Beim Sprechen „kelime“, im Aufsatz manchmal „sözcük“. Beide sind Türkisch; wichtig ist der passende Kontext. // U govoru kažem „kelime“, prirodnije zvuči. Ali u akademskom članku ponekad napišem „sözcük“. Mislim da su obje turske; jedna je došla iz arapskog, druga je izvedena od turskog korijena, i to je to. Važno je riječ upotrijebiti na pravom mjestu.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Who still says "talebe" in Türkiye, according to Kenan? // Wer sagt noch „talebe“? // Ko još kaže „talebe“?', ['older people and religious settings // Ältere und religiöse Kontexte // stariji i vjerski kontekst', 'young people on social media // Jugendliche online // mladi na društvenim mrežama', 'nobody at all // niemand // niko'], 0),
      C('dialogue_comprehension', 'What is Kenan\'s view on "kelime" vs "sözcük"? // Kenans Meinung? // Kenanovo mišljenje?', ['both are Turkish; choose by context // beides Türkisch; je nach Kontext // obje su turske; bira se prema kontekstu', 'only "sözcük" is correct // nur „sözcük“ // samo „sözcük“', '"kelime" should be banned // „kelime“ verbieten // „kelime“ treba zabraniti'], 0),
      M('word_matching', [['talebe', 'öğrenci'], ['mektep', 'okul'], ['tayyare', 'uçak'], ['ilim', 'bilim']]),
      C('speaker_intention', 'Kenan: "Gördün mü, aynı kelime iki dilde farklı yollara girmiş." – he is… // Er … // On…', ['drawing a conclusion from Amina\'s example // zieht einen Schluss // izvlači zaključak iz Aminina primjera', 'correcting Amina rudely // korrigiert grob // grubo ispravlja', 'changing the subject // wechselt das Thema // mijenja temu'], 0),
      R('roleplay', 'A Turkish friend says: "Yabancı kelimeleri dilden tamamen atmalıyız." Disagree politely, give an example and a compromise. // Ein Freund will alle Fremdwörter abschaffen. // Prijatelj želi izbaciti sve strane riječi.', [
        ['Arkadaş', 'Bence "mouse", "selfie" gibi kelimeler yerine mutlaka Türkçe karşılıklar kullanmalıyız!', 'I think we must use Turkish equivalents instead of words like "mouse" and "selfie"! // Statt „mouse“ und „selfie“ Türkisch! // Mislim da umjesto riječi kao „mouse“ i „selfie“ obavezno treba koristiti turske ekvivalente!'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ama böyle giderse Türkçe yok olacak!', 'But if this goes on, Turkish will disappear! // Sonst verschwindet das Türkische! // Ali ako ovako nastavi, turski će nestati!'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Verb-forming suffixes: -lA (temizlemek), -lAş (güzelleşmek), -Al (azalmak), -lAştır. // Verbbildende Suffixe. // Tvorba glagola.',
    r: 'turetmek govde yapim-eki',
    v: [
      n('imla', 'spelling|orthography // die Rechtschreibung // pravopis'),
      vb('sadeleştirmek', 'sadeleştiriyorum', 'to simplify (a text, language) // vereinfachen // pojednostaviti'),
    ],
    s: [
      s('Ödevinde birkaç imla hatası vardı.', 'There were a few spelling mistakes in his homework. // In der Hausaufgabe gab es Rechtschreibfehler. // U zadaći je bilo nekoliko pravopisnih grešaka.', 'imla'),
      s('Metni çocuklar için sadeleştirdik.', 'We simplified the text for children. // Wir haben den Text für Kinder vereinfacht. // Pojednostavili smo tekst za djecu.', 'sadeleştirdik'),
    ],
    g: gn('tr-g-word-formation', 'Verbs are also built with suffixes. -lA (do/make/apply with the noun): temiz → temizlemek (to clean), su → sulamak (to water), ütü → ütülemek (to iron), not → notlamak. -lAş (become; often reciprocal or gradual): güzel → güzelleşmek (become beautiful), şehir → şehirleşmek (urbanise), yakın → yakınlaşmak, mektup → mektuplaşmak (correspond). -Al (become, from adjectives): az → azalmak (decrease), çok → çoğalmak, düz → düzelmek (get better), boş → boşalmak. -lAştır / -lAt (make become – causative): sade → sadeleştirmek (simplify), kolay → kolaylaştırmak, güzel → güzelleştirmek. -Ar (with colours): kara → kararmak (darken), mor → morarmak (turn blue/bruise), sarı → sararmak (turn yellow). These patterns are productive: dijital → dijitalleşmek, Türkçe → Türkçeleştirmek. // Auch Verben bildet man mit Suffixen: -lA (temizlemek, sulamak, ütülemek), -lAş (werden; oft gegenseitig: güzelleşmek, şehirleşmek, mektuplaşmak), -Al (werden, von Adjektiven: azalmak, çoğalmak, düzelmek), -lAştır (machen: sadeleştirmek, kolaylaştırmak), -Ar bei Farben (kararmak, sararmak). Produktiv: dijitalleşmek, Türkçeleştirmek. // I glagoli se grade nastavcima: -lA (temizlemek, sulamak, ütülemek), -lAş (postati; često uzajamno: güzelleşmek, şehirleşmek, mektuplaşmak), -Al (postati, od pridjeva: azalmak, çoğalmak, düzelmek), -lAştır (učiniti: sadeleştirmek, kolaylaştırmak), -Ar kod boja (kararmak, sararmak). Produktivno: dijitalleşmek, Türkçeleştirmek.', [
      ['Şehir hızla büyüdü ve betonlaştı.', 'The city grew fast and became concrete. // Die Stadt wuchs und wurde zubetoniert. // Grad je brzo rastao i pretvorio se u beton.'],
      ['Sınavdan sonra stresim azaldı.', 'After the exam my stress decreased. // Nach der Prüfung sank mein Stress. // Nakon ispita stres mi se smanjio.'],
    ]),
    x: [
      M('word_matching', [['temiz + -lA', 'temizlemek'], ['güzel + -lAş', 'güzelleşmek'], ['az + -Al', 'azalmak'], ['kolay + -lAştır', 'kolaylaştırmak'], ['sarı + -Ar', 'sararmak']]),
      Z('affix_exercise', 'Çiçekleri su___ unutma! · Hava gittikçe ısın___ başladı. · Hükümet işlemleri kolay___ istiyor.', ['la :: la,laş,al', 'maya :: maya,dı,ır', 'laştırmak :: laştırmak,lamak,almak']),
      I('sentence_transformation', 'Make a verb: Sokaklar boş oldu. → Sokaklar … // Bilde ein Verb. // Napravi glagol.', 'Sokaklar boşaldı.'),
      C('mc_comprehension', '"Mektuplaşmak" means… // bedeutet … // znači…', ['to correspond (write to each other) // sich Briefe schreiben // dopisivati se', 'to post a letter // einen Brief einwerfen // poslati pismo', 'to lose a letter // einen Brief verlieren // izgubiti pismo'], 0),
      I('translate_sentence', 'Translate: The city is becoming digital. // Übersetze. // Prevedi.', 'Şehir dijitalleşiyor.'),
    ],
  },
  8: {
    i: 'Culture: Turkish words in Bosnian – shared vocabulary and false friends. // Kultur: Türkische Wörter im Bosnischen. // Kultura: turcizmi u bosanskom.',
    r: 'ortak-kelime koken osmanlica arapca farsca',
    v: [
      ph('Türkçe kökenli', 'of Turkish origin // türkischen Ursprungs // turskog porijekla'),
      ph('ödünç kelime', 'loanword // das Lehnwort // posuđenica'),
      ph('resmî dil', 'official language // die Amtssprache // službeni jezik'),
      n('ödünçleme', 'borrowing (linguistic) // die Entlehnung // posuđivanje'),
    ],
    s: [
      s('Boşnakçada Türkçe kökenli binlerce kelime var.', 'There are thousands of words of Turkish origin in Bosnian. // Im Bosnischen gibt es Tausende türkischstämmige Wörter. // U bosanskom ima hiljade riječi turskog porijekla.', 'Türkçe kökenli'),
      s('"Bilgisayar" yerine "kompüter" denseydi, bu bir ödünç kelime olurdu.', 'If people said "kompüter" instead of "bilgisayar", it would be a loanword. // „Kompüter“ wäre ein Lehnwort. // Da se umjesto „bilgisayar“ govorilo „kompüter“, bila bi to posuđenica.', 'ödünç kelime'),
      s('Bosna-Hersek\'te Boşnakça, Hırvatça ve Sırpça resmî dildir.', 'In Bosnia and Herzegovina, Bosnian, Croatian and Serbian are official languages. // In BiH sind Bosnisch, Kroatisch und Serbisch Amtssprachen. // U BiH su bosanski, hrvatski i srpski službeni jezici.', 'resmî dildir'),
      s('Diller arasındaki ödünçleme genelde iki yönlüdür.', 'Borrowing between languages usually goes both ways. // Entlehnung geht meist in beide Richtungen. // Posuđivanje među jezicima obično ide u oba smjera.', 'ödünçleme'),
    ],
    c: 'During more than four centuries of Ottoman rule, Bosnian absorbed a large number of words from Turkish – many of them originally Arabic or Persian words that came via Ottoman Turkish. Linguists call them "turcizmi"; the best-known dictionary of them is Abdulah Škaljić\'s "Turcizmi u srpskohrvatskom jeziku" (first published 1957). Many are everyday words that Turkish learners from Bosnia recognise at once: komšija (komşu, neighbour), pendžer (pencere, window), čaršaf (çarşaf, sheet), jastuk (yastık, pillow), papuča (papuç, slipper), šećer (şeker), boja (boya), kapija (kapı), avlija (avlu), ćuprija (köprü), čarapa (çorap, sock), sat (saat, clock/hour). Careful, though: some words are "false friends" whose meanings have shifted: Bosnian "merak" means pleasure or passion for something ("imati merak za nešto"), while Turkish "merak" means curiosity or worry ("merak etmek" = to wonder / to worry). Bosnian "baš" means "exactly, really", while Turkish "baş" means "head" (but "baş" also means "main", as in Baščaršija). Bosnian "sevdah" (love-longing, and a music genre) comes from Turkish "sevda" (passionate love). Turkish "helal olsun" is praise ("well done!") or forgiveness, while Bosnian "halal ti bilo" means "you\'re welcome to it / I forgive you". Many Turkisms in Bosnian also carry stylistic colour: they can sound warm, old-fashioned, local or humorous next to their Slavic synonyms (e.g. pendžer vs prozor). For Turkish learners from Bosnia this shared vocabulary is a great help – but always check the meaning! // In über vier Jahrhunderten osmanischer Herrschaft übernahm das Bosnische viele türkische Wörter – oft ursprünglich arabisch oder persisch. Man nennt sie „Turzismen“; bekanntestes Wörterbuch: Abdulah Škaljić, „Turcizmi u srpskohrvatskom jeziku“ (Erstausgabe 1957). Alltagswörter: komšija (komşu), pendžer (pencere), čaršaf (çarşaf), jastuk (yastık), papuča (papuç), šećer (şeker), boja (boya), kapija (kapı), avlija (avlu), ćuprija (köprü), čarapa (çorap), sat (saat). Falsche Freunde: bosn. „merak“ = Freude, Leidenschaft; türk. „merak“ = Neugier, Sorge. Bosn. „baš“ = genau, wirklich; türk. „baş“ = Kopf (aber auch „Haupt-“, wie in Baščaršija). „Sevdah“ kommt von türk. „sevda“. Türk. „helal olsun“ = „Bravo!“ oder Vergebung; bosn. „halal ti bilo“ = „gern geschehen / ich verzeihe dir“. Turzismen klingen oft warm, altmodisch oder humorvoll neben slawischen Synonymen (pendžer vs. prozor). Eine große Hilfe – aber Bedeutung immer prüfen! // Tokom više od četiri stoljeća osmanske vlasti bosanski je preuzeo mnogo riječi iz turskog – često izvorno arapskih ili perzijskih, koje su stigle preko osmanskog turskog. Zovu se „turcizmi“; najpoznatiji rječnik je „Turcizmi u srpskohrvatskom jeziku“ Abdulaha Škaljića (prvo izdanje 1957). Svakodnevne riječi: komšija (komşu), pendžer (pencere), čaršaf (çarşaf), jastuk (yastık), papuča (papuç), šećer (şeker), boja (boya), kapija (kapı), avlija (avlu), ćuprija (köprü), čarapa (çorap), sat (saat). Lažni prijatelji: bos. „merak“ = užitak, strast; tur. „merak“ = radoznalost, briga. Bos. „baš“ = upravo, zaista; tur. „baş“ = glava (ali i „glavni“, kao u Baščaršija). „Sevdah“ dolazi od tur. „sevda“. Tur. „helal olsun“ = „svaka čast!“ ili oprost; bos. „halal ti bilo“ = „neka ti je halal / oprošteno ti je“. Turcizmi često zvuče toplo, staromodno ili šaljivo uz slavenske sinonime (pendžer vs. prozor). Velika pomoć – ali uvijek provjerite značenje!',
    x: [
      M('word_matching', [['komşu', 'komšija'], ['pencere', 'pendžer'], ['çorap', 'čarapa'], ['yastık', 'jastuk'], ['papuç', 'papuča']]),
      C('mc_comprehension', 'Turkish "Merak etme!" means… // bedeutet … // znači…', ['Don\'t worry! // Mach dir keine Sorgen! // Ne brini!', 'Enjoy it! // Genieß es! // Uživaj!', 'Don\'t eat! // Iss nicht! // Ne jedi!'], 0),
      C('true_false', 'Bosnian "baš" and Turkish "baş" always mean the same. // Bedeuten immer dasselbe. // Uvijek znače isto.', TF, 1),
      K('word_categorization', [['same meaning // gleiche Bedeutung // isto značenje', ['şeker – šećer', 'kapı – kapija', 'boya – boja']], ['false friends // falsche Freunde // lažni prijatelji', ['merak – merak', 'baş – baš', 'helal olsun – halal ti bilo']]]),
      W('open_question', 'Choose three Turkish words that exist in Bosnian (or your language). For each, say whether the meaning and style are the same (80–110 words). // Drei gemeinsame Wörter vergleichen. // Uporedi tri zajedničke riječi.', 80, 110, 'Birinci kelime "komşu". Boşnakçada "komšija" diyoruz ve anlamı tamamen aynı; bence bu kelimenin hiç Slav kökenli bir karşılığı da kullanılmıyor. İkinci kelime "pencere". Bizde "pendžer" var ama günlük dilde daha çok "prozor" diyoruz; "pendžer" biraz eski ve sıcak bir tonda. Üçüncü kelime "merak". Bu bir sahte arkadaş: Türkçede merak etmek "endişelenmek" ya da "bir şeyi öğrenmek istemek" demek, Boşnakçada ise "imati merak" bir şeyden çok hoşlanmak demek.', ['three words // drei Wörter // tri riječi', 'meaning + style // Bedeutung + Stil // značenje + stil']),
    ],
  },
  9: {
    i: 'Speaking: talking about learning Turkish – motivation, difficulties, strategies. // Sprechen: übers Türkischlernen. // Govor: o učenju turskog.',
    r: 'telaffuz akicilik motivasyon',
    v: [
      ph('kelime hazinesi', 'vocabulary (of a person) // der (persönliche) Wortschatz // fond riječi'),
      ph('yazım kuralı', 'spelling rule // die Rechtschreibregel // pravopisno pravilo'),
    ],
    s: [
      s('Kelime hazinemi geliştirmek için Türk dizileri izliyorum.', 'I watch Turkish series to build my vocabulary. // Ich schaue türkische Serien für meinen Wortschatz. // Gledam turske serije da proširim fond riječi.', 'Kelime hazinemi'),
      s('"De" bağlacının ayrı yazılması önemli bir yazım kuralıdır.', 'Writing the conjunction "de" separately is an important spelling rule. // „de“ getrennt zu schreiben ist eine wichtige Regel. // Pisanje veznika „de“ odvojeno važno je pravopisno pravilo.', 'yazım kuralıdır'),
    ],
    x: [
      P('presentation', { q: 'Give a 1–2 minute talk: "Türkçe öğrenmek: neden ve nasıl?" Include your motivation, the hardest thing, your best strategy, and one funny mistake. // Kurzer Vortrag übers Türkischlernen. // Kratko izlaganje o učenju turskog.', m: 'Türkçe öğrenmeye başlamamın nedeni aslında bir şarkıydı. Bir Türk arkadaşım bana bir Barış Manço şarkısı dinletti ve sözlerini anlamak istedim. En zor bulduğum şey, ekler: Bir kelimenin sonuna art arda beş ek gelebiliyor. Ama yapım eklerini öğrendikçe kelimeleri tahmin etmeye başladım. En iyi stratejim her gün on beş dakika sesli okumak; telaffuzum ve akıcılığım çok gelişti. Komik bir hatam da şu: Bir lokantada "hesap" yerine "hasta" istedim; garson bana çok şaşkın baktı!', e: ['nedeni', 'en zor', 'öğrendikçe', 'stratejim'] }),
      P('answer_spoken_question', { q: 'Sizce bir dil kimliğin bir parçası mıdır? Neden?', m: 'Bence evet, özellikle ana dili. Ana dilimizle düşünüyor, rüya görüyor, ilk sevgi sözlerini duyuyoruz. Ama öğrendiğimiz diller de zamanla kimliğimizin bir parçası oluyor. Ben Türkçe konuşurken biraz farklı bir insan gibi hissediyorum: daha sıcak, daha esprili. Yani bence kimlik tek bir dilden değil, bütün dillerimizden oluşuyor.', e: ['bence', 'ana dili', 'kimliğimizin', 'yani'] }),
      C('appropriate_response', 'A Turkish person says: "Türkçeniz çok iyi!" Natural modest answer? // Natürliche bescheidene Antwort? // Prirodan skroman odgovor?', ['Çok teşekkür ederim, hâlâ öğreniyorum ama elimden geleni yapıyorum.', 'Evet, biliyorum.', 'Hayır, çok kötü.'], 0),
      P('read_aloud', { t: 'Yapım eklerini öğrendikçe bilmediğim kelimelerin anlamını tahmin edebiliyorum.' }),
    ],
  },
  10: {
    i: 'Chapter review: language, identity and word formation. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Dil devriminde türetilen kelimelerin bir kısmı tuttu, bir kısmı unutuldu.', 'Some of the words coined in the language reform caught on; others were forgotten. // Manche Neubildungen setzten sich durch, andere nicht. // Dio riječi skovanih u jezičkoj reformi se primio, a dio je zaboravljen.', 'türetilen'),
    ],
    x: [
      Z('multiple_blanks', 'Yeni alfabe 1928\'de kabul edildi; buna harf ___ denir. "Gözlük" kelimesinin ___ "göz"dür. Boşnakçadaki "pendžer" Türkçe ___ bir kelimedir. Hava kararınca sokaklar ___.', ['devrimi :: devrimi,lehçesi,kökü', 'kökü :: kökü,eki,aksanı', 'kökenli :: kökenli,eş anlamlı,resmî', 'boşaldı :: boşaldı,boşladı,boşlaştı']),
      M('word_matching', [['lehçe', 'dialect // Dialekt // dijalekt'], ['kod değiştirme', 'code-switching // Code-Switching // prebacivanje kodova'], ['imla', 'spelling // Rechtschreibung // pravopis'], ['ödünç kelime', 'loanword // Lehnwort // posuđenica'], ['akıcılık', 'fluency // Flüssigkeit // tečnost']]),
      I('vocabulary_recall', 'Build a word: "related to society" (toplum + -sAl). // Bilde das Wort. // Napravi riječ.', 'toplumsal'),
      C('reverse_translation', 'The text was simplified for learners. // Der Text wurde vereinfacht. // Tekst je pojednostavljen.', ['Metin öğrenciler için sadeleştirildi.', 'Metin öğrenciler için sadeleşti.', 'Metin öğrenciler için sadeydi.'], 0),
      C('listen_select', 'What does the speaker say about Bosnian "merak"? // Was sagt die Sprecherin? // Šta govornica kaže?', ['it means pleasure, not curiosity // es heißt Freude, nicht Neugier // znači užitak, a ne radoznalost', 'it means exactly the same // genau dasselbe // isto značenje', 'it doesn\'t exist // existiert nicht // ne postoji'], 0, { a: 'Dikkat edin: Boşnakçada "merak" bir şeyden zevk almak demek; Türkçedeki gibi "merak etmek", yani bir şeyi öğrenmek istemek anlamına gelmiyor.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Boşnakçada Türkçe kökenli binlerce kelime var.', { a: 'Boşnakçada Türkçe kökenli binlerce kelime var.' }),
      C('scenario_decision', 'You write an academic essay in Turkish. You can\'t decide between "kelime" and "sözcük". Best approach? // Akademischer Aufsatz: kelime oder sözcük? // Akademski esej: kelime ili sözcük?', ['Choose one and use it consistently. // Eins wählen und konsequent nutzen. // Izabrati jednu i dosljedno je koristiti.', 'Mix them randomly in every sentence. // Zufällig mischen. // Nasumično miješati.', 'Use the English "word". // Englisch „word“. // Koristiti engleski „word“.'], 0),
      R('interactive_conversation', 'A Turkish acquaintance is surprised that you understand some Turkish words without learning them. Explain why. // Ein Bekannter wundert sich. // Poznanik se čudi.', [
        ['Tanıdık', 'Nasıl oluyor da "çarşı", "kapı" gibi kelimeleri hemen anlıyorsun?', 'How come you immediately understand words like "çarşı" and "kapı"? // Wie kommt es, dass du „çarşı“ sofort verstehst? // Kako to da odmah razumiješ riječi kao „çarşı“ i „kapı“?'],
        ['Sen', '…', true],
        ['Tanıdık', 'Peki anlamı farklı olan kelimeler de var mı?', 'And are there words with a different meaning? // Gibt es Wörter mit anderer Bedeutung? // A ima li riječi s drugačijim značenjem?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
ch[10].r = rev(ch);
module.exports = ch;
