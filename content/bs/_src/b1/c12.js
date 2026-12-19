// B1 c12 Grad i selo – City and country
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Urban life: neighbourhood, suburb, high-rise, hectic, nightlife … // Stadtleben: Viertel, Vorort, Hochhaus, hektisch, Nachtleben … // Şehir hayatı: mahalle, banliyö, gökdelen, telaşlı, gece hayatı …',
    v: [
      n('naselje', 'n', 'naselja', 'neighbourhood|settlement // die Siedlung|das Wohnviertel // mahalle|yerleşim'),
      n('predgrađe', 'n', 'predgrađa', 'suburb // der Vorort // banliyö'),
      n('neboder', 'm', 'neboderi', 'high-rise|skyscraper // das Hochhaus // gökdelen|yüksek bina'),
      v('užurban', 'adjective', 'hectic|bustling // hektisch // telaşlı|hareketli'),
      n('noćni život', 'm', null, 'nightlife // das Nachtleben // gece hayatı'),
      n('kulturna ponuda', 'f', null, 'cultural offer|things to do (culture) // das Kulturangebot // kültürel olanaklar'),
      v('anoniman', 'adjective', 'anonymous // anonym // anonim|kimsenin tanımadığı', { f: { f: 'anonimna', n: 'anonimno' } }),
      n('stanovništvo', 'n', null, 'population // die Bevölkerung // nüfus'),
      v('dostupan', 'adjective', 'accessible|available // erreichbar|verfügbar // ulaşılabilir|erişilebilir', { f: { f: 'dostupna', n: 'dostupno' } }),
    ],
    s: [
      s('Živimo u jednom neboderu na Alipašinom Polju.', 'We live in a high-rise in Alipašino Polje. // Wir wohnen in einem Hochhaus in Alipašino Polje. // Alipašino Polje’de bir yüksek binada oturuyoruz.', 'neboderu'),
      s('U gradu je sve dostupno, ali je život užurban.', 'In the city everything is within reach, but life is hectic. // In der Stadt ist alles erreichbar, aber das Leben ist hektisch. // Şehirde her şey ulaşılabilir ama hayat telaşlı.', 'užurban'),
      s('U velikom gradu se lako osjećaš anonimno.', 'In a big city you easily feel anonymous. // In einer großen Stadt fühlt man sich leicht anonym. // Büyük şehirde insan kendini kolayca yalnız ve tanınmaz hisseder.', 'anonimno'),
      s('Mladi vole grad zbog noćnog života i kulturne ponude.', 'Young people love the city for its nightlife and cultural offer. // Junge Leute lieben die Stadt wegen des Nachtlebens und des Kulturangebots. // Gençler şehri gece hayatı ve kültürel olanakları için seviyor.', 'noćnog života'),
    ],
    xa: 'o0 t1',
    x: [
      M('word_matching', [['predgrađe', 'suburb // Vorort // banliyö'], ['neboder', 'high-rise // Hochhaus // gökdelen'], ['užurban', 'hectic // hektisch // telaşlı'], ['stanovništvo', 'population // Bevölkerung // nüfus']]),
      C('vocabulary_in_context', 'U ovom ___ ima škola, dom zdravlja i pijaca. // … // …', ['naselju', 'neboderu', 'stanovništvu'], 0),
      C('synonym_selection', 'užurban ≈ ? // užurban ≈ ? // užurban ≈ ?', ['hektičan', 'miran', 'tih'], 0),
    ],
  },
  2: {
    i: 'Rural life: field, orchard, barn, harvest, farmer … // Landleben: Feld, Obstgarten, Stall, Ernte, Landwirt … // Köy hayatı: tarla, meyve bahçesi, ahır, hasat, çiftçi …',
    v: [
      n('polje', 'n', 'polja', 'field // das Feld // tarla|ova'),
      n('njiva', 'f', 'njive', 'field (ploughed, cultivated) // der Acker // ekili tarla'),
      n('voćnjak', 'm', 'voćnjaci', 'orchard // der Obstgarten // meyve bahçesi'),
      n('štala', 'f', 'štale', 'barn|stable // der Stall // ahır'),
      n('kokoška', 'f', 'kokoške', 'hen|chicken // das Huhn // tavuk'),
      n('berba', 'f', 'berbe', 'harvest|picking // die Ernte // hasat|toplama', { ex: ['U septembru je berba šljiva.', 'Plums are picked in September. // Im September ist Pflaumenernte. // Eylülde erik hasadı var.'] }),
      n('poljoprivreda', 'f', null, 'agriculture // die Landwirtschaft // tarım'),
      n('poljoprivrednik', 'm', 'poljoprivrednici', 'farmer // der Landwirt // çiftçi', { n: 'Female: poljoprivrednica. // Weiblich: poljoprivrednica. // Kadın: poljoprivrednica.' }),
      v('seoski', 'adjective', 'rural|village // ländlich|Dorf- // köy|kırsal'),
    ],
    s: [
      s('Djed ima voćnjak sa šljivama i jabukama.', 'Grandpa has an orchard with plums and apples. // Opa hat einen Obstgarten mit Pflaumen und Äpfeln. // Dedemin erik ve elma ağaçlı bir meyve bahçesi var.', 'voćnjak'),
      s('Ujutro prvo nahranimo kokoške, pa idemo na njivu.', 'In the morning we first feed the hens, then we go to the field. // Morgens füttern wir zuerst die Hühner, dann gehen wir aufs Feld. // Sabah önce tavukları besliyoruz, sonra tarlaya gidiyoruz.', 'kokoške'),
      s('Seoski život je miran, ali posla nikad ne fali.', 'Village life is peaceful, but there’s never a shortage of work. // Das Dorfleben ist ruhig, aber Arbeit gibt es immer. // Köy hayatı sakin ama iş hiç eksik olmaz.', 'Seoski'),
    ],
    xa: 'o1 t2 r0',
    x: [
      K('word_categorization', [['city // Stadt // şehir', ['neboder', 'predgrađe', 'noćni život', 'tramvaj']], ['countryside // Land // köy', ['njiva', 'štala', 'voćnjak', 'kokoška']]]),
      M('word_matching', [['berba', 'harvest // Ernte // hasat'], ['štala', 'barn // Stall // ahır'], ['poljoprivreda', 'agriculture // Landwirtschaft // tarım'], ['voćnjak', 'orchard // Obstgarten // meyve bahçesi']]),
      I('vocabulary_recall', 'Bosnian word: “farmer” // Bosnisch: „Landwirt“ // Boşnakça: “çiftçi”', 'poljoprivrednik|poljoprivrednica|seljak|farmer'),
    ],
  },
  3: {
    i: 'Comparing in depth: mnogo veći nego, nije tako … kao, sve skuplji. // Vertiefte Vergleiche // Ayrıntılı karşılaştırma',
    v: [
      v('mnogo', 'adverb', 'much (with comparatives)|a lot // viel (beim Komparativ) // çok (karşılaştırmayla)', { id: 'mnogo-comp' }),
      v('znatno', 'adverb', 'considerably|significantly // beträchtlich|deutlich // önemli ölçüde'),
      v('nije tako … kao', 'phrase', 'not as … as // nicht so … wie // … kadar … değil'),
    ],
    s: [
      s('Život na selu je znatno jeftiniji nego u gradu.', 'Life in the country is considerably cheaper than in the city. // Das Leben auf dem Land ist deutlich billiger als in der Stadt. // Köyde hayat şehirdekinden önemli ölçüde daha ucuz.', 'znatno jeftiniji'),
      s('Naše selo nije tako mirno kao nekad.', 'Our village is not as quiet as it used to be. // Unser Dorf ist nicht mehr so ruhig wie früher. // Köyümüz eskisi kadar sakin değil.', 'nije tako mirno kao'),
      s('Stanovi u centru su sve skuplji.', 'Flats in the centre are getting more and more expensive. // Wohnungen im Zentrum werden immer teurer. // Merkezdeki daireler gittikçe pahalanıyor.', 'sve skuplji'),
      s('Selo je bilo ljepše nego što sam očekivala.', 'The village was more beautiful than I had expected. // Das Dorf war schöner, als ich erwartet hatte. // Köy beklediğimden daha güzeldi.', 'nego što', { alt: ['Selo je bilo ljepše nego što sam očekivao.'] }),
    ],
    g: gn('bs-g-comparative-advanced', 'Degree with comparatives: mnogo/puno/znatno veći (much bigger), malo veći (a bit bigger). Comparing: od + genitive (veći od Tuzle) or nego (+ clause: nego što sam mislio). Equality: isto tako … kao; negative: nije tako … kao. sve + comparative = more and more. // Grad: mnogo/znatno veći, malo veći. Vergleich: od + Gen. oder nego (nego što + Satz). Gleichheit: isto tako … kao; nicht so … wie: nije tako … kao. sve + Komparativ = immer … // Derece: mnogo/znatno veći, malo veći. Karşılaştırma: od + tamlayan ya da nego (cümleyle nego što). Eşitlik: isto tako … kao; … kadar değil: nije tako … kao. sve + karşılaştırma = gittikçe.',
      [['Zrak na selu je mnogo čišći od zraka u gradu.', 'The air in the country is much cleaner than the air in the city. // Die Luft auf dem Land ist viel sauberer als in der Stadt. // Köyde hava şehirdekinden çok daha temiz.']]),
    xa: 'o1 t0',
    x: [
      Z('fill_blank', 'Mostar je ljeti ___ (topao) od Sarajeva.', ['topliji|mnogo topliji|znatno topliji'], 'In summer Mostar is warmer than Sarajevo. // Im Sommer ist Mostar wärmer als Sarajevo. // Yazın Mostar Saraybosna’dan daha sıcak.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Kirija je viša nego što smo mislili.', 'Kirija je viša od što smo mislili.', 'Kirija je više visoka nego smo mislili.'], 0),
      I('sentence_transformation', 'Rewrite with “nije tako … kao”: “Selo je manje od grada.” → // Mit „nije tako … kao“: // “nije tako … kao” ile:', 'Selo nije tako veliko kao grad.'),
      C('case_selection', 'Sarajevo je veće od ___. // … // …', ['Mostara', 'Mostar', 'Mostaru'], 0, { x: 'od + genitive. // od + Genitiv. // od + tamlayan hâli.' }),
    ],
  },
  4: {
    i: 'Whose: the relative čiji – the man whose house …, the woman whose children … // Dessen/deren: das Relativpronomen čiji // Kimin: ilgi zamiri čiji',
    v: [
      v('čija', 'pronoun', 'whose (f.) // deren/dessen (f.) // kimin (dişil)', { id: 'cija-rel', n: 'Forms: čiji (m.), čija (f.), čije (n.); plural čiji, čije, čija. // Formen: čiji, čija, čije … // Biçimler: čiji, čija, čije …' }),
      n('vlasnica', 'f', 'vlasnice', 'owner (female) // die Besitzerin // sahibe (kadın)'),
      n('imanje', 'n', 'imanja', 'estate|property|farm // das Anwesen|der Hof // arazi|çiftlik'),
    ],
    s: [
      s('To je čovjek čija kuća stoji pored rijeke.', 'That’s the man whose house stands by the river. // Das ist der Mann, dessen Haus am Fluss steht. // Bu, evi nehrin kenarında olan adam.', 'čija kuća'),
      s('Upoznala sam ženu čiji sinovi rade u Njemačkoj.', 'I met a woman whose sons work in Germany. // Ich habe eine Frau kennengelernt, deren Söhne in Deutschland arbeiten. // Oğulları Almanya’da çalışan bir kadınla tanıştım.', 'čiji sinovi', { alt: ['Upoznao sam ženu čiji sinovi rade u Njemačkoj.'] }),
      s('Selo čije ime ne mogu izgovoriti je u Krajini.', 'The village whose name I can’t pronounce is in Krajina. // Das Dorf, dessen Namen ich nicht aussprechen kann, liegt in der Krajina. // Adını telaffuz edemediğim köy Krajina’da.', 'čije ime'),
      s('Vlasnica imanja u čijem voćnjaku smo brali jabuke bila je jako ljubazna.', 'The owner of the farm in whose orchard we picked apples was very kind. // Die Besitzerin des Hofs, in dessen Obstgarten wir Äpfel pflückten, war sehr freundlich. // Bahçesinde elma topladığımız çiftliğin sahibesi çok nazikti.', 'čijem'),
    ],
    g: gn('bs-g-relative-ciji', 'čiji = whose. It agrees in gender, number and case with the POSSESSED noun that follows it, not with the owner: čovjek čija kuća (kuća is f.), žena čiji sin (sin is m.), selo čije ime (ime is n.). It declines like an adjective: u čijem voćnjaku, s čijom sestrom. // čiji = dessen/deren. Es richtet sich nach dem BESESSENEN Nomen, nicht nach dem Besitzer: čovjek čija kuća, žena čiji sin. Dekliniert wie ein Adjektiv: u čijem voćnjaku. // čiji = kimin. Sahiplik edilen isme göre (sahibine göre değil) cinsiyet, sayı ve hâl alır: čovjek čija kuća, žena čiji sin. Sıfat gibi çekimlenir: u čijem voćnjaku.',
      [['Komšija čiju smo mačku našli nam je donio kolače.', 'The neighbour whose cat we found brought us cakes. // Der Nachbar, dessen Katze wir gefunden haben, hat uns Kuchen gebracht. // Kedisini bulduğumuz komşu bize kurabiye getirdi.']]),
    xa: 'o0 t1',
    x: [
      C('case_selection', 'To je djevojka ___ brat svira gitaru. // … // …', ['čiji', 'čija', 'čije'], 0, { x: 'brat is masculine → čiji. // brat ist maskulin. // brat eril.' }),
      C('case_selection', 'Gdje živi porodica ___ smo psa čuvali? // … // …', ['čijeg', 'čiji', 'čija'], 0, { x: 'pas = animate masculine accusative → čijeg. // belebt mask. Akk. // canlı eril belirtme.' }),
      I('sentence_transformation', 'Join with čiji: “Imam prijateljicu. Njena majka je doktorica.” → // Mit čiji: // čiji ile birleştirin:', 'Imam prijateljicu čija je majka doktorica.|Imam prijateljicu čija majka je doktorica.'),
      Z('fill_blank', 'Poljoprivrednik na ___ njivi radimo ima trideset krava.', ['čijoj :: čijoj,čija,čiju'], 'The farmer in whose field we work has thirty cows. // Der Landwirt, auf dessen Acker wir arbeiten, hat dreißig Kühe. // Tarlasında çalıştığımız çiftçinin otuz ineği var.'),
    ],
  },
  5: {
    r: 'isplatiti-se',
    i: 'Read about a young couple who moved from Sarajevo back to a village (fictional). // Lies über ein junges Paar, das von Sarajevo zurück aufs Dorf zog (fiktiv). // Saraybosna’dan köye dönen genç bir çifti okuyun (kurgusal).',
    v: [
      vb('vratiti se na selo', 'vratim se na selo,vrate se na selo,vratio se na selo', 'to move back to the countryside // aufs Land zurückkehren // köye geri dönmek'),
      n('ekološka proizvodnja', 'f', null, 'organic production // die Bio-Produktion // organik üretim'),
      n('plastenik', 'm', 'plastenici', 'polytunnel|greenhouse // der Folientunnel // sera'),
      v('proizvesti', 'verb', 'to produce // produzieren // üretmek'),
      v('prokišnjavati', 'verb', 'to leak (roof) // undicht sein (Dach) // akıtmak (çatı)'),
    ],
    rd: rd('Back to the village // Zurück ins Dorf // Köye dönüş', 'article',
      'Prije pet godina Nedim i Ajla imali su posao u Sarajevu, iznajmljen stan u Novom Gradu i, kako kažu, „nikad vremena ni za šta“. Danas žive u selu kod Gornjeg Vakufa, u kući Nedimovog djeda, čiji je krov još prije desetak godina počeo prokišnjavati.\n\n„Prvu godinu smo samo popravljali kuću“, smije se Ajla. „Moji prijatelji su mislili da smo poludjeli.“\n\nDanas imaju voćnjak, malu plastenik-baštu i dvadesetak kokošaka. Prodaju ekološko povrće i domaće sokove preko interneta i na pijaci u Bugojnu. Nedim i dalje radi kao programer, ali od kuće.\n\n„Život nije lakši nego u gradu“, kaže Nedim. „Posla je mnogo više, pogotovo ljeti, za vrijeme berbe. Zimi zna biti usamljeno, a do doktora treba voziti pola sata. Ali smo sretniji. Djeca su stalno vani, a mi jedemo ono što sami proizvedemo.“\n\nDa li se isplatilo? „Finansijski još ne“, iskreno kaže Ajla. „Ali na sve drugo – da.“\n\n(Priča i likovi su izmišljeni.)',
      'Five years ago Nedim and Ajla had jobs in Sarajevo, a rented flat in Novi Grad and, as they say, “never time for anything”. Today they live in a village near Gornji Vakuf, in the house of Nedim’s grandfather, whose roof had started leaking some ten years earlier.\n\n“The first year we only repaired the house,” Ajla laughs. “My friends thought we had gone mad.”\n\nToday they have an orchard, a small polytunnel garden and about twenty hens. They sell organic vegetables and homemade juices online and at the market in Bugojno. Nedim still works as a programmer, but from home.\n\n“Life isn’t easier than in the city,” says Nedim. “There is much more work, especially in summer, during the harvest. In winter it can be lonely, and you have to drive half an hour to the doctor. But we’re happier. The children are always outside, and we eat what we produce ourselves.”\n\nHas it paid off? “Financially not yet,” Ajla says honestly. “But in every other way – yes.”\n\n(The story and the characters are fictional.) // Vor fünf Jahren hatten Nedim und Ajla Jobs in Sarajevo, eine Mietwohnung in Novi Grad und, wie sie sagen, „nie Zeit für irgendwas“. Heute leben sie in einem Dorf bei Gornji Vakuf, im Haus von Nedims Großvater, dessen Dach schon vor etwa zehn Jahren undicht geworden war.\n\n„Im ersten Jahr haben wir nur das Haus repariert“, lacht Ajla. „Meine Freunde dachten, wir wären verrückt geworden.“\n\nHeute haben sie einen Obstgarten, einen kleinen Folientunnel-Garten und etwa zwanzig Hühner. Sie verkaufen Bio-Gemüse und hausgemachte Säfte online und auf dem Markt in Bugojno. Nedim arbeitet weiterhin als Programmierer, aber von zu Hause.\n\n„Das Leben ist nicht leichter als in der Stadt“, sagt Nedim. „Es gibt viel mehr Arbeit, besonders im Sommer bei der Ernte. Im Winter kann es einsam sein, und zum Arzt fährt man eine halbe Stunde. Aber wir sind glücklicher. Die Kinder sind ständig draußen, und wir essen, was wir selbst produzieren.“\n\nHat es sich gelohnt? „Finanziell noch nicht“, sagt Ajla ehrlich. „Aber in jeder anderen Hinsicht – ja.“\n\n(Geschichte und Figuren sind erfunden.) // Beş yıl önce Nedim ile Ajla’nın Saraybosna’da işleri, Novi Grad’da kiralık bir daireleri ve dedikleri gibi “hiçbir şeye vakitleri” yoktu. Bugün Gornji Vakuf yakınlarında bir köyde, Nedim’in dedesinin evinde yaşıyorlar; evin çatısı on yıl kadar önce akıtmaya başlamıştı.\n\n“İlk yıl sadece evi tamir ettik,” diye gülüyor Ajla. “Arkadaşlarım aklımızı kaçırdığımızı düşündü.”\n\nBugün bir meyve bahçeleri, küçük bir sera bahçeleri ve yirmi kadar tavukları var. Organik sebze ve ev yapımı meyve sularını internetten ve Bugojno pazarında satıyorlar. Nedim hâlâ programcı olarak çalışıyor ama evden.\n\n“Hayat şehirdekinden daha kolay değil,” diyor Nedim. “Çok daha fazla iş var, özellikle yazın hasat zamanı. Kışın yalnız olabiliyor, doktora gitmek için yarım saat araba sürmek gerekiyor. Ama daha mutluyuz. Çocuklar hep dışarıda, biz de kendi ürettiğimizi yiyoruz.”\n\nBuna değdi mi? “Maddi olarak henüz değil,” diyor Ajla dürüstçe. “Ama diğer her açıdan – evet.”\n\n(Hikâye ve karakterler kurgusaldır.)',
      [
        q('main_idea', 'What is the article about? // Worum geht es im Artikel? // Makale ne hakkında?', ['a couple who left the city to live in a village // ein Paar, das die Stadt verließ, um im Dorf zu leben // köyde yaşamak için şehri bırakan bir çift', 'a new hotel in Gornji Vakuf // ein neues Hotel in Gornji Vakuf // Gornji Vakuf’ta yeni bir otel', 'problems in Sarajevo’s traffic // Verkehrsprobleme in Sarajevo // Saraybosna trafiğindeki sorunlar'], 0),
        q('specific_information', 'Where do they sell their products? // Wo verkaufen sie ihre Produkte? // Ürünlerini nerede satıyorlar?', ['online and at the market in Bugojno // online und auf dem Markt in Bugojno // internetten ve Bugojno pazarında', 'only in Sarajevo // nur in Sarajevo // sadece Saraybosna’da', 'in a supermarket // im Supermarkt // süpermarkette'], 0),
        q('true_false', 'Nedim says that life in the village is easier. // Nedim sagt, das Leben im Dorf sei leichter. // Nedim köy hayatının daha kolay olduğunu söylüyor.', TF, 1),
        q('mc_comprehension', 'Has the move paid off financially? // Hat sich der Umzug finanziell gelohnt? // Taşınma maddi olarak değdi mi?', ['not yet // noch nicht // henüz değil', 'yes, very much // ja, sehr // evet, çok', 'they don’t say // sie sagen es nicht // söylemiyorlar'], 0),
      ],
      [['prokišnjavati', 'to leak (roof) // undicht sein (Dach) // akıtmak (çatı)'], ['poludjeti', 'to go mad // verrückt werden // aklını kaçırmak'], ['plastenik', 'polytunnel|greenhouse // der Folientunnel // sera'], ['usamljeno', 'lonely // einsam // yalnız'], ['proizvesti', 'to produce // produzieren // üretmek']]),
    x: [
      I('complete_sentence', 'Find the relative pronoun “whose” in the text and complete: “… u kući Nedimovog djeda, ___ je krov …” // Finde „dessen“: // “kimin”i bulun:', 'čiji'),
      K('word_categorization', [['pro village life (in the text) // für das Dorfleben // köy hayatının artısı', ['djeca su stalno vani', 'jedu ono što sami proizvedu', 'sretniji su']], ['con (in the text) // dagegen // eksisi', ['više posla', 'zimi je usamljeno', 'doktor je daleko']]]),
    ],
  },
  6: {
    i: 'Selma and Haris discuss: city or village? // Selma und Haris diskutieren: Stadt oder Dorf? // Selma ve Haris tartışıyor: şehir mi köy mü?',
    r: 'sto-se-tice',
    v: [
      v('radije bih', 'phrase', 'I’d rather // ich würde lieber // tercih ederim', { id: 'radije-bih-b1' }),
      v('u svakom slučaju', 'phrase', 'in any case // auf jeden Fall // her hâlükârda'),
    ],
    d: dl('City or village? // Stadt oder Dorf? // Şehir mi köy mü?', 'Selma and Haris are stuck in a traffic jam in Sarajevo. // Selma und Haris stecken in Sarajevo im Stau. // Selma ve Haris Saraybosna’da trafiğe takılmış.', [
      ['Haris', 'Evo, opet gužva. Kunem ti se, jednog dana ću se preseliti na selo.', 'Here we go, a traffic jam again. I swear, one day I’ll move to the countryside. // Da, schon wieder Stau. Ich schwör’s dir, eines Tages ziehe ich aufs Land. // İşte yine trafik. Yemin ederim, bir gün köye taşınacağım.'],
      ['Selma', 'Ti? Na selo? Ti koji ne možeš živjeti bez kafića i koncerata?', 'You? To the countryside? You, who can’t live without cafés and concerts? // Du? Aufs Land? Du, der ohne Cafés und Konzerte nicht leben kann? // Sen mi? Köye mi? Kafesiz ve konsersiz yaşayamayan sen mi?'],
      ['Haris', 'Ljudi se mijenjaju. Na selu je zrak mnogo čišći, nema buke, a kuće su znatno jeftinije nego stanovi ovdje.', 'People change. In the country the air is much cleaner, there’s no noise, and houses are considerably cheaper than flats here. // Menschen ändern sich. Auf dem Land ist die Luft viel sauberer, es gibt keinen Lärm, und Häuser sind deutlich billiger als Wohnungen hier. // İnsanlar değişir. Köyde hava çok daha temiz, gürültü yok, evler de buradaki dairelerden çok daha ucuz.'],
      ['Selma', 'To je tačno. Ali što se tiče posla, na selu nije tako lako naći posao kao u gradu. A i škole i bolnice su daleko.', 'That’s true. But as for work, in the country it isn’t as easy to find a job as in the city. And schools and hospitals are far away. // Das stimmt. Aber was die Arbeit betrifft, ist es auf dem Land nicht so leicht, einen Job zu finden, wie in der Stadt. Und Schulen und Krankenhäuser sind weit weg. // Doğru. Ama iş konusuna gelince, köyde iş bulmak şehirdeki kadar kolay değil. Okullar ve hastaneler de uzak.'],
      ['Haris', 'Mogao bih raditi od kuće, kao onaj par čiju sam priču čitao u novinama.', 'I could work from home, like that couple whose story I read in the paper. // Ich könnte von zu Hause arbeiten, wie das Paar, dessen Geschichte ich in der Zeitung gelesen habe. // Gazetede hikâyesini okuduğum çift gibi evden çalışabilirim.'],
      ['Selma', 'Ja bih ipak radije ostala u gradu. Volim kad mi je sve blizu. Ali vikend na selu – to da!', 'I’d still rather stay in the city. I like having everything close by. But a weekend in the country – yes, that! // Ich würde trotzdem lieber in der Stadt bleiben. Ich mag es, wenn alles nah ist. Aber ein Wochenende auf dem Land – das ja! // Ben yine de şehirde kalmayı tercih ederim. Her şeyin yakın olmasını seviyorum. Ama köyde bir hafta sonu – işte o olur!'],
      ['Haris', 'Dobro, u svakom slučaju, kad kupim kuću, ti si prvi gost.', 'OK, in any case, when I buy a house, you’re the first guest. // Gut, auf jeden Fall bist du der erste Gast, wenn ich ein Haus kaufe. // Peki, her hâlükârda ev aldığımda ilk misafir sensin.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Haris want to move? // Warum will Haris umziehen? // Haris neden taşınmak istiyor?', ['cleaner air, no noise, cheaper houses // sauberere Luft, kein Lärm, billigere Häuser // temiz hava, gürültü yok, ucuz evler', 'he lost his job // er hat seinen Job verloren // işini kaybetti', 'his family lives there // seine Familie lebt dort // ailesi orada yaşıyor'], 0),
      C('dialogue_comprehension', 'What is Selma’s main argument against the village? // Was ist Selmas Hauptargument gegen das Dorf? // Selma’nın köye karşı asıl argümanı ne?', ['work, schools and hospitals // Arbeit, Schulen und Krankenhäuser // iş, okullar ve hastaneler', 'the weather // das Wetter // hava', 'the neighbours // die Nachbarn // komşular'], 0),
      C('speaker_intention', '“Ti? Na selo?” – Selma is … // Selma ist … // Selma …', ['surprised and teasing // überrascht und neckt ihn // şaşırmış ve takılıyor', 'angry // wütend // kızgın', 'sad // traurig // üzgün'], 0),
      R('roleplay', 'Discuss with Haris where you would rather live. Use comparatives and give reasons. // Diskutiere mit Haris, wo du lieber leben würdest. // Haris’le nerede yaşamayı tercih edeceğinizi tartışın.', [
        ['Haris', 'A ti? Grad ili selo?', 'And you? City or village? // Und du? Stadt oder Dorf? // Ya sen? Şehir mi köy mü?'],
        ['Ti', '…', true],
        ['Haris', 'Zar ti ne bi bilo dosadno?', 'Wouldn’t you be bored? // Wäre dir nicht langweilig? // Sıkılmaz mıydın?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Listen to an interview with a raspberry farmer (fictional). // Hör ein Interview mit einem Himbeerbauern (fiktiv). // Bir ahududu çiftçisiyle röportajı dinleyin (kurgusal).',
    v: [
      n('malina', 'f', 'maline', 'raspberry // die Himbeere // ahududu'),
      n('otkupna cijena', 'f', 'otkupne cijene', 'purchase price (paid to farmers) // der Ankaufspreis // alım fiyatı'),
      n('sezonski radnik', 'm', 'sezonski radnici', 'seasonal worker // der Saisonarbeiter // mevsimlik işçi'),
    ],
    s: [
      s('Tokom berbe zapošljavamo sezonske radnike iz okolnih sela.', 'During the harvest we employ seasonal workers from the nearby villages. // Während der Ernte beschäftigen wir Saisonarbeiter aus den umliegenden Dörfern. // Hasat sırasında çevre köylerden mevsimlik işçi çalıştırıyoruz.', 'sezonske radnike'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is Fikret’s biggest problem? // Was ist Fikrets größtes Problem? // Fikret’in en büyük sorunu ne?', ['finding workers for the harvest // Arbeiter für die Ernte zu finden // hasat için işçi bulmak', 'too much rain // zu viel Regen // çok yağmur', 'no buyers // keine Käufer // alıcı yok'], 0, { i: LISTEN, a: '– Fikrete, koliko dugo se bavite malinama? – Petnaest godina. Počeo sam s malom njivom, a danas imam dva hektara. – Šta vam je danas najveći problem? – Radnici. Mladi odlaze u grad ili u inostranstvo, pa je sve teže naći ljude za berbu. Berba je kratka, a posla je mnogo. – A otkupna cijena? – Mijenja se svake godine. Nekad je dobra, nekad nije. Zato sad pravim i sok i džem, da ne zavisim samo od otkupa. – Da li biste preporučili mladima da ostanu na selu? – Bih, ali samo onima koji vole raditi. Selo nije za lijene. (Intervju je izmišljen.)' }),
      C('listen_select', 'Why does Fikret also make juice and jam? // Warum macht Fikret auch Saft und Marmelade? // Fikret neden meyve suyu ve reçel de yapıyor?', ['so as not to depend only on the purchase price // um nicht nur vom Ankaufspreis abzuhängen // sadece alım fiyatına bağlı kalmamak için', 'because raspberries are bad // weil die Himbeeren schlecht sind // ahudular kötü olduğu için', 'for his family only // nur für seine Familie // sadece ailesi için'], 0, { i: LISTEN, a: 'Zato sad pravim i sok i džem, da ne zavisim samo od otkupa.' }),
      Z('listen_complete', 'Mladi odlaze u grad ili u ___, pa je sve teže naći ljude za ___.', ['inostranstvo', 'berbu'], 'Young people leave for the city or abroad, so it’s harder and harder to find people for the harvest. // Junge Leute ziehen in die Stadt oder ins Ausland, deshalb wird es immer schwerer, Leute für die Ernte zu finden. // Gençler şehre ya da yurt dışına gidiyor, bu yüzden hasat için insan bulmak gittikçe zorlaşıyor.', { i: LISTEN, a: 'Mladi odlaze u grad ili u inostranstvo, pa je sve teže naći ljude za berbu.' }),
      C('listen_select', 'Who would Fikret recommend village life to? // Wem würde Fikret das Dorfleben empfehlen? // Fikret köy hayatını kime önerir?', ['to those who like to work // denen, die gern arbeiten // çalışmayı sevenlere', 'to everybody // allen // herkese', 'to nobody // niemandem // kimseye'], 0, { i: LISTEN, a: 'Bih, ali samo onima koji vole raditi. Selo nije za lijene.' }),
    ],
  },
  8: {
    i: 'Write a pros-and-cons essay: city or country? // Schreib einen Pro-und-Contra-Aufsatz: Stadt oder Land? // Artı-eksi yazısı yazın: şehir mi köy mü?',
    r: 's-jedne-strane s-druge-strane',
    v: [
      v('sve u svemu', 'phrase', 'all in all // alles in allem // sonuç olarak|kısacası'),
    ],
    s: [
      s('Sve u svemu, mislim da je život u manjem gradu najbolji kompromis.', 'All in all, I think life in a smaller town is the best compromise. // Alles in allem halte ich das Leben in einer kleineren Stadt für den besten Kompromiss. // Sonuç olarak, daha küçük bir şehirde yaşamanın en iyi uzlaşma olduğunu düşünüyorum.', 'Sve u svemu'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Essay (130–170 words): “Gdje je bolje živjeti – u gradu ili na selu?” Introduction, advantages and disadvantages of both, your conclusion. Use comparatives (mnogo …, nije tako … kao), s jedne strane / s druge strane, and at least one relative clause with koji or čiji. // Aufsatz (130–170 Wörter): „Wo lebt es sich besser – in der Stadt oder auf dem Land?“ // Deneme (130–170 kelime): “Nerede yaşamak daha iyi – şehirde mi köyde mi?”', 130, 170,
        'Mnogi ljudi se pitaju gdje je bolje živjeti – u gradu ili na selu. Odgovor zavisi od toga šta nam je u životu najvažnije.\nS jedne strane, grad nudi mnogo više mogućnosti. Lakše je naći posao, a škole, bolnice i kulturna ponuda su na dohvat ruke. Za mlade ljude, čiji su prijatelji uglavnom u gradu, to je velika prednost. S druge strane, život u gradu je užurban, stanovi su sve skuplji, a zrak nije tako čist kao na selu.\nSelo nudi mir, prirodu i jeftiniji život. Djeca se mogu igrati vani, a ljudi se međusobno poznaju. Međutim, na selu je teže naći posao, a do doktora treba putovati.\nSve u svemu, mislim da nema jednog tačnog odgovora. Za mene bi idealan bio manji grad koji je blizu prirode, ali ima sve što je potrebno za svakodnevni život.',
        ck('Introduction, pros and cons, conclusion. // Einleitung, Pro und Contra, Schluss. // Giriş, artılar ve eksiler, sonuç.', 'Comparatives and s jedne / s druge strane. // Komparative und s jedne / s druge strane. // Karşılaştırmalar ve s jedne / s druge strane.', 'At least one relative clause (koji/čiji). // Mindestens ein Relativsatz. // En az bir ilgi cümlesi.', 'len'), { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Talk about your ideal place to live. // Sprich über deinen idealen Wohnort. // İdeal yaşam yerinizden söz edin.',
    v: [
      v('na dohvat ruke', 'phrase', 'within reach|close at hand // in Reichweite // el altında'),
      v('daleko od svega', 'phrase', 'far from everything // weit weg von allem // her şeyden uzak'),
    ],
    s: [
      s('Volio bih živjeti u mjestu gdje mi je sve na dohvat ruke.', 'I’d like to live in a place where everything is close at hand. // Ich würde gern an einem Ort leben, wo alles in Reichweite ist. // Her şeyin el altında olduğu bir yerde yaşamak isterdim.', 'na dohvat ruke', { alt: ['Voljela bih živjeti u mjestu gdje mi je sve na dohvat ruke.'] }),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Describe your ideal place to live (1–2 minutes): city, town or village; why; compare it with where you live now. // Beschreibe deinen idealen Wohnort (1–2 Minuten). // İdeal yaşam yerinizi anlatın (1–2 dakika).', m: 'Sada živim u Londonu, koji je ogroman i užurban grad. Moje idealno mjesto bi bilo mnogo manje – možda grad kao Mostar ili Tuzla. Tamo je život sporiji i jeftiniji, a ipak imaš kafiće, kino i dobru bolnicu. Volio bih imati malu kuću s baštom, čiji bi prozori gledali na rijeku. Ne bih želio živjeti daleko od svega, ali ni u neboderu. Ukratko, tražim mir, ali ne samoću.' }),
      P('answer_spoken_question', { q: 'Šta ti najviše nedostaje kad si u gradu, a šta kad si na selu?', m: 'U gradu mi nedostaje tišina i priroda, a na selu mi nedostaju prijatelji i kafići.' }),
    ],
  },
  10: {
    i: 'Review: city and country vocabulary, comparisons, čiji. // Wiederholung: Stadt und Land, Vergleiche, čiji. // Tekrar: şehir ve köy kelimeleri, karşılaştırmalar, čiji.',
    r: '*', xm: 6,
    s: [
      s('To je komšinica čiji voćnjak je najljepši u selu.', 'That’s the neighbour whose orchard is the most beautiful in the village. // Das ist die Nachbarin, deren Obstgarten der schönste im Dorf ist. // Bu, meyve bahçesi köyün en güzeli olan komşu.', 'čiji', { alt: ['To je komšinica čiji je voćnjak najljepši u selu.'] }),
    ],
    xa: 'o0 d0',
    x: [
      C('case_selection', 'Upoznao sam pisca ___ knjigu čitam. // … // …', ['čiju', 'čija', 'čiji'], 0, { x: 'knjigu = f. accusative → čiju. // f. Akkusativ. // dişil belirtme.' }),
      C('correct_sentence_selection', WHICH, ['Grad je mnogo bučniji od sela.', 'Grad je mnogo više bučniji od sela.', 'Grad je mnogo bučan od sela.'], 0),
      I('translate_sentence', 'Translate: “Rents are getting higher and higher.” // Übersetze: „Die Mieten werden immer höher.“ // Çevirin: “Kiralar gittikçe yükseliyor.”', 'Kirije su sve veće.|Kirije su sve više.|Kirije su sve skuplje.|Stanarine su sve veće.'),
      C('listen_select', 'Why did Amra’s parents move to the village? // Warum sind Amras Eltern ins Dorf gezogen? // Amra’nın annesi babası neden köye taşındı?', ['They retired and wanted peace. // Sie sind in Rente und wollten Ruhe. // Emekli oldular ve huzur istediler.', 'They lost their flat. // Sie haben ihre Wohnung verloren. // Dairelerini kaybettiler.', 'For work. // Wegen der Arbeit. // İş için.'], 0, { i: LISTEN, a: 'Moji roditelji su se, kad su otišli u penziju, preselili u djedovu kuću na selu. Kažu da im je dosta gužve i buke. Sad imaju baštu i kokoške, i mama kaže da nikad nije bila sretnija.' }),
      R('interactive_conversation', 'A friend from abroad asks where in BiH they should live for a year. Recommend and compare places. // Ein Freund fragt, wo in BiH er ein Jahr leben sollte. Empfiehl und vergleiche. // Yurt dışından bir arkadaş BiH’de bir yıl nerede yaşaması gerektiğini soruyor. Önerin ve karşılaştırın.', [
        ['Tom', 'Dolazim na godinu dana. Sarajevo ili neki manji grad?', 'I’m coming for a year. Sarajevo or a smaller town? // Ich komme für ein Jahr. Sarajevo oder eine kleinere Stadt? // Bir yıllığına geliyorum. Saraybosna mı, daha küçük bir şehir mi?'],
        ['Ti', '…', true],
        ['Tom', 'A šta je s kirijama? Jesu li mnogo veće u Sarajevu?', 'And what about rents? Are they much higher in Sarajevo? // Und die Mieten? Sind sie in Sarajevo viel höher? // Kiralar ne durumda? Saraybosna’da çok mu yüksek?'],
        ['Ti', '…', true],
        ['Tom', 'Hvala! Mislim da ću probati pola godine ovdje, pola tamo.', 'Thanks! I think I’ll try half a year here, half there. // Danke! Ich glaube, ich probiere ein halbes Jahr hier, ein halbes dort. // Teşekkürler! Sanırım yarım yıl burada, yarım yıl orada deneyeceğim.'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
