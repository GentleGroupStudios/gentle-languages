const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c08 — Hitabet ve Söylev (rhetorical-devices). Graduation speech, student-council campaign and examples are fictional; the reading is a commentary on Atatürk's Gençliğe Hitabe with a short quotation (check wording – REVIEW_NOTES).
const ch = {
  1: {
    i: 'Rhetoric vocabulary: speech, oration, rhetorical question, tricolon, enthusiasm, slogan, address, persuasive power. // Wortschatz der Rhetorik. // Vokabular retorike.',
    r: 'hitabet hatip retorik ikna-etmek dinleyici',
    v: [
      n('söylev', 'speech|address (formal) // die Rede|Ansprache // govor|obraćanje'),
      n('nutuk', 'oration|(coll.) lecture // die Rede; (ugs.) Standpauke // govor; (kol.) prodika'),
      ph('retorik soru', 'rhetorical question // die rhetorische Frage // retoričko pitanje'),
      n('üçleme', 'triad|rule of three|trilogy // die Dreierfigur|Trilogie // trijada|trilogija'),
      n('coşku', 'enthusiasm|fervour // die Begeisterung // oduševljenje|zanos'),
      n('slogan', 'slogan // der Slogan // slogan'),
      n('sesleniş', 'address|appeal (to an audience) // die Anrede|der Appell // obraćanje|apel'),
      ph('ikna gücü', 'persuasive power // die Überzeugungskraft // moć uvjeravanja'),
    ],
    s: [
      s('Başkan, açılışta kısa ama etkili bir söylev verdi.', 'The president gave a short but effective speech at the opening. // Eine kurze, wirkungsvolle Rede. // Predsjednik je na otvaranju održao kratak, ali efektan govor.', 'söylev'),
      s('Babam yine bana uzun bir nutuk çekti.', 'My father gave me a long lecture again. // Mein Vater hielt mir wieder eine Standpauke. // Otac mi je opet održao dugu prodiku.', 'nutuk'),
      s('"Kim bunu istemez ki?" sorusu, cevap beklemeyen bir retorik sorudur.', '"Who wouldn\'t want this?" is a rhetorical question that expects no answer. // Eine rhetorische Frage. // „Ko to ne bi htio?“ je retoričko pitanje koje ne očekuje odgovor.', 'retorik sorudur'),
      s('İyi konuşmacılar fikirlerini çoğu zaman bir üçlemeyle sunar.', 'Good speakers often present their ideas as a tricolon. // Gute Redner nutzen Dreierfiguren. // Dobri govornici svoje ideje često iznose u trojkama.', 'üçlemeyle'),
      s('Stadyumu dolduran coşku, ekranlardan bile hissediliyordu.', 'The enthusiasm filling the stadium could be felt even through the screens. // Die Begeisterung spürte man sogar am Bildschirm. // Oduševljenje koje je ispunilo stadion osjećalo se čak i preko ekrana.', 'coşku'),
      s('Kampanyanın sloganı kısa, akılda kalıcı ve olumlu olmalı.', 'The campaign slogan should be short, memorable and positive. // Der Slogan soll kurz und einprägsam sein. // Slogan kampanje treba biti kratak, pamtljiv i pozitivan.', 'sloganı'),
      s('Konuşmasına gençlere içten bir sesleniş ile başladı.', 'She began her speech with a heartfelt address to young people. // Sie begann mit einem Appell an die Jugend. // Govor je počela iskrenim obraćanjem mladima.', 'sesleniş'),
      s('Bir konuşmanın ikna gücü, yalnızca sözlerden değil, ses tonundan da gelir.', 'A speech\'s persuasive power comes not only from the words but also from the tone of voice. // Überzeugungskraft kommt auch vom Tonfall. // Moć uvjeravanja govora ne dolazi samo od riječi, nego i od tona glasa.', 'ikna gücü'),
    ],
    x: [
      M('word_matching', [['söylev', 'speech // Rede // govor'], ['retorik soru', 'rhetorical question // rhetorische Frage // retoričko pitanje'], ['üçleme', 'rule of three // Dreierfigur // trijada'], ['coşku', 'enthusiasm // Begeisterung // oduševljenje'], ['ikna gücü', 'persuasive power // Überzeugungskraft // moć uvjeravanja']]),
      C('mc_comprehension', '"Annem bana yine nutuk attı." Here "nutuk" means… // Hier bedeutet „nutuk“ … // Ovdje „nutuk“ znači…', ['a long, preachy lecture // eine Standpauke // duga prodika', 'a historical speech // eine historische Rede // historijski govor', 'a poem // ein Gedicht // pjesma'], 0),
      K('word_categorization', [['what a speaker says // was gesagt wird // šta govornik kaže', ['retorik soru', 'üçleme', 'slogan']], ['effect on listeners // Wirkung // učinak', ['coşku', 'ikna gücü']]]),
      C('vocabulary_in_context', 'Seçim kampanyasının ___ "Birlikte daha güçlüyüz!" idi.', ['sloganı', 'nutku', 'coşkusu'], 0),
      I('vocabulary_recall', 'Turkish for "rhetorical question"? // Türkisch für „rhetorische Frage“? // Turski za „retoričko pitanje“?', 'retorik soru|istifham'),
    ],
  },
  2: {
    i: 'Reading: a commentary on Atatürk\'s "Address to the Youth" (Gençliğe Hitabe, 1927) – its context, language and rhetoric; only the opening is quoted. // Lesen: ein Kommentar zur „Ansprache an die Jugend“. // Čitanje: komentar „Obraćanja mladima“.',
    v: [
      n('istiklal', 'independence (Ottoman/formal) // die Unabhängigkeit // nezavisnost', { reg: 'formal', n: 'Modern synonym: bağımsızlık. // Heute: bağımsızlık. // Danas: bağımsızlık.' }),
      n('vazife', 'duty (Ottoman/formal) // die Pflicht // dužnost', { reg: 'formal', n: 'Modern synonym: görev. // Heute: görev. // Danas: görev.' }),
      v('ilelebet', 'adverb', 'forever|for all eternity // auf ewig // zauvijek', { reg: 'formal' }),
      n('emanet', 'something entrusted|trust|keeping // das anvertraute Gut // emanet|povjereno dobro'),
    ],
    s: [
      s('İstiklal kelimesi bugün daha çok marş ve cadde adlarında yaşıyor.', 'The word "istiklal" lives on today mostly in anthem and street names. // „istiklal“ lebt in Hymnen- und Straßennamen weiter. // Riječ „istiklal“ danas živi uglavnom u nazivima himne i ulica.', 'İstiklal'),
      s('Dedem "Vazifemi yaptım" demeyi çok severdi.', 'My grandfather loved to say "I did my duty". // Mein Großvater sagte gern „Ich habe meine Pflicht getan“. // Djed je volio reći „Obavio sam svoju dužnost“.', 'Vazifemi'),
      s('Eski metinlerde "ilelebet" kelimesine sıkça rastlanır.', 'The word "ilelebet" is often found in old texts. // In alten Texten oft zu finden. // U starim tekstovima često se nailazi na riječ „ilelebet“.', 'ilelebet'),
      s('Bu saat bana dedemden kalan bir emanet.', 'This watch is something entrusted to me, left by my grandfather. // Diese Uhr ist ein Erbstück meines Großvaters. // Ovaj sat mi je emanet od djeda.', 'emanet'),
    ],
    rd: rd('Gençliğe Hitabe üzerine', 'essay',
      'BİR METNİN DİLİ: GENÇLİĞE HİTABE ÜZERİNE\n\nGençliğe Hitabe, Mustafa Kemal Atatürk\'ün 1927\'de altı gün süren büyük konuşması Nutuk\'un sonunda yer alan kısa bir bölümdür. Türkiye\'de okullarda ezberletilen, resmî törenlerde okunan ve pek çok okulun duvarında asılı duran bu metin, ülkenin kolektif hafızasında özel bir yere sahiptir.\n\nMetin şu sözlerle başlar: "Ey Türk gençliği! Birinci vazifen, Türk istiklâlini, Türk Cumhuriyetini, ilelebet muhafaza ve müdafaa etmektir. Mevcudiyetinin ve istikbalinin yegâne temeli budur."\n\nBu kısa alıntı bile hitabetin pek çok aracını barındırır. Metin bir nida ile, doğrudan bir seslenişle açılır: "Ey Türk gençliği!" Dinleyiciye "siz" değil, tekil "sen" diye seslenilir; bu, bir kuşağı tek bir kişi gibi muhatap almanın, ona doğrudan sorumluluk yüklemenin yoludur. "Muhafaza ve müdafaa" gibi ses benzerliğine dayanan ikilemeler metne ritim kazandırır. Kelimelerin çoğu bugünkü okur için eskidir: vazife (görev), istiklâl (bağımsızlık), istikbal (gelecek), yegâne (tek). Bu nedenle okullarda metin genellikle sadeleştirilmiş bir açıklamayla birlikte okutulur.\n\nMetnin devamında, gençliğin en zor koşullarda bile bu görevi üstlenmesi gerektiği vurgulanır ve hitabe, gençliğin "damarlarındaki asil kan"da bulunan güce yapılan bir göndermeyle sona erer. Bu güçlü ve duygusal dil, metnin yazıldığı dönemin, yani yeni kurulmuş bir cumhuriyetin kendini savunma kaygısının izlerini taşır.\n\nBugün Gençliğe Hitabe, farklı kesimler tarafından farklı biçimlerde yorumlanmaktadır: Kimileri onu bağımsızlığın ve cumhuriyetin simgesi olarak görürken, kimileri metnin dilini ve tarihsel bağlamını tartışmaya açar. Hangi yorum benimsenirse benimsensin, metin, kısa ve yoğun bir söylevin bir toplumun hafızasında nasıl kalıcı bir yer edinebileceğinin çarpıcı bir örneğidir.',
      null,
      [
        q('main_idea', 'Bu yazının amacı nedir?', ['Gençliğe Hitabe\'nin bağlamını, dilini ve hitabet özelliklerini incelemek', 'Gençliğe Hitabe\'nin tamamını aktarmak', 'Nutuk\'un altı gününü ayrıntılı anlatmak'], 0),
        q('specific_information', 'Gençliğe Hitabe nerede yer alır?', ['1927\'deki Nutuk\'un sonunda', 'Bir okul kitabının başında', '1923\'te yazılan bir mektupta'], 0),
        q('mc_comprehension', 'Yazara göre metnin "sen" diye seslenmesinin etkisi nedir?', ['Bir kuşağı tek bir kişi gibi muhatap alarak ona doğrudan sorumluluk yükler', 'Metni daha kibar yapar', 'Metni daha uzun yapar'], 0),
        q('contextual_vocabulary', '"İstikbal" kelimesinin bugünkü karşılığı nedir?', ['Gelecek', 'Bağımsızlık', 'Görev'], 0),
        q('mc_comprehension', 'Yazının son paragrafı metne nasıl yaklaşıyor?', ['Farklı yorumların varlığını kabul eden dengeli bir biçimde', 'Metni tamamen eleştirerek', 'Metni yasaklanması gereken bir metin olarak'], 0),
        q('true_false', 'Yazara göre metnin kelimelerinin çoğu bugünkü okur için kolaydır.', ['Doğru', 'Yanlış'], 1),
      ],
      [['muhafaza etmek', 'to preserve, protect // bewahren // čuvati'], ['müdafaa etmek', 'to defend // verteidigen // braniti'], ['mevcudiyet', 'existence // Existenz // postojanje'], ['istikbal', 'future // Zukunft // budućnost'], ['yegâne', 'sole, only // einzig // jedini'], ['muhatap almak', 'to address (someone) as interlocutor // ansprechen // obraćati se kome']]),
    x: [
      M('word_matching', [['vazife', 'görev'], ['istiklâl', 'bağımsızlık'], ['istikbal', 'gelecek'], ['yegâne', 'tek'], ['müdafaa', 'savunma']]),
      C('long_reading', 'Which rhetorical device does "muhafaza ve müdafaa" illustrate? // Welches Mittel zeigt „muhafaza ve müdafaa“? // Koje sredstvo ilustruje „muhafaza ve müdafaa“?', ['a sound-based pair that adds rhythm // ein klangliches Paar für Rhythmus // zvučni par koji daje ritam', 'a rhetorical question // eine rhetorische Frage // retoričko pitanje', 'a statistic // eine Statistik // statistiku'], 0),
      C('main_idea', 'What is the writer\'s attitude in the final paragraph? // Haltung des Autors? // Stav autora?', ['neutral: it notes different interpretations // neutral: verschiedene Deutungen // neutralan: navodi različita tumačenja', 'strongly negative // stark negativ // vrlo negativan', 'uninterested // desinteressiert // nezainteresovan'], 0),
      W('summarization', 'Summarise the commentary in 50–70 Turkish words, neutrally. // Fasse neutral zusammen. // Sažmi neutralno.', 50, 70, 'Yazı, Atatürk\'ün 1927\'deki Nutuk\'unun sonunda yer alan Gençliğe Hitabe\'yi inceliyor. Metnin okullarda ezberletildiğini ve törenlerde okunduğunu belirten yazar, nida ile açılan, gençliğe "sen" diye seslenen ve ses benzerliğine dayanan ikilemelerle ritim kazanan dilini çözümlüyor. Eskimiş kelimeler nedeniyle metin bugün açıklamalarla okunuyor. Yazar, metnin farklı biçimlerde yorumlandığını ve güçlü bir söylev örneği olduğunu vurguluyor.', ['context // Kontext // kontekst', 'language features // Sprachmerkmale // jezičke osobine', 'neutral tone // neutraler Ton // neutralan ton']),
    ],
  },
  3: {
    i: 'Grammar: rhetorical devices – repetition, rhetorical question, tricolon, antithesis, gradation – and the grammar that carries them. // Grammatik: rhetorische Mittel. // Gramatika: retorička sredstva.',
    v: [
      n('tekrir', 'repetition (rhetorical) // die Wiederholung (rhetorisch) // ponavljanje (retoričko)', { reg: 'technical' }),
      n('istifham', 'rhetorical question (classical term) // die rhetorische Frage // retoričko pitanje (klasični termin)', { reg: 'technical' }),
      n('nida', 'exclamation|apostrophe (figure) // der Ausruf // uzvik', { reg: 'technical' }),
      n('derecelendirme', 'gradation|climax // die Steigerung|Klimax // gradacija', { reg: 'technical' }),
    ],
    s: [
      s('Konuşmacı "Unutmayacağız" kelimesini tekrir ederek dinleyicileri etkiledi.', 'The speaker moved the audience by repeating the word "We will not forget". // Er wiederholte „Wir vergessen nicht“. // Govornik je ponavljajući riječ „Nećemo zaboraviti“ dirnuo slušaoce.', 'tekrir'),
      s('Şiirde istifham sanatı, okuru düşünmeye davet eder.', 'In poetry the rhetorical question invites the reader to think. // Die rhetorische Frage lädt zum Nachdenken ein. // U poeziji retoričko pitanje poziva čitaoca na razmišljanje.', 'istifham'),
      s('"Ey dağlar!" diye başlayan dize bir nida örneğidir.', 'The line beginning "O mountains!" is an example of apostrophe. // „O Berge!“ ist ein Ausruf. // Stih koji počinje sa „O planine!“ primjer je uzvika.', 'nida'),
      s('"Önce bir köy, sonra bir şehir, sonra bütün bir ülke" cümlesinde derecelendirme var.', 'There is gradation in "First a village, then a city, then a whole country". // Hier ist eine Steigerung. // U rečenici „Prvo selo, pa grad, pa cijela zemlja“ ima gradacije.', 'derecelendirme'),
    ],
    g: gn('tr-g-rhetorical-devices', 'Rhetoric = familiar grammar used for effect. 1) Address (nida/hitap): Ey …!, Sevgili …, Değerli …, Aziz … – singular "sen" for intimacy or solemnity, plural "siz" for respect. 2) Repetition and anaphora (tekrir): the same word or structure begins several sentences: Bu şehir bizim. Bu sokaklar bizim. 3) Rhetorical question (istifham): Bunu kim ister? – the expected answer is obvious; often followed by the speaker\'s own answer: Elbette hiç kimse! 4) Tricolon (üçleme): three parallel items, ideally the longest last: bilgiyle, emekle ve büyük bir sabırla. 5) Antithesis (tezat): Dün umutsuzduk, bugün umutluyuz. 6) Gradation (derecelendirme): Önce …, sonra …, sonunda … 7) Grammar: optative -AlIm (Elele verelim!), 3rd-person imperative -sIn (Bu karanlık son bulsun!), solemn -DIr (Gelecek gençlerindir), "ki" for suspense (Öyle bir gün gelecek ki…), inversion for emotion (Unutmayacağız bu günü!). 8) Recognise them when you are being persuaded – in ads, campaigns and opinion pieces. // Rhetorik = bekannte Grammatik mit Wirkung. 1) Anrede: Ey …!, Sevgili …, Değerli … – „sen“ für Nähe/Feierlichkeit, „siz“ für Respekt. 2) Anapher (tekrir). 3) Rhetorische Frage (istifham), oft mit eigener Antwort. 4) Dreierfigur (üçleme), das längste Glied zuletzt. 5) Antithese (tezat). 6) Klimax (derecelendirme). 7) Grammatik: -AlIm, -sIn, feierliches -DIr, „ki“, Inversion. 8) Erkennen, wenn man überzeugt werden soll. // Retorika = poznata gramatika upotrijebljena radi efekta. 1) Obraćanje: Ey …!, Sevgili …, Değerli … – „sen“ za prisnost/svečanost, „siz“ za poštovanje. 2) Anafora (tekrir). 3) Retoričko pitanje (istifham), često s vlastitim odgovorom. 4) Trojka (üçleme), najduži član na kraju. 5) Antiteza (tezat). 6) Gradacija (derecelendirme). 7) Gramatika: -AlIm, -sIn, svečano -DIr, „ki“, inverzija. 8) Prepoznati kad vas neko uvjerava.', [
      ['Biz bu şehri sevdik, bu şehri büyüttük, bu şehri yaşattık.', 'We loved this city, we made it grow, we kept it alive. // Wir liebten diese Stadt, ließen sie wachsen, hielten sie am Leben. // Voljeli smo ovaj grad, uzdigli smo ga, održali smo ga na životu.'],
      ['Susmak mı? Asla! Konuşacağız, soracağız, hesap soracağız.', 'Stay silent? Never! We will speak, we will ask, we will demand accountability. // Schweigen? Niemals! // Šutjeti? Nikada! Govorit ćemo, pitat ćemo, tražit ćemo odgovornost.'],
    ]),
    x: [
      I('sentence_transformation', 'Rewrite with anaphora (repeat "Bu okul"): Bu okul bize okumayı öğretti, düşünmeyi öğretti ve dostluğu öğretti. → … // Mit Anapher. // S anaforom.', 'Bu okul bize okumayı öğretti. Bu okul bize düşünmeyi öğretti. Bu okul bize dostluğu öğretti.|Bu okul bize okumayı öğretti, bu okul bize düşünmeyi öğretti, bu okul bize dostluğu öğretti.'),
      C('correct_sentence_selection', 'Which tricolon has the most effective order (longest item last)? // Welche Dreierfigur ist am wirkungsvollsten? // Koja trojka je najefektnija?', ['Bu başarıyı bilgiyle, emekle ve hiç bitmeyen bir sabırla kazandık.', 'Bu başarıyı hiç bitmeyen bir sabırla, emekle ve bilgiyle kazandık.', 'Bu başarıyı bilgiyle kazandık.'], 0),
      M('definition_matching', [['tezat', 'Dün karanlık, bugün aydınlık.'], ['derecelendirme', 'Önce bir ses, sonra bir koro, sonunda bir şehir.'], ['istifham', 'Kim istemez ki?'], ['nida', 'Ey arkadaşlar!']]),
      Z('fill_blank', 'Bu karanlık son ___! · Elele ___!', ['bulsun :: bulsun,buluyor,bulur', 'verelim :: verelim,veriyoruz,verdik']),
      C('scenario_decision', 'You are writing a technical report for a funding agency. Which device is appropriate? // Technischer Bericht. // Tehnički izvještaj.', ['none – use plain, factual sentences // keines – sachliche Sätze // nijedno – činjenične rečenice', 'rhetorical questions in every paragraph // rhetorische Fragen // retorička pitanja', '"Ey değerli fon kurumu!" // Anrede mit Ey // obraćanje s Ey'], 0),
    ],
  },
  4: {
    i: 'Listening: a (fictional) graduation speech by a student – spot the devices. // Hören: eine fiktive Abschlussrede. // Slušanje: izmišljeni govor na maturi.',
    v: [
      n('kep', 'mortarboard (graduation cap) // der Doktorhut|Absolventenhut // kapa za diplomiranje'),
      n('cübbe', 'gown|robe // die Robe|der Talar // toga'),
      ph('yol arkadaşı', 'travelling companion|companion on life\'s road // der Weggefährte // saputnik'),
    ],
    s: [
      s('Mezunlar törenin sonunda keplerini havaya fırlattı.', 'At the end of the ceremony the graduates threw their caps in the air. // Die Absolventen warfen ihre Hüte. // Diplomci su na kraju ceremonije bacili kape u zrak.', 'keplerini'),
      s('Kırmızı cübbeler içindeki öğrenciler sahneye tek tek çağrıldı.', 'The students in red gowns were called to the stage one by one. // Die Studenten in roten Talaren. // Studenti u crvenim togama pozivani su na binu jedan po jedan.', 'cübbeler'),
      s('Dört yıl boyunca bana yol arkadaşlığı yapan herkese teşekkür ederim.', 'I thank everyone who was my companion for four years. // Danke an alle Weggefährten. // Zahvaljujem svima koji su mi četiri godine bili saputnici.', 'yol arkadaşlığı'),
    ],
    x: [
      C('extended_listening', 'Which three things does the speaker say the school gave them? // Welche drei Dinge? // Koje tri stvari?', ['questions, friends and the courage to make mistakes // Fragen, Freunde, Mut zu Fehlern // pitanja, prijatelje i hrabrost za greške', 'money, a car and a job // Geld, Auto, Job // novac, auto i posao', 'grades, prizes and certificates // Noten, Preise, Urkunden // ocjene, nagrade i diplome'], 0, { a: '(Kurgusal bir mezuniyet konuşması.) Değerli hocalarımız, sevgili aileler ve dört yılın yol arkadaşları! Bugün bu cübbelerin içinde biraz garip hissettiğimizi itiraf edelim. Dört yıl önce bu salona ilk kez girdiğimizde ne biliyorduk? Neredeyse hiçbir şey! Bu okul bize üç şey verdi. Bu okul bize sorular verdi; cevaplardan daha değerli sorular. Bu okul bize dostlar verdi; sınav gecelerinde bir bardak çayı paylaşan dostlar. Ve bu okul bize hata yapma cesaretini verdi. Dün bir öğrenciydik, bugün mezunuz; yarın ise ne olacağımızı henüz bilmiyoruz. Ama şunu biliyoruz: Nereye gidersek gidelim, bu salonun sesi kulaklarımızda olacak. Şimdi keplerimizi havaya atmadan önce son bir söz: Sorularınızı asla kaybetmeyin!' }),
      K('word_categorization', [['tekrir / üçleme', ['Bu okul bize sorular verdi.', 'Bu okul bize dostlar verdi.']], ['istifham', ['Ne biliyorduk? Neredeyse hiçbir şey!']], ['tezat', ['Dün bir öğrenciydik, bugün mezunuz.']]], { a: 'Dört yıl önce ne biliyorduk? Neredeyse hiçbir şey! Bu okul bize sorular verdi. Bu okul bize dostlar verdi. Dün bir öğrenciydik, bugün mezunuz.' }),
      C('speaker_intention', 'Why does the speaker say "cevaplardan daha değerli sorular"? // Warum „wertvoller als Antworten“? // Zašto „vrjednija od odgovora“?', ['to praise curiosity over memorised knowledge // um Neugier zu loben // da pohvali znatiželju', 'to criticise teachers // um Lehrer zu kritisieren // da kritikuje nastavnike', 'to complain about exams // über Prüfungen klagen // da se žali na ispite'], 0, { a: 'Bu okul bize sorular verdi; cevaplardan daha değerli sorular.' }),
      Z('listen_complete', 'Nereye ___ ___, bu salonun sesi kulaklarımızda olacak.', ['gidersek :: gidersek,gidelim,gittik', 'gidelim :: gidelim,gidersek,gidiyoruz'], null, { a: 'Nereye gidersek gidelim, bu salonun sesi kulaklarımızda olacak.' }),
      I('dictation', 'Write the final appeal. // Schreib den Schlussappell. // Napiši završni poziv.', 'Sorularınızı asla kaybetmeyin!|Sorularınızı asla kaybetmeyin.', { a: 'Sorularınızı asla kaybetmeyin!' }),
    ],
  },
  5: {
    i: 'Writing: a speech script – opening hook, three-part body, devices in moderation, memorable close. // Schreiben: ein Redemanuskript. // Pisanje: tekst govora.',
    v: [
      ph('açılış cümlesi', 'opening sentence // der Eröffnungssatz // uvodna rečenica'),
      n('kapanış', 'closing|close // der Abschluss // završetak', { id: 'kapanis-konusma', n: 'Here: the closing part of a speech. // Hier: Redeschluss. // Ovdje: završetak govora.' }),
      ph('akılda kalmak', 'to stick in the mind // im Gedächtnis bleiben // ostati u sjećanju'),
    ],
    s: [
      s('İyi bir açılış cümlesi, dinleyicinin dikkatini ilk saniyede yakalar.', 'A good opening sentence catches the listener\'s attention in the first second. // Ein guter Eröffnungssatz fesselt sofort. // Dobra uvodna rečenica privlači pažnju slušaoca u prvoj sekundi.', 'açılış cümlesi'),
      s('Konuşmanın kapanışında açılıştaki hikâyeye geri döndü.', 'In the close of the speech she returned to the story from the opening. // Zum Schluss kehrte sie zur Anfangsgeschichte zurück. // Na završetku govora vratila se priči s početka.', 'kapanışında'),
      s('Bütün konuşmadan aklımda yalnızca son cümle kaldı.', 'Of the whole speech, only the last sentence stuck in my mind. // Nur der letzte Satz blieb hängen. // Od cijelog govora u sjećanju mi je ostala samo posljednja rečenica.', 'aklımda yalnızca son cümle kaldı'),
    ],
    x: [
      O('sentence_ordering', 'Order the speech for a neighbourhood park campaign. // Ordne die Rede. // Poredaj govor.', 'Komşular, bu parkta ilk adımlarımızı attık; hatırlıyor musunuz? || Bugün bu park bakımsız, karanlık ve sessiz. || Ama biz onu yeniden yeşertebiliriz: fidanlarla, ışıklarla ve çocuk sesleriyle. || Bunun için cumartesi sabahı buradayız. || Gelin, ilk adımlarımızı attığımız yeri çocuklarımıza geri verelim!'),
      C('correct_sentence_selection', 'Which closing is the strongest? // Welcher Schluss ist am stärksten? // Koji završetak je najjači?', ['Gelin, ilk adımlarımızı attığımız yeri çocuklarımıza geri verelim!', 'Konuşmam bu kadar, teşekkürler.', 'Belki bir şey yaparız, bilmiyorum.'], 0),
      W('essay', 'Write a 2-minute speech script (180–220 words) for a cause you care about (local, not party-political): environment, library, sports field, language learning… Use: a hook, direct address, one rhetorical question, one anaphora, one tricolon, one antithesis, an appeal with -AlIm and a closing that echoes the opening. // Redemanuskript (180–220 Wörter). // Tekst govora (180–220 riječi).', 180, 220, 'Sevgili komşular,\n\nGeçen hafta kızım bana bir soru sordu: "Anne, kitaplar nerede yaşar?" Ona kütüphaneyi gösteremedim, çünkü mahallemizin kütüphanesi üç yıldır kapalı.\n\nBir mahalle düşünün ki çocukları kitaplara dokunamıyor. Bir mahalle düşünün ki yaşlıları gazete okuyacak sıcak bir köşe bulamıyor. Bir mahalle düşünün ki gençleri ders çalışacak sessiz bir masa arıyor. Bu mahalle, maalesef bizim mahallemiz.\n\nPeki bunu hak ediyor muyuz? Elbette hayır! Dün bu bina kapalı bir kapıydı; yarın bir buluşma yeri olabilir. Bunun için büyük bütçelere değil, üç şeye ihtiyacımız var: birkaç gönüllüye, bağışlanmış kitaplara ve en önemlisi birbirimize güvenmeye.\n\nBelediyeyle görüştük; binayı bize hafta sonları açmaya hazırlar. Şimdi sıra bizde. Cumartesi sabahı saat onda kütüphanenin önünde buluşalım. Elinizde bir kitapla gelin, bir fikirle gelin, ya da sadece gülümsemenizle gelin.\n\nKızım bana yine soracak: "Anne, kitaplar nerede yaşar?" Ve bu sefer ona elinden tutup cevabı göstereceğim. Gelin, bu cevabı hep birlikte verelim!', ['hook + echo // Aufhänger + Echo // uvod + odjek', 'address, question, anaphora // Anrede, Frage, Anapher // obraćanje, pitanje, anafora', 'tricolon + antithesis // Dreierfigur + Antithese // trojka + antiteza', 'appeal -AlIm // Appell // poziv'], { rubric: ['structure', 'vocabulary', 'task', 'coherence'] }),
      I('translate_sentence', 'Translate: Let\'s give this answer together! // Übersetze. // Prevedi.', 'Bu cevabı hep birlikte verelim!|Bu cevabı birlikte verelim!|Bu yanıtı hep birlikte verelim!'),
    ],
  },
  6: {
    i: 'Dialogue: a (fictional) student-council election – a candidate rehearses her speech with a campaign friend who checks for empty promises. // Dialog: Wahl zum Schülerrat (fiktiv). // Dijalog: izbori za učeničko vijeće (izmišljeno).',
    v: [
      n('vaat', 'promise (esp. political) // das Versprechen // obećanje (posebno političko)'),
      n('oy', 'vote // die Stimme (Wahl) // glas (na izborima)'),
      ph('boş vaat', 'empty promise // das leere Versprechen // prazno obećanje'),
    ],
    s: [
      s('Adayların vaatlerini dikkatle karşılaştırmak gerekiyor.', 'It is necessary to compare the candidates\' promises carefully. // Die Versprechen sorgfältig vergleichen. // Potrebno je pažljivo uporediti obećanja kandidata.', 'vaatlerini'),
      s('Seçimde her oy önemlidir.', 'Every vote matters in an election. // Jede Stimme zählt. // Na izborima je svaki glas važan.', 'oy'),
      s('Seçmenler artık boş vaatlerden bıkmış durumda.', 'Voters are tired of empty promises by now. // Die Wähler haben leere Versprechen satt. // Birači su se zasitili praznih obećanja.', 'boş vaatlerden'),
    ],
    d: dl('Seçim konuşması provası // Probe der Wahlrede // Proba izbornog govora', 'Fictional: Ayla is running for student council president; her friend Edin listens to her rehearsal. // Fiktiv: Ayla kandidiert, Edin hört zu. // Izmišljeno: Ayla se kandiduje, Edin sluša probu.', [
      ['Ayla', '"Sevgili arkadaşlar! Ben seçilirsem kantindeki her şey yarı fiyatına olacak, ödevler kalkacak ve her cuma tatil olacak!"', '"Dear friends! If I\'m elected, everything in the canteen will be half price, homework will be abolished and every Friday will be a holiday!" // Wenn ich gewählt werde … // „Dragi prijatelji! Ako budem izabrana, sve u kantini bit će upola cijene, zadaće će biti ukinute, a svaki petak bit će slobodan!“'],
      ['Edin', '(Gülerek) Coşku harika ama bunlar boş vaat. Kimse inanmaz. Ödevleri sen mi kaldıracaksın? Müdürden izin mi aldın?', '(Laughing) The enthusiasm is great, but those are empty promises. Nobody will believe them. Are YOU going to abolish homework? Did you get permission from the head? // Leere Versprechen! // (Smijući se) Oduševljenje je super, ali to su prazna obećanja. Niko neće povjerovati. Ti ćeš ukinuti zadaće? Jesi li dobila dozvolu od direktora?'],
      ['Ayla', 'Haklısın. Ama insanlar heyecanlanmalı, yoksa oy vermeye gelmezler.', 'You\'re right. But people need to get excited, otherwise they won\'t come to vote. // Aber die Leute müssen begeistert sein. // U pravu si. Ali ljudi se moraju oduševiti, inače neće doći glasati.'],
      ['Edin', 'O zaman gerçekçi ama somut şeyler söyle. Mesela: kütüphanenin öğle arasında açık olması, kantinde daha sağlıklı yiyecekler, her ay bir öğrenci forumu. Bunları yapabilir misin?', 'Then say realistic but concrete things. For example: the library open at lunchtime, healthier food in the canteen, a student forum every month. Can you do those? // Realistisch und konkret. // Onda reci realne, ali konkretne stvari. Na primjer: biblioteka otvorena za vrijeme ručka, zdravija hrana u kantini, studentski forum svakog mjeseca. Možeš li to ostvariti?'],
      ['Ayla', 'Evet, bunlar için zaten müdür yardımcısıyla konuştum. Tamam, yeniden deneyeyim: "Arkadaşlar, size her şeyi vaat etmeyeceğim. Size üç şey söz veriyorum: açık bir kütüphane, sağlıklı bir kantin ve sesinizi duyan bir konsey."', 'Yes, I\'ve already talked to the deputy head about those. OK, let me try again: "Friends, I won\'t promise you everything. I promise you three things: an open library, a healthy canteen and a council that hears your voice." // Drei Dinge verspreche ich euch. // Da, o tome sam već razgovarala s pomoćnikom direktora. Dobro, da pokušam ponovo: „Prijatelji, neću vam obećati sve. Obećavam vam tri stvari: otvorenu biblioteku, zdravu kantinu i vijeće koje čuje vaš glas.“'],
      ['Edin', 'İşte bu! Üçleme var, karşıtlık var, en önemlisi de inandırıcı. Sonuna bir çağrı ekle: "Cuma günü sandığa gelin, sesinizi oyunuzla duyurun!"', 'That\'s it! There\'s a tricolon, a contrast and, most importantly, it\'s believable. Add an appeal at the end: "Come to the ballot box on Friday, make your voice heard with your vote!" // Dreierfigur, Kontrast, glaubwürdig! // To je to! Ima trojku, kontrast, a najvažnije – uvjerljivo je. Na kraju dodaj poziv: „Dođite u petak na glasanje, neka se vaš glas čuje!“'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is wrong with Ayla\'s first version? // Was ist an der ersten Version falsch? // Šta ne valja u prvoj verziji?', ['it is full of unrealistic, empty promises // unrealistische leere Versprechen // puna nerealnih, praznih obećanja', 'it is too short // zu kurz // prekratka', 'it has no address // keine Anrede // nema obraćanja'], 0),
      C('dialogue_comprehension', 'Which devices does Edin find in the second version? // Welche Mittel findet Edin? // Koja sredstva Edin nalazi?', ['a tricolon and a contrast // Dreierfigur und Kontrast // trojku i kontrast', 'a rhetorical question only // nur eine rhetorische Frage // samo retoričko pitanje', 'a metaphor and a joke // Metapher und Witz // metaforu i šalu'], 0),
      C('speaker_intention', '"Ödevleri sen mi kaldıracaksın?" – Edin is… // Edin … // Edin…', ['ironically questioning whether the promise is realistic // hinterfragt ironisch // ironično preispituje realnost obećanja', 'asking for information // fragt nach Info // traži informaciju', 'agreeing // stimmt zu // slaže se'], 0),
      I('complete_sentence', 'Complete Ayla\'s contrast: Size her şeyi vaat etmeyeceğim. Size … // Vervollständige. // Dovrši.', 'üç şey söz veriyorum|üç şey vaat ediyorum'),
      R('roleplay', 'You are running for class representative. A classmate asks a critical question about one of your promises. Answer honestly, give a concrete plan and end with an appeal. // Du kandidierst; beantworte eine kritische Frage. // Kandiduješ se; odgovori na kritično pitanje.', [
        ['Sınıf arkadaşı', 'Kantinde fiyatları düşüreceğini söylüyorsun. Ama kantin özel bir şirketin, bunu nasıl yapacaksın?', 'You say you\'ll lower canteen prices. But the canteen belongs to a private company – how will you do that? // Wie willst du das machen? // Kažeš da ćeš sniziti cijene u kantini. Ali kantina pripada privatnoj firmi, kako ćeš to uraditi?'],
        ['Sen', '…', true],
        ['Sınıf arkadaşı', 'Peki bunu başaramazsan ne olacak?', 'And what if you don\'t manage it? // Und wenn du es nicht schaffst? // A šta ako ne uspiješ?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: forms of address and appeal – Ey, Sayın, Değerli, Aziz; sen vs. siz; -AlIm, -sIn, -mAlIyIz in speeches. // Grammatik: Anrede und Appell. // Gramatika: obraćanje i poziv.',
    v: [
      v('ey', 'interjection', 'O (vocative particle) // o (Anruf) // o (vokativna rječca)', { reg: 'literary' }),
      adj('aziz', 'dear|esteemed|holy (formal) // teuer|verehrt // drag|poštovan|svet', { reg: 'formal' }),
      adj('yüce', 'lofty|supreme|exalted // erhaben|hoch // uzvišen|vrhovni', { reg: 'formal' }),
    ],
    s: [
      s('"Ey" ile başlayan seslenişler bugün daha çok şiirde ve törenlerde kullanılıyor.', 'Addresses beginning with "Ey" are used today mostly in poetry and ceremonies. // „Ey“ heute vor allem in Lyrik und Feiern. // Obraćanja koja počinju s „Ey“ danas se koriste uglavnom u poeziji i na svečanostima.', 'Ey'),
      s('Konuşmasına "Aziz dostlarım" diye başladı.', 'He began his speech with "My dear friends". // Er begann mit „Meine teuren Freunde“. // Govor je započeo riječima „Dragi moji prijatelji“.', 'Aziz'),
      s('Yüce dağların ardında küçük bir köy vardı.', 'Beyond the lofty mountains there was a small village. // Hinter den hohen Bergen lag ein Dorf. // Iza uzvišenih planina bilo je malo selo.', 'Yüce'),
    ],
    g: gn('tr-g-rhetorical-devices', 'Addressing and mobilising an audience. 1) Openers by register: very formal – Sayın Başkan, Sayın konuklar; warm formal – Değerli / Kıymetli misafirler; solemn or literary – Aziz dostlarım, Ey gençler!; friendly – Sevgili arkadaşlar, Arkadaşlar. 2) sen vs. siz: "siz" is the default for an audience; a singular "sen" to a whole group (Ey gençlik, sana sesleniyorum) sounds solemn and intimate, typical of older rhetoric and poetry. 3) Appeals: -AlIm (inclusive: Hep birlikte çalışalım), imperative -In/-yIn (Gelin, katılın), -sIn/-sInlAr (Herkes sesini duyursun), -mAlIyIz (Bunu değiştirmeliyiz). 4) Inclusive "biz": Bu bizim şehrimiz – builds solidarity; avoid "siz yapmalısınız" which sounds accusing. 5) Closing formulas: Hepinizi saygıyla selamlıyorum. Dinlediğiniz için teşekkür ederim. Yolunuz açık olsun. // Anrede und Mobilisierung. 1) Eröffnung nach Register: Sayın … (sehr formell), Değerli / Kıymetli (warm formell), Aziz dostlarım / Ey gençler! (feierlich), Sevgili arkadaşlar (freundlich). 2) „siz“ ist Standard; „sen“ an eine Gruppe wirkt feierlich-intim. 3) Appelle: -AlIm, Imperativ -In/-yIn, -sIn, -mAlIyIz. 4) Inklusives „biz“ statt anklagendem „siz yapmalısınız“. 5) Schlussformeln: Hepinizi saygıyla selamlıyorum. // Obraćanje i mobilizacija publike. 1) Otvaranje po registru: Sayın … (vrlo formalno), Değerli / Kıymetli (toplo formalno), Aziz dostlarım / Ey gençler! (svečano), Sevgili arkadaşlar (prijateljski). 2) „siz“ je standard; „sen“ prema grupi zvuči svečano-prisno. 3) Pozivi: -AlIm, imperativ -In/-yIn, -sIn, -mAlIyIz. 4) Inkluzivno „biz“ umjesto optužujućeg „siz yapmalısınız“. 5) Završne formule: Hepinizi saygıyla selamlıyorum.', [
      ['Gelin, bu güzel geleneği hep birlikte yaşatalım.', 'Come, let\'s keep this beautiful tradition alive together. // Lasst uns diese Tradition bewahren. // Hajde da zajedno održimo ovu lijepu tradiciju.'],
      ['Herkes sesini duyursun, kimse dışarıda kalmasın!', 'Let everyone make their voice heard; let no one be left out! // Jeder soll gehört werden! // Neka se svako čuje, neka niko ne ostane po strani!'],
    ]),
    x: [
      K('word_categorization', [['very formal // sehr formell // vrlo formalno', ['Sayın Başkan', 'Sayın konuklar']], ['solemn / literary // feierlich // svečano', ['Ey gençler!', 'Aziz dostlarım']], ['friendly // freundlich // prijateljski', ['Sevgili arkadaşlar', 'Arkadaşlar']]]),
      I('sentence_transformation', 'Make it inclusive (biz, -AlIm): Siz bu parkı temizlemelisiniz! → Bu parkı hep birlikte … // Inklusiv. // Inkluzivno.', 'Bu parkı hep birlikte temizleyelim!|Bu parkı hep birlikte temizleyelim.'),
      C('appropriate_response', 'You open a speech at a ministry conference. Best opener? // Eröffnung im Ministerium. // Otvaranje u ministarstvu.', ['Sayın Bakan, değerli katılımcılar,', 'Ey gençler!', 'Selam millet!'], 0),
      Z('fill_blank', 'Herkes sesini ___, kimse dışarıda ___!', ['duyursun :: duyursun,duyurur,duyuralım', 'kalmasın :: kalmasın,kalmaz,kalmayalım']),
      C('mc_comprehension', 'Why might a speaker say "Ey gençlik, sana sesleniyorum" (singular)? // Warum Singular? // Zašto jednina?', ['for a solemn, intimate effect // für feierliche Nähe // radi svečanog, prisnog učinka', 'because he is rude // aus Unhöflichkeit // jer je nepristojan', 'because there is only one listener // nur ein Zuhörer // jer je samo jedan slušalac'], 0),
    ],
  },
  8: {
    i: 'Culture: the meddah – the traditional public storyteller of Ottoman and Turkish coffeehouses. // Kultur: der Meddah, der traditionelle Geschichtenerzähler. // Kultura: meddah, tradicionalni pripovjedač.',
    v: [
      n('değnek', 'stick|cane // der Stock // štap'),
      n('taklit', 'imitation|impersonation // die Nachahmung // imitacija|oponašanje'),
      n('kıssa', 'tale|parable // die Erzählung|Parabel // kratka priča|parabola'),
    ],
    s: [
      s('Meddah, değneğiyle yere vurarak hikâyenin yeni bir bölümüne geçtiğini gösterirdi.', 'The meddah would strike the ground with his stick to show he was moving to a new part of the story. // Mit dem Stock markierte er neue Abschnitte. // Meddah bi udarcem štapa o tlo pokazao da prelazi na novi dio priče.', 'değneğiyle'),
      s('Komedyenin en sevilen numarası, ünlü siyasetçilerin taklidiydi.', 'The comedian\'s most popular act was impersonating famous politicians. // Seine Nummer war die Nachahmung von Politikern. // Najomiljenija točka komičara bila je imitacija poznatih političara.', 'taklidiydi'),
      s('Dedem her akşam bize eski bir kıssa anlatır, sonunda da kıssadan hisse çıkarırdı.', 'Every evening my grandfather told us an old tale and at the end drew the moral. // Er erzählte eine Parabel mit Moral. // Djed bi nam svake večeri ispričao staru priču i na kraju izvukao pouku.', 'kıssa'),
    ],
    c: 'The meddah (meddah, from an Arabic word for "one who praises") was a professional storyteller who performed in coffeehouses, at markets, in private houses and, in the Ottoman period, sometimes at court. Sitting on a chair in front of the audience, usually with only two props – a handkerchief (mendil) draped over the shoulder and a stick (değnek, sopa) – he told long, often humorous stories drawn from everyday city life, folk tales and older literature. His art lay in voice and impersonation: he imitated the accents of people from different regions and communities, the speech of the old and the young, and even animal noises, switching between characters with small gestures of the handkerchief. A story might be spread over several evenings, which kept customers coming back. The tradition declined in the 20th century with radio, cinema and television, but it influenced Turkish stand-up comedy and one-man shows, and storytellers still perform at festivals and during Ramadan evenings. The meddah tradition is listed by UNESCO as part of the intangible cultural heritage of humanity. Bosnian readers may think of the storytelling culture of the kafana and of oral tradition more generally; Ivo Andrić\'s stories often feature characters who are themselves gifted storytellers. // Der Meddah (von einem arabischen Wort für „Lobpreiser“) war ein Berufserzähler in Kaffeehäusern, auf Märkten, in Privathäusern und in osmanischer Zeit mitunter am Hof. Auf einem Stuhl sitzend, meist nur mit Taschentuch (mendil) über der Schulter und Stock (değnek), erzählte er lange, oft humorvolle Geschichten aus dem Stadtleben, Volksmärchen und älterer Literatur. Seine Kunst war Stimme und Nachahmung: Dialekte verschiedener Regionen und Gruppen, Alt und Jung, sogar Tierlaute. Geschichten zogen sich über mehrere Abende. Mit Radio, Kino und Fernsehen ging die Tradition zurück, beeinflusste aber Stand-up und Ein-Personen-Shows; Erzähler treten noch bei Festivals und an Ramadan-Abenden auf. Die Meddah-Tradition steht auf der UNESCO-Liste des immateriellen Kulturerbes. Bosnische Leser denken vielleicht an die Erzählkultur der Kafana; in Ivo Andrićs Geschichten erzählen Figuren oft selbst. // Meddah (od arapske riječi za „onaj koji hvali“) bio je profesionalni pripovjedač koji je nastupao u kafanama, na pijacama, u privatnim kućama, a u osmansko doba ponekad i na dvoru. Sjedeći na stolici, obično samo s maramicom (mendil) preko ramena i štapom (değnek), pričao je duge, često duhovite priče iz gradskog života, narodne priče i stariju književnost. Njegova umjetnost bila je glas i imitacija: govor ljudi iz raznih krajeva i zajednica, starih i mladih, čak i životinjski glasovi. Priča se mogla protezati kroz više večeri. S radijem, kinom i televizijom tradicija je oslabila, ali je uticala na stand-up i monodrame; pripovjedači i danas nastupaju na festivalima i ramazanskim večerima. Tradicija meddaha nalazi se na UNESCO-voj listi nematerijalne kulturne baštine. Bosanski čitaoci mogu se sjetiti pripovjedačke kulture kafane; u pričama Ive Andrića likovi su često i sami vješti pripovjedači.',
    x: [
      C('specific_information', 'Which two props did a meddah typically use? // Welche zwei Requisiten? // Koja dva rekvizita?', ['a handkerchief and a stick // Taschentuch und Stock // maramicu i štap', 'a drum and a flute // Trommel und Flöte // bubanj i frulu', 'a mask and a puppet // Maske und Puppe // masku i lutku'], 0),
      C('mc_comprehension', 'Why did meddahs spread stories over several evenings? // Warum über mehrere Abende? // Zašto kroz više večeri?', ['to keep the audience coming back // damit das Publikum wiederkam // da bi se publika vraćala', 'because they forgot the end // sie vergaßen das Ende // zaboravili su kraj', 'because the law required it // gesetzlich vorgeschrieben // zakon je to tražio'], 0),
      C('true_false', 'The meddah tradition influenced modern Turkish stand-up comedy. // Sie beeinflusste das moderne Stand-up. // Uticala je na moderni stand-up.', TF, 0),
      M('word_matching', [['mendil', 'handkerchief // Taschentuch // maramica'], ['değnek', 'stick // Stock // štap'], ['taklit', 'imitation // Nachahmung // imitacija'], ['kıssadan hisse', 'the moral of the story // die Moral // pouka']]),
      W('open_question', 'Who is the best storyteller you know (a relative, a comedian, a writer)? Describe what makes them good in 70–90 words, using one -cAsInA and one rhetorical device. // Wer erzählt am besten? // Ko najbolje priča?', 70, 90, 'Tanıdığım en iyi hikâyeci, kesinlikle dedemdi. Kış akşamları sobanın başında oturur, sanki o olayları dün yaşamışçasına anlatırdı. Sesi bir an yumuşar, bir an gürleşirdi. Komşu köyün muhtarını, Sarajevo\'daki tramvaycıyı, hatta inatçı eşeğini taklit ederdi. Peki onu bu kadar iyi yapan neydi? Bence üç şey: dinleyicisini iyi tanıması, zamanlaması ve hikâyelerinin sonunda her zaman küçük bir kıssadan hisse bırakması.', ['description // Beschreibung // opis', '-cAsInA', 'rhetorical device // rhetorisches Mittel // retoričko sredstvo']),
    ],
  },
  9: {
    i: 'Speaking: delivering a short speech – voice, pauses, eye contact and devices in moderation. // Sprechen: eine kurze Rede halten. // Govor: održati kratak govor.',
    v: [
      ph('kürsüye çıkmak', 'to take the podium // ans Rednerpult treten // izaći za govornicu'),
      ph('sözü bağlamak', 'to wrap up (a speech) // zum Schluss kommen // privesti govor kraju'),
      ph('dinleyiciyi kazanmak', 'to win over the audience // das Publikum gewinnen // pridobiti publiku'),
    ],
    s: [
      s('Kürsüye çıkınca elleri titremeye başladı.', 'When she took the podium, her hands began to shake. // Am Rednerpult zitterten ihre Hände. // Kad je izašla za govornicu, ruke su joj počele drhtati.', 'Kürsüye çıkınca'),
      s('Süremiz doldu, sözümü bir cümleyle bağlamak istiyorum.', 'Our time is up; I want to wrap up with one sentence. // Ich komme mit einem Satz zum Schluss. // Vrijeme je isteklo, želim završiti jednom rečenicom.', 'sözümü bir cümleyle bağlamak'),
      s('İlk espriyle dinleyiciyi kazandı.', 'With the first joke he won over the audience. // Mit dem ersten Witz gewann er das Publikum. // Prvom šalom je pridobio publiku.', 'dinleyiciyi kazandı'),
    ],
    x: [
      P('presentation', { q: 'Give a 90-second speech at a (fictional) farewell party for a teacher who is retiring. Use direct address, one tricolon, one rhetorical question, one antithesis and a warm closing wish. // Abschiedsrede für eine Lehrerin (90 Sek.). // Oproštajni govor za nastavnicu (90 sek).', m: 'Sevgili Selma Hocam, değerli öğretmenlerimiz, sevgili arkadaşlar! Bugün burada bir vedayı kutlamak için toplandık; ama aslında bu bir veda mı? Bence hayır. Çünkü Selma Hocamız otuz yıl boyunca bu okula yalnızca derslerini değil, sabrını, mizahını ve kocaman yüreğini bıraktı. Biz ilk geldiğimizde birer çekingen çocuktuk; bugün sorgulayan, okuyan, düşünen insanlarız. Hocam, sınıfın kapısı bugün sizin için kapanıyor, ama sizin açtığınız kapılar bizim için hep açık kalacak. Emekliliğiniz sağlıkla, huzurla ve bol kitapla geçsin. Hepimiz adına teşekkür ederim.', e: ['Sevgili', 'bir veda mı', 'sabrını, mizahını ve', 'kapanıyor', 'açık kalacak'] }),
      C('appropriate_response', 'You forget a line in the middle of your speech. Best move? // Du vergisst eine Zeile. // Zaboraviš rečenicu.', ['Pause, look at your notes calmly and continue with the next point. // Pause, Notizen ansehen, weitermachen. // Zastati, mirno pogledati bilješke i nastaviti.', 'Apologise for a full minute. // Eine Minute entschuldigen. // Minut se izvinjavati.', 'Leave the stage. // Die Bühne verlassen. // Napustiti binu.'], 0),
      P('read_aloud', { t: 'Biz ilk geldiğimizde birer çekingen çocuktuk; bugün sorgulayan, okuyan, düşünen insanlarız.' }),
      R('guided_conversation', 'A friend is nervous before a speech. Give three practical tips and encourage them. // Gib einem nervösen Freund Tipps. // Daj nervoznom prijatelju savjete.', [
        ['Arkadaş', 'Yarın bütün okulun önünde konuşacağım ve çok heyecanlıyım. Ne yapmalıyım?', 'Tomorrow I\'m speaking in front of the whole school and I\'m very nervous. What should I do? // Was soll ich tun? // Sutra govorim pred cijelom školom i jako sam nervozan. Šta da radim?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ya ortasında unutursam?', 'What if I forget in the middle? // Und wenn ich etwas vergesse? // A šta ako zaboravim usred govora?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: rhetoric vocabulary, devices, address and appeal, the meddah. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('İyi bir konuşma, dinleyicinin aklında tek bir cümle bırakır.', 'A good speech leaves a single sentence in the listener\'s mind. // Eine gute Rede hinterlässt einen Satz. // Dobar govor ostavi jednu rečenicu u sjećanju slušaoca.', 'bırakır'),
    ],
    x: [
      Z('multiple_blanks', 'Bunu kim ister ___? Hiç kimse! · Gelin, bu parkı birlikte ___! · Herkes sesini ___!', ['ki :: ki,de,mi', 'yeşertelim :: yeşertelim,yeşertiyoruz,yeşertir', 'duyursun :: duyursun,duyurur,duyuralım']),
      M('word_matching', [['tekrir', 'repetition // Wiederholung // ponavljanje'], ['boş vaat', 'empty promise // leeres Versprechen // prazno obećanje'], ['kürsüye çıkmak', 'to take the podium // ans Pult treten // izaći za govornicu'], ['kıssa', 'tale // Erzählung // priča'], ['coşku', 'enthusiasm // Begeisterung // oduševljenje']]),
      C('reverse_translation', 'Yesterday we were students; today we are graduates. // Gestern Studenten, heute Absolventen. // Jučer smo bili studenti, danas smo diplomci.', ['Dün öğrenciydik, bugün mezunuz.', 'Dün öğrenciyiz, bugün mezunduk.', 'Dün öğrenci olacağız, bugün mezun.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'İyi bir konuşma, dinleyicinin aklında tek bir cümle bırakır.|İyi bir konuşma dinleyicinin aklında tek bir cümle bırakır.', { a: 'İyi bir konuşma, dinleyicinin aklında tek bir cümle bırakır.' }),
      C('speaker_intention', 'What technique is the advertiser using? // Welche Technik nutzt die Werbung? // Koju tehniku koristi reklama?', ['a rhetorical question plus tricolon to persuade // rhetorische Frage plus Dreierfigur // retoričko pitanje i trojka', 'neutral information only // nur neutrale Information // samo neutralnu informaciju', 'an apology // eine Entschuldigung // izvinjenje'], 0, { a: 'Hâlâ eski telefonunuzla mı uğraşıyorsunuz? Daha hızlı, daha akıllı, daha sizin gibi bir telefon sizi bekliyor!' }),
      W('argument', 'Write a critical analysis (150–180 words) of a persuasive text you know (an advert, a campaign poster, a speech – no party politics). Identify at least three devices, explain their effect, and say whether the text persuades fairly. // Kritische Analyse (150–180 Wörter). // Kritička analiza (150–180 riječi).', 150, 180, 'Geçenlerde bir spor ayakkabısı reklamı izledim. Reklam, karanlık bir sokakta koşan genç bir kadınla açılıyor ve şu cümleyle başlıyor: "Herkes sana yapamazsın dedi, değil mi?" Bu bir retorik soru; izleyiciyi doğrudan "sen" diye muhatap alarak onun da benzer bir deneyim yaşadığını varsayıyor.\n\nArdından bir üçleme geliyor: "Daha hızlı. Daha güçlü. Daha özgür." Kısa, ritmik ve akılda kalıcı. Reklamın sonunda ise bir tezatla karşılaşıyoruz: "Dün şüphe ettin, bugün koşuyorsun." Bu karşıtlık, ürünü satın almanın bir değişimin başlangıcı olduğu izlenimini yaratıyor.\n\nBu araçlar etkili, çünkü duygulara sesleniyor. Ne var ki reklam ayakkabının özellikleri hakkında neredeyse hiçbir somut bilgi vermiyor; fiyat, malzeme ya da dayanıklılık konusunda tek bir kelime yok. Bu nedenle reklamın adil bir biçimde ikna ettiğini düşünmüyorum. Bizi bilgilendirmek yerine, kendimiz hakkındaki bir hikâyeyi satıyor.', ['three devices identified // drei Mittel // tri sredstva', 'effect explained // Wirkung erklärt // učinak objašnjen', 'judgement // Urteil // ocjena'], { rubric: ['structure', 'coherence', 'vocabulary', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
