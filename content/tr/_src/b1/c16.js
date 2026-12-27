const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');

module.exports = {
  1: {
    i: 'Story words: suddenly, at first, just then, in the end, by chance. // Erzählwörter: plötzlich, zuerst, gerade da, am Ende, zufällig. // Riječi za priču: odjednom, prvo, upravo tada, na kraju, slučajno.',
    r: 'sonunda meger o-sirada masal fikra tesaduf',
    v: [
      ph('birden', 'suddenly // plötzlich // odjednom', { id: 'birden-b1' }),
      ph('ilk önce', 'first of all // zuerst // prije svega|prvo'),
      ph('derken', 'and then|just then // und dann|gerade da // i onda|uto'),
      ph('bir anda', 'in an instant // im Nu // u trenu'),
      adv_tesadufen(),
      n('kahraman', 'hero|main character // der Held // junak'),
      n('anlatıcı', 'narrator // der Erzähler // pripovjedač'),
      ph('olay örgüsü', 'plot // die Handlung // radnja (priče)|zaplet'),
    ],
    s: [
      s('Birden ışıklar söndü.', 'Suddenly the lights went out. // Plötzlich ging das Licht aus. // Odjednom su se ugasila svjetla.', 'Birden'),
      s('İlk önce kimse bir şey anlamadı.', 'At first nobody understood anything. // Zuerst verstand niemand etwas. // Prvo niko ništa nije shvatio.', 'İlk önce'),
      s('Kahve içiyorduk, derken kapı çaldı.', 'We were drinking coffee, and then the doorbell rang. // Wir tranken Kaffee, da klingelte es. // Pili smo kafu, kad uto zazvoni zvono.', 'derken'),
      s('Her şey bir anda değişti.', 'Everything changed in an instant. // Alles änderte sich im Nu. // Sve se promijenilo u trenu.', 'bir anda'),
      s('Eski okul arkadaşımla tesadüfen karşılaştım.', 'I ran into an old school friend by chance. // Ich traf zufällig einen alten Schulfreund. // Slučajno sam sreo starog školskog druga.', 'tesadüfen'),
      s('Hikâyenin kahramanı genç bir balıkçı.', 'The hero of the story is a young fisherman. // Der Held der Geschichte ist ein junger Fischer. // Junak priče je mladi ribar.', 'kahramanı'),
      s('Anlatıcı olayları çocuğun gözünden anlatıyor.', 'The narrator tells the events through the child\'s eyes. // Der Erzähler erzählt aus der Sicht des Kindes. // Pripovjedač priča događaje očima djeteta.', 'Anlatıcı'),
      s('Filmin olay örgüsü biraz karışık.', 'The film\'s plot is a bit complicated. // Die Handlung des Films ist etwas verwirrend. // Radnja filma je malo zamršena.', 'olay örgüsü'),
    ],
    x: [
      O('sentence_ordering', 'Put the story in order. // Ordne die Geschichte. // Poredaj priču.', 'İlk önce her şey normaldi. || Derken telefon çaldı. || Birden annemin sesini duydum. || Bir anda her şeyi anladım. || Sonunda gülmeye başladık.'),
      M('word_matching', [['birden', 'suddenly // plötzlich // odjednom'], ['derken', 'and then // und dann // i onda'], ['tesadüfen', 'by chance // zufällig // slučajno'], ['sonunda', 'in the end // am Ende // na kraju'], ['kahraman', 'hero // Held // junak']]),
      K('word_categorization', [['beginning // Anfang // početak', ['bir varmış bir yokmuş', 'ilk önce']], ['middle // Mitte // sredina', ['derken', 'birden', 'o sırada']], ['end // Ende // kraj', ['sonunda', 'meğer']]]),
      I('vocabulary_recall', 'Turkish for "by chance"? // Türkisch für „zufällig“? // Turski za „slučajno“?', 'tesadüfen'),
    ],
  },
  2: {
    i: 'Linking actions with -(y)Ip: Kalkıp kahvaltı yaptım. // Handlungen verbinden mit -(y)Ip. // Povezivanje radnji s -(y)Ip.',
    v: [
      ph('kalkıp gitmek', 'to (just) get up and leave // aufstehen und gehen // ustati i otići'),
      ph('oturup konuşmak', 'to sit down and talk // sich hinsetzen und reden // sjesti i razgovarati'),
      ph('-Ip durmak', 'to keep doing // ständig tun // stalno raditi', { id: 'ip-durmak' }),
    ],
    s: [
      s('Sabah kalkıp kahvaltı yaptım.', 'In the morning I got up and had breakfast. // Morgens stand ich auf und frühstückte. // Ujutro sam ustao i doručkovao.', 'kalkıp'),
      s('Hiçbir şey söylemeden kalkıp gitti.', 'He just got up and left without saying anything. // Er stand ohne ein Wort auf und ging. // Ustao je i otišao bez riječi.', 'kalkıp gitti'),
      s('Bir akşam oturup uzun uzun konuştuk.', 'One evening we sat down and talked for a long time. // Eines Abends setzten wir uns hin und redeten lange. // Jedne večeri smo sjeli i dugo razgovarali.', 'oturup'),
      s('Kapıyı açıp içeri girdi.', 'She opened the door and went in. // Sie öffnete die Tür und ging hinein. // Otvorila je vrata i ušla.', 'açıp'),
      s('Bebek sabahtan beri ağlayıp duruyor.', 'The baby has been crying non-stop since the morning. // Das Baby weint seit dem Morgen ununterbrochen. // Beba od jutra stalno plače.', 'ağlayıp duruyor'),
    ],
    g: gn('tr-g-converb-ip', '-(y)Ip = "and (then)" for actions with the same subject: Kalkıp kahvaltı yaptım. Only the last verb has tense/person. -(y)Ip after vowels: uğrayıp. -Ip durmak = keep doing. To negate only the first action use -mAdAn. // -(y)Ip = „und (dann)“ bei gleichem Subjekt. Nur das letzte Verb hat Zeit/Person. -Ip durmak = ständig tun. // -(y)Ip = „i (onda)“ uz isti subjekat. Samo zadnji glagol ima vrijeme/lice. -Ip durmak = stalno raditi.', [
      ['Eve gidip biraz dinleneceğim.', 'I\'ll go home and rest a bit. // Ich gehe heim und ruhe mich aus. // Idem kući i malo ću se odmoriti.'],
      ['Mektubu okuyup ağladı.', 'She read the letter and cried. // Sie las den Brief und weinte. // Pročitala je pismo i zaplakala.'],
    ]),
    x: [
      Z('affix_exercise', 'Paltomu giy___ çıktım. · Eve uğra___ anahtarı al. · Biraz otur___ konuşalım.', ['ip :: ip,dim,erek', 'yıp :: yıp,ıp,yarak', 'up :: up,arak,unca']),
      I('sentence_transformation', 'Combine: Telefonu aldım. Annemi aradım. → … // Verbinde. // Spoji.', 'Telefonu alıp annemi aradım.'),
      C('correct_sentence_selection', 'We\'ll go to the market and buy fruit. // Wir gehen auf den Markt und kaufen Obst. // Ići ćemo na pijacu i kupiti voće.', ['Pazara gidip meyve alacağız.', 'Pazara gideceğizip meyve alacağız.', 'Pazara gidip meyve alıp.'], 0),
      O('word_ordering', 'Order: He sat down and read the newspaper. // Ordne. // Poredaj.', 'Oturup gazeteyi okudu'),
    ],
  },
  3: {
    i: 'Reading: a Nasreddin Hodja story – "The pot gave birth". // Lesen: eine Nasreddin-Hodscha-Geschichte – „Der Topf hat geboren“. // Čitanje: priča o Nasrudin-hodži – „Kazan se okotio“.',
    r: 'fikra komsu sasirmak birden-b1',
    v: [
      n('kazan', 'cauldron|large pot // der Kessel // kazan'),
      ph('ödünç almak', 'to borrow // leihen (sich) // posuditi (od nekoga)'),
      vb('doğurmak', 'doğuruyor', 'to give birth // gebären // roditi'),
      ph('akıl almak', 'to be believable // glaubhaft sein // biti za povjerovati|biti uvjerljivo', { id: 'akil-almak', n: 'Mostly negative: akıl almaz – unbelievable. // Meist verneint: akıl almaz – unglaublich. // Uglavnom odrično: akıl almaz – nevjerovatno.' }),
    ],
    s: [
      s('Komşudan büyük bir kazan ödünç aldık.', 'We borrowed a big pot from the neighbour. // Wir liehen uns beim Nachbarn einen großen Kessel. // Posudili smo od komšije veliki kazan.', 'ödünç aldık'),
      s('Kedimiz dün dört yavru doğurdu.', 'Our cat gave birth to four kittens yesterday. // Unsere Katze hat gestern vier Junge bekommen. // Naša mačka je jučer okotila četiri mačeta.', 'doğurdu'),
      s('Bu hikâye akıl almaz!', 'This story is unbelievable! // Diese Geschichte ist unglaublich! // Ova priča je nevjerovatna!', 'akıl almaz'),
    ],
    rd: rd('Kazan doğurdu // Der Topf hat geboren // Kazan se okotio', 'story',
      'KAZAN DOĞURDU\n\nBir gün Nasreddin Hoca komşusuna gidip büyük bir kazan ödünç istemiş. Komşusu kazanı vermiş. Hoca birkaç gün sonra kazanın içine küçük bir tencere koyup komşusuna geri götürmüş.\n\nKomşusu tencereyi görünce şaşırmış:\n– Hocam, bu tencere ne?\n– Senin kazan doğurdu, bu da onun yavrusu, demiş Hoca.\n\nKomşusu bu işe çok sevinmiş ve gülerek tencereyi de almış. "Hoca biraz tuhaf ama ne güzel, bedava bir tencerem oldu" diye düşünmüş.\n\nAradan birkaç hafta geçmiş. Hoca yine komşusuna gidip kazanı istemiş. Komşusu bu sefer koşarak kazanı getirmiş. Ama günler geçmiş, haftalar geçmiş, Hoca kazanı geri getirmemiş. Sonunda komşusu dayanamayıp Hoca\'nın kapısını çalmış:\n– Hocam, benim kazan ne oldu?\n– Ah komşu, başın sağ olsun. Senin kazan öldü, demiş Hoca üzülerek.\n– Hocam, ne diyorsun? Hiç kazan ölür mü?\n\nHoca gülümseyerek cevap vermiş:\n– Kazanın doğurduğuna inandın da öldüğüne neden inanmıyorsun?\n\n(Halk arasında anlatılan geleneksel bir fıkra; ders için sadeleştirilmiştir.)',
      'THE POT GAVE BIRTH\n\nOne day Nasreddin Hodja went to his neighbour and asked to borrow a big pot. The neighbour gave him the pot. A few days later the Hodja put a small saucepan inside the pot and took it back to his neighbour.\n\nWhen the neighbour saw the saucepan he was surprised:\n"Hodja, what\'s this saucepan?"\n"Your pot gave birth, and this is its baby," said the Hodja.\n\nThe neighbour was very pleased and, laughing, took the saucepan too. "The Hodja is a bit strange, but how nice – I\'ve got a free saucepan," he thought.\n\nA few weeks passed. The Hodja went to his neighbour again and asked for the pot. This time the neighbour brought it running. But days passed, weeks passed, and the Hodja didn\'t bring the pot back. In the end the neighbour couldn\'t stand it any more and knocked on the Hodja\'s door:\n"Hodja, what happened to my pot?"\n"Ah, neighbour, my condolences. Your pot died," said the Hodja sadly.\n"Hodja, what are you saying? Can a pot die?"\n\nThe Hodja answered with a smile:\n"You believed that the pot gave birth – so why don\'t you believe that it died?"\n\n(A traditional anecdote told among the people; simplified for the lesson.) // DER TOPF HAT GEBOREN\n\nEines Tages ging Nasreddin Hodscha zu seinem Nachbarn und bat ihn, ihm einen großen Kessel zu leihen. Der Nachbar gab ihm den Kessel. Ein paar Tage später legte der Hodscha einen kleinen Topf in den Kessel und brachte ihn zurück.\n\nAls der Nachbar den Topf sah, wunderte er sich:\n„Hodscha, was ist das für ein Topf?“\n„Dein Kessel hat geboren, das ist sein Junges“, sagte der Hodscha.\n\nDer Nachbar freute sich sehr und nahm lachend auch den Topf. „Der Hodscha ist etwas seltsam, aber wie schön – ich habe einen Topf umsonst“, dachte er.\n\nEinige Wochen vergingen. Der Hodscha ging wieder zum Nachbarn und bat um den Kessel. Diesmal brachte der Nachbar ihn eilig. Aber Tage und Wochen vergingen, und der Hodscha brachte den Kessel nicht zurück. Schließlich hielt der Nachbar es nicht mehr aus und klopfte an die Tür:\n„Hodscha, was ist mit meinem Kessel?“\n„Ach, Nachbar, mein Beileid. Dein Kessel ist gestorben“, sagte der Hodscha traurig.\n„Hodscha, was sagst du da? Kann ein Kessel sterben?“\n\nDer Hodscha antwortete lächelnd:\n„Dass der Kessel geboren hat, hast du geglaubt – warum glaubst du nicht, dass er gestorben ist?“\n\n(Eine traditionelle Volksanekdote, für die Lektion vereinfacht.) // KAZAN SE OKOTIO\n\nJednog dana Nasrudin-hodža je otišao komšiji i zamolio da mu posudi veliki kazan. Komšija mu ga je dao. Nekoliko dana kasnije hodža je u kazan stavio malu šerpu i vratio ga komšiji.\n\nKad je komšija vidio šerpu, začudio se:\n„Hodžo, šta je ova šerpa?“\n„Tvoj kazan se okotio, ovo mu je mladunče“, rekao je hodža.\n\nKomšija se jako obradovao i smijući se uzeo i šerpu. „Hodža je malo čudan, ali kako lijepo – dobio sam šerpu besplatno“, pomislio je.\n\nProšlo je nekoliko sedmica. Hodža je ponovo otišao komšiji i tražio kazan. Ovaj put komšija ga je donio trčeći. Ali prolazili su dani, prolazile sedmice, a hodža kazan nije vraćao. Na kraju komšija nije izdržao i pokucao hodži na vrata:\n„Hodžo, šta je bilo s mojim kazanom?“\n„Ah, komšija, saučešće. Tvoj kazan je umro“, rekao je hodža tužno.\n„Hodžo, šta to pričaš? Zar kazan može umrijeti?“\n\nHodža je odgovorio smiješeći se:\n„Povjerovao si da se kazan okotio, a zašto ne vjeruješ da je umro?“\n\n(Tradicionalna narodna anegdota, pojednostavljena za lekciju.)',
      [
        q('mc_comprehension', 'What did the Hodja bring back the first time? // Was brachte der Hodscha beim ersten Mal zurück? // Šta je hodža vratio prvi put?', ['the pot with a small saucepan inside // den Kessel mit einem kleinen Topf // kazan s malom šerpom', 'nothing // nichts // ništa', 'two pots // zwei Kessel // dva kazana'], 0),
        q('true_false', 'The neighbour was angry about the small saucepan. // Der Nachbar ärgerte sich über den kleinen Topf. // Komšija se naljutio zbog male šerpe.', TF, 1, 'Çok sevinmiş ve gülerek almış. // Er freute sich. // Obradovao se.'),
        q('specific_information', 'What did the Hodja say the second time? // Was sagte der Hodscha beim zweiten Mal? // Šta je hodža rekao drugi put?', ['the pot died // der Kessel ist gestorben // kazan je umro', 'the pot was stolen // der Kessel wurde gestohlen // kazan je ukraden', 'the pot gave birth again // der Kessel hat wieder geboren // kazan se ponovo okotio'], 0),
        q('main_idea', 'What is the lesson of the story? // Was ist die Lehre? // Koja je pouka?', ['if you accept something absurd when it helps you, accept it when it doesn\'t // wer Absurdes zum eigenen Vorteil glaubt, muss es auch sonst glauben // ko prihvati besmislicu kad mu koristi, mora je prihvatiti i kad mu ne koristi', 'never lend anything // nie etwas verleihen // nikad ništa ne posuđivati', 'pots are expensive // Kessel sind teuer // kazani su skupi'], 0),
        q('contextual_vocabulary', '"dayanamamak" means… // „dayanamamak“ bedeutet … // „dayanamamak“ znači…', ['not to be able to stand it // es nicht aushalten // ne moći izdržati', 'not to remember // sich nicht erinnern // ne sjećati se', 'not to agree // nicht zustimmen // ne slagati se'], 0),
      ],
      [['tencere', 'saucepan // Topf // šerpa|lonac'], ['yavru', 'young (animal), baby // Junges // mladunče'], ['tuhaf', 'strange // seltsam // čudan'], ['bedava', 'free (of charge) // umsonst // besplatno'], ['bu sefer', 'this time // diesmal // ovaj put'], ['dayanamamak', 'not to be able to stand // nicht aushalten // ne izdržati'], ['başın sağ olsun', 'my condolences // mein Beileid // saučešće']]),
    x: [
      O('sentence_ordering', 'Order the events of the story. // Ordne die Ereignisse. // Poredaj događaje.', 'Hoca kazanı ödünç aldı. || Kazanın içine bir tencere koyup geri verdi. || Komşu sevinerek tencereyi aldı. || Hoca kazanı tekrar istedi. || Hoca kazanın öldüğünü söyledi.'),
      I('complete_sentence', 'From the text: Hoca kazanın içine küçük bir tencere koy___ komşusuna geri götürmüş. // Aus dem Text. // Iz teksta.', 'up'),
      K('word_categorization', [['-(y)Ip', ['gidip', 'koyup', 'dayanamayıp']], ['-(y)ArAk', ['gülerek', 'koşarak', 'üzülerek', 'gülümseyerek']]], { i: 'Sort the forms from the story. // Ordne die Formen aus dem Text. // Razvrstaj oblike iz teksta.' }),
    ],
  },
  4: {
    i: 'Culture: masal, fıkra and meddah – storytelling traditions. // Kultur: Märchen, Anekdoten und Meddah. // Kultura: bajke, anegdote i meddah.',
    r: 'masal fikra bir-varmis-bir-yokmus anlatici',
    v: [
      n('meddah', 'traditional storyteller // der traditionelle Geschichtenerzähler // meddah (tradicionalni pripovjedač)'),
      n('padişah', 'sultan|king (in tales) // der Sultan|König (im Märchen) // padišah|car'),
      n('dev', 'giant // der Riese // div'),
    ],
    s: [
      s('Meddah tek başına bütün karakterleri oynardı.', 'The meddah used to play all the characters by himself. // Der Meddah spielte alle Figuren allein. // Meddah je sam igrao sve likove.', 'Meddah'),
      s('Masalda padişahın üç kızı varmış.', 'In the tale the sultan had three daughters. // Im Märchen hatte der Sultan drei Töchter. // U bajci je padišah imao tri kćeri.', 'padişahın'),
      s('Dev ormanda bir mağarada yaşıyormuş.', 'The giant lived in a cave in the forest. // Der Riese lebte in einer Höhle im Wald. // Div je živio u pećini u šumi.', 'Dev'),
    ],
    c: 'Turkish has rich oral storytelling traditions. Masallar (fairy tales) traditionally begin with the formula "Bir varmış, bir yokmuş…" ("Once there was, once there wasn\'t…") and are told in the -mIş past, because the narrator didn\'t see the events. They often end with a rhyme like "Gökten üç elma düşmüş: biri bana, biri anlatana, biri de dinleyene" ("Three apples fell from the sky: one for me, one for the storyteller, one for the listener"). Fıkralar are short jokes or anecdotes; the most famous character is Nasreddin Hoca, whose wise-foolish stories are also known in the Balkans (in Bosnia as Nasrudin-hodža). Another popular figure is Temel from the Black Sea region. The meddah was a professional storyteller in Ottoman coffee houses: sitting on a chair with a handkerchief and a stick, he imitated many voices and dialects. UNESCO lists the meddah tradition as intangible cultural heritage. Today stand-up comedians and storytelling evenings continue this tradition. // Das Türkische hat reiche mündliche Erzähltraditionen. Märchen (masallar) beginnen mit der Formel „Bir varmış, bir yokmuş …“ („Es war einmal, es war keinmal …“) und werden im -mIş-Präteritum erzählt, weil der Erzähler nicht dabei war. Oft enden sie mit einem Reim: „Gökten üç elma düşmüş: biri bana, biri anlatana, biri de dinleyene“ („Drei Äpfel fielen vom Himmel: einer für mich, einer für den Erzähler, einer für den Zuhörer“). Fıkralar sind kurze Witze oder Anekdoten; die bekannteste Figur ist Nasreddin Hoca, dessen weise-närrische Geschichten auch auf dem Balkan bekannt sind (in Bosnien als Nasrudin-hodža). Beliebt ist auch Temel von der Schwarzmeerküste. Der Meddah war ein professioneller Erzähler in osmanischen Kaffeehäusern: Auf einem Stuhl, mit Taschentuch und Stock, ahmte er viele Stimmen und Dialekte nach. Die UNESCO führt die Meddah-Tradition als immaterielles Kulturerbe. Heute setzen Stand-up-Comedians und Erzählabende diese Tradition fort. // Turski ima bogatu usmenu pripovjedačku tradiciju. Bajke (masallar) počinju formulom „Bir varmış, bir yokmuş…“ („Bilo jednom, a možda i nije…“) i pričaju se u -mIş prošlom vremenu, jer pripovjedač nije vidio događaje. Često završavaju rimom: „Gökten üç elma düşmüş: biri bana, biri anlatana, biri de dinleyene“ („Tri jabuke pale s neba: jedna meni, jedna pripovjedaču, jedna slušaocu“). Fıkre su kratke šale ili anegdote; najpoznatiji lik je Nasreddin Hoca, čije mudro-lude priče su poznate i na Balkanu (u Bosni kao Nasrudin-hodža). Popularan je i Temel s Crnog mora. Meddah je bio profesionalni pripovjedač u osmanskim kafanama: sjedeći na stolici, s maramicom i štapom, imitirao je mnoge glasove i dijalekte. UNESCO je tradiciju meddaha uvrstio u nematerijalno kulturno naslijeđe. Danas stand-up komičari i večeri pričanja priča nastavljaju tu tradiciju.',
    x: [
      C('specific_information', 'How do Turkish fairy tales traditionally begin? // Wie beginnen türkische Märchen? // Kako počinju turske bajke?', ['Bir varmış, bir yokmuş', 'Gökten üç elma düşmüş', 'Bir gün Nasreddin Hoca'], 0),
      C('true_false', 'Nasreddin Hoca is also known in Bosnia. // Nasreddin Hoca ist auch in Bosnien bekannt. // Nasreddin Hoca je poznat i u Bosni.', TF, 0),
      C('mc_comprehension', 'What did a meddah do? // Was machte ein Meddah? // Šta je radio meddah?', ['told stories and imitated voices in coffee houses // erzählte Geschichten und ahmte Stimmen nach // pričao priče i imitirao glasove u kafanama', 'sold coffee // verkaufte Kaffee // prodavao kafu', 'wrote newspapers // schrieb Zeitungen // pisao novine'], 0),
      W('open_question', 'Is there a famous storyteller or story character in your culture? Tell briefly about him/her. (3–5 sentences) // Gibt es in deiner Kultur eine bekannte Erzählfigur? // Postoji li u tvojoj kulturi poznat lik iz priča?', 30, 70, 'Bosna\'da da Nasreddin Hoca çok bilinir, ona Nasrudin-hodža diyoruz. Çocukken dedem bana onun fıkralarını gülerek anlatırdı. En sevdiğim fıkra, Hoca\'nın eşeğe ters binip pazara gittiği fıkra.', ['past tense // Vergangenheit // prošlo vrijeme', '-(y)ArAk or -(y)Ip']),
    ],
  },
  5: {
    i: 'Listening: the beginning of a fairy tale. // Hören: der Anfang eines Märchens. // Slušanje: početak bajke.',
    r: 'padisah dev bir-varmis-bir-yokmus',
    v: [
      ph('evvel zaman içinde', 'once upon a time (long ago) // vor langer Zeit // davno nekad'),
      n('saray', 'palace // der Palast // dvor|palata', { id: 'saray-b1' }),
      ph('nöbet tutmak', 'to keep watch|to be on duty // Wache halten // čuvati stražu|dežurati'),
    ],
    s: [
      s('Evvel zaman içinde bir köyde yaşlı bir kadın yaşarmış.', 'Once upon a time an old woman lived in a village. // Vor langer Zeit lebte in einem Dorf eine alte Frau. // Davno nekad u jednom selu živjela je starica.', 'Evvel zaman içinde'),
      s('Padişahın sarayı bir tepenin üstündeymiş.', 'The sultan\'s palace was on top of a hill. // Der Palast des Sultans stand auf einem Hügel. // Padišahov dvor bio je na vrhu brda.', 'sarayı'),
      s('Bu gece hastanede nöbet tutuyorum.', 'Tonight I\'m on duty at the hospital. // Heute Nacht habe ich Dienst im Krankenhaus. // Večeras dežuram u bolnici.', 'nöbet tutuyorum'),
    ],
    x: [
      C('extended_listening', 'What did the youngest son do? // Was tat der jüngste Sohn? // Šta je uradio najmlađi sin?', ['he went to the mountain and spoke to the giant // er ging zum Berg und sprach mit dem Riesen // otišao je na planinu i razgovarao s divom', 'he stayed in the palace // er blieb im Palast // ostao je u dvoru', 'he ran away to sea // er floh aufs Meer // pobjegao je na more'], 0, { a: 'Evvel zaman içinde, kalbur saman içinde, bir padişahın üç oğlu varmış. Bir gün sarayın bahçesindeki altın elma ağacından elmalar kaybolmaya başlamış. Büyük oğul nöbet tutmuş ama uyuyup kalmış. Ortanca oğul da beklemiş, o da uyumuş. En küçük oğul ise parmağını kesip üstüne tuz basmış, böylece hiç uyumamış. Gece yarısı bir dev gelip elmaları toplamış. Küçük oğul korkmadan devin peşine düşüp dağa gitmiş ve onunla konuşmuş.' }),
      C('listen_select', 'Why didn\'t the youngest son fall asleep? // Warum schlief der Jüngste nicht ein? // Zašto najmlađi sin nije zaspao?', ['he cut his finger and put salt on it // er schnitt sich in den Finger und streute Salz darauf // posjekao je prst i stavio so', 'he drank coffee // er trank Kaffee // pio je kafu', 'he sang all night // er sang die ganze Nacht // pjevao je cijelu noć'], 0, { a: 'En küçük oğul ise parmağını kesip üstüne tuz basmış, böylece hiç uyumamış.' }),
      Z('listen_complete', 'Büyük oğul nöbet tutmuş ama ___ kalmış. Bir dev ___ elmaları toplamış.', ['uyuyup', 'gelip'], 'The eldest son kept watch but fell asleep. A giant came and picked the apples. // Der älteste Sohn hielt Wache, schlief aber ein. Ein Riese kam und pflückte die Äpfel. // Najstariji sin je čuvao stražu, ali je zaspao. Došao je div i pobrao jabuke.', { a: 'Büyük oğul nöbet tutmuş ama uyuyup kalmış. Gece yarısı bir dev gelip elmaları toplamış.' }),
      C('identify_spoken_word', 'Which word do you hear? // Welches Wort hörst du? // Koju riječ čuješ?', ['saman', 'saray', 'sarmak'], 0, { a: 'Evvel zaman içinde, kalbur saman içinde.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Bir padişahın üç oğlu varmış.', { a: 'Bir padişahın üç oğlu varmış.' }),
    ],
  },
  6: {
    i: 'Manner with -(y)ArAk: koşarak geldi, gülerek anlattı, yürüyerek gidiyorum. // Art und Weise mit -(y)ArAk. // Način s -(y)ArAk.',
    r: 'kalkip-gitmek',
    v: [
      ph('koşarak', 'running // rennend // trčeći'),
      ph('gülerek', 'laughing // lachend // smijući se'),
      ph('bilerek', 'on purpose // absichtlich // namjerno'),
      ph('severek', 'gladly|with pleasure // gern // rado'),
    ],
    s: [
      s('Çocuk koşarak annesine geldi.', 'The child came running to its mother. // Das Kind kam zu seiner Mutter gerannt. // Dijete je dotrčalo majci.', 'koşarak'),
      s('Bana olanları gülerek anlattı.', 'She told me what happened, laughing. // Sie erzählte mir lachend, was passiert war. // Smijući se ispričala mi je šta se desilo.', 'gülerek'),
      s('Vazoyu bilerek kırmadım!', 'I didn\'t break the vase on purpose! // Ich habe die Vase nicht absichtlich zerbrochen! // Nisam namjerno razbio vazu!', 'bilerek'),
      s('Bu işi severek yapıyorum.', 'I do this job gladly. // Ich mache diese Arbeit gern. // Ovaj posao radim s ljubavlju.', 'severek'),
      s('Türkçeyi şarkı dinleyerek öğreniyorum.', 'I\'m learning Turkish by listening to songs. // Ich lerne Türkisch, indem ich Lieder höre. // Turski učim slušajući pjesme.', 'dinleyerek'),
    ],
    g: gn('tr-g-converb-erek', '-(y)ArAk = how / by means of, at the same time as the main verb: koşarak geldi (came running), şarkı dinleyerek öğreniyorum (by listening to songs). After vowels: -yarak / -yerek. Compare: -(y)Ip = then (kalkıp gitti), -ken = while (background). Fixed: severek, bilerek, isteyerek. // -(y)ArAk = wie / wodurch, gleichzeitig. Vergleich: -(y)Ip = dann, -ken = während. // -(y)ArAk = kako / čime, istovremeno. Poređenje: -(y)Ip = zatim, -ken = dok.', [
      ['Kapıyı yavaşça açarak içeri baktı.', 'Slowly opening the door, he looked in. // Er öffnete langsam die Tür und schaute hinein. // Polako otvarajući vrata, pogledao je unutra.'],
      ['Para biriktirerek tatile gittik.', 'We went on holiday by saving money. // Wir sparten und fuhren in Urlaub. // Štedeći novac otišli smo na odmor.'],
    ]),
    x: [
      Z('affix_exercise', 'Bağır___ konuşma! · Yürü___ eve döndüm. · Ağla___ odadan çıktı.', ['arak :: arak,ıp,ken', 'yerek :: yerek,yüp,erek', 'yarak :: yarak,yıp,arak']),
      K('word_categorization', [['after // danach // poslije', ['kalkıp gitti', 'kapıyı açıp girdi']], ['how // wie // kako', ['koşarak geldi', 'gülerek anlattı']], ['while // während // dok', ['ben uyurken', 'yemek yerken']]]),
      C('correct_sentence_selection', 'He learnt English by watching films. // Er lernte Englisch, indem er Filme sah. // Engleski je naučio gledajući filmove.', ['Film izleyerek İngilizce öğrendi.', 'Film izleyip İngilizce öğrendi izledi.', 'Film izlerkenim İngilizce öğrendi.'], 0),
      I('sentence_transformation', 'Use -(y)ArAk: Gülümsedi. Bana el salladı. (at the same time) → … // Mit -(y)ArAk. // S -(y)ArAk.', 'Gülümseyerek bana el salladı.'),
      M('word_matching', [['isteyerek', 'willingly // freiwillig // svojevoljno'], ['bilerek', 'on purpose // absichtlich // namjerno'], ['severek', 'gladly // gern // rado'], ['koşa koşa', 'running all the way // im Laufschritt // trčećim korakom']]),
    ],
  },
  7: {
    i: 'Dialogue: "You won\'t believe what happened to me!" – telling a funny incident. // Dialog: „Du glaubst nicht, was mir passiert ist!“ // Dijalog: „Nećeš vjerovati šta mi se desilo!“',
    r: 'basina-gelmek birden-b1 derken tesadufen',
    v: [
      ph('inanmayacaksın', 'you won\'t believe it // du wirst es nicht glauben // nećeš vjerovati'),
      ph('gülmekten ölmek', 'to die laughing // sich totlachen // umrijeti od smijeha'),
      ph('rezil olmak', 'to be embarrassed|to make a fool of oneself // sich blamieren // osramotiti se'),
    ],
    s: [
      s('Başıma gelenlere inanmayacaksın!', 'You won\'t believe what happened to me! // Du glaubst nicht, was mir passiert ist! // Nećeš vjerovati šta mi se desilo!', 'inanmayacaksın'),
      s('Hikâyeyi duyunca gülmekten öldük.', 'When we heard the story we died laughing. // Als wir die Geschichte hörten, lachten wir uns tot. // Kad smo čuli priču, umrli smo od smijeha.', 'gülmekten öldük'),
      s('Herkesin önünde rezil oldum.', 'I made a fool of myself in front of everyone. // Ich habe mich vor allen blamiert. // Osramotio sam se pred svima.', 'rezil oldum'),
    ],
    d: dl('Başıma gelenlere inanmayacaksın! // Du glaubst nicht, was mir passiert ist! // Nećeš vjerovati šta mi se desilo!', 'Haris tells his friend Zeynep about his morning. // Haris erzählt seiner Freundin Zeynep von seinem Morgen. // Haris priča prijateljici Zeynep o svom jutru.', [
      ['Haris', 'Zeynep, bu sabah başıma gelenlere inanmayacaksın!', 'Zeynep, you won\'t believe what happened to me this morning! // Zeynep, du glaubst nicht, was mir heute Morgen passiert ist! // Zeynep, nećeš vjerovati šta mi se jutros desilo!'],
      ['Zeynep', 'Anlat, anlat! Ne oldu?', 'Tell me, tell me! What happened? // Erzähl! Was ist passiert? // Pričaj, pričaj! Šta se desilo?'],
      ['Haris', 'Geç kalktım. Hızlıca giyinip koşarak otobüse bindim. Derken telefonum çaldı, iş görüşmesi için arayan bir şirketmiş.', 'I got up late. I got dressed quickly and ran for the bus. And then my phone rang – it was a company calling about a job interview. // Ich bin spät aufgestanden, habe mich schnell angezogen und bin zum Bus gerannt. Dann klingelte das Handy – eine Firma wegen eines Vorstellungsgesprächs. // Kasno sam ustao. Brzo sam se obukao i trčeći ušao u autobus. Uto mi zazvoni telefon – zvala je neka firma zbog razgovora za posao.'],
      ['Zeynep', 'Harika! Sonra?', 'Great! And then? // Toll! Und dann? // Super! A onda?'],
      ['Haris', 'Heyecanlanarak çok resmî konuşmaya başladım: "Tabii efendim, memnuniyetle gelirim…" Birden otobüsteki herkesin bana baktığını fark ettim.', 'Getting excited, I started talking very formally: "Of course, sir, I\'d be delighted to come…" Suddenly I noticed everyone on the bus was looking at me. // Aufgeregt fing ich an, sehr förmlich zu reden: „Selbstverständlich, gern komme ich …“ Plötzlich merkte ich, dass alle im Bus mich ansahen. // Uzbuđen sam počeo govoriti vrlo formalno: „Naravno, gospodine, rado ću doći…“ Odjednom sam primijetio da me svi u autobusu gledaju.'],
      ['Zeynep', 'Neden?', 'Why? // Warum? // Zašto?'],
      ['Haris', 'Çünkü gömleğimi ters giymişim! Etiketi önde duruyordu. Rezil oldum!', 'Because I\'d put my shirt on inside out! The label was at the front. I was so embarrassed! // Weil ich mein Hemd verkehrt herum anhatte! Das Etikett war vorne. Wie peinlich! // Zato što sam obukao košulju naopako! Etiketa je bila sprijeda. Osramotio sam se!'],
      ['Zeynep', 'Gülmekten öldüm! Ama iş görüşmesi güzel haber. Görüşmeye giderken aynaya bakmayı unutma!', 'I\'m dying laughing! But the interview is good news. When you go to the interview, don\'t forget to look in the mirror! // Ich lach mich tot! Aber das Vorstellungsgespräch ist eine gute Nachricht. Schau vorher in den Spiegel! // Umrijeh od smijeha! Ali razgovor za posao je dobra vijest. Kad budeš išao na razgovor, ne zaboravi pogledati u ogledalo!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Who called Haris? // Wer rief Haris an? // Ko je zvao Harisa?', ['a company about a job interview // eine Firma wegen eines Vorstellungsgesprächs // firma zbog razgovora za posao', 'his mother // seine Mutter // njegova majka', 'the bus company // die Busfirma // autobuska firma'], 0),
      C('dialogue_comprehension', 'Why was everyone looking at him? // Warum schauten ihn alle an? // Zašto su ga svi gledali?', ['his shirt was inside out // sein Hemd war verkehrt herum // košulja mu je bila naopako', 'he was shouting // er schrie // vikao je', 'he was singing // er sang // pjevao je'], 0),
      C('speaker_intention', 'Why does Zeynep say "aynaya bakmayı unutma"? // Warum sagt Zeynep das? // Zašto Zeynep to kaže?', ['to tease him in a friendly way // um ihn freundlich aufzuziehen // da ga prijateljski zadirkuje', 'to criticise his clothes // um seine Kleidung zu kritisieren // da kritikuje odjeću', 'to give directions // um den Weg zu zeigen // da objasni put'], 0),
      Z('fill_blank', 'Hızlıca giyin___ koş___ otobüse bindim.', ['ip :: ip,erek,ince', 'arak :: arak,up,ken'], 'I got dressed quickly and ran for the bus. // Ich zog mich schnell an und rannte zum Bus. // Brzo sam se obukao i trčeći ušao u autobus.'),
      R('roleplay', 'Tell a friend about something embarrassing that happened to you. // Erzähl einem Freund etwas Peinliches. // Ispričaj prijatelju nešto neugodno.', [
        ['Arkadaş', 'Neden gülüyorsun? Ne oldu?', 'Why are you laughing? What happened? // Warum lachst du? Was ist passiert? // Zašto se smiješ? Šta je bilo?'],
        ['Sen', 'Başıma gelenlere inanmayacaksın!', { o: ['Başıma gelenlere inanmayacaksın!', 'Başıma gelecek inanmadın!', 'Başım gelene inanmıyorsun ki!'], c: 0 }],
        ['Arkadaş', 'Anlat, merak ettim!', 'Tell me, I\'m curious! // Erzähl, ich bin neugierig! // Pričaj, znatiželjan sam!'],
        ['Sen', '…', true],
      ]),
    ],
  },
  8: {
    i: 'Speaking: telling an anecdote – beginning, turning point, ending. // Sprechen: eine Anekdote erzählen. // Govor: pričanje anegdote.',
    r: 'birden-b1 derken sonunda inanmayacaksin',
    v: [
      ph('bir gün', 'one day // eines Tages // jednog dana', { id: 'bir-gun-b1' }),
      ph('neyse ki', 'luckily|fortunately // zum Glück // srećom'),
    ],
    s: [
      s('Bir gün otobüste cüzdanımı unuttum.', 'One day I forgot my wallet on the bus. // Eines Tages vergaß ich meinen Geldbeutel im Bus. // Jednog dana sam zaboravio novčanik u autobusu.', 'Bir gün'),
      s('Neyse ki şoför onu buldu.', 'Luckily the driver found it. // Zum Glück fand ihn der Fahrer. // Srećom ga je vozač našao.', 'Neyse ki'),
    ],
    x: [
      P('answer_spoken_question', { q: 'Başınıza gelen komik bir olayı anlatır mısınız?', m: 'Bir gün bir arkadaşımın evine gittim. Kapıyı çalıp bekledim. Derken kapı açıldı ve tanımadığım bir adam gülerek "Buyurun" dedi. Meğer yanlış binaya girmişim! Özür dileyerek koşa koşa çıktım.', e: ['-(y)Ip', '-(y)ArAk', 'derken'] }),
      P('read_aloud', { t: 'Bir varmış, bir yokmuş. Evvel zaman içinde, kalbur saman içinde, bir köyde yaşlı bir adamla karısı yaşarmış.' }),
      P('presentation', { q: 'Tell an anecdote (true or invented) in 6–8 sentences: Bir gün… / İlk önce… / Derken… / Birden… / Neyse ki… / Sonunda… Use -(y)Ip twice and -(y)ArAk twice. // Erzähle eine Anekdote (6–8 Sätze). // Ispričaj anegdotu (6–8 rečenica).', m: 'Bir gün tatilde İstanbul\'daydım. İlk önce vapura binip Kadıköy\'e geçtim. Orada çarşıda gezerek fotoğraf çektim. Derken yağmur başladı. Birden telefonumun kaybolduğunu fark ettim! Koşarak bir kafeye girip garsona sordum. Neyse ki biri telefonu bulup kafeye bırakmış. Sonunda bir çay içip mutlu bir şekilde otele döndüm.', e: ['binip', 'girip', 'gezerek', 'koşarak'] }),
    ],
  },
  9: {
    i: 'Writing: a short story. // Schreiben: eine Kurzgeschichte. // Pisanje: kratka priča.',
    r: 'kahraman anlatici olay-orgusu bir-anda neyse-ki',
    v: [
      ph('o gün bugündür', 'ever since that day // seit jenem Tag // od tog dana', { id: 'o-gun-bugundur' }),
      ph('meğer', 'it turned out that // wie sich herausstellte // kad ono|ispostavilo se', { id: 'meger-b1' }),
    ],
    s: [
      s('O gün bugündür şemsiyesiz çıkmıyorum.', 'Ever since that day I don\'t go out without an umbrella. // Seit jenem Tag gehe ich nie ohne Schirm raus. // Od tog dana ne izlazim bez kišobrana.', 'O gün bugündür'),
    ],
    x: [
      O('sentence_ordering', 'Put the short story in order. // Ordne die Geschichte. // Poredaj priču.', 'Bir varmış, bir yokmuş, küçük bir köyde fakir bir balıkçı yaşarmış. || Bir gün denize açılıp ağını atmış. || Ağı çekince içinde konuşan altın bir balık görmüş. || Balık ağlayarak ondan yardım istemiş. || Balıkçı balığı denize bırakmış ve o gün bugündür ağı hep balıkla dolu gelmiş.'),
      C('appropriate_response', 'Which sentence is a good ending for a tale? // Welcher Satz ist ein guter Märchenschluss? // Koja rečenica je dobar kraj bajke?', ['Gökten üç elma düşmüş: biri bana, biri anlatana, biri de dinleyene.', 'Bir varmış, bir yokmuş.', 'Derken kapı çaldı.'], 0),
      W('story', 'Write a short story or tale (100–150 words). Use a classic opening (Bir varmış bir yokmuş / Bir gün), the -mIş or -DI past, story words (derken, birden, meğer, sonunda), at least three -(y)Ip and two -(y)ArAk forms. // Schreib eine Kurzgeschichte (100–150 Wörter). // Napiši kratku priču (100–150 riječi).', 100, 150, 'Bir varmış, bir yokmuş. Evvel zaman içinde, dağların arasında küçük bir köyde Elif adında meraklı bir kız yaşarmış. Bir gün Elif ormana gidip çiçek toplamaya başlamış. Şarkı söyleyerek yürürken birden yolunu kaybetmiş. Derken bir ağacın altında yaşlı bir kadın görmüş. Kadın gülümseyerek "Neden ağlıyorsun kızım?" diye sormuş. Elif evinin yolunu bulamadığını anlatmış. Kadın ona küçük bir kuş verip "Bu kuşun peşinden git" demiş. Elif koşarak kuşu takip etmiş ve sonunda köyüne varmış. Arkasına dönüp bakmış ama ne kadın varmış ne de ağaç! Meğer o kadın ormanın perisiymiş. O gün bugündür Elif ormana her gidişinde o ağacın yerine bir çiçek bırakırmış.\n\nGökten üç elma düşmüş: biri bana, biri anlatana, biri de dinleyene.', ['opening formula // Eröffnungsformel // početna formula', 'story words // Erzählwörter // riječi za priču', '-(y)Ip ×3', '-(y)ArAk ×2', 'ending // Schluss // kraj']),
    ],
  },
  10: {
    i: 'Chapter review: storytelling, -(y)Ip and -(y)ArAk. // Kapitelwiederholung: Erzählen, -(y)Ip und -(y)ArAk. // Ponavljanje: pričanje, -(y)Ip i -(y)ArAk.',
    r: 'birden-b1 ilk-once derken bir-anda tesadufen kahraman anlatici olay-orgusu kalkip-gitmek oturup-konusmak gidip-gelmek ip-durmak kazan odunc-almak dogurmak meddah padisah dev evvel-zaman-icinde saray-b1 nobet-tutmak kosarak gulerek bilerek severek inanmayacaksin gulmekten-olmek rezil-olmak neyse-ki o-gun-bugundur',
    v: [],
    s: [
      s('Kapıyı açıp gülerek içeri girdi.', 'She opened the door and came in laughing. // Sie öffnete die Tür und kam lachend herein. // Otvorila je vrata i ušla smijući se.', 'gülerek'),
    ],
    x: [
      Z('multiple_blanks', 'Sabah erken kalk___ kahvaltı yaptım. Sonra müzik dinle___ işe yürüdüm. Derken yağmur başladı ve koş___ bir kafeye girdim.', ['ıp :: ıp,arak,ınca', 'yerek :: yerek,yip,ken', 'arak :: arak,up,ken'], 'I got up early and had breakfast. Then I walked to work listening to music. And then it started raining and I ran into a café. // Ich stand früh auf und frühstückte. Dann ging ich Musik hörend zur Arbeit. Da fing es an zu regnen und ich rannte in ein Café. // Rano sam ustao i doručkovao. Onda sam pješačio do posla slušajući muziku. Uto je počela kiša i utrčao sam u kafić.'),
      C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Telefonu alıp annemi aradım.', 'Telefonu aldımıp annemi aradım.', 'Telefonu alarakıp annemi aradım.'], 0),
      C('vocabulary_in_context', 'Masal "Bir varmış, bir ___" diye başlar. // Das Märchen beginnt mit … // Bajka počinje s …', ['yokmuş', 'gitmiş', 'gelmiş'], 0),
      I('translate_sentence', 'Translate: He came running. // Übersetze. // Prevedi.', 'Koşarak geldi.'),
      I('grammar_correction', 'Correct: Kapıyı açarakıp içeri girdim. (= opened and went in) // Korrigiere. // Ispravi.', 'Kapıyı açıp içeri girdim.'),
      C('listen_select', 'How did the speaker get home? // Wie kam die Sprecherin nach Hause? // Kako je govornica stigla kući?', ['on foot // zu Fuß // pješke', 'by taxi // mit dem Taxi // taksijem', 'by bus // mit dem Bus // autobusom'], 0, { a: 'Otobüs gelmeyince yürüyerek eve döndüm. Bir saat sürdü ama çok güzel bir akşamdı.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Birden kapı açıldı ve herkes gülerek içeri girdi.', { a: 'Birden kapı açıldı ve herkes gülerek içeri girdi.' }),
      R('free_conversation', 'Tell a friend the story of a film or book you like. // Erzähl die Handlung eines Films oder Buchs. // Ispričaj radnju filma ili knjige.', [
        ['Arkadaş', 'Son zamanlarda güzel bir film izledin mi? Neyi anlatıyor?', 'Have you seen a good film lately? What\'s it about? // Hast du in letzter Zeit einen guten Film gesehen? Worum geht es? // Jesi li u zadnje vrijeme gledao dobar film? O čemu je?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Sonu nasıl bitiyor? Yoksa söyleme, kendim izlerim!', 'How does it end? Or don\'t tell me, I\'ll watch it myself! // Wie endet er? Oder nein, sag nichts, ich schaue ihn selbst! // Kako se završava? Ma nemoj reći, sam ću pogledati!'],
        ['Sen', '…', true],
      ]),
    ],
  },
};

function adv_tesadufen() { return v('tesadüfen', 'adverb', 'by chance // zufällig // slučajno'); }
