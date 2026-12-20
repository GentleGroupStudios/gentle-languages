// B2 c03 Obrazovanje u fokusu – Education debates
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Education policy: reform, curriculum, assessment, workload. // Bildungspolitik: Reform, Lehrplan, Bewertung, Belastung. // Eğitim politikası: reform, müfredat, değerlendirme, yük.',
    v: [
      n('reforma', 'f', 'reforme', 'reform // die Reform // reform'),
      n('kurikulum', 'm', 'kurikulumi', 'curriculum // das Curriculum|der Lehrplan // müfredat'),
      n('ocjenjivanje', 'n', null, 'grading|assessment // die Benotung|die Bewertung // not verme|değerlendirme'),
      n('opterećenje', 'n', 'opterećenja', 'workload|burden // die Belastung // yük|yüklenme'),
      n('ishod učenja', 'm', 'ishodi učenja', 'learning outcome // das Lernergebnis // öğrenme çıktısı'),
      v('jednake šanse', 'phrase', 'equal opportunities // Chancengleichheit // fırsat eşitliği'),
      n('obrazovna politika', 'f', null, 'education policy // die Bildungspolitik // eğitim politikası'),
      vb('zaostajati', 'zaostajem,zaostaju,zaostajao', 'to lag behind|to fall behind // zurückbleiben|hinterherhinken // geride kalmak'),
      n('nastavnik', 'm', 'nastavnici', 'teacher (subject teacher) // die Lehrkraft|der Lehrer // öğretmen', { id: 'nastavnik-b2', n: 'Feminine: nastavnica. // Weiblich: nastavnica. // Dişil: nastavnica.' }),
    ],
    s: [
      s('Nova reforma uvodi kurikulum zasnovan na ishodima učenja.', 'The new reform introduces a curriculum based on learning outcomes. // Die neue Reform führt einen Lehrplan ein, der auf Lernergebnissen beruht. // Yeni reform öğrenme çıktılarına dayalı bir müfredat getiriyor.', 'kurikulum'),
      s('Djeca sa sela često zaostaju jer nemaju iste šanse kao djeca u gradu.', 'Children from villages often fall behind because they don’t have the same chances as children in town. // Kinder vom Land bleiben oft zurück, weil sie nicht dieselben Chancen haben wie Stadtkinder. // Köydeki çocuklar şehirdeki çocuklarla aynı şanslara sahip olmadıkları için sık sık geride kalıyor.', 'zaostaju'),
      s('Roditelji se žale na preveliko opterećenje učenika.', 'Parents complain about pupils’ excessive workload. // Eltern beklagen sich über die zu hohe Belastung der Schüler. // Veliler öğrencilerin aşırı yükünden şikâyet ediyor.', 'opterećenje'),
    ],
    xa: 'o2 t0',
    x: [
      M('word_matching', [['ocjenjivanje', 'grading // Benotung // not verme'], ['opterećenje', 'workload // Belastung // yük'], ['zaostajati', 'to fall behind // zurückbleiben // geride kalmak'], ['jednake šanse', 'equal opportunities // Chancengleichheit // fırsat eşitliği']]),
      C('vocabulary_in_context', 'Ministarstvo je najavilo ___ srednjih škola od sljedeće godine.', ['reformu', 'opterećenje', 'ishod'], 0),
      C('reverse_translation', 'learning outcome // Lernergebnis // öğrenme çıktısı', ['ishod učenja', 'plan učenja', 'opterećenje učenja'], 0),
    ],
  },
  2: {
    i: 'Read an opinion piece: should homework be abolished? The author is invented. // Lies einen Meinungsbeitrag: Sollte man Hausaufgaben abschaffen? Der Autor ist erfunden. // Bir görüş yazısı okuyun: ev ödevi kaldırılmalı mı? Yazar uydurmadır.',
    r: 'argument',
    v: [
      n('domaća zadaća', 'f', 'domaće zadaće', 'homework // die Hausaufgabe // ev ödevi'),
      vb('ukinuti', 'ukinem,ukinu,ukinuo', 'to abolish // abschaffen // kaldırmak'),
      v('dosljedan', 'adjective', 'consistent // konsequent // tutarlı', { f: { f: 'dosljedna', n: 'dosljedno' } }),
      n('samostalnost', 'f', null, 'independence|self-reliance // die Selbstständigkeit // bağımsızlık|kendi başına yapabilme'),
    ],
    rd: rd2('Ukinuti zadaću? Ne baš.', 'essay',
      `${FIC} Autor je izmišljeni nastavnik matematike iz Zenice.\n\nSvake jeseni ponovo se otvara ista rasprava: treba li ukinuti domaću zadaću? Zagovornici ukidanja tvrde da djeca poslije šest-sedam sati u školi trebaju odmor, igru i vrijeme s porodicom. Osim toga, ističu da zadaća povećava razlike među učenicima: dijete čiji roditelji mogu pomoći ili platiti instrukcije ima prednost pred djetetom koje je samo.\n\nIako se s mnogim od tih argumenata slažem, mislim da potpuno ukidanje nije rješenje. Kao nastavnik matematike svakodnevno vidim da se gradivo zaista nauči tek kad ga učenik sam primijeni. Zadaća razvija samostalnost i navike koje će trebati i na fakultetu i na poslu.\n\nProblem, dakle, nije u zadaći kao takvoj, nego u tome kakva je i koliko je ima. Pola sata smislenih zadataka korisnije je od tri sata prepisivanja. Škole bi trebale biti dosljedne: nastavnici bi se trebali dogovoriti koliko ukupno zadaće učenik dobija u jednom danu, a u školi bi trebalo osigurati vrijeme i prostor za one koji kod kuće nemaju mira ni pomoći.\n\nUkratko: ne ukidati, nego popraviti.`,
      [['zagovornik', 'advocate|supporter // der Befürworter // savunucu'], ['instrukcije', 'private tutoring // die Nachhilfe // özel ders'], ['gradivo', 'subject matter|material to learn // der Lernstoff // ders konusu'], ['smislen', 'meaningful // sinnvoll // anlamlı'], ['prepisivanje', 'copying // das Abschreiben // kopya etme|yazıp çoğaltma']],
      [
        qi('Koji je stav autora?', ['Zadaću ne treba ukinuti, nego je treba poboljšati.', 'Zadaću treba odmah ukinuti.', 'Zadaće treba biti više.'], 0),
        qs('Koji argument zagovornika ukidanja autor navodi?', ['Zadaća povećava razlike među učenicima.', 'Zadaća je preskupa za škole.', 'Nastavnici ne žele ispravljati zadaće.'], 0),
        qm('Zašto je, prema autoru, zadaća korisna?', ['Učenik gradivo zaista nauči tek kad ga sam primijeni.', 'Roditelji tako više vremena provode s djecom.', 'Djeca tako manje gledaju televiziju.'], 0),
        qt('Autor predlaže da se nastavnici dogovore o ukupnoj količini zadaće.', 0),
        qv('„Ne ukidati, nego popraviti“ – riječ „popraviti“ ovdje znači …', ['poboljšati', 'ispraviti ocjenu', 'ponoviti razred'], 0),
      ]),
    x: [
      K('word_categorization', [['for abolishing // für die Abschaffung // kaldırılmasından yana', ['djeca trebaju odmor', 'zadaća povećava razlike', 'vrijeme s porodicom']], ['against abolishing // gegen die Abschaffung // kaldırılmasına karşı', ['razvija samostalnost', 'gradivo se nauči primjenom', 'navike za fakultet i posao']]]),
      C('missing_paragraph', I2.miss, ['Iako se s mnogim od tih argumenata slažem, mislim da potpuno ukidanje nije rješenje.', 'Zato sam odlučio da napustim školu.', 'Matematika je najteži predmet.'], 0, { p: 'Zagovornici ukidanja tvrde da djeca trebaju odmor. […] Kao nastavnik matematike svakodnevno vidim da se gradivo zaista nauči tek kad ga učenik sam primijeni.' }),
    ],
  },
  3: {
    i: 'Concessive clauses: iako, mada, premda, makar, i pored toga što. // Konzessivsätze: iako, mada, premda, makar. // Karşıtlık cümleleri: iako, mada, premda, makar.',
    r: 'iako mada makar svejedno',
    v: [
      v('premda', 'conjunction', 'although (more formal) // obgleich|obwohl (gehoben) // her ne kadar|-diği hâlde (resmî)'),
      v('i pored toga što', 'phrase', 'despite the fact that // obwohl|trotz der Tatsache, dass // -mesine rağmen'),
    ],
    s: [
      s('Premda je teško, mnogi studenti rade i studiraju u isto vrijeme.', 'Although it’s hard, many students work and study at the same time. // Obwohl es schwer ist, arbeiten und studieren viele Studierende gleichzeitig. // Zor olsa da birçok öğrenci aynı anda çalışıp okuyor.', 'Premda'),
      s('I pored toga što je imala visoku temperaturu, izašla je na ispit.', 'Despite having a high temperature, she sat the exam. // Obwohl sie hohes Fieber hatte, trat sie zur Prüfung an. // Yüksek ateşi olmasına rağmen sınava girdi.', 'I pored toga što'),
      s('Znam da je kasno, ali svejedno ću pokušati upisati se.', 'I know it’s late, but I’ll try to enrol all the same. // Ich weiß, dass es spät ist, aber ich versuche trotzdem, mich einzuschreiben. // Geç olduğunu biliyorum ama yine de kaydolmayı deneyeceğim.', 'svejedno'),
    ],
    g: gn('bs-g-concessive-clauses', 'Concessive clauses state a fact that does not prevent the main action: iako (neutral), mada (neutral, a bit more literary), premda (formal), i pored toga što / uprkos tome što (despite the fact that), makar (even if, at least – often with a hypothetical meaning: makar i kasno). The main clause can be reinforced with ipak or svejedno: Iako je pao snijeg, ipak smo krenuli. Do not combine iako with ali in the same sentence in formal style. // Konzessivsätze: iako (neutral), mada, premda (formell), i pored toga što / uprkos tome što (trotz der Tatsache, dass), makar (selbst wenn). Hauptsatz oft mit ipak/svejedno. Nicht iako + ali im formellen Stil. // Karşıtlık cümleleri: iako (nötr), mada, premda (resmî), i pored toga što / uprkos tome što (-mesine rağmen), makar (-se bile). Ana cümlede sık sık ipak/svejedno. Resmî üslupta iako ile ali birlikte kullanılmaz.',
      [['Mada nije imao iskustva, dobio je posao.', 'Although he had no experience, he got the job. // Obwohl er keine Erfahrung hatte, bekam er die Stelle. // Deneyimi olmamasına rağmen işi aldı.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Join with premda: “Učio je cijelu noć. Pao je na ispitu.” → // Verbinde mit premda: // premda ile birleştirin:', 'Premda je učio cijelu noć, pao je na ispitu.|Pao je na ispitu premda je učio cijelu noć.|Premda je učio cijelu noć, ipak je pao na ispitu.'),
      C('correct_sentence_selection', 'Which sentence is correct in formal style? // Welcher Satz ist im formellen Stil korrekt? // Resmî üslupta hangi cümle doğru?', ['Iako je kurikulum nov, nastavnici ga dobro poznaju.', 'Iako je kurikulum nov, ali nastavnici ga dobro poznaju.', 'Iako kurikulum nov, nastavnici ga poznaju dobro ali.'], 0),
      Z('multiple_blanks', '___ je škola daleko, djeca svaki dan pješače. Teško im je, ali ___ ne odustaju.', ['Iako|Premda|Mada :: Iako,Jer,Kad', 'ipak|svejedno :: ipak,zato,dakle'], 'Although the school is far away, the children walk every day. It is hard for them, but they still don’t give up. // Obwohl die Schule weit weg ist, gehen die Kinder jeden Tag zu Fuß. Es ist schwer, aber sie geben trotzdem nicht auf. // Okul uzak olsa da çocuklar her gün yürüyor. Onlar için zor ama yine de pes etmiyorlar.'),
      C('synonym_selection', 'premda', ['iako', 'jer', 'čim'], 0, { i: I2.syn }),
    ],
  },
  4: {
    i: 'Listen to a panel discussion on digital learning. The participants are invented. // Hör eine Podiumsdiskussion über digitales Lernen. Die Teilnehmer sind erfunden. // Dijital öğrenme üzerine bir panel tartışması dinleyin. Katılımcılar uydurmadır.',
    v: [
      n('okrugli sto', 'm', 'okrugli stolovi', 'round table|panel discussion // der runde Tisch|die Podiumsdiskussion // yuvarlak masa|panel'),
      n('učesnik', 'm', 'učesnici', 'participant // der Teilnehmer // katılımcı', { n: 'Feminine: učesnica. // Weiblich: učesnica. // Dişil: učesnica.' }),
      n('digitalno učenje', 'n', null, 'digital learning // das digitale Lernen // dijital öğrenme'),
    ],
    s: [
      s('Učesnici okruglog stola nisu se složili oko upotrebe mobitela u školi.', 'The panel participants did not agree on the use of mobile phones in school. // Die Teilnehmer der Podiumsdiskussion waren sich über Handys in der Schule nicht einig. // Panel katılımcıları okulda cep telefonu kullanımı konusunda anlaşamadı.', 'Učesnici'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the main point of disagreement? // Worüber ist man sich vor allem uneinig? // Temel anlaşmazlık noktası nedir?', ['whether tablets should replace textbooks // ob Tablets Schulbücher ersetzen sollen // tabletlerin ders kitaplarının yerini alıp almaması', 'how long the school day should be // wie lang der Schultag sein soll // okul gününün uzunluğu', 'teachers’ salaries // Lehrergehälter // öğretmen maaşları'], 0, { i: LISTEN, a: 'Moderatorica: Dobro veče, dobro došli na naš okrugli sto o digitalnom učenju. Svi učesnici su izmišljeni. Gospodine Mehmedoviću, Vi ste direktor osnovne škole. Treba li tablet zamijeniti udžbenik? – Direktor: Rekao bih da ne. Tablet je dobar alat, ali djeca od osam godina trebaju i knjigu, olovku i papir. – Moderatorica: Gospođo Kurtović, Vi ste roditeljica i programerka. – Roditeljica: Ja mislim suprotno. Iako razumijem brigu, naša djeca će raditi u digitalnom svijetu. Štaviše, digitalni udžbenik je jeftiniji i lakši za torbu. – Direktor: Jeftiniji jeste, ali samo ako svako dijete ima uređaj. A to, nažalost, nije slučaj.' }),
      C('speaker_intention', 'Why does the headmaster mention that not every child has a device? // Warum erwähnt der Direktor, dass nicht jedes Kind ein Gerät hat? // Müdür neden her çocuğun cihazı olmadığını söylüyor?', ['to raise the question of equal chances // um die Chancengleichheit anzusprechen // fırsat eşitliği sorununu gündeme getirmek için', 'to sell tablets // um Tablets zu verkaufen // tablet satmak için', 'to end the discussion // um die Diskussion zu beenden // tartışmayı bitirmek için'], 0, { a: 'Jeftiniji jeste, ali samo ako svako dijete ima uređaj. A to, nažalost, nije slučaj.' }),
      M('listen_match', [['direktor', 'tablet je alat, ali djeca trebaju i knjigu'], ['roditeljica', 'djeca će raditi u digitalnom svijetu']], { i: 'Who says what? // Wer sagt was? // Kim ne diyor?', a: 'Direktor: Tablet je dobar alat, ali djeca trebaju i knjigu. Roditeljica: Naša djeca će raditi u digitalnom svijetu.' }),
    ],
  },
  5: {
    i: 'Structuring an argument: prvo, osim toga, s druge strane, na kraju, dakle. // Argumente strukturieren: prvo, osim toga, s druge strane, na kraju. // Argüman yapılandırma: prvo, osim toga, s druge strane, na kraju.',
    r: 'prvo osim-toga na-kraju s-jedne-strane',
    v: [
      v('kao prvo', 'phrase', 'first of all|firstly // erstens|zunächst einmal // ilk olarak|bir kere'),
      v('nadalje', 'adverb', 'furthermore // ferner|des Weiteren // ayrıca|bundan başka'),
      v('kao zaključak', 'phrase', 'in conclusion // abschließend|zusammenfassend // sonuç olarak'),
      n('protuargument', 'm', 'protuargumenti', 'counter-argument // das Gegenargument // karşı argüman'),
    ],
    s: [
      s('Kao prvo, uniforme smanjuju pritisak na roditelje da kupuju skupu odjeću.', 'Firstly, uniforms reduce the pressure on parents to buy expensive clothes. // Erstens verringern Uniformen den Druck auf Eltern, teure Kleidung zu kaufen. // İlk olarak, üniformalar velilerin pahalı kıyafet alma baskısını azaltır.', 'Kao prvo'),
      s('Nadalje, treba uzeti u obzir i mišljenje samih učenika.', 'Furthermore, the opinion of the pupils themselves should be taken into account. // Ferner sollte auch die Meinung der Schüler selbst berücksichtigt werden. // Ayrıca öğrencilerin kendi görüşleri de dikkate alınmalıdır.', 'Nadalje'),
      s('Glavni protuargument je da uniforme ograničavaju individualnost.', 'The main counter-argument is that uniforms limit individuality. // Das Hauptgegenargument ist, dass Uniformen die Individualität einschränken. // Ana karşı argüman, üniformaların bireyselliği kısıtlamasıdır.', 'protuargument'),
    ],
    g: gn('bs-g-argument-structure', 'A B2 argument has a clear structure. Introduce: Kao prvo / Prije svega. Add: Osim toga, Nadalje, Štaviše. Contrast: S jedne strane … s druge strane; Međutim; S druge strane. Concede: Istina je da …, ali …; Iako … Give examples: Na primjer, Recimo. Conclude: Dakle, Kao zaključak, Na kraju, Sve u svemu. A good paragraph = claim + reason + example. // Struktur: Einleitung (Kao prvo, Prije svega), Ergänzung (Osim toga, Nadalje, Štaviše), Gegensatz (S jedne strane … s druge strane; Međutim), Einräumung (Istina je da …, ali …), Beispiel (Na primjer), Schluss (Dakle, Kao zaključak, Sve u svemu). Absatz = Behauptung + Grund + Beispiel. // Yapı: giriş (Kao prvo, Prije svega), ekleme (Osim toga, Nadalje, Štaviše), karşıtlık (S jedne strane … s druge strane; Međutim), kabul (Istina je da …, ali …), örnek (Na primjer), sonuç (Dakle, Kao zaključak, Sve u svemu). Paragraf = iddia + gerekçe + örnek.',
      [['Istina je da su uniforme praktične, ali mnogi učenici ih ne vole.', 'It is true that uniforms are practical, but many pupils don’t like them. // Es stimmt, dass Uniformen praktisch sind, aber viele Schüler mögen sie nicht. // Üniformaların pratik olduğu doğru ama birçok öğrenci onları sevmiyor.']]),
    xa: 'o1 t0',
    x: [
      O('sentence_ordering', 'Put the argument in a logical order. // Bring die Argumentation in eine logische Reihenfolge. // Argümanı mantıklı bir sıraya koyun.', 'Kao prvo, kraća nastava ostavlja više vremena za sport. || Nadalje, odmorna djeca bolje uče. || S druge strane, neki roditelji rade do kasno i nemaju gdje ostaviti djecu. || Kao zaključak, kraća nastava ima smisla samo uz produženi boravak.'),
      K('word_categorization', [['adding // ergänzen // ekleme', ['osim toga', 'nadalje', 'štaviše']], ['contrasting // entgegensetzen // karşıtlık', ['međutim', 's druge strane', 'ipak']], ['concluding // abschließen // sonuç', ['dakle', 'kao zaključak', 'sve u svemu']]]),
      I('complete_sentence', 'Complete with a counter-argument: “Istina je da su digitalni udžbenici jeftiniji, ali …” // Ergänze mit einem Gegenargument: // Bir karşı argümanla tamamlayın:', 'ali nemaju sva djeca uređaje.|ali nemaju sva djeca tablet.|ali djeca previše vremena provode pred ekranom.', { x: 'Many answers possible. // Viele Antworten möglich. // Birçok cevap mümkün.' }),
    ],
  },
  6: {
    i: 'A parents’ meeting: the class teacher proposes a project week. // Elternabend: Die Klassenlehrerin schlägt eine Projektwoche vor. // Veli toplantısı: sınıf öğretmeni bir proje haftası öneriyor.',
    v: [
      n('roditeljski sastanak', 'm', 'roditeljski sastanci', 'parents’ meeting // der Elternabend // veli toplantısı'),
      n('razrednica', 'f', 'razrednice', 'class teacher (female) // die Klassenlehrerin // sınıf öğretmeni (kadın)'),
      vb('usuditi se', 'usudim se,usude se,usudio se', 'to dare // sich trauen|wagen // cesaret etmek'),
    ],
    d: dl('Projektna sedmica // Die Projektwoche // Proje haftası', 'A parents’ meeting in a primary school in Sarajevo, 7th grade. // Elternabend in einer Grundschule in Sarajevo, 7. Klasse. // Saraybosna’da bir ilkokulda 7. sınıf veli toplantısı.', [
      ['Razrednica', 'Poštovani roditelji, hvala što ste došli. Predlažem da u maju organizujemo projektnu sedmicu: umjesto redovne nastave, djeca bi u grupama istraživala historiju svog naselja.', 'Dear parents, thank you for coming. I propose that we organise a project week in May: instead of regular lessons, the children would research the history of their neighbourhood in groups. // Liebe Eltern, danke, dass Sie gekommen sind. Ich schlage vor, im Mai eine Projektwoche zu organisieren: Statt des normalen Unterrichts würden die Kinder in Gruppen die Geschichte ihres Viertels erforschen. // Sayın veliler, geldiğiniz için teşekkürler. Mayısta bir proje haftası düzenlemeyi öneriyorum: normal ders yerine çocuklar gruplar hâlinde mahallelerinin tarihini araştıracak.'],
      ['Gospodin Kovačević', 'Ideja je lijepa, ali bojim se da će izgubiti sedmicu gradiva. Kraj godine je, a čekaju ih testovi.', 'The idea is nice, but I’m afraid they’ll lose a week of material. It’s the end of the year and tests are coming up. // Die Idee ist schön, aber ich fürchte, sie verlieren eine Woche Stoff. Es ist Jahresende, und Tests stehen an. // Fikir güzel ama korkarım bir haftalık ders kaybedecekler. Yıl sonu ve önlerinde sınavlar var.'],
      ['Razrednica', 'Razumijem Vašu brigu. Međutim, projekat obuhvata historiju, bosanski jezik i informatiku – dakle, gradivo se ne gubi, nego se uči na drugi način.', 'I understand your concern. However, the project covers history, Bosnian and IT – so the material isn’t lost, it’s just learned in a different way. // Ich verstehe Ihre Sorge. Das Projekt umfasst aber Geschichte, Bosnisch und Informatik – der Stoff geht also nicht verloren, er wird nur anders gelernt. // Endişenizi anlıyorum. Ancak proje tarih, Boşnakça ve bilişimi kapsıyor – yani konu kaybolmuyor, sadece başka bir yolla öğreniliyor.'],
      ['Gospođa Hodžić', 'Ja sam za. Moja kćerka se na času rijetko usudi nešto reći, a u maloj grupi je sasvim drugo dijete.', 'I’m in favour. My daughter rarely dares to say anything in class, but in a small group she’s a completely different child. // Ich bin dafür. Meine Tochter traut sich im Unterricht selten, etwas zu sagen, aber in einer kleinen Gruppe ist sie ein ganz anderes Kind. // Ben taraftarım. Kızım derste nadiren bir şey söylemeye cesaret ediyor ama küçük bir grupta bambaşka bir çocuk oluyor.'],
      ['Gospodin Kovačević', 'Dobro, ako se testovi ne pomjeraju na isti period, nemam ništa protiv.', 'All right, if the tests aren’t moved into the same period, I have nothing against it. // Gut, wenn die Tests nicht in denselben Zeitraum gelegt werden, habe ich nichts dagegen. // Peki, sınavlar aynı döneme kaydırılmazsa itirazım yok.'],
      ['Razrednica', 'Obećavam da neće. Dakle, ako se svi slažete, poslat ću prijedlog direktoru do petka.', 'I promise they won’t. So if you all agree, I’ll send the proposal to the headmaster by Friday. // Ich verspreche es. Wenn also alle einverstanden sind, schicke ich den Vorschlag bis Freitag an den Direktor. // Söz veriyorum. Yani hepiniz kabul ediyorsanız öneriyi cumaya kadar müdüre göndereceğim.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Mr Kovačević worried about at first? // Worüber sorgt sich Herr Kovačević zuerst? // Bay Kovačević başta neden endişeleniyor?', ['losing a week of material before tests // eine Woche Stoff vor den Tests zu verlieren // sınavlardan önce bir haftalık ders kaybı', 'the cost of the project // die Kosten des Projekts // projenin maliyeti', 'the children’s safety // die Sicherheit der Kinder // çocukların güvenliği'], 0),
      C('dialogue_comprehension', 'Why does Mrs Hodžić support the idea? // Warum unterstützt Frau Hodžić die Idee? // Bayan Hodžić fikri neden destekliyor?', ['Her daughter speaks up more in small groups. // Ihre Tochter redet in kleinen Gruppen mehr. // Kızı küçük gruplarda daha çok konuşuyor.', 'She is a history teacher. // Sie ist Geschichtslehrerin. // Tarih öğretmeni.', 'She wants fewer tests. // Sie will weniger Tests. // Daha az sınav istiyor.'], 0),
      C('appropriate_response', RESP('Bojim se da je projekat gubljenje vremena.'), ['Razumijem Vašu brigu, ali dozvolite da objasnim šta djeca time dobijaju.', 'Niste u pravu.', 'To nije moj problem.'], 0),
    ],
  },
  7: {
    i: '“Two schools under one roof”: a controversial school model in parts of BiH. // „Zwei Schulen unter einem Dach“: ein umstrittenes Schulmodell in Teilen von BiH. // “Bir çatı altında iki okul”: BiH’nin bazı bölgelerinde tartışmalı bir okul modeli.',
    v: [
      n('smjena', 'f', 'smjene', 'shift (school, work) // die Schicht // vardiya', { id: 'smjena-b2' }),
      v('odvojen', 'adjective', 'separate|separated // getrennt // ayrı|ayrılmış', { f: { f: 'odvojena', n: 'odvojeno' } }),
      n('nastavni plan i program', 'm', null, 'curriculum (official term) // der Lehrplan (amtlich) // öğretim programı'),
    ],
    c: 'After the war of the 1990s, a model called “two schools under one roof” (dvije škole pod jednim krovom) was introduced in some places in the Federation of BiH, mainly in parts of central Bosnia and Herzegovina. Pupils of different ethnic groups attend the same building, but in separate shifts or wings, with different curricula and sometimes different entrances. The model is criticised by many domestic and international organisations, students and parents as a form of segregation; in some towns pupils themselves have protested against new divided schools. Others defend it as a way of ensuring teaching in their own language variant and according to their own curriculum. The topic is politically sensitive, and approaches differ from place to place. (To be checked by a reviewer.) // Nach dem Krieg der 1990er wurde an einigen Orten der Föderation BiH, v. a. in Teilen Zentralbosniens und der Herzegowina, das Modell „zwei Schulen unter einem Dach“ eingeführt: Schüler verschiedener Volksgruppen besuchen dasselbe Gebäude, aber in getrennten Schichten oder Flügeln, mit unterschiedlichen Lehrplänen. Viele einheimische und internationale Organisationen, Schüler und Eltern kritisieren es als Segregation; in manchen Orten protestierten Schüler gegen neue geteilte Schulen. Andere verteidigen es als Garantie für Unterricht in der eigenen Sprachvariante und nach eigenem Lehrplan. Das Thema ist politisch sensibel. (Noch zu prüfen.) // 1990’lardaki savaştan sonra BiH Federasyonu’nun bazı yerlerinde, özellikle Orta Bosna ve Hersek’in bazı kesimlerinde “bir çatı altında iki okul” modeli uygulanmaya başlandı: farklı etnik gruplardan öğrenciler aynı binaya ama ayrı vardiyalarda ya da kanatlarda, farklı müfredatlarla gidiyor. Birçok yerli ve uluslararası kuruluş, öğrenci ve veli bunu bir ayrımcılık biçimi olarak eleştiriyor; bazı kasabalarda öğrenciler yeni bölünmüş okullara karşı protesto yaptı. Diğerleri ise modeli kendi dil varyantlarında ve kendi programlarına göre eğitim almanın güvencesi olarak savunuyor. Konu siyasi açıdan hassastır. (Gözden geçirilmelidir.)',
    s: [
      s('U nekim školama učenici dolaze u odvojenim smjenama i po različitim programima.', 'In some schools pupils come in separate shifts and follow different curricula. // In manchen Schulen kommen die Schüler in getrennten Schichten und nach verschiedenen Lehrplänen. // Bazı okullarda öğrenciler ayrı vardiyalarda ve farklı programlara göre geliyor.', 'odvojenim'),
      s('O ovom modelu postoje vrlo različita mišljenja.', 'There are very different opinions about this model. // Über dieses Modell gibt es sehr unterschiedliche Meinungen. // Bu model hakkında çok farklı görüşler var.', 'različita mišljenja'),
    ],
    xa: 'r1 t0',
    x: [
      C('scenario_decision', 'A Bosnian acquaintance mentions this school model. How do you respond respectfully? // Ein bosnischer Bekannter erwähnt dieses Schulmodell. Wie reagierst du respektvoll? // Boşnak bir tanıdığınız bu okul modelinden söz ediyor. Saygılı bir şekilde nasıl cevap verirsiniz?', ['„Čitao sam o tome. Kako to ljudi kod vas doživljavaju?“', '„To je potpuno glupo, vi ste krivi.“', '„Mene to ne zanima.“'], 0),
      K('word_categorization', [['arguments of critics // Argumente der Kritiker // eleştirenlerin argümanları', ['djeca se ne upoznaju', 'segregacija', 'skupo održavanje dvije administracije']], ['arguments of defenders // Argumente der Befürworter // savunanların argümanları', ['nastava na vlastitom jeziku', 'vlastiti nastavni plan', 'tradicija i identitet']]]),
    ],
  },
  8: {
    i: 'Write an argumentative essay on an education question. // Schreib eine Erörterung zu einer Bildungsfrage. // Bir eğitim sorusu üzerine tartışmacı bir kompozisyon yazın.',
    v: [
      n('teza', 'f', 'teze', 'thesis|claim // die These // tez'),
      n('uvod', 'm', 'uvodi', 'introduction // die Einleitung // giriş', { id: 'uvod-b2' }),
    ],
    s: [
      s('U uvodu treba jasno postaviti tezu.', 'In the introduction you should state the thesis clearly. // In der Einleitung sollte man die These klar formulieren. // Girişte tez açıkça ortaya konmalıdır.', 'tezu'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an argumentative essay (180–230 words): “Should mobile phones be banned in schools?” Introduction with thesis, two arguments for, one counter-argument, conclusion. Use concessive clauses and structuring connectors. // Schreib eine Erörterung (180–230 Wörter): „Sollten Handys in Schulen verboten werden?“ Einleitung mit These, zwei Pro-Argumente, ein Gegenargument, Schluss. // Tartışmacı bir kompozisyon yazın (180–230 kelime): “Okullarda cep telefonu yasaklanmalı mı?” Tezli giriş, iki destekleyici argüman, bir karşı argüman, sonuç.', 180, 230,
        'Mobiteli u školi: zabrana ili pravila?\n\nMobitel je danas dio svakodnevnice, pa i školske. Ipak, smatram da bi njegova upotreba tokom nastave trebala biti zabranjena, a za vrijeme odmora ograničena.\n\nKao prvo, mobitel odvlači pažnju. Učenik koji svakih nekoliko minuta provjeri poruke teško prati objašnjenje, a još teže rješava zadatak koji traži koncentraciju. Osim toga, zabrana bi djeci vratila odmore: umjesto da gledaju u ekran, razgovarala bi, igrala se i družila, što je za razvoj jednako važno kao i nastava.\n\nS druge strane, istina je da mobitel može biti koristan alat – za brzu pretragu, rječnik ili kalkulator. Premda je to tačno, škola za to može koristiti računare u učionici, pod nadzorom nastavnika. Neki roditelji se, nadalje, boje da neće moći dobiti dijete u hitnom slučaju, ali taj problem se lako rješava preko sekretarijata.\n\nKao zaključak, mislim da potpuna sloboda nije dobra, ali ni stroga zabrana bez izuzetaka. Najbolje rješenje su jasna pravila: mobitel isključen u torbi tokom časa, a upotreba u nastavi samo kad to nastavnik traži.',
        ck2('struct', 'I used at least two concessive clauses (iako, premda, i pored toga što). // Mindestens zwei Konzessivsätze. // En az iki karşıtlık cümlesi kullandım.', 'conn2', 'both', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar', 'vocabulary'] }),
      O('sentence_ordering', 'Order the parts of an essay. // Ordne die Teile eines Essays. // Bir kompozisyonun bölümlerini sıralayın.', 'Uvod s tezom || Prvi argument s primjerom || Drugi argument || Protuargument i odgovor na njega || Zaključak'),
    ],
  },
  9: {
    i: 'Debate a school reform: shorter school days. // Eine Schulreform debattieren: kürzere Schultage. // Bir okul reformunu tartışın: daha kısa okul günleri.',
    r: 'osporiti',
    v: [
      n('debata', 'f', 'debate', 'debate // die Debatte // münazara|tartışma'),
    ],
    s: [
      s('Dozvolite da osporim tu tvrdnju jednim primjerom.', 'Allow me to challenge that claim with an example. // Erlauben Sie mir, diese Behauptung mit einem Beispiel anzufechten. // Bu iddiaya bir örnekle itiraz etmeme izin verin.', 'osporim'),
    ],
    xa: 'r0',
    x: [
      R('free_conversation', 'Debate: “Lessons should end at 13:00 for all primary schools.” You argue AGAINST. Respond to your opponent, concede one point and give a counter-argument. // Debatte: „Der Unterricht sollte in allen Grundschulen um 13 Uhr enden.“ Du bist DAGEGEN. // Münazara: “Tüm ilkokullarda dersler saat 13.00’te bitmeli.” Siz KARŞI taraftasınız.', [
        ['Protivnica', 'Djeca su preopterećena. Kraća nastava značila bi više vremena za sport i porodicu.', 'Children are overloaded. Shorter lessons would mean more time for sport and family. // Kinder sind überlastet. Kürzerer Unterricht hieße mehr Zeit für Sport und Familie. // Çocuklar aşırı yüklü. Daha kısa ders, spora ve aileye daha çok zaman demek.'],
        ['Ti', '…', true],
        ['Protivnica', 'Ali roditelji mogu organizovati čuvanje djece sami.', 'But parents can organise childcare themselves. // Aber Eltern können die Betreuung selbst organisieren. // Ama veliler çocuk bakımını kendileri ayarlayabilir.'],
        ['Ti', '…', true],
        ['Protivnica', 'Dakle, vi biste ostavili sve kako jeste?', 'So you would leave everything as it is? // Sie würden also alles so lassen, wie es ist? // Yani her şeyi olduğu gibi mi bırakırdınız?'],
        ['Ti', '…', true],
      ]),
      P('answer_spoken_question', { q: 'Koja bi bila Vaša prva reforma da ste ministar ili ministrica obrazovanja?', m: 'Kao prvo, smanjio bih broj predmeta u osnovnoj školi, jer su djeca preopterećena. Osim toga, uveo bih više praktične nastave. Istina je da bi to koštalo, ali dugoročno bi se isplatilo.' }),
    ],
  },
  10: {
    i: 'Review: education vocabulary, concessive clauses, structuring arguments. // Wiederholung: Bildungswortschatz, Konzessivsätze, Argumentationsstruktur. // Tekrar: eğitim kelimeleri, karşıtlık cümleleri, argüman yapısı.',
    r: '*', xm: 6,
    s: [
      s('Iako reforma ima dobre strane, nastavnici nisu dovoljno pripremljeni.', 'Although the reform has good sides, the teachers are not sufficiently prepared. // Obwohl die Reform gute Seiten hat, sind die Lehrkräfte nicht ausreichend vorbereitet. // Reformun iyi yanları olsa da öğretmenler yeterince hazırlıklı değil.', 'Iako'),
    ],
    xa: 'o0 d0',
    x: [
      Z('fill_blank', '___ je kasno, ipak ću završiti esej večeras.', ['Iako|Premda|Mada :: Iako,Jer,Dakle'], 'Although it’s late, I’ll still finish the essay tonight. // Obwohl es spät ist, schreibe ich den Essay heute Abend noch fertig. // Geç olsa da kompozisyonu bu akşam yine de bitireceğim.'),
      C('correct_sentence_selection', WHICH, ['Kao zaključak, reforma je potrebna, ali je treba bolje pripremiti.', 'Kao zaključak, na kraju, dakle, reforma potrebna.', 'Zaključak kao, reforma je potrebna.'], 0),
      C('vocabulary_in_context', 'Glavni ___ protiv uniformi je gubitak individualnosti.', ['protuargument', 'kurikulum', 'ishod'], 0),
      W('argument', 'Write one strong paragraph (80–100 words): “Should university be free for everyone?” Claim, reason, example, concession. // Schreib einen starken Absatz (80–100 Wörter): „Sollte das Studium für alle kostenlos sein?“ // Güçlü bir paragraf yazın (80–100 kelime): “Üniversite herkes için ücretsiz olmalı mı?”', 80, 100, 'Smatram da bi fakultet trebao biti besplatan za sve koji ispunjavaju uslove upisa. Naime, obrazovanje ne bi smjelo zavisiti od novca roditelja. Na primjer, darovit učenik iz siromašne porodice bez besplatnog studija često uopće ne krene na fakultet, a društvo time gubi stručnjaka. Istina je da besplatno obrazovanje košta državu, ali dugoročno se isplati, jer obrazovaniji građani više zarađuju i plaćaju više poreza. Dakle, besplatan studij nije trošak, nego ulaganje.', ck2('opin', 'ex', 'conn2', 'len'), { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
    ],
  },
};
