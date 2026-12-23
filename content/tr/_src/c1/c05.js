const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c05 — Devrik Cümle ve Vurgu (stylistic-word-order). Column and dialogue are fictional; poems in l07/l09 were written for the course; Garip facts in REVIEW_NOTES.
const ch = {
  1: {
    i: 'Style terms: inverted sentence, regular sentence, predicate, subject, complement, sentence element, syntax, focus. // Stilbegriffe. // Stilski termini.',
    r: 'vurgu uslup tonlama yalin',
    v: [
      ph('devrik cümle', 'inverted sentence (verb not final) // invertierter Satz // inverzna rečenica'),
      ph('kurallı cümle', 'regular sentence (verb final) // Satz mit Endstellung // pravilna rečenica (glagol na kraju)'),
      n('yüklem', 'predicate // das Prädikat // predikat'),
      n('özne', 'subject (grammar) // das Subjekt // subjekat'),
      n('tümleç', 'complement|adverbial (grammar) // die Ergänzung // dopuna|priloška odredba', { reg: 'technical' }),
      n('öge', 'element (of a sentence) // das Satzglied // rečenični dio'),
      ph('söz dizimi', 'syntax // die Syntax // sintaksa'),
      n('odak', 'focus // der Fokus // fokus'),
    ],
    s: [
      s('Şarkı sözlerinde devrik cümlelere çok sık rastlanır.', 'Inverted sentences are very common in song lyrics. // In Liedtexten sind invertierte Sätze häufig. // U tekstovima pjesama inverzne rečenice su vrlo česte.', 'devrik cümlelere'),
      s('Resmî yazışmalarda kurallı cümle tercih edilir.', 'In official correspondence regular (verb-final) sentences are preferred. // In offiziellen Schreiben bevorzugt man Endstellung. // U službenoj prepisci preferiraju se pravilne rečenice.', 'kurallı cümle'),
      s('Türkçede yüklem genellikle cümlenin sonunda yer alır.', 'In Turkish the predicate usually comes at the end of the sentence. // Das Prädikat steht meist am Ende. // U turskom je predikat obično na kraju rečenice.', 'yüklem'),
      s('Bu cümlenin öznesi gizli; fiilin ekinden anlıyoruz.', 'This sentence\'s subject is implicit; we understand it from the verb ending. // Das Subjekt ist implizit. // Subjekat ove rečenice je skriven; razumijemo ga iz glagolskog nastavka.', 'öznesi'),
      s('Zarf tümleci, eylemin nasıl, ne zaman ya da nerede yapıldığını gösterir.', 'The adverbial complement shows how, when or where the action happens. // Die Adverbialergänzung zeigt wie, wann, wo. // Priloška odredba pokazuje kako, kada ili gdje se radnja vrši.', 'tümleci'),
      s('Cümlenin ögelerini bulmak için önce yüklemi belirleyin.', 'To find the sentence elements, first identify the predicate. // Zuerst das Prädikat bestimmen. // Da biste našli rečenične dijelove, prvo odredite predikat.', 'ögelerini'),
      s('Türkçenin söz dizimi, Boşnakçanınkinden çok daha katıdır.', 'Turkish syntax is much more rigid than Bosnian syntax. // Die türkische Syntax ist viel strenger. // Turska sintaksa je mnogo kruća od bosanske.', 'söz dizimi'),
      s('Cümlenin odağı, yüklemden hemen önceki ögedir.', 'The focus of the sentence is the element right before the predicate. // Der Fokus steht direkt vor dem Prädikat. // Fokus rečenice je dio neposredno ispred predikata.', 'odağı'),
    ],
    x: [
      M('word_matching', [['yüklem', 'predicate // Prädikat // predikat'], ['özne', 'subject // Subjekt // subjekat'], ['tümleç', 'complement // Ergänzung // dopuna'], ['söz dizimi', 'syntax // Syntax // sintaksa'], ['odak', 'focus // Fokus // fokus']]),
      K('word_categorization', [['kurallı cümle', ['Annem dün bize geldi.', 'Bu kitabı çok sevdim.']], ['devrik cümle', ['Geldi annem dün bize.', 'Çok sevdim bu kitabı.']]]),
      C('mc_comprehension', 'In "Kitabı dün Ali aldı", what is the focus? // Was ist der Fokus? // Šta je fokus?', ['Ali', 'kitabı', 'dün'], 0),
      C('antonym_selection', 'Opposite of "devrik cümle"? // Gegenteil? // Suprotno?', ['kurallı cümle', 'yüklem', 'söz dizimi'], 0),
      I('vocabulary_recall', 'Turkish grammatical term for "predicate"? // Türkischer Begriff für „Prädikat“? // Turski termin za „predikat“?', 'yüklem'),
    ],
  },
  2: {
    i: 'Reading: a (fictional) newspaper column written in a chatty, spoken style – full of inverted sentences. // Lesen: eine fiktive Kolumne im Plauderton. // Čitanje: izmišljena kolumna u razgovornom stilu.',
    v: [
      adj('laubali', 'over-familiar|cheeky // plump-vertraulich // familijaran|drzak'),
      adj('içten', 'sincere|heartfelt // aufrichtig|herzlich // iskren|srdačan'),
      n('içtenlik', 'sincerity // die Aufrichtigkeit // iskrenost'),
      ph('gündelik dil', 'everyday language // die Alltagssprache // svakodnevni jezik'),
    ],
    s: [
      s('Yeni çalışanın müdürle bu kadar laubali konuşması herkesi şaşırttı.', 'Everyone was surprised that the new employee spoke so familiarly with the manager. // Alle waren überrascht, wie plump er mit dem Chef sprach. // Sve je iznenadilo što novi zaposlenik tako familijarno razgovara s direktorom.', 'laubali'),
      s('Mektubundaki içten sözler beni çok duygulandırdı.', 'The heartfelt words in your letter moved me deeply. // Deine herzlichen Worte haben mich berührt. // Iskrene riječi u tvom pismu jako su me dirnule.', 'içten'),
      s('Yazarın en büyük gücü içtenliği.', 'The writer\'s greatest strength is her sincerity. // Ihre größte Stärke ist ihre Aufrichtigkeit. // Najveća snaga ove spisateljice je njena iskrenost.', 'içtenliği'),
      s('Köşe yazarı, ağır konuları gündelik dille anlatmayı seviyor.', 'The columnist likes to explain heavy topics in everyday language. // Er erklärt schwere Themen in Alltagssprache. // Kolumnista voli teške teme objašnjavati svakodnevnim jezikom.', 'gündelik dille'),
    ],
    rd: rd('Köşe yazısı: Vapurda bir sabah', 'essay',
      'VAPURDA BİR SABAH\n(Bu kurgusal bir köşe yazısıdır. Yazar ve olaylar ders için uydurulmuştur.)\n\nBindim yine sabah vapuruna. Yağmur yağıyor, martılar her zamanki gibi simit peşinde. Oturdum cam kenarına, çayımı aldım, başladım insanları izlemeye.\n\nKarşımda bir genç kız var, elinde kalın bir kitap. Okumuyor ama, biliyor musunuz? Pencereden bakıyor durmadan. Belki sınavı vardır bugün, belki ilk iş günüdür. Bilemem tabii. Ama o yüzündeki telaşı tanıyorum ben. Yirmi yıl önce aynı vapurda, aynı telaşla giderdim ilk işime.\n\nArkada iki emekli tartışıyor. Konu ne mi? Futbol değil, şaşırmayın: domates fiyatları! Biri diyor ki pazarda daha ucuz, öbürü diyor ki markette daha temiz. Kazanan yok bu tartışmada, kaybeden de yok. Sadece iki eski dost, her sabah aynı vapurda aynı tartışmayı yapıyor; galiba bunun adı arkadaşlık.\n\nSiz de fark ettiniz mi, telefonlar bu vapurda biraz daha az çıkıyor ceplerden. Deniz bırakmıyor herhâlde. Ya da çay. Bilmiyorum.\n\nİndim Karaköy\'de. Yağmur dinmiş. Gün başlıyor işte, yeniden. Ve ben, kırk yıllık İstanbullu, hâlâ şaşırıyorum bu şehre: Bu kadar kalabalıkta bu kadar küçük hikâyeye nasıl yer var, anlamıyorum.',
      null,
      [
        q('main_idea', 'Yazının asıl konusu nedir?', ['Vapurdaki sıradan insanların küçük hikâyeleri ve şehre duyulan sevgi', 'İstanbul\'da ulaşım sorunları', 'Domates fiyatlarının artışı'], 0),
        q('mc_comprehension', 'Yazar genç kızın telaşını neden tanıyor?', ['Kendisi de yıllar önce aynı telaşla işe gidiyordu', 'Kızın annesini tanıyor', 'Kız ona sınavını anlattı'], 0),
        q('specific_information', 'İki emekli ne hakkında tartışıyor?', ['Domates fiyatları', 'Futbol', 'Hava durumu'], 0),
        q('mc_comprehension', 'Yazarın "galiba bunun adı arkadaşlık" sözüyle anlatmak istediği nedir?', ['Tekrarlanan küçük tartışmaların bir dostluk biçimi olduğu', 'Emeklilerin birbirinden hoşlanmadığı', 'Tartışmanın bir kazananı olduğu'], 0),
        q('true_false', 'Yazar metni resmî, akademik bir üslupla yazmıştır.', ['Doğru', 'Yanlış'], 1),
        q('contextual_vocabulary', '"Yağmur dinmiş" ifadesinde "dinmek" ne anlama geliyor?', ['Durmak, kesilmek', 'Artmak', 'Başlamak'], 0),
      ],
      [['martı', 'seagull // Möwe // galeb'], ['telaş', 'flurry|nervous hurry // Hektik|Aufregung // užurbanost|nervoza'], ['dinmek', 'to stop (rain, pain) // aufhören (Regen) // prestati (kiša)'], ['şaşırmak (-A)', 'to be amazed (at) // staunen (über) // čuditi se']]),
    x: [
      I('sentence_transformation', 'Rewrite the first sentence in regular (verb-final) order: Bindim yine sabah vapuruna. → … // In Endstellung umschreiben. // Prepiši s glagolom na kraju.', 'Yine sabah vapuruna bindim.|Sabah yine vapura bindim.|Yine sabah vapuruna bindim'),
      C('long_reading', 'Why does the columnist use so many inverted sentences? // Warum so viele invertierte Sätze? // Zašto toliko inverzija?', ['to create an intimate, spoken, conversational tone // für einen vertraulichen Plauderton // za prisan, razgovorni ton', 'because the newspaper requires it // weil die Zeitung es verlangt // jer novine to traže', 'to sound academic // um akademisch zu klingen // da zvuči akademski'], 0),
      K('word_categorization', [['inverted in the column // invertiert // invertirano', ['Bindim yine sabah vapuruna.', 'İndim Karaköy\'de.', 'Kazanan yok bu tartışmada.']], ['regular // regulär // pravilno', ['Yağmur dinmiş.', 'Arkada iki emekli tartışıyor.']]]),
      W('description', 'Write a short column paragraph (90–120 words) about a daily journey (bus, tram, walk) in the same chatty style: at least four inverted sentences, one question to the reader, and one small observation about people. // Kolumnenabsatz im Plauderton (90–120 Wörter). // Pasus kolumne u razgovornom tonu (90–120 riječi).', 90, 120, 'Bindim sabah tramvaya, yine tıklım tıklım. Tutundum bir köşeye, başladım etrafa bakmaya. Yanımda bir dede var, torununa bir masal anlatıyor fısıltıyla. Dinliyor çocuk, gözleri kocaman. Siz hiç tramvayda masal dinlediniz mi? Ben dinledim bugün, gizlice tabii. Masalda bir ayı varmış, bal yerine kitap seviyormuş. Güldüm içimden. Kapıya yakın bir genç, kulaklığıyla dünyadan kopmuş, ritim tutuyor ayağıyla. Herkes kendi hikâyesinde. İndim Baščaršija\'da, yürüdüm biraz. Düşündüm ki şehir dediğimiz şey, belki de bu küçük hikâyelerin toplamı.', ['four inverted sentences // vier Inversionen // četiri inverzije', 'question to reader // Leserfrage // pitanje čitaocu', 'observation // Beobachtung // zapažanje'], { rubric: ['task', 'vocabulary', 'coherence'] }),
    ],
  },
  3: {
    i: 'Grammar: emphasis and order – the focus position before the verb, post-verbal background, and how stress follows. // Grammatik: Betonung und Wortstellung. // Gramatika: naglasak i red riječi.',
    v: [
      v('kendiliğinden', 'adverb', 'spontaneously|by itself // von selbst|spontan // sam od sebe|spontano'),
      ph('konuşma dili', 'spoken language // die gesprochene Sprache // govorni jezik'),
      ph('yazı dili', 'written language // die Schriftsprache // pisani jezik'),
    ],
    s: [
      s('Kapı kendiliğinden açıldı, hepimiz irkildik.', 'The door opened by itself; we all flinched. // Die Tür ging von selbst auf. // Vrata su se sama otvorila, svi smo se trgnuli.', 'kendiliğinden'),
      s('Konuşma dilinde devrik cümleler çok doğaldır.', 'Inverted sentences are very natural in spoken language. // In der gesprochenen Sprache sind sie natürlich. // U govornom jeziku inverzne rečenice su sasvim prirodne.', 'Konuşma dilinde'),
      s('Yazı dilinde aynı cümle biraz özensiz görünebilir.', 'In the written language the same sentence may look a bit careless. // In der Schriftsprache wirkt das nachlässig. // U pisanom jeziku ista rečenica može izgledati malo nemarno.', 'Yazı dilinde'),
    ],
    g: gn('tr-g-stylistic-word-order', 'Turkish word order is "free" but every position has a job. 1) Topic first: what we talk about (often already known): Bu kitabı… 2) Focus immediately before the verb: new, contrasted or questioned information; the sentence stress falls here: Bu kitabı bana ANNEM verdi (not my father). 3) Question words and answers take the focus slot: Kim geldi? – Ayşe geldi. 4) Post-verbal zone: background, afterthought, emotional colouring; never focus, never stressed: Geldi mi Ayşe? / Çok güzeldi film. / Söyledim ben sana! 5) Negation and mI: the element before mI is questioned: Ayşe mi geldi? (was it Ayşe?) vs. Ayşe geldi mi? (did Ayşe come?). 6) Register: inversion is natural in speech, chat, songs, columns and poetry; avoid it in academic, legal and official texts. // Die Wortstellung ist „frei“, aber jede Position hat eine Funktion. 1) Topik zuerst. 2) Fokus direkt vor dem Verb; dort liegt der Satzakzent: Bu kitabı bana ANNEM verdi. 3) Fragewörter und Antworten besetzen den Fokusplatz. 4) Nach dem Verb: Hintergrund, Nachtrag, Emotion; nie Fokus. 5) mI fragt das Element davor: Ayşe mi geldi? vs. Ayşe geldi mi? 6) Inversion in Rede, Chat, Liedern, Kolumnen, Lyrik; nicht in Fach-, Rechts- und Amtstexten. // Red riječi je „slobodan“, ali svako mjesto ima funkciju. 1) Tema na početku. 2) Fokus neposredno ispred glagola; tu je rečenični naglasak: Bu kitabı bana ANNEM verdi. 3) Upitne riječi i odgovori zauzimaju mjesto fokusa. 4) Iza glagola: pozadina, naknadna misao, emocija; nikad fokus. 5) mI pita za dio ispred sebe: Ayşe mi geldi? vs. Ayşe geldi mi? 6) Inverzija u govoru, ćaskanju, pjesmama, kolumnama, poeziji; ne u naučnim, pravnim i službenim tekstovima.', [
      ['Bu haberi bana dün akşam komşumuz verdi.', 'It was our neighbour who gave me this news last night. // Unser Nachbar hat mir das gestern erzählt. // Ovu vijest mi je sinoć dao naš komšija.'],
      ['Söyledim ben sana, dinlemedin!', 'I told you so, but you didn\'t listen! // Ich hab\'s dir gesagt! // Rekao sam ti ja, nisi slušao!'],
    ]),
    x: [
      M('word_matching', [['Ayşe mi geldi?', 'Was it Ayşe who came? // War es Ayşe? // Je li to Ayşe došla?'], ['Ayşe geldi mi?', 'Did Ayşe come? // Ist Ayşe gekommen? // Je li Ayşe došla?'], ['Geldi mi Ayşe?', 'Did she come, Ayşe? (Ayşe known) // Ist sie gekommen, die Ayşe? // Je li došla, Ayşe?']]),
      O('word_ordering', 'Answer "Bu fotoğrafı kim çekti?" – focus on "my brother". // Fokus auf „mein Bruder“. // Fokus na „moj brat“.', 'Bu fotoğrafı ağabeyim çekti.'),
      C('correct_sentence_selection', 'Which sentence puts contrastive emphasis on "Pazartesi" (not Tuesday)? // Welcher Satz betont „Pazartesi“? // Koja rečenica naglašava „Pazartesi“?', ['Toplantıyı pazartesi yapacağız, salı değil.', 'Pazartesi toplantıyı yapacağız salı değil.', 'Yapacağız toplantıyı pazartesi.'], 0),
      I('sentence_transformation', 'Make the sentence emotional with a post-verbal subject: Ben bu şehri çok seviyorum. → Çok seviyorum … // Emotional nachgestellt. // Emotivno s inverzijom.', 'Çok seviyorum ben bu şehri.|Çok seviyorum bu şehri ben.|Çok seviyorum bu şehri.'),
      C('tense_selection', 'Which order is NOT possible as an answer to "Ne zaman geldin?" // Welche Antwort ist unmöglich? // Koji odgovor nije moguć?', ['Geldim dün.', 'Dün geldim.', 'Ben dün geldim.'], 0),
    ],
  },
  4: {
    i: 'Listening: everyday inverted sentences – short overheard exchanges at a market, at home and on the phone. // Hören: alltägliche Inversionen. // Slušanje: svakodnevne inverzije.',
    rr: 'agzindan-kacirmak',
    rr: 'kulak-misafiri-olmak',
    v: [
      ph('lafın gelişi', 'just a manner of speaking // nur so dahergesagt // tek tako rečeno'),
    ],
    s: [
      s('Sürpriz partiyi ağzından kaçırdı, her şey bozuldu.', 'He let slip about the surprise party and everything was spoiled. // Er hat sich verplappert. // Izlanuo se o zabavi iznenađenja i sve je propalo.', 'ağzından kaçırdı'),
      s('Kızma, lafın gelişi söyledim, öyle demek istemedim.', 'Don\'t be angry, it was just a manner of speaking; I didn\'t mean it. // Das war nur so dahergesagt. // Nemoj se ljutiti, tek tako sam rekao, nisam to mislio.', 'lafın gelişi'),
      s('Otobüste iki kişinin konuşmasına istemeden kulak misafiri oldum.', 'On the bus I accidentally overheard two people\'s conversation. // Im Bus hörte ich zufällig mit. // U autobusu sam nehotice čula razgovor dvoje ljudi.', 'kulak misafiri oldum'),
    ],
    x: [
      C('dialogue_comprehension', 'Market scene: why does the customer say "Pahalı ama bu domatesler"? // Warum sagt die Kundin das? // Zašto kupac to kaže?', ['to complain about the price while the tomatoes are known // um sich über den Preis zu beschweren // da se požali na cijenu', 'to praise the seller // um zu loben // da pohvali prodavca', 'to ask where the tomatoes are // um nach Tomaten zu fragen // da pita gdje je paradajz'], 0, { a: 'Müşteri: Pahalı ama bu domatesler, abi. Satıcı: Pahalı mı? Köy domatesi bunlar abla, tadına bak bir. Müşteri: Bakarım tabii. Ver bir kilo, ama seçerek ver.' }),
      C('listen_select', 'Phone call: what is the speaker annoyed about? // Worüber ärgert sie sich? // Šta je ljuti?', ['her son hasn\'t called for a week // ihr Sohn ruft nicht an // sin se nije javio sedmicu dana', 'the phone is broken // Telefon kaputt // telefon je pokvaren', 'the weather // das Wetter // vrijeme'], 0, { a: 'Anne: Nerelerdesin sen oğlum? Bir haftadır aramıyorsun. Merak ettim seni! Unuttun mu anneni yoksa?' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Bir haftadır aramıyorsun, merak ettim seni!|Bir haftadır aramıyorsun. Merak ettim seni!', { a: 'Bir haftadır aramıyorsun, merak ettim seni!' }),
      M('listen_match', [['Geldi mi baban?', 'the father is known, the question is about arriving // Vater bekannt // otac je poznat'], ['Çok güzel olmuş bu yemek.', 'compliment, food already in front of them // Kompliment // kompliment'], ['Gitme sakın!', 'strong emotional warning // starke Warnung // snažno upozorenje']], { a: 'Geldi mi baban? Çok güzel olmuş bu yemek. Gitme sakın!' }),
      C('speaker_intention', '"Söyledim ben sana!" – the speaker… // Die Sprecherin … // Govornica…', ['reproaches the listener for not listening // macht einen Vorwurf // prigovara sagovorniku', 'gives new information // gibt neue Info // daje novu informaciju', 'asks a question // fragt etwas // postavlja pitanje'], 0, { a: 'Söyledim ben sana, o arabayı alma diye! Dinlemedin.' }),
    ],
  },
  5: {
    i: 'Writing: rewriting for emphasis – moving the focus, using inversion only where the register allows it. // Schreiben: umschreiben für Betonung. // Pisanje: preformulisanje radi naglaska.',
    v: [
      n('çarpıcılık', 'striking quality|impact // die Eindringlichkeit // upečatljivost'),
      ph('ön plana almak', 'to foreground // in den Vordergrund rücken // staviti u prvi plan'),
      ph('cümle başı', 'beginning of the sentence // der Satzanfang // početak rečenice'),
    ],
    s: [
      s('Reklam metninin çarpıcılığı kısa cümlelerinden geliyor.', 'The ad copy\'s impact comes from its short sentences. // Die Eindringlichkeit kommt von kurzen Sätzen. // Upečatljivost reklamnog teksta dolazi od kratkih rečenica.', 'çarpıcılığı'),
      s('Yazar, kahramanın yalnızlığını ön plana almak için diyalogları azaltmış.', 'To foreground the hero\'s loneliness, the author reduced the dialogue. // Um die Einsamkeit hervorzuheben, kürzte sie die Dialoge. // Da bi stavio u prvi plan junakovu usamljenost, autor je smanjio dijaloge.', 'ön plana almak'),
      s('Cümle başında bağlaç kullanmak yanlış değildir.', 'Using a conjunction at the beginning of a sentence isn\'t wrong. // Konjunktion am Satzanfang ist nicht falsch. // Upotreba veznika na početku rečenice nije pogrešna.', 'Cümle başında'),
    ],
    x: [
      I('sentence_transformation', 'Focus on "üç yıl" (it took THREE YEARS): Bu romanı yazmak bana üç yıl sürdü → Bu romanı yazmak … // Fokus auf „üç yıl“. // Fokus na „üç yıl“.', 'Bu romanı yazmak tam üç yılımı aldı.|Bu romanı yazmak üç yılımı aldı.|Bu romanı yazmak bana tam üç yıl sürdü.'),
      C('scenario_decision', 'You are writing (a) an Instagram post and (b) a job application. Where is "Çok sevdim bu şehri!" appropriate? // Wo passt die Inversion? // Gdje paše inverzija?', ['in the Instagram post only // nur im Post // samo u objavi', 'in both // in beiden // u oba', 'in the job application only // nur in der Bewerbung // samo u prijavi'], 0),
      W('text_correction', 'Rewrite this flat paragraph from a travel blog so that it is more vivid (60–80 words): use two inverted sentences, one focus shift and one very short sentence. Original: "Mostar\'a sabah erken geldik. Köprüyü gördük. Köprü çok güzeldi. Gençler köprüden atladı. Biz çok korktuk." // Lebendiger umschreiben. // Prepiši živopisnije.', 60, 80, 'Mostar\'a sabahın köründe vardık. Daha şehir uyanmamıştı. Ve işte karşımızdaydı köprü! Güzeldi, inanılmaz güzeldi. Taşları güneşte bal rengindeydi. Biraz sonra bir genç çıktı korkuluğun üstüne. Kalabalık sustu. Atladı! Neretva\'nın yeşil sularına bir ok gibi daldı. Biz mi? Biz nefesimizi tutmuştuk, ellerimiz buz gibi. Korkmuştuk, itiraf edeyim.', ['two inversions // zwei Inversionen // dvije inverzije', 'focus shift // Fokusverschiebung // pomak fokusa', 'short sentence // kurzer Satz // kratka rečenica'], { rubric: ['vocabulary', 'structure', 'task'] }),
      K('word_categorization', [['inversion fits // Inversion passt // inverzija paše', ['bir şarkı sözü', 'arkadaşa mesaj', 'sohbet havasında köşe yazısı']], ['avoid inversion // Inversion vermeiden // izbjegavati inverziju', ['dilekçe', 'bilimsel makale', 'sözleşme']]]),
    ],
  },
  6: {
    i: 'Dialogue: correcting a misunderstanding with contrastive emphasis – "No, it was ME who…" (fictional flatmates). // Dialog: ein Missverständnis mit Kontrastbetonung korrigieren (fiktiv). // Dijalog: ispravljanje nesporazuma kontrastnim naglaskom (izmišljeno).',
    v: [
      v('bilakis', 'adverb', 'on the contrary // im Gegenteil // naprotiv', { reg: 'formal' }),
      v('tersine', 'adverb', 'on the contrary|conversely // im Gegenteil|umgekehrt // naprotiv|obrnuto'),
      ph('asıl mesele', 'the real issue // das eigentliche Problem // pravo pitanje|suština'),
    ],
    s: [
      s('Yorgun değilim; bilakis, enerjim tavan yaptı.', 'I\'m not tired; on the contrary, my energy has hit the roof. // Im Gegenteil, ich bin voller Energie. // Nisam umoran; naprotiv, energija mi je na vrhuncu.', 'bilakis'),
      s('Fiyatlar düşmedi, tersine son ayda arttı.', 'Prices didn\'t fall; on the contrary, they rose last month. // Im Gegenteil, sie stiegen. // Cijene nisu pale, naprotiv, prošlog mjeseca su porasle.', 'tersine'),
      s('Asıl mesele para değil, zaman.', 'The real issue isn\'t money, it\'s time. // Das eigentliche Problem ist die Zeit. // Pravo pitanje nije novac, nego vrijeme.', 'Asıl mesele'),
    ],
    d: dl('Karşıtlık vurgusu // Kontrastbetonung // Kontrastni naglasak', 'Fictional: flatmates Kerem and Adnan argue about who forgot to pay the electricity bill. // Fiktiv: Mitbewohner streiten über die Stromrechnung. // Izmišljeno: cimeri se svađaju oko računa za struju.', [
      ['Kerem', 'Elektrik kesilmiş! Faturayı yine sen unuttun herhâlde.', 'The electricity\'s been cut off! You probably forgot the bill again. // Du hast die Rechnung wohl wieder vergessen. // Isključili su struju! Ti si opet vjerovatno zaboravio račun.'],
      ['Adnan', 'Ben mi unuttum? Faturayı bu ay SEN ödeyecektin, hatırlasana. Ben geçen ay ödedim.', 'Did I forget? YOU were supposed to pay the bill this month, remember. I paid last month. // DU wolltest diesen Monat zahlen. // Ja sam zaboravio? TI si ovog mjeseca trebao platiti račun, sjeti se. Ja sam platio prošli mjesec.'],
      ['Kerem', 'Hayır, geçen ay ben ödedim, çünkü sen tatildeydin. Bu ay sıra sende.', 'No, I paid last month because you were on holiday. This month it\'s your turn. // Ich habe letzten Monat gezahlt. // Ne, prošli mjesec sam ja platio, jer si ti bio na odmoru. Ovog mjeseca si ti na redu.'],
      ['Adnan', 'Tatile ben değil, kardeşim gitti! Ben buradaydım. Bak, dekont var telefonumda.', 'It wasn\'t me who went on holiday, it was my brother! I was here. Look, the receipt is on my phone. // Nicht ich, mein Bruder war im Urlaub! // Nisam ja išao na odmor, nego moj brat! Ja sam bio ovdje. Vidi, potvrda mi je u telefonu.'],
      ['Kerem', '(Bakarak) Hmm… Haklısın. Geçen ay sen ödemişsin. Özür dilerim. Ama asıl mesele başka: Faturalar neden hâlâ otomatik ödenmiyor?', '(Looking) Hmm… You\'re right. You paid last month. Sorry. But the real issue is something else: why are the bills still not paid automatically? // Du hast recht, sorry. Das eigentliche Problem … // (Gledajući) Hmm… U pravu si. Ti si platio prošli mjesec. Izvini. Ali pravo pitanje je nešto drugo: zašto se računi još ne plaćaju automatski?'],
      ['Adnan', 'İşte buna katılıyorum. Otomatik ödeme talimatını hemen şimdi verelim, mum ışığında!', 'That\'s what I agree with. Let\'s set up a direct debit right now – by candlelight! // Machen wir gleich einen Dauerauftrag – bei Kerzenlicht! // S tim se slažem. Hajde da odmah sad uključimo trajni nalog – uz svijeću!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Who actually went on holiday last month? // Wer war wirklich im Urlaub? // Ko je zaista bio na odmoru?', ['Adnan\'s brother // Adnans Bruder // Adnanov brat', 'Adnan // Adnan // Adnan', 'Kerem // Kerem // Kerem'], 0),
      C('dialogue_comprehension', 'Which sentence corrects WHO did something by placing the correct person before the verb? // Welcher Satz korrigiert die Person? // Koja rečenica ispravlja osobu?', ['Tatile ben değil, kardeşim gitti!', 'Bak, dekont var telefonumda.', 'Ben buradaydım.'], 0),
      I('sentence_transformation', 'Correct the misunderstanding with contrast: (Someone says: "Ayşe kekini yaktı.") – No, MEHMET burnt the cake. → Keki Ayşe değil, … // Korrigiere mit Kontrast. // Ispravi kontrastom.', 'Keki Ayşe değil, Mehmet yaktı.'),
      Z('fill_blank', 'Toplantı salı değil, ___ yapılacak. (Wednesday) · Ben değil, ___ aradı. (she)', ['çarşamba :: çarşamba,çarşambayı,çarşambadan', 'o :: o,onu,onun']),
      R('roleplay', 'A colleague wrongly blames you for a mistake in a report. Correct them politely using contrastive word order, then turn to the real issue. // Korrigiere höflich mit Kontraststellung. // Ljubazno ispravi kontrastnim redom riječi.', [
        ['Meslektaş', 'Rapordaki rakamları sen yanlış girmişsin, müdür çok kızdı.', 'You entered the figures in the report wrongly; the manager is very angry. // Du hast die Zahlen falsch eingetragen. // Ti si pogrešno unio brojke u izvještaj, direktor je jako ljut.'],
        ['Sen', '…', true],
        ['Meslektaş', 'Öyle mi? Ben de seni sanıyordum. Peki şimdi ne yapalım?', 'Really? I thought it was you. So what do we do now? // Ich dachte, du warst es. // Zar? Mislio sam da si ti. Pa šta sad da radimo?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: inversion in poetry – rhythm, rhyme and emphasis. (The poem lines in this lesson were written for the course.) // Grammatik: Inversion in der Lyrik. // Gramatika: inverzija u poeziji.',
    rr: 'serbest-siir',
    v: [
      n('ahenk', 'harmony|euphony // der Wohlklang|die Harmonie // sklad|blagozvučnost'),
      n('uyak', 'rhyme // der Reim // rima'),
      n('mısra', 'line of verse // der Vers // stih', { n: 'Synonym of dize (Öz Türkçe). // Synonym von dize. // Sinonim za dize.' }),
    ],
    s: [
      s('Şiirin ahengi, sesli okunduğunda daha iyi anlaşılıyor.', 'The poem\'s euphony is better understood when it\'s read aloud. // Der Wohlklang zeigt sich beim Vorlesen. // Sklad pjesme bolje se razumije kad se čita naglas.', 'ahengi'),
      s('Halk şiirinde uyak çoğu zaman mısra sonundaki seslerle kurulur.', 'In folk poetry rhyme is usually built with the sounds at the end of the line. // Der Reim entsteht am Versende. // U narodnoj poeziji rima se najčešće gradi glasovima na kraju stiha.', 'uyak'),
      s('İlk mısra bütün şiirin havasını belirliyor.', 'The first line sets the mood of the whole poem. // Der erste Vers bestimmt die Stimmung. // Prvi stih određuje atmosferu cijele pjesme.', 'mısra'),
      s('Serbest şiirde ölçü ve uyak zorunlu değildir.', 'In free verse metre and rhyme are not compulsory. // Im freien Vers sind Metrum und Reim nicht Pflicht. // U slobodnom stihu metar i rima nisu obavezni.', 'Serbest şiirde'),
    ],
    g: gn('tr-g-stylistic-word-order', 'Why poets invert. 1) Rhyme: the word that must rhyme is moved to the end of the line: Gece indi şehre usulca / Sustu sokaklar bir bir, yorgunca. 2) Rhythm and metre: a line may need a certain number of syllables (hece ölçüsü) or a stress pattern. 3) Emphasis and emotion: a post-verbal element lingers in the reader\'s ear: Bekliyorum seni, her akşam. 4) Imitating speech: from the 1940s many poets (e.g. the Garip movement) brought the rhythm of everyday talk into poetry, and inversion is a natural part of spoken Turkish. 5) Reading tip: to understand an inverted line, put it back into SOV order first, then ask what the poet gains by the inversion. (Example lines here were written for the course.) // Warum Dichter invertieren. 1) Reim: das Reimwort ans Versende. 2) Rhythmus und Metrum (Silbenzahl). 3) Betonung/Emotion: Nachgestelltes klingt nach: Bekliyorum seni, her akşam. 4) Nachahmung der Alltagssprache (z. B. Garip-Bewegung). 5) Lesetipp: erst in SOV zurückstellen, dann fragen, was die Inversion leistet. (Beispielverse für den Kurs geschrieben.) // Zašto pjesnici koriste inverziju. 1) Rima: riječ koja se rimuje ide na kraj stiha. 2) Ritam i metar (broj slogova). 3) Naglasak/emocija: ono iza glagola odzvanja: Bekliyorum seni, her akşam. 4) Oponašanje govora (npr. pokret Garip). 5) Savjet: prvo vratiti u SOV red, pa pitati šta inverzija dobija. (Primjeri stihova napisani su za kurs.)', [
      ['Bekliyorum seni, her akşam, aynı köşede.', 'I wait for you, every evening, on the same corner. // Ich warte auf dich, jeden Abend, an derselben Ecke. // Čekam te, svake večeri, na istom uglu.'],
      ['Sustu sokaklar bir bir, yorgunca.', 'The streets fell silent one by one, wearily. // Die Straßen verstummten, müde. // Ulice su utihnule jedna po jedna, umorno.'],
    ]),
    x: [
      I('sentence_transformation', 'Put the poetic line into neutral SOV order: Bekliyorum seni her akşam aynı köşede. → … // In SOV-Stellung. // U SOV red.', 'Seni her akşam aynı köşede bekliyorum.|Her akşam aynı köşede seni bekliyorum.|Her akşam seni aynı köşede bekliyorum.'),
      C('mc_comprehension', 'Why might a poet write "Sustu sokaklar bir bir, yorgunca" instead of "Sokaklar bir bir yorgunca sustu"? // Warum diese Stellung? // Zašto ovaj red?', ['to end on a rhyme and let the mood word linger // für Reim und Nachklang // zbog rime i odjeka', 'because it is grammatically required // grammatisch nötig // gramatički je obavezno', 'to sound more academic // akademischer // akademskije'], 0),
      M('word_matching', [['ahenk', 'harmony // Wohlklang // sklad'], ['uyak', 'rhyme // Reim // rima'], ['mısra', 'line of verse // Vers // stih'], ['serbest şiir', 'free verse // freier Vers // slobodni stih']]),
      O('word_ordering', 'Make a poetic line ending in "deniz" (inverted). // Poetischer Vers, endet auf „deniz“. // Pjesnički stih koji završava s „deniz“.', 'Uyuyor şehir, uyanık bir tek deniz.'),
      W('story', 'Write a short poem of 6–8 lines (free verse) about your city at night. Use at least three inverted lines and explain in one Turkish sentence at the end why you chose one inversion. // Kurzes Gedicht (6–8 Zeilen). // Kratka pjesma (6–8 stihova).', 30, 70, 'Uyudu Saraybosna, yavaş yavaş.\nYanıyor bir tek fırının ışığı.\nKoşuyor Miljacka, kimseye bakmadan.\nBekliyor köprüler, sabahı.\nDüşüyor bir yaprak, sessizce,\nve ben dinliyorum şehri, penceremde.\n\nAçıklama: "Bekliyor köprüler, sabahı" mısrasında "sabahı"yı sona aldım, çünkü beklenen şeyin okurun kulağında kalmasını istedim.', ['three inversions // drei Inversionen // tri inverzije', 'imagery // Bildsprache // slikovitost', 'one explanation // Erklärung // objašnjenje'], { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Culture: the Garip movement – poetry in the language of the street. // Kultur: die Garip-Bewegung. // Kultura: pokret Garip.',
    v: [
      n('akım', 'movement|current (in art) // die Strömung (Kunst) // pravac|struja'),
      adj('şiirsel', 'poetic // poetisch // poetski'),
      adj('süslü', 'ornate|decorated // verziert|blumig // kićen|ukrašen'),
      adj('sıradan', 'ordinary|commonplace // gewöhnlich // običan|svakodnevan'),
    ],
    s: [
      s('Bu akım, sanatın halka yakın olması gerektiğini savunuyordu.', 'This movement argued that art should be close to ordinary people. // Diese Strömung forderte volksnahe Kunst. // Ovaj pravac zagovarao je da umjetnost treba biti bliska narodu.', 'akım'),
      s('Filmin bazı sahneleri neredeyse şiirsel bir hava taşıyor.', 'Some scenes of the film have an almost poetic atmosphere. // Manche Szenen wirken fast poetisch. // Neke scene filma imaju gotovo poetsku atmosferu.', 'şiirsel'),
      s('Eski divan şiirinin süslü dili bugün çoğu okura zor geliyor.', 'The ornate language of old divan poetry is hard for most readers today. // Die blumige Sprache ist heute schwer. // Kićen jezik stare divanske poezije danas je težak većini čitalaca.', 'süslü'),
      s('Şair, sıradan insanların sıradan günlerini anlatıyordu.', 'The poet wrote about ordinary people\'s ordinary days. // Der Dichter beschrieb gewöhnliche Tage. // Pjesnik je pisao o običnim danima običnih ljudi.', 'sıradan'),
    ],
    c: 'In 1941 three young poets – Orhan Veli Kanık, Oktay Rifat and Melih Cevdet Anday – published a joint collection called Garip ("Strange"), and its preface became a manifesto. They rejected the ornate vocabulary, fixed metres and rhyme schemes of older poetry and wanted to write about ordinary people and everyday life in plain, spoken Turkish, often with humour and irony. Their short, conversational lines, full of inverted sentences, shocked many readers at the time and were sometimes dismissed as "not poetry". Today the movement (also called Birinci Yeni, the "First New") is seen as a turning point of modern Turkish poetry, and Orhan Veli in particular is widely read and quoted; the opening line of one of his best-known poems, "İstanbul\'u dinliyorum, gözlerim kapalı", is a famous example of a post-verbal phrase creating intimacy. In the 1950s a later group known as İkinci Yeni ("Second New") reacted against this plainness with more abstract, image-heavy poetry. For learners, Garip-style poems are a good bridge into literature: the vocabulary is everyday, but the word order and irony are typically Turkish. // 1941 veröffentlichten Orhan Veli Kanık, Oktay Rifat und Melih Cevdet Anday den gemeinsamen Band Garip („Seltsam“); das Vorwort wurde zum Manifest. Sie lehnten blumige Sprache, feste Metren und Reimschemata ab und schrieben in schlichter Alltagssprache, oft mit Humor und Ironie, über gewöhnliche Menschen. Die kurzen, gesprächsnahen Verse voller Inversionen schockierten damals viele. Heute gilt die Bewegung (auch Birinci Yeni, „Erstes Neues“) als Wendepunkt der modernen türkischen Lyrik; Orhan Veli wird viel gelesen – die Anfangszeile „İstanbul\'u dinliyorum, gözlerim kapalı“ ist ein berühmtes Beispiel für nachgestellte Vertraulichkeit. In den 1950ern reagierte die İkinci Yeni („Zweites Neues“) mit abstrakterer, bildreicher Lyrik. Für Lernende sind Garip-Gedichte eine gute Brücke zur Literatur. // Godine 1941. Orhan Veli Kanık, Oktay Rifat i Melih Cevdet Anday objavili su zajedničku zbirku Garip („Čudno“), čiji je predgovor postao manifest. Odbacili su kićen jezik, stalne metre i sheme rime te pisali jednostavnim govornim turskim, često s humorom i ironijom, o običnim ljudima. Kratki, razgovorni stihovi puni inverzija tada su mnoge šokirali. Danas se pokret (i Birinci Yeni, „Prvo novo“) smatra prekretnicom moderne turske poezije; Orhana Velija mnogo čitaju – početni stih „İstanbul\'u dinliyorum, gözlerim kapalı“ poznat je primjer prisnosti koju stvara dio iza glagola. Pedesetih je İkinci Yeni („Drugo novo“) reagovao apstraktnijom, slikovitijom poezijom. Za učenike su pjesme u stilu Garipa dobar most prema književnosti.',
    x: [
      C('mc_comprehension', 'What did the Garip poets reject? // Was lehnten sie ab? // Šta su odbacili?', ['ornate vocabulary, fixed metres and rhyme schemes // blumige Sprache, feste Metren, Reimschemata // kićen jezik, stalne metre i rimu', 'everyday language // Alltagssprache // svakodnevni jezik', 'humour // Humor // humor'], 0),
      M('word_matching', [['Garip', '1941'], ['Birinci Yeni', 'gündelik dil, ironi'], ['İkinci Yeni', 'soyut, imgeli şiir']]),
      C('true_false', 'The Garip movement is also called "İkinci Yeni". // Auch „İkinci Yeni“ genannt. // Zove se i „İkinci Yeni“.', TF, 1),
      C('specific_information', 'Which poet is NOT one of the three Garip founders? // Wer gehört nicht dazu? // Ko ne pripada trojici?', ['Nazım Hikmet', 'Oktay Rifat', 'Melih Cevdet Anday'], 0),
      W('open_question', 'Is poetry in everyday language "real" poetry? Give your view in 70–90 words, with one example of an everyday sentence that could become a poem line. // Ist Alltagssprache „echte“ Lyrik? // Je li poezija svakodnevnim jezikom „prava“ poezija?', 70, 90, 'Bence gündelik dille yazılmış şiir de gerçek şiirdir; hatta bazen daha etkilidir. Şiiri şiir yapan süslü kelimeler değil, sıradan bir anı yeni bir gözle göstermesidir. Örneğin "Çay soğudu, sen gelmedin" cümlesi tek başına sıradan görünür; ama doğru yerde, doğru ritimle bir mısraya dönüşebilir. Tabii ki her gündelik cümle şiir değildir. Şairin işi, hangi sıradan sözün içinde bir duygu sakladığını fark etmektir.', ['clear view // klare Meinung // jasan stav', 'example line // Beispielvers // primjer stiha', 'reason // Begründung // obrazloženje']),
    ],
  },
  9: {
    i: 'Speaking: reading a poem aloud – pauses, stress on the focus, and the tone of post-verbal words. (Poem written for the course.) // Sprechen: ein Gedicht vortragen. // Govor: čitanje pjesme naglas.',
    v: [
      n('söyleyiş', 'delivery|manner of saying // die Vortragsweise // način izgovora|kazivanja'),
      n('sahicilik', 'authenticity|genuineness // die Echtheit // autentičnost|izvornost'),
      n('dinleti', 'recital // die Lesung|das Konzert (Vortrag) // recital|izvedba'),
    ],
    s: [
      s('Oyuncunun söyleyişi, şiire bambaşka bir anlam kattı.', 'The actor\'s delivery gave the poem a completely different meaning. // Die Vortragsweise gab dem Gedicht neue Bedeutung. // Glumčev način kazivanja dao je pjesmi sasvim drugo značenje.', 'söyleyişi'),
      s('Seyircileri etkileyen şey, konuşmasının sahiciliğiydi.', 'What moved the audience was the authenticity of her speech. // Die Echtheit berührte das Publikum. // Publiku je dirnula autentičnost njenog govora.', 'sahiciliğiydi'),
      s('Cuma akşamı kütüphanede bir şiir dinletisi var.', 'There\'s a poetry recital at the library on Friday evening. // Freitag gibt es eine Lyriklesung. // U petak navečer u biblioteci je recital poezije.', 'dinletisi'),
    ],
    x: [
      P('read_aloud', { t: 'Uyudu şehir, yavaş yavaş.\nYanıyor bir tek fırının ışığı.\nBekliyor köprüler, sabahı.\nVe ben dinliyorum şehri, penceremde.' }),
      C('mc_comprehension', 'When reading "Bekliyor köprüler, sabahı" aloud, where is the natural pause? // Wo ist die Pause? // Gdje je prirodna pauza?', ['after "köprüler" // nach „köprüler“ // poslije „köprüler“', 'after "Bekliyor" only // nur nach „Bekliyor“ // samo poslije „Bekliyor“', 'there is no pause // keine Pause // nema pauze'], 0),
      P('answer_spoken_question', { q: 'Okuduğunuz şiirde en çok hangi mısrayı sevdiniz? Neden? Devrik yapının o mısraya ne kattığını anlatın.', m: 'En çok "Bekliyor köprüler, sabahı" mısrasını sevdim. Normal sırayla "Köprüler sabahı bekliyor" deseydik, sıradan bir bilgi cümlesi olurdu. Oysa fiil başa gelince beklemenin kendisi öne çıkıyor; "sabahı" sona kalınca da sanki o sabah hiç gelmeyecekmiş gibi bir özlem duygusu oluşuyor. Okurken "sabahı"dan önce küçük bir durak yapmak bu duyguyu güçlendiriyor.', e: ['mısrasını sevdim', 'normal sırayla', 'öne çıkıyor', 'durak'] }),
      P('pronunciation', { t: 'İstanbul\'u dinliyorum, gözlerim kapalı.' }),
      C('appropriate_response', 'After your recital someone says: "Çok sahiciydi okuyuşunuz." Best reply? // Beste Antwort? // Najbolji odgovor?', ['Çok teşekkür ederim, şiiri yüksek sesle okurken ben de yeniden keşfettim.', 'Evet, biliyorum.', 'Hayır, kötüydü.'], 0),
    ],
  },
  10: {
    i: 'Chapter review: focus position, inversion, register, poetry and the Garip movement. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Odak, yüklemden hemen önce gelir; yüklemden sonra gelen öge ise arka plandadır.', 'The focus comes right before the predicate; an element after the predicate is in the background. // Der Fokus steht vor dem Prädikat, Nachgestelltes ist Hintergrund. // Fokus dolazi neposredno ispred predikata; dio iza predikata je u pozadini.', 'arka plandadır'),
    ],
    x: [
      Z('multiple_blanks', 'Kim aradı? – ___ aradı. · Ayşe ___ geldi? (Was it Ayşe?) · Gitme ___! (emotional, post-verbal)', ['Ayşe :: Ayşe,Ayşeyi,Ayşenin', 'mi :: mi,mı,de', 'sakın :: sakın,şimdi,dün']),
      M('word_matching', [['devrik cümle', 'inverted sentence // invertierter Satz // inverzna rečenica'], ['bilakis', 'on the contrary // im Gegenteil // naprotiv'], ['ahenk', 'harmony // Wohlklang // sklad'], ['akım', 'movement // Strömung // pravac'], ['lafın gelişi', 'manner of speaking // nur so gesagt // tek tako rečeno']]),
      C('reverse_translation', 'It was my grandmother who taught me this song. // Meine Großmutter hat mir dieses Lied beigebracht. // Ovu pjesmu me naučila moja nana.', ['Bu şarkıyı bana babaannem öğretti.', 'Babaannem öğretti bu şarkıyı bana mı?', 'Bu şarkıyı babaanneme ben öğrettim.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Odak, yüklemden hemen önce gelir; yüklemden sonra gelen öge ise arka plandadır.|Odak yüklemden hemen önce gelir, yüklemden sonra gelen öge ise arka plandadır.', { a: 'Odak, yüklemden hemen önce gelir; yüklemden sonra gelen öge ise arka plandadır.' }),
      C('listen_select', 'Which sentence do you hear – neutral or inverted? // Neutral oder invertiert? // Neutralno ili invertirano?', ['inverted // invertiert // invertirano', 'neutral // neutral // neutralno'], 0, { a: 'Çok özledim seni, biliyor musun?' }),
      W('essay', 'Write a short analytical text (130–160 words): "Türkçede devrik cümle: hata mı, üslup mu?" Explain the focus position, give examples from speech, columns and poetry, and say where inversion should be avoided. // Analytischer Text (130–160 Wörter). // Analitički tekst (130–160 riječi).', 130, 160, 'TÜRKÇEDE DEVRİK CÜMLE: HATA MI, ÜSLUP MU?\n\nOkulda çoğumuza Türkçede yüklemin cümlenin sonunda yer aldığı öğretilir. Bu doğrudur; ancak gündelik konuşmada devrik cümleler o kadar yaygındır ki onları hata saymak mümkün değildir.\n\nTürkçede vurgulanmak istenen öge, yüklemden hemen önce gelir: "Bu kitabı bana annem verdi" dediğimizde vurgu "annem" üzerindedir. Yüklemden sonra gelen ögeler ise bilinen, arka planda kalan ya da duygu katan bilgilerdir: "Geldi mi Ahmet?" ya da "Çok yoruldum bugün."\n\nKöşe yazarları okurla sohbet eder gibi yazmak için devrik cümleye başvurur. Şairler ise uyak, ritim ve vurgu için cümleyi ters çevirir; Garip şairlerinin sokağın dilini şiire taşıması buna güzel bir örnektir.\n\nYine de her yerde kullanılmaz devrik cümle. Bilimsel makalelerde, dilekçelerde ve sözleşmelerde kurallı cümle tercih edilmelidir. Kısacası devrik cümle bir hata değil, yerini bilmesi gereken bir üslup aracıdır.', ['focus explained // Fokus erklärt // fokus objašnjen', 'examples from 3 areas // Beispiele aus 3 Bereichen // primjeri iz 3 oblasti', 'register limits // Registergrenzen // granice registra'], { rubric: ['structure', 'coherence', 'grammar', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
