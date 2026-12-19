// B1 c07 Zdrav život – Health and lifestyle
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Diet and fitness: nutrition, meal, fibre, wholegrain, in moderation … // Ernährung und Fitness: Mahlzeit, Ballaststoffe, Vollkorn, in Maßen … // Beslenme ve form: öğün, lif, tam tahıl, ölçülü …',
    v: [
      n('ishrana', 'f', null, 'diet|nutrition // die Ernährung // beslenme'),
      n('obrok', 'm', 'obroci', 'meal // die Mahlzeit // öğün', { ex: ['Doručak je najvažniji obrok u danu.', 'Breakfast is the most important meal of the day. // Das Frühstück ist die wichtigste Mahlzeit des Tages. // Kahvaltı günün en önemli öğünüdür.'] }),
      v('integralni', 'adjective', 'wholegrain|wholemeal // Vollkorn- // tam tahıllı|kepekli', { ex: ['Kupujem integralni hljeb.', 'I buy wholemeal bread. // Ich kaufe Vollkornbrot. // Kepekli ekmek alıyorum.'] }),
      n('masnoća', 'f', 'masnoće', 'fat // das Fett // yağ'),
      n('kretanje', 'n', null, 'physical activity|movement // die Bewegung // hareket'),
      v('umjereno', 'adverb', 'in moderation|moderately // in Maßen // ölçülü'),
      vb('hraniti se', 'hranim se,hrane se,hranio se', 'to eat (habitually)|to feed oneself // sich ernähren // beslenmek'),
      vb('preskakati', 'preskačem,preskaču,preskakao', 'to skip (impf.) // auslassen|überspringen (ipf.) // atlamak (bitmemiş)'),
      vb('smršati', 'smršam,smršaju,smršao', 'to lose weight // abnehmen // kilo vermek'),
      vb('udebljati se', 'udebljam se,udebljaju se,udebljao se', 'to put on weight // zunehmen // kilo almak'),
      n('navika', 'f', 'navike', 'habit // die Gewohnheit // alışkanlık'),
    ],
    s: [
      s('Pokušavam se zdravije hraniti i jesti više povrća.', 'I’m trying to eat more healthily and to eat more vegetables. // Ich versuche, mich gesünder zu ernähren und mehr Gemüse zu essen. // Daha sağlıklı beslenmeye ve daha çok sebze yemeye çalışıyorum.', 'hraniti'),
      s('Nemoj preskakati doručak.', 'Don’t skip breakfast. // Lass das Frühstück nicht aus. // Kahvaltıyı atlama.', 'preskakati'),
      s('Slatkiše jedem umjereno, samo vikendom.', 'I eat sweets in moderation, only at weekends. // Süßigkeiten esse ich in Maßen, nur am Wochenende. // Tatlıyı ölçülü yiyorum, sadece hafta sonları.', 'umjereno'),
      s('Loše navike se teško mijenjaju.', 'Bad habits are hard to change. // Schlechte Gewohnheiten ändern sich schwer. // Kötü alışkanlıklar zor değişir.', 'navike'),
    ],
    xa: 'o0 t3 r1',
    x: [
      C('antonym_selection', 'smršati ↔ ? // smršati ↔ ? // smršati ↔ ?', ['udebljati se', 'hraniti se', 'preskakati'], 0),
      K('word_categorization', [['healthy habit // gesunde Gewohnheit // sağlıklı alışkanlık', ['jesti integralni hljeb', 'piti puno vode', 'redovno kretanje']], ['unhealthy habit // ungesunde Gewohnheit // sağlıksız alışkanlık', ['preskakati doručak', 'jesti puno masnoće', 'sjediti cijeli dan']]]),
      C('vocabulary_in_context', 'Večera mi je najveći ___ u danu. // … // …', ['obrok', 'kretanje', 'navika'], 0),
      I('vocabulary_recall', 'Bosnian word: “habit” // Bosnisch: „Gewohnheit“ // Boşnakça: “alışkanlık”', 'navika'),
    ],
  },
  2: {
    i: 'You ought to …: trebalo bi da spavaš više, trebao bi, ne bi trebalo. // Du solltest …: trebalo bi da …, trebao bi … // -malısın: trebalo bi da …, trebao bi …',
    v: [
      v('trebalo bi da', 'phrase', 'one should|you ought to // man sollte|du solltest // -meli|-malı'),
      v('trebao bi', 'phrase', 'you/he should (m.) // du solltest / er sollte (m.) // -malısın|-malı (erkek)', { n: 'Female: trebala bi; plural: trebali biste / trebali bi. // Weiblich: trebala bi. // Kadın: trebala bi.' }),
      v('bolje bi bilo da', 'phrase', 'it would be better if // es wäre besser, wenn // … daha iyi olurdu'),
    ],
    s: [
      s('Trebalo bi da spavaš više.', 'You should sleep more. // Du solltest mehr schlafen. // Daha çok uyumalısın.', 'Trebalo bi da'),
      s('Trebala bi manje raditi i više se odmarati.', 'You should work less and rest more. // Du solltest weniger arbeiten und dich mehr ausruhen. // Daha az çalışıp daha çok dinlenmelisin.', 'Trebala bi'),
      s('Ne bi trebalo piti kahvu poslije šest sati.', 'One shouldn’t drink coffee after six o’clock. // Man sollte nach sechs Uhr keinen Kaffee trinken. // Saat altıdan sonra kahve içilmemeli.', 'Ne bi trebalo', { alt: ['Ne bi trebalo piti kafu poslije šest sati.'] }),
      s('Bolje bi bilo da odeš ljekaru.', 'It would be better if you went to the doctor. // Es wäre besser, wenn du zum Arzt gehst. // Doktora gitsen daha iyi olur.', 'Bolje bi bilo da'),
    ],
    g: gn('bs-g-trebati-advanced', 'Advice with trebati in the conditional: (1) impersonal trebalo bi da + present: Trebalo bi da spavaš više (very common, neutral); (2) personal trebao/trebala/trebali bi + infinitive: Trebao bi spavati više. Negation: Ne bi trebalo da … / Ne bi trebao … Past regret: Trebao si doći (you should have come). Present obligation without the conditional: Treba da / Trebaš … // Rat mit trebati im Konditional: (1) unpersönlich trebalo bi da + Präsens; (2) persönlich trebao/trebala bi + Infinitiv. Verneint: Ne bi trebalo da … Vergangenheit: Trebao si doći (du hättest kommen sollen). // Şart kipinde trebati ile tavsiye: (1) kişisiz trebalo bi da + şimdiki zaman; (2) kişili trebao/trebala bi + mastar. Olumsuz: Ne bi trebalo da … Geçmişte pişmanlık: Trebao si doći (gelmeliydin).',
      [['Trebali biste se više kretati.', 'You should move more. // Sie sollten sich mehr bewegen. // Daha çok hareket etmelisiniz.'], ['Trebao sam ranije leći.', 'I should have gone to bed earlier. // Ich hätte früher ins Bett gehen sollen. // Daha erken yatmalıydım.']]),
    xa: 'o0 t2',
    x: [
      C('tense_selection', 'Amra, ___ bi piti više vode. // … // …', ['trebala', 'trebao', 'trebalo'], 0, { i: FORM }),
      I('sentence_transformation', 'Rewrite with “trebalo bi da”: “Moraš jesti više voća.” → // Mit „trebalo bi da“: // “trebalo bi da” ile:', 'Trebalo bi da jedeš više voća.'),
      I('sentence_transformation', 'Regret: “Nisam došao na vrijeme.” → “Trebao sam …” // Bedauern: // Pişmanlık:', 'Trebao sam doći na vrijeme.|Trebala sam doći na vrijeme.'),
      C('correct_sentence_selection', WHICH, ['Trebali biste se odmoriti.', 'Trebali bi ste se odmoriti.', 'Trebalo biste se odmoriti.'], 0),
    ],
  },
  3: {
    i: 'Read ten tips for better sleep. // Lies zehn Tipps für besseren Schlaf. // Daha iyi uyku için on tavsiye okuyun.',
    v: [
      n('san', 'm', null, 'sleep // der Schlaf // uyku', { id: 'san-sleep' }),
      n('nesanica', 'f', null, 'insomnia // die Schlaflosigkeit // uykusuzluk'),
      vb('zaspati', 'zaspem,zaspu,zaspao', 'to fall asleep // einschlafen // uykuya dalmak'),
      v('naspavan', 'adjective', 'well-rested // ausgeschlafen // dinlenmiş|uykusunu almış'),
      n('briga', 'f', 'brige', 'worry // die Sorge // endişe'),
      n('energetski napitak', 'm', 'energetski napici', 'energy drink // der Energydrink // enerji içeceği'),
    ],
    rd: rd('Ten tips for better sleep // Zehn Tipps für besseren Schlaf // Daha iyi uyku için on tavsiye', 'article',
      'Mnogi ljudi se bude umorni iako su proveli dovoljno sati u krevetu. Evo nekoliko jednostavnih savjeta koje stručnjaci često preporučuju.\n\n1. Liježite i ustajte u isto vrijeme, i vikendom.\n2. Ne bi trebalo piti kahvu ni energetske napitke kasno popodne.\n3. Sat prije spavanja ugasite mobitel i laptop.\n4. Spavaća soba treba biti tamna, tiha i ne pretopla.\n5. Nemojte jesti obilnu večeru neposredno prije spavanja.\n6. Krećite se tokom dana – šetnja je dovoljna.\n7. Ako ne možete zaspati, ustanite i čitajte nešto mirno.\n8. Izbjegavajte dugo spavanje popodne.\n9. Zapišite brige na papir prije nego što legnete.\n10. Ako nesanica traje duže vrijeme, javite se ljekaru.\n\nNe morate odjednom promijeniti sve navike. Počnite s jednim ili dva savjeta i vidite šta vama najviše pomaže.\n\n(Tekst daje opće savjete i ne zamjenjuje razgovor s ljekarom.)',
      'Many people wake up tired even though they spent enough hours in bed. Here are some simple tips that experts often recommend.\n\n1. Go to bed and get up at the same time, at weekends too.\n2. You shouldn’t drink coffee or energy drinks late in the afternoon.\n3. Switch off your phone and laptop an hour before sleeping.\n4. The bedroom should be dark, quiet and not too warm.\n5. Don’t eat a big dinner right before going to sleep.\n6. Move during the day – a walk is enough.\n7. If you can’t fall asleep, get up and read something calm.\n8. Avoid long naps in the afternoon.\n9. Write your worries on paper before you lie down.\n10. If insomnia lasts a long time, see a doctor.\n\nYou don’t have to change all your habits at once. Start with one or two tips and see what helps you most.\n\n(The text gives general advice and does not replace a conversation with a doctor.) // Viele Menschen wachen müde auf, obwohl sie genug Stunden im Bett verbracht haben. Hier einige einfache Tipps, die Fachleute oft empfehlen.\n\n1. Gehen Sie zur gleichen Zeit ins Bett und stehen Sie zur gleichen Zeit auf, auch am Wochenende.\n2. Man sollte am späten Nachmittag keinen Kaffee und keine Energydrinks trinken.\n3. Schalten Sie eine Stunde vor dem Schlafen Handy und Laptop aus.\n4. Das Schlafzimmer sollte dunkel, ruhig und nicht zu warm sein.\n5. Essen Sie kein üppiges Abendessen direkt vor dem Schlafen.\n6. Bewegen Sie sich tagsüber – ein Spaziergang genügt.\n7. Wenn Sie nicht einschlafen können, stehen Sie auf und lesen Sie etwas Ruhiges.\n8. Vermeiden Sie langen Mittagsschlaf.\n9. Schreiben Sie Ihre Sorgen auf Papier, bevor Sie sich hinlegen.\n10. Wenn die Schlaflosigkeit länger dauert, wenden Sie sich an einen Arzt.\n\nSie müssen nicht alle Gewohnheiten auf einmal ändern. Beginnen Sie mit ein oder zwei Tipps und schauen Sie, was Ihnen am meisten hilft.\n\n(Der Text gibt allgemeine Ratschläge und ersetzt kein Gespräch mit einem Arzt.) // Birçok insan yatakta yeterince saat geçirmesine rağmen yorgun uyanıyor. İşte uzmanların sık önerdiği birkaç basit tavsiye.\n\n1. Hafta sonları da dahil aynı saatte yatın ve kalkın.\n2. Öğleden sonra geç saatte kahve ya da enerji içeceği içilmemeli.\n3. Uyumadan bir saat önce telefonu ve dizüstü bilgisayarı kapatın.\n4. Yatak odası karanlık, sessiz ve çok sıcak olmamalı.\n5. Uyumadan hemen önce ağır bir akşam yemeği yemeyin.\n6. Gün içinde hareket edin – bir yürüyüş yeterli.\n7. Uyuyamıyorsanız kalkın ve sakin bir şey okuyun.\n8. Öğleden sonra uzun şekerlemelerden kaçının.\n9. Yatmadan önce endişelerinizi kâğıda yazın.\n10. Uykusuzluk uzun sürerse doktora başvurun.\n\nBütün alışkanlıklarınızı birden değiştirmek zorunda değilsiniz. Bir iki tavsiyeyle başlayın ve size en çok neyin yardım ettiğini görün.\n\n(Metin genel tavsiyeler verir ve doktorla görüşmenin yerini tutmaz.)',
      [
        q('main_idea', 'What is the text’s main message? // Was ist die Hauptbotschaft? // Metnin ana mesajı ne?', ['Small changes in habits can improve sleep. // Kleine Gewohnheitsänderungen verbessern den Schlaf. // Alışkanlıklardaki küçük değişiklikler uykuyu iyileştirebilir.', 'Everyone needs ten hours of sleep. // Jeder braucht zehn Stunden Schlaf. // Herkesin on saat uykuya ihtiyacı var.', 'Coffee helps you sleep. // Kaffee hilft beim Schlafen. // Kahve uyumaya yardım eder.'], 0),
        q('specific_information', 'What should you do if you can’t fall asleep? // Was soll man tun, wenn man nicht einschlafen kann? // Uyuyamazsanız ne yapmalısınız?', ['get up and read something calm // aufstehen und etwas Ruhiges lesen // kalkıp sakin bir şey okumak', 'drink coffee // Kaffee trinken // kahve içmek', 'look at your phone // aufs Handy schauen // telefona bakmak'], 0),
        q('true_false', 'You should change all habits at once. // Man soll alle Gewohnheiten auf einmal ändern. // Bütün alışkanlıklar birden değiştirilmeli.', TF, 1),
        q('contextual_vocabulary', '“obilna večera” means … // „obilna večera“ bedeutet … // “obilna večera” … demek.', ['a big dinner // ein üppiges Abendessen // ağır bir akşam yemeği', 'a late dinner // ein spätes Abendessen // geç bir akşam yemeği', 'a cold dinner // ein kaltes Abendessen // soğuk bir akşam yemeği'], 0),
      ],
      [['stručnjak', 'expert // der Fachmann|der Experte // uzman'], ['energetski napitak', 'energy drink // der Energydrink // enerji içeceği'], ['neposredno prije', 'right before // unmittelbar vor // hemen önce'], ['briga', 'worry // die Sorge // endişe'], ['zamijeniti', 'to replace // ersetzen // yerini tutmak']]),
    x: [
      I('complete_sentence', 'Complete with your own tip: “Ako ne možeš zaspati, trebalo bi da …” // Ergänze mit einem Tipp: // Kendi tavsiyenizle tamamlayın:', 'ustaneš|čitaš|ugasiš mobitel|popiješ čaj|ustaneš i čitaš nešto mirno|ugasiš mobitel i laptop'),
    ],
  },
  4: {
    i: 'Selma at the nutritionist. // Selma bei der Ernährungsberaterin. // Selma diyetisyende.',
    v: [
      n('nutricionistica', 'f', 'nutricionistice', 'nutritionist (female) // die Ernährungsberaterin // diyetisyen (kadın)', { n: 'Male: nutricionist. // Männlich: nutricionist. // Erkek: nutricionist.' }),
      n('užina', 'f', 'užine', 'snack|light meal // der Snack|die Zwischenmahlzeit // ara öğün'),
      n('jelovnik za sedmicu', 'm', null, 'weekly meal plan // der Wochenplan (Essen) // haftalık yemek planı'),
    ],
    d: dl('At the nutritionist // Bei der Ernährungsberaterin // Diyetisyende', 'Selma wants to change her eating habits. // Selma möchte ihre Essgewohnheiten ändern. // Selma beslenme alışkanlıklarını değiştirmek istiyor.', [
      ['Nutricionistica', 'Recite mi kako izgleda vaš običan dan, šta jedete?', 'Tell me what your ordinary day looks like – what do you eat? // Erzählen Sie mir, wie Ihr normaler Tag aussieht – was essen Sie? // Bana sıradan bir gününüzü anlatın, ne yiyorsunuz?'],
      ['Selma', 'Ujutro samo kahva, doručak preskačem jer nemam vremena. U podne pojedem burek ili sendvič na brzinu, a navečer sam toliko gladna da jedem sve što nađem.', 'In the morning just coffee, I skip breakfast because I don’t have time. At noon I quickly eat a burek or a sandwich, and in the evening I’m so hungry that I eat everything I find. // Morgens nur Kaffee, Frühstück lasse ich aus, weil ich keine Zeit habe. Mittags esse ich schnell einen Burek oder ein Sandwich, und abends bin ich so hungrig, dass ich alles esse, was ich finde. // Sabah sadece kahve, vaktim olmadığı için kahvaltıyı atlıyorum. Öğlen alelacele bir börek ya da sandviç yiyorum, akşam da o kadar acıkıyorum ki ne bulursam yiyorum.'],
      ['Nutricionistica', 'Vidite, tu je problem. Kad preskačete obroke, navečer pojedete više. Trebalo bi da doručkujete, makar nešto malo.', 'You see, that’s the problem. When you skip meals, you eat more in the evening. You should have breakfast, at least something small. // Sehen Sie, da ist das Problem. Wenn Sie Mahlzeiten auslassen, essen Sie abends mehr. Sie sollten frühstücken, wenigstens eine Kleinigkeit. // Görüyorsunuz, sorun bu. Öğün atladığınızda akşam daha çok yiyorsunuz. Az da olsa kahvaltı yapmalısınız.'],
      ['Selma', 'A šta da jedem kad žurim?', 'And what should I eat when I’m in a hurry? // Und was soll ich essen, wenn ich es eilig habe? // Acelem olduğunda ne yiyeyim?'],
      ['Nutricionistica', 'Jogurt s voćem, integralni hljeb sa sirom, šaka oraha. Za užinu na poslu ponesite jabuku ili mrkvu. I ne bi trebalo da jedete burek svaki dan – jednom sedmično je sasvim u redu.', 'Yoghurt with fruit, wholemeal bread with cheese, a handful of nuts. Take an apple or a carrot to work as a snack. And you shouldn’t eat burek every day – once a week is perfectly fine. // Joghurt mit Obst, Vollkornbrot mit Käse, eine Handvoll Nüsse. Nehmen Sie als Snack einen Apfel oder eine Karotte mit zur Arbeit. Und Sie sollten nicht jeden Tag Burek essen – einmal pro Woche ist völlig in Ordnung. // Meyveli yoğurt, peynirli kepekli ekmek, bir avuç ceviz. İşe ara öğün olarak bir elma ya da havuç götürün. Her gün börek yememelisiniz – haftada bir kez gayet normal.'],
      ['Selma', 'Jednom sedmično? To će biti teško, ali pokušat ću!', 'Once a week? That will be hard, but I’ll try! // Einmal pro Woche? Das wird schwer, aber ich versuche es! // Haftada bir mi? Zor olacak ama deneyeceğim!'],
      ['Nutricionistica', 'Napravit ćemo zajedno jelovnik za sedmicu, pa se vidimo za mjesec dana.', 'We’ll make a weekly meal plan together, and we’ll see each other in a month. // Wir erstellen zusammen einen Wochenplan, und wir sehen uns in einem Monat. // Birlikte haftalık bir yemek planı yapacağız, bir ay sonra görüşürüz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Selma eat so much in the evening? // Warum isst Selma abends so viel? // Selma akşamları neden çok yiyor?', ['because she skips meals during the day // weil sie tagsüber Mahlzeiten auslässt // gün içinde öğün atladığı için', 'because she cooks for her family // weil sie für die Familie kocht // ailesine yemek yaptığı için', 'because she does sport // weil sie Sport macht // spor yaptığı için'], 0),
      C('dialogue_comprehension', 'How often may Selma eat burek, according to the nutritionist? // Wie oft darf Selma Burek essen? // Diyetisyene göre Selma ne sıklıkla börek yiyebilir?', ['once a week // einmal pro Woche // haftada bir', 'every day // jeden Tag // her gün', 'never // nie // asla'], 0),
      C('true_false', 'The nutritionist suggests yoghurt with fruit for breakfast. // Die Beraterin schlägt Joghurt mit Obst zum Frühstück vor. // Diyetisyen kahvaltıda meyveli yoğurt öneriyor.', TF, 0),
      R('roleplay', 'You are the nutritionist. Haris eats too much sugar and never does sport. Give him advice. // Du bist der Ernährungsberater. Haris isst zu viel Zucker und treibt nie Sport. // Siz diyetisyensiniz. Haris çok şeker yiyor ve hiç spor yapmıyor.', [
        ['Haris', 'Svaki dan popijem tri gazirana soka i pojedem čokoladu. A sport… nemam vremena.', 'Every day I drink three fizzy drinks and eat a chocolate bar. And sport… I don’t have time. // Jeden Tag trinke ich drei Limonaden und esse eine Schokolade. Und Sport … dafür habe ich keine Zeit. // Her gün üç gazlı içecek içip bir çikolata yiyorum. Spora da… vaktim yok.'],
        ['Ti', '…', true],
        ['Haris', 'Dobro, a šta bih trebao piti umjesto soka?', 'OK, and what should I drink instead of soft drinks? // Gut, und was sollte ich statt Limo trinken? // Peki, gazlı içecek yerine ne içmeliyim?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  5: {
    i: 'Listen to a health programme on the radio about walking. // Hör eine Gesundheitssendung über das Gehen. // Radyoda yürüyüşle ilgili bir sağlık programı dinleyin.',
    r: 'kondicija',
    v: [
      n('zglob', 'm', 'zglobovi', 'joint // das Gelenk // eklem'),
      vb('ojačati', 'ojačam,ojačaju,ojačao', 'to strengthen|to get stronger // stärken|stärker werden // güçlendirmek|güçlenmek'),
    ],
    s: [
      s('Hodanje jača srce i zglobove.', 'Walking strengthens the heart and joints. // Gehen stärkt Herz und Gelenke. // Yürümek kalbi ve eklemleri güçlendirir.', 'jača'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the doctor’s main advice? // Was ist der Hauptrat der Ärztin? // Doktorun asıl tavsiyesi ne?', ['Walk regularly, even a little every day. // Regelmäßig gehen, auch nur ein bisschen täglich. // Düzenli yürüyün, her gün biraz da olsa.', 'Run a marathon. // Einen Marathon laufen. // Maraton koşun.', 'Only exercise at a gym. // Nur im Fitnessstudio trainieren. // Sadece spor salonunda çalışın.'], 0, { i: LISTEN, a: '– Dobro jutro, dragi slušaoci. U studiju je doktorica Lamija, specijalistica porodične medicine. Doktorice, šta je najjednostavniji način da se popravi kondicija? – Hodanje. Ne trebate teretanu ni skupu opremu. Trebalo bi da hodate svaki dan, makar dvadesetak minuta, i to malo brže nego inače. – A ako neko ima problema sa zglobovima? – Onda bi bilo bolje da hoda po ravnom, ne uzbrdo, i u dobrim patikama. Važno je da počnete polako. Što redovnije hodate, to ćete se bolje osjećati. (Doktorica je izmišljena osoba; savjeti su opći.)' }),
      C('listen_select', 'What should people with joint problems do? // Was sollen Menschen mit Gelenkproblemen tun? // Eklem sorunu olanlar ne yapmalı?', ['walk on flat ground in good trainers // auf ebenem Boden in guten Schuhen gehen // düz zeminde iyi spor ayakkabıyla yürümek', 'walk uphill // bergauf gehen // yokuş yukarı yürümek', 'stop walking // aufhören zu gehen // yürümeyi bırakmak'], 0, { i: LISTEN, a: 'Onda bi bilo bolje da hoda po ravnom, ne uzbrdo, i u dobrim patikama.' }),
      Z('listen_complete', 'Što ___ hodate, to ćete se ___ osjećati.', ['redovnije', 'bolje'], 'The more regularly you walk, the better you’ll feel. // Je regelmäßiger Sie gehen, desto besser fühlen Sie sich. // Ne kadar düzenli yürürseniz o kadar iyi hissedersiniz.', { i: LISTEN, a: 'Što redovnije hodate, to ćete se bolje osjećati.' }),
    ],
  },
  6: {
    i: 'Stress and mental health: burnout, anxiety, exhausted, to switch off … // Stress und psychische Gesundheit // Stres ve ruh sağlığı',
    r: 'pritisak',
    v: [
      n('stres', 'm', null, 'stress // der Stress // stres'),
      v('iscrpljen', 'adjective', 'exhausted // erschöpft // bitkin'),
      n('sagorijevanje', 'n', null, 'burnout // das Burnout // tükenmişlik', { n: 'Also: izgaranje, burnout. // Auch: izgaranje. // izgaranje de denir.' }),
      n('anksioznost', 'f', null, 'anxiety // die Angst(störung) // kaygı|anksiyete'),
      n('psiholog', 'm', 'psiholozi', 'psychologist // der Psychologe // psikolog', { n: 'Female: psihologinja. // Weiblich: psihologinja. // Kadın: psihologinja.' }),
      vb('isključiti se', 'isključim se,isključe se,isključio se', 'to switch off (mentally) // abschalten // kafayı dağıtmak|kendini kapatmak'),
      vb('opustiti se', 'opustim se,opuste se,opustio se', 'to relax // sich entspannen // rahatlamak'),
      v('mentalno zdravlje', 'phrase', 'mental health // die psychische Gesundheit // ruh sağlığı'),
    ],
    s: [
      s('Na poslu sam pod velikim pritiskom i stalno sam iscrpljena.', 'I’m under a lot of pressure at work and I’m constantly exhausted. // Ich stehe bei der Arbeit unter großem Druck und bin ständig erschöpft. // İşte büyük baskı altındayım ve sürekli bitkinim.', 'iscrpljena', { alt: ['Na poslu sam pod velikim pritiskom i stalno sam iscrpljen.'] }),
      s('Vikendom se potpuno isključim i ne gledam mejlove.', 'At weekends I switch off completely and don’t look at emails. // Am Wochenende schalte ich völlig ab und schaue keine E-Mails an. // Hafta sonları tamamen kafa dağıtıyorum ve e-postalara bakmıyorum.', 'isključim'),
      s('Nije sramota otići psihologu.', 'There’s no shame in going to a psychologist. // Es ist keine Schande, zum Psychologen zu gehen. // Psikoloğa gitmek ayıp değil.', 'psihologu'),
      s('O mentalnom zdravlju se danas više priča.', 'People talk more about mental health today. // Über psychische Gesundheit wird heute mehr gesprochen. // Bugün ruh sağlığından daha çok söz ediliyor.', 'mentalnom zdravlju'),
    ],
    xa: 'o1 t2',
    x: [
      M('word_matching', [['iscrpljen', 'exhausted // erschöpft // bitkin'], ['sagorijevanje', 'burnout // Burnout // tükenmişlik'], ['opustiti se', 'to relax // sich entspannen // rahatlamak'], ['pritisak', 'pressure // Druck // baskı']]),
      C('vocabulary_in_context', 'Kad sam pod stresom, idem u šetnju da se ___. // … // …', ['opustim', 'iscrpim', 'udebljam'], 0),
      W('short_message', 'Write a message to a friend who seems stressed (30–50 words): show concern and suggest something relaxing. // Schreib einer gestressten Freundin eine Nachricht (30–50 Wörter). // Stresli görünen bir arkadaşınıza mesaj yazın (30–50 kelime).', 30, 50,
        'Ćao Amra, djeluješ mi umorno zadnjih dana. Je li sve u redu? Ako želiš, u subotu možemo otići na Trebević, prošetati i popiti čaj. Malo prirode i razgovora bi ti dobro došlo. Javi se!', ck('Shows concern. // Zeigt Anteilnahme. // İlgi gösteriyor.', 'Makes a concrete suggestion. // Macht einen konkreten Vorschlag. // Somut bir öneri yapıyor.'), { rubric: ['task', 'vocabulary'] }),
    ],
  },
  7: {
    i: 'The more …, the more …: što više, to bolje. // Je mehr …, desto … : što više, to bolje. // Ne kadar … o kadar …: što više, to bolje.',
    v: [
      v('što … to', 'phrase', 'the … the (comparatives) // je … desto // ne kadar … o kadar', { ex: ['Što prije, to bolje.', 'The sooner, the better. // Je früher, desto besser. // Ne kadar erken o kadar iyi.'] }),
      v('sve više', 'phrase', 'more and more // immer mehr // gittikçe daha çok'),
      v('sve manje', 'phrase', 'less and less // immer weniger // gittikçe daha az'),
    ],
    s: [
      s('Što više spavam, to sam umornija.', 'The more I sleep, the more tired I am. // Je mehr ich schlafe, desto müder bin ich. // Ne kadar çok uyursam o kadar yorgun oluyorum.', 'Što više', { alt: ['Što više spavam, to sam umorniji.'] }),
      s('Što se više krećeš, to se bolje osjećaš.', 'The more you move, the better you feel. // Je mehr du dich bewegst, desto besser fühlst du dich. // Ne kadar çok hareket edersen o kadar iyi hissedersin.', 'Što se više'),
      s('Ljudi sve više jedu brzu hranu.', 'People eat more and more fast food. // Die Leute essen immer mehr Fast Food. // İnsanlar gittikçe daha çok fast food yiyor.', 'sve više'),
    ],
    g: gn('bs-g-comparative-advanced', 'što + comparative …, to + comparative … = the more …, the more …: Što više vježbaš, to bolje govoriš. sve + comparative = more and more / less and less: sve više, sve manje, sve bolje, sve skuplje. Što + comparative + moguće = as … as possible: što prije moguće. // što + Komparativ …, to + Komparativ … = je … desto …; sve + Komparativ = immer …: sve više, sve skuplje; što prije moguće = so bald wie möglich. // što + karşılaştırma …, to + karşılaştırma … = ne kadar … o kadar …; sve + karşılaştırma = gittikçe: sve više, sve skuplje; što prije moguće = mümkün olduğunca çabuk.',
      [['Javite se što prije moguće.', 'Get in touch as soon as possible. // Melden Sie sich so bald wie möglich. // Mümkün olduğunca çabuk haber verin.']]),
    xa: 'o0 t2',
    x: [
      Z('multiple_blanks', 'Što ___ (više) učiš, to ___ (dobro) razumiješ.', ['više', 'bolje'], 'The more you study, the better you understand. // Je mehr du lernst, desto besser verstehst du. // Ne kadar çok çalışırsan o kadar iyi anlarsın.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Što prije počneš, to bolje.', 'Što prije počneš, tako bolje.', 'Kad prije počneš, to bolje.'], 0),
      I('sentence_transformation', 'Use “sve”: “Cijene rastu i rastu.” → “Cijene su …” // Mit „sve“: // “sve” ile:', 'Cijene su sve veće.|Cijene su sve više.|Cijene su sve skuplje.'),
      I('translate_sentence', 'Translate: “The sooner, the better.” // Übersetze: „Je früher, desto besser.“ // Çevirin: “Ne kadar erken o kadar iyi.”', 'Što prije, to bolje.|Što ranije, to bolje.'),
    ],
  },
  8: {
    i: 'Write a personal health plan. // Schreib einen persönlichen Gesundheitsplan. // Kişisel bir sağlık planı yazın.',
    v: [
      vb('postaviti cilj', 'postavim cilj,postave cilj,postavio cilj', 'to set a goal // ein Ziel setzen // hedef koymak'),
      v('postepeno', 'adverb', 'gradually // allmählich|schrittweise // yavaş yavaş|aşamalı olarak'),
    ],
    s: [
      s('Postepeno ću smanjiti šećer u kahvi.', 'I will gradually reduce the sugar in my coffee. // Ich werde den Zucker im Kaffee allmählich reduzieren. // Kahvedeki şekeri yavaş yavaş azaltacağım.', 'Postepeno', { alt: ['Postepeno ću smanjiti šećer u kafi.'] }),
    ],
    xa: 't0',
    x: [
      W('description', 'Write your health plan for the next month (90–120 words): what you want to change (food, sleep, movement, stress), why, and how you will do it step by step. Use the future, trebalo bi da / trebao bih and što … to. // Schreib deinen Gesundheitsplan für den nächsten Monat (90–120 Wörter). // Gelecek ay için sağlık planınızı yazın (90–120 kelime).', 90, 120,
        'Moj plan za sljedeći mjesec\nZadnjih mjeseci sam pod velikim stresom, slabo spavam i skoro se ne krećem. Zato sam postavila tri cilja.\nPrvo, spavanje: liježem u jedanaest i sat prije toga gasim mobitel. Drugo, ishrana: neću više preskakati doručak, a slatkiše ću jesti samo vikendom. Trebalo bi da pijem i više vode, pa ću uvijek imati bocu na stolu. Treće, kretanje: svaki dan ću pješačiti do posla umjesto da idem tramvajem.\nZnam da se navike mijenjaju postepeno, ali što prije počnem, to bolje. Za mjesec dana ću provjeriti šta sam uspjela.',
        ck('At least three concrete goals. // Mindestens drei konkrete Ziele. // En az üç somut hedef.', 'I used the future and trebalo bi / trebao bih. // Futur und trebalo bi verwendet. // Gelecek zaman ve trebalo bi kullandım.', 'I used što … to. // što … to verwendet. // što … to kullandım.', 'len'), { rubric: ['task', 'grammar', 'vocabulary', 'coherence'] }),
    ],
  },
  9: {
    i: 'Giving advice orally: Ja bih na tvom mjestu …, Probaj …, Zašto ne bi …? // Mündlich Rat geben // Sözlü tavsiye vermek',
    v: [
      v('zašto ne bi', 'phrase', 'why don’t you … (suggestion) // warum … du nicht // neden … -mıyorsun (öneri)', { ex: ['Zašto ne bi probala jogu?', 'Why don’t you try yoga? // Warum probierst du nicht Yoga? // Neden yoga denemiyorsun?'] }),
      v('probaj', 'phrase', 'try (imperative) // versuch // dene'),
      vb('savjetovati se', 'savjetujem se,savjetuju se,savjetovao se', 'to consult|to seek advice // sich beraten // danışmak'),
    ],
    s: [
      s('Zašto ne bi probao plivati dva puta sedmično?', 'Why don’t you try swimming twice a week? // Warum versuchst du nicht, zweimal pro Woche zu schwimmen? // Neden haftada iki kez yüzmeyi denemiyorsun?', 'Zašto ne bi'),
      s('Ja bih se na tvom mjestu savjetovala s ljekarom.', 'If I were you, I’d consult a doctor. // An deiner Stelle würde ich einen Arzt fragen. // Senin yerinde olsam bir doktora danışırdım.', 'savjetovala', { alt: ['Ja bih se na tvom mjestu savjetovao s ljekarom.'] }),
    ],
    g: gn('bs-g-conditional-advice', 'Ways of giving advice, from soft to strong: Zašto ne bi …? (why don’t you) → Ja bih na tvom mjestu … (if I were you) → Bilo bi dobro da … → Trebao/Trebala bi … (you should) → Moraš … (you must). The conditional makes advice polite and less direct. // Ratschläge von sanft bis stark: Zašto ne bi …? → Ja bih na tvom mjestu … → Bilo bi dobro da … → Trebao bi … → Moraš … // Yumuşaktan güçlüye tavsiye: Zašto ne bi …? → Ja bih na tvom mjestu … → Bilo bi dobro da … → Trebao bi … → Moraš …',
      [['Ja na tvom mjestu ne bih pila toliko kahve.', 'If I were you, I wouldn’t drink so much coffee. // An deiner Stelle würde ich nicht so viel Kaffee trinken. // Senin yerinde olsam o kadar kahve içmezdim.']]),
    xa: 'r0',
    x: [
      R('guided_conversation', 'Lejla can’t sleep before exams. Choose good pieces of advice. // Lejla kann vor Prüfungen nicht schlafen. Wähle gute Ratschläge. // Lejla sınavlardan önce uyuyamıyor. İyi tavsiyeleri seçin.', [
        ['Lejla', 'Pred ispite uopće ne mogu spavati. Šta da radim?', 'Before exams I can’t sleep at all. What should I do? // Vor Prüfungen kann ich überhaupt nicht schlafen. Was soll ich tun? // Sınavlardan önce hiç uyuyamıyorum. Ne yapayım?'],
        ['Ti', '…', { o: ['Zašto ne bi navečer prošetala umjesto da učiš do ponoći?', 'Zašto ne bi navečer pila još kahve?', 'Ne bi trebala spavati.'], c: 0 }],
        ['Lejla', 'A ako se i dalje budem budila noću?', 'And if I keep waking up at night? // Und wenn ich trotzdem nachts aufwache? // Peki ya hâlâ gece uyanırsam?'],
        ['Ti', '…', { o: ['Onda bih se na tvom mjestu savjetovala s ljekarom.', 'Onda bih na tvom mjestu gledala filmove do jutra.', 'Onda moraš preskočiti ispit.'], c: 0 }],
      ]),
      P('spoken_dialogue', { q: 'Your colleague says: “Stalno sam pod stresom i ne mogu se isključiti.” Give two pieces of advice. // Dein Kollege sagt: „Stalno sam pod stresom …“ Gib zwei Ratschläge. // İş arkadaşınız diyor ki: “Stalno sam pod stresom …” İki tavsiye verin.', m: 'Razumijem te. Ja bih na tvom mjestu poslije posla isključio mobitel. A zašto ne bi probao trčati ili plivati? Kretanje jako pomaže kod stresa.' }),
    ],
  },
  10: {
    i: 'Review: healthy habits, trebalo bi da, što … to, advice. // Wiederholung: gesunde Gewohnheiten, trebalo bi da, što … to, Ratschläge. // Tekrar: sağlıklı alışkanlıklar, trebalo bi da, što … to, tavsiyeler.',
    r: '*', xm: 6,
    s: [
      s('Trebalo bi da se više krećemo i manje sjedimo.', 'We should move more and sit less. // Wir sollten uns mehr bewegen und weniger sitzen. // Daha çok hareket edip daha az oturmalıyız.', 'Trebalo bi da'),
    ],
    xa: 'o0 d0',
    x: [
      C('tense_selection', 'Djeco, ___ biste jesti više voća. // … // …', ['trebali', 'trebalo', 'trebao'], 0, { i: FORM }),
      C('vocabulary_in_context', 'Što više radim, to sam ___. // … // …', ['iscrpljeniji', 'iscrpljen', 'najiscrpljeniji'], 0),
      I('sentence_transformation', 'Make it a softer piece of advice: “Moraš ići ljekaru!” → // Sanfter formulieren: // Daha yumuşak bir tavsiye yapın:', 'Trebao bi ići ljekaru.|Trebala bi ići ljekaru.|Trebalo bi da ideš ljekaru.|Bilo bi dobro da ideš ljekaru.|Zašto ne bi otišao ljekaru?|Zašto ne bi otišla ljekaru?|Ja bih na tvom mjestu otišao ljekaru.|Ja bih na tvom mjestu otišla ljekaru.'),
      C('listen_select', 'What has Emir changed? // Was hat Emir geändert? // Emir neyi değiştirdi?', ['He cycles to work. // Er fährt mit dem Rad zur Arbeit. // İşe bisikletle gidiyor.', 'He stopped drinking coffee. // Er trinkt keinen Kaffee mehr. // Kahveyi bıraktı.', 'He works less. // Er arbeitet weniger. // Daha az çalışıyor.'], 0, { i: LISTEN, a: 'Prije dva mjeseca sam počeo ići biciklom na posao. Na početku mi je bilo teško, Tuzla ima puno brda! Ali što duže vozim, to mi je lakše. Smršao sam tri kila i bolje spavam.' }),
      R('interactive_conversation', 'Talk with Amra (a nurse) about your lifestyle. Answer honestly and ask her for advice. // Sprich mit Amra (Krankenschwester) über deinen Lebensstil. // Amra (hemşire) ile yaşam tarzınız hakkında konuşun.', [
        ['Amra', 'Kako stojiš sa spavanjem i ishranom ovih dana?', 'How are you doing with sleep and diet these days? // Wie steht es bei dir mit Schlaf und Ernährung? // Bu aralar uykun ve beslenmen nasıl?'],
        ['Ti', '…', true],
        ['Amra', 'A koliko se krećeš?', 'And how much do you move? // Und wie viel bewegst du dich? // Ne kadar hareket ediyorsun?'],
        ['Ti', '…', true],
        ['Amra', 'Šta bi najradije promijenio/promijenila?', 'What would you most like to change? // Was würdest du am liebsten ändern? // En çok neyi değiştirmek isterdin?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
