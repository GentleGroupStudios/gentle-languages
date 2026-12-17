// en A2 c01 — People in my life (personality, appearance, relationships; linking words)
'use strict';
const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  title: 'People in my life // Menschen in meinem Leben // Hayatımdaki insanlar // Ljudi u mom životu',
  desc: 'Describing personality and appearance, talking about friends, family and roommates; present simple and present continuous review; joining ideas with and, but, or, so and because. // Charakter und Aussehen beschreiben, über Freunde, Familie und Mitbewohner sprechen; Wiederholung von Present Simple und Present Continuous; Gedanken mit and, but, or, so und because verbinden. // Kişilik ve dış görünüşü anlatmak, arkadaşlar, aile ve ev arkadaşları hakkında konuşmak; present simple ve present continuous tekrarı; fikirleri and, but, or, so ve because ile bağlamak. // Opisivanje karaktera i izgleda, razgovor o prijateljima, porodici i cimerima; ponavljanje present simple i present continuous; povezivanje misli sa and, but, or, so i because.',
  topic: 'people',
  obj: [
    'Describe what people are like and what they look like // Beschreiben, wie Menschen sind und wie sie aussehen // İnsanların nasıl biri olduğunu ve neye benzediğini anlatın // Opišite kakvi su ljudi i kako izgledaju',
    'Join sentences with and, but, or, so and because // Sätze mit and, but, or, so und because verbinden // Cümleleri and, but, or, so ve because ile bağlayın // Povežite rečenice sa and, but, or, so i because',
    'Write an email about a friend or family member // Eine E-Mail über einen Freund oder ein Familienmitglied schreiben // Bir arkadaş ya da aile üyesi hakkında e-posta yazın // Napišite e-mail o prijatelju ili članu porodice',
  ],
  grammar: ['en-g-linking-words-basic', 'en-g-present-simple', 'en-g-present-continuous'],
  units: [
    ['What are they like? // Wie sind sie? // Nasıl insanlar? // Kakvi su?', [1, 2, 3, 4]],
    ['Close to me // Menschen, die mir nahestehen // Bana yakın olanlar // Meni bliski ljudi', [5, 6, 7, 8]],
  ],
  lessons: {
    // ------------------------------------------------------------------ l01
    1: {
      kind: 'vocabulary',
      title: "What's he like? // Wie ist er so? // O nasıl biri? // Kakav je on?",
      tt: "He's honest and hard-working.",
      obj: ['Describe personality with adjectives // Den Charakter mit Adjektiven beschreiben // Kişiliği sıfatlarla anlatın // Opišite karakter pridjevima'],
      min: 10,
      i: "Wie ist jemand? 'What's he like?' fragt nach dem Charakter – nicht nach dem, was er mag. // Biri nasıl biri? 'What's he like?' kişiliği sorar – neyi sevdiğini değil. // Kakav je neko? 'What's he like?' pita za karakter – ne za ono što voli.",
      v: [
        w('hard-working', 'adjective', 'fleißig // çalışkan // vrijedan|marljiv', { ipa: '/ˌhɑrdˈwɝkɪŋ/', ant: ['lazy'], ex: ['My sister is very hard-working.', 'Meine Schwester ist sehr fleißig. // Kız kardeşim çok çalışkandır. // Moja sestra je jako vrijedna.'] }),
        w('honest', 'adjective', 'ehrlich // dürüst // iskren|pošten', { ipa: '/ˈɑnɪst/', ex: ['He always tells the truth. He is honest.', 'Er sagt immer die Wahrheit. Er ist ehrlich. // Her zaman doğruyu söyler. Dürüsttür. // Uvijek govori istinu. Iskren je.'], n: "Das h wird nicht gesprochen: an honest man. // h okunmaz: an honest man. // Slovo h se ne izgovara: an honest man." }),
        w('generous', 'adjective', 'großzügig // cömert // velikodušan|darežljiv', { ipa: '/ˈdʒɛnərəs/', ex: ['Our neighbor is generous. She often brings us cake.', 'Unsere Nachbarin ist großzügig. Sie bringt uns oft Kuchen. // Komşumuz cömerttir. Bize sık sık kek getirir. // Naša komšinica je darežljiva. Često nam donosi kolač.'] }),
        w('patient', 'adjective', 'geduldig // sabırlı // strpljiv', { ipa: '/ˈpeɪʃənt/', ant: ['impatient'], ex: ['A good teacher is patient.', 'Ein guter Lehrer ist geduldig. // İyi bir öğretmen sabırlıdır. // Dobar nastavnik je strpljiv.'], n: "Als Nomen: patient = Patient(in). // İsim olarak: patient = hasta. // Kao imenica: patient = pacijent." }),
        w('polite', 'adjective', 'höflich // kibar|nazik // pristojan|ljubazan', { ipa: '/pəˈlaɪt/', ant: ['rude'], ex: ['The kids were very polite.', 'Die Kinder waren sehr höflich. // Çocuklar çok kibardı. // Djeca su bila jako pristojna.'] }),
        w('rude', 'adjective', 'unhöflich // kaba // nepristojan|bezobrazan', { ipa: '/rud/', ant: ['polite'], ex: ["Don't be rude to the waiter.", 'Sei nicht unhöflich zum Kellner. // Garsona kaba davranma. // Nemoj biti bezobrazan prema konobaru.'] }),
        w('confident', 'adjective', 'selbstbewusst // kendinden emin|özgüvenli // samopouzdan', { ipa: '/ˈkɑnfɪdənt/', ex: ['She is confident and speaks in front of big groups.', 'Sie ist selbstbewusst und spricht vor großen Gruppen. // Kendinden emindir ve büyük grupların önünde konuşur. // Samopouzdana je i govori pred velikim grupama.'] }),
        w('cheerful', 'adjective', 'fröhlich|gut gelaunt // neşeli // vedar|veseo', { ipa: '/ˈtʃɪrfəl/', ex: ['Tom is always cheerful in the morning.', 'Tom ist morgens immer gut gelaunt. // Tom sabahları hep neşelidir. // Tom je ujutro uvijek veseo.'] }),
      ],
      r: 'friendly funny shy lazy smart',
      s: [
        s("What's your boss like? – She's strict but fair.", 'Wie ist deine Chefin so? – Sie ist streng, aber fair. // Patronun nasıl biri? – Katı ama adil. // Kakva ti je šefica? – Stroga je, ali pravedna.', "What's your boss like?", { alt: ['What is your boss like? – She is strict but fair.'], noOrder: true }),
        s('My grandfather is very patient with the kids.', 'Mein Großvater ist sehr geduldig mit den Kindern. // Dedem çocuklara karşı çok sabırlı. // Moj djed je jako strpljiv s djecom.', 'patient'),
        s("Ben is honest. He never lies.", 'Ben ist ehrlich. Er lügt nie. // Ben dürüsttür. Asla yalan söylemez. // Ben je iskren. Nikad ne laže.', 'honest'),
        s('It was rude of him not to say hello.', 'Es war unhöflich von ihm, nicht hallo zu sagen. // Merhaba dememesi kabalıktı. // Bilo je nepristojno od njega što se nije javio.', 'rude'),
        s('Nina is hard-working, and she is never late.', 'Nina ist fleißig und kommt nie zu spät. // Nina çalışkandır ve asla geç kalmaz. // Nina je vrijedna i nikad ne kasni.', 'hard-working', { alt: ["Nina's hard-working, and she's never late."] }),
        s('Our new neighbors seem very cheerful.', 'Unsere neuen Nachbarn scheinen sehr fröhlich zu sein. // Yeni komşularımız çok neşeli görünüyor. // Naše nove komšije djeluju jako veselo.', 'cheerful'),
      ],
      x: [
        M('word_matching', [['honest', 'ehrlich // dürüst // iskren'], ['generous', 'großzügig // cömert // darežljiv'], ['patient', 'geduldig // sabırlı // strpljiv'], ['polite', 'höflich // kibar // pristojan'], ['confident', 'selbstbewusst // kendinden emin // samopouzdan']], { ins: 'Ordne zu. // Eşleştirin. // Spojite.' }),
        C('antonym_selection', 'polite ↔ ?', ['rude', 'cheerful', 'honest', 'patient'], 0),
        C('multiple_choice_translation', 'hard-working', ['fleißig // çalışkan // vrijedan', 'hart // sert // tvrd', 'müde // yorgun // umoran', 'streng // katı // strog'], 0, { ins: 'Was bedeutet das Wort? // Kelimenin anlamı nedir? // Šta znači ova riječ?' }),
        C('vocabulary_in_context', 'Lisa gives money to her friends and buys presents for everyone. She is very ___.', ['generous', 'rude', 'shy', 'lazy'], 0),
        I('vocabulary_recall', "Englisches Wort: 'geduldig' // İngilizcesi: 'sabırlı' // Engleska riječ: 'strpljiv'", ['patient']),
        C('correct_sentence_selection', "Du möchtest wissen, wie Toms Charakter ist. // Tom'un kişiliğini öğrenmek istiyorsunuz. // Želite znati kakav je Tomov karakter.", ["What's Tom like?", 'How is Tom like?', 'What does Tom like?', 'How Tom is?'], 0, { expl: "What's he like? = Wie ist er? / What does he like? = Was mag er? // What's he like? = Nasıl biri? / What does he like? = Neyi sever? // What's he like? = Kakav je? / What does he like? = Šta voli?" }),
      ],
    },
    // ------------------------------------------------------------------ l02
    2: {
      kind: 'grammar',
      title: 'and, but, or, so, because // and, but, or, so, because // and, but, or, so, because // and, but, or, so, because',
      tt: "She's shy, but she's very friendly.",
      obj: ['Join two ideas with and, but, or, so and because // Zwei Gedanken mit and, but, or, so und because verbinden // İki fikri and, but, or, so ve because ile bağlayın // Povežite dvije misli sa and, but, or, so i because'],
      gt: ['en-g-linking-words-basic'],
      i: 'Kleine Wörter, große Wirkung: so verbindest du Sätze. // Küçük kelimeler, büyük etki: cümleleri böyle bağlarsınız. // Male riječi, veliki efekat: ovako povezujete rečenice.',
      v: [
        w('because', 'conjunction', 'weil // çünkü|-dığı için // jer|zato što', { ipa: '/bɪˈkɔz/', ex: ["I'm tired because I worked late.", 'Ich bin müde, weil ich lange gearbeitet habe. // Geç saate kadar çalıştığım için yorgunum. // Umoran sam jer sam radio do kasno.'], n: "Kein Verb am Ende wie bei 'weil': because I worked late. // because'dan sonra normal cümle gelir: because I worked late. // Poslije because ide normalan red riječi: because I worked late." }),
        w('so', 'conjunction', 'also|deshalb // bu yüzden|o yüzden // pa|zato', { id: 'so-result', ipa: '/soʊ/', ex: ['It was raining, so we stayed at home.', 'Es regnete, also sind wir zu Hause geblieben. // Yağmur yağıyordu, bu yüzden evde kaldık. // Padala je kiša, pa smo ostali kod kuće.'], n: "so = Folge, because = Grund. // so = sonuç, because = sebep. // so = posljedica, because = razlog." }),
        w('or', 'conjunction', 'oder // veya|ya da // ili', { ipa: '/ɔr/', ex: ['Do you want tea or coffee?', 'Möchtest du Tee oder Kaffee? // Çay mı istersin, kahve mi? // Hoćeš li čaj ili kafu?'] }),
        w('strict', 'adjective', 'streng // katı|sıkı // strog', { ipa: '/strɪkt/', ex: ['My first teacher was very strict.', 'Meine erste Lehrerin war sehr streng. // İlk öğretmenim çok katıydı. // Moja prva učiteljica je bila jako stroga.'] }),
        w('fair', 'adjective', 'fair|gerecht // adil // pravedan|fer', { ipa: '/fɛr/', ex: ["That's not fair!", 'Das ist nicht fair! // Bu adil değil! // To nije fer!'] }),
      ],
      r: 'but and shy friendly',
      s: [
        s("She's shy, but she's very friendly.", 'Sie ist schüchtern, aber sehr freundlich. // Utangaçtır ama çok cana yakındır. // Stidljiva je, ali je jako ljubazna.', 'but', { alt: ['She is shy, but she is very friendly.', "She's shy but she's very friendly."] }),
        s('I like Tom because he is funny.', 'Ich mag Tom, weil er lustig ist. // Tom\'u seviyorum çünkü komik. // Volim Toma jer je zabavan.', 'because', { alt: ["I like Tom because he's funny."] }),
        s('My brother was tired, so he went to bed early.', 'Mein Bruder war müde, also ist er früh ins Bett gegangen. // Erkek kardeşim yorgundu, bu yüzden erken yattı. // Brat mi je bio umoran, pa je rano otišao spavati.', 'so'),
        s('We can meet on Friday or on Saturday.', 'Wir können uns am Freitag oder am Samstag treffen. // Cuma ya da cumartesi buluşabiliriz. // Možemo se naći u petak ili u subotu.', 'or'),
        s('Mr. Brown is strict, but he is fair.', 'Mr. Brown ist streng, aber gerecht. // Bay Brown katı ama adil. // Gospodin Brown je strog, ali pravedan.', 'strict', { alt: ["Mr. Brown is strict, but he's fair.", 'Mr Brown is strict, but he is fair.'] }),
      ],
      g: ['en-g-linking-words-basic', "and = und (Zusatz), but = aber (Gegensatz), or = oder (Alternative), so = also/deshalb (Folge), because = weil (Grund). Nach because bleibt die normale Wortstellung: because he is funny (nicht: because he funny is). Komma meist vor but und so; vor because normalerweise kein Komma. Satzanfang mit Because ist nur mit Hauptsatz korrekt: Because it was late, we took a taxi. // and = ve (ekleme), but = ama (zıtlık), or = veya (seçenek), so = bu yüzden (sonuç), because = çünkü (sebep). Türkçede fiil sonda gelir ama İngilizcede because'dan sonra da özne + fiil gelir: because he is funny. but ve so'dan önce genelde virgül olur; because'dan önce genelde olmaz. // and = i (dodatak), but = ali (suprotnost), or = ili (izbor), so = pa/zato (posljedica), because = jer (razlog). Poslije because ide normalan red riječi: because he is funny. Zarez obično ide ispred but i so; ispred because obično ne ide.",
        [['I was hungry, so I made a sandwich.', 'Ich hatte Hunger, also habe ich mir ein Sandwich gemacht. // Acıkmıştım, bu yüzden sandviç yaptım. // Bio sam gladan, pa sam napravio sendvič.'], ['I made a sandwich because I was hungry.', 'Ich habe mir ein Sandwich gemacht, weil ich Hunger hatte. // Aç olduğum için sandviç yaptım. // Napravio sam sendvič jer sam bio gladan.']]],
      x: [
        Z('multiple_blanks', "Anna is cheerful ___ friendly. She doesn't like parties, ___ she loves small dinners. She cooks a lot ___ she likes Italian food. Do you want pasta ___ pizza?", [['and', ['and', 'but', 'so']], ['but', ['but', 'or', 'because']], ['because', ['because', 'so', 'or']], ['or', ['or', 'and', 'so']]], "Anna ist fröhlich und freundlich. Sie mag keine Partys, aber sie liebt kleine Abendessen. Sie kocht viel, weil sie italienisches Essen mag. Möchtest du Pasta oder Pizza? // Anna neşeli ve cana yakın. Partileri sevmez ama küçük akşam yemeklerine bayılır. İtalyan yemeklerini sevdiği için çok yemek yapar. Makarna mı istersin, pizza mı? // Anna je vesela i ljubazna. Ne voli žurke, ali obožava male večere. Mnogo kuha jer voli italijansku hranu. Hoćeš li tjesteninu ili picu?"),
        C('correct_sentence_selection', 'Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ['It was late, so we took a taxi.', 'It was late, because we took a taxi.', 'It was late, so we a taxi took.', 'Because it was late, so we took a taxi.'], 0, { expl: 'so = Folge. because + so zusammen ist falsch. // so = sonuç. because ve so birlikte kullanılmaz. // so = posljedica. because i so zajedno nije tačno.' }),
        I('sentence_transformation', "Verbinde mit 'because': I stayed at home. I was sick. // 'because' ile birleştirin: I stayed at home. I was sick. // Povežite sa 'because': I stayed at home. I was sick.", ['I stayed at home because I was sick.', "I stayed home because I was sick."]),
        I('sentence_transformation', "Verbinde mit 'so': It was sunny. We went to the beach. // 'so' ile birleştirin: It was sunny. We went to the beach. // Povežite sa 'so': It was sunny. We went to the beach.", ['It was sunny, so we went to the beach.', 'It was sunny so we went to the beach.']),
        I('grammar_correction', 'Korrigiere: I like her because she funny is. // Düzeltin: I like her because she funny is. // Ispravite: I like her because she funny is.', ['I like her because she is funny.', "I like her because she's funny."], { expl: 'because + Subjekt + Verb (normale Wortstellung). // because + özne + fiil (normal sıra). // because + subjekat + glagol (normalan red riječi).' }),
        K('word_categorization', [['reason (because) // Grund // sebep // razlog', ['because I was tired', 'because it was cold', 'because she is kind']], ['result (so) // Folge // sonuç // posljedica', ['so I went to bed', 'so we stayed inside', 'so everybody likes her']]], { ins: 'Grund oder Folge? // Sebep mi, sonuç mu? // Razlog ili posljedica?' }),
      ],
    },
    // ------------------------------------------------------------------ l03
    3: {
      kind: 'dialogue',
      title: 'My new roommate // Meine neue Mitbewohnerin // Yeni ev arkadaşım // Moja nova cimerica',
      tt: 'We get along really well.',
      obj: ['Talk about a person you live or work with // Über eine Person sprechen, mit der man wohnt oder arbeitet // Birlikte yaşadığınız ya da çalıştığınız biri hakkında konuşun // Govorite o osobi s kojom živite ili radite'],
      i: 'Sara erzählt Tom von ihrer neuen Mitbewohnerin. // Sara, Tom\'a yeni ev arkadaşını anlatıyor. // Sara priča Tomu o svojoj novoj cimerici.',
      v: [
        n('roommate', 'Mitbewohner(in) // ev arkadaşı // cimer|cimerica', { ipa: '/ˈrumˌmeɪt/', n: 'BrE: flatmate (Wohnung), roommate = auch Zimmergenosse. // İngiliz İngilizcesi: flatmate. // Britanski: flatmate.', ex: ['My roommate is from Canada.', 'Mein Mitbewohner kommt aus Kanada. // Ev arkadaşım Kanadalı. // Moj cimer je iz Kanade.'] }),
        vb('get along', 'gets along|got along|gotten along|getting along', 'sich verstehen // iyi anlaşmak // slagati se', { ipa: '/ɡɛt əˈlɔŋ/', ex: ['I get along well with my sister.', 'Ich verstehe mich gut mit meiner Schwester. // Kız kardeşimle iyi anlaşırım. // Dobro se slažem sa sestrom.'], n: 'BrE: get on (well) with; pp BrE: got. // BrE: get on (well) with. // BrE: get on (well) with.' }),
        w('in common', 'phrase', 'gemeinsam // ortak // zajedničko', { ex: ['We have a lot in common.', 'Wir haben viel gemeinsam. // Birçok ortak noktamız var. // Imamo mnogo toga zajedničkog.'] }),
        w('outgoing', 'adjective', 'kontaktfreudig|gesellig // dışa dönük|sosyal // druželjubiv|otvoren', { ipa: '/ˈaʊtˌɡoʊɪŋ/', ant: ['shy'] }),
        w('similar', 'adjective', 'ähnlich // benzer // sličan', { ipa: '/ˈsɪmələr/', ex: ['My brother and I are very similar.', 'Mein Bruder und ich sind uns sehr ähnlich. // Erkek kardeşimle çok benzeriz. // Brat i ja smo jako slični.'], n: 'similar to: She is similar to her mom. // similar to: She is similar to her mom. // similar to: She is similar to her mom.' }),
        w('untidy', 'adjective', 'unordentlich // dağınık // neuredan', { ipa: '/ʌnˈtaɪdi/', ant: ['tidy'], ex: ['My room is untidy.', 'Mein Zimmer ist unordentlich. // Odam dağınık. // Moja soba je neuredna.'] }),
      ],
      r: 'messy tidy quiet',
      d: dl('Die neue Mitbewohnerin // Yeni ev arkadaşı // Nova cimerica', 'Tom und Sara treffen sich in einem Café. // Tom ve Sara bir kafede buluşuyor. // Tom i Sara se nalaze u kafiću.', [
        ['Tom', 'So, how is your new roommate?', 'Und, wie ist deine neue Mitbewohnerin? // Eee, yeni ev arkadaşın nasıl? // I, kakva je tvoja nova cimerica?'],
        ['Sara', "Mia? She's great! We get along really well.", 'Mia? Sie ist toll! Wir verstehen uns richtig gut. // Mia mı? Harika! Çok iyi anlaşıyoruz. // Mia? Super je! Odlično se slažemo.'],
        ['Tom', "What's she like?", 'Wie ist sie so? // Nasıl biri? // Kakva je?'],
        ['Sara', "She's very outgoing, so we often have friends over. And she's really funny.", 'Sie ist sehr kontaktfreudig, deshalb haben wir oft Freunde zu Besuch. Und sie ist richtig lustig. // Çok sosyal, bu yüzden sık sık arkadaşlarımız geliyor. Ve gerçekten çok komik. // Jako je druželjubiva, pa nam često dolaze prijatelji. I stvarno je zabavna.'],
        ['Tom', 'Do you have a lot in common?', 'Habt ihr viel gemeinsam? // Çok ortak noktanız var mı? // Imate li mnogo toga zajedničkog?'],
        ['Sara', 'Yes, we both love music and old movies. But she is a bit untidy.', 'Ja, wir lieben beide Musik und alte Filme. Aber sie ist ein bisschen unordentlich. // Evet, ikimiz de müziği ve eski filmleri seviyoruz. Ama biraz dağınık. // Da, obje volimo muziku i stare filmove. Ali malo je neuredna.'],
        ['Tom', 'Untidy? How untidy?', 'Unordentlich? Wie unordentlich? // Dağınık mı? Ne kadar dağınık? // Neuredna? Koliko neuredna?'],
        ['Sara', "Right now her clothes are on the sofa, the kitchen table and the bathroom floor!", 'Gerade liegen ihre Klamotten auf dem Sofa, dem Küchentisch und dem Badezimmerboden! // Şu anda kıyafetleri kanepede, mutfak masasında ve banyonun yerinde! // Trenutno joj je odjeća na kauču, kuhinjskom stolu i podu kupatila!'],
        ['Tom', "Ha! Well, nobody's perfect.", 'Ha! Na ja, niemand ist perfekt. // Ha! Eh, kimse mükemmel değildir. // Ha! Pa, niko nije savršen.'],
      ]),
      s: [
        s('We get along really well.', 'Wir verstehen uns richtig gut. // Çok iyi anlaşıyoruz. // Odlično se slažemo.', 'get along', { alt: ['We get on really well.'] }),
        s('We have a lot in common.', 'Wir haben viel gemeinsam. // Çok ortak noktamız var. // Imamo mnogo toga zajedničkog.', 'in common'),
        s("She's outgoing, so we often have friends over.", 'Sie ist kontaktfreudig, deshalb haben wir oft Freunde zu Besuch. // Sosyal biri, bu yüzden sık sık arkadaşlarımız gelir. // Druželjubiva je, pa nam često dolaze prijatelji.', 'outgoing', { alt: ['She is outgoing, so we often have friends over.'] }),
        s("Nobody's perfect.", 'Niemand ist perfekt. // Kimse mükemmel değildir. // Niko nije savršen.', "Nobody's", { alt: ['Nobody is perfect.'] }),
      ],
      x: [
        C('dialogue_comprehension', 'Warum hat Sara oft Freunde zu Besuch? // Sara\'nın evine neden sık sık arkadaş geliyor? // Zašto Sari često dolaze prijatelji?', ['Weil Mia sehr kontaktfreudig ist. // Mia çok sosyal olduğu için. // Zato što je Mia jako druželjubiva.', 'Weil Sara Geburtstag hat. // Sara\'nın doğum günü olduğu için. // Zato što Sara ima rođendan.', 'Weil Mia gern kocht. // Mia yemek yapmayı sevdiği için. // Zato što Mia voli kuhati.'], 0),
        C('dialogue_comprehension', 'Was ist das Problem mit Mia? // Mia ile ilgili sorun ne? // Šta je problem s Miom?', ['Sie ist unordentlich. // Dağınık. // Neuredna je.', 'Sie ist unhöflich. // Kaba. // Nepristojna je.', 'Sie ist zu laut. // Çok gürültücü. // Preglasna je.'], 0),
        C('synonym_selection', 'outgoing = ?', ['sociable', 'untidy', 'strict', 'similar'], 0),
        C('appropriate_response', "'Do you and your sister have a lot in common?'", ['Yes, we both love sports.', 'Yes, she has a lot of money.', 'No, she is common.', 'Yes, I do common.'], 0),
        R('roleplay', 'Ein Freund fragt dich nach deinem neuen Kollegen. // Bir arkadaşınız yeni iş arkadaşınızı soruyor. // Prijatelj vas pita o novom kolegi.', [
          ['Friend', "How's your new colleague?", 'Wie ist dein neuer Kollege? // Yeni iş arkadaşın nasıl? // Kakav je tvoj novi kolega?'],
          LT(["He's great. We get along really well.", 'He gets along. He is great.', 'He is along well.'], 0),
          ['Friend', "What's he like?", 'Wie ist er so? // Nasıl biri? // Kakav je?'],
          LT(["He's patient and very funny.", 'He likes pizza.', 'He is like tall.'], 0),
          ['Friend', 'Do you have anything in common?', 'Habt ihr etwas gemeinsam? // Ortak bir yanınız var mı? // Imate li nešto zajedničko?'],
          LT(['Yes, we both love soccer.', 'Yes, we are common.', 'No, I have it.'], 0),
        ]),
      ],
    },
    // ------------------------------------------------------------------ l04
    4: {
      kind: 'listening',
      title: "Who's who? // Wer ist wer? // Kim kimdir? // Ko je ko?",
      tt: "He's in his thirties and he's bald.",
      obj: ["Understand and give descriptions of people's appearance // Personenbeschreibungen verstehen und geben // İnsanların dış görünüşüyle ilgili tarifleri anlayın ve yapın // Razumijte i dajte opise izgleda ljudi"],
      i: 'Personen beschreiben: Alter, Größe, Haare, besondere Merkmale. // İnsanları tarif etmek: yaş, boy, saç, belirgin özellikler. // Opisivanje ljudi: godine, visina, kosa, posebni znakovi.',
      v: [
        w('bald', 'adjective', 'glatzköpfig|kahl // kel // ćelav', { ipa: '/bɔld/', ex: ['My uncle is bald.', 'Mein Onkel hat eine Glatze. // Amcam kel. // Moj ujak je ćelav.'] }),
        w('wavy', 'adjective', 'wellig // dalgalı // valovit', { ipa: '/ˈweɪvi/', ex: ['She has long wavy hair.', 'Sie hat lange, wellige Haare. // Uzun dalgalı saçları var. // Ima dugu valovitu kosu.'] }),
        w('in his thirties', 'phrase', 'in den Dreißigern // otuzlu yaşlarında // u tridesetim godinama', { id: 'in-his-thirties', ex: ['The man was in his thirties.', 'Der Mann war in den Dreißigern. // Adam otuzlu yaşlarındaydı. // Čovjek je imao tridesetak godina.'], n: 'Auch: in her twenties, in my forties … // Ayrıca: in her twenties, in my forties … // Također: in her twenties, in my forties …' }),
        w('medium height', 'phrase', 'mittelgroß // orta boylu // srednje visine', { id: 'medium-height' }),
        n('tattoo', 'Tattoo|Tätowierung // dövme // tetovaža', { ipa: '/tæˈtu/', ex: ['He has a tattoo on his arm.', 'Er hat ein Tattoo am Arm. // Kolunda dövme var. // Ima tetovažu na ruci.'] }),
        n('earring', 'Ohrring // küpe // naušnica', { ipa: '/ˈɪrˌrɪŋ/', ex: ['She is wearing silver earrings.', 'Sie trägt silberne Ohrringe. // Gümüş küpeler takıyor. // Nosi srebrne naušnice.'] }),
        vb('look like', 'looks like|looked like|looked like|looking like', 'aussehen wie|ähneln // benzemek // ličiti na', { id: 'look-like-resemble', ex: ['You look like your father.', 'Du siehst aus wie dein Vater. // Babana benziyorsun. // Ličiš na oca.'], n: "What does she look like? = Wie sieht sie aus? // What does she look like? = Neye benziyor / Nasıl görünüyor? // What does she look like? = Kako izgleda?" }),
      ],
      r: 'beard mustache curly blond tall slim',
      s: [
        s('What does your brother look like?', 'Wie sieht dein Bruder aus? // Erkek kardeşin neye benziyor? // Kako izgleda tvoj brat?', 'look like'),
        s("He's in his thirties and he's bald.", 'Er ist in den Dreißigern und hat eine Glatze. // Otuzlu yaşlarında ve kel. // Ima tridesetak godina i ćelav je.', 'in his thirties', { alt: ['He is in his thirties and he is bald.'] }),
        s('She has wavy brown hair and wears glasses.', 'Sie hat wellige braune Haare und trägt eine Brille. // Dalgalı kahverengi saçları var ve gözlük takıyor. // Ima valovitu smeđu kosu i nosi naočale.', 'wavy'),
        s("He's medium height, with a tattoo on his arm.", 'Er ist mittelgroß und hat ein Tattoo am Arm. // Orta boylu, kolunda bir dövme var. // Srednje je visine, s tetovažom na ruci.', 'medium height', { alt: ['He is medium height, with a tattoo on his arm.'] }),
      ],
      x: [
        C('listen_select', 'Hör zu. Wer ist das? // Dinleyin. Bu kim? // Slušajte. Ko je to?', ['A woman with wavy hair and earrings', 'A bald man with a beard', 'A tall man with a tattoo', 'A girl with short blond hair'], 0, { audio: "She's in her twenties. She has long wavy hair and she's wearing big earrings." }),
        M('listen_match', [['Mark', 'bald, with a beard // Glatze, Bart // kel, sakallı // ćelav, s bradom'], ['Lucy', 'long wavy hair // lange wellige Haare // uzun dalgalı saç // duga valovita kosa'], ['Jack', 'tall, with a tattoo // groß, mit Tattoo // uzun boylu, dövmeli // visok, s tetovažom']], { audio: 'Mark is in his fifties. He is bald and he has a gray beard. Lucy is young. She has long wavy hair. Jack is very tall and he has a tattoo on his arm.', ins: 'Hör zu und ordne zu. // Dinleyin ve eşleştirin. // Slušajte i spojite.' }),
        I('dictation', 'Diktat: Hör zu und schreibe. // Dikte: Dinleyin ve yazın. // Diktat: Slušajte i pišite.', ['What does your sister look like?'], { audio: 'What does your sister look like?' }),
        Z('listen_complete', "He's in his ___. He's ___ height and he has a ___ on his arm.", [['forties'], ['medium'], ['tattoo']], 'Er ist in den Vierzigern. Er ist mittelgroß und hat ein Tattoo am Arm. // Kırklı yaşlarında. Orta boylu ve kolunda dövme var. // Ima četrdesetak godina. Srednje je visine i ima tetovažu na ruci.', { audio: "He's in his forties. He's medium height and he has a tattoo on his arm." }),
        C('correct_sentence_selection', "Du fragst nach dem Aussehen. // Dış görünüşü soruyorsunuz. // Pitate za izgled.", ['What does she look like?', "What's she like?", 'How does she look like?', 'What does she like?'], 0, { expl: "Aussehen: What does she look like? (ohne how). Charakter: What's she like? // Görünüş: What does she look like? (how olmadan). Kişilik: What's she like? // Izgled: What does she look like? (bez how). Karakter: What's she like?" }),
        P('answer_spoken_question', { q: 'What does your best friend look like?', model: "She's in her thirties. She's medium height and she has short dark hair." }),
      ],
    },
    // ------------------------------------------------------------------ l05
    5: {
      kind: 'grammar',
      title: 'Usually vs. right now // Normalerweise vs. gerade // Genellikle ve şu anda // Obično i trenutno',
      tt: "He usually works in an office, but this week he's working from home.",
      obj: ['Use the present simple for habits and the present continuous for now and temporary situations // Present Simple für Gewohnheiten und Present Continuous für jetzt und vorübergehende Situationen verwenden // Alışkanlıklar için present simple, şimdi ve geçici durumlar için present continuous kullanın // Koristite present simple za navike, a present continuous za sada i privremene situacije'],
      gt: ['en-g-present-simple', 'en-g-present-continuous'],
      i: 'Wiederholung aus A1: Was jemand normalerweise macht – und was gerade anders ist. // A1 tekrarı: Birinin genelde ne yaptığı – ve şu anda neyin farklı olduğu. // Ponavljanje iz A1: šta neko obično radi – i šta je trenutno drugačije.',
      v: [
        w('normally', 'adverb', 'normalerweise // normalde // obično|normalno', { ipa: '/ˈnɔrməli/', syn: ['usually'] }),
        w('currently', 'adverb', 'zurzeit|derzeit // şu anda|halihazırda // trenutno', { ipa: '/ˈkɝrəntli/', ex: ["She's currently living with her parents.", 'Sie wohnt zurzeit bei ihren Eltern. // Şu anda ailesinin yanında yaşıyor. // Trenutno živi kod roditelja.'], n: "Falscher Freund: currently ≠ 'eventuell'. // currently = şu sıralar. // currently = trenutno (ne 'kurentno')." }),
        vb('stay with', 'stays with|stayed with|stayed with|staying with', 'wohnen bei|zu Besuch sein bei // -de/-da kalmak // boraviti kod|biti kod', { ex: ["I'm staying with my aunt this month.", 'Ich wohne diesen Monat bei meiner Tante. // Bu ay teyzemde kalıyorum. // Ovaj mjesec sam kod tetke.'] }),
        w('this week', 'phrase', 'diese Woche // bu hafta // ove sedmice', { id: 'this-week' }),
        vb('look after', 'looks after|looked after|looked after|looking after', 'sich kümmern um|aufpassen auf // bakmak|ilgilenmek // brinuti se o|čuvati', { ex: ["I'm looking after my sister's kids today.", 'Ich passe heute auf die Kinder meiner Schwester auf. // Bugün ablamın çocuklarına bakıyorum. // Danas čuvam sestrinu djecu.'], n: 'AmE auch: take care of. // AmE: take care of da kullanılır. // AmE također: take care of.' }),
      ],
      r: 'usually right-now at-the-moment these-days',
      s: [
        s("He usually works in an office, but this week he's working from home.", 'Er arbeitet normalerweise im Büro, aber diese Woche arbeitet er von zu Hause aus. // Genellikle ofiste çalışır ama bu hafta evden çalışıyor. // Obično radi u kancelariji, ali ove sedmice radi od kuće.', "he's working", { alt: ['He usually works in an office, but this week he is working from home.'] }),
        s("I normally take the bus, but today I'm walking.", 'Normalerweise nehme ich den Bus, aber heute gehe ich zu Fuß. // Normalde otobüse binerim ama bugün yürüyorum. // Obično idem autobusom, ali danas pješačim.', 'normally', { alt: ['I normally take the bus, but today I am walking.'] }),
        s("Emma is currently staying with her cousin in Boston.", 'Emma wohnt zurzeit bei ihrer Cousine in Boston. // Emma şu anda Boston\'da kuzeninin yanında kalıyor. // Emma trenutno boravi kod rođake u Bostonu.', 'currently'),
        s('My mom looks after my son on Mondays.', 'Meine Mutter passt montags auf meinen Sohn auf. // Annem pazartesileri oğluma bakıyor. // Mama ponedjeljkom čuva mog sina.', 'looks after'),
        s('Why are you wearing a suit? You never wear suits!', 'Warum trägst du einen Anzug? Du trägst nie Anzüge! // Neden takım elbise giyiyorsun? Hiç takım elbise giymezsin! // Zašto nosiš odijelo? Nikad ne nosiš odijela!', 'are you wearing', { alt: ["Why're you wearing a suit? You never wear suits!"] }),
      ],
      g: ['en-g-present-continuous', "Present Simple (I work, she works): Gewohnheiten, Routinen, Fakten – oft mit usually, normally, always, every day. Present Continuous (I'm working): jetzt in diesem Moment ODER vorübergehend (this week, currently, these days). Im Deutschen gibt es diesen Unterschied nicht: 'Ich arbeite' kann beides heißen. Verben wie like, know, want, need stehen fast nie im Continuous: I know him (nicht: I'm knowing him). // Present Simple (I work, she works): alışkanlıklar, rutinler, gerçekler – genelde usually, normally, always, every day ile. Present Continuous (I'm working): şu an ya da geçici durum (this week, currently, these days). Türkçede 'çalışırım' ve 'çalışıyorum' farkına benzer. like, know, want, need gibi fiiller neredeyse hiç -ing almaz: I know him (I'm knowing him değil). // Present Simple (I work, she works): navike, rutine, činjenice – često uz usually, normally, always, every day. Present Continuous (I'm working): sada u ovom trenutku ILI privremeno (this week, currently, these days). U bosanskom 'radim' može značiti oboje. Glagoli like, know, want, need gotovo nikad nisu u continuousu: I know him (ne: I'm knowing him).",
        [["She normally drives to work, but her car is broken, so she's taking the train this week.", 'Normalerweise fährt sie mit dem Auto zur Arbeit, aber ihr Auto ist kaputt, deshalb nimmt sie diese Woche den Zug. // Normalde işe arabayla gider ama arabası bozuk, bu yüzden bu hafta trene biniyor. // Obično ide autom na posao, ali auto joj je pokvaren, pa ove sedmice ide vozom.']]],
      x: [
        C('tense_selection', 'Look! Ben ___ a funny hat.', ['is wearing', 'wears', 'wear', 'wearing'], 0, { expl: 'Look! → jetzt → Present Continuous. // Look! → şimdi → Present Continuous. // Look! → sada → Present Continuous.' }),
        C('tense_selection', 'My grandmother ___ to church every Sunday.', ['goes', 'is going', 'go', 'going'], 0),
        Z('verb_conjugation', 'Mark ___ (live) in Chicago, but at the moment he ___ (stay) with friends in Miami. He ___ (not / like) the cold!', [['lives'], ["'s staying/is staying"], ["doesn't like/does not like"]], 'Mark wohnt in Chicago, aber im Moment wohnt er bei Freunden in Miami. Er mag die Kälte nicht! // Mark Chicago\'da yaşıyor ama şu anda Miami\'de arkadaşlarının yanında kalıyor. Soğuğu sevmiyor! // Mark živi u Chicagu, ali trenutno je kod prijatelja u Miamiju. Ne voli hladnoću!'),
        I('grammar_correction', "Korrigiere: I'm knowing your sister. // Düzeltin: I'm knowing your sister. // Ispravite: I'm knowing your sister.", ['I know your sister.'], { expl: 'know steht nicht im Continuous. // know -ing almaz. // know ne ide u continuous.' }),
        K('word_categorization', [['Present Simple', ['every day', 'usually', 'on Mondays', 'never']], ['Present Continuous', ['right now', 'this week', 'at the moment', 'currently']]], { ins: 'Welche Zeitangabe passt meist zu welcher Zeitform? // Hangi zaman ifadesi genelde hangi zamanla kullanılır? // Koji izraz obično ide uz koje vrijeme?' }),
        C('reverse_translation', 'Ich passe diese Woche auf die Katze meiner Nachbarin auf. // Bu hafta komşumun kedisine bakıyorum. // Ove sedmice čuvam komšiničinu mačku.', ["I'm looking after my neighbor's cat this week.", "I look after my neighbor's cat this week.", "I'm looking for my neighbor's cat this week.", "I'm looking at my neighbor's cat this week."], 0),
      ],
    },
    // ------------------------------------------------------------------ l06
    6: {
      kind: 'reading',
      title: 'My grandmother, my hero // Meine Großmutter, meine Heldin // Anneannem, kahramanım // Moja nana, moja heroina',
      tt: "I'm very proud of her.",
      obj: ['Understand a personal text about a family member // Einen persönlichen Text über ein Familienmitglied verstehen // Bir aile üyesi hakkındaki kişisel bir metni anlayın // Razumijte lični tekst o članu porodice'],
      i: 'Adam hat für einen Schreibwettbewerb über seine Großmutter geschrieben. // Adam bir yazı yarışması için büyükannesi hakkında yazdı. // Adam je za takmičenje u pisanju napisao tekst o svojoj nani.',
      v: [
        w('proud', 'adjective', 'stolz // gururlu // ponosan', { ipa: '/praʊd/', ex: ["I'm proud of you!", 'Ich bin stolz auf dich! // Seninle gurur duyuyorum! // Ponosan sam na tebe!'], n: 'proud OF (nicht: on). // proud OF (on değil). // proud OF (ne: on).' }),
        w('wise', 'adjective', 'weise|klug // bilge // mudar', { ipa: '/waɪz/' }),
        w('retired', 'adjective', 'im Ruhestand|pensioniert // emekli // penzionisan|u penziji', { ipa: '/rɪˈtaɪɚd/', ex: ['My father is retired now.', 'Mein Vater ist jetzt in Rente. // Babam artık emekli. // Moj otac je sada u penziji.'] }),
        vb('raise', 'raises|raised|raised|raising', 'großziehen|aufziehen // büyütmek|yetiştirmek // odgajati|podizati', { id: 'raise-children', ipa: '/reɪz/', ex: ['She raised four children alone.', 'Sie hat vier Kinder allein großgezogen. // Dört çocuğu tek başına büyüttü. // Sama je odgojila četvero djece.'] }),
        n('neighborhood', 'Nachbarschaft|Viertel // mahalle // komšiluk|naselje', { ipa: '/ˈneɪbɚˌhʊd/', n: 'BrE: neighbourhood. // BrE: neighbourhood. // BrE: neighbourhood.' }),
        n('advice', 'Rat|Ratschlag // tavsiye|öğüt // savjet', { ipa: '/ədˈvaɪs/', ex: ['She always gives good advice.', 'Sie gibt immer gute Ratschläge. // Her zaman iyi tavsiyeler verir. // Uvijek daje dobre savjete.'], n: 'Unzählbar: some advice, a piece of advice (nicht: an advice, advices). // Sayılamaz: some advice, a piece of advice (an advice değil). // Nebrojivo: some advice, a piece of advice (ne: an advice).' }),
      ],
      r: 'grandmother kind patient generous',
      rd: rd('My grandmother, my hero', 'story', `
My grandmother Rose is 84 years old. She lives in a small house in an old neighborhood in Philadelphia, and I visit her every Sunday.

Grandma Rose was a nurse for forty years. She is retired now, but she is never bored. She works in the garden every morning, and on Tuesdays she helps at the library because she loves books. This month she is also learning to use a tablet, so she often calls me with questions!

My grandfather died when my mom was six, so Grandma raised three children alone. She worked at night and looked after the kids during the day. Life was not easy, but she was always cheerful.

What is she like? She is patient, generous and very wise. When I have a problem, I go to her house. She makes tea, she listens, and then she gives me advice. Her advice is usually short: "Be honest, work hard and be kind."

I am proud of my grandmother. She is my hero.
`, [['nurse', 'Krankenschwester|Pfleger(in) // hemşire // medicinska sestra|medicinski tehničar'], ['died', 'starb // öldü // umro je'], ['alone', 'allein // tek başına|yalnız // sam(a)'], ['during the day', 'tagsüber // gündüz // tokom dana'], ['tablet', 'Tablet // tablet // tablet']], [
        q('main_idea', 'Worum geht es im Text? // Metin ne hakkında? // O čemu je tekst?', ['Warum Adam seine Großmutter bewundert // Adam\'ın büyükannesine neden hayran olduğu // Zašto se Adam divi svojoj nani', 'Wie man Krankenschwester wird // Nasıl hemşire olunur // Kako postati medicinska sestra', 'Ein Garten in Philadelphia // Philadelphia\'da bir bahçe // Bašta u Philadelphiji'], 0),
        TF('Grandma Rose still works as a nurse.', false, "'She is retired now.' // 'She is retired now.' // 'She is retired now.'"),
        q('specific_information', 'Was macht Rose dienstags? // Rose salı günleri ne yapıyor? // Šta Rose radi utorkom?', ['Sie hilft in der Bibliothek. // Kütüphanede yardım ediyor. // Pomaže u biblioteci.', 'Sie arbeitet im Garten. // Bahçede çalışıyor. // Radi u bašti.', 'Sie besucht Adam. // Adam\'ı ziyaret ediyor. // Posjećuje Adama.'], 0),
        q('mc_comprehension', 'Warum ruft Rose Adam diesen Monat oft an? // Rose bu ay Adam\'ı neden sık sık arıyor? // Zašto Rose ovaj mjesec često zove Adama?', ['Sie lernt, ein Tablet zu benutzen. // Tablet kullanmayı öğreniyor. // Uči koristiti tablet.', 'Sie ist krank. // Hasta. // Bolesna je.', 'Sie langweilt sich. // Canı sıkılıyor. // Dosadno joj je.'], 0),
        q('contextual_vocabulary', "'Grandma raised three children alone.' raised = ?", ['großgezogen // büyüttü // odgojila', 'gehoben // kaldırdı // podigla (ruku)', 'gekauft // satın aldı // kupila'], 0),
        TF("Rose's advice is usually very long.", false, "'Her advice is usually short.' // 'Her advice is usually short.' // 'Her advice is usually short.'"),
      ], { translation: "Meine Großmutter Rose ist 84 Jahre alt. Sie wohnt in einem kleinen Haus in einem alten Viertel in Philadelphia, und ich besuche sie jeden Sonntag. Oma Rose war vierzig Jahre lang Krankenschwester. Jetzt ist sie in Rente, aber sie langweilt sich nie. Jeden Morgen arbeitet sie im Garten, und dienstags hilft sie in der Bibliothek, weil sie Bücher liebt. Diesen Monat lernt sie außerdem, ein Tablet zu benutzen, deshalb ruft sie mich oft mit Fragen an! Mein Großvater starb, als meine Mutter sechs war, also hat Oma drei Kinder allein großgezogen. Sie arbeitete nachts und kümmerte sich tagsüber um die Kinder. Das Leben war nicht leicht, aber sie war immer fröhlich. Wie ist sie? Sie ist geduldig, großzügig und sehr weise. Wenn ich ein Problem habe, gehe ich zu ihr. Sie macht Tee, sie hört zu und dann gibt sie mir einen Rat. Ihr Rat ist meistens kurz: „Sei ehrlich, arbeite hart und sei freundlich.“ Ich bin stolz auf meine Großmutter. Sie ist meine Heldin. // Büyükannem Rose 84 yaşında. Philadelphia'da eski bir mahallede küçük bir evde yaşıyor ve onu her pazar ziyaret ediyorum. Rose nine kırk yıl hemşirelik yaptı. Artık emekli ama hiç canı sıkılmıyor. Her sabah bahçede çalışıyor, salı günleri de kitapları çok sevdiği için kütüphanede yardım ediyor. Bu ay ayrıca tablet kullanmayı öğreniyor, bu yüzden sık sık beni sorularla arıyor! Dedem, annem altı yaşındayken öldü, bu yüzden ninem üç çocuğu tek başına büyüttü. Geceleri çalıştı, gündüzleri çocuklara baktı. Hayat kolay değildi ama o hep neşeliydi. Nasıl biri mi? Sabırlı, cömert ve çok bilge. Bir sorunum olduğunda onun evine giderim. Çay yapar, dinler, sonra bana tavsiye verir. Tavsiyesi genelde kısadır: \"Dürüst ol, çok çalış ve iyi kalpli ol.\" Büyükannemle gurur duyuyorum. O benim kahramanım. // Moja nana Rose ima 84 godine. Živi u maloj kući u starom naselju u Philadelphiji i posjećujem je svake nedjelje. Nana Rose je četrdeset godina bila medicinska sestra. Sada je u penziji, ali joj nikad nije dosadno. Svako jutro radi u bašti, a utorkom pomaže u biblioteci jer voli knjige. Ovaj mjesec uči i kako koristiti tablet, pa me često zove s pitanjima! Moj djed je umro kad je mama imala šest godina, pa je nana sama odgojila troje djece. Radila je noću, a danju se brinula o djeci. Život nije bio lak, ali ona je uvijek bila vedra. Kakva je? Strpljiva je, darežljiva i jako mudra. Kad imam problem, idem k njoj. Skuha čaj, sluša i onda mi da savjet. Njen savjet je obično kratak: \"Budi iskren, vrijedno radi i budi dobar.\" Ponosan sam na svoju nanu. Ona je moja heroina." }),
      s: [
        s("I'm proud of my grandmother.", 'Ich bin stolz auf meine Großmutter. // Büyükannemle gurur duyuyorum. // Ponosan sam na svoju nanu.', 'proud', { alt: ['I am proud of my grandmother.'] }),
        s('She raised three children alone.', 'Sie hat drei Kinder allein großgezogen. // Üç çocuğu tek başına büyüttü. // Sama je odgojila troje djece.', 'raised'),
        s('She always gives me good advice.', 'Sie gibt mir immer gute Ratschläge. // Bana her zaman iyi tavsiyeler verir. // Uvijek mi daje dobre savjete.', 'advice'),
      ],
      x: [
        M('match_headings', [['Paragraph 1', 'Who and where // Wer und wo // Kim ve nerede // Ko i gdje'], ['Paragraph 2', 'Her life today // Ihr Leben heute // Bugünkü hayatı // Njen život danas'], ['Paragraph 3', 'A difficult time // Eine schwere Zeit // Zor bir dönem // Teško vrijeme'], ['Paragraph 4', 'Her personality // Ihr Charakter // Kişiliği // Njen karakter']], { ins: 'Welche Überschrift passt zu welchem Absatz? // Hangi başlık hangi paragrafa uyuyor? // Koji naslov odgovara kojem pasusu?' }),
        I('grammar_correction', 'Korrigiere: She gave me an advice. // Düzeltin: She gave me an advice. // Ispravite: She gave me an advice.', ['She gave me some advice.', 'She gave me advice.', 'She gave me a piece of advice.'], { expl: 'advice ist unzählbar. // advice sayılamaz. // advice je nebrojivo.' }),
        W('summarization', 'Fasse den Text in 2–3 englischen Sätzen zusammen. // Metni 2–3 İngilizce cümleyle özetleyin. // Sažmite tekst u 2–3 rečenice na engleskom.', 20, 50, ['task', 'grammar', 'vocabulary'], "Adam's grandmother Rose is 84 and retired. She raised three children alone and she is patient, generous and wise, so Adam is very proud of her.", ['Ich nenne, wer Rose ist. // Rose\'un kim olduğunu söylüyorum. // Navodim ko je Rose.', 'Ich erwähne ihr Leben oder ihren Charakter. // Hayatından ya da kişiliğinden bahsediyorum. // Spominjem njen život ili karakter.', 'Ich verbinde Sätze mit and, but, so oder because. // Cümleleri and, but, so ya da because ile bağlıyorum. // Povezujem rečenice sa and, but, so ili because.']),
      ],
    },
    // ------------------------------------------------------------------ l07
    7: {
      kind: 'writing',
      title: 'An email about a friend // Eine E-Mail über einen Freund // Bir arkadaş hakkında e-posta // E-mail o prijatelju',
      tt: "I'd like you to meet my friend Sam.",
      obj: ['Write an informal email introducing a friend // Eine informelle E-Mail schreiben, in der man einen Freund vorstellt // Bir arkadaşı tanıtan samimi bir e-posta yazın // Napišite neformalan e-mail u kojem predstavljate prijatelja'],
      i: 'Du stellst einer Freundin per E-Mail jemanden vor. // Bir arkadaşınıza e-postayla birini tanıtıyorsunuz. // Prijateljici e-mailom predstavljate nekoga.',
      v: [
        vb('introduce', 'introduces|introduced|introduced|introducing', 'vorstellen (jemanden) // tanıştırmak|tanıtmak // predstaviti|upoznati', { ipa: '/ˌɪntrəˈdus/', ex: ['Can I introduce my friend Sam?', 'Darf ich meinen Freund Sam vorstellen? // Arkadaşım Sam\'i tanıştırabilir miyim? // Mogu li vam predstaviti prijatelja Sama?'] }),
        vb('get to know', 'gets to know|got to know|gotten to know|getting to know', 'kennenlernen // tanımak (zamanla) // upoznati (bolje)', { ex: ["I'd like to get to know your family.", 'Ich würde deine Familie gern kennenlernen. // Aileni tanımak isterim. // Volio bih bolje upoznati tvoju porodicu.'] }),
        w('each other', 'pronoun', 'einander|sich // birbirini // jedno drugo|se', { ex: ['We have known each other for years.', 'Wir kennen uns seit Jahren. // Birbirimizi yıllardır tanıyoruz. // Poznajemo se godinama.'] }),
        n('message', 'Nachricht // mesaj // poruka', { ipa: '/ˈmɛsɪdʒ/' }),
        w('by the way', 'phrase', 'übrigens // bu arada // usput|inače', { reg: 'informal' }),
        w('anyway', 'adverb', 'jedenfalls|wie auch immer // neyse // u svakom slučaju|elem', { ipa: '/ˈɛniˌweɪ/', reg: 'informal' }),
      ],
      r: 'friendly funny',
      s: [
        s("I'd like you to meet my friend Sam.", 'Ich möchte dir meinen Freund Sam vorstellen. // Seni arkadaşım Sam ile tanıştırmak istiyorum. // Želim te upoznati sa svojim prijateljem Samom.', 'meet', { alt: ['I would like you to meet my friend Sam.'] }),
        s("You two have a lot in common, so I'm sure you'll get along.", 'Ihr zwei habt viel gemeinsam, deshalb bin ich sicher, dass ihr euch versteht. // İkinizin çok ortak noktası var, bu yüzden anlaşacağınızdan eminim. // Vas dvoje imate mnogo toga zajedničkog, pa sam siguran da ćete se slagati.', 'in common', { alt: ['You two have a lot in common, so I am sure you will get along.'] }),
        s('By the way, he speaks a little German.', 'Übrigens spricht er ein bisschen Deutsch. // Bu arada, biraz Almanca konuşuyor. // Inače, on govori malo njemački.', 'By the way'),
        s('Anyway, I hope you can get to know each other soon.', 'Jedenfalls hoffe ich, dass ihr euch bald kennenlernt. // Neyse, umarım yakında birbirinizi tanırsınız. // U svakom slučaju, nadam se da ćete se uskoro upoznati.', 'each other'),
      ],
      x: [
        O('sentence_ordering', 'Bring die E-Mail in die richtige Reihenfolge. // E-postayı sıraya koyun. // Poredajte e-mail.', ['Hi Lucy,', 'How are you? I hope the new job is going well.', "I'd like to introduce my friend Sam. He is moving to Seattle next month.", "He's outgoing and funny, and he loves hiking, like you!", 'Can I give him your email address?', 'Love, Emma'], { unit: 'sentence' }),
        C('scenario_decision', 'Du schreibst einer guten Freundin. Welcher Schluss passt? // Yakın bir arkadaşınıza yazıyorsunuz. Hangi kapanış uygun? // Pišete dobroj prijateljici. Koji završetak odgovara?', ['Love, Emma', 'Yours faithfully, Emma Smith', 'Dear Sir or Madam', 'To whom it may concern'], 0, { expl: 'Love / Best / Take care = informell. Yours faithfully = sehr formell. // Love / Best / Take care = samimi. Yours faithfully = çok resmi. // Love / Best / Take care = neformalno. Yours faithfully = vrlo formalno.' }),
        W('text_correction', 'Korrigiere die 4 Fehler in der Nachricht. // Mesajdaki 4 hatayı düzeltin. // Ispravite 4 greške u poruci.', 15, 60, ['grammar', 'spelling'], "Hi Ben! My friend Sara is in town this week. She's very friendly and she loves music, so I think you will like her. Can we all meet on Friday?", ['he → she (Sara) // he → she (Sara) // he → she (Sara)', 'love → loves // love → loves // love → loves', 'because → so // because → so // because → so', 'Can we all to meet → Can we all meet // Can we all to meet → Can we all meet // Can we all to meet → Can we all meet'], { source: "Hi Ben! My friend Sara is in town this week. He's very friendly and she love music, because I think you will like her. Can we all to meet on Friday?" }),
        W('informal_email', 'Schreib einer Freundin / einem Freund eine E-Mail und stell eine andere Person vor (Name, Aussehen, Charakter, Hobbys, warum sie sich treffen sollten). Benutze and, but, so und because. // Bir arkadaşınıza e-posta yazın ve başka birini tanıtın (adı, görünüşü, kişiliği, hobileri, neden tanışmaları gerektiği). and, but, so ve because kullanın. // Napišite e-mail prijatelju/prijateljici i predstavite drugu osobu (ime, izgled, karakter, hobiji, zašto bi se trebali upoznati). Koristite and, but, so i because.', 60, 110, ['task', 'grammar', 'vocabulary', 'coherence'], "Hi Lucy,\n\nHow are you? I hope the new job is going well.\n\nI'd like to introduce my friend Sam. He's moving to Seattle next month because he has a new job there. Sam is in his thirties, he's tall and he has short dark hair. He's outgoing and very funny, but he's also a good listener. He loves hiking and cooking, so I think you two have a lot in common.\n\nCan I give him your email address? I'm sure you'll get along.\n\nLove,\nEmma", ['Ich habe eine passende Anrede und einen informellen Schluss. // Uygun bir hitap ve samimi bir kapanış kullandım. // Imam odgovarajući pozdrav i neformalan završetak.', 'Ich beschreibe Aussehen und Charakter. // Görünüşü ve kişiliği anlatıyorum. // Opisujem izgled i karakter.', 'Ich benutze and, but, so und because. // and, but, so ve because kullanıyorum. // Koristim and, but, so i because.', 'Ich sage, warum sie sich treffen sollten. // Neden tanışmaları gerektiğini söylüyorum. // Kažem zašto bi se trebali upoznati.']),
      ],
    },
    // ------------------------------------------------------------------ l08
    8: {
      kind: 'review',
      title: 'Review: People in my life // Wiederholung: Menschen in meinem Leben // Tekrar: Hayatımdaki insanlar // Ponavljanje: Ljudi u mom životu',
      tt: "She's patient, so the kids love her.",
      obj: ['Review describing people and linking words // Personenbeschreibung und Bindewörter wiederholen // İnsanları tarif etmeyi ve bağlaçları tekrar edin // Ponovite opisivanje ljudi i veznike'],
      gt: ['en-g-linking-words-basic', 'en-g-present-continuous'],
      i: 'Zeit für eine Wiederholung des Kapitels. // Bölümü tekrar etme zamanı. // Vrijeme je za ponavljanje poglavlja.',
      v: [
        w('easygoing', 'adjective', 'locker|unkompliziert // rahat|uysal // opušten|lagodan', { ipa: '/ˌiziˈɡoʊɪŋ/', reg: 'informal', ex: ["My dad is very easygoing. He never gets angry.", 'Mein Vater ist sehr locker. Er wird nie wütend. // Babam çok rahat biridir. Asla sinirlenmez. // Moj tata je jako opušten. Nikad se ne naljuti.'] }),
        w('reliable', 'adjective', 'zuverlässig // güvenilir // pouzdan', { ipa: '/rɪˈlaɪəbəl/', ex: ['Jack is reliable. He always does what he says.', 'Jack ist zuverlässig. Er macht immer, was er sagt. // Jack güvenilirdir. Söylediğini her zaman yapar. // Jack je pouzdan. Uvijek uradi ono što kaže.'] }),
      ],
      r: 'hard-working honest generous patient polite rude confident cheerful roommate get-along in-common outgoing untidy bald wavy look-like-resemble proud wise advice because so-result',
      s: [
        s("She's patient, so the kids love her.", 'Sie ist geduldig, deshalb lieben die Kinder sie. // Sabırlı, bu yüzden çocuklar onu çok seviyor. // Strpljiva je, pa je djeca vole.', 'so', { alt: ['She is patient, so the kids love her.'] }),
        s("He looks like his mom, but he's very different from her.", 'Er sieht aus wie seine Mutter, aber er ist ganz anders als sie. // Annesine benziyor ama ondan çok farklı. // Liči na mamu, ali je potpuno drugačiji od nje.', 'looks like', { alt: ['He looks like his mom, but he is very different from her.', 'He looks like his mum, but he is very different from her.'] }),
        s("I trust Jack because he's reliable.", 'Ich vertraue Jack, weil er zuverlässig ist. // Jack\'e güveniyorum çünkü güvenilir biri. // Vjerujem Jacku jer je pouzdan.', 'reliable', { alt: ['I trust Jack because he is reliable.'] }),
        s("Lisa is usually shy, but tonight she's talking to everyone.", 'Lisa ist normalerweise schüchtern, aber heute Abend redet sie mit allen. // Lisa genelde utangaçtır ama bu akşam herkesle konuşuyor. // Lisa je obično stidljiva, ali večeras razgovara sa svima.', 'usually', { alt: ['Lisa is usually shy, but tonight she is talking to everyone.'] }),
        s('Are you more easygoing or more strict with your kids?', 'Bist du mit deinen Kindern eher locker oder eher streng? // Çocuklarınıza karşı daha mı rahatsınız, daha mı katı? // Jesi li s djecom više opušten ili više strog?', 'easygoing'),
      ],
      x: [
        K('word_categorization', [['personality // Charakter // kişilik // karakter', ['honest', 'generous', 'rude', 'reliable', 'easygoing']], ['appearance // Aussehen // görünüş // izgled', ['bald', 'wavy hair', 'in his thirties', 'medium height', 'a tattoo']]], { ins: 'Charakter oder Aussehen? // Kişilik mi, görünüş mü? // Karakter ili izgled?' }),
        Z('multiple_blanks', "My cousin Sam ___ (live) in Texas, but this month he ___ (stay) with us. He's tall ___ bald, and he ___ like my uncle. He's very easygoing, ___ everybody likes him.", [['lives'], ["'s staying/is staying"], ['and', ['and', 'or', 'because']], ['looks'], ['so', ['so', 'because', 'but']]], 'Mein Cousin Sam wohnt in Texas, aber diesen Monat wohnt er bei uns. Er ist groß und hat eine Glatze, und er sieht aus wie mein Onkel. Er ist sehr locker, deshalb mögen ihn alle. // Kuzenim Sam Teksas\'ta yaşıyor ama bu ay bizde kalıyor. Uzun boylu ve kel, dayıma benziyor. Çok rahat biri, bu yüzden herkes onu seviyor. // Moj rođak Sam živi u Teksasu, ali ovaj mjesec je kod nas. Visok je i ćelav i liči na mog ujaka. Jako je opušten, pa ga svi vole.'),
        C('correct_sentence_selection', 'Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ["I'm proud of my sister because she works hard.", "I'm proud on my sister because she works hard.", 'I proud of my sister because she works hard.', "I'm proud of my sister because she hard works."], 0),
        C('antonym_selection', 'reliable ↔ ?', ['unreliable', 'untidy', 'impolite', 'unhappy'], 0),
        I('translate_sentence', 'Übersetze: Wir verstehen uns gut, weil wir viel gemeinsam haben. // Çevirin: Çok ortak noktamız olduğu için iyi anlaşıyoruz. // Prevedite: Dobro se slažemo jer imamo mnogo toga zajedničkog.', ['We get along well because we have a lot in common.', 'We get on well because we have a lot in common.', 'We get along well because we have lots in common.']),
        P('spoken_dialogue', { text: "A: What's your best friend like? B: She's honest and really funny, but she's a bit untidy." }, { ins: 'Lies beide Rollen laut. // Her iki rolü de sesli okuyun. // Pročitajte obje uloge naglas.' }),
        R('free_conversation', 'Sprich über eine Person, die dir wichtig ist: Wer ist sie, wie sieht sie aus, wie ist sie, was macht sie gerade? // Sizin için önemli biri hakkında konuşun: Kim, neye benziyor, nasıl biri, şu sıralar ne yapıyor? // Govorite o osobi koja vam je važna: ko je, kako izgleda, kakva je, šta trenutno radi?', [
          ['Partner', 'Tell me about someone important in your life.', 'Erzähl mir von einer wichtigen Person in deinem Leben. // Bana hayatındaki önemli birinden bahset. // Pričaj mi o nekom važnom u tvom životu.'],
          LT(null, null, 'You', "My aunt Nina is very important to me. She's in her fifties and she has short gray hair."),
          ['Partner', "What's she like?", 'Wie ist sie so? // Nasıl biri? // Kakva je?'],
          LT(null, null, 'You', "She's generous and wise, so I often ask her for advice."),
          ['Partner', "What's she doing these days?", 'Was macht sie zurzeit? // Bu aralar ne yapıyor? // Šta radi ovih dana?'],
          LT(null, null, 'You', "She's learning Spanish because she wants to travel to Mexico."),
        ]),
        W('description', 'Beschreibe eine Person, die du gut kennst (70–110 Wörter): Aussehen, Charakter, was sie normalerweise macht und was sie zurzeit macht. Benutze mindestens drei Bindewörter. // İyi tanıdığınız birini anlatın (70–110 kelime): görünüşü, kişiliği, genelde ne yaptığı ve şu sıralar ne yaptığı. En az üç bağlaç kullanın. // Opišite osobu koju dobro poznajete (70–110 riječi): izgled, karakter, šta obično radi i šta trenutno radi. Koristite najmanje tri veznika.', 70, 110, ['task', 'grammar', 'vocabulary', 'coherence'], "My best friend is called David. He's in his thirties, he's medium height and he has curly black hair and a beard. David is honest, reliable and very funny, so everybody likes him. He's a nurse and he usually works at night, but this month he's working days because he's studying in the evenings. He's a bit untidy, but he's always there when I need help. We have a lot in common: we both love soccer and old movies. I'm lucky because he's my friend.", ['Ich beschreibe Aussehen UND Charakter. // Görünüşü VE kişiliği anlatıyorum. // Opisujem izgled I karakter.', 'Ich benutze Present Simple und Present Continuous richtig. // Present simple ve present continuous\'ı doğru kullanıyorum. // Pravilno koristim present simple i present continuous.', 'Ich benutze mindestens drei Bindewörter (and, but, so, because, or). // En az üç bağlaç kullanıyorum (and, but, so, because, or). // Koristim najmanje tri veznika (and, but, so, because, or).']),
      ],
    },
  },
};
