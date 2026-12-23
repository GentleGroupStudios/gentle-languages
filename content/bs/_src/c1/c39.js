// C1 c39 Završni projekat – Final project: structuring a long text, cohesion devices, peer review, resources for Bosnian studies. Model project and experts are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Project language: research question, abstract, bibliography, footnote, plagiarism, draft. // Projektsprache. // Proje dili.',
    r: 'hipoteza metodologija sazetak zakljucak poglavlje recenzija prilog rok-za-predaju apstrakt bibliografija fusnota plagijat povratna-informacija citirati',
    v: [
      n('istraživačko pitanje', 'n', 'istraživačka pitanja', 'research question // die Forschungsfrage // araştırma sorusu'),
      n('nacrt', 'm', 'nacrti', 'draft // der Entwurf // taslak'),
      n('kohezija', 'f', null, 'cohesion // die Kohäsion // bağdaşıklık'),
      n('koherentnost', 'f', null, 'coherence // die Kohärenz // tutarlılık'),
      n('projekat', 'm', 'projekti', 'project // das Projekt // proje', { id: 'projekat-c1', n: 'Also projekt. // Auch projekt. // projekt de denir.' }),
    ],
    s: [
      s('Dobro istraživačko pitanje je dovoljno usko da se na njega može odgovoriti.', 'A good research question is narrow enough to be answerable. // Eine gute Forschungsfrage ist eng genug … // İyi bir araştırma sorusu cevaplanabilecek kadar dar olmalıdır.', 'istraživačko pitanje'),
      s('Svaki tuđi navod treba citirati i navesti u bibliografiji, inače je riječ o plagijatu.', 'Every quotation from others must be cited and listed in the bibliography, otherwise it is plagiarism. // … sonst Plagiat. // Başkasına ait her alıntı kaynak gösterilmeli ve kaynakçada yer almalı, yoksa intihaldir.', 'plagijatu'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['apstrakt', 'kratak pregled cijelog rada na početku'], ['fusnota', 'napomena na dnu stranice'], ['plagijat', 'predstavljanje tuđeg rada kao vlastitog'], ['nacrt', 'prva, nedovršena verzija teksta']], { i: I3.def }),
      C('vocabulary_in_context', 'Mentorica mi je dala korisnu ___ na prvi nacrt.', ['povratnu informaciju', 'fusnotu', 'bibliografiju'], 0),
      K('word_categorization', [['parts of a project // Teile // bölümler', ['apstrakt', 'uvod', 'zaključak', 'bibliografija']], ['process // Prozess // süreç', ['nacrt', 'povratna informacija', 'citirati']]]),
      C('antonym_selection', 'koherentnost ↔ ?', ['nepovezanost', 'kohezija', 'apstrakt'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Structuring a long text: IMRaD and essay structures, signposting, paragraph architecture. // Lange Texte strukturieren. // Uzun metni yapılandırmak.',
    v: [
      v('u nastavku rada', 'phrase', 'in what follows (in the paper) // im Folgenden // çalışmanın devamında', { reg: 'formal' }),
      v('kao što je navedeno', 'phrase', 'as stated|as mentioned // wie erwähnt // belirtildiği gibi', { reg: 'formal' }),
    ],
    s: [
      s('U nastavku rada najprije ću opisati metodologiju, a zatim predstaviti rezultate.', 'In what follows I will first describe the methodology and then present the results. // Im Folgenden … // Çalışmanın devamında önce yöntemi anlatacak, sonra bulguları sunacağım.', 'U nastavku rada'),
    ],
    g: gn('bs-g-academic-style', 'A long academic text needs visible architecture. Common structures: IMRaD (uvod – metodologija – rezultati – diskusija) for empirical work; thesis – arguments – counter-arguments – conclusion for essays. Signposting: Cilj ovog rada je …; Rad je strukturisan na sljedeći način …; U nastavku rada …; Kao što je navedeno u drugom poglavlju …; Prelazimo na …; Na kraju … . Paragraphs: topic sentence → development (evidence, example) → link to next. The introduction states context, problem, research question and structure; the conclusion answers the question, notes limitations and suggests further research, without new evidence. // Langer Text: IMRaD oder These–Argumente–Gegenargumente–Schluss; Signalwörter (Cilj ovog rada je …, U nastavku rada …); Absatz: Kernsatz → Entwicklung → Überleitung; Einleitung und Schluss mit festen Funktionen. // Uzun metin: IMRaD ya da tez–argüman–karşı argüman–sonuç; yön gösterici ifadeler (Cilj ovog rada je …, U nastavku rada …); paragraf: konu cümlesi → gelişme → geçiş; giriş ve sonucun sabit işlevleri.',
      [['Rad je strukturisan na sljedeći način: nakon uvoda slijedi pregled literature, zatim metodologija, rezultati i diskusija.', 'The paper is structured as follows: the introduction is followed by a literature review, then methodology, results and discussion. // Die Arbeit gliedert sich wie folgt … // Çalışma şöyle yapılandırılmıştır: girişin ardından literatür taraması, sonra yöntem, bulgular ve tartışma gelir.']]),
    xa: 'o0',
    x: [
      O('sentence_ordering', 'Order the parts of an introduction: // Ordne die Teile der Einleitung. // Girişin bölümlerini sıralayın.', 'U posljednjoj deceniji sve više djece u dijaspori odrasta višejezično. || Ipak, malo je istraživanja o tome kako koriste bosanski među vršnjacima. || Cilj ovog rada je ispitati kada i zašto djeca biraju bosanski. || Rad je strukturisan na sljedeći način: …'),
      M('word_matching', [['uvod', 'kontekst, problem, pitanje, struktura'], ['metodologija', 'kako su podaci prikupljeni'], ['diskusija', 'tumačenje rezultata'], ['zaključak', 'odgovor, ograničenja, dalja istraživanja']], { i: 'Match section and function. // Teil ↔ Funktion. // Bölüm ↔ işlev.' }),
      C('correct_sentence_selection', 'Which belongs in a conclusion? // Was gehört in den Schluss? // Sonuca hangisi aittir?', ['Rezultati upućuju na to da …, ali bi buduća istraživanja trebala obuhvatiti veći uzorak.', 'Evo još jednog novog podatka koji nismo ranije spomenuli.', 'Moje omiljeno jelo je burek.'], 0),
      Z('fill_blank', 'Kao što je ___ u drugom poglavlju, uzorak je bio mali.', ['navedeno :: navedeno,navedena,navoditi'], 'As stated in chapter two, the sample was small. // Wie in Kapitel zwei erwähnt … // İkinci bölümde belirtildiği gibi örneklem küçüktü.'),
    ],
  },
  3: {
    i: 'Read a model project abstract and introduction (invented). // Lies ein Muster-Abstract (erfunden). // Örnek bir proje özeti okuyun (uydurma).',
    v: [
      n('polustrukturisani intervju', 'm', 'polustrukturisani intervjui', 'semi-structured interview // das halbstrukturierte Interview // yarı yapılandırılmış görüşme'),
      v('dati doprinos', 'phrase', 'to contribute // einen Beitrag leisten // katkıda bulunmak', { reg: 'formal' }),
    ],
    rd: rd2('Model: Jezik u igri', 'academic',
      '(Ovo je izmišljen primjer projekta; autorica, škola i podaci su izmišljeni.)\n\nApstrakt. Rad ispituje u kojim situacijama djeca bosanskohercegovačkog porijekla u Beču koriste bosanski jezik u međusobnoj komunikaciji. Na osnovu posmatranja igre u jednoj izmišljenoj dopunskoj školi i polustrukturisanih intervjua s dvanaestero djece uzrasta od devet do dvanaest godina, utvrđeno je da djeca bosanski najčešće biraju u emocionalno obojenim situacijama – u šali, svađi ili utjehi – dok u organizovanim igrama s pravilima prevladava njemački. Rezultati upućuju na to da bosanski kod ove djece ima prije svega afektivnu funkciju. Zbog malog uzorka, zaključci se ne mogu generalizovati.\n\nUvod. Višejezičnost djece u dijaspori često se posmatra iz perspektive roditelja i škole: koliko jezika dijete zna i koliko dobro. Mnogo se rjeđe pita kako djeca sama koriste svoje jezike kada odrasli nisu prisutni. Upravo taj prostor – igra među vršnjacima – može otkriti funkcije jezika koje formalno testiranje ne vidi.\n\nCilj ovog rada je odgovoriti na istraživačko pitanje: u kojim situacijama djeca u igri biraju bosanski umjesto njemačkog? Polazna pretpostavka bila je da će izbor jezika zavisiti od sagovornika. Kao što će se pokazati, situacija se pokazala važnijom od osobe.\n\nRad je strukturisan na sljedeći način. Nakon kratkog pregleda literature o kodnom prebacivanju, opisuje se metodologija, a zatim se predstavljaju i tumače rezultati. U zaključku se navode ograničenja i prijedlozi za dalja istraživanja. Autorica se nada da rad može dati skroman doprinos razumijevanju jezika kao dijela dječijeg emocionalnog svijeta.',
      [['uzrast', 'age (group) // das Alter // yaş grubu'], ['emocionalno obojen', 'emotionally charged // emotional gefärbt // duygusal yüklü'], ['prevladavati', 'to predominate // überwiegen // ağır basmak'], ['afektivan', 'affective // affektiv // duygusal'], ['polazna pretpostavka', 'initial assumption // die Ausgangsannahme // başlangıç varsayımı']],
      [
        qi('Šta je istraživačko pitanje modela?', ['u kojim situacijama djeca u igri biraju bosanski', 'koliko djeca znaju njemački', 'koje igre djeca najviše vole'], 0),
        qs('Koja metoda je korištena?', ['posmatranje igre i polustrukturisani intervjui', 'veliki online upitnik', 'analiza udžbenika'], 0),
        qm('Šta se pokazalo važnijim od sagovornika?', ['situacija', 'uzrast', 'grad'], 0),
        qt('Autorica tvrdi da se rezultati mogu primijeniti na svu djecu u dijaspori.', 1),
        qv('„Prevladava njemački“ znači …', ['njemački se koristi najviše', 'njemački je zabranjen', 'njemački se ne koristi'], 0),
      ]),
    x: [
      M('match_headings', [['Apstrakt', 'cijeli rad u nekoliko rečenica'], ['1. pasus uvoda', 'kontekst i praznina u istraživanjima'], ['2. pasus uvoda', 'pitanje i pretpostavka'], ['3. pasus uvoda', 'struktura i doprinos']], { i: I3.head }),
      C('long_reading', 'How does the abstract signal caution? // Wie signalisiert das Abstract Vorsicht? // Özet temkini nasıl gösteriyor?', ['“rezultati upućuju na to da” and an explicit limitation // Hedging + Einschränkung // “rezultati upućuju na to da” ve açık bir sınırlılık', 'by using many exclamation marks // Ausrufezeichen // ünlem işaretleriyle', 'it does not // gar nicht // göstermiyor'], 0),
    ],
  },
  4: {
    i: 'Listen to invented expert feedback on a project draft. // Hör erfundenes Expertenfeedback. // Uydurma uzman geri bildirimini dinleyin.',
    r: 'na-prvi-pogled',
    v: [
      v('sendvič-metoda', 'phrase', 'feedback sandwich // die Sandwich-Methode // sandviç yöntemi'),
    ],
    s: [
      s('Na prvi pogled struktura je jasna, ali argumentacija u trećem poglavlju je slaba.', 'At first glance the structure is clear, but the argument in chapter three is weak. // Auf den ersten Blick … // İlk bakışta yapı net ama üçüncü bölümdeki argüman zayıf.', 'Na prvi pogled'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'What is the main weakness the expert identifies? // Hauptschwäche? // Uzmanın belirlediği ana zayıflık?', ['the discussion repeats results instead of interpreting them // Diskussion wiederholt statt zu deuten // tartışma bulguları yorumlamak yerine tekrarlıyor', 'the bibliography is too long // Bibliografie zu lang // kaynakça çok uzun', 'the title is missing // kein Titel // başlık yok'], 0, { i: LISTEN, a: 'Ovo je izmišljena povratna informacija. – Počet ću s onim što je dobro: istraživačko pitanje je jasno i dovoljno usko, a metodologija je opisana precizno. Svaka čast. Ono što bih vam savjetovala da popravite jeste diskusija. Trenutno ona uglavnom ponavlja rezultate, umjesto da ih tumači i poveže s literaturom. Pitajte se: šta ovi rezultati znače i zašto su važni? Drugo, u zaključku uvodite novi podatak koji se ranije ne spominje – to treba premjestiti. Ukupno, ovo je solidan nacrt, i uz ove izmjene mogao bi biti vrlo dobar rad.' }),
      M('listen_match', [['istraživačko pitanje', 'jasno i usko'], ['metodologija', 'precizno opisana'], ['diskusija', 'ponavlja umjesto da tumači'], ['zaključak', 'sadrži novi podatak']], { i: LISTEN, a: 'Istraživačko pitanje je jasno i usko. Metodologija je precizno opisana. Diskusija ponavlja rezultate umjesto da ih tumači. U zaključku je novi podatak.' }),
      C('speaker_intention', 'Which feedback technique does the expert use? // Welche Feedback-Technik? // Hangi geri bildirim tekniği?', ['the sandwich: positive – criticism – positive // Sandwich // sandviç: olumlu – eleştiri – olumlu', 'only criticism // nur Kritik // sadece eleştiri', 'only praise // nur Lob // sadece övgü'], 0, { a: 'Počet ću s onim što je dobro … Ono što bih vam savjetovala da popravite … Ukupno, ovo je solidan nacrt.' }),
      Z('listen_complete', 'Trenutno diskusija uglavnom ___ rezultate, umjesto da ih tumači.', ['ponavlja :: ponavlja,tumači,briše'], 'At the moment the discussion mostly repeats the results instead of interpreting them. // … wiederholt … // … tekrarlıyor …', { a: 'Trenutno ona uglavnom ponavlja rezultate, umjesto da ih tumači.' }),
    ],
  },
  5: {
    i: 'Cohesion devices: reference, substitution, lexical chains, connectors of addition, contrast, consequence, exemplification. // Kohäsionsmittel. // Bağdaşıklık araçları.',
    r: 's-tim-u-vezi',
    v: [
      v('pri tome', 'phrase', 'in doing so|moreover // dabei // bu arada|bunu yaparken', { n: 'Also pritom. // Auch pritom. // pritom da denir.' }),
    ],
    s: [
      s('Djeca biraju bosanski u šali. S tim u vezi, zanimljivo je da isto važi i za svađu.', 'Children choose Bosnian when joking. In this regard, it is interesting that the same applies to arguments. // In diesem Zusammenhang … // Çocuklar şakada Boşnakçayı seçiyor. Bununla bağlantılı olarak, aynısının kavga için de geçerli olması ilginç.', 'S tim u vezi'),
    ],
    g: gn('bs-g-rhetoric', 'Cohesion ties sentences and paragraphs together. Grammatical cohesion: reference (taj, ovaj, navedeni, spomenuti; potonji = the latter, prvi = the former), substitution and ellipsis. Lexical cohesion: repetition of key terms, synonyms and hyperonyms (kodno prebacivanje → ta pojava → ovaj fenomen). Connectors: addition (osim toga, štaviše, pri tome), contrast (međutim, s druge strane, naprotiv), consequence (stoga, shodno tome, prema tome), exemplification (naprimjer, kao što pokazuje), reformulation (drugim riječima, odnosno, naime), relation (s tim u vezi, u tom smislu). Avoid monotony (not every sentence with Također …) and false connectors (stoga without a real consequence). // Kohäsion: Verweise (taj, navedeni, potonji), Substitution, lexikalische Ketten, Konnektoren (osim toga, međutim, stoga, naprimjer, drugim riječima, s tim u vezi); Monotonie und falsche Konnektoren vermeiden. // Bağdaşıklık: gönderim (taj, navedeni, potonji), yerine koyma, sözcük zincirleri, bağlaçlar (osim toga, međutim, stoga, naprimjer, drugim riječima, s tim u vezi); tekdüzelikten ve yanlış bağlaçlardan kaçının.',
      [['Spomenuti su dječak i djevojčica; potonja je češće birala bosanski.', 'A boy and a girl were mentioned; the latter chose Bosnian more often. // … die Letztere … // Bir erkek ve bir kız çocuktan söz edildi; ikincisi Boşnakçayı daha sık seçti.']]),
    xa: 'o0',
    x: [
      K('word_categorization', [['addition // Addition // ekleme', ['osim toga', 'štaviše', 'pri tome']], ['contrast // Kontrast // karşıtlık', ['međutim', 'naprotiv', 's druge strane']], ['consequence // Folge // sonuç', ['stoga', 'shodno tome', 'prema tome']], ['reformulation // Umformulierung // yeniden ifade', ['drugim riječima', 'naime', 'odnosno']]]),
      Z('multiple_blanks', 'Uzorak je bio mali. ___, rezultati se ne mogu generalizovati. ___, oni otvaraju zanimljiva pitanja.', ['Stoga :: Stoga,Međutim,Naprimjer', 'Ipak :: Ipak,Stoga,Odnosno'], 'The sample was small. Therefore the results cannot be generalised. Nevertheless, they raise interesting questions. // Daher … Dennoch … // Bu nedenle … Yine de …'),
      C('correct_sentence_selection', 'Which uses “potonji” correctly? // Wo ist „potonji“ korrekt? // “potonji” hangisinde doğru?', ['Intervjuisani su roditelji i nastavnici; potonji su bili skeptičniji.', 'Potonji smo počeli istraživanje.', 'Ovo je potonji grad u Bosni.'], 0),
      I('sentence_transformation', 'Link with a reformulation connector: “Bosanski ima afektivnu funkciju. Djeca ga koriste kad su emocije jake.” // Mit Umformulierung verbinden. // Yeniden ifade bağlacıyla bağlayın.', 'Bosanski ima afektivnu funkciju, odnosno djeca ga koriste kad su emocije jake.|Bosanski ima afektivnu funkciju; drugim riječima, djeca ga koriste kad su emocije jake.|Bosanski ima afektivnu funkciju. Drugim riječima, djeca ga koriste kad su emocije jake.'),
    ],
  },
  6: {
    i: 'Peer review: two students give each other feedback (invented). // Peer-Review (erfunden). // Akran değerlendirmesi (uydurma).',
    v: [
      v('ako mogu biti iskren', 'phrase', 'if I can be honest // wenn ich ehrlich sein darf // açık konuşmam gerekirse'),
      v('to me nije uvjerilo', 'phrase', 'that didn’t convince me // das hat mich nicht überzeugt // bu beni ikna etmedi'),
    ],
    d: dl('Uzajamna recenzija // Gegenseitige Begutachtung // Karşılıklı değerlendirme', 'Two students exchange drafts of their final projects; names invented. // Zwei Studierende tauschen Entwürfe. // İki öğrenci taslak değiş tokuş ediyor.', [
      ['Aida', 'Pročitala sam tvoj nacrt. Uvod mi je odličan – odmah znam o čemu je riječ. Ako mogu biti iskrena, rezultati su mi malo nejasni.', 'I read your draft. I find the introduction excellent – I know immediately what it’s about. If I can be honest, the results are a bit unclear to me. // Einleitung super … Ergebnisse unklar. // Taslağını okudum. Giriş harika – hemen ne hakkında olduğunu anlıyorum. Açık konuşmam gerekirse, bulgular bana biraz belirsiz geldi.'],
      ['Jusuf', 'U kojem smislu nejasni?', 'Unclear in what sense? // In welchem Sinne? // Hangi anlamda belirsiz?'],
      ['Aida', 'Navodiš brojke, ali ne kažeš šta one znače. Tabela bi pomogla, a i jedna rečenica tumačenja ispod nje.', 'You give figures but don’t say what they mean. A table would help, and one sentence of interpretation under it. // Eine Tabelle und ein Satz Deutung … // Rakam veriyorsun ama ne anlama geldiklerini söylemiyorsun. Bir tablo ve altında bir cümle yorum yardımcı olur.'],
      ['Jusuf', 'Dobro, to ima smisla. I meni je kod tebe jedna stvar zapela za oko: tvrdiš da su svi ispitanici bili zadovoljni, ali to me nije uvjerilo – imala si samo pet intervjua.', 'Fine, that makes sense. One thing caught my eye in yours too: you claim all participants were satisfied, but that didn’t convince me – you only had five interviews. // Mir fiel auch etwas auf … nur fünf Interviews. // Tamam, mantıklı. Seninkinde de bir şey gözüme çarptı: tüm katılımcıların memnun olduğunu iddia ediyorsun ama bu beni ikna etmedi – sadece beş görüşmen vardı.'],
      ['Aida', 'Pravo kažeš. Dodat ću ograničenja i ublažiti tvrdnju.', 'You’re right. I’ll add limitations and soften the claim. // Du hast recht … abschwächen. // Haklısın. Sınırlılıkları ekleyip iddiayı yumuşatacağım.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Aida recommend for Jusuf’s results? // Was empfiehlt Aida? // Aida ne öneriyor?', ['a table and a sentence of interpretation // Tabelle und Deutungssatz // bir tablo ve bir yorum cümlesi', 'deleting the results // Ergebnisse löschen // bulguları silmek', 'a longer introduction // längere Einleitung // daha uzun giriş'], 0),
      C('speaker_intention', 'Why does Jusuf mention “samo pet intervjua”? // Warum „nur fünf Interviews“? // Neden “sadece beş görüşme” diyor?', ['to show the claim is overgeneralised // Übergeneralisierung zeigen // iddianın aşırı genellendiğini göstermek için', 'to praise her work // loben // çalışmasını övmek için', 'to complain about time // über Zeit klagen // zamandan şikâyet etmek için'], 0),
      R('roleplay', 'Give peer feedback on a classmate’s essay: one strength, one concrete weakness with a suggestion, and a question. Use softening phrases. // Gib Peer-Feedback. // Akran geri bildirimi verin.', [
        ['Kolegica', 'Evo moj esej. Budi iskren, šta misliš?', 'Here’s my essay. Be honest, what do you think? // Sei ehrlich. // İşte denemem. Dürüst ol, ne düşünüyorsun?'],
        ['Ti', '…', true],
        ['Kolegica', 'Hm, a kako bih to mogla popraviti?', 'Hm, and how could I fix that? // Und wie verbessern? // Hmm, bunu nasıl düzeltebilirim?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: resources for Bosnian studies. // Kultur: Ressourcen für Bosnistik. // Kültür: Boşnakça çalışmaları için kaynaklar.',
    v: [
      n('bosnistika', 'f', null, 'Bosnian studies (language and literature) // die Bosnistik // Boşnak dili ve edebiyatı çalışmaları'),
      n('pravopis', 'm', 'pravopisi', 'orthography manual|spelling rules // die Rechtschreibung (Regelwerk) // yazım kılavuzu', { id: 'pravopis-c1' }),
    ],
    c: 'Those who want to continue beyond C1 can draw on several kinds of resources. Bosnian language and literature (bosnistika) is studied at universities in Bosnia and Herzegovina, for example at the Faculty of Philosophy of the University of Sarajevo, and at several other universities; the Institute for Language (Institut za jezik) in Sarajevo carries out lexicographic and other research on Bosnian. Normative works include orthography manuals (pravopis) and dictionaries of the Bosnian language; learners should note which edition and which normative tradition a reference work follows, since recommendations can differ. Libraries such as the National and University Library of BiH, literary journals, public broadcasters, contemporary literature and film offer authentic material. Abroad, Bosnian is taught in some university programmes – often together with Croatian, Serbian and Montenegrin – and in supplementary classes for diaspora children. (Institutions named in general terms; details for review.) // Wer über C1 hinaus lernen will, findet verschiedene Ressourcen: Bosnistik wird an Universitäten in BiH studiert, z. B. an der Philosophischen Fakultät der Universität Sarajevo; das Institut za jezik in Sarajevo betreibt lexikografische und andere Forschung. Normative Werke sind Rechtschreibregelwerke (pravopis) und Wörterbücher; auf Ausgabe und Normtradition achten. Bibliotheken wie die National- und Universitätsbibliothek von BiH, Literaturzeitschriften, öffentliche Sender, Literatur und Film bieten authentisches Material. Im Ausland wird Bosnisch in manchen Studiengängen – oft zusammen mit Kroatisch, Serbisch, Montenegrinisch – und im Ergänzungsunterricht gelehrt. (Zur Prüfung.) // C1’in ötesine geçmek isteyenler çeşitli kaynaklardan yararlanabilir: Boşnak dili ve edebiyatı (bosnistika) BiH’deki üniversitelerde, örneğin Saraybosna Üniversitesi Felsefe Fakültesi’nde okutulur; Saraybosna’daki Dil Enstitüsü (Institut za jezik) Boşnakça üzerine sözlükbilim ve başka araştırmalar yürütür. Kuralcı eserler arasında yazım kılavuzları (pravopis) ve Boşnakça sözlükler vardır; öğrenenler bir başvuru eserinin hangi baskıyı ve hangi kuralcı geleneği izlediğine dikkat etmelidir. BiH Ulusal ve Üniversite Kütüphanesi gibi kütüphaneler, edebiyat dergileri, kamu yayıncıları, çağdaş edebiyat ve sinema özgün malzeme sunar. Yurt dışında Boşnakça bazı üniversite programlarında – çoğu zaman Hırvatça, Sırpça ve Karadağca ile birlikte – ve diaspora çocukları için tamamlayıcı derslerde öğretilir. (Kontrol için.)',
    s: [
      s('Prije nego što citirate pravilo, provjerite po kojem pravopisu i kojem izdanju radite.', 'Before you cite a rule, check which orthography manual and which edition you are working with. // Prüfen Sie Regelwerk und Ausgabe. // Bir kuralı aktarmadan önce hangi yazım kılavuzuna ve hangi baskıya göre çalıştığınızı kontrol edin.', 'kojem izdanju'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What advice does the text give about normative reference works? // Welcher Rat zu Nachschlagewerken? // Başvuru eserleri hakkında öğüt?', ['check the edition and normative tradition, as recommendations can differ // Ausgabe und Normtradition prüfen // baskıyı ve kuralcı geleneği kontrol edin', 'use only one dictionary forever // nur ein Wörterbuch // sonsuza dek tek sözlük kullanın', 'avoid them entirely // meiden // tamamen kaçının'], 0),
      C('specific_information', 'Where is Bosnian taught abroad according to the text? // Wo wird Bosnisch im Ausland gelehrt? // Yurt dışında nerede öğretiliyor?', ['in some university programmes and in supplementary classes // in manchen Studiengängen und Ergänzungsunterricht // bazı üniversite programlarında ve tamamlayıcı derslerde', 'nowhere // nirgendwo // hiçbir yerde', 'only in primary schools in Asia // nur in Asien // sadece Asya’daki ilkokullarda'], 0),
      W('open_question', 'Write a learning plan for after C1 (80–110 words): three concrete resources (types, not invented titles), how often you will use them, and one goal. // Lernplan nach C1. // C1 sonrası öğrenme planı.', 80, 110, 'Nakon C1 nivoa želim održati i proširiti svoj bosanski. Prvo, svake sedmice pročitat ću bar jedan duži tekst u nekom književnom ili kulturnom časopisu i zapisati nove izraze. Drugo, dva puta mjesečno pogledat ću jedan bosanskohercegovački film ili seriju bez prijevoda. Treće, kad pišem formalne tekstove, provjeravat ću nejasnoće u pravopisu i rječniku, pazeći na izdanje. Moj cilj je da za godinu dana mogu napisati stručni članak o višejezičnosti na bosanskom, bez pomoći mentora.', ck3('len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write the project report (350–450 words). // Schreib den Projektbericht. // Proje raporunu yazın.',
    v: [
      v('na osnovu provedenog istraživanja', 'phrase', 'on the basis of the research conducted // auf Grundlage der durchgeführten Untersuchung // yürütülen araştırmaya dayanarak', { reg: 'formal' }),
      n('preporuke za dalja istraživanja', 'f', null, 'recommendations for further research (pl.) // Empfehlungen für weitere Forschung // ileri araştırma önerileri', { n: 'Plural. // Plural. // Çoğul.' }),
    ],
    s: [
      s('Na osnovu provedenog istraživanja može se zaključiti da situacija utiče na izbor jezika.', 'On the basis of the research conducted it can be concluded that the situation influences language choice. // Auf Grundlage der Untersuchung … // Yürütülen araştırmaya dayanarak durumun dil seçimini etkilediği sonucuna varılabilir.', 'Na osnovu provedenog istraživanja'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write the report of your own small (real or invented, marked) project on a topic from this course (350–450 words): title, abstract (60–80 words), introduction with research question and structure, method, results (invented data marked), discussion with hedging and cohesion devices, conclusion with limitations and recommendations for further research. // Projektbericht (350–450 Wörter). // Proje raporu (350–450 kelime).', 350, 450,
        'Kako studenti biraju između formalnog i neformalnog stila u e-mailovima profesorima\n(Izmišljen projekat; svi podaci su izmišljeni.)\n\nApstrakt. Rad ispituje kako studenti prve godine jednog izmišljenog fakulteta oblikuju e-mailove profesorima. Analizirano je četrdeset e-mailova i provedeno deset kratkih intervjua. Rezultati upućuju na to da većina studenata koristi formalni pozdrav, ali da se u nastavku poruke često pojavljuju razgovorni elementi. Čini se da studenti stil biraju prije svega prema hitnosti molbe, a ne prema statusu primaoca.\n\nUvod. Pisanje formalnih poruka jedna je od prvih akademskih vještina koje studenti moraju savladati. Ipak, malo se zna o tome kako studenti u praksi kombinuju formalne i neformalne elemente. Cilj ovog rada je odgovoriti na pitanje: od čega zavisi stilska neujednačenost studentskih e-mailova? U nastavku rada opisuje se metodologija, zatim se predstavljaju i tumače rezultati.\n\nMetod. Uz saglasnost studenata prikupljeno je četrdeset anonimizovanih e-mailova. Svaki je označen prema pozdravu, obraćanju, završnoj formuli i prisustvu razgovornih elemenata. Osim toga, provedeno je deset intervjua o razlozima izbora stila.\n\nRezultati. Trideset šest e-mailova počinje formalnim pozdravom „Poštovani profesore“ ili „Poštovana profesorice“. Međutim, u više od polovine poruka u nastavku se pojavljuju razgovorni elementi, poput „ako može“, „hvala puno unaprijed“ ili emotikona. Takvi elementi češći su u porukama koje sadrže hitnu molbu, naprimjer za produženje roka.\n\nDiskusija. Rezultati sugerišu da studenti formalni pozdrav doživljavaju kao obavezan okvir, ali da u sadržaju poruke prelaze u ličniji ton kada im je stalo do odgovora. Drugim riječima, neformalnost bi mogla biti strategija uvjeravanja, a ne neznanje. S tim u vezi, intervjui pokazuju da su studenti svjesni pravila, ali smatraju da „previše formalno zvuči hladno“.\n\nZaključak. Na osnovu provedenog istraživanja može se zaključiti da stil studentskih e-mailova zavisi od hitnosti molbe više nego od statusa primaoca. Zbog malog uzorka i jednog fakulteta, zaključci se ne mogu generalizovati. Preporuke za dalja istraživanja uključuju veći uzorak i poređenje s porukama profesora.',
        ck3('fic', 'coh', 'nuance', 'nom', 'len'), { rubric: ['task', 'structure', 'coherence', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Final presentation (4–5 minutes) and questions. // Abschlusspräsentation. // Final sunumu.',
    r: 'hvala-na-paznji',
    v: [
      v('rado ću odgovoriti', 'phrase', 'I will gladly answer // ich beantworte gern // memnuniyetle cevaplarım'),
    ],
    s: [
      s('Hvala na pažnji; rado ću odgovoriti na vaša pitanja.', 'Thank you for your attention; I will gladly answer your questions. // Danke … gern beantworte ich Fragen. // İlginiz için teşekkürler; sorularınızı memnuniyetle cevaplarım.', 'rado ću odgovoriti'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Give the final presentation of your project (4–5 minutes): hook, research question, method, two key results, one interpretation (hedged), limitations, takeaway; then invite questions. Use signposting and cohesion devices throughout. // Abschlusspräsentation (4–5 Minuten). // Final sunumu (4–5 dakika).', m: 'Dobar dan svima. Da li ste ikad poslali profesoru e-mail koji počinje s „Poštovani“, a završava s „hvala puno 😊“? Ako jeste, niste jedini. Moje istraživačko pitanje bilo je: od čega zavisi stil studentskih e-mailova? Analizirala sam četrdeset izmišljenih poruka i provela deset intervjua. Prvo, gotovo svi studenti počinju formalno. Drugo, razgovorni elementi češći su kad je molba hitna. To bi moglo značiti da je neformalnost strategija, a ne greška. Naravno, uzorak je mali. Ipak, poruka je jasna: pravila znamo – pitanje je kada ih biramo. Hvala na pažnji; rado ću odgovoriti na vaša pitanja.' }, { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'clarity'] }),
      R('interactive_conversation', 'Answer two challenging questions from the committee after your presentation. // Beantworte zwei kritische Fragen. // Jüriden iki zor soruyu cevaplayın.', [
        ['Članica komisije', 'Kako znate da su studenti iskreno odgovarali u intervjuima?', 'How do you know the students answered honestly in the interviews? // Woher wissen Sie, dass sie ehrlich waren? // Öğrencilerin görüşmelerde dürüst cevap verdiğini nereden biliyorsunuz?'],
        ['Ti', '…', true],
        ['Član komisije', 'Zašto niste uključili i e-mailove studenata viših godina?', 'Why didn’t you also include e-mails from senior students? // Warum keine älteren Jahrgänge? // Neden üst sınıf öğrencilerinin e-postalarını dahil etmediniz?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Review: final project – structure, cohesion, feedback. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Rad je strukturisan na sljedeći način: uvod, metod, rezultati, diskusija i zaključak.', 'The paper is structured as follows: introduction, method, results, discussion and conclusion. // Die Arbeit gliedert sich wie folgt … // Çalışma şöyle yapılandırılmıştır …', 'strukturisan na sljedeći način'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Predstavljanje tuđeg rada kao vlastitog zove se ___.', ['plagijat', 'apstrakt', 'nacrt'], 0),
      Z('fill_blank', 'Uzorak je mali. ___, rezultati se ne mogu generalizovati.', ['Stoga :: Stoga,Naprimjer,Naime'], 'The sample is small. Therefore the results cannot be generalised. // Daher … // Bu nedenle …'),
      C('correct_sentence_selection', 'Which sentence belongs in a conclusion? // Was gehört in den Schluss? // Sonuca hangisi aittir?', ['Zbog malog uzorka, zaključci se ne mogu generalizovati.', 'Sada ću prvi put opisati metodologiju.', 'Evo potpuno novog rezultata.'], 0),
      M('word_matching', [['osim toga', 'dodavanje'], ['međutim', 'suprotnost'], ['stoga', 'posljedica'], ['drugim riječima', 'preformulacija']], { i: 'Match connector and function. // Konnektor ↔ Funktion. // Bağlaç ↔ işlev.' }),
      C('reverse_translation', '“research question”', ['istraživačko pitanje', 'povratna informacija', 'polazna pretpostavka'], 0),
    ],
  },
};
