const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c12 — Edebiyatta Anlatı Zamanları (literary-narrative-tenses). The tale, the storyteller performance, the short-story samples and the dialogue are written for the course.
const ch = {
  1: {
    i: 'Narrative vocabulary: narrative, flashback, climax, description, interior monologue, unreliable narrator, open-ended, short-story writer. // Erzählvokabular. // Vokabular pripovijedanja.',
    r: 'anlatici olay-orgusu kurgu bakis-acisi gerilim',
    v: [
      n('anlatı', 'narrative // die Erzählung|das Narrativ // narativ|pripovijest'),
      ph('geriye dönüş', 'flashback // die Rückblende // retrospekcija|flešbek'),
      ph('doruk noktası', 'climax|peak // der Höhepunkt // vrhunac'),
      n('tasvir', 'description|depiction // die Beschreibung|Schilderung // opis|deskripcija'),
      ph('iç monolog', 'interior monologue // der innere Monolog // unutrašnji monolog'),
      ph('güvenilmez anlatıcı', 'unreliable narrator // der unzuverlässige Erzähler // nepouzdan pripovjedač'),
      adj('açık uçlu', 'open-ended // offen (Ende) // otvorenog kraja'),
      n('öykücü', 'short-story writer // der Kurzgeschichtenautor // pisac kratkih priča|pripovjedač'),
    ],
    s: [
      s('Roman, üç kuşağın anlatısını iç içe geçiriyor.', 'The novel interweaves the narratives of three generations. // Der Roman verflicht drei Generationen. // Roman prepliće pripovijesti triju generacija.', 'anlatısını'),
      s('Film, kahramanın çocukluğuna uzanan bir geriye dönüşle açılıyor.', 'The film opens with a flashback to the hero\'s childhood. // Mit einer Rückblende in die Kindheit. // Film počinje retrospekcijom u junakovo djetinjstvo.', 'geriye dönüşle'),
      s('Hikâyenin doruk noktası, iki kardeşin yıllar sonra karşılaştığı sahne.', 'The story\'s climax is the scene where the two siblings meet after years. // Der Höhepunkt ist die Begegnung. // Vrhunac priče je scena u kojoj se dvoje braće sretne nakon mnogo godina.', 'doruk noktası'),
      s('Yazarın İstanbul tasvirleri neredeyse resim gibi.', 'The author\'s descriptions of Istanbul are almost like paintings. // Die Beschreibungen sind wie Gemälde. // Autorovi opisi Istanbula gotovo su kao slike.', 'tasvirleri'),
      s('Bölümün tamamı, kahramanın uzun bir iç monoloğundan oluşuyor.', 'The whole chapter consists of the protagonist\'s long interior monologue. // Ein langer innerer Monolog. // Cijelo poglavlje sastoji se od dugog unutrašnjeg monologa junaka.', 'iç monoloğundan'),
      s('Sonunda anlatıcının bize yalan söylediğini anlıyoruz; tam bir güvenilmez anlatıcı.', 'In the end we realise the narrator has been lying to us – a true unreliable narrator. // Ein echter unzuverlässiger Erzähler. // Na kraju shvatamo da nam je pripovjedač lagao – pravi nepouzdan pripovjedač.', 'güvenilmez anlatıcı'),
      s('Öykünün açık uçlu sonu okurları ikiye böldü.', 'The story\'s open ending split readers into two camps. // Das offene Ende spaltete die Leser. // Otvoreni kraj priče podijelio je čitaoce.', 'açık uçlu'),
      s('Genç öykücü ilk kitabıyla bir ödül kazandı.', 'The young short-story writer won an award with her first book. // Die junge Autorin gewann einen Preis. // Mlada spisateljica kratkih priča osvojila je nagradu prvom knjigom.', 'öykücü'),
    ],
    x: [
      M('word_matching', [['geriye dönüş', 'flashback // Rückblende // retrospekcija'], ['doruk noktası', 'climax // Höhepunkt // vrhunac'], ['tasvir', 'description // Beschreibung // opis'], ['iç monolog', 'interior monologue // innerer Monolog // unutrašnji monolog'], ['açık uçlu', 'open-ended // offen // otvoren']]),
      M('definition_matching', [['güvenilmez anlatıcı', 'okuru bilerek ya da bilmeyerek yanıltan anlatıcı'], ['geriye dönüş', 'olayların geçmişe dönerek anlatılması'], ['doruk noktası', 'gerilimin en yüksek olduğu an'], ['iç monolog', 'karakterin zihnindeki düşüncelerin doğrudan aktarılması']]),
      C('vocabulary_in_context', 'Öykünün sonu ___; okura "sonra ne oldu?" sorusunu bırakıyor.', ['açık uçlu', 'doruk noktası', 'tasvir'], 0),
      K('word_categorization', [['structure // Aufbau // struktura', ['geriye dönüş', 'doruk noktası']], ['narration technique // Erzähltechnik // tehnika pripovijedanja', ['iç monolog', 'güvenilmez anlatıcı']]]),
      I('vocabulary_recall', 'Turkish for "short-story writer"? // Türkisch für „Kurzgeschichtenautor“? // Turski za „pisac kratkih priča“?', 'öykücü|hikâyeci'),
    ],
  },
  2: {
    i: 'Reading: "The Shepherd Who Lost His Shadow" – a tale written for this course in traditional Turkish style, with -mIş and tale formulas. // Lesen: ein für den Kurs geschriebenes Märchen. // Čitanje: bajka napisana za kurs.',
    v: [
      ph('muradına ermek', 'to attain one\'s wish // seinen Wunsch erfüllt bekommen // ostvariti želju'),
      n('kerevet', 'wooden bench|divan // die Holzbank // drvena klupa|sećija'),
      adj('yiğit', 'brave|valiant (young man) // tapfer|mutig // hrabar|junak'),
      adj('cömert', 'generous // großzügig // darežljiv'),
    ],
    s: [
      s('Yıllarca çalıştıktan sonra sonunda muradına erdi.', 'After years of work she finally attained her wish. // Endlich erfüllte sich ihr Wunsch. // Nakon godina rada konačno je ostvarila želju.', 'muradına erdi'),
      s('Dedem akşamları avludaki kerevete oturup çay içerdi.', 'In the evenings my grandfather would sit on the bench in the courtyard and drink tea. // Er saß auf der Holzbank. // Djed bi uveče sjedio na klupi u avliji i pio čaj.', 'kerevete'),
      s('Masallarda yiğit delikanlılar devlerle savaşır.', 'In tales brave young men fight giants. // Tapfere Burschen kämpfen gegen Riesen. // U bajkama hrabri mladići se bore s divovima.', 'yiğit'),
      s('Komşumuz çok cömert bir insan; kimseyi eli boş göndermez.', 'Our neighbour is a very generous person; he never sends anyone away empty-handed. // Er ist sehr großzügig. // Naš komšija je vrlo darežljiv čovjek; nikoga ne pušta praznih ruku.', 'cömert'),
    ],
    rd: rd('Gölgesini Kaybeden Çoban', 'story',
      '(Bu masal, bu ders için geleneksel masal üslubuyla yazılmıştır.)\n\nEvvel zaman içinde, kalbur saman içinde, develer tellal iken, pireler berber iken, ben anamın beşiğini tıngır mıngır sallar iken, dağların ardında küçük bir köy varmış. Bu köyde Yusuf adında yoksul ama yiğit bir çoban yaşarmış.\n\nYusuf her sabah koyunlarını otlatmaya götürür, akşam da kavalını çalarak köye dönermiş. Bir gün, öğle sıcağında bir çınarın altında uyuyakalmış. Uyandığında bir de bakmış ki gölgesi yok! Güneş tepede parlıyor, koyunların gölgesi yerde duruyormuş; ama Yusuf\'un gölgesinden eser yokmuş.\n\nKorkuyla köye koşmuş. Köylüler onu görünce şaşırmış, kimi gülmüş, kimi "Bu çocuk cinlerle uğraşmış," diye fısıldamış. Yusuf ne yapacağını bilemeden köyün en yaşlı kadını Gülsüm Nine\'ye gitmiş. Gülsüm Nine uzun uzun düşünmüş, sonra şöyle demiş: "Oğul, gölge insanın yükünü taşır. Senin gölgen, yorulup senden kaçmış olmalı. Onu geri istiyorsan, kimsenin taşımak istemediği bir yükü sırtlanman gerek."\n\nYusuf o günden sonra köyün en ağır işlerini üstlenmiş: Dul kadının odununu kesmiş, kör dedenin tarlasını sürmüş, yetim çocuklara kavalıyla masallar çalmış. Ama karşılığında hiçbir şey istememiş. Kırk gün, kırk gece böyle geçmiş.\n\nKırk birinci sabah Yusuf uyanıp güneşe döndüğünde, ayaklarının dibinde eskisinden de uzun, eskisinden de koyu bir gölge görmüş. Meğer gölgesi hiç uzaklara gitmemiş, onu kenardan izliyormuş; ne zaman ki Yusuf başkalarının yükünü taşımaya başlamış, gölge de geri dönmeye karar vermiş.\n\nO günden sonra Yusuf\'a köyde "Gölgeli Yusuf" demişler. Onlar ermiş muradına, biz çıkalım kerevetine. Gökten üç elma düşmüş: biri bana, biri anlatana, biri de dinleyene.',
      null,
      [
        q('main_idea', 'Masalın ana fikri nedir?', ['Başkalarının yükünü karşılıksız taşımak insanı bütünler.', 'Çobanlık zor bir meslektir.', 'Öğle sıcağında uyumak tehlikelidir.'], 0),
        q('specific_information', 'Gülsüm Nine\'ye göre gölge neden kaçmış?', ['Yorulduğu için', 'Güneş çok güçlü olduğu için', 'Yusuf onu sattığı için'], 0),
        q('mc_comprehension', 'Yusuf gölgesini geri kazanmak için ne yapıyor?', ['Köyde kimsenin istemediği ağır işleri karşılıksız yapıyor', 'Bir büyücüye para veriyor', 'Köyden kaçıyor'], 0),
        q('contextual_vocabulary', '"Gölgesinden eser yokmuş" ne demek?', ['Gölgesinin hiçbir izi yokmuş', 'Gölgesi çok uzunmuş', 'Gölgesi yeni yapılmış'], 0),
        q('mc_comprehension', '"Meğer gölgesi hiç uzaklara gitmemiş" cümlesindeki "meğer" neyi gösterir?', ['Sonradan ortaya çıkan, şaşırtıcı bir gerçeği', 'Bir dileği', 'Bir emri'], 0),
        q('true_false', 'Masal, bir halk masalından alıntılanmıştır.', ['Doğru', 'Yanlış'], 1),
      ],
      [['develer tellal iken', 'when camels were town criers (tale formula) // als Kamele Ausrufer waren // kad su deve bile telali'], ['kaval', 'shepherd\'s flute // Hirtenflöte // frula, kaval'], ['uyuyakalmak', 'to fall asleep unintentionally // einschlafen // zaspati'], ['cin', 'jinn, spirit // Dschinn, Geist // džin'], ['sırtlanmak', 'to shoulder, take on one\'s back // schultern // uprtiti'], ['dul', 'widow(ed) // verwitwet // udovica, udovac']]),
    x: [
      C('long_reading', 'Which tense dominates the tale and why? // Welches Tempus und warum? // Koje vrijeme i zašto?', ['-mIş: the narrator tells a story she did not witness // -mIş: nicht erlebt // -mIş: pripovjedač nije svjedok', '-DI: the narrator saw everything // -DI // -DI', '-AcAk: it is a prophecy // Zukunft // budućnost'], 0),
      O('sentence_ordering', 'Put the events in order. // Ordne die Ereignisse. // Poredaj događaje.', 'Yusuf çınarın altında uyuyakalmış. || Uyandığında gölgesinin olmadığını görmüş. || Gülsüm Nine\'den akıl danışmış. || Kırk gün köyün ağır işlerini üstlenmiş. || Gölgesi geri dönmüş.'),
      K('word_categorization', [['opening formula // Anfangsformel // početna formula', ['Evvel zaman içinde', 'kalbur saman içinde']], ['closing formula // Schlussformel // završna formula', ['Onlar ermiş muradına', 'Gökten üç elma düşmüş']]]),
      W('summarization', 'Retell the tale in 60–80 words as if it were a newspaper report (use -DI and neutral style). // Erzähle als Zeitungsbericht. // Prepričaj kao novinski izvještaj.', 60, 80, 'Dağ köylerinden birinde yaşayan çoban Yusuf, bir öğle vakti ağacın altında uyuduktan sonra gölgesini kaybettiğini fark etti. Köylülerin şaşkın tepkileri üzerine köyün en yaşlı kadınına danıştı. Aldığı öğüt doğrultusunda kırk gün boyunca dul ve yaşlıların ağır işlerini karşılıksız üstlendi. Kırk birinci gün gölgesinin geri döndüğü bildirildi. Köylüler o günden bu yana genç çobanı "Gölgeli Yusuf" olarak anıyor.', ['-DI tense // -DI // -DI', 'neutral style // neutral // neutralno']),
    ],
  },
  3: {
    i: 'Grammar: -mIş in tales (distance, hearsay) vs. -DI in memoirs (witnessed); background -(I)yordu, flashback -mIştI, "meğer … -mIş". // Grammatik: -mIş im Märchen, -DI in Memoiren. // Gramatika: -mIş u bajci, -DI u memoarima.',
    v: [
      n('hatırat', 'memoirs // die Memoiren // memoari', { reg: 'formal' }),
      n('otobiyografi', 'autobiography // die Autobiografie // autobiografija'),
      n('menkıbe', 'legend (of a saint)|edifying tale // die Heiligenlegende // legenda (o svecu)|menakib'),
    ],
    s: [
      s('Eski bakanın hatıratı geçen ay yayımlandı.', 'The former minister\'s memoirs were published last month. // Die Memoiren erschienen letzten Monat. // Memoari bivšeg ministra objavljeni su prošlog mjeseca.', 'hatıratı'),
      s('Otobiyografisinde çocukluğunu büyük bir açıklıkla anlatıyor.', 'In his autobiography he describes his childhood with great openness. // Er erzählt offen von seiner Kindheit. // U autobiografiji vrlo otvoreno pripovijeda o djetinjstvu.', 'Otobiyografisinde'),
      s('Bu menkıbeye göre derviş, suyun üstünde yürümüş.', 'According to this legend, the dervish walked on water. // Laut der Legende ging der Derwisch über Wasser. // Prema ovoj legendi, derviš je hodao po vodi.', 'menkıbeye'),
    ],
    g: gn('tr-g-literary-narrative-tenses', '-mIş = the narrator did not witness the events (tales, legends, gossip): Bir varmış, bir yokmuş; bir padişahın üç kızı varmış. -DI = witnessed/confident narration (memoirs, realist fiction): 1974 yazında Ankara\'ya taşındık. Layers inside a -DI narrative: -(I)yordu background (Yağmur yağıyordu), -mIştI earlier past/flashback (O eve yıllar önce bir kez gelmiştim), -Ardı habitual (Her akşam kahveye uğrardı), "meğer … -mIş" sudden realisation (Kapıyı açtım; meğer kimse yokmuş). A -mIş inside a -DI narrative can sound ironic or doubtful: Müdür çok meşgulmüş! // -mIş = nicht erlebt (Märchen, Legenden): Bir varmış, bir yokmuş … -DI = erlebt (Memoiren): 1974 yazında Ankara\'ya taşındık. Schichten: -(I)yordu Hintergrund, -mIştI Rückblende, -Ardı Gewohnheit, „meğer … -mIş“ Erkenntnis. -mIş in -DI-Erzählung = Ironie/Zweifel. // -mIş = pripovjedač nije svjedok (bajke, legende): Bir varmış, bir yokmuş … -DI = doživljeno (memoari): 1974 yazında Ankara\'ya taşındık. Slojevi: -(I)yordu pozadina, -mIştI retrospekcija, -Ardı navika, „meğer … -mIş“ spoznaja. -mIş u -DI pripovijesti = ironija/sumnja.', [
      ['Annem o yıllarda bir terzide çalışıyordu; babam ise askerden yeni dönmüştü.', 'In those years my mother was working at a tailor\'s; my father had just returned from military service. // Meine Mutter arbeitete bei einem Schneider; mein Vater war gerade zurückgekehrt. // Majka je tih godina radila kod krojača; otac se tek bio vratio iz vojske.'],
      ['Kervan şehre vardığında kapılar çoktan kapanmış, nöbetçiler uyuyormuş.', 'When the caravan reached the city, the gates had long been shut and the guards were asleep. // Die Tore waren längst zu. // Kad je karavan stigao u grad, kapije su već odavno bile zatvorene, a stražari su spavali.'],
    ]),
    x: [
      I('sentence_transformation', 'Rewrite as a memoir (-DI): Çocukken her yaz dedemin köyüne gidermişim. → Çocukken her yaz dedemin köyüne … // Als Memoir. // Kao memoar.', 'giderdim|giderdik'),
      Z('multiple_blanks', 'O sabah erkenden ___ (kalkmak, -DI). Dışarıda kar ___ (yağmak, background). Babam çoktan işe ___ (gitmek, flashback).', ['kalktım :: kalktım,kalkmışım,kalkıyordum', 'yağıyordu :: yağıyordu,yağdı,yağmış', 'gitmişti :: gitmişti,gitti,gidiyordu']),
      C('mc_comprehension', '"Patron bugün çok hastaymış; toplantıya gelemezmiş." What does the -mIş suggest here? // Was signalisiert -mIş? // Šta signalizira -mIş?', ['the speaker is reporting – possibly doubting – what she was told // berichtet, evtl. zweifelnd // govornik prenosi, možda sumnja', 'the speaker saw the boss in bed // hat es gesehen // govornik ga je vidio u krevetu', 'it will happen tomorrow // morgen // desit će se sutra'], 0),
      C('correct_sentence_selection', 'Which tale sentence is consistent? // Welcher Satz ist konsistent? // Koja rečenica je dosljedna?', ['Bir varmış bir yokmuş, ormanın kenarında yaşlı bir oduncu yaşarmış.', 'Bir varmış bir yokmuş, ormanın kenarında yaşlı bir oduncu yaşadı.', 'Bir varmış bir yokmuş, ormanın kenarında yaşlı bir oduncu yaşayacak.'], 0),
      K('word_categorization', [['-mIş genre // -mIş-Gattung // žanr -mIş', ['masal', 'menkıbe', 'dedikodu']], ['-DI genre // -DI-Gattung // žanr -DI', ['hatırat', 'otobiyografi', 'tarih kitabı']]]),
    ],
  },
  4: {
    i: 'Listening: a (fictional) storyteller performs a short anecdote at a festival – listen for tense shifts and audience address. // Hören: Ein Erzähler tritt auf. // Slušanje: nastup pripovjedača.',
    v: [
      adj('nefes kesici', 'breathtaking // atemberaubend // koji oduzima dah'),
      adj('uğursuz', 'unlucky|ominous|ill-omened // unheilvoll // baksuzan|zlokoban'),
      n('şehzade', 'prince (son of a sultan) // der Prinz // princ|šehzada'),
    ],
    s: [
      s('Dağın tepesinden manzara gerçekten nefes kesiciydi.', 'The view from the mountaintop was truly breathtaking. // Die Aussicht war atemberaubend. // Pogled s vrha planine bio je zaista nevjerovatan.', 'nefes kesiciydi'),
      s('Bazı insanlar on üç sayısını uğursuz sayar.', 'Some people consider the number thirteen unlucky. // Manche halten die 13 für unheilvoll. // Neki ljudi broj trinaest smatraju baksuznim.', 'uğursuz'),
      s('Masalda şehzade, babasının hastalığına çare aramak için yola çıkar.', 'In the tale the prince sets out to find a cure for his father\'s illness. // Der Prinz sucht ein Heilmittel. // U bajci princ kreće na put da nađe lijek za očevu bolest.', 'şehzade'),
    ],
    x: [
      C('extended_listening', 'What is the twist at the end of the anecdote? // Was ist die Pointe? // Šta je obrt na kraju?', ['the "ghost" was the narrator\'s grandmother looking for her glasses // die Großmutter suchte ihre Brille // „duh“ je bila nana koja je tražila naočale', 'the house burned down // das Haus brannte // kuća je izgorjela', 'it was a real ghost // ein echter Geist // pravi duh'], 0, { a: '(Kurgusal bir anlatıcı performansıdır.) Hanımlar beyler, size başımdan geçen bir olayı anlatayım. Yıl bin dokuz yüz doksan, ben on yaşındayım. Kış, kar, elektrikler kesik. Köydeki eski evimizdeyiz; rüzgâr pencereleri döver dururdu. Gece yarısı uyandım. Bir ses! Tık… tık… tık… Yorganı kafama çekiyorum, nefesimi tutuyorum. Ses yaklaşıyor. Kapı gıcırdıyor, yavaşça aralanıyor ve içeri beyaz bir şey giriyor! Ben bağırıyorum, beyaz şey bağırıyor, köpek havlıyor, bütün ev ayağa kalkıyor… Babam fenerle koştu geldi. Bir de ne görelim: Rahmetli ninem! Beyaz geceliğiyle gözlüğünü arıyormuş. Meğer akşam gözlüğünü benim odamda unutmuş. O geceden sonra bizim evde hayaletlere değil, ninemin gözlüğüne inanır olduk!' }),
      C('mc_comprehension', 'Where does the storyteller switch to the present tense, and why? // Wo und warum Präsens? // Gdje i zašto prezent?', ['at the scary climax, to make it vivid // beim Höhepunkt, für Lebendigkeit // na strašnom vrhuncu, radi živosti', 'at the very beginning only // nur am Anfang // samo na početku', 'never // nie // nikad'], 0, { a: 'Yorganı kafama çekiyorum, nefesimi tutuyorum. Ses yaklaşıyor. Kapı gıcırdıyor, yavaşça aralanıyor ve içeri beyaz bir şey giriyor!' }),
      C('speaker_intention', 'Why does the storyteller say "Gözlüğünü arıyormuş" (-mIş) rather than -DI? // Warum -mIş? // Zašto -mIş?', ['he learned this afterwards – it is information he didn\'t witness // er erfuhr es später // to je saznao naknadno', 'he is lying // er lügt // laže', 'it is a tale formula // Märchenformel // formula bajke'], 0, { a: 'Bir de ne görelim: Rahmetli ninem! Beyaz geceliğiyle gözlüğünü arıyormuş. Meğer akşam gözlüğünü benim odamda unutmuş.' }),
      Z('listen_complete', 'O geceden sonra bizim evde hayaletlere değil, ninemin ___ inanır ___!', ['gözlüğüne :: gözlüğüne,gözlüğünü,gözlüğü', 'olduk :: olduk,olmuşuz,oluyoruz'], null, { a: 'O geceden sonra bizim evde hayaletlere değil, ninemin gözlüğüne inanır olduk!' }),
      I('dictation', 'Write the realisation sentence. // Schreib den Erkenntnissatz. // Napiši rečenicu spoznaje.', 'Meğer akşam gözlüğünü benim odamda unutmuş.|Meğer akşam gözlüğünü benim odamda unutmuş', { a: 'Meğer akşam gözlüğünü benim odamda unutmuş.' }),
    ],
  },
  5: {
    i: 'Writing: a short story with deliberate tense shifts – background, flashback, historic-present climax, -mIş realisation. // Schreiben: Kurzgeschichte mit Tempuswechseln. // Pisanje: kratka priča s promjenama vremena.',
    v: [
      vb('kurgulamak', 'kurguluyorum', 'to construct (a plot)|to plan out|to imagine // konstruieren|ausdenken // osmisliti|konstruisati'),
      n('ikilem', 'dilemma // das Dilemma // dilema'),
      ph('iç çatışma', 'inner conflict // der innere Konflikt // unutrašnji sukob'),
    ],
    s: [
      s('Yazar, romanı tek bir gecede geçecek şekilde kurgulamış.', 'The author constructed the novel so that it takes place in a single night. // Der Roman spielt in einer Nacht. // Autor je roman osmislio tako da se odvija u jednoj noći.', 'kurgulamış'),
      s('Kahraman, ailesi ile kariyeri arasında büyük bir ikilem yaşıyor.', 'The protagonist faces a great dilemma between family and career. // Ein Dilemma zwischen Familie und Karriere. // Junak se nalazi pred velikom dilemom između porodice i karijere.', 'ikilem'),
      s('Öykü, olaylardan çok karakterin iç çatışmasına odaklanıyor.', 'The story focuses more on the character\'s inner conflict than on events. // Fokus auf dem inneren Konflikt. // Priča se više fokusira na unutrašnji sukob lika nego na događaje.', 'iç çatışmasına'),
    ],
    x: [
      O('sentence_ordering', 'Order the micro-story. // Ordne die Mikrogeschichte. // Poredaj mikropriču.', 'İstasyon boştu; son tren çoktan gitmişti. || Bankta oturmuş, telefonuma bakıyordum. || Birden arkamdan bir ses geliyor: "Bu sizin mi?" || Dönüyorum; elinde benim cüzdanım olan küçük bir kız. || Meğer cüzdanım trende düşmüş, o da bütün yol boyunca beni aramış.'),
      K('word_categorization', [['background // Hintergrund // pozadina', ['İstasyon boştu.', 'Telefonuma bakıyordum.']], ['climax (present) // Höhepunkt // vrhunac', ['Birden bir ses geliyor.', 'Dönüyorum.']], ['realisation // Erkenntnis // spoznaja', ['Meğer cüzdanım düşmüş.']]]),
      I('sentence_transformation', 'Make the climax vivid (historic present): Kapıyı açtım ve karşımda onu gördüm. → Kapıyı … // Historisches Präsens. // Historijski prezent.', 'açıyorum ve karşımda onu görüyorum|Kapıyı açıyorum ve karşımda onu görüyorum.'),
      W('essay', 'Write a short story (200–250 words) with the title "Son Tren" or "Unutulan Mektup". Use -(I)yordu for background, -mIştI for a flashback, the historic present for the climax and a "meğer … -mIş" realisation. Give it an open or surprising ending. // Kurzgeschichte (200–250 Wörter). // Kratka priča (200–250 riječi).', 200, 250, 'Unutulan Mektup\n\nKasım sonuydu. Yağmur sabahtan beri dinmeden yağıyor, eski apartmanın merdivenleri nemden kokuyordu. Elif, annesinin evini boşaltmak için üç gündür oradaydı. Annesi bu evde kırk yıl yaşamış, hiçbir şeyi atmamıştı.\n\nÇocukken bu evden kaçmak için neler yapmıştı… On yedi yaşında bir gece, tek bir çantayla İstanbul\'a gitmiş, ardına bile bakmamıştı. Annesiyle sonraki yıllarda yalnızca bayramlarda, kısa ve soğuk telefon konuşmalarıyla görüşmüşlerdi.\n\nÜçüncü günün akşamı dolabın en üst rafındaki bir kutuyu indiriyor. Kutunun içinde düzenle sıralanmış, hiç postalanmamış onlarca zarf var. Hepsinin üzerinde kendi adı yazıyor. İlk zarfı titreyen elleriyle açıyor ve okumaya başlıyor: "Kızım, bugün yine kapıyı her çalışında sen geldin sandım…"\n\nMeğer annesi yirmi yıl boyunca ona her ay bir mektup yazmış, ama hiçbirini gönderememiş. Belki gururundan, belki de korkusundan.\n\nElif o gece mektupların hepsini okudu. Sabah olduğunda yağmur dinmişti. Kutuyu kolunun altına aldı, evin anahtarını cebine koydu ve emlakçıyı arayıp evi satmaktan vazgeçtiğini söyledi.\n\nPeki o evde ne yapacaktı? Bunu henüz kendisi de bilmiyordu.', ['tense layers // Tempusschichten // slojevi vremena', 'historic present climax // Präsens-Höhepunkt // vrhunac u prezentu', 'meğer … -mIş', 'ending // Ende // kraj'], { rubric: ['grammar', 'coherence', 'vocabulary', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: two students in a literature seminar analyse a narrator – who tells the story, how reliable is she, and what do the tenses reveal? // Dialog: einen Erzähler analysieren. // Dijalog: analiza pripovjedača.',
    v: [
      n('ironi', 'irony // die Ironie // ironija'),
      adj('taraflı', 'biased|partial // parteiisch // pristrasan'),
      vb('yanıltmak', 'yanıltıyorum', 'to mislead // irreführen // zavesti|dovesti u zabludu'),
    ],
    s: [
      s('Yazar, bürokrasiyi ince bir ironiyle eleştiriyor.', 'The author criticises bureaucracy with subtle irony. // Mit feiner Ironie. // Autor kritikuje birokratiju suptilnom ironijom.', 'ironiyle'),
      s('Anlatıcı olaylara çok taraflı bakıyor; hep kendini haklı çıkarıyor.', 'The narrator views events in a very biased way; she always justifies herself. // Die Erzählerin ist sehr parteiisch. // Pripovjedačica na događaje gleda vrlo pristrasno; uvijek sebe opravdava.', 'taraflı'),
      s('Fragman bizi yanıltmış; film hiç de komedi değilmiş.', 'The trailer misled us; the film wasn\'t a comedy at all. // Der Trailer hat uns getäuscht. // Najava nas je zavela; film uopće nije bio komedija.', 'yanıltmış'),
    ],
    d: dl('Anlatıcıya güvenebilir miyiz? // Können wir der Erzählerin trauen? // Možemo li vjerovati pripovjedačici?', 'Fictional: Ece and Tarık discuss a short story (also fictional) for their seminar. // Fiktiv: Seminargespräch. // Izmišljeno: razgovor na seminaru.', [
      ['Ece', 'Öykünün anlatıcısı yaşlı bir kadın; kocasının ölümünü anlatıyor. İlk okumada çok üzüldüm ama ikinci okumada bir şey dikkatimi çekti.', 'The narrator of the story is an old woman telling of her husband\'s death. On first reading I was very sad, but on the second reading something caught my attention. // Beim zweiten Lesen fiel mir etwas auf. // Pripovjedačica priče je starica koja priča o muževljevoj smrti. Pri prvom čitanju bila sam jako tužna, ali pri drugom mi je nešto zapelo za oko.'],
      ['Tarık', 'Zamanlar mı? Ben de fark ettim. Kendi yaptıklarını hep -DI ile anlatıyor: "Ona çorba yaptım, ilaçlarını verdim." Ama kocasıyla ilgili her şey -mIş ile: "Gece geç saatte dışarı çıkmış, kimseye haber vermemiş."', 'The tenses? I noticed too. She always tells her own actions with -DI: "I made him soup, I gave him his medicine." But everything about her husband is with -mIş: "He apparently went out late at night, told no one." // Ihre Taten mit -DI, seine mit -mIş. // Vremena? I ja sam primijetio. Svoje postupke uvijek priča s -DI, a sve o mužu s -mIş.'],
      ['Ece', 'Aynen. Sanki onun hayatına dair her şeyi başkalarından duymuş gibi. Kırk yıllık eşinden bu kadar uzak durması bence bilinçli bir mesafe.', 'Exactly. As if she had heard everything about his life from others. Keeping such distance from her husband of forty years seems to me a deliberate distance. // Eine bewusste Distanz. // Upravo tako. Kao da je sve o njegovom životu čula od drugih. Mislim da je ta distanca prema mužu od četrdeset godina svjesna.'],
      ['Tarık', 'Ya da bir şeyi gizliyor. Son sayfada "Meğer o gece kapıyı ben kilitlemişim," diyor. Bu cümle bütün öyküyü değiştiriyor. Güvenilmez bir anlatıcı olabilir.', 'Or she is hiding something. On the last page she says, "It turns out I was the one who locked the door that night." That sentence changes the whole story. She may be an unreliable narrator. // Der letzte Satz ändert alles. // Ili nešto krije. Na zadnjoj stranici kaže: „Ispostavilo se da sam ja te noći zaključala vrata.“ Ta rečenica mijenja cijelu priču.'],
      ['Ece', 'Ama dikkat et, orada da -mIş kullanıyor, kendi eylemi için! Yani o anı kendisi bile tam hatırlamıyor ya da hatırlamak istemiyor.', 'But note: there too she uses -mIş, for her own action! So she herself doesn\'t fully remember that moment – or doesn\'t want to. // Sogar für ihre eigene Handlung -mIş! // Ali pazi, i tu koristi -mIş za vlastiti postupak!'],
      ['Tarık', 'Harika bir gözlem. Sunumda bunu merkeze koyalım: Yazar, okuru yanıltmak için değil, anlatıcının iç çatışmasını göstermek için zamanlarla oynuyor.', 'Great observation. Let\'s make that the centre of our presentation: the author plays with tenses not to mislead the reader but to show the narrator\'s inner conflict. // Tempus zeigt den inneren Konflikt. // Odlično zapažanje. Stavimo to u središte prezentacije.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What pattern do the students notice? // Welches Muster? // Koji obrazac?', ['-DI for her own actions, -mIş for her husband\'s // -DI für sich, -mIş für ihn // -DI za sebe, -mIş za muža', 'only present tense // nur Präsens // samo prezent', 'only future tense // nur Futur // samo futur'], 0),
      C('dialogue_comprehension', 'Why is "Meğer o gece kapıyı ben kilitlemişim" so striking? // Warum so auffällig? // Zašto je upečatljivo?', ['she uses -mIş for her own action, suggesting repression or uncertainty // -mIş für eigene Tat // -mIş za vlastiti postupak', 'it is the first sentence // erster Satz // prva rečenica', 'it is a quotation // Zitat // citat'], 0),
      C('speaker_intention', 'Tarık\'s final remark mainly… // Tarıks letzte Bemerkung … // Tarıkova posljednja primjedba…', ['proposes a thesis for their presentation // schlägt eine These vor // predlaže tezu za prezentaciju', 'ends the friendship // beendet die Freundschaft // prekida prijateljstvo', 'criticises Ece // kritisiert Ece // kritikuje Ece'], 0),
      M('word_matching', [['ironi', 'irony // Ironie // ironija'], ['taraflı', 'biased // parteiisch // pristrasan'], ['yanıltmak', 'to mislead // irreführen // zavesti'], ['mesafe', 'distance // Distanz // distanca']]),
      W('open_question', 'Choose a narrator from a book or film you know. Is he/she reliable? Explain in 80–100 Turkish words, referring to how the story is told. // Ist der Erzähler zuverlässig? // Je li pripovjedač pouzdan?', 80, 100, 'Ivo Andrić\'in "Prokleta avlija" adlı eserinde olaylar katmanlı bir anlatımla aktarılır: Bir anlatıcı, başka birinden duyduğu hikâyeyi, o da bir başkasından duyduğunu anlatır. Bu yüzden okur, hiçbir zaman olayların "gerçek" hâlini doğrudan görmez. Bence bu anlatıcılar kötü niyetli oldukları için değil, her biri hikâyeye kendi korkularını ve yorumlarını kattığı için tam güvenilir değildir. Yazar, bu yapıyla bize gerçeğin her zaman birinin anlatısı içinden geldiğini hatırlatıyor.', ['narrator identified // Erzähler benannt // pripovjedač naveden', 'reasoning about narration // Begründung // obrazloženje']),
    ],
  },
  7: {
    i: 'Grammar: the historic present (and aorist) for vividness – when to switch, how to switch back. // Grammatik: historisches Präsens. // Gramatika: historijski prezent.',
    v: [
      n('canlılık', 'liveliness|vividness // die Lebendigkeit // živost'),
      v('birdenbire', 'adverb', 'suddenly|all of a sudden // plötzlich // iznenada|odjednom'),
      adj('anlık', 'momentary|instantaneous // augenblicklich // trenutni'),
    ],
    s: [
      s('Şimdiki zaman kullanımı, anlatıya büyük bir canlılık katıyor.', 'Using the present tense adds great vividness to the narrative. // Das Präsens macht die Erzählung lebendig. // Upotreba prezenta daje pripovijesti veliku živost.', 'canlılık'),
      s('Birdenbire ışıklar söndü ve salon karanlığa gömüldü.', 'Suddenly the lights went out and the hall was plunged into darkness. // Plötzlich ging das Licht aus. // Odjednom su se svjetla ugasila i dvorana je utonula u mrak.', 'Birdenbire'),
      s('Bu anlık bir karar değildi; aylardır düşünüyordum.', 'It wasn\'t a split-second decision; I\'d been thinking about it for months. // Keine spontane Entscheidung. // To nije bila trenutna odluka; mjesecima sam razmišljao o tome.', 'anlık'),
    ],
    g: gn('tr-g-literary-narrative-tenses', 'Historic present: inside a past narrative (-DI/-mIş), switch to -(I)yor for the key moment to make it feel immediate: Eve döndüm. Kapıyı açıyorum, ışık yanmıyor, içeriden bir ses geliyor… Signals: birdenbire, tam o sırada, bir de bakıyorum ki. The aorist (-Ir) can do the same in a more literary, rhythmic way: Kapı açılır, içeri bir yabancı girer. Switch back to -DI for the aftermath or commentary: Sonradan öğrendim ki… Don\'t switch randomly; one vivid block is stronger than constant switching. Also common in news headlines and summaries of films/books: Kahraman köyüne döner ve … // Historisches Präsens: In einer Vergangenheitserzählung für den Schlüsselmoment zu -(I)yor wechseln. Signale: birdenbire, tam o sırada, bir de bakıyorum ki. Aorist (-Ir) literarischer: Kapı açılır, içeri bir yabancı girer. Danach zurück zu -DI. Nicht wahllos wechseln. Auch in Schlagzeilen und Inhaltsangaben. // Historijski prezent: u prošloj pripovijesti za ključni trenutak preći na -(I)yor. Signali: birdenbire, tam o sırada, bir de bakıyorum ki. Aorist (-Ir) knjiškiji: Kapı açılır, içeri bir yabancı girer. Poslije se vratiti na -DI. Ne mijenjati nasumično. I u naslovima i sažecima filmova/knjiga.', [
      ['Sınav salonuna girdim, yerime oturdum. Kâğıdı çeviriyorum ve ilk soruyu okuyorum: hiçbir şey bilmiyorum!', 'I entered the exam hall and sat down. I turn the paper over and read the first question: I know nothing! // Ich drehe das Blatt um … ich weiß nichts! // Ušao sam u salu i sjeo. Okrećem papir i čitam prvo pitanje: ništa ne znam!'],
      ['Film, genç bir öğretmenin uzak bir köye atanmasıyla başlar; öğretmen ilk gün okulun kapısını kilitli bulur.', 'The film begins with a young teacher being posted to a remote village; on the first day the teacher finds the school door locked. // Inhaltsangabe im Präsens. // Film počinje dolaskom mlade učiteljice u udaljeno selo.'],
    ]),
    x: [
      I('sentence_transformation', 'Turn the climax into historic present: Tam o sırada telefon çaldı ve ekranda onun adını gördüm. → Tam o sırada telefon … // Präsens. // Prezent.', 'çalıyor ve ekranda onun adını görüyorum|Tam o sırada telefon çalıyor ve ekranda onun adını görüyorum.'),
      C('correct_sentence_selection', 'Which film summary uses the conventional tense? // Welche Inhaltsangabe? // Koji sažetak?', ['Kahraman yıllar sonra köyüne döner ve evinin yıkıldığını görür.', 'Kahraman yıllar sonra köyüne dönecek ve evinin yıkıldığını görecek.', 'Kahraman yıllar sonra köyüne dönmüştü ve evinin yıkıldığını görmüştü.'], 0),
      Z('fill_blank', 'Yürüyordum. ___ arkamdan biri adımı seslendi.', ['Birdenbire :: Birdenbire,Anlık,Canlılık']),
      C('mc_comprehension', 'Where is the historic present most effective? // Wo am wirksamsten? // Gdje je najdjelotvorniji?', ['at the climax // am Höhepunkt // na vrhuncu', 'in the background description // im Hintergrund // u opisu pozadine', 'in the conclusion // im Schluss // u zaključku'], 0),
      O('word_ordering', 'Build the vivid sentence. // Bilde den Satz. // Složi rečenicu.', 'Kapıyı açıyorum ve karşımda onu görüyorum'),
    ],
  },
  8: {
    i: 'Culture: the Book of Dede Korkut – Oghuz epic tales, the wise bard Dede Korkut and his kopuz. // Kultur: das Buch des Dede Korkut. // Kultura: Knjiga Dede Korkuta.',
    v: [
      n('ozan', 'bard|minstrel // der Barde // pjesnik-pjevač|ozan'),
      n('kopuz', 'kopuz (old Turkic string instrument) // die Kopuz (Laute) // kopuz (stari turski žičani instrument)'),
      n('alp', 'hero|warrior (old Turkic) // der Held (alttürk.) // junak|ratnik (staroturski)', { reg: 'literary' }),
      n('efsane', 'legend // die Legende|Sage // legenda'),
    ],
    s: [
      s('Eski Türk boylarında ozanlar destanları sazla söylerdi.', 'Among the old Turkic tribes bards sang epics with an instrument. // Barden sangen Epen. // Kod starih turskih plemena ozani su pjevali epove uz instrument.', 'ozanlar'),
      s('Müzede yüzyıllar önceki kopuzlara benzeyen bir çalgı sergileniyor.', 'An instrument resembling the kopuz of centuries ago is on display in the museum. // Ein kopuzähnliches Instrument. // U muzeju je izložen instrument nalik kopuzu od prije više stoljeća.', 'kopuzlara'),
      s('Destanda alpler, boyu korumak için canlarını ortaya koyar.', 'In the epic the heroes risk their lives to protect the tribe. // Die Helden riskieren ihr Leben. // U epu junaci stavljaju život na kocku da zaštite pleme.', 'alpler'),
      s('Bu göl hakkında anlatılan efsaneye göre, dibinde bir köy yatıyormuş.', 'According to the legend told about this lake, a village lies at its bottom. // Laut der Legende liegt ein Dorf am Grund. // Prema legendi o ovom jezeru, na njegovom dnu leži selo.', 'efsaneye'),
    ],
    c: 'The Book of Dede Korkut (Kitab-ı Dede Korkut) is the best-known epic of the Oghuz Turks, shared as heritage by Türkiye, Azerbaijan and Turkmenistan. It is a collection of twelve tales (each called a boy) about the heroes (alp) of the Oghuz tribes – among them Deli Dumrul, who challenges Azrael, the angel of death; Bamsı Beyrek, who returns after sixteen years of captivity; and Basat, who defeats the one-eyed giant Tepegöz, a figure often compared to the Cyclops of Greek myth. The tales mix prose and rhythmic poetic passages and were long transmitted orally before being written down; the two best-known manuscripts are kept in Dresden and in the Vatican. Dede Korkut himself is a wise old bard (ozan) who appears at the end of the stories, plays the kopuz, names the heroes and gives his blessing. The language of the written text is older Turkish (e.g. "gelüben" for "gelip"), so modern readers usually use simplified editions. In 2018 UNESCO added the heritage of Dede Korkut – its epic culture, folk tales and music – to its list of the intangible cultural heritage of humanity, in a joint nomination by Azerbaijan, Kazakhstan and Türkiye. For tense practice, notice that retellings of these stories typically use -mIş, like folk tales. Bosnian readers may compare the oral epic tradition of the Bosniak epic songs (e.g. the epics sung with the gusle). // Das Buch des Dede Korkut ist das bekannteste Epos der Oghusen, gemeinsames Erbe der Türkei, Aserbaidschans und Turkmenistans: zwölf Erzählungen (boy) über Helden (alp), darunter Deli Dumrul, der den Todesengel Azrael herausfordert, Bamsı Beyrek, der nach sechzehn Jahren Gefangenschaft zurückkehrt, und Basat, der den einäugigen Riesen Tepegöz besiegt (oft mit dem Zyklopen verglichen). Prosa und rhythmische Verse; lange mündlich überliefert; die bekanntesten Handschriften liegen in Dresden und im Vatikan. Dede Korkut ist ein weiser Barde, der am Ende erscheint, die Kopuz spielt, Helden benennt und segnet. 2018 nahm die UNESCO das Erbe des Dede Korkut (gemeinsame Nominierung Aserbaidschan, Kasachstan, Türkei) ins immaterielle Kulturerbe auf. Nacherzählungen verwenden typischerweise -mIş. Bosnische Leser können an die Tradition der bosniakischen epischen Lieder denken. // Knjiga Dede Korkuta najpoznatiji je ep oguskih Turaka, zajedničko naslijeđe Turske, Azerbejdžana i Turkmenistana: dvanaest priča (boy) o junacima (alp), među njima Deli Dumrul koji izaziva meleka smrti Azraila, Bamsı Beyrek koji se vraća nakon šesnaest godina zarobljeništva i Basat koji pobjeđuje jednookog diva Tepegöza (često poređenog s Kiklopom). Proza i ritmični stihovi; dugo usmeno prenošen; najpoznatiji rukopisi čuvaju se u Dresdenu i Vatikanu. Dede Korkut je mudri ozan koji se javlja na kraju, svira kopuz, daje imena junacima i blagosilja. UNESCO je 2018. uvrstio naslijeđe Dede Korkuta (zajednička nominacija Azerbejdžana, Kazahstana i Turske) na listu nematerijalne baštine. Prepričavanja obično koriste -mIş. Bosanski čitaoci mogu se sjetiti tradicije bošnjačkih epskih pjesama.',
    x: [
      C('specific_information', 'Who defeats Tepegöz? // Wer besiegt Tepegöz? // Ko pobjeđuje Tepegöza?', ['Basat', 'Deli Dumrul', 'Dede Korkut'], 0),
      C('mc_comprehension', 'What is Dede Korkut\'s role in the stories? // Welche Rolle? // Koja je njegova uloga?', ['a wise bard who names heroes and gives blessings // weiser Barde // mudri ozan', 'the main warrior // Hauptkrieger // glavni ratnik', 'the villain // Bösewicht // zlikovac'], 0),
      C('true_false', 'The Book of Dede Korkut contains twelve tales. // Zwölf Erzählungen. // Dvanaest priča.', TF, 0),
      M('word_matching', [['Deli Dumrul', 'challenges the angel of death // fordert den Todesengel heraus // izaziva meleka smrti'], ['Bamsı Beyrek', 'returns after long captivity // kehrt aus Gefangenschaft zurück // vraća se iz zarobljeništva'], ['Tepegöz', 'one-eyed giant // einäugiger Riese // jednooki div'], ['kopuz', 'string instrument // Saiteninstrument // žičani instrument']]),
      W('open_question', 'Retell (in 70–90 words, using -mIş) a legend or epic hero from your own culture. // Erzähle eine Legende mit -mIş. // Prepričaj legendu s -mIş.', 70, 90, 'Bu ders için uydurduğum bir efsaneye göre, çok eskiden Neretva nehrinin iki yakasında yaşayan insanlar birbirine ulaşamazmış. Nehir çok hırçınmış; yapılan her köprüyü sel götürürmüş. Sonunda genç bir usta, gece gündüz çalışarak taştan, tek kemerli bir köprü kurmuş. Köprü yıllarca dimdik ayakta kalmış, iki yakayı birbirine bağlamış. Halk da bu köprüye bakarak, insanların ancak sabır ve emekle birleşebileceğini söylermiş.', ['-mIş tense // -mIş // -mIş', 'legend structure // Legendenaufbau // struktura legende']),
    ],
  },
  9: {
    i: 'Speaking: telling a tale aloud with opening and closing formulas, -mIş narration, voices and a vivid climax. // Sprechen: ein Märchen erzählen. // Govor: pričanje bajke.',
    v: [
      n('peri', 'fairy // die Fee // vila'),
      n('cadı', 'witch // die Hexe // vještica'),
      adj('sihirli', 'magic|magical // magisch|Zauber- // čarobni'),
    ],
    s: [
      s('Masalda iyi kalpli bir peri, kıza üç dilek hakkı vermiş.', 'In the tale a kind-hearted fairy gave the girl three wishes. // Eine Fee gewährte drei Wünsche. // U bajci je dobra vila djevojci dala tri želje.', 'peri'),
      s('Çocuklar cadı kılığına girip kapı kapı dolaştı.', 'The children dressed up as witches and went from door to door. // Die Kinder verkleideten sich als Hexen. // Djeca su se prerušila u vještice i išla od vrata do vrata.', 'cadı'),
      s('Sihirli bir değnekle her şeyi değiştirebileceğini sanıyordu.', 'He thought he could change everything with a magic wand. // Mit einem Zauberstab. // Mislio je da sve može promijeniti čarobnim štapićem.', 'Sihirli'),
    ],
    x: [
      P('presentation', { q: 'Tell a short tale (about 2 minutes) to children: use an opening formula, -mIş throughout, at least two character voices, a historic-present climax and a closing formula. // Erzähle ein Märchen. // Ispričaj bajku.', m: 'Bir varmış, bir yokmuş. Evvel zaman içinde, uzak bir ormanın kenarında Elif adında küçük bir kız yaşarmış. Elif\'in en büyük dileği, gökyüzündeki yıldızlara dokunmakmış. Bir gece penceresine sihirli bir kuş konmuş ve "Benimle gelirsen, yıldızlara götürürüm," demiş. Elif hiç düşünmeden kuşun sırtına binmiş. Uçmuşlar, uçmuşlar… Birden bulutların arasından kara bir cadı çıkıyor! "O yıldızlar benim!" diye bağırıyor ve önlerini kesiyor. Elif korkmuyor; cebinden annesinin ona verdiği küçük aynayı çıkarıp cadıya tutuyor. Cadı aynadaki kendi yüzünü görünce utanıyor ve kaçıp gidiyor. Elif o gece yıldızlara dokunmuş, sabah da yatağında gülümseyerek uyanmış. Onlar ermiş muradına, biz çıkalım kerevetine!', e: ['Bir varmış', 'yaşarmış', 'Birden', 'çıkıyor', 'kerevetine'] }),
      P('read_aloud', { t: 'Evvel zaman içinde, kalbur saman içinde, develer tellal iken, pireler berber iken…' }),
      C('appropriate_response', 'A child interrupts: "Cadı gerçek mi?" Best answer that keeps the tale going? // Ein Kind unterbricht. // Dijete prekida.', ['Masallarda gerçek, ama bizim dünyamızda değil. Hadi bakalım Elif ne yapmış!', 'Evet, ormanda yaşıyor, dikkat et!', 'Bilmiyorum, masal bitti.'], 0),
      R('guided_conversation', 'A friend asks you to tell a story from your childhood. Tell it with -DI and -(I)yordu, add one -mIş for something you only learned later, and react to their questions. // Erzähle eine Kindheitsgeschichte. // Ispričaj priču iz djetinjstva.', [
        ['Arkadaş', 'Çocukluğundan hiç unutmadığın bir olayı anlatsana.', 'Tell me about something from your childhood you\'ve never forgotten. // Erzähl mir etwas aus deiner Kindheit. // Ispričaj mi nešto iz djetinjstva što nikad nisi zaboravio.'],
        ['Sen', '…', true],
        ['Arkadaş', 'Vay! Peki bunu sonradan kimden öğrendin?', 'Wow! And who did you find that out from later? // Von wem hast du das erfahren? // Vau! A od koga si to kasnije saznao?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: narrative vocabulary, -mIş vs. -DI, flashback, historic present, Dede Korkut. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Her masal bir yalanla başlar, bir gerçekle biter.', 'Every tale begins with a lie and ends with a truth. // Jedes Märchen beginnt mit einer Lüge und endet mit einer Wahrheit. // Svaka bajka počinje lažju, a završava istinom.', 'biter'),
    ],
    x: [
      Z('multiple_blanks', 'Bir varmış, bir yokmuş; bir köyde yaşlı bir kadın ___. · Kapıyı açtım; meğer kimse ___. · O sabah kar ___ (background).', ['yaşarmış :: yaşarmış,yaşadı,yaşıyor', 'yokmuş :: yokmuş,yoktu,yok', 'yağıyordu :: yağıyordu,yağmış,yağacak']),
      M('word_matching', [['hatırat', 'memoirs // Memoiren // memoari'], ['ozan', 'bard // Barde // ozan'], ['ikilem', 'dilemma // Dilemma // dilema'], ['uğursuz', 'ill-omened // unheilvoll // baksuzan'], ['menkıbe', 'saint\'s legend // Heiligenlegende // legenda o svecu']]),
      C('reverse_translation', 'It turned out the letter had been in my pocket all along. // Es stellte sich heraus … // Ispostavilo se da je pismo sve vrijeme bilo u mom džepu.', ['Meğer mektup baştan beri cebimdeymiş.', 'Meğer mektup baştan beri cebimdeydi mi.', 'Mektup baştan beri cebimde olacak.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Her masal bir yalanla başlar, bir gerçekle biter.|Her masal bir yalanla başlar bir gerçekle biter.', { a: 'Her masal bir yalanla başlar, bir gerçekle biter.' }),
      C('listen_select', 'Which genre is this? // Welche Gattung? // Koji žanr?', ['a memoir // Memoiren // memoari', 'a fairy tale // Märchen // bajka', 'a legend // Legende // legenda'], 0, { a: 'Ankara\'ya taşındığımızda sekiz yaşındaydım. Babam yeni bir işe başlamıştı ve annem her akşam pencerenin önünde onu beklerdi.' }),
      W('essay', 'Write a 150–180 word analysis of how tense is used in a story or film you know (or in "Gölgesini Kaybeden Çoban" from this chapter). Name at least three tense functions and quote one example for each. // Analyse des Tempusgebrauchs. // Analiza upotrebe vremena.', 150, 180, 'Bu bölümde okuduğumuz "Gölgesini Kaybeden Çoban" masalı, Türkçede anlatı zamanlarının nasıl işlev gördüğünü açıkça gösteriyor.\n\nMasalın temel zamanı, duyulan geçmiş zaman olan -mIş\'tır: "Bu köyde Yusuf adında yoksul ama yiğit bir çoban yaşarmış." Bu zaman, anlatıcının olaylara tanık olmadığını, onları kuşaktan kuşağa aktarılan bir hikâye olarak sunduğunu gösterir ve okuru zamansız bir masal dünyasına taşır.\n\nİkinci önemli işlev, geniş zamanın hikâye kipiyle birleşerek alışkanlık bildirmesidir: Yusuf "akşam da kavalını çalarak köye dönermiş." Bu yapı, kahramanın sıradan gününü, yani olaydan önceki düzeni çizer.\n\nÜçüncü olarak "meğer … -mIş" yapısı dikkat çekiyor: "Meğer gölgesi hiç uzaklara gitmemiş, onu kenardan izliyormuş." Bu cümle, hem kahramanın hem de okurun sonradan fark ettiği şaşırtıcı bir gerçeği ortaya koyuyor.\n\nSonuç olarak masalda zamanlar yalnızca olayların ne zaman olduğunu değil, anlatıcının olaylara mesafesini ve okurda uyandırılmak istenen duyguyu da belirliyor.', ['three functions // drei Funktionen // tri funkcije', 'examples quoted // Beispiele zitiert // navedeni primjeri', 'conclusion // Schluss // zaključak'], { rubric: ['structure', 'grammar', 'vocabulary', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
