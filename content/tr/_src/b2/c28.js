const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { rev } = require('./_x');

// B2 c28 — Gönüllülük ve Sivil Toplum (complex-relative-clauses). Volunteers, NGO, campaign and event are fictional.
const ch = {
  1: {
    i: 'Civil society vocabulary: NGO, donation, donor, solidarity, social responsibility, philanthropist, non-profit, advocacy, contribution, becoming a member. // Wortschatz Zivilgesellschaft. // Vokabular civilnog društva.',
    r: 'sivil-toplum gonullu dernek yardimsever farkindalik',
    v: [
      ph('sivil toplum kuruluşu', 'non-governmental organisation (NGO) // die Nichtregierungsorganisation (NGO) // nevladina organizacija'),
      n('bağış', 'donation // die Spende // donacija|prilog'),
      n('bağışçı', 'donor // der Spender // donator'),
      n('dayanışma', 'solidarity // die Solidarität // solidarnost'),
      ph('sosyal sorumluluk', 'social responsibility // die soziale Verantwortung // društvena odgovornost'),
      n('hayırsever', 'philanthropist|benefactor // der Wohltäter // dobrotvor|humanista'),
      adj('kâr amacı gütmeyen', 'non-profit // gemeinnützig // neprofitni'),
      n('savunuculuk', 'advocacy // die Interessenvertretung // zagovaranje'),
      n('katkı', 'contribution // der Beitrag // doprinos'),
      ph('üye olmak', 'to become a member // Mitglied werden // postati član'),
    ],
    s: [
      s('Çevre alanında çalışan birçok sivil toplum kuruluşu var.', 'There are many NGOs working in the environmental field. // Es gibt viele NGOs im Umweltbereich. // Postoje mnoge nevladine organizacije koje rade u oblasti okoliša.', 'sivil toplum kuruluşu'),
      s('Toplanan bağışların tamamı okul kitaplarına harcandı.', 'All the donations collected were spent on school books. // Alle Spenden gingen in Schulbücher. // Sve prikupljene donacije potrošene su na školske knjige.', 'bağışların'),
      s('Bağışçıların isimleri kendi istekleri üzerine gizli tutuldu.', 'At their own request the donors\' names were kept confidential. // Auf eigenen Wunsch blieben die Spender anonym. // Na vlastiti zahtjev imena donatora su ostala tajna.', 'Bağışçıların'),
      s('Zor günlerde komşular arasındaki dayanışma çok önemliydi.', 'In hard times solidarity between neighbours was very important. // In schweren Zeiten war Nachbarschaftssolidarität wichtig. // U teškim danima solidarnost među komšijama bila je vrlo važna.', 'dayanışma'),
      s('Şirket, sosyal sorumluluk projesi kapsamında köy okullarına bilgisayar gönderdi.', 'As part of a social responsibility project, the company sent computers to village schools. // Im Rahmen eines CSR-Projekts schickte die Firma Computer an Dorfschulen. // U okviru projekta društvene odgovornosti firma je seoskim školama poslala računare.', 'sosyal sorumluluk'),
      s('Kütüphane, adını vermek istemeyen bir hayırsever tarafından yaptırıldı.', 'The library was built by a benefactor who did not want to give his name. // Die Bibliothek ließ ein anonymer Wohltäter bauen. // Biblioteku je dao izgraditi dobrotvor koji nije želio otkriti ime.', 'hayırsever'),
      s('Kâr amacı gütmeyen kuruluşlar da muhasebe kayıtlarını düzenli tutmak zorunda.', 'Non-profit organisations also have to keep their accounts properly. // Auch gemeinnützige Organisationen müssen Buch führen. // I neprofitne organizacije moraju uredno voditi knjigovodstvo.', 'Kâr amacı gütmeyen'),
      s('Dernek, engelli hakları konusunda savunuculuk yapıyor.', 'The association does advocacy work on disability rights. // Der Verein setzt sich für Behindertenrechte ein. // Udruženje se bavi zagovaranjem prava osoba s invaliditetom.', 'savunuculuk'),
      s('Küçük de olsa her katkı değerlidir.', 'Every contribution is valuable, however small. // Jeder Beitrag zählt, auch ein kleiner. // Svaki doprinos je vrijedan, makar i mali.', 'katkı'),
      s('Geçen ay bir doğa koruma derneğine üye oldum.', 'Last month I became a member of a nature conservation association. // Letzten Monat wurde ich Mitglied eines Naturschutzvereins. // Prošlog mjeseca postao sam član udruženja za zaštitu prirode.', 'üye oldum'),
    ],
    x: [
      M('word_matching', [['bağış', 'donation // Spende // donacija'], ['dayanışma', 'solidarity // Solidarität // solidarnost'], ['hayırsever', 'benefactor // Wohltäter // dobrotvor'], ['savunuculuk', 'advocacy // Interessenvertretung // zagovaranje'], ['katkı', 'contribution // Beitrag // doprinos']]),
      K('word_categorization', [['people // Personen // osobe', ['bağışçı', 'hayırsever', 'gönüllü']], ['organisations // Organisationen // organizacije', ['dernek', 'vakıf', 'sivil toplum kuruluşu']]]),
      C('vocabulary_in_context', 'Bu kuruluş ___; elde ettiği gelirin tamamını projelere harcıyor.', ['kâr amacı gütmüyor', 'iflas etti', 'toptan satış yapıyor'], 0),
      M('definition_matching', [['bağışçı', 'Karşılık beklemeden para ya da eşya veren kişi.'], ['sosyal sorumluluk', 'Bir kurumun topluma karşı üstlendiği görev.'], ['savunuculuk', 'Bir grubun haklarını kamuoyu ve yetkililer önünde dile getirme.']]),
      C('synonym_selection', 'Closest to "hayırsever"? // Am nächsten? // Najbliže?', ['iyiliksever', 'cimri', 'yatırımcı'], 0),
      I('vocabulary_recall', 'Turkish for "to become a member"? // Türkisch für „Mitglied werden“? // Turski za „postati član“?', 'üye olmak'),
    ],
  },
  2: {
    i: 'Reading: after an earthquake – a (fictional) volunteer\'s account. // Lesen: nach einem Erdbeben – Bericht einer (fiktiven) Freiwilligen. // Čitanje: nakon zemljotresa – svjedočanstvo (izmišljene) volonterke.',
    r: 'bagis dayanisma enkaz cadir battaniye',
    v: [
      ph('arama kurtarma', 'search and rescue // die Suche und Rettung // potraga i spašavanje'),
      n('afetzede', 'disaster victim|survivor // das Katastrophenopfer // žrtva katastrofe|stradalnik'),
      n('erzak', 'provisions|food supplies // der Proviant|die Lebensmittel // namirnice|zalihe hrane'),
      n('koordinasyon', 'coordination // die Koordination // koordinacija'),
      ph('seferber olmak', 'to mobilise // sich mobilisieren // mobilizirati se'),
      ph('deprem bölgesi', 'earthquake zone // das Erdbebengebiet // područje pogođeno zemljotresom'),
    ],
    s: [
      s('Arama kurtarma ekipleri gece boyunca çalıştı.', 'Search and rescue teams worked throughout the night. // Die Rettungsteams arbeiteten die ganze Nacht. // Ekipe za potragu i spašavanje radile su cijelu noć.', 'Arama kurtarma'),
      s('Afetzedelerin en çok ihtiyaç duyduğu şey güvenli bir barınaktı.', 'What the disaster survivors needed most was safe shelter. // Am dringendsten brauchten die Betroffenen eine sichere Unterkunft. // Stradalima je najviše trebalo sigurno sklonište.', 'Afetzedelerin'),
      s('Kamyonlara un, yağ ve konserveden oluşan erzak yüklendi.', 'Provisions of flour, oil and tinned food were loaded onto the lorries. // Mehl, Öl und Konserven wurden verladen. // Na kamione su utovarene namirnice: brašno, ulje i konzerve.', 'erzak'),
      s('İlk günlerde en büyük sorun koordinasyon eksikliğiydi.', 'In the first days the biggest problem was the lack of coordination. // Anfangs fehlte vor allem Koordination. // Prvih dana najveći problem bio je nedostatak koordinacije.', 'koordinasyon'),
      s('Haberi duyan bütün mahalle bir saat içinde seferber oldu.', 'The whole neighbourhood, hearing the news, mobilised within an hour. // Das ganze Viertel mobilisierte sich in einer Stunde. // Cijela mahala je u roku od sat vremena bila mobilizirana.', 'seferber oldu'),
      s('Deprem bölgesine giden yollar karla kapanmıştı.', 'The roads to the earthquake zone were blocked by snow. // Die Straßen ins Erdbebengebiet waren verschneit. // Putevi prema području pogođenom zemljotresom bili su zatrpani snijegom.', 'Deprem bölgesine'),
    ],
    rd: rd('Depremden sonra gönüllüler', 'story',
      'DEPREMDEN SONRA GÖNÜLLÜLER\n(Kurgusal bir gönüllünün anlatımı)\n\nO sabah haberleri açtığımda gördüğüm görüntüleri hiç unutmayacağım. Yıkılan binalar, enkazın başında bekleyen insanlar, soğukta battaniyeye sarılmış çocuklar… İlk hissettiğim şey çaresizlikti. Ama öğleden sonra üniversitedeki arkadaşlarımdan bir mesaj geldi: "Spor salonunda yardım toplanıyor. Gelebilen gelsin."\n\nSalona vardığımda gözlerime inanamadım. Yüzlerce insan, birbirini hiç tanımayan insanlar, aynı amaç için seferber olmuştu. Kimi koli bantlıyor, kimi gelen erzakı türlerine göre ayırıyor, kimi de kamyonlara yük taşıyordu. Bağış getirenlerin arasında bir torba bebek bezi getiren yaşlı bir teyze de vardı, bir kamyon dolusu malzeme gönderen bir firma da.\n\nİkinci gün gönüllülerle deprem bölgesine gittim. Orada öğrendiğim ilk şey, iyi niyetin tek başına yetmediğiydi. Bazı yerlere aynı malzemeden tonlarca gelmiş, bazı köylere ise hiçbir şey ulaşmamıştı. Asıl ihtiyaç duyulan şey koordinasyondu: Kimin neye ihtiyacı olduğunu bilen, gelen yardımı doğru yere yönlendiren bir sistem. Arama kurtarma ekiplerinin yanında, listeleri tutan, telefonla köyleri arayan, ihtiyaçları kaydeden gönüllüler de en az onlar kadar önemliydi.\n\nBir akşam çadır kentte tanıştığım bir kadın bana şöyle dedi: "Getirdiğiniz yemek için teşekkürler, ama en çok, bizi unutmadığınızı görmek iyi geldi." O an, yardımın sadece malzeme olmadığını anladım.\n\nAradan aylar geçti. Haberler başka konulara döndü, ama bölgedeki ihtiyaçlar bitmedi. Şimdi bir dernekte, afetzede çocuklara yönelik bir eğitim projesinde düzenli olarak çalışıyorum. Bu deneyimden çıkardığım ders şu: Afetten sonraki ilk günlerde herkes yardım etmek ister. Asıl önemli olan, kameralar gittikten sonra da orada kalabilmek.',
      null,
      [
        q('main_idea', 'Anlatıcının vardığı en önemli sonuç nedir?', ['Yardımın sürekli ve düzenli olması gerekir', 'Sadece para bağışı işe yarar', 'Gönüllülere ihtiyaç yoktur'], 0),
        q('specific_information', 'Bölgede asıl eksik olan neydi?', ['Koordinasyon', 'Battaniye', 'Gönüllü'], 0),
        q('mc_comprehension', 'Çadır kentteki kadının sözleri neyi gösteriyor?', ['Manevi desteğin de çok değerli olduğunu', 'Yemeğin kötü olduğunu', 'Yardımın gereksiz olduğunu'], 0),
        q('true_false', 'Anlatıcı bugün artık gönüllü çalışmıyor.', ['Doğru', 'Yanlış'], 1, 'She works regularly on an education project in an association. // Sie arbeitet regelmäßig in einem Projekt. // Redovno radi na obrazovnom projektu u udruženju.'),
        q('contextual_vocabulary', '"Kameralar gittikten sonra" ifadesi ne anlama geliyor?', ['Konu medyanın gündeminden çıktıktan sonra', 'Fotoğraf çekmek yasaklandıktan sonra', 'Gece olduktan sonra'], 0),
      ],
      [['çaresizlik', 'helplessness // Hilflosigkeit // bespomoćnost'], ['bantlamak', 'to tape // zukleben // zalijepiti trakom'], ['bebek bezi', 'nappy, diaper // Windel // pelena'], ['yönlendirmek', 'to direct, route // lenken // usmjeriti'], ['çadır kent', 'tent city // Zeltstadt // šatorsko naselje'], ['iyi gelmek', 'to do (someone) good // guttun // prijati']]),
    x: [
      O('sentence_ordering', 'Order the narrator\'s experience. // Ordne die Erlebnisse. // Poredaj iskustva.', 'Haberlerde yıkılan binaları gördü. || Arkadaşlarından bir mesaj aldı. || Spor salonunda yardım toplamaya katıldı. || Gönüllülerle deprem bölgesine gitti. || Bugün bir dernekte eğitim projesinde çalışıyor.'),
      C('long_reading', 'What surprised the narrator in the disaster area? // Was überraschte sie? // Šta ju je iznenadilo?', ['some places got too much of the same aid, others nothing // manche Orte bekamen zu viel, andere nichts // negdje previše iste pomoći, negdje ništa', 'there were no volunteers // keine Helfer // nije bilo volontera', 'the weather was warm // es war warm // bilo je toplo'], 0),
      I('sentence_transformation', 'Relative clause: İnsanlar enkazın başında bekliyordu. → Enkazın başında … insanlar // Relativsatz. // Relativna rečenica.', 'Enkazın başında bekleyen insanlar'),
      W('summarization', 'Summarise the account in 60–80 words. Use at least two relative clauses (-An / -DIk). // Fasse den Bericht zusammen. // Sažmi svjedočanstvo.', 60, 80, 'Anlatıcı, depremden sonra arkadaşlarının organize ettiği yardım toplama çalışmasına katıldı. Salonda birbirini tanımayan yüzlerce insan aynı amaç için çalışıyordu. Deprem bölgesine gittiğinde, iyi niyetin yeterli olmadığını ve gelen yardımı doğru yere yönlendiren bir koordinasyona ihtiyaç olduğunu gördü. Tanıştığı bir kadın, unutulmadıklarını görmenin onlara iyi geldiğini söyledi. Anlatıcı bugün afetzede çocuklara yönelik bir projede çalışıyor.', ['main events // Hauptereignisse // glavni događaji', 'lesson learned // Lehre // pouka', 'relative clauses // Relativsätze // relativne rečenice']),
    ],
  },
  3: {
    i: 'Relative clauses review: -(y)An (subject), -DIK + possessive (object/other), -(y)AcAK + possessive (future). // Relativsätze – Wiederholung. // Relativne rečenice – ponavljanje.',
    r: 'afetzede erzak koordinasyon deprem-bolgesi',
    v: [
      ph('ihtiyaç sahibi', 'person in need // der Bedürftige // osoba u potrebi'),
      ph('el uzatmak', 'to lend a hand|to reach out // die Hand reichen|helfen // pružiti ruku|pomoći'),
    ],
    s: [
      s('Toplanan kışlıklar ihtiyaç sahibi ailelere dağıtıldı.', 'The winter clothes collected were distributed to families in need. // Die Winterkleidung ging an bedürftige Familien. // Prikupljena zimska odjeća podijeljena je porodicama u potrebi.', 'ihtiyaç sahibi'),
      s('Zor durumdaki komşusuna ilk el uzatan o oldu.', 'He was the first to lend a hand to his neighbour in trouble. // Er half dem Nachbarn als Erster. // On je prvi pružio ruku komšiji u nevolji.', 'el uzatan'),
    ],
    g: gn('tr-g-complex-relative-clauses', 'Review of the three main participles used as relative clauses (the clause comes BEFORE the noun): 1) -(y)An when the noun is the SUBJECT of the clause: yardım eden gönüllü (the volunteer who helps/helped), enkazda bekleyen insanlar. Tense comes from context. 2) -DIK + possessive when the noun is the OBJECT or another element (place, time, means): gönüllülerin topladığı bağışlar (the donations the volunteers collected), kaldığımız çadır (the tent we stayed in), tanıştığım kadın (the woman I met). The subject of the clause takes the genitive: gönüllülerin topladığı. 3) -(y)AcAK + possessive for future/intended: dağıtacağımız erzak (the provisions we will distribute), gideceğimiz köy. -(y)AcAK without possessive for subject: gelecek gönüllüler (volunteers who will come). 4) With var/yok: ihtiyacı olan aileler (families who need…), arabası olmayan gönüllüler. 5) Passive participles make neutral, formal descriptions: toplanan bağışlar (donations collected), yapılacak işler (tasks to be done). // Wiederholung der drei Partizipien (Relativsatz steht VOR dem Nomen): 1) -(y)An, wenn das Nomen SUBJEKT ist: yardım eden gönüllü. 2) -DIK + Possessiv bei Objekt/Ort/Zeit: gönüllülerin topladığı bağışlar, kaldığımız çadır; Subjekt im Genitiv. 3) -(y)AcAK + Possessiv für Zukunft: dağıtacağımız erzak; ohne Possessiv für Subjekt: gelecek gönüllüler. 4) var/yok: ihtiyacı olan aileler. 5) Passivpartizipien: toplanan bağışlar, yapılacak işler. // Ponavljanje tri glavna participa (relativna rečenica stoji ISPRED imenice): 1) -(y)An kad je imenica SUBJEKAT: yardım eden gönüllü. 2) -DIK + posvojni nastavak za objekat/mjesto/vrijeme: gönüllülerin topladığı bağışlar, kaldığımız çadır; subjekat u genitivu. 3) -(y)AcAK + posvojni za budućnost: dağıtacağımız erzak; bez posvojnog za subjekat: gelecek gönüllüler. 4) var/yok: ihtiyacı olan aileler. 5) Pasivni particip: toplanan bağışlar, yapılacak işler.', [
      ['Derneğin geçen kış açtığı aşevi hâlâ her gün yüzlerce kişiye yemek veriyor.', 'The soup kitchen the association opened last winter still feeds hundreds of people every day. // Die Suppenküche des Vereins versorgt täglich Hunderte. // Javna kuhinja koju je udruženje otvorilo prošle zime i dalje svaki dan hrani stotine ljudi.'],
      ['Yarın kuracağımız stantta gönüllü olmak isteyenlere bilgi vereceğiz.', 'At the stand we\'ll set up tomorrow, we\'ll inform those who want to volunteer. // Am Stand, den wir morgen aufbauen, informieren wir Interessierte. // Na štandu koji ćemo sutra postaviti informisat ćemo one koji žele volontirati.'],
    ]),
    x: [
      Z('affix_exercise', 'Kampanyaya katıl___ öğrenciler · Gönüllüler___ hazırla___ koliler · Yarın git___ köy', ['an :: an,dığı,acak', 'in :: in,i,e', 'dığı :: dığı,an,mış', 'eceğimiz :: eceğimiz,en,tik']),
      I('sentence_transformation', 'Combine: Gönüllüler bağış topladı. Bağışlar okula gönderildi. → Gönüllülerin … // Verbinde. // Spoji.', 'Gönüllülerin topladığı bağışlar okula gönderildi.'),
      C('correct_sentence_selection', 'Which means "the families who need help"? // Welcher Ausdruck? // Koji izraz?', ['yardıma ihtiyacı olan aileler', 'yardıma ihtiyaç olduğu aileler', 'ailelerin ihtiyacı yardım'], 0),
      C('case_selection', '___ kurduğu dernek on yıldır çalışıyor.', ['Annemin', 'Annem', 'Annemi'], 0),
      K('word_categorization', [['-(y)An (subject) // Subjekt // subjekat', ['yardım eden kişi', 'enkazda bekleyen aile']], ['-DIK (object/other) // Objekt/anderes // objekat/ostalo', ['tanıştığım kadın', 'kaldığımız çadır']]]),
    ],
  },
  4: {
    i: 'Listening: a radio spot and interview for an NGO campaign (fictional NGO). // Hören: Kampagne einer NGO (fiktiv). // Slušanje: kampanja nevladine organizacije (izmišljeno).',
    r: 'ihtiyac-sahibi sivil-toplum-kurulusu bagis katki',
    v: [
      ph('yardım kampanyası', 'aid|fundraising campaign // die Hilfskampagne // humanitarna kampanja'),
      ph('bağış toplamak', 'to collect donations|to raise funds // Spenden sammeln // prikupljati donacije'),
      ph('kan bağışı', 'blood donation // die Blutspende // darivanje krvi'),
      ph('fark yaratmak', 'to make a difference // etwas bewirken // napraviti razliku'),
    ],
    s: [
      s('Okul, kış için bir yardım kampanyası başlattı.', 'The school launched an aid campaign for the winter. // Die Schule startete eine Winterhilfe. // Škola je pokrenula humanitarnu kampanju za zimu.', 'yardım kampanyası'),
      s('Öğrenciler kütüphane için internetten bağış topladı.', 'The students raised funds online for the library. // Die Schüler sammelten online Spenden. // Učenici su putem interneta prikupili donacije za biblioteku.', 'bağış topladı'),
      s('Kan bağışı yapmadan önce iyi kahvaltı etmek gerekiyor.', 'You should have a good breakfast before giving blood. // Vor der Blutspende gut frühstücken. // Prije darivanja krvi treba dobro doručkovati.', 'Kan bağışı'),
      s('Haftada iki saat bile bir çocuğun hayatında fark yaratabilir.', 'Even two hours a week can make a difference in a child\'s life. // Schon zwei Stunden pro Woche können viel bewirken. // Čak i dva sata sedmično mogu napraviti razliku u životu djeteta.', 'fark yaratabilir'),
    ],
    x: [
      C('extended_listening', 'What is the campaign for? // Wofür ist die Kampagne? // Za šta je kampanja?', ['reading mentors and books for children in village schools // Lesepaten und Bücher für Dorfschulen // mentori za čitanje i knjige za seoske škole', 'building a hospital // Krankenhaus bauen // izgradnja bolnice', 'animal shelters // Tierheime // skloništa za životinje'], 0, { a: '(Kurgusal bir kampanya.) Sunucu: Stüdyomuzda "Kitap Köprüsü" derneğinden Burcu Hanım var. Hoş geldiniz. Burcu: Hoş bulduk. Kampanyamızın adı "Bir Kitap, Bir Saat". Köy okullarında okuyan çocuklara iki şey götürmek istiyoruz: kitap ve zaman. Bağışlanan kitaplarla okullarda küçük kütüphaneler kuruyoruz. Ama sadece kitap yetmiyor; çocuklarla birlikte okuyacak gönüllülere de ihtiyacımız var. Sunucu: Gönüllüler ne yapıyor? Burcu: Haftada bir saat, çevrim içi ya da yüz yüze, bir çocukla kitap okuyorlar. Geçen yıl katılan gönüllülerin çoğu bu yıl da devam etti. Öğretmenlerin anlattığına göre, düzenli okuyan çocukların derse katılımı belirgin şekilde arttı. Sunucu: Dinleyicilerimiz nasıl katkıda bulunabilir? Burcu: Üç yolu var: kitap bağışlamak, bağış toplamak için kendi çevresinde küçük bir etkinlik düzenlemek ya da gönüllü okuma arkadaşı olmak. Web sitemizden başvurabilirler. Haftada bir saat, bir çocuğun hayatında gerçekten fark yaratabilir.' }),
      M('listen_match', [['kampanyanın adı', 'Bir Kitap, Bir Saat'], ['gönüllünün süresi', 'haftada bir saat'], ['katkı yolu sayısı', 'üç'], ['başvuru yeri', 'web sitesi']], { a: 'Kampanyamızın adı "Bir Kitap, Bir Saat". Haftada bir saat. Üç yolu var. Web sitemizden başvurabilirler.' }),
      C('listen_select', 'According to teachers, what changed? // Was hat sich laut Lehrern geändert? // Šta se prema nastavnicima promijenilo?', ['children who read regularly participate more in class // regelmäßige Leser beteiligen sich mehr // djeca koja redovno čitaju više učestvuju na času', 'test scores doubled // Noten verdoppelt // ocjene su se udvostručile', 'nothing yet // noch nichts // još ništa'], 0, { a: 'Öğretmenlerin anlattığına göre, düzenli okuyan çocukların derse katılımı belirgin şekilde arttı.' }),
      C('speaker_intention', 'Why does Burcu say "sadece kitap yetmiyor"? // Warum sagt sie das? // Zašto to kaže?', ['to explain why volunteers are needed too // um Freiwillige zu begründen // da objasni zašto trebaju i volonteri', 'to stop book donations // Spenden stoppen // da zaustavi donacije knjiga', 'to criticise schools // Schulen kritisieren // da kritikuje škole'], 0, { a: 'Ama sadece kitap yetmiyor; çocuklarla birlikte okuyacak gönüllülere de ihtiyacımız var.' }),
      Z('listen_complete', 'Çocuklarla birlikte oku___ gönüllülere de ihtiyacımız var.', ['yacak :: yacak,duğu,yan'], null, { a: 'Çocuklarla birlikte okuyacak gönüllülere de ihtiyacımız var.' }),
    ],
  },
  5: {
    i: 'Writing: a volunteer application – motivation, relevant experience, availability. // Schreiben: eine Bewerbung als Freiwillige(r). // Pisanje: prijava za volontiranje.',
    r: 'yardim-kampanyasi fark-yaratmak motivasyon basvuru-formu',
    v: [
      ph('ilk yardım', 'first aid // die Erste Hilfe // prva pomoć'),
      ph('gönüllü olmak', 'to volunteer // sich freiwillig melden // volontirati|biti volonter'),
      vb('teşvik etmek', 'teşvik ediyorum', 'to encourage|to promote // ermutigen|fördern // podsticati|ohrabriti'),
    ],
    s: [
      s('Kızılay\'ın ilk yardım kursuna katıldım ve sertifikamı aldım.', 'I attended a Turkish Red Crescent first-aid course and got my certificate. // Ich machte einen Erste-Hilfe-Kurs beim Roten Halbmond. // Pohađao sam kurs prve pomoći Turskog Crvenog polumjeseca i dobio certifikat.', 'ilk yardım'),
      s('Emekli olduktan sonra hastanede gönüllü olmaya karar verdi.', 'After retiring she decided to volunteer at the hospital. // Nach der Rente wurde sie Freiwillige im Krankenhaus. // Nakon penzionisanja odlučila je volontirati u bolnici.', 'gönüllü olmaya'),
      s('Öğretmenimiz bizi sosyal projelere katılmaya teşvik ederdi.', 'Our teacher used to encourage us to take part in social projects. // Unsere Lehrerin ermutigte uns zu sozialen Projekten. // Naša nastavnica nas je podsticala da učestvujemo u društvenim projektima.', 'teşvik ederdi'),
    ],
    x: [
      M('match_headings', [['Motivasyon', 'Çocukluğumda bir kütüphane projesinden çok faydalandım; şimdi ben de katkıda bulunmak istiyorum.'], ['Deneyim', 'İki yıl boyunca bir derneğin ödev yardım grubunda çalıştım.'], ['Beceriler', 'İlk yardım sertifikam var ve iyi derecede İngilizce biliyorum.'], ['Uygunluk', 'Hafta sonları ve çarşamba akşamları müsaitim.']]),
      K('word_categorization', [['suits an application // passt zur Bewerbung // prikladno za prijavu', ['Bu projede yer almak beni çok mutlu eder.', 'Daha önce benzer bir projede çalıştım.']], ['unsuitable // unpassend // neprikladno', ['Boş vaktim çok, sıkılıyorum.', 'Sertifika lazım, o yüzden başvuruyorum.']]]),
      I('sentence_transformation', 'Formal: Çocuklarla çalışmayı seviyorum. → Çocuklarla çalışmaktan büyük … // Formeller. // Formalnije.', 'Çocuklarla çalışmaktan büyük keyif alıyorum.|Çocuklarla çalışmaktan büyük mutluluk duyuyorum.|Çocuklarla çalışmaktan büyük zevk alıyorum.'),
      W('formal_email', 'Apply as a volunteer to the (fictional) "Kitap Köprüsü" association (130–170 words): why you want to volunteer, relevant experience and skills, when you are available, and a polite closing. Use at least three relative clauses (e.g. katıldığım proje, çocuklarla çalışan gönüllüler). // Bewerbung als Freiwillige(r). // Prijava za volontiranje.', 130, 170, 'Konu: "Bir Kitap, Bir Saat" kampanyası için gönüllü başvurusu\n\nSayın Kitap Köprüsü Derneği Yetkilisi,\n\nRadyoda dinlediğim röportajdan sonra kampanyanıza gönüllü olarak katılmak istedim. Ben Sarajevo\'da yaşayan, Türkçe öğrenen bir öğretmenlik öğrencisiyim. Çocukluğumda mahallemizdeki küçük kütüphaneden çok faydalandım; o kütüphaneyi kuran gönüllüler sayesinde okumayı sevdim. Şimdi ben de aynı katkıyı başka çocuklara sunmak istiyorum.\n\nGeçen yıl, şehrimizdeki bir derneğin yürüttüğü ödev yardım projesinde altı ay çalıştım. Bu projede, okuma güçlüğü çeken çocuklarla birebir çalışmayı öğrendim. Ayrıca ilk yardım sertifikam var.\n\nÇevrim içi okuma saatlerine haftada bir ya da iki kez katılabilirim; en uygun olduğum zamanlar salı ve perşembe akşamlarıdır.\n\nBaşvurumu değerlendirdiğiniz için teşekkür eder, olumlu yanıtınızı beklerim.\n\nSaygılarımla,\nLejla Hadžić', ['motivation // Motivation // motivacija', 'experience + skills // Erfahrung + Fähigkeiten // iskustvo + vještine', 'availability // Verfügbarkeit // dostupnost', 'three relative clauses // drei Relativsätze // tri relativne rečenice'], { rubric: ['task', 'formality', 'structure', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: organising a charity bazaar (kermes) for an animal shelter (fictional). // Dialog: einen Wohltätigkeitsbasar organisieren (fiktiv). // Dijalog: organizacija dobrotvornog bazara (izmišljeno).',
    r: 'bagis-toplamak gonullu-olmak katki',
    v: [
      n('kermes', 'charity bazaar|fête // der Wohltätigkeitsbasar // dobrotvorni bazar'),
      n('barınak', 'shelter (esp. animal) // das Tierheim|die Unterkunft // sklonište|azil'),
      ph('sokak hayvanları', 'stray animals // die Streuner // napuštene životinje (lutalice)'),
    ],
    s: [
      s('Okulun kermesinde annelerin yaptığı börekler bir saatte bitti.', 'At the school bazaar the pastries made by the mothers were gone in an hour. // Die Börek waren in einer Stunde weg. // Na školskom bazaru pite koje su napravile majke nestale su za sat vremena.', 'kermesinde'),
      s('Şehrin barınağında üç yüzden fazla köpek bakılıyor.', 'More than three hundred dogs are cared for at the city shelter. // Im städtischen Tierheim leben über 300 Hunde. // U gradskom azilu brine se o više od tristo pasa.', 'barınağında'),
      s('Mahallemizdeki sokak hayvanları için kışın kulübe yapıyoruz.', 'In winter we build shelters for the stray animals in our neighbourhood. // Im Winter bauen wir Hütten für Streuner. // Zimi pravimo kućice za napuštene životinje u našem kvartu.', 'sokak hayvanları'),
    ],
    d: dl('Kermes planı // Basarplanung // Plan bazara', 'Fictional: student volunteers Deniz, Amra and Kerem plan a bazaar to raise money for a local animal shelter. // Fiktiv: Studierende planen einen Basar für ein Tierheim. // Izmišljeno: studenti volonteri planiraju bazar za azil.', [
      ['Deniz', 'Arkadaşlar, barınağın kış için ihtiyacı olan şeylerin listesi geldi: mama, battaniye, veteriner masrafları. Hedefimiz kermesten en az otuz bin lira toplamak.', 'Friends, the list of what the shelter needs for the winter has arrived: food, blankets, vet costs. Our goal is to raise at least thirty thousand lira from the bazaar. // Die Liste ist da: Futter, Decken, Tierarztkosten. Ziel: 30.000 Lira. // Prijatelji, stigao je spisak onoga što azilu treba za zimu: hrana, deke, veterinarski troškovi. Cilj nam je s bazara prikupiti najmanje trideset hiljada lira.'],
      ['Amra', 'Ben satılacak ürünleri toplamayı üstlenebilirim. Evinde el işi yapan teyzeleri tanıyorum; birkaçı örgü ve takı bağışlamak istiyor.', 'I can take on collecting the items to be sold. I know some ladies who do handicrafts at home; a few want to donate knitting and jewellery. // Ich sammle die Verkaufsware; einige Damen spenden Strick und Schmuck. // Ja mogu preuzeti prikupljanje stvari za prodaju. Znam neke tete koje kod kuće rade ručne radove; nekoliko njih želi donirati pletivo i nakit.'],
      ['Kerem', 'Süper. Ben de yiyecek standını organize ederim. Ama gıda satışı için okul yönetiminden izin almamız gerekebilir; sorduktan sonra size dönerim.', 'Great. I\'ll organise the food stand. But we may need permission from the school administration to sell food; I\'ll get back to you after I ask. // Ich organisiere den Essensstand, frage aber erst die Schulleitung. // Super. Ja ću organizovati štand s hranom. Ali za prodaju hrane možda trebamo dozvolu uprave; javit ću vam kad pitam.'],
      ['Deniz', 'Bir de şeffaflık konusu var. Toplanan paranın nereye harcandığını herkesin görebilmesi için kermesten sonra bir rapor paylaşalım.', 'And there\'s the issue of transparency. So that everyone can see where the money raised is spent, let\'s share a report after the bazaar. // Für Transparenz teilen wir danach einen Bericht. // Tu je i pitanje transparentnosti. Da svi vide gdje je potrošen prikupljeni novac, podijelimo izvještaj nakon bazara.'],
      ['Amra', 'Çok doğru. Barınaktan sahiplendirilecek köpeklerin fotoğraflarını da asabiliriz. Belki gelenlerden biri bir köpeği sahiplenir.', 'Very true. We could also put up photos of the dogs that are up for adoption from the shelter. Maybe one of the visitors will adopt a dog. // Wir könnten Fotos der Hunde aufhängen, die vermittelt werden. // Tačno. Mogli bismo okačiti i fotografije pasa iz azila koji traže dom. Možda neko od posjetilaca udomi psa.'],
      ['Kerem', 'Harika fikir. O zaman yapılacaklar listesini çıkaralım: izin, ürünler, afiş, fotoğraflar, rapor.', 'Great idea. Then let\'s make a to-do list: permission, items, poster, photos, report. // Machen wir eine To-do-Liste. // Odlična ideja. Onda napravimo spisak zadataka: dozvola, proizvodi, plakat, fotografije, izvještaj.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What will Kerem do first? // Was macht Kerem zuerst? // Šta će Kerem prvo uraditi?', ['ask the school for permission to sell food // die Schule um Erlaubnis fragen // pitati školu za dozvolu', 'buy blankets // Decken kaufen // kupiti deke', 'adopt a dog // einen Hund adoptieren // udomiti psa'], 0),
      C('dialogue_comprehension', 'Why does Deniz want a report after the bazaar? // Warum ein Bericht? // Zašto izvještaj?', ['for transparency about how the money is spent // für Transparenz // radi transparentnosti', 'for a newspaper // für eine Zeitung // za novine', 'for the exam // für die Prüfung // za ispit'], 0),
      I('sentence_transformation', 'Participle as noun: işler yapılacak → "yapılacak işler" → the to-do list = … listesi // Partizip als Nomen. // Particip kao imenica.', 'yapılacaklar listesi|Yapılacaklar listesi'),
      C('dialogue_completion', 'Amra: Birkaç teyze örgü bağışlamak istiyor. — Kerem: ___', ['Ne güzel! Bağışlayanlara kermeste teşekkür edelim.', 'Örgü kimse almaz.', 'Bu bizim işimiz değil.'], 0),
      R('roleplay', 'You call a local bakery to ask if they would donate cakes for your (fictional) charity bazaar. Explain the cause, what you need and what you can offer in return (e.g. thanks on the poster). // Bitte eine Bäckerei um eine Spende. // Zamoli pekaru za donaciju.', [
        ['Fırıncı', 'Alo, Güneş Fırını, buyurun.', 'Hello, Güneş Bakery, how can I help? // Hallo, Bäckerei Güneş. // Halo, pekara Güneş, izvolite.'],
        ['Sen', '…', true],
        ['Fırıncı', 'Hmm, kaç kişi gelecek? Ne kadar kek lazım?', 'Hmm, how many people will come? How much cake do you need? // Wie viele Leute? Wie viel Kuchen? // Hmm, koliko ljudi dolazi? Koliko kolača treba?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Participles as nouns: gelenler, yardım edenler, ihtiyacı olanlar, yapılacaklar, söylediklerin. // Partizipien als Nomen. // Participi kao imenice.',
    r: 'kermes barinak sokak-hayvanlari',
    v: [
      ph('kamu yararı', 'public benefit|public interest // das Gemeinwohl // javni interes|opće dobro'),
      ph('hesap vermek', 'to account for|to be accountable // Rechenschaft ablegen // polagati račune'),
    ],
    s: [
      s('Bu dernek, kamu yararına çalışan bir kuruluş olarak tanınıyor.', 'This association is recognised as an organisation working for the public benefit. // Der Verein gilt als gemeinnützig. // Ovo udruženje je priznato kao organizacija koja radi u javnom interesu.', 'kamu yararına'),
      s('Bağış toplayan herkes, parayı nasıl harcadığının hesabını vermeli.', 'Everyone who collects donations should account for how they spend the money. // Wer Spenden sammelt, muss Rechenschaft ablegen. // Svako ko prikuplja donacije treba polagati račune kako troši novac.', 'hesabını vermeli'),
    ],
    g: gn('tr-g-complex-relative-clauses', 'Participles can stand without a noun and then work as nouns (headless relative clauses). They take plural, possessive and case endings like any noun: 1) -(y)An + -lAr = "those who…": gelenler (those who came), yardım edenler (those who helped), bilmeyenler (those who don\'t know). Gönüllü olmak isteyenler formu doldursun. 2) With var/yok: ihtiyacı olanlar (those in need), arabası olmayanlar. 3) -DIK + possessive = "what/the thing that…": söylediklerin (what you said), gördüklerimiz (what we saw), yaşadıkları (what they went through). Afetzedelerin yaşadıklarını anlattı. 4) -(y)AcAK + -lAr = "things to be done/that will…": yapılacaklar (things to do), alınacaklar listesi (shopping list), gelecekler (those who will come). 5) Case endings: Yardım edenlere teşekkür ederiz (dative). Kampanyayı destekleyenlerin sayısı arttı (genitive). Bu kitaplar okumak isteyenler için (postposition). // Partizipien ohne Nomen funktionieren als Nomen und nehmen Plural, Possessiv und Kasus: 1) -(y)An + -lAr = „die, welche…“: gelenler, yardım edenler, bilmeyenler. 2) var/yok: ihtiyacı olanlar. 3) -DIK + Possessiv = „was…“: söylediklerin, gördüklerimiz, yaşadıkları. 4) -(y)AcAK + -lAr: yapılacaklar, alınacaklar listesi. 5) Kasus: Yardım edenlere teşekkür ederiz. Destekleyenlerin sayısı arttı. // Participi bez imenice funkcionišu kao imenice i primaju množinu, posvojni nastavak i padež: 1) -(y)An + -lAr = „oni koji…“: gelenler, yardım edenler, bilmeyenler. 2) var/yok: ihtiyacı olanlar. 3) -DIK + posvojni = „ono što…“: söylediklerin, gördüklerimiz, yaşadıkları. 4) -(y)AcAK + -lAr: yapılacaklar, alınacaklar listesi. 5) Padeži: Yardım edenlere teşekkür ederiz. Destekleyenlerin sayısı arttı.', [
      ['Kampanyaya destek verenlerin çoğu ilk kez bağış yapıyordu.', 'Most of those who supported the campaign were donating for the first time. // Die meisten Unterstützer spendeten zum ersten Mal. // Većina onih koji su podržali kampanju donirala je prvi put.'],
      ['Gönüllülerin anlattıkları beni çok etkiledi.', 'What the volunteers told me moved me deeply. // Was die Freiwilligen erzählten, berührte mich sehr. // Ono što su volonteri ispričali duboko me dirnulo.'],
    ]),
    x: [
      Z('affix_exercise', 'Kermese gel___ çok memnun kaldı. · Söyle___ hepsini not aldım. · Yapıl___ listesini masaya astık.', ['enler :: enler,diğim,ecek', 'diklerinin :: diklerinin,yenler,ecekler', 'acaklar :: acaklar,anlar,dıklar']),
      I('sentence_transformation', 'Headless: Yardım eden insanlara teşekkür ederiz. → Yardım … teşekkür ederiz. // Ohne Nomen. // Bez imenice.', 'Yardım edenlere teşekkür ederiz.'),
      C('reverse_translation', 'Those who want to volunteer should fill in the form. // Wer helfen will, soll das Formular ausfüllen. // Oni koji žele volontirati neka popune obrazac.', ['Gönüllü olmak isteyenler formu doldursun.', 'Gönüllü olmak istedikler formu doldursun.', 'Gönüllü olmak isteyecek formu doldursun.'], 0),
      M('word_matching', [['yapılacaklar', 'things to do // To-dos // zadaci'], ['ihtiyacı olanlar', 'those in need // Bedürftige // oni kojima treba'], ['yaşadıkları', 'what they went through // was sie erlebten // ono što su proživjeli'], ['gelenler', 'those who came // die Gekommenen // oni koji su došli']]),
      C('correct_sentence_selection', 'Which is correct? // Welcher Satz ist korrekt? // Koja je tačna?', ['Destekleyenlerin sayısı her gün artıyor.', 'Destekleyenler sayısı her gün artıyor.', 'Desteklediklerin sayısı her gün artıyor.'], 0),
    ],
  },
  8: {
    i: 'Culture: imece and vakıf – traditions of solidarity, from village work to foundations and "suspended bread". // Kultur: imece und vakıf – Traditionen der Solidarität. // Kultura: imece i vakuf – tradicije solidarnosti.',
    r: 'imece dayanisma hayirsever kamu-yarari',
    v: [
      n('vakıf', 'foundation|charitable endowment (waqf) // die Stiftung // vakuf|zadužbina|fondacija'),
      ph('askıda ekmek', '"suspended bread" (bread pre-paid for someone in need) // „aufgehängtes Brot“ // „okačeni hljeb“'),
    ],
    s: [
      s('Bu çeşme yüzyıllar önce bir vakıf tarafından yaptırılmış.', 'This fountain was built centuries ago by a charitable foundation. // Der Brunnen wurde vor Jahrhunderten von einer Stiftung gebaut. // Ovu česmu je prije nekoliko stoljeća dao izgraditi vakuf.', 'vakıf'),
      s('Fırına girdiğimde kasadaki askıda ekmek panosunda beş ekmek yazıyordu.', 'When I entered the bakery, the suspended-bread board by the till showed five loaves. // Auf der Tafel standen fünf „aufgehängte“ Brote. // Kad sam ušao u pekaru, na tabli „okačeni hljeb“ kod kase pisalo je pet hljebova.', 'askıda ekmek'),
    ],
    c: 'Solidarity has old roots in Turkish culture. Imece is the traditional practice of a village or neighbourhood working together without pay on a task that is too big for one family – bringing in the harvest, building a house, preparing winter food such as tarhana or pekmez – with the expectation that the help will be returned. In Bosnia the same custom is known as moba. The vakıf (waqf, Bosnian: vakuf) is a charitable endowment: in the Ottoman period wealthy people, including women, dedicated property so that its income would permanently fund public services such as mosques, schools, libraries, soup kitchens (imaret), fountains, bridges and caravanserais. Many Ottoman towns grew around such foundations. In Sarajevo, for example, the 16th-century endowment of Gazi Husrev-beg funded a mosque, a madrasa, a library and other buildings, and the Gazi Husrev-begov vakuf still exists today. In modern Türkiye, foundations (vakıf) and associations (dernek) are the two main legal forms of civil society organisations, and historical foundations are overseen by a state directorate (Vakıflar Genel Müdürlüğü). Everyday forms of solidarity are also visible: in some bakeries you can pay for an extra loaf to be "hung up" (askıda ekmek) for someone who cannot afford it, and during Ramadan many municipalities and associations organise iftar meals. In recent decades volunteer organisations for search and rescue, education, animal welfare and the environment have become an important part of civil society, especially after natural disasters. // Solidarität hat alte Wurzeln. Imece ist gemeinsame, unbezahlte Arbeit eines Dorfes oder Viertels – Ernte, Hausbau, Wintervorräte wie tarhana oder pekmez – mit der Erwartung der Gegenseitigkeit; in Bosnien heißt das moba. Der vakıf (Waqf, bosnisch vakuf) ist eine Stiftung: In osmanischer Zeit widmeten Wohlhabende, auch Frauen, Besitz, dessen Erträge dauerhaft Moscheen, Schulen, Bibliotheken, Armenküchen (imaret), Brunnen, Brücken und Karawansereien finanzierten. Viele Städte wuchsen um solche Stiftungen. In Sarajevo finanzierte die Stiftung von Gazi Husrev-beg aus dem 16. Jahrhundert Moschee, Medrese, Bibliothek u. a.; der Gazi Husrev-begov vakuf besteht bis heute. In der heutigen Türkei sind Stiftungen (vakıf) und Vereine (dernek) die zwei Hauptrechtsformen der Zivilgesellschaft; historische Stiftungen beaufsichtigt eine staatliche Direktion (Vakıflar Genel Müdürlüğü). Alltagssolidarität: In manchen Bäckereien bezahlt man ein Brot extra für Bedürftige (askıda ekmek); im Ramadan organisieren Gemeinden und Vereine Iftar-Essen. In den letzten Jahrzehnten wurden Freiwilligenorganisationen für Rettung, Bildung, Tierschutz und Umwelt – besonders nach Naturkatastrophen – wichtig. // Solidarnost ima stare korijene. Imece je zajednički, neplaćeni rad sela ili mahale – žetva, gradnja kuće, zimnica poput tarhane ili pekmeza – uz očekivanje da će se pomoć vratiti; u Bosni se isti običaj zove moba. Vakıf (bos. vakuf) je zadužbina: u osmanskom periodu imućni ljudi, i žene, zavještali su imovinu čiji je prihod trajno finansirao džamije, škole, biblioteke, imarete, česme, mostove i karavan-saraje. Mnogi gradovi su rasli oko takvih vakufa. U Sarajevu je vakuf Gazi Husrev-bega iz 16. stoljeća finansirao džamiju, medresu, biblioteku i drugo, a Gazi Husrev-begov vakuf postoji i danas. U današnjoj Turskoj vakufi (vakıf) i udruženja (dernek) dva su glavna pravna oblika civilnog društva; historijske vakufe nadzire državna direkcija (Vakıflar Genel Müdürlüğü). Svakodnevna solidarnost: u nekim pekarama možete platiti hljeb više za nekoga ko ga ne može kupiti (askıda ekmek); u ramazanu općine i udruženja organizuju iftare. Posljednjih decenija volonterske organizacije za spašavanje, obrazovanje, zaštitu životinja i okoliš – posebno nakon prirodnih katastrofa – postale su važan dio civilnog društva.',
    x: [
      C('mc_comprehension', 'What is imece? // Was ist imece? // Šta je imece?', ['unpaid communal work, with help returned later // unbezahlte Gemeinschaftsarbeit auf Gegenseitigkeit // neplaćeni zajednički rad uz uzvraćanje pomoći', 'a paid seasonal job // bezahlter Saisonjob // plaćeni sezonski posao', 'a religious holiday // religiöser Feiertag // vjerski praznik'], 0),
      M('word_matching', [['imece', 'moba // moba // moba'], ['vakıf', 'endowment, foundation // Stiftung // vakuf'], ['imaret', 'soup kitchen // Armenküche // imaret, javna kuhinja'], ['askıda ekmek', 'suspended bread // aufgehängtes Brot // okačeni hljeb']]),
      C('true_false', 'According to the text, only men could found a vakıf in the Ottoman period. // Nur Männer gründeten Stiftungen. // Samo muškarci su osnivali vakufe.', TF, 1),
      C('specific_information', 'Which services did vakıfs fund? // Was finanzierten Stiftungen? // Šta su vakufi finansirali?', ['schools, libraries, fountains, bridges // Schulen, Bibliotheken, Brunnen, Brücken // škole, biblioteke, česme, mostove', 'armies // Armeen // vojske', 'private palaces // Privatpaläste // privatne palate'], 0),
      W('open_question', 'Describe a form of solidarity you know from your town or family (imece/moba, a foundation, a neighbourhood initiative). Is it still alive today? (80–110 words; use at least two participles as nouns, e.g. ihtiyacı olanlar, katılanlar.) // Beschreibe eine Form von Solidarität. // Opiši oblik solidarnosti.', 80, 110, 'Dedemin köyünde moba geleneği hâlâ yaşıyor. Sonbaharda bir ailenin mısırı toplanacağı zaman bütün komşular gelir. Katılanlar sabahtan akşama kadar çalışır, ev sahibi de akşam herkese yemek verir. Ertesi hafta başka bir ailenin tarlasına gidilir. Şehirde ise bu gelenek daha çok dayanışma gruplarına dönüştü: Bizim mahallede ihtiyacı olanlar için bir paylaşım rafı var; isteyenler oraya kıyafet ya da yiyecek bırakıyor, ihtiyacı olanlar da alıyor. Bence biçim değişse de öz aynı kaldı.', ['description // Beschreibung // opis', 'today // heute // danas', 'participles as nouns // Partizipien als Nomen // participi kao imenice']),
    ],
  },
  9: {
    i: 'Speaking: motivating volunteers – a short, persuasive call to action. // Sprechen: Freiwillige motivieren. // Govor: motivisanje volontera.',
    r: 'vakif askida-ekmek fark-yaratmak tesvik-etmek',
    v: [
      vb('koordine etmek', 'koordine ediyorum', 'to coordinate // koordinieren // koordinirati'),
      ph('proje yazmak', 'to write a (funding) proposal // einen Projektantrag schreiben // pisati projekat (za finansiranje)'),
    ],
    s: [
      s('Elif, yüz gönüllüyü üç farklı mahallede koordine ediyor.', 'Elif coordinates a hundred volunteers in three different neighbourhoods. // Elif koordiniert hundert Freiwillige. // Elif koordinira stotinu volontera u tri različite mahale.', 'koordine ediyor'),
      s('Derneğin hibe alabilmesi için iyi proje yazmak şart.', 'For the association to get a grant, writing a good proposal is essential. // Für Fördergelder braucht es gute Anträge. // Da bi udruženje dobilo grant, neophodno je napisati dobar projekat.', 'proje yazmak'),
    ],
    x: [
      O('sentence_ordering', 'Order a short motivational speech. // Ordne die Rede. // Poredaj govor.', 'Hepinize geldiğiniz için teşekkür ederim. || Geçen yıl kırk gönüllüyle iki yüz çocuğa ulaştık. || Bu yıl hedefimiz bu sayıyı ikiye katlamak. || Bunun için haftada sadece bir saatinize ihtiyacımız var. || Aramıza katılmak isteyenler çıkışta bizimle konuşabilir.'),
      K('word_categorization', [['motivating // motivierend // motivirajuće', ['Her katkı fark yaratır.', 'Birlikte çok daha güçlüyüz.']], ['demotivating // demotivierend // demotivirajuće', ['Zaten hiçbir şey değişmez.', 'Bu iş sizin için çok zor olabilir.']]]),
      P('presentation', { q: 'Give a 1–2 minute speech to new volunteers of a (fictional) NGO: thank them, tell a short story or result, explain what they will do, and close with a call to action. Use at least two headless participles (katılanlar, ihtiyacı olanlar, yapılacaklar). // Rede vor neuen Freiwilligen. // Govor novim volonterima.', m: 'Sevgili arkadaşlar, bugün burada olduğunuz için hepinize teşekkür ederim. Geçen kış başlattığımız "Sıcak Çorba" projesine katılanlar, üç ayda on bin kâse çorba dağıttı. Bunu yapanlar sizin gibi, işten ya da okuldan sonra gelen insanlardı. Bu yıl ihtiyacı olanların sayısı daha fazla, bu yüzden sizlere ihtiyacımız var. Yapılacaklar aslında basit: sebze doğramak, çorba dağıtmak, insanlarla sohbet etmek. Ama unutmayın: Bir kâse çorba, birine "Seni görüyoruz" demenin en sıcak yolu. Kayıt masası kapının yanında. Hadi, başlayalım!', e: ['teşekkür ederim', 'katılanlar', 'ihtiyacı olanlar', 'yapılacaklar', 'call to action'] }),
      C('appropriate_response', 'A volunteer says: "Yaptığımız işin bir anlamı var mı, bilmiyorum." Best reply? // Ein Freiwilliger zweifelt. // Volonter sumnja.', ['Anlıyorum; gel, geçen ay ulaştığımız ailelerin bize yazdıklarını birlikte okuyalım.', 'Yoksa bırak.', 'Herkes öyle düşünür, boş ver.'], 0),
      P('read_aloud', { t: 'Kampanyaya destek verenlerin, ihtiyacı olanlara ulaşmamıza yardım eden herkesin emeğine teşekkür ediyoruz.' }),
    ],
  },
  10: {
    i: 'Chapter review: volunteering, civil society and complex relative clauses. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Gönüllülerin koordine ettiği kermesten toplananlar barınağa bağışlandı.', 'What was raised at the bazaar coordinated by volunteers was donated to the shelter. // Der Erlös des Basars ging an das Tierheim. // Ono što je prikupljeno na bazaru koji su koordinirali volonteri donirano je azilu.', 'toplananlar'),
    ],
    x: [
      Z('multiple_blanks', 'Kampanyaya katıl___ teşekkür ederiz. Gönüllülerin topla___ bağışlar köye gönderildi. Yarın dağıt___ erzak hazır. Yardıma ihtiyacı ol___ listesi güncellendi.', ['anlara :: anlara,anlar,dıklara', 'dığı :: dığı,yan,acak', 'acağımız :: acağımız,an,dık', 'anların :: anların,anlar,duğu']),
      M('word_matching', [['bağışçı', 'donor // Spender // donator'], ['afetzede', 'disaster survivor // Katastrophenopfer // stradalnik'], ['kermes', 'charity bazaar // Wohltätigkeitsbasar // dobrotvorni bazar'], ['vakıf', 'foundation // Stiftung // vakuf'], ['savunuculuk', 'advocacy // Interessenvertretung // zagovaranje']]),
      I('grammar_correction', 'Correct: Gönüllüler topladığı bağışlar okula gitti. // Korrigiere. // Ispravi.', 'Gönüllülerin topladığı bağışlar okula gitti.'),
      C('reverse_translation', 'What they went through cannot be described in words. // Was sie erlebten, ist unbeschreiblich. // Ono što su proživjeli ne može se opisati riječima.', ['Yaşadıkları kelimelerle anlatılamaz.', 'Yaşayanlar kelimelerle anlatılamaz.', 'Yaşayacakları kelimelerle anlatılmaz mı.'], 0),
      C('listen_select', 'What is announced? // Was wird angekündigt? // Šta se najavljuje?', ['a blood donation day at the town hall on Saturday // Blutspendetag am Samstag im Rathaus // dan darivanja krvi u subotu u općini', 'a concert // ein Konzert // koncert', 'a new school // eine neue Schule // nova škola'], 0, { a: 'Duyuru: Cumartesi günü belediye binasında kan bağışı günü düzenleniyor. Bağış yapmak isteyenlerin kimlik kartlarını yanlarında getirmeleri rica olunur.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Küçük de olsa her katkı değerlidir.', { a: 'Küçük de olsa her katkı değerlidir.' }),
      C('scenario_decision', 'You collected money for a cause, but some donors ask how it was spent. Best? // Spender fragen nach der Verwendung. // Donatori pitaju kako je novac potrošen.', ['Publish a clear report with receipts. // Klaren Bericht mit Belegen veröffentlichen. // Objaviti jasan izvještaj s računima.', 'Ignore the questions. // Fragen ignorieren. // Ignorisati pitanja.', 'Say it\'s confidential. // Sagen, es sei geheim. // Reći da je tajna.'], 0),
      R('interactive_conversation', 'A friend says volunteering is pointless because "the state should do it". Discuss politely, give examples and find common ground. // Ein Freund hält Ehrenamt für sinnlos. // Prijatelj misli da je volontiranje besmisleno.', [
        ['Arkadaş', 'Bence gönüllülük gereksiz. Bu işleri devlet yapmalı, vatandaş değil.', 'I think volunteering is unnecessary. The state should do these things, not citizens. // Das sollte der Staat machen. // Mislim da je volontiranje nepotrebno. To treba raditi država, a ne građani.'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ama gönüllüler olunca devlet sorumluluğu üzerinden atmıyor mu?', 'But when there are volunteers, doesn\'t the state shift the responsibility off itself? // Schiebt der Staat dann nicht Verantwortung ab? // Ali kad ima volontera, ne prebacuje li država odgovornost sa sebe?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
ch[10].r = rev(ch);
module.exports = ch;
