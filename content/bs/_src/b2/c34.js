// B2 c34 Hrana i identitet – Food and identity (no ownership claims; regional traditions presented as shared)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Culinary vocabulary: spice, pastry sheet, sač, to braise, crispy, juicy. // Kulinarischer Wortschatz. // Mutfak kelimeleri.',
    r: 'tijesto kuhinja kuhati prziti kajmak somun',
    v: [
      n('začin', 'm', 'začini', 'spice|seasoning // das Gewürz // baharat'),
      n('kora', 'f', 'kore', 'pastry sheet (for pita) // das Teigblatt (Yufka) // yufka', { id: 'kora-pastry-b2' }),
      n('sač', 'm', 'sačevi', 'sač (metal or clay baking dome covered with embers) // der Sač (Backglocke mit Glut) // sac (üstüne kor konan pişirme kubbesi)'),
      vb('pirjati', 'pirjam,pirjaju,pirjao', 'to braise|to stew gently // dünsten|schmoren // buğulamak|kısık ateşte pişirmek'),
      v('hrskav', 'adjective', 'crispy // knusprig // çıtır', { f: { f: 'hrskava', n: 'hrskavo' } }),
      v('sočan', 'adjective', 'juicy // saftig // sulu', { f: { f: 'sočna', n: 'sočno' } }),
      v('mirisan', 'adjective', 'fragrant // duftend // mis kokulu', { f: { f: 'mirisna', n: 'mirisno' } }),
      n('okus', 'm', 'okusi', 'taste|flavour // der Geschmack // tat', { n: 'Also: ukus. // Auch: ukus. // Ayrıca: ukus.' }),
      n('recept za jelo', 'm', 'recepti za jela', 'recipe // das Kochrezept // yemek tarifi', { n: 'Usually just “recept” in context. // Meist nur „recept“. // Bağlamda çoğu zaman sadece “recept”.' }),
    ],
    s: [
      s('Meso se pirja polahko, sa malo vode i mnogo strpljenja.', 'The meat is braised slowly, with a little water and a lot of patience. // Das Fleisch wird langsam geschmort, mit wenig Wasser und viel Geduld. // Et az su ve çok sabırla yavaş yavaş pişirilir.', 'pirja'),
      s('Kora mora biti tanka, da pita bude hrskava.', 'The pastry sheet must be thin so that the pita is crispy. // Das Teigblatt muss dünn sein, damit die Pita knusprig wird. // Pita çıtır olsun diye yufka ince olmalı.', 'hrskava'),
      s('Pod sačem se peče kruh, meso i krompir.', 'Bread, meat and potatoes are baked under the sač. // Unter dem Sač werden Brot, Fleisch und Kartoffeln gebacken. // Sacın altında ekmek, et ve patates pişirilir.', 'sačem'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['sač', 'poklopac preko kojeg se stavlja žar'], ['kora', 'tanko razvučeno tijesto za pitu'], ['začin', 'ono što jelu daje poseban okus'], ['pirjati', 'kuhati polahko u malo tečnosti']], { i: I2.def }),
      K('word_categorization', [['texture // Textur // doku', ['hrskav', 'sočan', 'mekan']], ['taste // Geschmack // tat', ['ljut', 'slan', 'sladak']]]),
      C('vocabulary_in_context', 'Ćevapi moraju biti ___, a ne suhi.', ['sočni', 'hrskavi', 'mirisni'], 0),
      C('synonym_selection', 'okus = ?', ['ukus', 'miris', 'začin'], 0, { i: I2.syn }),
    ],
  },
  2: {
    i: 'Read an essay: “Whose are ćevapi?” – food, borders and belonging. // Lies einen Essay: „Wem gehören Ćevapi?“ // Bir deneme okuyun: “Ćevapi kimin?”',
    r: 'cevapi cevabdzinica rostilj zajednicki varijanta',
    v: [
      vb('svojatati', 'svojatam,svojataju,svojatao', 'to claim as one’s own // für sich beanspruchen // sahiplenmek'),
      n('kulinarsko naslijeđe', 'n', null, 'culinary heritage // das kulinarische Erbe // mutfak mirası'),
    ],
    rd: rd2('Čiji su ćevapi?', 'essay',
      'Ovo je izmišljen esej, napisan za kurs.\n\nPostoji pitanje koje može pokvariti i najljepšu večeru u regionu: čiji su ćevapi? Bosanci će reći da su najbolji sarajevski ili travnički, u Banjoj Luci će vas ponuditi ćevapima spojenim u „kocku“, a u susjednim zemljama imaju svoje varijante i svoje ponose. Svako ih pomalo svojata.\n\nIstoričari hrane obično objašnjavaju da su ćevapi dio široke tradicije pečenog mljevenog mesa koja se, uz osmanski uticaj, proširila od Bliskog istoka do Balkana. Drugim riječima, ćevapi nisu nastali u jednom gradu, jednog dana, u glavi jednog majstora. Oni su zajedničko kulinarsko naslijeđe, koje se u svakom kraju razvijalo malo drugačije.\n\nTo ne znači da su sve varijante iste. Razlike u mesu, začinima, obliku i hljebu stvarne su i važne – one su dio lokalnog identiteta. Ljudi su s pravom ponosni na ćevabdžinicu iz svoje mahale.\n\nMožda je onda pravo pitanje: zašto nam je toliko važno da nešto bude „samo naše“? Hrana povezuje ljude i sjećanja. Kad je dijelimo, ništa ne gubimo. Kao što kaže jedan stari ćevabdžija u ovom eseju: „Ćevapi nisu ničiji. Ćevapi su onoga ko ih jede.“',
      [['pokvariti', 'to spoil // verderben // bozmak'], ['mljeveno meso', 'minced meat // das Hackfleisch // kıyma'], ['Bliski istok', 'Middle East // der Nahe Osten // Orta Doğu'], ['mahala', 'neighbourhood (traditional) // das Stadtviertel // mahalle'], ['ćevabdžija', 'ćevapi maker // der Ćevapi-Grillmeister // köfteci']],
      [
        qi('Koja je glavna teza eseja?', ['ćevapi su zajedničko naslijeđe s lokalnim varijantama', 'ćevapi su izmišljeni u jednom gradu', 'samo jedna zemlja pravi prave ćevape'], 0),
        qm('Kako esej objašnjava porijeklo ćevapa?', ['kao dio široke tradicije pečenog mljevenog mesa, uz osmanski uticaj', 'kao izum jednog majstora', 'kao jelo iz Austrije'], 0),
        qs('Kako se ćevapi poslužuju u Banjoj Luci, prema eseju?', ['spojeni u „kocku“', 'u supi', 'sa tjesteninom'], 0),
        qt('Autor tvrdi da su razlike između varijanti nevažne.', 1),
        qv('„Svojatati“ znači …', ['tvrditi da nešto pripada samo tebi', 'dijeliti s drugima', 'kuhati na roštilju'], 0),
      ]),
    x: [
      C('main_idea', 'What is the function of the last quotation? // Was leistet das Schlusszitat? // Son alıntının işlevi ne?', ['it sums up the idea that food belongs to everyone who shares it // es fasst zusammen, dass Essen allen gehört, die es teilen // yemeğin onu paylaşan herkese ait olduğu fikrini özetliyor', 'it gives a recipe // es gibt ein Rezept // tarif veriyor', 'it proves a historical fact // es beweist eine Tatsache // tarihî bir gerçeği kanıtlıyor'], 0),
      I('complete_sentence', 'Complete: Ćevapi su zajedničko kulinarsko ___. // Ergänze. // Tamamlayın.', 'naslijeđe'),
    ],
  },
  3: {
    i: 'Food words and suffixes: sirnica, krompiruša, zeljanica, tikvenica, ćevabdžinica. // Essenswörter und Suffixe. // Yemek kelimeleri ve sonekler.',
    r: 'sirnica zeljanica krompirusa buregdzinica burek pita',
    v: [
      n('aščinica', 'f', 'aščinice', 'traditional cook-shop (ready meals) // die traditionelle Garküche // aşçı dükkânı|esnaf lokantası'),
      n('tikvenica', 'f', 'tikvenice', 'pumpkin/squash pie // die Kürbispita // kabaklı börek'),
      n('pitarnica', 'f', 'pitarnice', 'pie shop // der Pita-Laden // börekçi'),
    ],
    s: [
      s('U aščinici se jede ono što je skuhano tog jutra, kao kod kuće.', 'In an aščinica you eat what was cooked that morning, like at home. // In der Aščinica isst man, was morgens gekocht wurde, wie zu Hause. // Aşçı dükkânında o sabah pişen yemek yenir, evdeki gibi.', 'aščinici'),
      s('Tikvenica je slatka ili slana, zavisno od kraja i porodice.', 'Tikvenica is sweet or savoury, depending on the region and the family. // Tikvenica ist süß oder herzhaft, je nach Gegend und Familie. // Tikvenica yöreye ve aileye göre tatlı ya da tuzlu olur.', 'Tikvenica'),
    ],
    g: gn('bs-g-word-formation', 'Food words often show their filling or place with suffixes. Pita with a filling: -nica/-ica (sir → sirnica, zelje → zeljanica, tikva → tikvenica), -uša (krompir → krompiruša). Places: -džinica/-ačnica (ćevabdžinica, buregdžinica), -arnica (pitarnica), -inica (aščinica, from aščija “cook”). Persons: -džija/-džija (ćevabdžija, buregdžija), from Turkish -ci. Note: in BiH “burek” traditionally means only the meat pie; others are “pita” with a name for the filling. // Füllungs-Suffixe -nica, -uša; Orte -džinica, -arnica, -inica; Personen -džija (türk. -ci). In BiH ist „burek“ traditionell nur mit Fleisch. // Dolgu sonekleri -nica, -uša; yerler -džinica, -arnica, -inica; kişiler -džija (Türkçe -ci). BiH’de “burek” geleneksel olarak sadece etli olandır.',
      [['Burek je s mesom, a sve ostalo je pita – barem u Bosni.', 'Burek is with meat, everything else is pita – at least in Bosnia. // Burek ist mit Fleisch, alles andere ist Pita – zumindest in Bosnien. // Burek etlidir, gerisi pitadır – en azından Bosna’da.']]),
    xa: 'o0 t1',
    x: [
      Z('affix_exercise', 'pita sa sirom = sir ___ :: nica,uša,džija', ['nica'], 'cheese pie // Käsepita // peynirli börek'),
      Z('affix_exercise', 'pita s krompirom = krompir ___ :: uša,nica,ište', ['uša'], 'potato pie // Kartoffelpita // patatesli börek'),
      M('word_matching', [['ćevabdžija', 'onaj ko pravi ćevape'], ['ćevabdžinica', 'mjesto gdje se jedu ćevapi'], ['aščinica', 'radnja s kuhanim jelima'], ['pitarnica', 'radnja s pitama']]),
      C('true_false', 'In BiH, “burek” traditionally means any kind of pie. // In BiH bedeutet „burek“ jede Pita. // BiH’de “burek” her tür börek demek.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  4: {
    i: 'Listen to an (invented) cook telling her story. // Hör die (erfundene) Geschichte einer Köchin. // (Uydurma) bir aşçının hikâyesini dinleyin.',
    r: 'kuhar od-oka',
    v: [
      n('kuharica', 'f', 'kuharice', 'cook (female) // die Köchin // aşçı (kadın)', { id: 'kuharica-cook-b2', n: 'Also: cookbook (context!). // Auch: Kochbuch. // Ayrıca: yemek kitabı.' }),
      n('mjera', 'f', 'mjere', 'measure (quantity) // das Maß // ölçü', { id: 'mjera-cooking-b2' }),
    ],
    s: [
      s('Moja nana nikad nije mjerila – sve je stavljala od oka.', 'My grandma never measured – she added everything by eye. // Meine Oma hat nie abgemessen – alles nach Augenmaß. // Ninem hiç ölçmezdi – her şeyi göz kararı koyardı.', 'od oka'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What was the cook’s biggest challenge? // Was war die größte Herausforderung? // Aşçının en büyük zorluğu neydi?', ['writing down her grandmother’s recipes, which had no measurements // die Rezepte der Oma aufschreiben, die keine Maße hatten // ölçüsü olmayan nine tariflerini yazıya geçirmek', 'finding a restaurant // ein Restaurant finden // restoran bulmak', 'learning English // Englisch lernen // İngilizce öğrenmek'], 0, { i: LISTEN, a: 'Ovo je izmišljena priča. Zovem se Selma i imam malu aščinicu. Kuhati sam naučila od nane, ali problem je bio što nana nikad nije imala recept. Pitam je: „Nano, koliko brašna?“ – „Koliko treba.“ – „A soli?“ – „Od oka.“ Godinu dana sam stajala pored nje s papirom i vagom, mjerila svaku šaku. Danas imam sve zapisano, ali kad kuham, opet stavljam od oka. Izgleda da se mjera ipak nasljeđuje.' }),
      C('speaker_intention', 'What does Selma mean by “mjera se nasljeđuje”? // Was meint Selma? // Selma ne demek istiyor?', ['the feeling for quantities passes from generation to generation // das Gespür für Mengen wird vererbt // ölçü duygusu kuşaktan kuşağa geçer', 'she inherited scales // sie hat eine Waage geerbt // terazi miras aldı', 'measuring is useless // Messen ist nutzlos // ölçmek işe yaramaz'], 0, { a: 'Danas imam sve zapisano, ali kad kuham, opet stavljam od oka. Izgleda da se mjera ipak nasljeđuje.' }),
      C('listen_select', 'How long did she write down recipes? // Wie lange schrieb sie Rezepte auf? // Tarifleri ne kadar süre yazdı?', ['one year // ein Jahr // bir yıl', 'one week // eine Woche // bir hafta', 'ten years // zehn Jahre // on yıl'], 0, { a: 'Godinu dana sam stajala pored nje s papirom i vagom.' }),
      I('listen_type', I2.listen, 'Nana nikad nije imala recept, sve je stavljala od oka.', { a: 'Nana nikad nije imala recept, sve je stavljala od oka.' }),
    ],
  },
  5: {
    i: 'Food and family memory: siblings remember their grandmother’s kitchen. // Essen und Familienerinnerung. // Yemek ve aile hatırası.',
    r: 'nana-b1 dolma begova-corba nedjeljni-rucak',
    v: [
      v('vratiti u djetinjstvo', 'phrase', 'to take (someone) back to childhood // in die Kindheit zurückversetzen // çocukluğa götürmek'),
      v('miris koji se pamti', 'phrase', 'a smell you remember // ein Duft, den man nicht vergisst // akılda kalan koku'),
    ],
    d: dl('Nanina kuhinja // Omas Küche // Ninenin mutfağı', 'Siblings Mirza and Lamija cook their late grandmother’s dish together. Invented. // Geschwister kochen Omas Gericht. Erfunden. // Kardeşler ninelerinin yemeğini pişiriyor. Uydurma.', [
      ['Lamija', 'Osjećaš li? Čim je luk počeo pirjati, kao da sam opet u naninoj kuhinji.', 'Can you smell it? As soon as the onion started braising, it’s as if I were back in Grandma’s kitchen. // Riechst du das? Sobald die Zwiebel schmort, bin ich wieder in Omas Küche. // Kokuyu alıyor musun? Soğan pişmeye başlar başlamaz sanki yine ninemin mutfağındayım.'],
      ['Mirza', 'Taj miris me uvijek vrati u djetinjstvo. Nedjeljni ručak, svi za stolom, a ona nikad ne sjeda.', 'That smell always takes me back to childhood. Sunday lunch, everyone at the table, and she never sits down. // Dieser Duft versetzt mich in die Kindheit. Sonntagsessen, alle am Tisch, und sie setzt sich nie. // O koku beni hep çocukluğa götürür. Pazar yemeği, herkes masada, o hiç oturmaz.'],
      ['Lamija', 'A sjećaš li se kad smo krali hurmašice prije ručka, a ona se pravila da ne vidi?', 'And do you remember when we stole hurmašice before lunch and she pretended not to see? // Und erinnerst du dich, wie wir vor dem Essen Hurmašice stibitzt haben und sie tat, als sähe sie nichts? // Öğle yemeğinden önce hurmašice çaldığımızda görmezden geldiğini hatırlıyor musun?'],
      ['Mirza', 'Kako ne bih! Mislim da je ona hurmašice pravila upravo zato da ih mi kradem.', 'Of course! I think she made hurmašice precisely so that we would steal them. // Natürlich! Ich glaube, sie hat sie genau dafür gebacken. // Nasıl hatırlamam! Bence hurmašiceyi tam da biz çalalım diye yapardı.'],
      ['Lamija', 'Dodaj još malo bibera. Ne – od oka, kao ona.', 'Add a bit more pepper. No – by eye, like she did. // Gib noch etwas Pfeffer dazu. Nein – nach Augenmaß, wie sie. // Biraz daha karabiber ekle. Hayır – göz kararı, onun gibi.'],
      ['Mirza', 'Hm… nije baš kao njeno. Ali je blizu. Mislim da bi bila ponosna.', 'Hm… it’s not quite like hers. But it’s close. I think she’d be proud. // Hm… nicht ganz wie ihres. Aber nah dran. Ich glaube, sie wäre stolz. // Hım… tam onunki gibi değil. Ama yakın. Bence gurur duyardı.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What triggers Lamija’s memory? // Was löst Lamijas Erinnerung aus? // Lamija’nın hatırasını ne tetikliyor?', ['the smell of braising onion // der Duft schmorender Zwiebeln // pişen soğanın kokusu', 'a photo // ein Foto // bir fotoğraf', 'a song // ein Lied // bir şarkı'], 0),
      C('dialogue_comprehension', 'What does Mirza suggest about the grandmother and the hurmašice? // Was vermutet Mirza? // Mirza nine ve hurmašice hakkında ne düşünüyor?', ['she wanted them to “steal” them // sie wollte, dass sie „gestohlen“ werden // çalınmalarını istiyordu', 'she was angry // sie war böse // kızgındı', 'she hid them well // sie versteckte sie gut // iyi saklardı'], 0),
      P('answer_spoken_question', { q: 'Which dish takes you back to your childhood? Describe the smell, taste and the people connected with it (5–6 sentences). // Welches Gericht erinnert dich an die Kindheit? // Hangi yemek sizi çocukluğa götürüyor?', m: 'Mene u djetinjstvo vraća supa od paradajza koju je pravila moja mama kad bih bila bolesna. Kuhinja je mirisala na bosiljak i prženi luk. Supa je bila gusta i topla, a mama je u nju uvijek stavljala malo riže. Sjedila je pored mene dok jedem i pričala priče. I danas, kad mi nije dobro, skuham tu supu – i odmah mi je lakše.' }),
    ],
  },
  6: {
    i: 'Sensory description: mirisno, hrskavo, topi se u ustima. // Sinnliche Beschreibung. // Duyusal betimleme.',
    v: [
      v('topi se u ustima', 'phrase', 'melts in the mouth // zergeht auf der Zunge // ağızda dağılıyor'),
      v('zamamno', 'adverb', 'temptingly|enticingly // verlockend // iştah açıcı biçimde', { reg: 'literary' }),
      v('pucketati', 'verb', 'to crackle // knistern // çıtırdamak'),
    ],
    s: [
      s('Kora je hrskava, a sir se topi u ustima.', 'The crust is crispy and the cheese melts in the mouth. // Die Kruste ist knusprig, der Käse zergeht auf der Zunge. // Yufka çıtır, peynir ağızda dağılıyor.', 'se topi u ustima'),
      s('Žar pucketa ispod sača, a iz kuhinje zamamno miriše.', 'The embers crackle on the sač and there’s a tempting smell from the kitchen. // Die Glut knistert am Sač, aus der Küche duftet es verlockend. // Sacın üstünde kor çıtırdıyor, mutfaktan iştah açıcı bir koku geliyor.', 'pucketa'),
    ],
    g: gn('bs-g-descriptive-style', 'Sensory writing appeals to all senses: sight (zlatnožut, rumen), smell (mirisno, zamamno miriše na …), taste (pikantno, blago, kiselkasto), texture (hrskavo, mekano, sočno, topi se u ustima), sound (pucketa, cvrči). Use precise adjectives instead of “dobro/ukusno”, verbs of sensation (miriše na, ima okus po), comparisons (mekan kao duša), and the present tense for vividness. Avoid piling up adjectives – two strong ones beat five weak ones. // Alle Sinne ansprechen; präzise Adjektive statt „dobro“; miriše na, ima okus po; Vergleiche; Präsens; nicht zu viele Adjektive. // Tüm duyulara hitap edin; “dobro” yerine kesin sıfatlar; miriše na, ima okus po; benzetmeler; şimdiki zaman; sıfatları yığmayın.',
      [['Somun je još topao, rumen odozgo i mekan kao duša.', 'The somun is still warm, golden on top and soft as can be. // Das Somun ist noch warm, goldbraun und weich wie Watte. // Somun hâlâ sıcak, üstü kızarmış ve pamuk gibi yumuşak.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['smell // Geruch // koku', ['mirisno', 'zamamno miriše']], ['texture // Textur // doku', ['hrskavo', 'sočno', 'topi se u ustima']], ['sound // Klang // ses', ['pucketa', 'cvrči']]]),
      I('sentence_transformation', 'Make it sensory: “Pita je bila dobra.” → Pita je bila … (two precise adjectives) // Sinnlich machen: // Duyusal yapın:', 'Pita je bila hrskava i sočna.|Pita je bila topla i hrskava.|Pita je bila hrskava i mirisna.'),
      C('correct_sentence_selection', 'Which sentence is the most vivid description? // Welcher Satz ist am anschaulichsten? // En canlı betimleme hangisi?', ['Ćevapi cvrče na roštilju, a dim miriše na ljeto.', 'Ćevapi su bili jako, jako, jako dobri.', 'Jeli smo ćevape.'], 0),
      Z('fill_blank', 'Kuhinja ___ na cimet i pečene jabuke. :: miriše,okusi,zvuči', ['miriše'], 'The kitchen smells of cinnamon and baked apples. // Die Küche duftet nach Zimt und Bratäpfeln. // Mutfak tarçın ve fırınlanmış elma kokuyor.'),
    ],
  },
  7: {
    i: 'Culture: “ispod sača” – cooking under the sač. // Kultur: Kochen unter dem Sač. // Kültür: sac altında pişirme.',
    r: 'somun',
    v: [
      n('žar', 'm', null, 'embers // die Glut // kor'),
      n('ognjište', 'n', 'ognjišta', 'hearth // die Feuerstelle // ocak'),
      n('sporo kuhanje', 'n', null, 'slow cooking // das langsame Garen // yavaş pişirme'),
    ],
    c: 'Cooking “ispod sača” (under the sač) is an old technique found in Bosnia and Herzegovina and throughout the Balkans. Food – meat, potatoes, vegetables, bread or pita – is placed in a shallow pan on a hot surface and covered with a domed metal or clay lid; then embers are heaped on top of the lid. The food cooks slowly from above and below, and many people say it gets a special taste and texture. Traditionally the sač was used on an open hearth (ognjište) in village houses; today it is popular at family gatherings, in restaurants that advertise “ispod sača”, and on weekends in the countryside. Because it takes time, cooking under the sač is often connected with company and conversation. (General description – to be checked by a reviewer.) // Das Kochen „ispod sača“ ist eine alte Technik in BiH und auf dem ganzen Balkan: Speisen in einer flachen Pfanne werden mit einer gewölbten Metall- oder Tonglocke bedeckt, auf die Glut geschichtet wird. Sie garen langsam von oben und unten. Früher auf der offenen Feuerstelle, heute bei Familientreffen, in Restaurants und am Wochenende auf dem Land. Weil es dauert, gehört Geselligkeit dazu. (Noch zu prüfen.) // “Ispod sača” (sac altında) pişirme, BiH’de ve tüm Balkanlarda görülen eski bir tekniktir: yiyecekler sığ bir tavaya konur, kubbe biçimli metal ya da toprak bir kapakla örtülür ve kapağın üstüne kor yığılır. Yemek alttan ve üstten yavaşça pişer. Eskiden köy evlerinde açık ocakta kullanılırdı; bugün aile buluşmalarında, restoranlarda ve hafta sonları kırsalda popüler. Zaman aldığı için sohbet ve birliktelikle bağlantılıdır. (Gözden geçirilmelidir.)',
    s: [
      s('Na poklopac sača stavlja se žar, pa se jelo peče i odozgo i odozdo.', 'Embers are placed on the lid of the sač, so the food bakes from above and below. // Auf den Deckel des Sač kommt Glut, so gart das Essen von oben und unten. // Sacın kapağına kor konur, böylece yemek hem üstten hem alttan pişer.', 'žar'),
      s('Sporo kuhanje znači i dug razgovor uz ognjište.', 'Slow cooking also means a long conversation by the hearth. // Langsames Garen heißt auch langes Gespräch am Feuer. // Yavaş pişirme ocak başında uzun bir sohbet demektir.', 'Sporo kuhanje'),
    ],
    xa: 'r0 t1',
    x: [
      O('sentence_ordering', 'Order the steps of cooking under the sač. // Ordne die Schritte. // Adımları sıralayın.', 'Meso i krompir staviti u plitku tepsiju. || Pokriti sačem. || Na sač nasuti žar. || Peći polahko, bez žurbe. || Poslužiti uz razgovor.'),
      C('short_reading', 'Zašto se kuhanje ispod sača povezuje s druženjem?', ['jer traje dugo', 'jer je skupo', 'jer se radi samo u restoranu'], 0, { p: 'Kuhanje ispod sača traje dugo. Zato se često povezuje s druženjem i razgovorom uz vatru.' }),
      C('true_false', 'According to the note, the sač is used only in BiH. // Den Sač gibt es nur in BiH. // Nota göre sac sadece BiH’de kullanılır.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write a food feature for a magazine. // Schreib eine kulinarische Reportage. // Bir dergi için yemek yazısı yazın.',
    v: [
      v('zaslužuje posjetu', 'phrase', 'deserves a visit // ist einen Besuch wert // ziyaret etmeye değer'),
      v('domaća atmosfera', 'phrase', 'homely atmosphere // gemütliche Atmosphäre // ev sıcaklığı'),
    ],
    s: [
      s('Mala aščinica s domaćom atmosferom svakako zaslužuje posjetu.', 'The small cook-shop with a homely atmosphere definitely deserves a visit. // Die kleine Garküche mit gemütlicher Atmosphäre ist einen Besuch wert. // Ev sıcaklığındaki küçük aşçı dükkânı kesinlikle ziyaret etmeye değer.', 'zaslužuje posjetu'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a food feature (180–220 words) for a magazine about a dish, a market or an (invented or real) eating place. Use sensory description (at least four senses), one short quote from a cook or guest, some food words with suffixes, and a recommendation. Invented places must be marked. No invented prices presented as real. // Schreib eine kulinarische Reportage (180–220 Wörter). // Bir yemek yazısı yazın (180–220 kelime).', 180, 220,
        'Aščinica „Kod Selme“ – ručak kao kod nane (izmišljeno mjesto)\n\nU uskoj ulici, između dvije zanatske radnje, nalazi se mala aščinica s četiri stola i velikim srcem. Već na vratima dočeka vas miris pirjanog luka i svježeg somuna, a iz kuhinje se čuje kako nešto tiho cvrči.\n\nJelovnik se mijenja svaki dan, ovisno o tome šta je Selma tog jutra našla na pijaci. Mi smo probali begovu čorbu, gustu i blago kiselkastu, i dolmu od paprika, sočnu i mirisnu. Za kraj – tufahija, mekana kao duša, s kremom koji se topi u ustima.\n\n„Ne kuham ništa što moja nana ne bi prepoznala“, kaže Selma, brišući ruke o pregaču. „Ali svako jelo malo prilagodim sebi.“\n\nAtmosfera je domaća: gosti razgovaraju preko stolova, a Selma svakog pita je li mu bilo dobro. Nema muzike, samo zveckanje kašika i smijeh.\n\nAko tražite brz i jeftin obrok, idite drugdje. Ali ako želite ručak koji vas vrati u djetinjstvo, „Kod Selme“ svakako zaslužuje posjetu. Samo dođite prije dva – poslije toga, kaže Selma, „nema više ništa, ni za mene“.',
        ck2('At least four senses in the description. // Mindestens vier Sinne. // En az dört duyu.', 'Quote and recommendation; invented place marked. // Zitat und Empfehlung; erfundener Ort markiert. // Alıntı ve öneri; uydurma yer işaretli.', 'len'), { rubric: ['task', 'vocabulary', 'coherence', 'grammar'] }),
      C('appropriate_response', 'Which sentence is the best opening for a food feature? // Welcher Satz ist der beste Einstieg? // En iyi giriş cümlesi hangisi?', ['Već na vratima dočeka vas miris svježeg somuna.', 'Ovaj restoran je dobar.', 'Danas ćemo pisati o hrani.'], 0),
    ],
  },
  9: {
    i: 'Present a regional dish from BiH or your own country. // Ein regionales Gericht vorstellen. // Yöresel bir yemeği tanıtmak.',
    v: [
      v('tipično za ovaj kraj', 'phrase', 'typical of this region // typisch für diese Gegend // bu yöreye özgü'),
      v('svaka kuća ima svoj recept', 'phrase', 'every household has its own recipe // jeder Haushalt hat sein Rezept // her evin kendi tarifi var'),
    ],
    s: [
      s('Jelo je tipično za ovaj kraj, ali svaka kuća ima svoj recept.', 'The dish is typical of this region, but every household has its own recipe. // Das Gericht ist typisch für die Gegend, aber jeder Haushalt hat sein Rezept. // Yemek bu yöreye özgü ama her evin kendi tarifi var.', 'tipično za ovaj kraj'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Present a regional dish in 1.5–2 minutes: name and region, ingredients, how it is made (passive/impersonal: se pravi, peče se), sensory description, when and with whom it is eaten, what it means for identity. Avoid claiming that a dish “belongs” only to one nation. // Stelle ein regionales Gericht vor. // Yöresel bir yemeği tanıtın.', m: 'Predstavit ću vam klepe – jelo koje se u Bosni pravi u mnogim kućama, a slično jelo, mantije, poznato je i u Turskoj i drugdje. Klepe su mali komadići tijesta punjeni mljevenim mesom i lukom. Prvo se kuhaju, a zatim se preliju jogurtom s bijelim lukom i malo crvenog bibera prženog na maslacu. Tijesto je mekano, meso sočno, a jogurt hladan i kiselkast – kombinacija je savršena. Klepe se obično prave za porodične ručkove, jer je posao dug, pa se cijela porodica okupi oko stola i pravi ih zajedno. Za mene su klepe dokaz da hrana putuje i da je dijelimo, a ne da je posjedujemo.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Someone says: “To jelo je samo naše!” A diplomatic reply: // Jemand sagt: „Das Gericht gehört nur uns!“ // Biri “Bu yemek sadece bizim!” diyor.', ['Možda je vaša varijanta posebna – a slična jela postoje i u susjedstvu, što je lijepo.', 'Ne, vi ste ga ukrali.', 'Nema veze, svejedno mi je.'], 0),
    ],
  },
  10: {
    i: 'Review: culinary words, suffixes, sensory description. // Wiederholung: Küche, Suffixe, sinnliche Beschreibung. // Tekrar: mutfak kelimeleri, sonekler, duyusal betimleme.',
    r: '*', xm: 6,
    s: [
      s('Hrana je sjećanje koje se može podijeliti za stolom.', 'Food is a memory that can be shared at the table. // Essen ist eine Erinnerung, die man am Tisch teilen kann. // Yemek sofrada paylaşılabilen bir hatıradır.', 'sjećanje'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Pita s tikvom zove se ___.', ['tikvenica', 'zeljanica', 'krompiruša'], 0),
      Z('affix_exercise', 'Mjesto gdje se prodaju pite: pit ___ :: arnica,uša,džija', ['arnica'], 'pie shop // Pita-Laden // börekçi'),
      C('antonym_selection', 'hrskav ↔ ?', ['mekan', 'sočan', 'slan'], 0, { i: I2.ant }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Kora mora biti tanka, a sir se topi u ustima.', { a: 'Kora mora biti tanka, a sir se topi u ustima.' }),
      C('listen_select', 'What is the event? // Was ist die Veranstaltung? // Etkinlik ne?', ['a festival of pies from different regions // ein Festival der Pitas aus verschiedenen Regionen // farklı yörelerden börek festivali', 'a cooking exam // eine Kochprüfung // yemek sınavı', 'a restaurant closing // eine Restaurantschließung // restoran kapanışı'], 0, { i: LISTEN, a: 'Ovo je izmišljena najava. U subotu na gradskom trgu: festival pita iz različitih krajeva. Donesite svoju pitu i recept – degustacija je besplatna.' }),
    ],
  },
};
