// C1 c16 Pomirenje – Reconciliation and memory: pluperfect, complex subordination, sensitive language.
// Real facts are limited to established court findings; all testimonies, people and workshops are invented and marked.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Vocabulary of reconciliation and transitional justice: truth, justice, acknowledgement, denial, individual responsibility. // Wortschatz zu Versöhnung und Übergangsjustiz. // Uzlaşma ve geçiş dönemi adaleti kelimeleri.',
    r: 'pomirenje istina sjecanje svjedocanstvo odgovornost presuda',
    v: [
      n('tranzicijska pravda', 'f', null, 'transitional justice // die Übergangsjustiz // geçiş dönemi adaleti'),
      n('pravda', 'f', null, 'justice // die Gerechtigkeit // adalet'),
      n('priznanje', 'n', 'priznanja', 'acknowledgement|recognition // die Anerkennung // kabul|tanıma', { id: 'priznanje-c1' }),
      n('negiranje', 'n', null, 'denial // die Leugnung // inkâr'),
      n('revizionizam', 'm', null, '(historical) revisionism // der Revisionismus // revizyonizm'),
      v('individualna odgovornost', 'phrase', 'individual responsibility // die individuelle Verantwortung // bireysel sorumluluk'),
      v('kolektivna krivica', 'phrase', 'collective guilt // die Kollektivschuld // kolektif suçluluk|toplu suçluluk'),
      n('preživjeli', 'm', 'preživjeli', 'survivor // der Überlebende // hayatta kalan', { n: 'Adjectival noun; f. preživjela. // Substantiviertes Adjektiv. // Sıfat kökenli isim.' }),
      n('posmrtni ostaci', 'm', null, 'mortal remains // die sterblichen Überreste // naaş|cenaze kalıntıları', { n: 'Plural only. // Nur Plural. // Yalnızca çoğul.' }),
      n('narativ', 'm', 'narativi', 'narrative // das Narrativ // anlatı', { id: 'narativ-c1' }),
    ],
    s: [
      s('Sudovi utvrđuju individualnu odgovornost, a ne kolektivnu krivicu.', 'Courts establish individual responsibility, not collective guilt. // Gerichte stellen individuelle Verantwortung fest, keine Kollektivschuld. // Mahkemeler kolektif suçu değil, bireysel sorumluluğu tespit eder.', 'individualnu odgovornost'),
      s('Za mnoge preživjele priznanje istine važnije je od bilo kakve kompenzacije.', 'For many survivors acknowledgement of the truth is more important than any compensation. // Für viele Überlebende ist die Anerkennung der Wahrheit wichtiger als jede Entschädigung. // Hayatta kalanların çoğu için gerçeğin kabulü her türlü tazminattan önemlidir.', 'priznanje'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['tranzicijska pravda', 'skup mjera za suočavanje s teškim kršenjima prava iz prošlosti'], ['negiranje', 'odbijanje da se prizna utvrđena činjenica'], ['individualna odgovornost', 'odgovornost konkretne osobe za konkretna djela'], ['narativ', 'način na koji neka grupa priča i tumači događaje']], { i: I3.def }),
      C('vocabulary_in_context', 'Sudske presude zasnivaju se na načelu ___, a ne kolektivne krivice.', ['individualne odgovornosti', 'revizionizma', 'negiranja'], 0),
      K('word_categorization', [['supports reconciliation // fördert Versöhnung // uzlaşmayı destekler', ['priznanje', 'pravda', 'dijalog']], ['hinders reconciliation // behindert Versöhnung // uzlaşmayı engeller', ['negiranje', 'revizionizam', 'kolektivna krivica']]]),
      C('antonym_selection', 'priznanje ↔ ?', ['negiranje', 'pravda', 'narativ'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an informational text on how the genocide in Srebrenica is remembered and how victims are identified. // Lies einen Sachtext über das Gedenken an den Völkermord in Srebrenica. // Srebrenitsa soykırımının nasıl anıldığına dair bilgilendirici bir metin okuyun.',
    r: 'genocid memorijal komemoracija mezarje nestali',
    v: [
      n('identifikacija', 'f', null, 'identification // die Identifizierung // kimlik tespiti'),
      n('DNK analiza', 'f', 'DNK analize', 'DNA analysis // die DNA-Analyse // DNA analizi'),
      n('kolektivna dženaza', 'f', null, 'collective funeral prayer and burial // das kollektive Totengebet // toplu cenaze namazı', { n: 'dženaza = Islamic funeral prayer. // dženaza = islamisches Totengebet. // dženaza = cenaze namazı.' }),
    ],
    rd: rd2('Sjećanje u Potočarima', 'article',
      'U julu 1995. godine u Srebrenici i okolini ubijeno je više od osam hiljada bošnjačkih muškaraca i dječaka. Međunarodni krivični tribunal za bivšu Jugoslaviju i Međunarodni sud pravde utvrdili su da je riječ o genocidu. Ovi zločini spadaju među najteže zločine počinjene u Evropi nakon Drugog svjetskog rata.\n\nMnoge žrtve nisu pronađene godinama, jer su njihovi posmrtni ostaci bili zakopani, a zatim premještani u više masovnih grobnica. Zahvaljujući DNK analizi, koju je razvila i provodila Međunarodna komisija za nestale osobe, hiljade žrtava su identificirane. Za porodice identifikacija znači mogućnost da se njihovi najmiliji dostojanstveno ukopaju – ponekad i nakon što su godinama čekale vijest.\n\nSvake godine 11. jula u Memorijalnom centru Srebrenica – Potočari održava se komemoracija, na kojoj se klanja kolektivna dženaza i ukopavaju posljednje identificirane žrtve. Generalna skupština Ujedinjenih nacija 2024. godine proglasila je 11. juli Međunarodnim danom sjećanja na genocid u Srebrenici.\n\nUprkos sudskim presudama, negiranje genocida i dalje je prisutno u dijelu javnog prostora, što preživjeli i porodice žrtava doživljavaju kao novu ranu. Mnogi istraživači tranzicijske pravde ističu da trajno pomirenje nije moguće bez priznanja utvrđenih činjenica – i da odgovornost uvijek ostaje individualna, a ne kolektivna.',
      [['masovna grobnica', 'mass grave // das Massengrab // toplu mezar'], ['najmiliji', 'loved ones // die Liebsten // en sevdikleri'], ['dostojanstveno', 'with dignity // würdevoll // onurlu bir şekilde'], ['ukopati', 'to bury // beerdigen // defnetmek'], ['rana', 'wound // die Wunde // yara']],
      [
        qi('Šta je glavna tema teksta?', ['sjećanje na genocid u Srebrenici, identifikacija žrtava i značaj priznanja', 'turizam u istočnoj Bosni', 'historija srednjovjekovne Srebrenice'], 0),
        qs('Koji sudovi su utvrdili da je riječ o genocidu?', ['MKSJ i Međunarodni sud pravde', 'samo općinski sud', 'nijedan sud'], 0),
        qm('Zašto je identifikacija žrtava bila teška?', ['ostaci su bili premještani u više masovnih grobnica', 'porodice nisu htjele identifikaciju', 'nije bilo nikakvih tragova'], 0),
        qt('Prema tekstu, odgovornost za zločine je kolektivna.', 1),
        qv('„Nova rana“ u posljednjem pasusu znači …', ['novu bol koju izaziva negiranje', 'fizičku povredu', 'novi zakon'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'činjenice i sudska kvalifikacija'], ['2. pasus', 'traženje i identifikacija žrtava'], ['3. pasus', 'komemoracija 11. jula'], ['4. pasus', 'negiranje i uslovi pomirenja']], { i: I3.head }),
      C('long_reading', 'Which statement reflects the text’s view on responsibility? // Welche Aussage entspricht dem Text? // Metnin sorumluluk görüşü hangisi?', ['Odgovornost je individualna, a pomirenje traži priznanje činjenica.', 'Za zločine su krivi svi pripadnici jednog naroda.', 'O prošlosti ne treba govoriti.'], 0),
    ],
  },
  3: {
    i: 'Complex past narration: pluperfect and layered subordinate clauses (pošto su bili …, nakon što je već bio …). // Komplexes Erzählen in der Vergangenheit. // Karmaşık geçmiş anlatımı.',
    v: [
      v('do tada već', 'phrase', 'by then already // bis dahin schon // o zamana kadar zaten'),
      v('tek što je bio', 'phrase', 'had hardly … when // kaum hatte … als // tam … mışken'),
    ],
    s: [
      s('Kada je stigla vijest, porodica je već bila izgubila svaku nadu.', 'When the news arrived, the family had already lost all hope. // Als die Nachricht kam, hatte die Familie schon alle Hoffnung verloren. // Haber geldiğinde aile çoktan tüm umudunu yitirmişti.', 'bila izgubila'),
      s('Pošto su bili napustili selo, dugo nisu znali šta se desilo s njihovim kućama.', 'Since they had left the village, for a long time they did not know what had happened to their houses. // Da sie das Dorf verlassen hatten … // Köyü terk etmiş olduklarından evlerine ne olduğunu uzun süre bilmediler.', 'bili napustili'),
    ],
    g: gn('bs-g-pluperfect', 'The pluperfect (bio/bila sam uradio/uradila; bijah uradio in literary style) marks an action completed before another past action, especially in testimony and historical narration where the order of events matters: Kada smo se vratili, kuća je već bila izgorjela. In everyday speech the perfect with već/prije toga often replaces it (Kada smo se vratili, kuća je već izgorjela). Combine with layered clauses: pošto/nakon što/tek što + pluperfect or perfect; kada je …, već je bio … . Avoid more than two levels of embedding in one sentence for clarity. // Plusquamperfekt (bio sam uradio) für Vorzeitigkeit in Zeugnissen und Geschichtserzählung; umgangssprachlich oft Perfekt + već; mit pošto/nakon što/tek što. // Miş’li geçmiş (bio sam uradio) önceki eylem için; tanıklık ve tarih anlatımında; günlük dilde perfekt + već; pošto/nakon što/tek što ile.',
      [['Tek što su bili sjeli za stol, neko je pokucao na vrata.', 'They had hardly sat down at the table when someone knocked on the door. // Kaum hatten sie sich gesetzt, klopfte jemand. // Masaya henüz oturmuşlardı ki biri kapıyı çaldı.']]),
    xa: 'o1 t0',
    x: [
      I('sentence_transformation', 'Pluperfect: “Kada smo stigli, autobus je otišao.” (it left before we arrived) → … je već bio … // Plusquamperfekt. // Miş’li geçmiş.', 'Kada smo stigli, autobus je već bio otišao.'),
      Z('multiple_blanks', 'Kada je počeo pisati knjigu, ___ je već ___ sva svjedočanstva.', ['bio :: bio,bi,biti', 'prikupio :: prikupio,prikupljao,prikupiti'], 'When he began writing the book, he had already collected all the testimonies. // Als er zu schreiben begann, hatte er schon alle Zeugnisse gesammelt. // Kitabı yazmaya başladığında tüm tanıklıkları zaten toplamıştı.'),
      O('sentence_ordering', 'Order the events chronologically. // Chronologisch ordnen. // Olayları kronolojik sıralayın.', 'Porodica je napustila grad. || Kuća je ostala prazna godinama. || Nakon rata porodica se vratila. || Kuću su obnovili uz pomoć komšija.'),
      C('tense_selection', '“Kad su vatrogasci stigli, požar se ___.” (the fire went out before)', ['već bio ugasio', 'bude ugasio', 'gasi'], 0),
    ],
  },
  4: {
    i: 'Listen to an (invented) oral-history archivist explaining how testimonies are collected ethically. // Hör eine (erfundene) Archivarin über ethische Zeitzeugeninterviews. // Uydurma bir sözlü tarih arşivcisini dinleyin.',
    v: [
      n('usmena historija', 'f', null, 'oral history // die Oral History // sözlü tarih'),
      n('retraumatizacija', 'f', null, 'retraumatisation // die Retraumatisierung // yeniden travmatize olma', { id: 'retraumatizacija' }),
      v('pravo na šutnju', 'phrase', 'right to remain silent (here: not to speak about something) // das Recht zu schweigen // susma hakkı'),
    ],
    s: [
      s('Svaki sagovornik ima pravo na šutnju i pravo da prekine razgovor.', 'Every interviewee has the right to remain silent and to stop the conversation. // Jeder Gesprächspartner hat das Recht zu schweigen und abzubrechen. // Her görüşmecinin susma ve görüşmeyi kesme hakkı vardır.', 'pravo na šutnju'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the archivist’s first rule? // Erste Regel der Archivarin? // Arşivcinin ilk kuralı?', ['the person decides what, when and how much to tell // die Person entscheidet, was und wie viel // kişi ne, ne zaman ve ne kadar anlatacağına karar verir', 'record everything without asking // alles ohne Fragen aufnehmen // sormadan her şeyi kaydetmek', 'publish immediately // sofort veröffentlichen // hemen yayımlamak'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor s arhivistkinjom jednog projekta usmene historije. – Prvo pravilo je jednostavno: osoba sama odlučuje šta će, kada i koliko ispričati. Mi ne postavljamo sugestivna pitanja i ne tražimo detalje koje neko ne želi dijeliti. Prije snimanja svako potpisuje pristanak i može ga kasnije povući. Važno je i izbjeći retraumatizaciju: zato razgovori nisu predugi, a na kraju uvijek pitamo kako se sagovornik osjeća i nudimo kontakt psihologa. Pokazalo se da ljudi koji su godinama bili šutjeli ponekad progovore tek kad osjete da ih niko ne požuruje.' }),
      M('listen_match', [['prije snimanja', 'potpisuje se pristanak'], ['tokom razgovora', 'nema sugestivnih pitanja'], ['na kraju', 'pita se kako se osoba osjeća'], ['kasnije', 'pristanak se može povući']], { i: LISTEN, a: 'Prije snimanja potpisuje se pristanak. Tokom razgovora nema sugestivnih pitanja. Na kraju se pita kako se osoba osjeća. Pristanak se kasnije može povući.' }),
      C('speaker_intention', 'What does the last sentence suggest? // Was legt der letzte Satz nahe? // Son cümle neyi ima ediyor?', ['patience and safety make people speak // Geduld und Sicherheit helfen // sabır ve güven insanları konuşturur', 'people lie in interviews // Leute lügen // insanlar yalan söyler', 'interviews must be fast // schnell sein // görüşmeler hızlı olmalı'], 0, { a: 'Pokazalo se da ljudi koji su godinama bili šutjeli ponekad progovore tek kad osjete da ih niko ne požuruje.' }),
      I('listen_type', I3.listen, 'Osoba sama odlučuje šta će ispričati.', { a: 'Osoba sama odlučuje šta će ispričati.' }),
    ],
  },
  5: {
    i: 'Sensitive language: precise, person-centred and non-generalising expressions (žrtve, preživjeli, porodice nestalih; avoiding collective labels). // Sensible Sprache. // Hassas dil.',
    v: [
      v('porodice nestalih', 'phrase', 'families of the missing // die Angehörigen der Vermissten // kayıpların aileleri'),
      v('relativizirati', 'verb', 'to relativise|downplay // relativieren // göreceleştirmek|önemsizleştirmek'),
      v('dostojanstvo žrtava', 'phrase', 'the dignity of the victims // die Würde der Opfer // kurbanların onuru'),
    ],
    s: [
      s('Govoriti o zločinima ne znači relativizirati patnju bilo koje žrtve.', 'Speaking about crimes does not mean downplaying the suffering of any victim. // Über Verbrechen zu sprechen heißt nicht, Leid zu relativieren. // Suçlardan söz etmek herhangi bir kurbanın acısını önemsizleştirmek demek değildir.', 'relativizirati'),
      s('Porodice nestalih traže da se poštuje dostojanstvo žrtava.', 'The families of the missing ask that the dignity of the victims be respected. // Die Angehörigen der Vermissten fordern, die Würde der Opfer zu achten. // Kayıpların aileleri kurbanların onuruna saygı gösterilmesini istiyor.', 'dostojanstvo žrtava'),
    ],
    g: gn('bs-g-complex-subordination', 'Sensitive topics demand precise syntax: name the agent where it is established (Zločine su počinile …, prema presudi …), avoid collective subjects (not “Oni su nas …” but “pripadnici jedinica koji su osuđeni …”), use attributive relative clauses to specify (žrtve koje su identificirane do danas …). Concessive and restrictive clauses balance statements without relativising: Iako su patile sve zajednice, to ne umanjuje činjenicu da … ; Koliko god bilo teško, … . Avoid “ali” after acknowledging a crime when it sounds like an excuse. // Sensible Themen: Täter benennen, wo festgestellt; keine Kollektivsubjekte; präzisierende Relativsätze; Konzessivsätze ohne Relativierung; kein entschuldigendes „ali“. // Hassas konular: tespit edilmiş faili belirtin; toplu özne kullanmayın; belirtici ilgi cümleleri; göreceleştirmeyen ödünleme; özür gibi duran “ali”den kaçının.',
      [['Činjenica da su patile i druge zajednice ne umanjuje težinu ovog zločina.', 'The fact that other communities also suffered does not lessen the gravity of this crime. // Dass auch andere litten, mindert die Schwere dieses Verbrechens nicht. // Diğer toplulukların da acı çekmiş olması bu suçun ağırlığını azaltmaz.']]),
    xa: 'o0 t1',
    x: [
      C('correct_sentence_selection', 'Which is the most precise and responsible formulation? // Welche Formulierung ist am präzisesten? // En kesin ve sorumlu ifade hangisi?', ['Za zločin su pravosnažno osuđeni pripadnici određenih jedinica.', 'Oni su svi krivi.', 'Svi su tada bili isti.'], 0),
      K('word_categorization', [['person-centred // personenzentriert // kişi odaklı', ['porodice nestalih', 'preživjeli', 'dostojanstvo žrtava']], ['generalising – avoid // verallgemeinernd // genelleyici – kaçının', ['svi oni', 'takvi su to ljudi', 'cijeli narod je kriv']]]),
      I('sentence_transformation', 'Replace the excuse-like “ali”: “Zločin je bio strašan, ali i drugi su patili.” → Iako …, to ne … // Umformulieren. // Yeniden yazın.', 'Iako su patili i drugi, to ne umanjuje težinu zločina.|Iako su i drugi patili, to ne umanjuje težinu zločina.'),
      Z('fill_blank', 'Žrtve ___ su identificirane do danas ukopane su u memorijalnom centru.', ['koje :: koje,koji,što'], 'The victims who have been identified to date are buried at the memorial centre. // Die bislang identifizierten Opfer … // Bugüne kadar kimliği belirlenen kurbanlar …'),
    ],
  },
  6: {
    i: 'A dialogue workshop between young people from different towns (invented). // Ein Dialogworkshop (erfunden). // Bir diyalog atölyesi (uydurma).',
    v: [
      v('aktivno slušanje', 'phrase', 'active listening // das aktive Zuhören // aktif dinleme'),
      n('sigurni prostor', 'm', null, 'safe space // der geschützte Raum // güvenli alan'),
    ],
    d: dl('Radionica // Der Workshop // Atölye', 'An invented workshop: facilitator Jasmina with participants Adnan, Ivana and Nemanja. // Erfundener Workshop mit Moderatorin Jasmina. // Uydurma atölye: kolaylaştırıcı Jasmina.', [
      ['Jasmina', 'Dogovorili smo pravila: govorimo u svoje ime, ne prekidamo i ne generalizujemo. Ovo je sigurni prostor.', 'We agreed on the rules: we speak for ourselves, don’t interrupt and don’t generalise. This is a safe space. // Regeln: in eigenem Namen sprechen, nicht unterbrechen, nicht verallgemeinern. // Kurallar: kendi adımıza konuşuruz, sözü kesmeyiz, genelleme yapmayız. Burası güvenli bir alan.'],
      ['Adnan', 'Moj djed je nestao u ratu. Pronašli su ga tek nakon dvanaest godina. Ne tražim da iko osjeća krivicu, tražim da se zna istina.', 'My grandfather went missing in the war. He was found only after twelve years. I’m not asking anyone to feel guilty, I’m asking for the truth to be known. // Mein Großvater wurde vermisst … Ich will keine Schuld, sondern Wahrheit. // Dedem savaşta kayboldu. Ancak on iki yıl sonra bulundu. Kimsenin suçluluk duymasını değil, gerçeğin bilinmesini istiyorum.'],
      ['Ivana', 'Hvala ti što si to podijelio. U mojoj porodici se o ratu nikad nije govorilo, pa sam mnogo toga čula prvi put tek na fakultetu.', 'Thank you for sharing that. In my family the war was never talked about, so I heard a lot for the first time only at university. // Danke fürs Teilen. Bei uns wurde nie über den Krieg gesprochen … // Paylaştığın için teşekkürler. Ailemde savaştan hiç bahsedilmezdi …'],
      ['Nemanja', 'Kod nas je isto. Ponekad mi je teško slušati, ali mislim da je šutnja još gora.', 'It’s the same with us. Sometimes it’s hard for me to listen, but I think silence is even worse. // Bei uns auch. Manchmal ist es schwer zuzuhören, aber Schweigen ist schlimmer. // Bizde de aynı. Bazen dinlemek zor ama bence sessizlik daha kötü.'],
      ['Jasmina', 'Primjećujem da svi govorite o šutnji. Šta bi vam pomoglo da o ovome razgovarate i izvan ove sobe?', 'I notice that you all talk about silence. What would help you talk about this outside this room too? // Ihr sprecht alle über Schweigen. Was würde helfen, auch draußen darüber zu reden? // Hepinizin sessizlikten söz ettiğini fark ediyorum. Bu konuyu bu odanın dışında da konuşmanıza ne yardımcı olur?'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Adnan ask for? // Was wünscht sich Adnan? // Adnan ne istiyor?', ['that the truth be known, not that others feel guilty // Wahrheit, keine Schuld // başkalarının suçluluk duyması değil, gerçeğin bilinmesi', 'revenge // Rache // intikam', 'money // Geld // para'], 0),
      C('speaker_intention', 'What does Jasmina do in her last line? // Was tut Jasmina zuletzt? // Jasmina son repliğinde ne yapıyor?', ['reflects a common theme and asks an open question // spiegelt ein Thema und fragt offen // ortak bir temayı yansıtıp açık soru soruyor', 'ends the workshop // beendet den Workshop // atölyeyi bitiriyor', 'takes sides // ergreift Partei // taraf tutuyor'], 0),
      R('guided_conversation', 'You are a participant. React with active listening to someone’s story, then share your own perspective in your own name. // Reagiere mit aktivem Zuhören. // Aktif dinlemeyle tepki verin.', [
        ['Učesnica', 'Moja majka i danas ne može proći pored stare škole bez suza.', 'My mother still can’t walk past the old school without tears. // Meine Mutter kann bis heute nicht an der alten Schule vorbeigehen, ohne zu weinen. // Annem bugün bile eski okulun önünden ağlamadan geçemiyor.'],
        ['Ti', '…', { o: ['Hvala ti što to dijeliš. Mogu samo zamisliti koliko joj je teško.', 'Pa dobro, prošlo je trideset godina.', 'I mojoj je bilo gore.'], c: 0 }],
        ['Učesnica', 'A kako se kod vas o tome govori?', 'And how do people talk about it in your family? // Und wie spricht man bei euch darüber? // Sizin evde bu konuda nasıl konuşulur?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: cultures of remembrance in BiH and the region. // Kultur: Erinnerungskulturen. // Kültür: anma kültürleri.',
    v: [
      n('kultura sjećanja', 'f', null, 'culture of remembrance // die Erinnerungskultur // anma kültürü'),
      v('suočavanje s prošlošću', 'phrase', 'coming to terms with the past // die Vergangenheitsbewältigung // geçmişle yüzleşme'),
    ],
    c: 'In Bosnia and Herzegovina remembrance of the 1992–1995 war takes many forms: official commemorations, memorial centres and plaques, documentation centres, school programmes, art projects and family rituals. Different communities often commemorate different dates and places, and the meaning of some events is contested in politics and the media – which can make shared remembrance difficult. Courts – the ICTY in The Hague and domestic courts – have established many facts and individual responsibilities. Civil-society initiatives across the region collect testimonies, document victims of all backgrounds and organise encounters between young people. Researchers of transitional justice often stress three elements: acknowledgement of established facts, empathy for all victims, and the rejection of collective guilt. (General description; specific initiatives and their status to be checked by a reviewer.) // In BiH wird an den Krieg 1992–1995 auf vielfältige Weise erinnert: offizielle Gedenkfeiern, Gedenkstätten, Dokumentationszentren, Schulprogramme, Kunstprojekte, Familienrituale. Verschiedene Gemeinschaften gedenken oft an unterschiedlichen Daten und Orten, und die Deutung einiger Ereignisse ist politisch umstritten. Gerichte – der ICTY in Den Haag und nationale Gerichte – haben viele Fakten und individuelle Verantwortlichkeiten festgestellt. Zivilgesellschaftliche Initiativen sammeln Zeugnisse, dokumentieren Opfer aller Herkunft und bringen junge Menschen zusammen. Forschende betonen: Anerkennung festgestellter Fakten, Empathie für alle Opfer, Ablehnung von Kollektivschuld. (Zu prüfen.) // Bosna-Hersek’te 1992–1995 savaşı pek çok biçimde anılır: resmî anmalar, anıt merkezleri, belgeleme merkezleri, okul programları, sanat projeleri ve aile ritüelleri. Farklı topluluklar çoğu zaman farklı tarih ve yerleri anar; bazı olayların anlamı siyasette ve medyada tartışmalıdır. Mahkemeler – Lahey’deki ICTY ve yerel mahkemeler – birçok olguyu ve bireysel sorumluluğu tespit etmiştir. Sivil toplum girişimleri tanıklıklar toplar, her kökenden kurbanları belgeler ve gençleri bir araya getirir. Araştırmacılar üç unsura vurgu yapar: tespit edilmiş olguların kabulü, tüm kurbanlara empati ve kolektif suçun reddi. (Kontrol edilmelidir.)',
    s: [
      s('Suočavanje s prošlošću nije jednokratan čin, nego dug proces.', 'Coming to terms with the past is not a one-off act but a long process. // Vergangenheitsbewältigung ist kein einmaliger Akt, sondern ein langer Prozess. // Geçmişle yüzleşme tek seferlik bir eylem değil, uzun bir süreçtir.', 'Suočavanje s prošlošću'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'Which three elements do researchers stress? // Welche drei Elemente? // Araştırmacılar hangi üç unsuru vurguluyor?', ['acknowledgement, empathy for all victims, rejection of collective guilt // Anerkennung, Empathie, keine Kollektivschuld // kabul, tüm kurbanlara empati, kolektif suçun reddi', 'forgetting, silence, separation // Vergessen, Schweigen, Trennung // unutma, sessizlik, ayrılık', 'money, laws, borders // Geld, Gesetze, Grenzen // para, yasalar, sınırlar'], 0),
      C('true_false', 'According to the note, all communities commemorate the same dates. // Alle gedenken an denselben Daten. // Tüm topluluklar aynı tarihleri anıyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      W('open_question', 'How is a difficult past remembered in your country? What helps or hinders dialogue? (80–110 words) // Wie erinnert man in deinem Land an eine schwierige Vergangenheit? // Ülkenizde zor bir geçmiş nasıl anılıyor?', 80, 110, 'U Njemačkoj je kultura sjećanja na Holokaust dio školskog programa, a u mnogim gradovima postoje „kamenčići spoticanja“ ispred kuća u kojima su živjele žrtve. Čini mi se da pomaže to što su činjenice utvrđene i široko prihvaćene, pa se rasprava vodi o tome kako pamtiti, a ne da li se nešto desilo. S druge strane, neki mladi kažu da se o tome govori ritualno i bez emocija. Mislim da najviše pomažu lične priče i susreti.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a reflective essay (250–300 words): “Može li se pomiriti bez istine?” // Reflektierender Essay. // Düşünsel deneme.',
    r: 'namece-se-pitanje',
    v: [
      v('s jedne strane … s druge strane', 'phrase', 'on the one hand … on the other // einerseits … andererseits // bir yandan … öte yandan', { id: 's-jedne-strane-c1' }),
    ],
    s: [
      s('Nameće se pitanje može li se graditi budućnost ako se prošlost prešućuje.', 'The question arises whether a future can be built if the past is hushed up. // Es stellt sich die Frage, ob man Zukunft bauen kann, wenn man die Vergangenheit verschweigt. // Geçmiş örtbas edilirse bir gelecek inşa edilebilir mi sorusu akla geliyor.', 'Nameće se pitanje'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a reflective essay (250–300 words): “Može li se pomiriti bez istine?” Define reconciliation, discuss at least two perspectives, use the pluperfect at least once and concessive structures, avoid generalisations about groups, and conclude with your position. // Reflektierender Essay (250–300 Wörter). // Düşünsel deneme yazın (250–300 kelime).', 250, 300,
        'Može li se pomiriti bez istine?\n\nPomirenje se često shvata kao trenutak u kojem se dvije strane rukuju i „okrenu novu stranicu“. Ipak, iskustva društava koja su prošla kroz rat pokazuju da je riječ o dugom procesu, koji uključuje istinu, pravdu, priznanje i empatiju.\n\nS jedne strane, neki smatraju da bi bilo bolje ostaviti prošlost iza sebe. Prema tom mišljenju, stalno vraćanje na bolne događaje održava podjele, a mlade generacije opterećuje teretom koji nisu same stvorile. Ma koliko taj argument zvučao pragmatično, on zanemaruje iskustvo preživjelih. Za porodicu koja je godinama tražila posmrtne ostatke svojih najmilijih, „okretanje nove stranice“ može značiti da se njihova patnja ne priznaje.\n\nS druge strane, istina sama po sebi ne garantuje pomirenje. Sudovi su utvrdili mnoge činjenice, ali one se u javnosti i dalje različito tumače, pa čak i negiraju. Kada je Međunarodni tribunal završio rad, mnogi su se bili nadali da će presude okončati rasprave – što se, nažalost, nije desilo.\n\nZato smatram da pomirenje bez istine nije moguće, ali da istina nije dovoljna. Potrebno je i nešto što nijedan sud ne može propisati: spremnost da se sasluša patnja drugih, bez relativiziranja i bez kolektivnog okrivljavanja. Odgovornost je uvijek individualna, ali je odgovornost za sjećanje zajednička.\n\nMožda pomirenje ne počinje velikim gestama, nego malim razgovorima u kojima se neko po prvi put usudi reći: „Vjerujem ti.“',
        ck3('Balanced perspectives; no collective labels; pluperfect and concession. // Ausgewogen; keine Kollektivbegriffe. // Dengeli; toplu etiket yok.', 'bal', 'counter', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Moderate a sensitive discussion: set rules, de-escalate, rephrase, keep balance. // Eine sensible Diskussion moderieren. // Hassas bir tartışmayı yönetin.',
    v: [
      v('ako sam dobro razumjela', 'phrase', 'if I understood correctly // wenn ich richtig verstanden habe // doğru anladıysam'),
      v('vratimo se na pravila', 'phrase', 'let’s return to our rules // kommen wir zu unseren Regeln zurück // kurallarımıza dönelim'),
    ],
    s: [
      s('Ako sam dobro razumjela, vama je najvažnije da se priča vaše porodice ne zaboravi.', 'If I understood correctly, what matters most to you is that your family’s story is not forgotten. // Wenn ich richtig verstanden habe … // Doğru anladıysam sizin için en önemlisi ailenizin hikâyesinin unutulmaması.', 'Ako sam dobro razumjela'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'You moderate a discussion. One participant generalises about a whole group; another becomes upset. De-escalate, rephrase and return to the rules. // Moderiere: Verallgemeinerung, Aufregung. // Tartışmayı yönetin: genelleme ve öfke.', [
        ['Učesnik 1', 'Ma svi su oni isti, nikad se neće promijeniti!', 'Oh, they’re all the same, they’ll never change! // Die sind doch alle gleich! // Hepsi aynı, asla değişmeyecekler!'],
        ['Ti', '…', { o: ['Razumijem da ste ljuti. Ali dogovorili smo da govorimo u svoje ime i ne generalizujemo. Možete li reći šta vi lično ste doživjeli?', 'Tačno, svi su isti.', 'Izađite napolje.'], c: 0 }],
        ['Učesnica 2', 'Ovo me jako vrijeđa, ja nisam takva!', 'This offends me a lot, I’m not like that! // Das verletzt mich! // Bu beni çok kırıyor, ben öyle değilim!'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'A participant falls silent after telling a painful story. You say: // Ein Teilnehmer verstummt. // Bir katılımcı susuyor.', ['Hvala vam što ste ovo podijelili. Uzmite vremena koliko vam treba.', 'Hajde, nastavite, nemamo vremena.', 'Sljedeći!'], 0),
    ],
  },
  10: {
    i: 'Review: reconciliation vocabulary, pluperfect, sensitive language. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Kada su posmrtni ostaci identificirani, porodica je već bila čekala dvadeset godina.', 'When the remains were identified, the family had already been waiting for twenty years. // Als die Überreste identifiziert wurden, hatte die Familie schon zwanzig Jahre gewartet. // Kalıntıların kimliği belirlendiğinde aile yirmi yıldır bekliyordu.', 'bila čekala'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Odbijanje da se prizna sudski utvrđena činjenica zove se ___.', ['negiranje', 'priznanje', 'pravda'], 0),
      Z('fill_blank', 'Kada smo stigli, sastanak je već ___ završio.', ['bio :: bio,bi,biti'], 'When we arrived, the meeting had already ended. // Als wir ankamen, war die Sitzung schon zu Ende. // Vardığımızda toplantı çoktan bitmişti.'),
      C('correct_sentence_selection', 'Which avoids collective guilt? // Was vermeidet Kollektivschuld? // Hangisi kolektif suçtan kaçınıyor?', ['Za zločine su odgovorni pojedinci koji su ih počinili i naredili.', 'Za zločine je kriv cijeli jedan narod.', 'Svi su podjednako krivi.'], 0),
      I('translate_sentence', 'Translate: “Acknowledgement of the truth is a condition for reconciliation.” // Übersetze. // Çevirin.', 'Priznanje istine je uslov za pomirenje.|Priznanje istine uslov je pomirenja.|Priznanje istine je preduslov za pomirenje.'),
      C('reverse_translation', '“transitional justice”', ['tranzicijska pravda', 'kolektivna krivica', 'usmena historija'], 0),
    ],
  },
};
