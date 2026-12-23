const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c03 — Kesinlik ve Olasılık (hedging-modality). Studies, panel and dialogue are fictional and labelled.
const ch = {
  1: {
    i: 'Modal expressions: modality, undoubtedly, obvious, indisputable, undeniable, to be of the opinion, to suggest, to point to, cautious. // Modale Ausdrücke. // Modalni izrazi.',
    r: 'muhtemelen gorunuse-gore kanimca temkinli kesin',
    v: [
      n('kiplik', 'modality (grammar) // die Modalität // modalnost', { reg: 'technical' }),
      v('kuşkusuz', 'adverb', 'undoubtedly|without doubt // zweifellos // nesumnjivo|bez sumnje'),
      adj('besbelli', 'obvious|plainly evident // offensichtlich // očigledan|jasno'),
      adj('tartışmasız', 'indisputable|undisputed // unbestritten // neosporan|nesporan'),
      adj('yadsınamaz', 'undeniable // unbestreitbar // nepobitan|neporeciv', { reg: 'formal' }),
      ph('kanaatinde olmak', 'to be of the opinion // der Meinung sein // biti mišljenja', { reg: 'formal' }),
      ph('işaret etmek', 'to point to|to indicate // hinweisen auf // ukazivati na'),
      adj('ihtiyatlı', 'cautious|prudent // vorsichtig|umsichtig // oprezan|razborit', { reg: 'formal' }),
    ],
    s: [
      s('Dil bilgisinde kiplik, konuşanın söylediğine ne kadar güvendiğini gösterir.', 'In grammar, modality shows how confident the speaker is about what they say. // Modalität zeigt, wie sicher sich der Sprecher ist. // U gramatici modalnost pokazuje koliko je govornik siguran u ono što kaže.', 'kiplik'),
      s('Kuşkusuz bu kararın ekonomik sonuçları olacak.', 'Undoubtedly this decision will have economic consequences. // Zweifellos wird das Folgen haben. // Nesumnjivo će ova odluka imati ekonomske posljedice.', 'Kuşkusuz'),
      s('Besbelli ki bu hesaplarda bir hata var.', 'It\'s obvious that there\'s a mistake in these calculations. // Offensichtlich ist da ein Fehler. // Očigledno je da u ovim proračunima postoji greška.', 'Besbelli'),
      s('Takımın sezonun en iyisi olduğu tartışmasız.', 'It\'s indisputable that the team is the best of the season. // Unbestritten das beste Team der Saison. // Neosporno je da je tim najbolji u sezoni.', 'tartışmasız'),
      s('Teknolojinin eğitime katkısı yadsınamaz, ama riskleri de var.', 'Technology\'s contribution to education is undeniable, but it has risks too. // Der Beitrag ist unbestreitbar, aber es gibt Risiken. // Doprinos tehnologije obrazovanju je nepobitan, ali ima i rizika.', 'yadsınamaz'),
      s('Kurul, projenin ertelenmesi gerektiği kanaatinde.', 'The board is of the opinion that the project should be postponed. // Der Ausschuss ist der Meinung, das Projekt sei zu verschieben. // Odbor je mišljenja da projekat treba odgoditi.', 'kanaatinde'),
      s('Son veriler ekonomide bir yavaşlamaya işaret ediyor.', 'The latest data point to a slowdown in the economy. // Die Daten deuten auf eine Abschwächung hin. // Najnoviji podaci ukazuju na usporavanje privrede.', 'işaret ediyor'),
      s('Bilim insanları açıklamalarında genellikle ihtiyatlı bir dil kullanır.', 'Scientists usually use cautious language in their statements. // Forschende formulieren meist vorsichtig. // Naučnici u izjavama obično koriste oprezan jezik.', 'ihtiyatlı'),
    ],
    x: [
      M('word_matching', [['kuşkusuz', 'undoubtedly // zweifellos // nesumnjivo'], ['yadsınamaz', 'undeniable // unbestreitbar // nepobitan'], ['işaret etmek', 'to point to // hinweisen auf // ukazivati na'], ['ihtiyatlı', 'cautious // vorsichtig // oprezan'], ['kanaatinde olmak', 'to be of the opinion // der Meinung sein // biti mišljenja']]),
      C('synonym_selection', 'Closest to "besbelli"? // Am nächsten? // Najbliže?', ['açıkça belli', 'belki', 'gizli'], 0),
      K('word_categorization', [['strong certainty // starke Gewissheit // velika sigurnost', ['kuşkusuz', 'tartışmasız', 'yadsınamaz']], ['caution // Vorsicht // oprez', ['ihtiyatlı', 'muhtemelen', 'görünüşe göre']]]),
      C('vocabulary_in_context', 'Uzmanlar, bu kadar küçük bir örneklemle kesin konuşmamak için ___ bir dil seçti.', ['ihtiyatlı', 'tartışmasız', 'besbelli'], 0),
      I('vocabulary_recall', 'Formal Turkish for "We are of the opinion that…" (one word + -DIr ending)? // Formell: „Wir sind der Meinung …“? // Formalno: „Mišljenja smo …“?', 'kanaatindeyiz|… kanaatindeyiz'),
    ],
  },
  2: {
    i: 'Reading: two (fictional) studies on screen time and children\'s sleep reach different conclusions. How does the journalist report the contradiction? // Lesen: zwei widersprüchliche (fiktive) Studien. // Čitanje: dvije oprečne (izmišljene) studije.',
    v: [
      adj('çelişkili', 'contradictory // widersprüchlich // protivrječan|oprečan'),
      vb('örtüşmek', 'örtüşüyor', 'to overlap|to coincide|to be consistent // übereinstimmen|sich decken // poklapati se'),
      vb('bağdaşmak', 'bağdaşıyor', 'to be compatible|to reconcile // vereinbar sein // biti spojiv|slagati se'),
      ph('ileri sürmek', 'to put forward|to claim // vorbringen|behaupten // iznijeti|tvrditi', { reg: 'formal' }),
    ],
    s: [
      s('Tanıkların ifadeleri birbiriyle çelişkili.', 'The witnesses\' statements contradict each other. // Die Aussagen widersprechen sich. // Iskazi svjedoka su međusobno oprečni.', 'çelişkili'),
      s('Bulgularımız önceki araştırmalarla büyük ölçüde örtüşüyor.', 'Our findings largely coincide with earlier research. // Unsere Ergebnisse decken sich weitgehend mit früherer Forschung. // Naši nalazi se u velikoj mjeri poklapaju s ranijim istraživanjima.', 'örtüşüyor'),
      s('Bu açıklama, bakanın geçen hafta söyledikleriyle bağdaşmıyor.', 'This statement is not compatible with what the minister said last week. // Das ist mit den Aussagen der Ministerin unvereinbar. // Ova izjava se ne slaže s onim što je ministar rekao prošle sedmice.', 'bağdaşmıyor'),
      s('Bazı araştırmacılar, sorunun kaynağının beslenme olduğunu ileri sürüyor.', 'Some researchers claim the source of the problem is nutrition. // Manche behaupten, die Ursache sei die Ernährung. // Neki istraživači tvrde da je izvor problema ishrana.', 'ileri sürüyor'),
    ],
    rd: rd('Ekran süresi ve uyku: İki araştırma, iki sonuç', 'article',
      'EKRAN SÜRESİ VE UYKU: İKİ ARAŞTIRMA, İKİ SONUÇ\n(Bu kurgusal bir örnektir. Metindeki araştırmalar ve kurumlar ders için uydurulmuştur.)\n\nGeçen ay yayımlanan iki araştırma, çocukların ekran süresi ile uyku kalitesi arasındaki ilişkiye dair çelişkili sonuçlar ortaya koydu. Velilerin kafası karışmış durumda: Tablet yatak odasından çıkarılmalı mı, çıkarılmamalı mı?\n\nBirinci araştırma, 7–12 yaş arası 2.000 çocuğun ebeveynleriyle yapılan bir ankete dayanıyor. Araştırmacılara göre, günde üç saatten fazla ekran karşısında kalan çocukların uyku sorunları bildirme olasılığı daha yüksek. Ekip, ekranların uykuyu bozduğunu ileri sürüyor ve akşam saatlerinde ekran yasağı öneriyor.\n\nİkinci araştırma ise daha küçük ama farklı bir yöntem kullanıyor: 150 çocuğun uykusu, bilekte taşınan cihazlarla iki hafta boyunca ölçülmüş. Bu çalışmada ekran süresi ile uyku süresi arasında yalnızca zayıf bir ilişki bulunmuş. Araştırmacılar, asıl belirleyici etkenin yatma saatinin düzenli olup olmaması olduğu kanaatinde.\n\nPeki bu iki sonuç birbiriyle bağdaşmıyor mu? Uzmanlara göre durum göründüğü kadar çelişkili değil. Birinci araştırma ebeveynlerin bildirimlerine dayanıyor; endişeli bir veli, çocuğunun uyku sorununu daha kolay fark edebilir ya da abartabilir. İkinci araştırma ise ölçüm yapıyor, ama örneklemi küçük. Ayrıca iki çalışma da yalnızca bir ilişkiyi gösteriyor; uyku sorunu olan çocukların ekrana daha çok yöneliyor olması da olası.\n\nÖyleyse ne yapmalı? Uzmanların çoğu ihtiyatlı bir yol öneriyor: Kesin bir yasak yerine düzenli bir yatma saati ve yatmadan önce bir saatlik "ekransız zaman". Bu önerinin her iki araştırmanın bulgularıyla da örtüştüğü söylenebilir.',
      null,
      [
        q('main_idea', 'Yazının ana fikri nedir?', ['İki araştırmanın sonuçları ilk bakışta çelişkili görünse de birlikte yorumlanabilir.', 'Ekranlar çocukların uykusunu kesinlikle bozar.', 'Ekran süresinin uykuya hiçbir etkisi yoktur.'], 0),
        q('specific_information', 'İkinci araştırmada veriler nasıl toplanmış?', ['Bilekte taşınan cihazlarla ölçülerek', 'Ebeveynlere anket uygulanarak', 'Öğretmenlerle görüşülerek'], 0),
        q('mc_comprehension', 'Uzmanlara göre birinci araştırmanın zayıf noktası nedir?', ['Ebeveynlerin bildirimlerine dayanması', 'Örnekleminin çok küçük olması', 'Sadece yetişkinleri kapsaması'], 0),
        q('mc_comprehension', 'Metne göre "uyku sorunu olan çocukların ekrana daha çok yönelmesi" neyi gösterir?', ['Nedenselliğin ters yönde de olabileceğini', 'Ekranların faydalı olduğunu', 'Ebeveynlerin yalan söylediğini'], 0),
        q('true_false', 'Uzmanların çoğu kesin bir ekran yasağı öneriyor.', ['Doğru', 'Yanlış'], 1),
        q('contextual_vocabulary', '"Kafası karışmış durumda" ifadesi ne anlama geliyor?', ['Ne yapacağından emin değil', 'Çok kızgın', 'Başı ağrıyor'], 0),
      ],
      [['ebeveyn', 'parent // Elternteil // roditelj'], ['bildirim', 'report (by a person) // Angabe|Meldung // izvještaj|prijava'], ['bilek', 'wrist // Handgelenk // ručni zglob'], ['yönelmek', 'to turn to|to gravitate towards // sich zuwenden // okrenuti se ka'], ['ekransız', 'screen-free // bildschirmfrei // bez ekrana']]),
    x: [
      M('match_headings', [['Paragraf 2', 'Anket: ekranlar uykuyu bozuyor'], ['Paragraf 3', 'Ölçüm: zayıf bir ilişki'], ['Paragraf 4', 'Çelişki göründüğü kadar büyük değil'], ['Paragraf 5', 'Ihtiyatlı bir öneri']]),
      C('long_reading', 'Why does the journalist write "Bu önerinin … örtüştüğü söylenebilir" rather than "örtüşmektedir"? // Warum „söylenebilir“? // Zašto „söylenebilir“?', ['to hedge the claim and stay cautious // um die Aussage abzuschwächen // da ublaži tvrdnju', 'because it is a question // weil es eine Frage ist // jer je pitanje', 'because it is past tense // wegen der Vergangenheit // zbog prošlog vremena'], 0),
      K('word_categorization', [['study 1 // Studie 1 // studija 1', ['2.000 çocuk', 'ebeveyn anketi', 'akşam ekran yasağı']], ['study 2 // Studie 2 // studija 2', ['150 çocuk', 'bileklik cihazı', 'düzenli yatma saati']]]),
      W('summarization', 'Summarise the article in 60–80 Turkish words, keeping the hedges (ileri sürüyor, kanaatinde, olası, söylenebilir). // Fasse zusammen, behalte die Abschwächungen. // Sažmi, zadrži ublažavanja.', 60, 80, 'Yazıda ekran süresi ve uyku üzerine iki araştırma karşılaştırılıyor. Ebeveyn anketine dayanan birinci çalışma, ekranların uykuyu bozduğunu ileri sürüyor. Cihazlarla ölçüm yapan ikinci çalışma ise yalnızca zayıf bir ilişki buluyor ve düzenli yatma saatinin daha önemli olduğu kanaatinde. Uzmanlara göre iki çalışmanın da sınırlılıkları var ve nedensellik ters yönde de olabilir. Düzenli bir yatma saati ile yatmadan önce ekransız bir saatin iki bulguyla da örtüştüğü söylenebilir.', ['both studies // beide Studien // obje studije', 'hedges kept // Abschwächungen // ublažavanja', 'recommendation // Empfehlung // preporuka']),
    ],
  },
  3: {
    i: 'Grammar: hedging devices – görünmektedir, düşündürmektedir, -mIş olmalı, -sA gerek, bir ölçüde, görece. // Grammatik: Mittel der Abschwächung. // Gramatika: sredstva ublažavanja.',
    v: [
      ph('bir ölçüde', 'to some extent|to a degree // in gewissem Maße // u određenoj mjeri'),
      v('görece', 'adverb', 'relatively // relativ|verhältnismäßig // relativno'),
      vb('varsaymak', 'varsayıyorum', 'to assume|to suppose // annehmen|voraussetzen // pretpostaviti'),
      ph('olsa gerek', 'must be|probably is // dürfte sein|muss wohl sein // mora da je|vjerovatno je'),
    ],
    s: [
      s('Yeni düzenleme, sorunu bir ölçüde hafifletti ama çözmedi.', 'The new regulation eased the problem to some extent but did not solve it. // Die Regelung milderte das Problem in gewissem Maße. // Nova regulativa je u određenoj mjeri ublažila problem, ali ga nije riješila.', 'bir ölçüde'),
      s('Bu bölgede kiralar görece düşük.', 'Rents in this area are relatively low. // Die Mieten sind hier relativ niedrig. // Kirije su u ovom kraju relativno niske.', 'görece'),
      s('Modelde herkesin aynı bilgiye sahip olduğu varsayılıyor.', 'The model assumes that everyone has the same information. // Das Modell nimmt an, dass alle gleich informiert sind. // Model pretpostavlja da svi imaju iste informacije.', 'varsayılıyor'),
      s('Bu kadar kalabalık olduğuna göre konser ücretsiz olsa gerek.', 'Given how crowded it is, the concert must be free. // So voll – das Konzert ist wohl gratis. // Kad je ovoliko gužve, koncert je sigurno besplatan.', 'olsa gerek'),
    ],
    g: gn('tr-g-hedging-modality', 'Hedging in C1 Turkish works on three levels. 1) Verb forms: -(y)Abilir (possible), -mIş olabilir (may have), -mIş olmalı / -(I)yor olmalı (must have / must be), -sA gerek (must be, slightly literary), assumptive -mIştIr / -(I)yordur. 2) Frames: … gibi görünmektedir; … -DIğInI düşündürmektedir; … -A işaret etmektedir; … söylenebilir; … kanaatindeyiz; -mAsI muhtemeldir / olasıdır / pek olası değildir. 3) Scope limiters: bir ölçüde, görece, kısmen, belirli koşullarda, en azından bu örneklemde. Choose one hedge per claim: Veriler bir ilişki olduğunu düşündürmektedir (good) – not: Veriler muhtemelen bir ilişki olabileceğini düşündürüyor gibi görünmektedir (overhedged). Strong claims need strong evidence: kuşkusuz / tartışmasız only for established facts. // Abschwächung auf drei Ebenen. 1) Verbformen: -(y)Abilir, -mIş olabilir, -mIş olmalı / -(I)yor olmalı, -sA gerek, vermutendes -mIştIr / -(I)yordur. 2) Rahmen: … gibi görünmektedir; … -DIğInI düşündürmektedir; … -A işaret etmektedir; … söylenebilir; … kanaatindeyiz; -mAsI muhtemeldir / olasıdır. 3) Einschränker: bir ölçüde, görece, kısmen, belirli koşullarda. Pro Aussage eine Abschwächung; kuşkusuz / tartışmasız nur für gesicherte Fakten. // Ublažavanje na tri nivoa. 1) Glagolski oblici: -(y)Abilir, -mIş olabilir, -mIş olmalı / -(I)yor olmalı, -sA gerek, pretpostavno -mIştIr / -(I)yordur. 2) Okviri: … gibi görünmektedir; … -DIğInI düşündürmektedir; … -A işaret etmektedir; … söylenebilir; … kanaatindeyiz; -mAsI muhtemeldir / olasıdır. 3) Ograničivači: bir ölçüde, görece, kısmen, belirli koşullarda. Jedno ublažavanje po tvrdnji; kuşkusuz / tartışmasız samo za utvrđene činjenice.', [
      ['Bu sonuçların, en azından bu örneklem için, geçerli olduğu söylenebilir.', 'It can be said that these results hold, at least for this sample. // Diese Ergebnisse gelten zumindest für diese Stichprobe. // Može se reći da ovi rezultati vrijede, barem za ovaj uzorak.'],
      ['Toplantı uzadı; Selin yorulmuş olmalı.', 'The meeting ran long; Selin must be tired. // Selin muss müde sein. // Sastanak se odužio; Selin je sigurno umorna.'],
    ]),
    x: [
      I('sentence_transformation', 'Hedge with düşündürmektedir: Kahve içenler daha uzun yaşıyor. → Veriler, kahve içenlerin … // Abschwächen. // Ublaži.', 'Veriler, kahve içenlerin daha uzun yaşadığını düşündürmektedir.|Veriler, kahve içenlerin daha uzun yaşayabileceğini düşündürmektedir.'),
      Z('multiple_blanks', 'Işıklar sönük; evde kimse ___ gerek. · Çok yorgun görünüyor; bütün gece ___ olmalı. · Bu bulgu önceki çalışmalarla çelişiyor gibi ___.', ['olmasa :: olmasa,yoksa,yokmuş', 'çalışmış :: çalışmış,çalışıyor,çalışacak', 'görünmektedir :: görünmektedir,görülmektedir,göstermektedir']),
      C('correct_sentence_selection', 'Which sentence is over-hedged? // Welcher Satz ist zu stark abgeschwächt? // Koja rečenica je previše ublažena?', ['Bu, muhtemelen belki bir ölçüde etkili olabilir gibi görünmektedir.', 'Bu yöntem bir ölçüde etkili görünmektedir.', 'Bu yöntemin etkili olması muhtemeldir.'], 0),
      M('definition_matching', [['-mIş olmalı', 'güçlü çıkarım'], ['-(y)Abilir', 'olasılık'], ['bir ölçüde', 'kapsamı sınırlama'], ['söylenebilir', 'ihtiyatlı genelleme']]),
      C('tense_selection', '"Kapı kilitli değil; biri ___." (inference) // Schlussfolgerung. // Zaključak.', ['girmiş olmalı', 'girecek olmalı', 'girer olmalı'], 0),
    ],
  },
  4: {
    i: 'Listening: a (fictional) expert panel on whether a four-day working week increases productivity – notice how each speaker signals certainty. // Hören: ein fiktives Expertenpanel zur Viertagewoche. // Slušanje: izmišljeni panel o četverodnevnoj radnoj sedmici.',
    v: [
      n('panelist', 'panellist // der Podiumsteilnehmer // panelist|učesnik panela'),
      n('çekince', 'reservation|caveat // der Vorbehalt // rezerva|ograda'),
      n('spekülasyon', 'speculation // die Spekulation // spekulacija'),
    ],
    s: [
      s('Panelistlerden biri soruya doğrudan yanıt vermekten kaçındı.', 'One of the panellists avoided answering the question directly. // Ein Teilnehmer wich der Frage aus. // Jedan od panelista izbjegao je direktno odgovoriti na pitanje.', 'Panelistlerden'),
      s('Öneriyi destekliyorum, ama bazı çekincelerim var.', 'I support the proposal, but I have some reservations. // Ich unterstütze ihn, habe aber Vorbehalte. // Podržavam prijedlog, ali imam neke rezerve.', 'çekincelerim'),
      s('Şu an söylenenlerin çoğu spekülasyondan ibaret.', 'Most of what is being said right now is mere speculation. // Das meiste ist reine Spekulation. // Većina onoga što se sada govori svodi se na spekulacije.', 'spekülasyondan'),
    ],
    x: [
      C('extended_listening', 'Which panellist is the most cautious? // Wer ist am vorsichtigsten? // Ko je najoprezniji?', ['the economist, who says the data are not yet sufficient // die Ökonomin – Daten reichen noch nicht // ekonomistkinja – podaci još nisu dovoljni', 'the company owner // der Unternehmer // vlasnik firme', 'the union representative // die Gewerkschafterin // predstavnica sindikata'], 0, { a: '(Kurgusal bir panel.) Moderatör: Dört günlük çalışma haftası verimliliği artırır mı? Sayın Demir, şirketinizde iki yıldır bunu uyguluyorsunuz. İşletme sahibi: Evet, ve kuşkusuz çok memnunuz. Çalışanlarımız daha dinç, hastalık izinleri azaldı. Verimliliğin arttığı tartışmasız. Moderatör: Sayın Arslan, bir ekonomist olarak siz ne düşünüyorsunuz? Ekonomist: Ben biraz daha ihtiyatlı konuşmak isterim. Pilot uygulamalar olumlu sonuçlara işaret ediyor, evet. Ama bu uygulamalara genellikle zaten istekli şirketler katılıyor. Dolayısıyla sonuçların bütün sektörlere genellenebileceğini söylemek için henüz erken. Veriler yeterli değil. Moderatör: Sayın Yılmaz? Sendika temsilcisi: Biz modeli destekliyoruz, ancak bir çekincemiz var: Dört günde beş günlük iş sıkıştırılırsa, çalışanların stresi artabilir. Bu durumda verimlilik kısa vadede artsa bile uzun vadede düşebilir.' }),
      K('word_categorization', [['business owner // Unternehmer // vlasnik', ['kuşkusuz', 'tartışmasız']], ['economist // Ökonomin // ekonomistkinja', ['ihtiyatlı', 'işaret ediyor', 'henüz erken']], ['union rep. // Gewerkschaft // sindikat', ['çekince', 'artabilir', 'düşebilir']]], { a: 'Kuşkusuz çok memnunuz. Verimliliğin arttığı tartışmasız. Ben biraz daha ihtiyatlı konuşmak isterim. Pilot uygulamalar olumlu sonuçlara işaret ediyor. Söylemek için henüz erken. Bir çekincemiz var: çalışanların stresi artabilir; uzun vadede düşebilir.' }),
      C('speaker_intention', 'Why does the economist mention that "willing" companies join pilot schemes? // Warum erwähnt sie „willige“ Firmen? // Zašto spominje „voljne“ firme?', ['to point out a selection bias // um auf Selektionsverzerrung hinzuweisen // da ukaže na pristrasnost uzorka', 'to praise those companies // um die Firmen zu loben // da pohvali firme', 'to recruit more companies // um Firmen anzuwerben // da regrutuje firme'], 0, { a: 'Ama bu uygulamalara genellikle zaten istekli şirketler katılıyor. Dolayısıyla sonuçların bütün sektörlere genellenebileceğini söylemek için henüz erken.' }),
      Z('listen_complete', 'Bu durumda verimlilik kısa vadede ___ bile uzun vadede ___.', ['artsa :: artsa,artar,arttı', 'düşebilir :: düşebilir,düştü,düşmez'], null, { a: 'Bu durumda verimlilik kısa vadede artsa bile uzun vadede düşebilir.' }),
      C('true_false', 'The union representative opposes the four-day week. // Die Gewerkschaft ist dagegen. // Sindikat je protiv.', TF, 1, { a: 'Biz modeli destekliyoruz, ancak bir çekincemiz var.' }),
    ],
  },
  5: {
    i: 'Writing: rewriting over-confident claims in a cautious, academic way. // Schreiben: überzogene Behauptungen vorsichtig umformulieren. // Pisanje: oprezno preformulisanje pretjeranih tvrdnji.',
    v: [
      adj('iddialı', 'bold|assertive|ambitious (claim) // anspruchsvoll|gewagt // pretenciozan|smion'),
      ph('genellemeden kaçınmak', 'to avoid generalising // Verallgemeinerungen vermeiden // izbjegavati generalizacije'),
      ph('belirli koşullarda', 'under certain conditions // unter bestimmten Bedingungen // pod određenim uslovima'),
    ],
    s: [
      s('Başlık fazla iddialı; araştırma bu kadarını göstermiyor.', 'The title is too bold; the research doesn\'t show that much. // Der Titel ist zu gewagt. // Naslov je previše smion; istraživanje ne pokazuje toliko.', 'iddialı'),
      s('İyi bir araştırmacı tek bir örnekten genellemeden kaçınır.', 'A good researcher avoids generalising from a single example. // Gute Forschende verallgemeinern nicht aus einem Beispiel. // Dobar istraživač izbjegava generalizacije na osnovu jednog primjera.', 'genellemeden kaçınır'),
      s('Bu ilaç ancak belirli koşullarda etkili oluyor.', 'This medicine is only effective under certain conditions. // Das Mittel wirkt nur unter bestimmten Bedingungen. // Ovaj lijek djeluje samo pod određenim uslovima.', 'belirli koşullarda'),
    ],
    x: [
      I('sentence_transformation', 'Hedge: Sosyal medya gençleri mutsuz ediyor. → Sosyal medyanın … (use bazı gençleri / -Abil- / görünmektedir) // Abschwächen. // Ublaži.', 'Sosyal medyanın bazı gençleri mutsuz edebileceği görünmektedir.|Sosyal medyanın bazı gençlerin mutluluğunu olumsuz etkileyebileceği görünmektedir.|Sosyal medyanın bazı gençleri mutsuz ettiği görünmektedir.'),
      C('correct_sentence_selection', 'Best hedged version of "Bu yöntem her öğrencide işe yarar." // Beste Abschwächung? // Najbolje ublažavanje?', ['Bu yöntemin belirli koşullarda birçok öğrenci için yararlı olabileceği söylenebilir.', 'Bu yöntem kuşkusuz her öğrencide işe yarar.', 'Bu yöntem hiçbir öğrencide işe yaramaz.'], 0),
      W('text_correction', 'Rewrite this paragraph in cautious academic Turkish (80–110 words). Keep the content, change the certainty: "Araştırmamız kesin olarak kanıtladı ki uzaktan çalışma herkesin verimliliğini artırıyor. Bütün şirketler hemen uzaktan çalışmaya geçmeli. Ofislerin artık hiçbir anlamı yok. Bu sonuç bütün ülkeler için geçerlidir." // Formuliere vorsichtig um (80–110 Wörter). // Preformuliši oprezno (80–110 riječi).', 80, 110, 'Araştırmamızın bulguları, uzaktan çalışmanın katılımcıların önemli bir bölümünde verimliliği artırdığını düşündürmektedir. Ancak bu etkinin her meslek ve her çalışan için aynı olmadığı görülmüştür. Bu nedenle şirketlerin, uzaktan çalışmayı kendi koşullarını göz önünde bulundurarak belirli ölçüde ve aşamalı biçimde uygulamaları önerilebilir. Ofislerin işlevinin değişmesi muhtemel olmakla birlikte, tamamen ortadan kalkması pek olası görünmemektedir. Son olarak, araştırmanın tek bir ülkede yürütüldüğü göz önüne alındığında, bulguların başka ülkelere genellenmesinden kaçınılmalıdır.', ['no absolute claims // keine absoluten Aussagen // bez apsolutnih tvrdnji', 'scope limiters // Einschränker // ograničivači', 'varied hedges // verschiedene Abschwächungen // različita ublažavanja'], { rubric: ['formality', 'grammar', 'vocabulary', 'task'] }),
      M('word_matching', [['kesin olarak kanıtladı', 'düşündürmektedir'], ['herkes', 'katılımcıların önemli bir bölümü'], ['hemen geçmeli', 'aşamalı biçimde uygulanabilir'], ['hiçbir anlamı yok', 'işlevi değişebilir']], { i: 'Match each over-confident phrase with its hedged version. // Ordne zu. // Poveži.' }),
    ],
  },
  6: {
    i: 'Dialogue: two (fictional) researchers discuss unexpected, uncertain results before a deadline. // Dialog: zwei Forschende über unsichere Ergebnisse (fiktiv). // Dijalog: dvoje istraživača o nesigurnim rezultatima (izmišljeno).',
    v: [
      n('tutarsızlık', 'inconsistency // die Inkonsistenz|Widersprüchlichkeit // nedosljednost'),
      n('yanılgı', 'error|fallacy|misconception // der Irrtum|Trugschluss // zabluda|pogreška'),
      ph('kesinlik kazanmak', 'to become certain|to be confirmed // Gewissheit erlangen // postati izvjesno'),
    ],
    s: [
      s('Raporun iki bölümü arasında ciddi bir tutarsızlık var.', 'There is a serious inconsistency between two sections of the report. // Zwischen zwei Teilen gibt es eine Inkonsistenz. // Između dva dijela izvještaja postoji ozbiljna nedosljednost.', 'tutarsızlık'),
      s('Korelasyonu nedensellik sanmak yaygın bir yanılgıdır.', 'Mistaking correlation for causation is a common fallacy. // Ein verbreiteter Trugschluss. // Zamijeniti korelaciju s uzročnošću česta je zabluda.', 'yanılgıdır'),
      s('Tarih henüz kesinlik kazanmadı, haftaya belli olur.', 'The date is not confirmed yet; it\'ll be clear next week. // Der Termin steht noch nicht fest. // Datum još nije izvjestan, znat će se sljedeće sedmice.', 'kesinlik kazanmadı'),
    ],
    d: dl('Belirsiz sonuçlar // Unsichere Ergebnisse // Nesigurni rezultati', 'Fictional: Emre and Amra are preparing a conference paper. The data do not show what they expected. // Fiktiv: Emre und Amra bereiten einen Vortrag vor. // Izmišljeno: Emre i Amra pripremaju rad za konferenciju.', [
      ['Emre', 'Amra, son analizleri gördün mü? Etki beklediğimizden çok daha zayıf çıktı.', 'Amra, have you seen the latest analyses? The effect came out much weaker than we expected. // Der Effekt ist viel schwächer. // Amra, jesi li vidjela posljednje analize? Efekat je ispao mnogo slabiji nego što smo očekivali.'],
      ['Amra', 'Gördüm. Hatta iki okul arasında bir tutarsızlık da var: Birinde etki var, ötekinde neredeyse yok.', 'I saw. There\'s even an inconsistency between the two schools: in one there\'s an effect, in the other almost none. // Zwischen den Schulen gibt es eine Inkonsistenz. // Vidjela sam. Čak postoji i nedosljednost između dvije škole: u jednoj ima efekta, u drugoj skoro nikako.'],
      ['Emre', 'Bildiriyi yine de "Yöntemimiz başarıyı artırıyor" diye mi sunsak? Teslim tarihi cuma.', 'Should we still present the paper as "Our method increases achievement"? The deadline is Friday. // Sollen wir trotzdem „Methode steigert Erfolg“ schreiben? // Da ipak predstavimo rad kao „Naša metoda povećava uspjeh“? Rok je u petak.'],
      ['Amra', 'Bence bu bir yanılgı olur. Veriler bunu desteklemiyor. "Yöntemin belirli koşullarda başarıyı artırabileceğine işaret eden ön bulgular" desek daha dürüst olur.', 'I think that would be a mistake. The data don\'t support it. It would be more honest to say "preliminary findings indicating that the method may increase achievement under certain conditions". // Das wäre unehrlich; besser vorsichtig formulieren. // Mislim da bi to bila greška. Podaci to ne podržavaju. Poštenije bi bilo reći „preliminarni nalazi koji ukazuju da metoda pod određenim uslovima može povećati uspjeh“.'],
      ['Emre', 'Ama o zaman kimse ilgilenmez ki.', 'But then nobody will be interested. // Dann interessiert sich keiner. // Ali onda niko neće biti zainteresovan.'],
      ['Amra', 'Bence tam tersi. İki okul arasındaki fark asıl ilginç olan. Belki öğretmenin tutumu belirleyici; bu da yeni bir soru. Sonuç henüz kesinlik kazanmadı, bunu açıkça söyleyelim.', 'I think it\'s the opposite. The difference between the two schools is what\'s really interesting. Maybe the teacher\'s attitude is decisive – that\'s a new question. The result isn\'t certain yet; let\'s say so openly. // Der Unterschied ist das Spannende. // Mislim da je obrnuto. Razlika između škola je ono što je zaista zanimljivo. Možda je stav nastavnika presudan; to je novo pitanje. Rezultat još nije izvjestan, recimo to otvoreno.'],
      ['Emre', 'Haklısın. Başlığı değiştirelim: "Aynı yöntem, farklı sonuçlar: Öğretmen etkisi üzerine bir ön çalışma." Nasıl?', 'You\'re right. Let\'s change the title: "Same method, different results: a pilot study on the teacher effect." How\'s that? // Neuer Titel. // U pravu si. Promijenimo naslov: „Ista metoda, različiti rezultati: preliminarna studija o uticaju nastavnika.“ Kako ti se čini?'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Amra reject Emre\'s first title? // Warum lehnt Amra den Titel ab? // Zašto Amra odbija naslov?', ['the data don\'t support such a strong claim // die Daten stützen es nicht // podaci ne podržavaju tako jaku tvrdnju', 'it is too long // zu lang // predug je', 'the deadline has passed // Frist vorbei // rok je prošao'], 0),
      C('dialogue_comprehension', 'What does Amra find interesting about the results? // Was findet Amra spannend? // Šta Amri je zanimljivo?', ['the difference between the two schools // den Unterschied zwischen den Schulen // razlika između dvije škole', 'the strong overall effect // den starken Effekt // jak ukupan efekat', 'nothing // nichts // ništa'], 0),
      C('speaker_intention', '"Ama o zaman kimse ilgilenmez ki." – Emre is… // Emre … // Emre…', ['worried that a cautious claim will attract no attention // fürchtet mangelndes Interesse // brine da oprezna tvrdnja neće privući pažnju', 'agreeing enthusiastically // stimmt begeistert zu // oduševljeno se slaže', 'refusing to present // verweigert den Vortrag // odbija predstaviti'], 0),
      I('translate_sentence', 'Translate: The result is not certain yet; let\'s say so openly. // Übersetze. // Prevedi.', 'Sonuç henüz kesinlik kazanmadı, bunu açıkça söyleyelim.|Sonuç henüz kesin değil, bunu açıkça söyleyelim.|Sonuç henüz kesinleşmedi, bunu açıkça söyleyelim.'),
      R('roleplay', 'Your colleague wants to overstate weak results. Disagree politely, propose a hedged formulation and point out something genuinely interesting in the data. // Widersprich höflich und schlage eine vorsichtige Formulierung vor. // Ljubazno se ne složi i predloži opreznu formulaciju.', [
        ['Meslektaş', 'Sonuçlar tam istediğimiz gibi değil ama raporda "kesin bir başarı" diye yazalım, kimse fark etmez.', 'The results aren\'t exactly what we wanted, but let\'s write "a clear success" in the report – nobody will notice. // Schreiben wir „klarer Erfolg“. // Rezultati nisu baš kakve smo htjeli, ali napišimo u izvještaju „jasan uspjeh“, niko neće primijetiti.'],
        ['Sen', '…', true],
        ['Meslektaş', 'Peki sence raporu nasıl yazalım?', 'So how do you think we should write the report? // Wie sollen wir es schreiben? // Pa kako misliš da napišemo izvještaj?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: epistemic -DIr vs. evidential -mIş – inference, assumption and hearsay. // Grammatik: epistemisches -DIr und evidentielles -mIş. // Gramatika: epistemičko -DIr i evidencijalno -mIş.',
    v: [
      ph('öyle anlaşılıyor ki', 'it appears that|so it seems // offenbar|wie es scheint // izgleda da|čini se da'),
      ph('iddiaya göre', 'allegedly|reportedly // angeblich // navodno'),
      v('çıkarsamak', 'verb', 'to infer|to deduce // folgern|schließen // zaključiti|izvesti zaključak', { f: { 'present-1sg': 'çıkarsıyorum' }, reg: 'formal' }),
    ],
    s: [
      s('Öyle anlaşılıyor ki toplantı ertelenmiş.', 'It appears the meeting has been postponed. // Offenbar wurde das Treffen verschoben. // Izgleda da je sastanak odgođen.', 'Öyle anlaşılıyor ki'),
      s('İddiaya göre şirket, vergi kayıtlarında usulsüzlük yapmış.', 'Allegedly the company committed irregularities in its tax records. // Angeblich gab es Unregelmäßigkeiten. // Navodno je firma napravila nepravilnosti u poreznoj evidenciji.', 'İddiaya göre'),
      s('Ayak izlerinden hırsızın arka kapıdan girdiğini çıkarsadılar.', 'From the footprints they inferred that the thief came in through the back door. // Aus den Spuren folgerten sie … // Na osnovu otisaka zaključili su da je lopov ušao na stražnja vrata.', 'çıkarsadılar'),
    ],
    g: gn('tr-g-hedging-modality', 'Three ways to say "Ali has arrived" without having seen it. 1) Evidential -mIş (hearsay or visible result): Ali gelmiş. – Someone told me / I see his shoes at the door. 2) Assumptive -mIştIr (reasoning, expectation): Ali gelmiştir. – He usually arrives at eight; it is nine, so I assume he has. 3) Strong inference -mIş olmalı: Ali gelmiş olmalı. – There is no other explanation. Present: Ali evdedir / evde olmalı / evdeymiş. Also: -sA gerek (Ali evde olsa gerek), -DIr herhalde (colloquial). Formal writing: -mIştIr is also the plain report form (Toplantı yapılmıştır) – context distinguishes report from assumption. Narrative tip: news agencies use -DI for facts they confirm and -mIş / … olduğu bildirildi for unconfirmed reports. // Drei Arten, „Ali ist angekommen“ zu sagen, ohne es gesehen zu haben. 1) Evidentielles -mIş (Hörensagen, sichtbares Resultat): Ali gelmiş. 2) Vermutendes -mIştIr (Schlussfolgerung): Ali gelmiştir. 3) Starke Folgerung -mIş olmalı: Ali gelmiş olmalı. Präsens: evdedir / evde olmalı / evdeymiş; auch -sA gerek. Formell ist -mIştIr auch die Berichtsform – der Kontext entscheidet. Nachrichten: -DI für Bestätigtes, -mIş / … olduğu bildirildi für Unbestätigtes. // Tri načina da se kaže „Ali je stigao“ bez da smo to vidjeli. 1) Evidencijalno -mIş (prepričavanje, vidljiv rezultat): Ali gelmiş. 2) Pretpostavno -mIştIr (zaključivanje): Ali gelmiştir. 3) Snažan zaključak -mIş olmalı: Ali gelmiş olmalı. Prezent: evdedir / evde olmalı / evdeymiş; također -sA gerek. Formalno je -mIştIr i oblik izvještaja – kontekst odlučuje. Vijesti: -DI za potvrđeno, -mIş / … olduğu bildirildi za nepotvrđeno.', [
      ['Kapıda ayakkabıları var; Ali gelmiş.', 'His shoes are at the door; Ali has arrived (I see). // Seine Schuhe stehen da – Ali ist da. // Cipele su mu na vratima; Ali je stigao.'],
      ['Saat dokuz oldu; Ali şimdiye kadar gelmiştir.', 'It\'s nine o\'clock; Ali will have arrived by now. // Ali dürfte inzwischen da sein. // Devet je sati; Ali je dosad sigurno stigao.'],
    ]),
    x: [
      M('word_matching', [['Ali gelmiş.', 'hearsay / visible evidence // Hörensagen // prepričavanje'], ['Ali gelmiştir.', 'assumption // Vermutung // pretpostavka'], ['Ali gelmiş olmalı.', 'strong inference // starke Folgerung // snažan zaključak'], ['Ali geldi.', 'witnessed fact // erlebte Tatsache // posvjedočena činjenica']]),
      C('tense_selection', 'A friend told you the shop closed down. You say: "Köşedeki dükkân ___." // Ein Freund hat es erzählt. // Prijatelj ti je rekao.', ['kapanmış', 'kapandı', 'kapanacak'], 0),
      C('tense_selection', 'News agency, unconfirmed: "Bölgede bir patlama ___ bildirildi." // Unbestätigt. // Nepotvrđeno.', ['olduğu', 'oldu', 'olmuş'], 0),
      I('sentence_transformation', 'Strong inference: Komşular tatile gitti, (sanırım, çünkü arabaları yok). → Komşular tatile … // Starke Folgerung. // Snažan zaključak.', 'Komşular tatile gitmiş olmalı.'),
      Z('fill_blank', 'Bu kadar sessiz olduğuna göre bebek ___ olsa gerek.', ['uyuyor :: uyuyor,uyumuş,uyudu']),
    ],
  },
  8: {
    i: 'Culture: politeness and indirectness – saying no, criticising and asking without being blunt. // Kultur: Höflichkeit und Indirektheit. // Kultura: ljubaznost i indirektnost.',
    v: [
      n('dolaylılık', 'indirectness // die Indirektheit // indirektnost'),
      ph('ima etmek', 'to imply|to hint // andeuten // nagovijestiti|implicirati'),
      ph('üstü kapalı', 'veiled|implicit // verschleiert|indirekt // prikriveno|implicitno'),
      ph('lafı dolandırmak', 'to beat about the bush // um den heißen Brei reden // okolišati', { reg: 'informal' }),
    ],
    s: [
      s('Türkçede ricada dolaylılık bir nezaket işaretidir.', 'In Turkish, indirectness in requests is a sign of politeness. // Indirektheit ist ein Zeichen von Höflichkeit. // U turskom je indirektnost u molbama znak ljubaznosti.', 'dolaylılık'),
      s('"Çay biraz soğumuş galiba" diyerek yenisini istediğini ima etti.', 'By saying "The tea seems to have got a bit cold", she implied she wanted a fresh one. // Sie deutete an, dass sie neuen Tee wollte. // Rekavši „Čaj se izgleda malo ohladio“, nagovijestila je da želi novi.', 'ima etti'),
      s('Müdür, üstü kapalı bir şekilde raporu beğenmediğini belli etti.', 'The manager made it clear in a veiled way that he didn\'t like the report. // Der Chef zeigte indirekt sein Missfallen. // Direktor je prikriveno dao do znanja da mu se izvještaj ne sviđa.', 'üstü kapalı'),
      s('Lafı dolandırma, ne demek istediğini açıkça söyle.', 'Don\'t beat about the bush; say clearly what you mean. // Red nicht drum herum. // Ne okolišaj, reci jasno šta misliš.', 'Lafı dolandırma'),
    ],
    c: 'In many everyday situations Turkish speakers prefer indirect forms to protect the other person\'s "face". A direct "Hayır" to an invitation or an offer of food can sound harsh; people more often say Bakarız ("We\'ll see"), İnşallah, Kısmetse ("If it\'s meant to be"), Aslında çok isterdim ama… or Zahmet etmeyin. Requests are softened with conditional and question forms: Rica etsem…, Mümkünse…, … verebilir misiniz acaba? Criticism is often wrapped in questions or hedges: Sizce burası biraz uzun olmamış mı? or Belki şöyle de olabilir… Hosts commonly repeat an offer two or three times because a first refusal may be a polite formality. Listeners therefore learn to read the "sub-text": Bakarız often means "probably not". Indirectness varies a lot by region, generation, workplace and personality, and younger urban speakers and many workplaces are often more direct. Learners from Bosnia and Herzegovina will recognise similar patterns (Vidjet ćemo, Ako Bog da, insisting on offering coffee twice), which makes this one of the areas where Bosnian and Turkish pragmatics are close. // In vielen Alltagssituationen bevorzugen Türkischsprechende indirekte Formen, um das „Gesicht“ des anderen zu wahren. Ein direktes „Hayır“ wirkt oft schroff; man sagt eher Bakarız, İnşallah, Kısmetse, Aslında çok isterdim ama… oder Zahmet etmeyin. Bitten werden abgeschwächt: Rica etsem…, Mümkünse…, … verebilir misiniz acaba? Kritik wird in Fragen verpackt: Sizce burası biraz uzun olmamış mı? Gastgeber wiederholen Angebote oft, weil die erste Ablehnung Höflichkeit sein kann. Bakarız heißt oft „eher nicht“. Indirektheit variiert stark nach Region, Generation, Arbeitsplatz und Person; jüngere Städter sind oft direkter. Lernende aus Bosnien kennen Ähnliches (Vidjet ćemo, Ako Bog da, zweimaliges Kaffeeangebot). // U mnogim svakodnevnim situacijama govornici turskog biraju indirektne oblike da sačuvaju „obraz“ sagovornika. Direktno „Hayır“ može zvučati grubo; češće se kaže Bakarız, İnşallah, Kısmetse, Aslında çok isterdim ama… ili Zahmet etmeyin. Molbe se ublažavaju: Rica etsem…, Mümkünse…, … verebilir misiniz acaba? Kritika se umotava u pitanja: Sizce burası biraz uzun olmamış mı? Domaćini često ponavljaju ponudu jer prvo odbijanje može biti puka uljudnost. Bakarız često znači „vjerovatno ne“. Indirektnost se mnogo razlikuje po regiji, generaciji, radnom mjestu i osobi; mlađi gradski govornici često su direktniji. Učenici iz BiH prepoznat će slično (Vidjet ćemo, Ako Bog da, dvaput ponuđena kafa).',
    x: [
      C('mc_comprehension', 'A colleague answers your invitation with "Bakarız, kısmetse." What does it most likely mean? // Was bedeutet das wahrscheinlich? // Šta to vjerovatno znači?', ['probably not, said politely // eher nicht, höflich gesagt // vjerovatno ne, rečeno ljubazno', 'definitely yes // sicher ja // sigurno da', 'they are angry // verärgert // ljuti su'], 0),
      K('word_categorization', [['polite refusal // höfliche Ablehnung // ljubazno odbijanje', ['Bakarız.', 'Aslında çok isterdim ama…', 'Zahmet etmeyin.']], ['softened request // abgeschwächte Bitte // ublažena molba', ['Rica etsem…', 'Mümkünse…', 'Verebilir misiniz acaba?']]]),
      C('appropriate_response', 'Your manager\'s report has a long, unclear introduction. Most culturally appropriate feedback? // Angemessenes Feedback? // Primjerena povratna informacija?', ['Sizce giriş biraz uzun olmamış mı? Belki ilk paragrafı kısaltabiliriz.', 'Giriş berbat, baştan yazın.', 'Hiçbir şey söylemem.'], 0),
      C('true_false', 'According to the text, all Turkish speakers are equally indirect. // Alle sind gleich indirekt. // Svi su jednako indirektni.', TF, 1),
      W('open_question', 'Compare how people refuse an invitation in Turkish and in your language (Bosnian, German or English). Give two examples and say what a learner should watch out for (80–100 words). // Vergleiche Ablehnungen. // Uporedi odbijanja.', 80, 100, 'Türkçede ve Boşnakçada bir daveti reddetmek benzer biçimde dolaylıdır. Türkler "Bakarız, kısmetse" der; biz de "Vidjet ćemo" deriz ve ikisi de çoğu zaman "muhtemelen gelmeyeceğim" anlamına gelir. Almancada ise insanlar daha açık konuşur: "Leider kann ich nicht" demek kaba sayılmaz. Bir öğrencinin dikkat etmesi gereken nokta şu: Türk ev sahibi ilk "hayır"ınızı ciddiye almayabilir ve ikramı tekrarlayabilir. Gerçekten istemiyorsanız nazikçe ama birkaç kez reddetmeniz gerekebilir.', ['two examples // zwei Beispiele // dva primjera', 'comparison // Vergleich // poređenje', 'advice // Rat // savjet']),
    ],
  },
  9: {
    i: 'Speaking: speculating about causes – why might something have happened? Use the full certainty scale. // Sprechen: über Ursachen spekulieren. // Govor: nagađanje o uzrocima.',
    v: [
      adj('varsayımsal', 'hypothetical // hypothetisch // hipotetički'),
      ph('akla yatkın', 'plausible|reasonable // plausibel|einleuchtend // uvjerljiv|razuman'),
      ph('olası neden', 'possible cause // mögliche Ursache // mogući uzrok'),
    ],
    s: [
      s('Bu tamamen varsayımsal bir senaryo, gerçek bir olaya dayanmıyor.', 'This is an entirely hypothetical scenario; it isn\'t based on a real event. // Ein rein hypothetisches Szenario. // Ovo je potpuno hipotetički scenarij, ne zasniva se na stvarnom događaju.', 'varsayımsal'),
      s('Açıklaman akla yatkın ama kanıta ihtiyacımız var.', 'Your explanation is plausible, but we need evidence. // Plausibel, aber wir brauchen Belege. // Tvoje objašnjenje je uvjerljivo, ali trebaju nam dokazi.', 'akla yatkın'),
      s('Arızanın olası nedenlerinden biri eski kablolar.', 'One possible cause of the fault is the old wiring. // Eine mögliche Ursache sind alte Kabel. // Jedan od mogućih uzroka kvara su stari kablovi.', 'olası nedenlerinden'),
    ],
    x: [
      O('sentence_ordering', 'Order the speculation from most to least likely. // Von wahrscheinlich bis unwahrscheinlich. // Od najvjerovatnijeg do najmanje vjerovatnog.', 'En akla yatkın açıklama, otobüsün trafiğe takılmış olması. || Şoförün hasta olması da muhtemel. || Belki de güzergâh değişmiştir. || Otobüsün uzaylılar tarafından kaçırılması ise pek olası değil.'),
      P('answer_spoken_question', { q: 'Bir sabah şehrinizdeki bütün kafelerin kapalı olduğunu görüyorsunuz. Olası nedenler neler olabilir? En olasıdan en az olasıya doğru tahmin yürütün.', m: 'İlginç bir durum. Bence en akla yatkın açıklama, bugünün resmî bir tatil olması; belki de bunu unutmuşumdur. İkinci bir olasılık, şehirde büyük bir elektrik kesintisi olmuş olması; kafeler elektriksiz çalışamaz. Kafe sahipleri ortak bir eylem yapıyor da olabilir, mesela kira artışlarını protesto etmek için. Bütün kafelerin aynı gün tesadüfen kapanması ise pek olası değil. Kesin bir şey söylemek için haberlere bakmam lazım.', e: ['akla yatkın', 'olasılık', 'olabilir', 'pek olası değil'] }),
      P('describe_image', { q: 'Imagine a photo: a street flooded with water, a car stuck in the middle, people on balconies watching. Describe it and speculate about what happened and why (about 1 minute). // Stell dir ein Foto vor und spekuliere. // Zamisli fotografiju i nagađaj.', m: 'Fotoğrafta sular altında kalmış bir sokak görüyoruz. Ortada bir araba mahsur kalmış, insanlar balkonlardan izliyor. Gökyüzü hâlâ bulutlu; demek ki kısa süre önce çok şiddetli bir yağmur yağmış olmalı. Kanalizasyon bu kadar suyu taşıyamamış olsa gerek. Arabanın sahibi büyük olasılıkla suyun bu kadar yükseleceğini tahmin etmemiştir. İnsanların sakin görünmesinden, bu mahallede böyle olayların daha önce de yaşandığını çıkarsayabiliriz.', e: ['olmalı', 'olsa gerek', 'büyük olasılıkla', 'çıkarsayabiliriz'] }),
      C('appropriate_response', 'Someone says: "Kesin elektrik şirketinin suçu!" Best cautious reply? // Vorsichtige Antwort? // Oprezan odgovor?', ['Olabilir, ama başka nedenleri de dışlamadan önce kesin konuşmayalım.', 'Evet, kesin onların suçu.', 'Elektrik diye bir şey yok.'], 0),
      P('repeat_sentence', { t: 'En akla yatkın açıklama bu gibi görünüyor, ama başka olasılıkları da dışlamamalıyız.' }),
    ],
  },
  10: {
    i: 'Chapter review: modal expressions, hedging, epistemic -DIr and -mIş, indirectness. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Veriler bir ilişkiye işaret ediyor, ama nedensellik için henüz erken.', 'The data point to a relationship, but it is too early for causality. // Die Daten deuten auf einen Zusammenhang hin. // Podaci ukazuju na vezu, ali za uzročnost je još prerano.', 'işaret ediyor'),
    ],
    x: [
      Z('multiple_blanks', 'Ali\'nin ayakkabıları kapıda; eve ___. · Saat on bir; çocuklar şimdiye kadar ___. · Bulgular bir ilişki olduğunu ___.', ['gelmiş :: gelmiş,gelecek,gelir', 'uyumuştur :: uyumuştur,uyuyacak,uyusun', 'düşündürmektedir :: düşündürmektedir,düşünmektedir,düşürmektedir']),
      M('word_matching', [['tartışmasız', 'indisputable // unbestritten // neosporan'], ['çekince', 'reservation // Vorbehalt // rezerva'], ['yanılgı', 'fallacy // Trugschluss // zabluda'], ['akla yatkın', 'plausible // plausibel // uvjerljiv'], ['üstü kapalı', 'veiled // verschleiert // prikriveno']]),
      C('reverse_translation', 'The results may have been affected by the small sample. // Die Ergebnisse könnten durch die kleine Stichprobe beeinflusst worden sein. // Na rezultate je možda uticao mali uzorak.', ['Sonuçlar küçük örneklemden etkilenmiş olabilir.', 'Sonuçlar küçük örneklemden kesinlikle etkilendi.', 'Sonuçlar küçük örneklemi etkilemiş olmalıdır.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Veriler bir ilişkiye işaret ediyor, ama nedensellik için henüz erken.|Veriler bir ilişkiye işaret ediyor ama nedensellik için henüz erken.', { a: 'Veriler bir ilişkiye işaret ediyor, ama nedensellik için henüz erken.' }),
      C('identify_spoken_word', 'Which hedge do you hear? // Welche Abschwächung hörst du? // Koje ublažavanje čuješ?', ['olsa gerek', 'olmalı', 'olabilir'], 0, { a: 'Bu saatte dükkân kapalı olsa gerek.' }),
      W('essay', 'Write a short commentary (130–170 words) on a claim you often hear (e.g. "Gençler artık kitap okumuyor"). Show what is certain, what is likely and what is only speculation; use at least five different hedging devices and avoid overhedging. // Kommentar (130–170 Wörter). // Komentar (130–170 riječi).', 130, 170, '"GENÇLER ARTIK KİTAP OKUMUYOR" MU?\n\nBu cümleyi hemen her sofrada duyuyoruz. Peki ne kadar doğru? Kuşkusuz, gençlerin ekran başında geçirdiği süre son yıllarda arttı; bunu kimse yadsıyamaz. Ancak bundan gençlerin hiç okumadığı sonucunu çıkarmak bir yanılgı olabilir.\n\nÖncelikle "okumak" ile neyi kastettiğimizi netleştirmeliyiz. Gençler büyük olasılıkla eskisinden daha fazla metin okuyor; ama bu metinlerin çoğu kısa ve dijital. Basılı kitap okuma alışkanlığının bir ölçüde zayıfladığı söylenebilir. Öte yandan, kitap fuarlarının kalabalığı ve sosyal medyada kitap öneren genç hesaplar, okumanın sadece biçim değiştirdiğini düşündürmektedir.\n\nGeriye kalan kısım ise spekülasyon: Gençlerin dikkat süresinin kısaldığı sıklıkla iddia ediliyor, ama bu konudaki kanıtlar çelişkili görünmektedir.\n\nSonuç olarak, "gençler okumuyor" demek yerine "gençler farklı okuyor" demek daha akla yatkın.', ['certain / likely / speculation // sicher / wahrscheinlich / Spekulation // sigurno / vjerovatno / spekulacija', 'five hedges // fünf Abschwächungen // pet ublažavanja', 'no overhedging // keine Häufung // bez gomilanja'], { rubric: ['coherence', 'vocabulary', 'grammar', 'task'] }),
      R('interactive_conversation', 'A friend shares a dramatic claim from social media. Ask about the source, distinguish what is known from what is assumed, and suggest how to check it. // Ein Freund teilt eine dramatische Behauptung. // Prijatelj dijeli dramatičnu tvrdnju.', [
        ['Arkadaş', 'Gördün mü? Bir araştırmaya göre telefonlar beynimizi küçültüyormuş!', 'Did you see? According to a study, phones are shrinking our brains! // Handys lassen das Gehirn schrumpfen! // Jesi li vidio? Prema nekoj studiji, telefoni nam smanjuju mozak!'],
        ['Sen', '…', true],
        ['Arkadaş', 'Bilmiyorum, bir videoda gördüm. Ama mantıklı geliyor, değil mi?', 'I don\'t know, I saw it in a video. But it sounds logical, doesn\'t it? // Ich habe es in einem Video gesehen. // Ne znam, vidio sam u nekom videu. Ali zvuči logično, zar ne?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
module.exports = fin(ch);
