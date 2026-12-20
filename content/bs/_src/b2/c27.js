// B2 c27 Govori BiH – Language varieties of BiH (descriptions hedged; reviewer to check)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Words that vary: kahva/kafa, lahko/lako, sahat/sat – and the words to talk about them. // Varianten: kahva/kafa, lahko/lako, sahat/sat – und Begriffe dafür. // Değişen kelimeler: kahva/kafa, lahko/lako, sahat/sat – ve bunları anlatan terimler.',
    r: 'narjecje pravopis turcizam posudjenica ijekavica ekavica kahva lako',
    v: [
      n('dijalekt', 'm', 'dijalekti', 'dialect // der Dialekt // ağız|lehçe'),
      n('ikavica', 'f', null, 'ikavian (speech with i for old jat) // das Ikavische // ikavca'),
      n('varijanta', 'f', 'varijante', 'variant // die Variante // varyant'),
      n('regionalizam', 'm', 'regionalizmi', 'regionalism (word) // der Regionalismus // yöresel kelime'),
      v('lahko', 'adverb', 'easily (Bosnian standard variant of lako) // leicht (bosnische Standardvariante von lako) // kolayca (lako’nun Boşnakça standart varyantı)'),
      v('mehko', 'adverb', 'softly (variant of meko) // weich (Variante von meko) // yumuşak (meko varyantı)'),
      n('sahat', 'm', 'sahati', 'hour|clock (variant of sat) // die Stunde|Uhr (Variante von sat) // saat (sat varyantı)'),
      n('jezička norma', 'f', null, 'language norm|standard // die Sprachnorm // dil normu'),
    ],
    s: [
      s('U standardnom bosanskom jeziku dopuštene su i varijante s „h“, kao lahko i mehko.', 'In standard Bosnian, variants with “h” such as lahko and mehko are also allowed. // Im Standardbosnischen sind auch Varianten mit „h“ wie lahko und mehko erlaubt. // Standart Boşnakçada lahko ve mehko gibi “h”li varyantlara da izin verilir.', 'varijante'),
      s('Riječ „sahat“ danas zvuči pomalo starinski, ali se još čuje.', 'The word “sahat” sounds a bit old-fashioned today, but you still hear it. // Das Wort „sahat“ klingt heute etwas altmodisch, ist aber noch zu hören. // “Sahat” kelimesi bugün biraz eski moda geliyor ama hâlâ duyuluyor.', 'sahat'),
      s('Ono što je u jednom kraju regionalizam, u drugom može biti sasvim obična riječ.', 'What is a regionalism in one area can be a perfectly ordinary word in another. // Was in einer Gegend ein Regionalismus ist, kann anderswo ganz normal sein. // Bir yörede yöresel kelime olan, başka bir yörede sıradan bir kelime olabilir.', 'regionalizam'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('word_matching', [['lahko', 'lako'], ['mehko', 'meko'], ['sahat', 'sat'], ['kahva', 'kafa']]),
      M('definition_matching', [['dijalekt', 'govor određenog područja'], ['jezička norma', 'pravila standardnog jezika'], ['regionalizam', 'riječ karakteristična za jedan kraj'], ['ikavica', 'govor u kojem se kaže „lipo“, „dite“']], { i: I2.def }),
      C('vocabulary_in_context', 'Oblik „kahva“ nije greška, nego ___ koju standard dopušta.', ['varijanta', 'ikavica', 'norma'], 0),
      C('true_false', 'Variants like “lahko” are mistakes in standard Bosnian. // Formen wie „lahko“ sind im Standardbosnischen Fehler. // “Lahko” gibi biçimler standart Boşnakçada hatadır.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  2: {
    i: 'Read a short popular-linguistics text on how people speak in BiH. // Lies einen populärlinguistischen Text über die Sprache in BiH. // BiH’de insanların nasıl konuştuğuna dair kısa bir yazı okuyun.',
    r: 'naglasak razgovorni',
    v: [
      n('govornik', 'm', 'govornici', 'speaker (of a language) // der Sprecher // konuşur', { n: 'Feminine: govornica. // Weiblich: govornica. // Dişil: govornica.' }),
      v('razumljiv svima', 'phrase', 'understandable to everyone // für alle verständlich // herkesçe anlaşılır'),
      n('preklapanje', 'n', null, 'overlap // die Überschneidung // örtüşme'),
      vb('prepoznati', 'prepoznam,prepoznaju,prepoznao', 'to recognise // erkennen // tanımak', { id: 'prepoznati-b2' }),
    ],
    rd: rd2('Kako govori Bosna?', 'academic',
      'Ko putuje kroz Bosnu i Hercegovinu, brzo primijeti da ljudi ne govore svugdje isto. Razlike nisu velike – govornici iz različitih krajeva bez problema se sporazumijevaju – ali pažljivo uho lahko prepozna odakle je neko.\n\nNajviše se razlikuju naglasak i melodija rečenice. Sarajlija, kažu, „pjeva“ drugačije od Mostarca ili Tuzlaka. Postoje i razlike u riječima: ono što je u jednom kraju obična riječ, u drugom zvuči kao regionalizam. U nekim krajevima, posebno na zapadu zemlje, mogu se čuti i ikavski oblici, kao „lipo“ umjesto „lijepo“.\n\nNa području BiH govore se dijalekti koji pripadaju štokavskom narječju, a velik dio stanovništva govori ijekavski. Lingvisti ističu da se dijalektne granice ne poklapaju s političkim ili etničkim granicama: često ljudi različitog porijekla iz istog sela govore sličnije nego ljudi istog porijekla iz udaljenih krajeva.\n\nStandardni bosanski jezik oslanja se na ijekavski izgovor i dopušta neke oblike tipične za bosanskohercegovačku tradiciju, na primjer one s glasom „h“ (kahva, lahko) i mnoge turcizme. Standard, međutim, nije „bolji“ od dijalekta – on je dogovoreni oblik jezika za škole, medije i administraciju, dok dijalekt ostaje jezik kuće, ulice i zavičaja.',
      [['sporazumijevati se', 'to communicate|understand each other // sich verständigen // anlaşmak'], ['Sarajlija', 'person from Sarajevo // Sarajevoer // Saraybosnalı'], ['poklapati se', 'to coincide // übereinstimmen // örtüşmek'], ['oslanjati se', 'to rely on|be based on // sich stützen auf // dayanmak'], ['zavičaj', 'homeland (native region) // die Heimat(gegend) // memleket']],
      [
        qi('Koja je glavna poruka teksta?', ['govori u BiH se razlikuju, ali su međusobno razumljivi, a standard i dijalekt imaju različite uloge', 'samo standardni jezik je pravilan', 'svaki grad ima poseban jezik'], 0),
        qs('Šta se, prema tekstu, najviše razlikuje?', ['naglasak i melodija', 'gramatika', 'pismo'], 0),
        qm('Šta tekst kaže o dijalektnim granicama?', ['ne poklapaju se s političkim ili etničkim granicama', 'iste su kao granice općina', 'postoje samo između gradova'], 0),
        qt('Prema tekstu, standard je „bolji“ od dijalekta.', 1),
        qv('„Pažljivo uho“ znači …', ['neko ko dobro sluša', 'bolesno uho', 'uho koje boli'], 0),
      ]),
    x: [
      C('main_idea', 'What role does the text give to dialect? // Welche Rolle gibt der Text dem Dialekt? // Metin ağıza hangi rolü veriyor?', ['the language of home, street and native region // Sprache von Zuhause, Straße und Heimat // ev, sokak ve memleket dili', 'a language to avoid // eine zu meidende Sprache // kaçınılması gereken bir dil', 'the language of administration // die Verwaltungssprache // idare dili'], 0),
      O('sentence_ordering', 'Order the ideas as in the text. // Ordne wie im Text. // Metindeki sıraya koyun.', 'Ljudi ne govore svugdje isto. || Najviše se razlikuju naglasak i melodija. || Dijalektne granice nisu političke granice. || Standard i dijalekt imaju različite uloge.'),
      I('complete_sentence', 'Complete: U nekim krajevima čuje se „lipo“ umjesto „___“. // Ergänze. // Tamamlayın.', 'lijepo'),
    ],
  },
  3: {
    i: 'Word formation: prefixes and suffixes (pre-, -ište, -ač, -ica, -ost). // Wortbildung: Präfixe und Suffixe. // Kelime türetme: önekler ve sonekler.',
    r: 'predgradje sjediste pekara',
    v: [
      n('prefiks', 'm', 'prefiksi', 'prefix // das Präfix // önek'),
      n('sufiks', 'm', 'sufiksi', 'suffix // das Suffix // sonek'),
      n('igralište', 'n', 'igrališta', 'playground // der Spielplatz // oyun alanı'),
      n('upaljač', 'm', 'upaljači', 'lighter // das Feuerzeug // çakmak'),
    ],
    s: [
      s('Sufiks -ište često označava mjesto: igralište, parkiralište, kupalište.', 'The suffix -ište often marks a place: playground, car park, bathing area. // Das Suffix -ište bezeichnet oft einen Ort. // -ište soneki çoğu zaman bir yeri gösterir.', 'Sufiks'),
      s('Sufiks -ač često označava sredstvo ili vršioca radnje: upaljač, čistač.', 'The suffix -ač often marks a tool or a doer: lighter, cleaner. // Das Suffix -ač bezeichnet oft ein Werkzeug oder einen Handelnden. // -ač soneki çoğu zaman bir aracı ya da yapanı gösterir.', 'upaljač'),
    ],
    g: gn('bs-g-word-formation', 'Common patterns: place -ište (igralište, kupalište, sjedište), -ionica/-aonica (čitaonica, učionica); doer/tool -ač (upaljač, čistač, prodavač), -telj (učitelj, roditelj); abstract -ost (mladost, sigurnost), -stvo (prijateljstvo); feminine -ica/-ka (učiteljica, Sarajka). Prefixes change meaning or aspect: pre- (“over, re-”: preskupo, preurediti), pod- (podzemni), raz- (razbiti), nad- (nadzor), protu-/protiv- (protivotrov). Knowing the parts helps you guess new words. // Muster: Ort -ište, Täter/Werkzeug -ač, Abstrakta -ost, Feminina -ica; Präfixe pre-, pod-, raz-, nad-. // Kalıplar: yer -ište, yapan/araç -ač, soyut -ost, dişil -ica; önekler pre-, pod-, raz-, nad-.',
      [['Kupalište na rijeci ljeti je prepuno.', 'The bathing spot on the river is overcrowded in summer. // Die Badestelle am Fluss ist im Sommer überfüllt. // Nehirdeki yüzme yeri yazın tıklım tıklım.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['place (-ište) // Ort // yer', ['igralište', 'kupalište', 'parkiralište']], ['doer/tool (-ač) // Täter/Werkzeug // yapan/araç', ['upaljač', 'čistač', 'prodavač']], ['abstract (-ost) // Abstraktum // soyut', ['mladost', 'sigurnost']]]),
      Z('affix_exercise', 'parkirati → parkiral ___ (mjesto za parkiranje) :: ište,ač,ost', ['ište'], 'park → car park // parken → Parkplatz // park etmek → otopark'),
      Z('affix_exercise', 'Cijena je ___ visoka – „pre-“ ovdje znači „previše“. :: pre,pod,raz', ['pre'], 'The price is too high. // Der Preis ist zu hoch. // Fiyat fazla yüksek.'),
      I('vocabulary_recall', 'Form a word for a person who sells (prodavati + -ač). // Bilde ein Wort (prodavati + -ač). // Bir kelime türetin (prodavati + -ač).', 'prodavač'),
    ],
  },
  4: {
    i: 'Listen to two invented speakers describing their local speech. // Hör zwei erfundene Sprecher über ihre Mundart. // Yöresel konuşmalarını anlatan iki uydurma kişiyi dinleyin.',
    r: 'jaran zavicaj ma melodija',
    v: [
    ],
    s: [
      s('Čim progovorim, ljudi pogode iz kojeg sam zavičaja.', 'As soon as I start speaking, people guess which region I’m from. // Sobald ich spreche, erraten die Leute, woher ich stamme. // Konuşmaya başlar başlamaz insanlar memleketimi tahmin ediyor.', 'zavičaja'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What do both speakers say about their speech in the city? // Was sagen beide über ihre Sprache in der Stadt? // İkisi de şehirde konuşmaları hakkında ne diyor?', ['they adapt it a little, but are proud of it // sie passen sie etwas an, sind aber stolz darauf // biraz uyarlıyorlar ama gurur duyuyorlar', 'they are ashamed of it // sie schämen sich dafür // utanıyorlar', 'nobody understands them // niemand versteht sie // kimse onları anlamıyor'], 0, { i: LISTEN, a: 'Ovo su izmišljeni govornici. Prvi: Ja sam iz Krajine. Kod nas se kaže „jarane“, i to od milja, a melodija nam je, kažu, „tvrđa“. Kad studiram u Sarajevu, malo se prilagodim, ali čim nazovem mater, vratim se na svoje. I ponosan sam na to. Druga: Ja sam iz Hercegovine. Ljudi kažu da mi Hercegovci otežemo i da imamo „pjevni“ naglasak. Ma, možda. U gradu pazim da me svi razumiju, ali svoj govor ne bih mijenjala – to je moj zavičaj.' }),
      C('speaker_intention', 'What does the first speaker mean by “vratim se na svoje”? // Was meint er mit „vratim se na svoje“? // İlk konuşmacı “vratim se na svoje” ile ne kastediyor?', ['he switches back to his home dialect // er wechselt zurück in seinen Dialekt // kendi ağzına geri dönüyor', 'he goes home // er fährt nach Hause // eve dönüyor', 'he stops talking // er hört auf zu reden // konuşmayı bırakıyor'], 0, { a: 'Kad studiram u Sarajevu, malo se prilagodim, ali čim nazovem mater, vratim se na svoje.' }),
      I('listen_type', I2.listen, 'U gradu pazim da me svi razumiju, ali svoj govor ne bih mijenjala.', { a: 'U gradu pazim da me svi razumiju, ali svoj govor ne bih mijenjala.' }),
      C('listen_select', 'How do people describe the Herzegovinian accent, according to her? // Wie beschreiben Leute den herzegowinischen Akzent? // İnsanlar Hersek aksanını nasıl tarif ediyor?', ['drawn-out and “singing” // gedehnt und „singend“ // uzatmalı ve “şarkı gibi”', 'fast and hard // schnell und hart // hızlı ve sert', 'quiet // leise // sessiz'], 0, { a: 'Ljudi kažu da mi Hercegovci otežemo i da imamo „pjevni“ naglasak.' }),
    ],
  },
  5: {
    i: 'Slang among friends: raja, haver, fol, buraz. // Slang unter Freunden. // Arkadaşlar arasında argo.',
    r: 'kontati',
    v: [
      n('raja', 'f', null, 'mates|the crowd|people (slang) // die Leute|Clique (Slang) // ahali|kanka grubu (argo)', { reg: 'colloquial', n: 'Collective noun, used with singular verb: Raja je došla. // Kollektivum mit Singular. // Topluluk adı, tekil fiille.' }),
      n('haver', 'm', 'haveri', 'buddy|pal (slang) // der Kumpel (Slang) // kanka (argo)', { reg: 'colloquial' }),
      n('fol', 'm', null, 'pretence|fake (slang) // das Fake|Getue (Slang) // numara|rol (argo)', { reg: 'colloquial' }),
      n('buraz', 'm', null, 'bro (slang) // Bruder|Alter (Slang) // birader (argo)', { reg: 'colloquial' }),
      n('sleng', 'm', null, 'slang // der Slang // argo'),
    ],
    d: dl('Raja, haver // Raja, Kumpel // Raja, kanka', 'Two friends in Sarajevo and Mia, an exchange student. Informal register. // Zwei Freunde und Mia, Austauschstudentin. Umgangssprache. // İki arkadaş ve değişim öğrencisi Mia. Gündelik dil.', [
      ['Tarik', 'Đe si, haveru! Šta ima? Raja se skuplja kod Dine večeras.', 'Hey buddy! What’s up? The gang’s getting together at Dino’s tonight. // Hey, Kumpel! Was geht? Die Clique trifft sich heute bei Dino. // Naber kanka! Ne var ne yok? Ahali bu akşam Dino’da toplanıyor.'],
      ['Mia', 'Izvini – „raja“? To su ljudi? I šta je „haver“?', 'Sorry – “raja”? That’s people? And what is “haver”? // Entschuldigung – „raja“? Das sind Leute? Und was ist „haver“? // Pardon – “raja”? İnsanlar mı? “Haver” ne?'],
      ['Ena', 'Jest. Raja su prijatelji, društvo. A haver je drug, kao „buraz“. To ti je sarajevski sleng.', 'Yes. Raja are friends, your crowd. And haver is a pal, like “bro”. That’s Sarajevo slang. // Ja. Raja sind Freunde, die Clique. Haver ist ein Kumpel, wie „buraz“. Das ist Sarajevoer Slang. // Evet. Raja arkadaşlar, ekip. Haver de kanka, “buraz” gibi. Bu Saraybosna argosu.'],
      ['Mia', 'A kad je Dino rekao da je neko „sav u folu“?', 'And when Dino said someone was “all fol”? // Und als Dino sagte, jemand sei „sav u folu“? // Peki Dino birinin “sav u folu” olduğunu söylediğinde?'],
      ['Tarik', 'To znači da se pravi važan, da glumi. Fol – nije stvarno.', 'That means he’s showing off, putting on an act. Fol – it’s not real. // Das heißt, er spielt sich auf. Fol – nicht echt. // Yani hava atıyor, rol yapıyor. Fol – gerçek değil.'],
      ['Ena', 'Samo pazi, Mia: na intervjuu za posao nemoj reći „Đe si, haveru“ direktoru!', 'Just be careful, Mia: at a job interview, don’t say “Đe si, haveru” to the director! // Nur aufpassen: Beim Vorstellungsgespräch nicht „Đe si, haveru“ zum Direktor sagen! // Yalnız dikkat Mia: iş görüşmesinde müdüre “Đe si, haveru” deme!'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does “raja” mean here? // Was bedeutet „raja“ hier? // Burada “raja” ne demek?', ['a group of friends // eine Freundesgruppe // bir arkadaş grubu', 'a family // eine Familie // bir aile', 'a festival // ein Festival // bir festival'], 0),
      C('dialogue_comprehension', 'What is Ena’s warning about? // Wovor warnt Ena? // Ena neyle ilgili uyarıyor?', ['register: slang is not for formal situations // Register: Slang nicht in formellen Situationen // üslup: argo resmî durumlara uygun değil', 'pronunciation // Aussprache // telaffuz', 'Dino’s party // Dinos Party // Dino’nun partisi'], 0),
      M('word_matching', [['raja', 'društvo, prijatelji'], ['haver', 'drug'], ['fol', 'pretvaranje'], ['Đe si?', 'Zdravo, kako si?']]),
    ],
  },
  6: {
    i: 'Diminutives and augmentatives: kućica, kućerina; ženica, ženetina. // Diminutive und Augmentative. // Küçültme ve büyütme ekleri.',
    v: [
      n('deminutiv', 'm', 'deminutivi', 'diminutive // das Diminutiv // küçültme biçimi'),
      n('augmentativ', 'm', 'augmentativi', 'augmentative // das Augmentativ // büyütme biçimi'),
      n('kućerina', 'f', 'kućerine', 'huge house (augmentative) // ein Riesenhaus // koca ev'),
      n('kućica', 'f', 'kućice', 'little house (diminutive) // das Häuschen // evcik|küçük ev'),
    ],
    s: [
      s('Napravili su kućerinu na tri sprata, a žive u njoj sami.', 'They built a huge three-storey house and live in it alone. // Sie bauten ein Riesenhaus mit drei Stockwerken und wohnen allein darin. // Üç katlı koca bir ev yaptılar, içinde yalnız yaşıyorlar.', 'kućerinu'),
      s('Imali smo malu kućicu na selu, s baštom i šljivama.', 'We had a little house in the country, with a garden and plum trees. // Wir hatten ein kleines Häuschen auf dem Land, mit Garten und Pflaumen. // Köyde bahçeli, erik ağaçlı küçük bir evimiz vardı.', 'kućicu'),
    ],
    g: gn('bs-g-word-formation', 'Diminutives (small, dear): -ica (kuća → kućica, voda → vodica), -ić (brat → bratić “cousin”! / stol → stolić), -ence/-ašce (dijete → djetence, pile → pilence). They often express affection (Hoćeš li kafice?). Augmentatives (big, coarse, often pejorative): -ina/-erina/-etina (kuća → kućerina, žena → ženetina, ruka → ručetina, pas → psina). Tone matters: a diminutive can also sound ironic or condescending, an augmentative can be admiring (Kakva kućerina!). // Diminutive -ica, -ić, -ence: oft zärtlich. Augmentative -ina/-erina/-etina: groß, oft abwertend. Ton beachten. // Küçültme -ica, -ić, -ence: çoğu zaman sevgi. Büyütme -ina/-erina/-etina: büyük, çoğu zaman olumsuz. Tona dikkat.',
      [['Hoćeš li malo kafice prije posla?', 'Would you like a little coffee before work? // Möchtest du ein Käffchen vor der Arbeit? // İşten önce bir kahvecik ister misin?']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['diminutive // Diminutiv // küçültme', ['kućica', 'djetence', 'vodica']], ['augmentative // Augmentativ // büyütme', ['kućerina', 'ručetina', 'psina']]]),
      Z('affix_exercise', 'Kakva ruč ___! Sigurno diže tegove. :: etina,ica,ence', ['etina'], 'What a huge hand! He surely lifts weights. // Was für eine Pranke! // Ne koca el! Kesin ağırlık kaldırıyor.'),
      C('mc_comprehension', 'A grandmother says “Hoćeš li kafice, sine?” The diminutive expresses … // Die Großmutter sagt „kafice“. Das Diminutiv drückt aus … // Nine “kafice” diyor. Küçültme neyi ifade ediyor?', ['warmth and hospitality // Wärme und Gastfreundschaft // sıcaklık ve misafirperverlik', 'a very small cup // eine winzige Tasse // çok küçük bir fincan', 'irony // Ironie // ironi'], 0),
      I('vocabulary_recall', 'Diminutive of “knjiga”? // Diminutiv von „knjiga“? // “knjiga”nın küçültmesi?', 'knjižica'),
    ],
  },
  7: {
    i: 'Culture: norms of standard Bosnian and its orthography. // Kultur: Normen des Standardbosnischen. // Kültür: standart Boşnakçanın normları.',
    r: 'sluzbeni-jezik ustav',
    v: [
      n('standardizacija', 'f', null, 'standardisation // die Standardisierung // standartlaştırma'),
      n('jezički savjet', 'm', null, 'language advice|usage note // der Sprachtipp // dil önerisi'),
      v('međusobno razumljiv', 'adjective', 'mutually intelligible // gegenseitig verständlich // karşılıklı anlaşılır', { f: { f: 'međusobno razumljiva', n: 'međusobno razumljivo' } }),
    ],
    c: 'Bosnian (bosanski jezik) is one of the official languages in Bosnia and Herzegovina, alongside Croatian and Serbian, which are mutually intelligible to a high degree. Standard Bosnian is written in the Latin script (Cyrillic is also historically used in BiH) and uses the ijekavian pronunciation (lijepo, mlijeko). A widely used reference is the “Pravopis bosanskoga jezika” by Senahid Halilović (first edition 1996, later revised editions). Features often described as typical of the Bosnian standard include the acceptance of forms with h (kahva, lahko, mehko, sahat), many Turkish loanwords (turcizmi) and some lexical preferences. How the languages and their names are discussed is sometimes a sensitive topic; in this course we describe Bosnian as one of several standard languages used in BiH, without ranking them. (Facts to be checked by a reviewer.) // Bosnisch ist eine der Amtssprachen in BiH, neben Kroatisch und Serbisch, die weitgehend gegenseitig verständlich sind. Der bosnische Standard wird lateinisch geschrieben und ist ijekavisch. Ein wichtiges Nachschlagewerk ist der „Pravopis bosanskoga jezika“ von Senahid Halilović (Erstausgabe 1996, später überarbeitet). Typisch gelten Formen mit h (kahva, lahko), viele Turzismen und bestimmte Wortpräferenzen. Das Thema kann sensibel sein; wir beschreiben Bosnisch als eine von mehreren Standardsprachen in BiH, ohne Wertung. (Noch zu prüfen.) // Boşnakça, BiH’de Hırvatça ve Sırpçayla birlikte resmî dillerden biridir; bu diller büyük ölçüde karşılıklı anlaşılırdır. Standart Boşnakça Latin alfabesiyle yazılır ve ijekavca telaffuzu kullanır. Yaygın bir başvuru eseri Senahid Halilović’in “Pravopis bosanskoga jezika”sıdır (ilk baskı 1996, sonra gözden geçirilmiş baskılar). h’li biçimler (kahva, lahko), birçok Türkçe alıntı ve bazı kelime tercihleri tipik sayılır. Konu bazen hassastır; bu kursta Boşnakçayı BiH’de kullanılan birkaç standart dilden biri olarak, sıralama yapmadan tanıtıyoruz. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Bosanski, hrvatski i srpski jezik su u velikoj mjeri međusobno razumljivi.', 'Bosnian, Croatian and Serbian are mutually intelligible to a large extent. // Bosnisch, Kroatisch und Serbisch sind weitgehend gegenseitig verständlich. // Boşnakça, Hırvatça ve Sırpça büyük ölçüde karşılıklı anlaşılır.', 'međusobno razumljivi'),
      s('Pravopis daje pravila, ali i jezičke savjete za nedoumice.', 'The orthography manual gives rules, but also usage advice for doubtful cases. // Das Rechtschreibbuch gibt Regeln und Sprachtipps für Zweifelsfälle. // Yazım kılavuzu kurallar ve tereddütlü durumlar için dil önerileri verir.', 'jezičke savjete'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Koji izgovor koristi standardni bosanski jezik?', ['ijekavski', 'ekavski', 'ikavski'], 0, { p: 'Standardni bosanski jezik piše se latinicom i koristi ijekavski izgovor: lijepo, mlijeko, vrijeme.' }),
      C('true_false', 'The course ranks the standard languages of BiH. // Der Kurs bewertet die Standardsprachen in BiH. // Kurs BiH’deki standart dilleri sıralıyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      M('word_matching', [['pravopis', 'pravila pisanja'], ['standardizacija', 'stvaranje jezičke norme'], ['turcizam', 'riječ turskog porijekla'], ['ijekavica', 'izgovor „lijepo“, „mlijeko“']]),
    ],
  },
  8: {
    i: 'Standard vs. colloquial: rewrite a chatty message in standard language. // Standard vs. Umgangssprache: eine lockere Nachricht umschreiben. // Standart ve gündelik dil: samimi bir mesajı standart dile çevirin.',
    r: 'razgovorni-jezik',
    v: [
      v('neutralan', 'adjective', 'neutral // neutral // tarafsız|nötr', { f: { f: 'neutralna', n: 'neutralno' }, id: 'neutralan-b2' }),
      v('prebaciti u standard', 'phrase', 'to put into standard language // in die Standardsprache übertragen // standart dile aktarmak'),
    ],
    s: [
      s('Za službeni dopis poruku treba prebaciti u standard i ukloniti sleng.', 'For an official letter, the message has to be put into standard language and the slang removed. // Für ein offizielles Schreiben muss die Nachricht in den Standard übertragen und der Slang entfernt werden. // Resmî bir yazı için mesaj standart dile aktarılmalı ve argo çıkarılmalı.', 'prebaciti u standard'),
    ],
    xa: 't0',
    x: [
      W('text_correction', 'Rewrite this message to a club member in neutral standard Bosnian (60–90 words): “Đe si, buraz! Raja se skuplja u subotu, ono kod Dine, oko osam. Ponesi neku klopu, a ako ne moreš doć, javi, nemoj bit fol. Ćao!” Keep all information, remove slang, use complete sentences. // Schreib die Nachricht neutral (60–90 Wörter) um. // Mesajı tarafsız standart dilde yeniden yazın (60–90 kelime).', 60, 90,
        'Zdravo,\n\npozivamo te na druženje koje organizujemo u subotu oko osam sati kod Dine. Bit će prisutni svi članovi našeg društva. Ako možeš, molimo te da poneseš nešto za jelo. Ukoliko ne možeš doći, molimo te da nam se javiš na vrijeme, kako bismo znali koliko nas dolazi.\n\nVeselimo se tvom dolasku!\n\nPozdrav,\nTarik',
        ck2('No slang; standard spelling (možeš, doći). // Kein Slang; Standardschreibung. // Argo yok; standart yazım.', 'All information kept. // Alle Informationen erhalten. // Tüm bilgiler korunmuş.', 'len'), { rubric: ['task', 'formality', 'spelling', 'grammar'] }),
      K('word_categorization', [['colloquial/slang // Umgangssprache // gündelik/argo', ['đe', 'buraz', 'klopa', 'moreš']], ['standard // Standard // standart', ['gdje', 'brat', 'hrana', 'možeš']]]),
    ],
  },
  9: {
    i: 'Explain a feature of a dialect or variety you know. // Erkläre ein Dialektmerkmal. // Bildiğiniz bir ağız özelliğini açıklayın.',
    v: [
      v('kako se kaže kod vas', 'phrase', 'how do you say it where you’re from // wie sagt man bei euch // sizin orada nasıl denir'),
      v('kod nas se kaže', 'phrase', 'where I’m from we say // bei uns sagt man // bizde … denir'),
    ],
    s: [
      s('Kod nas se kaže „jok“, a u Sarajevu uglavnom „ne“.', 'Where I’m from we say “jok”, but in Sarajevo mostly “ne”. // Bei uns sagt man „jok“, in Sarajevo meist „ne“. // Bizde “jok” denir, Saraybosna’da genelde “ne”.', 'Kod nas se kaže'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'In 1.5 minutes, explain one feature of a dialect or regional variety you know (Bosnian or your own language): pronunciation, a typical word, a grammar feature. Give examples, say where it is used and how people feel about it. Avoid stereotypes or mark them as such. // Erkläre in 1,5 Minuten ein Dialektmerkmal. // 1,5 dakikada bir ağız özelliğini açıklayın.', m: 'Ja ću govoriti o jednom obilježju njemačkog jezika u Bavarskoj, odakle mi je porodica. Tamo se umjesto standardnog „Guten Tag“ često kaže „Grüß Gott“. Zanimljivo je da i mladi ljudi to koriste, iako govore i standardni njemački. Druga osobina je deminutiv na „-erl“, na primjer „Hackerl“ umjesto „Häkchen“. Za neke ljude iz drugih krajeva to zvuči simpatično, za druge pomalo seljački – ali to je stereotip. Za mene je to jezik moje bake i zato mi je drag. Kako se kaže kod vas?' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Someone says your dialect sounds “uneducated”. A polite, informed reply: // Jemand sagt, dein Dialekt klinge „ungebildet“. // Biri ağzınızın “cahil” gibi durduğunu söylüyor.', ['Dijalekt nije stvar obrazovanja – i ja znam standard, ali kod kuće govorim svoj govor.', 'Ti si neobrazovan!', 'Imaš pravo, sramota me.'], 0),
    ],
  },
  10: {
    i: 'Review: varieties, slang, word formation, diminutives and augmentatives. // Wiederholung: Varietäten, Slang, Wortbildung. // Tekrar: varyantlar, argo, kelime türetme.',
    r: '*', xm: 6,
    s: [
      s('Dijalekt nije greška, nego drugačiji sistem s vlastitim pravilima.', 'A dialect isn’t a mistake but a different system with its own rules. // Ein Dialekt ist kein Fehler, sondern ein System mit eigenen Regeln. // Ağız bir hata değil, kendi kuralları olan farklı bir sistemdir.', 'Dijalekt'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', '„Kućerina“ je primjer za ___.', ['augmentativ', 'deminutiv', 'prefiks'], 0),
      Z('affix_exercise', 'čitati → čit ___ (mjesto gdje se čita) :: aonica,ač,ost', ['aonica'], 'reading room // der Lesesaal // okuma salonu'),
      C('synonym_selection', 'haver = ?', ['drug', 'šef', 'gost'], 0, { i: I2.syn }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Standard nije bolji od dijalekta, nego ima drugu ulogu.', { a: 'Standard nije bolji od dijalekta, nego ima drugu ulogu.' }),
      C('listen_select', 'Which word does the speaker use for “easily”? // Welches Wort für „leicht“? // Konuşmacı “kolayca” için hangi kelimeyi kullanıyor?', ['lahko // lahko // lahko', 'brzo // brzo // brzo', 'polahko // polahko // polahko'], 0, { a: 'To se lahko nauči, samo treba malo vježbe.' }),
    ],
  },
};
