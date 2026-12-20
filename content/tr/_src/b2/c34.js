const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { rev } = require('./_x');

// B2 c34 — Deneme Yazmak (discourse-markers-advanced). Model essay and workshop written for the course (fictional people); essayists facts listed in REVIEW_NOTES.
const ch = {
  1: {
    i: 'Essay vocabulary: essay, paragraph, body, main idea, supporting idea, topic sentence, to illustrate, bibliography, original, plagiarism. // Wortschatz: Essay. // Vokabular: esej.',
    r: 'taslak uslup akici tutarli alinti-yapmak',
    v: [
      n('deneme', 'essay; trial|attempt // der Essay; Versuch // esej; pokušaj'),
      n('paragraf', 'paragraph // der Absatz // pasus|odlomak'),
      n('gelişme', 'body (of an essay); development // der Hauptteil; die Entwicklung // razrada; razvoj'),
      ph('ana düşünce', 'main idea|central message // der Hauptgedanke // glavna misao'),
      ph('yardımcı düşünce', 'supporting idea // der Nebengedanke // pomoćna misao'),
      ph('konu cümlesi', 'topic sentence // der Themensatz // tematska rečenica'),
      vb('örneklendirmek', 'örneklendiriyorum', 'to illustrate with examples // mit Beispielen veranschaulichen // ilustrovati primjerima'),
      n('kaynakça', 'bibliography|references // das Literaturverzeichnis // bibliografija|popis literature'),
      adj('özgün', 'original // originell|eigenständig // originalan'),
      n('intihal', 'plagiarism // das Plagiat // plagijat'),
    ],
    s: [
      s('Deneme, yazarın bir konuyu kişisel bakış açısıyla ele aldığı bir türdür.', 'The essay is a genre in which the writer treats a topic from a personal point of view. // Im Essay behandelt der Autor ein Thema persönlich. // Esej je žanr u kojem autor temu obrađuje iz lične perspektive.', 'Deneme'),
      s('Her paragraf tek bir düşünce etrafında toplanmalı.', 'Each paragraph should be built around a single idea. // Jeder Absatz um einen Gedanken. // Svaki pasus treba biti okupljen oko jedne misli.', 'paragraf'),
      s('Gelişme bölümünde iki örnek ve bir karşı görüş var.', 'The body contains two examples and an opposing view. // Im Hauptteil: zwei Beispiele und eine Gegenmeinung. // U razradi su dva primjera i jedno suprotno mišljenje.', 'Gelişme'),
      s('Metnin ana düşüncesini bir cümleyle yazın.', 'Write the main idea of the text in one sentence. // Schreiben Sie den Hauptgedanken in einem Satz. // Napišite glavnu misao teksta jednom rečenicom.', 'ana düşüncesini'),
      s('Bu yardımcı düşünce ana fikri güçlendirmiyor, dağıtıyor.', 'This supporting idea doesn\'t strengthen the main idea; it scatters it. // Dieser Nebengedanke lenkt ab. // Ova pomoćna misao ne jača glavnu ideju, nego je raspršuje.', 'yardımcı düşünce'),
      s('İyi bir konu cümlesi paragrafın neyi anlatacağını hemen gösterir.', 'A good topic sentence shows at once what the paragraph is about. // Ein guter Themensatz zeigt sofort den Inhalt. // Dobra tematska rečenica odmah pokazuje o čemu je pasus.', 'konu cümlesi'),
      s('Soyut fikirlerinizi gündelik hayattan örneklerle örneklendirin.', 'Illustrate your abstract ideas with examples from everyday life. // Veranschaulichen Sie abstrakte Ideen mit Alltagsbeispielen. // Apstraktne ideje ilustrujte primjerima iz svakodnevnog života.', 'örneklendirin'),
      s('Ödevin sonuna yararlandığın kitapları gösteren bir kaynakça ekle.', 'Add a bibliography of the books you used at the end of the assignment. // Füge ein Literaturverzeichnis hinzu. // Na kraj rada dodaj bibliografiju knjiga koje si koristio.', 'kaynakça'),
      s('Jüri, en özgün bakış açısına sahip denemeyi seçti.', 'The jury chose the essay with the most original perspective. // Die Jury wählte den originellsten Essay. // Žiri je izabrao esej s najoriginalnijom perspektivom.', 'özgün'),
      s('Başkasının cümlelerini kaynak göstermeden kullanmak intihaldir.', 'Using someone else\'s sentences without citing the source is plagiarism. // Fremde Sätze ohne Quelle sind ein Plagiat. // Korištenje tuđih rečenica bez navođenja izvora je plagijat.', 'intihaldir'),
    ],
    x: [
      M('word_matching', [['paragraf', 'paragraph // Absatz // pasus'], ['konu cümlesi', 'topic sentence // Themensatz // tematska rečenica'], ['kaynakça', 'bibliography // Literaturverzeichnis // bibliografija'], ['intihal', 'plagiarism // Plagiat // plagijat'], ['özgün', 'original // originell // originalan']]),
      K('word_categorization', [['essay structure // Aufbau // struktura eseja', ['giriş', 'gelişme', 'sonuç bölümü']], ['content elements // Inhaltselemente // elementi sadržaja', ['ana düşünce', 'yardımcı düşünce', 'örnek']]]),
      C('vocabulary_in_context', 'Paragrafın ilk cümlesi olan ___, okura paragrafın konusunu söyler.', ['konu cümlesi', 'kaynakça', 'intihal'], 0),
      M('definition_matching', [['deneme', 'Yazarın bir konudaki kişisel düşüncelerini serbestçe anlattığı yazı türü.'], ['intihal', 'Başkasının yazısını kendi yazısıymış gibi kullanma.'], ['gelişme', 'Yazının giriş ile sonuç arasındaki, düşüncelerin açıklandığı bölümü.']]),
      C('synonym_selection', 'Closest to "özgün"? // Am nächsten? // Najbliže?', ['orijinal', 'kopya', 'sıradan'], 0),
      I('vocabulary_recall', 'Turkish for "plagiarism"? // Türkisch für „Plagiat“? // Turski za „plagijat“?', 'intihal'),
    ],
  },
  2: {
    i: 'Reading: a model essay – "On the value of slowing down" (written for this course). // Lesen: ein Musteressay „Über den Wert der Langsamkeit“. // Čitanje: ogledni esej „O vrijednosti usporavanja“.',
    r: 'deneme ana-dusunce konu-cumlesi paragraf',
    v: [
      ph('deneme yazarı', 'essayist // der Essayist // esejist'),
      n('düşünür', 'thinker // der Denker // mislilac'),
      adj('yalın', 'plain|simple|unadorned // schlicht // jednostavan|jasan'),
      n('okuyucu', 'reader // der Leser // čitalac'),
    ],
    s: [
      s('Deneme yazarı, okuru kendisiyle birlikte düşünmeye davet eder.', 'The essayist invites the reader to think along with them. // Der Essayist lädt zum Mitdenken ein. // Esejist poziva čitaoca da razmišlja zajedno s njim.', 'Deneme yazarı'),
      s('Eski Yunan düşünürleri mutluluğun ne olduğunu sorguladı.', 'Ancient Greek thinkers questioned what happiness is. // Griechische Denker fragten nach dem Glück. // Starogrčki mislioci propitivali su šta je sreća.', 'düşünürleri'),
      s('Yalın bir dil, karmaşık fikirleri bile anlaşılır kılar.', 'Plain language makes even complex ideas understandable. // Schlichte Sprache macht Komplexes verständlich. // Jednostavan jezik čini razumljivim i složene ideje.', 'Yalın'),
      s('Okuyucu, yazının ilk paragrafında karar verir: devam mı, bırak mı?', 'The reader decides in the first paragraph: keep going or stop? // Der Leser entscheidet im ersten Absatz. // Čitalac u prvom pasusu odlučuje: nastaviti ili odustati?', 'Okuyucu'),
    ],
    rd: rd('Yavaşlamanın değeri üzerine', 'essay',
      'YAVAŞLAMANIN DEĞERİ ÜZERİNE\n(Bu kurs için yazılmış örnek bir deneme)\n\nGeçen gün otobüs durağında yaşlı bir adamın, gelmekte olan otobüse bakmadan simidini yavaş yavaş yediğini gördüm. Otobüs geldi, insanlar koşturarak bindi; adam ise simidini bitirdi, kâğıdını katladı ve bir sonrakini beklemeye karar verdi. O an aklıma şu soru takıldı: Hep acele eden biz miyiz, yoksa bize acele ettiren bir şey mi var?\n\nGünümüzde hız, neredeyse bir erdem gibi görülüyor. Hızlı yemek, hızlı kargo, hızlı internet… Hatta kitapları bile hızlı okumayı öğreten kurslar var. Hız, elbette hayatımızı birçok açıdan kolaylaştırdı; bir tıkla bilgiye ulaşmak, eski kuşakların hayal bile edemeyeceği bir imkân. Ne var ki hızın bir bedeli de var: Acele ederken çoğu zaman yaptığımız şeyin kendisini kaçırıyoruz.\n\nBunu en iyi yemekte görüyoruz. Telefon elimizde, ayakta atıştırdığımız bir öğle yemeğinin tadını hatırlıyor muyuz? Oysa bir arkadaşla, acele etmeden yenen sade bir çorba, yıllar sonra bile aklımızda kalabiliyor. Demek ki bir deneyimi değerli kılan, onun büyüklüğünden çok, ona ayırdığımız dikkatin kendisi.\n\nYavaşlamak, kuşkusuz herkes için aynı derecede mümkün değil. İki işte çalışan bir anneye "yavaşla" demek kolay ama adil değil. Bu yüzden yavaşlığı bir lüks olarak değil, bir hak olarak düşünmek gerekiyor: dinlenme hakkı, düşünme hakkı, hiçbir şey yapmama hakkı. Bu hakların bir kısmı bireysel tercihlerle, bir kısmı ise toplumsal düzenlemelerle korunabilir.\n\nBelki de asıl mesele, hızı tamamen reddetmek değil, ne zaman hızlanıp ne zaman yavaşlayacağımıza kendimiz karar verebilmek. Durağdaki adam bana bunu hatırlattı: Bir sonraki otobüs her zaman gelir. Simidin tadı ise o anda, ya da hiç.',
      null,
      [
        q('main_idea', 'Denemenin ana düşüncesi nedir?', ['Ne zaman hızlanıp ne zaman yavaşlayacağımıza kendimiz karar verebilmeliyiz', 'Hız her zaman kötüdür', 'Otobüsler çok geç geliyor'], 0),
        q('specific_information', 'Yazar hızın bedelini nasıl tanımlıyor?', ['Acele ederken yaptığımız şeyin kendisini kaçırıyoruz', 'Hız pahalıdır', 'Hız sağlığa zararlıdır'], 0),
        q('mc_comprehension', 'Yazar neden "yavaşla" demenin herkes için adil olmadığını söylüyor?', ['Herkesin yavaşlama imkânı aynı değil', 'İnsanlar yavaşlamayı sevmez', 'Yavaşlık yasaktır'], 0),
        q('true_false', 'Yazar hızın hiçbir faydası olmadığını düşünüyor.', ['Doğru', 'Yanlış'], 1, 'He acknowledges that speed has made life easier in many ways. // Er räumt Vorteile ein. // Priznaje da je brzina olakšala život.'),
        q('contextual_vocabulary', '"Aklıma şu soru takıldı" ne anlama geliyor?', ['Bu soru aklımdan çıkmadı, beni düşündürdü', 'Soruyu unuttum', 'Soruyu cevapladım'], 0),
      ],
      [['simit', 'sesame bread ring // Sesamkringel // đevrek'], ['erdem', 'virtue // Tugend // vrlina'], ['atıştırmak', 'to snack // naschen // grickati'], ['kuşkusuz', 'undoubtedly // zweifellos // nesumnjivo'], ['lüks', 'luxury // Luxus // luksuz'], ['düzenleme', 'regulation, arrangement // Regelung // uređenje, propis']]),
    x: [
      M('match_headings', [['1. paragraf', 'Kişisel bir gözlemle giriş ve soru'], ['2. paragraf', 'Hızın faydaları ve bedeli'], ['3. paragraf', 'Yemek örneğiyle açıklama'], ['4. paragraf', 'Karşı görüş: Yavaşlık herkes için mümkün değil']]),
      C('long_reading', 'How does the essay end? // Wie endet der Essay? // Kako esej završava?', ['by returning to the opening image of the man at the bus stop // Rückkehr zum Bild vom Anfang // povratkom na početnu sliku čovjeka na stanici', 'with statistics // mit Statistik // statistikom', 'with a question to the government // Frage an die Regierung // pitanjem vladi'], 0),
      K('word_categorization', [['essay techniques used // verwendete Techniken // korištene tehnike', ['kişisel gözlemle başlamak', 'karşı görüşü kabul etmek', 'başa dönen bir sonuç']], ['not used // nicht verwendet // nije korišteno', ['istatistik tablosu', 'uzun alıntılar', 'kaynakça']]]),
      W('summarization', 'Summarise the essay in 50–70 words, naming its thesis, one example and the counter-view. Use ne var ki or oysa. // Fasse den Essay zusammen. // Sažmi esej.', 50, 70, 'Yazar, bir otobüs durağında simidini acele etmeden yiyen bir adamdan yola çıkarak hızın değerini sorguluyor. Hızın hayatı kolaylaştırdığını kabul ediyor; ne var ki acele ederken yaşadığımız anı kaçırdığımızı düşünüyor. Yemek örneğiyle bunu açıklıyor. Yavaşlamanın herkes için mümkün olmadığını da kabul ediyor. Sonuçta asıl önemli olanın, ne zaman yavaşlayacağımıza kendimizin karar verebilmesi olduğunu savunuyor.', ['thesis // These // teza', 'example // Beispiel // primjer', 'counter-view // Gegenmeinung // suprotno mišljenje']),
    ],
  },
  3: {
    i: 'Introductions and conclusions: hooks, framing the topic, announcing the thesis; summarising, widening, returning to the opening. // Einleitung und Schluss. // Uvod i zaključak.',
    r: 'deneme-yazari okuyucu yalin ozgun',
    v: [
      ph('dikkat çekmek', 'to attract attention|to draw attention (to) // Aufmerksamkeit erregen|hinweisen // privući pažnju|ukazati'),
      ph('kısa ve öz', 'short and to the point|concise // kurz und bündig // kratko i jasno'),
    ],
    s: [
      s('Yazar, girişte çarpıcı bir istatistikle dikkat çekiyor.', 'The writer attracts attention in the introduction with a striking statistic. // Der Autor weckt mit einer Statistik Aufmerksamkeit. // Autor u uvodu privlači pažnju upečatljivom statistikom.', 'dikkat çekiyor'),
      s('Sonuç bölümü kısa ve öz olmalı; yeni bilgi eklenmemeli.', 'The conclusion should be short and to the point; no new information should be added. // Der Schluss: kurz und bündig, nichts Neues. // Zaključak treba biti kratak i jasan; ne treba dodavati nove informacije.', 'kısa ve öz'),
    ],
    g: gn('tr-g-discourse-markers-advanced', 'Introductions and conclusions in Turkish essays use recognisable formulas. INTRODUCTION: 1) Hook: a short scene (Geçen gün otobüs durağında…), a question (Hiç … düşündünüz mü?), a striking fact (Araştırmalara göre…) or a quotation (… der ki: "…"). 2) Framing the topic: Günümüzde … sıkça tartışılıyor. / … konusu son yıllarda gündemde. / Akla şu soru geliyor: … 3) Announcing thesis and plan: Bu yazıda … ele alacağım / … savunacağım. / Önce …, ardından … üzerinde duracağım. CONCLUSION: 1) Signalling: Sonuç olarak / Toparlamak gerekirse / Kısacası / Bütün bunlar gösteriyor ki… 2) Restating the thesis in new words (not copy-paste). 3) Widening or a final thought: Belki de asıl soru şudur: … / Bu, yalnızca … değil, … meselesidir. 4) Returning to the hook ("circular" ending) – very effective in personal essays. Avoid in conclusions: new arguments, Sonuç olarak + exactly the same sentence as the introduction, and over-dramatic endings. // Formeln für Einleitung und Schluss. EINLEITUNG: 1) Aufhänger: Szene, Frage (Hiç … düşündünüz mü?), Fakt (Araştırmalara göre…), Zitat. 2) Thema rahmen: Günümüzde … sıkça tartışılıyor. / Akla şu soru geliyor: … 3) These und Plan: Bu yazıda … savunacağım. / Önce …, ardından … SCHLUSS: 1) Signal: Sonuç olarak / Toparlamak gerekirse / Kısacası / Bütün bunlar gösteriyor ki… 2) These neu formulieren. 3) Ausweiten: Belki de asıl soru şudur: … 4) Rückkehr zum Aufhänger. Vermeiden: neue Argumente, wörtliche Wiederholung, Pathos. // Formule za uvod i zaključak. UVOD: 1) Udica: scena, pitanje (Hiç … düşündünüz mü?), činjenica (Araştırmalara göre…), citat. 2) Uokviravanje teme: Günümüzde … sıkça tartışılıyor. / Akla şu soru geliyor: … 3) Teza i plan: Bu yazıda … savunacağım. / Önce …, ardından … ZAKLJUČAK: 1) Signal: Sonuç olarak / Toparlamak gerekirse / Kısacası / Bütün bunlar gösteriyor ki… 2) Tezu reći novim riječima. 3) Proširenje: Belki de asıl soru şudur: … 4) Povratak na udicu. Izbjegavati: nove argumente, doslovno ponavljanje, patetiku.', [
      ['Günümüzde yapay zekânın eğitimdeki yeri sıkça tartışılıyor; bu yazıda öğretmenlerin rolünün nasıl değişeceğini ele alacağım.', 'Today the place of AI in education is often debated; in this essay I will discuss how the teacher\'s role will change. // Heute wird KI in der Bildung oft diskutiert; ich behandle die Lehrerrolle. // Danas se često raspravlja o mjestu umjetne inteligencije u obrazovanju; u ovom eseju obradit ću kako će se promijeniti uloga nastavnika.'],
      ['Toparlamak gerekirse, teknoloji öğretmenin yerini almıyor; onun işini değiştiriyor.', 'To sum up, technology isn\'t replacing the teacher; it is changing the teacher\'s work. // Zusammengefasst: Technik ersetzt Lehrer nicht, sie verändert ihre Arbeit. // Ukratko, tehnologija ne zamjenjuje nastavnika; ona mijenja njegov posao.'],
    ]),
    x: [
      K('word_categorization', [['introduction // Einleitung // uvod', ['Bu yazıda … ele alacağım.', 'Hiç … düşündünüz mü?', 'Günümüzde … sıkça tartışılıyor.']], ['conclusion // Schluss // zaključak', ['Toparlamak gerekirse…', 'Bütün bunlar gösteriyor ki…', 'Belki de asıl soru şudur:']]]),
      C('correct_sentence_selection', 'Which is the best concluding sentence? // Bester Schlusssatz? // Najbolja završna rečenica?', ['Kısacası, okumak bir alışkanlık değil, bir ilişkidir: kitapla, yazarla ve kendimizle.', 'Ayrıca bir de şu yeni araştırma var…', 'Bu yazıda okumayı ele alacağım.'], 0),
      I('sentence_transformation', 'Announce your plan: (first – advantages, then – risks) → Önce …, ardından … // Plan ankündigen. // Najavi plan.', 'Önce avantajları, ardından riskleri ele alacağım.|Önce avantajlar üzerinde, ardından riskler üzerinde duracağım.|Önce avantajları, ardından da riskleri ele alacağım.'),
      O('word_ordering', 'Build an introduction sentence. // Bilde einen Einleitungssatz. // Složi uvodnu rečenicu.', 'Akla şu soru geliyor: Gerçekten daha mutlu muyuz?'),
      C('appropriate_response', 'Which is a weak hook (too general)? // Welcher Aufhänger ist schwach? // Koja udica je slaba?', ['Eskiden beri insanlar hep bir şeyler düşünmüştür.', 'Dün gece saat ikide, telefonumun ışığında hâlâ uyanıktım.', 'Türkiye\'de her yıl milyonlarca kitap basılıyor ama kaçı okunuyor?'], 0),
    ],
  },
  4: {
    i: 'Listening: a writing workshop – a writer explains how she drafts and revises (fictional workshop). // Hören: eine Schreibwerkstatt (fiktiv). // Slušanje: radionica pisanja (izmišljeno).',
    r: 'dikkat-cekmek kisa-ve-oz taslak geri-bildirim',
    v: [
      ph('yazı atölyesi', 'writing workshop // die Schreibwerkstatt // radionica pisanja'),
      ph('taslak hazırlamak', 'to make a draft // einen Entwurf erstellen // napraviti nacrt'),
      ph('gözden geçirmek', 'to review|to revise // überarbeiten|durchsehen // pregledati|revidirati'),
      n('redaksiyon', 'editing|copy-editing // das Lektorat // redakcija|lektura'),
    ],
    s: [
      s('Belediyenin yazı atölyesine her yaştan katılımcı geliyor.', 'Participants of all ages come to the municipality\'s writing workshop. // Zur Schreibwerkstatt kommen alle Altersgruppen. // Na općinsku radionicu pisanja dolaze učesnici svih uzrasta.', 'yazı atölyesi'),
      s('Yazmaya başlamadan önce kısa bir taslak hazırlamak işini kolaylaştırır.', 'Making a short draft before you start writing makes the job easier. // Ein kurzer Entwurf erleichtert die Arbeit. // Kratak nacrt prije pisanja olakšava posao.', 'taslak hazırlamak'),
      s('Metni teslim etmeden önce bir kez daha gözden geçir.', 'Review the text once more before submitting it. // Lies den Text vor der Abgabe noch einmal durch. // Prije predaje još jednom pregledaj tekst.', 'gözden geçir'),
      s('Kitabın redaksiyonu üç ay sürdü.', 'The editing of the book took three months. // Das Lektorat dauerte drei Monate. // Redakcija knjige trajala je tri mjeseca.', 'redaksiyonu'),
    ],
    x: [
      C('extended_listening', 'What is the writer\'s most important advice? // Wichtigster Rat? // Najvažniji savjet?', ['write a quick first draft, then revise in separate steps // schneller Entwurf, dann in Schritten überarbeiten // brz prvi nacrt, pa revizija u koracima', 'write slowly and perfectly the first time // gleich perfekt schreiben // pisati polako i savršeno odmah', 'never show your text to anyone // niemandem zeigen // nikome ne pokazivati tekst'], 0, { a: '(Kurgusal bir yazı atölyesi.) Yazar: Hoş geldiniz. Size önce bir itirafta bulunayım: İlk taslaklarım çok kötü. Gerçekten. Ama bu bir sorun değil, çünkü ilk taslağın görevi iyi olmak değil, var olmak. Boş sayfa korkusunu yenmenin en iyi yolu, mükemmel olmaya çalışmadan hızlıca yazmak. Sonra metni bir gün dinlendiriyorum. Ertesi gün gözden geçirirken üç ayrı tur yapıyorum. Birinci turda sadece yapıya bakıyorum: Ana düşünce açık mı, paragraflar doğru sırada mı? İkinci turda cümlelere: Gereksiz kelimeler, tekrarlar, anlatım bozuklukları. Üçüncü turda ise yazım ve noktalama. Bunların hepsini aynı anda yapmaya çalışırsanız hiçbirini iyi yapamazsınız. Son olarak, metni yüksek sesle okuyun. Kulağınız, gözünüzün kaçırdığı pek çok hatayı yakalar. Ve mümkünse, güvendiğiniz birine okutun; dürüst ama nazik bir okur, en iyi redaksiyondur.' }),
      M('listen_match', [['birinci tur', 'yapı ve ana düşünce'], ['ikinci tur', 'cümleler ve tekrarlar'], ['üçüncü tur', 'yazım ve noktalama'], ['son adım', 'yüksek sesle okumak']], { a: 'Birinci turda sadece yapıya bakıyorum. İkinci turda cümlelere. Üçüncü turda ise yazım ve noktalama. Son olarak, metni yüksek sesle okuyun.' }),
      C('speaker_intention', 'Why does the writer admit her first drafts are bad? // Warum gibt sie zu, dass ihre Entwürfe schlecht sind? // Zašto priznaje da su joj nacrti loši?', ['to reduce the participants\' fear of the blank page // um die Angst vor dem leeren Blatt zu nehmen // da umanji strah od prazne stranice', 'to make them stop writing // um sie aufhören zu lassen // da prestanu pisati', 'to sell her book // um ihr Buch zu verkaufen // da proda knjigu'], 0, { a: 'İlk taslaklarım çok kötü. Gerçekten. Ama bu bir sorun değil, çünkü ilk taslağın görevi iyi olmak değil, var olmak.' }),
      C('listen_select', 'Why read the text aloud? // Warum laut lesen? // Zašto čitati naglas?', ['the ear catches mistakes the eye misses // das Ohr findet Fehler // uho uhvati greške koje oko propusti', 'to practise for the radio // fürs Radio üben // vježba za radio', 'to make it longer // länger machen // da bude duži'], 0, { a: 'Kulağınız, gözünüzün kaçırdığı pek çok hatayı yakalar.' }),
      Z('listen_complete', 'İlk taslağın görevi iyi olmak değil, ___ olmak.', ['var :: var,mükemmel,kısa'], null, { a: 'İlk taslağın görevi iyi olmak değil, var olmak.' }),
    ],
  },
  5: {
    i: 'Writing: writing an essay – from plan to final version, avoiding common faults. // Schreiben: einen Essay schreiben. // Pisanje: pisanje eseja.',
    r: 'taslak-hazirlamak gozden-gecirmek redaksiyon orneklendirmek',
    v: [
      ph('anlatım bozukluğu', 'stylistic or grammatical flaw (in expression) // der Ausdrucksfehler // stilska ili gramatička greška'),
      adj('gereksiz', 'unnecessary|redundant // unnötig|überflüssig // nepotreban|suvišan'),
    ],
    s: [
      s('Öğretmen, kompozisyonumdaki anlatım bozukluklarının altını çizdi.', 'The teacher underlined the flaws of expression in my composition. // Die Lehrerin markierte die Ausdrucksfehler. // Nastavnica je podvukla stilske greške u mom sastavu.', 'anlatım bozukluklarının'),
      s('Bu paragraftaki gereksiz tekrarları çıkarırsan metin akıcılaşır.', 'If you remove the unnecessary repetitions in this paragraph, the text will flow. // Ohne unnötige Wiederholungen fließt der Text. // Ako izbaciš suvišna ponavljanja iz ovog pasusa, tekst će teći.', 'gereksiz'),
    ],
    x: [
      I('grammar_correction', 'Remove the redundancy: Bu konuyu tekrar yeniden ele almak istiyorum. // Redundanz entfernen. // Ukloni suvišnost.', 'Bu konuyu yeniden ele almak istiyorum.|Bu konuyu tekrar ele almak istiyorum.'),
      I('grammar_correction', 'Fix the flaw (redundant word): Yaklaşık olarak yüz kişi kadar geldi. // Korrigiere. // Ispravi.', 'Yaklaşık yüz kişi geldi.|Yüz kişi kadar geldi.|Yaklaşık olarak yüz kişi geldi.'),
      K('word_categorization', [['good essay habits // gute Gewohnheiten // dobre navike', ['tek paragraf, tek düşünce', 'örnekle desteklemek', 'kaynak göstermek']], ['common faults // typische Fehler // česte greške', ['gereksiz tekrar', 'sonuçta yeni argüman', 'kaynaksız alıntı']]]),
      W('argument', 'Write an essay (180–220 words) on one of these: "Yalnızlık bir sorun mu, bir ihtiyaç mı?" / "Şehirde mutlu olmak mümkün mü?" / "Hatırlamak mı, unutmak mı?" Use: a hook, a clear thesis, two body paragraphs with topic sentences and examples, one counter-view, a conclusion that returns to the hook. Use at least four advanced discourse markers. // Schreibe einen Essay (180–220 Wörter). // Napiši esej (180–220 riječi).', 180, 220, 'YALNIZLIK: SORUN MU, İHTİYAÇ MI?\n\nKalabalık bir vapurda, herkesin telefonuna gömüldüğü bir akşam, yanımdaki kadın bana dönüp "Ne kadar da yalnızız, değil mi?" dedi. Bu soru o günden beri aklımda. Bu yazıda yalnızlığın hem bir yara hem de bir ihtiyaç olabileceğini savunacağım.\n\nÖncelikle, istenmeyen yalnızlık gerçek bir sorundur. Birçok araştırmacı, uzun süreli yalnızlığın ruh ve beden sağlığıyla ilişkili olabileceğini vurguluyor. Nitekim büyük şehirlerde, kapı komşusunun adını bilmeyen insanların sayısı hiç de az değil.\n\nÖte yandan, kendi seçtiğimiz yalnızlık başka bir şeydir. Yürüyüşe tek başına çıkan, bir kafede kitabıyla oturan biri yalnız değil, kendisiyledir. Diğer bir deyişle, sorun yalnız kalmak değil, yalnız kalmaya mahkûm olmaktır.\n\nBazıları, modern hayatta herkesin yeterince yalnız kaldığını, asıl eksik olanın topluluk olduğunu söyleyebilir. Bu görüşe bir yere kadar katılıyorum; ne var ki kalabalığın içinde kendini dinleyemeyen insan, başkalarını da gerçekten dinleyemez.\n\nToparlamak gerekirse, yalnızlığı ya tamamen kötü ya da tamamen iyi diye görmek yerine, onu seçip seçemediğimize bakmalıyız. Belki vapurdaki kadına şunu söylemeliydim: "Evet, yalnızız; ama birbirimize bir cümle uzaklıktayız."', ['hook + thesis // Aufhänger + These // udica + teza', 'two body paragraphs // zwei Hauptteilabsätze // dva pasusa razrade', 'counter-view // Gegenmeinung // suprotno mišljenje', 'circular conclusion // zirkulärer Schluss // kružni zaključak', 'four markers // vier Marker // četiri markera'], { rubric: ['structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: peer feedback – giving and receiving constructive criticism on an essay (fictional students). // Dialog: Peer-Feedback (fiktiv). // Dijalog: vršnjačka povratna informacija (izmišljeno).',
    r: 'anlatim-bozuklugu gereksiz elestiri geri-bildirim',
    v: [
      n('akran', 'peer // der Gleichaltrige|Peer // vršnjak'),
      ph('akran değerlendirmesi', 'peer review|peer assessment // die Peer-Bewertung // vršnjačko ocjenjivanje'),
      adj('yapıcı', 'constructive // konstruktiv // konstruktivan'),
      adj('yıkıcı', 'destructive // destruktiv // destruktivan'),
    ],
    s: [
      s('Gençler en çok akranlarının fikirlerinden etkileniyor.', 'Young people are influenced most by their peers\' opinions. // Jugendliche beeinflussen sich gegenseitig am stärksten. // Mlade najviše utiču mišljenja vršnjaka.', 'akranlarının'),
      s('Bu dersin notunun yarısı akran değerlendirmesine dayanıyor.', 'Half of this course\'s grade is based on peer assessment. // Die Hälfte der Note ist Peer-Bewertung. // Pola ocjene iz ovog predmeta zasniva se na vršnjačkom ocjenjivanju.', 'akran değerlendirmesine'),
      s('Yapıcı bir eleştiri, sorunu gösterir ve bir çözüm önerir.', 'Constructive criticism points out the problem and suggests a solution. // Konstruktive Kritik zeigt Problem und Lösung. // Konstruktivna kritika ukazuje na problem i predlaže rješenje.', 'Yapıcı'),
      s('Yıkıcı yorumlar yazarı geliştirmez, sadece cesaretini kırar.', 'Destructive comments don\'t help the writer improve; they only discourage. // Destruktive Kommentare entmutigen nur. // Destruktivni komentari ne pomažu autoru, samo ga obeshrabruju.', 'Yıkıcı'),
    ],
    d: dl('Denemene baktım // Ich habe deinen Essay gelesen // Pogledala sam tvoj esej', 'Fictional: Ece and Tarik swap essays in a writing course and give each other feedback. // Fiktiv: Ece und Tarik tauschen Essays. // Izmišljeno: Ece i Tarik razmjenjuju eseje.', [
      ['Ece', 'Tarik, denemeni okudum. Önce şunu söyleyeyim: Giriş çok güzel. Dedenin bahçesiyle başlaman hemen dikkatimi çekti.', 'Tarik, I read your essay. Let me say this first: the introduction is lovely. Starting with your grandfather\'s garden caught my attention straight away. // Die Einleitung ist schön; der Garten deines Opas fesselt. // Tarik, pročitala sam tvoj esej. Prvo da kažem: uvod je divan. Početak s djedovom baštom odmah mi je privukao pažnju.'],
      ['Tarik', 'Teşekkürler! Peki eksik gördüğün bir şey var mı? Lütfen dürüst ol.', 'Thanks! So is there anything you found lacking? Please be honest. // Was fehlt? Sei ehrlich. // Hvala! A vidiš li nešto što nedostaje? Molim te, budi iskrena.'],
      ['Ece', 'Bence ikinci paragrafta iki ayrı düşünce var: hem şehirleşme hem de iklim değişikliği. İkisi de önemli, ama aynı paragrafta okurun kafası karışıyor. Belki ikiye bölebilirsin.', 'I think there are two separate ideas in the second paragraph: both urbanisation and climate change. Both are important, but in the same paragraph the reader gets confused. Maybe you could split it in two. // Absatz zwei hat zwei Gedanken; teile ihn. // Mislim da u drugom pasusu ima dvije odvojene misli: i urbanizacija i klimatske promjene. Obje su važne, ali u istom pasusu čitalac se zbuni. Možda ga podijeli na dva.'],
      ['Tarik', 'Haklısın, yazarken ben de fark etmiştim ama nasıl ayıracağımı bilemedim.', 'You\'re right, I had noticed while writing but didn\'t know how to separate them. // Ich hatte es gemerkt, wusste aber nicht wie. // U pravu si, i ja sam to primijetio dok sam pisao, ali nisam znao kako da ih razdvojim.'],
      ['Ece', 'Her paragrafa bir konu cümlesi yazarsan kolaylaşır. Bir de sonuçta "bence herkes ağaç dikmeli" diyorsun; ama metnin geri kalanında ağaç dikmekten hiç bahsetmemişsin. Bu biraz havada kalıyor.', 'If you write a topic sentence for each paragraph it gets easier. Also, in the conclusion you say "I think everyone should plant trees", but you never mention planting trees in the rest of the text. It feels a bit unsupported. // Der Schluss bringt etwas Neues ohne Grundlage. // Ako svakom pasusu napišeš tematsku rečenicu, bit će lakše. I u zaključku kažeš „mislim da svi trebaju saditi drveće“, ali u ostatku teksta to uopšte ne spominješ. To malo visi u zraku.'],
      ['Tarik', 'Doğru, sonucu yeniden yazayım. Ben de seninkine yorum yazdım: Argümanların çok güçlü, ama cümlelerin bazen çok uzun. Bir cümlede üç "ve" var; okurken nefesim kesildi!', 'True, I\'ll rewrite the conclusion. I wrote comments on yours too: your arguments are very strong, but your sentences are sometimes very long. There are three "and"s in one sentence; I ran out of breath reading it! // Deine Argumente sind stark, aber die Sätze zu lang. // Tačno, prepisat ću zaključak. I ja sam napisao komentare na tvoj: argumenti su ti jako jaki, ali rečenice su ponekad predugačke. U jednoj rečenici su tri „i“; ostao sam bez daha dok sam čitao!'],
      ['Ece', 'Hahaha, kabul ediyorum. Teşekkürler, çok yapıcı bir yorum.', 'Hahaha, I accept that. Thanks, that\'s very constructive feedback. // Ich nehme es an. Sehr konstruktiv. // Hahaha, prihvatam. Hvala, vrlo konstruktivan komentar.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What problem does Ece see in Tarik\'s second paragraph? // Welches Problem sieht Ece? // Koji problem Ece vidi?', ['two separate ideas in one paragraph // zwei Gedanken in einem Absatz // dvije misli u jednom pasusu', 'spelling mistakes // Rechtschreibfehler // pravopisne greške', 'it is too short // zu kurz // prekratak je'], 0),
      C('dialogue_comprehension', 'What is the problem with Tarik\'s conclusion? // Problem des Schlusses? // Problem zaključka?', ['it introduces an idea not developed in the essay // neue, unbegründete Idee // uvodi ideju koja nije razrađena', 'it is too long // zu lang // predug je', 'it repeats the title // wiederholt den Titel // ponavlja naslov'], 0),
      K('word_categorization', [['constructive feedback // konstruktiv // konstruktivno', ['Belki bu paragrafı ikiye bölebilirsin.', 'Giriş çok güzel; dikkatimi hemen çekti.']], ['destructive feedback // destruktiv // destruktivno', ['Bu deneme berbat olmuş.', 'Hiçbir şey anlamadım, baştan yaz.']]]),
      C('appropriate_response', 'You receive criticism you disagree with. Best reply? // Du bist mit der Kritik nicht einverstanden. // Ne slažeš se s kritikom.', ['Teşekkür ederim; bu noktayı biraz farklı düşünüyorum ama nedenini açıklayayım.', 'Sen ne anlarsın ki?', 'Peki, her şeyi sileceğim.'], 0),
      R('roleplay', 'Give peer feedback on a classmate\'s essay: start with a strength, name one structural problem and one language problem, suggest solutions. // Gib Peer-Feedback. // Daj vršnjačku povratnu informaciju.', [
        ['Sınıf arkadaşı', 'Denememi okudun mu? Ne düşünüyorsun, açık konuş.', 'Did you read my essay? What do you think? Be frank. // Hast du meinen Essay gelesen? Sei ehrlich. // Jesi li pročitao moj esej? Šta misliš? Budi iskren.'],
        ['Sen', '…', true],
        ['Sınıf arkadaşı', 'Hmm, peki o paragrafı nasıl düzeltebilirim?', 'Hmm, so how can I fix that paragraph? // Wie verbessere ich den Absatz? // Hmm, a kako da popravim taj pasus?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Paragraph cohesion: reference (bu, söz konusu, adı geçen), lexical chains, ellipsis, -ki, sözgelimi, diğer bir deyişle, öyle ki, bir yandan … öte yandan. // Kohäsion im Absatz. // Kohezija u pasusu.',
    r: 'akran yapici konu-cumlesi paragraf',
    v: [
      n('bağlılık', 'cohesion; loyalty|attachment // die Kohäsion; Treue // kohezija; privrženost'),
      n('tutarlılık', 'coherence|consistency // die Kohärenz|Konsistenz // koherentnost|dosljednost'),
      ph('geçiş cümlesi', 'transition sentence // der Überleitungssatz // prijelazna rečenica'),
    ],
    s: [
      s('Metinde bağlılığı sağlamak için zamirleri doğru kullanmak gerekir.', 'To create cohesion in a text you need to use pronouns correctly. // Für Kohäsion braucht es richtige Pronomen. // Za koheziju teksta treba pravilno koristiti zamjenice.', 'bağlılığı'),
      s('Argümanlarının tutarlılığı jüriyi etkiledi.', 'The coherence of her arguments impressed the jury. // Die Konsistenz überzeugte die Jury. // Dosljednost njenih argumenata impresionirala je žiri.', 'tutarlılığı'),
      s('İki paragraf arasına bir geçiş cümlesi eklersen akış düzelir.', 'If you add a transition sentence between the two paragraphs, the flow improves. // Ein Überleitungssatz verbessert den Fluss. // Ako između dva pasusa dodaš prijelaznu rečenicu, tok će se popraviti.', 'geçiş cümlesi'),
    ],
    g: gn('tr-g-discourse-markers-advanced', 'Cohesion (bağlılık) is what makes sentences hang together; coherence (tutarlılık) is the logical whole. Turkish tools: 1) Reference: bu / bunlar / şu (this, these), söz konusu (the … in question), adı geçen (the said …), sözü edilen, yukarıda belirtilen: Araştırmaya göre gençler günde altı saat ekrana bakıyor. Söz konusu araştırma 2 000 kişiyle yapıldı. 2) Lexical chains and synonyms instead of repetition: kitap → eser → roman; şehir → kent → metropol. 3) Ellipsis and -ki to avoid repeating nouns: Benim denemem kısa, seninki uzun. Bu yılın sonuçları geçen yılınkinden iyi. 4) Exemplifying: örneğin, sözgelimi, mesela (informal), … gibi. 5) Reformulating: diğer bir deyişle, başka bir deyişle, yani, kısacası. 6) Intensifying result: öyle ki (so much so that): Kitap çok satıldı; öyle ki üç ayda beşinci baskıya ulaştı. 7) Two sides: bir yandan … öte yandan / diğer yandan. 8) Transition sentences between paragraphs: Bu sorunların yanı sıra bir de … var. / Peki bunun çözümü ne olabilir? Tip: Read your paragraph and underline each new sentence\'s link to the previous one; if there is none, add a reference word or a connector. // Kohäsion (bağlılık) verbindet Sätze; Kohärenz (tutarlılık) ist die Logik des Ganzen. 1) Verweis: bu, söz konusu, adı geçen, sözü edilen, yukarıda belirtilen. 2) Wortketten/Synonyme: kitap → eser → roman. 3) Ellipse und -ki: Benim denemem kısa, seninki uzun. 4) Beispiele: örneğin, sözgelimi, mesela. 5) Umformulieren: diğer bir deyişle, yani. 6) öyle ki (so sehr, dass). 7) bir yandan … öte yandan. 8) Überleitungssätze: Bu sorunların yanı sıra … / Peki çözüm ne olabilir? // Kohezija (bağlılık) povezuje rečenice; koherentnost (tutarlılık) je logika cjeline. 1) Upućivanje: bu, söz konusu, adı geçen, sözü edilen, yukarıda belirtilen. 2) Leksički lanci/sinonimi: kitap → eser → roman. 3) Elipsa i -ki: Benim denemem kısa, seninki uzun. 4) Primjeri: örneğin, sözgelimi, mesela. 5) Preformulacija: diğer bir deyişle, yani. 6) öyle ki (toliko da). 7) bir yandan … öte yandan. 8) Prijelazne rečenice: Bu sorunların yanı sıra … / Peki çözüm ne olabilir?', [
      ['Kentte yeşil alanlar giderek azalıyor. Söz konusu alanların çoğu otoparka dönüştürüldü.', 'Green spaces in the city are shrinking. Most of the spaces in question have been turned into car parks. // Die betreffenden Flächen wurden Parkplätze. // Zelene površine u gradu se smanjuju. Većina tih površina pretvorena je u parkinge.'],
      ['Roman kısa sürede çok okundu; öyle ki yazar bir yıl içinde üç ödül aldı.', 'The novel was widely read in a short time – so much so that the author won three prizes in a year. // So sehr, dass die Autorin drei Preise gewann. // Roman je brzo postao čitan; toliko da je autorica za godinu dobila tri nagrade.'],
    ]),
    x: [
      Z('fill_blank', 'Araştırma 500 öğrenciyle yapıldı. ___ araştırmaya göre öğrencilerin yarısı haftada bir kitap okuyor. · Benim taslağım hazır, ___ ne durumda?', ['Söz konusu :: Söz konusu,Öyle ki,Sözgelimi', 'seninki :: seninki,senin,sende']),
      I('sentence_transformation', 'Avoid repetition with -ki: Bu yılın sonuçları geçen yılın sonuçlarından daha iyi. → Bu yılın sonuçları geçen … // Mit -ki. // S -ki.', 'Bu yılın sonuçları geçen yılınkinden daha iyi.|Bu yılın sonuçları geçen yılınkilerden daha iyi.'),
      C('vocabulary_in_context', 'Film çok başarılı oldu; ___ sinemalarda üç ay boyunca gösterildi.', ['öyle ki', 'sözgelimi', 'oysa'], 0),
      O('sentence_ordering', 'Order a cohesive paragraph. // Ordne einen kohäsiven Absatz. // Poredaj kohezivan pasus.', 'Şehirlerde yalnız yaşayan yaşlıların sayısı artıyor. || Söz konusu kişilerin önemli bir kısmı haftalarca kimseyle konuşmuyor. || Bu durum yalnızca bireysel değil, toplumsal bir sorundur. || Sözgelimi bazı belediyeler gönüllülerle telefon sohbet hatları kurdu. || Diğer bir deyişle, çözüm de toplumun kendisinden gelebilir.'),
      K('word_categorization', [['reference // Verweis // upućivanje', ['söz konusu', 'adı geçen', 'bu']], ['exemplifying // Beispiel // primjer', ['sözgelimi', 'örneğin', 'mesela']], ['reformulating // Umformulierung // preformulacija', ['diğer bir deyişle', 'yani', 'kısacası']]]),
    ],
  },
  8: {
    i: 'Culture: Turkish essayists – the deneme genre and some of its masters. // Kultur: türkische Essayisten. // Kultura: turski esejisti.',
    r: 'baglilik tutarlilik deneme-yazari dusunur',
    v: [
      n('nesir', 'prose // die Prosa // proza'),
      n('aydın', 'intellectual (person) // der Intellektuelle // intelektualac'),
      n('makale', 'article|paper // der Artikel|Aufsatz // članak'),
      adj('edebî', 'literary // literarisch // književni'),
    ],
    s: [
      s('Şiirle başlayan yazar, ilerleyen yıllarda nesre yöneldi.', 'The writer, who began with poetry, turned to prose in later years. // Er begann mit Lyrik und wandte sich der Prosa zu. // Pisac koji je počeo poezijom kasnije se okrenuo prozi.', 'nesre'),
      s('Cumhuriyetin ilk yıllarında aydınlar dil ve kültür üzerine hararetle tartıştı.', 'In the early years of the Republic intellectuals debated language and culture fiercely. // Intellektuelle diskutierten heftig über Sprache. // U prvim godinama Republike intelektualci su žustro raspravljali o jeziku i kulturi.', 'aydınlar'),
      s('Hocamız bu konuda bilimsel bir makale yayımladı.', 'Our professor published a scholarly article on this topic. // Unser Professor veröffentlichte einen Fachartikel. // Naš profesor objavio je naučni članak o ovoj temi.', 'makale'),
      s('Metin bilgi vermekten çok edebî bir haz vermeyi amaçlıyor.', 'The text aims more at literary pleasure than at giving information. // Der Text will eher literarischen Genuss. // Tekst više nastoji pružiti književni užitak nego informaciju.', 'edebî'),
    ],
    c: 'The essay as a genre goes back to the French writer Michel de Montaigne, whose Essais (first published in 1580) gave it its name: essai means "attempt, trial" – exactly like Turkish deneme, which also means "attempt, test". In Turkish literature the essay developed above all in the 20th century, often in newspapers and literary magazines, and the line between deneme, köşe yazısı (column) and eleştiri (criticism) is sometimes blurred. A few names that Turkish readers often associate with the genre: Nurullah Ataç (1898–1957) is widely regarded as one of the masters of the Turkish deneme; his short, provocative pieces on language, literature and taste also made him a passionate supporter of "pure Turkish" (öz Türkçe) in the language reform debates. Ahmet Haşim, best known as a poet, also wrote elegant prose pieces and travel essays. Sabahattin Eyuboğlu wrote essays on Anatolian culture and humanism and translated Montaigne into Turkish. Cemil Meriç (1916–1987), who lost his sight in mid-life, wrote dense, aphoristic essays on East and West, culture and ideas; his book Bu Ülke is often quoted. Later writers such as Melih Cevdet Anday or, in recent decades, many columnists and academics have continued the tradition. Typical features of the Turkish deneme are a personal voice, a conversational tone with the reader, short sentences mixed with long reflective ones, references to classical and Western thinkers – and a refusal to give final answers. Bosnian literature, too, has a rich essay tradition (for example in the work of writers such as Meša Selimović or Abdulah Sidran), which makes a good comparison for learners from Bosnia. // Der Essay geht auf Michel de Montaigne zurück, dessen Essais (1580) dem Genre den Namen gaben: essai = „Versuch“ – genau wie türkisch deneme. In der türkischen Literatur entwickelte sich der Essay v. a. im 20. Jahrhundert, oft in Zeitungen und Zeitschriften; die Grenze zu köşe yazısı (Kolumne) und eleştiri (Kritik) ist fließend. Nurullah Ataç (1898–1957) gilt als einer der Meister des türkischen deneme und war leidenschaftlicher Verfechter des „reinen Türkisch“. Ahmet Haşim, v. a. Dichter, schrieb auch elegante Prosa und Reiseessays. Sabahattin Eyuboğlu schrieb über anatolische Kultur und Humanismus und übersetzte Montaigne. Cemil Meriç (1916–1987), im mittleren Alter erblindet, schrieb dichte, aphoristische Essays über Ost und West; sein Buch Bu Ülke wird oft zitiert. Typisch: persönliche Stimme, Gesprächston, Wechsel kurzer und langer Sätze, Bezüge zu Denkern – und keine endgültigen Antworten. Auch die bosnische Literatur hat eine reiche Essaytradition (z. B. Meša Selimović, Abdulah Sidran). // Esej kao žanr potiče od Michela de Montaignea, čiji su Essais (1580) dali ime žanru: essai = „pokušaj“ – baš kao turski deneme. U turskoj književnosti esej se razvio uglavnom u 20. stoljeću, često u novinama i časopisima; granica prema köşe yazısı (kolumni) i eleştiri (kritici) je fluidna. Nurullah Ataç (1898–1957) smatra se jednim od majstora turskog eseja i bio je strastveni zagovornik „čistog turskog“. Ahmet Haşim, prvenstveno pjesnik, pisao je i elegantnu prozu i putopisne eseje. Sabahattin Eyuboğlu pisao je o anadolskoj kulturi i humanizmu i preveo Montaignea. Cemil Meriç (1916–1987), koji je u srednjim godinama oslijepio, pisao je guste, aforistične eseje o Istoku i Zapadu; njegova knjiga Bu Ülke često se citira. Tipično: lični glas, razgovorni ton, smjena kratkih i dugih rečenica, pozivanje na mislioce – i odbijanje konačnih odgovora. I bosanska književnost ima bogatu esejističku tradiciju (npr. Meša Selimović, Abdulah Sidran).',
    x: [
      C('mc_comprehension', 'What do "essai" and "deneme" have in common? // Was haben „essai“ und „deneme“ gemeinsam? // Šta je zajedničko riječima „essai“ i „deneme“?', ['both mean "attempt, trial" // beide bedeuten „Versuch“ // obje znače „pokušaj“', 'both mean "poem" // beide bedeuten „Gedicht“ // obje znače „pjesma“', 'both are names of writers // Namen von Autoren // imena pisaca'], 0),
      M('word_matching', [['Montaigne', 'Essais (1580)'], ['Nurullah Ataç', 'öz Türkçe savunucusu, deneme ustası'], ['Cemil Meriç', 'Bu Ülke'], ['Sabahattin Eyuboğlu', 'Montaigne çevirileri, Anadolu kültürü']]),
      C('true_false', 'According to the text, a typical Turkish deneme gives final, definite answers. // Ein deneme gibt endgültige Antworten. // Turski esej daje konačne odgovore.', TF, 1),
      C('specific_information', 'Where did many Turkish essays first appear? // Wo erschienen viele Essays zuerst? // Gdje su mnogi eseji prvo objavljeni?', ['in newspapers and literary magazines // in Zeitungen und Zeitschriften // u novinama i časopisima', 'on television // im Fernsehen // na televiziji', 'in school textbooks only // nur in Schulbüchern // samo u udžbenicima'], 0),
      W('open_question', 'Choose an essayist (Turkish, Bosnian or other) you know or would like to read. What makes a good essay for you? (80–110 words; use söz konusu, öyle ki or diğer bir deyişle at least once.) // Welcher Essayist? Was macht einen guten Essay aus? // Koji esejist? Šta čini dobar esej?', 80, 110, 'Bosnalı yazar Meša Selimović\'i daha çok romanlarıyla tanıyorum, ama onun dil ve kimlik üzerine yazdığı denemeleri de çok etkileyici buluyorum. Söz konusu yazılarda yazar, büyük soruları kendi hayatından küçük örneklerle anlatıyor; öyle ki okurken onunla bir kahve masasında sohbet ediyormuş gibi hissediyorum. Benim için iyi bir deneme, bana hazır bir cevap vermeyen, aksine beni düşünmeye zorlayan bir yazıdır. Diğer bir deyişle, iyi bir deneme bittiğinde asıl düşünme süreci okurun kafasında başlar. (Ayrıntılar kontrol edilmelidir.)', ['essayist // Essayist // esejist', 'what makes a good essay // guter Essay // dobar esej', 'cohesion marker // Kohäsionsmarker // marker kohezije']),
    ],
  },
  9: {
    i: 'Speaking: defending your thesis orally – presenting, answering objections, conceding gracefully. // Sprechen: die eigene These mündlich verteidigen. // Govor: usmena odbrana teze.',
    r: 'nesir aydin makale edebi',
    v: [
      ph('sözlü savunma', 'oral defence (viva) // die mündliche Verteidigung // usmena odbrana'),
      ph('karşılık vermek', 'to respond|to reply|to retort // erwidern|antworten // odgovoriti|uzvratiti'),
    ],
    s: [
      s('Bitirme projemin sözlü savunması gelecek hafta.', 'The oral defence of my final project is next week. // Die mündliche Verteidigung ist nächste Woche. // Usmena odbrana mog završnog projekta je sljedeće sedmice.', 'sözlü savunması'),
      s('Eleştirilere sakin ve gerekçeli bir şekilde karşılık verdi.', 'She responded to the criticisms calmly and with reasons. // Sie erwiderte ruhig und begründet. // Na kritike je odgovorila mirno i argumentovano.', 'karşılık verdi'),
    ],
    x: [
      M('word_matching', [['Tezim kısaca şu:', 'stating thesis // These nennen // iznošenje teze'], ['Bu itiraz yerinde; şöyle cevap vereyim:', 'answering objection // Einwand beantworten // odgovor na prigovor'], ['Bu noktada haklısınız, metni gözden geçireceğim.', 'conceding // einräumen // priznavanje'], ['Bunu bir örnekle açıklayayım.', 'illustrating // veranschaulichen // ilustrovanje']]),
      K('word_categorization', [['confident but open // selbstsicher, offen // samouvjereno, otvoreno', ['Bu itiraz yerinde; ancak örneğim şunu gösteriyor…', 'Bu noktayı daha iyi açıklamam gerektiğini kabul ediyorum.']], ['defensive // defensiv // defanzivno', ['Siz metni anlamamışsınız.', 'Bu soru anlamsız.']]]),
      P('presentation', { q: 'Defend the thesis of your essay (from lesson 5) orally in 1.5–2 minutes: state the thesis, summarise your two main arguments, then respond to one likely objection with concession + rebuttal. // Verteidige deine These. // Odbrani svoju tezu.', m: 'Denememde yalnızlığın hem bir yara hem de bir ihtiyaç olabileceğini savundum. İki temel argümanım var. Birincisi, istenmeyen yalnızlık gerçek bir sorundur; birçok araştırmacı bunun sağlıkla ilişkili olabileceğini söylüyor. İkincisi, kendi seçtiğimiz yalnızlık bize kendimizi dinleme fırsatı verir; diğer bir deyişle, sorun yalnız kalmak değil, yalnızlığa mahkûm olmaktır. Şöyle bir itiraz gelebilir: "Bu ayrım kâğıt üzerinde kolay, ama gerçek hayatta insan hangisini yaşadığını nasıl bilecek?" Bu itiraz yerinde; sınırın her zaman net olmadığını kabul ediyorum. Ne var ki bence ölçüt basit: Yalnızlıktan çıkmak istediğinde çıkabiliyor musun? Çıkabiliyorsan bu bir tercihtir; çıkamıyorsan bir sorundur. Teşekkür ederim, sorularınızı bekliyorum.', e: ['tezim', 'iki temel argüman', 'diğer bir deyişle', 'bu itiraz yerinde', 'ne var ki'] }),
      C('appropriate_response', 'Examiner: "Kaynaklarınız biraz eski değil mi?" Best reply? // Prüfer: „Sind Ihre Quellen nicht veraltet?“ // Ispitivač: „Nisu li izvori zastarjeli?“', ['Haklısınız, bir kısmı eski; ancak temel bulgular yeni çalışmalarla da destekleniyor. Yine de güncel kaynakları ekleyeceğim.', 'Hayır, kaynaklarım mükemmel.', 'Bilmiyorum, internetten buldum.'], 0),
      P('read_aloud', { t: 'Bu itiraz yerinde; ne var ki örneğim, sorunun yalnızca bireysel değil, toplumsal olduğunu da gösteriyor.' }),
    ],
  },
  10: {
    i: 'Chapter review: essay writing, introductions and conclusions, paragraph cohesion. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('İyi bir deneme, okura hazır cevaplar sunmak yerine onu kendi sorularını sormaya davet eder.', 'A good essay invites readers to ask their own questions instead of offering ready-made answers. // Ein guter Essay lädt zu eigenen Fragen ein. // Dobar esej poziva čitaoca da postavi vlastita pitanja umjesto da nudi gotove odgovore.', 'davet eder'),
    ],
    x: [
      Z('multiple_blanks', 'Bu yazıda yalnızlığı ___ alacağım. Araştırma 2020\'de yapıldı; ___ araştırmaya göre… Kitap çok sattı; ___ yazar ünlü oldu. ___ gerekirse, sorun yalnız kalmak değil, yalnızlığa mahkûm olmaktır.', ['ele :: ele,göz,el', 'söz konusu :: söz konusu,sözgelimi,öyle ki', 'öyle ki :: öyle ki,sözgelimi,oysa', 'Toparlamak :: Toparlamak,Başlamak,Yazmak']),
      M('word_matching', [['konu cümlesi', 'topic sentence // Themensatz // tematska rečenica'], ['intihal', 'plagiarism // Plagiat // plagijat'], ['akran değerlendirmesi', 'peer review // Peer-Bewertung // vršnjačko ocjenjivanje'], ['tutarlılık', 'coherence // Kohärenz // koherentnost'], ['nesir', 'prose // Prosa // proza']]),
      I('grammar_correction', 'Avoid repetition with -ki: Benim taslağım bitti, senin taslağın ne durumda? → … senin… // Korrigiere. // Ispravi.', 'Benim taslağım bitti, seninki ne durumda?'),
      C('reverse_translation', 'To sum up, technology is changing the teacher\'s work, not replacing it. // Zusammengefasst … // Ukratko …', ['Toparlamak gerekirse, teknoloji öğretmenin yerini almıyor, işini değiştiriyor.', 'Toparlamak için teknoloji öğretmeni değiştiriyor yerine.', 'Başlamak gerekirse, teknoloji öğretmenin yerini alıyor.'], 0),
      C('listen_select', 'What does the teacher criticise? // Was kritisiert die Lehrerin? // Šta nastavnica kritikuje?', ['the conclusion adds a new argument // der Schluss bringt ein neues Argument // zaključak uvodi novi argument', 'the title is too short // Titel zu kurz // naslov je prekratak', 'there are no paragraphs // keine Absätze // nema pasusa'], 0, { a: 'Girişin ve gelişmen çok iyi. Ama sonuç bölümünde tamamen yeni bir argüman getirmişsin; bunu gelişmeye taşırsan metin daha tutarlı olur.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Her paragraf tek bir düşünce etrafında toplanmalı.', { a: 'Her paragraf tek bir düşünce etrafında toplanmalı.' }),
      C('scenario_decision', 'A classmate asks to "borrow" paragraphs from your essay for theirs. Best? // Jemand will Absätze übernehmen. // Kolega želi „posuditi“ pasuse.', ['Refuse politely, explain plagiarism, offer to help them plan their own essay. // Höflich ablehnen, Hilfe beim eigenen Plan anbieten. // Pristojno odbiti, objasniti plagijat i ponuditi pomoć.', 'Send the whole essay. // Ganzen Essay schicken. // Poslati cijeli esej.', 'Report them immediately without talking. // Sofort melden. // Odmah prijaviti bez razgovora.'], 0),
      R('interactive_conversation', 'A friend has to write their first Turkish essay and is panicking. Give practical advice: planning, first draft, revision rounds, feedback. // Ein Freund muss seinen ersten Essay schreiben. // Prijatelj piše prvi esej.', [
        ['Arkadaş', 'Yarına kadar Türkçe bir deneme yazmam lazım ve boş sayfaya bakıp duruyorum. Nereden başlayayım?', 'I have to write a Turkish essay by tomorrow and I keep staring at the blank page. Where do I start? // Ich starre aufs leere Blatt. Wo anfangen? // Do sutra moram napisati esej na turskom, a stalno gledam u praznu stranicu. Odakle da počnem?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Peki ilk taslak kötü olursa?', 'And what if the first draft is bad? // Und wenn der Entwurf schlecht ist? // A šta ako prvi nacrt bude loš?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
ch[10].r = rev(ch);
module.exports = ch;
