const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Idioms of work and money: über die Runden kommen. // İş ve para deyimleri. // Idiomi o poslu i novcu.",
    v: [
      w('über die Runden kommen', 'phrase', "to make ends meet // geçinip gitmek // spajati kraj s krajem"),
      w('den Gürtel enger schnallen', 'phrase', "to tighten one's belt // kemerleri sıkmak // stegnuti kaiš"),
      w('blaumachen', 'verb', "to skip work, pull a sickie (colloquial) // işi asmak (gündelik) // zabušavati|izostati s posla (kolokv.)"),
      w('sich ins Zeug legen', 'phrase', "to put one's back into it // canla başla çalışmak // dati sve od sebe|zapeti"),
      w('auf keinen grünen Zweig kommen', 'phrase', "to get nowhere (financially) // bir türlü belini doğrultamamak // ne maknuti s mrtve tačke"),
      w('Geld auf die hohe Kante legen', 'phrase', "to put money aside // kenara para koymak // staviti novac na stranu"),
      w('in den sauren Apfel beißen', 'phrase', "to bite the bullet // acı ilacı içmek, katlanmak // progutati gorku pilulu"),
      n('Knete', 'f', '(kein Plural)', "dough, cash (colloquial) // mangır (gündelik) // lova|pare (kolokv.)", { id: 'knete-geld' }),
    ],
    r: 'redewendung schwein-haben',
    s: [
      s('Mit zwei Nebenjobs kommt sie gerade so über die Runden.', "With two side jobs she just about makes ends meet. // İki yan işle zar zor geçinip gidiyor. // S dva sporedna posla jedva spaja kraj s krajem.", 'über die Runden'),
      s('Nach der Mieterhöhung mussten wir den Gürtel enger schnallen.', "After the rent increase we had to tighten our belts. // Kira artışından sonra kemerleri sıkmak zorunda kaldık. // Nakon poskupljenja stanarine morali smo stegnuti kaiš.", 'Gürtel enger schnallen'),
    ],
    x: [
      M('word_matching', [['über die Runden kommen', 'gerade genug Geld zum Leben haben'], ['Geld auf die hohe Kante legen', 'sparen'], ['sich ins Zeug legen', 'sich sehr anstrengen'], ['in den sauren Apfel beißen', 'etwas Unangenehmes akzeptieren']]),
      K('word_categorization', [['eher umgangssprachlich', ['blaumachen', 'die Knete', 'auf den Keks gehen']], ['neutral / auch schriftlich möglich', ['über die Runden kommen', 'den Gürtel enger schnallen', 'in Betracht ziehen']]]),
      Z('fill_blank', 'Trotz harter Arbeit kommt der kleine Laden einfach auf keinen grünen ___.', [['Zweig', ['Zweig', 'Ast', 'Baum']]]),
    ],
  },
  2: {
    i: "Reading: 'Time is money' – the metaphors we live by. // Okuma: 'Vakit nakittir' – içinde yaşadığımız metaforlar. // Čitanje: 'Vrijeme je novac' – metafore u kojima živimo.",
    g: ['de-g-phraseology', "Everyday language is full of conceptual metaphors: Zeit sparen, verschwenden, investieren (time = money); eine Theorie aufbauen, untermauern (theory = building). // Gündelik dil kavramsal metaforlarla doludur. // Svakodnevni jezik pun je konceptualnih metafora.",
      [['Wer seine Zeit in ein Projekt investiert, möchte nicht, dass sie verschwendet wird.', "Whoever invests time in a project doesn't want it to be wasted. // Bir projeye zaman yatıran kişi bunun boşa harcanmasını istemez. // Ko uloži vrijeme u projekat, ne želi da bude protraćeno."]]],
    v: [n('Bildspender', 'm', '(kein Plural)', "source domain of a metaphor // metaforun kaynak alanı // izvorna domena metafore"), vb('untermauern', 'untermauert|untermauerte|hat untermauert', "to underpin, back up // desteklemek, temellendirmek // potkrijepiti"), w('bildhaft', 'adjective', "figurative, vivid // mecazlı, imgeli // slikovit")],
    r: 'metapher',
    rd: rd('Zeit ist Geld', 'essay', `
„Ich habe keine Zeit zu verschenken“, sagt die Kollegin, und niemand wundert sich. Dabei ist der Satz, genau genommen, merkwürdig: Zeit ist kein Gegenstand, den man verschenken, sparen oder verschwenden könnte. Und doch tun wir in unserer Sprache ständig so, als wäre sie Geld. Wir investieren Zeit, wir haben Zeit übrig, und manchmal leben wir auf geborgte Zeit.

Die Sprachwissenschaftler George Lakoff und Mark Johnson haben in ihrem 1980 erschienenen Buch „Metaphors We Live By“ die These vertreten, dass solche Bilder keine bloßen Stilmittel sind. Sie prägten den Begriff der konzeptuellen Metapher: Wir verstehen einen abstrakten Bereich – Zeit, Liebe, Diskussionen – mithilfe eines konkreten Bereichs, des Bildspenders. Im Deutschen funktioniert das ganz ähnlich wie im Englischen.

Nehmen wir Diskussionen. Wir verteidigen eine Position, greifen ein Argument an, haben schwache Stellen, die der Gegner trifft, und manchmal geben wir uns geschlagen. Die Diskussion wird sprachlich wie ein Kampf behandelt. Theorien wiederum sind Gebäude: Man baut sie auf, untermauert sie mit Daten, und wenn das Fundament wackelt, bricht sie zusammen.

Interessant wird es, wenn man sich fragt, was diese Bilder mit unserem Denken machen. Wer Diskussionen als Kampf versteht, will sie womöglich eher gewinnen als gemeinsam eine Lösung finden. Wäre eine Diskussion sprachlich ein Tanz, bei dem es auf Abstimmung und Rhythmus ankommt, sähe vielleicht auch die Talkshow anders aus. Ob und wie stark Sprache das Denken tatsächlich beeinflusst, ist allerdings in der Forschung umstritten.

Sicher ist nur: Wer eine Fremdsprache lernt, begegnet diesen Bildern auf Schritt und Tritt. Manche sind in vielen Sprachen gleich, andere überraschen. Es lohnt sich, die eigene Sprache einmal mit fremden Augen zu lesen – dafür muss man keine Zeit opfern, man gewinnt sie eher.`,
      [['geborgt', "borrowed // ödünç alınmış // posuđen"], ['das Stilmittel', "stylistic device // üslup aracı // stilsko sredstvo"], ['prägen (einen Begriff)', "to coin (a term) // (terim) ortaya atmak // skovati (pojam)"], ['auf Schritt und Tritt', "at every turn // her adımda // na svakom koraku"]],
      [
        q('main_idea', 'Was ist die zentrale These des Textes?', ['Wir verstehen abstrakte Dinge durch konkrete Bilder, und diese Bilder prägen möglicherweise unser Denken.', 'Zeit ist wirklich Geld.', 'Metaphern sind nur Schmuck.'], 0),
        q('specific_information', 'Mit welchem Bildspender wird „Diskussion“ laut Text beschrieben?', ['Kampf', 'Tanz', 'Gebäude'], 0),
        q('mc_comprehension', 'Wie bewertet der Text die Frage, ob Sprache das Denken beeinflusst?', ['als in der Forschung umstritten', 'als eindeutig bewiesen', 'als völlig widerlegt'], 0),
        TF('Lakoff und Johnson haben ihre These in einem Buch von 1980 vertreten.', true),
      ]),
    x: [
      K('word_categorization', [['Zeit = Geld', ['Zeit sparen', 'Zeit investieren', 'Zeit verschwenden']], ['Diskussion = Kampf', ['ein Argument angreifen', 'eine Position verteidigen']], ['Theorie = Gebäude', ['eine These untermauern', 'das Fundament einer Theorie']]]),
    ],
  },
  3: {
    i: "Fixed and variable idioms: jemandem einen Bären aufbinden – *einen Bär aufbinden. // Sabit ve değişken deyimler. // Fiksni i promjenjivi idiomi.",
    g: ['de-g-phraseology', "Person and tense change; words, articles and frozen forms stay: Er hat ihr einen Bären aufgebunden. // Kişi ve zaman değişir; sözcükler ve donmuş biçimler kalır. // Lice i vrijeme se mijenjaju; riječi i zamrznuti oblici ostaju.",
      [['Lass dir von dem Verkäufer keinen Bären aufbinden!', "Don't let the salesman tell you any tall tales! // Satıcının seni kandırmasına izin verme! // Ne daj da ti prodavač prodaje maglu!"]]],
    v: [w('jemandem einen Bären aufbinden', 'phrase', "to tell someone a tall tale // birine masal okumak, kandırmak // nekome prodavati maglu"), w('auf dem Holzweg sein', 'phrase', "to be on the wrong track // yanlış yolda olmak // biti na krivom putu"), w('den Nagel auf den Kopf treffen', 'phrase', "to hit the nail on the head // tam üstüne basmak // pogoditi u srž")],
    r: 'ins-fettnaepfchen-treten die-katze-im-sack-kaufen tomaten-auf-den-augen-haben',
    x: [
      I('grammar_correction', 'Korrigieren Sie: Mit deiner Analyse hast du den Nagel auf dem Kopf getroffen.', ['Mit deiner Analyse hast du den Nagel auf den Kopf getroffen.']),
      I('grammar_correction', 'Korrigieren Sie: Hast du Tomate auf dem Auge?', ['Hast du Tomaten auf den Augen?']),
      I('sentence_transformation', 'Ins Perfekt: Er bindet uns einen Bären auf.', ['Er hat uns einen Bären aufgebunden.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wenn du glaubst, das wird billig, bist du auf dem Holzweg.', 'Wenn du glaubst, das wird billig, bist du auf einem Holzweg.', 'Wenn du glaubst, das wird billig, bist du im Holzweg.'], 0),
    ],
  },
  4: {
    i: "Listening: a cabaret sketch that plays with idioms (fictional). // Dinleme: deyimlerle oynayan bir kabare skeci (kurgusal). // Slušanje: kabaretski skeč koji se igra idiomima (izmišljeno).",
    g: ['de-g-phraseology', "Cabaret takes idioms literally for comic effect: Ich habe Schwein gehabt – aber wo ist das Schwein jetzt? // Kabare deyimleri komik etki için harfiyen alır. // Kabare doslovno shvata idiome radi komičnog efekta.",
      [['Mein Chef sagt, ich soll mich ins Zeug legen – aber in welches?', "My boss says I should put my back into it – but into what? // Patronum canla başla çalışmamı söylüyor – ama hangi canla? // Šef kaže da trebam zapeti – ali gdje?"]]],
    v: [n('Kabarett', 'n', 'die Kabaretts', "political cabaret // kabare // kabare"), n('Wortspiel', 'n', 'die Wortspiele', "pun, wordplay // söz oyunu // igra riječi"), w('wörtlich nehmen', 'phrase', "to take literally // harfiyen almak // shvatiti doslovno")],
    r: 'pointe-vortrag ueber-die-runden-kommen den-guertel-enger-schnallen',
    d: dl("Kabarett // Kabare // Kabare", "A fictional cabaret artist complains about her job – taking every idiom literally. // Kurgusal bir kabare sanatçısı işinden yakınıyor – her deyimi harfiyen alarak. // Izmišljena kabaretistica žali se na posao – shvatajući svaki idiom doslovno.", [
      ['Kabarettistin', 'Meine Damen und Herren, ich habe einen neuen Job. Am ersten Tag sagt mein Chef: „Frau Albers, hier müssen Sie sich ins Zeug legen.“ Ich habe den ganzen Vormittag nach dem Zeug gesucht. Wo legt man sich da rein? Ins Bettzeug? Ins Werkzeug?', "Ladies and gentlemen, I have a new job. On the first day my boss says: 'Ms Albers, here you have to put your back into it.' I spent the whole morning looking for the 'Zeug'. Where do you lie down in it? In the bedding? In the toolbox? // Bayanlar baylar, yeni bir işim var. İlk gün patron diyor ki: 'Bayan Albers, burada canla başla çalışmalısınız.' Bütün sabah o 'Zeug'u aradım. Nereye uzanacağım? Yatak takımına mı? Alet çantasına mı? // Dame i gospodo, imam novi posao. Prvi dan šef kaže: 'Gospođo Albers, ovdje morate zapeti.' Cijelo jutro tražila sam taj 'Zeug'. Gdje se tu leže? U posteljinu? U alat?"],
      ['Kabarettistin', 'Dann die Kollegin: „Bei uns kommt man kaum über die Runden.“ Ich denke: Ein Sportverein! Super! Ich habe sofort Laufschuhe gekauft. Die konnte ich mir dann nicht mehr leisten.', "Then my colleague: 'Here you barely make ends meet.' I think: a sports club! Great! I bought running shoes immediately. Then I couldn't afford them any more. // Sonra iş arkadaşı: 'Burada zor geçiniyoruz.' (sözcüğü sözcüğüne: turları zor tamamlıyoruz) Düşündüm: Spor kulübü! Harika! Hemen koşu ayakkabısı aldım. Sonra onlara param yetmedi. // Onda kolegica: 'Kod nas se jedva spaja kraj s krajem.' (doslovno: jedva se pretrče krugovi) Pomislim: sportski klub! Super! Odmah sam kupila patike za trčanje. Onda ih više nisam mogla priuštiti."],
      ['Kabarettistin', 'Und jetzt heißt es überall: „Wir müssen den Gürtel enger schnallen.“ Ich schnalle und schnalle. Ich bekomme kaum noch Luft. Und mein Chef? Der trägt Hosenträger.', "And now everyone says: 'We have to tighten our belts.' I tighten and tighten. I can hardly breathe. And my boss? He wears braces. // Ve şimdi her yerde: 'Kemerleri sıkmalıyız.' Sıkıyorum da sıkıyorum. Neredeyse nefes alamıyorum. Ya patronum? O pantolon askısı takıyor. // A sad se svuda kaže: 'Moramo stegnuti kaiš.' Stežem i stežem. Jedva dišem. A moj šef? On nosi tregere."],
      ['Publikum', '(Lachen)', "(laughter) // (kahkaha) // (smijeh)"],
    ]),
    x: [
      C('extended_listening', 'Worauf beruht der Humor des Sketches?', ['Die Kabarettistin nimmt Redewendungen wörtlich.', 'Sie erzählt von einem Unfall.', 'Sie imitiert Politiker.'], 0),
      C('speaker_intention', 'Was kritisiert die Pointe mit den Hosenträgern?', ['Sparen müssen immer nur die Angestellten, nicht der Chef.', 'Hosenträger sind unmodern.', 'Der Chef ist zu dick.'], 0),
      M('listen_match', [['sich ins Zeug legen', 'sich sehr anstrengen'], ['über die Runden kommen', 'mit wenig Geld auskommen'], ['den Gürtel enger schnallen', 'sparen']], { audio: 'Hier müssen Sie sich ins Zeug legen. Bei uns kommt man kaum über die Runden. Wir müssen den Gürtel enger schnallen.' }),
    ],
  },
  5: {
    i: "Idioms of emotion: auf die Palme bringen. // Duygu deyimleri. // Idiomi za emocije.",
    v: [
      w('jemanden auf die Palme bringen', 'phrase', "to drive someone up the wall // birini çileden çıkarmak // izbaciti nekoga iz takta"),
      w('aus der Haut fahren', 'phrase', "to hit the roof // tepesi atmak // pobjesniti|izaći iz kože"),
      w('jemandem auf den Keks gehen', 'phrase', "to get on someone's nerves (colloquial) // birinin sinirine dokunmak // ići nekome na živce (kolokv.)"),
      w('im siebten Himmel sein', 'phrase', "to be on cloud nine // yedinci kat göklerde olmak // biti na sedmom nebu"),
      w('die Nerven verlieren', 'phrase', "to lose one's cool|to lose one's temper // sinirleri bozulmak // izgubiti živce"),
      w('jemandem fällt ein Stein vom Herzen', 'phrase', "a weight falls off someone's mind // içi rahatlamak // pasti kamen sa srca"),
      w('Schmetterlinge im Bauch haben', 'phrase', "to have butterflies in one's stomach (in love) // aşık olup içi kıpır kıpır olmak // imati leptiriće u stomaku"),
    ],
    r: 'die-nase-voll-haben',
    s: [
      s('Als das Ergebnis kam, fiel mir ein Stein vom Herzen.', "When the result came, a weight fell off my mind. // Sonuç gelince içim rahatladı. // Kad je stigao rezultat, pao mi je kamen sa srca.", 'Stein vom Herzen'),
      s('Sein ständiges Zuspätkommen bringt mich auf die Palme.', "His constant lateness drives me up the wall. // Sürekli geç kalması beni çileden çıkarıyor. // Njegovo stalno kašnjenje izbacuje me iz takta.", 'auf die Palme'),
    ],
    x: [
      K('word_categorization', [['Ärger', ['auf die Palme bringen', 'aus der Haut fahren', 'auf den Keks gehen']], ['Freude / Erleichterung', ['im siebten Himmel sein', 'ein Stein fällt vom Herzen', 'Schmetterlinge im Bauch haben']]]),
      C('vocabulary_in_context', 'Nach der bestandenen Prüfung ___ ihm ein Stein vom Herzen.', ['fiel', 'lag', 'brach'], 0),
      P('answer_spoken_question', { q: 'Was bringt Sie auf die Palme – und wann waren Sie zuletzt im siebten Himmel? Erzählen Sie kurz, mit mindestens drei Redewendungen.', model: 'Ehrlich gesagt bringen mich Leute auf die Palme, die im Zug laut telefonieren. Da könnte ich aus der Haut fahren! Im siebten Himmel war ich zuletzt, als meine Schwester ihr Baby bekommen hat. Vorher waren wir alle ziemlich nervös, und als die Nachricht kam, dass alles gut gegangen war, ist uns allen ein Stein vom Herzen gefallen.' }),
    ],
  },
  6: {
    i: "Twin formulas: mit Kind und Kegel, kurz und bündig, ab und zu. // İkilemeler. // Parni izrazi.",
    g: ['de-g-phraseology', "Twin formulas (Paarformeln) are fixed pairs, often alliterating or rhyming: Hab und Gut, klipp und klar, gang und gäbe. // İkilemeler sabit çiftlerdir. // Parni izrazi su fiksni parovi.",
      [['In vielen Firmen ist Homeoffice inzwischen gang und gäbe.', "In many companies working from home is now common practice. // Birçok şirkette evden çalışmak artık olağan. // U mnogim firmama rad od kuće je sada uobičajen."]]],
    v: [w('mit Kind und Kegel', 'phrase', "with the whole family // çoluk çocuk // sa svom porodicom"), w('kurz und bündig', 'phrase', "brief and to the point // kısa ve öz // kratko i jasno"), w('klipp und klar', 'phrase', "plainly, clearly // açık açık // jasno i glasno"), w('gang und gäbe', 'phrase', "common practice // olağan, yaygın // uobičajeno"), w('Hab und Gut', 'phrase', "all one's belongings // bütün varlığı // sav imetak"), w('mit Ach und Krach', 'phrase', "by the skin of one's teeth // güç bela // jedva|s mukom")],
    r: 'ab-und-zu',
    x: [
      Z('multiple_blanks', 'Er hat die Prüfung mit Ach und ___ bestanden. Sie hat ihm ___ und klar gesagt, dass sie enttäuscht ist.', [['Krach', ['Krach', 'Weh', 'Mühe']], ['klipp', ['klipp', 'kurz', 'knapp']]]),
      M('word_matching', [['mit Kind und Kegel', 'mit der ganzen Familie'], ['Hab und Gut', 'der ganze Besitz'], ['mit Ach und Krach', 'gerade noch, mit großer Mühe'], ['kurz und bündig', 'knapp und präzise']]),
      C('scenario_decision', 'Nach einem Hochwasser haben viele Familien alles verloren. Welche Formulierung passt?', ['Sie haben ihr ganzes Hab und Gut verloren.', 'Sie haben mit Kind und Kegel verloren.', 'Sie haben es kurz und bündig verloren.'], 0),
    ],
  },
  7: {
    i: "Dialogue: Wer A sagt, muss auch B sagen – speaking in proverbs. // Diyalog: atasözleriyle konuşmak. // Dijalog: govoriti u poslovicama.",
    v: [w('Wer A sagt, muss auch B sagen.', 'phrase', "In for a penny, in for a pound. // Bir işe başlayan onu bitirmeli. // Ko kaže A, mora reći i B.", { id: 'wer-a-sagt-muss-auch-b-sagen' }), w('Aller Anfang ist schwer.', 'phrase', "Every beginning is hard. // Her başlangıç zordur. // Svaki početak je težak.", { id: 'aller-anfang-ist-schwer' }), w('Übung macht den Meister.', 'phrase', "Practice makes perfect. // İşleye işleye demir ışıldar. // Vježba čini majstora.", { id: 'uebung-macht-den-meister' }), w('Morgenstund hat Gold im Mund.', 'phrase', "The early bird catches the worm. // Erken kalkan yol alır. // Ko rano rani, dvije sreće grabi.", { id: 'morgenstund-hat-gold-im-mund' })],
    d: dl("Wer A sagt … // Bir işe başlayan … // Ko kaže A …", "Lena regrets signing up for a half-marathon; her flatmate Tarik answers with proverbs. // Lena yarı maratona kaydolduğuna pişman; ev arkadaşı Tarik atasözleriyle cevap veriyor. // Lena žali što se prijavila za polumaraton; cimer Tarik odgovara poslovicama.", [
      ['Lena', 'Warum habe ich mich bloß für diesen Halbmarathon angemeldet? Ich schaffe ja kaum fünf Kilometer.', "Why on earth did I sign up for this half-marathon? I can barely manage five kilometres. // Bu yarı maratona neden kaydoldum ki? Beş kilometreyi zor koşuyorum. // Zašto sam se uopće prijavila na ovaj polumaraton? Jedva pretrčim pet kilometara."],
      ['Tarik', 'Tja, aller Anfang ist schwer. Du hast doch noch drei Monate.', "Well, every beginning is hard. You've still got three months. // Eh, her başlangıç zordur. Daha üç ayın var. // Pa, svaki početak je težak. Imaš još tri mjeseca."],
      ['Lena', 'Ich überlege, ob ich mich wieder abmelde. Die Startgebühr ist eh schon weg.', "I'm thinking about withdrawing. The entry fee is gone anyway. // Kaydımı sildirmeyi düşünüyorum. Katılım ücreti zaten gitti. // Razmišljam da se odjavim. Startnina je ionako otišla."],
      ['Tarik', 'Nix da. Wer A sagt, muss auch B sagen. Du hast es allen erzählt!', "No way. In for a penny, in for a pound. You told everyone! // Olmaz öyle şey. Bir işe başlayan bitirmeli. Herkese anlattın! // Nema šanse. Ko kaže A, mora reći i B. Svima si ispričala!"],
      ['Lena', 'Na gut. Aber nur, wenn du morgens mitläufst. Um sechs.', "All right. But only if you run with me in the mornings. At six. // Peki. Ama sadece sabahları benimle koşarsan. Saat altıda. // Dobro. Ali samo ako trčiš sa mnom ujutro. U šest."],
      ['Tarik', 'Um sechs? … Okay. Morgenstund hat Gold im Mund – sagt man jedenfalls.', "At six? … OK. The early bird catches the worm – or so they say. // Altıda mı? … Tamam. Erken kalkan yol alır – öyle derler en azından. // U šest? … Dobro. Ko rano rani, dvije sreće grabi – bar tako kažu."],
    ]),
    x: [
      C('dialogue_completion', 'Lena nach vier Wochen: „Heute bin ich zehn Kilometer gelaufen!“ – Tarik: „Siehst du, ___“', ['Übung macht den Meister.', 'Aller Anfang ist leicht.', 'Wer A sagt, muss auch B sagen.'], 0),
      C('appropriate_response', 'Eine Freundin hat einen schweren ersten Tag im neuen Job. Welches Sprichwort passt?', ['Aller Anfang ist schwer.', 'Morgenstund hat Gold im Mund.', 'Übung macht den Meister.'], 0),
      R('free_conversation', "React to a friend's situations with fitting proverbs or idioms. // Bir arkadaşın durumlarına uygun atasözleriyle tepki verin. // Reagujte na situacije prijatelja odgovarajućim poslovicama.", [
        ['Freund', 'Ich hab mit Spanisch angefangen, aber die Verben machen mich fertig.', "I started Spanish, but the verbs are killing me. // İspanyolcaya başladım ama fiiller beni mahvediyor. // Počeo sam španski, ali glagoli me ubijaju."],
        LT(['Aller Anfang ist schwer – und Übung macht den Meister. Bleib dran!', 'Morgenstund hat Gold im Mund.', 'Mit Kind und Kegel.'], 0),
        ['Freund', 'Und jetzt hab ich auch noch versprochen, im Sommer nach Madrid zu fahren …', "And now I've also promised to go to Madrid in summer … // Bir de yazın Madrid'e gitmeye söz verdim … // A sad sam još obećao da ću ljeti ići u Madrid …"],
        LT(['Na dann: Wer A sagt, muss auch B sagen!', 'Da hast du Schwein gehabt.', 'Hab und Gut.'], 0),
      ]),
    ],
  },
  8: {
    i: "Culture: proverbs compared in German, English, Turkish and Bosnian. // Kültür: Dört dilde atasözleri. // Kultura: poslovice na četiri jezika.",
    c: "Many proverbs travel across languages via shared sources (Latin, the Bible, Aesop) – but the images often differ: German 'Schwein haben' vs. English 'to be lucky'. // Birçok atasözü ortak kaynaklar aracılığıyla diller arasında dolaşır. // Mnoge poslovice putuju kroz jezike preko zajedničkih izvora.",
    v: [n('Entsprechung', 'f', 'die Entsprechungen', "equivalent // karşılık // ekvivalent|pandan"), w('sinngemäß', 'adverb', "in essence, loosely // anlamca // po smislu")],
    r: 'sprichwort redewendung bildhaft',
    rd: rd('Sprichwörter in vier Sprachen', 'culture', `
Wer Sprichwörter vergleicht, entdeckt Überraschendes. Manche sind in vielen europäischen Sprachen fast wörtlich gleich, weil sie auf gemeinsame Quellen zurückgehen – etwa die Bibel, antike Autoren oder mittelalterliche Spruchsammlungen. „Ein Unglück kommt selten allein“ findet man in ähnlicher Form in vielen Sprachen.

Häufiger aber ist die Botschaft gleich und das Bild verschieden. Wer im Deutschen sagt „Morgenstund hat Gold im Mund“, meint dasselbe wie die englische Wendung vom frühen Vogel, der den Wurm fängt. Im Bosnischen grabscht, wer früh aufsteht, gleich zwei Glücksfälle: „Ko rano rani, dvije sreće grabi.“ Im Türkischen heißt es knapp: „Erken kalkan yol alır“ – wer früh aufsteht, kommt voran.

Auch Tiere werden unterschiedlich eingesetzt. Wer im Deutschen Glück hat, „hat Schwein“ – ein Bild, das vermutlich auf die Zeit zurückgeht, als ein Schwein großen Wert bedeutete. Im Englischen und Bosnischen ist das Schwein dagegen kein Glückssymbol. Und während man im Deutschen „die Katze im Sack“ kauft, kauft man im Englischen traditionell „a pig in a poke“ – also ein Schwein im Beutel. Hier sollte man allerdings vorsichtig sein: Nicht jede vermutete Entsprechung existiert wirklich, und im Zweifel lohnt sich ein Blick ins Wörterbuch.

Für Lernende heißt das: Sprichwörter nie einfach Wort für Wort übersetzen. Besser ist es, sinngemäß zu übertragen und im Zweifel nachzufragen. Und es lohnt sich, die eigenen Lieblingssprichwörter einmal zu erklären – das führt oft zu den schönsten Gesprächen über Kultur.`,
      [['zurückgehen auf', "to go back to, originate in // -e dayanmak // potjecati od"], ['grabschen', "to grab (colloquial) // kapmak // zgrabiti"], ['übertragen', "to translate, transfer // aktarmak // prenijeti|prevesti"]],
      [
        q('main_idea', 'Was ist die Hauptaussage?', ['Viele Sprichwörter haben dieselbe Botschaft, aber verschiedene Bilder; man sollte sie sinngemäß übertragen.', 'Alle Sprachen haben genau dieselben Sprichwörter.', 'Sprichwörter sind nur im Deutschen interessant.'], 0),
        q('specific_information', 'Was bedeutet „Schwein haben“?', ['Glück haben', 'schmutzig sein', 'viel essen'], 0),
        TF('Der Text empfiehlt, Sprichwörter Wort für Wort zu übersetzen.', false),
      ]),
    x: [
      W('description', "Choose a proverb from your language and explain it to German speakers (80–100 words): literal meaning, actual meaning, German equivalent (if any), a situation where you would use it. // Kendi dilinizden bir atasözünü Almanca konuşanlara açıklayın (80–100 sözcük). // Objasnite poslovicu iz svog jezika govornicima njemačkog (80–100 riječi).", 80, 100, ['clarity', 'vocabulary', 'task'],
        'Im Bosnischen sagt man: „Ko rano rani, dvije sreće grabi.“ Wörtlich heißt das: Wer früh aufsteht, greift sich zwei Glücksfälle. Gemeint ist, dass sich Fleiß und frühes Aufstehen lohnen. Die deutsche Entsprechung ist „Morgenstund hat Gold im Mund“, auch wenn das Bild ein anderes ist. Meine Großmutter hat den Satz immer gesagt, wenn wir in den Ferien bis Mittag schlafen wollten. Heute benutze ich ihn eher ironisch – zum Beispiel, wenn ich um sieben Uhr morgens schon im Stau stehe.',
        ["literal + actual meaning // harfî + gerçek anlam // doslovno + stvarno značenje", "German equivalent // Almanca karşılık // njemački pandan", "personal example // kişisel örnek // lični primjer"]),
    ],
  },
  9: {
    i: "Writing: a witty column with idioms. // Yazma: deyimlerle esprili bir köşe yazısı. // Pisanje: duhovita kolumna s idiomima.",
    g: ['de-g-phraseology', "Columns modify idioms deliberately (Da liegt der Hase im Homeoffice) – but only if the reader can recognise the original. // Köşe yazıları deyimleri bilerek değiştirir. // Kolumne namjerno mijenjaju idiome.",
      [['Da liegt der Hund begraben – oder besser: im Körbchen unter dem Schreibtisch.', "That's the crux of the matter – or rather: in the basket under the desk. // İşin aslı bu – ya da daha doğrusu: masanın altındaki sepette. // U tome je zec – ili bolje: pas u korpici ispod stola."]]],
    v: [w('da liegt der Hund begraben', 'phrase', "that's the crux of the matter // işin püf noktası bu // tu leži zec"), n('Kolumnistin', 'f', 'die Kolumnistinnen', "columnist (female) // köşe yazarı (kadın) // kolumnistkinja")],
    r: 'kolumne wortspiel woertlich-nehmen',
    x: [
      W('essay', "Write a short column (180–220 words) on an everyday topic (e.g. working from home, New Year's resolutions, public transport). Use at least six idioms, one twin formula and one deliberately modified idiom. // Gündelik bir konuda kısa bir köşe yazısı yazın (180–220 sözcük); en az altı deyim kullanın. // Napišite kratku kolumnu (180–220 riječi) o svakodnevnoj temi; koristite najmanje šest idioma.", 180, 220, ['vocabulary', 'coherence', 'formality', 'task'],
        'Gute Vorsätze – ein Nachruf\n\nJedes Jahr im Januar lege ich mich mächtig ins Zeug. Ich will mehr Sport treiben, weniger Süßes essen und endlich Geld auf die hohe Kante legen. Kurz und bündig: Ich will ein besserer Mensch werden. Bis zum 15. Januar klappt das auch mit Ach und Krach.\n\nDann kommt der erste Regentag, und mein innerer Schweinehund – der hat übrigens nie Neujahrsvorsätze – übernimmt das Kommando. Die Laufschuhe stehen im Flur und gehen mir langsam auf den Keks, weil sie mich so vorwurfsvoll ansehen. Wer A sagt, muss auch B sagen, flüstert mein Gewissen. Ich antworte: Wer A sagt, kann auch Abendessen sagen.\n\nDa liegt der Hund begraben – oder besser: auf dem Sofa, genau wie ich. Vorsätze scheitern nicht an fehlendem Willen, sondern an fehlenden Gewohnheiten. Das sagen jedenfalls die Ratgeber, die ich mir jedes Jahr kaufe und nie lese.\n\nDieses Jahr beiße ich deshalb in den sauren Apfel und nehme mir nur eine Sache vor: keine Vorsätze mehr. Den halte ich garantiert. Und wenn nicht – aller Anfang ist schwer.',
        ["six idioms // altı deyim // šest idioma", "twin formula // ikileme // parni izraz", "one modified idiom // değiştirilmiş bir deyim // jedan izmijenjeni idiom", "humorous tone // esprili ton // duhovit ton"]),
    ],
  },
  10: {
    i: "Review: idioms and imagery. // Tekrar: deyimler ve imgeler. // Ponavljanje: idiomi i slike.",
    g: ['de-g-verb-prefixes', "Many idioms rely on separable prefixes: jemandem einen Bären aufbinden, sich etwas einbrocken, jemanden abblitzen lassen. // Birçok deyim ayrılabilen öneklere dayanır. // Mnogi idiomi oslanjaju se na odvojive prefikse.",
      [['Das hast du dir selbst eingebrockt – jetzt musst du es auch auslöffeln.', "You got yourself into this – now you have to face the consequences. // Bunu kendin yaptın – şimdi sonuçlarına katlanmalısın. // To si sam sebi zakuhao – sad moraš i pojesti."]]],
    v: [w('sich etwas einbrocken', 'phrase', "to get oneself into a mess // kendi başını belaya sokmak // sam sebi zakuhati"), w('jemanden abblitzen lassen', 'phrase', "to give someone the brush-off // birini geri çevirmek // nekoga odbiti|otkačiti")],
    r: 'ueber-die-runden-kommen den-guertel-enger-schnallen sich-ins-zeug-legen in-den-sauren-apfel-beissen jemandem-einen-baeren-aufbinden auf-dem-holzweg-sein den-nagel-auf-den-kopf-treffen jemanden-auf-die-palme-bringen aus-der-haut-fahren klipp-und-klar gang-und-gaebe mit-ach-und-krach wer-a-sagt-muss-auch-b-sagen da-liegt-der-hund-begraben',
    x: [
      I('grammar_correction', 'Korrigieren Sie: Das hast du dir selbst gebrockt ein.', ['Das hast du dir selbst eingebrockt.']),
      M('word_matching', [['auf dem Holzweg sein', 'sich irren'], ['jemanden abblitzen lassen', 'jemanden abweisen'], ['aus der Haut fahren', 'sehr wütend werden'], ['den Nagel auf den Kopf treffen', 'genau das Richtige sagen']]),
      Z('multiple_blanks', 'Mit seiner Kritik hat er den Nagel auf den ___ getroffen. Trotzdem hat ihn die Chefin ___ lassen.', [['Kopf', ['Kopf', 'Punkt', 'Hut']], ['abblitzen', ['abblitzen', 'aufbinden', 'einbrocken']]]),
      C('scenario_decision', 'Sie schreiben eine formelle Beschwerde an eine Behörde. Welche Formulierung ist angemessen?', ['Die wiederholten Verzögerungen sind für uns nicht mehr hinnehmbar.', 'Ihre Verzögerungen bringen mich auf die Palme.', 'Sie gehen mir echt auf den Keks.'], 0),
    ],
  },
};
