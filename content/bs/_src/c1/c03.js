// C1 c03 Administrativni stil – Administrative style
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'The vocabulary of official decisions: rješenje, dispozitiv, obrazloženje, pravni lijek. // Wortschatz amtlicher Bescheide. // Resmî kararların dili.',
    r: 'zahtjev zalba podnosilac nadlezan taksa',
    v: [
      n('rješenje', 'n', 'rješenja', 'official decision|ruling (administrative) // der Bescheid // idari karar', { id: 'rjesenje-admin', n: 'In everyday language rješenje also means “solution”. // Alltagssprachlich auch „Lösung“. // Günlük dilde “çözüm” anlamına da gelir.' }),
      n('dispozitiv', 'm', 'dispozitivi', 'operative part (of a decision) // der Tenor (eines Bescheids) // hüküm kısmı'),
      n('obrazloženje', 'n', 'obrazloženja', 'statement of reasons|explanation // die Begründung // gerekçe'),
      n('pravni lijek', 'm', 'pravni lijekovi', 'legal remedy // das Rechtsmittel // kanun yolu'),
      n('pouka o pravnom lijeku', 'f', null, 'notice of right to appeal // die Rechtsbehelfsbelehrung // kanun yolu bildirimi'),
      v('prvostepeni', 'adjective', 'first-instance // erstinstanzlich // ilk derece', { f: { f: 'prvostepena', n: 'prvostepeno' }, n: 'Also prvostupanjski (Croatian usage). // Kroat. prvostupanjski. // Hırvatçada prvostupanjski.' }),
      v('drugostepeni', 'adjective', 'second-instance|appellate // zweitinstanzlich // ikinci derece', { f: { f: 'drugostepena', n: 'drugostepeno' } }),
      n('organ uprave', 'm', 'organi uprave', 'administrative authority // die Verwaltungsbehörde // idari makam'),
      n('dostava', 'f', null, 'service|delivery (of official documents) // die Zustellung // tebliğ', { id: 'dostava-admin' }),
      n('stranka', 'f', 'stranke', 'party (to proceedings)|client at an office // die Partei (im Verfahren)|der Antragsteller // taraf|başvuru sahibi', { id: 'stranka-admin', n: 'Also “political party”. // Auch „politische Partei“. // “Siyasi parti” anlamı da var.' }),
    ],
    s: [
      s('Dispozitiv rješenja kaže šta je odlučeno, a obrazloženje zašto.', 'The operative part of the decision says what was decided, and the statement of reasons says why. // Der Tenor sagt, was entschieden wurde, die Begründung, warum. // Kararın hüküm kısmı neye karar verildiğini, gerekçe ise nedenini söyler.', 'Dispozitiv'),
      s('Protiv prvostepenog rješenja stranka može izjaviti žalbu drugostepenom organu.', 'A party may lodge an appeal against a first-instance decision with the second-instance authority. // Gegen den erstinstanzlichen Bescheid kann die Partei bei der zweiten Instanz Berufung einlegen. // Taraf, ilk derece kararına karşı ikinci derece makamına itiraz edebilir.', 'prvostepenog rješenja'),
      s('Pouka o pravnom lijeku nalazi se uvijek na kraju rješenja.', 'The notice of the right to appeal is always at the end of the decision. // Die Rechtsbehelfsbelehrung steht immer am Ende des Bescheids. // Kanun yolu bildirimi her zaman kararın sonunda yer alır.', 'Pouka o pravnom lijeku'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['dispozitiv', 'dio rješenja u kojem piše šta je odlučeno'], ['obrazloženje', 'dio u kojem se navode razlozi odluke'], ['pouka o pravnom lijeku', 'obavijest kako i kada se može žaliti'], ['dostava', 'službeno uručenje pismena stranci']], { i: I3.def }),
      O('sentence_ordering', 'Put the parts of a decision in order. // Ordne die Teile eines Bescheids. // Kararın bölümlerini sıralayın.', 'uvod (ko odlučuje i na osnovu kojeg propisa) || dispozitiv || obrazloženje || pouka o pravnom lijeku || potpis i pečat'),
      C('vocabulary_in_context', 'Odluku po žalbi donosi ___ organ.', ['drugostepeni', 'prvostepeni', 'privatni'], 0),
      C('multiple_choice_translation', 'What does “stranka” mean in “Stranka je podnijela zahtjev”? // Was bedeutet „stranka“ hier? // Burada “stranka” ne demek?', ['the applicant / party to the proceedings // die Partei im Verfahren // başvuru sahibi / taraf', 'a political party // eine politische Partei // siyasi parti', 'a page // eine Seite // sayfa'], 0),
    ],
  },
  2: {
    i: 'Formulaic legal-administrative openings: Na osnovu člana …, shodno, u skladu s, a u vezi s … // Formelhafte Einleitungen in Amtstexten. // Resmî metinlerde kalıp girişler.',
    r: 'shodno clan u-skladu-s',
    v: [
      v('na osnovu člana', 'phrase', 'pursuant to Article // gemäß Artikel // … maddesine dayanarak', { reg: 'formal' }),
      v('a u vezi s', 'phrase', 'in conjunction with (legal citation) // in Verbindung mit // … ile bağlantılı olarak', { reg: 'formal', n: 'član 5. a u vezi s članom 9. = Art. 5 in conjunction with Art. 9 // Art. 5 i. V. m. Art. 9 // 9. madde ile bağlantılı olarak 5. madde' }),
      v('rješavajući po zahtjevu', 'phrase', 'deciding on the application // über den Antrag entscheidend // başvuru üzerine karar vererek', { reg: 'formal' }),
      n('stav', 'm', 'stavovi', 'paragraph (of a legal article) // der Absatz (eines Artikels) // fıkra', { id: 'stav-paragraf', n: 'član 12. stav 2. = Article 12(2). Also “attitude, opinion”. // Art. 12 Abs. 2. Auch „Haltung“. // 12. madde 2. fıkra. “Tutum” anlamı da var.' }),
    ],
    s: [
      s('Na osnovu člana 12. stav 2. Pravilnika, rješavajući po zahtjevu stranke, donosi se sljedeće rješenje.', 'Pursuant to Article 12(2) of the Rulebook, deciding on the party’s application, the following decision is issued. // Gemäß Art. 12 Abs. 2 der Verordnung, über den Antrag der Partei entscheidend, wird folgender Bescheid erlassen. // Yönetmeliğin 12. maddesinin 2. fıkrasına dayanarak, tarafın başvurusu üzerine aşağıdaki karar verilmiştir.', 'Na osnovu člana', { no: true }),
      s('Zahtjev je odbijen u skladu s važećim propisima.', 'The application was rejected in accordance with the regulations in force. // Der Antrag wurde gemäß den geltenden Vorschriften abgelehnt. // Başvuru yürürlükteki mevzuat uyarınca reddedildi.', 'u skladu s'),
    ],
    g: gn('bs-g-administrative-style', 'Administrative Bosnian is formulaic and impersonal: (1) a legal basis comes first (Na osnovu člana X. stav Y. Zakona o …), (2) present-tense se-passives state the decision (Odobrava se …, Odbija se …, Nalaže se …), (3) participles and verbal nouns replace clauses (rješavajući po zahtjevu, podnosilac zahtjeva, nakon provedenog postupka), (4) fixed connectors: shodno, u skladu s, u vezi s, a na osnovu. Ordinal numbers are written with a full stop (člana 12.). // Amtsbosnisch ist formelhaft: Rechtsgrundlage zuerst, se-Passiv im Präsens (Odobrava se …), Partizipien und Verbalnomen, feste Konnektoren. Ordinalzahlen mit Punkt (člana 12.). // Resmî Boşnakça kalıplıdır: önce hukuki dayanak, şimdiki zamanda se-edilgen (Odobrava se …), ortaçlar ve eylem adları, sabit bağlaçlar. Sıra sayıları noktayla (člana 12.).',
      [['Shodno navedenom, odlučeno je kao u dispozitivu.', 'In view of the above, it was decided as stated in the operative part. // Demgemäß wurde wie im Tenor entschieden. // Yukarıdakiler doğrultusunda hüküm kısmındaki gibi karar verilmiştir.']]),
    xa: 'o1 t1',
    x: [
      C('correct_sentence_selection', 'Which opening is typical of an official decision? // Welche Einleitung ist typisch für einen Bescheid? // Hangi giriş resmî bir karara özgü?', ['Na osnovu člana 5. Zakona o …, rješavajući po zahtjevu stranke, donosi se rješenje.', 'Evo, gledali smo vaš zahtjev pa smo odlučili.', 'Hej, imamo dobre vijesti za vas!'], 0, { i: I3.reg }),
      Z('fill_blank', 'Zahtjev se odbija ___ odredbama člana 7.', ['u skladu s :: u skladu s,uprkos,umjesto'], 'The application is rejected in accordance with the provisions of Article 7. // Der Antrag wird gemäß Art. 7 abgelehnt. // Başvuru 7. madde hükümleri uyarınca reddedilir.'),
      C('case_selection', 'Na osnovu ___ (član 9.) Zakona …', ['člana 9.', 'član 9.', 'članu 9.'], 0),
      I('write_word', 'Write the abbreviation-free form: “čl. 3. st. 1.” → // Schreib ohne Abkürzungen: // Kısaltmasız yazın:', 'člana 3. stav 1.|član 3. stav 1.'),
    ],
  },
  3: {
    i: 'Read an invented municipal decision on a request to open a summer terrace. // Lies einen erfundenen Bescheid der Gemeinde zu einer Sommerterrasse. // Bir yaz terası başvurusuna ilişkin uydurma bir belediye kararını okuyun.',
    v: [
      n('ljetna bašta', 'f', 'ljetne bašte', 'summer terrace (of a café) // der Gastgarten|die Sommerterrasse // yaz bahçesi|teras'),
      n('javna površina', 'f', 'javne površine', 'public space|public land // die öffentliche Fläche // kamuya ait alan'),
      v('blagovremeno', 'adverb', 'in due time|in good time // rechtzeitig|fristgerecht // zamanında|süresi içinde', { reg: 'formal' }),
    ],
    rd: rd2('Rješenje o zauzimanju javne površine', 'professional',
      FIC + ' OPĆINA „ZELENI BRIJEG“ (izmišljena općina)\nSlužba za komunalne poslove\nBroj: 05-23-118/26\n\nNa osnovu člana 14. Odluke o korištenju javnih površina (izmišljen propis), rješavajući po zahtjevu Kafića „Lipa“, Ulica lipa 4, Služba za komunalne poslove donosi\n\nRJEŠENJE\n\n1. Kafiću „Lipa“ odobrava se privremeno zauzimanje javne površine od 20 m² ispred objekta, u svrhu postavljanja ljetne bašte, u periodu od 1. maja do 30. septembra 2026. godine.\n2. Korisnik je dužan osigurati slobodan prolaz za pješake širine najmanje 1,5 m.\n3. Zahtjev za površinu od dodatnih 10 m² na pješačkoj stazi odbija se.\n\nObrazloženje\n\nPodnosilac zahtjeva je blagovremeno podnio zahtjev i priložio propisanu dokumentaciju. Uviđajem na licu mjesta utvrđeno je da bi zauzimanje dodatnih 10 m² onemogućilo nesmetan prolaz osobama u invalidskim kolicima i roditeljima s kolicima. Shodno navedenom, odlučeno je kao u dispozitivu.\n\nPouka o pravnom lijeku: Protiv ovog rješenja može se izjaviti žalba u roku od 15 dana od dana dostave, putem ove službe, nadležnom drugostepenom organu.\n\nRukovodilac službe (potpis)',
      [['zauzimanje', 'occupation|use (of space) // die Inanspruchnahme // işgal|kullanım'], ['dužan', 'obliged // verpflichtet // yükümlü'], ['uviđaj na licu mjesta', 'on-site inspection // die Ortsbesichtigung // yerinde inceleme'], ['nesmetan', 'unobstructed // ungehindert // engelsiz'], ['rukovodilac', 'head (of a department) // der Leiter // birim amiri']],
      [
        qi('Kakvo je rješenje u cjelini?', ['djelimično pozitivno: jedan dio se odobrava, drugi odbija', 'potpuno negativno', 'samo obavijest bez odluke'], 0),
        qs('Zašto je odbijen zahtjev za dodatnih 10 m²?', ['jer bi se onemogućio prolaz osobama u kolicima', 'jer kafić nije platio taksu', 'jer je zahtjev zakasnio'], 0),
        qm('Do kada vrijedi odobrenje?', ['do 30. septembra 2026.', 'do kraja godine', 'trajno'], 0),
        qt('Žalba se šalje direktno drugostepenom organu, bez posredstva službe.', 1, 'It is submitted “putem ove službe”, i.e. through the first-instance office. // Über die erste Instanz. // İlk derece birimi aracılığıyla.'),
        qv('„Blagovremeno podnio zahtjev“ znači da je zahtjev podnesen …', ['u roku', 'prekasno', 'bez dokumentacije'], 0),
      ]),
    x: [
      M('match_headings', [['Tačka 1.', 'šta se odobrava'], ['Tačka 2.', 'obaveza korisnika'], ['Tačka 3.', 'šta se odbija'], ['Obrazloženje', 'razlozi odluke']], { i: I3.head }),
      W('summarization', 'Explain the decision to the café owner in plain, polite Bosnian (60–90 words): what is allowed, what is not and why, what they can do if they disagree. // Erkläre dem Cafébesitzer den Bescheid in einfachem Bosnisch (60–90 Wörter). // Kararı kafe sahibine sade bir dille açıklayın (60–90 kelime).', 60, 90, 'Poštovani, općina vam je dozvolila da od maja do kraja septembra postavite baštu na 20 kvadratnih metara ispred kafića. Morate ostaviti barem metar i po slobodnog prolaza za pješake. Dodatnih 10 kvadrata na pješačkoj stazi niste dobili, jer bi to smetalo ljudima u invalidskim kolicima i roditeljima s kolicima. Ako se ne slažete, možete se žaliti u roku od 15 dana od kada ste primili rješenje.', ck3('task', 'Plain language, no nominal chains. // Einfache Sprache. // Sade dil.', 'len'), { rubric: ['task', 'clarity', 'grammar'] }),
    ],
  },
  4: {
    i: 'Listen to an invented conversation at a municipal service desk. // Hör ein erfundenes Gespräch am Gemeindeschalter. // Belediye gişesinde uydurma bir konuşma dinleyin.',
    r: 'salter sluzbenik ovjera uvjerenje',
    v: [
      n('šalter sala', 'f', 'šalter sale', 'service hall (counters) // die Schalterhalle // gişe salonu'),
      n('kućna lista', 'f', 'kućne liste', 'household register form // das Haushaltsblatt // hane listesi'),
      v('po službenoj dužnosti', 'phrase', 'ex officio|automatically by the authority // von Amts wegen // re’sen|resmî görev gereği', { reg: 'formal' }),
    ],
    s: [
      s('Uvjerenje o prebivalištu pribavit ćemo po službenoj dužnosti, ne morate ga donositi.', 'We will obtain the certificate of residence ex officio; you don’t need to bring it. // Die Meldebescheinigung besorgen wir von Amts wegen, Sie müssen sie nicht mitbringen. // İkametgâh belgesini re’sen biz temin edeceğiz, getirmenize gerek yok.', 'po službenoj dužnosti'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Why does the citizen not need to bring the residence certificate? // Warum muss der Bürger die Bescheinigung nicht bringen? // Vatandaş neden ikametgâh belgesini getirmek zorunda değil?', ['the office obtains it itself // das Amt besorgt sie selbst // birim kendisi temin ediyor', 'it is not required // sie ist nicht nötig // gerekli değil', 'he already brought it // er hat sie schon gebracht // zaten getirdi'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor. Službenica: Izvolite, kod koga ste? Građanin: Dobar dan, trebam podnijeti zahtjev za upis djeteta u vrtić, pa mi treba neka potvrda od vas. Službenica: Za vrtić vam treba izvod iz matične knjige rođenih za dijete i kućna lista. Uvjerenje o prebivalištu pribavit ćemo po službenoj dužnosti, ne morate ga donositi. Građanin: A taksa? Službenica: Za ovu potvrdu nema takse. Popunite obrazac i ubacite ga ovdje, na šalter broj tri. Rješenje vam stiže poštom u roku od osam dana.' }),
      M('listen_match', [['izvod iz matične knjige rođenih', 'the citizen must bring it // muss mitgebracht werden // vatandaş getirmeli'], ['uvjerenje o prebivalištu', 'the office obtains it // besorgt das Amt // birim temin eder'], ['taksa', 'none for this certificate // keine // bu belge için yok'], ['rješenje', 'arrives by post // kommt per Post // postayla gelir']], { i: LISTEN, a: 'Za vrtić vam treba izvod iz matične knjige rođenih i kućna lista. Uvjerenje o prebivalištu pribavit ćemo po službenoj dužnosti. Za ovu potvrdu nema takse. Rješenje vam stiže poštom.' }),
      I('listen_type', I3.listen, 'Rješenje vam stiže poštom u roku od osam dana.', { a: 'Rješenje vam stiže poštom u roku od osam dana.' }),
    ],
  },
  5: {
    i: 'Formal se-passive in decisions: Odobrava se, Odbija se, Nalaže se, Obavezuje se. // Formelles se-Passiv in Bescheiden. // Kararlarda resmî se-edilgen.',
    v: [
      vb('nalagati', 'nalažem,nalažu,nalagao', 'to order|to instruct (officially) // anordnen|auferlegen // emretmek|yükümlü kılmak', { reg: 'formal' }),
      vb('obavezati', 'obavežem,obavežu,obavezao', 'to oblige|to bind // verpflichten // yükümlü kılmak', { reg: 'formal' }),
      vb('uvažiti', 'uvažim,uvaže,uvažio', 'to uphold|to grant (an appeal) // stattgeben // kabul etmek (itirazı)', { reg: 'formal' }),
    ],
    s: [
      s('Žalba se uvažava, a prvostepeno rješenje se poništava.', 'The appeal is upheld and the first-instance decision is annulled. // Der Berufung wird stattgegeben, der erstinstanzliche Bescheid wird aufgehoben. // İtiraz kabul edilir ve ilk derece kararı iptal edilir.', 'uvažava'),
      s('Investitoru se nalaže da u roku od 30 dana ukloni privremeni objekat.', 'The developer is ordered to remove the temporary structure within 30 days. // Dem Bauherrn wird aufgegeben, das provisorische Bauwerk binnen 30 Tagen zu entfernen. // Yatırımcıya geçici yapıyı 30 gün içinde kaldırması emredilir.', 'nalaže'),
    ],
    g: gn('bs-g-passive-se-formal', 'In the operative part of decisions the se-passive in the present tense is the norm: Odobrava se …, Odbija se …, Odbacuje se … (rejected on formal grounds, e.g. late), Uvažava se žalba, Poništava se rješenje, Nalaže se + dative + da …, Obavezuje se + accusative + da … The subject (the thing decided) agrees with the verb: Odobravaju se dva zahtjeva. In letters to citizens, prefer active verbs: Vaš zahtjev smo odobrili. // Im Tenor: se-Passiv im Präsens: Odobrava se, Odbija se, Odbacuje se (formal, z. B. verspätet), Nalaže se + Dativ + da …, Obavezuje se + Akk. + da … Kongruenz: Odobravaju se dva zahtjeva. // Hüküm kısmında şimdiki zaman se-edilgen: Odobrava se, Odbija se, Odbacuje se (şekil yönünden), Nalaže se + yönelme + da …, Obavezuje se + belirtme + da … Uyum: Odobravaju se dva zahtjeva.',
      [['Odbacuje se žalba kao neblagovremena.', 'The appeal is dismissed as out of time. // Die Berufung wird als verspätet verworfen. // İtiraz süresinde yapılmadığı için reddedilir.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['positive for the applicant // günstig für den Antragsteller // başvurana olumlu', ['Odobrava se', 'Uvažava se žalba', 'Poništava se rješenje']], ['negative for the applicant // ungünstig // başvurana olumsuz', ['Odbija se', 'Odbacuje se', 'Nalaže se uklanjanje']]]),
      I('sentence_transformation', 'Official style: “Odobrili smo vaš zahtjev.” → Zahtjev … // Amtsstil: // Resmî üslup:', 'Zahtjev se odobrava.|Zahtjev stranke se odobrava.'),
      I('sentence_transformation', 'Plain style for a citizen: “Žalba se odbacuje kao neblagovremena.” → Vaša žalba … // Einfach: // Sade:', 'Vaša žalba nije razmatrana jer je stigla nakon isteka roka.|Vaša žalba je odbačena jer je zakasnila.'),
      Z('verb_conjugation', 'Odobrava___ se oba zahtjeva.', ['ju :: ju,mo,te'], 'Both applications are approved. // Beide Anträge werden genehmigt. // Her iki başvuru da onaylanır.', { x: 'oba zahtjeva = plural subject → odobravaju se. // Pluralsubjekt. // Çoğul özne.' }),
      C('tense_selection', 'U dispozitivu rješenja obično se koristi …', ['prezent: Odobrava se …', 'futur: Odobrit će se …', 'aorist: Odobri se …'], 0),
    ],
  },
  6: {
    i: 'Preparing an appeal with a legal aid advisor. // Eine Berufung mit einer Rechtsberaterin vorbereiten. // Bir hukuk danışmanıyla itiraz hazırlamak.',
    r: 'punomoc rok',
    v: [
      v('izjaviti žalbu', 'phrase', 'to lodge an appeal // Berufung einlegen // itiraz etmek|itirazda bulunmak', { reg: 'formal' }),
      n('besplatna pravna pomoć', 'f', null, 'free legal aid // die kostenlose Rechtshilfe // ücretsiz hukuki yardım'),
      v('pogrešno utvrđeno činjenično stanje', 'phrase', 'incorrectly established facts // unrichtig festgestellter Sachverhalt // maddi olayın yanlış tespiti', { reg: 'formal' }),
    ],
    d: dl('Žalba // Die Berufung // İtiraz', 'Mr Kovačević at a free legal aid office with advisor Selma (invented). // Herr Kovačević bei der kostenlosen Rechtsberatung (erfunden). // Bay Kovačević ücretsiz hukuki yardım bürosunda (uydurma).', [
      ['Kovačević', 'Odbili su mi zahtjev za dječiji doplatak. Kažu da prihodi prelaze cenzus, a to nije tačno – plata mi je smanjena još u januaru.', 'They rejected my application for child benefit. They say my income exceeds the threshold, but that’s not true – my salary was cut back in January. // Man hat meinen Antrag auf Kindergeld abgelehnt; das Einkommen liege über der Grenze. Das stimmt nicht – mein Gehalt wurde im Januar gekürzt. // Çocuk yardımı başvurumu reddettiler. Gelirimin sınırı aştığını söylüyorlar ama doğru değil, maaşım ocakta düşürüldü.'],
      ['Selma', 'Onda imamo osnov za žalbu: pogrešno utvrđeno činjenično stanje. Kada ste primili rješenje?', 'Then we have grounds for an appeal: incorrectly established facts. When did you receive the decision? // Dann haben wir einen Berufungsgrund: unrichtig festgestellter Sachverhalt. Wann haben Sie den Bescheid erhalten? // O hâlde itiraz için gerekçemiz var: maddi olayın yanlış tespiti. Kararı ne zaman aldınız?'],
      ['Kovačević', 'Prošli četvrtak. Na kraju piše da imam petnaest dana.', 'Last Thursday. At the end it says I have fifteen days. // Letzten Donnerstag. Am Ende steht, ich habe fünfzehn Tage. // Geçen perşembe. Sonunda on beş günüm olduğu yazıyor.'],
      ['Selma', 'Dobro, stižemo. Rok teče od dana dostave, ne od datuma na rješenju. Trebat će nam nova potvrda o plati od poslodavca.', 'Good, we’ll make it. The deadline runs from the day of service, not from the date on the decision. We’ll need a new salary certificate from your employer. // Gut, das schaffen wir. Die Frist läuft ab Zustellung, nicht ab Datum des Bescheids. Wir brauchen eine neue Gehaltsbescheinigung. // İyi, yetişiriz. Süre karardaki tarihten değil tebliğ gününden başlar. İşvereninizden yeni bir maaş belgesi gerekecek.'],
      ['Kovačević', 'A moram li ja pisati žalbu? Ne znam se ja tim jezikom služiti.', 'And do I have to write the appeal? I don’t know how to use that kind of language. // Und muss ich die Berufung schreiben? Diese Sprache beherrsche ich nicht. // İtirazı ben mi yazmalıyım? O dili kullanmayı bilmiyorum.'],
      ['Selma', 'Napisat ćemo je zajedno. Vi mi ispričajte šta se desilo, a ja ću to „prevesti“ na službeni jezik.', 'We’ll write it together. You tell me what happened and I’ll “translate” it into official language. // Wir schreiben sie zusammen. Sie erzählen, ich „übersetze“ in Amtssprache. // Birlikte yazacağız. Siz ne olduğunu anlatın, ben resmî dile “çevireyim”.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the ground for the appeal? // Was ist der Berufungsgrund? // İtirazın gerekçesi ne?', ['the authority used outdated income data // die Behörde nutzte veraltete Einkommensdaten // makam eski gelir bilgisini kullandı', 'the deadline expired // die Frist ist abgelaufen // süre doldu', 'the decision was not signed // der Bescheid war nicht unterschrieben // karar imzasızdı'], 0),
      C('dialogue_comprehension', 'From when does the 15-day period run? // Ab wann läuft die Frist? // 15 günlük süre ne zamandan başlar?', ['from the day of service // ab Zustellung // tebliğ gününden', 'from the date on the decision // ab Datum des Bescheids // karardaki tarihten', 'from the first of the month // ab Monatsbeginn // ayın birinden'], 0),
      C('appropriate_response', 'A client says: “Ne razumijem ovo rješenje.” What does an advisor say? // Ein Klient versteht den Bescheid nicht. // Bir müvekkil kararı anlamadığını söylüyor.', ['Hajde da ga pročitamo zajedno, dio po dio.', 'Pročitajte član 14., sve piše.', 'To nije moj posao.'], 0),
    ],
  },
  7: {
    i: 'Culture: papirologija – paperwork in a complex administrative system. // Kultur: Papierkram in einem komplexen Verwaltungssystem. // Kültür: karmaşık bir yönetim sisteminde evrak işleri.',
    v: [
      n('papirologija', 'f', null, 'paperwork|red tape (colloquial) // der Papierkram // evrak işi|kırtasiyecilik', { reg: 'informal' }),
      n('nivo vlasti', 'm', 'nivoi vlasti', 'level of government // die Regierungsebene // yönetim kademesi'),
      v('od šaltera do šaltera', 'phrase', 'from one counter to the next (bureaucratic runaround) // von Schalter zu Schalter // gişeden gişeye', { reg: 'informal' }),
    ],
    c: 'Bosnia and Herzegovina has several levels of government: the state level, two entities (the Federation of Bosnia and Herzegovina and Republika Srpska) and Brčko District; the Federation is further divided into ten cantons, and below them are municipalities and cities (općine, in Republika Srpska usually opštine). Each level has its own competences and regulations, so the same procedure can look slightly different depending on where you live. People often joke about papirologija and going od šaltera do šaltera; at the same time, more services are moving online, and offices are increasingly obliged to obtain some documents themselves (po službenoj dužnosti). In everyday speech, the ID-card and passport office is often simply called “CIPS”, after the name of an earlier identity-document project. (Facts to be checked by a reviewer.) // BiH hat mehrere Regierungsebenen: Gesamtstaat, zwei Entitäten (Föderation BiH und Republika Srpska) und den Distrikt Brčko; die Föderation ist in zehn Kantone gegliedert, darunter Gemeinden und Städte (in der RS meist opštine). Jede Ebene hat eigene Zuständigkeiten und Vorschriften, daher kann dasselbe Verfahren je nach Wohnort etwas anders aussehen. Man scherzt oft über papirologija und „von Schalter zu Schalter“; zugleich gehen mehr Dienste online, und Ämter müssen manche Dokumente selbst beschaffen (po službenoj dužnosti). Umgangssprachlich heißt das Ausweis- und Passamt oft einfach „CIPS“, nach einem früheren Ausweisprojekt. (Noch zu prüfen.) // Bosna-Hersek’in birkaç yönetim kademesi vardır: devlet düzeyi, iki entite (Bosna-Hersek Federasyonu ve Sırp Cumhuriyeti) ve Brčko Bölgesi; Federasyon on kantona ayrılır, altında belediyeler ve şehirler bulunur (Sırp Cumhuriyeti’nde genellikle opštine). Her kademenin kendi yetki ve mevzuatı vardır, bu yüzden aynı işlem yaşanan yere göre biraz farklı olabilir. İnsanlar papirologija ve “gişeden gişeye” koşturmaca hakkında sık şaka yapar; öte yandan daha çok hizmet çevrim içine taşınıyor ve kurumlar bazı belgeleri re’sen temin etmekle yükümlü. Günlük dilde kimlik ve pasaport birimine, eski bir kimlik belgesi projesinin adından dolayı çoğu zaman “CIPS” denir. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Zbog nekoliko nivoa vlasti, ista procedura može izgledati drugačije u različitim dijelovima zemlje.', 'Because of several levels of government, the same procedure can look different in different parts of the country. // Wegen mehrerer Regierungsebenen kann dasselbe Verfahren in verschiedenen Landesteilen anders aussehen. // Birkaç yönetim kademesi nedeniyle aynı işlem ülkenin farklı yerlerinde farklı görünebilir.', 'nivoa vlasti'),
      s('Cijelo jutro sam išao od šaltera do šaltera zbog jednog pečata.', 'I spent the whole morning going from one counter to the next for a single stamp. // Ich lief den ganzen Morgen von Schalter zu Schalter wegen eines Stempels. // Tek bir mühür için bütün sabah gişeden gişeye koştum.', 'od šaltera do šaltera'),
    ],
    xa: 'r0 t1',
    x: [
      C('true_false', 'The Federation of BiH is divided into ten cantons. // Die Föderation BiH ist in zehn Kantone gegliedert. // Bosna-Hersek Federasyonu on kantona ayrılır.', ['true // richtig // doğru', 'false // falsch // yanlış'], 0),
      C('short_reading', 'Šta znači da ured pribavlja dokument „po službenoj dužnosti“?', ['da ga ured sam traži od druge institucije', 'da građanin mora platiti taksu', 'da dokument nije potreban'], 0, { p: 'Prema novijim propisima, organi uprave sve češće moraju sami pribaviti podatke koje već posjeduju druge institucije. Građanin tako ne mora ići od šaltera do šaltera, nego ured dokument pribavlja po službenoj dužnosti.' }),
      C('vocabulary_in_context', '„Papirologija“ je ___ izraz za birokratske obaveze.', ['razgovorni', 'pravni', 'pjesnički'], 0, { i: I3.reg3 }),
    ],
  },
  8: {
    i: 'Write a formal appeal against an (invented) decision. // Schreib eine formelle Berufung gegen einen (erfundenen) Bescheid. // (Uydurma) bir karara karşı resmî itiraz yazın.',
    v: [
      v('u zakonskom roku', 'phrase', 'within the statutory deadline // innerhalb der gesetzlichen Frist // yasal süre içinde', { reg: 'formal' }),
      v('predlažem da se', 'phrase', 'I move that|I request that (formal) // ich beantrage, dass // … edilmesini talep ederim', { reg: 'formal' }),
    ],
    s: [
      s('U zakonskom roku izjavljujem žalbu i predlažem da se rješenje poništi.', 'Within the statutory deadline I lodge an appeal and request that the decision be annulled. // Fristgerecht lege ich Berufung ein und beantrage die Aufhebung des Bescheids. // Yasal süre içinde itiraz ediyor ve kararın iptalini talep ediyorum.', 'U zakonskom roku'),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Write a formal appeal (180–230 words) against an invented decision rejecting your application (e.g. for a student grant, a parking permit or child benefit). Include: heading (to whom, through whom, case number), subject, legal remedy wording, the facts, the reason (pogrešno utvrđeno činjenično stanje / pogrešna primjena propisa), evidence attached, your request, date and signature. Mark it as invented. // Schreib eine formelle Berufung (180–230 Wörter) gegen einen erfundenen Bescheid. // Uydurma bir karara karşı resmî itiraz yazın (180–230 kelime).', 180, 230,
        'Općina „Zeleni Brijeg“ (izmišljena)\nputem Službe za društvene djelatnosti\nnadležnom drugostepenom organu\n\nBroj predmeta: 07-34-55/26\n\nPredmet: Žalba na rješenje od 3. 3. 2026. godine\n\nU zakonskom roku izjavljujem žalbu na navedeno rješenje, kojim je odbijen moj zahtjev za stipendiju za akademsku 2025/2026. godinu.\n\nRješenje pobijam zbog pogrešno utvrđenog činjeničnog stanja. U obrazloženju se navodi da prosjek mojih ocjena iznosi 7,9, dok je za stipendiju potreban prosjek od najmanje 8,0. Međutim, u vrijeme odlučivanja nije uzeta u obzir ocjena iz ispita položenog 20. 2. 2026., koja nije bila unesena u sistem fakulteta. S tom ocjenom moj prosjek iznosi 8,1.\n\nKao dokaz prilažem uvjerenje o položenim ispitima, izdato 10. 3. 2026. godine.\n\nS obzirom na navedeno, predlažem da se žalba uvaži, prvostepeno rješenje poništi i moj zahtjev ponovo razmotri.\n\nU Zelenom Brijegu, 12. 3. 2026.\n\nPodnosilac žalbe:\nTarik Mehmedović (izmišljena osoba)\n\nPrilog: uvjerenje o položenim ispitima',
        ck3('reg', 'formal', 'task', 'fic', 'len'), { rubric: ['task', 'structure', 'formality', 'grammar', 'spelling'] }),
      C('correct_sentence_selection', 'Which sentence states the request in an appeal? // Welcher Satz formuliert den Antrag? // Hangi cümle itirazdaki talebi ifade ediyor?', ['Predlažem da se žalba uvaži i rješenje poništi.', 'Molim vas da mi više ne šaljete pisma.', 'Rješenje je sramota.'], 0),
    ],
  },
  9: {
    i: 'Explain an administrative procedure clearly to someone new in the country. // Erkläre jemandem Neuem ein Verwaltungsverfahren. // Ülkeye yeni gelen birine bir idari işlemi açıklayın.',
    v: [
      v('prvi korak je', 'phrase', 'the first step is // der erste Schritt ist // ilk adım …', { id: 'prvi-korak-je-c1' }),
      v('nakon toga slijedi', 'phrase', 'after that comes // danach folgt // ardından … gelir'),
    ],
    s: [
      s('Prvi korak je podnošenje zahtjeva, a nakon toga slijedi čekanje na rješenje.', 'The first step is submitting the application, and after that comes waiting for the decision. // Der erste Schritt ist die Antragstellung, danach folgt das Warten auf den Bescheid. // İlk adım başvuruyu yapmak, ardından kararı beklemek gelir.', 'nakon toga slijedi'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Explain in 2 minutes, in plain Bosnian, how to appeal against an administrative decision: where to find the deadline, what the appeal should contain, through whom it is submitted, what happens next. Avoid nominal chains; use “prvi korak je”, “nakon toga”, “na kraju”. // Erkläre in 2 Minuten, wie man Berufung einlegt. // Bir karara nasıl itiraz edileceğini 2 dakikada açıklayın.', m: 'Ako niste zadovoljni rješenjem, možete se žaliti. Prvi korak je da pažljivo pročitate kraj rješenja, gdje piše pouka o pravnom lijeku. Tu ćete vidjeti koliko dana imate i kome se žalba šalje. Rok obično počinje teći od dana kad ste rješenje primili. Nakon toga napišete žalbu: navedete broj predmeta, šta tačno osporavate i zašto, i priložite dokaze. Žalba se najčešće predaje preko istog ureda koji je donio rješenje. Na kraju, drugostepeni organ odlučuje da li ćete dobiti pravo. Ako vam je teško, potražite besplatnu pravnu pomoć.' }, { rubric: ['task', 'clarity', 'structure', 'grammar'] }),
      C('scenario_decision', 'A newcomer asks whether they can appeal by phone. What do you answer? // Kann man telefonisch Berufung einlegen? // Telefonla itiraz edilebilir mi?', ['Ne, žalba se predaje pismeno, a način i rok piše u pouci o pravnom lijeku.', 'Da, samo nazovite šefa.', 'Žalba nikad ne pomaže.'], 0),
    ],
  },
  10: {
    i: 'Review: administrative vocabulary, formulaic openings, se-passive in decisions. // Wiederholung: Amtswortschatz, Formeln, se-Passiv. // Tekrar: idari kelimeler, kalıplar, se-edilgen.',
    r: '*', xm: 6,
    s: [
      s('Odbacuje se zahtjev jer nije podnesen u zakonskom roku.', 'The application is dismissed because it was not submitted within the statutory deadline. // Der Antrag wird verworfen, da er nicht fristgerecht gestellt wurde. // Başvuru yasal süre içinde yapılmadığı için reddedilir.', 'Odbacuje se'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Dio rješenja koji objašnjava razloge odluke zove se ___.', ['obrazloženje', 'dispozitiv', 'dostava'], 0),
      I('sentence_transformation', 'Official style: “Poništili smo rješenje.” → Rješenje … // Amtsstil: // Resmî üslup:', 'Rješenje se poništava.'),
      C('antonym_selection', 'odobriti zahtjev ↔ ?', ['odbiti zahtjev', 'podnijeti zahtjev', 'primiti zahtjev'], 0, { i: I3.ant }),
      W('text_correction', 'Rewrite this note to a citizen in a polite, clear style (40–70 words): “Po izvršenom uvidu u spis predmeta utvrđeno je da dostava dokumentacije od strane stranke nije izvršena blagovremeno.” // Schreib die Notiz höflich und klar um. // Notu kibar ve açık biçimde yeniden yazın.', 40, 70, 'Poštovana gospođo Hodžić, pregledali smo Vaš predmet i vidjeli da potrebni dokumenti nisu stigli na vrijeme. Molimo Vas da ih dostavite što prije, najkasnije do petka, kako bismo mogli nastaviti postupak. Ako imate pitanja, slobodno nas nazovite.', ck3('Plain language, polite Vi. // Einfache Sprache, höfliches Vi. // Sade dil, kibar Vi.', 'len'), { rubric: ['task', 'clarity', 'formality'] }),
    ],
  },
};
