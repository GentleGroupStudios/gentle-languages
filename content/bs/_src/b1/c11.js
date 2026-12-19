// B1 c11 Obrazovanje – Education and learning
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Learning: memory, progress, concentration, to procrastinate … // Lernen: Gedächtnis, Fortschritt, Konzentration, aufschieben … // Öğrenme: hafıza, ilerleme, konsantrasyon, ertelemek …',
    v: [
      n('pamćenje', 'n', null, 'memory (ability) // das Gedächtnis // hafıza'),
      vb('zapamtiti', 'zapamtim,zapamte,zapamtio', 'to memorise|to remember // sich merken // aklında tutmak|ezberlemek'),
      vb('pamtiti', 'pamtim,pamte,pamtio', 'to remember (impf.)|to retain // sich merken (ipf.)|im Gedächtnis behalten // hatırlamak (bitmemiş)'),
      n('napredak', 'm', null, 'progress // der Fortschritt // ilerleme'),
      vb('napredovati u', 'napredujem u,napreduju u,napredovao u', 'to make progress in // Fortschritte machen in // … -de ilerlemek', { id: 'napredovati-u' }),
      n('koncentracija', 'f', null, 'concentration // die Konzentration // konsantrasyon'),
      vb('odgađati', 'odgađam,odgađaju,odgađao', 'to put off|to procrastinate // aufschieben // ertelemek'),
      n('sažetak', 'm', 'sažeci', 'summary // die Zusammenfassung // özet'),
      n('motivacija', 'f', null, 'motivation // die Motivation // motivasyon'),
      vb('usredsrediti se', 'usredsredim se,usredsrede se,usredsredio se', 'to concentrate (on) // sich konzentrieren (auf) // odaklanmak', { n: 'Also: koncentrisati se, fokusirati se. // Auch: koncentrisati se. // koncentrisati se da denir.' }),
      n('tehnika učenja', 'f', 'tehnike učenja', 'learning technique // die Lerntechnik // öğrenme tekniği'),
    ],
    s: [
      s('Nove riječi najlakše zapamtim kad ih zapišem.', 'I memorise new words most easily when I write them down. // Neue Wörter merke ich mir am leichtesten, wenn ich sie aufschreibe. // Yeni kelimeleri en kolay yazınca aklımda tutuyorum.', 'zapamtim'),
      s('Vidim veliki napredak u tvom bosanskom!', 'I can see great progress in your Bosnian! // Ich sehe große Fortschritte in deinem Bosnisch! // Boşnakçanda büyük ilerleme görüyorum!', 'napredak'),
      s('Stalno odgađam učenje za sutra.', 'I keep putting off studying until tomorrow. // Ich schiebe das Lernen ständig auf morgen. // Ders çalışmayı sürekli yarına erteliyorum.', 'odgađam'),
      s('Uz muziku se ne mogu usredsrediti.', 'I can’t concentrate with music on. // Mit Musik kann ich mich nicht konzentrieren. // Müzikle odaklanamıyorum.', 'usredsrediti'),
    ],
    xa: 'o0 t2 r1',
    x: [
      M('word_matching', [['pamćenje', 'memory // Gedächtnis // hafıza'], ['napredak', 'progress // Fortschritt // ilerleme'], ['odgađati', 'to procrastinate // aufschieben // ertelemek'], ['sažetak', 'summary // Zusammenfassung // özet']]),
      K('word_categorization', [['helps learning // hilft beim Lernen // öğrenmeye yardım eder', ['ponavljanje', 'sažetak', 'koncentracija', 'motivacija']], ['hinders learning // stört beim Lernen // öğrenmeyi engeller', ['odgađanje', 'umor', 'mobitel na stolu']]]),
      C('vocabulary_in_context', 'Prije ispita pravim kratki ___ svake lekcije. // … // …', ['sažetak', 'napredak', 'pamćenje'], 0),
    ],
  },
  2: {
    i: 'In order to: kako bih napredovao, da bih, da + present. // Um … zu: kako bih napredovao, da bih, da + Präsens. // -mek için: kako bih napredovao, da bih, da + şimdiki zaman.',
    v: [
      v('kako bih', 'phrase', 'in order (for me) to // damit ich|um … zu // … -mek için (ben)'),
      v('da bi', 'phrase', 'in order to|so that // damit|um … zu // … -mesi için'),
      v('radi', 'preposition', 'for the sake of|for (purpose, + gen.) // um … willen|zwecks // … için (amaç)', { id: 'radi-purpose' }),
    ],
    s: [
      s('Učim svaki dan kako bih brže napredovao.', 'I study every day in order to make faster progress. // Ich lerne jeden Tag, um schneller voranzukommen. // Daha hızlı ilerlemek için her gün çalışıyorum.', 'kako bih', { alt: ['Učim svaki dan kako bih brže napredovala.'] }),
      s('Selma je otišla u Beč da bi studirala medicinu.', 'Selma went to Vienna to study medicine. // Selma ging nach Wien, um Medizin zu studieren. // Selma tıp okumak için Viyana’ya gitti.', 'da bi'),
      s('Pišem riječi na kartice da ih lakše zapamtim.', 'I write words on cards so that I remember them more easily. // Ich schreibe Wörter auf Karten, damit ich sie mir leichter merke. // Kelimeleri daha kolay aklımda tutmak için kartlara yazıyorum.', 'da ih'),
      s('Došao je u Sarajevo radi posla.', 'He came to Sarajevo for work. // Er kam der Arbeit wegen nach Sarajevo. // Saraybosna’ya iş için geldi.', 'radi posla'),
    ],
    g: gn('bs-g-kako-bi', 'Purpose clauses: kako + conditional (kako bih, kako bi, kako bismo, kako biste, kako bi) = in order to / so that: Učim kako bih napredovao. The same with da: da bih, da bi … Simpler everyday form: da + present (Učim da napredujem). The participle agrees with the subject of the purpose clause: Došla je kako bi nam pomogla. // Zwecksätze: kako + Konditional (kako bih, kako bi …) = um … zu / damit; ebenso da bih, da bi; einfacher: da + Präsens. Das Partizip kongruiert. // Amaç cümleleri: kako + şart kipi (kako bih, kako bi …) = … -mek için; aynı şekilde da bih, da bi; daha basit: da + şimdiki zaman. Ortaç uyum gösterir.',
      [['Ustali smo rano kako bismo stigli na voz.', 'We got up early in order to catch the train. // Wir sind früh aufgestanden, um den Zug zu erreichen. // Trene yetişmek için erken kalktık.']]),
    xa: 'o0 t1',
    x: [
      C('tense_selection', 'Mi štedimo kako ___ kupili stan. // … // …', ['bismo', 'biste', 'bih'], 0, { i: FORM }),
      Z('fill_blank', 'Lejla uči njemački kako bi ___ (moći) raditi u Beču.', ['mogla'], 'Lejla is learning German in order to be able to work in Vienna. // Lejla lernt Deutsch, um in Wien arbeiten zu können. // Lejla Viyana’da çalışabilmek için Almanca öğreniyor.', { i: FORM }),
      I('sentence_transformation', 'Join with kako bi: “Emir čita naglas. Želi poboljšati izgovor.” → // Mit kako bi verbinden: // kako bi ile birleştirin:', 'Emir čita naglas kako bi poboljšao izgovor.|Emir čita naglas kako bi poboljšao svoj izgovor.'),
      C('correct_sentence_selection', WHICH, ['Došla sam kako bih ti pomogla.', 'Došla sam kako bi ja pomogla.', 'Došla sam kako bih ti pomoći.'], 0),
    ],
  },
  3: {
    i: 'Read an article: how to learn a language as an adult. // Lies einen Artikel: Wie lernt man als Erwachsener eine Sprache? // Bir makale okuyun: yetişkin olarak dil nasıl öğrenilir?',
    v: [
      n('odrasla osoba', 'f', 'odrasle osobe', 'adult // der Erwachsene // yetişkin'),
      v('naglas', 'adverb', 'aloud // laut (vorlesen) // sesli', { id: 'naglas-b1' }),
      vb('izbjegavati', 'izbjegavam,izbjegavaju,izbjegavao', 'to avoid // vermeiden // kaçınmak'),
      n('greška', 'f', 'greške', 'mistake|error // der Fehler // hata'),
      n('snimak', 'm', 'snimci', 'recording // die Aufnahme // kayıt'),
    ],
    rd: rd('It’s never too late // Es ist nie zu spät // Asla geç değil', 'article',
      'Mnogi odrasli misle da su prestari da bi naučili novi jezik. Istina je da djeca lakše usvajaju izgovor, ali odrasle osobe imaju jednu veliku prednost: znaju zašto uče i mogu planirati.\n\nPrvi savjet: učite redovno, makar petnaest minuta dnevno. Kratko svakodnevno učenje je korisnije nego pet sati jednom sedmično.\n\nDrugo, nemojte izbjegavati razgovor zato što se bojite grešaka. Greške su normalan dio učenja. Ljudi će vas razumjeti i kad pogriješite padež.\n\nTreće, povežite jezik sa stvarima koje volite. Ako volite kuhanje, gledajte recepte na bosanskom. Ako volite muziku, prevodite pjesme. Tako ćete učiti s više motivacije.\n\nČetvrto, čitajte naglas i snimajte se. Kad poslušate snimak, čut ćete šta možete popraviti.\n\nI na kraju: budite strpljivi prema sebi. Napredak se ne vidi svaki dan, ali nakon nekoliko mjeseci primijetit ćete da razumijete mnogo više nego prije.',
      'Many adults think they are too old to learn a new language. It is true that children pick up pronunciation more easily, but adults have one big advantage: they know why they are learning and they can plan.\n\nFirst tip: study regularly, at least fifteen minutes a day. Short daily study is more useful than five hours once a week.\n\nSecond, don’t avoid conversation because you are afraid of mistakes. Mistakes are a normal part of learning. People will understand you even when you get a case wrong.\n\nThird, connect the language with things you love. If you like cooking, watch recipes in Bosnian. If you like music, translate songs. That way you will learn with more motivation.\n\nFourth, read aloud and record yourself. When you listen to the recording, you will hear what you can improve.\n\nAnd finally: be patient with yourself. Progress is not visible every day, but after a few months you will notice that you understand much more than before. // Viele Erwachsene glauben, sie seien zu alt, um eine neue Sprache zu lernen. Es stimmt, dass Kinder die Aussprache leichter übernehmen, aber Erwachsene haben einen großen Vorteil: Sie wissen, warum sie lernen, und können planen.\n\nErster Tipp: Lernen Sie regelmäßig, wenigstens fünfzehn Minuten täglich. Kurzes tägliches Lernen ist nützlicher als fünf Stunden einmal pro Woche.\n\nZweitens: Vermeiden Sie keine Gespräche, weil Sie Angst vor Fehlern haben. Fehler sind ein normaler Teil des Lernens. Man versteht Sie auch, wenn Sie einen Fall falsch benutzen.\n\nDrittens: Verbinden Sie die Sprache mit Dingen, die Sie lieben. Wenn Sie gern kochen, schauen Sie Rezepte auf Bosnisch. Wenn Sie Musik mögen, übersetzen Sie Lieder. So lernen Sie mit mehr Motivation.\n\nViertens: Lesen Sie laut vor und nehmen Sie sich auf. Wenn Sie die Aufnahme anhören, hören Sie, was Sie verbessern können.\n\nUnd zum Schluss: Seien Sie geduldig mit sich selbst. Fortschritt sieht man nicht jeden Tag, aber nach einigen Monaten merken Sie, dass Sie viel mehr verstehen als vorher. // Birçok yetişkin yeni bir dil öğrenmek için çok yaşlı olduğunu düşünür. Çocukların telaffuzu daha kolay kaptığı doğrudur ama yetişkinlerin büyük bir avantajı vardır: neden öğrendiklerini bilirler ve plan yapabilirler.\n\nBirinci tavsiye: düzenli çalışın, günde en az on beş dakika. Kısa günlük çalışma, haftada bir beş saatten daha yararlıdır.\n\nİkincisi, hata yapmaktan korktuğunuz için konuşmaktan kaçınmayın. Hatalar öğrenmenin normal bir parçasıdır. Bir hâl ekini yanlış kullansanız bile insanlar sizi anlar.\n\nÜçüncüsü, dili sevdiğiniz şeylerle ilişkilendirin. Yemek yapmayı seviyorsanız Boşnakça tarifler izleyin. Müziği seviyorsanız şarkı çevirin. Böylece daha istekli öğrenirsiniz.\n\nDördüncüsü, sesli okuyun ve kendinizi kaydedin. Kaydı dinlediğinizde neyi düzeltebileceğinizi duyarsınız.\n\nVe son olarak: kendinize karşı sabırlı olun. İlerleme her gün görünmez ama birkaç ay sonra eskisinden çok daha fazlasını anladığınızı fark edersiniz.',
      [
        q('main_idea', 'What is the main message? // Was ist die Hauptbotschaft? // Ana mesaj ne?', ['Adults can learn languages successfully with the right habits. // Erwachsene können mit den richtigen Gewohnheiten erfolgreich Sprachen lernen. // Yetişkinler doğru alışkanlıklarla başarıyla dil öğrenebilir.', 'Only children can learn languages. // Nur Kinder können Sprachen lernen. // Sadece çocuklar dil öğrenebilir.', 'Grammar is the most important thing. // Grammatik ist das Wichtigste. // En önemli şey dilbilgisidir.'], 0),
        q('specific_information', 'What advantage do adults have? // Welchen Vorteil haben Erwachsene? // Yetişkinlerin avantajı ne?', ['They know why they learn and can plan. // Sie wissen, warum sie lernen, und können planen. // Neden öğrendiklerini bilir ve plan yapabilirler.', 'Better pronunciation. // Bessere Aussprache. // Daha iyi telaffuz.', 'More free time. // Mehr Freizeit. // Daha çok boş zaman.'], 0),
        q('true_false', 'Five hours once a week is better than 15 minutes a day. // Fünf Stunden einmal pro Woche sind besser als 15 Minuten täglich. // Haftada bir beş saat, günde 15 dakikadan daha iyidir.', TF, 1),
        q('mc_comprehension', 'Why should you record yourself? // Warum soll man sich aufnehmen? // Kendinizi neden kaydetmelisiniz?', ['to hear what you can improve // um zu hören, was man verbessern kann // neyi düzeltebileceğinizi duymak için', 'to send it to friends // um es Freunden zu schicken // arkadaşlara göndermek için', 'to sing better // um besser zu singen // daha iyi şarkı söylemek için'], 0),
      ],
      [['usvajati', 'to acquire|to pick up // sich aneignen // edinmek'], ['korisniji', 'more useful // nützlicher // daha yararlı'], ['pogriješiti', 'to make a mistake // einen Fehler machen // hata yapmak'], ['snimak', 'recording // die Aufnahme // kayıt'], ['strpljiv prema sebi', 'patient with oneself // geduldig mit sich // kendine karşı sabırlı']]),
    x: [
      M('match_headings', [['Prvi savjet', 'Regularity // Regelmäßigkeit // Düzenlilik'], ['Drugi savjet', 'Don’t fear mistakes // Keine Angst vor Fehlern // Hatadan korkmayın'], ['Treći savjet', 'Learn through hobbies // Über Hobbys lernen // Hobilerle öğrenin'], ['Četvrti savjet', 'Read aloud and record // Laut lesen und aufnehmen // Sesli okuyun ve kaydedin']]),
    ],
  },
  4: {
    i: 'Enrolling at university: Elif goes to the student office in Sarajevo. // Einschreibung an der Uni: Elif im Studentenbüro in Sarajevo. // Üniversiteye kayıt: Elif Saraybosna’da öğrenci işlerinde.',
    v: [
      n('upis', 'm', 'upisi', 'enrolment // die Einschreibung // kayıt'),
      n('studentska služba', 'f', 'studentske službe', 'student office // das Studierendensekretariat // öğrenci işleri'),
      n('školarina', 'f', 'školarine', 'tuition fee // die Studiengebühr // okul ücreti|harç'),
      n('studentski dom', 'm', 'studentski domovi', 'student hall of residence // das Studentenwohnheim // öğrenci yurdu'),
      n('nostrifikacija', 'f', 'nostrifikacije', 'recognition of a foreign diploma // die Anerkennung (eines ausländischen Abschlusses) // diploma denkliği'),
    ],
    d: dl('At the student office // Im Studierendensekretariat // Öğrenci işlerinde', 'Elif wants to enrol in a one-semester exchange programme. // Elif möchte sich für ein Austauschsemester einschreiben. // Elif bir dönemlik değişim programına kaydolmak istiyor.', [
      ['Elif', 'Dobar dan. Došla sam radi upisa na razmjenu za zimski semestar.', 'Good afternoon. I’ve come to enrol for the exchange in the winter semester. // Guten Tag. Ich komme wegen der Einschreibung für den Austausch im Wintersemester. // İyi günler. Kış dönemi değişim programına kayıt için geldim.'],
      ['Službenica', 'Dobro došli. Odakle dolazite?', 'Welcome. Where are you coming from? // Willkommen. Woher kommen Sie? // Hoş geldiniz. Nereden geliyorsunuz?'],
      ['Elif', 'Iz Istanbula. Studiram historiju umjetnosti. Šta mi sve treba za upis?', 'From Istanbul. I study art history. What do I need for the enrolment? // Aus Istanbul. Ich studiere Kunstgeschichte. Was brauche ich alles für die Einschreibung? // İstanbul’dan. Sanat tarihi okuyorum. Kayıt için nelere ihtiyacım var?'],
      ['Službenica', 'Ugovor o učenju koji je potpisao vaš koordinator, kopiju pasoša i dvije fotografije. Za studente na razmjeni nema školarine.', 'The learning agreement signed by your coordinator, a copy of your passport and two photos. There is no tuition fee for exchange students. // Das von Ihrem Koordinator unterschriebene Learning Agreement, eine Passkopie und zwei Fotos. Für Austauschstudierende gibt es keine Studiengebühr. // Koordinatörünüzün imzaladığı öğrenim anlaşması, pasaport fotokopisi ve iki fotoğraf. Değişim öğrencileri için harç yok.'],
      ['Elif', 'Odlično. Treba li mi nostrifikacija diplome?', 'Great. Do I need recognition of my diploma? // Prima. Brauche ich eine Anerkennung meines Abschlusses? // Harika. Diploma denkliğine ihtiyacım var mı?'],
      ['Službenica', 'Ne, za razmjenu ne treba. To vam treba samo ako se upisujete na redovni studij.', 'No, not for an exchange. You only need that if you enrol in a regular degree. // Nein, für einen Austausch nicht. Das brauchen Sie nur, wenn Sie sich für ein reguläres Studium einschreiben. // Hayır, değişim için gerekmiyor. Sadece normal bir programa kaydolursanız gerekir.'],
      ['Elif', 'A je li moguće dobiti mjesto u studentskom domu?', 'And is it possible to get a place in a student hall? // Und ist es möglich, einen Platz im Wohnheim zu bekommen? // Yurtta yer bulmak mümkün mü?'],
      ['Službenica', 'Mjesta su ograničena, zato se prijavite što prije, kako biste imali veće šanse. Evo vam obrazac.', 'Places are limited, so apply as soon as possible to have a better chance. Here’s the form. // Die Plätze sind begrenzt, melden Sie sich also so bald wie möglich an, damit Sie bessere Chancen haben. Hier ist das Formular. // Yerler sınırlı, bu yüzden şansınızın daha yüksek olması için mümkün olduğunca çabuk başvurun. İşte form.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Elif study? // Was studiert Elif? // Elif ne okuyor?', ['art history // Kunstgeschichte // sanat tarihi', 'medicine // Medizin // tıp', 'Bosnian // Bosnisch // Boşnakça'], 0),
      C('dialogue_comprehension', 'Does Elif have to pay a tuition fee? // Muss Elif Studiengebühren zahlen? // Elif harç ödemek zorunda mı?', ['No, exchange students don’t pay. // Nein, Austauschstudierende zahlen nicht. // Hayır, değişim öğrencileri ödemiyor.', 'Yes, every semester. // Ja, jedes Semester. // Evet, her dönem.', 'Only for the hall of residence. // Nur fürs Wohnheim. // Sadece yurt için.'], 0),
      C('true_false', 'Elif needs her diploma recognised. // Elif braucht eine Anerkennung ihres Abschlusses. // Elif’in diploma denkliğine ihtiyacı var.', TF, 1),
      C('speaker_intention', 'Why does the clerk say “prijavite se što prije”? // Warum sagt die Beamtin „prijavite se što prije“? // Memur neden “prijavite se što prije” diyor?', ['Because places in the hall are limited. // Weil Wohnheimplätze begrenzt sind. // Çünkü yurtta yerler sınırlı.', 'Because the office is closing. // Weil das Büro schließt. // Çünkü ofis kapanıyor.', 'Because Elif is late. // Weil Elif zu spät ist. // Çünkü Elif geç kaldı.'], 0),
      R('roleplay', 'You want to enrol in a Bosnian language course at a university centre. Ask about documents, price and timetable. // Du willst dich für einen Bosnischkurs an einem Uni-Zentrum anmelden. Frag nach Dokumenten, Preis und Stundenplan. // Bir üniversite merkezinde Boşnakça kursuna kaydolmak istiyorsunuz. Belgeleri, fiyatı ve ders programını sorun.', [
        ['Službenik', 'Dobar dan, izvolite.', 'Good afternoon, how can I help? // Guten Tag, bitte. // İyi günler, buyurun.'],
        ['Ti', '…', true],
        ['Službenik', 'Kurs počinje prvog oktobra. Nastava je dva puta sedmično, navečer.', 'The course starts on the first of October. Classes are twice a week, in the evening. // Der Kurs beginnt am ersten Oktober. Unterricht ist zweimal pro Woche, abends. // Kurs bir ekimde başlıyor. Dersler haftada iki kez, akşamları.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  5: {
    i: 'Listen to an excerpt from a lecture about memory. // Hör einen Ausschnitt aus einer Vorlesung über das Gedächtnis. // Hafıza hakkında bir dersten bir bölüm dinleyin.',
    v: [
      n('predavač', 'm', 'predavači', 'lecturer // der Dozent|der Vortragende // öğretim görevlisi|konuşmacı', { n: 'Female: predavačica. // Weiblich: predavačica. // Kadın: predavačica.' }),
      n('mozak', 'm', 'mozgovi', 'brain // das Gehirn // beyin'),
      vb('povezati', 'povežem,povežu,povezao', 'to connect|to link // verbinden // bağlamak'),
    ],
    s: [
      s('Mozak lakše pamti ono što može povezati s nečim poznatim.', 'The brain remembers more easily what it can connect with something familiar. // Das Gehirn merkt sich leichter, was es mit etwas Bekanntem verbinden kann. // Beyin, tanıdık bir şeyle bağlayabildiğini daha kolay hatırlar.', 'povezati'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'According to the lecturer, what helps memory most? // Was hilft dem Gedächtnis laut Dozentin am meisten? // Konuşmacıya göre hafızaya en çok ne yardım eder?', ['repeating at increasing intervals and sleep // Wiederholen in wachsenden Abständen und Schlaf // artan aralıklarla tekrar ve uyku', 'learning everything the night before // alles in der Nacht davor lernen // her şeyi bir gece önce öğrenmek', 'reading once very carefully // einmal sehr genau lesen // bir kez çok dikkatli okumak'], 0, { i: LISTEN, a: 'Dobar dan, kolege. Danas govorimo o pamćenju. Svi znamo onaj osjećaj: učili smo cijelu noć pred ispit, a sedmicu kasnije ne sjećamo se skoro ničega. Zašto? Mozak zaboravlja ono što ne koristi. Zato je najbolje ponavljati gradivo više puta, s razmacima koji su sve duži: sutradan, pa za nekoliko dana, pa za sedmicu. Drugo, mozak lakše pamti ono što može povezati s nečim poznatim, sa slikom ili s pričom. I treće, nemojte zaboraviti san. Spavajući, mozak sređuje ono što smo naučili tokom dana. (Predavanje je pojednostavljeno.)' }),
      C('listen_select', 'Why do we forget what we learned the night before an exam? // Warum vergessen wir, was wir in der Nacht vor der Prüfung gelernt haben? // Sınavdan önceki gece öğrendiklerimizi neden unutuyoruz?', ['The brain forgets what it doesn’t use. // Das Gehirn vergisst, was es nicht benutzt. // Beyin kullanmadığını unutur.', 'Because we are hungry. // Weil wir hungrig sind. // Aç olduğumuz için.', 'Because the exam is too easy. // Weil die Prüfung zu leicht ist. // Sınav çok kolay olduğu için.'], 0, { i: LISTEN, a: 'Mozak zaboravlja ono što ne koristi.' }),
      Z('listen_complete', '___, mozak sređuje ono što smo naučili tokom dana.', ['Spavajući'], 'While sleeping, the brain organises what we learned during the day. // Im Schlaf ordnet das Gehirn, was wir tagsüber gelernt haben. // Uyurken beyin gün içinde öğrendiklerimizi düzenler.', { i: LISTEN, a: 'Spavajući, mozak sređuje ono što smo naučili tokom dana.' }),
      W('summarization', 'Summarise the lecture’s three tips in 2–3 sentences. // Fasse die drei Tipps in 2–3 Sätzen zusammen. // Dersin üç tavsiyesini 2–3 cümleyle özetleyin.', 20, 50,
        'Predavačica savjetuje da gradivo ponavljamo više puta, s sve dužim razmacima. Novo gradivo treba povezati sa slikom ili pričom. Osim toga, dovoljno sna pomaže mozgu da zapamti ono što smo naučili.',
        ['All three tips are mentioned. // Alle drei Tipps genannt. // Üç tavsiye de belirtildi.', 'I used reported speech or my own words. // Indirekte Rede oder eigene Worte. // Dolaylı anlatım ya da kendi sözlerim.'], { rubric: ['task', 'grammar'], a: 'Ponavljajte gradivo s razmacima koji su sve duži. Povežite novo s nečim poznatim. I nemojte zaboraviti san.' }),
    ],
  },
  6: {
    i: 'Exams and grades: oral, written, average, to pass, to fail … // Prüfungen und Noten: mündlich, schriftlich, Durchschnitt … // Sınavlar ve notlar: sözlü, yazılı, ortalama …',
    r: 'prepisivati',
    v: [
      v('usmeni ispit', 'phrase', 'oral exam // mündliche Prüfung // sözlü sınav'),
      v('pismeni ispit', 'phrase', 'written exam // schriftliche Prüfung // yazılı sınav'),
      n('prosjek', 'm', 'prosjeci', 'average (grade) // der Durchschnitt // ortalama'),
      n('ispitni rok', 'm', 'ispitni rokovi', 'exam period // der Prüfungszeitraum // sınav dönemi'),
      n('kolokvij', 'm', 'kolokviji', 'midterm test // die Zwischenprüfung // ara sınav'),
      vb('pasti na ispitu', 'padnem na ispitu,padnu na ispitu,pao na ispitu', 'to fail an exam // durch eine Prüfung fallen // sınavda kalmak'),
    ],
    s: [
      s('Pismeni sam položila, a usmeni me čeka u junu.', 'I passed the written exam, and the oral is waiting for me in June. // Die schriftliche Prüfung habe ich bestanden, die mündliche steht im Juni an. // Yazılıyı geçtim, sözlü haziranda beni bekliyor.', 'usmeni', { alt: ['Pismeni sam položio, a usmeni me čeka u junu.'] }),
      s('Na fakultetu imam prosjek osam i po.', 'At university I have an average of eight and a half. // An der Uni habe ich einen Durchschnitt von achteinhalb. // Üniversitede ortalamam sekiz buçuk.', 'prosjek'),
      s('Ko prepisuje na ispitu, mora napustiti salu.', 'Anyone who cheats in the exam must leave the room. // Wer bei der Prüfung abschreibt, muss den Saal verlassen. // Sınavda kopya çeken salonu terk etmeli.', 'prepisuje'),
    ],
    c: 'In schools in Bosnia and Herzegovina grades usually go from 1 (nedovoljan, fail) to 5 (odličan, excellent). At many universities a scale from 5 to 10 is used, where 6 is the lowest passing grade. Exams can be written (pismeni) and oral (usmeni), and there are several exam periods (ispitni rokovi) a year. Details vary between institutions. // In Schulen in BiH gehen die Noten meist von 1 (nedovoljan, ungenügend) bis 5 (odličan, ausgezeichnet). An vielen Universitäten gilt eine Skala von 5 bis 10, wobei 6 die niedrigste Bestehensnote ist. Es gibt schriftliche und mündliche Prüfungen und mehrere Prüfungszeiträume pro Jahr. Details unterscheiden sich je nach Einrichtung. // Bosna-Hersek’teki okullarda notlar genellikle 1’den (nedovoljan, başarısız) 5’e (odličan, pekiyi) kadardır. Birçok üniversitede 5–10 arası bir ölçek kullanılır; 6 en düşük geçer nottur. Sınavlar yazılı ve sözlü olabilir, yılda birkaç sınav dönemi vardır. Ayrıntılar kurumdan kuruma değişir.',
    xa: 'o0 t1',
    x: [
      M('word_matching', [['usmeni ispit', 'oral exam // mündliche Prüfung // sözlü sınav'], ['prosjek', 'average // Durchschnitt // ortalama'], ['kolokvij', 'midterm // Zwischenprüfung // ara sınav'], ['pasti na ispitu', 'to fail // durchfallen // sınavda kalmak']]),
      C('antonym_selection', 'položiti ispit ↔ ? // položiti ispit ↔ ? // položiti ispit ↔ ?', ['pasti na ispitu', 'prepisivati', 'upisati se'], 0),
      C('short_reading', 'At many universities in BiH, what is the lowest passing grade? // Was ist an vielen Unis in BiH die niedrigste Bestehensnote? // BiH’deki birçok üniversitede en düşük geçer not kaç?', ['6 // 6 // 6', '1 // 1 // 1', '10 // 10 // 10'], 0, { p: 'Na mnogim fakultetima ocjene su od 5 do 10. Ocjena 5 znači da student nije položio ispit, a 6 je najniža prolazna ocjena.' }),
    ],
  },
  7: {
    i: 'Universities and education in Bosnia and Herzegovina. // Universitäten und Bildung in BiH. // Bosna-Hersek’te üniversiteler ve eğitim.',
    v: [
      n('univerzitet', 'm', 'univerziteti', 'university // die Universität // üniversite'),
      n('medresa', 'f', 'medrese', 'madrasa (Islamic secondary school) // die Medrese // medrese'),
      n('akademija', 'f', 'akademije', 'academy // die Akademie // akademi'),
    ],
    c: 'The University of Sarajevo is the oldest modern university in the country; there are also public universities in Tuzla, Mostar, Banja Luka, Zenica, Bihać and other cities, as well as private universities. Education has a much longer history: the Gazi Husrev-beg madrasa in Sarajevo dates from the 16th century and still works as a secondary school. Many students from BiH study abroad, and many international students come to Sarajevo, for example through exchange programmes. // Die Universität Sarajevo ist die älteste moderne Universität des Landes; staatliche Universitäten gibt es auch in Tuzla, Mostar, Banja Luka, Zenica, Bihać und anderen Städten, dazu private Hochschulen. Bildung hat eine viel längere Geschichte: Die Gazi-Husrev-Beg-Medrese in Sarajevo stammt aus dem 16. Jahrhundert und ist heute noch eine Oberschule. Viele Studierende aus BiH studieren im Ausland, und viele internationale Studierende kommen z. B. über Austauschprogramme nach Sarajevo. // Saraybosna Üniversitesi ülkenin en eski modern üniversitesidir; Tuzla, Mostar, Banja Luka, Zenica, Bihać ve diğer şehirlerde de devlet üniversiteleri ve ayrıca özel üniversiteler vardır. Eğitimin çok daha uzun bir geçmişi vardır: Saraybosna’daki Gazi Hüsrev Bey Medresesi 16. yüzyıldan kalmadır ve bugün hâlâ lise olarak çalışmaktadır. BiH’den birçok öğrenci yurt dışında okur, birçok yabancı öğrenci de örneğin değişim programlarıyla Saraybosna’ya gelir.',
    s: [
      s('Gazi Husrev-begova medresa radi još od šesnaestog stoljeća.', 'The Gazi Husrev-beg madrasa has been working since the sixteenth century. // Die Gazi-Husrev-Beg-Medrese besteht seit dem 16. Jahrhundert. // Gazi Hüsrev Bey Medresesi on altıncı yüzyıldan beri çalışıyor.', 'medresa'),
      s('Studirala sam na Univerzitetu u Tuzli.', 'I studied at the University of Tuzla. // Ich habe an der Universität Tuzla studiert. // Tuzla Üniversitesi’nde okudum.', 'Univerzitetu', { alt: ['Studirao sam na Univerzitetu u Tuzli.'] }),
    ],
    xa: 't1',
    x: [
      C('short_reading', 'Which statement is true? // Welche Aussage stimmt? // Hangi ifade doğru?', ['The Gazi Husrev-beg madrasa is still a school today. // Die Medrese ist heute noch eine Schule. // Medrese bugün hâlâ bir okul.', 'There is only one university in BiH. // Es gibt nur eine Universität in BiH. // BiH’de tek bir üniversite var.', 'No foreign students come to Sarajevo. // Keine ausländischen Studierenden kommen nach Sarajevo. // Saraybosna’ya yabancı öğrenci gelmiyor.'], 0, { p: 'U Bosni i Hercegovini postoji više javnih i privatnih univerziteta. Gazi Husrev-begova medresa u Sarajevu ima dugu tradiciju i i danas radi kao srednja škola. Na sarajevske fakultete dolaze i strani studenti.' }),
      W('open_question', 'Compare the education system of your country with what you know about BiH (50–70 words): grades, exams, university. // Vergleiche das Bildungssystem deines Landes mit BiH (50–70 Wörter). // Ülkenizin eğitim sistemini BiH ile karşılaştırın (50–70 kelime).', 50, 70,
        'U Njemačkoj su ocjene u školi od 1 do 6, ali je 1 najbolja ocjena, a ne najgora kao u Bosni! Na fakultetu imamo i pismene i usmene ispite, kao i u BiH. Studij je na većini javnih univerziteta besplatan, ali je život u velikim gradovima skup.', ck('task', 'conn', 'len'), { rubric: ['task', 'vocabulary', 'coherence'] }),
    ],
  },
  8: {
    i: 'Write about your learning goals. // Schreib über deine Lernziele. // Öğrenme hedefleriniz hakkında yazın.',
    r: 'postici cilj',
    v: [
      vb('poboljšati', 'poboljšam,poboljšaju,poboljšao', 'to improve // verbessern // geliştirmek|iyileştirmek'),
      n('nivo', 'm', 'nivoi', 'level // das Niveau // seviye'),
      v('do kraja godine', 'phrase', 'by the end of the year // bis Ende des Jahres // yıl sonuna kadar'),
    ],
    s: [
      s('Do kraja godine želim postići nivo B1.', 'By the end of the year I want to reach level B1. // Bis Ende des Jahres möchte ich das Niveau B1 erreichen. // Yıl sonuna kadar B1 seviyesine ulaşmak istiyorum.', 'postići'),
    ],
    xa: 't0',
    x: [
      W('informal_email', 'Write to your Bosnian teacher Amela (90–120 words): what you have achieved so far, your goals for the next months, what you will do to reach them (use kako bih / da bih at least twice) and one question. // Schreib an deine Bosnischlehrerin Amela (90–120 Wörter): bisherige Fortschritte, Ziele, Maßnahmen (mind. zweimal kako bih / da bih), eine Frage. // Boşnakça öğretmeniniz Amela’ya yazın (90–120 kelime): şimdiye kadar başardıklarınız, hedefleriniz, bunlar için ne yapacağınız (en az iki kez kako bih / da bih) ve bir soru.', 90, 120,
        'Draga Amela,\nželio bih Vam zahvaliti na kursu. Prije godinu dana nisam znao ni pozdraviti, a danas mogu razgovarati s komšijama i čitati kratke članke.\nMoj cilj je da do kraja godine postignem nivo B1. Svaki dan ću slušati bosanski radio kako bih bolje razumio brzi govor. Osim toga, pisat ću kratki dnevnik da bih vježbao perfekat i padeže. Jednom sedmično ću se naći s Harisom, mojim partnerom za jezičku razmjenu.\nImam jedno pitanje: da li biste mi mogli preporučiti neku knjigu koja nije preteška?\nSrdačan pozdrav,\nTom',
        ck('greet', 'At least two purpose clauses (kako bih / da bih). // Mindestens zwei Zwecksätze. // En az iki amaç cümlesi.', 'Achievements, goals and actions. // Fortschritte, Ziele, Maßnahmen. // Başarılar, hedefler ve eylemler.', 'len'), { rubric: ['task', 'grammar', 'vocabulary', 'coherence'] }),
    ],
  },
  9: {
    i: 'Present a learning tip to your class. // Stell deiner Klasse einen Lerntipp vor. // Sınıfınıza bir öğrenme tavsiyesi sunun.',
    v: [
      v('meni lično', 'phrase', 'for me personally // mir persönlich // bana şahsen'),
      v('isprobati', 'verb', 'to try out // ausprobieren // denemek', { f: { '1sg': 'isprobam', '3pl': 'isprobaju', 'perfekat-m': 'isprobao' } }),
    ],
    s: [
      s('Meni lično najviše pomažu kartice s riječima.', 'What helps me personally most is word cards. // Mir persönlich helfen Wortkarten am meisten. // Bana şahsen en çok kelime kartları yardım ediyor.', 'Meni lično'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present one learning tip in 1 minute: what it is, how you use it, why it works, and invite others to try it. // Stell einen Lerntipp in 1 Minute vor. // Bir öğrenme tavsiyesini 1 dakikada sunun.', m: 'Želim vam predstaviti jednu jednostavnu tehniku: učenje s karticama. Na jednu stranu napišem riječ na bosanskom, a na drugu na turskom. Svaki dan ponavljam kartice, a one koje znam stavim u posebnu kutiju i ponovim ih tek za sedmicu. Tako ne gubim vrijeme na riječi koje već znam. Meni lično to puno pomaže kako bih zapamtila nove riječi. Isprobajte i vi!' }),
      P('answer_spoken_question', { q: 'Šta radiš kako bi zapamtio/zapamtila nove riječi?', m: 'Pišem rečenice s novim riječima i čitam ih naglas kako bih ih lakše zapamtio.' }),
    ],
  },
  10: {
    i: 'Review: learning, purpose clauses, exams, universities. // Wiederholung: Lernen, Zwecksätze, Prüfungen, Universitäten. // Tekrar: öğrenme, amaç cümleleri, sınavlar, üniversiteler.',
    r: '*', xm: 6,
    s: [
      s('Ponavljam gradivo svake večeri kako ne bih zaboravio.', 'I review the material every evening so that I don’t forget. // Ich wiederhole den Stoff jeden Abend, damit ich nichts vergesse. // Unutmamak için her akşam konuları tekrar ediyorum.', 'kako ne bih', { alt: ['Ponavljam gradivo svake večeri kako ne bih zaboravila.'] }),
    ],
    xa: 'o0 d0',
    x: [
      C('tense_selection', 'Ustali su rano kako ___ stigli na ispit. // … // …', ['bi', 'bismo', 'bih'], 0, { i: FORM }),
      C('vocabulary_in_context', 'Nisam učio, pa sam ___ na ispitu. // … // …', ['pao', 'položio', 'prepisao'], 0),
      I('sentence_transformation', 'Join with kako bi: “Lejla štedi. Želi putovati u Japan.” → // Mit kako bi: // kako bi ile:', 'Lejla štedi kako bi putovala u Japan.|Lejla štedi kako bi mogla putovati u Japan.'),
      C('listen_select', 'Why is Haris happy? // Warum freut sich Haris? // Haris neden mutlu?', ['He passed a difficult exam. // Er hat eine schwere Prüfung bestanden. // Zor bir sınavı geçti.', 'He got a scholarship. // Er hat ein Stipendium bekommen. // Burs aldı.', 'The exam was postponed. // Die Prüfung wurde verschoben. // Sınav ertelendi.'], 0, { i: LISTEN, a: 'Ljudi, položio sam statistiku! Treći put, ali položio sam! Dobio sam sedmicu. Večeras častim, idemo na ćevape!' }),
      R('interactive_conversation', 'Talk with Lejla about how you learn Bosnian and what you find difficult. // Sprich mit Lejla darüber, wie du Bosnisch lernst und was schwer ist. // Lejla’yla Boşnakçayı nasıl öğrendiğinizi ve neyin zor olduğunu konuşun.', [
        ['Lejla', 'Kako ti ide bosanski? Šta ti je najteže?', 'How’s your Bosnian going? What do you find hardest? // Wie läuft es mit dem Bosnisch? Was ist am schwersten? // Boşnakçan nasıl gidiyor? En çok ne zorluyor?'],
        ['Ti', '…', true],
        ['Lejla', 'A šta radiš kako bi to popravio/popravila?', 'And what do you do to improve that? // Und was tust du, um das zu verbessern? // Peki bunu düzeltmek için ne yapıyorsun?'],
        ['Ti', '…', true],
        ['Lejla', 'Ako hoćeš, možemo se čuti jednom sedmično da vježbaš razgovor.', 'If you want, we can talk once a week so that you can practise conversation. // Wenn du willst, können wir einmal pro Woche telefonieren, damit du Gespräche übst. // İstersen konuşma pratiği yapman için haftada bir görüşebiliriz.'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
