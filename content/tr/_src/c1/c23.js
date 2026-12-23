const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c23 — Vurgu ve Odak (emphasis-focus). Manifesto, speech, dialogues and persuasion tasks are fictional.
const ch = {
  1: {
    i: 'Emphatic expressions: in person, precisely, in itself, crystal clear, absolutely, purely, on top of it all, above all. // Emphatische Ausdrücke. // Emfatični izrazi.',
    r: 'bilhassa asil besbelli katiyetle vurgulamak',
    v: [
      v('bizzat', 'adverb', 'personally|in person // persönlich|selbst // lično|osobno'),
      ph('tam da', 'precisely|just (at that moment) // genau|ausgerechnet // baš|upravo'),
      ph('başlı başına', 'in itself|in its own right // an sich|für sich genommen // sam po sebi'),
      adj('apaçık', 'crystal clear|obvious // glasklar|offensichtlich // sasvim jasan|očigledan'),
      v('kesinkes', 'adverb', 'absolutely|definitely // ganz bestimmt|absolut // apsolutno|definitivno'),
      v('sırf', 'adverb', 'purely|just (for)|merely // bloß|nur (wegen) // samo|isključivo'),
      ph('üstüne üstlük', 'on top of it all|to cap it all // obendrein|zu allem Überfluss // povrh svega|kao šlag na tortu'),
      ph('hele hele', 'above all|especially // vor allem|ganz besonders // naročito|pogotovo'),
    ],
    s: [
      s('Bakan, açılışa bizzat katıldı.', 'The minister attended the opening in person. // Persönlich teilgenommen. // Ministar je lično prisustvovao otvaranju.', 'bizzat'),
      s('Tam da evden çıkarken telefon çaldı.', 'Just as I was leaving the house, the phone rang. // Genau als ich ging … // Baš kad sam izlazio iz kuće, zazvonio je telefon.', 'Tam da'),
      s('Bu kadar kısa sürede bitirmek başlı başına bir başarı.', 'Finishing in such a short time is an achievement in itself. // An sich ein Erfolg. // Završiti u tako kratkom roku sam po sebi je uspjeh.', 'başlı başına'),
      s('Kanıtlar apaçık ortada; daha fazla tartışmaya gerek yok.', 'The evidence is crystal clear; there\'s no need for further discussion. // Glasklar. // Dokazi su sasvim jasni; nema potrebe za daljom raspravom.', 'apaçık'),
      s('Bu teklifi kesinkes kabul etmiyorum.', 'I absolutely do not accept this offer. // Ganz bestimmt nicht. // Ovu ponudu apsolutno ne prihvatam.', 'kesinkes'),
      s('Sırf seni görmek için bu kadar yol geldim.', 'I came all this way just to see you. // Bloß um dich zu sehen. // Samo da tebe vidim prešao sam toliki put.', 'Sırf'),
      s('Geç kaldı, üstüne üstlük bir de özür dilemedi.', 'He was late and, to cap it all, he didn\'t even apologise. // Obendrein … // Zakasnio je, a povrh svega se nije ni izvinio.', 'üstüne üstlük'),
      s('Herkes yorgundu, hele hele çocuklar ayakta duramıyordu.', 'Everyone was tired; the children, above all, could hardly stand. // Vor allem die Kinder … // Svi su bili umorni, a naročito djeca, koja se nisu mogla držati na nogama.', 'hele hele'),
    ],
    x: [
      M('word_matching', [['bizzat', 'in person // persönlich // lično'], ['başlı başına', 'in itself // an sich // sam po sebi'], ['üstüne üstlük', 'on top of it all // obendrein // povrh svega'], ['sırf', 'purely, just for // bloß // samo'], ['kesinkes', 'absolutely // absolut // apsolutno']]),
      C('vocabulary_in_context', 'Kapıda bekleyen, ünlü yönetmenin ___ kendisiydi.', ['ta', 'tam da', 'sırf'], 0),
      Z('fill_blank', 'Tam ___ çıkarken yağmur başladı. · Bu kadar insanı bir araya getirmek başlı ___ bir başarı.', ['da :: da,ki,mi', 'başına :: başına,başından,başında']),
      K('word_categorization', [['intensifying // verstärkend // pojačavajuće', ['apaçık', 'kesinkes', 'üstüne üstlük']], ['restricting / focusing // einschränkend // ograničavajuće', ['sırf', 'tam da', 'bizzat']]]),
      I('vocabulary_recall', 'Turkish adverb for "in person, personally" (formal)? // „persönlich“? // „lično“?', 'bizzat'),
    ],
  },
  2: {
    i: 'Reading: a (fictional) manifesto of a neighbourhood initiative – how emphasis, repetition and focus structures make a text forceful. // Lesen: ein (fiktives) Manifest einer Nachbarschaftsinitiative. // Čitanje: (izmišljeni) manifest inicijative mještana.',
    v: [
      n('bildirge', 'declaration|manifesto // die Erklärung|das Manifest // deklaracija|proglas'),
      n('ilke', 'principle // das Prinzip|der Grundsatz // princip|načelo'),
      adj('vazgeçilmez', 'indispensable // unverzichtbar // neophodan|nezamjenjiv'),
      adj('ödünsüz', 'uncompromising // kompromisslos // beskompromisan'),
    ],
    s: [
      s('Toplantının sonunda ortak bir bildirge yayımlandı.', 'At the end of the meeting a joint declaration was published. // Eine gemeinsame Erklärung. // Na kraju sastanka objavljena je zajednička deklaracija.', 'bildirge'),
      s('Şeffaflık, derneğimizin temel ilkelerinden biridir.', 'Transparency is one of the basic principles of our association. // Ein Grundprinzip. // Transparentnost je jedno od osnovnih načela našeg udruženja.', 'ilkelerinden'),
      s('Gönüllüler, bu projenin vazgeçilmez parçasıdır.', 'Volunteers are an indispensable part of this project. // Unverzichtbar. // Volonteri su neophodan dio ovog projekta.', 'vazgeçilmez'),
      s('Çocukların güvenliği konusunda ödünsüz bir tavır sergiledi.', 'She took an uncompromising stance on children\'s safety. // Kompromisslos. // Zauzela je beskompromisan stav po pitanju sigurnosti djece.', 'ödünsüz'),
    ],
    rd: rd('Çınaraltı Bildirgesi', 'essay',
      '(Bu kurgusal bir metindir; "Çınaraltı Mahalle Girişimi" gerçek bir kuruluş değildir.)\n\nBiz, Çınaraltı Mahallesi\'nin sakinleri, bu bildirgeyi bir şikâyet listesi olarak değil, bir söz olarak yazıyoruz.\n\nBizi bir araya getiren, ne bir parti ne bir dernek ne de bir çıkar ilişkisidir. Bizi bir araya getiren, yaşadığımız sokaklara duyduğumuz sevgidir. Bu sokaklarda büyüdük, bu sokaklarda yaşlanacağız; çocuklarımız da tam bu kaldırımlarda ilk adımlarını atıyor.\n\nİlk ilkemiz şudur: Mahalle, orada yaşayan herkesindir. Kirada oturanın da, ev sahibinin de, yeni taşınanın da, elli yıldır burada olanın da. Kimse burada misafir değildir; herkes ev sahibidir.\n\nİkinci ilkemiz: Ortak alanlar vazgeçilmezdir. Parkımız, çeşmemiz, pazar yerimiz başlı başına birer hazinedir. Onları korumak belediyenin olduğu kadar bizim de görevimizdir. Çöpü yere atan bir yabancı değil, çoğu zaman bizden biridir. O hâlde değişim de bizden başlamalıdır.\n\nÜçüncü ilkemiz: Komşuluk bir nostalji değil, bir ihtiyaçtır. Yaşlılarımızın yalnızlığı, gençlerimizin sıkıntısı, çalışan annelerin yorgunluğu; bunların hiçbiri tek başına çözülemez. Çözüm ancak birlikte bulunabilir.\n\nBu ilkeler konusunda ödünsüzüz. Ama ödünsüz olmak, kapıyı kapatmak demek değildir. Tam tersine, farklı düşünenle konuşmaktan, hele hele bizi eleştirenle konuşmaktan kaçınmayacağız. Önemli olan haklı çıkmak değil, birlikte yaşamayı başarmaktır.\n\nBu yüzden her ayın ilk cumartesi günü, çınarın altında buluşuyoruz. Çay bizden, fikir sizden. Gelin; sırf dinlemek için bile olsa gelin.\n\nÇünkü bu mahalleyi güzelleştirecek olan, başkaları değil, bizzat biziz.',
      null,
      [
        q('main_idea', 'Bildirgenin temel amacı nedir?', ['Mahalle sakinlerini ortak ilkeler etrafında birlikte hareket etmeye çağırmak', 'Belediyeyi şikâyet etmek', 'Bir siyasi partiyi desteklemek'], 0),
        q('mc_comprehension', '"Bizi bir araya getiren, ne bir parti ne bir dernek ne de bir çıkar ilişkisidir." Bu cümlenin işlevi nedir?', ['Girişimin bağımsız olduğunu vurgulamak', 'Bir partiyi tanıtmak', 'Dernekleri eleştirmek'], 0),
        q('specific_information', 'Sakinler ne zaman ve nerede buluşuyor?', ['Her ayın ilk cumartesi günü, çınarın altında', 'Her pazar belediyede', 'Her akşam parkta'], 0),
        q('contextual_vocabulary', '"Ödünsüz olmak, kapıyı kapatmak demek değildir." Bu ne anlama geliyor?', ['İlkelerden vazgeçmeden farklı görüşlere açık olmak', 'Kimseyle konuşmamak', 'Kapıları kilitlemek'], 0),
        q('true_false', 'Bildirgeye göre mahallede yalnızca ev sahiplerinin söz hakkı vardır.', ['Doğru', 'Yanlış'], 1),
        q('mc_comprehension', 'Son cümlede vurgu nasıl sağlanıyor?', ['"-(y)An … -DIr" yapısı ve "bizzat" ile', 'Bir soru ile', 'Bir istatistik ile'], 0),
      ],
      [['sakin', 'resident // Bewohner // stanovnik'], ['çıkar ilişkisi', 'vested interest // Interessenbeziehung // interesni odnos'], ['kaldırım', 'pavement // Gehweg // trotoar'], ['hazine', 'treasure // Schatz // blago'], ['kaçınmak', 'to avoid // vermeiden // izbjegavati']]),
    x: [
      K('word_categorization', [['cleft focus // Spaltsatz // rascijepljena rečenica', ['Bizi bir araya getiren, … sevgidir.', 'Önemli olan haklı çıkmak değil, …', 'güzelleştirecek olan, … bizzat biziz.']], ['repetition / parallelism // Wiederholung // ponavljanje', ['Bu sokaklarda büyüdük, bu sokaklarda yaşlanacağız', 'İlk ilkemiz … İkinci ilkemiz … Üçüncü ilkemiz']]]),
      C('long_reading', 'Why does the manifesto list renters, owners, newcomers and old residents? // Warum diese Aufzählung? // Zašto nabraja sve te grupe?', ['to emphasise that the neighbourhood belongs to everyone equally // jeder gehört dazu // da naglasi da mahala pripada svima jednako', 'to count the residents // Bewohner zählen // da prebroji stanovnike', 'to criticise renters // Mieter kritisieren // da kritikuje podstanare'], 0),
      M('definition_matching', [['bildirge', 'bir topluluğun görüşlerini ilan ettiği metin'], ['ilke', 'davranışa yön veren temel kural'], ['vazgeçilmez', 'onsuz olunamayan'], ['ödünsüz', 'taviz vermeyen']]),
      W('summarization', 'Summarise the three principles of the manifesto in 40–60 words. // Fasse die drei Prinzipien zusammen. // Sažmi tri načela.', 40, 60, 'Bildirgenin ilk ilkesi, mahallenin orada yaşayan herkese ait olduğudur. İkinci ilke, park ve çeşme gibi ortak alanların vazgeçilmez olduğunu ve onları korumanın sakinlerin de görevi olduğunu vurgular. Üçüncü ilke ise komşuluğun bir ihtiyaç olduğunu ve sorunların ancak birlikte çözülebileceğini söyler.', ['three principles // drei Prinzipien // tri načela', 'concise // knapp // sažeto'], { rubric: ['task', 'coherence', 'vocabulary'] }),
    ],
  },
  3: {
    i: 'Grammar: cleft-like focus with -(y)An … -DIr – "It was X who …", "What matters is …", contrastive "değil … -DIr". // Grammatik: Spaltsatz-Fokus. // Gramatika: fokus rascijepljenom rečenicom.',
    v: [
      n('esas', 'the main thing|basis // die Hauptsache|Grundlage // suština|osnova', { n: 'Esas olan … = Asıl önemli olan … // Die Hauptsache ist … // Bitno je …' }),
      ph('yüzde yüz', 'one hundred per cent|completely // hundertprozentig // stopostotno|sto posto'),
      ph('tamı tamına', 'exactly|no more, no less // ganz genau // tačno|ni manje ni više'),
    ],
    s: [
      s('Esas olan, öğrencilerin kendilerini güvende hissetmesidir.', 'The main thing is that the students feel safe. // Die Hauptsache ist … // Bitno je da se učenici osjećaju sigurno.', 'Esas olan'),
      s('Bu konuda sana yüzde yüz katılıyorum.', 'I agree with you one hundred per cent on this. // Hundertprozentig. // U ovome se slažem s tobom sto posto.', 'yüzde yüz'),
      s('Otobüs tamı tamına iki saat gecikti.', 'The bus was exactly two hours late. // Ganz genau zwei Stunden. // Autobus je kasnio tačno dva sata.', 'tamı tamına'),
    ],
    g: gn('tr-g-emphasis-focus', 'Cleft-like focus: put the backgrounded part into a participle (-(y)An for subjects, -DIk/-(y)AcAk + possessive for objects), and make the focused element the predicate with -DIr / personal copula. Bu kararı ben verdim → Bu kararı veren benim. Bunu arıyordum → Aradığım şey buydu. Seni görmeye geldim → Gelmemin nedeni seni görmekti. Generic: Önemli olan / Esas olan / Asıl mesele + -mAk/-mAsI-dIr. Contrastive: Sorun X değil, Y-dir. Past: -(y)DI (Kapıyı açan oydu). A comma after the participle phrase is common in writing: Beni şaşırtan, onun sakinliğiydi. // Spaltsatz: Hintergrund ins Partizip, Fokus ins Prädikat mit -DIr/Kopula: Bu kararı veren benim; Aradığım şey buydu; Önemli olan …; Sorun X değil, Y-dir. // Rascijepljena rečenica: pozadina u particip, fokus u predikat s -DIr/kopulom: Bu kararı veren benim; Aradığım şey buydu; Önemli olan …; Sorun X değil, Y-dir.', [
      ['Bu şehri bu kadar güzel yapan, insanlarıdır.', 'What makes this city so beautiful is its people. // Was die Stadt so schön macht … // Ono što ovaj grad čini tako lijepim su njegovi ljudi.'],
      ['Sorun zamanın az olması değil, iyi planlanmamasıdır.', 'The problem is not that there is little time, but that it is badly planned. // Nicht zu wenig Zeit, sondern schlechte Planung. // Problem nije što je malo vremena, nego što nije dobro isplanirano.'],
    ]),
    x: [
      I('sentence_transformation', 'Make a cleft focusing on the subject: "Bu şarkıyı annem yazdı." → Bu şarkıyı … // Spaltsatz. // Rascijepljena rečenica.', 'yazan annemdir|yazan annem|yazan annemdi|Bu şarkıyı yazan annemdir.'),
      I('sentence_transformation', 'Focus on the object: "Bu kitabı arıyordum." → Aradığım … // Fokus aufs Objekt. // Fokus na objekat.', 'kitap buydu|kitap bu|Aradığım kitap buydu.'),
      Z('multiple_blanks', 'Önemli olan kazanmak değil, katılmak___. · Kapıyı açan o___ (past). · Beni üzen, onun sessizliği___ (past).', ['tır :: tır,dı,mış', 'ydu :: ydu,dur,muş', 'ydi :: ydi,dir,yse']),
      C('correct_sentence_selection', 'Which sentence focuses on WHO did it? // Welcher Satz fokussiert WER? // Koja rečenica stavlja fokus na KO?', ['Bu hatayı yapan benim.', 'Ben bu hatayı yaptım galiba.', 'Hata yapıldı.'], 0),
      O('word_ordering', 'Order: "What really matters is health." // Ordne. // Poredaj.', 'Asıl önemli olan sağlıktır'),
    ],
  },
  4: {
    i: 'Listening: an emotional speech – a (fictional) retiring teacher\'s farewell; notice repetition, pauses and focus. // Hören: eine emotionale (fiktive) Abschiedsrede einer Lehrerin. // Slušanje: emotivni (izmišljeni) oproštajni govor nastavnice.',
    v: [
      vb('haykırmak', 'haykırıyorum', 'to cry out|to shout // aufschreien|laut rufen // uzviknuti|vikati'),
      adj('duygulu', 'emotional|moving|sensitive // gefühlvoll|bewegt // emotivan|osjećajan'),
      ph('sesini yükseltmek', 'to raise one\'s voice // die Stimme erheben // povisiti glas'),
      n('onur', 'honour|pride // die Ehre // čast'),
    ],
    s: [
      s('Golü görünce bütün stadyum sevinçle haykırdı.', 'When they saw the goal, the whole stadium cried out with joy. // Das ganze Stadion schrie auf. // Kad su vidjeli gol, cijeli stadion je uzviknuo od radosti.', 'haykırdı'),
      s('Çok duygulu bir anda, sesi titreyerek teşekkür etti.', 'At a very emotional moment, she thanked everyone in a trembling voice. // In einem bewegten Moment. // U vrlo emotivnom trenutku zahvalila se drhtavim glasom.', 'duygulu'),
      s('Öğretmen hiçbir zaman sesini yükseltmezdi.', 'The teacher never raised her voice. // Hob nie die Stimme. // Nastavnica nikad nije povisivala glas.', 'sesini yükseltmezdi'),
      s('Sizin öğretmeniniz olmak benim için büyük bir onurdu.', 'Being your teacher was a great honour for me. // Eine große Ehre. // Biti vaša nastavnica bila je velika čast za mene.', 'onurdu'),
    ],
    x: [
      C('extended_listening', 'What does the teacher say was most important in her career? // Was war am wichtigsten? // Šta je bilo najvažnije?', ['the moments when a student believed in herself/himself // die Momente, in denen Schüler an sich glaubten // trenuci kad je učenik povjerovao u sebe', 'the exam results // die Prüfungsergebnisse // rezultati ispita', 'her salary // ihr Gehalt // njena plata'], 0, { a: '(Kurgusal bir veda konuşması.) Sevgili öğrencilerim, değerli meslektaşlarım… Otuz beş yıl. Tamı tamına otuz beş yıl bu koridorlarda yürüdüm. Bana sık sık soruyorlar: "Hocam, en çok neyi özleyeceksiniz?" Ders kitaplarını mı? Hayır. Sınavları mı? Hiç mi hiç! (Gülüşmeler.) Özleyeceğim şey, o anlar. Bir öğrencinin, "Ben bunu yapamam" dedikten sonra, bir gün gelip "Hocam, yaptım!" dediği o anlar. Beni bu mesleğe bağlayan, işte o anlardı. Bir şeyi daha söylemek istiyorum. Ben bu okulda bir kez bile sesimi yükseltmedim, derler. Doğru değil. (Duraklama.) Yükselttim. Sizin başarılarınızı anlatırken, her seferinde sesim yükseldi. (Alkış.) Size öğrettiğimi sandığım her şeyi, aslında ben sizden öğrendim. Sabrı sizden öğrendim. Umudu sizden öğrendim. Ve bugün burada, sizin karşınızda durmak… bu benim için hayatımın en büyük onurudur. Teşekkür ederim.' }),
      C('specific_information', 'How long did the teacher work at the school? // Wie lange? // Koliko dugo?', ['exactly 35 years // genau 35 Jahre // tačno 35 godina', '25 years // 25 Jahre // 25 godina', '40 years // 40 Jahre // 40 godina'], 0, { a: 'Tamı tamına otuz beş yıl bu koridorlarda yürüdüm.' }),
      C('speaker_intention', '"Yükselttim. Sizin başarılarınızı anlatırken…" – what effect does this create? // Welcher Effekt? // Kakav efekat?', ['a surprising, moving reversal after a pause // überraschende, bewegende Wendung // iznenađujući, dirljiv obrat nakon pauze', 'an apology // eine Entschuldigung // izvinjenje', 'a complaint // eine Beschwerde // žalbu'], 0, { a: 'Ben bu okulda bir kez bile sesimi yükseltmedim, derler. Doğru değil. Yükselttim. Sizin başarılarınızı anlatırken, her seferinde sesim yükseldi.' }),
      K('word_categorization', [['repetition // Wiederholung // ponavljanje', ['Sabrı sizden öğrendim. Umudu sizden öğrendim.', 'Otuz beş yıl. Tamı tamına otuz beş yıl']], ['cleft focus // Spaltsatz // rascijepljena rečenica', ['Özleyeceğim şey, o anlar.', 'Beni bu mesleğe bağlayan, işte o anlardı.']]]),
      I('dictation', 'Write the cleft sentence you hear. // Schreib den Satz. // Napiši rečenicu.', 'Beni bu mesleğe bağlayan, işte o anlardı.|Beni bu mesleğe bağlayan işte o anlardı.', { a: 'Beni bu mesleğe bağlayan, işte o anlardı.' }),
    ],
  },
  5: {
    i: 'Writing with emphasis – choosing the right focus device for the register: clefts and "özellikle" in formal texts; particles and repetition in persuasive or personal texts. // Schreiben mit Nachdruck. // Pisanje s naglaskom.',
    v: [
      ph('asla ve asla', 'never ever // niemals // nikad i nikako'),
      ph('hiç mi hiç', 'not at all|not in the slightest // überhaupt nicht // nimalo|baš nikako'),
      ph('şüphesiz ki', 'undoubtedly // zweifellos // nesumnjivo'),
    ],
    s: [
      s('Bu haksızlığı asla ve asla kabul etmeyeceğiz.', 'We will never ever accept this injustice. // Niemals. // Ovu nepravdu nikad i nikako nećemo prihvatiti.', 'asla ve asla'),
      s('Filmi hiç mi hiç beğenmedim.', 'I didn\'t like the film in the slightest. // Überhaupt nicht. // Film mi se nimalo nije svidio.', 'hiç mi hiç'),
      s('Şüphesiz ki bu buluş, tıp tarihinde yeni bir sayfa açacak.', 'Undoubtedly, this discovery will open a new page in medical history. // Zweifellos. // Nesumnjivo, ovo otkriće otvorit će novu stranicu u historiji medicine.', 'Şüphesiz ki'),
    ],
    x: [
      C('scenario_decision', 'In a formal report, which sentence emphasises appropriately? // Formeller Bericht? // Formalni izvještaj?', ['Projenin başarısında asıl belirleyici olan, gönüllülerin katkısı olmuştur.', 'Gönüllüler süperdi, hiç mi hiç unutmayacağız!', 'Gönüllüler var ya, işte onlar her şeydi yaa!'], 0),
      I('sentence_transformation', 'Add emphasis with a cleft: "Gençlerin ilgisi bizi şaşırttı." → Bizi … // Mit Spaltsatz. // S rascijepljenom rečenicom.', 'şaşırtan, gençlerin ilgisi oldu|şaşırtan gençlerin ilgisiydi|şaşırtan, gençlerin ilgisiydi|Bizi şaşırtan, gençlerin ilgisi oldu.'),
      C('mc_comprehension', 'Why should emphasis be used sparingly? // Warum sparsam? // Zašto štedljivo?', ['if everything is emphasised, nothing stands out // wenn alles betont ist, sticht nichts hervor // ako je sve naglašeno, ništa se ne ističe', 'it is grammatically wrong // grammatisch falsch // gramatički pogrešno', 'readers don\'t like particles // Leser mögen keine Partikeln // čitaoci ne vole partikule'], 0),
      W('formal_email', 'Write a formal letter of complaint (110–140 words) to a (fictional) train company about a cancelled train. Emphasise the main problem with at least one cleft structure and one focus particle (bile, ancak, özellikle), but keep the tone formal and polite. // Formelle Beschwerde mit Nachdruck. // Formalna žalba s naglaskom.', 110, 140, 'Sayın Yetkili,\n\n12 Mart tarihinde saat 08.15\'te kalkması gereken Kurgusal Hızlı Tren seferim, hareketten yalnızca on dakika önce iptal edildi. Beni asıl mağdur eden, iptalin kendisi değil, yolculara hiçbir bilgi verilmemesiydi. Peronda bekleyen yüzlerce kişiye tek bir anons bile yapılmadı.\n\nÖzellikle önemli bir iş görüşmesine yetişmem gerektiği için alternatif bir ulaşım bulmak zorunda kaldım ve ek masraf ödedim. Bilgi masasındaki görevli ise ancak bir saat sonra durumu açıklayabildi.\n\nBilet ücretimin iadesini ve ek masrafımın karşılanmasını talep ediyorum. Ayrıca ileride benzer durumlarda yolcuların zamanında bilgilendirilmesini rica ederim.\n\nSaygılarımla,\nDeniz Arslan', ['formal tone // formeller Ton // formalan ton', 'cleft + particle // Spaltsatz + Partikel // rascijepljena rečenica + partikula', 'clear request // klare Forderung // jasan zahtjev'], { rubric: ['formality', 'task', 'grammar', 'structure'] }),
    ],
  },
  6: {
    i: 'Dialogue: correcting a misunderstanding – contrastive focus ("I didn\'t say X, I said Y"), clarifying what one meant. // Dialog: ein Missverständnis korrigieren. // Dijalog: ispravljanje nesporazuma.',
    v: [
      vb('kastetmek', 'kastediyorum', 'to mean|to intend (to say) // meinen // misliti (na nešto)|imati na umu'),
      ph('öyle demek istemedim', 'that\'s not what I meant // so habe ich das nicht gemeint // nisam to tako mislio'),
      ph('yanlış anlaşılmaya mahal vermemek', 'to leave no room for misunderstanding (formal) // keinen Raum für Missverständnisse lassen // ne ostaviti prostora za nesporazum', { reg: 'formal' }),
    ],
    s: [
      s('"Geç kaldın" derken seni eleştirmeyi kastetmedim.', 'When I said "you\'re late", I didn\'t mean to criticise you. // Ich meinte keine Kritik. // Kad sam rekao „kasniš“, nisam mislio da te kritikujem.', 'kastetmedim'),
      s('Lütfen alınma, öyle demek istemedim.', 'Please don\'t be offended; that\'s not what I meant. // So habe ich es nicht gemeint. // Molim te, nemoj se uvrijediti, nisam to tako mislio.', 'öyle demek istemedim'),
      s('Yanlış anlaşılmaya mahal vermemek için kararı yazılı olarak bildirdik.', 'To leave no room for misunderstanding, we communicated the decision in writing. // Um Missverständnisse zu vermeiden. // Da ne bi bilo prostora za nesporazum, odluku smo saopćili pismeno.', 'Yanlış anlaşılmaya mahal vermemek'),
    ],
    d: dl('Ben Öyle Demedim! // Das habe ich nicht gesagt! // Nisam to rekla!', 'Fictional: colleagues Gül and Tarık clear up a misunderstanding about a project meeting; Gül\'s friend Aida (from Sarajevo) is with them. // Fiktiv. // Izmišljeno.', [
      ['Tarık', 'Gül, toplantıda benim raporumun gereksiz olduğunu söylemişsin. Açıkçası çok kırıldım.', 'Gül, apparently you said in the meeting that my report was unnecessary. Frankly, I was very hurt. // Ich war sehr gekränkt. // Gül, navodno si na sastanku rekla da je moj izvještaj nepotreban. Iskreno, jako sam se uvrijedio.'],
      ['Gül', 'Ne? Hayır, hayır! Ben öyle demedim. Gereksiz olan rapor değil, raporun iki kez sunulmasıydı. Aynı raporu hem pazartesi hem çarşamba sunmamıza gerek yok, demek istedim.', 'What? No, no! That\'s not what I said. What was unnecessary wasn\'t the report but presenting it twice. I meant we don\'t need to present the same report on both Monday and Wednesday. // Unnötig war nicht der Bericht, sondern … // Šta? Ne, ne! Nisam to rekla. Nepotreban nije bio izvještaj, nego to što se predstavlja dva puta. Htjela sam reći da isti izvještaj ne trebamo predstavljati i u ponedjeljak i u srijedu.'],
      ['Tarık', 'Ama Selim öyle aktardı. "Gül raporu beğenmedi" dedi.', 'But that\'s how Selim reported it. He said "Gül didn\'t like the report." // So hat Selim es erzählt. // Ali Selim je tako prenio. Rekao je „Gül se nije svidio izvještaj“.'],
      ['Gül', 'Raporu beğenmeyen ben değilim; tam tersine, en çok ben savundum! Hatta toplantıda "En detaylı analizi yapan Tarık\'tır" bile dedim. Aida da oradaydı, sor istersen.', 'I\'m not the one who didn\'t like the report; on the contrary, I defended it most! I even said in the meeting "Tarık is the one who did the most detailed analysis". Aida was there too – ask her if you like. // Ich war es nicht … im Gegenteil! // Nisam ja ta kojoj se izvještaj nije svidio; naprotiv, ja sam ga najviše branila! Na sastanku sam čak rekla „Najdetaljniju analizu uradio je Tarık“. I Aida je bila tu, pitaj je ako hoćeš.'],
      ['Aida', 'Doğru, ben de duydum. Gül\'ün kastettiği, sadece tekrarın gereksiz olduğuydu. Bizde bir laf vardır: "Gluhi telefon" – kulaktan kulağa söylenince mesaj değişir.', 'That\'s right, I heard it too. What Gül meant was only that the repetition was unnecessary. We have a saying: "Gluhi telefon" – when it\'s passed from ear to ear, the message changes. // „Stille Post“. // Tačno, i ja sam čula. Gül je mislila samo da je ponavljanje nepotrebno. Kod nas ima izraz „gluhi telefon“ – kad se prenosi s uha na uho, poruka se promijeni.'],
      ['Tarık', 'Bizde de "kulaktan kulağa" oyunu var! Peki, özür dilerim Gül; seni dinlemeden kırıldım. Bundan sonra yanlış anlaşılmaya mahal vermemek için önemli şeyleri doğrudan birbirimize soralım.', 'We have the "ear to ear" game too! OK, I\'m sorry, Gül; I got hurt without listening to you. From now on, to leave no room for misunderstanding, let\'s ask each other directly about important things. // Fragen wir uns direkt. // I mi imamo igru „s uha na uho“! Dobro, izvini, Gül; uvrijedio sam se a da te nisam saslušao. Ubuduće, da ne bi bilo prostora za nesporazum, važne stvari pitajmo jedno drugo direktno.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What did Gül actually say was unnecessary? // Was war laut Gül unnötig? // Šta je Gül zapravo rekla da je nepotrebno?', ['presenting the same report twice // denselben Bericht zweimal präsentieren // predstavljanje istog izvještaja dva puta', 'Tarık\'s report // Tariks Bericht // Tarıkov izvještaj', 'the meeting // das Meeting // sastanak'], 0),
      C('dialogue_comprehension', 'How did the misunderstanding arise? // Wie entstand das Missverständnis? // Kako je nastao nesporazum?', ['Selim passed the message on incorrectly // Selim gab es falsch weiter // Selim je pogrešno prenio poruku', 'Gül wrote an e-mail // Gül schrieb eine E-Mail // Gül je napisala mejl', 'Aida lied // Aida log // Aida je lagala'], 0),
      K('word_categorization', [['contrastive focus // kontrastiver Fokus // kontrastivni fokus', ['Gereksiz olan rapor değil, …', 'Raporu beğenmeyen ben değilim', 'En detaylı analizi yapan Tarık\'tır']], ['repair / apology // Reparatur, Entschuldigung // popravka, izvinjenje', ['Ben öyle demedim', 'özür dilerim', 'seni dinlemeden kırıldım']]]),
      C('appropriate_response', 'A friend thinks you called her cooking "bad". You said the soup was "a bit salty". Best clarification: // Beste Klarstellung: // Najbolje pojašnjenje:', ['Ben yemeğin kötü olduğunu söylemedim; sadece çorbanın biraz tuzlu olduğunu söyledim. Geri kalan her şey harikaydı!', 'Evet, kötüydü.', 'Bilmiyorum, ne dediğimi hatırlamıyorum.'], 0),
      R('roleplay', 'Your flatmate is upset: he heard you "don\'t want to live with him anymore". In fact you said you want to move closer to work next year. Correct the misunderstanding with contrastive focus and reassure him. // Korrigiere das Missverständnis. // Ispravi nesporazum.', [
        ['Ev arkadaşı', 'Duydum ki artık benimle yaşamak istemiyormuşsun. Neden bana doğrudan söylemedin?', 'I heard you don\'t want to live with me any more. Why didn\'t you tell me directly? // Warum hast du es mir nicht direkt gesagt? // Čuo sam da više ne želiš živjeti sa mnom. Zašto mi nisi rekao direktno?'],
        ['Sen', '…', true],
        ['Ev arkadaşı', 'Yani sorun ben değilim, öyle mi?', 'So the problem isn\'t me, is that it? // Ich bin also nicht das Problem? // Znači, problem nisam ja, je li tako?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: focus particles – ta kendisi, ta + place/time, ancak ("only/not until"), sadece / yalnızca / sırf, bile / dahi, hele, işte. // Grammatik: Fokuspartikeln. // Gramatika: partikule fokusa.',
    v: [
      ph('ta kendisi', 'the very (one)|in person // höchstpersönlich|genau der/die // glavom i bradom|upravo on/ona'),
      v('dahi', 'particle', 'even (formal) // sogar (gehoben) // čak (formalno)', { reg: 'formal' }),
      v('hele', 'particle', 'especially|above all; just (let me …) // besonders|erst mal // naročito|pogotovo; de (samo)'),
    ],
    s: [
      s('Bu, yıllardır aradığım kitabın ta kendisi!', 'This is the very book I\'ve been looking for for years! // Genau das Buch! // Ovo je upravo ta knjiga koju godinama tražim!', 'ta kendisi'),
      s('Toplantıya genel müdür dahi katıldı.', 'Even the general manager attended the meeting. // Sogar der Generaldirektor. // Sastanku je čak prisustvovao i generalni direktor.', 'dahi'),
      s('Hele bir otur, sonra konuşuruz.', 'Just sit down first, then we\'ll talk. // Setz dich erst mal. // De sjedni prvo, pa ćemo razgovarati.', 'Hele'),
    ],
    g: gn('tr-g-emphasis-focus', 'Focus particles: bile (even – colloquial and neutral) / dahi (even – formal): Annem bile güldü. Uzmanlar dahi şaşırdı. ancak + time/condition = only, not until: Ancak yarın gelebilirim; Ancak çalışırsan başarırsın. (At the start of a sentence followed by a comma, ancak = however.) sadece / yalnızca = only; sırf = just, purely (motive): Sırf inat olsun diye. ta kendisi = the very same; ta + place/time = all the way from/since: ta Kars\'tan geldi, ta sabahtan beri. hele = especially (Hele bu sıcakta!) or "just, first" with imperatives (Hele bir dinle!). işte = precisely, there you are (İşte sorun bu!). bizzat = in person. The particle normally stands right after the focused word. // bile/dahi (sogar), ancak + Zeit (erst), sadece/yalnızca (nur), sırf (bloß), ta kendisi (höchstpersönlich), ta + Ort/Zeit, hele (besonders/erst mal), işte (genau), bizzat. Partikel direkt nach dem Fokuswort. // bile/dahi (čak), ancak + vrijeme (tek), sadece/yalnızca (samo), sırf (samo, puko), ta kendisi (glavom i bradom), ta + mjesto/vrijeme, hele (naročito/de), işte (eto, upravo), bizzat. Partikula odmah iza riječi u fokusu.', [
      ['Ta sabahtan beri seni arıyorum!', 'I\'ve been calling you since early this morning! // Schon seit dem frühen Morgen! // Još od jutros te zovem!'],
      ['İşte benim söylemek istediğim de buydu.', 'That\'s exactly what I wanted to say. // Genau das wollte ich sagen. // Eto, upravo to sam i htio reći.'],
    ]),
    x: [
      Z('multiple_blanks', 'Sonuçları ___ gelecek ay öğrenebileceğiz. · Bu sorunu çocuklar ___ çözebilir. · Ta İstanbul___ sırf seni görmek için geldi.', ['ancak :: ancak,bile,hele', 'bile :: bile,ancak,sırf', '\'dan :: \'dan,\'a,\'da']),
      C('mc_comprehension', 'Which sentence means "I can only come on Friday (not earlier)"? // Welcher Satz bedeutet „erst Freitag“? // Koja rečenica znači „tek u petak“?', ['Ancak cuma günü gelebilirim.', 'Cuma günü bile gelebilirim.', 'Ancak, cuma günü gelebilirim.'], 0),
      M('word_matching', [['ta kendisi', 'the very same // genau der // upravo taj'], ['dahi', 'even (formal) // sogar (formell) // čak (formalno)'], ['işte', 'precisely, there you are // genau // eto'], ['hele', 'especially / just // besonders / erst mal // naročito / de']]),
      I('sentence_transformation', 'Add "bile" to show surprise: "Annem güldü." → … // Mit bile. // Sa bile.', 'Annem bile güldü.|Annem bile güldü'),
      C('correct_sentence_selection', 'Which sentence is formal? // Welcher Satz ist formell? // Koja rečenica je formalna?', ['Söz konusu karar, uzmanları dahi şaşırtmıştır.', 'Bu karar uzmanları bile şaşırttı ya!', 'Hele bu karar, uzmanlar şok!'], 0),
    ],
  },
  8: {
    i: 'Culture: intonation and emotion in Turkish – where the stress falls, rising and falling tones, lengthened vowels and how tone changes meaning. // Kultur: Intonation und Emotion im Türkischen. // Kultura: intonacija i emocije u turskom.',
    v: [
      adj('vurgulu', 'stressed|emphatic // betont // naglašen'),
      ph('yükselen ton', 'rising intonation // steigende Intonation // uzlazna intonacija'),
      ph('alçalan ton', 'falling intonation // fallende Intonation // silazna intonacija'),
    ],
    s: [
      s('Cümledeki vurgulu kelime, anlamı değiştirebilir.', 'The stressed word in a sentence can change the meaning. // Das betonte Wort. // Naglašena riječ u rečenici može promijeniti značenje.', 'vurgulu'),
      s('Soru cümlelerinde genellikle yükselen ton kullanılır.', 'Questions usually have rising intonation. // Steigende Intonation. // U upitnim rečenicama obično se koristi uzlazna intonacija.', 'yükselen ton'),
      s('Alçalan ton, cümlenin bittiğini gösterir.', 'Falling intonation shows that the sentence is finished. // Fallende Intonation. // Silazna intonacija pokazuje da je rečenica završena.', 'Alçalan ton'),
    ],
    c: 'Turkish word stress usually falls on the last syllable (kitap, kitaplar, kitaplarım), but there are many exceptions: place names (Ankara, İstanbul – stress earlier), many loanwords (lokanta, pantolon), adverbs (şimdi, sonra), and some suffixes are unstressed, pushing stress to the syllable before them: the negative -mA (gel-me-di: stress on "gel"), the question particle mi, the copula -DIr and -(y)DI, and -(y)ken. In sentences, the most prominent stress typically falls on the element just before the verb – the focus. That is why word order and intonation work together: "Kitabı ALİ aldı" vs. "Ali kitabı DÜN aldı". Emotion is shown by pitch range, tempo and lengthening: speakers stretch vowels for intensity or irony ("Çoook güzel!", "Hiiiç sorma!"), raise pitch for surprise ("Gerçekten mi?!"), and use a low, slow voice for seriousness or sadness. Some expressions change meaning with tone: "Tabii" can be warm agreement or cold irony; "Peki" can be acceptance or reluctant resignation; "Hadi ya!" can express surprise, disbelief or excitement. Emotional speech in Turkish – in films, family conversations or sports commentary – is often perceived by learners as more expressive than in their own language, but this varies greatly between regions, situations and individuals; some speakers are very restrained. Bosnian speakers will find some patterns familiar (e.g. stretched vowels for emphasis), while Turkish stress rules differ considerably from Bosnian pitch accent. // Wortbetonung meist auf der letzten Silbe, mit Ausnahmen: Ortsnamen (Ankara), viele Lehnwörter, Adverbien (şimdi), unbetonte Suffixe (Negation -mA: gel-me-di, Fragepartikel mi, -DIr, -(y)DI, -(y)ken). Satzbetonung meist direkt vor dem Verb (Fokus). Emotion durch Tonhöhe, Tempo, Dehnung („Çoook güzel!“). „Tabii“, „Peki“, „Hadi ya!“ ändern je nach Ton ihre Bedeutung. Ausdrucksstärke variiert stark nach Region, Situation und Person. Bosnisch: Dehnung ähnlich, Akzentsystem anders. // Naglasak riječi obično je na posljednjem slogu, uz izuzetke: imena mjesta (Ankara), mnoge posuđenice, prilozi (şimdi), nenaglašeni nastavci (negacija -mA: gel-me-di, upitna partikula mi, -DIr, -(y)DI, -(y)ken). Rečenični naglasak obično je neposredno ispred glagola (fokus). Emocije kroz visinu tona, tempo, razvlačenje („Çoook güzel!“). „Tabii“, „Peki“, „Hadi ya!“ mijenjaju značenje ovisno o tonu. Izražajnost jako varira po regiji, situaciji i osobi. Bosanski: razvlačenje slično, akcenatski sistem drugačiji.',
    x: [
      C('mc_comprehension', 'Where does the main sentence stress usually fall in Turkish? // Wo liegt die Satzbetonung? // Gdje je glavni rečenični naglasak?', ['on the element just before the verb // direkt vor dem Verb // na elementu neposredno ispred glagola', 'always on the first word // immer auf dem ersten Wort // uvijek na prvoj riječi', 'on the verb ending // auf der Verbendung // na glagolskom nastavku'], 0),
      C('true_false', 'The negative suffix -mA pushes the stress to the syllable before it (GEL-me-di). // -mA verschiebt die Betonung. // -mA pomiče naglasak.', TF, 0),
      K('word_categorization', [['stretched for intensity // Dehnung für Intensität // razvlačenje za intenzitet', ['Çoook güzel!', 'Hiiiç sorma!']], ['rising tone (surprise / question) // steigend // uzlazno', ['Gerçekten mi?!', 'Geliyor musun?']]]),
      C('mc_comprehension', 'According to the text, is Turkish speech always more emotional than other languages? // Immer emotionaler? // Uvijek emotivniji?', ['no – it varies by region, situation and person // nein, es variiert // ne – razlikuje se po regiji, situaciji i osobi', 'yes, always // ja, immer // da, uvijek', 'only in films // nur in Filmen // samo u filmovima'], 0),
      P('read_aloud', { t: 'Kitabı Ali aldı. — Ali kitabı dün aldı. — Ali dün kitabı aldı. (Her cümlede fiilden önceki kelimeyi vurgulayın.)' }),
    ],
  },
  9: {
    i: 'Speaking: persuading with emphasis – a short persuasive speech using focus, repetition, contrast and controlled intensity. // Sprechen: mit Nachdruck überzeugen. // Govor: uvjeravanje s naglaskom.',
    v: [
      ph('yumruğunu masaya vurmak', 'to put one\'s foot down|to bang one\'s fist on the table // mit der Faust auf den Tisch hauen // udariti šakom o sto'),
      ph('taviz vermemek', 'not to make concessions|to stand firm // keine Zugeständnisse machen // ne popuštati'),
      n('azim', 'determination|resolve // die Entschlossenheit // odlučnost|upornost', { n: 'With suffix: azmi (azim → azmi). // azmi. // azmi.' }),
    ],
    s: [
      s('Yıllarca sessiz kalan veliler sonunda yumruklarını masaya vurdu.', 'Parents who had kept quiet for years finally put their foot down. // Hauten auf den Tisch. // Roditelji koji su godinama šutjeli konačno su udarili šakom o sto.', 'yumruklarını masaya vurdu'),
      s('Güvenlik konusunda kesinlikle taviz vermeyeceğiz.', 'We will make absolutely no concessions on safety. // Keine Zugeständnisse. // Po pitanju sigurnosti nećemo nimalo popustiti.', 'taviz vermeyeceğiz'),
      s('Onun azmi, bütün takıma örnek oldu.', 'Her determination set an example for the whole team. // Ihre Entschlossenheit. // Njena upornost bila je primjer cijelom timu.', 'azmi'),
    ],
    x: [
      P('presentation', { q: 'Give a 60–90 second persuasive speech to your (fictional) school or company: "Bir haftalık ekran molası verelim." Use at least one cleft, repetition, a contrast (X değil, Y) and one focus particle; keep intensity controlled. // Überzeugungsrede, 60–90 Sekunden. // Uvjerljiv govor, 60–90 sekundi.', m: 'Arkadaşlar, size bir teklifim var: Bir haftalık ekran molası. Biliyorum, kulağa imkânsız geliyor. Ama durun, dinleyin. Bizi yoran iş değil; bizi yoran, hiç bitmeyen bildirimler. Sabah bildirim, öğlen bildirim, gece yarısı bile bildirim! Bu hafta bir deneme yapalım: Akşam sekizden sonra e-posta yok. Mesai dışında grup mesajı yok. Sadece acil durumlar için telefon. Önemli olan hiç ekran kullanmamak değil, ekranı bizim yönetmemiz; ekranın bizi yönetmesi değil. Bir hafta. Sırf bir hafta. Sonunda kendimizi daha dinlenmiş hissetmiyorsak, eski düzene döneriz. Ama hissedersek… o zaman bu kararı verenler, ta kendimiz olacağız. Kim benimle?', e: ['cleft // Spaltsatz // rascijepljena rečenica', 'repetition // Wiederholung // ponavljanje', 'X değil, Y', 'particle // Partikel // partikula'] }),
      C('mc_comprehension', 'Which technique makes a persuasive speech convincing without sounding aggressive? // Welche Technik? // Koja tehnika?', ['emphasis on a few key points, plus a concrete, limited proposal // Betonung weniger Punkte + konkreter Vorschlag // naglasak na nekoliko ključnih tačaka i konkretan prijedlog', 'shouting every sentence // jeden Satz schreien // vikati svaku rečenicu', 'avoiding any emphasis // gar keine Betonung // izbjegavati svaki naglasak'], 0),
      P('read_aloud', { t: 'Önemli olan hiç ekran kullanmamak değil, ekranı bizim yönetmemizdir.' }),
      R('guided_conversation', 'At a (fictional) residents\' meeting, you argue for a car-free Sunday in your street. A neighbour objects. Answer with emphasis but stay respectful. // Argumentiere mit Nachdruck, aber respektvoll. // Argumentiraj s naglaskom, ali s poštovanjem.', [
        ['Komşu', 'Pazar günü arabasız sokak mı? Bu tamamen gereksiz bir fikir bence.', 'A car-free street on Sunday? I think that\'s a completely unnecessary idea. // Völlig unnötig. // Ulica bez automobila u nedjelju? Mislim da je to potpuno nepotrebna ideja.'],
        ['Sen', '…', true],
        ['Komşu', 'Ama ya acil bir durumda ne olacak?', 'But what if there\'s an emergency? // Und im Notfall? // A šta ako bude hitan slučaj?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: emphatic expressions, cleft-like focus, focus particles, intonation, persuasive emphasis. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Bu değişimi başlatacak olan, başkaları değil, bizzat bizleriz.', 'The ones who will start this change are not others, but we ourselves. // Nicht andere, sondern wir selbst. // Oni koji će pokrenuti ovu promjenu nisu drugi, nego lično mi.', 'bizzat'),
    ],
    x: [
      Z('multiple_blanks', 'Bu kararı ver___ benim. · Sonuçları ___ yarın öğrenebiliriz. · Toplantıya müdür ___ katıldı (formal "even").', ['en :: en,di,miş', 'ancak :: ancak,bile,hele', 'dahi :: dahi,ancak,sırf']),
      M('word_matching', [['üstüne üstlük', 'on top of it all // obendrein // povrh svega'], ['tamı tamına', 'exactly // ganz genau // tačno'], ['asla ve asla', 'never ever // niemals // nikad i nikako'], ['ödünsüz', 'uncompromising // kompromisslos // beskompromisan'], ['kastetmek', 'to mean // meinen // misliti']]),
      C('reverse_translation', 'What surprised me most was his calmness. // Am meisten überraschte mich seine Ruhe. // Najviše me iznenadila njegova smirenost.', ['Beni en çok şaşırtan, onun sakinliğiydi.', 'Ben en çok şaşırdım, o sakindi.', 'Onun sakinliği beni şaşırtan.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Bu değişimi başlatacak olan, başkaları değil, bizzat bizleriz.|Bu değişimi başlatacak olan başkaları değil, bizzat bizleriz.', { a: 'Bu değişimi başlatacak olan, başkaları değil, bizzat bizleriz.' }),
      C('listen_select', 'Which word is in focus? // Welches Wort ist im Fokus? // Koja riječ je u fokusu?', ['yesterday (dün) // gestern // jučer', 'Ali // Ali // Ali', 'the book // das Buch // knjiga'], 0, { a: 'Ali kitabı DÜN aldı, bugün değil.' }),
      W('argument', 'Write a persuasive text (160–190 words) for your (fictional) university newspaper: "Kampüste tek kullanımlık plastiğe son!" Use emphasis deliberately: at least two cleft structures, one contrast (X değil, Y), two focus particles and one intensifier – but avoid overdoing it. // Überzeugender Text mit gezielter Betonung. // Uvjerljiv tekst s promišljenim naglaskom.', 160, 190, 'Her gün kampüste yüzlerce plastik bardak, çatal ve poşet çöpe gidiyor. Üstelik bunların çoğu yalnızca birkaç dakika kullanılıyor. Bu yazıyla size basit ama kararlı bir çağrı yapmak istiyorum: Kampüste tek kullanımlık plastiğe son verelim.\n\nSorun plastiğin kendisi değil, onu bir kez kullanıp atma alışkanlığımızdır. Kantinde çayımızı kendi bardağımızla içmek, öğle yemeğinde metal çatal kullanmak hiç de zor değil. Hatta bazı fakülteler bunu zaten başardı.\n\nBazıları, "Benim tek bardağım neyi değiştirir?" diye soruyor. Asıl değişimi yaratacak olan, tek tek atılan bu küçük adımlardır. Bir kişi bile fark yaratabilir; bin kişi ise apaçık bir dönüşüm başlatır.\n\nÖnerim somut: Gelecek dönemden itibaren kantinlerde kendi bardağını getirene indirim yapılsın, tek kullanımlık ürünler ise ancak talep edildiğinde verilsin.\n\nBu kampüsü daha temiz ve daha yaşanabilir kılacak olan, yönetmelikler değil, bizzat bizim alışkanlıklarımızdır. Hadi, bu dönem başlayalım!', ['two clefts // zwei Spaltsätze // dvije rascijepljene rečenice', 'contrast // Kontrast // kontrast', 'two particles // zwei Partikeln // dvije partikule', 'controlled tone // kontrollierter Ton // kontrolisan ton'], { rubric: ['task', 'structure', 'grammar', 'vocabulary'] }),
    ],
  },
};
module.exports = fin(ch);
