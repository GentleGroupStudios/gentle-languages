const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Talking about language: dialect, mother tongue, multilingualism. // Dil hakkında konuşmak: lehçe, ana dili, çok dillilik. // Govor o jeziku: dijalekt, maternji jezik, višejezičnost.",
    v: [
      n('Mundart', 'f', 'die Mundarten', "dialect (traditional term) // ağız, lehçe // narječje|dijalekt"),
      n('Dialekt', 'm', 'die Dialekte', "dialect // lehçe // dijalekt"),
      n('Hochdeutsch', 'n', '(kein Plural)', "Standard German // standart Almanca // standardni njemački"),
      w('mehrsprachig', 'adjective', "multilingual // çok dilli // višejezičan"),
      n('Herkunftssprache', 'f', 'die Herkunftssprachen', "heritage language // köken dili // jezik porijekla"),
      n('Akzent', 'm', 'die Akzente', "accent // aksan // naglasak|akcenat"),
      n('Sprachgemeinschaft', 'f', 'die Sprachgemeinschaften', "language community // dil topluluğu // jezička zajednica"),
      n('Identität', 'f', 'die Identitäten', "identity // kimlik // identitet"),
      vb('prägen', 'prägt|prägte|hat geprägt', "to shape, to mould // şekillendirmek, iz bırakmak // oblikovati|obilježiti", { id: 'praegen-formen' }),
      n('Sprachwandel', 'm', '(kein Plural)', "language change // dil değişimi // jezička promjena"),
    ],
    r: 'muttersprache mehrsprachigkeit zweisprachig erstsprache zugehoerigkeit',
    s: [
      s('Meine Herkunftssprache ist Bosnisch, aber im Alltag spreche ich meistens Deutsch.', "My heritage language is Bosnian, but in everyday life I mostly speak German. // Köken dilim Boşnakça ama günlük hayatta çoğunlukla Almanca konuşuyorum. // Moj jezik porijekla je bosanski, ali u svakodnevici uglavnom govorim njemački.", 'Herkunftssprache'),
      s('Die Sprache, in der wir aufwachsen, prägt unsere Identität.', "The language we grow up in shapes our identity. // İçinde büyüdüğümüz dil kimliğimizi şekillendirir. // Jezik u kojem odrastamo oblikuje naš identitet.", 'prägt'),
    ],
    x: [
      M('definition_matching', [['die Mundart', 'regionale Sprachform, Dialekt'], ['Hochdeutsch', 'die überregionale Standardsprache'], ['die Herkunftssprache', 'Sprache der Familie, oft neben der Landessprache'], ['der Sprachwandel', 'Veränderung einer Sprache im Lauf der Zeit']]),
      C('vocabulary_in_context', 'Man hört an ihrem ___, dass sie aus Bayern kommt.', ['Akzent', 'Sprachwandel', 'Hochdeutsch'], 0),
      K('word_categorization', [['Person', ['mehrsprachig', 'zweisprachig aufgewachsen']], ['Sprache', ['die Mundart', 'das Hochdeutsch', 'die Herkunftssprache']]]),
      P('answer_spoken_question', { q: 'Welche Sprachen sprechen Sie, und in welchen Situationen benutzen Sie welche Sprache?', model: 'Ich spreche Türkisch, Deutsch und ein bisschen Englisch. Mit meinen Eltern spreche ich Türkisch, bei der Arbeit Deutsch, und Englisch brauche ich vor allem im Urlaub und im Internet.' }, { hint: 'Mit … spreche ich …, bei … // … ile … konuşuyorum // S … govorim …' }),
    ],
  },
  2: {
    i: "Moin, Servus, Grüezi: listening to regional greetings and dialects. // Moin, Servus, Grüezi: bölgesel selamlaşmaları ve lehçeleri dinlemek. // Moin, Servus, Grüezi: slušanje regionalnih pozdrava i dijalekata.",
    v: [
      n('Begrüßungsformel', 'f', 'die Begrüßungsformeln', "greeting formula // selamlama kalıbı // formula pozdrava"),
      w('regional', 'adjective', "regional // bölgesel // regionalan"),
      w('norddeutsch', 'adjective', "northern German // Kuzey Almanya'ya ait // sjevernonjemački"),
      w('süddeutsch', 'adjective', "southern German // Güney Almanya'ya ait // južnonjemački"),
    ],
    r: 'dialekt akzent hochdeutsch',
    d: dl("Moin, Servus, Grüezi // Moin, Servus, Grüezi // Moin, Servus, Grüezi", "A radio programme for language learners: presenter Paula talks to the linguist Dr. Kaya about greetings in German-speaking regions. Persons fictional. // Dil öğrenenler için bir radyo programı: sunucu Paula, dilbilimci Dr. Kaya ile Almanca konuşulan bölgelerdeki selamlaşmalar hakkında konuşuyor. Kişiler kurgusal. // Radio-emisija za učenike jezika: voditeljica Paula razgovara s lingvistom dr. Kayom o pozdravima u njemačkom govornom području. Osobe su izmišljene.", [
      ['Paula', 'Dr. Kaya, wer nach Hamburg zieht, hört plötzlich überall „Moin“. Was heißt das eigentlich?', "Dr Kaya, anyone who moves to Hamburg suddenly hears 'Moin' everywhere. What does it actually mean? // Dr. Kaya, Hamburg'a taşınan biri birden her yerde 'Moin' duyuyor. Bu aslında ne demek? // Dr. Kaya, ko se preseli u Hamburg, odjednom svuda čuje 'Moin'. Šta to zapravo znači?"],
      ['Dr. Kaya', '„Moin“ ist in Norddeutschland ein ganz normaler Gruß – und zwar zu jeder Tageszeit, nicht nur morgens. Manche sagen sogar „Moin moin“, aber das gilt einigen Norddeutschen schon als geschwätzig.', "'Moin' is a completely normal greeting in northern Germany – at any time of day, not just in the morning. Some even say 'Moin moin', but some northern Germans already consider that chatty. // 'Moin' Kuzey Almanya'da tamamen normal bir selam – üstelik günün her saatinde, sadece sabah değil. Bazıları 'Moin moin' bile diyor ama bazı Kuzey Almanlar bunu zaten geveze buluyor. // 'Moin' je u sjevernoj Njemačkoj sasvim normalan pozdrav – i to u svako doba dana, ne samo ujutro. Neki čak kažu 'Moin moin', ali nekim Sjevernjacima je to već preopširno."],
      ['Paula', 'Und im Süden?', "And in the south? // Peki güneyde? // A na jugu?"],
      ['Dr. Kaya', 'In Bayern und Österreich hört man oft „Servus“ – das kann „Hallo“ und „Tschüss“ bedeuten. Formeller ist „Grüß Gott“. In der Deutschschweiz sagt man „Grüezi“, wenn man jemanden siezt, und „Hoi“ oder „Sali“ unter Freunden.', "In Bavaria and Austria you often hear 'Servus' – it can mean 'hello' and 'bye'. More formal is 'Grüß Gott'. In German-speaking Switzerland people say 'Grüezi' to someone they address formally, and 'Hoi' or 'Sali' among friends. // Bavyera ve Avusturya'da sık sık 'Servus' duyulur – hem 'merhaba' hem 'hoşça kal' anlamına gelebilir. Daha resmîsi 'Grüß Gott'. Almanca konuşulan İsviçre'de birine 'Sie' diye hitap ederken 'Grüezi', arkadaşlar arasında 'Hoi' veya 'Sali' denir. // U Bavarskoj i Austriji često se čuje 'Servus' – to može značiti 'zdravo' i 'ćao'. Formalnije je 'Grüß Gott'. U njemačkom dijelu Švicarske kaže se 'Grüezi' kad nekome persirate, a 'Hoi' ili 'Sali' među prijateljima."],
      ['Paula', 'Sollten Lernende diese Grüße benutzen?', "Should learners use these greetings? // Dil öğrenenler bu selamları kullanmalı mı? // Trebaju li učenici koristiti ove pozdrave?"],
      ['Dr. Kaya', 'Gern! Regionale Grüße wirken meistens sympathisch. Bei Dialekten selbst würde ich vorsichtiger sein: Verstehen sollte man sie mit der Zeit, aber sprechen muss man sie nicht. Und Hochdeutsch versteht man überall.', "Sure! Regional greetings usually come across as likeable. With dialects themselves I'd be more careful: you should understand them over time, but you don't have to speak them. And Standard German is understood everywhere. // Tabii! Bölgesel selamlar çoğunlukla sempatik gelir. Lehçelerin kendisinde daha dikkatli olurdum: Zamanla anlamak gerekir ama konuşmak şart değil. Standart Almanca da her yerde anlaşılır. // Rado! Regionalni pozdravi uglavnom djeluju simpatično. Kod samih dijalekata bio bih oprezniji: razumjeti ih treba s vremenom, ali govoriti ih ne morate. A standardni njemački se razumije svuda."],
    ]),
    x: [
      M('listen_match', [['Moin', 'Norddeutschland, zu jeder Tageszeit'], ['Servus', 'Bayern und Österreich, Hallo und Tschüss'], ['Grüezi', 'Deutschschweiz, formell (Sie)'], ['Grüß Gott', 'Süddeutschland und Österreich, eher formell']]),
      C('dialogue_comprehension', 'Wann sagt man in Norddeutschland „Moin“?', ['zu jeder Tageszeit', 'nur morgens', 'nur abends'], 0),
      C('speaker_intention', 'Was rät Dr. Kaya Lernenden bei Dialekten?', ['sie mit der Zeit verstehen, aber nicht unbedingt sprechen', 'sofort einen Dialekt lernen', 'Dialekte ignorieren'], 0),
      C('listen_select', 'Was sagt man in der Deutschschweiz unter Freunden?', ['Hoi oder Sali', 'Grüezi', 'Moin moin'], 0),
    ],
  },
  3: {
    i: "What goes first? Emphasis through the Vorfeld. // Önce ne gelir? Ön alan ile vurgu. // Šta ide prvo? Naglašavanje preko predpolja.",
    g: ['de-g-vorfeld-emphasis', "Any single element can go in position 1 to emphasise it or link to the previous sentence; the verb stays in position 2: Diesen Film habe ich nie verstanden. Nie habe ich so gelacht. // Vurgu için herhangi bir öğe 1. konuma gelebilir; fiil 2. konumda kalır. // Svaki element može doći na prvo mjesto radi naglaska; glagol ostaje drugi.",
      [['Schwäbisch habe ich erst in Stuttgart richtig verstanden.', "Swabian I only really understood in Stuttgart. // Şvabcayı ancak Stuttgart'ta gerçekten anladım. // Švapski sam tek u Stuttgartu stvarno razumio."]]],
    v: [
      n('Vorfeld', 'n', '(kein Plural)', "prefield (position 1 in the sentence) // ön alan (cümlede 1. konum) // predpolje (prvo mjesto u rečenici)"),
      vb('hervorheben', 'hebt hervor|hob hervor|hat hervorgehoben', "to emphasise, to highlight // vurgulamak // istaknuti"),
    ],
    r: 'dialekt hochdeutsch akzent',
    s: [
      s('Gerade diesen Akzent mögen viele besonders gern.', "It's precisely this accent that many people especially like. // Birçok kişi özellikle tam da bu aksanı seviyor. // Upravo ovaj akcenat mnogi posebno vole.", 'Gerade diesen Akzent'),
    ],
    x: [
      I('sentence_transformation', 'Heben Sie „im Urlaub“ hervor: Ich habe den Dialekt im Urlaub gelernt.', ['Im Urlaub habe ich den Dialekt gelernt.']),
      I('sentence_transformation', 'Heben Sie „nie“ hervor: Ich habe so viele Dialekte nie gehört.', ['Nie habe ich so viele Dialekte gehört.']),
      O('word_ordering', 'Betonen Sie das Objekt.', 'Dieses Wort || habe || ich || noch nie || gehört'),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Seit drei Jahren lerne ich Deutsch.', 'Seit drei Jahren ich lerne Deutsch.', 'Seit drei Jahren Deutsch lerne ich.'], 0),
      C('mc_comprehension', 'Was wird in „Den Dialekt verstehe ich, die Leute nicht immer.“ betont?', ['der Kontrast zwischen Dialekt und Leuten', 'die Zeit', 'der Sprecher'], 0),
    ],
  },
  4: {
    i: "Gender-inclusive language – yes or no? A debate overview. // Cinsiyet kapsayıcı dil – evet mi hayır mı? Bir tartışma özeti. // Rodno osjetljiv jezik – da ili ne? Pregled debate.",
    v: [
      vb('gendern', 'gendert|genderte|hat gegendert', "to use gender-inclusive language // cinsiyet kapsayıcı dil kullanmak // koristiti rodno osjetljiv jezik"),
      n('Gendersternchen', 'n', 'die Gendersternchen', "gender asterisk (Lehrer*innen) // cinsiyet yıldızı // rodna zvjezdica"),
      w('geschlechtergerecht', 'adjective', "gender-fair // cinsiyete duyarlı|cinsiyet açısından adil // rodno pravedan"),
      n('Paarform', 'f', 'die Paarformen', "pair form (Lehrerinnen und Lehrer) // çift biçim // dvojni oblik"),
      w('generisch', 'adjective', "generic // genel // generički"),
      n('Lesbarkeit', 'f', '(kein Plural)', "readability // okunabilirlik // čitljivost"),
    ],
    r: 'identitaet sprachwandel',
    rd: rd('Gendern – ja oder nein?', 'article', `
Kaum ein sprachliches Thema wird im deutschsprachigen Raum so leidenschaftlich diskutiert wie das „Gendern“. Gemeint sind Formen, mit denen Sprache alle Geschlechter sichtbar machen soll.

Traditionell wurde oft das sogenannte generische Maskulinum verwendet: „die Lehrer“ für eine gemischte Gruppe. Befürworter geschlechtergerechter Sprache argumentieren, dass dabei vor allem an Männer gedacht wird. Sie verwenden stattdessen Paarformen („Lehrerinnen und Lehrer“), neutrale Formen („Lehrkräfte“, „Studierende“) oder Zeichen wie das Gendersternchen („Lehrer*innen“) oder den Doppelpunkt („Lehrer:innen“). Die Zeichen sollen auch Menschen einschließen, die sich weder als Mann noch als Frau verstehen.

Kritiker halten dagegen, dass Sonderzeichen die Lesbarkeit verschlechtern, vor allem für Menschen mit Leseschwierigkeiten und für Deutschlernende. Manche empfinden die Formen auch als von oben verordnet. Der Rat für deutsche Rechtschreibung, der über die amtliche Rechtschreibung wacht, hat Zeichen wie das Sternchen bisher nicht in das amtliche Regelwerk aufgenommen. In einigen Bundesländern wurde ihre Verwendung in Schulen oder Behörden ausdrücklich untersagt, während andere Institutionen sie empfehlen.

Im Alltag zeigt sich ein gemischtes Bild: Viele Medien, Universitäten und Unternehmen verwenden Paarformen oder neutrale Formulierungen, die von den meisten akzeptiert werden. Sonderzeichen sind dagegen umstrittener. Für Lernende ist es sinnvoll, die verschiedenen Formen zu erkennen – und in eigenen Texten sich an die Regeln der jeweiligen Institution zu halten.`,
      [['leidenschaftlich', "passionately // tutkuyla // strastveno"], ['einschließen', "to include // kapsamak // uključiti"], ['verordnen', "to decree, to prescribe // emretmek, dayatmak // propisati|nametnuti"], ['das Regelwerk', "set of rules // kurallar bütünü // pravilnik"], ['ausdrücklich', "explicitly // açıkça // izričito"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['verschiedene Formen des Genderns und die Argumente dafür und dagegen', 'die Geschichte der Rechtschreibung', 'wie man Lehrer wird'], 0),
        q('specific_information', 'Was hat der Rat für deutsche Rechtschreibung laut Text gemacht?', ['Er hat Zeichen wie das Sternchen bisher nicht in das amtliche Regelwerk aufgenommen.', 'Er hat das Gendersternchen vorgeschrieben.', 'Er hat das generische Maskulinum verboten.'], 0),
        q('mc_comprehension', 'Welches Argument nennen Kritiker?', ['Sonderzeichen verschlechtern die Lesbarkeit.', 'Paarformen sind zu kurz.', 'Niemand liest Texte.'], 0),
        TF('Laut Text sind Paarformen und neutrale Formen weniger umstritten als Sonderzeichen.', true),
        q('contextual_vocabulary', '„von oben verordnet“ bedeutet:', ['von Autoritäten vorgeschrieben, ohne die Menschen zu fragen', 'auf der oberen Seite geschrieben', 'freiwillig gewählt'], 0),
      ]),
    x: [
      K('word_categorization', [['Paarform', ['Lehrerinnen und Lehrer', 'Bürgerinnen und Bürger']], ['neutrale Form', ['Lehrkräfte', 'Studierende', 'Mitarbeitende']], ['Sonderzeichen', ['Lehrer*innen', 'Lehrer:innen']]]),
      P('answer_spoken_question', { q: 'Wie wird in Ihrer Muttersprache mit Geschlecht in der Sprache umgegangen? Gibt es ähnliche Diskussionen?', model: 'Im Türkischen gibt es kein grammatisches Geschlecht, deshalb ist die Diskussion ganz anders. Bei Berufsbezeichnungen spielt das Geschlecht kaum eine Rolle. Im Deutschen finde ich neutrale Formen wie „Studierende“ am einfachsten.' }, { hint: 'In meiner Sprache … / Im Deutschen finde ich … // Benim dilimde … // U mom jeziku …' }),
    ],
  },
  5: {
    i: "Contrast and focus: Das Buch hat er gelesen, den Film nicht. // Karşıtlık ve odak. // Kontrast i fokus.",
    g: ['de-g-vorfeld-emphasis', "For contrast, put the contrasted element first and add the second part with nicht / aber: Das Buch hat er gelesen, den Film nicht. Verstehen kann ich es, schreiben nicht. // Karşıtlık için karşılaştırılan öğeyi başa koyun. // Za kontrast stavite element koji se poredi na početak.",
      [['Gelesen habe ich den Text, verstanden habe ich ihn nicht.', "I did read the text, but I didn't understand it. // Metni okudum ama anlamadım. // Pročitati sam pročitao tekst, ali ga nisam razumio."]]],
    v: [
      n('Kontrast', 'm', 'die Kontraste', "contrast // karşıtlık // kontrast"),
      n('Satzakzent', 'm', 'die Satzakzente', "sentence stress // cümle vurgusu // rečenični naglasak"),
    ],
    r: 'vorfeld hervorheben',
    s: [
      s('Plattdeutsch verstehe ich ein bisschen, Bairisch fast gar nicht.', "I understand a bit of Low German, Bavarian almost not at all. // Aşağı Almancayı biraz anlıyorum, Bavyeracayı neredeyse hiç. // Donjonjemački razumijem malo, bavarski skoro nikako.", 'Plattdeutsch'),
    ],
    x: [
      I('sentence_transformation', 'Bilden Sie einen Kontrastsatz: Er spricht Englisch gut. Er spricht Französisch kaum. (Beginnen Sie mit „Englisch“)', ['Englisch spricht er gut, Französisch kaum.']),
      I('sentence_transformation', 'Kontrast mit Infinitiv: Ich kann Dialekt verstehen, aber nicht sprechen. (Beginnen Sie mit „Verstehen“)', ['Verstehen kann ich Dialekt, sprechen nicht.', 'Verstehen kann ich Dialekt, aber nicht sprechen.', 'Verstehen kann ich den Dialekt, sprechen nicht.']),
      O('word_ordering', 'Bilden Sie einen Kontrastsatz.', 'Den Film || hat || sie || gesehen || , || das Buch || nicht'),
      P('pronunciation', { text: 'Das Buch hat er gelesen, den Film nicht.' }, { hint: 'Stress both contrast words: das BUCH … den FILM. // İki karşıt sözcüğü vurgulayın: das BUCH … den FILM. // Naglasite obje kontrastne riječi: das BUCH … den FILM.' }),
    ],
  },
  6: {
    i: "Which language do you dream in? A conversation about multilingual life. // Hangi dilde rüya görüyorsun? Çok dilli yaşam üzerine bir sohbet. // Na kojem jeziku sanjaš? Razgovor o višejezičnom životu.",
    v: [
      vb('wechseln', 'wechselt|wechselte|hat gewechselt', "to switch, to change // değiştirmek, geçmek // mijenjati|prebaciti se", { id: 'wechseln-sprache' }),
      w('zwischen den Sprachen', 'phrase', "between languages // diller arasında // između jezika"),
      w('zerrissen', 'adjective', "torn // arada kalmış, parçalanmış // rastrzan"),
    ],
    r: 'heimat mehrsprachig herkunftssprache identitaet zugehoerigkeit',
    d: dl("In welcher Sprache träumst du? // Hangi dilde rüya görüyorsun? // Na kojem jeziku sanjaš?", "Two friends, Dženana (grew up in Vienna with Bosnian parents) and Lukas (from Munich), at a café. // İki arkadaş, Dženana (Viyana'da Boşnak bir ailede büyüdü) ve Lukas (Münihli), bir kafede. // Dvoje prijatelja, Dženana (odrasla u Beču s roditeljima iz BiH) i Lukas (iz Minhena), u kafiću.", [
      ['Lukas', 'Darf ich dich was fragen? In welcher Sprache träumst du eigentlich?', "Can I ask you something? Which language do you actually dream in? // Sana bir şey sorabilir miyim? Aslında hangi dilde rüya görüyorsun? // Smijem li te nešto pitati? Na kojem jeziku zapravo sanjaš?"],
      ['Dženana', 'Das hängt davon ab, wovon ich träume. Von meiner Oma träume ich auf Bosnisch, von der Arbeit auf Deutsch – manchmal mischt sich beides im selben Traum.', "That depends on what I'm dreaming about. About my grandma I dream in Bosnian, about work in German – sometimes the two mix in the same dream. // Neyle ilgili rüya gördüğüme bağlı. Büyükannemle ilgili rüyaları Boşnakça, işle ilgili olanları Almanca görüyorum – bazen ikisi aynı rüyada karışıyor. // Zavisi o čemu sanjam. O nani sanjam na bosanskom, o poslu na njemačkom – ponekad se oboje pomiješa u istom snu."],
      ['Lukas', 'Und beim Reden? Wechselst du auch mitten im Satz?', "And when you talk? Do you also switch in the middle of a sentence? // Peki konuşurken? Cümlenin ortasında da dil değiştiriyor musun? // A kad pričaš? Prebacuješ li se i usred rečenice?"],
      ['Dženana', 'Mit meiner Schwester ständig. Bestimmte Wörter gibt es eben nur in einer Sprache richtig. „Merak“ zum Beispiel – das ist so eine Mischung aus Lust, Freude und Neugier. Dafür habe ich auf Deutsch kein Wort.', "With my sister all the time. Certain words only really exist in one language. 'Merak', for example – that's a mix of desire, pleasure and curiosity. I don't have a word for it in German. // Kız kardeşimle sürekli. Bazı sözcükler gerçekten sadece bir dilde var. Mesela 'merak' – istek, keyif ve merakın bir karışımı gibi. Almancada buna karşılık gelen bir sözcüğüm yok. // Sa sestrom stalno. Određene riječi jednostavno postoje kako treba samo u jednom jeziku. 'Merak', na primjer – to je mješavina želje, užitka i radoznalosti. Za to na njemačkom nemam riječ."],
      ['Lukas', 'Fühlst du dich manchmal zerrissen zwischen den Sprachen?', "Do you sometimes feel torn between the languages? // Bazen diller arasında arada kalmış hissediyor musun? // Osjećaš li se ponekad rastrzano između jezika?"],
      ['Dženana', 'Früher schon. In Bosnien war ich „die aus Wien“, in Wien „die Ausländerin“. Heute sehe ich das anders: Zwei Sprachen heißen für mich nicht halbe Heimat, sondern doppelte.', "I used to. In Bosnia I was 'the one from Vienna', in Vienna 'the foreigner'. Today I see it differently: for me two languages don't mean half a home, but a double one. // Eskiden evet. Bosna'da 'Viyanalı olan', Viyana'da 'yabancı' idim. Bugün farklı görüyorum: İki dil benim için yarım değil, iki kat memleket demek. // Ranije jesam. U Bosni sam bila 'ona iz Beča', u Beču 'strankinja'. Danas to vidim drugačije: dva jezika za mene ne znače pola domovine, nego duplu."],
      ['Lukas', 'Schön gesagt. Ich hab nur Bairisch und Hochdeutsch – und selbst da merke ich, dass ich je nach Sprache ein bisschen anders bin.', "Nicely put. I've only got Bavarian and Standard German – and even there I notice I'm a bit different depending on the language. // Güzel söyledin. Bende sadece Bavyeraca ve standart Almanca var – ve orada bile dile göre biraz farklı olduğumu fark ediyorum. // Lijepo rečeno. Ja imam samo bavarski i standardni njemački – i čak tu primjećujem da sam malo drugačiji zavisno od jezika."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wovon hängt es ab, in welcher Sprache Dženana träumt?', ['vom Thema des Traums', 'vom Wochentag', 'vom Wetter'], 0),
      C('speaker_intention', 'Was meint Dženana mit „nicht halbe Heimat, sondern doppelte“?', ['Zweisprachigkeit ist für sie heute eine Bereicherung.', 'Sie hat zwei Wohnungen.', 'Sie fühlt sich nirgends zu Hause.'], 0),
      C('true_false', 'Lukas spricht nur eine Sprachform.', ['richtig', 'falsch'], 1),
      Z('listen_complete', 'Zwei Sprachen heißen für mich nicht halbe Heimat, sondern ___.', [['doppelte', ['doppelte', 'zweite', 'keine']]]),
    ],
  },
  7: {
    i: "Denglish and youth language: anglicisms and new words. // Denglisch ve gençlik dili: İngilizce kökenli sözcükler ve yeni sözcükler. // Denglish i jezik mladih: anglicizmi i nove riječi.",
    v: [
      n('Anglizismus', 'm', 'die Anglizismen', "anglicism // İngilizce kökenli sözcük // anglicizam"),
      n('Denglisch', 'n', '(kein Plural)', "Denglish (German mixed with English) // Almanca-İngilizce karışımı // mješavina njemačkog i engleskog"),
      n('Jugendsprache', 'f', '(kein Plural)', "youth language, slang // gençlik dili // jezik mladih"),
      n('Scheinanglizismus', 'm', 'die Scheinanglizismen', "pseudo-anglicism // sahte İngilizce sözcük // pseudoanglicizam"),
      n('Lehnwort', 'n', 'die Lehnwörter', "loanword // alıntı sözcük // posuđenica"),
      w('cringe', 'adjective', "cringeworthy, embarrassing (youth slang) // utandırıcı (argo) // neugodno|sramotno (sleng)"),
    ],
    r: 'sprachwandel',
    s: [
      s('„Handy“ ist ein Scheinanglizismus – auf Englisch sagt man „mobile phone“ oder „cell phone“.', "'Handy' is a pseudo-anglicism – in English you say 'mobile phone' or 'cell phone'. // 'Handy' sahte bir İngilizce sözcük – İngilizcede 'mobile phone' veya 'cell phone' denir. // 'Handy' je pseudoanglicizam – na engleskom se kaže 'mobile phone' ili 'cell phone'.", 'Scheinanglizismus'),
      s('Viele Wörter der Jugendsprache sind nach wenigen Jahren schon wieder verschwunden.', "Many words of youth language disappear again after just a few years. // Gençlik dilinin birçok sözcüğü birkaç yıl içinde yeniden kayboluyor. // Mnoge riječi jezika mladih nakon nekoliko godina ponovo nestanu.", 'Jugendsprache'),
    ],
    x: [
      M('word_matching', [['das Handy', 'mobile phone'], ['der Beamer', 'projector'], ['das Public Viewing', 'öffentliches Fußballschauen (im Englischen andere Bedeutung)'], ['der Oldtimer', 'classic car']]),
      K('word_categorization', [['echter Anglizismus', ['das Meeting', 'der Laptop', 'das Feedback']], ['Scheinanglizismus', ['das Handy', 'der Beamer', 'der Oldtimer']]]),
      C('vocabulary_in_context', 'Mein Vater tanzt auf der Party – voll ___!', ['cringe', 'generisch', 'regional'], 0),
      P('answer_spoken_question', { q: 'Welche Wörter aus dem Englischen benutzen Sie im Alltag – auf Deutsch oder in Ihrer Muttersprache? Stört Sie das oder finden Sie es normal?', model: 'Ich sage oft „Meeting“, „Deadline“ und „Feedback“, auch auf Bosnisch. Mich stört das nicht, weil Sprachen sich immer verändert haben. Aber wenn es deutsche Wörter gibt, die alle verstehen, benutze ich lieber die.' }, { hint: 'Ich benutze oft … / Mich stört das (nicht), weil … // Sık sık … kullanırım // Često koristim …' }),
    ],
  },
  8: {
    i: "Pluricentric German: Standard German in Germany, Austria and Switzerland. // Çok merkezli Almanca: Almanya, Avusturya ve İsviçre'de standart Almanca. // Pluricentrični njemački: standardni jezik u Njemačkoj, Austriji i Švicarskoj.",
    v: [
      w('plurizentrisch', 'adjective', "pluricentric // çok merkezli // pluricentričan"),
      n('Helvetismus', 'm', 'die Helvetismen', "Swiss German expression in standard language // İsviçre'ye özgü ifade // helvetizam"),
      n('Austriazismus', 'm', 'die Austriazismen', "Austrian expression // Avusturya'ya özgü ifade // austrijacizam"),
      n('Varietät', 'f', 'die Varietäten', "variety (of a language) // dil çeşidi // varijetet"),
      n('Schweizerdeutsch', 'n', '(kein Plural)', "Swiss German (dialects) // İsviçre Almancası (lehçeler) // švicarski njemački"),
      w('gleichwertig', 'adjective', "of equal value // eşdeğer // ravnopravan"),
    ],
    r: 'hochdeutsch dialekt identitaet',
    rd: rd('Plurizentrisches Deutsch', 'culture', `
Wer Deutsch lernt, lernt oft das Deutsch, das in Deutschland gesprochen wird. Doch Deutsch ist eine plurizentrische Sprache: Es gibt mehrere gleichwertige Standardvarietäten, vor allem in Deutschland, Österreich und der Schweiz. Österreichisches Standarddeutsch ist also kein „Dialekt“, sondern korrektes Hochdeutsch – nur eben in seiner österreichischen Form.

Die Unterschiede betreffen vor allem den Wortschatz. In Österreich heißt der Januar „Jänner“, Kartoffeln heißen „Erdäpfel“, Tomaten „Paradeiser“ und Aprikosen „Marillen“. In der Schweiz fährt man „Velo“ statt Fahrrad, parkiert („parkieren“) statt zu parken, und geht auf dem „Trottoir“ statt auf dem Gehweg. Auch in der Rechtschreibung gibt es einen bekannten Unterschied: In der Schweiz wird kein „ß“ verwendet, man schreibt immer „ss“ – also „Strasse“.

Davon zu unterscheiden sind die Dialekte. In der Deutschschweiz spielt Schweizerdeutsch im Alltag eine besonders große Rolle: Man spricht es in fast allen Situationen, auch mit Vorgesetzten oder im Radio, während Hochdeutsch vor allem geschrieben und in formellen Situationen gesprochen wird. Für Lernende kann das anfangs eine Herausforderung sein.

Für Prüfungen und den Unterricht gilt: Alle Standardvarietäten sind korrekt. Wichtig ist nur, innerhalb eines Textes einheitlich zu bleiben – und neugierig zu sein. Wer in Wien „Paradeiser“ bestellt, wird jedenfalls freundlicher bedient, als wer darauf besteht, dass es „Tomaten“ heißen müsse.`,
      [['die Standardvarietät', "standard variety // standart dil çeşidi // standardni varijetet"], ['betreffen', "to concern, to affect // ilgilendirmek, etkilemek // ticati se"], ['einheitlich', "consistent, uniform // tutarlı, tek tip // jedinstven|dosljedan"], ['bestehen auf', "to insist on // ısrar etmek // insistirati na"], ['der Vorgesetzte', "superior, boss // amir // nadređeni"]],
      [
        q('main_idea', 'Was bedeutet „plurizentrisch“ laut Text?', ['Es gibt mehrere gleichwertige Standardformen des Deutschen.', 'Deutsch hat nur einen richtigen Standard.', 'Deutsch wird nur in Städten gesprochen.'], 0),
        q('specific_information', 'Wie heißt die Tomate in Österreich?', ['Paradeiser', 'Marille', 'Erdapfel'], 0),
        q('mc_comprehension', 'Welche Rolle spielt Schweizerdeutsch laut Text?', ['Es wird in fast allen Alltagssituationen gesprochen.', 'Es wird nur geschrieben.', 'Es wird kaum noch gesprochen.'], 0),
        TF('In der Schweiz schreibt man „Straße“ mit ß.', false),
        q('contextual_vocabulary', '„innerhalb eines Textes einheitlich bleiben“ bedeutet:', ['in einem Text nicht zwischen den Varietäten mischen', 'nur kurze Texte schreiben', 'immer dieselben Wörter wiederholen'], 0),
      ]),
    x: [
      M('word_matching', [['Jänner (AT)', 'Januar (DE)'], ['Erdäpfel (AT)', 'Kartoffeln (DE)'], ['Velo (CH)', 'Fahrrad (DE)'], ['Trottoir (CH)', 'Gehweg (DE)']]),
      C('correct_sentence_selection', 'Welche Aussage ist richtig?', ['Österreichisches Standarddeutsch ist korrektes Hochdeutsch.', 'Nur das Deutsch aus Deutschland ist korrekt.', 'In Österreich spricht man keinen Standard.'], 0),
    ],
  },
  9: {
    i: "My language biography: writing about your languages. // Dil biyografim: dilleriniz hakkında yazmak. // Moja jezička biografija: pisanje o svojim jezicima.",
    g: ['de-g-vorfeld-emphasis', "Vary the Vorfeld to make your text flow and to highlight important points: Als Kind … / Erst in der Schule … / Besonders schwierig war … / Diese Erfahrung … // Metnin akıcı olması için ön alanı çeşitlendirin. // Mijenjajte predpolje da tekst teče i da istaknete važne tačke.",
      [['Besonders schwierig war für mich am Anfang der Artikel.', "Particularly difficult for me at the beginning were the articles. // Başlangıçta benim için özellikle zor olan artikellerdi. // Posebno težak mi je na početku bio član."]]],
    v: [n('Sprachbiografie', 'f', 'die Sprachbiografien', "language biography // dil biyografisi // jezička biografija"), w('rückblickend', 'adverb', "in retrospect // geriye bakınca // gledajući unazad")],
    r: 'muttersprache herkunftssprache mehrsprachig akzent identitaet hochdeutsch dialekt praegen-formen',
    x: [
      W('essay', "Write your language biography (180–220 words): which languages you grew up with, how and where you learned other languages (including German), a funny or difficult experience, what languages mean for your identity, your next language goal. Vary the beginning of your sentences (time, place, object, adjective in the Vorfeld) – at least five different Vorfeld types. // Dil biyografinizi yazın (180–220 sözcük). Cümle başlarını çeşitlendirin. // Napišite svoju jezičku biografiju (180–220 riječi). Mijenjajte početke rečenica.", 180, 220, ['task', 'structure', 'grammar', 'coherence', 'vocabulary'],
        'Meine Sprachbiografie\n\nAufgewachsen bin ich in Tuzla, mit Bosnisch als Muttersprache. Schon als Kind hörte ich aber auch Deutsch: Mein Onkel lebte in Stuttgart und brachte jeden Sommer Kassetten mit deutschen Kinderliedern mit.\n\nIn der Schule lernte ich Englisch, das mir immer leichtgefallen ist. Deutsch habe ich erst mit 24 richtig angefangen, als ich eine Stelle als Pflegekraft in Österreich bekommen habe. Besonders schwierig waren für mich am Anfang die Artikel. Noch heute sage ich manchmal „das Butter“ – meine Kolleginnen lachen dann freundlich.\n\nEine lustige Erfahrung hatte ich in meiner ersten Woche: Ein Patient bat mich um „Paradeiser“, und ich hatte keine Ahnung, was er meinte. Dieses Wort werde ich nie vergessen.\n\nRückblickend kann ich sagen, dass jede Sprache einen Teil von mir zeigt. Auf Bosnisch bin ich emotionaler, auf Deutsch eher sachlich. Zu Hause fühle ich mich inzwischen in beiden Sprachen.\n\nMein nächstes Ziel ist das C1-Zertifikat. Danach möchte ich vielleicht Italienisch lernen – einfach aus Freude.',
        ["languages from childhood // çocukluktan diller // jezici iz djetinjstva", "how German was learned // Almancanın nasıl öğrenildiği // kako je naučen njemački", "an experience // bir deneyim // jedno iskustvo", "languages and identity // diller ve kimlik // jezici i identitet", "next goal // sonraki hedef // sljedeći cilj", "five different Vorfeld types // beş farklı ön alan türü // pet različitih vrsta predpolja"]),
    ],
  },
  10: {
    i: "Review: language and identity; word order in the Vorfeld and Mittelfeld. // Tekrar: dil ve kimlik; ön alan ve orta alanda söz dizimi. // Ponavljanje: jezik i identitet; red riječi u predpolju i srednjem polju.",
    g: ['de-g-word-order-midfield', "In the Mittelfeld the tendency is: pronouns before nouns; dative before accusative (nouns); 'te-ka-mo-lo' for adverbials (temporal – causal – modal – local); nicht before the element it negates or near the end. // Orta alanda: zamirler isimlerden önce; datif akuzatiften önce; zarflar te-ka-mo-lo. // U srednjem polju: zamjenice prije imenica; dativ prije akuzativa; priloške oznake te-ka-mo-lo.",
      [['Ich habe meiner Freundin gestern wegen ihres Akzents spontan in Wien ein Dialektwörterbuch gekauft.', "Yesterday I spontaneously bought my girlfriend a dialect dictionary in Vienna because of her accent. // Dün aksanı yüzünden kız arkadaşıma Viyana'da kendiliğimden bir lehçe sözlüğü aldım. // Jučer sam svojoj prijateljici zbog njenog akcenta spontano u Beču kupio rječnik dijalekta."]]],
    r: 'mundart dialekt hochdeutsch mehrsprachig herkunftssprache akzent identitaet praegen-formen sprachwandel regional vorfeld hervorheben gendern gendersternchen geschlechtergerecht paarform lesbarkeit kontrast anglizismus denglisch jugendsprache scheinanglizismus lehnwort plurizentrisch helvetismus austriazismus varietaet schweizerdeutsch gleichwertig sprachbiografie rueckblickend',
    x: [
      I('sentence_transformation', 'Betonen Sie „besonders gern“: Ich höre den Wiener Dialekt besonders gern.', ['Besonders gern höre ich den Wiener Dialekt.']),
      O('word_ordering', 'Ordnen Sie das Mittelfeld richtig.', 'Ich || habe || ihr || gestern || das Buch || gegeben'),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Ich habe es ihm gestern erklärt.', 'Ich habe ihm es gestern erklärt.', 'Ich habe gestern ihm es erklärt.'], 0),
      M('definition_matching', [['der Austriazismus', 'typisch österreichischer Ausdruck'], ['der Scheinanglizismus', 'klingt englisch, wird im Englischen aber anders verwendet'], ['die Paarform', 'weibliche und männliche Form zusammen'], ['plurizentrisch', 'mit mehreren gleichwertigen Standardformen']]),
      Z('multiple_blanks', 'Dialekt ___ ich gut, schreiben ___ ich ihn nicht.', [['verstehe', ['verstehe', 'kann', 'habe']], ['kann', ['kann', 'verstehe', 'bin']]]),
      I('translate_sentence', 'Übersetzen Sie mit Betonung am Anfang: This word I have never heard.', ['Dieses Wort habe ich noch nie gehört.', 'Dieses Wort habe ich nie gehört.']),
    ],
  },
};
