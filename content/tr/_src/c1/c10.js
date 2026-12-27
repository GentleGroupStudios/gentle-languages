const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c10 — Zincirleme Cümleler (complex-sentence-chaining). Column, announcement and dialogue are fictional; the "Tanpınar-style" sentence is a pastiche written for the course, not a quotation.
const ch = {
  1: {
    i: 'Connectors and converbs: conjunction, subordinate and main clause, thereupon, subsequently, one after another, simultaneous, respectively. // Konnektoren und Konverben. // Veznici i glagolski prilozi.',
    r: 'zarf-fiil ardindan dolayisiyla oysa kaldi-ki',
    v: [
      n('bağlaç', 'conjunction (grammar) // die Konjunktion // veznik', { reg: 'technical' }),
      ph('yan cümle', 'subordinate clause // der Nebensatz // zavisna rečenica'),
      ph('ana cümle', 'main clause // der Hauptsatz // glavna rečenica'),
      v('akabinde', 'adverb', 'thereupon|right after (formal) // daraufhin|unmittelbar danach // odmah potom', { reg: 'formal' }),
      v('müteakiben', 'adverb', 'subsequently (Ottoman/formal) // anschließend // nakon toga|potom', { reg: 'formal' }),
      ph('art arda', 'one after another|in succession // nacheinander // jedan za drugim'),
      adj('eşzamanlı', 'simultaneous // gleichzeitig|simultan // istovremen|simultan'),
      v('sırasıyla', 'adverb', 'respectively|in order // jeweils|der Reihe nach // redom|respektivno'),
    ],
    s: [
      s('"Ve", "ama" ve "çünkü" en sık kullanılan bağlaçlardandır.', '"And", "but" and "because" are among the most frequently used conjunctions. // Zu den häufigsten Konjunktionen. // „I“, „ali“ i „jer“ spadaju u najčešće veznike.', 'bağlaçlardandır'),
      s('Bu cümlede yan cümle, ana cümleden daha uzun.', 'In this sentence the subordinate clause is longer than the main clause. // Der Nebensatz ist länger als der Hauptsatz. // U ovoj rečenici zavisna rečenica duža je od glavne.', 'yan cümle'),
      s('Ana cümlenin yüklemi genellikle en sonda yer alır.', 'The predicate of the main clause usually comes at the very end. // Das Prädikat steht am Ende. // Predikat glavne rečenice obično stoji na samom kraju.', 'Ana cümlenin'),
      s('Toplantı sona erdi; akabinde basın açıklaması yapıldı.', 'The meeting ended; right after that a press statement was made. // Daraufhin gab es eine Erklärung. // Sastanak je završio; odmah potom dato je saopćenje za medije.', 'akabinde'),
      s('Sözleşmenin imzalanmasını müteakiben ödeme yapılacaktır.', 'Payment will be made subsequent to the signing of the contract. // Nach Unterzeichnung erfolgt die Zahlung. // Nakon potpisivanja ugovora izvršit će se plaćanje.', 'müteakiben'),
      s('Takım art arda üç maç kazandı.', 'The team won three matches in a row. // Drei Siege nacheinander. // Tim je pobijedio u tri utakmice zaredom.', 'art arda'),
      s('Konferans üç dilde eşzamanlı olarak çevrildi.', 'The conference was simultaneously interpreted into three languages. // Simultan in drei Sprachen. // Konferencija je simultano prevođena na tri jezika.', 'eşzamanlı'),
      s('Birinci ve ikinci ödülü sırasıyla Ayşe ve Emir kazandı.', 'First and second prize were won by Ayşe and Emir respectively. // Erster und zweiter Preis jeweils … // Prvu i drugu nagradu osvojili su redom Ayşe i Emir.', 'sırasıyla'),
    ],
    x: [
      M('word_matching', [['akabinde', 'thereupon // daraufhin // odmah potom'], ['art arda', 'in a row // nacheinander // zaredom'], ['eşzamanlı', 'simultaneous // gleichzeitig // istovremen'], ['sırasıyla', 'respectively // jeweils // redom'], ['bağlaç', 'conjunction // Konjunktion // veznik']]),
      C('synonym_selection', 'Closest everyday equivalent of "müteakiben": // Alltagssynonym: // Svakodnevni sinonim:', ['ardından', 'önceden', 'bu yüzden'], 0),
      K('word_categorization', [['formal / Ottoman // formell // formalno', ['akabinde', 'müteakiben']], ['neutral // neutral // neutralno', ['ardından', 'sonra']]]),
      Z('fill_blank', 'Toplantı bitti; ___ basın açıklaması yapıldı. · Ödülleri ___ Ali ve Can aldı.', ['akabinde :: akabinde,sırasıyla,eşzamanlı', 'sırasıyla :: sırasıyla,akabinde,art arda']),
      I('vocabulary_recall', 'Turkish for "subordinate clause"? // Türkisch für „Nebensatz“? // Turski za „zavisna rečenica“?', 'yan cümle'),
    ],
  },
  2: {
    i: 'Reading: a dense newspaper analysis (a fictional column) about city centres after the spread of remote work. Notice the long chained sentences. // Lesen: eine dichte, fiktive Zeitungsanalyse. // Čitanje: gusta, izmišljena novinska analiza.',
    v: [
      ph('buna bağlı olarak', 'as a result|accordingly // demzufolge // shodno tome'),
      ph('bununla birlikte', 'nevertheless|however // dennoch|allerdings // ipak|međutim'),
      ph('netice itibarıyla', 'in the end|as a result (formal) // letztlich // na kraju krajeva', { reg: 'formal' }),
      n('durgunluk', 'stagnation|slump|recession // die Stagnation|Flaute // stagnacija|zastoj'),
    ],
    s: [
      s('Kira artışları sürdü; buna bağlı olarak pek çok aile şehir dışına taşındı.', 'Rent increases continued; as a result many families moved outside the city. // Demzufolge zogen viele weg. // Rast kirija se nastavio; shodno tome mnoge porodice preselile su se izvan grada.', 'buna bağlı olarak'),
      s('Proje gecikti; bununla birlikte bütçe aşılmadı.', 'The project was delayed; nevertheless, the budget was not exceeded. // Dennoch wurde das Budget eingehalten. // Projekat je kasnio; ipak budžet nije prekoračen.', 'bununla birlikte'),
      s('Netice itibarıyla herkes kendi bildiğini okudu.', 'In the end everyone did as they pleased. // Letztlich machte jeder, was er wollte. // Na kraju krajeva svako je radio po svome.', 'Netice itibarıyla'),
      s('Kış aylarında turizmde bir durgunluk yaşanıyor.', 'Tourism experiences a slump in the winter months. // Im Winter herrscht Flaute. // Zimi turizam bilježi zastoj.', 'durgunluk'),
    ],
    rd: rd('Boşalan plazalar, dolan mahalleler', 'news',
      '(Bu kurgusal bir köşe yazısıdır; metindeki şehir ve gözlemler örnek amaçlıdır, gerçek verilere dayanmaz.)\n\nBOŞALAN PLAZALAR, DOLAN MAHALLELER\n\nUzaktan çalışmanın birkaç yıl içinde istisna olmaktan çıkıp pek çok sektörde olağan bir düzene dönüşmesiyle birlikte, sabahları yüz binlerce insanı aynı saatte aynı merkeze taşıyan, akşamları da aynı yollardan geri götüren o tanıdık şehir ritmi, kimsenin tam olarak fark etmediği bir hızla değişmeye başladı.\n\nİş merkezlerinin çevresinde, çalışanların öğle arasında uğradığı lokantaların, kuru temizlemecilerin ve kırtasiyecilerin bir bölümü, müşteri sayısının haftanın yalnızca iki üç gününe sıkışmasıyla zor günler geçirirken, buna karşılık yerleşim bölgelerindeki mahalle kahvecileri, ortak çalışma alanları ve küçük fırınlar, gün boyunca evden çalışan insanların uğrak yeri hâline gelerek beklenmedik bir canlılık kazandı.\n\nBununla birlikte, bu tablonun herkes için aynı anlamı taşıdığını söylemek güçtür. Uzaktan çalışma imkânı büyük ölçüde masa başı işlerle sınırlı kaldığından, kasiyerlik, şoförlük ya da hemşirelik gibi yerinde yapılması gereken işlerde çalışanlar, değişen şehirde eskisi gibi her gün yollara düşmeye devam ediyor; buna bağlı olarak, "esnek çalışma" tartışmasının kimin için esnek olduğu sorusu da giderek daha sık soruluyor.\n\nŞehir planlamacılarının önündeki asıl soru, boşalan ofis binalarının konuta, okula ya da kültür merkezine dönüştürülüp dönüştürülemeyeceği, dönüştürülecekse bunun maliyetinin kim tarafından ve hangi önceliklerle karşılanacağıdır. Netice itibarıyla şehirler, yalnızca binalardan değil, o binaların arasında her gün kurulan ve bozulan alışkanlıklardan oluşur; alışkanlıklar değiştiğinde de şehir, ister istemez yeniden düşünülmek zorundadır.',
      null,
      [
        q('main_idea', 'Yazının ana fikri nedir?', ['Uzaktan çalışma şehirlerin ritmini değiştiriyor ve bu değişim herkesi aynı biçimde etkilemiyor.', 'Uzaktan çalışma kesinlikle yasaklanmalıdır.', 'Bütün ofis binaları yıkılmalıdır.'], 0),
        q('specific_information', 'Yazara göre hangi işletmeler canlılık kazandı?', ['Yerleşim bölgelerindeki kahveciler, ortak çalışma alanları ve fırınlar', 'İş merkezlerindeki lokantalar', 'Kuru temizlemeciler'], 0),
        q('mc_comprehension', '"Esnek çalışma kimin için esnek?" sorusu neyi ima ediyor?', ['Yerinde çalışmak zorunda olanların bu esneklikten yararlanamadığını', 'Herkesin evden çalıştığını', 'Esnek çalışmanın çok pahalı olduğunu'], 0),
        q('specific_information', 'Şehir planlamacılarının önündeki asıl soru nedir?', ['Boşalan ofislerin dönüştürülüp dönüştürülemeyeceği ve maliyeti kimin karşılayacağı', 'Yeni ofis binalarının nereye yapılacağı', 'Trafiğin nasıl artırılacağı'], 0),
        q('contextual_vocabulary', '"Uğrak yeri" ne demektir?', ['Sık sık uğranan, gidilen yer', 'Hiç gidilmeyen yer', 'Uzak bir yer'], 0),
        q('true_false', 'Yazı gerçek istatistiklere dayanmaktadır.', ['Doğru', 'Yanlış'], 1),
      ],
      [['istisna', 'exception // Ausnahme // izuzetak'], ['olağan', 'ordinary, normal // gewöhnlich // uobičajen'], ['uğrak yeri', 'regular haunt // Treffpunkt // stalno okupljalište'], ['masa başı iş', 'desk job // Bürojob // kancelarijski posao'], ['ister istemez', 'willy-nilly, inevitably // zwangsläufig // htjeli-ne htjeli']]),
    x: [
      C('long_reading', 'The first paragraph is one sentence. What is its finite main verb? // Was ist das finite Hauptverb? // Koji je finitni glavni glagol?', ['başladı', 'dönüşmesiyle', 'taşıyan'], 0),
      I('sentence_transformation', 'Split the second paragraph\'s idea into two short sentences: İş merkezlerindeki lokantalar zor günler geçiriyor. … // Teile in zwei Sätze. // Podijeli u dvije rečenice.', 'Buna karşılık mahalle kahvecileri ve fırınlar canlandı.|Buna karşılık mahallelerdeki kahveciler, ortak çalışma alanları ve fırınlar canlandı.|Öte yandan mahalle kahvecileri ve fırınlar canlılık kazandı.|Buna karşılık mahalle kahvecileri canlılık kazandı.'),
      M('definition_matching', [['istisna', 'kurala uymayan durum'], ['olağan', 'her zamanki gibi olan'], ['uğrak yeri', 'sık gidilen yer'], ['durgunluk', 'hareketin, işlerin azalması']]),
      W('summarization', 'Summarise the column in 50–70 words using SHORT sentences (max. 15 words each). // Fasse in kurzen Sätzen zusammen. // Sažmi kratkim rečenicama.', 50, 70, 'Bu kurgusal köşe yazısı uzaktan çalışmanın şehirleri nasıl değiştirdiğini anlatıyor. İş merkezlerindeki küçük işletmeler müşteri kaybediyor. Buna karşılık mahallelerdeki kahveciler ve fırınlar canlanıyor. Ancak herkes evden çalışamıyor. Kasiyerler, şoförler ve hemşireler hâlâ her gün işe gidiyor. Yazar, boşalan ofislerin geleceğini soruyor. Ona göre alışkanlıklar değişince şehir de yeniden düşünülmeli.', ['short sentences // kurze Sätze // kratke rečenice', 'main points // Hauptpunkte // glavne tačke']),
    ],
  },
  3: {
    i: 'Grammar: chaining actions with -(y)Ip, -(y)ArAk, -DIktAn sonra (+ -ken, -(y)IncA, -mAdAn) and keeping the subject consistent. // Grammatik: Verketten mit Konverben. // Gramatika: povezivanje glagolskim prilozima.',
    v: [
      ph('peş peşe', 'one after the other // hintereinander // jedan za drugim'),
      adj('karmaşık', 'complex|complicated // komplex|kompliziert // složen|komplikovan'),
      ph('cümle yapısı', 'sentence structure // der Satzbau // struktura rečenice'),
    ],
    s: [
      s('Telefonu peş peşe üç kez çaldı ama açmadı.', 'His phone rang three times in a row but he didn\'t answer. // Es klingelte dreimal hintereinander. // Telefon mu je zazvonio tri puta zaredom, ali se nije javio.', 'peş peşe'),
      s('Bu konu sanıldığından çok daha karmaşık.', 'This issue is much more complex than assumed. // Viel komplexer als gedacht. // Ova tema je mnogo složenija nego što se misli.', 'karmaşık'),
      s('Türkçenin cümle yapısı Boşnakçadan oldukça farklıdır.', 'Turkish sentence structure is quite different from Bosnian. // Der türkische Satzbau ist anders. // Struktura turske rečenice prilično se razlikuje od bosanske.', 'cümle yapısı'),
    ],
    g: gn('tr-g-complex-sentence-chaining', 'One finite verb at the end, converbs before it. -(y)Ip = "and then", takes tense/person from the final verb, negative -mAyIp: Eve gidip dinlendim. -(y)ArAk = manner/means: Koşarak geldi. -DIktAn sonra = after: Yemek yedikten sonra çıktık. -(y)IncA = when/as soon as, -ken = while, -mAdAn = without/before. Same subject with -Ip/-ArAk/-mAdAn; if the subject changes use -ken / -(y)IncA / -DIktAn sonra: Ben uyurken kardeşim çalıştı. Don\'t add "ve" after -Ip. // Ein finites Verb am Ende, davor Konverben. -(y)Ip = „und dann“, Zeit/Person vom Hauptverb, Negation -mAyIp. -(y)ArAk = Art/Mittel. -DIktAn sonra = nachdem. -(y)IncA = als/sobald, -ken = während, -mAdAn = ohne/bevor. Bei -Ip/-ArAk/-mAdAn gleiches Subjekt; sonst -ken / -(y)IncA / -DIktAn sonra. Kein „ve“ nach -Ip. // Jedan finitni glagol na kraju, glagolski prilozi prije njega. -(y)Ip = „i onda“, vrijeme/lice od glavnog glagola, negacija -mAyIp. -(y)ArAk = način/sredstvo. -DIktAn sonra = nakon. -(y)IncA = kad/čim, -ken = dok, -mAdAn = bez/prije. Kod -Ip/-ArAk/-mAdAn isti subjekt; inače -ken / -(y)IncA / -DIktAn sonra. Bez „ve“ poslije -Ip.', [
      ['Raporu okuyup notlarımı aldıktan sonra, kimseye danışmadan kararımı verdim.', 'After reading the report and taking my notes, I made my decision without consulting anyone. // Nachdem ich gelesen hatte, entschied ich, ohne jemanden zu fragen. // Nakon što sam pročitao izvještaj i zapisao bilješke, donio sam odluku ne konsultujući nikoga.'],
      ['Toplantıya katılmayıp evden çalışmayı tercih etti.', 'She didn\'t attend the meeting and chose to work from home instead. // Sie ging nicht hin und arbeitete von zu Hause. // Nije došla na sastanak i radije je radila od kuće.'],
    ]),
    x: [
      I('sentence_transformation', 'Join into one sentence (-Ip, -DIktAn sonra): Kahvaltı yaptık. Haritaya baktık. Sonra yola çıktık. → … // Verbinde. // Spoji.', 'Kahvaltı yapıp haritaya baktıktan sonra yola çıktık.|Kahvaltı yapıp haritaya baktıktan sonra yola çıktık'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher ist korrekt? // Koja je ispravna?', ['Annem yemek yaparken ben sofrayı kurdum.', 'Annem yemek yapıp ben sofrayı kurdum.', 'Annem yemek yaparak ben sofrayı kurdum.'], 0),
      Z('multiple_blanks', 'Kimseye ___ evden çıktı. · Kapıyı ___ uzaklaştı. · Gülümse___ cevap verdi.', ['söylemeden :: söylemeden,söyleyip,söyleyerek', 'kapatıp :: kapatıp,kapatarak,kapatmadan', 'yerek :: yerek,yip,yince']),
      C('mc_comprehension', 'What is the difference? (1) Eve gidip yemek yedi. (2) Eve giderek yemek yedi. // Was ist der Unterschied? // Koja je razlika?', ['(1) two steps in sequence; (2) sounds odd – -ArAk expresses manner, not sequence // (1) Abfolge; (2) merkwürdig // (1) slijed; (2) zvuči čudno', 'no difference // kein Unterschied // nema razlike', '(2) is more formal // (2) formeller // (2) formalnije'], 0),
      O('word_ordering', 'Build the sentence. // Bilde den Satz. // Složi rečenicu.', 'Toplantıya katılmayıp evden çalışmayı tercih etti'),
    ],
  },
  4: {
    i: 'Listening: an official announcement (fictional municipality) about a planned water outage – long formal sentences. // Hören: eine fiktive Bekanntmachung. // Slušanje: izmišljeno službeno obavještenje.',
    v: [
      n('kesinti', 'interruption|outage|deduction // die Unterbrechung|der Ausfall|Abzug // prekid|nestanak|odbitak'),
      n('şebeke', 'network|grid|mains // das Netz // mreža'),
      ph('askıya almak', 'to suspend // aussetzen // suspendovati|privremeno obustaviti'),
      ph('anlayış göstermek', 'to show understanding // Verständnis zeigen // pokazati razumijevanje'),
      n('bilgilendirme', 'informing|information (notice) // die Information|Unterrichtung // informisanje|obavještenje'),
    ],
    s: [
      s('Yarın sabah dokuzdan öğlene kadar elektrik kesintisi olacak.', 'Tomorrow there will be a power cut from nine until noon. // Morgen gibt es einen Stromausfall. // Sutra će od devet do podne biti nestanak struje.', 'kesintisi'),
      s('Mahallenin su şebekesi çok eski.', 'The neighbourhood\'s water network is very old. // Das Wassernetz ist sehr alt. // Vodovodna mreža u naselju je vrlo stara.', 'şebekesi'),
      s('Fırtına nedeniyle vapur seferleri askıya alındı.', 'Ferry services were suspended because of the storm. // Die Fährverbindungen wurden ausgesetzt. // Zbog oluje obustavljene su linije trajekta.', 'askıya alındı'),
      s('Yaşanan aksaklık için anlayış göstermenizi rica ederiz.', 'We ask for your understanding regarding the disruption. // Wir bitten um Verständnis. // Molimo za razumijevanje zbog nastalih poteškoća.', 'anlayış göstermenizi'),
      s('Kamuoyunun bilgilendirilmesi için bir açıklama yapıldı.', 'A statement was made to inform the public. // Zur Information der Öffentlichkeit. // Dato je saopćenje radi informisanja javnosti.', 'bilgilendirilmesi'),
    ],
    x: [
      C('extended_listening', 'Why will the water be cut? // Warum wird das Wasser abgestellt? // Zašto će nestati vode?', ['to replace old pipes in the network // alte Leitungen ersetzen // zbog zamjene starih cijevi', 'because of a storm // wegen eines Sturms // zbog oluje', 'because of unpaid bills // unbezahlte Rechnungen // zbog neplaćenih računa'], 0, { a: '(Kurgusal bir duyurudur.) Değerli vatandaşlarımız; Kurgusal İlçe Belediyesi Su ve Kanalizasyon Müdürlüğü tarafından yürütülen şebeke yenileme çalışmaları kapsamında, Çınarlı ve Yeşiltepe mahallelerindeki eski boruların değiştirilmesi amacıyla, 14 Mart Salı günü saat 09.00\'dan başlayarak yaklaşık on iki saat süreyle su kesintisi uygulanacaktır. Çalışmaların tamamlanmasını müteakiben suyun kademeli olarak verilmesi planlanmakta olup, ilk saatlerde musluk suyunda geçici bulanıklık görülebileceğinden, bu sürede suyun içme amaçlı kullanılmaması önemle rica olunur. Kesinti süresince mahallelerde belirli noktalara su tankerleri yerleştirilecektir. Yaşanabilecek aksaklıklardan dolayı anlayış göstereceğinizi umar, kamuoyunun bilgisine saygıyla sunarız.' }),
      C('specific_information', 'What are residents asked not to do in the first hours afterwards? // Was soll man nicht tun? // Šta se ne preporučuje?', ['drink the tap water // Leitungswasser trinken // piti vodu iz slavine', 'use the stairs // Treppen benutzen // koristiti stepenice', 'call the municipality // anrufen // zvati općinu'], 0, { a: 'İlk saatlerde musluk suyunda geçici bulanıklık görülebileceğinden, bu sürede suyun içme amaçlı kullanılmaması önemle rica olunur.' }),
      C('listen_select', 'How long will the outage last? // Wie lange? // Koliko traje?', ['about twelve hours // etwa zwölf Stunden // oko dvanaest sati', 'two days // zwei Tage // dva dana', 'one hour // eine Stunde // jedan sat'], 0, { a: 'Saat 09.00\'dan başlayarak yaklaşık on iki saat süreyle su kesintisi uygulanacaktır.' }),
      Z('listen_complete', 'Çalışmaların tamamlanmasını ___ suyun kademeli olarak verilmesi ___.', ['müteakiben :: müteakiben,akabinde,sırasıyla', 'planlanmaktadır :: planlanmaktadır,planladık,planlansın'], null, { a: 'Çalışmaların tamamlanmasını müteakiben suyun kademeli olarak verilmesi planlanmaktadır.' }),
      I('listen_type', 'Write the closing formula. // Schreib die Schlussformel. // Napiši završnu formulu.', 'Kamuoyunun bilgisine saygıyla sunarız.|Kamuoyunun bilgisine saygıyla sunarız', { a: 'Kamuoyunun bilgisine saygıyla sunarız.' }),
    ],
  },
  5: {
    i: 'Writing: combining short, choppy sentences into a well-linked paragraph – and knowing when to stop. // Schreiben: kurze Sätze verbinden. // Pisanje: spajanje kratkih rečenica.',
    v: [
      n('okunabilirlik', 'readability // die Lesbarkeit // čitljivost'),
      adj('kesik kesik', 'choppy|in fits and starts // abgehackt // isprekidan', { id: 'kesik-kesik' }),
      ph('bağlantı kurmak', 'to make a connection|to link // eine Verbindung herstellen // uspostaviti vezu'),
    ],
    s: [
      s('Metnin okunabilirliğini artırmak için uzun cümleleri böldük.', 'We split the long sentences to improve the text\'s readability. // Für bessere Lesbarkeit. // Podijelili smo duge rečenice da bismo povećali čitljivost teksta.', 'okunabilirliğini'),
      s('Bu paragraf çok kesik kesik; cümleler birbirine bağlanmıyor.', 'This paragraph is very choppy; the sentences don\'t connect. // Der Absatz ist abgehackt. // Ovaj paragraf je vrlo isprekidan; rečenice nisu povezane.', 'kesik kesik'),
      s('İyi bir yazar, fikirler arasında doğal bir bağlantı kurar.', 'A good writer creates a natural link between ideas. // Ein guter Autor verbindet Ideen. // Dobar pisac uspostavlja prirodnu vezu među idejama.', 'bağlantı kurar'),
    ],
    x: [
      I('sentence_transformation', 'Combine (use -Ip and -ArAk): Sabah erken kalktı. Hızlıca giyindi. Koştu. Otobüse yetişti. → … // Verbinde. // Spoji.', 'Sabah erken kalkıp hızlıca giyindi ve koşarak otobüse yetişti.|Sabah erken kalkıp hızlıca giyinerek koşarak otobüse yetişti.|Sabah erken kalkıp hızlıca giyindikten sonra koşarak otobüse yetişti.'),
      C('correct_sentence_selection', 'Which version is the best-balanced combination? // Welche Version ist am ausgewogensten? // Koja verzija je najuravnoteženija?', ['Kütüphane yenilendi ve hafta sonları da açılmaya başladı; bu sayede öğrenciler sınav dönemlerinde daha rahat çalışabiliyor.', 'Kütüphane yenilendi. Açıldı. Hafta sonu. Öğrenciler çalışıyor. Sınav dönemi.', 'Kütüphanenin yenilenip hafta sonları da açılmaya başlamasıyla birlikte sınav dönemlerinde daha rahat çalışabilme imkânı bulan öğrencilerin memnuniyetinin artması dikkat çekiyor.'], 0),
      O('sentence_ordering', 'Order the linked paragraph. // Ordne den Absatz. // Poredaj paragraf.', 'Geçen yıl mahallemizdeki eski kütüphane yenilendi. || Yenileme çalışmalarının ardından kütüphane hafta sonları da açılmaya başladı. || Bu sayede öğrenciler sınav dönemlerinde sessiz bir çalışma alanı buldu. || Ancak artan ilgi nedeniyle masalar çoğu zaman yetersiz kalıyor.'),
      W('essay', 'Rewrite this choppy text as a smooth paragraph (100–130 words), using at least three different converbs and two connectors, but no sentence longer than 30 words: "Şehre yeni bir tramvay hattı yapıldı. Hat on iki kilometre. İnşaat iki yıl sürdü. Esnaf şikâyet etti. Yollar kapalıydı. Şimdi hat açıldı. İnsanlar memnun. Trafik azaldı. Bazı sorunlar var. Duraklar az. Akşam seferleri seyrek." (The text is fictional.) // Glätte den Text. // Izgladi tekst.', 100, 130, 'Şehre yapılan on iki kilometrelik yeni tramvay hattı, iki yıl süren inşaatın ardından nihayet hizmete açıldı. İnşaat boyunca yolların kapalı kalması nedeniyle esnaf sık sık şikâyet etmişti. Hat açıldıktan sonra ise tablo büyük ölçüde değişti: Tramvayı kullanmaya başlayan pek çok kişi, trafiğin belirgin biçimde azaldığını belirterek memnuniyetini dile getiriyor. Bununla birlikte bazı sorunlar hâlâ çözülmeyi bekliyor. Durakların sayısı yetersiz kaldığından bazı yolcular uzun mesafeler yürümek zorunda kalıyor. Ayrıca akşam seferlerinin seyrek olması, geç saatlerde işten dönenleri zorluyor. Belediyenin bu eksiklikleri giderip gidermeyeceğini önümüzdeki aylar gösterecek.', ['three converbs // drei Konverben // tri priloga', 'two connectors // zwei Konnektoren // dva veznika', 'max. 30 words per sentence // max. 30 Wörter // najviše 30 riječi'], { rubric: ['coherence', 'grammar', 'clarity', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: an editor and a young writer argue about clarity vs. complexity in a magazine article. // Dialog: Klarheit oder Komplexität. // Dijalog: jasnoća ili složenost.',
    v: [
      adj('girift', 'intricate|convoluted // verschachtelt|verworren // zamršen|isprepleten', { reg: 'formal' }),
      adj('dolambaçlı', 'roundabout|winding // umständlich|gewunden // zaobilazan|vijugav'),
      vb('parçalamak', 'parçalıyorum', 'to break into pieces|to split up // zerlegen|zerstückeln // rascjepkati|razbiti na dijelove'),
    ],
    s: [
      s('Romanın girift kurgusu ilk okumada pek anlaşılmıyor.', 'The novel\'s intricate plot is hard to grasp on first reading. // Die verschachtelte Handlung … // Zamršen zaplet romana teško se razumije pri prvom čitanju.', 'girift'),
      s('Sorunu dolambaçlı yollardan anlatmak yerine doğrudan söyle.', 'Instead of explaining the problem in a roundabout way, say it directly. // Sag es direkt statt umständlich. // Umjesto da problem objašnjavaš zaobilazno, reci ga direktno.', 'dolambaçlı'),
      s('Uzun cümleyi üç parçaya parçaladım.', 'I split the long sentence into three pieces. // Ich zerlegte den Satz in drei Teile. // Dugu rečenicu sam razbio na tri dijela.', 'parçaladım'),
    ],
    d: dl('Uzun cümle mi, kısa cümle mi? // Langer oder kurzer Satz? // Duga ili kratka rečenica?', 'Fictional: editor Nermin Hanım and young writer Deniz discuss Deniz\'s article. // Fiktiv: Redakteurin und junger Autor. // Izmišljeno: urednica i mladi autor.', [
      ['Nermin Hanım', 'Deniz, yazının fikirleri çok güzel ama ilk paragraf tek bir cümle ve tam yetmiş iki kelime. Okur ikinci satırda kayboluyor.', 'Deniz, the ideas in your article are great, but the first paragraph is a single sentence of exactly seventy-two words. The reader gets lost in the second line. // Ein Satz mit 72 Wörtern. // Deniz, ideje u tekstu su odlične, ali prvi paragraf je jedna rečenica od tačno sedamdeset dvije riječi. Čitalac se izgubi već u drugom redu.'],
      ['Deniz', 'Ama ben bilerek öyle yazdım. Şehrin karmaşasını cümlenin kendisiyle hissettirmek istedim. Tanpınar da uzun cümleler kurmuyor mu?', 'But I wrote it that way on purpose. I wanted the sentence itself to make you feel the chaos of the city. Doesn\'t Tanpınar write long sentences too? // Absichtlich – wie Tanpınar. // Ali namjerno sam tako napisao. Htio sam da sama rečenica dočara gradski haos. Zar i Tanpınar ne piše duge rečenice?'],
      ['Nermin Hanım', 'Kuruyor, ama onun uzun cümleleri bir müzik gibi akar; her yan cümle bir öncekini taşır. Seninkinde ise üç ayrı fikir girift biçimde iç içe geçmiş. Bu bir deneme değil, bir dergi haberi.', 'He does, but his long sentences flow like music; each clause carries the previous one. In yours, three separate ideas are intricately tangled. This is not an essay, it\'s a magazine report. // Seine fließen wie Musik; deine sind verworren. // Piše, ali njegove duge rečenice teku kao muzika; svaka zavisna rečenica nosi prethodnu. Kod tebe su tri odvojene ideje zamršeno isprepletene. Ovo nije esej, nego članak u časopisu.'],
      ['Deniz', 'Peki, kısa kısa yazarsam metin kesik kesik olmaz mı? Çocuk kitabı gibi?', 'Well, if I write in short bursts, won\'t the text become choppy? Like a children\'s book? // Wird es dann nicht abgehackt? // Dobro, ako pišem kratko, neće li tekst biti isprekidan? Kao dječija knjiga?'],
      ['Nermin Hanım', 'Ortası var. Cümleyi üçe parçala ama bağlantıyı koru: "ardından", "bu yüzden", "oysa". İstersen tek bir uzun cümleyi bırak, ama onu paragrafın en sonuna, okur ısındıktan sonra koy.', 'There\'s a middle way. Split the sentence into three but keep the links: "then", "that\'s why", "whereas". If you like, keep one long sentence, but put it at the very end of the paragraph, once the reader has warmed up. // Teile, aber verbinde; einen langen Satz ans Ende. // Postoji sredina. Razbij rečenicu na tri, ali zadrži vezu: „potom“, „zato“, „dok“. Ako hoćeš, zadrži jednu dugu rečenicu, ali je stavi na sam kraj paragrafa, kad se čitalac zagrije.'],
      ['Deniz', 'Uzun cümleyi ödül gibi sona saklamak… Bu hoşuma gitti.', 'Saving the long sentence for the end like a reward… I like that. // Den langen Satz als Belohnung… // Sačuvati dugu rečenicu za kraj kao nagradu… To mi se sviđa.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Deniz defend the long sentence? // Warum verteidigt Deniz den langen Satz? // Zašto Deniz brani dugu rečenicu?', ['to make the reader feel the city\'s chaos through the form // um das Chaos spürbar zu machen // da forma dočara gradski haos', 'because he had no time // keine Zeit // nije imao vremena', 'because the editor asked for it // die Redakteurin wollte es // urednica je to tražila'], 0),
      C('dialogue_comprehension', 'What compromise does Nermin Hanım suggest? // Welchen Kompromiss? // Koji kompromis?', ['split the sentence with connectors and keep one long sentence for the end // teilen und einen langen Satz ans Ende // razbiti uz veznike i jednu dugu rečenicu na kraj', 'delete the paragraph // Absatz löschen // obrisati paragraf', 'write only short sentences // nur kurze Sätze // samo kratke rečenice'], 0),
      C('speaker_intention', '"Bu bir deneme değil, bir dergi haberi." – Nermin Hanım is… // Nermin Hanım … // Nermin Hanım…', ['pointing out that the genre requires clarity // die Textsorte verlangt Klarheit // ukazuje da žanr traži jasnoću', 'praising the essay // lobt den Essay // hvali esej', 'refusing the article // lehnt ab // odbija članak'], 0),
      M('word_matching', [['girift', 'intricate // verschachtelt // zamršen'], ['dolambaçlı', 'roundabout // umständlich // zaobilazan'], ['kesik kesik', 'choppy // abgehackt // isprekidan'], ['parçalamak', 'to split up // zerlegen // razbiti']]),
      R('roleplay', 'You are an editor. A colleague insists that long, complicated sentences make a report "sound more professional". Disagree politely and propose a solution. // Widersprich höflich. // Učtivo se ne složi.', [
        ['Meslektaş', 'Bence uzun cümleler raporu daha profesyonel gösteriyor. Kısa cümleler çok basit duruyor.', 'I think long sentences make the report look more professional. Short sentences look too simple. // Lange Sätze wirken professioneller. // Mislim da duge rečenice čine izvještaj profesionalnijim. Kratke izgledaju prejednostavno.'],
        ['Sen', '…', true],
        ['Meslektaş', 'Peki ama hepsini kısaltırsak metin çocukça olmaz mı?', 'But if we shorten everything, won\'t it sound childish? // Wirkt das nicht kindisch? // Ali ako sve skratimo, neće li zvučati djetinjasto?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: breaking up overlong sentences for clarity – one idea per sentence, split at converbs, add connectors. // Grammatik: lange Sätze aufteilen. // Gramatika: razbijanje predugih rečenica.',
    rr: 'anlasilir',
    v: [
      ph('noktalı virgül', 'semicolon // das Semikolon // tačka-zarez'),
      vb('bölmek', 'bölüyorum', 'to divide|to split // teilen // podijeliti'),
    ],
    s: [
      s('İki bağımsız ama yakın cümleyi noktalı virgülle ayırabilirsin.', 'You can separate two independent but closely related sentences with a semicolon. // Mit Semikolon trennen. // Dvije nezavisne, ali bliske rečenice možeš odvojiti tačkom-zarezom.', 'noktalı virgülle'),
      s('Metni kısa paragraflara bölmek okuru rahatlatır.', 'Dividing the text into short paragraphs makes it easier for the reader. // Kurze Absätze entlasten. // Dijeljenje teksta na kratke paragrafe olakšava čitaocu.', 'bölmek'),
      s('Talimatlar kısa ve anlaşılır olmalı.', 'Instructions should be short and clear. // Anleitungen kurz und verständlich. // Uputstva trebaju biti kratka i razumljiva.', 'anlaşılır'),
    ],
    g: gn('tr-g-complex-sentence-chaining', 'Breaking up: 1) One main idea per sentence; more than three converbs is a warning sign. 2) Split at a converb and replace it with a finite verb + connector: …-ıp → … . Ardından …; …-dığından → … . Bu nedenle …; …-mesine rağmen → … . Buna rağmen … 3) Turn a long nominal subject (… -mAsI) into its own sentence. 4) Bring subject and verb closer. 5) Semicolon for two closely related independent clauses. Example: Faizlerin artmasıyla birlikte talebin düşmesi durgunluğu derinleştirdi. → Faizler arttı. Bu nedenle talep düştü ve durgunluk derinleşti. // Aufteilen: 1) eine Hauptidee pro Satz; mehr als drei Konverben = Warnsignal. 2) Am Konverb teilen, finites Verb + Konnektor: … . Ardından …; … . Bu nedenle …; … . Buna rağmen … 3) Lange Nominalsubjekte in eigene Sätze. 4) Subjekt und Verb näher. 5) Semikolon. // Razbijanje: 1) jedna glavna ideja po rečenici; više od tri glagolska priloga = znak upozorenja. 2) Prelomiti kod priloga, finitni glagol + veznik: … . Ardından …; … . Bu nedenle …; … . Buna rağmen … 3) Dugi nominalni subjekt u zasebnu rečenicu. 4) Subjekt bliže glagolu. 5) Tačka-zarez.', [
      ['Yağmurun durmamasına rağmen maç başladı. → Yağmur durmadı. Buna rağmen maç başladı.', 'The match started even though the rain didn\'t stop. → The rain didn\'t stop. Nevertheless the match started. // Es regnete weiter. Trotzdem begann das Spiel. // Kiša nije prestala. Uprkos tome utakmica je počela.'],
      ['Tren gecikti; bu yüzden toplantıya yetişemedim.', 'The train was late; that\'s why I couldn\'t make it to the meeting. // Der Zug war spät; deshalb … // Voz je kasnio; zato nisam stigao na sastanak.'],
    ]),
    x: [
      I('sentence_transformation', 'Break into two sentences with "Bu nedenle": Faizlerin artmasıyla konut talebi düştü. → … // Teile auf. // Podijeli.', 'Faizler arttı. Bu nedenle konut talebi düştü.|Faizler arttı. Bu nedenle konut talebi düştü'),
      I('sentence_transformation', 'Break into two sentences with "Buna rağmen": Bütçenin kısıtlı olmasına rağmen proje zamanında bitti. → … // Teile auf. // Podijeli.', 'Bütçe kısıtlıydı. Buna rağmen proje zamanında bitti.|Bütçe kısıtlıydı. Buna rağmen proje zamanında bitti'),
      C('correct_sentence_selection', 'Which is the clearest version? // Welche Version ist am klarsten? // Koja verzija je najjasnija?', ['Sınav ertelendi. Bu nedenle öğrenciler bir hafta daha çalışabilecek.', 'Sınavın ertelenmesiyle öğrencilerin bir hafta daha çalışabilme imkânı bulmasının sağlanmış olması…', 'Sınav ertelenip öğrenciler bir hafta daha çalışabilip…'], 0),
      Z('fill_blank', 'Tren gecikti___ bu yüzden toplantıya yetişemedim.', ['; :: ;,?,!']),
      C('scenario_decision', 'You write instructions for an emergency exit sign. Which style? // Notausgang-Schild. // Znak za izlaz u slučaju nužde.', ['very short sentences, one action each // sehr kurze Sätze // vrlo kratke rečenice', 'one long chained sentence // ein langer Satz // jedna duga rečenica', 'a poem // ein Gedicht // pjesma'], 0),
    ],
  },
  8: {
    i: 'Culture: Ahmet Hamdi Tanpınar and the long, musical Turkish sentence. The sample sentence below is a pastiche written for this course, not a quotation. // Kultur: Tanpınar und der lange Satz. // Kultura: Tanpınar i duga rečenica.',
    v: [
      adj('ahenkli', 'harmonious|melodious // harmonisch|wohlklingend // skladan|melodičan'),
      n('musiki', 'music (Ottoman/literary) // die Musik (gehoben) // muzika (knjiški)', { reg: 'literary', n: 'Everyday word: müzik. // Alltag: müzik. // Svakodnevno: müzik.' }),
      adj('uzun soluklu', 'long-term|long-lasting|sustained // langfristig|lang anhaltend // dugog daha|dugotrajan'),
    ],
    s: [
      s('Şairin dizeleri çok ahenkli; yüksek sesle okununca daha da güzel.', 'The poet\'s lines are very melodious; they\'re even more beautiful read aloud. // Sehr wohlklingend. // Pjesnikovi stihovi su vrlo skladni; naglas pročitani još su ljepši.', 'ahenkli'),
      s('Dedem musikiyi, özellikle eski şarkıları çok severdi.', 'My grandfather loved music, especially old songs. // Mein Großvater liebte Musik. // Djed je mnogo volio muziku, naročito stare pjesme.', 'musikiyi'),
      s('Bu, uzun soluklu bir proje; sonuçlarını ancak yıllar sonra göreceğiz.', 'This is a long-term project; we\'ll see the results only years later. // Ein langfristiges Projekt. // Ovo je dugoročan projekat; rezultate ćemo vidjeti tek nakon nekoliko godina.', 'uzun soluklu'),
    ],
    c: 'Ahmet Hamdi Tanpınar (1901–1962) was a poet, novelist, essayist and literary historian who taught at Istanbul University. His best-known novels are Huzur ("A Mind at Peace", 1949) and Saatleri Ayarlama Enstitüsü ("The Time Regulation Institute", serialised in the 1950s and published as a book in 1961); his essay book Beş Şehir (1946) describes Ankara, Erzurum, Konya, Bursa and Istanbul. Tanpınar is famous for long, rhythmic sentences that move like music: clause follows clause, often linked by -ken, -dıkça, -ip and relative participles, while images of light, water, time, dream and memory accumulate until the main verb finally arrives. Readers either love this "musiki" or find it demanding. Themes include time, memory, the relationship between the Ottoman past and modern Türkiye, and the city of Istanbul. Below is a sentence written for this course "in the spirit of" such prose – not a quotation: "Akşamüstü, vapurun ağır ağır iskeleden uzaklaştığı, suyun üstünde dağılan ışıkların bir an için bütün şehri eski bir şarkının hatırasına çevirdiği o kısa zamanda, ben de, yıllardır unuttuğumu sandığım bir sesin içimde yeniden konuşmaya başladığını, ve bu sesin aslında hiç susmamış olduğunu anladım." Count the converbs and participles before the final verb anladım. Bosnian readers may compare the long sentence with the prose of Meša Selimović, whose Derviš i smrt is also known for its meditative, flowing style. // Ahmet Hamdi Tanpınar (1901–1962) war Dichter, Romancier, Essayist und Literaturhistoriker an der Universität Istanbul. Bekannteste Romane: Huzur (1949) und Saatleri Ayarlama Enstitüsü (in den 1950ern als Fortsetzung, 1961 als Buch); Essayband Beş Şehir (1946) über Ankara, Erzurum, Konya, Bursa und Istanbul. Berühmt für lange, rhythmische Sätze: Nebensatz folgt auf Nebensatz (-ken, -dıkça, -ip, Partizipien), Bilder von Licht, Wasser, Zeit, Traum und Erinnerung häufen sich, bis das Hauptverb kommt. Themen: Zeit, Erinnerung, das Verhältnis von osmanischer Vergangenheit und moderner Türkei, Istanbul. Der Beispielsatz oben ist für diesen Kurs geschrieben („im Geist“ dieser Prosa), kein Zitat. Bosnische Leser können an Meša Selimovićs Derviš i smrt denken. // Ahmet Hamdi Tanpınar (1901–1962) bio je pjesnik, romanopisac, esejista i historičar književnosti koji je predavao na Univerzitetu u Istanbulu. Najpoznatiji romani: Huzur (1949) i Saatleri Ayarlama Enstitüsü (u nastavcima 1950-ih, kao knjiga 1961); knjiga eseja Beş Şehir (1946) o Ankari, Erzurumu, Konyi, Bursi i Istanbulu. Poznat po dugim, ritmičnim rečenicama: zavisna rečenica slijedi zavisnu (-ken, -dıkça, -ip, participi), slike svjetla, vode, vremena, sna i sjećanja se gomilaju dok ne stigne glavni glagol. Teme: vrijeme, sjećanje, odnos osmanske prošlosti i moderne Turske, Istanbul. Gornja rečenica napisana je za ovaj kurs „u duhu“ takve proze, nije citat. Bosanski čitaoci mogu se sjetiti proze Meše Selimovića i romana Derviš i smrt.',
    x: [
      C('mc_comprehension', 'What is typical of Tanpınar\'s sentences? // Was ist typisch? // Šta je tipično?', ['long, rhythmic chains of clauses before the main verb // lange, rhythmische Ketten // duge, ritmične povezane rečenice', 'very short telegram style // Telegrammstil // telegrafski stil', 'lots of dialogue and slang // Dialog und Slang // dijalozi i sleng'], 0),
      C('specific_information', 'In the pastiche sentence, what is the final main verb? // Hauptverb? // Glavni glagol?', ['anladım', 'uzaklaştığı', 'çevirdiği'], 0),
      C('true_false', 'The sample sentence is a quotation from Huzur. // Der Beispielsatz stammt aus Huzur. // Primjer je citat iz Huzura.', TF, 1),
      M('word_matching', [['Huzur', '1949 novel // Roman 1949 // roman iz 1949.'], ['Saatleri Ayarlama Enstitüsü', 'satirical novel about time // satirischer Roman // satirični roman'], ['Beş Şehir', 'essays on five cities // Essays über fünf Städte // eseji o pet gradova']]),
      W('open_question', 'Write ONE long sentence (40–60 words) in a Tanpınar-like style about a moment you remember – one finite verb at the end, using -ken, -DIkçA and participles. // Schreib einen langen Satz. // Napiši jednu dugu rečenicu.', 40, 60, 'Kış sabahları, annemin mutfakta çay demlerken mırıldandığı o eski türkünün, buğulu camların ardında yavaş yavaş aydınlanan sokağın sessizliğine karıştığı ve ben yatağımda uyanık yatarken her nefeste biraz daha büyüdüğünü hissettiğim o kısa anları, aradan bunca yıl geçtikçe daha da derin bir özlemle hatırlıyorum.', ['one finite verb // ein finites Verb // jedan finitni glagol', '-ken, -DIkçA', 'participles // Partizipien // participi']),
    ],
  },
  9: {
    i: 'Speaking: explaining a process fluently (paper recycling) with chained sequence markers. // Sprechen: einen Ablauf erklären. // Govor: objasniti proces.',
    v: [
      ph('kâğıt hamuru', 'paper pulp // der Papierbrei // papirna kaša'),
      n('mürekkep', 'ink // die Tinte // mastilo'),
      vb('preslemek', 'presliyorum', 'to press // pressen // presovati'),
      n('elek', 'sieve|screen // das Sieb // sito'),
    ],
    s: [
      s('Eski kâğıtlar suyla karıştırılarak kâğıt hamuruna dönüştürülür.', 'Old paper is mixed with water and turned into pulp. // Altpapier wird zu Brei. // Stari papir se miješa s vodom i pretvara u papirnu kašu.', 'kâğıt hamuruna'),
      s('Kalemin mürekkebi bitmiş, başka bir tane var mı?', 'The pen has run out of ink – is there another one? // Die Tinte ist leer. // Olovci je nestalo mastila, ima li još jedna?', 'mürekkebi'),
      s('Islak kâğıt tabakaları presleyerek suyu alıyoruz.', 'We remove the water by pressing the wet sheets. // Wir pressen das Wasser heraus. // Presovanjem mokrih listova uklanjamo vodu.', 'presleyerek'),
      s('Unu elekten geçirmeyi unutma.', 'Don\'t forget to sift the flour. // Mehl sieben nicht vergessen. // Ne zaboravi prosijati brašno.', 'elekten'),
    ],
    x: [
      P('presentation', { q: 'Explain in about 90 seconds how waste paper is recycled, using -Ip, -ArAk, -DIktAn sonra and sequence markers (öncelikle, ardından, akabinde, son olarak). // Erkläre das Papierrecycling. // Objasni recikliranje papira.', m: 'Kâğıdın geri dönüşümü birkaç aşamadan oluşur. Öncelikle atık kâğıtlar toplanıp türlerine göre ayrıştırılır. Ardından bu kâğıtlar suyla karıştırılarak kâğıt hamuruna dönüştürülür. Hamur, eleklerden geçirildikten sonra içindeki zımba teli ve plastik gibi yabancı maddelerden arındırılır. Akabinde mürekkep temizleme işlemi yapılır. Temizlenen hamur ince bir tabaka hâlinde yayılıp preslenerek suyundan arındırılır. Son olarak tabakalar sıcak silindirlerden geçirilerek kurutulur ve rulo hâline getirilir. Böylece eski bir gazete, yeni bir defterin sayfasına dönüşebilir.', e: ['Öncelikle', 'toplanıp', 'karıştırılarak', 'geçirildikten sonra', 'Son olarak'] }),
      O('sentence_ordering', 'Put the steps in order. // Ordne die Schritte. // Poredaj korake.', 'Atık kâğıtlar toplanıp ayrıştırılır. || Kâğıtlar suyla karıştırılarak hamur hâline getirilir. || Hamur eleklerden geçirilir. || Mürekkep temizlenir. || Hamur preslenip kurutulur.'),
      P('read_aloud', { t: 'Temizlenen hamur ince bir tabaka hâlinde yayılıp preslenerek suyundan arındırılır.' }),
      R('guided_conversation', 'A friend asks how to apply for a residence permit renewal (keep it general). Explain the steps fluently in order, and check that they understood. // Erkläre die Schritte. // Objasni korake.', [
        ['Arkadaş', 'İkamet iznimi uzatmam gerekiyor ama nereden başlayacağımı bilmiyorum. Genel olarak süreç nasıl işliyor?', 'I need to extend my residence permit but I don\'t know where to start. How does the process generally work? // Wie läuft das? // Moram produžiti boravišnu dozvolu, ali ne znam odakle početi. Kako generalno teče postupak?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Belgeleri hazırladıktan sonra ne yapacağım?', 'What do I do after preparing the documents? // Und danach? // Šta da radim nakon što pripremim dokumente?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: converbs, chaining, formal connectors, breaking up sentences, Tanpınar. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Uzun cümle kurmak bir sanat, onu bölebilmek ise bir erdemdir.', 'Building a long sentence is an art; being able to break it up is a virtue. // Lange Sätze sind Kunst, sie zu teilen eine Tugend. // Graditi dugu rečenicu je umjetnost, a znati je razbiti vrlina.', 'bölebilmek'),
    ],
    x: [
      Z('multiple_blanks', 'Raporu oku___ notlarımı aldım. · Kimseye danış___ karar verdi. · Ben uyur___ kardeşim çalıştı.', ['yup :: yup,yarak,yunca', 'madan :: madan,ıp,arak', 'ken :: ken,up,arak']),
      M('word_matching', [['müteakiben', 'ardından'], ['netice itibarıyla', 'sonuç olarak'], ['girift', 'karmaşık, iç içe'], ['askıya almak', 'geçici olarak durdurmak']]),
      C('reverse_translation', 'He answered the question without thinking. // Er antwortete, ohne nachzudenken. // Odgovorio je na pitanje bez razmišljanja.', ['Soruyu düşünmeden cevapladı.', 'Soruyu düşünüp cevapladı.', 'Soruyu düşünerek cevapladı.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Uzun cümle kurmak bir sanat, onu bölebilmek ise bir erdemdir.|Uzun cümle kurmak bir sanat; onu bölebilmek ise bir erdemdir.', { a: 'Uzun cümle kurmak bir sanat, onu bölebilmek ise bir erdemdir.' }),
      C('listen_select', 'What will happen right after the meeting? // Was passiert gleich nach dem Treffen? // Šta će se desiti odmah nakon sastanka?', ['a press statement // eine Presseerklärung // saopćenje za medije', 'a dinner // ein Abendessen // večera', 'nothing // nichts // ništa'], 0, { a: 'Toplantının sona ermesini müteakiben basına kısa bir açıklama yapılacaktır.' }),
      W('essay', 'Write formal instructions (120–150 words) for new library users (fictional library): how to register, borrow and return books. Use chained converbs where natural, but keep every sentence clear. // Formelle Anleitung (120–150 Wörter). // Formalna uputstva (120–150 riječi).', 120, 150, '(Kurgusal bir kütüphane için örnek metindir.)\n\nYeni Kullanıcılar İçin Bilgilendirme\n\nKütüphanemize üye olmak için kimlik belgenizle birlikte danışma masasına başvurmanız yeterlidir. Başvuru formunu doldurup imzaladıktan sonra üye kartınız aynı gün teslim edilir.\n\nKitap ödünç almak isteyen kullanıcılar, kataloğu tarayarak aradıkları eserin rafını belirleyebilir. Seçilen kitaplar, kart okutularak self-servis cihazlarından ya da danışma masasından alınır. Bir seferde en fazla beş kitap ödünç alınabilir.\n\nÖdünç alınan kitapların iki hafta içinde iade edilmesi gerekmektedir. Süresi dolmadan önce internet sayfamız üzerinden bir kez uzatma yapılabilir. İade işlemleri, kütüphanenin girişindeki iade kutusu kullanılarak mesai saatleri dışında da gerçekleştirilebilir.\n\nKitapların zamanında iade edilmesi, diğer kullanıcıların da yararlanabilmesi açısından önem taşımaktadır. Anlayışınız için teşekkür ederiz.', ['clear steps // klare Schritte // jasni koraci', 'converbs // Konverben // glagolski prilozi', 'formal register // formelles Register // formalni registar'], { rubric: ['clarity', 'grammar', 'formality', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
