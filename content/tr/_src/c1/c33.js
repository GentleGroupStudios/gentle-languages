const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c33 — Tiyatro ve Sahne Sanatları (literary-narrative-tenses). The play "Kapıdaki Mektup", its author, actors, theatre company and rehearsal are fictional.
const ch = {
  1: {
    i: 'Theatre vocabulary: playwright, costume, set, line (replik), tragedy and drama, prompter, staging (mizansen). // Theaterwortschatz. // Pozorišni vokabular.',
    r: 'tiyatro sahne perde yonetmen prova',
    v: [
      ph('oyun yazarı', 'playwright // der Dramatiker|Bühnenautor // dramski pisac'),
      n('kostüm', 'costume // das Kostüm // kostim'),
      n('dekor', 'set|scenery // das Bühnenbild // scenografija|dekor'),
      n('replik', 'line (in a play) // die Replik|der Satz einer Rolle // replika'),
      n('trajedi', 'tragedy // die Tragödie // tragedija'),
      n('dram', 'drama (genre) // das Drama // drama'),
      n('suflör', 'prompter // der Souffleur // šaptač|sufler'),
      n('mizansen', 'staging|blocking (mise-en-scène) // die Inszenierung|Mise-en-scène // mizanscen'),
    ],
    s: [
      s('Genç oyun yazarının ilk eseri, şehir tiyatrosunda sahneleniyor.', 'The young playwright\'s first work is being staged at the city theatre. // Das erste Stück der jungen Dramatikerin. // Prvo djelo mladog dramskog pisca postavlja se u gradskom pozorištu.', 'oyun yazarının'),
      s('Kostümler, oyunun geçtiği on dokuzuncu yüzyıl İstanbul\'unu yansıtıyor.', 'The costumes reflect nineteenth-century Istanbul, where the play is set. // Die Kostüme. // Kostimi odražavaju Istanbul 19. stoljeća u kojem se radnja odvija.', 'Kostümler'),
      s('Sade dekor, seyircinin dikkatini oyuncuların üzerinde topluyor.', 'The simple set focuses the audience\'s attention on the actors. // Das schlichte Bühnenbild. // Jednostavna scenografija usmjerava pažnju publike na glumce.', 'dekor'),
      s('Oyuncu, ilk perdede repliğini unutunca kısa bir sessizlik oldu.', 'When the actor forgot his line in the first act, there was a short silence. // Seinen Satz vergessen. // Kad je glumac u prvom činu zaboravio repliku, nastala je kratka tišina.', 'repliğini'),
      s('Antik Yunan trajedilerinde kahraman çoğu zaman kaderiyle mücadele eder.', 'In ancient Greek tragedies the hero often struggles with fate. // In griechischen Tragödien. // U antičkim grčkim tragedijama junak se često bori sa sudbinom.', 'trajedilerinde'),
      s('Oyun, aile içi bir sırrı anlatan sessiz bir dram.', 'The play is a quiet drama about a family secret. // Ein leises Drama. // Predstava je tiha drama o porodičnoj tajni.', 'dram'),
      s('Eskiden suflör, sahnenin önündeki küçük bir bölmeden oyunculara replik fısıldardı.', 'In the past the prompter whispered lines to the actors from a small box at the front of the stage. // Der Souffleur flüsterte. // Nekad je sufler iz male kabine ispred scene šaptao glumcima replike.', 'suflör'),
      s('Yönetmenin mizanseni, oyuncuları sahnede sürekli hareket hâlinde tutuyor.', 'The director\'s staging keeps the actors constantly moving on stage. // Die Inszenierung. // Režiserov mizanscen drži glumce stalno u pokretu na sceni.', 'mizanseni'),
    ],
    x: [
      M('word_matching', [['oyun yazarı', 'playwright // Dramatiker // dramski pisac'], ['dekor', 'set // Bühnenbild // scenografija'], ['replik', 'line // Replik // replika'], ['suflör', 'prompter // Souffleur // sufler'], ['mizansen', 'staging // Inszenierung // mizanscen']]),
      K('word_categorization', [['people // Personen // osobe', ['oyun yazarı', 'suflör', 'yönetmen']], ['visual elements // visuelle Elemente // vizuelni elementi', ['kostüm', 'dekor', 'ışık']], ['genres // Gattungen // žanrovi', ['trajedi', 'dram', 'komedi']]]),
      Z('fill_blank', 'Oyuncu repliğini unutunca ___ ona fısıldadı. · Bu oyunun ___ çok sade: yalnızca bir masa ve iki sandalye.', ['suflör :: suflör,dekor,replik', 'dekoru :: dekoru,suflörü,kostümü']),
      C('antonym_selection', 'Which genre is the traditional opposite of "trajedi"? // Gegenteil? // Suprotno?', ['komedi', 'dram', 'mizansen'], 0),
      M('definition_matching', [['replik', 'bir oyuncunun sahnede söylediği söz'], ['mizansen', 'oyuncuların sahnedeki yerleri ve hareketlerinin düzenlenmesi'], ['kostüm', 'oyuncunun rolüne göre giydiği giysi'], ['oyun yazarı', 'tiyatro metnini yazan kişi']]),
    ],
  },
  2: {
    i: 'Reading: a scene from an original (fictional) play – stage directions, dialogue, subtext; how tension is built through what is not said. // Lesen: eine Szene aus einem fiktiven Stück. // Čitanje: scena iz izmišljene drame.',
    v: [
      n('tirad', 'tirade|long speech (in a play) // die Tirade|der lange Monolog // tirada'),
      n('antagonist', 'antagonist // der Antagonist // antagonist'),
      ph('sahne arkası', 'backstage // hinter der Bühne // iza scene|bekstejdž'),
    ],
    s: [
      s('İkinci perdedeki uzun tirad, seyirciyi derinden etkiledi.', 'The long tirade in the second act deeply affected the audience. // Der lange Monolog. // Duga tirada u drugom činu duboko je dirnula publiku.', 'tirad'),
      s('Oyunun antagonisti, ilk bakışta sevimli bir komşu gibi görünüyor.', 'The play\'s antagonist seems at first glance like a likeable neighbour. // Der Antagonist. // Antagonist predstave na prvi pogled izgleda kao simpatičan komšija.', 'antagonisti'),
      s('Sahne arkasında oyuncular son kez kostümlerini kontrol ediyordu.', 'Backstage, the actors were checking their costumes one last time. // Hinter der Bühne. // Iza scene glumci su posljednji put provjeravali kostime.', 'Sahne arkasında'),
    ],
    rd: rd('Kapıdaki Mektup (Birinci Perde, İkinci Sahne)', 'story',
      '(Bu sahne, dil çalışması için yazılmış kurgusal bir oyundan alınmıştır. Oyun, yazar ve kişiler uydurmadır.)\n\nKİŞİLER: NERİMAN (60\'larında, emekli öğretmen) – SELİM (30\'larında, oğlu)\n\nEski bir apartman dairesinde oturma odası. Duvarda eğri duran bir aile fotoğrafı. Akşamüstü; pencereden solgun bir ışık giriyor. NERİMAN, masada bir zarfı elinde çeviriyor. Kapı açılır, SELİM girer. Elinde market poşetleri var.\n\nSELİM: Anne? Neden ışığı yakmadın? (Poşetleri yere bırakır, düğmeye uzanır.)\nNERİMAN: (Hızla) Yakma. Böyle iyi.\nSELİM: (Durur. Annesine bakar.) Ne oldu? Yine mi tansiyon?\nNERİMAN: Hiçbir şey olmadı. Otur.\n(SELİM oturmaz. Masaya yaklaşır, zarfı görür.)\nSELİM: Bu ne?\nNERİMAN: Kapının önündeydi. Sabah.\nSELİM: Kimden?\nNERİMAN: (Bir süre susar.) Babandan.\n(Uzun bir sessizlik. SELİM bir adım geri çekilir.)\nSELİM: Babam yirmi yıl önce gitti, anne.\nNERİMAN: Biliyorum ne zaman gittiğini. O gün de böyle bir akşamüstüydü.\nSELİM: Açtın mı?\nNERİMAN: Hayır.\nSELİM: Neden?\nNERİMAN: (Zarfı ona uzatır.) Çünkü açarsam, yirmi yıl boyunca kendime anlattığım hikâye bitecek.\n(SELİM zarfı almaz. Pencereye yürür, dışarı bakar. Işık biraz daha azalır.)\nSELİM: (Arkasını dönmeden) Ben sana hiç sormadım, değil mi? Neden gittiğini.\nNERİMAN: Sormadın.\nSELİM: Korktum galiba. Cevabın ben olmamdan.\n(NERİMAN ayağa kalkar, ona doğru bir adım atar, sonra durur. Zarfı masaya geri bırakır.)\nNERİMAN: Çay koyayım mı?\nSELİM: (Kısa bir gülüş.) Koy anne. Koy.\n(NERİMAN mutfağa çıkar. SELİM masaya döner, zarfa uzun uzun bakar. Işıklar yavaşça söner.)',
      null,
      [
        q('main_idea', 'Sahnenin temel gerilimi nedir?', ['Yirmi yıl önce giden babadan gelen ve açılmamış bir mektup', 'Kirayı ödeyemeyen bir aile', 'Selim\'in yeni bir işe başlaması'], 0),
        q('specific_information', 'Mektup nerede bulunmuş?', ['Kapının önünde', 'Posta kutusunda', 'Selim\'in çantasında'], 0),
        q('mc_comprehension', 'Neriman mektubu neden açmamış?', ['Açarsa yıllardır kendine anlattığı hikâyenin biteceğinden korktuğu için', 'Gözlükleri olmadığı için', 'Mektubun kime ait olduğunu bilmediği için'], 0),
        q('contextual_vocabulary', '"Çay koyayım mı?" sorusu bu sahnede ne işlev görüyor?', ['Zor konudan uzaklaşmak, gerilimi yumuşatmak', 'Selim\'i misafir gibi ağırlamak', 'Konuyu daha da büyütmek'], 0),
        q('true_false', 'Selim, babasının neden gittiğini annesine daha önce defalarca sormuş.', ['Doğru', 'Yanlış'], 1),
        q('mc_comprehension', 'Sahne yönergelerinde ışığın azalması neyi destekliyor?', ['Artan gerilimi ve belirsizliği', 'Akşam yemeğinin hazır olduğunu', 'Elektriklerin kesildiğini'], 0),
      ],
      [['solgun', 'pale // fahl // blijed'], ['zarf', 'envelope // Briefumschlag // koverta'], ['tansiyon', 'blood pressure // Blutdruck // krvni pritisak'], ['eğri', 'crooked // schief // kriv, nakrivljen'], ['geri çekilmek', 'to step back // zurückweichen // povući se nazad'], ['sönmek', 'to go out (light) // erlöschen // ugasiti se']]),
    x: [
      C('long_reading', 'What does Selim\'s line "Cevabın ben olmamdan" reveal? // Was verrät Selims Satz? // Šta otkriva Selimova replika?', ['he fears he was the reason his father left // er fürchtet, der Grund gewesen zu sein // boji se da je on bio razlog očevog odlaska', 'he knows the answer // er kennt die Antwort // zna odgovor', 'he wants to leave too // will auch gehen // i on želi otići'], 0),
      K('word_categorization', [['stage direction // Regieanweisung // scenska uputa', ['Kapı açılır, SELİM girer.', 'Işıklar yavaşça söner.']], ['dialogue // Dialog // dijalog', ['Neden ışığı yakmadın?', 'Çay koyayım mı?']]]),
      M('definition_matching', [['sahne yönergesi', 'oyun metninde oyuncuların hareketlerini ve ortamı anlatan açıklama'], ['alt metin', 'repliklerde açıkça söylenmeyen ama sezdirilen anlam'], ['sessizlik', 'gerilimi artırmak için konuşmanın bilinçli olarak durdurulması'], ['perde', 'oyunun büyük bölümlerinden her biri']]),
      W('open_question', 'What do you think is in the letter, and should Neriman open it? Answer in 70–90 words, referring to at least two details from the scene. // Was steht im Brief? // Šta piše u pismu?', 70, 90, 'Bence mektupta babanın neden gittiğine dair bir açıklama, belki de bir özür var. Neriman\'ın ışığı yakmak istememesi ve zarfı yirmi yıl sonra bile elinde çevirmesi, hâlâ bu konuyla yüzleşmeye hazır olmadığını gösteriyor. Selim\'in "Cevabın ben olmamdan korktum" demesi ise mektubun ona da bir şey söyleyebileceğini düşündürüyor. Kanımca Neriman mektubu açmalı, ama yalnız değil, oğluyla birlikte; çünkü bu hikâye ikisinin de hikâyesi.', ['interpretation // Deutung // tumačenje', 'details from the scene // Details // detalji iz scene']),
    ],
  },
  3: {
    i: 'Grammar: stage directions and the dramatic present – aorist and present in stage directions (Perde açılır. Selim girer.), present for vivid narration, -ArAk / -Ip linking actions, parentheses and capital names. // Grammatik: Regieanweisungen und dramatisches Präsens. // Gramatika: scenske upute i dramski prezent.',
    v: [
      ph('sahne yönergesi', 'stage direction // die Regieanweisung // scenska uputa|didaskalija'),
      ph('ışık tasarımı', 'lighting design // das Lichtdesign // dizajn rasvjete'),
      ph('alt metin', 'subtext // der Subtext // podtekst'),
    ],
    s: [
      s('Yazar, sahne yönergelerinde karakterlerin ruh hâlini de belirtiyor.', 'In the stage directions the author also indicates the characters\' moods. // In den Regieanweisungen. // U scenskim uputama autor navodi i raspoloženje likova.', 'sahne yönergelerinde'),
      s('Işık tasarımı, sahnedeki zamanın akışını neredeyse tek başına anlatıyor.', 'The lighting design almost single-handedly tells the passage of time on stage. // Das Lichtdesign. // Dizajn rasvjete gotovo sam pripovijeda protok vremena na sceni.', 'Işık tasarımı'),
      s('İyi bir oyuncu, repliğin alt metnini seyirciye hissettirir.', 'A good actor lets the audience feel the subtext of the line. // Den Subtext spüren lassen. // Dobar glumac daje publici da osjeti podtekst replike.', 'alt metnini'),
    ],
    g: gn('tr-g-literary-narrative-tenses', 'Stage directions (sahne yönergeleri) in Turkish use the aorist or the simple present (-(I)yor), never the past: Perde açılır. / Işıklar yavaşça söner. / NERİMAN zarfı elinde çeviriyor. Aorist sounds more conventional and timeless ("Perde açılır"), -(I)yor more descriptive and ongoing ("pencereden ışık giriyor"). Actions are linked with -Ip (Poşetleri bırakıp düğmeye uzanır) and manner with -ArAk (Gülerek konuşur). Character names in capitals, directions in parentheses within dialogue: SELİM: (Arkasını dönmeden) …. The same "dramatic present" is used in narrative to make a past event vivid: Dün akşam eve geliyorum, bir de bakıyorum ki kapıda bir mektup! – here the present replaces the past for immediacy, often after a past-tense frame. // Regieanweisungen: Aorist oder Präsens -(I)yor, nie Vergangenheit (Perde açılır. NERİMAN zarfı çeviriyor.). Verknüpfung mit -Ip, Art und Weise mit -ArAk. Namen groß, Anweisungen in Klammern. Dramatisches Präsens auch in Erzählungen für Lebendigkeit. // Scenske upute: aorist ili prezent -(I)yor, nikad prošlo vrijeme (Perde açılır. NERİMAN zarfı çeviriyor.). Povezivanje s -Ip, način s -ArAk. Imena velikim slovima, upute u zagradama. Dramski prezent i u pripovijedanju radi živosti.', [
      ['Işıklar söner. SELİM pencereye yürür, dışarı bakar.', 'The lights go out. SELİM walks to the window and looks out. // Das Licht erlischt. Selim geht zum Fenster. // Svjetla se gase. SELİM prilazi prozoru i gleda van.'],
      ['Geçen hafta tiyatroya gidiyorum, bir de ne göreyim: Başrolde eski sınıf arkadaşım!', 'Last week I go to the theatre and what do I see: my old classmate in the lead role! (dramatic present) // Letzte Woche gehe ich ins Theater … // Prošle sedmice idem u pozorište, kad ono – u glavnoj ulozi moj stari školski drug!'],
    ]),
    x: [
      I('sentence_transformation', 'Rewrite as a stage direction (aorist): "Neriman ayağa kalktı ve pencereye yürüdü." → NERİMAN … // Als Regieanweisung. // Kao scensku uputu.', 'NERİMAN ayağa kalkar, pencereye yürür.|NERİMAN ayağa kalkıp pencereye yürür.|Neriman ayağa kalkar ve pencereye yürür.'),
      C('correct_sentence_selection', 'Which is a correct, conventional stage direction? // Welche Regieanweisung ist korrekt? // Koja scenska uputa je ispravna?', ['Perde açılır. Oda karanlıktır.', 'Perde açıldı. Oda karanlıktı.', 'Perde açılacak. Oda karanlık olacak.'], 0),
      Z('multiple_blanks', 'Işıklar yavaşça sön___. · SELİM poşetleri bırak___ düğmeye uzanır. · NERİMAN gül___ konuşur.', ['er :: er,dü,ecek', 'ıp :: ıp,tı,ar', 'erek :: erek,dü,ecek']),
      K('word_categorization', [['stage direction tense // Regie-Tempus // vrijeme u scenskoj uputi', ['açılır', 'girer', 'söner']], ['narrative past // Erzählvergangenheit // pripovjedno prošlo', ['açıldı', 'girdi', 'söndü']]]),
      C('mc_comprehension', '"Dün eve geliyorum, bir de bakıyorum ki kapıda bir mektup!" Why the present tense? // Warum Präsens? // Zašto prezent?', ['to make a past event vivid and dramatic // Lebendigkeit // da prošli događaj bude živ i dramatičan', 'because it happens now // es passiert jetzt // jer se dešava sada', 'it is a mistake // ein Fehler // to je greška'], 0),
    ],
  },
  4: {
    i: 'Listening: an interview with a (fictional) stage actor about preparing a role, stage fright and the opening night. // Hören: Interview mit einer fiktiven Schauspielerin. // Slušanje: intervju s izmišljenom glumicom.',
    v: [
      ph('rol çalışması', 'role preparation|character work // die Rollenarbeit // rad na ulozi'),
      ph('sahneye çıkmak', 'to go on stage // auf die Bühne gehen // izaći na scenu'),
      n('prömiyer', 'premiere|opening night // die Premiere // premijera'),
    ],
    s: [
      s('Rol çalışması sırasında oyuncu, karakterin geçmişini kendi kafasında yeniden kurar.', 'During role preparation the actor rebuilds the character\'s past in their own mind. // Bei der Rollenarbeit. // Tokom rada na ulozi glumac u glavi rekonstruiše prošlost lika.', 'Rol çalışması'),
      s('Otuz yıldır oynadığı hâlde her akşam sahneye çıkmadan önce heyecanlanıyor.', 'Although she has been acting for thirty years, she gets nervous every evening before going on stage. // Bevor sie auf die Bühne geht. // Iako glumi trideset godina, svako veče prije izlaska na scenu se uzbudi.', 'sahneye çıkmadan'),
      s('Oyunun prömiyeri cuma akşamı yapılacak.', 'The play\'s premiere will take place on Friday evening. // Die Premiere. // Premijera predstave bit će u petak uveče.', 'prömiyeri'),
    ],
    x: [
      C('extended_listening', 'How does the actor prepare for the role of Neriman? // Wie bereitet sie sich vor? // Kako se priprema?', ['she writes the character\'s missing twenty years as a diary and watches older women\'s gestures // schreibt ein Tagebuch, beobachtet Gesten // piše dnevnik lika i posmatra geste starijih žena', 'she only memorises the lines // nur Text lernen // samo uči tekst napamet', 'she copies a famous film // kopiert einen Film // kopira poznati film'], 0, { a: '(Kurgusal bir radyo söyleşisi.) Sunucu: "Kapıdaki Mektup"ta Neriman\'ı canlandıran Zehra Aksoy stüdyomuzda. Hoş geldiniz. Bu rol için nasıl hazırlandınız? Zehra Aksoy: Teşekkürler. Metinde Neriman\'ın yirmi yılı yok; kocası gidiyor ve biz onu yirmi yıl sonra görüyoruz. Ben o yirmi yılı bir günlük gibi yazdım. Her prova öncesi birkaç sayfasını okuyorum. Bir de otobüslerde, pazarlarda yaşlı kadınların ellerini izledim; bir şeyi saklamak isteyen insan ellerini nereye koyuyor, ona baktım. Sunucu: Sahne korkusu yaşıyor musunuz hâlâ? Zehra Aksoy: Her akşam. Otuz yıldır sahneye çıkıyorum ve kulisteki o beş dakika hiç kolaylaşmadı. Ama artık o heyecanı bir düşman olarak değil, bir enerji kaynağı olarak görüyorum. Sunucu: Prömiyer nasıl geçti? Zehra Aksoy: Çok sessizdi. Son sahnede ışıklar söndüğünde kimse hemen alkışlamadı; birkaç saniye derin bir sessizlik oldu. Benim için en büyük alkış oydu.' }),
      C('specific_information', 'How does she see stage fright today? // Wie sieht sie Lampenfieber heute? // Kako danas gleda na tremu?', ['as a source of energy, not an enemy // als Energiequelle // kao izvor energije, ne neprijatelja', 'as something she no longer feels // fühlt sie nicht mehr // kao nešto što više ne osjeća', 'as a reason to quit // als Grund aufzuhören // kao razlog da prestane'], 0, { a: 'Artık o heyecanı bir düşman olarak değil, bir enerji kaynağı olarak görüyorum.' }),
      C('speaker_intention', '"Benim için en büyük alkış oydu." What does she mean? // Was meint sie? // Šta misli?', ['the audience\'s silence showed they were deeply moved // die Stille zeigte Ergriffenheit // tišina publike pokazala je da je bila duboko dirnuta', 'nobody liked the play // niemand mochte es // nikome se predstava nije svidjela', 'the applause was very loud // sehr lauter Applaus // aplauz je bio vrlo glasan'], 0, { a: 'Kimse hemen alkışlamadı; birkaç saniye derin bir sessizlik oldu. Benim için en büyük alkış oydu.' }),
      C('listen_select', 'What did she observe in buses and markets? // Was beobachtete sie? // Šta je posmatrala?', ['older women\'s hands // die Hände älterer Frauen // ruke starijih žena', 'people\'s shoes // Schuhe // obuću ljudi', 'street musicians // Straßenmusiker // ulične muzičare'], 0, { a: 'Otobüslerde, pazarlarda yaşlı kadınların ellerini izledim.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Kulisteki o beş dakika hiç kolaylaşmadı.', { a: 'Kulisteki o beş dakika hiç kolaylaşmadı.' }),
    ],
  },
  5: {
    i: 'Writing: a performance review – text, direction, acting, design; evaluating with evidence; tense choice (present for the production, past for your evening). // Schreiben: eine Theaterkritik. // Pisanje: pozorišna kritika.',
    v: [
      n('dramaturg', 'dramaturge // der Dramaturg // dramaturg'),
      ph('sahne tasarımı', 'stage design // das Bühnendesign // scenski dizajn'),
      ph('oyunculuk performansı', 'acting performance // die schauspielerische Leistung // glumačka izvedba'),
    ],
    s: [
      s('Dramaturg, metni kısaltarak oyunun temposunu artırmış.', 'The dramaturge has increased the pace of the play by cutting the text. // Der Dramaturg kürzte. // Dramaturg je skraćivanjem teksta ubrzao tempo predstave.', 'Dramaturg'),
      s('Sahne tasarımı, dar bir apartman dairesinin boğucu havasını başarıyla yaratıyor.', 'The stage design successfully creates the stifling atmosphere of a cramped flat. // Das Bühnendesign. // Scenski dizajn uspješno stvara zagušljivu atmosferu skučenog stana.', 'Sahne tasarımı'),
      s('Genç oyuncunun oyunculuk performansı, deneyimli rol arkadaşının gölgesinde kalmıyor.', 'The young actor\'s performance is not overshadowed by his experienced co-star. // Die schauspielerische Leistung. // Glumačka izvedba mladog glumca ne ostaje u sjeni iskusne kolegice.', 'oyunculuk performansı'),
    ],
    x: [
      O('sentence_ordering', 'Order the review. // Ordne die Kritik. // Poredaj kritiku.', 'Oyunu ve topluluğu tanıtma || Metin ve konu hakkında kısa bilgi || Yönetim ve sahne tasarımı || Oyunculuk performansları || Genel değerlendirme ve tavsiye'),
      C('correct_sentence_selection', 'Which sentence supports its evaluation with evidence? // Welcher Satz belegt die Bewertung? // Koja rečenica potkrepljuje ocjenu?', ['Aksoy, mektubu masaya geri bıraktığı o kısa anda bile Neriman\'ın yirmi yıllık yalnızlığını hissettiriyor.', 'Aksoy çok iyi oynuyor.', 'Oyunculuk güzeldi, beğendim.'], 0),
      I('grammar_correction', 'Correct the tense: in a review, the production is described in the present. "Yönetmen ışığı ustalıkla kullandı ve sessizliklere yer verdi." → Yönetmen ışığı ustalıkla … // Tempus korrigieren. // Ispravi vrijeme.', 'kullanıyor ve sessizliklere yer veriyor|Yönetmen ışığı ustalıkla kullanıyor ve sessizliklere yer veriyor.'),
      M('word_matching', [['dramaturg', 'dramaturge // Dramaturg // dramaturg'], ['sahne tasarımı', 'stage design // Bühnendesign // scenski dizajn'], ['prömiyer', 'premiere // Premiere // premijera'], ['oyunculuk performansı', 'acting // schauspielerische Leistung // glumačka izvedba']]),
      W('essay', 'Write a review (150–180 words) of the (fictional) production "Kapıdaki Mektup" by the fictional Kurgusal Sahne Topluluğu, based on the scene and interview in this chapter. Evaluate text, direction, design and acting with evidence; describe the production in the present tense; end with a recommendation. State that it is fictional. // Schreibe eine Theaterkritik. // Napiši pozorišnu kritiku.', 150, 180, 'Bu kurgusal bir örnektir.\n\nKurgusal Sahne Topluluğu\'nun yeni oyunu "Kapıdaki Mektup", yirmi yıl önce evi terk eden bir babanın gönderdiği açılmamış bir mektup etrafında dönüyor. Metin, büyük olaylar yerine küçük jestlere ve uzun sessizliklere güveniyor; bu da oyuna sinematografik bir yoğunluk kazandırıyor.\n\nYönetmen, mizanseni bilinçli olarak sınırlı tutuyor: Oyuncular dar bir oturma odasında birbirlerine yaklaşıp uzaklaşıyor, ama hiçbir zaman tam olarak dokunmuyor. Işık tasarımı ise sahne boyunca giderek azalan akşam ışığıyla gerilimi neredeyse fiziksel bir şeye dönüştürüyor.\n\nOyunculukta Zehra Aksoy\'un Neriman\'ı unutulmaz. Mektubu masaya geri bıraktığı o kısa anda bile karakterin yirmi yıllık yalnızlığını hissettiriyor. Selim rolündeki genç oyuncu ise ilk sahnelerde biraz temkinli kalsa da pencere önündeki itiraf sahnesinde güçlü bir duygusallık yakalıyor.\n\nOyunun tek zayıf yanı, bazı repliklerin alt metni fazlasıyla açık etmesi. Yine de "Kapıdaki Mektup", aile, sessizlik ve affetme üzerine düşünmek isteyen herkes için görülmeye değer bir yapım.', ['text, direction, design, acting // Text, Regie, Design, Spiel // tekst, režija, dizajn, gluma', 'evidence // Belege // dokazi', 'present tense for production // Präsens // prezent', 'recommendation // Empfehlung // preporuka'], { rubric: ['structure', 'vocabulary', 'grammar', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: a rehearsal – a (fictional) director gives notes; actors negotiate; cues, blocking, the dress rehearsal and the prompter. // Dialog: eine Probe. // Dijalog: proba.',
    v: [
      ph('genel prova', 'dress rehearsal // die Generalprobe // generalna proba'),
      n('işaret', 'cue|sign // das Stichwort|Zeichen // znak|šlagvort'),
      ph('repliği kaçırmak', 'to miss one\'s cue|line // seinen Einsatz verpassen // propustiti repliku'),
    ],
    s: [
      s('Genel provada her şey prömiyerdeki gibi, kostümlerle ve ışıklarla yapılır.', 'At the dress rehearsal everything is done as at the premiere, with costumes and lights. // Bei der Generalprobe. // Na generalnoj probi sve se radi kao na premijeri, s kostimima i rasvjetom.', 'Genel provada'),
      s('Senin işaretin, Neriman\'ın zarfı masaya bırakması.', 'Your cue is Neriman putting the envelope on the table. // Dein Stichwort. // Tvoj znak je kad Neriman spusti kovertu na sto.', 'işaretin'),
      s('Heyecandan repliğini kaçırdı, ama rol arkadaşı durumu ustalıkla kurtardı.', 'Out of nerves he missed his line, but his co-star skilfully saved the situation. // Verpasste seinen Einsatz. // Od uzbuđenja je propustio repliku, ali je kolega vješto spasio situaciju.', 'repliğini kaçırdı'),
    ],
    d: dl('Provada // Bei der Probe // Na probi', 'Fictional: director Tuncay Bey rehearses with Zehra (Neriman) and Can (Selim) two days before the dress rehearsal. // Fiktiv. // Izmišljeno.', [
      ['Tuncay', 'Durun, durun. Can, pencereye çok erken gidiyorsun. Senin işaretin "Açarsam hikâye bitecek" repliği. Ondan önce yerinden kıpırdama.', 'Stop, stop. Can, you\'re going to the window too early. Your cue is the line "If I open it, the story will end." Don\'t move before that. // Dein Stichwort ist … // Stanite, stanite. Can, prerano ideš prema prozoru. Tvoj znak je replika „Ako je otvorim, priča će se završiti.“ Prije toga se ne miči s mjesta.'],
      ['Can', 'Ama hocam, o repliği duyunca Selim\'in kaçmak istediğini hissediyorum. Sanki fiziksel olarak oradan uzaklaşmak zorunda.', 'But sir, when I hear that line I feel Selim wants to run away. As if he physically has to get away from there. // Als ob er fliehen müsste. // Ali profesore, kad čujem tu repliku osjećam da Selim želi pobjeći. Kao da fizički mora otići odatle.'],
      ['Tuncay', 'Hissetmen çok doğru. Ama göstermene gerek yok. Seyirci o kaçma isteğini, senin hiç kıpırdamamandan anlasın. Sonra yürüdüğünde o adım çok daha ağır olur.', 'Your feeling is quite right. But you don\'t need to show it. Let the audience understand that urge to run from you not moving at all. Then when you walk, that step will be much heavier. // Zeig es nicht. // Tvoj osjećaj je sasvim tačan. Ali ne moraš ga pokazati. Neka publika razumije tu želju za bijegom iz toga što se uopće ne mičeš. Onda kad kreneš, taj korak bit će mnogo teži.'],
      ['Zehra', 'Tuncay Bey, ben de bir şey sorayım: Zarfı masaya bırakırken Can\'a bakmasam mı? Bence Neriman o anda oğluna bakamaz.', 'Tuncay Bey, may I ask something too: what if I don\'t look at Can when I put the envelope on the table? I think Neriman can\'t look at her son at that moment. // Soll ich ihn nicht ansehen? // Tuncay Bey, da i ja nešto pitam: da ne gledam Cana dok spuštam kovertu na sto? Mislim da Neriman u tom trenutku ne može pogledati sina.'],
      ['Tuncay', 'Deneyelim. Baştan alalım, "Açtın mı?" repliğinden. Suflör hazır mı? Yarın repliksiz çalışıyoruz, öbür gün genel prova.', 'Let\'s try it. Let\'s take it from the top, from the line "Did you open it?" Is the prompter ready? Tomorrow we work without scripts, the day after is the dress rehearsal. // Von vorn. // Probajmo. Krenimo ispočetka, od replike „Jesi li je otvorila?“ Je li sufler spreman? Sutra radimo bez teksta, prekosutra je generalna proba.'],
      ['Can', 'Hazırım. Bu sefer kıpırdamayacağım, söz.', 'I\'m ready. This time I won\'t move, I promise. // Ich bewege mich nicht. // Spreman sam. Ovaj put se neću pomaknuti, obećavam.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does the director want Can not to move? // Warum soll Can sich nicht bewegen? // Zašto Can ne treba da se miče?', ['so the audience feels his urge to flee through stillness, making the later step heavier // Stillstand zeigt den Fluchtwunsch // da publika kroz mirovanje osjeti želju za bijegom', 'because the stage is too small // Bühne zu klein // jer je scena premala', 'because Can forgot the blocking // vergessen // jer je zaboravio mizanscen'], 0),
      C('dialogue_comprehension', 'What does Zehra propose? // Was schlägt Zehra vor? // Šta Zehra predlaže?', ['not looking at her son when she puts the envelope down // den Sohn nicht ansehen // da ne gleda sina dok spušta kovertu', 'cutting the scene // die Szene streichen // izbaciti scenu', 'opening the letter // den Brief öffnen // otvoriti pismo'], 0),
      M('definition_matching', [['işaret', 'oyuncunun harekete geçmesi için beklediği replik ya da olay'], ['genel prova', 'prömiyerden önce her şeyin tam olarak denendiği son prova'], ['baştan almak', 'sahneyi en başından yeniden çalışmak'], ['suflör', 'unutulan replikleri oyunculara fısıldayan kişi']]),
      C('contextual_vocabulary', '"Yarın repliksiz çalışıyoruz." Here this means… // Das bedeutet … // To znači…', ['the actors will rehearse without the script in hand // ohne Textbuch // glumci će probati bez teksta u ruci', 'the actors will not speak // ohne zu sprechen // glumci neće govoriti', 'the play will be cancelled // abgesagt // predstava se otkazuje'], 0),
      R('roleplay', 'Role-play: you are an actor. The director asks you to play a scene more quietly, but you feel the character would shout. Explain your view respectfully and propose trying both versions. // Diskutiere mit der Regie. // Razgovaraj s režiserom.', [
        ['Yönetmen', 'Bu sahnede sesini hiç yükseltme. Öfke, sessizlikte daha korkutucu.', 'Don\'t raise your voice at all in this scene. Anger is scarier in silence. // Nicht laut werden. // Ne podiži glas u ovoj sceni. Bijes je strašniji u tišini.'],
        ['Sen', '…', true],
        ['Yönetmen', 'Peki, iki versiyonu da deneyelim. Sence hangisi karaktere daha uygun?', 'All right, let\'s try both versions. Which do you think suits the character better? // Beide Versionen. // Dobro, probajmo obje verzije. Šta misliš, koja više odgovara liku?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: dialogue style and characterisation – how word choice, sentence length, address forms, register, -mIş/-DI and inversion characterise speakers; reported speech in narration vs. direct dialogue. // Grammatik: Dialogstil und Figurenzeichnung. // Gramatika: stil dijaloga i karakterizacija.',
    v: [
      n('karakterizasyon', 'characterisation // die Figurenzeichnung // karakterizacija'),
      ph('konuşma tarzı', 'way of speaking|speech style // die Sprechweise // način govora'),
      vb('ele vermek', 'ele veriyorum', 'to give away|to betray (a secret, feeling) // verraten // odati|izdati'),
    ],
    s: [
      s('Oyun yazarı, karakterizasyonu uzun açıklamalarla değil, kısa repliklerle yapıyor.', 'The playwright builds characterisation not through long explanations but through short lines. // Figurenzeichnung durch kurze Repliken. // Dramski pisac karakterizaciju gradi kratkim replikama, a ne dugim objašnjenjima.', 'karakterizasyonu'),
      s('Her karakterin konuşma tarzı, onun eğitimini ve geçmişini yansıtıyor.', 'Each character\'s way of speaking reflects their education and background. // Die Sprechweise. // Način govora svakog lika odražava njegovo obrazovanje i prošlost.', 'konuşma tarzı'),
      s('Titreyen sesi, ne kadar korktuğunu ele veriyordu.', 'Her trembling voice gave away how frightened she was. // Verriet ihre Angst. // Drhtav glas odavao je koliko se boji.', 'ele veriyordu'),
    ],
    g: gn('tr-g-literary-narrative-tenses', 'Characterising through dialogue. 1) Sentence length: short, elliptical lines (Yakma. Böyle iyi.) suggest tension or control; long, flowing lines suggest openness or nervous talk. 2) Register and address: formal "siz", titles (Tuncay Bey, hocam) vs. intimate "sen", anne, oğlum; switching register mid-scene signals a shift in the relationship. 3) Evidential -mIş in a character\'s speech marks hearsay or surprise (Babam mektup yazmış!), -DI marks what they witnessed. 4) Inversion and repetition create emotional speech (Koy anne. Koy.). 5) Avoidance: changing the topic (Çay koyayım mı?) reveals subtext. 6) In narration, the same scene can be told with reported speech (Neriman, mektubun sabah kapının önünde olduğunu söyledi) – which removes immediacy; dialogue keeps it. // Figurenzeichnung im Dialog: Satzlänge, Register und Anrede, -mIş (Hörensagen/Überraschung) vs. -DI, Inversion und Wiederholung, Themenwechsel als Subtext; indirekte Rede in der Erzählung nimmt Unmittelbarkeit. // Karakterizacija kroz dijalog: dužina rečenice, registar i oslovljavanje, -mIş (rekla-kazala/iznenađenje) i -DI, inverzija i ponavljanje, mijenjanje teme kao podtekst; indirektni govor u pripovijedanju oduzima neposrednost.', [
      ['NERİMAN: Yakma. Böyle iyi. (kısa, kontrollü replik)', 'Don\'t turn it on. It\'s fine like this. (short, controlled line) // Kurz, kontrolliert. // Ne pali. Dobro je ovako. (kratka, kontrolisana replika)'],
      ['Neriman, mektubun sabah kapının önünde olduğunu söyledi. (aktarılan söz)', 'Neriman said the letter had been in front of the door in the morning. (reported speech) // Indirekte Rede. // Neriman je rekla da je pismo ujutro bilo ispred vrata. (indirektni govor)'],
    ]),
    x: [
      I('sentence_transformation', 'Turn into reported speech: SELİM: "Babam yirmi yıl önce gitti." → Selim, babasının yirmi yıl önce … // Indirekte Rede. // Indirektni govor.', 'gittiğini söyledi|Selim, babasının yirmi yıl önce gittiğini söyledi.'),
      C('mc_comprehension', '"Babam mektup yazmış!" vs. "Babam mektup yazdı." The first suggests… // Die erste Form deutet an … // Prvi oblik sugeriše…', ['surprise / learning it indirectly // Überraschung / indirekt erfahren // iznenađenje / saznanje posredno', 'the speaker watched him write // sah zu // govornik ga je gledao kako piše', 'a future event // Zukunft // budući događaj'], 0),
      K('word_categorization', [['tension / control // Spannung // napetost', ['Yakma. Böyle iyi.', 'Otur.', 'Hayır.']], ['avoidance / subtext // Ausweichen // izbjegavanje', ['Çay koyayım mı?', 'Hiçbir şey olmadı.']]]),
      C('correct_sentence_selection', 'Which line best characterises a nervous, talkative character? // Welche Replik passt zu einer nervösen Figur? // Koja replika pristaje nervoznom liku?', ['Ben aslında gelmeyecektim, yani gelecektim ama geç kalırım diye düşündüm, otobüs de gelmedi zaten, neyse…', 'Geldim.', 'Gelmeyeceğim.'], 0),
      Z('fill_blank', 'Sesindeki titreme, korkusunu ele ___. · Her karakterin konuşma ___ geçmişini yansıtır.', ['veriyordu :: veriyordu,alıyordu,koyuyordu', 'tarzı :: tarzı,işareti,dekoru']),
    ],
  },
  8: {
    i: 'Culture: traditional and modern theatre – ortaoyunu, Karagöz, meddah, tuluat; Darülbedayi and the city theatres; State Theatres; links to Bosnian theatre traditions. // Kultur: traditionelles und modernes Theater. // Kultura: tradicionalno i moderno pozorište.',
    v: [
      n('tuluat', 'tuluat (improvised popular theatre) // Tuluat (improvisiertes Volkstheater) // tuluat (improvizovano narodno pozorište)'),
      n('Karagöz', 'Karagöz (shadow theatre / its main character) // Karagöz (Schattentheater) // Karađoz (pozorište sjena)'),
      n('Pişekâr', 'Pişekâr (ortaoyunu character: the educated one) // Pişekâr (Figur) // Pišekar (lik u ortaoyunu)'),
      n('Kavuklu', 'Kavuklu (ortaoyunu character: the naive one) // Kavuklu (Figur) // Kavuklu (lik u ortaoyunu)'),
      ph('şehir tiyatroları', 'city (municipal) theatres // die Stadttheater // gradska pozorišta'),
    ],
    s: [
      s('Tuluat oyuncuları, metne bağlı kalmadan seyircinin tepkisine göre doğaçlama yapardı.', 'Tuluat actors improvised according to the audience\'s reaction without sticking to a text. // Improvisierten. // Glumci tuluata improvizovali su prema reakciji publike, ne držeći se teksta.', 'Tuluat'),
      s('Karagöz ile Hacivat\'ın atışmaları, dil oyunlarına dayanır.', 'The exchanges between Karagöz and Hacivat are based on wordplay. // Wortspiele. // Prepirke Karađoza i Hadživata zasnivaju se na igrama riječi.', 'Karagöz'),
      s('Ortaoyununda Pişekâr oyunu yönetir ve olayları açıklar.', 'In ortaoyunu Pişekâr leads the play and explains events. // Pişekâr leitet das Spiel. // U ortaoyunu Pišekar vodi igru i objašnjava događaje.', 'Pişekâr'),
      s('Kavuklu\'nun saf soruları, ortaoyununun mizahının kaynağıdır.', 'Kavuklu\'s naive questions are the source of ortaoyunu\'s humour. // Kavuklus naive Fragen. // Kavuklijeva naivna pitanja izvor su humora ortaoyuna.', 'Kavuklu'),
      s('Şehir tiyatroları, her sezon yerli ve yabancı oyunlardan oluşan bir repertuvar sunar.', 'The city theatres present a repertoire of domestic and foreign plays every season. // Die Stadttheater. // Gradska pozorišta svake sezone nude repertoar domaćih i stranih komada.', 'Şehir tiyatroları'),
    ],
    c: 'Before European-style theatre, the Ottoman world had rich performance traditions. Ortaoyunu ("middle play") was performed in an open space (meydan) surrounded by the audience, with little scenery and much improvisation; its central pair are Pişekâr, who leads the play and speaks in an educated way, and Kavuklu, the seemingly naive but witty character, named after his large headgear (kavuk). Karagöz is the shadow theatre in which flat, coloured figures made of leather are moved behind a lit screen; its main characters are the plain-spoken Karagöz and the pompous, educated Hacivat, whose misunderstandings and wordplay drive the humour. Karagöz was inscribed on UNESCO\'s Representative List of the Intangible Cultural Heritage of Humanity in 2009. The meddah was a storyteller who performed alone, imitating voices and dialects with a handkerchief and a stick as props. In the late Ottoman period, tuluat – improvised popular theatre influenced by both ortaoyunu and European theatre – was widespread. In 1914 the Darülbedayi was founded in Istanbul as a municipal theatre school and company; it is regarded as the origin of today\'s Istanbul City Theatres. Muhsin Ertuğrul is often named as a key figure in modern Turkish theatre. The State Theatres (Devlet Tiyatroları) were established by law in 1949, with their centre in Ankara. Today, alongside subsidised theatres, many private theatre companies play in cities across Türkiye. Bosnian audiences may know Karađoz as a word, and shadow-play and storytelling traditions also existed in the Ottoman Balkans; Sarajevo has its own long theatre history, including the National Theatre (founded 1921) and festivals such as MESS. // Vor dem europäischen Theater gab es reiche Traditionen: Ortaoyunu auf offenem Platz (meydan), mit Pişekâr (gebildet, leitet das Spiel) und Kavuklu (scheinbar naiv, witzig; Name von kavuk); Karagöz-Schattentheater mit Lederfiguren hinter beleuchtetem Schirm (Karagöz und Hacivat), seit 2009 immaterielles UNESCO-Kulturerbe; der Meddah als Solo-Erzähler; Tuluat als improvisiertes Volkstheater. 1914 Gründung des Darülbedayi in Istanbul (Ursprung der Stadttheater), Muhsin Ertuğrul als Schlüsselfigur; Staatstheater 1949 per Gesetz (Ankara). Heute auch viele Privattheater. In Bosnien: Karađoz als Wort, Schatten- und Erzähltraditionen im osmanischen Balkan; Sarajevo: Nationaltheater (1921) und Festival MESS. // Prije evropskog pozorišta postojale su bogate tradicije: ortaoyunu na otvorenom prostoru (meydan), s Pišekarom (obrazovan, vodi igru) i Kavuklijom (naizgled naivan, duhovit; ime od kavuka); pozorište sjena Karađoz s figurama od kože iza osvijetljenog platna (Karađoz i Hadživat), od 2009. na UNESCO-ovoj listi nematerijalne baštine; meddah kao samostalni pripovjedač; tuluat kao improvizovano narodno pozorište. 1914. osnovan Darülbedayi u Istanbulu (izvor gradskih pozorišta), Muhsin Ertuğrul kao ključna figura; Državna pozorišta osnovana zakonom 1949. (Ankara). Danas i mnoga privatna pozorišta. U Bosni: riječ karađoz, tradicije pozorišta sjena i pripovijedanja na osmanskom Balkanu; Sarajevo: Narodno pozorište (1921) i festival MESS.',
    x: [
      M('word_matching', [['Pişekâr', 'leads the ortaoyunu // leitet das Spiel // vodi igru'], ['Kavuklu', 'naive but witty, big headgear // naiv, witzig // naivan, duhovit'], ['Karagöz', 'shadow theatre, UNESCO 2009 // Schattentheater // pozorište sjena'], ['meddah', 'solo storyteller // Solo-Erzähler // samostalni pripovjedač']]),
      C('mc_comprehension', 'Where was ortaoyunu performed? // Wo wurde Ortaoyunu gespielt? // Gdje se izvodio ortaoyunu?', ['in an open space surrounded by the audience // auf einem offenen Platz // na otvorenom prostoru okruženom publikom', 'on a large proscenium stage // auf einer Guckkastenbühne // na velikoj sceni', 'only in the palace // nur im Palast // samo u dvoru'], 0),
      O('sentence_ordering', 'Order chronologically. // Chronologisch ordnen. // Poredaj hronološki.', 'Darülbedayi İstanbul\'da kuruldu. || Sarajevo\'da Narodno pozorište kuruldu. || Devlet Tiyatroları yasayla kuruldu. || Karagöz, UNESCO listesine girdi.'),
      C('true_false', 'Tuluat was a strictly text-based theatre. // Streng textbasiert? // Strogo vezano za tekst?', TF, 1),
      W('open_question', 'Compare a traditional form (ortaoyunu, Karagöz or meddah) with modern theatre in 80–100 words: space, audience, text vs. improvisation. Use the present tense for general description. // Vergleiche traditionell und modern. // Uporedi tradicionalno i moderno.', 80, 100, 'Ortaoyunu ile modern tiyatro arasındaki en belirgin fark, sahne ve seyirci ilişkisidir. Ortaoyunu açık bir alanda, seyircinin ortasında oynanır; oyuncular seyirciyle doğrudan konuşabilir. Modern tiyatroda ise seyirci genellikle karanlık bir salonda, sahnenin karşısında oturur. Ortaoyununda metin yerine doğaçlama ön plandadır; Pişekâr ile Kavuklu\'nun atışmaları her gösteride biraz değişir. Modern oyunlarda ise oyuncular yazılı bir metne bağlıdır. Yine de bazı çağdaş topluluklar, seyirciyi oyuna katan geleneksel yöntemleri yeniden keşfediyor.', ['comparison // Vergleich // poređenje', 'present tense // Präsens // prezent']),
    ],
  },
  9: {
    i: 'Speaking: performing a monologue – an original short monologue: breathing, pauses, emphasis, addressing an imagined listener; then a brief comment on your choices. // Sprechen: einen Monolog vortragen. // Govor: izvođenje monologa.',
    v: [
      n('monolog', 'monologue // der Monolog // monolog'),
      ph('tek kişilik oyun', 'one-person play // das Ein-Personen-Stück // monodrama|predstava za jednog glumca'),
      ph('seyirciye dönmek', 'to turn to (address) the audience // sich ans Publikum wenden // okrenuti se publici'),
    ],
    s: [
      s('Oyunun en güçlü anı, annenin mutfakta tek başına söylediği monolog.', 'The play\'s strongest moment is the mother\'s monologue alone in the kitchen. // Der Monolog der Mutter. // Najjači trenutak predstave je majčin monolog u kuhinji.', 'monolog'),
      s('Ünlü oyuncu, bu sezon tek kişilik bir oyunla turneye çıkıyor.', 'The famous actor is going on tour with a one-person play this season. // Mit einem Ein-Personen-Stück. // Poznati glumac ove sezone ide na turneju s monodramom.', 'tek kişilik'),
      s('Oyuncu, son cümleden önce seyirciye dönüp uzun uzun bakıyor.', 'Before the last sentence, the actor turns to the audience and looks at them for a long time. // Wendet sich ans Publikum. // Prije posljednje rečenice glumac se okreće publici i dugo je gleda.', 'seyirciye dönüp'),
    ],
    x: [
      P('read_aloud', { t: '(Neriman, mutfakta, tek başına. Kurgusal monolog.) Yirmi yıl… Her akşam bu kapının açılmasını bekledim. Sonra beklemeyi bıraktım. Sonra beklemediğimi kendime inandırmayı öğrendim. Şimdi bir zarf geliyor ve ben… ben çay koyuyorum. Çünkü çay koymak kolay. Açmak zor.' }),
      P('presentation', { q: 'After performing the monologue, explain your choices in about 60 seconds: where you paused, which word you stressed, how you used your voice and body. // Erkläre deine Entscheidungen. // Objasni svoje izbore.', m: 'Monoloğu okurken üç yerde bilinçli olarak durakladım. İlk olarak "Yirmi yıl…" dedikten sonra uzun bir sessizlik bıraktım; çünkü bu süre, Neriman için bir ömür demek. İkinci olarak "Sonra beklemeyi bıraktım" cümlesinde "bıraktım" kelimesini vurguladım, ama sesimi yükseltmeden. Üçüncü olarak "ben… ben çay koyuyorum" kısmında tekrarı kullanarak karakterin kendini toparlamaya çalıştığını göstermek istedim. Son cümleyi, "Açmak zor"u, seyirciye dönerek ve çok alçak sesle söyledim. Ellerimi ise sürekli bir fincanla oynayarak meşgul ettim; Neriman\'ın gerginliğini sözlerden çok elleri anlatıyor.', e: ['pauses // Pausen // pauze', 'stress // Betonung // naglasak', 'voice and body // Stimme und Körper // glas i tijelo'] }),
      C('mc_comprehension', 'In the monologue, why does Neriman say she makes tea? // Warum kocht sie Tee? // Zašto kuha čaj?', ['because it is easy, while opening the letter is hard // weil es leicht ist // jer je lako, a otvoriti pismo teško', 'because she is thirsty // durstig // jer je žedna', 'because Selim asked // Selim bat // jer je Selim tražio'], 0),
      R('guided_conversation', 'Audition: after your monologue, the director asks two questions. Answer professionally. // Vorsprechen: Fragen der Regie. // Audicija: pitanja režisera.', [
        ['Yönetmen', 'Teşekkürler. Bu karakteri nasıl biri olarak görüyorsun?', 'Thank you. How do you see this character? // Wie siehst du die Figur? // Hvala. Kako vidiš ovaj lik?'],
        ['Sen', '…', true],
        ['Yönetmen', 'Son cümleyi bir de öfkeyle söyler misin? Farkı görelim.', 'Could you say the last sentence again, this time with anger? Let\'s see the difference. // Mit Wut, bitte. // Možeš li posljednju rečenicu reći još jednom, ovaj put ljutito? Da vidimo razliku.'],
        ['Sen', '…', true],
      ]),
      C('scenario_decision', 'You forget a line during a monologue on stage. Best reaction? // Text vergessen – beste Reaktion? // Zaboravili ste tekst – najbolja reakcija?', ['stay in character, pause naturally and continue with the next idea // in der Rolle bleiben, weitermachen // ostati u liku, prirodno zastati i nastaviti', 'apologise to the audience and leave // sich entschuldigen und gehen // izviniti se publici i otići', 'start the play from the beginning // von vorn beginnen // početi predstavu ispočetka'], 0),
    ],
  },
  10: {
    i: 'Chapter review: theatre vocabulary, the scene and its subtext, stage directions and dramatic present, characterisation, traditional theatre, monologue. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Tiyatroda en güçlü replik, bazen hiç söylenmeyendir.', 'In theatre the strongest line is sometimes the one that is never spoken. // Die stärkste Replik ist manchmal die ungesagte. // U pozorištu je najjača replika ponekad ona koja se nikad ne izgovori.', 'replik'),
    ],
    x: [
      M('word_matching', [['mizansen', 'staging // Inszenierung // mizanscen'], ['alt metin', 'subtext // Subtext // podtekst'], ['genel prova', 'dress rehearsal // Generalprobe // generalna proba'], ['tuluat', 'improvised popular theatre // improvisiertes Volkstheater // improvizovano narodno pozorište'], ['monolog', 'monologue // Monolog // monolog']]),
      I('sentence_transformation', 'Rewrite as a stage direction: "Selim zarfı aldı ve pencereye yürüdü." → SELİM … // Als Regieanweisung. // Kao scensku uputu.', 'SELİM zarfı alır, pencereye yürür.|SELİM zarfı alıp pencereye yürür.|Selim zarfı alır ve pencereye yürür.'),
      Z('multiple_blanks', 'Perde açıl___. · Sesindeki titreme korkusunu ele ___. · Ortaoyununda oyunu ___ yönetir.', ['ır :: ır,dı,acak', 'veriyordu :: veriyordu,alıyordu,koyuyordu', 'Pişekâr :: Pişekâr,Kavuklu,Karagöz']),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Tiyatroda en güçlü replik, bazen hiç söylenmeyendir.', { a: 'Tiyatroda en güçlü replik, bazen hiç söylenmeyendir.' }),
      W('story', 'Creative writing (150–200 words): write the next short scene of "Kapıdaki Mektup" (Neriman returns with tea). Use correct stage directions (aorist/present, names in capitals, directions in parentheses), at least one moment of subtext and one change of register. Mark it as fictional. // Schreibe die nächste Szene. // Napiši sljedeću scenu.', 150, 200, '(Kurgusal bir sahne.)\n\nAynı oda. Işık daha da azalmıştır. NERİMAN elinde iki bardak çayla girer. SELİM masanın başında, zarfı elinde tutuyor.\n\nNERİMAN: (Bardakları masaya koyar.) Şekersiz, değil mi? Hep şekersiz içerdin.\nSELİM: Hâlâ öyle.\n(Sessizlik. NERİMAN oturur. SELİM zarfı ona uzatmaz, ama bırakmaz da.)\nSELİM: Anne, bunu ben açabilir miyim?\nNERİMAN: (Bir süre bakar.) Sana yazılmış olabilir mi sence?\nSELİM: Bilmiyorum. Belki ikimize.\nNERİMAN: Baban hiçbir zaman "ikimize" yazmadı. Hep ya bana ya sana.\n(SELİM zarfın kenarını yavaşça yırtar. NERİMAN gözlerini bardağına diker.)\nSELİM: (Okumaya başlar, sonra durur.) "Sevgili Neriman Hanım…"\nNERİMAN: (Kısa, acı bir gülüş.) Hanım. Yirmi yıl sonra "hanım" olmuşum.\nSELİM: Devam edeyim mi?\nNERİMAN: (Çayından bir yudum alır.) Çayın soğuyor, oğlum.\n(SELİM mektubu katlar, cebine koyar. Işıklar söner.)', ['stage directions // Regieanweisungen // scenske upute', 'subtext // Subtext // podtekst', 'register change // Registerwechsel // promjena registra', 'fictional label // als fiktiv markiert // oznaka izmišljenog'], { rubric: ['task', 'structure', 'grammar', 'vocabulary'] }),
    ],
  },
};
module.exports = fin(ch);
