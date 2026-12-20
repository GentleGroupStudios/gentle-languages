// B2 c05 Migracije – Migration and diaspora
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Migration: emigrants, immigrants, integration, roots. // Migration: Auswanderer, Einwanderer, Integration, Wurzeln. // Göç: göçmenler, entegrasyon, kökler.',
    r: 'iseljavanje povratak dijaspora zavicaj',
    v: [
      n('iseljenik', 'm', 'iseljenici', 'emigrant // der Auswanderer // göçmen (giden)', { n: 'Feminine: iseljenica. // Weiblich: iseljenica. // Dişil: iseljenica.' }),
      n('useljenik', 'm', 'useljenici', 'immigrant // der Einwanderer // göçmen (gelen)'),
      n('tuđina', 'f', null, 'foreign land|abroad (emotional) // die Fremde // gurbet|yaban ellerde'),
      n('nostalgija', 'f', null, 'nostalgia|homesickness // die Nostalgie|das Heimweh // nostalji|sıla hasreti'),
      n('integracija', 'f', null, 'integration // die Integration // entegrasyon|uyum'),
      n('radna dozvola', 'f', 'radne dozvole', 'work permit // die Arbeitserlaubnis // çalışma izni'),
      n('dvojno državljanstvo', 'n', null, 'dual citizenship // die doppelte Staatsbürgerschaft // çifte vatandaşlık'),
      n('korijeni', 'm', null, 'roots (origin) // die Wurzeln // kökler', { n: 'Plural noun; singular korijen = root. // Plural; Singular korijen. // Çoğul; tekili korijen.' }),
      v('trbuhom za kruhom', 'phrase', 'in search of a living (lit. with the belly after bread) // um das tägliche Brot zu verdienen // ekmek parası peşinde', { reg: 'colloquial' }),
    ],
    s: [
      s('Njegov djed je šezdesetih otišao trbuhom za kruhom u Njemačku.', 'His grandfather left for Germany in the sixties to earn a living. // Sein Großvater ging in den Sechzigern nach Deutschland, um sein Brot zu verdienen. // Dedesi altmışlarda ekmek parası için Almanya’ya gitti.', 'trbuhom za kruhom'),
      s('Iako je rođena u Švedskoj, svoje korijene nikad nije zaboravila.', 'Although she was born in Sweden, she never forgot her roots. // Obwohl sie in Schweden geboren ist, hat sie ihre Wurzeln nie vergessen. // İsveç’te doğmuş olmasına rağmen köklerini hiç unutmadı.', 'korijene'),
      s('Za integraciju je najvažnije naučiti jezik.', 'For integration, the most important thing is to learn the language. // Für die Integration ist das Wichtigste, die Sprache zu lernen. // Entegrasyon için en önemlisi dili öğrenmektir.', 'integraciju'),
    ],
    xa: 'o2 t0',
    x: [
      C('antonym_selection', 'iseljenik', ['useljenik', 'povratnik', 'putnik'], 0, { i: I2.ant }),
      M('word_matching', [['tuđina', 'foreign land // die Fremde // gurbet'], ['nostalgija', 'homesickness // Heimweh // sıla hasreti'], ['radna dozvola', 'work permit // Arbeitserlaubnis // çalışma izni'], ['korijeni', 'roots // Wurzeln // kökler']]),
      C('vocabulary_in_context', 'U ___ je teško, ali ovdje je, kažu, još teže.', ['tuđini', 'integraciji', 'nostalgiji'], 0),
      I('vocabulary_recall', 'dual citizenship // doppelte Staatsbürgerschaft // çifte vatandaşlık', 'dvojno državljanstvo', { i: I2.word }),
    ],
  },
  2: {
    i: 'Read letters between a grandmother in Bihać and her grandson in Canada. Both are invented. // Lies Briefe zwischen einer Oma in Bihać und ihrem Enkel in Kanada. Beide sind erfunden. // Bihać’taki bir nine ile Kanada’daki torunu arasındaki mektupları okuyun. İkisi de uydurmadır.',
    r: 'odrastati pamtiti',
    v: [
      v('ni traga ni glasa', 'phrase', 'no sign of life (lit. neither trace nor voice) // kein Lebenszeichen // ne iz ne ses'),
    ],
    rd: rd2('Pisma iz tuđine', 'message',
      `${FIC}\n\nDragi moj Adnane,\n\nevo ti nana opet piše, iako znam da ti je lakše pisati poruke. Ali pismo je pismo – može se čuvati u ladici i čitati kad zaboli. Kod nas je sve po starom. Una je ovog proljeća bila velika, a trešnje su rodile kao nikad. Svaki put kad ih beremo, sjetim se kako si kao mali pao s one niske grane i plakao više od straha nego od boli.\n\nPitaš me u zadnjoj poruci da li mi je teško što ste svi otišli. Neću te lagati: jeste. Ali pamtim i ja kako je bilo kad je tvoj djed otišao u Austriju, sedamdesetih. Mjesecima ni traga ni glasa, a onda pismo, i u njemu fotografija ispred neke fabrike. Tada sam mislila da se nikad neće vratiti. Vratio se. Možda ćeš i ti.\n\nTvoja nana\n\n---\n\nDraga nano,\n\nhvala ti na pismu. Pročitao sam ga tri puta, pa sam ga dao i Emily da ga prevede aplikacijom – kaže da nikad nije čitala nešto tako lijepo, iako je prevod bio užasan. Ovdje je dobro. Posao je siguran, stan je topao, ali ponekad navečer osjetim nostalgiju tako jaku da bih sjeo u auto i vozio do Bihaća, da nema okeana između nas.\n\nNe znam da li ću se vratiti. Djeca odrastaju ovdje i govore engleski bolje nego bosanski. Ali obećavam ti jedno: svako ljeto ćemo doći, i naučit ću ih da beru trešnje – s niske grane.\n\nTvoj Adnan`,
      [['kad zaboli', 'when it hurts // wenn es weh tut // acıdığında'], ['sve po starom', 'everything as usual // alles beim Alten // her şey eskisi gibi'], ['roditi', 'to bear fruit (of trees) // tragen (Obstbaum) // meyve vermek'], ['brati', 'to pick (fruit) // pflücken // toplamak (meyve)'], ['užasan', 'terrible // furchtbar // berbat']],
      [
        qi('O čemu se najviše govori u pismima?', ['o vezi s porodicom i domom uprkos udaljenosti', 'o poslu u Kanadi', 'o putovanju avionom'], 0),
        qs('Gdje je otišao Adnanov djed sedamdesetih?', ['u Austriju', 'u Kanadu', 'u Njemačku'], 0),
        qm('Zašto nana piše pismo, a ne poruku?', ['Pismo se može čuvati i ponovo čitati.', 'Ne zna pisati poruke.', 'Nema mobitel.'], 0),
        qt('Adnan je odlučio da se vrati u Bihać.', 1),
        qv('„Ni traga ni glasa“ znači …', ['nikakvih vijesti', 'mnogo pisama', 'tišina u kući'], 0),
      ]),
    x: [
      W('informal_email', 'Answer Adnan as his cousin from Bihać (90–120 words): tell him news from home and what you think about returning. // Antworte Adnan als sein Cousin aus Bihać (90–120 Wörter). // Bihać’tan kuzeni olarak Adnan’a cevap yazın (90–120 kelime).', 90, 120, 'Ćao Adnane,\n\nnana mi je pokazala tvoje pismo – plakala je, ali od sreće. Kod nas ništa novo: ja i dalje radim u hotelu, sezona je bila dobra. Na Uni je ovog ljeta bilo više turista nego ikad, pola ih je iz dijaspore. Pitaš se da li da se vratiš. Iskreno, ne znam šta bih ti savjetovao. Plate ovdje nisu kao tamo, ali život je mirniji i svi smo tu. Možda prvo dođite na duže ljeto, pa vidite. Trešnje vas čekaju!\n\nPozdrav svima,\nKenan', ck2('greet', 'past', 'opin', 'len'), { rubric: ['task', 'vocabulary', 'grammar', 'coherence'] }),
    ],
  },
  3: {
    i: 'Reported speech: rekao je da će …, pitala je da li …, zamolio me da … // Indirekte Rede: rekao je da će …, pitala je da li … // Dolaylı anlatım: rekao je da će …, pitala je da li …',
    r: 'tvrditi navesti obecati',
    v: [
      vb('poricati', 'poričem,poriču,poricao', 'to deny // leugnen|bestreiten // inkâr etmek'),
      vb('upozoriti', 'upozorim,upozore,upozorio', 'to warn // warnen // uyarmak'),
      vb('priznati', 'priznam,priznaju,priznao', 'to admit|to recognise // zugeben|anerkennen // itiraf etmek|tanımak'),
    ],
    s: [
      s('Emir je rekao da će ostati u Beču još dvije godine.', 'Emir said he would stay in Vienna for two more years. // Emir sagte, er werde noch zwei Jahre in Wien bleiben. // Emir Viyana’da iki yıl daha kalacağını söyledi.', 'da će ostati'),
      s('Priznala je da joj u početku nije bilo lako.', 'She admitted that it wasn’t easy for her at first. // Sie gab zu, dass es anfangs nicht leicht für sie war. // Başta kendisi için kolay olmadığını itiraf etti.', 'Priznala'),
      s('Upozorili su nas da se diploma tamo ne priznaje automatski.', 'They warned us that the degree isn’t recognised automatically there. // Sie warnten uns, dass das Diplom dort nicht automatisch anerkannt wird. // Diplomanın orada otomatik olarak tanınmadığı konusunda bizi uyardılar.', 'Upozorili'),
    ],
    g: gn('bs-g-reported-speech-advanced', 'Bosnian keeps the original tense in reported speech (no backshift): „Ostat ću.“ → Rekao je da će ostati. Yes/no questions: da li … (Pitala je da li dolazim); wh-questions keep the question word (Pitao je gdje radim). Requests and commands: da + present (Zamolio me da mu pošaljem dokumente). Change pronouns and time words logically (sutra → sutradan). Reporting verbs: tvrditi, navesti, istaći, priznati, poricati, upozoriti, obećati, dodati. // Keine Zeitverschiebung: „Ostat ću.“ → Rekao je da će ostati. Ja/Nein-Fragen: da li; W-Fragen behalten das Fragewort; Bitten: da + Präsens. Pronomen/Zeitangaben anpassen. Verben: tvrditi, priznati, poricati, upozoriti … // Zaman kaydırması yok: „Ostat ću.“ → Rekao je da će ostati. Evet/hayır soruları: da li; soru kelimeleri korunur; ricalar: da + şimdiki zaman. Zamirler ve zaman sözcükleri uyarlanır. Fiiller: tvrditi, priznati, poricati, upozoriti …',
      [['Majka ga je pitala kad će doći kući za Bajram.', 'His mother asked him when he would come home for Bajram. // Seine Mutter fragte ihn, wann er zu Bajram nach Hause komme. // Annesi ona bayramda eve ne zaman geleceğini sordu.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Report: Lejla: „Ne želim se vratiti.“ → Lejla je rekla … // Indirekte Rede: // Dolaylı anlatım:', 'Lejla je rekla da se ne želi vratiti.|Lejla je rekla da ne želi da se vrati.'),
      I('sentence_transformation', 'Report the request: Mama: „Pošalji mi slike!“ → Mama me zamolila … // Bitte wiedergeben: // Ricayı aktarın:', 'Mama me zamolila da joj pošaljem slike.'),
      I('sentence_transformation', 'Report the question: Tarik: „Da li imaš radnu dozvolu?“ → Tarik me pitao … // Frage wiedergeben: // Soruyu aktarın:', 'Tarik me pitao da li imam radnu dozvolu.|Tarik me pitao imam li radnu dozvolu.'),
      C('correct_sentence_selection', WHICH, ['Rekao je da će doći u julu.', 'Rekao je da bi došao u julu. (for „Doći ću u julu.“)', 'Rekao je ako će doći u julu.'], 0),
    ],
  },
  4: {
    i: 'Listen: three short diaspora stories. All speakers are invented. // Hör drei kurze Diaspora-Geschichten. Alle Sprecher sind erfunden. // Üç kısa diaspora hikâyesi dinleyin. Tüm konuşmacılar uydurmadır.',
    v: [
      n('priznavanje diplome', 'n', null, 'recognition of a degree // die Anerkennung des Abschlusses // diploma denkliği'),
      n('prekvalifikacija', 'f', 'prekvalifikacije', 'retraining // die Umschulung // yeniden meslek edinme'),
      v('prvi put', 'phrase', 'for the first time // zum ersten Mal // ilk kez', { id: 'prvi-put-b2' }),
    ],
    s: [
      s('Priznavanje diplome trajalo je gotovo dvije godine.', 'The recognition of the degree took almost two years. // Die Anerkennung des Abschlusses dauerte fast zwei Jahre. // Diplomanın tanınması neredeyse iki yıl sürdü.', 'Priznavanje diplome'),
    ],
    xa: 'd0',
    x: [
      M('listen_match', [['Medina (Berlin)', 'medicinska sestra, prekvalifikacija nije bila potrebna'], ['Damir (Chicago)', 'inženjer koji je prvo vozio kamion'], ['Sanela (Istanbul)', 'otvorila je restoran bosanske hrane']], { i: 'Who is who? // Wer ist wer? // Kim kimdir?', a: 'Medina, Berlin: Ja sam medicinska sestra. Diploma mi je priznata nakon godinu dana, prekvalifikacija nije bila potrebna, ali njemački sam morala učiti noću. – Damir, Chicago: Kući sam bio inženjer. Ovdje sam prve tri godine vozio kamion, jer priznavanje diplome traje, a račune treba plaćati. – Sanela, Istanbul: Udala sam se za Turčina i preselila se. Prvi put sam napravila pitu za komšije i sad imam mali restoran bosanske hrane. Svi su izmišljeni likovi.' }),
      C('extended_listening', 'What do all three stories have in common? // Was haben alle drei Geschichten gemeinsam? // Üç hikâyenin ortak noktası ne?', ['The beginning abroad was hard, but they found their way. // Der Anfang war schwer, aber sie fanden ihren Weg. // Yurt dışında başlangıç zordu ama yollarını buldular.', 'They all want to return immediately. // Alle wollen sofort zurück. // Hepsi hemen dönmek istiyor.', 'They all work in medicine. // Alle arbeiten in der Medizin. // Hepsi sağlık alanında çalışıyor.'], 0, { i: LISTEN, a: 'Ja sam njemački morala učiti noću. Prve tri godine sam vozio kamion. Sad imam mali restoran bosanske hrane.' }),
      C('specific_information', 'Why did Damir drive a truck at first? // Warum fuhr Damir zuerst LKW? // Damir başta neden kamyon şoförlüğü yaptı?', ['His degree wasn’t recognised yet. // Sein Abschluss war noch nicht anerkannt. // Diploması henüz tanınmamıştı.', 'He liked driving. // Er fuhr gern. // Araba kullanmayı seviyordu.', 'He had no degree. // Er hatte keinen Abschluss. // Diploması yoktu.'], 0, { a: 'Kući sam bio inženjer. Ovdje sam prve tri godine vozio kamion, jer priznavanje diplome traje.' }),
    ],
  },
  5: {
    i: 'The past verbal adverb: došavši, vidjevši, završivši (having arrived, having seen …). // Das Adverbialpartizip der Vorzeitigkeit: došavši, vidjevši. // Geçmiş ulaç: došavši, vidjevši.',
    r: 'rekavsi',
    v: [
      v('došavši', 'adverb', 'having arrived|after arriving // angekommen|nachdem er/sie gekommen war // gelince|varınca'),
      v('vidjevši', 'adverb', 'having seen|on seeing // als er/sie sah // görünce'),
      v('završivši', 'adverb', 'having finished // nachdem er/sie beendet hatte // bitirince|bitirdikten sonra'),
    ],
    s: [
      s('Došavši u Njemačku, prvo je morao naučiti jezik.', 'Having arrived in Germany, he first had to learn the language. // In Deutschland angekommen, musste er zuerst die Sprache lernen. // Almanya’ya gelince önce dili öğrenmesi gerekti.', 'Došavši'),
      s('Vidjevši koliko su plate niske, odlučila je otići.', 'Seeing how low the wages were, she decided to leave. // Als sie sah, wie niedrig die Löhne waren, beschloss sie zu gehen. // Maaşların ne kadar düşük olduğunu görünce gitmeye karar verdi.', 'Vidjevši'),
      s('Završivši fakultet, vratio se u rodni grad.', 'Having finished university, he returned to his hometown. // Nach dem Studium kehrte er in seine Heimatstadt zurück. // Üniversiteyi bitirince memleketine döndü.', 'Završivši'),
    ],
    g: gn('bs-g-verbal-adverb-past', 'The past verbal adverb (glagolski prilog prošli) is formed from perfective verbs: masculine perfect participle stem + -vši / -avši: došao → došavši, vidio → vidjevši, završio → završivši, rekao → rekavši. It does not change, refers to the same subject as the main clause and expresses an action completed before the main action. It belongs to written and formal style; in speech use kad/nakon što: Kad je došao u Njemačku … // Adverbialpartizip der Vorzeitigkeit (nur perfektiv): došavši, vidjevši, završivši, rekavši; unveränderlich, gleiches Subjekt, vorzeitig. Schriftsprachlich; mündlich kad/nakon što. // Geçmiş ulaç (sadece bitmiş fiiller): došavši, vidjevši, završivši, rekavši; değişmez, aynı özne, önce olan eylem. Yazı dili; konuşmada kad/nakon što.',
      [['Pročitavši pismo, nana je dugo šutjela.', 'Having read the letter, grandma was silent for a long time. // Nachdem sie den Brief gelesen hatte, schwieg Oma lange. // Mektubu okuduktan sonra nine uzun süre sustu.']]),
    xa: 'o0 t2',
    x: [
      M('word_matching', [['došao', 'došavši'], ['vidio', 'vidjevši'], ['pročitao', 'pročitavši'], ['otišao', 'otišavši']], { i: 'Make the past verbal adverb. // Bilde das Adverbialpartizip. // Geçmiş ulacı yapın.' }),
      I('sentence_transformation', 'Use a past verbal adverb: “Kad je završila školu, otišla je u Irsku.” → // Mit Adverbialpartizip: // Geçmiş ulaçla:', 'Završivši školu, otišla je u Irsku.'),
      C('correct_sentence_selection', 'Which sentence is correct (same subject)? // Welcher Satz ist richtig (gleiches Subjekt)? // Hangi cümle doğru (aynı özne)?', ['Stigavši kući, Amra je nazvala mamu.', 'Stigavši kući, mama je nazvala Amru. (Amra stigla)', 'Stigavši kući, telefon je zazvonio.'], 0, { x: 'The adverb must refer to the subject of the main clause. // Das Partizip muss sich auf das Subjekt beziehen. // Ulaç ana cümlenin öznesine ait olmalı.' }),
      Z('affix_exercise', 'Napisa___ pismo, nana ga je stavila u ladicu.', ['vši'], 'Having written the letter, grandma put it in the drawer. // Nachdem Oma den Brief geschrieben hatte, legte sie ihn in die Schublade. // Mektubu yazdıktan sonra nine onu çekmeceye koydu.'),
    ],
  },
  6: {
    i: 'Summer return: a family from Germany arrives in their village near Zvornik. // Sommerliche Heimkehr: eine Familie aus Deutschland kommt in ihr Dorf bei Zvornik. // Yaz dönüşü: Almanya’dan bir aile Zvornik yakınlarındaki köylerine geliyor.',
    r: 'dijasporac',
    v: [
      n('vikendica', 'f', 'vikendice', 'holiday cottage // das Ferienhaus|die Datscha // yazlık ev'),
      n('red na granici', 'm', null, 'queue at the border // die Schlange an der Grenze // sınırdaki kuyruk'),
      vb('odomaćiti se', 'odomaćim se,odomaće se,odomaćio se', 'to settle in|to feel at home // heimisch werden // alışmak|kendini evinde hissetmek'),
    ],
    d: dl('Ljeto u domovini // Sommer in der Heimat // Memlekette yaz', 'Selma (16), born in Stuttgart, arrives with her parents at her grandfather’s house. Her cousin Tarik lives in the village. // Selma (16), in Stuttgart geboren, kommt mit ihren Eltern beim Haus des Großvaters an. Ihr Cousin Tarik lebt im Dorf. // Stuttgart doğumlu Selma (16) ailesiyle dedesinin evine geliyor. Kuzeni Tarik köyde yaşıyor.', [
      ['Tarik', 'E, stigli ste! Kako je bilo na putu?', 'Hey, you’ve arrived! How was the journey? // Na, ihr seid da! Wie war die Fahrt? // Geldiniz! Yolculuk nasıldı?'],
      ['Selma', 'Dugo. Četrnaest sati, od toga tri u redu na granici. Tata je rekao da je prošle godine bilo još gore.', 'Long. Fourteen hours, three of them in the queue at the border. Dad said it was even worse last year. // Lang. Vierzehn Stunden, davon drei in der Schlange an der Grenze. Papa sagt, letztes Jahr war es noch schlimmer. // Uzun. On dört saat, üçü sınırdaki kuyrukta. Babam geçen yıl daha da kötü olduğunu söyledi.'],
      ['Tarik', 'Navikni se, to je dijasporska tradicija. A jesi li gladna? Djed je od jutra pekao janje.', 'Get used to it, it’s a diaspora tradition. Are you hungry? Grandpa has been roasting lamb since this morning. // Gewöhn dich dran, das ist Diaspora-Tradition. Hast du Hunger? Opa brät seit dem Morgen Lamm. // Alış, bu bir diaspora geleneği. Aç mısın? Dedem sabahtan beri kuzu çeviriyor.'],
      ['Selma', 'Uvijek. Ali prvo moram nešto priznati: moj bosanski je postao malo… zarđao.', 'Always. But first I have to admit something: my Bosnian has got a bit… rusty. // Immer. Aber zuerst muss ich etwas zugeben: Mein Bosnisch ist ein bisschen … eingerostet. // Her zaman. Ama önce bir şey itiraf etmeliyim: Boşnakçam biraz… paslandı.'],
      ['Tarik', 'Ma čujem, govoriš kao Švabica. „Tata je rekao da je bilo još gore“ – pravilno, a niko tako ne priča u selu.', 'Oh, I can hear it, you talk like a German girl. “Dad said it was even worse” – correct, but nobody talks like that in the village. // Ach, ich hör’s, du redest wie eine Deutsche. Korrekt, aber so redet im Dorf keiner. // Ah, duyuyorum, Alman kızı gibi konuşuyorsun. Doğru ama köyde kimse öyle konuşmaz.'],
      ['Selma', 'Hej! Za dvije sedmice ću se odomaćiti, vidjet ćeš. Prošlog ljeta sam na kraju i sanjala na bosanskom.', 'Hey! In two weeks I’ll have settled in, you’ll see. Last summer I even dreamt in Bosnian in the end. // He! In zwei Wochen bin ich wieder heimisch, wirst sehen. Letzten Sommer habe ich am Ende sogar auf Bosnisch geträumt. // Hey! İki haftaya alışırım, görürsün. Geçen yaz sonunda Boşnakça rüya bile gördüm.'],
      ['Tarik', 'Dobro, dobro. A ja ću tebi priznati nešto: ja jedva čekam da ti dođeš, jer onda svi idemo na Drinu.', 'All right, all right. And I’ll admit something to you: I can’t wait for you to come, because then we all go to the Drina. // Schon gut. Und ich gebe dir was zu: Ich kann es kaum erwarten, dass du kommst, denn dann fahren wir alle an die Drina. // Tamam, tamam. Ben de sana bir şey itiraf edeyim: gelmeni sabırsızlıkla bekliyorum, çünkü o zaman hep birlikte Drina’ya gidiyoruz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'How long did the journey take? // Wie lange dauerte die Fahrt? // Yolculuk ne kadar sürdü?', ['14 hours // 14 Stunden // 14 saat', '3 hours // 3 Stunden // 3 saat', 'two days // zwei Tage // iki gün'], 0),
      C('speaker_intention', '“Govoriš kao Švabica.” – Tarik … // Tarik … // Tarik …', ['teases Selma affectionately // neckt Selma liebevoll // Selma’ya sevecen bir şekilde takılıyor', 'insults Selma seriously // beleidigt Selma ernsthaft // Selma’ya ciddi olarak hakaret ediyor', 'praises her German // lobt ihr Deutsch // Almancasını övüyor'], 0),
      I('sentence_transformation', 'Report what Selma said: „Moj bosanski je zarđao.“ → Selma je priznala … // Indirekte Rede: // Dolaylı anlatım:', 'Selma je priznala da joj je bosanski zarđao.|Selma je priznala da je njen bosanski zarđao.'),
      C('dialogue_completion', '„Kako je bilo na putu?“ – „___“ // Ergänze den Dialog. // Diyaloğu tamamlayın.', ['Naporno – tri sata smo čekali na granici.', 'Hvala, dobro sam.', 'Put je dug četrnaest kilometara.'], 0),
    ],
  },
  7: {
    i: 'Gastarbajteri: the Yugoslav “guest workers”. // Gastarbajteri: die jugoslawischen Gastarbeiter. // Gastarbajteri: Yugoslav misafir işçiler.',
    v: [
      n('gastarbajter', 'm', 'gastarbajteri', 'guest worker // der Gastarbeiter // misafir işçi|gurbetçi'),
      n('sporazum o zapošljavanju', 'm', null, 'labour recruitment agreement // das Anwerbeabkommen // işgücü anlaşması'),
      v('privremeno', 'adverb', 'temporarily // vorübergehend // geçici olarak'),
    ],
    c: 'From the 1960s onwards, hundreds of thousands of workers from socialist Yugoslavia, including many from Bosnia and Herzegovina, went to work in West Germany, Austria, Switzerland and other countries under labour agreements; Yugoslavia signed such an agreement with West Germany in 1968. They were called “Gastarbeiter” – in Bosnian “gastarbajteri” – because both sides expected the stay to be temporary. Many did return, often building large houses in their home villages with the money they had earned; many others stayed and brought their families. The figure of the gastarbajter who comes home every summer in a car loaded with gifts appears in films, songs and jokes, sometimes with affection and sometimes with mockery. Turkish readers will recognise the parallel with Turkish “gurbetçiler”, who went to Germany under a similar agreement from 1961. Today’s emigration from BiH has different causes and forms, but the word is still heard. (Dates to be checked by a reviewer.) // Ab den 1960er Jahren gingen Hunderttausende Arbeiter aus dem sozialistischen Jugoslawien, darunter viele aus BiH, im Rahmen von Abkommen nach Westdeutschland, Österreich, in die Schweiz und andere Länder; mit der BRD schloss Jugoslawien 1968 ein Anwerbeabkommen. Man nannte sie „Gastarbeiter“, weil beide Seiten einen vorübergehenden Aufenthalt erwarteten. Viele kehrten zurück und bauten mit dem Verdienst große Häuser in ihren Dörfern; viele blieben und holten ihre Familien nach. Die Figur des Gastarbeiters, der jeden Sommer mit einem vollbeladenen Auto heimkommt, findet sich in Filmen, Liedern und Witzen. Türkische Leser kennen die Parallele zu den „gurbetçiler“, die ab 1961 nach einem ähnlichen Abkommen nach Deutschland gingen. (Daten noch zu prüfen.) // 1960’lardan itibaren, aralarında Bosna-Hersek’ten pek çok kişinin de bulunduğu yüz binlerce sosyalist Yugoslavya işçisi işgücü anlaşmalarıyla Batı Almanya, Avusturya, İsviçre ve başka ülkelere çalışmaya gitti; Yugoslavya Batı Almanya ile 1968’de böyle bir anlaşma imzaladı. İki taraf da kalışın geçici olacağını düşündüğü için onlara “Gastarbeiter” – Boşnakçada “gastarbajteri” – dendi. Birçoğu geri döndü ve kazandıkları parayla köylerinde büyük evler yaptı; birçoğu da kaldı ve ailesini yanına aldı. Her yaz hediyelerle dolu arabasıyla eve gelen gastarbajter figürü filmlerde, şarkılarda ve fıkralarda yer alır. Türk okurlar, 1961’den itibaren benzer bir anlaşmayla Almanya’ya giden gurbetçilerle olan benzerliği fark edecektir. (Tarihler gözden geçirilmelidir.)',
    s: [
      s('Otišli su privremeno, na dvije-tri godine, a ostali su cijeli život.', 'They left temporarily, for two or three years, and stayed their whole lives. // Sie gingen vorübergehend, für zwei, drei Jahre, und blieben ihr ganzes Leben. // Geçici olarak, iki üç yıllığına gittiler ve bütün ömürlerini orada geçirdiler.', 'privremeno'),
      s('U mnogim selima stoje velike kuće koje su gradili gastarbajteri.', 'In many villages there are big houses that were built by guest workers. // In vielen Dörfern stehen große Häuser, die Gastarbeiter gebaut haben. // Birçok köyde misafir işçilerin yaptığı büyük evler duruyor.', 'gastarbajteri'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Zašto su ih zvali „gastarbajteri“?', ['Jer se očekivalo da će boravak biti privremen.', 'Jer su radili u gostionicama.', 'Jer su bili turisti.'], 0, { p: 'Zvali su ih „gastarbajteri“, gosti-radnici, jer su i oni i zemlje u koje su došli očekivali da će boravak biti privremen.' }),
      C('true_false', 'According to the note, all guest workers returned home. // Laut Text kehrten alle Gastarbeiter zurück. // Nota göre bütün misafir işçiler geri döndü.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      P('answer_spoken_question', { q: 'Postoji li u Vašoj zemlji slično iskustvo iseljavanja ili useljavanja? Ukratko ispričajte.', m: 'U Turskoj je priča vrlo slična. Moj djed je otišao u Njemačku kao gastarbajter i radio je u fabrici automobila. Mislio je da će ostati privremeno, ali vratio se tek u penziju.' }),
    ],
  },
  8: {
    i: 'Write an essay on migration. // Schreib einen Essay über Migration. // Göç üzerine bir deneme yazın.',
    r: 'posljedica',
    v: [
    ],
    s: [
      s('Odlazak mladih ima dugoročne posljedice za cijelo društvo.', 'The departure of young people has long-term consequences for the whole society. // Die Abwanderung junger Menschen hat langfristige Folgen für die ganze Gesellschaft. // Gençlerin gitmesinin bütün toplum için uzun vadeli sonuçları var.', 'posljedice'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Essay (200–250 words): “Emigration: personal opportunity or loss for the country?” Present both sides, use reported speech at least twice (what people say/claim) and give your conclusion. Do not invent statistics. // Essay (200–250 Wörter): „Auswanderung: persönliche Chance oder Verlust für das Land?“ Beide Seiten, mindestens zweimal indirekte Rede, Schluss. Keine erfundenen Zahlen. // Deneme (200–250 kelime): “Göç: kişisel fırsat mı, ülke için kayıp mı?” İki tarafı sunun, en az iki kez dolaylı anlatım kullanın ve bir sonuç yazın. Uydurma rakam kullanmayın.', 200, 250,
        'Odlazak: šansa ili gubitak?\n\nGotovo da nema porodice u Bosni i Hercegovini koja nema nekoga „vani“. Zato se pitanje iseljavanja ne postavlja samo u novinama nego i za porodičnim stolom.\n\nS jedne strane, odlazak je za pojedinca često prava šansa. Moja rođaka, koja je medicinska sestra u Beču, kaže da tamo zarađuje dovoljno da pomaže roditeljima i da ima vremena za sebe. Mladi koji odu stiču iskustvo, uče jezike i upoznaju drugačiji način rada. Osim toga, novac koji šalju kući pomaže mnogim porodicama.\n\nS druge strane, posljedice za društvo su ozbiljne. Kad odu ljekari, inženjeri i majstori, ostaju prazne škole i duže liste čekanja. Jedan profesor u našem gradu je nedavno rekao da više ne zna za koga piše nastavne planove. Sela stare, a mladih je sve manje.\n\nPo mom mišljenju, ne treba osuđivati one koji odlaze – svako ima pravo tražiti bolji život. Ipak, država bi trebala stvoriti uslove da odlazak bude izbor, a ne nužnost: bolje plate, sigurniji posao, pravednije zapošljavanje. Tek tada će mnogi, kao Adnanova nana u jednom pismu, moći reći: „Vratio se. Možda ćeš i ti.“',
        ck2('struct', 'both', 'I used reported speech at least twice. // Mindestens zweimal indirekte Rede. // En az iki kez dolaylı anlatım kullandım.', 'facts', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar', 'vocabulary'] }),
      K('word_categorization', [['individual gain // persönlicher Gewinn // bireysel kazanç', ['bolja plata', 'novo iskustvo', 'učenje jezika']], ['loss for society // Verlust für die Gesellschaft // toplum için kayıp', ['odliv stručnjaka', 'prazne škole', 'starenje sela']]]),
    ],
  },
  9: {
    i: 'Interview a returnee. // Einen Rückkehrer interviewen. // Geri dönen biriyle röportaj yapın.',
    r: 'povratnik',
    v: [
      vb('pokajati se', 'pokajem se,pokaju se,pokajao se', 'to regret|to repent // bereuen // pişman olmak'),
    ],
    s: [
      s('Da li ste se ikad pokajali što ste se vratili?', 'Have you ever regretted coming back? // Haben Sie es je bereut, zurückgekommen zu sein? // Döndüğünüz için hiç pişman oldunuz mu?', 'pokajali'),
    ],
    xa: 'r0',
    x: [
      R('guided_conversation', 'You are a journalist interviewing Amir, who came back from Ireland after ten years and opened a carpentry workshop. Ask at least three questions. // Du bist Journalist und interviewst Amir, der nach zehn Jahren aus Irland zurückgekommen ist. Stell mindestens drei Fragen. // Gazetecisiniz ve on yıl sonra İrlanda’dan dönüp marangoz atölyesi açan Amir’le röportaj yapıyorsunuz. En az üç soru sorun.', [
        ['Ti', '…', true],
        ['Amir', 'Vratio sam se prije dvije godine. Otac se razbolio, a i djeca su trebala krenuti u školu.', 'I came back two years ago. My father fell ill, and the children were also about to start school. // Ich bin vor zwei Jahren zurückgekommen. Mein Vater wurde krank, und die Kinder sollten in die Schule kommen. // İki yıl önce döndüm. Babam hastalandı, çocuklar da okula başlayacaktı.'],
        ['Ti', '…', true],
        ['Amir', 'Najteže je bilo s papirologijom. Za registraciju firme trebalo mi je više vremena nego u Irskoj.', 'The hardest part was the paperwork. Registering the company took me longer than in Ireland. // Am schwierigsten war der Papierkram. Die Firmenregistrierung dauerte länger als in Irland. // En zoru evrak işleriydi. Şirket kaydı İrlanda’dakinden uzun sürdü.'],
        ['Ti', '…', true],
        ['Amir', 'Pokajao? Ne. Ponekad mi nedostaje sigurnost, ali ovdje imam svoj mir.', 'Regretted it? No. Sometimes I miss the security, but here I have my peace. // Bereut? Nein. Manchmal fehlt mir die Sicherheit, aber hier habe ich meine Ruhe. // Pişman mı? Hayır. Bazen güvenceyi özlüyorum ama burada huzurum var.'],
      ]),
      P('spoken_dialogue', { q: 'Now report to your editor what Amir said (reported speech, 4–5 sentences). // Berichte jetzt deinem Redakteur, was Amir gesagt hat (indirekte Rede). // Şimdi editörünüze Amir’in söylediklerini aktarın (dolaylı anlatım).', m: 'Amir je rekao da se vratio prije dvije godine, jer mu se otac razbolio i jer su djeca trebala krenuti u školu. Priznao je da mu je najteže bilo s papirologijom i da je registracija firme trajala duže nego u Irskoj. Na pitanje da li se pokajao, odgovorio je da nije. Dodao je da mu ponekad nedostaje sigurnost, ali da ovdje ima svoj mir.' }),
    ],
  },
  10: {
    i: 'Review: migration vocabulary, reported speech, past verbal adverbs. // Wiederholung: Migrationswortschatz, indirekte Rede, Adverbialpartizipien. // Tekrar: göç kelimeleri, dolaylı anlatım, geçmiş ulaçlar.',
    r: '*', xm: 6,
    s: [
      s('Vrativši se iz tuđine, otvorio je malu radionicu u rodnom selu.', 'Having returned from abroad, he opened a small workshop in his home village. // Aus der Fremde zurückgekehrt, eröffnete er eine kleine Werkstatt in seinem Heimatdorf. // Gurbetten dönünce köyünde küçük bir atölye açtı.', 'Vrativši se'),
    ],
    xa: 'o0 d0',
    x: [
      I('sentence_transformation', 'Report: Amra: „Nikad neću zaboraviti svoje korijene.“ → Amra je rekla … // Indirekte Rede: // Dolaylı anlatım:', 'Amra je rekla da nikad neće zaboraviti svoje korijene.'),
      I('sentence_transformation', 'Past verbal adverb: “Kad je vidio cijene, odustao je.” → // Adverbialpartizip: // Geçmiş ulaç:', 'Vidjevši cijene, odustao je.'),
      C('vocabulary_in_context', 'Bez ___ ne možete legalno raditi u većini zemalja EU.', ['radne dozvole', 'nostalgije', 'vikendice'], 0),
      C('listen_select', 'What did the grandmother ask? // Was hat die Oma gefragt? // Nine ne sordu?', ['whether they will come for Bajram // ob sie zu Bajram kommen // bayramda gelip gelmeyecekleri', 'how much they earn // wie viel sie verdienen // ne kadar kazandıkları', 'where they live // wo sie wohnen // nerede yaşadıkları'], 0, { i: LISTEN, a: 'Nana je zvala jutros. Pitala je da li ćemo doći za Bajram i rekla da će napraviti baklavu ako dođemo.' }),
      R('free_conversation', 'A friend has an offer to work in Germany and asks for your advice. Discuss pros and cons. // Eine Freundin hat ein Jobangebot in Deutschland und fragt dich um Rat. // Bir arkadaşınızın Almanya’da iş teklifi var ve fikrinizi soruyor.', [
        ['Lejla', 'Dobila sam ponudu iz Minhena. Plata je tri puta veća. Šta ti misliš, da idem?', 'I’ve got an offer from Munich. The salary is three times higher. What do you think, should I go? // Ich habe ein Angebot aus München. Das Gehalt ist dreimal so hoch. Was meinst du, soll ich gehen? // Münih’ten teklif aldım. Maaş üç kat fazla. Ne dersin, gideyim mi?'],
        ['Ti', '…', true],
        ['Lejla', 'Ali tamo nikog ne poznajem, a ni njemački mi nije sjajan.', 'But I don’t know anyone there, and my German isn’t great either. // Aber dort kenne ich niemanden, und mein Deutsch ist auch nicht toll. // Ama orada kimseyi tanımıyorum, Almancam da pek iyi değil.'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
