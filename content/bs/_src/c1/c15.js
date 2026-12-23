// C1 c15 Identitet – Identity and belonging: abstract nouns, advanced concession. Balanced, self-identification-centred.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Vocabulary of identity: belonging, multiple identity, majority/minority, civic vs. ethnic. // Wortschatz zur Identität. // Kimlik kelimeleri.',
    r: 'pripadnost porijeklo identitet korijen zavicaj domovina stereotip integracija',
    v: [
      v('višestruki identitet', 'phrase', 'multiple identity // die multiple Identität // çoklu kimlik'),
      n('manjina', 'f', 'manjine', 'minority // die Minderheit // azınlık'),
      n('većina', 'f', null, 'majority // die Mehrheit // çoğunluk', { id: 'vecina-c1' }),
      v('etnički', 'adjective', 'ethnic // ethnisch // etnik', { f: { f: 'etnička', n: 'etničko' } }),
      v('građanski', 'adjective', 'civic|civil // bürgerlich|zivil // sivil|yurttaşlık', { f: { f: 'građanska', n: 'građansko' } }),
      n('samoidentifikacija', 'f', null, 'self-identification // die Selbstidentifikation // öz tanımlama'),
      n('asimilacija', 'f', null, 'assimilation // die Assimilation // asimilasyon'),
      n('druga generacija', 'f', null, 'second generation (of migrants) // die zweite Generation // ikinci kuşak'),
      v('osjećati se kod kuće', 'phrase', 'to feel at home // sich zu Hause fühlen // kendini evinde hissetmek'),
    ],
    s: [
      s('Identitet nije samo stvar porijekla, nego i samoidentifikacije.', 'Identity is not only a matter of origin, but also of self-identification. // Identität ist nicht nur Herkunft, sondern auch Selbstidentifikation. // Kimlik yalnızca köken değil, öz tanımlama meselesidir de.', 'samoidentifikacije'),
      s('Mnogi pripadnici druge generacije osjećaju se kod kuće u dvije zemlje.', 'Many members of the second generation feel at home in two countries. // Viele aus der zweiten Generation fühlen sich in zwei Ländern zu Hause. // İkinci kuşaktan birçok kişi kendini iki ülkede evinde hissediyor.', 'osjećaju se kod kuće'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['asimilacija', 'potpuno preuzimanje kulture većine uz gubitak vlastite'], ['integracija', 'uključivanje u društvo uz zadržavanje vlastitih obilježja'], ['samoidentifikacija', 'način na koji osoba sama sebe određuje'], ['manjina', 'manja grupa unutar većeg društva']], { i: I3.def }),
      C('vocabulary_in_context', 'Osoba koja se istovremeno osjeća Bosankom, Evropljankom i Bečlijkom ima ___.', ['višestruki identitet', 'etničku većinu', 'asimilaciju'], 0),
      K('word_categorization', [['process // Prozess // süreç', ['asimilacija', 'integracija', 'samoidentifikacija']], ['group // Gruppe // grup', ['manjina', 'većina', 'druga generacija']]]),
      C('antonym_selection', 'manjina ↔ ?', ['većina', 'pripadnost', 'integracija'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an essay: who is “Bosnian”? Terms and their meanings. // Lies einen Essay: Wer ist „Bosnier“? // Bir deneme okuyun: “Bosnalı” kimdir?',
    r: 'bosanac konstitutivni-narod',
    v: [
      n('Bošnjak', 'm', 'Bošnjaci', 'Bosniak (member of the people) // der Bosniake // Boşnak', { n: 'f. Bošnjakinja; adj. bošnjački. // f. Bošnjakinja. // Kadın: Bošnjakinja.' }),
      v('bosanskohercegovački', 'adjective', 'Bosnian-Herzegovinian (of the country) // bosnisch-herzegowinisch // Bosna-Hersekli', { f: { f: 'bosanskohercegovačka', n: 'bosanskohercegovačko' } }),
      n('Hercegovac', 'm', 'Hercegovci', 'Herzegovinian (person from Herzegovina) // der Herzegowiner // Herseklı', { n: 'f. Hercegovka. // f. Hercegovka. // Kadın: Hercegovka.' }),
    ],
    rd: rd2('Ko je Bosanac?', 'essay',
      'Pitanje „Ko je Bosanac?“ zvuči jednostavno, ali odgovor zavisi od toga koga pitate i u kojem smislu se riječ koristi. U najširem, geografskom i građanskom smislu, Bosanac ili Bosanka je osoba iz Bosne, a često i iz cijele Bosne i Hercegovine – iako će mnogi Hercegovci s ponosom naglasiti da su upravo Hercegovci.\n\nRiječ „Bošnjak“ ima drugo značenje: to je naziv za jedan od tri konstitutivna naroda u državi, uz Hrvate i Srbe. Taj se naziv u savremenoj upotrebi ustalio u devedesetim godinama dvadesetog stoljeća, iako je riječ znatno starija. Pridjev „bosanskohercegovački“ najčešće se koristi za ono što se odnosi na državu u cjelini i sve njene građane.\n\nZbog toga se u istoj porodici mogu čuti različiti odgovori. Neko će reći da je „prije svega Bosanac“, neko da je Hrvat ili Srbin iz Bosne, neko da je Bošnjak, a neko da je jednostavno Sarajlija ili Mostarac. Ma koliko se to strancu činilo zbunjujućim, za mnoge ljude ovdje identitet je višeslojan: lokalni, regionalni, nacionalni i građanski sloj postoje istovremeno.\n\nRasprave o tim pojmovima ponekad su žustre, jer se tiču i politike i ličnih iskustava. Ipak, polazište koje većina stručnjaka prihvata glasi: kako će se neko identificirati, prije svega je pravo te osobe.',
      [['u najširem smislu', 'in the broadest sense // im weitesten Sinne // en geniş anlamıyla'], ['ustaliti se', 'to become established // sich einbürgern // yerleşmek'], ['višeslojan', 'multi-layered // vielschichtig // çok katmanlı'], ['žustar', 'heated|lively // hitzig // hararetli'], ['polazište', 'starting point // der Ausgangspunkt // çıkış noktası']],
      [
        qi('Šta je glavna poruka teksta?', ['identitet u BiH je višeslojan, a samoidentifikacija je pravo svake osobe', 'samo jedan naziv je ispravan', 'Hercegovci nisu Bosanci'], 0),
        qs('Šta označava riječ „Bošnjak“ prema tekstu?', ['jedan od tri konstitutivna naroda', 'svakog građanina BiH', 'osobu iz Hercegovine'], 0),
        qm('Za šta se najčešće koristi pridjev „bosanskohercegovački“?', ['za državu u cjelini i sve njene građane', 'samo za jedan narod', 'samo za Hercegovinu'], 0),
        qt('Autor tvrdi da su rasprave o ovim pojmovima uvijek mirne.', 1),
        qv('„Višeslojan“ identitet je identitet koji …', ['ima više slojeva istovremeno', 'se stalno mijenja', 'nema veze s porijeklom'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'geografsko i građansko značenje'], ['2. pasus', 'nacionalni naziv i državni pridjev'], ['3. pasus', 'različiti odgovori u istoj porodici'], ['4. pasus', 'pravo na samoidentifikaciju']], { i: I3.head }),
      C('long_reading', 'How does the author handle a sensitive topic? // Wie behandelt der Autor das sensible Thema? // Yazar hassas konuyu nasıl ele alıyor?', ['by describing usages and stressing self-identification // durch Beschreibung und Betonung der Selbstidentifikation // kullanımları anlatıp öz tanımlamayı vurgulayarak', 'by telling readers what they must call themselves // durch Vorschriften // okurlara kendilerini nasıl adlandırmaları gerektiğini söyleyerek', 'by avoiding all terms // durch Vermeidung // tüm terimlerden kaçınarak'], 0),
      C('contextual_vocabulary', '„Ma koliko se to strancu činilo zbunjujućim“ – the clause expresses … // Der Nebensatz drückt aus … // Yan cümle neyi ifade ediyor?', ['concession // Einräumung // ödünleme', 'purpose // Zweck // amaç', 'time // Zeit // zaman'], 0),
    ],
  },
  3: {
    i: 'Nuanced concession: ma koliko, ma kako, makar, i pored toga što, bez obzira na. // Nuancierte Einräumung. // İnce ödünleme.',
    r: 'bez-obzira-na i-pored-toga-sto',
    v: [
      v('ma koliko', 'conjunction', 'however much // wie sehr auch // ne kadar … -se de', { id: 'ma-koliko-c1' }),
    ],
    s: [
      s('Ma koliko dugo živio u inostranstvu, uvijek se vraća u svoj zavičaj.', 'However long he has lived abroad, he always returns to his home region. // Wie lange er auch im Ausland lebt, er kehrt immer zurück. // Yurt dışında ne kadar uzun yaşasa da hep memleketine döner.', 'Ma koliko'),
      s('Bez obzira na porijeklo, svi učenici imaju ista prava.', 'Regardless of origin, all pupils have the same rights. // Unabhängig von der Herkunft haben alle Schüler dieselben Rechte. // Kökenleri ne olursa olsun tüm öğrenciler aynı haklara sahiptir.', 'Bez obzira na'),
    ],
    g: gn('bs-g-concessive-advanced', 'Concession beyond iako: ma koliko (god) / ma kako / ma ko + present (however much / however / whoever), makar (i) + present or perfect (even if), i pored toga što / uprkos tome što (despite the fact that), bez obzira na + acc. (regardless of), pa ipak / svejedno (and yet). In argumentation, concession prepares the counter-argument: Iako je tačno da …, ipak … . Never combine iako with ali. // Konzession: ma koliko / ma kako / ma ko + Präsens, makar (i), i pored toga što / uprkos tome što, bez obzira na + Akk., pa ipak; iako nie mit ali. // Ödünleme: ma koliko / ma kako / ma ko + şimdiki zaman, makar (i), i pored toga što / uprkos tome što, bez obzira na + -i hâli, pa ipak; iako ile ali birlikte kullanılmaz.',
      [['Makar me niko ne razumio, reći ću šta mislim.', 'Even if nobody understands me, I will say what I think. // Selbst wenn mich niemand versteht … // Kimse beni anlamasa bile ne düşündüğümü söyleyeceğim.']]),
    xa: 'o1 t0',
    x: [
      I('sentence_transformation', 'Rewrite with “ma koliko”: “Iako se trudi, akcenat mu se čuje.” // Mit „ma koliko“. // “ma koliko” ile.', 'Ma koliko se trudio, akcenat mu se čuje.|Ma koliko se trudi, akcenat mu se čuje.'),
      Z('multiple_blanks', '___ tome što je rođena u Švedskoj, Amra odlično govori bosanski. ___, kaže da se ponekad osjeća strancem u oba svijeta.', ['Uprkos :: Uprkos,Iako,Bez obzira', 'Ipak :: Ipak,Jer,Dakle'], 'Despite being born in Sweden, Amra speaks Bosnian very well. Still, she says she sometimes feels a stranger in both worlds. // Obwohl sie in Schweden geboren ist … Dennoch … // İsveç’te doğmasına rağmen … Yine de …'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?', ['Iako je kasno, nastavit ćemo razgovor.', 'Iako je kasno, ali nastavit ćemo razgovor.', 'Uprkos što je kasno, nastavit ćemo.'], 0),
      O('word_ordering', 'Order the words. // Ordne. // Sıralayın.', 'Ma kako to zvučalo istina je jednostavna'),
    ],
  },
  4: {
    i: 'Listen to an invented radio portrait of a woman living between two cultures. // Hör ein erfundenes Radioporträt. // Uydurma bir radyo portresi dinleyin.',
    r: 'ni-tamo-ni-ovdje',
    v: [
      n('pripadanje', 'n', null, 'belonging (the act/feeling) // das Dazugehören // aidiyet (duygusu)'),
    ],
    s: [
      s('Godinama sam se osjećala ni tamo ni ovdje, a danas kažem da sam i tamo i ovdje.', 'For years I felt neither here nor there, and today I say I am both here and there. // Jahrelang fühlte ich mich weder hier noch dort … // Yıllarca ne orada ne burada hissettim, bugün hem oradayım hem burada diyorum.', 'ni tamo ni ovdje'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'How has Lejla’s feeling changed? // Wie hat sich Lejlas Gefühl verändert? // Lejla’nın duygusu nasıl değişti?', ['from “neither here nor there” to “both here and there” // von „weder noch“ zu „sowohl als auch“ // “ne orada ne burada”dan “hem orada hem burada”ya', 'she has forgotten Bosnian // sie hat Bosnisch vergessen // Boşnakçayı unuttu', 'she moved back for good // sie ist endgültig zurückgekehrt // tamamen geri döndü'], 0, { i: LISTEN, a: 'Ovo je izmišljen radijski portret. Lejla ima trideset dvije godine. Rođena je u Beču, u porodici koja je iz Bosne otišla početkom devedesetih. „Kao dijete sam u školi bila ‘ona Bosanka’, a ljeti u Bosni ‘ona Švabica’“, kaže kroz smijeh. „Godinama sam se osjećala ni tamo ni ovdje.“ Danas radi kao prevoditeljica i kaže da joj je upravo dvojezičnost postala prednost. „Ma koliko to zvučalo kao kliše, danas kažem da sam i tamo i ovdje. Pripadanje nije nešto što ti drugi daju – to je nešto što sam izgradiš.“' }),
      C('speaker_intention', 'Why does Lejla say “kroz smijeh”-style things about labels? // Warum erzählt sie das lachend? // Etiketleri neden gülerek anlatıyor?', ['she now views the old labels with distance and humour // sie sieht die Etiketten heute mit Distanz // eski etiketlere artık mesafeyle ve mizahla bakıyor', 'she is angry // sie ist wütend // kızgın', 'she agrees with them // sie stimmt zu // onlara katılıyor'], 0, { a: 'Kao dijete sam u školi bila ‘ona Bosanka’, a ljeti u Bosni ‘ona Švabica’.' }),
      I('listen_type', I3.listen, 'Pripadanje nije nešto što ti drugi daju.', { a: 'Pripadanje nije nešto što ti drugi daju.' }),
      C('specific_information', 'What is Lejla’s job? // Was ist Lejlas Beruf? // Lejla’nın mesleği ne?', ['translator // Übersetzerin // çevirmen', 'teacher // Lehrerin // öğretmen', 'journalist // Journalistin // gazeteci'], 0, { i: LISTEN, a: 'Danas radi kao prevoditeljica.' }),
    ],
  },
  5: {
    i: 'Abstract identity vocabulary: -ost, -stvo, -nje nouns (pripadnost, zajedništvo, ukorijenjenost). // Abstrakte Identitätsbegriffe. // Soyut kimlik sözcükleri.',
    r: 'kolektiv',
    v: [
      n('zajedništvo', 'n', null, 'togetherness|community spirit // die Gemeinschaft|der Zusammenhalt // birliktelik'),
      n('ukorijenjenost', 'f', null, 'rootedness // die Verwurzelung // köklülük'),
      n('otuđenost', 'f', null, 'alienation // die Entfremdung // yabancılaşma'),
      n('posebnost', 'f', 'posebnosti', 'distinctiveness|particularity // die Besonderheit // özgünlük'),
    ],
    s: [
      s('Osjećaj ukorijenjenosti ne isključuje otvorenost prema svijetu.', 'A sense of rootedness does not exclude openness to the world. // Verwurzelung schließt Weltoffenheit nicht aus. // Köklülük duygusu dünyaya açıklığı dışlamaz.', 'ukorijenjenosti'),
      s('Zajedništvo ne znači da se moramo odreći svojih posebnosti.', 'Togetherness does not mean we must give up our particularities. // Zusammenhalt heißt nicht, Besonderheiten aufzugeben. // Birliktelik, özgünlüklerimizden vazgeçmemiz gerektiği anlamına gelmez.', 'Zajedništvo'),
    ],
    g: gn('bs-g-abstract-nouns', 'Identity discourse is full of abstract nouns: -ost (pripadnost, posebnost, otuđenost, ukorijenjenost – from adjectives/participles, feminine), -stvo (zajedništvo, državljanstvo, susjedstvo – neuter), -nje/-enje (pripadanje, poistovjećivanje – process, neuter). Contrast: pripadnost (the state of belonging, membership) vs. pripadanje (the experience/process). Abstract nouns usually take the genitive of what they refer to: osjećaj pripadnosti zajednici (dat.) / pripadnost grupi. // Abstrakta: -ost (f), -stvo (n), -nje (n, Prozess). pripadnost (Zugehörigkeit, Status) vs. pripadanje (Erleben, Prozess). // Soyut isimler: -ost (dişil), -stvo (yansız), -nje (süreç). pripadnost (aidiyet durumu) – pripadanje (aidiyet deneyimi).',
      [['Poistovjećivanje s gradom kod njega je jače od bilo kojeg drugog identiteta.', 'His identification with the city is stronger than any other identity. // Seine Identifikation mit der Stadt ist stärker als jede andere. // Şehirle özdeşleşmesi diğer tüm kimliklerinden güçlü.']]),
    xa: 'o0 t1',
    x: [
      Z('affix_exercise', 'Osjećaj ukorijen___ i zajedni___ važan je za svaku zajednicu.', ['jenosti :: jenosti,jenja,jenstva', 'štva :: štva,šnosti,šnja'], 'A sense of rootedness and togetherness is important for every community. // Verwurzelung und Zusammenhalt … // Köklülük ve birliktelik duygusu …'),
      K('word_categorization', [['-ost (f) // -ost (f) // -ost (dişil)', ['pripadnost', 'posebnost', 'otuđenost']], ['-stvo (n) // -stvo (n) // -stvo (yansız)', ['zajedništvo', 'državljanstvo', 'susjedstvo']], ['-nje (n, process) // -nje (Prozess) // -nje (süreç)', ['pripadanje', 'poistovjećivanje']]]),
      C('correct_sentence_selection', 'Which uses pripadanje (experience) rather than pripadnost (status)? // Erleben statt Status? // Durum değil deneyim?', ['Pripadanje grupi prijatelja dalo mu je snagu.', 'U obrascu navedite pripadnost stranci.', 'Pripadnost sindikatu nije obavezna.'], 0),
      I('complete_sentence', 'Complete with an abstract noun from “otuđen”: “Mnogi mladi u velikim gradovima govore o osjećaju ___.” // Abstraktum von „otuđen“. // “otuđen”den soyut isim.', 'otuđenosti'),
    ],
  },
  6: {
    i: 'A personal conversation: “Odakle si zaista?” – handling an intrusive question politely. // „Woher kommst du wirklich?“ // “Aslen nerelisin?”',
    v: [
      v('zapravo', 'adverb', 'actually|in fact // eigentlich // aslında', { id: 'zapravo-c1' }),
      v('ne bih ulazila u to', 'phrase', 'I’d rather not go into that // darauf möchte ich nicht eingehen // buna girmek istemem'),
    ],
    d: dl('Odakle si zaista? // Woher kommst du wirklich? // Aslen nerelisin?', 'At a party in Sarajevo, Ena (born in Sweden) talks to a new acquaintance, Haris. // Auf einer Party spricht Ena mit Haris. // Bir partide Ena, Haris ile konuşuyor.', [
      ['Haris', 'Super govoriš, ali imaš neki akcenat. Odakle si ti zapravo?', 'You speak great, but you have some accent. Where are you actually from? // Du sprichst toll, aber mit Akzent. Woher kommst du eigentlich? // Çok iyi konuşuyorsun ama bir aksanın var. Aslen nerelisin?'],
      ['Ena', 'Iz Malmöa. Rođena sam tamo, a roditelji su iz Prijedora.', 'From Malmö. I was born there, and my parents are from Prijedor. // Aus Malmö. Meine Eltern sind aus Prijedor. // Malmö’den. Orada doğdum, ailem Prijedorlu.'],
      ['Haris', 'Aha, znači ti si u stvari odavde.', 'Ah, so you are actually from here. // Ah, also bist du eigentlich von hier. // Ha, yani aslında buralısın.'],
      ['Ena', 'Pa, i jesam i nisam. Ma koliko volim Bosnu, Malmö je moj grad. Ne volim kad mi drugi određuju gdje pripadam.', 'Well, I am and I’m not. However much I love Bosnia, Malmö is my city. I don’t like it when others decide where I belong. // Ja und nein. So sehr ich Bosnien liebe, Malmö ist meine Stadt … // Hem evet hem hayır. Bosna’yı ne kadar sevsem de Malmö benim şehrim. Başkalarının nereye ait olduğumu belirlemesini sevmiyorum.'],
      ['Haris', 'Izvini, nisam htio da zvučim tako. Samo me zanimalo.', 'Sorry, I didn’t mean to sound like that. I was just curious. // Entschuldige, so war das nicht gemeint. // Özür dilerim, öyle görünmek istemedim. Sadece merak ettim.'],
      ['Ena', 'Nema problema. Pitaj slobodno – samo nemoj odgovarati umjesto mene.', 'No problem. Feel free to ask – just don’t answer for me. // Kein Problem. Frag ruhig – antworte nur nicht für mich. // Sorun değil. Sor tabii – sadece benim yerime cevap verme.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What bothers Ena? // Was stört Ena? // Ena’yı ne rahatsız ediyor?', ['that others decide where she belongs // dass andere bestimmen, wohin sie gehört // başkalarının nereye ait olduğuna karar vermesi', 'the question itself // die Frage selbst // sorunun kendisi', 'Haris’s accent // Haris’ Akzent // Haris’in aksanı'], 0),
      C('speaker_intention', 'What does Ena mean with “samo nemoj odgovarati umjesto mene”? // Was meint Ena? // Ena ne demek istiyor?', ['questions are fine, labelling her is not // Fragen ja, Etiketten nein // sorular olur, etiketlemek olmaz', 'she doesn’t want to talk // sie will nicht reden // konuşmak istemiyor', 'Haris should leave // Haris soll gehen // Haris gitmeli'], 0),
      C('dialogue_completion', 'Ena: “___ koliko volim Bosnu, Malmö je moj grad.”', ['Ma', 'Iako', 'Jer'], 0),
      R('roleplay', 'Someone asks you “Odakle si zaista?” in a way you find intrusive. Answer politely but set a boundary. // Antworte höflich, aber setze eine Grenze. // Kibarca ama sınır koyarak cevap verin.', [
        ['Poznanik', 'A dobro, ali odakle si ti stvarno, po porijeklu?', 'OK, but where are you really from, by origin? // Aber woher kommst du wirklich? // Peki ama köken olarak gerçekten nerelisin?'],
        ['Ti', '…', true],
        ['Poznanik', 'Ma, samo pitam, ne ljuti se.', 'Oh, I’m just asking, don’t be cross. // Ich frage ja nur. // Sadece soruyorum, kızma.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: terms of identity in BiH – peoples, citizens and “Others”. // Kultur: Identitätsbegriffe in BiH. // Kültür: BiH’de kimlik terimleri.',
    v: [
      n('Ostali', 'm', null, 'the “Others” (constitutional category) // die „Anderen“ (Verfassungskategorie) // “Diğerleri” (anayasal kategori)', { n: 'Plural noun used as a legal term. // Pluralwort als Rechtsbegriff. // Hukuki terim olarak çoğul.' }),
      n('nacionalna manjina', 'f', 'nacionalne manjine', 'national minority // die nationale Minderheit // ulusal azınlık'),
    ],
    c: 'The Constitution of Bosnia and Herzegovina names Bosniaks, Croats and Serbs as constituent peoples and also refers to “Others” (Ostali) together with citizens. The category “Others” includes members of national minorities – such as Roma, Jews, Ukrainians and many more – as well as people who do not declare themselves as members of one of the three peoples. Bosnia and Herzegovina has a law on the protection of national minorities, which lists a number of recognised minorities. In everyday life, terms are layered: a person may describe themself by a city (Sarajlija, Mostarac, Banjalučanin, Tuzlak), a region (Krajišnik, Hercegovac, Posavljak), a people, a religion, or simply as a citizen of the country. Linguistically, Bosanac/Bosanka is regional or civic, Bošnjak/Bošnjakinja national, and bosanskohercegovački refers to the state as a whole. (Terms and legal details to be checked by a reviewer.) // Die Verfassung nennt Bosniaken, Kroaten und Serben als konstitutive Völker sowie „Andere“ (Ostali) und Bürger. Zu den „Anderen“ gehören nationale Minderheiten – etwa Roma, Juden, Ukrainer und viele mehr – sowie Menschen, die sich keinem der drei Völker zuordnen. BiH hat ein Gesetz zum Schutz nationaler Minderheiten. Im Alltag sind Begriffe geschichtet: Stadt (Sarajlija, Mostarac, Banjalučanin, Tuzlak), Region (Krajišnik, Hercegovac, Posavljak), Volk, Religion oder einfach Staatsbürger. Sprachlich: Bosanac regional/zivil, Bošnjak national, bosanskohercegovački für den Staat. (Zu prüfen.) // Bosna-Hersek Anayasası Boşnakları, Hırvatları ve Sırpları kurucu halklar olarak sayar, ayrıca vatandaşlarla birlikte “Diğerleri”nden (Ostali) söz eder. “Diğerleri” arasında Romanlar, Yahudiler, Ukraynalılar gibi ulusal azınlıklar ve kendini üç halktan birine ait tanımlamayanlar bulunur. BiH’de ulusal azınlıkların korunmasına ilişkin bir yasa vardır. Günlük hayatta terimler katmanlıdır: şehir (Sarajlija, Mostarac, Banjalučanin, Tuzlak), bölge (Krajišnik, Hercegovac, Posavljak), halk, din ya da yalnızca vatandaş. Dilsel olarak Bosanac bölgesel/yurttaşlık, Bošnjak ulusal, bosanskohercegovački ise devletle ilgili. (Kontrol edilmelidir.)',
    s: [
      s('U razgovoru se mnogi prvo predstave po gradu: Sarajlija, Tuzlak ili Banjalučanin.', 'In conversation many people first introduce themselves by their city: a Sarajevan, a Tuzla native or a Banja Luka native. // Im Gespräch stellen sich viele zuerst nach der Stadt vor. // Sohbette birçok kişi kendini önce şehriyle tanıtır.', 'Sarajlija'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'Who belongs to the “Others” according to the note? // Wer gehört zu den „Anderen“? // “Diğerleri” kimlerdir?', ['national minorities and people not declaring as one of the three peoples // nationale Minderheiten und Nicht-Zugeordnete // ulusal azınlıklar ve üç halktan birine ait olduğunu beyan etmeyenler', 'only foreigners // nur Ausländer // sadece yabancılar', 'only Herzegovinians // nur Herzegowiner // sadece Hersekliler'], 0),
      M('word_matching', [['Sarajevo', 'Sarajlija'], ['Tuzla', 'Tuzlak'], ['Banja Luka', 'Banjalučanin'], ['Mostar', 'Mostarac']], { i: 'Match city and demonym. // Stadt ↔ Einwohner. // Şehir ↔ halk adı.' }),
      C('true_false', 'The note says one term is the only correct one for everybody. // Ein Begriff sei für alle richtig. // Not, tek bir terimin herkes için doğru olduğunu söylüyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write a personal essay (250–300 words) on belonging. // Schreib einen persönlichen Essay über Zugehörigkeit. // Aidiyet üzerine kişisel bir deneme yazın.',
    v: [
      v('kad bolje razmislim', 'phrase', 'on reflection|come to think of it // wenn ich genauer darüber nachdenke // iyice düşününce'),
      v('nije mi bilo svejedno', 'phrase', 'it mattered to me|I wasn’t indifferent // es war mir nicht egal // umursamaz değildim'),
    ],
    s: [
      s('Kad bolje razmislim, dom za mene nije mjesto, nego ljudi.', 'Come to think of it, home for me is not a place but people. // Wenn ich darüber nachdenke, ist Heimat für mich kein Ort, sondern Menschen. // İyice düşününce, ev benim için bir yer değil, insanlar.', 'Kad bolje razmislim'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a personal essay (250–300 words): “Gdje pripadam?” Start with a concrete scene, reflect on two or three layers of your identity, use at least two advanced concessive structures (ma koliko, makar, i pored toga što), and end with an open thought. You may invent the scene; if so, say so. // Persönlicher Essay (250–300 Wörter): „Wo gehöre ich hin?“ // Kişisel deneme (250–300 kelime): “Nereye aitim?”', 250, 300,
        'Gdje pripadam?\n\nNa aerodromu u Frankfurtu službenik me pita odakle putujem. „Iz Sarajeva“, kažem, a onda dodam: „Ali živim ovdje.“ On klimne glavom, a ja shvatim da sam u jednoj rečenici rekla dvije istine.\n\nRođena sam u Sarajevu, ali sam u Njemačku došla s devet godina. Prvi sloj mog identiteta je jezik: kad sam umorna ili ljuta, mislim na bosanskom. Ma koliko dobro govorila njemački, psujem i tješim se na jeziku svoje majke.\n\nDrugi sloj je grad. U Frankfurtu znam svaku ulicu, svaki tramvaj, svaki kutak u kojem se pije dobra kahva. I pored toga što me ponekad pitaju „odakle sam zaista“, ovdje imam posao, prijatelje i svoj ritam.\n\nTreći sloj je možda najteži za opisati: osjećaj da u svakom od dva svijeta nešto nedostaje. U Sarajevu mi fali red, u Frankfurtu mi fali komšiluk. Dugo sam mislila da je to mana, da sam „ni tamo ni ovdje“.\n\nKad bolje razmislim, danas to vidim drugačije. Pripadati ne znači morati izabrati. Makar mi niko ne dao zvaničnu potvrdu, ja pripadam i ovdje i tamo – i, možda najviše, ljudima koje volim.\n\nMožda je pitanje „gdje pripadam“ pogrešno postavljeno. Možda je pravo pitanje: kome i čemu pripadam?\n\n(Scena na aerodromu je izmišljena.)',
        ck3('Concrete opening scene; concessive structures; reflective tone. // Konkrete Szene; Konzessivsätze; reflektierender Ton. // Somut sahne; ödünleme yapıları; düşünsel ton.', 'nuance', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Talk about belonging: share a view respectfully and react to others’ views. // Über Zugehörigkeit sprechen. // Aidiyet hakkında konuşun.',
    v: [
      v('to je tvoje pravo', 'phrase', 'that’s your right // das ist dein Recht // bu senin hakkın'),
      v('iz moje perspektive', 'phrase', 'from my perspective // aus meiner Sicht // benim bakış açımdan'),
    ],
    s: [
      s('Iz moje perspektive, identitet se ne nasljeđuje u potpunosti, nego se gradi.', 'From my perspective, identity is not entirely inherited but built. // Aus meiner Sicht wird Identität nicht nur vererbt, sondern aufgebaut. // Benim bakış açımdan kimlik tamamen miras alınmaz, inşa edilir.', 'Iz moje perspektive'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Speak for 90 seconds: “Šta za mene znači pripadati?” Use abstract nouns (pripadnost, ukorijenjenost, zajedništvo), one concession and a personal example. // 90 Sekunden: Was bedeutet Zugehörigkeit für mich? // 90 saniye: Aidiyet benim için ne demek?', m: 'Za mene pripadnost nije samo pitanje porijekla. Moja porodica je iz Bihaća, ali ja sam odrasla u Istanbulu. Ma koliko volim Bihać, ne mogu reći da tamo osjećam ukorijenjenost – više nostalgiju. S druge strane, u Istanbulu osjećam zajedništvo s prijateljima s kojima sam odrasla. Iz moje perspektive, pripadamo tamo gdje nas ljudi prihvataju takve kakvi jesmo. Zato mislim da je svako pravo da sam odredi svoj identitet.' }, { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'A discussion partner says: “Ja se ne osjećam pripadnikom nijednog naroda, samo građaninom.” Respectful reaction? // Respektvolle Reaktion? // Saygılı tepki?', ['To je tvoje pravo. Zanima me kako si došao do tog stava?', 'To nije moguće.', 'Moraš izabrati jedan narod.'], 0),
    ],
  },
  10: {
    i: 'Review: identity vocabulary, abstract nouns, advanced concession. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Bez obzira na to kako se ko identificira, svi zaslužujemo jednako poštovanje.', 'Regardless of how anyone identifies, we all deserve equal respect. // Unabhängig davon, wie sich jemand identifiziert … // Kim kendini nasıl tanımlarsa tanımlasın hepimiz eşit saygıyı hak ederiz.', 'Bez obzira na to'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Uključivanje u društvo uz zadržavanje vlastite kulture zove se ___.', ['integracija', 'asimilacija', 'otuđenost'], 0),
      Z('fill_blank', '___ koliko se trudio, nije mogao sakriti tremu.', ['Ma :: Ma,Iako,Bez'], 'However hard he tried, he couldn’t hide his stage fright. // Wie sehr er sich auch bemühte … // Ne kadar uğraşsa da …'),
      I('grammar_correction', 'Correct: “Iako je bila umorna, ali je došla.” // Korrigiere. // Düzeltin.', 'Iako je bila umorna, došla je.|Bila je umorna, ali je došla.'),
      C('correct_sentence_selection', 'Which refers to the state as a whole? // Was bezieht sich auf den Staat? // Hangisi devletin bütününü ifade eder?', ['bosanskohercegovački pasoš', 'bošnjački pasoš', 'hercegovački pasoš'], 0),
      C('synonym_selection', 'otuđenost ≈ ?', ['osjećaj odvojenosti i stranosti', 'zajedništvo', 'ukorijenjenost'], 0, { i: I3.syn }),
    ],
  },
};
