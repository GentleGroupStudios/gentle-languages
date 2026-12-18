// en A2 c12 — The future (predictions, promises, offers, technology tomorrow; will / won't)
'use strict';
const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  title: 'The future // Die Zukunft // Gelecek // Budućnost',
  desc: "Making predictions about the world and your life, offering help, making promises and quick decisions; will and won't, Shall I…?, I think / I don't think… will. // Vorhersagen über die Welt und das eigene Leben machen, Hilfe anbieten, Versprechen geben und spontane Entscheidungen treffen; will und won't, Shall I…?, I think / I don't think… will. // Dünya ve kendi hayatınız hakkında tahminde bulunmak, yardım teklif etmek, söz vermek ve anlık kararlar almak; will ve won't, Shall I…?, I think / I don't think… will. // Predviđanja o svijetu i vlastitom životu, nuđenje pomoći, davanje obećanja i brze odluke; will i won't, Shall I…?, I think / I don't think… will.",
  topic: 'future',
  obj: [
    "Make predictions with will, probably and definitely // Mit will, probably und definitely Vorhersagen machen // will, probably ve definitely ile tahminde bulunun // Predviđajte uz will, probably i definitely",
    "Offer help, make promises and decide on the spot // Hilfe anbieten, Versprechen geben und spontan entscheiden // Yardım teklif edin, söz verin ve anında karar verin // Ponudite pomoć, obećajte i odlučite na licu mjesta",
    "Give a short talk about the future of your city // Einen kurzen Vortrag über die Zukunft der eigenen Stadt halten // Şehrinizin geleceği hakkında kısa bir konuşma yapın // Održite kratko izlaganje o budućnosti svog grada",
  ],
  grammar: ['en-g-future-will'],
  units: [
    ['The world of tomorrow // Die Welt von morgen // Yarının dünyası // Svijet sutrašnjice', [1, 2, 3, 4]],
    ["I'll help you! // Ich helfe dir! // Sana yardım edeyim! // Pomoći ću ti!", [5, 6, 7, 8]],
  ],
  lessons: {
    // ------------------------------------------------------------------ l01
    1: {
      kind: 'vocabulary',
      title: 'The world in 2050 // Die Welt im Jahr 2050 // 2050\'de dünya // Svijet 2050. godine',
      tt: 'Robots will do the housework.',
      obj: ['Talk about technology and the future of our planet // Über Technik und die Zukunft unseres Planeten sprechen // Teknoloji ve gezegenimizin geleceği hakkında konuşun // Govorite o tehnologiji i budućnosti naše planete'],
      min: 10,
      i: 'Roboter, Weltraum, Klimawandel: Wie sieht die Zukunft aus? // Robotlar, uzay, iklim değişikliği: Gelecek nasıl olacak? // Roboti, svemir, klimatske promjene: kakva će biti budućnost?',
      v: [
        n('robot', 'Roboter // robot // robot', { ipa: '/ˈroʊbɑt/', ex: ['In the future, robots will clean our homes.', 'In Zukunft werden Roboter unsere Wohnungen putzen. // Gelecekte robotlar evlerimizi temizleyecek. // U budućnosti će roboti čistiti naše domove.'] }),
        n('space', 'Weltraum|All // uzay // svemir', { id: 'space-universe', ipa: '/speɪs/', ex: ['Would you like to travel to space?', 'Würdest du gern ins All reisen? // Uzaya seyahat etmek ister misin? // Da li bi volio putovati u svemir?'], n: "Ohne Artikel: travel to space (nicht: to the space). Auch: Platz – There's no space. // Artikelsiz: travel to space. Ayrıca: yer – There's no space (yer yok). // Bez člana: travel to space. Također: mjesto – There's no space (nema mjesta)." }),
        n('planet', 'Planet // gezegen // planeta', { ipa: '/ˈplænɪt/', ex: ['We only have one planet.', 'Wir haben nur einen Planeten. // Sadece bir gezegenimiz var. // Imamo samo jednu planetu.'] }),
        w('self-driving', 'adjective', 'selbstfahrend // sürücüsüz // samovozeći|bez vozača', { ipa: '/ˌsɛlfˈdraɪvɪŋ/', ex: ['Self-driving cars will be normal in 2050.', 'Selbstfahrende Autos werden 2050 normal sein. // 2050\'de sürücüsüz arabalar normal olacak. // Samovozeći automobili će 2050. biti normalni.'] }),
        n('climate change', 'Klimawandel // iklim değişikliği // klimatske promjene', { id: 'climate-change', ex: ['Climate change is a big problem for everyone.', 'Der Klimawandel ist ein großes Problem für alle. // İklim değişikliği herkes için büyük bir sorun. // Klimatske promjene su veliki problem za sve.'], n: 'Unzählbar, meist ohne Artikel. // Sayılamaz, genelde artikelsiz. // Nebrojivo, obično bez člana.' }),
        vb('invent', 'invents|invented|invented|inventing', 'erfinden // icat etmek // izumiti', { ipa: '/ɪnˈvɛnt/', ex: ['Who invented the telephone?', 'Wer hat das Telefon erfunden? // Telefonu kim icat etti? // Ko je izumio telefon?'], n: 'Nomen: invention (Erfindung), inventor (Erfinder). // İsim: invention (icat), inventor (mucit). // Imenica: invention (izum), inventor (izumitelj).' }),
      ],
      r: 'future world car weather new',
      s: [
        s('Robots will do the housework.', 'Roboter werden die Hausarbeit machen. // Ev işlerini robotlar yapacak. // Roboti će raditi kućne poslove.', 'will do'),
        s('People will travel to space for their vacations.', 'Die Leute werden im Urlaub ins All reisen. // İnsanlar tatillerinde uzaya gidecek. // Ljudi će na odmor putovati u svemir.', 'space', { alt: ['People will travel to space for their holidays.'] }),
        s("Self-driving cars won't need drivers.", 'Selbstfahrende Autos werden keine Fahrer brauchen. // Sürücüsüz arabaların şoföre ihtiyacı olmayacak. // Samovozećim autima neće trebati vozači.', "won't need", { alt: ['Self-driving cars will not need drivers.'] }),
        s('Climate change will change our planet.', 'Der Klimawandel wird unseren Planeten verändern. // İklim değişikliği gezegenimizi değiştirecek. // Klimatske promjene će promijeniti našu planetu.', 'Climate change'),
        s('Scientists will invent new medicines.', 'Wissenschaftler werden neue Medikamente erfinden. // Bilim insanları yeni ilaçlar icat edecek. // Naučnici će izumiti nove lijekove.', 'invent'),
      ],
      x: [
        M('word_matching', [['robot', 'Roboter // robot // robot'], ['space', 'Weltraum // uzay // svemir'], ['planet', 'Planet // gezegen // planeta'], ['invent', 'erfinden // icat etmek // izumiti'], ['climate change', 'Klimawandel // iklim değişikliği // klimatske promjene']], { ins: 'Ordne zu. // Eşleştirin. // Spojite.' }),
        C('vocabulary_in_context', "In 2040 you won't need a driver. Your car will be ___.", ['self-driving', 'self-made', 'invented', 'spacious'], 0),
        C('multiple_choice_translation', 'invent', ['erfinden // icat etmek // izumiti', 'einladen // davet etmek // pozvati', 'investieren // yatırım yapmak // investirati', 'entdecken // keşfetmek // otkriti'], 0, { ins: 'Was bedeutet das Wort? // Kelimenin anlamı nedir? // Šta znači ova riječ?' }),
        I('write_word', "Schreib das Wort: Mars ist ein ___. // Kelimeyi yazın: Mars bir ___. // Napišite riječ: Mars je ___.", ['planet', 'a planet']),
        C('correct_sentence_selection', "Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?", ['One day I will travel to space.', 'One day I will travel to the space.', 'One day I will to travel to space.', 'One day I travel to space will.'], 0, { expl: 'space (Weltall) ohne the. // space (uzay) the almaz. // space (svemir) bez the.' }),
      ],
    },
    // ------------------------------------------------------------------ l02
    2: {
      kind: 'grammar',
      title: 'It will probably rain. // Es wird wahrscheinlich regnen. // Muhtemelen yağmur yağacak. // Vjerovatno će padati kiša.',
      tt: "I think people will live on Mars.",
      obj: ['Make predictions with will, probably and definitely // Mit will, probably und definitely Vorhersagen machen // will, probably ve definitely ile tahminde bulunun // Predviđajte uz will, probably i definitely'],
      gt: ['en-g-future-will'],
      i: "Was glaubst du, wird passieren? Meinungen über die Zukunft mit will. // Sizce ne olacak? will ile gelecek hakkında görüşler. // Šta mislite, šta će se desiti? Mišljenja o budućnosti uz will.",
      v: [
        w('probably', 'adverb', 'wahrscheinlich // muhtemelen|büyük ihtimalle // vjerovatno', { ipa: '/ˈprɑbəbli/', ex: ["It'll probably be sunny tomorrow.", 'Morgen wird es wahrscheinlich sonnig. // Yarın muhtemelen güneşli olacak. // Sutra će vjerovatno biti sunčano.'], n: "Position: will probably / probably won't. // Yeri: will probably / probably won't. // Položaj: will probably / probably won't." }),
        w('definitely', 'adverb', 'definitiv|auf jeden Fall // kesinlikle // sigurno|definitivno', { ipa: '/ˈdɛfənɪtli/', ex: ["I'll definitely call you tomorrow.", 'Ich rufe dich morgen auf jeden Fall an. // Yarın seni kesinlikle ararım. // Sigurno ću te sutra nazvati.'] }),
        w('perhaps', 'adverb', 'vielleicht // belki // možda', { ipa: '/pɚˈhæps/', syn: ['maybe'], ex: ['Perhaps we will meet again.', 'Vielleicht sehen wir uns wieder. // Belki yine karşılaşırız. // Možda se opet sretnemo.'], n: 'Etwas formeller als maybe. // maybe\'den biraz daha resmi. // Malo formalnije od maybe.' }),
        w('certain', 'adjective', 'sicher // emin|kesin // siguran', { ipa: '/ˈsɝtən/', ex: ["I'm certain she'll win.", 'Ich bin sicher, dass sie gewinnt. // Kazanacağından eminim. // Siguran sam da će pobijediti.'], syn: ['sure'] }),
        vb('doubt', 'doubts|doubted|doubted|doubting', 'bezweifeln // şüphe etmek|sanmamak // sumnjati', { ipa: '/daʊt/', ex: ["I doubt it will snow in April.", 'Ich bezweifle, dass es im April schneit. // Nisanda kar yağacağını sanmıyorum. // Sumnjam da će u aprilu padati snijeg.'], n: 'Das b wird nicht gesprochen: /daʊt/. // b okunmaz: /daʊt/. // Slovo b se ne izgovara: /daʊt/.' }),
        w('likely', 'adjective', 'wahrscheinlich // muhtemel|olası // vjerovatan', { ipa: '/ˈlaɪkli/', ant: ['unlikely'], ex: ["It's likely that prices will go up.", 'Es ist wahrscheinlich, dass die Preise steigen. // Fiyatların artması muhtemel. // Vjerovatno je da će cijene porasti.'] }),
      ],
      r: 'rain snow sunny forecast',
      s: [
        s("I think people will live on Mars.", 'Ich glaube, die Menschen werden auf dem Mars leben. // Bence insanlar Mars\'ta yaşayacak. // Mislim da će ljudi živjeti na Marsu.', 'will live'),
        s("I don't think it'll rain today.", 'Ich glaube nicht, dass es heute regnet. // Bugün yağmur yağacağını sanmıyorum. // Mislim da danas neće padati kiša.', "I don't think", { alt: ["I don't think it will rain today.", 'I do not think it will rain today.'] }),
        s("Our team will probably lose.", 'Unser Team wird wahrscheinlich verlieren. // Takımımız muhtemelen kaybedecek. // Naš tim će vjerovatno izgubiti.', 'probably'),
        s("Don't worry. You'll definitely pass the test.", 'Keine Sorge. Du bestehst die Prüfung auf jeden Fall. // Merak etme. Sınavı kesinlikle geçeceksin. // Ne brini. Sigurno ćeš položiti test.', 'definitely', { alt: ["Don't worry. You will definitely pass the test.", "Do not worry. You will definitely pass the test."] }),
        s("Will robots replace teachers? – I doubt it.", 'Werden Roboter Lehrer ersetzen? – Das bezweifle ich. // Robotlar öğretmenlerin yerini alacak mı? – Sanmıyorum. // Hoće li roboti zamijeniti nastavnike? – Sumnjam.', 'I doubt it', { noOrder: true }),
        s("It's likely that summers will be very hot.", 'Es ist wahrscheinlich, dass die Sommer sehr heiß werden. // Yazların çok sıcak olması muhtemel. // Vjerovatno je da će ljeta biti jako vruća.', 'likely', { alt: ['It is likely that summers will be very hot.'] }),
      ],
      g: ['en-g-future-will', "will + Grundform für Vorhersagen und Meinungen über die Zukunft, oft mit I think, I'm sure, probably, definitely, perhaps. will ist für alle Personen gleich: I/you/she/they will. Kurzform: I'll, she'll, it'll. Verneinung: won't (= will not). ACHTUNG: will ≠ wollen! 'Ich will reisen' = I want to travel. I will travel = Ich werde reisen. I don't think + will (nicht: I think … won't): I don't think it'll rain. probably steht nach will, aber vor won't: It will probably rain / It probably won't rain. // will + yalın fiil: gelecekle ilgili tahminler ve görüşler; sık sık I think, I'm sure, probably, definitely, perhaps ile. will tüm kişilerde aynı: I/you/she/they will. Kısa biçim: I'll, she'll, it'll. Olumsuz: won't (= will not). Türkçedeki -ecek/-acak'a benzer: Yağmur yağacak = It'll rain. 'Sanmıyorum' yapısı: I don't think it'll rain (I think it won't rain yerine). probably will'den sonra, won't'tan önce gelir: It will probably rain / It probably won't rain. // will + osnovni oblik za predviđanja i mišljenja o budućnosti, često uz I think, I'm sure, probably, definitely, perhaps. will je isti za sva lica: I/you/she/they will. Kratko: I'll, she'll, it'll. Odrično: won't (= will not). Odgovara bosanskom futuru: Padaće kiša = It'll rain. 'Mislim da neće' = I don't think it'll rain (prirodnije nego I think it won't). probably stoji iza will, ali ispred won't: It will probably rain / It probably won't rain.",
        [["I'm sure you'll love New York.", 'Ich bin sicher, dass dir New York gefallen wird. // New York\'u çok seveceğinden eminim. // Siguran sam da će ti se svidjeti New York.'], ["Prices probably won't go down.", 'Die Preise werden wahrscheinlich nicht sinken. // Fiyatlar muhtemelen düşmeyecek. // Cijene vjerovatno neće pasti.']]],
      x: [
        Z('verb_conjugation', "In 2050, people ___ (live) longer. Cars ___ (not / need) gas. I think we ___ (probably / work) from home.", [["will live/'ll live"], ["won't need/will not need"], ["'ll probably work/will probably work"]], 'Im Jahr 2050 werden die Menschen länger leben. Autos werden kein Benzin brauchen. Ich glaube, wir werden wahrscheinlich von zu Hause arbeiten. // 2050\'de insanlar daha uzun yaşayacak. Arabaların benzine ihtiyacı olmayacak. Bence muhtemelen evden çalışacağız. // Godine 2050. ljudi će živjeti duže. Autima neće trebati benzin. Mislim da ćemo vjerovatno raditi od kuće.'),
        C('correct_sentence_selection', 'Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ["I don't think he'll come.", "I think he won't to come.", "I don't think he comes will.", 'I not think he will come.'], 0),
        C('correct_sentence_selection', "Du willst sagen: 'Ich will nach Australien.' // 'Avustralya'ya gitmek istiyorum' demek istiyorsunuz. // Želite reći: 'Hoću u Australiju.'", ['I want to go to Australia.', 'I will to Australia.', 'I will go to Australia.', 'I wanting to Australia.'], 0, { expl: "will ≠ wollen. Wunsch = want. 'I will go' = ich werde gehen. // will = -ecek; istek için want. // will ≠ htjeti. Želja = want. 'I will go' = ići ću." }),
        I('sentence_transformation', "Verneine mit 'I don't think': I think it will snow tomorrow. // 'I don't think' ile olumsuz yapın: I think it will snow tomorrow. // Negirajte sa 'I don't think': I think it will snow tomorrow.", ["I don't think it will snow tomorrow.", "I don't think it'll snow tomorrow.", 'I do not think it will snow tomorrow.']),
        O('word_ordering', 'Bilde einen Satz. // Cümle kurun. // Složite rečenicu.', 'It || will || probably || be || cold || tonight'),
        C('synonym_selection', 'perhaps = ?', ['maybe', 'probably', 'certainly', 'never'], 0),
      ],
    },
    // ------------------------------------------------------------------ l03
    3: {
      kind: 'dialogue',
      title: "I'll give you a hand! // Ich helfe dir! // Sana yardım edeyim! // Pomoći ću ti!",
      tt: "Hold on, I'll help you.",
      obj: ['Offer help and make quick decisions with will // Mit will Hilfe anbieten und spontan entscheiden // will ile yardım teklif edin ve anında karar verin // Ponudite pomoć i brzo odlučite uz will'],
      gt: ['en-g-future-will'],
      i: 'Anna zieht um und Ben hilft ihr. // Anna taşınıyor, Ben ona yardım ediyor. // Anna se seli, a Ben joj pomaže.',
      v: [
        w('heavy', 'adjective', 'schwer (Gewicht) // ağır // težak', { ipa: '/ˈhɛvi/', ant: ['light'], ex: ['This suitcase is really heavy.', 'Dieser Koffer ist wirklich schwer. // Bu bavul gerçekten ağır. // Ovaj kofer je stvarno težak.'], n: "Nur Gewicht! 'schwer' im Sinne von schwierig = difficult. // Sadece ağırlık! 'zor' = difficult. // Samo težina! 'težak' u smislu 'zahtjevan' = difficult." }),
        vb('offer', 'offers|offered|offered|offering', 'anbieten // teklif etmek|önermek // ponuditi', { ipa: '/ˈɔfɚ/', ex: ['He offered to carry my bags.', 'Er bot an, meine Taschen zu tragen. // Çantalarımı taşımayı teklif etti. // Ponudio je da mi nosi torbe.'], n: 'offer + to: offered to help. Auch Nomen: a special offer = ein Sonderangebot. // offer + to. İsim: a special offer = özel teklif/kampanya. // offer + to. Imenica: a special offer = posebna ponuda.' }),
        w('give someone a hand', 'phrase', 'jemandem helfen|mit anpacken // birine yardım etmek|el atmak // pomoći nekome|priskočiti', { id: 'give-a-hand', reg: 'informal', ex: ["Can you give me a hand with these boxes?", 'Kannst du mir mit diesen Kisten helfen? // Bu kutulara yardım eder misin? // Možeš li mi pomoći s ovim kutijama?'] }),
        w('hold on', 'phrase', 'Moment mal|warte kurz // bir dakika|bekle // čekaj|samo malo', { id: 'hold-on', reg: 'informal', ex: ['Hold on, I need my keys.', 'Moment, ich brauche meine Schlüssel. // Bir dakika, anahtarlarım lazım. // Čekaj, trebaju mi ključevi.'], n: 'Am Telefon: Hold on, please = Bleiben Sie bitte dran. // Telefonda: Hold on, please = Lütfen hatta kalın. // Na telefonu: Hold on, please = Ostanite na vezi.' }),
        vb('grab', 'grabs|grabbed|grabbed|grabbing', 'schnell holen|schnappen // kapmak|hemen almak // zgrabiti|brzo uzeti', { ipa: '/ɡræb/', reg: 'informal', ex: ["I'll grab some drinks from the fridge.", 'Ich hole schnell ein paar Getränke aus dem Kühlschrank. // Buzdolabından birkaç içecek kapayım. // Uzeću brzo piće iz frižidera.'] }),
        vb('lift', 'lifts|lifted|lifted|lifting', 'heben|hochheben // kaldırmak // podići', { ipa: '/lɪft/', ex: ["I can't lift this table alone.", 'Ich kann diesen Tisch nicht allein heben. // Bu masayı tek başıma kaldıramam. // Ne mogu sam podići ovaj sto.'], n: 'BrE Nomen: lift = Aufzug (AmE: elevator). // BrE isim: lift = asansör (AmE: elevator). // BrE imenica: lift = lift (AmE: elevator).' }),
      ],
      r: 'box move kitchen help heavy',
      d: dl('Umzugstag // Taşınma günü // Dan selidbe', 'Anna zieht in eine neue Wohnung. Ben hilft. // Anna yeni bir daireye taşınıyor. Ben yardım ediyor. // Anna se seli u novi stan. Ben pomaže.', [
        ['Anna', 'Ugh, this box is so heavy!', 'Uff, diese Kiste ist so schwer! // Of, bu kutu çok ağır! // Uh, ova kutija je tako teška!'],
        ['Ben', "Hold on, I'll help you. Give it to me.", 'Warte, ich helfe dir. Gib her. // Dur, sana yardım edeyim. Ver onu bana. // Čekaj, pomoći ću ti. Daj meni.'],
        ['Anna', "Thanks! Careful, there are glasses in it.", 'Danke! Vorsicht, da sind Gläser drin. // Sağ ol! Dikkat, içinde bardaklar var. // Hvala! Pažljivo, unutra su čaše.'],
        ['Ben', "Don't worry, I won't drop it. Where do you want it?", 'Keine Sorge, ich lasse sie nicht fallen. Wo willst du sie hinhaben? // Merak etme, düşürmem. Nereye koyayım? // Ne brini, neću je ispustiti. Gdje da je stavim?'],
        ['Anna', "In the kitchen, please. Oh, the doorbell! I'll get it.", 'In die Küche, bitte. Oh, die Türklingel! Ich mach auf. // Mutfağa lütfen. Ah, kapı çalıyor! Ben açarım. // U kuhinju, molim te. O, zvono! Ja ću otvoriti.'],
        ['Ben', "Is it the pizza? Great, I'm starving. I'll grab some plates.", 'Ist das die Pizza? Super, ich verhungere. Ich hole schnell Teller. // Pizza mı geldi? Harika, açlıktan ölüyorum. Birkaç tabak kapayım. // Je li to pica? Super, umirem od gladi. Uzeću brzo tanjire.'],
        ['Anna', 'The plates are still in a box somewhere. Shall I look for them?', 'Die Teller sind noch irgendwo in einer Kiste. Soll ich sie suchen? // Tabaklar hâlâ bir kutunun içinde. Arayayım mı? // Tanjiri su još negdje u kutiji. Da ih potražim?'],
        ['Ben', "No, it's OK. We'll eat from the box!", 'Nein, schon gut. Wir essen aus dem Karton! // Yok, gerek yok. Kutudan yeriz! // Ne, u redu je. Ješćemo iz kutije!'],
        ['Anna', "Thanks for giving me a hand today, Ben. I'll cook you dinner next week, I promise.", 'Danke, dass du mir heute hilfst, Ben. Ich koche dir nächste Woche ein Abendessen, versprochen. // Bugün bana yardım ettiğin için sağ ol Ben. Gelecek hafta sana yemek yapacağım, söz. // Hvala ti što si mi danas pomogao, Bene. Sljedeće sedmice ću ti skuhati večeru, obećavam.'],
      ]),
      s: [
        s("Hold on, I'll help you.", 'Warte, ich helfe dir. // Dur, sana yardım edeyim. // Čekaj, pomoći ću ti.', "I'll help", { alt: ['Hold on, I will help you.'] }),
        s("Don't worry, I won't drop it.", 'Keine Sorge, ich lasse es nicht fallen. // Merak etme, düşürmem. // Ne brini, neću ga ispustiti.', "won't drop", { alt: ["Don't worry, I will not drop it.", 'Do not worry, I will not drop it.'] }),
        s("The doorbell! I'll get it.", 'Die Klingel! Ich mach auf. // Kapı! Ben açarım. // Zvono! Ja ću otvoriti.', "I'll get it", { alt: ['The doorbell! I will get it.'] }),
        s('Can you give me a hand with this box?', 'Kannst du mir mit dieser Kiste helfen? // Bu kutuya yardım edebilir misin? // Možeš li mi pomoći s ovom kutijom?', 'give me a hand'),
        s("This table is too heavy. I can't lift it.", 'Dieser Tisch ist zu schwer. Ich kann ihn nicht heben. // Bu masa çok ağır. Kaldıramıyorum. // Ovaj sto je pretežak. Ne mogu ga podići.', 'lift', { alt: ['This table is too heavy. I cannot lift it.'] }),
      ],
      x: [
        C('dialogue_comprehension', 'Warum soll Ben vorsichtig sein? // Ben neden dikkatli olmalı? // Zašto Ben treba biti pažljiv?', ['In der Kiste sind Gläser. // Kutuda bardaklar var. // U kutiji su čaše.', 'Die Kiste ist kaputt. // Kutu bozuk. // Kutija je pokvarena.', 'Der Boden ist nass. // Yer ıslak. // Pod je mokar.'], 0),
        C('dialogue_comprehension', 'Was verspricht Anna? // Anna ne söz veriyor? // Šta Anna obećava?', ['Sie kocht Ben nächste Woche Abendessen. // Gelecek hafta Ben\'e yemek yapacak. // Sljedeće sedmice će Benu skuhati večeru.', 'Sie bezahlt die Pizza. // Pizzanın parasını ödeyecek. // Platiće picu.', 'Sie hilft Ben beim Umzug. // Ben\'in taşınmasına yardım edecek. // Pomoći će Benu pri selidbi.'], 0),
        C('speaker_intention', "Ben: 'Hold on, I'll help you.' – Was macht Ben? // Ben ne yapıyor? // Šta Ben radi?", ['Er bietet Hilfe an. // Yardım teklif ediyor. // Nudi pomoć.', 'Er bittet um Hilfe. // Yardım istiyor. // Traži pomoć.', 'Er beschwert sich. // Şikâyet ediyor. // Žali se.'], 0, { audio: "Hold on, I'll help you." }),
        C('tense_selection', "A: The phone is ringing! B: OK, I ___ it.", ["'ll answer", "'m going to answer", 'answered', 'answering'], 0, { expl: 'Spontane Entscheidung im Moment des Sprechens → will. // Konuşma anında verilen karar → will. // Odluka u trenutku govora → will.' }),
        C('appropriate_response', "'These bags are really heavy!'", ["I'll carry one for you.", 'I carry one for you tomorrow.', "I'm going to carrying one.", 'I will to carry one.'], 0),
        R('roleplay', 'Ein Nachbar hat Probleme. Biete Hilfe an. // Komşunuzun sorunları var. Yardım teklif edin. // Komšija ima problem. Ponudite pomoć.', [
          ['Neighbor', "Oh no, I can't open the door. My hands are full!", 'Oh nein, ich kriege die Tür nicht auf. Ich habe die Hände voll! // Eyvah, kapıyı açamıyorum. Ellerim dolu! // O ne, ne mogu otvoriti vrata. Ruke su mi pune!'],
          LT(["Hold on, I'll open it for you.", 'Hold on, I open it for you tomorrow.', 'I am going opening it.'], 0),
          ['Neighbor', 'Thank you! And this box is so heavy.', 'Danke! Und diese Kiste ist so schwer. // Teşekkürler! Bir de bu kutu çok ağır. // Hvala! A ova kutija je tako teška.'],
          LT(["Let me give you a hand. I'll take the box.", 'I will taking the box.', 'I take box will.'], 0),
        ]),
      ],
    },
    // ------------------------------------------------------------------ l04
    4: {
      kind: 'listening',
      title: 'I promise! // Versprochen! // Söz veriyorum! // Obećavam!',
      tt: "I won't let you down.",
      obj: ['Understand and make promises // Versprechen verstehen und geben // Sözleri anlayın ve söz verin // Razumijte i dajte obećanja'],
      gt: ['en-g-future-will'],
      i: "Mit will gibt man Versprechen: I'll call you, I won't forget. // will ile söz verilir: I'll call you, I won't forget. // Uz will se daju obećanja: I'll call you, I won't forget.",
      v: [
        vb('promise', 'promises|promised|promised|promising', 'versprechen // söz vermek // obećati', { ipa: '/ˈprɑmɪs/', ex: ["I promise I'll be on time.", 'Ich verspreche, dass ich pünktlich bin. // Zamanında geleceğime söz veriyorum. // Obećavam da ću doći na vrijeme.'], n: 'Auch Nomen: a promise. promise + to: She promised to call. // İsim olarak da: a promise. promise + to. // I imenica: a promise. promise + to.' }),
        w('keep a promise', 'phrase', 'ein Versprechen halten // sözünü tutmak // održati obećanje', { id: 'keep-a-promise', ex: ['He always keeps his promises.', 'Er hält immer seine Versprechen. // Her zaman sözünü tutar. // Uvijek održi obećanje.'] }),
        w('break a promise', 'phrase', 'ein Versprechen brechen // sözünü tutmamak|sözünden dönmek // prekršiti obećanje', { id: 'break-a-promise', ex: ["Don't break your promise!", 'Brich dein Versprechen nicht! // Sözünden dönme! // Nemoj prekršiti obećanje!'] }),
        vb('let down', 'lets down|let down|let down|letting down', 'enttäuschen|im Stich lassen // hayal kırıklığına uğratmak|yüzüstü bırakmak // iznevjeriti|razočarati', { id: 'let-down', ex: ["I won't let you down.", 'Ich werde dich nicht enttäuschen. // Seni hayal kırıklığına uğratmayacağım. // Neću te iznevjeriti.'] }),
        w('be back', 'phrase', 'zurück sein // geri gelmek|dönmek // vratiti se|biti nazad', { id: 'be-back', ex: ["I'll be back in ten minutes.", 'Ich bin in zehn Minuten zurück. // On dakikaya dönerim. // Vratiću se za deset minuta.'] }),
      ],
      r: 'forget remember on-time call soon',
      s: [
        s("I won't let you down.", 'Ich werde dich nicht enttäuschen. | Ich werde Sie nicht enttäuschen. // Seni hayal kırıklığına uğratmayacağım. | Sizi hayal kırıklığına uğratmayacağım. // Neću te iznevjeriti. | Neću Vas iznevjeriti.', 'let you down', { alt: ['I will not let you down.'] }),
        s("I promise I won't forget your birthday.", 'Ich verspreche, dass ich deinen Geburtstag nicht vergesse. // Doğum gününü unutmayacağıma söz veriyorum. // Obećavam da neću zaboraviti tvoj rođendan.', 'promise', { alt: ['I promise I will not forget your birthday.'] }),
        s("I'll be back before dinner.", 'Ich bin vor dem Abendessen zurück. // Akşam yemeğinden önce dönerim. // Vratiću se prije večere.', 'be back', { alt: ['I will be back before dinner.'] }),
        s('Jack always keeps his promises.', 'Jack hält immer seine Versprechen. // Jack her zaman sözünü tutar. // Jack uvijek održi obećanja.', 'keeps his promises'),
        s("You broke your promise!", 'Du hast dein Versprechen gebrochen! // Sözünü tutmadın! // Prekršio si obećanje!', 'broke your promise'),
      ],
      x: [
        M('listen_match', [['Mia', 'call every day // jeden Tag anrufen // her gün aramak // zvati svaki dan'], ['Adam', 'clean his room // sein Zimmer aufräumen // odasını toplamak // pospremiti sobu'], ['Lisa', 'not be late // nicht zu spät kommen // geç kalmamak // ne kasniti']], { audio: "Mia: Mom, don't worry. I'll call you every day from Paris, I promise. Adam: OK, OK, I'll clean my room after lunch. Lisa: I'm so sorry about today. I won't be late again, I promise.", ins: 'Hör zu. Wer verspricht was? // Dinleyin. Kim neye söz veriyor? // Slušajte. Ko šta obećava?' }),
        C('listen_select', 'Hör zu. Was verspricht Tom? // Dinleyin. Tom ne söz veriyor? // Slušajte. Šta Tom obećava?', ['Er wird um 10 zu Hause sein. // Saat 10\'da evde olacak. // Biće kući u 10.', 'Er wird nicht auf die Party gehen. // Partiye gitmeyecek. // Neće ići na žurku.', 'Er wird seine Mutter abholen. // Annesini alacak. // Pokupiće mamu.', 'Er wird das Auto waschen. // Arabayı yıkayacak. // Opraće auto.'], 0, { audio: "Can I take the car tonight, Mom? I'm going to Sam's party. I'll be back at ten, I promise. And I won't drive fast!" }),
        C('extended_listening', "Hör zu. Was ist das Problem? // Dinleyin. Sorun ne? // Slušajte. Šta je problem?", ['David hat schon wieder ein Versprechen gebrochen. // David yine sözünü tutmadı. // David je opet prekršio obećanje.', 'Emma hat Davids Geburtstag vergessen. // Emma, David\'in doğum gününü unuttu. // Emma je zaboravila Davidov rođendan.', 'David ist krank. // David hasta. // David je bolestan.', 'Das Kino ist geschlossen. // Sinema kapalı. // Kino je zatvoreno.'], 0, { audio: "Emma: David, it's eight o'clock. The movie started at seven thirty! David: I'm so sorry, Emma. I had a meeting. Emma: You said that last week too. You promised! David: I know. I let you down again. Listen, I'll book a table at your favorite restaurant on Saturday. And I'll turn off my phone. Emma: Hmm. OK. But please keep your promise this time." }),
        I('dictation', 'Diktat: Hör zu und schreibe. // Dikte: Dinleyin ve yazın. // Diktat: Slušajte i pišite.', ["I'll be back in ten minutes.", 'I will be back in ten minutes.', "I'll be back in 10 minutes."], { audio: "I'll be back in ten minutes." }),
        C('identify_spoken_word', 'Was hörst du? // Ne duyuyorsunuz? // Šta čujete?', ["I won't", 'I want', "I won", 'I went'], 0, { audio: "I won't", expl: "won't /woʊnt/ (= will not) ≠ want /wɑnt/. // won't /woʊnt/ ≠ want /wɑnt/. // won't /woʊnt/ ≠ want /wɑnt/." }),
        P('pronunciation', { text: "I won't forget. I want to remember.", expected: ["I won't forget. I want to remember."] }, { ins: "Achte auf den Unterschied: won't /woʊnt/ – want /wɑnt/. // Farka dikkat edin: won't /woʊnt/ – want /wɑnt/. // Pazite na razliku: won't /woʊnt/ – want /wɑnt/." }),
      ],
    },
    // ------------------------------------------------------------------ l05
    5: {
      kind: 'grammar',
      title: "Shall I…? I'll… // Soll ich…? Ich… // …-eyim mi? // Da li da…? Ja ću…",
      tt: 'Shall I open the window?',
      obj: ['Make offers and decisions with will and shall // Mit will und shall Angebote machen und entscheiden // will ve shall ile teklifte bulunun ve karar verin // Nudite i odlučujte uz will i shall'],
      gt: ['en-g-future-will'],
      i: "Spontane Entscheidungen, Angebote und Vorschläge: I'll…, Shall I…?, Shall we…? // Anlık kararlar, teklifler ve öneriler: I'll…, Shall I…?, Shall we…? // Spontane odluke, ponude i prijedlozi: I'll…, Shall I…?, Shall we…?",
      v: [
        w('shall', 'verb', 'soll (ich/wir) // -eyim mi|-elim mi // da li da', { ipa: '/ʃæl/', ex: ['Shall we take a taxi?', 'Sollen wir ein Taxi nehmen? // Taksiye binelim mi? // Da uzmemo taksi?'], n: 'Heute fast nur in Fragen mit I/we: Shall I…? Shall we…? In AmE oft: Should I…? / Do you want me to…? // Bugün neredeyse sadece I/we ile soru: Shall I…? Shall we…? AmE: Should I…? // Danas gotovo samo u pitanjima sa I/we: Shall I…? Shall we…? U AmE često: Should I…?' }),
        n('decision', 'Entscheidung // karar // odluka', { ipa: '/dɪˈsɪʒən/', ex: ["It's a difficult decision.", 'Das ist eine schwierige Entscheidung. // Bu zor bir karar. // To je teška odluka.'], n: 'make a decision (nicht: do). // make a decision (do değil). // make a decision (ne: do).' }),
        w('change your mind', 'phrase', 'es sich anders überlegen|seine Meinung ändern // fikrini değiştirmek // predomisliti se', { id: 'change-your-mind', ex: ["I'll have the fish. No, wait – I changed my mind. I'll have the chicken.", 'Ich nehme den Fisch. Nein, warte – ich habe es mir anders überlegt. Ich nehme das Hähnchen. // Balık alayım. Yok, dur – fikrimi değiştirdim. Tavuk alayım. // Uzeću ribu. Ne, čekaj – predomislio sam se. Uzeću piletinu.'] }),
        w('make up your mind', 'phrase', 'sich entscheiden // karar vermek|kararını vermek // odlučiti se', { id: 'make-up-your-mind', reg: 'informal', ex: ["Make up your mind! We're late.", 'Entscheide dich! Wir sind spät dran. // Kararını ver! Geç kaldık. // Odluči se! Kasnimo.'] }),
        vb('fix', 'fixes|fixed|fixed|fixing', 'reparieren // tamir etmek|onarmak // popraviti', { ipa: '/fɪks/', syn: ['repair'], ex: ["Your bike is broken? I'll fix it.", 'Dein Fahrrad ist kaputt? Ich repariere es. // Bisikletin mi bozuk? Ben tamir ederim. // Bicikl ti je pokvaren? Popraviću ga.'] }),
      ],
      r: 'window cold hot tired order',
      s: [
        s("It's hot in here. Shall I open the window?", 'Hier ist es heiß. Soll ich das Fenster aufmachen? // Burası çok sıcak. Pencereyi açayım mı? // Ovdje je vruće. Da otvorim prozor?', 'Shall I', { alt: ['It is hot in here. Shall I open the window?', "It's hot in here. Should I open the window?"] }),
        s("Shall we order pizza tonight?", 'Sollen wir heute Abend Pizza bestellen? // Bu akşam pizza ısmarlayalım mı? // Da naručimo picu večeras?', 'Shall we'),
        s("I'm tired. I think I'll go to bed.", 'Ich bin müde. Ich glaube, ich gehe ins Bett. // Yorgunum. Sanırım yatacağım. // Umoran sam. Mislim da ću ići spavati.', "I'll go", { alt: ['I am tired. I think I will go to bed.'] }),
        s("OK, I've made a decision. I'll take the blue one.", 'Okay, ich habe mich entschieden. Ich nehme den blauen. // Tamam, kararımı verdim. Maviyi alacağım. // Dobro, odlučio sam. Uzeću plavi.', 'decision', { alt: ['OK, I have made a decision. I will take the blue one.'] }),
        s("Don't change your mind again!", 'Überleg es dir nicht schon wieder anders! // Yine fikrini değiştirme! // Nemoj se opet predomisliti!', 'change your mind', { alt: ['Do not change your mind again!'] }),
      ],
      g: ['en-g-future-will', "will für Entscheidungen im Moment des Sprechens (I'll have the soup), Angebote (I'll carry it) und Versprechen (I won't tell anyone). Im Deutschen nimmt man hier meist das Präsens: 'Ich nehme die Suppe' = I'll have the soup (nicht: I take the soup). Vorschläge und Angebote als Frage: Shall I…? Shall we…? (= Soll ich…? Sollen wir…?). Unterschied: going to = schon vorher entschieden (I'm going to buy a car – ich habe es geplant); will = jetzt entschieden (Oh, it's raining. I'll take the bus.). // will: konuşma anında verilen kararlar (I'll have the soup – çorba alayım), teklifler (I'll carry it – ben taşırım) ve sözler (I won't tell anyone). Türkçede bunlar çoğu zaman -eyim/-ayım ya da geniş zamanla söylenir: Ben açarım = I'll get it. Teklif ve öneri sorusu: Shall I…? (-eyim mi?) Shall we…? (-elim mi?). Fark: going to = önceden karar (I'm going to buy a car); will = şimdi karar (Oh, it's raining. I'll take the bus.). // will za odluke u trenutku govora (I'll have the soup – uzeću supu), ponude (I'll carry it – ja ću nositi) i obećanja (I won't tell anyone). Ponude i prijedlozi kao pitanje: Shall I…? (Da li da…?) Shall we…? (Hoćemo li…? / Da li da…?). Razlika: going to = već ranije odlučeno (I'm going to buy a car); will = odlučeno sada (Oh, it's raining. I'll take the bus.).",
        [["A: We don't have any milk. B: I'll go to the store.", 'A: Wir haben keine Milch. B: Ich gehe zum Laden. // A: Sütümüz yok. B: Ben markete giderim. // A: Nemamo mlijeka. B: Ja ću otići do prodavnice.'], ['Shall I call a taxi for you?', 'Soll ich dir ein Taxi rufen? // Sana taksi çağırayım mı? // Da ti pozovem taksi?']]],
      x: [
        C('tense_selection', "A: Oh no, I don't have any money for the bus! B: Don't worry, I ___ you some.", ["'ll give", "'m going to give", 'give', 'gave'], 0, { expl: 'Angebot im Moment → will. // Anlık teklif → will. // Ponuda u trenutku → will.' }),
        C('tense_selection', "A: Why are you buying paint? B: I ___ my bedroom this weekend.", ["'m going to paint", "'ll paint", 'paint', 'painted'], 0, { expl: 'Schon vorher geplant → going to. // Önceden planlanmış → going to. // Već ranije isplanirano → going to.' }),
        K('word_categorization', [['offer // Angebot // teklif // ponuda', ["I'll carry your bag.", 'Shall I help you?', "I'll fix it for you."]], ['promise // Versprechen // söz // obećanje', ["I won't tell anyone.", "I'll call you every day.", "I'll pay you back tomorrow."]], ['decision now // spontane Entscheidung // anlık karar // spontana odluka', ["I'll have the chicken.", "It's raining. I'll take a taxi.", 'OK, I\'ll buy the red one.']]], { ins: 'Angebot, Versprechen oder spontane Entscheidung? // Teklif mi, söz mü, anlık karar mı? // Ponuda, obećanje ili spontana odluka?' }),
        I('translate_sentence', 'Übersetze: Soll ich die Tür zumachen? // Çevirin: Kapıyı kapatayım mı? // Prevedite: Da zatvorim vrata?', ['Shall I close the door?', 'Should I close the door?', 'Shall I shut the door?']),
        I('grammar_correction', "Korrigiere (Restaurant, spontan): I take the soup, please. // Düzeltin (restoranda, anlık): I take the soup, please. // Ispravite (restoran, spontano): I take the soup, please.", ["I'll have the soup, please.", 'I will have the soup, please.', "I'll take the soup, please.", 'I will take the soup, please.']),
        C('appropriate_response', "'It's so cold in here.'", ["I'll close the window.", 'I close the window yesterday.', "I'm closing the window last week.", 'I will to close the window.'], 0),
      ],
    },
    // ------------------------------------------------------------------ l06
    6: {
      kind: 'reading',
      title: 'Life in 2050 // Das Leben im Jahr 2050 // 2050\'de hayat // Život 2050. godine',
      tt: "Gas stations will probably disappear.",
      obj: ['Understand an article with predictions about the future // Einen Artikel mit Vorhersagen über die Zukunft verstehen // Gelecekle ilgili tahminler içeren bir makaleyi anlayın // Razumijte članak s predviđanjima o budućnosti'],
      i: 'Drei Fachleute sagen, wie wir 2050 leben werden. // Üç uzman 2050\'de nasıl yaşayacağımızı anlatıyor. // Tri stručnjaka govore kako ćemo živjeti 2050.',
      v: [
        w('electric', 'adjective', 'elektrisch|Elektro- // elektrikli // električni', { ipa: '/ɪˈlɛktrɪk/', ex: ['My neighbor has an electric car.', 'Mein Nachbar hat ein Elektroauto. // Komşumun elektrikli arabası var. // Moj komšija ima električni auto.'] }),
        n('solar panel', 'Solarmodul|Solarzelle // güneş paneli // solarni panel', { id: 'solar-panel', ex: ['We put solar panels on our roof.', 'Wir haben Solarmodule auf unser Dach gebaut. // Çatımıza güneş panelleri taktık. // Postavili smo solarne panele na krov.'] }),
        vb('disappear', 'disappears|disappeared|disappeared|disappearing', 'verschwinden // yok olmak|kaybolmak // nestati', { ipa: '/ˌdɪsəˈpɪr/', ant: ['appear'], ex: ['Many small stores will disappear.', 'Viele kleine Läden werden verschwinden. // Birçok küçük dükkân yok olacak. // Mnoge male prodavnice će nestati.'] }),
        vb('replace', 'replaces|replaced|replaced|replacing', 'ersetzen // yerini almak|değiştirmek // zamijeniti', { ipa: '/rɪˈpleɪs/', ex: ['Machines will replace some workers.', 'Maschinen werden einige Arbeiter ersetzen. // Makineler bazı işçilerin yerini alacak. // Mašine će zamijeniti neke radnike.'] }),
        w('common', 'adjective', 'häufig|verbreitet // yaygın // čest|uobičajen', { ipa: '/ˈkɑmən/', ant: ['rare'], ex: ['Electric cars are very common in Norway.', 'Elektroautos sind in Norwegen sehr verbreitet. // Norveç\'te elektrikli arabalar çok yaygın. // Električni auti su vrlo česti u Norveškoj.'], n: "Falscher Freund: common ≠ 'komisch'. 'in common' = gemeinsam. // in common = ortak. // in common = zajedničko." }),
        n('cure', 'Heilmittel|Heilung // tedavi|çare // lijek (za bolest)|izlječenje', { ipa: '/kjʊr/', ex: ["There's no cure for the common cold.", 'Gegen eine normale Erkältung gibt es kein Heilmittel. // Soğuk algınlığının bir tedavisi yok. // Za običnu prehladu nema lijeka.'], n: 'cure FOR a disease. Auch Verb: cure = heilen. // cure FOR + hastalık. Fiil: cure = iyileştirmek. // cure FOR + bolest. Glagol: cure = izliječiti.' }),
      ],
      r: 'robot self-driving climate-change probably definitely likely',
      rd: rd('Life in 2050: What do the experts think?', 'article', `
What will life be like in 2050? We asked three experts.

Dr. Lee, scientist: "Most cars will be electric, and many of them will drive themselves. Gas stations will probably disappear. There will be solar panels on almost every roof, so energy won't cost much."

Ms. Clark, teacher: "Robots won't replace teachers, but they will help us a lot. Students will probably learn at home on some days and at school on other days. But children will always need friends and real teachers!"

David Ross, doctor: "Many people will live to a hundred. I'm sure doctors will find a cure for some kinds of cancer. But I don't think people will be healthy, because we'll sit all day and we won't walk much."

Not everyone is so positive. Many people think that cities will be very crowded and that summers will be very hot because of climate change. Extreme weather will probably become more common.

What do you think? Will life in 2050 be better or worse? Write to us!
`, [['expert', 'Experte|Fachfrau // uzman // stručnjak'], ['themselves', 'selbst // kendi kendilerine // sami'], ['roof', 'Dach // çatı // krov'], ['cancer', 'Krebs // kanser // rak'], ['positive', 'optimistisch|positiv // olumlu|iyimser // pozitivan|optimističan']], [
        q('main_idea', 'Worum geht es im Artikel? // Makale ne hakkında? // O čemu je članak?', ['Vorhersagen über das Leben im Jahr 2050 // 2050\'de hayatla ilgili tahminler // Predviđanja o životu 2050.', 'Die Geschichte der Elektroautos // Elektrikli arabaların tarihi // Historija električnih automobila', 'Wie man Arzt wird // Nasıl doktor olunur // Kako postati doktor'], 0),
        TF('Dr. Lee thinks energy will be very expensive.', false, "'…so energy won't cost much.' // '…so energy won't cost much.' // '…so energy won't cost much.'"),
        q('specific_information', 'Was sagt Ms. Clark über Roboter? // Bayan Clark robotlar hakkında ne diyor? // Šta gospođa Clark kaže o robotima?', ['Sie werden Lehrern helfen, sie aber nicht ersetzen. // Öğretmenlere yardım edecekler ama yerlerini almayacaklar. // Pomagaće nastavnicima, ali ih neće zamijeniti.', 'Sie werden die Lehrer ersetzen. // Öğretmenlerin yerini alacaklar. // Zamijeniće nastavnike.', 'Sie werden zu teuer sein. // Çok pahalı olacaklar. // Biće preskupi.'], 0),
        q('mc_comprehension', 'Warum glaubt David Ross nicht, dass die Menschen gesund sein werden? // David Ross neden insanların sağlıklı olacağını düşünmüyor? // Zašto David Ross ne misli da će ljudi biti zdravi?', ['Sie werden zu viel sitzen und wenig gehen. // Çok oturup az yürüyecekler. // Previše će sjediti i malo hodati.', 'Es wird keine Ärzte geben. // Hiç doktor olmayacak. // Neće biti doktora.', 'Das Essen wird teuer sein. // Yiyecekler pahalı olacak. // Hrana će biti skupa.'], 0),
        TF('Some people are worried about the weather in the future.', true, "'…summers will be very hot because of climate change.' // '…summers will be very hot because of climate change.' // '…summers will be very hot because of climate change.'"),
        q('contextual_vocabulary', "'Gas stations will probably disappear.' disappear = ?", ['nicht mehr existieren // artık var olmamak // više ne postojati', 'billiger werden // ucuzlamak // pojeftiniti', 'größer werden // büyümek // povećati se'], 0),
      ], { translation: "Wie wird das Leben im Jahr 2050 aussehen? Wir haben drei Fachleute gefragt. Dr. Lee, Wissenschaftlerin: „Die meisten Autos werden elektrisch sein, und viele werden selbst fahren. Tankstellen werden wahrscheinlich verschwinden. Auf fast jedem Dach wird es Solarmodule geben, deshalb wird Energie nicht viel kosten.“ Ms. Clark, Lehrerin: „Roboter werden Lehrer nicht ersetzen, aber sie werden uns sehr helfen. Schüler werden wahrscheinlich an manchen Tagen zu Hause und an anderen Tagen in der Schule lernen. Aber Kinder werden immer Freunde und echte Lehrer brauchen!“ David Ross, Arzt: „Viele Menschen werden hundert Jahre alt werden. Ich bin sicher, dass Ärzte ein Heilmittel gegen einige Krebsarten finden werden. Aber ich glaube nicht, dass die Menschen gesund sein werden, weil wir den ganzen Tag sitzen und nicht viel zu Fuß gehen werden.“ Nicht alle sind so optimistisch. Viele Menschen glauben, dass die Städte sehr voll und die Sommer wegen des Klimawandels sehr heiß sein werden. Extremes Wetter wird wahrscheinlich häufiger werden. Was denkst du? Wird das Leben 2050 besser oder schlechter sein? Schreib uns! // 2050'de hayat nasıl olacak? Üç uzmana sorduk. Bilim insanı Dr. Lee: \"Arabaların çoğu elektrikli olacak ve birçoğu kendi kendine gidecek. Benzin istasyonları muhtemelen yok olacak. Neredeyse her çatıda güneş paneli olacak, bu yüzden enerji pahalı olmayacak.\" Öğretmen Bayan Clark: \"Robotlar öğretmenlerin yerini almayacak ama bize çok yardım edecekler. Öğrenciler muhtemelen bazı günler evde, bazı günler okulda öğrenecek. Ama çocukların her zaman arkadaşlara ve gerçek öğretmenlere ihtiyacı olacak!\" Doktor David Ross: \"Birçok insan yüz yaşına kadar yaşayacak. Doktorların bazı kanser türleri için bir tedavi bulacağından eminim. Ama insanların sağlıklı olacağını sanmıyorum, çünkü bütün gün oturacağız ve pek yürümeyeceğiz.\" Herkes bu kadar iyimser değil. Birçok insan şehirlerin çok kalabalık olacağını ve iklim değişikliği yüzünden yazların çok sıcak geçeceğini düşünüyor. Aşırı hava olayları muhtemelen daha yaygın hâle gelecek. Siz ne düşünüyorsunuz? 2050'de hayat daha iyi mi olacak, daha kötü mü? Bize yazın! // Kakav će biti život 2050. godine? Pitali smo tri stručnjaka. Dr. Lee, naučnica: „Većina automobila će biti električna, a mnogi će voziti sami. Benzinske pumpe će vjerovatno nestati. Na gotovo svakom krovu biće solarnih panela, pa energija neće mnogo koštati.“ Gospođa Clark, nastavnica: „Roboti neće zamijeniti nastavnike, ali će nam mnogo pomagati. Učenici će vjerovatno nekim danima učiti kod kuće, a drugim danima u školi. Ali djeci će uvijek trebati prijatelji i pravi nastavnici!“ David Ross, doktor: „Mnogi ljudi će doživjeti stotu. Siguran sam da će doktori pronaći lijek za neke vrste raka. Ali ne mislim da će ljudi biti zdravi, jer ćemo cijeli dan sjediti i nećemo mnogo hodati.“ Nisu svi tako optimistični. Mnogi misle da će gradovi biti jako gužvoviti i da će ljeta biti jako vruća zbog klimatskih promjena. Ekstremno vrijeme će vjerovatno postati češće. Šta vi mislite? Hoće li život 2050. biti bolji ili gori? Pišite nam!" }),
      s: [
        s('Gas stations will probably disappear.', 'Tankstellen werden wahrscheinlich verschwinden. // Benzin istasyonları muhtemelen yok olacak. // Benzinske pumpe će vjerovatno nestati.', 'disappear', { alt: ['Petrol stations will probably disappear.'] }),
        s("Robots won't replace teachers.", 'Roboter werden Lehrer nicht ersetzen. // Robotlar öğretmenlerin yerini almayacak. // Roboti neće zamijeniti nastavnike.', 'replace', { alt: ['Robots will not replace teachers.'] }),
        s('Electric cars will be very common.', 'Elektroautos werden sehr verbreitet sein. // Elektrikli arabalar çok yaygın olacak. // Električni auti će biti vrlo česti.', 'common'),
      ],
      x: [
        M('match_headings', [['Dr. Lee', 'Transportation and energy // Verkehr und Energie // Ulaşım ve enerji // Saobraćaj i energija'], ['Ms. Clark', 'Schools and learning // Schule und Lernen // Okullar ve öğrenme // Škole i učenje'], ['David Ross', 'Health and medicine // Gesundheit und Medizin // Sağlık ve tıp // Zdravlje i medicina'], ['Paragraph 5', 'Worries about the future // Sorgen um die Zukunft // Gelecekle ilgili endişeler // Brige o budućnosti']], { ins: 'Wer spricht über welches Thema? // Kim hangi konudan bahsediyor? // Ko govori o kojoj temi?' }),
        C('missing_paragraph', 'Welcher Satz passt in die Lücke? // Boşluğa hangi cümle uyuyor? // Koja rečenica ide u prazninu?', ['Most cars will be electric, and many of them will drive themselves.', 'Last year I bought a new car.', 'Teachers will lose their jobs, I think.', "Cars are not common in my country."], 0, { passage: 'Dr. Lee, scientist: "___ Gas stations will probably disappear."' }),
        I('complete_sentence', 'Ergänze nach dem Text: There will be solar panels on almost every ___. // Metne göre tamamlayın: There will be solar panels on almost every ___. // Dopunite prema tekstu: There will be solar panels on almost every ___.', ['roof']),
        W('open_question', 'Welcher Vorhersage im Artikel stimmst du zu, welcher nicht? Warum? (40–70 Wörter) // Makaledeki hangi tahmine katılıyorsunuz, hangisine katılmıyorsunuz? Neden? (40–70 kelime) // S kojim predviđanjem iz članka se slažete, a s kojim ne? Zašto? (40–70 riječi)', 40, 70, ['task', 'grammar', 'vocabulary'], "I agree with Dr. Lee. I think most cars will be electric because they are already very common in my city. But I don't agree with Ms. Clark. I don't think students will learn at home, because children need to be with other children. I'm sure schools won't disappear.", ['Ich nenne eine Vorhersage, der ich zustimme, und eine, der ich nicht zustimme. // Katıldığım ve katılmadığım birer tahmin belirtiyorum. // Navodim jedno predviđanje s kojim se slažem i jedno s kojim se ne slažem.', "Ich benutze will / won't / I don't think … will. // will / won't / I don't think … will kullanıyorum. // Koristim will / won't / I don't think … will.", 'Ich begründe mit because. // because ile gerekçe veriyorum. // Obrazlažem sa because.']),
      ],
    },
    // ------------------------------------------------------------------ l07
    7: {
      kind: 'speaking',
      title: 'My city in 20 years // Meine Stadt in 20 Jahren // 20 yıl sonra şehrim // Moj grad za 20 godina',
      tt: "I think there will be less pollution.",
      obj: ['Give a short talk with predictions about your city // Einen kurzen Vortrag mit Vorhersagen über die eigene Stadt halten // Şehriniz hakkında tahminler içeren kısa bir konuşma yapın // Održite kratko izlaganje s predviđanjima o svom gradu'],
      gt: ['en-g-future-will'],
      i: 'Wie wird deine Stadt in 20 Jahren aussehen? Sprich darüber. // Şehriniz 20 yıl sonra nasıl olacak? Bunun hakkında konuşun. // Kako će vaš grad izgledati za 20 godina? Govorite o tome.',
      v: [
        n('pollution', 'Umweltverschmutzung|Verschmutzung // kirlilik // zagađenje', { ipa: '/pəˈluʃən/', ex: ['Air pollution is a big problem in many cities.', 'Luftverschmutzung ist in vielen Städten ein großes Problem. // Hava kirliliği birçok şehirde büyük bir sorun. // Zagađenje zraka je veliki problem u mnogim gradovima.'], n: "Unzählbar. less pollution (nicht: fewer). // Sayılamaz: less pollution. // Nebrojivo: less pollution." }),
        n('environment', 'Umwelt // çevre // okoliš|životna sredina', { ipa: '/ɪnˈvaɪrənmənt/', ex: ['We need to protect the environment.', 'Wir müssen die Umwelt schützen. // Çevreyi korumamız gerek. // Moramo zaštititi okoliš.'], n: 'Mit the: the environment. // the ile: the environment. // Sa the: the environment.' }),
        n('prediction', 'Vorhersage|Prognose // tahmin // predviđanje', { ipa: '/prɪˈdɪkʃən/', ex: ["Here's my prediction: our team will win.", 'Hier ist meine Vorhersage: Unser Team wird gewinnen. // İşte tahminim: takımımız kazanacak. // Evo mog predviđanja: naš tim će pobijediti.'], n: 'make a prediction. Verb: predict. // make a prediction. Fiil: predict. // make a prediction. Glagol: predict.' }),
        vb('improve', 'improves|improved|improved|improving', 'verbessern|besser werden // geliştirmek|iyileşmek // poboljšati (se)', { ipa: '/ɪmˈpruv/', ex: ['My English will improve if I practice every day.', 'Mein Englisch wird besser, wenn ich jeden Tag übe. // Her gün pratik yaparsam İngilizcem gelişecek. // Moj engleski će se poboljšati ako vježbam svaki dan.'] }),
        vb('recycle', 'recycles|recycled|recycled|recycling', 'recyceln|wiederverwerten // geri dönüştürmek // reciklirati', { ipa: '/riˈsaɪkəl/', ex: ['We recycle paper, glass and plastic.', 'Wir recyceln Papier, Glas und Plastik. // Kâğıt, cam ve plastiği geri dönüştürüyoruz. // Recikliramo papir, staklo i plastiku.'] }),
      ],
      r: 'city traffic crowded park electric',
      s: [
        s('I think there will be less pollution.', 'Ich glaube, es wird weniger Umweltverschmutzung geben. // Bence daha az kirlilik olacak. // Mislim da će biti manje zagađenja.', 'pollution'),
        s('People will take better care of the environment.', 'Die Menschen werden besser auf die Umwelt achten. // İnsanlar çevreye daha iyi bakacak. // Ljudi će bolje brinuti o okolišu.', 'environment'),
        s("The air quality will definitely improve.", 'Die Luftqualität wird sich auf jeden Fall verbessern. // Hava kalitesi kesinlikle iyileşecek. // Kvalitet zraka će se sigurno poboljšati.', 'improve'),
        s('Everybody will recycle.', 'Alle werden recyceln. // Herkes geri dönüşüm yapacak. // Svi će reciklirati.', 'recycle'),
        s("That's my prediction for the future.", 'Das ist meine Vorhersage für die Zukunft. // Bu benim gelecekle ilgili tahminim. // To je moje predviđanje za budućnost.', 'prediction', { alt: ['That is my prediction for the future.'] }),
      ],
      x: [
        P('read_aloud', { text: "In twenty years, my city will be very different. There will be more parks and fewer cars. Most buses will be electric, so there won't be much pollution." }, { ins: 'Lies laut vor. // Sesli okuyun. // Pročitajte naglas.' }),
        P('repeat_sentence', { text: "I don't think there will be any traffic jams.", expected: ["I don't think there will be any traffic jams.", "I don't think there'll be any traffic jams."] }, { ins: 'Hör zu und sprich nach. // Dinleyin ve tekrarlayın. // Slušajte i ponovite.' }),
        C('scenario_decision', 'Du beginnst einen kurzen Vortrag. Welcher Anfang passt? // Kısa bir konuşmaya başlıyorsunuz. Hangi giriş uygun? // Počinjete kratko izlaganje. Koji početak odgovara?', ["Today I'm going to talk about my city in twenty years.", 'Hey, so, like, the future, whatever.', 'Yours faithfully, my city.', 'I will talk tomorrow maybe about something.'], 0),
        P('answer_spoken_question', { q: 'Do you think people will recycle more in the future? Why?', model: "Yes, I do. I think everybody will recycle, because people will care more about the environment." }),
        P('presentation', { q: 'Give a one-minute talk: What will your city be like in 20 years? Make at least four predictions.', model: "Today I'm going to talk about my city, Sarajevo, in twenty years. First, I think there will be less pollution, because most cars and buses will be electric. Second, there will probably be more parks and bike lanes. Third, I'm sure the old town won't change much – tourists will always love it. But I don't think apartments will be cheap. In my opinion, life in the city will improve. That's my prediction!" }, { ins: 'Sprich eine Minute lang. Benutze will, won\'t, probably, definitely und I don\'t think. // Bir dakika konuşun. will, won\'t, probably, definitely ve I don\'t think kullanın. // Govorite jednu minutu. Koristite will, won\'t, probably, definitely i I don\'t think.' }),
        R('free_conversation', 'Sprich mit einem Freund über die Zukunft deiner Stadt. Seid ihr einer Meinung? // Bir arkadaşınızla şehrinizin geleceği hakkında konuşun. Aynı fikirde misiniz? // Razgovarajte s prijateljem o budućnosti svog grada. Slažete li se?', [
          ['Friend', 'What will our city be like in twenty years?', 'Wie wird unsere Stadt in zwanzig Jahren sein? // Şehrimiz yirmi yıl sonra nasıl olacak? // Kakav će biti naš grad za dvadeset godina?'],
          LT(null, null, 'You', "I think it'll be greener. There will be more parks and less traffic."),
          ['Friend', "Really? I don't think so. I think there will be more people and more cars.", 'Wirklich? Das glaube ich nicht. Ich glaube, es wird mehr Menschen und mehr Autos geben. // Gerçekten mi? Sanmıyorum. Bence daha çok insan ve daha çok araba olacak. // Stvarno? Ne bih rekao. Mislim da će biti više ljudi i više auta.'],
          LT(null, null, 'You', "Maybe, but most cars will be electric, so pollution won't be a big problem."),
        ]),
      ],
    },
    // ------------------------------------------------------------------ l08
    8: {
      kind: 'review',
      title: 'Review: The future // Wiederholung: Die Zukunft // Tekrar: Gelecek // Ponavljanje: Budućnost',
      tt: "You'll have good luck this week.",
      obj: ["Review will for predictions, offers, promises and decisions // will für Vorhersagen, Angebote, Versprechen und Entscheidungen wiederholen // Tahmin, teklif, söz ve kararlar için will'i tekrar edin // Ponovite will za predviđanja, ponude, obećanja i odluke"],
      gt: ['en-g-future-will', 'en-g-future-going-to'],
      i: 'Zeit für eine Wiederholung – mit einem Horoskop zum Spaß. // Tekrar zamanı – eğlence olsun diye bir burç yorumuyla. // Vrijeme za ponavljanje – uz horoskop iz zabave.',
      v: [
        n('horoscope', 'Horoskop // burç yorumu|yıldız falı // horoskop', { ipa: '/ˈhɔrəˌskoʊp/', ex: ['Do you read your horoscope?', 'Liest du dein Horoskop? // Burç yorumunu okur musun? // Čitaš li horoskop?'] }),
        n('luck', 'Glück (Zufall) // şans // sreća (slučaj)', { ipa: '/lʌk/', ex: ['Good luck with your exam!', 'Viel Glück bei deiner Prüfung! // Sınavında bol şans! // Sretno na ispitu!'], n: "luck = Glück im Sinne von Zufall; happiness = Glück als Gefühl. // luck = şans; happiness = mutluluk. // luck = sreća (slučaj); happiness = sreća (osjećaj)." }),
      ],
      r: 'robot space-universe planet self-driving invent probably definitely perhaps certain doubt heavy offer give-a-hand hold-on promise let-down keep-a-promise shall decision change-your-mind disappear replace common pollution environment improve future',
      s: [
        s("You'll have good luck this week.", 'Du wirst diese Woche Glück haben. // Bu hafta şanslı olacaksın. // Ove sedmice ćeš imati sreće.', 'luck', { alt: ['You will have good luck this week.'] }),
        s("My horoscope says I'll meet someone special.", 'Mein Horoskop sagt, dass ich jemand Besonderen treffen werde. // Burç yorumum özel biriyle tanışacağımı söylüyor. // Moj horoskop kaže da ću upoznati nekog posebnog.', 'horoscope', { alt: ['My horoscope says I will meet someone special.'] }),
        s("I'm certain the environment will improve.", 'Ich bin sicher, dass sich die Umwelt verbessern wird. // Çevrenin iyileşeceğinden eminim. // Siguran sam da će se okoliš poboljšati.', 'certain', { alt: ['I am certain the environment will improve.'] }),
        s("Shall I give you a hand? – Yes, please!", 'Soll ich dir helfen? – Ja, bitte! // Yardım edeyim mi? – Evet, lütfen! // Da ti pomognem? – Da, molim te!', 'Shall I', { alt: ['Should I give you a hand? – Yes, please!'], noOrder: true }),
        s("I promise I won't change my mind.", 'Ich verspreche, dass ich es mir nicht anders überlege. // Fikrimi değiştirmeyeceğime söz veriyorum. // Obećavam da se neću predomisliti.', 'change my mind', { alt: ['I promise I will not change my mind.'] }),
        s("I doubt robots will replace doctors.", 'Ich bezweifle, dass Roboter Ärzte ersetzen werden. // Robotların doktorların yerini alacağını sanmıyorum. // Sumnjam da će roboti zamijeniti doktore.', 'doubt'),
      ],
      x: [
        C('short_reading', "Lies das Horoskop. Was wird am Freitag passieren? // Burç yorumunu okuyun. Cuma günü ne olacak? // Pročitajte horoskop. Šta će se desiti u petak?", ['Jemand wird dir Hilfe anbieten. // Biri sana yardım teklif edecek. // Neko će ti ponuditi pomoć.', 'Du wirst viel Geld verlieren. // Çok para kaybedeceksin. // Izgubićeš mnogo novca.', 'Du wirst eine Reise machen. // Bir yolculuğa çıkacaksın. // Otputovaćeš.', 'Du wirst krank werden. // Hastalanacaksın. // Razbolićeš se.'], 0, { passage: "Leo (July 23 – August 22): This will be a lucky week for you! On Monday you'll get some good news about money. Don't make any big decisions on Wednesday – you'll probably change your mind. On Friday, someone will offer to give you a hand with a difficult problem. Say yes! And on the weekend? Perhaps you'll meet someone special…" }),
        C('tense_selection', "A: I'm hungry. B: I ___ you a sandwich.", ["'ll make", "'m going to make", 'make', 'made'], 0),
        C('tense_selection', "Look at the sky! It ___ rain.", ["'s going to", "'ll", 'rains', 'is raining tomorrow'], 0, { expl: 'Man sieht es schon → going to. // İşareti görülüyor → going to. // Već se vidi → going to.' }),
        Z('multiple_blanks', "In 2040, I think robots ___ do most of the housework. But they ___ replace doctors – I'm sure about that. People ___ probably drive electric cars. ___ we travel to space for our vacations? I doubt it!", [['will', ['will', 'are', 'going']], ["won't/will not", ["won't", "don't", "aren't"]], ['will', ['will', 'are', 'do']], ['Will', ['Will', 'Do', 'Are']]], 'Ich glaube, 2040 werden Roboter den Großteil der Hausarbeit machen. Aber sie werden keine Ärzte ersetzen – da bin ich sicher. Die Leute werden wahrscheinlich Elektroautos fahren. Werden wir im Urlaub ins All reisen? Das bezweifle ich! // Bence 2040\'ta ev işlerinin çoğunu robotlar yapacak. Ama doktorların yerini almayacaklar – bundan eminim. İnsanlar muhtemelen elektrikli araba kullanacak. Tatillerimizde uzaya gidecek miyiz? Sanmıyorum! // Mislim da će 2040. roboti raditi većinu kućnih poslova. Ali neće zamijeniti doktore – u to sam siguran. Ljudi će vjerovatno voziti električne aute. Hoćemo li na odmor putovati u svemir? Sumnjam!'),
        I('grammar_correction', "Korrigiere: I will a coffee, please. (= Ich möchte einen Kaffee.) // Düzeltin: I will a coffee, please. (= Bir kahve istiyorum.) // Ispravite: I will a coffee, please. (= Htio bih kafu.)", ["I'd like a coffee, please.", 'I would like a coffee, please.', "I'll have a coffee, please.", 'I will have a coffee, please.'], { expl: "will braucht ein Verb: I'll have… Oder höflich: I'd like… // will fiil ister: I'll have… Ya da kibarca: I'd like… // will treba glagol: I'll have… Ili ljubazno: I'd like…" }),
        R('interactive_conversation', 'Deine Freundin ist gestresst vor ihrer Prüfung. Biete Hilfe an und mach ihr Mut. // Arkadaşınız sınav öncesi stresli. Yardım teklif edin ve onu cesaretlendirin. // Prijateljica je pod stresom prije ispita. Ponudite pomoć i ohrabrite je.', [
          ['Friend', "My exam is tomorrow and I'm so nervous. I'll probably fail.", 'Meine Prüfung ist morgen und ich bin so nervös. Ich falle wahrscheinlich durch. // Sınavım yarın ve çok gerginim. Muhtemelen kalacağım. // Ispit mi je sutra i tako sam nervozna. Vjerovatno ću pasti.'],
          LT(null, null, 'You', "Don't worry, you won't fail. You'll definitely pass!"),
          ['Friend', "I don't know… I still have so much to study.", 'Ich weiß nicht … Ich muss noch so viel lernen. // Bilmiyorum… Hâlâ çalışmam gereken çok şey var. // Ne znam… Još toliko toga moram naučiti.'],
          LT(null, null, 'You', "Shall I help you? I'll ask you some questions."),
          ['Friend', "Really? That's so kind of you!", 'Wirklich? Das ist so nett von dir! // Gerçekten mi? Çok naziksin! // Stvarno? To je tako lijepo od tebe!'],
          LT(null, null, 'You', "No problem. And I'll call you after the exam, I promise."),
        ]),
        W('short_message', 'Ein Freund zieht nächste Woche um und hat dich um Hilfe gebeten. Schreib eine Nachricht: Biete Hilfe an, versprich etwas und mach eine Vorhersage (40–70 Wörter). // Bir arkadaşınız gelecek hafta taşınıyor ve sizden yardım istedi. Bir mesaj yazın: Yardım teklif edin, bir söz verin ve bir tahminde bulunun (40–70 kelime). // Prijatelj se sljedeće sedmice seli i zamolio vas je za pomoć. Napišite poruku: ponudite pomoć, obećajte nešto i predvidite nešto (40–70 riječi).', 40, 70, ['task', 'grammar', 'vocabulary'], "Hi Jack! Of course I'll give you a hand on Saturday. I'll bring my brother's car, so we can carry the heavy boxes. I'll be there at nine, I promise – I won't be late this time! Shall I bring some sandwiches too? It'll probably be a long day, but I'm sure your new apartment will be great. See you! Tom", ['Ich biete Hilfe mit will oder Shall I…? an. // will ya da Shall I…? ile yardım teklif ediyorum. // Nudim pomoć uz will ili Shall I…?', "Ich gebe ein Versprechen (I promise / I won't…). // Bir söz veriyorum (I promise / I won't…). // Dajem obećanje (I promise / I won't…).", 'Ich mache eine Vorhersage (probably / I\'m sure). // Bir tahminde bulunuyorum (probably / I\'m sure). // Predviđam nešto (probably / I\'m sure).']),
      ],
    },
  },
};
