// B1 c10 Kultura hrane – Food culture
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Cooking verbs: fry, stew, peel, pour, drain, roll out … // Kochverben: braten, dünsten, schälen, gießen, abgießen, ausrollen … // Yemek fiilleri: kızartmak, buğulamak, soymak, dökmek, süzmek, açmak …',
    v: [
      vb('pržiti', 'pržim,prže,pržio', 'to fry // braten|frittieren // kızartmak'),
      vb('dinstati', 'dinstam,dinstaju,dinstao', 'to stew|to braise|to sauté // dünsten // buğulamak|sotelemek'),
      vb('oguliti', 'ogulim,ogule,ogulio', 'to peel // schälen // soymak'),
      vb('sipati', 'sipam,sipaju,sipao', 'to pour // gießen|einschenken // dökmek|koymak (sıvı)'),
      vb('ocijediti', 'ocijedim,ocijede,ocijedio', 'to drain // abgießen|abtropfen lassen // süzmek'),
      vb('mijesiti', 'mijesim,mijese,mijesio', 'to knead // kneten // yoğurmak', { ex: ['Tijesto treba mijesiti deset minuta.', 'The dough needs to be kneaded for ten minutes. // Der Teig muss zehn Minuten geknetet werden. // Hamurun on dakika yoğrulması gerekiyor.'] }),
      vb('posoliti', 'posolim,posole,posolio', 'to salt // salzen // tuzlamak'),
      vb('zagrijati', 'zagrijem,zagriju,zagrijao', 'to heat (up)|to preheat // erhitzen|vorheizen // ısıtmak'),
      vb('umutiti', 'umutim,umute,umutio', 'to whisk|to beat // verquirlen|schlagen // çırpmak'),
      n('tava', 'f', 'tave', 'frying pan // die Pfanne // tava'),
      n('lonac', 'm', 'lonci', 'pot|saucepan // der Topf // tencere'),
      n('tepsija', 'f', 'tepsije', 'baking tray // das Backblech|die Backform // tepsi'),
    ],
    s: [
      s('Luk se prvo dinsta na malo ulja.', 'First the onion is sautéed in a little oil. // Zuerst wird die Zwiebel in etwas Öl gedünstet. // Önce soğan biraz yağda kavrulur.', 'dinsta'),
      s('Oguli krompir i nareži ga na kocke.', 'Peel the potatoes and cut them into cubes. // Schäl die Kartoffeln und schneide sie in Würfel. // Patatesleri soy ve küp küp doğra.', 'Oguli'),
      s('Zagrij rernu i stavi tepsiju na srednju rešetku.', 'Preheat the oven and put the tray on the middle rack. // Heiz den Ofen vor und stell das Blech auf den mittleren Rost. // Fırını ısıt ve tepsiyi orta rafa koy.', 'Zagrij'),
      s('Nana razvlači tijesto rukama na velikom stolu.', 'Grandma stretches the dough by hand on a large table. // Oma zieht den Teig mit den Händen auf einem großen Tisch aus. // Nine hamuru büyük bir masada elleriyle açıyor.', 'razvlači'),
    ],
    xa: 'o1 t2',
    x: [
      M('word_matching', [['pržiti', 'to fry // braten // kızartmak'], ['oguliti', 'to peel // schälen // soymak'], ['ocijediti', 'to drain // abgießen // süzmek'], ['umutiti', 'to whisk // verquirlen // çırpmak']]),
      K('word_categorization', [['tools // Geräte // araçlar', ['tava', 'lonac', 'tepsija', 'rerna']], ['actions // Tätigkeiten // işlemler', ['pržiti', 'dinstati', 'sipati', 'posoliti']]]),
      C('vocabulary_in_context', 'Kad se tjestenina skuha, treba je ___. // … // …', ['ocijediti', 'umutiti', 'razvući'], 0),
    ],
  },
  2: {
    i: 'Recipe instructions with the infinitive (Dodati so) and the imperative (Dodajte so). // Rezeptanweisungen mit Infinitiv und Imperativ. // Mastar ve emir kipiyle tarif talimatları.',
    r: 'sastojak',
    v: [
      n('priprema', 'f', 'pripreme', 'preparation|method // die Zubereitung // hazırlanış'),
      v('po ukusu', 'phrase', 'to taste // nach Geschmack // damak zevkine göre'),
      n('prstohvat', 'm', 'prstohvati', 'pinch (of salt) // die Prise // tutam'),
    ],
    s: [
      s('Dodati prstohvat soli i miješati pet minuta.', 'Add a pinch of salt and stir for five minutes. // Eine Prise Salz hinzufügen und fünf Minuten rühren. // Bir tutam tuz ekleyin ve beş dakika karıştırın.', 'Dodati'),
      s('Dodajte biber po ukusu.', 'Add pepper to taste. // Pfeffer nach Geschmack hinzufügen. // Damak zevkinize göre karabiber ekleyin.', 'Dodajte'),
      s('Peći na 200 stepeni oko pola sata.', 'Bake at 200 degrees for about half an hour. // Bei 200 Grad etwa eine halbe Stunde backen. // 200 derecede yaklaşık yarım saat pişirin.', 'Peći'),
    ],
    g: gn('bs-g-instructions-imperative-infinitive', 'Recipes and instructions use either the infinitive (impersonal, typical of cookbooks and packaging: Dodati so. Miješati. Peći 30 minuta.) or the imperative – Vi form (Dodajte so.) or ti form (Dodaj so.). Choose one style and keep it. The se-passive is also common: Luk se isječe i prži. Aspect: single steps perfective (dodati, staviti, isjeći), continuous actions imperfective (miješati, kuhati, peći). // Rezepte: Infinitiv (unpersönlich: Dodati so.) oder Imperativ (Dodajte / Dodaj so.); auch se-Passiv (Luk se prži). Aspekt: Einzelschritte vollendet, andauernde Tätigkeiten unvollendet. // Tarifler: mastar (kişisiz: Dodati so.) ya da emir (Dodajte / Dodaj so.); se edilgeni de yaygın (Luk se prži). Görünüş: tek adımlar bitmiş, süren işler bitmemiş.',
      [['Staviti meso u lonac i kuhati na laganoj vatri.', 'Put the meat in the pot and cook over a low heat. // Fleisch in den Topf geben und bei schwacher Hitze kochen. // Eti tencereye koyun ve kısık ateşte pişirin.']]),
    xa: 'o0',
    x: [
      I('sentence_transformation', 'Change to the infinitive style: “Ogulite krompir.” → // Infinitivstil: // Mastar üslubuna çevirin:', 'Oguliti krompir.'),
      I('sentence_transformation', 'Change to the Vi imperative: “Miješati pet minuta.” → // Vi-Imperativ: // Vi emir kipine çevirin:', 'Miješajte pet minuta.'),
      O('sentence_ordering', 'Put the recipe steps in order. // Ordne die Rezeptschritte. // Tarif adımlarını sıralayın.', 'Zagrijati rernu na 200 stepeni. || Umutiti jaja sa sirom i kajmakom. || Sipati smjesu na jufke i zamotati. || Peći oko 40 minuta.'),
      C('tense_selection', 'Continuous action in a recipe: “___ dok se šećer ne otopi.” // Andauernde Tätigkeit: // Süren işlem:', ['Miješati', 'Promiješati', 'Smiješati'], 0, { i: FORM }),
    ],
  },
  3: {
    i: 'Read about burek and pita in Bosnia. // Lies über Burek und Pita in Bosnien. // Bosna’da börek ve pita hakkında okuyun.',
    r: 'pekara',
    v: [
      n('sirnica', 'f', 'sirnice', 'cheese pie // die Käsepita // peynirli pita'),
      n('jufka', 'f', 'jufke', 'thin pastry sheet (filo) // das Teigblatt (Yufka) // yufka'),
      n('punjenje', 'n', 'punjenja', 'filling // die Füllung // iç (dolgu)', { id: 'punjenje-filling' }),
      n('buregdžinica', 'f', 'buregdžinice', 'burek shop // die Burek-Bäckerei // börekçi'),
      n('zelje', 'n', null, 'greens (chard) // das Blattgemüse (Mangold) // pazı'),
      n('tikva', 'f', 'tikve', 'squash|pumpkin // der Kürbis // kabak'),
    ],
    rd: rd('Burek is only with meat! // Burek gibt es nur mit Fleisch! // Burek sadece etlidir!', 'culture',
      'Ako u Sarajevu u buregdžinici naručite „burek sa sirom“, možete očekivati osmijeh ili čak malu lekciju. U Bosni i Hercegovini, naime, burek je samo pita s mesom. Sve druge pite imaju svoje ime: sirnica je sa sirom, zeljanica sa zeljem ili špinatom, krompiruša s krompirom, a tikvenica s tikvom.\n\nSve te pite se prave od tankih listova tijesta koji se zovu jufke. Nekada su domaćice same razvlačile tijesto na velikom okruglom stolu, sve dok ne bi postalo tanko kao papir. Danas mnogi kupuju gotove jufke, ali u mnogim porodicama se pita i dalje pravi ručno, posebno za praznike.\n\nPita se obično peče u okrugloj tepsiji i savija u obliku spirale. Jede se toplo, često uz jogurt. Mnogi Bosanci tvrde da je najbolja pita ona koju pravi njihova nana – i o tome se ne raspravlja!\n\nSlične pite postoje u Turskoj, Grčkoj i cijelom Balkanu, jer je ovaj način pravljenja tijesta raširen u osmanskom periodu.',
      'If in Sarajevo you order “burek with cheese” at a burek shop, you can expect a smile or even a little lesson. In Bosnia and Herzegovina, you see, burek is only the pie with meat. All other pies have their own names: sirnica is with cheese, zeljanica with greens or spinach, krompiruša with potatoes, and tikvenica with squash.\n\nAll these pies are made from thin sheets of dough called jufke. In the past housewives stretched the dough themselves on a large round table until it became as thin as paper. Today many people buy ready-made jufke, but in many families pita is still made by hand, especially for holidays.\n\nPita is usually baked in a round tray and rolled into a spiral. It is eaten warm, often with yoghurt. Many Bosnians claim that the best pita is the one their grandmother makes – and that is not up for discussion!\n\nSimilar pies exist in Turkey, Greece and all over the Balkans, because this way of making dough spread during the Ottoman period. // Wenn Sie in Sarajevo in einer Buregdžinica „Burek mit Käse“ bestellen, können Sie ein Lächeln oder sogar eine kleine Lektion erwarten. In Bosnien und Herzegowina ist Burek nämlich nur die Pita mit Fleisch. Alle anderen Pitas haben eigene Namen: Sirnica ist mit Käse, Zeljanica mit Mangold oder Spinat, Krompiruša mit Kartoffeln und Tikvenica mit Kürbis.\n\nAlle diese Pitas werden aus dünnen Teigblättern gemacht, die Jufke heißen. Früher zogen die Hausfrauen den Teig selbst auf einem großen runden Tisch aus, bis er dünn wie Papier war. Heute kaufen viele fertige Jufke, aber in vielen Familien wird Pita noch von Hand gemacht, besonders zu Feiertagen.\n\nPita wird meist in einem runden Blech gebacken und zu einer Spirale gerollt. Man isst sie warm, oft mit Joghurt. Viele Bosnier behaupten, die beste Pita sei die ihrer Oma – darüber wird nicht diskutiert!\n\nÄhnliche Pitas gibt es in der Türkei, in Griechenland und auf dem ganzen Balkan, weil sich diese Art der Teigzubereitung in osmanischer Zeit verbreitet hat. // Saraybosna’da bir börekçide “peynirli burek” isterseniz bir gülümseme, hatta küçük bir ders bekleyebilirsiniz. Çünkü Bosna-Hersek’te burek yalnızca etli pitadır. Diğer bütün pitaların kendi adı vardır: sirnica peynirli, zeljanica pazılı ya da ıspanaklı, krompiruša patatesli, tikvenica ise kabaklıdır.\n\nBütün bu pitalar yufka denen ince hamur yapraklarından yapılır. Eskiden ev hanımları hamuru büyük yuvarlak bir masada kâğıt gibi incelene kadar kendileri açardı. Bugün birçok kişi hazır yufka alıyor ama birçok ailede pita hâlâ elle yapılıyor, özellikle bayramlarda.\n\nPita genellikle yuvarlak bir tepside pişirilir ve spiral şeklinde sarılır. Sıcak, çoğu zaman yoğurtla yenir. Birçok Boşnak en iyi pitanın kendi ninelerinin yaptığı pita olduğunu söyler – ve bu tartışılmaz!\n\nBenzer börekler Türkiye’de, Yunanistan’da ve bütün Balkanlar’da vardır, çünkü bu hamur yapma yöntemi Osmanlı döneminde yayıldı.',
      [
        q('main_idea', 'What is the main point of the text? // Was ist die Hauptaussage? // Metnin ana fikri ne?', ['In Bosnia only the meat pie is called burek. // In Bosnien heißt nur die Fleischpita Burek. // Bosna’da sadece etli pitaya burek denir.', 'Burek is a Greek dish. // Burek ist ein griechisches Gericht. // Burek bir Yunan yemeği.', 'Pita is always bought in shops. // Pita wird immer gekauft. // Pita her zaman dükkândan alınır.'], 0),
        q('specific_information', 'What is krompiruša filled with? // Womit ist Krompiruša gefüllt? // Krompiruša’nın içinde ne var?', ['potatoes // Kartoffeln // patates', 'cheese // Käse // peynir', 'spinach // Spinat // ıspanak'], 0),
        q('true_false', 'Today nobody makes pita dough by hand. // Heute macht niemand mehr Pita-Teig von Hand. // Bugün kimse pita hamurunu elle yapmıyor.', TF, 1),
        q('contextual_vocabulary', '“o tome se ne raspravlja” means … // „o tome se ne raspravlja“ bedeutet … // “o tome se ne raspravlja” … demek.', ['that’s not up for discussion // darüber wird nicht diskutiert // bu tartışılmaz', 'nobody talks about it // niemand spricht darüber // kimse bundan söz etmez', 'it is a secret // es ist ein Geheimnis // bu bir sır'], 0),
      ],
      [['buregdžinica', 'burek shop // die Burek-Bäckerei // börekçi'], ['zelje', 'greens (chard) // das Blattgemüse (Mangold) // pazı'], ['tikva', 'squash|pumpkin // der Kürbis // kabak'], ['savijati', 'to roll|to fold // rollen|falten // sarmak'], ['raširiti se', 'to spread // sich verbreiten // yayılmak']]),
    x: [
      M('word_matching', [['sirnica', 'with cheese // mit Käse // peynirli'], ['zeljanica', 'with greens/spinach // mit Mangold/Spinat // pazılı/ıspanaklı'], ['krompiruša', 'with potatoes // mit Kartoffeln // patatesli'], ['burek', 'with meat // mit Fleisch // etli']]),
    ],
  },
  4: {
    i: 'Lejla learns to make pita with her grandmother. // Lejla lernt bei ihrer Oma Pita machen. // Lejla ninesinden pita yapmayı öğreniyor.',
    v: [
      n('nana', 'f', 'nane', 'grandma (colloquial, Bosnian) // die Oma // nine', { id: 'nana-b1', reg: 'colloquial' }),
      v('od oka', 'phrase', 'by eye (without measuring) // nach Augenmaß // göz kararı'),
      vb('pokvariti', 'pokvarim,pokvare,pokvario', 'to spoil|to ruin // verderben|kaputt machen // bozmak'),
    ],
    d: dl('Nana teaches me // Oma bringt es mir bei // Nine bana öğretiyor', 'Lejla visits her grandmother in Mostar on a Sunday morning. // Lejla besucht an einem Sonntagmorgen ihre Oma in Mostar. // Lejla bir pazar sabahı Mostar’da ninesini ziyaret ediyor.', [
      ['Lejla', 'Nana, napokon da me naučiš praviti zeljanicu! Koliko brašna treba?', 'Grandma, finally you’re teaching me to make zeljanica! How much flour do we need? // Oma, endlich bringst du mir bei, Zeljanica zu machen! Wie viel Mehl braucht man? // Nine, sonunda bana zeljanica yapmayı öğretiyorsun! Ne kadar un lazım?'],
      ['Nana', 'Ma ne znam ja to u gramima, sine. Sve od oka. Sipaj brašno dok ne vidiš da je dosta.', 'Oh, I don’t know that in grams, dear. Everything by eye. Pour in flour until you see it’s enough. // Ach, das weiß ich nicht in Gramm, Kind. Alles nach Augenmaß. Schütte Mehl, bis du siehst, dass es reicht. // Ah, ben onu gramla bilmem kızım. Her şey göz kararı. Yeterli olduğunu görene kadar un dök.'],
      ['Lejla', 'Pa kako ću znati kad je dosta?', 'So how will I know when it’s enough? // Und wie soll ich wissen, wann es reicht? // Peki yeterli olduğunu nasıl anlayacağım?'],
      ['Nana', 'Kad tijesto prestane da se lijepi za ruke. Mijesi, mijesi… tako. Sad neka odmori pola sata.', 'When the dough stops sticking to your hands. Knead, knead… like that. Now let it rest for half an hour. // Wenn der Teig nicht mehr an den Händen klebt. Kneten, kneten … so. Jetzt soll er eine halbe Stunde ruhen. // Hamur ellerine yapışmayı bırakınca. Yoğur, yoğur… işte böyle. Şimdi yarım saat dinlensin.'],
      ['Lejla', 'A zelje? Da ga isječem?', 'And the greens? Should I chop them? // Und der Mangold? Soll ich ihn schneiden? // Ya pazı? Doğrayayım mı?'],
      ['Nana', 'Isjeci ga sitno, posoli i dobro ocijedi. Ako ostavi vode, pokvarit će ti pitu.', 'Chop them finely, salt them and drain them well. If water is left, it will ruin your pita. // Schneid ihn fein, salz ihn und lass ihn gut abtropfen. Wenn Wasser bleibt, verdirbt es dir die Pita. // İnce doğra, tuzla ve iyice süz. Su kalırsa pitanı bozar.'],
      ['Lejla', 'Nana, a zašto ti ne zapišeš recept?', 'Grandma, why don’t you write down the recipe? // Oma, warum schreibst du das Rezept nicht auf? // Nine, neden tarifi yazmıyorsun?'],
      ['Nana', 'Zato što ga ti sad zapisuješ, dušo. Pišući, bolje ćeš i zapamtiti.', 'Because you’re writing it down now, sweetheart. By writing, you’ll also remember it better. // Weil du es jetzt aufschreibst, Schatz. Beim Schreiben merkst du es dir auch besser. // Çünkü şimdi sen yazıyorsun, canım. Yazarak daha iyi aklında kalır.'],
    ]),
    x: [
      C('dialogue_comprehension', 'How does Nana measure the flour? // Wie misst die Oma das Mehl ab? // Nine unu nasıl ölçüyor?', ['by eye // nach Augenmaß // göz kararı', 'in grams // in Gramm // gramla', 'with a cup // mit einer Tasse // fincanla'], 0),
      C('dialogue_comprehension', 'Why must the greens be drained well? // Warum muss der Mangold gut abtropfen? // Pazı neden iyice süzülmeli?', ['Water would ruin the pita. // Wasser würde die Pita verderben. // Su pitayı bozar.', 'It tastes better salty. // Salzig schmeckt es besser. // Tuzlu daha lezzetli.', 'It cooks faster. // Es kocht schneller. // Daha çabuk pişer.'], 0),
      C('speaker_intention', '“Zato što ga ti sad zapisuješ, dušo.” – Nana … // Nana … // Nine …', ['jokes and lets Lejla do the work // scherzt und lässt Lejla arbeiten // şaka yapıp işi Lejla’ya bırakıyor', 'is angry // ist wütend // kızgın', 'refuses to help // verweigert die Hilfe // yardım etmeyi reddediyor'], 0),
      C('true_false', 'The dough has to rest for an hour. // Der Teig muss eine Stunde ruhen. // Hamur bir saat dinlenmeli.', TF, 1),
    ],
  },
  5: {
    i: 'Iftar during Ramadan in Sarajevo. // Iftar im Ramadan in Sarajevo. // Saraybosna’da ramazanda iftar.',
    v: [
      n('iftar', 'm', 'iftari', 'iftar (meal at sunset in Ramadan) // das Iftar // iftar'),
      n('sehur', 'm', 'sehuri', 'suhoor (meal before dawn) // das Sahur // sahur'),
      n('post', 'm', null, 'fast|fasting // das Fasten // oruç'),
      vb('postiti', 'postim,poste,postio', 'to fast // fasten // oruç tutmak'),
      n('ramazanski somun', 'm', 'ramazanski somuni', 'Ramadan flatbread // das Ramadan-Fladenbrot // ramazan pidesi'),
    ],
    c: 'During Ramadan (ramazan) many Muslims in Bosnia and Herzegovina fast from dawn to sunset. The fast is broken at iftar, traditionally with a date or water, followed by soup, ramazanski somun (a special flatbread sold in bakeries during Ramadan), and dishes such as begova čorba, sogan-dolma or tufahija. In Sarajevo a cannon shot from the Žuta tabija fortress traditionally marks the moment of iftar. Families often invite relatives, neighbours and friends – also non-Muslims – to iftar. Bajram follows at the end of Ramadan. // Im Ramadan fasten viele Muslime in BiH von der Morgendämmerung bis Sonnenuntergang. Das Fasten wird beim Iftar gebrochen, traditionell mit einer Dattel oder Wasser, danach Suppe, Ramadan-Somun (ein besonderes Fladenbrot aus der Bäckerei) und Gerichte wie Begova čorba, Sogan-Dolma oder Tufahija. In Sarajevo markiert traditionell ein Kanonenschuss von der Festung Žuta tabija den Iftar. Familien laden oft Verwandte, Nachbarn und Freunde – auch Nichtmuslime – ein. Am Ende des Ramadan folgt der Bajram. // Ramazanda Bosna-Hersek’teki birçok Müslüman tan ağarmasından gün batımına kadar oruç tutar. Oruç iftarda, geleneksel olarak bir hurma ya da suyla açılır; ardından çorba, ramazan pidesi (ramazanda fırınlarda satılan özel bir ekmek) ve begova čorba, sogan-dolma ya da tufahija gibi yemekler gelir. Saraybosna’da iftar vakti geleneksel olarak Žuta tabija kalesinden atılan topla bildirilir. Aileler çoğu zaman akrabaları, komşuları ve arkadaşları – Müslüman olmayanları da – iftara davet eder. Ramazanın sonunda bayram gelir.',
    s: [
      s('Kad se čuje top sa Žute tabije, počinje iftar.', 'When the cannon from Žuta tabija is heard, iftar begins. // Wenn die Kanone von der Žuta tabija zu hören ist, beginnt das Iftar. // Žuta tabija’dan top sesi duyulunca iftar başlar.', 'iftar'),
      s('Komšije su nas pozvale na iftar iako mi ne postimo.', 'Our neighbours invited us to iftar even though we don’t fast. // Die Nachbarn haben uns zum Iftar eingeladen, obwohl wir nicht fasten. // Biz oruç tutmasak da komşular bizi iftara davet etti.', 'postimo'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'What traditionally marks iftar in Sarajevo? // Was markiert in Sarajevo traditionell den Iftar? // Saraybosna’da iftarı geleneksel olarak ne bildirir?', ['a cannon shot from Žuta tabija // ein Kanonenschuss von der Žuta tabija // Žuta tabija’dan bir top atışı', 'church bells // Kirchenglocken // kilise çanları', 'a siren // eine Sirene // bir siren'], 0, { p: 'U Sarajevu se iftar tradicionalno označava pucnjem iz topa sa Žute tabije. Ljudi se okupljaju na tvrđavi da gledaju zalazak sunca i čekaju top.' }),
      M('word_matching', [['iftar', 'meal at sunset // Mahlzeit bei Sonnenuntergang // gün batımı yemeği'], ['sehur', 'meal before dawn // Mahlzeit vor der Dämmerung // şafaktan önceki yemek'], ['postiti', 'to fast // fasten // oruç tutmak'], ['ramazanski somun', 'Ramadan flatbread // Ramadan-Fladenbrot // ramazan pidesi']]),
      C('scenario_decision', 'Your Bosnian colleague invites you to iftar, but you don’t fast. What do you do? // Ein Kollege lädt dich zum Iftar ein, du fastest aber nicht. // Boşnak iş arkadaşınız sizi iftara davet ediyor ama oruç tutmuyorsunuz.', ['Accept with thanks – guests who don’t fast are welcome. // Dankend annehmen – auch Nichtfastende sind willkommen. // Teşekkür ederek kabul edin – oruç tutmayan misafirler de hoş karşılanır.', 'Refuse because you don’t fast. // Ablehnen, weil du nicht fastest. // Oruç tutmadığınız için reddedin.', 'Arrive two hours early and eat. // Zwei Stunden früher kommen und essen. // İki saat erken gidip yiyin.'], 0),
    ],
  },
  6: {
    i: 'Listen to a cooking show: begova čorba. // Hör eine Kochsendung: Begova čorba. // Bir yemek programı dinleyin: begova čorba.',
    v: [
      n('begova čorba', 'f', null, 'begova čorba (chicken and okra soup) // Begova čorba (Hühnersuppe mit Okra) // begova çorbası (tavuk ve bamyalı çorba)'),
      n('bamija', 'f', 'bamije', 'okra // die Okra // bamya'),
      v('na laganoj vatri', 'phrase', 'over a low heat // bei schwacher Hitze // kısık ateşte'),
    ],
    s: [
      s('Čorba se kuha na laganoj vatri oko sat vremena.', 'The soup is cooked over a low heat for about an hour. // Die Suppe kocht etwa eine Stunde bei schwacher Hitze. // Çorba kısık ateşte yaklaşık bir saat pişer.', 'na laganoj vatri'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is added at the very end? // Was kommt ganz am Ende dazu? // En sonda ne ekleniyor?', ['egg yolk with sour cream // Eigelb mit Sauerrahm // ekşi kremalı yumurta sarısı', 'okra // Okra // bamya', 'rice // Reis // pirinç'], 0, { i: LISTEN, a: 'Dobro veče i dobro došli u „Kuhinju uživo“! Danas pravimo begovu čorbu. Prvo stavimo piletinu u lonac s hladnom vodom i kuhamo je. U međuvremenu narežemo mrkvu, celer i luk i dinstamo ih na malo maslaca. Kad je meso kuhano, izvadimo ga, isječemo na komadiće i vratimo u supu zajedno s povrćem. Dodamo bamiju i kuhamo na laganoj vatri još dvadesetak minuta. I sad tajna: na samom kraju umutimo žumance s kiselim vrhnjem i polako sipamo u čorbu, stalno miješajući. Prijatno!' }),
      O('sentence_ordering', 'Put the steps in order as you heard them. // Ordne die Schritte wie gehört. // Adımları duyduğunuz gibi sıralayın.', 'Kuhati piletinu u loncu. || Dinstati povrće na maslacu. || Vratiti meso i povrće u supu. || Dodati bamiju. || Na kraju sipati žumance s vrhnjem.', { a: 'Prvo stavimo piletinu u lonac i kuhamo je. Dinstamo povrće na malo maslaca. Meso i povrće vratimo u supu. Dodamo bamiju. Na samom kraju sipamo žumance s kiselim vrhnjem.' }),
      Z('listen_complete', 'Polako sipamo u čorbu, stalno ___.', ['miješajući'], 'We slowly pour it into the soup, stirring all the time. // Wir gießen es langsam in die Suppe und rühren dabei ständig. // Sürekli karıştırarak yavaşça çorbaya dökeriz.', { i: LISTEN, a: 'Polako sipamo u čorbu, stalno miješajući.' }),
    ],
  },
  7: {
    i: 'The present verbal adverb: radeći, pjevajući, miješajući – doing something at the same time. // Das Adverbialpartizip der Gleichzeitigkeit: radeći, pjevajući. // Şimdiki zaman ulacı: radeći, pjevajući – aynı anda bir şey yaparken.',
    v: [
      v('pjevajući', 'adverb', 'singing (while singing) // singend // şarkı söyleyerek'),
      v('gledajući', 'adverb', 'watching|looking // schauend // bakarak|izleyerek'),
      v('znajući', 'adverb', 'knowing // wissend // bilerek'),
    ],
    s: [
      s('Kuhajući ručak, nana uvijek pjeva sevdalinke.', 'While cooking lunch, grandma always sings sevdalinkas. // Beim Kochen singt Oma immer Sevdalinkas. // Nine öğle yemeği pişirirken hep sevdalinka söyler.', 'Kuhajući'),
      s('Učio sam bosanski gledajući serije.', 'I learned Bosnian by watching TV series. // Ich habe Bosnisch gelernt, indem ich Serien geschaut habe. // Boşnakçayı dizi izleyerek öğrendim.', 'gledajući', { alt: ['Učila sam bosanski gledajući serije.'] }),
      s('Znajući da kasnim, uzela sam taksi.', 'Knowing that I was late, I took a taxi. // Da ich wusste, dass ich spät dran war, nahm ich ein Taxi. // Geç kaldığımı bildiğim için taksiye bindim.', 'Znajući', { alt: ['Znajući da kasnim, uzeo sam taksi.'] }),
    ],
    g: gn('bs-g-verbal-adverb-present', 'The present verbal adverb (glagolski prilog sadašnji) = 3rd person plural present + -ći: rade → radeći, pjevaju → pjevajući, kuhaju → kuhajući, znaju → znajući. It never changes and is formed only from imperfective verbs. It expresses an action happening at the same time as the main verb, by the same subject: Kuhajući, pjeva. It can also express manner or means (Učio sam gledajući serije) or cause (Znajući to, nisam došao). It is typical of written style; in speech people often use dok … or tako što … // Adverbialpartizip = 3. Pl. Präsens + -ći: radeći, pjevajući, kuhajući; unveränderlich, nur von unvollendeten Verben. Gleichzeitigkeit, Art und Weise, Grund; gleiches Subjekt. Eher schriftsprachlich; mündlich oft dok … // Şimdiki ulaç = 3. çoğul şimdiki zaman + -ći: radeći, pjevajući, kuhajući; değişmez, sadece bitmemiş fiillerden. Eşzamanlılık, tarz, neden; aynı özne. Daha çok yazı dilinde; konuşmada sıkça dok …',
      [['Šetajući pored Miljacke, sreo sam Harisa.', 'Walking along the Miljacka, I met Haris. // Als ich an der Miljacka spazieren ging, traf ich Haris. // Miljacka kıyısında yürürken Haris’le karşılaştım.']]),
    xa: 'o1 t0',
    x: [
      M('word_matching', [['rade', 'radeći'], ['čitaju', 'čitajući'], ['idu', 'idući'], ['pišu', 'pišući']], { i: 'Make the verbal adverb from the 3rd person plural. // Bilde das Adverbialpartizip aus der 3. Pl. // 3. çoğul şahıstan ulaç yapın.' }),
      Z('affix_exercise', 'Slušaju___ radio, zaspala sam.', ['ći'], 'Listening to the radio, I fell asleep. // Beim Radiohören bin ich eingeschlafen. // Radyo dinlerken uyuyakaldım.'),
      I('sentence_transformation', 'Use a verbal adverb: “Dok je čekao autobus, čitao je novine.” → // Mit Adverbialpartizip: // Ulaçla:', 'Čekajući autobus, čitao je novine.|Čitao je novine čekajući autobus.'),
      C('correct_sentence_selection', WHICH, ['Pjevajući, kuhala je ručak.', 'Pjevajuća, kuhala je ručak.', 'Otpjevajući, kuhala je ručak.'], 0, { x: 'The adverb doesn’t change and is formed from imperfective verbs. // Unveränderlich, nur unvollendet. // Değişmez, sadece bitmemiş fiillerden.' }),
    ],
  },
  8: {
    i: 'Write your family recipe. // Schreib dein Familienrezept. // Ailenizin tarifini yazın.',
    r: 'porcija',
    v: [
      v('za četiri osobe', 'phrase', 'for four people // für vier Personen // dört kişilik'),
      v('prijatno', 'interjection', 'enjoy your meal // guten Appetit // afiyet olsun'),
    ],
    s: [
      s('Recept je za četiri osobe, a priprema traje sat vremena.', 'The recipe is for four people and the preparation takes an hour. // Das Rezept ist für vier Personen, die Zubereitung dauert eine Stunde. // Tarif dört kişilik, hazırlanışı bir saat sürüyor.', 'za četiri osobe'),
    ],
    xa: 't0',
    x: [
      W('description', 'Write a recipe from your family (90–120 words): a short introduction (who makes it, when), ingredients, and 5–7 steps in one consistent style (infinitive or imperative). End with a tip. // Schreib ein Familienrezept (90–120 Wörter): Einleitung, Zutaten, 5–7 Schritte in einem Stil, ein Tipp. // Ailenizden bir tarif yazın (90–120 kelime): kısa giriş, malzemeler, tek üslupta 5–7 adım ve bir ipucu.', 90, 120,
        'Mamin kolač sa jabukama\nOvaj kolač moja mama pravi svake jeseni, kad baka donese jabuke sa sela.\nSastojci (za 8 porcija): 4 jabuke, 3 jaja, 150 g šećera, 200 g brašna, 100 ml ulja, prašak za pecivo, cimet.\nPriprema:\n1. Zagrijati rernu na 180 stepeni.\n2. Oguliti jabuke i narezati ih na tanke kriške.\n3. Umutiti jaja sa šećerom pa dodati ulje.\n4. Postepeno dodavati brašno s praškom za pecivo, stalno miješajući.\n5. Sipati smjesu u tepsiju i poredati jabuke odozgo.\n6. Posuti cimetom i peći oko 40 minuta.\nSavjet: kolač je najbolji sutradan, uz čašu hladnog mlijeka. Prijatno!',
        ck('Introduction, ingredients and steps. // Einleitung, Zutaten, Schritte. // Giriş, malzemeler ve adımlar.', 'One consistent style (infinitive or imperative). // Ein einheitlicher Stil. // Tek bir üslup.', 'Cooking verbs from this chapter. // Kochverben aus dem Kapitel. // Bölümdeki yemek fiilleri.', 'len'), { rubric: ['task', 'grammar', 'vocabulary', 'coherence'] }),
    ],
  },
  9: {
    i: 'Explain how a dish is made. // Erkläre, wie ein Gericht gemacht wird. // Bir yemeğin nasıl yapıldığını anlatın.',
    v: [
      v('kako se pravi', 'phrase', 'how is … made // wie macht man … // … nasıl yapılır'),
      n('tajna', 'f', 'tajne', 'secret // das Geheimnis // sır'),
    ],
    s: [
      s('Tajna dobre kahve je u džezvi i strpljenju.', 'The secret of good coffee is in the džezva and in patience. // Das Geheimnis guten Kaffees liegt in der Džezva und in der Geduld. // İyi kahvenin sırrı cezvede ve sabırdadır.', 'Tajna', { alt: ['Tajna dobre kafe je u džezvi i strpljenju.'] }),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Explain how a typical dish from your country is made (1–2 minutes): ingredients, steps, when it is eaten, your secret tip. // Erkläre ein typisches Gericht aus deinem Land (1–2 Minuten). // Ülkenizden tipik bir yemeğin nasıl yapıldığını anlatın (1–2 dakika).', m: 'Objasnit ću vam kako se pravi menemen, tursko jelo s jajima. Treba vam paradajz, paprika, luk, jaja, so i malo ulja. Prvo se na ulju dinsta luk, pa se dodaju paprika i paradajz. Kuhajući povrće, stalno miješate. Kad paradajz pusti sok, dodate jaja i lagano ih promiješate. Jede se toplo, uz hljeb, najčešće za doručak. Moja tajna: malo sira na kraju.' }),
      P('answer_spoken_question', { q: 'Kako se kod vas pravi kahva/kafa ili čaj?', m: 'Kod nas se čaj kuha u dva čajnika, jedan na drugom. U donjem je voda, a u gornjem jak čaj. Sipa se u male čaše.' }),
    ],
  },
  10: {
    i: 'Review: cooking verbs, recipes, verbal adverbs, food culture. // Wiederholung: Kochverben, Rezepte, Adverbialpartizipien, Esskultur. // Tekrar: yemek fiilleri, tarifler, ulaçlar, yemek kültürü.',
    r: '*', xm: 6,
    s: [
      s('Sipati mlijeko polako, stalno miješajući.', 'Pour the milk slowly, stirring all the time. // Die Milch langsam eingießen und dabei ständig rühren. // Sütü sürekli karıştırarak yavaşça dökün.', 'miješajući'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Krompir treba prvo ___, pa narezati. // … // …', ['oguliti', 'umutiti', 'ocijediti'], 0),
      I('sentence_transformation', 'Infinitive style: “Dodajte šećer i miješajte.” → // Infinitivstil: // Mastar üslubu:', 'Dodati šećer i miješati.'),
      I('sentence_transformation', 'Use a verbal adverb: “Dok je kuhala, slušala je radio.” → // Mit Adverbialpartizip: // Ulaçla:', 'Kuhajući, slušala je radio.|Slušala je radio kuhajući.'),
      C('listen_select', 'What does Amra bring to the iftar? // Was bringt Amra zum Iftar mit? // Amra iftara ne getiriyor?', ['tufahije // Tufahije // tufahija', 'burek // Burek // burek', 'somun // Somun // pide'], 0, { i: LISTEN, a: 'Selma, ja ću donijeti tufahije za iftar. Somun ćete kupiti vi, je li tako? Vidimo se kad top pukne!' }),
      R('interactive_conversation', 'Plan a dinner for friends with Emir: what to cook, who buys what, who cooks. // Plane mit Emir ein Abendessen für Freunde. // Emir’le arkadaşlar için bir akşam yemeği planlayın.', [
        ['Emir', 'U subotu dolaze Tom i Anna. Šta da skuhamo?', 'Tom and Anna are coming on Saturday. What shall we cook? // Am Samstag kommen Tom und Anna. Was sollen wir kochen? // Cumartesi Tom ve Anna geliyor. Ne pişirelim?'],
        ['Ti', '…', true],
        ['Emir', 'Dobra ideja! A šta treba kupiti?', 'Good idea! And what do we need to buy? // Gute Idee! Und was müssen wir kaufen? // İyi fikir! Peki ne almamız lazım?'],
        ['Ti', '…', true],
        ['Emir', 'Ja ću oprati suđe, a ti ćeš kuhati – može?', 'I’ll wash the dishes and you’ll cook – OK? // Ich spüle, und du kochst – einverstanden? // Ben bulaşıkları yıkarım, sen yemek yaparsın – olur mu?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
