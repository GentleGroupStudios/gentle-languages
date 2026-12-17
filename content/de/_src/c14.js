const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Nutrition: talking about healthy and unhealthy food. // Beslenme: sağlıklı ve sağlıksız yiyecekler. // Ishrana: zdrava i nezdrava hrana.',
    v: [
      n('Ernährung', 'f', '(kein Plural)', 'nutrition|diet // beslenme // ishrana'),
      n('Vollkornbrot', 'n', 'die Vollkornbrote', 'wholemeal bread // tam buğday ekmeği // integralni hljeb'),
      n('Ballaststoff', 'm', 'die Ballaststoffe', 'dietary fibre // lif // vlakno (prehrambeno)'),
      n('Eiweiß', 'n', 'die Eiweiße', 'protein|egg white // protein|yumurta akı // bjelančevina'),
      n('Fett', 'n', 'die Fette', 'fat // yağ // mast'),
      n('Zucker', 'm', '(kein Plural)', 'sugar // şeker // šećer'),
      n('Vitamin', 'n', 'die Vitamine', 'vitamin // vitamin // vitamin'),
      n('Fertiggericht', 'n', 'die Fertiggerichte', 'ready meal // hazır yemek // gotovo jelo'),
      w('fettarm', 'adjective', 'low-fat // az yağlı // s malo masti'),
      w('ausgewogen', 'adjective', 'balanced // dengeli // uravnotežen'),
      w('vegan', 'adjective', 'vegan // vegan // veganski'),
    ],
    r: 'gemuese obst gesund',
    s: [
      s('Eine ausgewogene Ernährung enthält viel Gemüse und wenig Zucker.', 'A balanced diet contains a lot of vegetables and little sugar. // Dengeli bir beslenme bol sebze ve az şeker içerir. // Uravnotežena ishrana sadrži puno povrća i malo šećera.', 'ausgewogene'),
      s('Vollkornbrot hat mehr Ballaststoffe als Weißbrot.', 'Wholemeal bread has more fibre than white bread. // Tam buğday ekmeğinde beyaz ekmekten daha fazla lif var. // Integralni hljeb ima više vlakana od bijelog.', 'Ballaststoffe'),
      s('Ich esse unter der Woche leider oft Fertiggerichte.', 'Unfortunately I often eat ready meals during the week. // Hafta içi maalesef sık sık hazır yemek yiyorum. // Nažalost, radnim danima često jedem gotova jela.', 'Fertiggerichte'),
    ],
    x: [
      K('word_categorization', [['eher gesund', ['Vollkornbrot', 'Linsen', 'frisches Obst', 'Joghurt']], ['eher ungesund', ['Pommes', 'Fertiggerichte', 'Limonade', 'Chips']]]),
      M('word_matching', [['das Eiweiß', 'protein // protein // bjelančevina'], ['der Ballaststoff', 'fibre // lif // vlakno'], ['fettarm', 'low-fat // az yağlı // s malo masti'], ['ausgewogen', 'balanced // dengeli // uravnotežen']]),
      C('vocabulary_in_context', 'Sie isst kein Fleisch, keine Eier und keine Milchprodukte. Sie lebt ___.', ['vegan', 'fettarm', 'ausgewogen'], 0),
    ],
  },
  2: {
    i: 'Adjectives without an article: frisches Obst, mit kaltem Wasser. // Artikelsiz sıfatlar: frisches Obst, mit kaltem Wasser. // Pridjevi bez člana: frisches Obst, mit kaltem Wasser.',
    g: ['de-g-adjective-declension-full', 'Without an article, the adjective itself shows case and gender with the "strong" endings (almost like der/die/das): frischer Saft (der), frische Milch (die), frisches Obst (das), frische Äpfel (Pl.). Dative: mit kaltem Wasser, mit warmer Milch, mit frischen Kräutern. Exception: genitive masculine/neuter -en: trotz schlechten Wetters. This is typical in recipes, menus, ads and with quantities: 200 g geriebener Käse. // Artikel yoksa sıfatın kendisi "güçlü" eklerle hâli ve cinsiyeti gösterir (neredeyse der/die/das gibi): frischer Saft, frische Milch, frisches Obst, frische Äpfel. Datif: mit kaltem Wasser, mit warmer Milch, mit frischen Kräutern. İstisna: eril/nötr genitif -en: trotz schlechten Wetters. Tariflerde, menülerde, ilanlarda yaygındır. // Bez člana sam pridjev pokazuje padež i rod "jakim" nastavcima (skoro kao der/die/das): frischer Saft, frische Milch, frisches Obst, frische Äpfel. Dativ: mit kaltem Wasser, mit warmer Milch, mit frischen Kräutern. Izuzetak: genitiv muškog/srednjeg roda -en: trotz schlechten Wetters. Tipično u receptima, jelovnicima, oglasima.',
      [['Zum Frühstück trinke ich grünen Tee mit frischer Zitrone.', 'For breakfast I drink green tea with fresh lemon. // Kahvaltıda taze limonlu yeşil çay içerim. // Za doručak pijem zeleni čaj sa svježim limunom.']]],
    r: 'tee milch kaese',
    s: [
      s('Waschen Sie das Gemüse mit kaltem Wasser.', 'Wash the vegetables with cold water. // Sebzeleri soğuk suyla yıkayın. // Operite povrće hladnom vodom.', 'kaltem'),
      s('Ich trinke morgens schwarzen Kaffee.', 'I drink black coffee in the morning. // Sabahları sade kahve içerim. // Ujutro pijem crnu kavu.', 'schwarzen'),
      s('Frisches Obst ist im Sommer besonders günstig.', 'Fresh fruit is particularly cheap in summer. // Taze meyve yazın özellikle ucuzdur. // Svježe voće je ljeti posebno jeftino.', 'Frisches'),
    ],
    x: [
      Z('multiple_blanks', 'Ich nehme Brot mit frisch___ Butter und heiß___ Tee. Danach gibt es Joghurt mit frisch___ Erdbeeren.', [['er', ['er', 'en', 'e']], ['em', ['em', 'en', 'er']], ['en', ['en', 'e', 'em']]]),
      C('case_selection', 'Sie kocht gern mit ___ Olivenöl.', ['gutem', 'guten', 'gutes'], 0),
      Z('affix_exercise', 'Speisekarte: Gegrillt___ Lachs mit gemischt___ Salat und hausgemacht___ Brot', [['er'], ['em'], ['em']]),
      I('grammar_correction', 'Korrigieren Sie: Ich trinke jeden Tag frisches Orangensaft.', ['Ich trinke jeden Tag frischen Orangensaft.']),
    ],
  },
  3: {
    i: 'The Mediterranean diet. // Akdeniz diyeti. // Mediteranska ishrana.',
    g: ['de-g-adjective-declension-full', 'The text mixes all three types: with definite article (die traditionelle Küche), with indefinite article (ein langes Leben), and without article (frisches Gemüse, mit guten Freunden). // Metin üç türü de karıştırıyor: belirli artikelli (die traditionelle Küche), belirsiz artikelli (ein langes Leben) ve artikelsiz (frisches Gemüse). // Tekst miješa sve tri vrste: s određenim članom (die traditionelle Küche), s neodređenim (ein langes Leben) i bez člana (frisches Gemüse).',
      [['Die mediterrane Küche verwendet viel frisches Gemüse.', 'Mediterranean cuisine uses a lot of fresh vegetables. // Akdeniz mutfağı bol taze sebze kullanır. // Mediteranska kuhinja koristi puno svježeg povrća.']]],
    v: [n('Hülsenfrucht', 'f', 'die Hülsenfrüchte', 'legume|pulse // baklagil // mahunarka'), w('mediterran', 'adjective', 'Mediterranean // Akdeniz\'e özgü // mediteranski')],
    r: 'ernaehrung ballaststoff fett ausgewogen',
    rd: rd('Gesund wie am Mittelmeer', 'article', `
Warum leben Menschen auf Kreta oder Sardinien oft besonders lange? Schon in den 1950er-Jahren hat der amerikanische Forscher Ancel Keys diese Frage untersucht. Seine Antwort: Es liegt zu einem großen Teil an der traditionellen mediterranen Ernährung.

Was gehört dazu? Viel frisches Gemüse und Obst, Hülsenfrüchte wie Linsen und Kichererbsen, Vollkornprodukte, Nüsse und vor allem hochwertiges Olivenöl. Fisch kommt zweimal pro Woche auf den Tisch, rotes Fleisch nur selten. Dazu trinkt man Wasser und – in Maßen – ein Glas Rotwein.

Viele dieser Lebensmittel kennt man auch aus der türkischen und der bosnischen Küche: gefülltes Gemüse mit Olivenöl, weiße Bohnen, Joghurt und frische Kräuter. Die moderne Großstadtküche sieht allerdings oft anders aus: schnelles Essen, süße Getränke und wenig Bewegung.

Ernährungsexperten betonen, dass es nicht nur um die einzelnen Zutaten geht. Genauso wichtig sind regelmäßige Mahlzeiten, langsames Essen und gemeinsame Zeit mit guten Freunden oder der Familie. Eine lange Mittagspause mit einem einfachen, aber frischen Essen ist vielleicht das beste Rezept für ein langes Leben.`,
      [['untersuchen', 'to investigate // araştırmak // istraživati'], ['hochwertig', 'high-quality // kaliteli // visokokvalitetan'], ['in Maßen', 'in moderation // ölçülü // umjereno'], ['betonen', 'to emphasize // vurgulamak // naglasiti'], ['die Zutat', 'ingredient // malzeme // sastojak']],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Die traditionelle Mittelmeerküche und gemeinsames Essen sind gesund.', 'Rotwein macht gesund.', 'Man sollte nur Fisch essen.'], 0),
        q('specific_information', 'Wie oft isst man in der Mittelmeerdiät Fisch?', ['zweimal pro Woche', 'jeden Tag', 'nie'], 0),
        TF('Rotes Fleisch isst man in der Mittelmeerdiät sehr oft.', false),
        q('mc_comprehension', 'Was ist laut Experten auch wichtig?', ['regelmäßige Mahlzeiten und Zeit mit anderen', 'möglichst viel Fleisch', 'schnell essen'], 0),
      ]),
    x: [
      Z('multiple_blanks', 'Die mediterran___ Küche verwendet hochwertig___ Olivenöl und viel frisch___ Gemüse.', [['e', ['e', 'en', 'er']], ['es', ['es', 'en', 'e']], ['es', ['es', 'e', 'em']]]),
      W('summarization', 'Summarize what belongs to the Mediterranean diet in 3–4 sentences (40–60 words). // Akdeniz diyetine nelerin dahil olduğunu 3–4 cümlede özetleyin (40–60 sözcük). // Sažmite u 3–4 rečenice šta spada u mediteransku ishranu (40–60 riječi).', 40, 60, ['grammar', 'task'],
        'Zur Mittelmeerdiät gehören viel frisches Gemüse und Obst, Hülsenfrüchte, Vollkornprodukte, Nüsse und gutes Olivenöl. Fisch isst man zweimal pro Woche, rotes Fleisch nur selten. Außerdem sind regelmäßige Mahlzeiten und gemeinsames Essen mit Familie und Freunden wichtig.', []),
    ],
  },
  4: {
    i: 'Adjective endings: the whole system. // Sıfat çekimleri: tüm sistem. // Pridjevski nastavci: cijeli sistem.',
    g: ['de-g-adjective-declension-full', 'One rule covers all adjective endings: the information about gender and case must appear once – either in the article or in the adjective. 1) After der/die/das (and dieser, jeder, welcher, alle): -e or -en (der gesunde Salat, mit dem gesunden Salat). 2) After ein/kein/mein where the article has no ending (ein, mein in nom. m./n., acc. n.), the adjective takes the strong ending: ein gesunder Salat, ein gesundes Essen; otherwise -en. 3) No article: strong endings (gesunder Salat, gesundem Salat). Plural: die/keine gesunden Salate, but gesunde Salate. // Tek bir kural tüm sıfat eklerini açıklar: cinsiyet ve hâl bilgisi bir kez görünmelidir – ya artikelde ya sıfatta. 1) der/die/das (ve dieser, jeder, alle) sonrası: -e veya -en. 2) ein/kein/mein sonrası artikel ek almadığında (ein, mein yalın eril/nötr, belirtme nötr) sıfat güçlü eki alır: ein gesunder Salat, ein gesundes Essen; aksi hâlde -en. 3) Artikelsiz: güçlü ekler. Çoğul: die gesunden Salate ama gesunde Salate. // Jedno pravilo objašnjava sve nastavke: informacija o rodu i padežu mora se pojaviti jednom – ili u članu ili u pridjevu. 1) Poslije der/die/das (i dieser, jeder, alle): -e ili -en. 2) Poslije ein/kein/mein kad član nema nastavak (ein, mein u nom. m./sr., ak. sr.), pridjev dobija jaki nastavak: ein gesunder Salat, ein gesundes Essen; inače -en. 3) Bez člana: jaki nastavci. Množina: die gesunden Salate, ali gesunde Salate.',
      [['Mit einem guten Frühstück beginnt ein guter Tag.', 'A good day begins with a good breakfast. // İyi bir gün iyi bir kahvaltıyla başlar. // Dobar dan počinje dobrim doručkom.']]],
    r: 'fruehstueck salat',
    s: [
      s('Der grüne Salat und ein frisches Brötchen reichen mir mittags.', 'The green salad and a fresh roll are enough for me at lunch. // Öğlen yeşil salata ve taze bir sandviç ekmeği bana yeter. // Zelena salata i svježe pecivo su mi dovoljni za ručak.', 'grüne'),
      s('Mit diesem neuen Rezept kochen wir heute.', 'We\'re cooking with this new recipe today. // Bugün bu yeni tarifle pişiriyoruz. // Danas kuhamo po ovom novom receptu.', 'neuen'),
    ],
    x: [
      Z('multiple_blanks', 'Wir haben einen klein___ Garten. Dort wachsen rot___ Tomaten. Mit den reif___ Tomaten mache ich eine lecker___ Soße.', [['en'], ['e'], ['en'], ['e']]),
      C('case_selection', 'Ich wünsche mir ein ___ Leben.', ['langes', 'langen', 'lange'], 0),
      C('case_selection', 'Er gibt seiner ___ Tochter einen Apfel.', ['kleinen', 'kleine', 'kleiner'], 0),
      K('word_categorization', [['-e', ['der neue Tisch', 'die neue Lampe', 'das neue Sofa']], ['-en', ['den neuen Tisch', 'mit dem neuen Sofa', 'die neuen Stühle']]]),
      I('grammar_correction', 'Korrigieren Sie: Wir haben ein neuen Kühlschrank mit einem großen Gefrierfach gekauft.', ['Wir haben einen neuen Kühlschrank mit einem großen Gefrierfach gekauft.']),
    ],
  },
  5: {
    i: 'At the nutrition counselling. // Beslenme danışmanlığında. // Kod nutricionista.',
    v: [n('Ernährungsberaterin', 'f', 'die Ernährungsberaterinnen', 'nutrition counsellor // beslenme danışmanı // nutricionistkinja'), n('Blutzucker', 'm', '(kein Plural)', 'blood sugar // kan şekeri // šećer u krvi'), n('Portion', 'f', 'die Portionen', 'portion // porsiyon // porcija')],
    r: 'ernaehrung zucker vollkornbrot fertiggericht',
    d: dl('In der Ernährungsberatung // Beslenme danışmanlığında // Kod nutricionista', 'Mehmet (52) has high blood sugar; his doctor sent him to a nutrition counsellor. // Mehmet\'in (52) kan şekeri yüksek; doktoru onu beslenme danışmanına gönderdi. // Mehmet (52) ima visok šećer; doktor ga je poslao nutricionistkinji.', [
      ['Frau Krüger', 'Herr Demir, erzählen Sie mal: Wie sieht ein normaler Tag bei Ihnen aus?', 'Mr Demir, tell me: what does a normal day look like for you? // Bay Demir, anlatın bakalım: Sizin için normal bir gün nasıl geçiyor? // Gospodine Demir, ispričajte: kako izgleda vaš običan dan?'],
      ['Mehmet', 'Morgens trinke ich einen starken Tee mit drei Stück Zucker und esse ein weißes Brötchen mit Marmelade. Mittags esse ich in der Kantine, meistens Schnitzel mit Pommes.', 'In the morning I drink strong tea with three sugar cubes and eat a white roll with jam. At lunch I eat in the canteen, usually schnitzel with chips. // Sabahları üç şekerli koyu bir çay içip reçelli beyaz bir sandviç ekmeği yiyorum. Öğlen kantinde yiyorum, çoğunlukla şinitzel ve patates kızartması. // Ujutro pijem jak čaj s tri kocke šećera i jedem bijelo pecivo s marmeladom. U podne jedem u kantini, uglavnom šniclu s pomfritom.'],
      ['Frau Krüger', 'Und abends?', 'And in the evening? // Ya akşamları? // A navečer?'],
      ['Mehmet', 'Abends kocht meine Frau. Das ist eigentlich gesund: Gemüse, Bulgur, Salat. Aber vor dem Fernseher esse ich dann noch Kekse.', 'In the evening my wife cooks. That\'s actually healthy: vegetables, bulgur, salad. But then I eat biscuits in front of the TV. // Akşamları eşim yemek yapıyor. Aslında sağlıklı: sebze, bulgur, salata. Ama sonra televizyonun önünde bisküvi yiyorum. // Navečer kuha moja žena. To je zapravo zdravo: povrće, bulgur, salata. Ali poslije pred televizorom još jedem kekse.'],
      ['Frau Krüger', 'Okay. Ich schlage drei kleine Änderungen vor. Erstens: Probieren Sie den Tee mit nur einem Stück Zucker, und nehmen Sie Vollkornbrot statt weißem Brötchen.', 'Okay. I suggest three small changes. First: try your tea with just one sugar cube, and have wholemeal bread instead of a white roll. // Tamam. Üç küçük değişiklik öneriyorum. Birincisi: Çayı tek şekerle deneyin ve beyaz sandviç ekmeği yerine tam buğday ekmeği alın. // U redu. Predlažem tri male promjene. Prvo: probajte čaj sa samo jednom kockom šećera i jedite integralni hljeb umjesto bijelog peciva.'],
      ['Mehmet', 'Nur ein Stück? Das wird schwer!', 'Only one cube? That\'ll be hard! // Sadece bir tane mi? Bu zor olacak! // Samo jednu kocku? To će biti teško!'],
      ['Frau Krüger', 'Man gewöhnt sich schnell daran. Zweitens: In der Kantine nehmen Sie lieber das Tagesgericht mit Gemüse oder zumindest eine kleinere Portion Pommes. Und drittens: Statt Keksen gibt es abends eine Handvoll Nüsse.', 'You get used to it quickly. Second: in the canteen, choose the daily special with vegetables or at least a smaller portion of chips. And third: instead of biscuits, have a handful of nuts in the evening. // İnsan çabuk alışır. İkincisi: Kantinde sebzeli günün yemeğini ya da en azından daha küçük bir porsiyon patates alın. Üçüncüsü: Akşamları bisküvi yerine bir avuç kuruyemiş. // Brzo se naviknete. Drugo: u kantini radije uzmite dnevni meni s povrćem ili barem manju porciju pomfrita. I treće: umjesto keksa navečer šaka orašastih plodova.'],
      ['Mehmet', 'Gut, ich versuche es. Meine Frau wird sich freuen!', 'Fine, I\'ll try. My wife will be pleased! // Tamam, deneyeceğim. Eşim sevinecek! // Dobro, pokušat ću. Moja žena će se obradovati!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche Mahlzeit von Mehmet ist eigentlich gesund?', ['das Abendessen seiner Frau', 'das Frühstück', 'das Mittagessen in der Kantine'], 0),
      C('dialogue_comprehension', 'Was soll Mehmet abends statt Keksen essen?', ['eine Handvoll Nüsse', 'Obstkuchen', 'nichts'], 0),
      R('guided_conversation', 'You are at a nutrition counselling session. // Beslenme danışmanlığındasınız. // Na savjetovanju ste kod nutricionista.', [
        ['Beraterin', 'Was essen Sie normalerweise zum Frühstück?', 'What do you normally eat for breakfast? // Kahvaltıda normalde ne yersiniz? // Šta obično jedete za doručak?'],
        LT(['Meistens ein weißes Brötchen mit Nutella und einen süßen Kaffee.', 'Meistens ein weißen Brötchen mit Nutella.', 'Ja, Frühstück.'], 0),
        ['Beraterin', 'Und was möchten Sie gern ändern?', 'And what would you like to change? // Neyi değiştirmek istersiniz? // A šta biste željeli promijeniti?'],
        LT(['Ich möchte weniger Zucker essen und mehr frisches Obst.', 'Ich möchte weniger Zucker und mehr frische Obst.', 'Nichts, alles ist gut.'], 0),
      ]),
    ],
  },
  6: {
    i: 'Sleep, stress and relaxation. // Uyku, stres ve rahatlama. // San, stres i opuštanje.',
    v: [
      n('Schlafstörung', 'f', 'die Schlafstörungen', 'sleep disorder // uyku bozukluğu // poremećaj spavanja'),
      w('einschlafen', 'verb', 'to fall asleep // uykuya dalmak // zaspati'),
      w('durchschlafen', 'verb', 'to sleep through the night // deliksiz uyumak // prespavati noć bez buđenja'),
      n('Entspannung', 'f', '(kein Plural)', 'relaxation // rahatlama // opuštanje'),
      n('Atemübung', 'f', 'die Atemübungen', 'breathing exercise // nefes egzersizi // vježba disanja'),
      vb('sich entspannen', 'entspannt sich|entspannte sich|hat sich entspannt', 'to relax // rahatlamak // opustiti se'),
      w('ausgeschlafen', 'adjective', 'well-rested // iyi uyumuş, dinç // naspavan'),
    ],
    r: 'stress muede erschoepft',
    s: [
      s('Seit Wochen kann ich nachts nicht durchschlafen.', 'For weeks I haven\'t been able to sleep through the night. // Haftalardır geceleri deliksiz uyuyamıyorum. // Sedmicama ne mogu prespavati noć.', 'durchschlafen'),
      s('Eine kurze Atemübung hilft mir, mich zu entspannen.', 'A short breathing exercise helps me relax. // Kısa bir nefes egzersizi rahatlamama yardım ediyor. // Kratka vježba disanja mi pomaže da se opustim.', 'Atemübung'),
      s('Heute bin ich endlich mal ausgeschlafen.', 'Today I\'m finally well-rested for once. // Bugün nihayet dinlenmiş uyandım. // Danas sam napokon naspavan.', 'ausgeschlafen'),
    ],
    x: [
      M('word_matching', [['einschlafen', 'to fall asleep // uykuya dalmak // zaspati'], ['ausgeschlafen', 'well-rested // dinç // naspavan'], ['die Entspannung', 'relaxation // rahatlama // opuštanje'], ['die Schlafstörung', 'sleep disorder // uyku bozukluğu // poremećaj spavanja']]),
      K('word_categorization', [['hilft beim Schlafen', ['ein warmes Bad', 'ein ruhiger Spaziergang', 'eine kurze Atemübung']], ['stört den Schlaf', ['starker Kaffee am Abend', 'ein helles Handy im Bett', 'ein schweres Essen spät']]]),
      Z('fill_blank', 'Wenn ich Stress habe, kann ich abends nicht ___.', [['einschlafen', ['einschlafen', 'ausgeschlafen', 'entspannen']]]),
    ],
  },
  7: {
    i: 'A health podcast about sleep. // Uyku hakkında bir sağlık podcast\'i. // Zdravstveni podcast o spavanju.',
    v: [n('Podcast', 'm', 'die Podcasts', 'podcast // podcast // podcast'), n('Bildschirm', 'm', 'die Bildschirme', 'screen // ekran // ekran')],
    r: 'schlafstoerung einschlafen durchschlafen entspannung',
    d: dl('Ein Gesundheitspodcast // Bir sağlık podcast\'i // Zdravstveni podcast', 'Episode of the podcast "Gesund durch den Alltag": host Tom talks to sleep researcher Dr. Ana Marić. // "Gesund durch den Alltag" podcast\'inin bir bölümü: sunucu Tom, uyku araştırmacısı Dr. Ana Marić ile konuşuyor. // Epizoda podcasta "Gesund durch den Alltag": voditelj Tom razgovara s istraživačicom sna dr. Anom Marić.', [
      ['Tom', 'Herzlich willkommen zu einer neuen Folge! Heute geht es um ein Thema, das fast jeden betrifft: schlechten Schlaf. Frau Dr. Marić, wie viele Menschen schlafen schlecht?', 'Welcome to a new episode! Today\'s topic affects almost everyone: bad sleep. Dr. Marić, how many people sleep badly? // Yeni bölüme hoş geldiniz! Bugün neredeyse herkesi ilgilendiren bir konu var: kötü uyku. Dr. Marić, kaç kişi kötü uyuyor? // Dobro došli u novu epizodu! Danas je tema koja se tiče skoro svih: loš san. Dr. Marić, koliko ljudi loše spava?'],
      ['Dr. Marić', 'Studien zeigen, dass etwa ein Drittel der Erwachsenen regelmäßig Probleme hat – entweder beim Einschlafen oder beim Durchschlafen.', 'Studies show that about a third of adults regularly have problems – either falling asleep or sleeping through. // Araştırmalar yetişkinlerin yaklaşık üçte birinin düzenli olarak sorun yaşadığını gösteriyor – ya uykuya dalmakta ya da deliksiz uyumakta. // Studije pokazuju da otprilike trećina odraslih redovno ima problema – ili sa zaspivanjem ili sa spavanjem bez buđenja.'],
      ['Tom', 'Was ist der größte Fehler, den wir machen?', 'What\'s the biggest mistake we make? // Yaptığımız en büyük hata ne? // Koja je najveća greška koju pravimo?'],
      ['Dr. Marić', 'Ganz klar: das Handy im Bett. Das helle, blaue Licht vom Bildschirm sagt unserem Gehirn: Es ist noch Tag! Ich empfehle eine handyfreie Stunde vor dem Schlafen.', 'Clearly: the phone in bed. The bright blue light from the screen tells our brain: it\'s still day! I recommend a phone-free hour before sleeping. // Kesinlikle: yataktaki telefon. Ekrandan gelen parlak mavi ışık beynimize "Hâlâ gündüz!" der. Uyumadan önce telefonsuz bir saat öneriyorum. // Sasvim jasno: mobitel u krevetu. Jarko plavo svjetlo s ekrana govori mozgu: još je dan! Preporučujem sat vremena bez mobitela prije spavanja.'],
      ['Tom', 'Und was ist mit Kaffee?', 'And what about coffee? // Peki ya kahve? // A šta je s kafom?'],
      ['Dr. Marić', 'Koffein wirkt bis zu acht Stunden. Wer um vier Uhr nachmittags noch einen starken Espresso trinkt, hat um Mitternacht noch Koffein im Blut. Außerdem hilft ein kühles, dunkles Schlafzimmer – ideal sind etwa 18 Grad.', 'Caffeine works for up to eight hours. Anyone who drinks a strong espresso at four in the afternoon still has caffeine in their blood at midnight. A cool, dark bedroom also helps – about 18 degrees is ideal. // Kafein sekiz saate kadar etkili. Öğleden sonra saat dörtte koyu bir espresso içen birinin gece yarısı kanında hâlâ kafein olur. Ayrıca serin, karanlık bir yatak odası yardımcı olur – ideal sıcaklık yaklaşık 18 derece. // Kofein djeluje do osam sati. Ko u četiri popodne popije jak espresso, u ponoć još ima kofein u krvi. Osim toga pomaže hladna, mračna spavaća soba – idealno je oko 18 stepeni.'],
      ['Tom', 'Achtzehn Grad? Da friere ich ja!', 'Eighteen degrees? I\'ll freeze! // On sekiz derece mi? Donarım! // Osamnaest stepeni? Pa smrznut ću se!'],
      ['Dr. Marić', 'Dafür gibt es warme Decken. (lacht)', 'That\'s what warm blankets are for. (laughs) // Onun için sıcak battaniyeler var. (güler) // Za to postoje tople deke. (smije se)'],
    ]),
    x: [
      C('extended_listening', 'Wie viele Erwachsene haben laut Dr. Marić regelmäßig Schlafprobleme?', ['etwa ein Drittel', 'fast alle', 'etwa zehn Prozent'], 0),
      C('extended_listening', 'Was ist laut Dr. Marić der größte Fehler?', ['das Handy im Bett', 'zu viel Sport', 'ein kaltes Schlafzimmer'], 0),
      I('listen_type', 'Wie lange wirkt Koffein? Bis zu … Stunden.', ['acht', '8', 'acht Stunden']),
      C('speaker_intention', 'Warum sagt Dr. Marić: „Dafür gibt es warme Decken."?', ['Sie antwortet mit Humor auf Toms Einwand.', 'Sie verkauft Decken.', 'Sie ist verärgert.'], 0),
    ],
  },
  8: {
    i: 'My healthy (and unhealthy) habits. // Sağlıklı (ve sağlıksız) alışkanlıklarım. // Moje zdrave (i nezdrave) navike.',
    g: ['de-g-adjective-declension-full', 'Describing habits needs many adjective endings: Ich trinke morgens einen starken Kaffee. Abends gehe ich eine kurze Runde spazieren. Mein größtes Problem sind süße Snacks. // Alışkanlıkları anlatırken birçok sıfat eki gerekir: Ich trinke morgens einen starken Kaffee. Mein größtes Problem sind süße Snacks. // Za opis navika trebaju mnogi pridjevski nastavci: Ich trinke morgens einen starken Kaffee. Mein größtes Problem sind süße Snacks.',
      [['Meine schlechteste Gewohnheit ist das späte Essen.', 'My worst habit is eating late. // En kötü alışkanlığım geç yemek yemek. // Moja najgora navika je kasno jedenje.']]],
    v: [n('Gewohnheit', 'f', 'die Gewohnheiten', 'habit // alışkanlık // navika')],
    r: 'ernaehrung schlafstoerung entspannung sport',
    x: [
      P('presentation', { q: 'Talk for 1–2 minutes about your habits: food, drinks, sleep, exercise. What is good, what would you like to change? Use at least five adjectives with endings. // 1–2 dakika alışkanlıklarınızdan bahsedin: yemek, içecek, uyku, spor. Ne iyi, neyi değiştirmek istersiniz? En az beş çekimli sıfat kullanın. // Govorite 1–2 minute o svojim navikama: hrana, piće, san, sport. Šta je dobro, šta biste promijenili? Koristite bar pet pridjeva s nastavcima.', model: 'Ich frühstücke jeden Morgen, meistens Joghurt mit frischem Obst und einen schwarzen Kaffee. Mittags esse ich in der Kantine, leider oft ein schweres Essen. Meine beste Gewohnheit ist mein täglicher Spaziergang mit dem Hund. Meine schlechteste Gewohnheit ist das lange Handyspielen im Bett. Deshalb schlafe ich oft schlecht. In Zukunft möchte ich eine handyfreie Stunde vor dem Schlafen einführen.' }),
      P('answer_spoken_question', { q: 'Welche gesunde Gewohnheit haben Sie aus Ihrer Heimat mitgebracht?', model: 'In meiner Familie essen wir abends immer zusammen und mit viel frischem Gemüse. Das mache ich hier auch.' }),
      Z('multiple_blanks', 'Meine gut___ Gewohnheit: Ich trinke viel klar___ Wasser. Meine schlecht___ Gewohnheit: Ich esse abends süß___ Kekse.', [['e'], ['es'], ['e'], ['e']]),
    ],
  },
  9: {
    i: 'Writing a recipe for a healthy dish. // Sağlıklı bir yemek tarifi yazmak. // Pisanje recepta za zdravo jelo.',
    g: ['de-g-adjective-declension-full', 'Recipes use many adjectives without articles: 250 g rote Linsen, 1 kleine Zwiebel, mit frischer Petersilie, in heißem Öl. Instructions are in the infinitive or imperative: Die Zwiebel klein schneiden. / Schneiden Sie die Zwiebel klein. // Tarifler artikelsiz birçok sıfat kullanır: 250 g rote Linsen, 1 kleine Zwiebel, mit frischer Petersilie, in heißem Öl. Talimatlar mastar ya da emir kipindedir. // Recepti koriste mnogo pridjeva bez člana: 250 g rote Linsen, 1 kleine Zwiebel, mit frischer Petersilie, in heißem Öl. Upute su u infinitivu ili imperativu.',
      [['Die Zwiebel in heißem Olivenöl anbraten.', 'Fry the onion in hot olive oil. // Soğanı kızgın zeytinyağında kavurun. // Popržite luk na vrućem maslinovom ulju.']]],
    v: [n('Rezept', 'n', 'die Rezepte', 'recipe|prescription // tarif|reçete // recept'), vb('anbraten', 'brät an|briet an|hat angebraten', 'to fry briefly|to sear // hafifçe kavurmak // propržiti')],
    r: 'zwiebel linsen olivenoel',
    x: [
      W('description', 'Write a recipe for a healthy dish from your country (80–100 words): ingredients list with adjectives (e.g. 2 große Tomaten, frische Minze) and 4–6 steps. // Ülkenizden sağlıklı bir yemeğin tarifini yazın (80–100 sözcük): sıfatlı malzeme listesi (örn. 2 große Tomaten, frische Minze) ve 4–6 adım. // Napišite recept za zdravo jelo iz svoje zemlje (80–100 riječi): spisak sastojaka s pridjevima (npr. 2 große Tomaten, frische Minze) i 4–6 koraka.', 80, 100, ['grammar', 'vocabulary', 'structure', 'task'],
        'Rote Linsensuppe (Mercimek çorbası) – für 4 Personen\n\nZutaten: 250 g rote Linsen, 1 große Zwiebel, 1 kleine Karotte, 2 EL Olivenöl, 1 EL Tomatenmark, 1,5 l heißes Wasser, Salz, getrocknete Minze, frische Zitrone\n\n1. Die Zwiebel und die Karotte klein schneiden.\n2. Das Gemüse in heißem Olivenöl kurz anbraten.\n3. Tomatenmark und gewaschene Linsen dazugeben.\n4. Mit heißem Wasser aufgießen und 25 Minuten kochen lassen.\n5. Die Suppe pürieren und mit Salz würzen.\n6. Mit getrockneter Minze und einem Stück frischer Zitrone servieren.\n\nGuten Appetit!',
        ['ingredients with correct endings // doğru ekli malzemeler // sastojci s tačnim nastavcima', 'clear steps // açık adımlar // jasni koraci', 'infinitive or imperative // mastar ya da emir // infinitiv ili imperativ']),
      Z('multiple_blanks', 'Zutaten: 2 rot___ Paprika, 1 klein___ Zwiebel, 200 g frisch___ Spinat, etwas geriebener Käse.', [['e'], ['e'], ['er']]),
    ],
  },
  10: {
    i: 'Review: healthy living and adjective endings. // Tekrar: sağlıklı yaşam ve sıfat ekleri. // Ponavljanje: zdrav život i pridjevski nastavci.',
    r: 'ernaehrung ausgewogen fettarm ballaststoff eiweiss fertiggericht einschlafen durchschlafen entspannung gewohnheit ausgeschlafen',
    x: [
      Z('multiple_blanks', 'Ein ausgewogen___ Frühstück ist wichtig. Ich esse gern Müsli mit frisch___ Obst und trinke dazu einen grün___ Tee. Die viel___ Ballaststoffe halten lange satt.', [['es'], ['em'], ['en'], ['en']]),
      C('case_selection', 'Bei ___ Wetter gehe ich laufen.', ['schönem', 'schönen', 'schönes'], 0),
      C('case_selection', 'Das ist der Tee meiner ___ Großmutter.', ['alten', 'alte', 'alter'], 0),
      W('text_correction', 'Find and correct the 4 ending mistakes. // 4 ek hatasını bulun ve düzeltin. // Pronađite i ispravite 4 greške u nastavcima.', 20, 50, ['grammar'],
        'Ich trinke morgens ein großes Glas warmes Wasser mit frischer Zitrone. Dann esse ich einen kleinen Teller Haferflocken mit roten Beeren.',
        ['ein + neuter // ein + nötr // ein + srednji rod', 'without article // artikelsiz // bez člana', 'einen + masculine accusative // einen + eril belirtme // einen + muški akuzativ', 'plural dative // çoğul datif // dativ množine'], { source: 'Ich trinke morgens ein großen Glas warmes Wasser mit frischen Zitrone. Dann esse ich einen kleine Teller Haferflocken mit rote Beeren.' }),
      P('answer_spoken_question', { q: 'Was tun Sie für einen guten Schlaf?', model: 'Ich trinke nach vier Uhr keinen starken Kaffee mehr und lese abends lieber ein gutes Buch als am Handy zu sein.' }),
    ],
  },
};
