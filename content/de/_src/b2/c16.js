const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Key terms for artificial intelligence: algorithm, training data, language model. // Yapay zekâ için temel terimler: algoritma, eğitim verisi, dil modeli. // Ključni pojmovi umjetne inteligencije: algoritam, podaci za treniranje, jezički model.",
    v: [
      n('Algorithmus', 'm', 'die Algorithmen', "algorithm // algoritma // algoritam"),
      n('Trainingsdaten', undefined, 'die Trainingsdaten', "training data // eğitim verisi // podaci za treniranje", { n: "Plural only. // Sadece çoğul. // Samo množina." }),
      n('Sprachmodell', 'n', 'die Sprachmodelle', "language model // dil modeli // jezički model"),
      n('künstliche Intelligenz', 'f', '(kein Plural)', "artificial intelligence // yapay zekâ // umjetna inteligencija", { id: 'kuenstliche-intelligenz', n: "Abbreviation: KI (German), AI (English). // Kısaltma: KI. // Skraćenica: KI." }),
      vb('trainieren', 'trainiert|trainierte|hat trainiert', "to train // eğitmek // trenirati", { id: 'trainieren-ki' }),
      n('Mustererkennung', 'f', '(kein Plural)', "pattern recognition // örüntü tanıma // prepoznavanje uzoraka"),
      vb('automatisieren', 'automatisiert|automatisierte|hat automatisiert', "to automate // otomatikleştirmek // automatizovati"),
      w('fehleranfällig', 'adjective', "error-prone // hataya açık // sklon greškama"),
      n('Rechenzentrum', 'n', 'die Rechenzentren', "data centre // veri merkezi // računski centar|data centar"),
      w('voreingenommen', 'adjective', "biased // önyargılı // pristrasan"),
      n('Chatbot', 'm', 'die Chatbots', "chatbot // sohbet robotu // chatbot"),
    ],
    r: 'roboter prognose rechenleistung',
    s: [
      s('Ein Sprachmodell wird mit riesigen Mengen an Text trainiert und sagt dann vorher, welches Wort wahrscheinlich als Nächstes kommt.', "A language model is trained on huge amounts of text and then predicts which word is likely to come next. // Bir dil modeli çok büyük miktarda metinle eğitilir ve ardından hangi sözcüğün muhtemelen sonra geleceğini tahmin eder. // Jezički model se trenira na ogromnim količinama teksta i onda predviđa koja će riječ vjerovatno doći sljedeća.", 'Sprachmodell'),
      s('Wenn die Trainingsdaten voreingenommen sind, sind es die Ergebnisse oft auch.', "If the training data are biased, the results often are too. // Eğitim verileri önyargılıysa sonuçlar da çoğu zaman öyle olur. // Ako su podaci za treniranje pristrasni, često su i rezultati.", 'voreingenommen'),
    ],
    x: [
      M('definition_matching', [['der Algorithmus', 'eine genaue Folge von Rechenschritten'], ['die Trainingsdaten', 'Beispiele, aus denen ein System lernt'], ['voreingenommen', 'nicht neutral, mit Vorurteilen'], ['das Rechenzentrum', 'ein Gebäude voller Server']]),
      C('vocabulary_in_context', 'Viele Routineaufgaben im Büro lassen sich heute ___.', ['automatisieren', 'trainieren', 'voreingenommen'], 0),
      C('multiple_choice_translation', 'die Mustererkennung', ["pattern recognition // örüntü tanıma // prepoznavanje uzoraka", "sample collection // örnek toplama // prikupljanje uzoraka", "model building // model kurma // izgradnja modela"], 0),
    ],
  },
  2: {
    i: "When the computer reads X-rays: an article on AI in medicine (fictional clinic). // Bilgisayar röntgen okuyunca: tıpta yapay zekâ üzerine bir makale (kurgusal klinik). // Kad računar čita rendgenske snimke: članak o UI u medicini (izmišljena klinika).",
    v: [n('Röntgenbild', 'n', 'die Röntgenbilder', "X-ray image // röntgen filmi // rendgenski snimak"), n('Zweitmeinung', 'f', 'die Zweitmeinungen', "second opinion // ikinci görüş // drugo mišljenje"), vb('übersehen', 'übersieht|übersah|hat übersehen', "to overlook // gözden kaçırmak // previdjeti")],
    r: 'mustererkennung trainingsdaten fehleranfaellig diagnose',
    rd: rd('Wenn der Computer Röntgenbilder liest', 'article', `
In der Radiologie der fiktiven Klinik am Stadtpark (fiktives Beispiel) beginnt der Tag für Dr. Anna Weiß wie immer: mit Bildern. Hunderte Röntgen- und CT-Aufnahmen müssen jeden Tag befundet werden. Seit einiger Zeit hilft ihr dabei ein KI-System. Es wurde mit sehr vielen Bildern trainiert und markiert Stellen, die auffällig sein könnten – etwa einen kleinen Bruch oder einen verdächtigen Schatten in der Lunge.

„Die KI ist für mich wie eine Zweitmeinung, die nie müde wird“, sagt Weiß. Gerade am Ende eines langen Dienstes könne man etwas übersehen. Das System sortiert außerdem die Bilder vor, sodass dringende Fälle schneller bearbeitet werden.

Solche Anwendungen gibt es inzwischen in vielen Bereichen der Medizin, und Studien deuten darauf hin, dass KI bei bestimmten, klar umrissenen Aufgaben sehr gute Ergebnisse erzielen kann. Doch die Technik hat Grenzen. Ein System ist nur so gut wie seine Trainingsdaten: Wurde es vor allem mit Bildern einer bestimmten Patientengruppe trainiert, arbeitet es bei anderen womöglich schlechter. Zudem lässt sich oft schwer nachvollziehen, warum die KI eine Stelle markiert hat.

Die Verantwortung trägt deshalb weiterhin der Mensch. „Die Diagnose stelle ich“, betont Weiß. „Die KI wird mich nicht ersetzen. Aber in zehn Jahren werden wir uns daran gewöhnt haben, mit ihr zu arbeiten – so wie heute mit dem Ultraschall.“`,
      [['befunden', "to report on (medical images) // (tıbbi görüntüyü) raporlamak // dati nalaz"], ['auffällig', "conspicuous, abnormal // dikkat çekici, anormal // upadljiv|sumnjiv"], ['verdächtig', "suspicious // şüpheli // sumnjiv"], ['klar umrissen', "clearly defined // net tanımlı // jasno određen"], ['womöglich', "possibly // muhtemelen // možda|eventualno"]],
      [
        q('main_idea', 'Was ist die Hauptaussage?', ['KI kann Ärzte in der Radiologie unterstützen, die Verantwortung bleibt aber beim Menschen.', 'KI ersetzt bald alle Radiologen.', 'KI ist in der Medizin verboten.'], 0),
        q('mc_comprehension', 'Warum vergleicht Dr. Weiß die KI mit einer Zweitmeinung?', ['Sie prüft die Bilder zusätzlich und wird nie müde.', 'Sie entscheidet allein über die Diagnose.', 'Sie kostet nichts.'], 0),
        q('specific_information', 'Welche Grenze der Technik nennt der Text?', ['Ein System ist nur so gut wie seine Trainingsdaten.', 'KI kann keine Bilder lesen.', 'KI arbeitet nur nachts.'], 0),
        TF('Die Klinik am Stadtpark ist eine reale Klinik.', false),
        q('contextual_vocabulary', '„Studien deuten darauf hin, dass …“ bedeutet:', ['Studien geben Hinweise darauf, dass …', 'Studien beweisen sicher, dass …', 'Studien widerlegen, dass …'], 0),
      ]),
    x: [
      W('summarization', "Summarize the advantages and limits of AI in radiology mentioned in the text (50–70 words). // Metinde geçen radyolojide yapay zekânın avantajlarını ve sınırlarını özetleyin (50–70 sözcük). // Sažmite prednosti i ograničenja UI u radiologiji navedene u tekstu (50–70 riječi).", 50, 70, ['task', 'coherence', 'grammar'],
        'Laut Text unterstützt KI Radiologen, indem sie auffällige Stellen auf Bildern markiert und dringende Fälle vorsortiert. Sie wird nicht müde und kann helfen, dass weniger übersehen wird. Allerdings hängt ihre Qualität von den Trainingsdaten ab, und ihre Entscheidungen sind oft schwer nachvollziehbar. Deshalb bleibt die Verantwortung für die Diagnose beim Arzt.', []),
    ],
  },
  3: {
    i: "Futur II: predicting actions that will be completed. // Futur II: tamamlanmış olacak eylemleri tahmin etmek. // Futur II: predviđanje radnji koje će biti završene.",
    g: ['de-g-futur-ii', "werden + participle II + haben/sein: an action completed before a point in the future, often with bis …, in … Jahren. // werden + Partizip II + haben/sein: gelecekteki bir noktadan önce tamamlanmış eylem; bis …, in … Jahren ile. // werden + particip II + haben/sein: radnja završena prije budućeg trenutka; često s bis …, in … Jahren.",
      [['Bis 2040 werden Maschinen viele Aufgaben übernommen haben.', "By 2040 machines will have taken over many tasks. // 2040'a kadar makineler birçok görevi üstlenmiş olacak. // Do 2040. mašine će preuzeti mnoge zadatke."]]],
    v: [vb('verdrängen', 'verdrängt|verdrängte|hat verdrängt', "to displace, to push out // yerinden etmek, dışarı itmek // istisnuti|potisnuti")],
    r: 'automatisieren',
    s: [
      s('In zwanzig Jahren wird sich die Arbeitswelt grundlegend verändert haben.', "In twenty years the world of work will have changed fundamentally. // Yirmi yıl içinde çalışma hayatı temelden değişmiş olacak. // Za dvadeset godina svijet rada će se iz temelja promijeniti.", 'verändert haben'),
    ],
    x: [
      I('sentence_transformation', 'Futur II: Bis Ende des Jahres – die Firma automatisiert die Buchhaltung.', ['Bis Ende des Jahres wird die Firma die Buchhaltung automatisiert haben.']),
      I('sentence_transformation', 'Futur II: In zehn Jahren – selbstfahrende Busse setzen sich in vielen Städten durch.', ['In zehn Jahren werden sich selbstfahrende Busse in vielen Städten durchgesetzt haben.']),
      Z('fill_blank', 'Bis du zurückkommst, werde ich das Programm installiert ___.', [['haben', ['haben', 'sein', 'werden']]]),
      O('word_ordering', 'Bilden Sie den Satz.', 'Bis 2050 || werden || Roboter || viele Jobs || verdrängt || haben.'),
    ],
  },
  4: {
    i: "Assumptions about the past with Futur II; about the present with Futur I. // Futur II ile geçmişe, Futur I ile şimdiye dair tahminler. // Pretpostavke o prošlosti s Futur II, o sadašnjosti s Futur I.",
    g: ['de-g-futur-ii', "Futur II + wohl/sicher/bestimmt = assumption about something that has already happened: Er wird den Termin wohl vergessen haben. Futur I = assumption about now: Er wird wohl im Stau stehen. // Futur II + wohl = olmuş bir şeye dair tahmin; Futur I = şimdiye dair tahmin. // Futur II + wohl = pretpostavka o nečemu što se već desilo; Futur I = pretpostavka o sadašnjosti.",
      [['Er wird den Termin wohl vergessen haben.', "He's probably forgotten the appointment. // Randevuyu herhalde unutmuştur. // Vjerovatno je zaboravio termin."], ['Sie wird wohl noch im Meeting sein.', "She's probably still in the meeting. // Herhalde hâlâ toplantıdadır. // Vjerovatno je još na sastanku."]]],
    v: [w('vermutlich', 'adverb', "presumably // muhtemelen // vjerovatno|pretpostavljeno")],
    s: [
      s('Der Server wird vermutlich wegen des Updates abgestürzt sein.', "The server has presumably crashed because of the update. // Sunucu muhtemelen güncelleme yüzünden çökmüştür. // Server se vjerovatno srušio zbog ažuriranja.", 'abgestürzt sein'),
    ],
    x: [
      I('sentence_transformation', 'Vermutung mit Futur II: Wahrscheinlich hat sie die Nachricht nicht gelesen.', ['Sie wird die Nachricht wohl nicht gelesen haben.', 'Sie wird wohl die Nachricht nicht gelesen haben.', 'Sie wird die Nachricht nicht gelesen haben.']),
      K('word_categorization', [['Vermutung über jetzt (Futur I)', ['Er wird wohl krank sein.', 'Sie wird noch schlafen.']], ['Vermutung über vorher (Futur II)', ['Er wird den Bus verpasst haben.', 'Sie wird schon losgefahren sein.']]]),
      C('appropriate_response', 'Ihr Kollege ist nicht zum Meeting gekommen. Was sagen Sie?', ['Er wird den Termin wohl vergessen haben.', 'Er wird den Termin vergessen werden.', 'Er hat den Termin wohl vergessen werden.'], 0),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Das Paket wird schon angekommen sein.', 'Das Paket wird schon angekommen haben.', 'Das Paket wird schon ankommen sein.'], 0),
    ],
  },
  5: {
    i: "Panel discussion: AI and work – following arguments. // Panel tartışması: yapay zekâ ve iş – argümanları takip etmek. // Panel-diskusija: UI i rad – praćenje argumenata.",
    v: [n('Weiterbildung', 'f', 'die Weiterbildungen', "further training // mesleki gelişim eğitimi // dodatno obrazovanje|usavršavanje"), n('Produktivität', 'f', '(kein Plural)', "productivity // verimlilik // produktivnost"), vb('wegfallen', 'fällt weg|fiel weg|ist weggefallen', "to be dropped, to disappear // ortadan kalkmak // otpasti|nestati")],
    r: 'automatisieren verdraengen kuenstliche-intelligenz',
    d: dl("Podiumsdiskussion: KI und Arbeit // Panel: Yapay zekâ ve iş // Panel: UI i rad", "A panel at a (fictional) trade fair: an economist (Dr. Haas), a trade unionist (Frau Petrović) and a start-up founder (Herr Okafor). // (Kurgusal) bir fuarda panel: bir ekonomist (Dr. Haas), bir sendikacı (Bayan Petrović) ve bir girişim kurucusu (Bay Okafor). // Panel na (izmišljenom) sajmu: ekonomista (dr. Haas), sindikalistkinja (gđa Petrović) i osnivač start-upa (g. Okafor).", [
      ['Moderatorin', 'Werden in zwanzig Jahren Maschinen unsere Arbeit erledigt haben? Dr. Haas?', "In twenty years, will machines have done our work? Dr Haas? // Yirmi yıl içinde makineler işimizi yapmış olacak mı? Dr. Haas? // Hoće li za dvadeset godina mašine obavljati naš posao? Dr. Haas?"],
      ['Dr. Haas', 'Einzelne Tätigkeiten werden wegfallen, ganze Berufe seltener, als man denkt. Bei früheren technischen Umbrüchen sind auch neue Berufe entstanden. Die Produktivität kann steigen – die Frage ist, wer davon profitiert.', "Individual tasks will disappear, whole professions less often than people think. Previous technological upheavals also created new professions. Productivity can rise – the question is who benefits from it. // Tek tek görevler ortadan kalkacak, bütün meslekler ise sanıldığından daha az. Önceki teknolojik dönüşümlerde de yeni meslekler ortaya çıktı. Verimlilik artabilir – soru, bundan kimin yararlanacağı. // Pojedinačne aktivnosti će nestati, cijela zanimanja rjeđe nego što se misli. I u ranijim tehnološkim prevratima nastala su nova zanimanja. Produktivnost može rasti – pitanje je ko od toga ima koristi."],
      ['Frau Petrović', 'Genau das ist der Punkt. Die Beschäftigten dürfen nicht die Verlierer sein. Wir brauchen ein Recht auf Weiterbildung – und zwar bezahlt, während der Arbeitszeit.', "That's exactly the point. Employees must not be the losers. We need a right to further training – paid, and during working hours. // Asıl mesele bu. Çalışanlar kaybeden olmamalı. Mesleki eğitim hakkına ihtiyacımız var – hem de ücretli, çalışma saatleri içinde. // Upravo to je poenta. Zaposleni ne smiju biti gubitnici. Treba nam pravo na usavršavanje – i to plaćeno, tokom radnog vremena."],
      ['Herr Okafor', 'Da stimme ich zu, aber man muss auch die Chancen sehen. In meinem Unternehmen erledigt die KI langweilige Routinearbeit, und meine Leute haben mehr Zeit für Kunden. Niemand wurde entlassen.', "I agree there, but you also have to see the opportunities. In my company AI does boring routine work, and my people have more time for customers. Nobody was dismissed. // Buna katılıyorum ama fırsatları da görmek lazım. Şirketimde yapay zekâ sıkıcı rutin işleri yapıyor, çalışanlarımın müşterilere daha çok zamanı var. Kimse işten çıkarılmadı. // Tu se slažem, ali treba vidjeti i šanse. U mojoj firmi UI obavlja dosadne rutinske poslove, a moji ljudi imaju više vremena za klijente. Niko nije otpušten."],
      ['Frau Petrović', 'Bei Ihnen vielleicht. In großen Konzernen sieht das oft anders aus.', "Maybe in your company. In large corporations it often looks different. // Sizde belki. Büyük şirketlerde durum çoğu zaman farklı. // Kod vas možda. U velikim koncernima to često izgleda drugačije."],
      ['Dr. Haas', 'Ich denke, beides stimmt. Entscheidend wird sein, ob Politik und Unternehmen den Wandel aktiv gestalten – oder ihn einfach geschehen lassen.', "I think both are true. What will be decisive is whether politics and companies actively shape the change – or simply let it happen. // Bence ikisi de doğru. Belirleyici olan, siyasetin ve şirketlerin dönüşümü aktif olarak şekillendirip şekillendirmeyeceği – yoksa öylece olmasına mı izin verecekleri. // Mislim da je oboje tačno. Presudno će biti da li će politika i firme aktivno oblikovati promjenu – ili je jednostavno pustiti da se desi."],
    ]),
    x: [
      M('listen_match', [['Dr. Haas', 'Neue Berufe entstehen; entscheidend ist, wer profitiert.'], ['Frau Petrović', 'fordert ein bezahltes Recht auf Weiterbildung'], ['Herr Okafor', 'sieht Chancen: KI übernimmt Routinearbeit']]),
      C('extended_listening', 'Wie reagiert Frau Petrović auf das Beispiel von Herrn Okafor?', ['Sie meint, in großen Konzernen sei es oft anders.', 'Sie stimmt völlig zu.', 'Sie will bei ihm arbeiten.'], 0),
      C('speaker_intention', 'Welche Rolle übernimmt Dr. Haas am Ende?', ['Er vermittelt zwischen den Positionen.', 'Er greift Herrn Okafor an.', 'Er beendet die Diskussion.'], 0),
      P('answer_spoken_question', { q: 'Wird KI Ihren Beruf (oder Ihren Wunschberuf) verändern? Wie?', model: 'Ich arbeite als Übersetzerin. Ich glaube, in zehn Jahren werden Maschinen viele einfache Übersetzungen übernommen haben. Aber für Verträge oder Literatur wird man weiterhin Menschen brauchen, die den Text prüfen und verantworten.' }),
    ],
  },
  6: {
    i: "Did an AI write this? Discussing authenticity and AI-generated content. // Bunu bir yapay zekâ mı yazdı? Özgünlük ve yapay zekâ üretimi içerik üzerine konuşmak. // Je li ovo napisala UI? Razgovor o autentičnosti i sadržaju koji generiše UI.",
    v: [n('Echtheit', 'f', '(kein Plural)', "authenticity, genuineness // özgünlük, gerçeklik // autentičnost|izvornost"), n('Deepfake', 'm', 'die Deepfakes', "deepfake // deepfake // deepfake"), w('glaubwürdig', 'adjective', "credible // inandırıcı // vjerodostojan")],
    r: 'chatbot sprachmodell',
    d: dl("Hat das eine KI geschrieben? // Bunu bir yapay zekâ mı yazdı? // Je li ovo napisala UI?", "Two teachers, Frau Demir and Herr Wolf, talk in the staff room about a student essay. // İki öğretmen, Bayan Demir ve Bay Wolf, öğretmenler odasında bir öğrenci ödevi hakkında konuşuyor. // Dvoje nastavnika, gđa Demir i g. Wolf, razgovaraju u zbornici o eseju jednog učenika.", [
      ['Herr Wolf', 'Lies mal diesen Aufsatz. Fehlerfrei, perfekt gegliedert – und das von einem Schüler, der sonst kaum drei Sätze am Stück schreibt. Das wird er wohl nicht selbst geschrieben haben.', "Read this essay. Flawless, perfectly structured – and that from a student who usually hardly writes three sentences in a row. He probably didn't write it himself. // Şu kompozisyonu bir oku. Hatasız, mükemmel yapılandırılmış – hem de normalde art arda üç cümle zor yazan bir öğrenciden. Herhalde kendisi yazmamıştır. // Pročitaj ovaj sastav. Bez greške, savršeno strukturiran – i to od učenika koji inače jedva napiše tri rečenice zaredom. Vjerovatno ga nije sam napisao."],
      ['Frau Demir', 'Kann sein. Aber beweisen kannst du das nicht. Die Programme, die angeblich KI-Texte erkennen, sind ziemlich unzuverlässig.', "Could be. But you can't prove it. The programs that supposedly detect AI texts are pretty unreliable. // Olabilir. Ama bunu kanıtlayamazsın. Sözde yapay zekâ metinlerini tanıyan programlar oldukça güvenilmez. // Moguće. Ali to ne možeš dokazati. Programi koji navodno prepoznaju tekstove UI prilično su nepouzdani."],
      ['Herr Wolf', 'Und was machst du in so einem Fall?', "And what do you do in a case like that? // Peki böyle bir durumda sen ne yapıyorsun? // A šta ti radiš u takvom slučaju?"],
      ['Frau Demir', 'Ich spreche mit dem Schüler über den Text. Wer ihn selbst geschrieben hat, kann seine Argumente erklären. Außerdem lasse ich wichtige Texte inzwischen im Unterricht schreiben.', "I talk to the student about the text. Whoever wrote it themselves can explain their arguments. Besides, I now have important texts written in class. // Öğrenciyle metin hakkında konuşuyorum. Kendisi yazan argümanlarını açıklayabilir. Ayrıca artık önemli metinleri derste yazdırıyorum. // Razgovaram s učenikom o tekstu. Ko ga je sam napisao, može objasniti svoje argumente. Osim toga, važne tekstove sada dajem da se pišu na času."],
      ['Herr Wolf', 'Vielleicht müssen wir grundsätzlicher umdenken. Mich beunruhigen ehrlich gesagt die Deepfakes mehr: Videos von Politikern, die Dinge sagen, die sie nie gesagt haben.', "Maybe we need to rethink more fundamentally. Honestly, deepfakes worry me more: videos of politicians saying things they never said. // Belki daha temelden yeniden düşünmemiz gerek. Açıkçası deepfake'ler beni daha çok endişelendiriyor: politikacıların hiç söylemedikleri şeyleri söylediği videolar. // Možda moramo temeljitije preispitati stvari. Iskreno, više me brinu deepfakeovi: videi političara koji govore stvari koje nikad nisu rekli."],
      ['Frau Demir', 'Deshalb ist Medienkompetenz so wichtig. Die Schüler müssen lernen zu prüfen, ob eine Quelle glaubwürdig ist – statt alles zu glauben, was echt aussieht.', "That's why media literacy is so important. Students have to learn to check whether a source is credible – instead of believing everything that looks real. // Bu yüzden medya okuryazarlığı çok önemli. Öğrenciler bir kaynağın güvenilir olup olmadığını kontrol etmeyi öğrenmeli – gerçek görünen her şeye inanmak yerine. // Zato je medijska pismenost tako važna. Učenici moraju naučiti provjeriti je li izvor vjerodostojan – umjesto da vjeruju svemu što izgleda stvarno."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum vermutet Herr Wolf, dass der Schüler den Text nicht selbst geschrieben hat?', ['Der Text ist viel besser als seine sonstigen Texte.', 'Der Text ist zu kurz.', 'Der Schüler hat es zugegeben.'], 0),
      C('dialogue_comprehension', 'Wie geht Frau Demir mit Verdachtsfällen um?', ['Sie spricht mit dem Schüler über seine Argumente.', 'Sie gibt sofort eine Sechs.', 'Sie benutzt ein Erkennungsprogramm.'], 0),
      C('speaker_intention', 'Was will Herr Wolf mit dem Thema Deepfakes sagen?', ['Gefälschte Videos sind ein noch größeres Problem als KI-Hausaufgaben.', 'Er möchte Deepfakes im Unterricht herstellen.', 'Politiker sollten keine Videos machen.'], 0),
      R('free_conversation', "Discuss with a partner: should students be allowed to use AI for homework? Use Futur I/II for assumptions. // Bir partnerle tartışın: öğrenciler ödev için yapay zekâ kullanabilmeli mi? // Razgovarajte s partnerom: smiju li učenici koristiti UI za domaće zadaće?", [
        ['Partner', 'Ich finde, KI sollte bei Hausaufgaben komplett verboten sein.', "I think AI should be completely banned for homework. // Bence yapay zekâ ödevlerde tamamen yasaklanmalı. // Mislim da bi UI trebala biti potpuno zabranjena za domaće zadaće."],
        { learner: true, speaker: 'Sie', t: 'Das wird sich kaum kontrollieren lassen. Ich fände es sinnvoller, wenn man lernt, sie kritisch zu nutzen.' },
        ['Partner', 'Aber dann lernen die Schüler doch nichts mehr selbst!', "But then the students won't learn anything themselves any more! // Ama o zaman öğrenciler kendileri hiçbir şey öğrenmez! // Ali onda učenici više ništa sami ne nauče!"],
        { learner: true, speaker: 'Sie', t: 'Doch, wenn sie erklären müssen, was sie abgeben. In ein paar Jahren werden sich die Schulen daran gewöhnt haben.' },
      ]),
    ],
  },
  7: {
    i: "Regulation and liability: talking about rules for AI. // Düzenleme ve sorumluluk: yapay zekâ kuralları hakkında konuşmak. // Regulacija i odgovornost: govor o pravilima za UI.",
    v: [
      n('Regulierung', 'f', 'die Regulierungen', "regulation // düzenleme // regulacija"),
      n('Haftung', 'f', '(kein Plural)', "liability // sorumluluk (hukuki) // odgovornost (pravna)"),
      vb('haften', 'haftet|haftete|hat gehaftet', "to be liable // sorumlu olmak (hukuken) // biti odgovoran (pravno)"),
      n('Transparenz', 'f', '(kein Plural)', "transparency // şeffaflık // transparentnost"),
      n('Kennzeichnungspflicht', 'f', 'die Kennzeichnungspflichten', "labelling requirement // etiketleme zorunluluğu // obaveza označavanja"),
      n('Urheberrecht', 'n', '(kein Plural)', "copyright // telif hakkı // autorsko pravo"),
      w('risikobasiert', 'adjective', "risk-based // risk temelli // zasnovan na riziku"),
      vb('einschränken', 'schränkt ein|schränkte ein|hat eingeschränkt', "to restrict // kısıtlamak // ograničiti"),
      n('Aufsichtsbehörde', 'f', 'die Aufsichtsbehörden', "supervisory authority // denetim makamı // nadzorni organ"),
      n('Grundrecht', 'n', 'die Grundrechte', "fundamental right // temel hak // osnovno pravo"),
    ],
    s: [
      s('Wer haftet, wenn ein selbstfahrendes Auto einen Unfall verursacht – der Hersteller oder die Fahrerin?', "Who is liable if a self-driving car causes an accident – the manufacturer or the driver? // Sürücüsüz bir araba kazaya yol açarsa kim sorumlu – üretici mi sürücü mü? // Ko je odgovoran ako samovozeći automobil izazove nesreću – proizvođač ili vozačica?", 'haftet'),
      s('Eine Kennzeichnungspflicht soll dafür sorgen, dass man KI-generierte Bilder als solche erkennt.', "A labelling requirement is supposed to ensure that AI-generated images can be recognized as such. // Etiketleme zorunluluğu, yapay zekâ üretimi görüntülerin öyle olduklarının anlaşılmasını sağlamalı. // Obaveza označavanja treba osigurati da se slike koje je generisala UI prepoznaju kao takve.", 'Kennzeichnungspflicht'),
    ],
    x: [
      M('word_matching', [['ein Grundrecht', 'schützen'], ['den Einsatz', 'einschränken'], ['für Schäden', 'haften'], ['Transparenz', 'schaffen']]),
      C('vocabulary_in_context', 'Darf eine KI mit Romanen trainiert werden, ohne die Autoren zu fragen? Das ist eine Frage des ___.', ['Urheberrechts', 'Grundrechts', 'Rechenzentrums'], 0),
      Z('multiple_blanks', 'Die neue ___ ist ___: Je gefährlicher eine Anwendung ist, desto strengere Regeln gelten. Eine ___ kontrolliert die Einhaltung.', [['Regulierung', ['Regulierung', 'risikobasiert', 'Aufsichtsbehörde']], ['risikobasiert', ['Regulierung', 'risikobasiert', 'Aufsichtsbehörde']], ['Aufsichtsbehörde', ['Regulierung', 'risikobasiert', 'Aufsichtsbehörde']]]),
    ],
  },
  8: {
    i: "The European way: the EU approach to regulating AI. // Avrupa yolu: AB'nin yapay zekâyı düzenleme yaklaşımı. // Evropski put: pristup EU regulaciji UI.",
    v: [n('Verordnung', 'f', 'die Verordnungen', "regulation (EU law), ordinance // tüzük (AB), yönetmelik // uredba"), w('unzulässig', 'adjective', "inadmissible, not permitted // izin verilmeyen // nedopušten")],
    r: 'risikobasiert transparenz kennzeichnungspflicht grundrecht regulierung',
    rd: rd('Der europäische Weg', 'culture', `
Die Europäische Union hat 2024 als einer der ersten großen Wirtschaftsräume ein umfassendes Gesetz für künstliche Intelligenz verabschiedet, die KI-Verordnung (auf Englisch „AI Act“). Ihre Regeln gelten schrittweise.

Der Ansatz ist risikobasiert: Je größer die möglichen Gefahren für Gesundheit, Sicherheit und Grundrechte, desto strenger die Vorgaben. Einige Anwendungen gelten als unzulässig und sind verboten – etwa Systeme, mit denen Behörden das soziale Verhalten von Menschen allgemein bewerten („Social Scoring“). Für Anwendungen mit hohem Risiko, zum Beispiel bei der Auswahl von Bewerbern oder in der Medizin, gelten strenge Anforderungen an Daten, Dokumentation und menschliche Aufsicht. Bei Chatbots und KI-generierten Inhalten steht vor allem Transparenz im Vordergrund: Menschen sollen erkennen können, dass sie mit einer Maschine sprechen oder dass ein Bild künstlich erzeugt wurde. Für die meisten alltäglichen Anwendungen, etwa Spamfilter, gibt es dagegen kaum zusätzliche Pflichten.

Befürworter sehen darin ein Modell, das Innovation ermöglicht und zugleich Grundrechte schützt. Kritiker befürchten, dass zu viel Bürokratie europäische Unternehmen gegenüber der Konkurrenz aus anderen Teilen der Welt benachteiligt. Wie sich die Verordnung in der Praxis bewährt, wird sich erst in einigen Jahren zeigen.`,
      [['verabschieden', "to pass (a law) // (yasa) kabul etmek // usvojiti (zakon)"], ['die Vorgabe', "requirement, rule // şart, kural // propis|zahtjev"], ['die Aufsicht', "supervision // denetim // nadzor"], ['benachteiligen', "to put at a disadvantage // dezavantajlı duruma düşürmek // dovesti u nepovoljan položaj"], ['sich bewähren', "to prove itself // kendini kanıtlamak // dokazati se"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['den risikobasierten Ansatz der EU-KI-Verordnung und die Debatte darüber', 'ein Verbot aller KI-Anwendungen in der EU', 'die Geschichte der künstlichen Intelligenz'], 0),
        q('specific_information', 'Welche Anwendung ist laut Text verboten?', ['Social Scoring durch Behörden', 'Spamfilter', 'Chatbots'], 0),
        q('mc_comprehension', 'Was gilt vor allem für Chatbots?', ['Menschen sollen erkennen können, dass sie mit einer Maschine sprechen.', 'Sie sind verboten.', 'Es gibt keine Regeln.'], 0),
        TF('Kritiker befürchten, dass die Verordnung europäische Unternehmen benachteiligen könnte.', true),
      ]),
    x: [
      K('word_categorization', [['verboten', ['Social Scoring durch Behörden']], ['hohes Risiko – strenge Regeln', ['KI bei der Auswahl von Bewerbern', 'KI in der medizinischen Diagnose']], ['Transparenzpflicht', ['Chatbot im Kundenservice', 'KI-generiertes Bild']], ['kaum Pflichten', ['Spamfilter']]]),
      C('scenario_decision', 'Ihre Firma will einen Chatbot im Kundenservice einsetzen. Was ist nach dem Text besonders wichtig?', ['Die Kunden müssen erkennen können, dass sie mit einer KI sprechen.', 'Der Chatbot muss verboten werden.', 'Nichts – es gibt keine Regeln.'], 0),
    ],
  },
  9: {
    i: "Writing a reasoned forecast: the world in 2050. // Gerekçeli bir öngörü yazmak: 2050'de dünya. // Pisanje obrazložene prognoze: svijet 2050.",
    v: [vb('prognostizieren', 'prognostiziert|prognostizierte|hat prognostiziert', "to forecast // öngörmek // prognozirati"), w('voraussichtlich', 'adverb', "probably, expected to // muhtemelen, tahminen // predvidivo|vjerovatno")],
    r: 'kuenstliche-intelligenz automatisieren verdraengen weiterbildung',
    x: [
      W('essay', "Write a reasoned forecast (160–200 words): 'Work and everyday life in 2050'. Use Futur I and II (bis 2050 … werden … haben), distinguish between what is likely and what is uncertain (voraussichtlich, vermutlich, möglicherweise), and justify your predictions. Avoid invented statistics. // Gerekçeli bir öngörü yazın (160–200 sözcük): '2050'de iş ve günlük hayat'. Futur I ve II kullanın; uydurma istatistiklerden kaçının. // Napišite obrazloženu prognozu (160–200 riječi): 'Rad i svakodnevica 2050.' Koristite Futur I i II; izbjegavajte izmišljene statistike.", 160, 200, ['structure', 'coherence', 'grammar', 'vocabulary'],
        'Arbeit und Alltag im Jahr 2050\n\nNiemand kann die Zukunft genau vorhersagen. Einige Entwicklungen lassen sich aber schon heute erkennen.\n\nBis 2050 werden Maschinen voraussichtlich viele Routineaufgaben übernommen haben – in Büros ebenso wie in Lagern. Das bedeutet nicht, dass es keine Arbeit mehr geben wird. Vermutlich werden neue Berufe entstanden sein, die wir uns heute noch gar nicht vorstellen können, so wie sich vor dreißig Jahren kaum jemand den Beruf „Social-Media-Manager“ vorstellen konnte.\n\nIm Alltag werden wir uns an digitale Assistenten gewöhnt haben, die Termine planen, übersetzen oder Arztbesuche vorbereiten. Ob sie unser Leben wirklich leichter machen, hängt davon ab, wie gut wir unsere Daten schützen.\n\nUnsicher ist dagegen, wie gerecht der Wandel verlaufen wird. Wenn Weiterbildung nur für wenige zugänglich ist, wird die Kluft zwischen Gewinnern und Verlierern wachsen.\n\nMeine Prognose lautet daher: Die Technik wird 2050 vieles können – entscheidend wird sein, ob wir sie so gestaltet haben, dass möglichst viele Menschen davon profitieren.',
        ["introduction: limits of forecasts // giriş: öngörülerin sınırları // uvod: granice prognoza", "Futur II (bis 2050 … haben) // Futur II (bis 2050 … haben) // Futur II (bis 2050 … haben)", "likely vs. uncertain // olası ve belirsiz // vjerovatno i neizvjesno", "justification for each prediction // her öngörü için gerekçe // obrazloženje svake prognoze", "conclusion // sonuç // zaključak"]),
    ],
  },
  10: {
    i: "Review: AI and the future with Futur I and II. // Tekrar: Futur I ve II ile yapay zekâ ve gelecek. // Ponavljanje: UI i budućnost s Futur I i II.",
    g: ['de-g-futur-i-assumptions', "Futur I for assumptions about now/the future (Sie wird wohl noch arbeiten), Futur II for assumptions about the past (Sie wird schon gegangen sein) and for actions completed in the future (Bis Montag werde ich es erledigt haben). // Futur I: şimdi/gelecek tahmini; Futur II: geçmiş tahmini ve gelecekte tamamlanmış eylem. // Futur I: pretpostavka o sadašnjosti/budućnosti; Futur II: pretpostavka o prošlosti i radnja završena u budućnosti.",
      [['Sie wird wohl noch arbeiten. – Sie wird schon gegangen sein.', "She's probably still working. – She'll have left already. // Herhalde hâlâ çalışıyordur. – Çoktan çıkmıştır. // Vjerovatno još radi. – Mora da je već otišla."]]],
    r: 'algorithmus trainingsdaten sprachmodell kuenstliche-intelligenz mustererkennung voreingenommen fehleranfaellig haftung regulierung transparenz urheberrecht echtheit glaubwuerdig verordnung voraussichtlich',
    x: [
      I('sentence_transformation', 'Futur II (Vermutung): Wahrscheinlich hat das System die Daten falsch interpretiert.', ['Das System wird die Daten wohl falsch interpretiert haben.', 'Das System wird wohl die Daten falsch interpretiert haben.', 'Das System wird die Daten falsch interpretiert haben.']),
      C('tense_selection', '„Bis 2030 ___ die Regeln vollständig in Kraft getreten ___.“', ['werden … sein', 'werden … haben', 'sind … worden'], 0),
      Z('multiple_blanks', 'Ein KI-System ist nur so gut wie seine ___. Sind diese ___, sind es die Ergebnisse oft auch.', [['Trainingsdaten', ['Trainingsdaten', 'voreingenommen', 'Rechenzentren']], ['voreingenommen', ['Trainingsdaten', 'voreingenommen', 'Rechenzentren']]]),
      C('correct_sentence_selection', 'Welcher Satz drückt eine Vermutung über die Vergangenheit aus?', ['Er wird den Fehler wohl übersehen haben.', 'Er wird den Fehler wohl übersehen.', 'Er hat den Fehler übersehen.'], 0),
      P('presentation', { text: 'Halten Sie eine kurze Präsentation (ca. 1–2 Minuten): „Eine KI-Anwendung, die ich nützlich finde – und ihre Risiken“.', model: 'Ich möchte Ihnen heute eine Anwendung vorstellen, die ich fast täglich nutze: automatische Übersetzung. Sie hilft mir, Briefe von Behörden schnell zu verstehen. Allerdings macht sie bei Fachbegriffen Fehler, und man weiß nicht, was mit den eingegebenen Texten passiert. Deshalb gebe ich keine persönlichen Daten ein. Mein Fazit: sehr nützlich, aber nur mit kritischem Blick.' }),
    ],
  },
};
