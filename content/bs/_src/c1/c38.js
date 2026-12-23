// C1 c38 Bosanski kroz registre – Bosnian across registers: five functional styles, stylistic synonyms, Turkisms as stylistic markers. All sample texts are original and invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Stylistic terms: functional style, stylistic synonym, markedness, jargon. // Stilistische Begriffe. // Üslup terimleri.',
    r: 'turcizam arhaizam sokak cuprija avlija komsija',
    v: [
      n('funkcionalni stil', 'm', 'funkcionalni stilovi', 'functional style // der Funktionalstil // işlevsel üslup'),
      n('naučni stil', 'm', null, 'scientific|academic style // der wissenschaftliche Stil // bilimsel üslup'),
      n('administrativni stil', 'm', null, 'administrative style // der Verwaltungsstil // idari üslup', { n: 'Also administrativno-poslovni stil. // Auch administrativno-poslovni stil. // administrativno-poslovni stil da denir.' }),
      n('publicistički stil', 'm', null, 'journalistic style // der publizistische Stil // gazetecilik üslubu'),
      n('književnoumjetnički stil', 'm', null, 'literary-artistic style // der literarisch-künstlerische Stil // edebî-sanatsal üslup'),
      n('razgovorni stil', 'm', null, 'conversational style // der Konversationsstil // konuşma üslubu'),
      n('stilski sinonim', 'm', 'stilski sinonimi', 'stylistic synonym // das stilistische Synonym // üslupsal eş anlamlı'),
      n('stilska obilježenost', 'f', null, 'stylistic markedness // die stilistische Markiertheit // üslupsal belirtililik'),
      n('žargon', 'm', null, 'jargon // der Jargon // jargon'),
      v('stilski neutralan', 'phrase', 'stylistically neutral // stilistisch neutral // üslupça yansız'),
    ],
    s: [
      s('Riječ „avlija“ stilski je obilježena, dok je „dvorište“ stilski neutralno.', 'The word “avlija” is stylistically marked, while “dvorište” is stylistically neutral. // „avlija“ ist markiert, „dvorište“ neutral. // “avlija” üslupça belirtili, “dvorište” ise yansızdır.', 'stilski je obilježena'),
      s('Isti sadržaj u naučnom i u razgovornom stilu zvuči potpuno drugačije.', 'The same content sounds completely different in scientific and in conversational style. // Gleicher Inhalt klingt völlig anders … // Aynı içerik bilimsel ve konuşma üslubunda bambaşka duyulur.', 'naučnom i u razgovornom stilu'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['naučni stil', 'precizan, objektivan, s terminima i referencama'], ['administrativni stil', 'standardizovan, bezličan, s formulama'], ['publicistički stil', 'informativan i uvjerljiv, za široku publiku'], ['razgovorni stil', 'spontan, emocionalan, s eliptičnim rečenicama']], { i: I3.def }),
      C('vocabulary_in_context', 'Riječ koja ima isto značenje, ali drugačiju stilsku vrijednost, zove se ___.', ['stilski sinonim', 'žargon', 'funkcionalni stil'], 0),
      K('word_categorization', [['neutral // neutral // yansız', ['dvorište', 'ulica', 'most']], ['marked (Turkism) // markiert (Turzismus) // belirtili (Türkçe alıntı)', ['avlija', 'sokak', 'ćuprija']]]),
      C('synonym_selection', 'žargon ≈ ?', ['jezik određene profesionalne ili društvene grupe', 'književni jezik', 'arhaičan jezik'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Five functional styles: features of each (vocabulary, syntax, person, tone). // Fünf Funktionalstile. // Beş işlevsel üslup.',
    v: [
      v('bezlične konstrukcije', 'phrase', 'impersonal constructions // unpersönliche Konstruktionen // öznesiz yapılar'),
      n('ekspresivnost', 'f', null, 'expressiveness // die Expressivität // anlatımsallık'),
    ],
    s: [
      s('Administrativni stil voli bezlične konstrukcije: „Utvrđeno je“, „Nalaže se“.', 'Administrative style likes impersonal constructions: “It has been established”, “It is ordered”. // Verwaltungsstil liebt unpersönliche Konstruktionen. // İdari üslup öznesiz yapıları sever: “Tespit edilmiştir”, “Emredilir”.', 'bezlične konstrukcije'),
      s('Ekspresivnost je najveća u književnoumjetničkom i razgovornom stilu.', 'Expressiveness is greatest in the literary and conversational styles. // Expressivität ist am größten … // Anlatımsallık en çok edebî ve konuşma üslubundadır.', 'Ekspresivnost'),
    ],
    g: gn('bs-g-register-styles', 'Bosnian stylistics traditionally distinguishes five functional styles. (1) Naučni: terms, definitions, passive and impersonal forms, hedging, references, nominal style, first person plural of modesty. (2) Administrativni: fixed formulas (Na osnovu člana …, Rješenje stupa na snagu …), bezlične forme, nominal chains, no expressiveness. (3) Publicistički: mix of information and persuasion, headlines, quotations, rhetorical questions, metaphors, current vocabulary. (4) Književnoumjetnički: maximal freedom; all other styles can appear, plus dialect, archaisms, Turkisms, figures of speech. (5) Razgovorni: spontaneity, ellipsis, particles (ma, ba, bre, de), diminutives, colloquialisms, Turkisms and regionalisms, emotional intonation. Choosing style means choosing vocabulary, syntax, person and tone consistently. // Fünf Funktionalstile: wissenschaftlich, administrativ, publizistisch, literarisch-künstlerisch, Konversation – jeweils mit typischer Lexik, Syntax, Person, Ton; konsequent wählen. // Beş işlevsel üslup: bilimsel, idari, gazetecilik, edebî-sanatsal, konuşma – her biri kendine özgü söz varlığı, sözdizimi, kişi ve tonla; tutarlı seçilmeli.',
      [['Na osnovu člana 12. ovog pravilnika donosi se sljedeće rješenje.', 'Pursuant to Article 12 of these regulations, the following decision is issued. // Auf Grundlage von Artikel 12 … // Bu yönetmeliğin 12. maddesine dayanarak aşağıdaki karar verilmiştir.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['Na osnovu člana 5. …', 'administrativni'], ['Rezultati upućuju na …', 'naučni'], ['Ko je kriv za haos na cestama?', 'publicistički'], ['Ma pusti, bona, nije vrijedno.', 'razgovorni']], { i: I3.reg3 }),
      C('mc_comprehension', '„Sumrak je padao na avlije kao stara, izblijedjela marama.“ – Which style? // Welcher Stil? // Hangi üslup?', ['literary-artistic // literarisch-künstlerisch // edebî-sanatsal', 'administrative // administrativ // idari', 'scientific // wissenschaftlich // bilimsel'], 0, { i: I3.reg3 }),
      K('word_categorization', [['naučni', ['termini', 'hedging', 'reference']], ['administrativni', ['formule', 'bezličnost', 'nominalni lanci']], ['razgovorni', ['elipsa', 'partikule', 'deminutivi']]]),
      C('correct_sentence_selection', 'Which sentence mixes styles inappropriately for an official decision? // Welcher Satz mischt unpassend? // Hangisi resmî karar için üslupları uygunsuzca karıştırıyor?', ['Rješenje stupa na snagu danom donošenja, i to je to, ljudi.', 'Rješenje stupa na snagu danom donošenja.', 'Ovo rješenje stupa na snagu danom donošenja i objavljuje se na oglasnoj ploči.'], 0),
    ],
  },
  3: {
    i: 'Read one topic – a broken water pipe – in five styles (all invented). // Ein Thema in fünf Stilen (erfunden). // Bir konu, beş üslup (uydurma).',
    v: [
      n('kvar', 'm', 'kvarovi', 'fault|breakdown // die Störung|Panne // arıza', { id: 'kvar-c1' }),
      v('obustava isporuke vode', 'phrase', 'interruption of water supply // die Unterbrechung der Wasserversorgung // su kesintisi', { reg: 'formal' }),
    ],
    rd: rd2('Pukla cijev – pet puta', 'culture',
      '(Svih pet tekstova su izmišljeni primjeri na istu temu.)\n\n1. Obavještenje vodovoda: Obavještavaju se potrošači u ulicama Lipa i Brijeg da će zbog otklanjanja kvara na glavnom cjevovodu doći do obustave isporuke vode u utorak od 8 do 16 sati. Molimo potrošače za razumijevanje.\n\n2. Vijest na portalu: Cijela mahala bez vode! Pukla cijev na Brijegu, stanari ogorčeni: „Treći put ove godine.“ Iz vodovoda poručuju da će kvar biti otklonjen do utorka popodne.\n\n3. Stručni članak: Analiza kvarova na distributivnoj mreži pokazuje da je većina oštećenja koncentrisana na dionicama starijim od četrdeset godina. Rezultati upućuju na potrebu za planskom zamjenom cjevovoda.\n\n4. Kratka priča: Voda je kuljala iz asfalta kao da je zemlja konačno odlučila da progovori. Nana Hajrija stajala je na kapiji, s praznim ibrikom u ruci, i gledala kako se sokak pretvara u potok.\n\n5. Poruka u komšijskoj grupi: Ljudi, opet nema vode do utorka 🙄 ko ima viška flaša, nek javi, imam malu bebu. Hvala, komšije!',
      [['cjevovod', 'pipeline // die Rohrleitung // boru hattı'], ['ogorčen', 'indignant|bitter // verbittert|empört // öfkeli'], ['dionica', 'section // der Abschnitt // kesim'], ['kuljati', 'to gush // hervorquellen // fışkırmak'], ['ibrik', 'ewer|water jug (Turkism) // die Wasserkanne // ibrik']],
      [
        qi('Šta pokazuje ovih pet tekstova?', ['kako isti sadržaj mijenja oblik u različitim funkcionalnim stilovima', 'da je vodovod loš', 'kako se piše kratka priča'], 0),
        qs('Koji tekst koristi bezlične konstrukcije i formulu „Molimo … za razumijevanje“?', ['obavještenje vodovoda', 'kratka priča', 'poruka u grupi'], 0),
        qm('Po čemu se prepoznaje publicistički stil u tekstu 2?', ['uzvični naslov, citat stanara, emocionalni ton', 'termini i analiza', 'metafore i lik nane'], 0),
        qt('Stručni članak koristi emotikone i razgovorne partikule.', 1),
        qv('„Kuljati“ u kratkoj priči znači …', ['snažno izbijati, šikljati', 'polako kapati', 'smrzavati se'], 0),
      ]),
    x: [
      M('match_headings', [['tekst 1', 'administrativni'], ['tekst 2', 'publicistički'], ['tekst 3', 'naučni'], ['tekst 4', 'književnoumjetnički']], { i: I3.reg3 }),
      C('long_reading', 'Why does text 4 use “sokak” and “ibrik” rather than “ulica” and “posuda”? // Warum Turzismen? // Neden Türkçe alıntılar?', ['to create atmosphere and a traditional, local colour // Atmosphäre, Lokalkolorit // atmosfer ve geleneksel yerel renk için', 'because the neutral words don’t exist // keine neutralen Wörter // yansız kelimeler olmadığı için', 'by mistake // aus Versehen // yanlışlıkla'], 0),
    ],
  },
  4: {
    i: 'Listening: spot the register in short invented clips. // Register erkennen. // Üslubu tanıyın.',
    v: [
      v('prebaciti se u drugi registar', 'phrase', 'to switch register // ins andere Register wechseln // başka üsluba geçmek'),
      n('kodno prebacivanje', 'n', null, 'code-switching // das Code-Switching // dil değiştirme'),
    ],
    s: [
      s('Kad se javila šefica, odmah se prebacio u drugi registar.', 'When the boss answered, he immediately switched register. // Als die Chefin abnahm, wechselte er sofort das Register. // Patron telefonu açınca hemen başka üsluba geçti.', 'prebacio u drugi registar'),
    ],
    xa: 'd0 t0',
    x: [
      M('listen_match', [['isječak 1', 'administrativni'], ['isječak 2', 'razgovorni'], ['isječak 3', 'naučni'], ['isječak 4', 'publicistički']], { i: LISTEN, a: 'Ovo su izmišljeni isječci. Jedan: Zahtjev se podnosi u roku od petnaest dana od dana prijema rješenja. Dva: Ma de, nemoj me zezat, ko ti je to rek’o? Tri: Uzorak je obuhvatio dvjesto ispitanika, a rezultati se ne mogu generalizovati. Četiri: Grad u mraku – ko će odgovarati za treći nestanak struje ove sedmice?' }),
      C('extended_listening', 'In the phone call, how does the speaker’s style change? // Wie ändert sich der Stil? // Konuşanın üslubu nasıl değişiyor?', ['from colloquial with a friend to formal with the boss // von umgangssprachlich zu formell // arkadaşla gündelikten patronla resmîye', 'from formal to colloquial // von formell zu umgangssprachlich // resmîden gündeliğe', 'it doesn’t change // gar nicht // değişmiyor'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor. – Ej, Mirza, šta ima? Ma jesam, stigo sam, de čekaj malo, zove mi šefica … Dobar dan, gospođo Kovač. Da, izvještaj je završen, poslat ću vam ga do kraja dana. Naravno, hvala vama. Prijatno. … Evo me opet. Jesi čuo? Moram ga sad stvarno napisat, haha.' }),
      C('speaker_intention', 'What does the final “Moram ga sad stvarno napisat, haha” reveal? // Was verrät der Schluss? // Son cümle neyi ortaya koyuyor?', ['the report is not actually finished – the formal statement was a white lie // der Bericht ist gar nicht fertig // rapor aslında bitmemiş – resmî söz beyaz bir yalandı', 'he is ill // krank // hasta', 'the boss is his friend // die Chefin ist seine Freundin // patron onun arkadaşı'], 0, { a: 'Moram ga sad stvarno napisat, haha.' }),
      I('listen_type', I3.listen, 'Zahtjev se podnosi u roku od petnaest dana.', { a: 'Zahtjev se podnosi u roku od petnaest dana.' }),
    ],
  },
  5: {
    i: 'Stylistic synonyms: neutral / formal / colloquial / Turkism / archaism. // Stilistische Synonyme. // Üslupsal eş anlamlılar.',
    v: [
      v('preminuti', 'verb', 'to pass away (formal) // versterben // vefat etmek', { reg: 'formal' }),
      v('otići na onaj svijet', 'phrase', 'to pass on|to go to the next world (colloquial, euphemistic) // ins Jenseits gehen // öbür dünyaya gitmek', { reg: 'colloquial' }),
    ],
    s: [
      s('U čitulji piše „preminuo“, a u razgovoru se kaže „umro“.', 'In the obituary it says “passed away”, and in conversation one says “died”. // In der Todesanzeige „verstorben“ … // Vefat ilanında “vefat etti” yazar, konuşmada “öldü” denir.', 'preminuo'),
      s('Ista osoba može biti „stariji gospodin“, „deda“ ili „matori“, zavisno od situacije.', 'The same person can be an “older gentleman”, “grandpa” or “old man”, depending on the situation. // … je nach Situation. // Aynı kişi duruma göre “yaşlı beyefendi”, “dede” ya da “moruk” olabilir.', 'zavisno od situacije'),
    ],
    g: gn('bs-g-stylistic-devices', 'Stylistic synonyms share a meaning but differ in register and connotation: umrijeti (neutral) – preminuti (formal, respectful) – otići na onaj svijet (colloquial, euphemistic); kuća – dom (elevated) – kućerak (diminutive, affectionate or pejorative); dvorište – avlija (Turkism: traditional, warm, local colour); prijatelj – drug (dated/colloquial in some areas) – jaran (colloquial, Turkism); novac – sredstva (administrative) – pare, lova (colloquial). Choosing the wrong synonym causes unintended humour or offence. Turkisms are often neutral in everyday Bosnian speech (komšija, čarapa, šećer) but stylistically marked in formal writing where alternatives exist (sokak vs. ulica). // Stilistische Synonyme unterscheiden sich in Register und Konnotation (umrijeti – preminuti – otići na onaj svijet; dvorište – avlija; novac – sredstva – pare); falsche Wahl wirkt komisch oder verletzend; Turzismen im Alltag oft neutral, formell markiert. // Üslupsal eş anlamlılar üslup ve yan anlamla ayrılır (umrijeti – preminuti – otići na onaj svijet; dvorište – avlija; novac – sredstva – pare); yanlış seçim istenmeyen komiklik ya da kırıcılık yaratır; Türkçe alıntılar gündelikte çoğu zaman yansız, resmî yazıda belirtili.',
      [['Za projekat su obezbijeđena sredstva. (adm.) – Našli smo pare za projekat. (razg.)', 'Funds have been secured for the project. – We found the money for the project. // Mittel bereitgestellt – Kohle gefunden. // Proje için kaynak sağlandı. – Proje için parayı bulduk.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['formal // formell // resmî', ['preminuti', 'sredstva', 'dom']], ['neutral // neutral // yansız', ['umrijeti', 'novac', 'kuća']], ['colloquial // umgangssprachlich // gündelik', ['pare', 'jaran', 'otići na onaj svijet']]]),
      C('scenario_decision', 'You write a condolence message to a colleague. Which verb? // Kondolenz – welches Verb? // Taziye mesajı – hangi fiil?', ['preminuo', 'otišao na onaj svijet', 'skončao'], 0),
      I('sentence_transformation', 'Administrative style: “Našli smo pare za novu ambulantu.” // Administrativ. // İdari üslup.', 'Obezbijeđena su sredstva za novu ambulantu.|Za novu ambulantu obezbijeđena su sredstva.|Osigurana su sredstva za novu ambulantu.'),
      M('word_matching', [['avlija', 'dvorište'], ['sokak', 'ulica'], ['ćuprija', 'most'], ['jaran', 'prijatelj']], { i: 'Match the Turkism with the neutral word. // Turzismus ↔ neutral. // Türkçe alıntı ↔ yansız kelime.' }),
    ],
  },
  6: {
    i: 'Editing a text: an editor and an author revise a press release (invented). // Einen Text redigieren (erfunden). // Bir metni düzeltmek (uydurma).',
    v: [
      v('ispeglati tekst', 'phrase', 'to smooth out|polish a text (colloquial) // einen Text glätten // metni düzeltmek|parlatmak', { reg: 'colloquial' }),
      n('stilska neujednačenost', 'f', null, 'stylistic inconsistency // die stilistische Uneinheitlichkeit // üslup tutarsızlığı'),
    ],
    d: dl('Redakcija // Redaktion // Düzelti', 'An editor and a young PR officer of an invented museum. // Redakteurin und PR-Referent eines erfundenen Museums. // Uydurma bir müzenin editörü ve genç halkla ilişkiler sorumlusu.', [
      ['Urednica', 'Saopćenje je dobro, ali ima stilsku neujednačenost. Počinješ s „Muzej sa zadovoljstvom obavještava“, a završavaš s „Dođite, bit će ludo!“', 'The press release is good, but stylistically inconsistent. You start with “The museum is pleased to announce” and end with “Come along, it’ll be crazy!” // stilistisch uneinheitlich … // Açıklama iyi ama üslup tutarsızlığı var …'],
      ['Tarik', 'Htio sam da bude malo opuštenije, da privuče mlade.', 'I wanted it to be a bit more relaxed, to attract young people. // lockerer, um Junge anzusprechen. // Biraz daha rahat olsun, gençleri çeksin istedim.'],
      ['Urednica', 'Razumijem namjeru. Onda izaberi jedan ton. Za medije ostavi formalno, a za Instagram napiši posebnu, opušteniju verziju.', 'I understand the intention. Then choose one tone. Keep it formal for the media and write a separate, more relaxed version for Instagram. // Dann wähle einen Ton … separate Instagram-Version. // Niyetini anlıyorum. O zaman tek bir ton seç. Medya için resmî bırak, Instagram için ayrı, daha rahat bir sürüm yaz.'],
      ['Tarik', 'A ova rečenica: „U cilju omogućavanja pristupa izložbi osobama s invaliditetom izvršeno je postavljanje rampe“?', 'And this sentence: “With the aim of enabling access to the exhibition for persons with disabilities, the installation of a ramp was carried out”? // Und dieser Nominalsatz? // Peki bu cümle?'],
      ['Urednica', 'Previše nominalno. Napiši jednostavno: „Postavili smo rampu kako bi izložba bila pristupačna osobama s invaliditetom.“', 'Too nominal. Write simply: “We installed a ramp so that the exhibition is accessible to persons with disabilities.” // Zu nominal. Einfach: … // Fazla isimsel. Sadece şunu yaz: “Sergi engelli bireylere erişilebilir olsun diye rampa kurduk.”'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does the editor suggest about tone? // Was rät sie zum Ton? // Ton konusunda ne öneriyor?', ['one consistent tone per text, separate versions for media and Instagram // ein Ton pro Text, getrennte Versionen // her metin için tek tutarlı ton, medya ve Instagram için ayrı sürümler', 'mix both tones // beide mischen // iki tonu karıştırmak', 'write only for Instagram // nur Instagram // sadece Instagram için yazmak'], 0),
      I('sentence_transformation', I3.verb.split(' // ')[0] + ': “Izvršeno je otvaranje nove izložbe.” // ' + I3.verb.split(' // ')[1] + ' // ' + I3.verb.split(' // ')[2], 'Otvorena je nova izložba.|Otvorili smo novu izložbu.|Nova izložba je otvorena.'),
      R('roleplay', 'You are the editor. A colleague’s official letter contains slang and emojis. Point out the inconsistency tactfully and suggest two concrete changes. // Du bist Redakteur/in. // Editör sizsiniz.', [
        ['Kolega', 'Evo pisma za ministarstvo. Šta misliš? „Poštovani, šaljemo vam fazon projekta, nadamo se da je ok 😊“', 'Here’s the letter to the ministry. What do you think? “Dear Sir or Madam, we’re sending you the gist of the project, hope it’s ok 😊” // Brief ans Ministerium … // Bakanlığa mektup …'],
        ['Ti', '…', true],
        ['Kolega', 'Mislio sam da će emotikon djelovati prijateljski.', 'I thought the emoji would seem friendly. // Ich dachte, das Emoji wirkt freundlich. // Emojinin samimi görüneceğini düşündüm.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: Turkisms as stylistic markers. // Kultur: Turzismen als Stilmarker. // Kültür: üslup işareti olarak Türkçe alıntılar.',
    r: 'lokalni-kolorit',
    v: [
      v('stilski obojen', 'phrase', 'stylistically coloured // stilistisch gefärbt // üslupça renkli'),
    ],
    c: 'Bosnian contains a large number of words of Turkish origin (turcizmi), many of which themselves came into Turkish from Arabic or Persian. They entered the language mainly during the Ottoman period. Their status varies: some are the only or the normal everyday word (čarapa, šećer, boja, komšija in Bosnian usage), others coexist with neutral synonyms and carry stylistic colour – traditional, warm, local, sometimes humorous or old-fashioned (avlija – dvorište, sokak – ulica, ćuprija – most, akšam – veče, sabah – jutro). Writers use such words to create atmosphere and local colour, and in everyday speech they can signal familiarity or regional identity. Their frequency and acceptability in formal style are a topic of discussion among linguists, and usage differs between speakers and regions. Turkish-speaking learners often recognise these words – but should watch for shifted meanings (e.g. merak). (General description for review.) // Bosnisch enthält viele Wörter türkischer Herkunft (Turzismen), oft ihrerseits aus dem Arabischen oder Persischen, vor allem aus osmanischer Zeit. Manche sind das normale Alltagswort (čarapa, šećer, boja, komšija), andere stehen neben neutralen Synonymen und tragen Stilfärbung (avlija – dvorište, sokak – ulica, ćuprija – most, akšam – veče, sabah – jutro). Autoren nutzen sie für Atmosphäre und Lokalkolorit. Ihre Akzeptanz im formellen Stil wird unter Sprachwissenschaftlern diskutiert. (Zur Prüfung.) // Boşnakçada çok sayıda Türkçe kökenli kelime (turcizmi) vardır; bunların birçoğu Türkçeye de Arapça ya da Farsçadan geçmiştir. Çoğunlukla Osmanlı döneminde dile girmişlerdir. Durumları farklıdır: bazıları tek ya da olağan gündelik kelimedir (čarapa, šećer, boja, Bosna kullanımında komšija), bazıları ise yansız eş anlamlılarla birlikte bulunur ve üslup rengi taşır – geleneksel, sıcak, yerel, bazen esprili ya da eski moda (avlija – dvorište, sokak – ulica, ćuprija – most, akšam – veče, sabah – jutro). Yazarlar bunları atmosfer ve yerel renk için kullanır. Resmî üsluptaki sıklıkları ve kabul edilebilirlikleri dilbilimciler arasında tartışma konusudur. Türkçe konuşan öğrenciler bu kelimeleri çoğu zaman tanır ama kaymış anlamlara dikkat etmelidir (örneğin merak). (Kontrol için.)',
    s: [
      s('Pisac je akšam i avliju upotrijebio namjerno, da dočara staru mahalu.', 'The writer used “akšam” and “avlija” deliberately to evoke the old neighbourhood. // … bewusst, um das alte Viertel heraufzubeschwören. // Yazar eski mahalleyi canlandırmak için “akşam” ve “avlu”yu bilerek kullandı.', 'dočara'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What determines whether a Turkism is stylistically marked? // Wann ist ein Turzismus markiert? // Bir alıntı ne zaman belirtilidir?', ['whether a neutral synonym exists and the context/register // ob ein neutrales Synonym existiert und der Kontext // yansız bir eş anlamlının olup olmaması ve bağlam/üslup', 'its length // seine Länge // uzunluğu', 'whether it has a č // ob es ein č hat // č içerip içermemesi'], 0),
      M('word_matching', [['akšam', 'veče'], ['sabah', 'jutro'], ['sokak', 'ulica'], ['ćuprija', 'most']], { i: 'Match the Turkism with its neutral synonym. // Turzismus ↔ neutrales Synonym. // Alıntıyı yansız eş anlamlısıyla eşleştirin.' }),
      W('open_question', 'Rewrite a short neutral sentence (invented) twice: once with Turkisms for local colour, once in neutral formal style. Then explain the difference in effect (80–110 words). // Zweimal umschreiben und Wirkung erklären. // İki kez yeniden yazın ve etkiyi açıklayın.', 80, 110, 'Neutralno: „Uveče smo sjedili u dvorištu i gledali kako se pale svjetla u ulici.“ S turcizmima: „Akšamom smo sjedili u avliji i gledali kako se pale fenjeri po sokaku.“ Formalno: „U večernjim satima boravili smo u dvorištu, odakle se vidjelo uključivanje javne rasvjete.“ Druga verzija budi sliku stare mahale i djeluje toplo, gotovo nostalgično. Treća zvuči hladno i birokratski, pa je gotovo smiješna u ličnoj priči. Prva je najsigurnija za većinu situacija, ali i najmanje upečatljiva.', ck3('reg', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Rewrite one content across styles (writing). // Einen Inhalt in mehreren Stilen schreiben. // Bir içeriği farklı üsluplarda yazın.',
    v: [
      v('prilagoditi stil', 'phrase', 'to adapt the style // den Stil anpassen // üslubu uyarlamak'),
      v('dosljedno', 'adverb', 'consistently // konsequent // tutarlı biçimde'),
    ],
    s: [
      s('Dobar autor dosljedno prilagođava stil čitaocu i svrsi teksta.', 'A good writer consistently adapts style to the reader and the purpose of the text. // … passt den Stil konsequent an … // İyi bir yazar üslubu tutarlı biçimde okura ve metnin amacına uyarlar.', 'dosljedno'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Take one invented event (e.g. a library closing for renovation) and write it in four styles (60–80 words each, 250–320 in total): (1) official notice, (2) news report, (3) literary micro-story, (4) message to a friend. Keep facts identical; change vocabulary, syntax, person and tone. // Ein Ereignis in vier Stilen (250–320 Wörter). // Bir olayı dört üslupta yazın (250–320 kelime).', 250, 320,
        '(Izmišljen događaj: gradska biblioteka zatvara se zbog renoviranja od 1. do 30. novembra.)\n\n1. Službeno obavještenje\nObavještavaju se korisnici da će Gradska biblioteka zbog radova na renoviranju biti zatvorena od 1. do 30. novembra. U navedenom periodu rok za vraćanje knjiga automatski se produžava. Za sve informacije korisnici se mogu obratiti putem elektronske pošte. Zahvaljujemo na razumijevanju.\n\n2. Vijest\nGradska biblioteka od 1. novembra zatvara vrata na mjesec dana. Kako je saopćeno, renoviranje će obuhvatiti čitaonicu i dječije odjeljenje. „Korisnici neće plaćati zakasninu“, poručila je direktorica. Biblioteka bi ponovo trebala biti otvorena početkom decembra.\n\n3. Mikropriča\nPrvog novembra knjige su ostale same. Na policama se slegla prašina kao tanak snijeg, a u praznoj čitaonici sat je otkucavao samo za sebe. Negdje između drugog i trećeg reda, jedna stara zbirka pjesama čekala je ruku koja se nije vratila cijeli mjesec.\n\n4. Poruka prijateljici\nEj, znaš da biblioteka ne radi cijeli novembar? 😩 Renoviraju. Ali dobra vijest – ne moraš vraćat one tri knjige što ih držiš od ljeta, haha. Hoćemo onda u kafić čitat?',
        ck3('reg', 'fic', 'len'), { rubric: ['task', 'structure', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Switch registers in speaking. // Im Sprechen das Register wechseln. // Konuşmada üslup değiştirin.',
    r: 'obracam-vam-se',
    v: [
      v('slušaj, stari', 'phrase', 'listen, mate (colloquial) // hör mal, Alter // dinle ahbap', { reg: 'colloquial' }),
    ],
    s: [
      s('Obraćam vam se u vezi s kašnjenjem isporuke.', 'I am contacting you regarding the delayed delivery. // Ich wende mich an Sie wegen … // Teslimattaki gecikmeyle ilgili size başvuruyorum.', 'Obraćam vam se'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Tell the same piece of news (you are moving to another city for a job) three times, 30–40 seconds each: (1) to your grandmother, (2) in a formal meeting with your manager, (3) to a close friend. Change vocabulary, forms of address, sentence length and tone. // Dieselbe Nachricht dreimal (Oma, Chefin, Freund). // Aynı haberi üç kez anlatın.', m: '1. Nano, imam ti nešto reći. Dobila sam posao u Mostaru, pa ću se od septembra preseliti. Ne brini, dolazit ću svakog vikenda, a ti ćeš meni na kahvu. 2. Gospodine direktore, želim vas obavijestiti da sam prihvatila ponudu za posao u Mostaru. Moj posljednji radni dan bit će trideseti avgust. Spremna sam pomoći u primopredaji poslova. 3. Slušaj, stara, selim se! Dobila sam onaj posao u Mostaru. Ma da, ozbiljno. Moraš doći čim se smjestim.' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('scenario_decision', 'You call a government office. Which opening? // Anruf bei einer Behörde – welcher Einstieg? // Bir resmî daireyi arıyorsunuz – hangi açılış?', ['Dobar dan, obraćam vam se u vezi sa zahtjevom koji sam podnijela prošle sedmice.', 'Ćao, šta ima, jel ima šta novo za mene?', 'Slušaj, stari, šta je bilo s mojim papirima?'], 0),
    ],
  },
  10: {
    i: 'Review: functional styles, stylistic synonyms, Turkisms. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('U službenom dopisu riječ „pare“ treba zamijeniti riječju „sredstva“.', 'In an official letter the word “pare” should be replaced by “sredstva”. // Im Amtsbrief „pare“ durch „sredstva“ ersetzen. // Resmî yazıda “pare” kelimesi “sredstva” ile değiştirilmelidir.', 'zamijeniti riječju'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Stil zakona, rješenja i službenih dopisa je ___ stil.', ['administrativni', 'razgovorni', 'književnoumjetnički'], 0),
      C('mc_comprehension', '„Rezultati se ne mogu generalizovati zbog malog uzorka.“ – Style? // Stil? // Üslup?', ['scientific // wissenschaftlich // bilimsel', 'conversational // Konversation // konuşma', 'literary // literarisch // edebî'], 0, { i: I3.reg3 }),
      M('word_matching', [['preminuti', 'formalno'], ['umrijeti', 'neutralno'], ['otići na onaj svijet', 'razgovorno'], ['avlija', 'stilski obojeno (turcizam)']], { i: 'Match word and stylistic value. // Wort ↔ Stilwert. // Kelime ↔ üslup değeri.' }),
      I('sentence_transformation', 'Administrative → plain: “Izvršeno je zatvaranje biblioteke.” // Verwaltungsstil → einfach. // İdari → sade.', 'Biblioteka je zatvorena.|Zatvorili smo biblioteku.'),
      C('reverse_translation', '“stylistic synonym”', ['stilski sinonim', 'funkcionalni stil', 'lokalni kolorit'], 0),
    ],
  },
};
