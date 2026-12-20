const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { rev } = require('./_x');

// B2 c21 — Yöresel Mutfak (converb-ene-kadar). Cooking show, chef and friends are fictional.
const ch = {
  1: {
    i: 'Cooking verbs: drain, whisk, sprinkle, mash, wrap, rest, brew, add; by eye; reach the right consistency. // Kochverben. // Glagoli kuhanja.',
    r: 'dogramak kavurmak haslamak yogurmak karistirmak kivam',
    v: [
      vb('süzmek', 'süzüyorum', 'to drain|to strain // abgießen|abseihen // ocijediti|procijediti'),
      vb('çırpmak', 'çırpıyorum', 'to whisk|to beat // schlagen|verquirlen // umutiti|mutiti'),
      vb('serpmek', 'serpiyorum', 'to sprinkle // streuen // posuti'),
      vb('ezmek', 'eziyorum', 'to mash|to crush // zerdrücken|stampfen // zgnječiti|izgnječiti'),
      vb('sarmak', 'sarıyorum', 'to wrap|to roll (e.g. vine leaves) // einwickeln|rollen // zamotati|saviti'),
      vb('dinlendirmek', 'dinlendiriyorum', 'to let rest (dough, meat) // ruhen lassen // ostaviti da odmori'),
      vb('demlemek', 'demliyorum', 'to brew|to steep (tea) // ziehen lassen (Tee) // pustiti da odstoji (čaj)'),
      vb('eklemek', 'ekliyorum', 'to add // hinzufügen // dodati'),
      ph('göz kararı', 'by eye|by rule of thumb // nach Augenmaß // od oka'),
      ph('kıvamına gelmek', 'to reach the right consistency // die richtige Konsistenz erreichen // dobiti pravu gustinu'),
    ],
    s: [
      s('Makarnayı haşladıktan sonra suyunu süzün.', 'After boiling the pasta, drain the water. // Nach dem Kochen die Nudeln abgießen. // Nakon kuhanja tjesteninu ocijedite.', 'süzün'),
      s('Yumurtaları şekerle köpük köpük olana kadar çırpın.', 'Beat the eggs with the sugar until frothy. // Eier mit Zucker schaumig schlagen. // Jaja s šećerom mutite dok ne postanu pjenasta.', 'çırpın'),
      s('Pişince üzerine biraz maydanoz serpin.', 'Once cooked, sprinkle a little parsley on top. // Am Ende Petersilie darüberstreuen. // Kad se skuha, pospite malo peršuna.', 'serpin'),
      s('Haşlanmış patatesleri çatalla ezin.', 'Mash the boiled potatoes with a fork. // Kartoffeln mit der Gabel zerdrücken. // Kuhani krompir izgnječite viljuškom.', 'ezin'),
      s('Babaannem yaprak sarmayı bir saatte sarar.', 'My grandmother rolls the vine-leaf sarma in an hour. // Meine Oma rollt die Weinblätter in einer Stunde. // Moja nena zamota sarmu od lišća vinove loze za sat.', 'sarar'),
      s('Hamuru üzerini örterek yarım saat dinlendirin.', 'Cover the dough and let it rest for half an hour. // Teig zugedeckt 30 Minuten ruhen lassen. // Tijesto pokrijte i ostavite da odmori pola sata.', 'dinlendirin'),
      s('Çayı en az on dakika demlemek lazım.', 'The tea needs to brew for at least ten minutes. // Der Tee muss mindestens zehn Minuten ziehen. // Čaj treba odstojati najmanje deset minuta.', 'demlemek'),
      s('Sosa bir tutam tuz ekleyin.', 'Add a pinch of salt to the sauce. // Eine Prise Salz zur Soße geben. // U sos dodajte prstohvat soli.', 'ekleyin'),
      s('Annem hiçbir şeyi tartmaz, her şeyi göz kararı koyar.', 'My mother never weighs anything; she puts everything in by eye. // Meine Mutter wiegt nie, alles nach Augenmaß. // Majka ništa ne vaga, sve stavlja od oka.', 'göz kararı'),
      s('Muhallebi kıvamına gelince ocaktan alın.', 'Once the milk pudding has thickened properly, take it off the heat. // Wenn der Pudding dick ist, vom Herd nehmen. // Kad muhalebija dobije pravu gustinu, sklonite je s ringle.', 'kıvamına gelince'),
    ],
    x: [
      M('word_matching', [['süzmek', 'to drain // abgießen // ocijediti'], ['çırpmak', 'to whisk // schlagen // umutiti'], ['serpmek', 'to sprinkle // streuen // posuti'], ['ezmek', 'to mash // zerdrücken // zgnječiti'], ['demlemek', 'to brew // ziehen lassen // pustiti da odstoji']]),
      K('word_categorization', [['with liquid // mit Flüssigkeit // s tekućinom', ['haşlamak', 'süzmek', 'demlemek']], ['with dough // mit Teig // s tijestom', ['yoğurmak', 'dinlendirmek', 'açmak']]]),
      C('vocabulary_in_context', 'Krema için yumurta aklarını iyice ___.', ['çırpın', 'süzün', 'sarın'], 0),
      C('synonym_selection', 'Closest to "göz kararı"? // Am nächsten? // Najbliže?', ['tahminen, ölçmeden', 'tam ölçüyle', 'gözlerini kapatarak'], 0),
      I('vocabulary_recall', 'Turkish verb for "to add"? // Türkisch für „hinzufügen“? // Turski za „dodati“?', 'eklemek'),
      O('word_ordering', 'Build: Let the dough rest for an hour. // Bilde den Satz. // Složi rečenicu.', 'Hamuru bir saat dinlendirin'),
    ],
  },
  2: {
    i: 'Reading: Gaziantep, UNESCO city of gastronomy – baklava, pistachios, katmer and beyran. // Lesen: Gaziantep, Stadt der Gastronomie. // Čitanje: Gaziantep, grad gastronomije.',
    r: 'yoresel lezzet baklava kebap lahmacun tescil',
    v: [
      n('gastronomi', 'gastronomy // die Gastronomie // gastronomija'),
      ph('Antep fıstığı', 'pistachio (Antep pistachio) // die Pistazie // pistać (antepski)'),
      ph('coğrafi işaret', 'geographical indication (protected origin) // die geschützte Herkunftsangabe // geografska oznaka'),
      n('katmer', 'katmer (thin flaky pastry with pistachio and cream) // Katmer (Blätterteiggebäck) // katmer (tanko lisnato tijesto s pistaćima)'),
      n('beyran', 'beyran (spicy lamb and rice soup) // Beyran (Lammsuppe) // bejran (začinjena supa od janjetine i riže)'),
    ],
    s: [
      s('Gastronomi turizmi son yıllarda çok gelişti.', 'Food tourism has developed a lot in recent years. // Kulinarischer Tourismus ist stark gewachsen. // Gastronomski turizam se posljednjih godina jako razvio.', 'Gastronomi'),
      s('Antep fıstığı bu yıl yine çok pahalı.', 'Pistachios are very expensive again this year. // Pistazien sind dieses Jahr wieder teuer. // Pistaći su i ove godine jako skupi.', 'Antep fıstığı'),
      s('Ürünün coğrafi işaret tescili, onu taklitlerden korur.', 'Registration as a geographical indication protects the product from imitations. // Die Herkunftsangabe schützt vor Nachahmungen. // Registracija geografske oznake štiti proizvod od imitacija.', 'coğrafi işaret'),
      s('Gaziantep\'te kahvaltıda katmer yemek bir gelenek.', 'In Gaziantep it\'s a tradition to eat katmer for breakfast. // In Gaziantep isst man Katmer zum Frühstück. // U Gaziantepu je tradicija jesti katmer za doručak.', 'katmer'),
      s('Sabahın erken saatinde beyran içmek için kuyruğa girdik.', 'We queued early in the morning to have beyran. // Frühmorgens standen wir für Beyran an. // Rano ujutro smo stali u red za bejran.', 'beyran'),
    ],
    rd: rd('Bir gastronomi şehri: Gaziantep', 'culture',
      'BİR GASTRONOMİ ŞEHRİ: GAZİANTEP\n\nTürkiye\'de "Nerede iyi yemek yenir?" diye sorduğunuzda, cevaplardan biri neredeyse her zaman Gaziantep olur. Güneydoğu Anadolu\'daki bu şehir, 2015 yılında UNESCO Yaratıcı Şehirler Ağı\'na gastronomi alanında katılmıştır.\n\nŞehrin mutfağı, yüzyıllar boyunca farklı kültürlerin buluştuğu bir ticaret yolunun üzerinde gelişmiştir. Bu yüzden Gaziantep sofrasında hem Anadolu\'nun hem de Orta Doğu\'nun izlerini bulmak mümkündür. Yerel halk arasında yapılan bir şakaya göre, Antepli bir aile yıl boyunca her gün farklı bir yemek pişirebilir ve yine de bütün tarifleri bitiremez.\n\nGaziantep denince akla ilk gelen tatlı, şüphesiz baklavadır. İnce açılmış yufka katları arasına Antep fıstığı serpilir, tepsideki baklava altın rengini alana kadar fırında pişirilir ve ardından üzerine şerbet dökülür. Antep baklavası, 2013 yılında Avrupa Birliği\'nde coğrafi işaret olarak tescil edilmiştir; bu, AB\'de tescil edilen ilk Türk ürünü olarak bilinmektedir.\n\nAma Gaziantep yalnızca tatlıdan ibaret değildir. Güne erken başlayanlar, kuzu eti ve pirinçle hazırlanan acılı bir çorba olan beyranı tercih eder. Bazıları ise sabah kahvaltısında, fıstık ve kaymakla yapılan çıtır bir hamur işi olan katmeri yer. Öğle yemeğinde lahmacun, kebaplar ve çeşit çeşit dolma sofradaki yerini alır.\n\nGaziantep mutfağının bir başka özelliği, ustalığın nesilden nesile aktarılmasıdır. Birçok baklava ustası mesleği babasından ya da ustasından, yıllarca yanında çalışarak öğrenmiştir. Bir usta adayının yufkayı "kâğıt gibi" açabilene kadar yıllarca çalışması gerektiği söylenir.\n\nKısacası Gaziantep\'e giden biri, kilo almadan dönmeyi pek ummamalıdır.',
      null,
      [
        q('main_idea', 'Metnin ana fikri nedir?', ['Gaziantep\'in zengin ve ünlü mutfak kültürü', 'Baklavanın nasıl yapıldığı', 'Gaziantep\'in tarihî binaları'], 0),
        q('specific_information', 'Gaziantep UNESCO Yaratıcı Şehirler Ağı\'na ne zaman katıldı?', ['2015\'te', '2013\'te', '2005\'te'], 0),
        q('mc_comprehension', 'Beyran nedir?', ['Kuzu eti ve pirinçle yapılan acılı bir çorba', 'Fıstıklı bir tatlı', 'Bir çeşit ekmek'], 0),
        q('true_false', 'Metne göre baklava ustaları mesleği genelde okulda öğrenir.', ['Doğru', 'Yanlış'], 1, 'They learn it from a father or master, over years. // Vom Vater oder Meister. // Od oca ili majstora.'),
        q('contextual_vocabulary', '"Nesilden nesile aktarılmak" ne anlama geliyor?', ['büyüklerden gençlere geçmek', 'başka bir şehre taşınmak', 'unutulmak'], 0),
      ],
      [['ağ', 'network // Netzwerk // mreža'], ['iz', 'trace // Spur // trag'], ['kat', 'layer // Schicht // sloj'], ['şerbet', 'syrup // Sirup // šerbe, sirup'], ['kaymak', 'clotted cream // dicke Sahne // kajmak'], ['ummak', 'to hope, expect // hoffen, erwarten // nadati se']]),
    x: [
      O('sentence_ordering', 'Order how baklava is made (from the text). // Ordne die Schritte. // Poredaj korake.', 'Yufka ince açılır. || Katların arasına fıstık serpilir. || Baklava fırında altın rengini alana kadar pişirilir. || Üzerine şerbet dökülür.'),
      C('specific_information', 'What was registered in the EU in 2013? // Was wurde 2013 in der EU registriert? // Šta je registrovano u EU 2013?', ['Antep baklavası', 'beyran', 'katmer'], 0),
      M('word_matching', [['beyran', 'spicy lamb and rice soup // scharfe Lammsuppe // začinjena supa'], ['katmer', 'pistachio-and-cream pastry // Gebäck mit Pistazie // pecivo s pistaćima'], ['baklava', 'syrup-soaked layered dessert // Sirupgebäck // slatkiš sa šerbetom'], ['lahmacun', 'thin flatbread with minced meat // Fladen mit Hackfleisch // tanki somun s mljevenim mesom']]),
      W('short_message', 'You\'re going to Gaziantep for one day. Write a short plan to a friend (50–70 words): what you\'ll eat when, using -(y)AnA kadar once. // Ein Tag in Gaziantep: Essplan. // Jedan dan u Gaziantepu: plan jela.', 50, 70, 'Selam Ela! Cumartesi Antep\'teyim, planım hazır: Sabah erkenden beyran içeceğim, sonra katmerle kahvaltı yapacağım. Öğlene kadar çarşıda gezip fıstık alacağım. Öğle yemeğinde lahmacun, akşam da kebap var. Tabii baklava olmadan dönmek yok! Akşam trenine kadar ne kadar yiyebilirsem artık. Sen de gelmek ister misin?', ['meal plan // Essplan // plan obroka', '-(y)AnA kadar']),
    ],
  },
  3: {
    i: 'Until: V-(y)AnA kadar (pembeleşene kadar = until it turns pink); -(y)IncAyA kadar. // Bis: -(y)AnA kadar. // Dok ne: -(y)AnA kadar.',
    r: 'kavurmak kisik-ates firin tencere',
    v: [
      ph('altın rengi', 'golden (colour) // goldbraun // zlatna boja|zlatno-smeđe'),
      ph('orta ateş', 'medium heat // mittlere Hitze // srednja vatra'),
    ],
    s: [
      s('Börek altın rengi alınca fırından çıkarın.', 'When the börek turns golden, take it out of the oven. // Wenn der Börek goldbraun ist, herausnehmen. // Kad burek dobije zlatnu boju, izvadite ga iz rerne.', 'altın rengi'),
      s('Soğanları orta ateşte kavurun.', 'Fry the onions over medium heat. // Zwiebeln bei mittlerer Hitze anbraten. // Luk pržite na srednjoj vatri.', 'orta ateşte'),
    ],
    g: gn('tr-g-converb-ene-kadar', 'V-(y)AnA kadar = "until". It attaches to the verb stem (with -y- after vowels), no personal ending: pişene kadar (until it\'s cooked), kaynayana kadar (until it boils), ben gelene kadar (until I come). The subject of the until-clause can differ from the main clause: Sen gelene kadar ben yemeği hazırlarım. Recipes use it constantly: Soğanlar pembeleşene kadar kavurun. Su kaynayana kadar bekleyin. A common variant is -(y)IncAyA kadar (gelinceye kadar), slightly more formal. Negative -mAyAnA kadar is unusual; Turkish prefers -mAdAn: Su kaynamadan pirinci eklemeyin (Don\'t add the rice before the water boils). With nouns: akşama kadar, yarına kadar (dative + kadar). // V-(y)AnA kadar = bis. Am Verbstamm, ohne Personalendung: pişene kadar, kaynayana kadar, ben gelene kadar. Das Subjekt kann wechseln: Sen gelene kadar ben yemeği hazırlarım. In Rezepten ständig: Soğanlar pembeleşene kadar kavurun. Variante: -(y)IncAyA kadar (gelinceye kadar), formeller. Verneint lieber -mAdAn: Su kaynamadan pirinci eklemeyin. Mit Nomen: akşama kadar. // V-(y)AnA kadar = dok ne / sve do. Na glagolsku osnovu, bez ličnog nastavka: pişene kadar, kaynayana kadar, ben gelene kadar. Subjekat može biti različit: Sen gelene kadar ben yemeği hazırlarım. U receptima stalno: Soğanlar pembeleşene kadar kavurun. Varijanta: -(y)IncAyA kadar (gelinceye kadar), formalnije. Za negaciju se radije koristi -mAdAn: Su kaynamadan pirinci eklemeyin. S imenicama: akşama kadar.', [
      ['Şeker eriyene kadar karıştırmaya devam edin.', 'Keep stirring until the sugar dissolves. // Rühren, bis der Zucker sich auflöst. // Miješajte dok se šećer ne otopi.'],
      ['Misafirler gelene kadar sofrayı kurmuş olalım.', 'Let\'s have the table set by the time the guests arrive. // Bis die Gäste kommen, soll der Tisch gedeckt sein. // Postavimo sto dok gosti ne dođu.'],
    ]),
    x: [
      Z('affix_exercise', 'Su kayna___ kadar bekleyin. · Soğanlar pembeleş___ kadar kavurun. · Ben gel___ kadar fırını açma!', ['yana :: yana,yınca,yıp', 'ene :: ene,ince,ip', 'ene :: ene,ince,dikten']),
      I('sentence_transformation', 'Combine with -(y)AnA kadar: Fırında pişirin. Üstü kızarsın. → Üstü … fırında pişirin. // Verbinde. // Spoji.', 'Üstü kızarana kadar fırında pişirin.'),
      C('mc_comprehension', '"Sen dönene kadar yemek hazır olur." means… // bedeutet … // znači…', ['The food will be ready by the time you get back. // Bis du zurück bist, ist das Essen fertig. // Dok se vratiš, jelo će biti gotovo.', 'When you get back, start cooking. // Wenn du zurück bist, koch. // Kad se vratiš, kuhaj.', 'You can\'t come back until the food is ready. // Komm erst, wenn es fertig ist. // Ne vraćaj se dok jelo ne bude gotovo.'], 0),
      C('correct_sentence_selection', 'Which is more natural? // Was ist natürlicher? // Šta je prirodnije?', ['Su kaynamadan pirinci eklemeyin.', 'Su kaynamayana kadar pirinci eklemeyin.', 'Su kaynayana kadar pirinci ekleyin.'], 0),
      O('word_ordering', 'Build: Stir until it thickens. // Bilde den Satz. // Složi rečenicu.', 'Koyulaşana kadar karıştırın'),
    ],
  },
  4: {
    i: 'Listening: a TV cooking show – making lahmacun at home (fictional chef). // Hören: eine Kochshow (fiktiv). // Slušanje: kulinarska emisija (izmišljeno).',
    r: 'lahmacun hamur kiyma salca pul-biber',
    v: [
      n('şef', 'chef // der Koch|Chefkoch // šef kuhinje|kuhar'),
      n('tepsi', 'baking tray // das Backblech // pleh|tepsija'),
      n('maya', 'yeast // die Hefe // kvasac'),
    ],
    s: [
      s('Şef, tarifini izleyicilerle adım adım paylaştı.', 'The chef shared his recipe with viewers step by step. // Der Koch zeigte sein Rezept Schritt für Schritt. // Kuhar je recept podijelio s gledaocima korak po korak.', 'Şef'),
      s('Tepsiyi yağlayıp hamuru yayın.', 'Grease the tray and spread the dough. // Blech einfetten und Teig verteilen. // Namastite pleh i razvucite tijesto.', 'Tepsiyi'),
      s('Maya ılık suyla daha iyi çalışır.', 'Yeast works better with lukewarm water. // Hefe arbeitet besser mit lauwarmem Wasser. // Kvasac bolje djeluje s mlakom vodom.', 'Maya'),
    ],
    x: [
      C('extended_listening', 'Why does the chef bake lahmacun on an upside-down tray? // Warum umgedrehtes Blech? // Zašto okrenut pleh?', ['to imitate a hot stone oven // um einen Steinofen nachzuahmen // da imitira kamenu peć', 'because it\'s easier to clean // leichter zu putzen // lakše se čisti', 'to make it thicker // dicker machen // da bude deblje'], 0, { a: '(Kurgusal bir yemek programı.) Şef Kerem: Merhaba sevgili izleyiciler! Bugün evde lahmacun yapıyoruz. Önce hamur: Un, tuz, bir tutam şeker, biraz maya ve ılık su. Hamuru pürüzsüz olana kadar yoğuruyoruz, sonra üzerini örtüp bir saat dinlendiriyoruz. Bu arada iç harcı hazırlıyoruz: Kıymayı soğan, domates, biber, maydanoz, salça ve pul biberle karıştırıyoruz. Şimdi püf noktası: Evdeki fırın, taş fırın kadar ısınmaz. Bu yüzden tepsiyi ters çevirip fırının en altına koyuyoruz ve fırını en yüksek ısıya getiriyoruz. Tepsi iyice ısınana kadar en az yirmi dakika bekliyoruz. Hamuru ince açıp harcı yayıyoruz ve sıcak tepsinin üzerinde beş altı dakika pişiriyoruz. Kenarları kızarınca hazır! Üzerine limon sıkıp maydanozla sarıyoruz. Afiyet olsun!' }),
      C('listen_select', 'How long does the dough rest? // Wie lange ruht der Teig? // Koliko tijesto odmara?', ['one hour // eine Stunde // sat vremena', 'ten minutes // zehn Minuten // deset minuta', 'overnight // über Nacht // preko noći'], 0, { a: 'Hamuru pürüzsüz olana kadar yoğuruyoruz, sonra üzerini örtüp bir saat dinlendiriyoruz.' }),
      M('listen_match', [['hamur', 'un, tuz, maya, ılık su'], ['iç harç', 'kıyma, soğan, domates, salça'], ['pişirme', 'ters tepside beş altı dakika'], ['servis', 'limon ve maydanoz']], { a: 'Un, tuz, bir tutam şeker, biraz maya ve ılık su. Kıymayı soğan, domates, biber, maydanoz, salça ve pul biberle karıştırıyoruz. Sıcak tepsinin üzerinde beş altı dakika pişiriyoruz. Üzerine limon sıkıp maydanozla sarıyoruz.' }),
      Z('listen_complete', 'Tepsi iyice ___ kadar en az yirmi dakika bekliyoruz.', ['ısınana :: ısınana,ısınınca,ısınıp'], null, { a: 'Tepsi iyice ısınana kadar en az yirmi dakika bekliyoruz.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Hamuru pürüzsüz olana kadar yoğuruyoruz.', { a: 'Hamuru pürüzsüz olana kadar yoğuruyoruz.' }),
    ],
  },
  5: {
    i: 'Writing: a clear recipe – ingredients, steps with time clauses, tips. // Schreiben: ein Rezept. // Pisanje: recept.',
    r: 'malzeme tarif-b1 su-bardagi cay-kasigi tutam',
    v: [
      n('zeytinyağı', 'olive oil // das Olivenöl // maslinovo ulje'),
      n('şerbet', 'syrup (for desserts)|sherbet drink // der Sirup|Scherbett // šerbe|sirup'),
      ph('püf noktası', 'the trick|key tip // der Kniff|Trick // tajna|caka'),
    ],
    s: [
      s('Zeytinyağlı yemekler genelde soğuk yenir.', 'Dishes cooked in olive oil are usually eaten cold. // Olivenölgerichte isst man meist kalt. // Jela s maslinovim uljem obično se jedu hladna.', 'Zeytinyağlı'),
      s('Şerbeti soğuk baklavaya sıcak dökün, yoksa baklava hamur olur.', 'Pour hot syrup on cold baklava, otherwise it goes soggy. // Heißen Sirup auf kalte Baklava, sonst wird sie matschig. // Vruće šerbe prelijte preko hladne baklave, inače će se razmekšati.', 'Şerbeti'),
      s('Bu tarifin püf noktası, hamuru çok ince açmak.', 'The trick with this recipe is to roll the dough very thin. // Der Trick: den Teig sehr dünn ausrollen. // Tajna ovog recepta je jako tanko razvući tijesto.', 'püf noktası'),
    ],
    x: [
      O('sentence_ordering', 'Order the recipe steps for mercimek çorbası. // Ordne die Schritte. // Poredaj korake.', 'Soğanı doğrayıp tereyağında kavurun. || Salçayı ekleyip bir dakika karıştırın. || Yıkanmış mercimeği ve suyu ekleyin. || Mercimekler dağılana kadar kısık ateşte pişirin. || Çorbayı blenderdan geçirip limonla servis edin.'),
      I('sentence_transformation', 'Recipe style (imperative + -AnA kadar): Kızarmasını bekle, sonra çevir. → Kızar… // Rezeptstil. // Stil recepta.', 'Kızarana kadar bekleyin, sonra çevirin.|Kızarana kadar bekle, sonra çevir.|Kızarınca çevirin.'),
      C('correct_sentence_selection', 'Which line fits a written recipe? // Welche Zeile passt? // Koji red odgovara?', ['Patatesleri yumuşayana kadar haşlayın.', 'Patatesleri ben genelde biraz haşlıyorum galiba.', 'Patates haşlanır mı acaba?'], 0),
      W('description', 'Write a recipe (120–160 words) for a dish from your region or family: title, servings, ingredients list, numbered steps (use at least two -(y)AnA kadar and one -mAdAn), and one püf noktası. // Rezept (120–160 Wörter). // Recept (120–160 riječi).', 120, 160, 'KRUMPİRUŠA (Bosna usulü patatesli börek) – 6 kişilik\n\nMalzemeler:\n- 500 gram yufka\n- 1 kilo patates\n- 1 büyük soğan\n- 1 su bardağı sıvı yağ\n- Tuz, karabiber\n\nYapılışı:\n1. Patatesleri soyup küçük küpler hâlinde doğrayın.\n2. Soğanı ince doğrayıp patatesle karıştırın; tuz ve karabiber ekleyin.\n3. Yufkayı masaya serin, üzerine yağ sürün ve harcı bir kenarına dizin.\n4. Yufkayı rulo şeklinde sarın ve tepside spiral hâline getirin.\n5. Fırını 200 dereceye ısıtın; fırın iyice ısınmadan böreği içine koymayın.\n6. Börek altın rengi alana kadar yaklaşık 45 dakika pişirin.\n7. Fırından çıkarınca üzerine biraz su serpin ve bir bezle örtün; yumuşayana kadar on dakika dinlendirin.\n\nPüf noktası: Patatesleri önceden haşlamayın; çiğ olarak koyarsanız börek daha lezzetli olur.', ['ingredients // Zutaten // sastojci', 'numbered steps // nummerierte Schritte // numerisani koraci', '-(y)AnA kadar ×2, -mAdAn', 'tip // Tipp // savjet'], { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: dinner with friends – who cooks, who brings what (fictional). // Dialog: Abendessen mit Freunden – wer kocht? // Dijalog: večera s prijateljima – ko kuha?',
    r: 'sofra misafir ikram-etmek elinize-saglik afiyet-olsun',
    v: [
      n('imece', 'communal work|joint effort // die Gemeinschaftsarbeit // moba|zajednički rad'),
      ph('mutfak kültürü', 'food culture|culinary culture // die Esskultur // kulinarska kultura'),
      v('yaygın', 'adjective', 'widespread|common // verbreitet // raširen|uobičajen'),
    ],
    s: [
      s('Köyde düğün yemekleri imeceyle hazırlanırdı.', 'In the village, wedding meals used to be prepared as a joint effort. // Im Dorf kochte man Hochzeitsessen gemeinsam. // Na selu su se svadbena jela spremala mobom.', 'imeceyle'),
      s('Her bölgenin mutfak kültürü farklıdır.', 'Each region\'s food culture is different. // Jede Region hat ihre Esskultur. // Svaka regija ima drugačiju kulinarsku kulturu.', 'mutfak kültürü'),
      s('Bu yemek Ege\'de çok yaygındır.', 'This dish is very common in the Aegean region. // Dieses Gericht ist in der Ägäis verbreitet. // Ovo jelo je jako rašireno na Egejskoj obali.', 'yaygındır'),
    ],
    d: dl('Cumartesi akşamı kim pişirecek? // Wer kocht am Samstag? // Ko kuha u subotu?', 'Fictional: four flatmates plan a dinner for friends via a voice call. // Fiktiv: vier Mitbewohner planen ein Essen. // Izmišljeno: četvero cimera planira večeru.', [
      ['Zeynep', 'Cumartesi on iki kişiyiz. Bence imece yapalım: Herkes bir şey pişirsin, kimse sabahtan akşama kadar mutfakta kalmasın.', 'There\'ll be twelve of us on Saturday. I think we should make it a joint effort: everyone cooks something, so no one\'s stuck in the kitchen from morning till night. // Samstag sind wir zwölf. Lasst uns zusammen kochen: jeder etwas, niemand den ganzen Tag in der Küche. // U subotu nas je dvanaest. Mislim da napravimo mobu: svako nešto skuha, da niko ne bude u kuhinji od jutra do mraka.'],
      ['Adnan', 'Ben burek yaparım. Ama baştan söyleyeyim: Bizde burek sadece etli olur. Peynirliye "sirnica" deriz, ıspanaklıya "zeljanica".', 'I\'ll make burek. But let me say from the start: for us burek is only with meat. With cheese we call it "sirnica", with spinach "zeljanica". // Ich mache Burek – bei uns nur mit Fleisch. Mit Käse heißt es Sirnica, mit Spinat Zeljanica. // Ja ću napraviti burek. Ali odmah da kažem: kod nas je burek samo s mesom. Sa sirom je sirnica, sa zeljem zeljanica.'],
      ['Zeynep', 'Biliyorum, geçen sefer bunu yarım saat tartıştık! Tamam, etli olsun. Ben de mercimek çorbası ve zeytinyağlı fasulye yaparım.', 'I know, last time we argued about that for half an hour! OK, meat it is. I\'ll make lentil soup and green beans in olive oil. // Ich weiß, letztes Mal haben wir eine halbe Stunde gestritten! Ich mache Linsensuppe und Bohnen in Olivenöl. // Znam, prošli put smo se o tome raspravljali pola sata! Dobro, neka bude s mesom. Ja ću skuhati čorbu od sočiva i mahune na maslinovom ulju.'],
      ['Ece', 'Tatlı benden. Annemin tarifiyle revani yaparım; şerbeti soğuyana kadar bekletmem gerekiyor, o yüzden cuma akşamı hazırlarım.', 'Dessert\'s on me. I\'ll make revani with my mum\'s recipe; the syrup needs to cool first, so I\'ll prepare it on Friday evening. // Nachtisch übernehme ich: Revani nach Mamas Rezept, am Freitag, weil der Sirup abkühlen muss. // Desert je moj. Napravit ću ravaniju po maminom receptu; šerbe mora da se ohladi, pa ću je spremiti u petak navečer.'],
      ['Burak', 'Ben de en zor işi alıyorum: alışveriş ve bulaşık! Ama bir şartla: Benim bulaşığa başlamamı herkes tatlı bitene kadar beklesin.', 'I\'ll take the hardest job: shopping and dishes! But on one condition: everyone waits until dessert is finished before I start the washing-up. // Ich übernehme Einkauf und Abwasch – aber erst nach dem Nachtisch! // Ja uzimam najteži posao: kupovinu i suđe! Ali pod jednim uslovom: da svi sačekaju da se pojede desert prije nego što počnem prati suđe.'],
      ['Adnan', 'Anlaştık. Ben de buregin hamurunu sabahtan açarım; misafirler gelene kadar fırından çıkmış olur.', 'Deal. I\'ll roll out the burek dough in the morning; it\'ll be out of the oven by the time the guests arrive. // Abgemacht. Bis die Gäste kommen, ist der Burek fertig. // Dogovoreno. Ja ću razvući tijesto ujutro; dok gosti dođu, burek će biti izvađen iz rerne.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Adnan explain about burek? // Was erklärt Adnan? // Šta Adnan objašnjava?', ['in Bosnia "burek" means only the meat version // in Bosnien nur mit Fleisch // u Bosni je „burek“ samo s mesom', 'burek must contain cheese // muss Käse enthalten // mora imati sir', 'burek is a dessert // ist ein Nachtisch // burek je desert'], 0),
      C('dialogue_comprehension', 'Why will Ece prepare the dessert on Friday? // Warum Freitag? // Zašto u petak?', ['the syrup must cool down // der Sirup muss abkühlen // šerbe se mora ohladiti', 'she works on Saturday // sie arbeitet am Samstag // radi u subotu', 'the shop is closed // der Laden ist zu // radnja je zatvorena'], 0),
      M('word_matching', [['Zeynep', 'çorba ve zeytinyağlı fasulye'], ['Adnan', 'etli burek'], ['Ece', 'revani'], ['Burak', 'alışveriş ve bulaşık']]),
      C('dialogue_completion', 'Adnan: "Misafirler ___ kadar fırından çıkmış olur."', ['gelene', 'gelince', 'gelmeden'], 0),
      R('roleplay', 'Organise a shared dinner with a friend: suggest a dish, ask what they\'ll bring, agree on timing. // Plane ein gemeinsames Essen. // Organizuj zajedničku večeru.', [
        ['Arkadaş', 'Pazar günü bizde yemek var, sen ne getirebilirsin?', 'We\'re having dinner at ours on Sunday – what can you bring? // Sonntag Essen bei uns – was bringst du? // U nedjelju je večera kod nas, šta možeš donijeti?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Harika! Saat kaçta gelirsin? Ben ana yemeği yedide hazır ederim.', 'Great! What time will you come? I\'ll have the main course ready at seven. // Super! Wann kommst du? Hauptgang um sieben. // Super! U koliko dolaziš? Glavno jelo će biti gotovo u sedam.'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Time clauses review: -ken, -(y)IncA, -DIğIndA, -DIktAn sonra, -mAdAn önce, -(y)AnA kadar, -DIkçA. // Temporalsätze – Wiederholung. // Vremenske rečenice – ponavljanje.',
    r: 'altin-rengi orta-ates kivamina-gelmek',
    v: [
      n('sumak', 'sumac (spice) // der Sumach // sumak (začin)'),
      n('isot', 'isot (dried Urfa pepper) // Isot (Urfa-Paprika) // isot (sušena urfa paprika)'),
    ],
    s: [
      s('Soğan salatasına bolca sumak serpin.', 'Sprinkle plenty of sumac on the onion salad. // Reichlich Sumach auf den Zwiebelsalat. // Na salatu od luka pospite dosta sumaka.', 'sumak'),
      s('Urfa\'da isotsuz yemek düşünülemez.', 'In Urfa a meal without isot is unthinkable. // In Urfa ist Essen ohne Isot undenkbar. // U Urfi je jelo bez isota nezamislivo.', 'isotsuz'),
    ],
    g: gn('tr-g-converb-ene-kadar', 'Time clauses in Turkish are converbs or verbal nouns + case/postposition, placed before the main clause. Overview: -ken (while): Yemek pişerken sofrayı kurdum. -(y)IncA (when/once): Su kaynayınca makarnayı atın. -DIğIndA (when, with person): Eve geldiğimde yemek hazırdı. -DIktAn sonra (after): Hamur dinlendikten sonra açın. -mAdAn önce (before): Fırına koymadan önce yağlayın. -(y)AnA kadar (until): Kızarana kadar pişirin. -DIkçA (the more / whenever): Bekledikçe lezzetlenir (the longer it waits the tastier it gets). -(y)Ir -mAz (as soon as): Fırından çıkar çıkmaz şerbeti dökün. Only the main verb carries tense. // Temporalsätze sind Konverben oder Verbalnomen + Kasus/Postposition vor dem Hauptsatz: -ken (während), -(y)IncA (als/sobald), -DIğIndA (als, mit Person), -DIktAn sonra (nachdem), -mAdAn önce (bevor), -(y)AnA kadar (bis), -DIkçA (je mehr/jedes Mal), -(y)Ir -mAz (sobald). Nur das Hauptverb trägt die Zeit. // Vremenske rečenice su glagolski prilozi ili glagolske imenice + padež/postpozicija ispred glavne rečenice: -ken (dok), -(y)IncA (kad), -DIğIndA (kad, s licem), -DIktAn sonra (nakon), -mAdAn önce (prije), -(y)AnA kadar (dok ne), -DIkçA (što više/kad god), -(y)Ir -mAz (čim). Samo glavni glagol nosi vrijeme.', [
      ['Sarma bekledikçe daha lezzetli olur.', 'Sarma gets tastier the longer it sits. // Sarma wird mit der Zeit besser. // Sarma što duže stoji, to je ukusnija.'],
      ['Baklava fırından çıkar çıkmaz soğuk şerbeti dökün.', 'As soon as the baklava comes out of the oven, pour the cold syrup over it. // Sobald die Baklava aus dem Ofen kommt, kalten Sirup darüber. // Čim baklava izađe iz rerne, prelijte je hladnim šerbetom.'],
    ]),
    x: [
      M('word_matching', [['-ken', 'while // während // dok'], ['-DIktAn sonra', 'after // nachdem // nakon'], ['-(y)AnA kadar', 'until // bis // dok ne'], ['-DIkçA', 'the more … // je mehr // što više'], ['-mAdAn önce', 'before // bevor // prije']]),
      Z('multiple_blanks', 'Fırına koy___ önce tepsiyi yağlayın. Börek piş___ salatayı hazırlayın. Üstü kızar___ kadar pişirin. Fırından çıkar___ sonra on dakika dinlendirin.', ['madan :: madan,ınca,dıkça', 'erken :: erken,ince,dikçe', 'ana :: ana,ınca,dıkça', 'dıktan :: dıktan,madan,ana']),
      I('sentence_transformation', 'Use -DIkçA: Sarma beklerse daha lezzetli olur. → Sarma … daha lezzetli olur. // Mit -DIkçA. // S -DIkçA.', 'Sarma bekledikçe daha lezzetli olur.'),
      C('tense_selection', 'Eve ___ yemek hazırdı. // Als ich nach Hause kam … // Kad sam došao kući…', ['geldiğimde', 'gelene kadar', 'gelmeden'], 0),
      I('translate_sentence', 'Translate (recipe): Stir until the sugar dissolves. // Übersetze. // Prevedi.', 'Şeker eriyene kadar karıştırın.|Şeker eriyinceye kadar karıştırın.|Şeker eriyene kadar karıştır.'),
    ],
  },
  8: {
    i: 'Culture: börek, burek and baklava across borders – shared dishes, different names and rules. // Kultur: Börek, Burek und Baklava über Grenzen hinweg. // Kultura: burek, pita i baklava preko granica.',
    r: 'borek baklava yufka koken',
    v: [
      n('burek', 'burek (in Bosnia: meat-filled pie) // Burek (in Bosnien: mit Fleisch) // burek'),
      n('pita', 'pita (Bosnian rolled pie; also flatbread) // Pita (bosnische Pastete) // pita'),
      ph('ortak miras', 'shared heritage // das gemeinsame Erbe // zajedničko naslijeđe'),
      vb('sahiplenmek', 'sahipleniyorum', 'to claim as one\'s own|to embrace // für sich beanspruchen // prisvojiti|smatrati svojim'),
      n('çeşit', 'variety|kind // die Sorte|Art // vrsta|sorta'),
    ],
    s: [
      s('Saraybosna\'da burek yemeden dönmeyin.', 'Don\'t leave Sarajevo without eating burek. // Verlassen Sie Sarajevo nicht ohne Burek. // Ne vraćajte se iz Sarajeva a da niste jeli burek.', 'burek'),
      s('Bosna\'da pita, yufkanın sarılıp tepside spiral yapılmasıyla hazırlanır.', 'In Bosnia, pita is made by rolling up the pastry and coiling it in the tray. // In Bosnien rollt man den Teig spiralförmig. // U Bosni se pita pravi tako što se jufka savije i u tepsiji smota u spiralu.', 'pita'),
      s('Baklava, birçok ülkenin ortak mirasıdır.', 'Baklava is the shared heritage of many countries. // Baklava ist gemeinsames Erbe vieler Länder. // Baklava je zajedničko naslijeđe mnogih zemalja.', 'ortak mirasıdır'),
      s('Her ülke bu tatlıyı kendi tatlısı olarak sahipleniyor.', 'Every country claims this dessert as its own. // Jedes Land beansprucht die Süßspeise für sich. // Svaka zemlja ovaj slatkiš smatra svojim.', 'sahipleniyor'),
      s('Pazarda on çeşit peynir vardı.', 'There were ten kinds of cheese at the market. // Auf dem Markt gab es zehn Käsesorten. // Na pijaci je bilo deset vrsta sira.', 'çeşit'),
    ],
    c: 'Many dishes are shared across Türkiye and the Balkans, often with the same or similar names – a legacy of centuries of contact during the Ottoman period. But "the same" word does not always mean the same dish. In Türkiye, "börek" is a broad family of savoury pastries: with cheese, spinach, minced meat or potato, baked, fried or layered (su böreği). In Bosnia and Herzegovina, "burek" refers only to the meat-filled version; the others are called "pita" – sirnica (cheese), zeljanica (spinach or chard), krompiruša (potato), tikvenica (pumpkin). Saying "burek with cheese" in Sarajevo can start a friendly argument. The Bosnian pita is typically rolled into long tubes and coiled in a round tray (tepsija), and traditionally baked under a metal lid covered in embers (sač). Baklava is eaten in both countries, especially at Ramadan Bayram/Bajram; in Bosnia it is often made with walnuts, in Gaziantep with pistachios. Other shared dishes include sarma/dolma, ćevapi (from kebap), sudžuk (sucuk), tufahija (Ottoman tuffahiye, from Arabic tuffāḥ "apple"; stuffed poached apples) and Bosnian coffee, close to Turkish coffee but served differently (in a džezva, with sugar cubes and rahatlokum). Questions such as "Whose baklava is it?" are often debated with passion; historians generally point out that such dishes developed over a long period in the palace kitchens and cities of a large region, so they are better seen as shared heritage. // Viele Gerichte teilen die Türkei und der Balkan, oft mit gleichen Namen – Erbe der osmanischen Zeit. Doch gleiches Wort heißt nicht gleiches Gericht. In der Türkei ist „börek“ eine ganze Familie herzhafter Teigwaren (mit Käse, Spinat, Hackfleisch, Kartoffeln …). In Bosnien heißt nur die Fleischvariante „burek“; die anderen sind „pita“: sirnica (Käse), zeljanica (Spinat/Mangold), krompiruša (Kartoffel), tikvenica (Kürbis). „Burek mit Käse“ zu sagen kann in Sarajevo eine freundliche Debatte auslösen. Die bosnische Pita wird zu Röhren gerollt, spiralförmig in die Tepsija gelegt und traditionell unter einer Glutglocke (sač) gebacken. Baklava gibt es in beiden Ländern, besonders zum Bayram; in Bosnien oft mit Walnüssen, in Gaziantep mit Pistazien. Weitere gemeinsame Gerichte: Sarma/Dolma, Ćevapi (von kebap), Sudžuk, Tufahija (gefüllte pochierte Äpfel) und bosnischer Kaffee. Die Frage „Wem gehört die Baklava?“ wird leidenschaftlich diskutiert; Historiker sehen solche Gerichte meist als gemeinsames Erbe einer großen Region. // Mnoga jela dijele Turska i Balkan, često s istim ili sličnim nazivima – naslijeđe stoljeća kontakata u osmanskom periodu. Ali ista riječ ne znači uvijek isto jelo. U Turskoj je „börek“ cijela porodica slanih pita: sa sirom, špinatom, mesom ili krompirom, pečene, pržene ili slojevite (su böreği). U Bosni i Hercegovini „burek“ je samo pita s mesom; ostale su „pite“: sirnica, zeljanica, krompiruša, tikvenica. Reći „burek sa sirom“ u Sarajevu može izazvati prijateljsku raspravu. Bosanska pita se savija u duge role, slaže u spiralu u tepsiji i tradicionalno peče pod sačem. Baklava se jede u obje zemlje, naročito za Bajram; u Bosni često s orasima, u Gaziantepu s pistaćima. Druga zajednička jela: sarma/dolma, ćevapi (od kebap), sudžuk, tufahija i bosanska kafa, bliska turskoj, ali drugačije servirana (u džezvi, s kockama šećera i rahatlokumom). Pitanje „Čija je baklava?“ često se strastveno raspravlja; historičari uglavnom ističu da su se takva jela dugo razvijala u dvorskim kuhinjama i gradovima velike regije, pa ih je bolje gledati kao zajedničko naslijeđe.',
    x: [
      K('word_categorization', [['Bosnian "pita" // bosnische Pita // pita', ['sirnica', 'zeljanica', 'krompiruša']], ['Bosnian "burek" // Burek // burek', ['etli burek']]]),
      C('true_false', 'In Sarajevo, "burek" can have any filling. // In Sarajevo kann Burek jede Füllung haben. // U Sarajevu burek može imati bilo kakav fil.', TF, 1),
      M('word_matching', [['kebap', 'ćevapi'], ['sucuk', 'sudžuk'], ['cezve', 'džezva'], ['tepsi', 'tepsija']]),
      C('mc_comprehension', 'How do historians generally see dishes like baklava? // Wie sehen Historiker Baklava? // Kako historičari vide baklavu?', ['as shared heritage of a large region // als gemeinsames Erbe // kao zajedničko naslijeđe', 'as belonging to one country // einem Land gehörend // kao vlasništvo jedne zemlje', 'as a modern invention // als moderne Erfindung // kao moderni izum'], 0),
      W('argument', 'Write a short opinion text (100–130 words): "Bir yemeğin \'sahibi\' olur mu?" Give your view, an example, and acknowledge the other side. // Kann ein Gericht jemandem „gehören“? // Može li jelo „pripadati“ nekome?', 100, 130, 'Bence bir yemeğin tek bir sahibi olamaz. Yemekler insanlarla birlikte yolculuk eder, değişir ve yeni isimler alır. Örneğin baklava hem Gaziantep\'te hem Saraybosna\'da bayram sofralarının vazgeçilmezidir; birinde fıstıkla, diğerinde cevizle yapılır. Hangisi "gerçek" baklava? Bence ikisi de. Elbette bazı insanlar, bir yemeğin kendi kültürlerinin bir sembolü olduğunu ve korunması gerektiğini düşünüyor. Bunu anlıyorum; coğrafi işaret gibi uygulamalar da yerel üreticileri korumak için önemli. Ama "Bu bizim, sizin değil!" demek yerine, bir yemeğin bizi birbirimize bağladığını görmek daha anlamlı.', ['opinion // Meinung // mišljenje', 'example // Beispiel // primjer', 'other side // Gegenseite // druga strana'], { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Speaking: explaining a family recipe – steps, measures "by eye", family stories. // Sprechen: ein Familienrezept erklären. // Govor: objasniti porodični recept.',
    r: 'goz-karari puf-noktasi tecrube sir',
    v: [
      ph('aile tarifi', 'family recipe // das Familienrezept // porodični recept'),
      ph('nesilden nesile', 'from generation to generation // von Generation zu Generation // s koljena na koljeno'),
    ],
    s: [
      s('Bu kurabiye, büyükannemden kalma bir aile tarifi.', 'These biscuits are a family recipe handed down from my grandmother. // Diese Kekse sind ein Familienrezept meiner Oma. // Ovi kolačići su porodični recept od moje nene.', 'aile tarifi'),
      s('Bazı tarifler yazılmadan, nesilden nesile aktarılır.', 'Some recipes are passed down from generation to generation without being written down. // Manche Rezepte werden mündlich weitergegeben. // Neki recepti se prenose s koljena na koljeno, a da se ne zapisuju.', 'nesilden nesile'),
    ],
    x: [
      P('presentation', { q: 'Explain a family recipe in 1–2 minutes: who taught it to you, ingredients (with "göz kararı" if needed), 3–4 steps with -(y)AnA kadar / -DIktAn sonra, and a family memory. // Erkläre ein Familienrezept. // Objasni porodični recept.', m: 'Size annemin ıspanaklı böreğini anlatmak istiyorum. Bu tarifi annem kendi annesinden öğrenmiş, hiçbir zaman yazılı olmamış. Malzemeler basit: yufka, ıspanak, beyaz peynir, yumurta, süt ve yağ. Ölçüler mi? Annem her şeyi göz kararı koyar! Önce ıspanağı yıkayıp doğruyoruz. Sonra yumurta, süt ve yağı çırpıyoruz. Yufkaları bu karışımla ıslatıp aralarına ıspanak ve peynir serpiyoruz. Börek altın rengi alana kadar fırında pişiyor. Fırından çıktıktan sonra on dakika dinlendirmek şart. Benim için bu böreğin kokusu, pazar sabahları ve büyük aile kahvaltıları demek.', e: ['öğrenmiş', 'göz kararı', 'alana kadar', 'çıktıktan sonra'] }),
      P('answer_spoken_question', { q: 'Ailenizde nesilden nesile aktarılan bir yemek ya da gelenek var mı? Anlatın.', m: 'Evet, bizde bayramdan önce baklava yapmak bir gelenek. Babaannem, annem ve ben bir gün önceden mutfakta buluşuyoruz. Babaannem yufkayı açıyor, annem cevizleri ezip serpiyor, ben de şerbeti hazırlıyorum. Baklava pişene kadar sohbet ediyoruz, eski hikâyeler anlatılıyor. Bence asıl güzel olan baklavanın kendisi değil, o gün hep birlikte olmamız.', e: ['gelenek', 'pişene kadar', 'bence'] }),
      C('appropriate_response', 'A friend tastes your dish and asks: "Tarifini verir misin?" but the recipe is a family secret. Polite answer? // Familiengeheimnis. // Porodična tajna.', ['Aile sırrı, kusura bakma! Ama bir gün birlikte yapabiliriz.', 'Hayır, asla.', 'Tarif mi? Bilmiyorum ki.'], 0),
      P('read_aloud', { t: 'Börek altın rengi alana kadar fırında pişiyor; fırından çıktıktan sonra on dakika dinlendirmek şart.' }),
    ],
  },
  10: {
    i: 'Chapter review: regional cuisine, cooking verbs and -(y)AnA kadar. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Misafirler gelene kadar börek de çorba da hazır olmuştu.', 'By the time the guests arrived, both the börek and the soup were ready. // Bis die Gäste kamen, waren Börek und Suppe fertig. // Dok su gosti stigli, i burek i čorba su bili gotovi.', 'gelene kadar'),
    ],
    x: [
      Z('multiple_blanks', 'Makarnayı haşlayıp suyunu ___. Yumurtaları köpürene kadar ___. Börek altın ___ alana kadar pişirin. Antep baklavası AB\'de coğrafi ___ olarak tescil edildi.', ['süzün :: süzün,serpin,sarın', 'çırpın :: çırpın,ezin,demleyin', 'rengi :: rengi,ateşi,kıvamı', 'işaret :: işaret,miras,tarif']),
      M('word_matching', [['beyran', 'lamb and rice soup // Lammsuppe // supa od janjetine'], ['sirnica', 'peynirli börek (Bosna)'], ['şerbet', 'syrup // Sirup // šerbe'], ['isot', 'dried Urfa pepper // Urfa-Paprika // urfa paprika'], ['imece', 'joint effort // Gemeinschaftsarbeit // moba']]),
      I('grammar_correction', 'Correct: Su kaynayınca kadar bekleyin. // Korrigiere. // Ispravi.', 'Su kaynayana kadar bekleyin.|Su kaynayıncaya kadar bekleyin.'),
      C('reverse_translation', 'Cook until golden. // Goldbraun backen. // Pecite dok ne dobije zlatnu boju.', ['Altın rengi alana kadar pişirin.', 'Altın rengi alınca kadar pişirin.', 'Altın rengi almadan pişirin.'], 0),
      C('listen_select', 'What is the tip? // Was ist der Tipp? // Šta je savjet?', ['hot syrup on cold baklava // heißer Sirup auf kalte Baklava // vruće šerbe na hladnu baklavu', 'no syrup at all // gar kein Sirup // bez šerbeta', 'bake it twice // zweimal backen // peći dvaput'], 0, { a: 'Püf noktası şu: Baklava soğuyana kadar bekleyin, sonra üzerine sıcak şerbeti dökün. İkisi birden sıcak olursa baklava hamur olur.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Soğanları pembeleşene kadar kavurun.', { a: 'Soğanları pembeleşene kadar kavurun.' }),
      C('scenario_decision', 'You\'re invited to a Bosnian friend\'s home and want to praise the burek, which has cheese. What should you say? // Lob für die Käse-Pita. // Pohvala za pitu sa sirom.', ['Sirnica harika olmuş, elinize sağlık! // „Die Sirnica ist toll!“ // „Sirnica je odlična!“', 'Bu peynirli burek çok güzel! // „Toller Käse-Burek!“ // „Burek sa sirom je odličan!“', 'Bu ne? // „Was ist das?“ // „Šta je ovo?“'], 0),
      R('interactive_conversation', 'A Turkish friend asks you about a typical dish from your country. Explain it and how it is made. // Ein Freund fragt nach einem typischen Gericht. // Prijatelj pita za tipično jelo.', [
        ['Arkadaş', 'Sizin ülkenin en sevdiğin yemeği ne? Nasıl yapılıyor?', 'What\'s your favourite dish from your country? How is it made? // Dein Lieblingsgericht? Wie macht man es? // Koje ti je najdraže jelo iz tvoje zemlje? Kako se pravi?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Türkiye\'de de buna benzer bir yemek var mı sence?', 'Do you think there\'s a similar dish in Türkiye? // Gibt es etwas Ähnliches in der Türkei? // Ima li nešto slično u Turskoj?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
ch[10].r = rev(ch);
module.exports = ch;
