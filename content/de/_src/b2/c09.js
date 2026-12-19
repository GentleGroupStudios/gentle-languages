const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Consumer behaviour: talking about buying habits. // Tüketici davranışı: alışveriş alışkanlıkları hakkında konuşmak. // Ponašanje potrošača: govor o navikama kupovine.",
    v: [
      n('Konsum', 'm', '(kein Plural)', "consumption // tüketim // potrošnja"),
      n('Konsumverhalten', 'n', '(kein Plural)', "consumer behaviour // tüketim davranışı // potrošačko ponašanje"),
      n('Impulskauf', 'm', 'die Impulskäufe', "impulse purchase // dürtüsel satın alma // impulsivna kupovina"),
      n('Schnäppchen', 'n', 'die Schnäppchen', "bargain // kelepir, fırsat ürün // povoljna kupovina|okazija", { reg: 'informal' }),
      n('Marke', 'f', 'die Marken', "brand // marka // marka|brend", { id: 'marke-brand' }),
      vb('verschwenden', 'verschwendet|verschwendete|hat verschwendet', "to waste // israf etmek // rasipati"),
      w('sparsam', 'adjective', "thrifty, economical // tutumlu // štedljiv"),
      n('Kaufentscheidung', 'f', 'die Kaufentscheidungen', "purchase decision // satın alma kararı // odluka o kupovini"),
      vb('sich gönnen', 'gönnt sich|gönnte sich|hat sich gegönnt', "to treat oneself // kendini şımartmak // priuštiti sebi|počastiti se"),
    ],
    r: 'verbraucher kaufen rabatt nachhaltig',
    s: [
      s('Viele Impulskäufe passieren direkt an der Kasse.', "Many impulse purchases happen right at the checkout. // Birçok dürtüsel alışveriş doğrudan kasada gerçekleşir. // Mnoge impulsivne kupovine dešavaju se direktno na kasi.", 'Impulskäufe'),
      s('Ab und zu gönne ich mir etwas Schönes, auch wenn ich es nicht brauche.', "Every now and then I treat myself to something nice, even if I don't need it. // Arada bir, ihtiyacım olmasa da kendime güzel bir şey alırım. // S vremena na vrijeme počastim se nečim lijepim, iako mi to ne treba.", 'gönne'),
      s('Bei Lebensmitteln achte ich weniger auf die Marke als auf den Preis.', "With groceries I pay less attention to the brand than to the price. // Gıdada markaya fiyattan daha az dikkat ederim. // Kod namirnica manje gledam na marku nego na cijenu.", 'Marke'),
    ],
    x: [
      K('word_categorization', [['bewusster Konsum', ['eine Einkaufsliste schreiben', 'Preise vergleichen', 'reparieren statt neu kaufen']], ['unbewusster Konsum', ['Impulskäufe an der Kasse', 'Schnäppchen kaufen, die man nicht braucht', 'aus Langeweile online shoppen']]]),
      C('vocabulary_in_context', 'Die Jacke kostete statt 120 nur 30 Euro – ein echtes ___!', ['Schnäppchen', 'Konsumverhalten', 'Impulskauf'], 0),
      C('antonym_selection', 'Was ist das Gegenteil von „sparsam“?', ['verschwenderisch', 'günstig', 'bewusst'], 0),
      P('answer_spoken_question', { q: 'Wofür geben Sie gern Geld aus, und wobei sind Sie eher sparsam?', model: 'Für gutes Essen und Reisen gebe ich gern Geld aus. Bei Kleidung bin ich dagegen eher sparsam: Ich kaufe vieles secondhand oder im Schlussverkauf.' }),
    ],
  },
  2: {
    i: "The tricks of advertising: psychology in shops and ads. // Reklamın hileleri: mağaza ve reklamlarda psikoloji. // Trikovi reklame: psihologija u radnjama i oglasima.",
    v: [vb('beeinflussen', 'beeinflusst|beeinflusste|hat beeinflusst', "to influence // etkilemek // uticati na"), vb('verführen', 'verführt|verführte|hat verführt', "to tempt, to seduce // baştan çıkarmak, ayartmak // zavesti|navesti"), n('Knappheit', 'f', '(kein Plural)', "scarcity // kıtlık // oskudica|nestašica")],
    r: 'werbung impulskauf kaufentscheidung',
    rd: rd('Kaufen, ohne es zu merken? Die Tricks der Werbung', 'article', `
Wer glaubt, er treffe seine Kaufentscheidungen völlig rational, irrt sich meistens. Werbung und Handel nutzen gezielt psychologische Effekte, um uns zu beeinflussen.

Ein bekanntes Beispiel ist der „Ankereffekt“: Steht neben dem Preis von 49 Euro ein durchgestrichener Preis von 99 Euro, wirkt das Angebot plötzlich günstig – auch wenn der Artikel nie für 99 Euro verkauft wurde. Ähnlich funktionieren Preise wie 9,99 Euro: Viele Menschen nehmen sie eher als „neun Euro“ wahr als als „zehn Euro“.

Auch Knappheit verführt. Hinweise wie „Nur noch drei Stück verfügbar!“ oder „Angebot endet in 2 Stunden“ erzeugen Zeitdruck. Man kauft schneller, als ob man sonst etwas Wichtiges verpassen würde. Online-Shops zeigen zudem gern, wie viele andere Personen ein Produkt gerade ansehen.

Im Supermarkt stehen teure Produkte oft auf Augenhöhe, günstige eher ganz unten. Süßigkeiten liegen an der Kasse, wo Kinder und müde Erwachsene warten müssen.

Werbung verkauft außerdem selten nur ein Produkt, sondern ein Gefühl: Freiheit, Erfolg, Zugehörigkeit. Im Spot sieht es dann so aus, als würde ein neues Auto das ganze Leben verändern. Wer diese Mechanismen kennt, ist nicht immun – aber er kann öfter bewusst entscheiden.`,
      [['sich irren', "to be mistaken // yanılmak // varati se"], ['gezielt', "deliberately, targeted // hedefli olarak // ciljano"], ['durchgestrichen', "crossed out // üstü çizilmiş // precrtan"], ['wahrnehmen', "to perceive // algılamak // percipirati|opaziti"], ['die Augenhöhe', "eye level // göz hizası // visina očiju"], ['die Zugehörigkeit', "belonging // aidiyet // pripadnost"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Werbung und Handel nutzen psychologische Effekte, aber man kann sie erkennen.', 'Werbung hat keinen Einfluss auf uns.', 'Supermärkte sind immer billiger als Online-Shops.'], 0),
        q('mc_comprehension', 'Wie funktioniert der „Ankereffekt“?', ['Ein hoher Vergleichspreis lässt den echten Preis günstig wirken.', 'Der Preis wird am Ende des Monats gesenkt.', 'Produkte werden neben Ankern ausgestellt.'], 0),
        q('specific_information', 'Wo stehen teure Produkte im Supermarkt oft?', ['auf Augenhöhe', 'ganz unten', 'an der Kasse'], 0),
        TF('Laut Text ist man immun gegen Werbung, wenn man die Tricks kennt.', false),
        q('contextual_vocabulary', '„Knappheit verführt“ – was ist hier mit Knappheit gemeint?', ['der Eindruck, dass es nur noch wenig von einem Produkt gibt', 'eine kurze Werbung', 'wenig Geld im Portemonnaie'], 0),
      ]),
    x: [
      M('match_headings', [['Absatz 2', 'Der Trick mit dem Vergleichspreis'], ['Absatz 3', 'Künstlicher Zeitdruck'], ['Absatz 4', 'Die Ordnung im Regal'], ['Absatz 5', 'Gefühle statt Produkte']]),
      W('open_question', "Which of these tricks have you noticed in your own shopping? Describe a situation (60–80 words). // Bu hilelerden hangisini kendi alışverişinizde fark ettiniz? Bir durumu anlatın (60–80 sözcük). // Koji od ovih trikova ste primijetili pri vlastitoj kupovini? Opišite situaciju (60–80 riječi).", 60, 80, ['vocabulary', 'grammar', 'task'],
        'Letzten Monat habe ich online Kopfhörer gekauft, weil dort stand: „Nur noch zwei Stück verfügbar!“ Ich hatte das Gefühl, als ob ich sofort entscheiden müsste. Später habe ich gesehen, dass dasselbe Modell eine Woche danach immer noch angeboten wurde – sogar günstiger. Seitdem warte ich bei größeren Käufen mindestens einen Tag.', []),
    ],
  },
  3: {
    i: "Unreal comparisons: Er tut so, als ob er alles wüsste. // Gerçek dışı karşılaştırmalar. // Nestvarna poređenja.",
    g: ['de-g-als-ob', "als ob / als wenn + Konjunktiv II, verb at the end: Er tut so, als ob er alles wüsste. Short form: als + verb directly after: Er tut so, als wüsste er alles. It means the comparison is not real (or doubtful). // als ob / als wenn + Konjunktiv II, fiil sonda: Er tut so, als ob er alles wüsste (her şeyi biliyormuş gibi). Kısa biçim: als + hemen fiil: als wüsste er alles. Karşılaştırmanın gerçek olmadığını (ya da şüpheli olduğunu) gösterir. // als ob / als wenn + Konjunktiv II, glagol na kraju: Er tut so, als ob er alles wüsste (kao da sve zna). Kratki oblik: als + odmah glagol: als wüsste er alles. Znači da poređenje nije stvarno (ili je sumnjivo).",
      [['Der Verkäufer tut so, als ob es das letzte Exemplar wäre.', "The salesman acts as if it were the last one. // Satıcı sanki son ürünmüş gibi davranıyor. // Prodavač se pravi kao da je to posljednji primjerak."]]],
    v: [w('so tun, als ob', 'phrase', "to pretend, to act as if // -mış gibi yapmak // praviti se kao da", { id: 'so-tun-als-ob' }), w('als ob', 'conjunction', "as if // sanki, -mış gibi // kao da", { id: 'als-ob' })],
    s: [
      s('In der Werbung sieht es so aus, als ob alle Familien immer glücklich wären.', "In advertising it looks as if all families were always happy. // Reklamlarda sanki bütün aileler her zaman mutluymuş gibi görünüyor. // U reklamama izgleda kao da su sve porodice uvijek sretne.", 'als ob'),
      s('Mein Bruder tut so, als hätte er nie etwas online bestellt.', "My brother acts as if he had never ordered anything online. // Erkek kardeşim hiç online sipariş vermemiş gibi davranıyor. // Moj brat se pravi kao da nikad ništa nije naručio online.", 'als hätte'),
    ],
    x: [
      Z('multiple_blanks', 'Der Influencer redet, als ob er das Produkt seit Jahren ___ (benutzen). Dabei tut er nur so, als ___ es ihm wichtig.', [['benutzen würde/benutzte', ['benutzen würde', 'benutzt', 'benutzt hat']], ['wäre', ['wäre', 'ist', 'war']]]),
      I('sentence_transformation', 'Formen Sie um (als + Verb): Sie lächelt, als ob sie keine Sorgen hätte.', ['Sie lächelt, als hätte sie keine Sorgen.']),
      I('sentence_transformation', 'Formen Sie um (als ob): Er spricht, als wäre er ein Experte.', ['Er spricht, als ob er ein Experte wäre.']),
      I('grammar_correction', 'Korrigieren Sie: Sie tut so, als ob sie hat keine Zeit.', ['Sie tut so, als ob sie keine Zeit hätte.', 'Sie tut so, als hätte sie keine Zeit.']),
      C('mc_comprehension', '„Er tut so, als ob er reich wäre.“ Was ist wahrscheinlich?', ['Er ist nicht reich.', 'Er ist sehr reich.', 'Er wird bald reich.'], 0),
    ],
  },
  4: {
    i: "Radio commercials: analysing the language of advertising (fictional ads). // Radyo reklamları: reklam dilini analiz etmek (kurgusal reklamlar). // Radijske reklame: analiza jezika reklame (izmišljene reklame).",
    v: [n('Werbespot', 'm', 'die Werbespots', "commercial, advert // reklam filmi/spotu // reklamni spot"), n('Versprechen', 'n', 'die Versprechen', "promise // vaat, söz // obećanje"), vb('übertreiben', 'übertreibt|übertrieb|hat übertrieben', "to exaggerate // abartmak // pretjerivati")],
    r: 'werbung als-ob beeinflussen',
    d: dl("Werbespots im Radio // Radyoda reklamlar // Reklame na radiju", "Three (fictional) radio commercials for invented products. // Uydurma ürünler için üç (kurgusal) radyo reklamı. // Tri (izmišljene) radijske reklame za izmišljene proizvode.", [
      ['Sprecher 1', 'Montagmorgen. Sie fühlen sich, als hätten Sie überhaupt nicht geschlafen? Dann gönnen Sie sich FRISCHKICK – der Energiedrink, der Sie wach macht, als wäre schon Freitag!', "Monday morning. Do you feel as if you hadn't slept at all? Then treat yourself to FRISCHKICK – the energy drink that wakes you up as if it were already Friday! // Pazartesi sabahı. Hiç uyumamış gibi mi hissediyorsunuz? O zaman kendinize FRISCHKICK ısmarlayın – sizi sanki cumaymış gibi uyandıran enerji içeceği! // Ponedjeljak ujutro. Osjećate se kao da uopšte niste spavali? Onda se počastite FRISCHKICK-om – energetskim pićem koje vas razbudi kao da je već petak!"],
      ['Sprecherin 2', 'Mama, warum lächelst du so? – Weil unsere Wäsche riecht, als hätten wir sie in einer Bergwiese getrocknet. Mit BLÜTENREIN. Für Familien, die das Leben genießen.', "Mum, why are you smiling like that? – Because our laundry smells as if we had dried it in a mountain meadow. With BLÜTENREIN. For families who enjoy life. // Anne, neden öyle gülümsüyorsun? – Çünkü çamaşırlarımız sanki bir dağ çayırında kurutmuşuz gibi kokuyor. BLÜTENREIN ile. Hayatın tadını çıkaran aileler için. // Mama, zašto se tako smiješ? – Zato što naš veš miriše kao da smo ga sušili na planinskoj livadi. S BLÜTENREIN. Za porodice koje uživaju u životu."],
      ['Sprecher 3', 'Nur noch bis Sonntag! Alle Sofas bei MÖBELMAXX bis zu 50 Prozent reduziert. Kommen Sie schnell – als gäbe es kein Morgen!', "Only until Sunday! All sofas at MÖBELMAXX reduced by up to 50 per cent. Come quickly – as if there were no tomorrow! // Sadece pazara kadar! MÖBELMAXX'ta tüm kanepelerde yüzde 50'ye varan indirim. Çabuk gelin – sanki yarın yokmuş gibi! // Samo do nedjelje! Sve sofe u MÖBELMAXX-u snižene do 50 posto. Dođite brzo – kao da nema sutra!"],
    ]),
    x: [
      M('listen_match', [['FRISCHKICK', 'Energie und Wachheit'], ['BLÜTENREIN', 'Familienglück und Natur'], ['MÖBELMAXX', 'Zeitdruck und Rabatt']]),
      C('speaker_intention', 'Welcher Trick wird im dritten Spot vor allem benutzt?', ['Zeitdruck / Knappheit', 'wissenschaftliche Fakten', 'Humor über die Konkurrenz'], 0),
      C('speaker_intention', 'Welches Gefühl verkauft der Spot für BLÜTENREIN?', ['Natur und glückliches Familienleben', 'Abenteuer', 'Sparsamkeit'], 0),
      C('dialogue_comprehension', 'Wie oft kommt eine Konstruktion mit „als“ + Konjunktiv II in den drei Spots vor?', ['viermal', 'einmal', 'gar nicht'], 0),
      W('open_question', "Choose one of the three commercials. What does it promise, and what is exaggerated? (50–70 words) // Üç reklamdan birini seçin. Ne vaat ediyor ve ne abartılı? (50–70 sözcük) // Izaberite jednu od tri reklame. Šta obećava i šta je pretjerano? (50–70 riječi)", 50, 70, ['vocabulary', 'grammar'],
        'Der Spot für FRISCHKICK verspricht, dass man sich nach dem Getränk fühlt, als wäre schon Freitag. Das ist natürlich übertrieben: Ein Energiedrink macht vielleicht kurz wach, aber er ersetzt keinen Schlaf. Der Spot tut so, als ob Müdigkeit ein Problem wäre, das man einfach kaufen und lösen kann.', []),
    ],
  },
  5: {
    i: "als + inversion and past Konjunktiv II: Sie sah aus, als hätte sie nicht geschlafen. // als + devrik yapı ve geçmiş Konjunktiv II. // als + inverzija i prošli Konjunktiv II.",
    g: ['de-g-als-ob', "For something that happened before the main clause, use hätte/wäre + participle: Sie sah aus, als hätte sie nicht geschlafen. Er sprach, als wäre er dabei gewesen. With the short form, the verb follows als immediately. // Ana cümleden önce olan bir şey için hätte/wäre + ortaç: Sie sah aus, als hätte sie nicht geschlafen (uyumamış gibi görünüyordu). Kısa biçimde fiil hemen als'tan sonra gelir. // Za nešto što se desilo prije glavne rečenice: hätte/wäre + particip: Sie sah aus, als hätte sie nicht geschlafen (izgledala je kao da nije spavala). U kratkom obliku glagol dolazi odmah iza als.",
      [['Er erzählte die Geschichte, als wäre er selbst dabei gewesen.', "He told the story as if he had been there himself. // Hikâyeyi sanki kendisi oradaymış gibi anlattı. // Ispričao je priču kao da je i sam bio tamo."]]],
    v: [w('es scheint, als ob', 'phrase', "it seems as if // görünüşe göre, sanki // čini se kao da", { id: 'es-scheint-als-ob' })],
    s: [
      s('Die Wohnung sah aus, als wäre gerade eine Bombe eingeschlagen.', "The flat looked as if a bomb had just hit it. // Daire sanki az önce bomba düşmüş gibi görünüyordu. // Stan je izgledao kao da je upravo pala bomba.", 'als wäre'),
      s('Es scheint, als ob die Kunden die Preiserhöhung gar nicht bemerkt hätten.', "It seems as if the customers hadn't noticed the price increase at all. // Görünüşe göre müşteriler fiyat artışını hiç fark etmemiş. // Čini se kao da kupci uopšte nisu primijetili poskupljenje.", 'Es scheint'),
    ],
    x: [
      I('sentence_transformation', 'Vergangenheit: Sie ist müde. Es sieht aus, als … (sie hat die ganze Nacht gearbeitet)', ['Es sieht aus, als hätte sie die ganze Nacht gearbeitet.', 'Es sieht aus, als ob sie die ganze Nacht gearbeitet hätte.']),
      C('tense_selection', 'Er wirkte so entspannt, als ___ er gerade aus dem Urlaub ___.', ['wäre … gekommen', 'hätte … gekommen', 'würde … kommen'], 0),
      O('word_ordering', 'Bilden Sie den Satz.', 'Der Verkäufer || lächelte, || als || hätte || er || schon || auf mich || gewartet.'),
      I('translate_sentence', "He acted as if he hadn't seen the price. // Fiyatı görmemiş gibi davrandı. // Pravio se kao da nije vidio cijenu.", ['Er tat so, als hätte er den Preis nicht gesehen.', 'Er tat so, als ob er den Preis nicht gesehen hätte.']),
    ],
  },
  6: {
    i: "Do you really need that? Discussing a purchase decision critically. // Buna gerçekten ihtiyacın var mı? Bir satın alma kararını eleştirel tartışmak. // Treba li ti to stvarno? Kritički razgovor o odluci o kupovini.",
    v: [n('Fehlkauf', 'm', 'die Fehlkäufe', "bad buy // yanlış alışveriş // promašena kupovina"), w('überflüssig', 'adjective', "unnecessary, superfluous // gereksiz // suvišan"), n('Ratenzahlung', 'f', 'die Ratenzahlungen', "payment in instalments // taksitle ödeme // plaćanje na rate")],
    r: 'impulskauf schnaeppchen sich-goennen kaufentscheidung',
    d: dl("Brauchst du das wirklich? // Buna gerçekten ihtiyacın var mı? // Treba li ti to stvarno?", "Tom wants to buy a new smartphone in instalments. Lena is sceptical. // Tom taksitle yeni bir akıllı telefon almak istiyor. Lena şüpheci. // Tom želi kupiti novi pametni telefon na rate. Lena je skeptična.", [
      ['Tom', 'Schau mal, das neue Modell! Die Kamera ist der Wahnsinn. Und man kann es in 24 Raten zahlen.', "Look, the new model! The camera is insane. And you can pay in 24 instalments. // Bak, yeni model! Kamerası inanılmaz. Hem 24 taksitle ödenebiliyor. // Pogledaj, novi model! Kamera je ludilo. I može se platiti u 24 rate."],
      ['Lena', 'Dein Handy ist doch erst zwei Jahre alt. Was stimmt denn damit nicht?', "Your phone is only two years old. What's wrong with it? // Telefonun daha iki yaşında. Nesi var ki? // Tvoj mobitel ima tek dvije godine. Šta mu fali?"],
      ['Tom', 'Eigentlich nichts. Aber der Akku hält nicht mehr so lange, und ehrlich gesagt … alle haben das neue.', "Nothing really. But the battery doesn't last as long anymore, and to be honest … everyone has the new one. // Aslında hiçbir şey. Ama pil eskisi kadar dayanmıyor ve açıkçası … herkeste yenisi var. // Zapravo ništa. Ali baterija više ne traje toliko, i iskreno … svi imaju novi."],
      ['Lena', 'Du redest, als ob du ohne das neue Modell nicht leben könntest! Einen neuen Akku kann man doch austauschen lassen. Das kostet einen Bruchteil.', "You're talking as if you couldn't live without the new model! You can have a new battery fitted. That costs a fraction. // Sanki yeni model olmadan yaşayamazmışsın gibi konuşuyorsun! Pili değiştirtebilirsin. Bu çok daha ucuza gelir. // Govoriš kao da ne možeš živjeti bez novog modela! Bateriju možeš dati zamijeniti. To košta djelić cijene."],
      ['Tom', 'Hm. Aber die Raten sind doch klein, nur 40 Euro im Monat.', "Hm. But the instalments are small, only 40 euros a month. // Hmm. Ama taksitler küçük, ayda sadece 40 Euro. // Hm. Ali rate su male, samo 40 eura mjesečno."],
      ['Lena', '40 Euro mal 24 – das sind fast tausend Euro. Genau das ist der Trick: Mit kleinen Raten wirkt es, als wäre es billig.', "40 euros times 24 – that's almost a thousand euros. That's exactly the trick: with small instalments it seems as if it were cheap. // 40 kere 24 – neredeyse bin Euro. İşte hile tam da bu: Küçük taksitlerle sanki ucuzmuş gibi görünüyor. // 40 puta 24 – to je skoro hiljadu eura. Upravo je to trik: s malim ratama izgleda kao da je jeftino."],
      ['Tom', 'Okay, okay. Ich lasse erst mal den Akku wechseln und überlege es mir in einem halben Jahr noch mal.', "Okay, okay. I'll get the battery changed first and think about it again in six months. // Tamam, tamam. Önce pili değiştirteceğim, altı ay sonra yeniden düşünürüm. // Dobro, dobro. Prvo ću dati zamijeniti bateriju i razmisliti ponovo za pola godine."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist eigentlich das Problem mit Toms Handy?', ['Der Akku hält nicht mehr lange.', 'Die Kamera ist kaputt.', 'Das Display ist zerbrochen.'], 0),
      C('dialogue_comprehension', 'Wie viel kostet das neue Handy insgesamt ungefähr?', ['fast 1.000 Euro', '40 Euro', '240 Euro'], 0),
      C('speaker_intention', 'Warum rechnet Lena „40 mal 24“?', ['um zu zeigen, dass das Handy insgesamt teuer ist', 'um Tom beim Bestellen zu helfen', 'um ihre Mathekenntnisse zu zeigen'], 0),
      R('roleplay', "A friend wants to buy something expensive they don't really need. Ask critical questions without being rude. // Bir arkadaşınız gerçekten ihtiyacı olmayan pahalı bir şey almak istiyor. Kaba olmadan eleştirel sorular sorun. // Prijatelj želi kupiti nešto skupo što mu zapravo ne treba. Postavljajte kritička pitanja, ali ne budite nepristojni.", [
        ['Freund', 'Ich kaufe mir diese Designer-Sneaker für 300 Euro. Die sind gerade im Angebot!', "I'm buying these designer sneakers for 300 euros. They're on sale right now! // Bu 300 Euro'luk tasarım spor ayakkabılarını alıyorum. Şu an indirimdeler! // Kupujem ove dizajnerske patike za 300 eura. Trenutno su na akciji!"],
        LT(['Die sehen toll aus. Aber wie viele Sneaker hast du eigentlich schon?', 'Du spinnst doch!', 'Kauf mir auch welche.'], 0),
        ['Freund', 'Na ja, vier Paar. Aber diese sind anders.', "Well, four pairs. But these are different. // Şey, dört çift. Ama bunlar farklı. // Pa, četiri para. Ali ove su drugačije."],
        LT(['Verstehe. Würdest du sie auch kaufen, wenn sie nicht im Angebot wären?', 'Alle Schuhe sind gleich.', 'Dann kauf sie halt.'], 0),
      ]),
    ],
  },
  7: {
    i: "Marketing vocabulary: slogan, target group, influencer marketing. // Pazarlama sözcükleri: slogan, hedef kitle, influencer pazarlaması. // Vokabular marketinga: slogan, ciljna grupa, influencer marketing.",
    v: [
      n('Slogan', 'm', 'die Slogans', "slogan // slogan // slogan"),
      n('Werbekampagne', 'f', 'die Werbekampagnen', "advertising campaign // reklam kampanyası // reklamna kampanja"),
      n('Influencer', 'm', 'die Influencer', "influencer // fenomen, influencer // influencer", { f: { feminine: 'die Influencerin' } }),
      w('gesponsert', 'adjective', "sponsored // sponsorlu // sponzorisan"),
      n('Kennzeichnung', 'f', 'die Kennzeichnungen', "labelling, marking // etiketleme, işaretleme // označavanje"),
      n('Glaubwürdigkeit', 'f', '(kein Plural)', "credibility // inandırıcılık // vjerodostojnost"),
      vb('vermarkten', 'vermarktet|vermarktete|hat vermarktet', "to market // pazarlamak // plasirati na tržište"),
      n('Reichweite', 'f', 'die Reichweiten', "reach (audience) // erişim // doseg"),
    ],
    r: 'zielgruppe werbung marke-brand',
    s: [
      s('Gesponserte Beiträge müssen als Werbung gekennzeichnet werden.', "Sponsored posts must be labelled as advertising. // Sponsorlu gönderiler reklam olarak işaretlenmelidir. // Sponzorisane objave moraju biti označene kao reklama.", 'Gesponserte'),
      s('Die Influencerin hat eine riesige Reichweite, vor allem bei Jugendlichen.', "The influencer has a huge reach, especially among teenagers. // Fenomenin özellikle gençler arasında çok büyük bir erişimi var. // Influencerica ima ogroman doseg, posebno kod mladih.", 'Reichweite'),
      s('Wenn jedes Produkt „das beste“ ist, leidet die Glaubwürdigkeit.', "If every product is 'the best', credibility suffers. // Her ürün 'en iyisi' olunca inandırıcılık zarar görür. // Ako je svaki proizvod 'najbolji', pati vjerodostojnost.", 'Glaubwürdigkeit'),
    ],
    x: [
      M('definition_matching', [['die Zielgruppe', 'die Menschen, die man mit Werbung erreichen will'], ['die Reichweite', 'wie viele Menschen einen Beitrag sehen'], ['der Slogan', 'ein kurzer, einprägsamer Werbespruch'], ['die Kennzeichnung', 'ein Hinweis wie „Anzeige“ oder „Werbung“']]),
      C('vocabulary_in_context', 'Wenn ein Influencer für jedes Produkt wirbt, verliert er an ___.', ['Glaubwürdigkeit', 'Reichweite', 'Kennzeichnung'], 0),
      I('vocabulary_recall', "Write the German word: advertising campaign // Almanca sözcüğü yazın: reklam kampanyası // Napišite njemačku riječ: reklamna kampanja", ['Werbekampagne', 'die Werbekampagne']),
    ],
  },
  8: {
    i: "Flea markets and second-hand: sustainable consumption trends. // Bit pazarları ve ikinci el: sürdürülebilir tüketim eğilimleri. // Buvljaci i second hand: trendovi održive potrošnje.",
    v: [n('Flohmarkt', 'm', 'die Flohmärkte', "flea market // bit pazarı // buvljak|buvlja pijaca"), n('Secondhand', 'n', '(kein Plural)', "second-hand (goods) // ikinci el // polovna roba|second hand"), n('Tauschbörse', 'f', 'die Tauschbörsen', "swap meet, exchange platform // takas pazarı // berza za razmjenu"), vb('aussortieren', 'sortiert aus|sortierte aus|hat aussortiert', "to sort out, to discard // ayıklamak // izdvojiti|odstraniti")],
    r: 'nachhaltig tauschen gebraucht verschwenden',
    rd: rd('Alt ist das neue Neu', 'culture', `
Samstagmorgen, sieben Uhr: Auf vielen Parkplätzen und Plätzen in Deutschland und Österreich bauen Menschen Tische auf. Flohmärkte haben in den deutschsprachigen Ländern eine lange Tradition. Man findet dort alte Schallplatten, Geschirr von der Großmutter, Kinderkleidung – und man handelt. „Was wollen Sie dafür haben?“ ist hier eine ganz normale Frage.

In den letzten Jahren ist gebrauchte Ware auch bei jungen Leuten beliebt geworden. Online-Plattformen für Secondhand-Kleidung und Kleinanzeigen haben den Handel einfacher gemacht. Viele kaufen gebraucht, um Geld zu sparen; andere, weil sie die Umwelt schonen wollen. Denn für die Herstellung neuer Kleidung werden viele Ressourcen verbraucht.

Daneben gibt es neue Formen: Tauschbörsen, auf denen man Kleidung oder Bücher ohne Geld tauscht, Repair-Cafés, in denen Ehrenamtliche beim Reparieren helfen, und „Umsonstläden“, in denen man Dinge kostenlos abgeben und mitnehmen kann.

Kritiker merken allerdings an, dass Secondhand nicht automatisch nachhaltig ist: Wer jede Woche gebrauchte Kleidung bestellt, sie kaum trägt und wieder verkauft, konsumiert trotzdem viel – nur eben billiger.`,
      [['handeln', "to haggle; to trade // pazarlık etmek // cjenkati se|trgovati"], ['die Kleinanzeige', "classified ad // küçük ilan // mali oglas"], ['schonen', "to protect, to spare // korumak, esirgemek // štedjeti|čuvati"], ['der/die Ehrenamtliche', "volunteer // gönüllü // volonter"], ['umsonst', "free of charge // bedava // besplatno"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um verschiedene Formen des Handels mit gebrauchten Dingen und ihre Grenzen', 'um die Geschichte der Schallplatte', 'um neue Kleidungsmarken'], 0),
        TF('Auf Flohmärkten ist es üblich, über den Preis zu verhandeln.', true),
        q('specific_information', 'Was ist ein „Umsonstladen“?', ['ein Laden, in dem man Dinge kostenlos abgeben und mitnehmen kann', 'ein Laden mit sehr teuren Waren', 'ein Laden, der immer geschlossen ist'], 0),
        q('mc_comprehension', 'Was kritisieren manche am Secondhand-Trend?', ['Auch gebraucht kann man zu viel konsumieren.', 'Gebrauchte Kleidung ist schmutzig.', 'Flohmärkte sind zu früh am Morgen.'], 0),
      ]),
    x: [
      C('appropriate_response', 'Auf dem Flohmarkt fragen Sie nach dem Preis einer Lampe. Der Verkäufer sagt: „Zwanzig Euro.“ Sie finden das zu teuer. Was sagen Sie?', ['Würden Sie sie mir für fünfzehn geben?', 'Zwanzig? Sind Sie verrückt?', 'Dann nehme ich sie für dreißig.'], 0),
      W('informal_email', "Write to a friend (70–90 words) and invite them to a flea market or swap meet next Saturday. Explain why you like going there. // Bir arkadaşınıza yazın (70–90 sözcük) ve onu önümüzdeki cumartesi bir bit pazarına ya da takas pazarına davet edin. Oraya gitmeyi neden sevdiğinizi açıklayın. // Napišite prijatelju (70–90 riječi) i pozovite ga na buvljak ili berzu razmjene sljedeće subote. Objasnite zašto volite ići tamo.", 70, 90, ['formality', 'task', 'grammar'],
        'Hallo Selin,\n\nhast du am Samstag schon was vor? Am Rheinufer ist wieder großer Flohmarkt, und ich wollte mit dir hingehen. Ich liebe es, durch die Stände zu bummeln – man weiß nie, was man findet! Letztes Mal habe ich eine alte Kamera für zehn Euro gekauft. Außerdem finde ich es gut, dass die Sachen ein zweites Leben bekommen. Wenn du magst, können wir danach noch einen Kaffee trinken. Treffen wir uns um neun am Eingang?\n\nLiebe Grüße\nLena', []),
    ],
  },
  9: {
    i: "Analysing an advertisement in writing. // Bir reklamı yazılı olarak analiz etmek. // Pisana analiza reklame.",
    v: [n('Botschaft', 'f', 'die Botschaften', "message // mesaj // poruka", { id: 'botschaft-message' }), vb('suggerieren', 'suggeriert|suggerierte|hat suggeriert', "to suggest, to insinuate // ima etmek, telkin etmek // sugerisati")],
    r: 'slogan zielgruppe als-ob versprechen glaubwuerdigkeit',
    x: [
      O('sentence_ordering', 'Bringen Sie die Teile einer Werbeanalyse in eine sinnvolle Reihenfolge.', 'Die Anzeige wirbt für einen Energiedrink. || Zu sehen ist eine junge Frau, die lachend einen Berg hinaufrennt. || Der Slogan lautet: „Fühl dich, als könntest du fliegen.“ || Die Zielgruppe sind offensichtlich junge, sportliche Menschen. || Die Anzeige suggeriert, das Getränk mache stark und frei. || Meiner Meinung nach verspricht sie damit deutlich zu viel.', { unit: 'sentence' }),
      W('essay', "Write an analysis (130–160 words) of an advertisement you know (or of one of the radio commercials from lesson 4): product, target group, image/text, slogan, message, tricks, your evaluation. Use als ob / als + Konjunktiv II at least twice. // Bildiğiniz bir reklamın (ya da 4. dersteki radyo reklamlarından birinin) analizini yazın (130–160 sözcük): ürün, hedef kitle, görsel/metin, slogan, mesaj, hileler, değerlendirmeniz. En az iki kez als ob / als + Konjunktiv II kullanın. // Napišite analizu (130–160 riječi) reklame koju poznajete (ili jedne od radijskih reklama iz lekcije 4): proizvod, ciljna grupa, slika/tekst, slogan, poruka, trikovi, vaša ocjena. Barem dva puta koristite als ob / als + Konjunktiv II.", 130, 160, ['structure', 'grammar', 'vocabulary', 'coherence'],
        'Der Radiospot für das Waschmittel BLÜTENREIN richtet sich vor allem an Eltern, die für den Haushalt einkaufen. Im Spot fragt ein Kind seine Mutter, warum sie lächle. Sie antwortet, die Wäsche rieche, als hätte man sie auf einer Bergwiese getrocknet. Der Slogan lautet: „Für Familien, die das Leben genießen.“\n\nDie Botschaft ist klar: Wer dieses Waschmittel kauft, hat eine glückliche Familie und lebt im Einklang mit der Natur. Der Spot tut so, als ob ein Waschmittel Glück erzeugen könnte. Über die eigentlichen Eigenschaften des Produkts, zum Beispiel Preis oder Umweltverträglichkeit, erfährt man dagegen nichts.\n\nMeiner Meinung nach ist der Spot geschickt gemacht, weil er positive Gefühle weckt. Gleichzeitig ist er wenig informativ. Kritische Hörerinnen und Hörer werden merken, dass hier nicht ein Produkt, sondern ein Gefühl verkauft wird.',
        ["product and target group // ürün ve hedef kitle // proizvod i ciljna grupa", "description of image/text and slogan // görsel/metin ve slogan tarifi // opis slike/teksta i slogana", "message and tricks // mesaj ve hileler // poruka i trikovi", "own evaluation // kendi değerlendirmesi // vlastita ocjena", "2× als ob / als + Konj. II // 2× als ob / als + Konj. II // 2× als ob / als + Konj. II"]),
    ],
  },
  10: {
    i: "Review: consumption, advertising and unreal comparisons. // Tekrar: tüketim, reklam ve gerçek dışı karşılaştırmalar. // Ponavljanje: potrošnja, reklama i nestvarna poređenja.",
    r: 'konsum konsumverhalten impulskauf schnaeppchen verschwenden beeinflussen knappheit werbespot slogan gesponsert glaubwuerdigkeit reichweite flohmarkt so-tun-als-ob',
    x: [
      Z('multiple_blanks', 'Die Verkäuferin tat so, als ___ das Angebot nur heute gültig. Tom sah aus, als ___ er schon überzeugt. Später tat er so, als ___ er nie etwas gekauft.', [['wäre', ['wäre', 'ist', 'sei']], ['wäre', ['wäre', 'war', 'würde']], ['hätte', ['hätte', 'hat', 'wäre']]]),
      I('sentence_transformation', 'Ohne „ob“: Es sieht so aus, als ob der Laden geschlossen hätte.', ['Es sieht so aus, als hätte der Laden geschlossen.']),
      C('synonym_selection', 'Welches Wort bedeutet fast dasselbe wie „überflüssig“?', ['unnötig', 'überzeugend', 'überwiegend'], 0),
      C('vocabulary_in_context', 'Sie hat das Kleid nur einmal getragen. Es war ein echter ___.', ['Fehlkauf', 'Flohmarkt', 'Slogan'], 0),
      W('argument', "Should advertising aimed at children be banned? Write your opinion with two arguments and a counter-argument (100–130 words). // Çocuklara yönelik reklamlar yasaklanmalı mı? İki argüman ve bir karşı argümanla görüşünüzü yazın (100–130 sözcük). // Treba li zabraniti reklame usmjerene na djecu? Napišite svoje mišljenje s dva argumenta i jednim protuargumentom (100–130 riječi).", 100, 130, ['structure', 'coherence', 'grammar'],
        'Ich bin der Meinung, dass Werbung für Kinder stark eingeschränkt werden sollte. Erstens können kleine Kinder Werbung und Unterhaltung oft nicht unterscheiden. Ein Spot wirkt für sie, als wäre er ein normaler Teil der Sendung. Zweitens wird häufig für ungesunde Lebensmittel geworben, was langfristig der Gesundheit schaden kann. Man könnte einwenden, dass Eltern selbst entscheiden sollten und ein Verbot die Freiheit der Unternehmen einschränkt. Das ist ein berechtigter Punkt. Trotzdem finde ich, dass Kinder besonders geschützt werden müssen, weil sie sich noch nicht selbst schützen können. Ein Kompromiss wäre ein Verbot für ungesunde Produkte im Kinderprogramm.', []),
    ],
  },
};
