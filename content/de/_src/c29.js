const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Films and series. // Filmler ve diziler. // Filmovi i serije.',
    v: [
      n('Handlung', 'f', 'die Handlungen', 'plot // olay örgüsü // radnja'),
      n('Hauptrolle', 'f', 'die Hauptrollen', 'leading role // başrol // glavna uloga'),
      n('Schauspieler', 'm', 'die Schauspieler', 'actor // oyuncu // glumac'),
      n('Regisseur', 'm', 'die Regisseure', 'director // yönetmen // režiser'),
      n('Staffel', 'f', 'die Staffeln', 'season (of a series) // sezon // sezona'),
      n('Folge', 'f', 'die Folgen', 'episode|consequence // bölüm|sonuç // epizoda|posljedica'),
      n('Komödie', 'f', 'die Komödien', 'comedy // komedi // komedija'),
      n('Krimi', 'm', 'die Krimis', 'crime story|thriller // polisiye // krimić'),
      n('Untertitel', 'm', 'die Untertitel', 'subtitle // altyazı // titl|podnaslov'),
      vb('streamen', 'streamt|streamte|hat gestreamt', 'to stream // yayın akışıyla izlemek // strimati'),
    ],
    r: 'film serie fernsehen',
    s: [
      s('In der neuen Staffel spielt eine Wienerin die Hauptrolle.', 'In the new season a Viennese woman plays the lead. // Yeni sezonda başrolü Viyanalı bir kadın oynuyor. // U novoj sezoni glavnu ulogu igra jedna Bečanka.', 'Hauptrolle'),
      s('Ich schaue Serien am liebsten auf Deutsch mit Untertiteln.', 'I prefer to watch series in German with subtitles. // Dizileri en çok Almanca altyazılı izlemeyi severim. // Serije najradije gledam na njemačkom s titlovima.', 'Untertiteln'),
      s('Die Handlung ist spannend, aber die letzte Folge war enttäuschend.', 'The plot is exciting, but the last episode was disappointing. // Konu heyecanlı ama son bölüm hayal kırıklığıydı. // Radnja je napeta, ali posljednja epizoda je razočarala.', 'Handlung'),
    ],
    x: [
      M('word_matching', [['die Handlung', 'plot // olay örgüsü // radnja'], ['die Staffel', 'season // sezon // sezona'], ['der Regisseur', 'director // yönetmen // režiser'], ['die Folge', 'episode // bölüm // epizoda']]),
      K('word_categorization', [['Genres', ['Krimi', 'Komödie', 'Liebesfilm', 'Dokumentarfilm']], ['Personen', ['Schauspielerin', 'Regisseur', 'Zuschauer', 'Drehbuchautorin']]]),
      C('vocabulary_in_context', 'Ich verstehe noch nicht alles, deshalb schalte ich die ___ ein.', ['Untertitel', 'Staffel', 'Hauptrolle'], 0),
    ],
  },
  2: {
    i: 'Which film shall we watch? // Hangi filmi izleyelim? // Koji film da gledamo?',
    v: [w('Was läuft?', 'phrase', 'What\'s on? // Ne oynuyor? // Šta se prikazuje?', { id: 'was-laeuft' }), w('langweilig', 'adjective', 'boring // sıkıcı // dosadan'), w('spannend', 'adjective', 'exciting|gripping // heyecanlı, sürükleyici // napet|uzbudljiv')],
    r: 'film kino',
    d: dl('Welchen Film schauen wir? // Hangi filmi izleyelim? // Koji film da gledamo?', 'Saturday evening: Emre and Selma choose a film. // Cumartesi akşamı: Emre ve Selma film seçiyor. // Subota uveče: Emre i Selma biraju film.', [
      ['Selma', 'Was wollen wir heute Abend schauen? Ich hätte Lust auf einen lustigen Film.', 'What shall we watch tonight? I\'d like a funny film. // Bu akşam ne izleyelim? Komik bir film canım çekiyor. // Šta ćemo gledati večeras? Imam volju za nekim smiješnim filmom.'],
      ['Emre', 'Hm, ich hätte lieber etwas Spannenderes. Wie wäre es mit dem neuen Tatort?', 'Hm, I\'d rather have something more exciting. How about the new Tatort? // Hmm, ben daha heyecanlı bir şey tercih ederim. Yeni Tatort\'a ne dersin? // Hm, ja bih radije nešto napetije. Šta kažeš na novi Tatort?'],
      ['Selma', 'Schon wieder ein Krimi? Wir haben letzte Woche drei gesehen. Ich will einen Film mit einem glücklicheren Ende.', 'A crime film again? We watched three last week. I want a film with a happier ending. // Yine mi polisiye? Geçen hafta üç tane izledik. Daha mutlu sonla biten bir film istiyorum. // Opet krimić? Prošle sedmice smo gledali tri. Hoću film sa sretnijim krajem.'],
      ['Emre', 'Okay, okay. Hier: „Almanya – Willkommen in Deutschland". Das ist eine Komödie über eine türkische Familie. Kennst du den?', 'Okay, okay. Here: "Almanya – Welcome to Germany". It\'s a comedy about a Turkish family. Do you know it? // Tamam, tamam. İşte: "Almanya – Almanya\'ya Hoş Geldiniz". Türk bir aile hakkında bir komedi. Biliyor musun? // Dobro, dobro. Evo: "Almanya – Dobro došli u Njemačku". To je komedija o jednoj turskoj porodici. Znaš li ga?'],
      ['Selma', 'Ja, aber den würde ich gern noch einmal sehen. Das ist einer der witzigsten Filme, die ich kenne.', 'Yes, but I\'d like to see it again. It\'s one of the funniest films I know. // Evet, ama tekrar izlemek isterim. Bildiğim en komik filmlerden biri. // Da, ali rado bih ga opet pogledala. To je jedan od najsmješnijih filmova koje znam.'],
      ['Emre', 'Gut, dann machen wir einen Kompromiss: heute die Komödie, morgen der Krimi.', 'Good, then let\'s compromise: the comedy today, the crime film tomorrow. // Peki, o zaman uzlaşalım: bugün komedi, yarın polisiye. // Dobro, onda pravimo kompromis: danas komedija, sutra krimić.'],
      ['Selma', 'Abgemacht! Machst du Popcorn?', 'Deal! Will you make popcorn? // Anlaştık! Patlamış mısır yapar mısın? // Dogovoreno! Hoćeš li napraviti kokice?'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was für einen Film möchte Selma sehen?', ['einen lustigen Film', 'einen Krimi', 'einen Dokumentarfilm'], 0),
      C('dialogue_comprehension', 'Worauf einigen sich die beiden?', ['heute Komödie, morgen Krimi', 'nur Krimis', 'gar keinen Film'], 0),
      R('guided_conversation', 'Agree on a film with a friend. // Bir arkadaşınızla bir film üzerinde anlaşın. // Dogovorite se s prijateljem o filmu.', [
        ['Freund', 'Ich will einen Actionfilm sehen. Und du?', 'I want to see an action film. And you? // Aksiyon filmi izlemek istiyorum. Ya sen? // Hoću gledati akcioni film. A ti?'],
        LT(['Ich hätte lieber einen ruhigeren Film. Wie wäre es mit einer Komödie?', 'Actionfilm nein.', 'Ich will Film.'], 0),
        ['Freund', 'Hm, Komödien finde ich oft langweilig.', 'Hm, I often find comedies boring. // Hmm, komedileri genelde sıkıcı buluyorum. // Hm, komedije su mi često dosadne.'],
        LT(['Dann machen wir einen Kompromiss: heute deiner, nächstes Mal meiner.', 'Dann eben nicht.', 'Langweilig bist du.'], 0),
      ]),
    ],
  },
  3: {
    i: 'der spannendere Film: comparatives before nouns. // der spannendere Film: isimlerden önce karşılaştırma. // der spannendere Film: komparativ ispred imenice.',
    g: ['de-g-comparative-attributive', 'When a comparative stands before a noun, it takes the normal adjective ending after the comparative -er: der spannendere Film, ein spannenderer Film, mit einem besseren Ende, die älteren Folgen. So there can be two "er" in a row: ein schönerer Tag. Irregular forms stay irregular: gut → besser → der bessere Film; viel → mehr (mehr never takes endings!). // Karşılaştırma biçimi bir ismin önünde durduğunda -er\'den sonra normal sıfat ekini alır: der spannendere Film, ein spannenderer Film, mit einem besseren Ende. Bu yüzden iki "er" art arda gelebilir: ein schönerer Tag. Düzensiz biçimler düzensiz kalır: gut → besser → der bessere Film; viel → mehr (mehr hiç ek almaz!). // Kada komparativ stoji ispred imenice, iza -er dobija normalan pridjevski nastavak: der spannendere Film, ein spannenderer Film, mit einem besseren Ende. Zato mogu biti dva "er" zaredom: ein schönerer Tag. Nepravilni oblici ostaju nepravilni: gut → besser → der bessere Film; viel → mehr (mehr nikad ne dobija nastavak!).',
      [['Ich suche einen kürzeren Film – der andere dauert drei Stunden.', 'I\'m looking for a shorter film – the other one is three hours long. // Daha kısa bir film arıyorum – diğeri üç saat sürüyor. // Tražim kraći film – onaj drugi traje tri sata.']]],
    r: 'spannend langweilig',
    s: [
      s('Hast du keinen lustigeren Film?', 'Don\'t you have a funnier film? // Daha komik bir filmin yok mu? // Zar nemaš neki smješniji film?', 'lustigeren'),
      s('Die neueren Folgen gefallen mir besser als die alten.', 'I like the newer episodes better than the old ones. // Yeni bölümleri eskilerden daha çok seviyorum. // Novije epizode mi se više sviđaju od starih.', 'neueren'),
      s('Für Kinder gibt es bessere Serien.', 'There are better series for children. // Çocuklar için daha iyi diziler var. // Za djecu postoje bolje serije.', 'bessere'),
    ],
    x: [
      Z('multiple_blanks', 'Ich möchte einen ___ Film sehen (kurz). Das ist eine ___ Geschichte (traurig). Mit einem ___ Fernseher macht es mehr Spaß (groß).', [['kürzeren'], ['traurigere'], ['größeren']]),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Wir brauchen mehr Zeit.', 'Wir brauchen mehre Zeit.', 'Wir brauchen mehrere Zeit.'], 0),
      I('sentence_transformation', 'Steigern Sie: Das ist ein guter Film. → Das ist ein … Film.', ['Das ist ein besserer Film.']),
      C('case_selection', 'Sie wohnt jetzt in einer ___ Wohnung.', ['größeren', 'größere', 'größerer'], 0),
    ],
  },
  4: {
    i: 'das lustigste Video: superlatives before nouns. // das lustigste Video: isimlerden önce üstünlük. // das lustigste Video: superlativ ispred imenice.',
    g: ['de-g-comparative-attributive', 'Superlatives before nouns: -(e)st- + adjective ending, almost always with the definite article: der schönste Tag, das lustigste Video, mit dem besten Freund, die größten Stars. Compare with the predicative form: Dieses Video ist am lustigsten. Typical: einer/eine/eins der + superlative + plural genitive: Das ist einer der besten Filme des Jahres. // İsimden önce üstünlük: -(e)st- + sıfat eki, neredeyse hep belirli artikelle: der schönste Tag, das lustigste Video, mit dem besten Freund. Yüklem biçimiyle karşılaştırın: Dieses Video ist am lustigsten. Tipik yapı: einer der besten Filme des Jahres. // Superlativ ispred imenice: -(e)st- + pridjevski nastavak, skoro uvijek s određenim članom: der schönste Tag, das lustigste Video, mit dem besten Freund. Uporedite s predikativnim oblikom: Dieses Video ist am lustigsten. Tipično: einer der besten Filme des Jahres.',
      [['Das ist das lustigste Video, das ich je gesehen habe.', 'That\'s the funniest video I\'ve ever seen. // Bu şimdiye kadar gördüğüm en komik video. // To je najsmješniji video koji sam ikad vidio.']]],
    r: 'video',
    s: [
      s('Sie ist eine der bekanntesten Schauspielerinnen Österreichs.', 'She is one of the best-known actresses in Austria. // Avusturya\'nın en tanınmış oyuncularından biri. // Ona je jedna od najpoznatijih glumica u Austriji.', 'bekanntesten'),
      s('Der Film hat den wichtigsten Preis gewonnen.', 'The film won the most important prize. // Film en önemli ödülü kazandı. // Film je osvojio najvažniju nagradu.', 'wichtigsten'),
      s('Mit meinem besten Freund gehe ich jeden Monat ins Kino.', 'I go to the cinema with my best friend every month. // En iyi arkadaşımla her ay sinemaya giderim. // S najboljim prijateljem idem u kino svaki mjesec.', 'besten'),
    ],
    x: [
      Z('multiple_blanks', 'Das ist der ___ Film des Jahres (gut). Wir haben die ___ Pizza der Stadt gegessen (lecker). Er hat das ___ Auto (schnell).', [['beste'], ['leckerste'], ['schnellste']]),
      I('sentence_transformation', 'Bilden Sie einen Satz mit Superlativ: Der Song ist sehr beliebt. → Das ist der … Song.', ['Das ist der beliebteste Song.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Das ist einer der längsten Filme.', 'Das ist einer der längste Filme.', 'Das ist einer der am längsten Filme.'], 0),
      O('word_ordering', 'Bilden Sie einen Satz. // Bir cümle kurun. // Napravite rečenicu.', 'Das || ist || die || schönste || Stadt || Europas'),
    ],
  },
  5: {
    i: 'A film review. // Bir film eleştirisi. // Filmska kritika.',
    g: ['de-g-adjective-declension-full', 'Reviews are full of adjectives in all cases: ein überzeugender Schauspieler, mit großartiger Musik, die Geschichte einer mutigen Frau. Rule of thumb: if the article shows the case (der, dem, des), the adjective takes -e/-en; if there is no article or it shows nothing (ein, kein in Nom./Akk.), the adjective shows it. // Eleştiriler her hâlde sıfatlarla doludur: ein überzeugender Schauspieler, mit großartiger Musik, die Geschichte einer mutigen Frau. Pratik kural: Artikel hâli gösteriyorsa sıfat -e/-en alır; artikel yoksa veya hâli göstermiyorsa sıfat gösterir. // Kritike su pune pridjeva u svim padežima: ein überzeugender Schauspieler, mit großartiger Musik, die Geschichte einer mutigen Frau. Pravilo: ako član pokazuje padež, pridjev dobija -e/-en; ako nema člana ili on ne pokazuje padež, pokazuje ga pridjev.',
      [['Ein berührender Film mit großartiger Musik.', 'A moving film with great music. // Harika müzikli, dokunaklı bir film. // Dirljiv film s odličnom muzikom.']]],
    v: [n('Kritik', 'f', 'die Kritiken', 'review|criticism // eleştiri // kritika'), w('berührend', 'adjective', 'moving|touching // dokunaklı // dirljiv'), w('überzeugend', 'adjective', 'convincing // inandırıcı // uvjerljiv')],
    r: 'film handlung hauptrolle regisseur',
    rd: rd('Filmkritik: „Das Lehrerzimmer"', 'article', `
Der Film „Das Lehrerzimmer" (2023) von Regisseur İlker Çatak gehört zu den spannendsten deutschen Filmen der letzten Jahre. Er war sogar für den Oscar als bester internationaler Film nominiert.

Die Handlung klingt zunächst einfach: An einer Schule wird immer wieder Geld gestohlen. Die junge, idealistische Lehrerin Carla Nowak will den Fall auf eigene Faust lösen und filmt heimlich im Lehrerzimmer. Doch was als kleine Ermittlung beginnt, wird zu einem immer größeren Konflikt mit Kollegen, Eltern und Schülern.

Leonie Benesch spielt die Hauptrolle mit beeindruckender Intensität. Man sieht in jeder Szene, wie die gut gemeinten Entscheidungen der Lehrerin alles nur noch schlimmer machen. Besonders überzeugend sind auch die jungen Schauspieler, die die Schülerinnen und Schüler spielen.

Der Film ist kein klassischer Thriller – es gibt keine Verfolgungsjagden und keine Schüsse. Trotzdem ist er spannender als viele Actionfilme. Die enge Kamera und die nervöse Musik erzeugen ein fast unerträgliches Gefühl von Druck.

Ein kleiner Kritikpunkt: Das offene Ende wird nicht allen Zuschauern gefallen. Wer klare Antworten mag, wird enttäuscht sein.

Fazit: ein intelligenter, berührender Film über Wahrheit, Macht und Verantwortung. Vier von fünf Sternen.`,
      [['auf eigene Faust', 'on one\'s own initiative // kendi başına // na svoju ruku'], ['heimlich', 'secretly // gizlice // tajno'], ['die Ermittlung', 'investigation // soruşturma // istraga'], ['die Verfolgungsjagd', 'chase // kovalamaca // potjera'], ['unerträglich', 'unbearable // dayanılmaz // nepodnošljiv'], ['das Fazit', 'conclusion // sonuç // zaključak']],
      [
        q('main_idea', 'Wie bewertet der Kritiker den Film insgesamt?', ['sehr positiv mit kleiner Kritik', 'sehr negativ', 'neutral, ohne Meinung'], 0),
        q('specific_information', 'Was macht die Lehrerin, um den Dieb zu finden?', ['Sie filmt heimlich im Lehrerzimmer.', 'Sie ruft die Polizei.', 'Sie fragt die Eltern.'], 0),
        TF('Im Film gibt es viele Verfolgungsjagden.', false),
        q('mc_comprehension', 'Was könnte manchen Zuschauern nicht gefallen?', ['das offene Ende', 'die Musik', 'die Schauspieler'], 0),
        q('contextual_vocabulary', '„auf eigene Faust" bedeutet:', ['allein, ohne Hilfe von anderen', 'mit Gewalt', 'mit der Polizei'], 0),
      ]),
    x: [
      Z('multiple_blanks', 'Das ist ein spannend___ Film mit ein___ überzeugend___ Hauptdarstellerin und großartig___ Musik.', [['er'], ['er'], ['en'], ['er']]),
      C('vocabulary_in_context', 'Am Ende hat der Kritiker ein ___: vier von fünf Sternen.', ['Fazit', 'Untertitel', 'Ermittlung'], 0),
    ],
  },
  6: {
    i: 'A book podcast. // Bir kitap podcast\'i. // Podcast o knjigama.',
    g: ['de-g-comparative-attributive', 'Listen for comparatives and superlatives before nouns: das spannendste Buch, eine kürzere Geschichte, die besten Romane. // İsimlerden önceki karşılaştırma ve üstünlük biçimlerine dikkat edin: das spannendste Buch, eine kürzere Geschichte, die besten Romane. // Obratite pažnju na komparativ i superlativ ispred imenica: das spannendste Buch, eine kürzere Geschichte, die besten Romane.',
      [['Für Anfänger empfehle ich ein kürzeres Buch.', 'For beginners I recommend a shorter book. // Yeni başlayanlara daha kısa bir kitap öneririm. // Za početnike preporučujem kraću knjigu.']]],
    v: [n('Roman', 'm', 'die Romane', 'novel // roman // roman'), n('Hörbuch', 'n', 'die Hörbücher', 'audiobook // sesli kitap // audio knjiga'), n('Autorin', 'f', 'die Autorinnen', 'author (female) // yazar (kadın) // autorica')],
    r: 'buch lesen',
    d: dl('Bücher-Podcast // Kitap podcast\'i // Podcast o knjigama', 'Podcast "Lesestoff": hosts Mareike and Dino talk about books for German learners. // "Lesestoff" podcast\'i: sunucular Mareike ve Dino Almanca öğrenenler için kitaplardan bahsediyor. // Podcast "Lesestoff": voditelji Mareike i Dino govore o knjigama za one koji uče njemački.', [
      ['Mareike', 'Willkommen bei „Lesestoff"! Heute geht es um Bücher für Leute, die Deutsch lernen. Dino, was ist dein Tipp?', 'Welcome to "Lesestoff"! Today it\'s about books for people learning German. Dino, what\'s your tip? // "Lesestoff"a hoş geldiniz! Bugün Almanca öğrenenler için kitaplar konusu. Dino, senin önerin ne? // Dobro došli u "Lesestoff"! Danas govorimo o knjigama za one koji uče njemački. Dino, šta ti preporučuješ?'],
      ['Dino', 'Ich empfehle „Tschick" von Wolfgang Herrndorf. Das ist für mich der lustigste deutsche Roman der letzten zwanzig Jahre. Zwei Jungen fahren mit einem gestohlenen Auto durch Ostdeutschland.', 'I recommend "Tschick" by Wolfgang Herrndorf. For me it\'s the funniest German novel of the last twenty years. Two boys drive through eastern Germany in a stolen car. // Wolfgang Herrndorf\'un "Tschick" kitabını öneririm. Bana göre son yirmi yılın en komik Alman romanı. İki genç çalıntı bir arabayla Doğu Almanya\'yı dolaşıyor. // Preporučujem "Tschick" Wolfganga Herrndorfa. Za mene je to najsmješniji njemački roman zadnjih dvadeset godina. Dva dječaka voze se ukradenim autom kroz istočnu Njemačku.'],
      ['Mareike', 'Ist die Sprache nicht zu schwer?', 'Isn\'t the language too difficult? // Dili çok zor değil mi? // Nije li jezik pretežak?'],
      ['Dino', 'Nein, die Sätze sind kurz, und der Erzähler ist vierzehn – er spricht wie ein Jugendlicher. Für B1 ist das perfekt.', 'No, the sentences are short, and the narrator is fourteen – he talks like a teenager. For B1 that\'s perfect. // Hayır, cümleler kısa ve anlatıcı on dört yaşında – bir genç gibi konuşuyor. B1 için mükemmel. // Ne, rečenice su kratke, a pripovjedač ima četrnaest godina – govori kao tinejdžer. Za B1 je savršeno.'],
      ['Mareike', 'Mein Tipp ist ein kürzeres Buch: „Die Mitte der Welt"? Nein – „Herkunft" von Saša Stanišić! Er kam als Kind aus Višegrad nach Heidelberg und erzählt von seiner Familie und vom Ankommen.', 'My tip is a shorter book: "The Centre of the World"? No – "Where You Come From" by Saša Stanišić! He came from Višegrad to Heidelberg as a child and tells about his family and about arriving. // Benim önerim daha kısa bir kitap: "Die Mitte der Welt"? Hayır – Saša Stanišić\'in "Herkunft"u! Çocukken Višegrad\'dan Heidelberg\'e gelmiş ve ailesini ve yeni bir yere alışmayı anlatıyor. // Moj prijedlog je kraća knjiga: "Die Mitte der Welt"? Ne – "Porijeklo" Saše Stanišića! Kao dijete je iz Višegrada došao u Heidelberg i priča o svojoj porodici i o dolasku.'],
      ['Dino', 'Ah, das hat 2019 den Deutschen Buchpreis gewonnen, oder? Aber ist das nicht schwieriger?', 'Ah, that won the German Book Prize in 2019, right? But isn\'t it harder? // Ah, o 2019\'da Alman Kitap Ödülü\'nü kazanmıştı, değil mi? Ama daha zor değil mi? // Ah, to je 2019. osvojilo Njemačku nagradu za knjigu, zar ne? Ali nije li teže?'],
      ['Mareike', 'Ein bisschen. Deshalb mein Rat: Hört zuerst das Hörbuch und lest dann mit. So versteht man viel mehr.', 'A bit. That\'s why my advice: first listen to the audiobook and then read along. That way you understand much more. // Biraz. Bu yüzden tavsiyem: Önce sesli kitabı dinleyin, sonra okuyarak takip edin. Böylece çok daha fazlasını anlarsınız. // Malo. Zato moj savjet: prvo slušajte audio knjigu, pa onda čitajte uz nju. Tako se razumije mnogo više.'],
    ]),
    x: [
      C('extended_listening', 'Warum ist „Tschick" laut Dino gut für B1?', ['kurze Sätze, jugendliche Sprache', 'Es ist sehr kurz.', 'Es gibt Bilder.'], 0),
      C('extended_listening', 'Was rät Mareike für „Herkunft"?', ['zuerst das Hörbuch hören, dann mitlesen', 'nur die erste Seite lesen', 'den Film sehen'], 0),
      Z('listen_complete', 'Das ist für mich der ___ deutsche Roman der letzten zwanzig Jahre.', [['lustigste']], null, { audio: 'Das ist für mich der lustigste deutsche Roman der letzten zwanzig Jahre.' }),
      C('speaker_intention', 'Warum sagt Mareike „Nein –" mitten im Satz?', ['Sie korrigiert sich selbst.', 'Sie mag das Buch nicht.', 'Sie widerspricht Dino.'], 0),
    ],
  },
  7: {
    i: 'Cinema and music in German. // Almanca sinema ve müzik. // Kino i muzika na njemačkom.',
    v: [n('Liedtext', 'm', 'die Liedtexte', 'song lyrics // şarkı sözü // tekst pjesme'), n('Kinokasse', 'f', 'die Kinokassen', 'box office // sinema gişesi // blagajna kina'), w('erfolgreich', 'adjective', 'successful // başarılı // uspješan')],
    r: 'kino musik film',
    rd: rd('Kino und Musik auf Deutsch', 'culture', `
Viele Deutschlernende fragen: Welche Filme und Lieder helfen beim Lernen? Hier sind ein paar Tipps aus Deutschland, Österreich und der Schweiz.

Kino: Fatih Akın, Sohn türkischer Eltern aus Hamburg, gehört zu den bekanntesten Regisseuren Deutschlands. Sein Film „Gegen die Wand" gewann 2004 den Goldenen Bären auf der Berlinale. Leichter für Anfänger ist seine Komödie „Soul Kitchen" über ein Restaurant in Hamburg. Einer der erfolgreichsten Filme an der Kinokasse war „Fack ju Göhte" – eine freche Schulkomödie mit viel Jugendsprache. Aus Österreich kommt die Serie „Vorstadtweiber", aus der Schweiz der Film „Die göttliche Ordnung" über das Frauenwahlrecht von 1971.

Musik: Deutsche Popmusik ist ideal zum Lernen, weil die Liedtexte oft klar und langsam gesungen werden. Die Toten Hosen, Mark Forster oder Juli sind bei Lernenden beliebt. Rap ist schwieriger, aber auch sehr populär – viele der größten Stars haben einen türkischen, kurdischen oder balkanischen Hintergrund. In Österreich singt man gern im Dialekt, zum Beispiel Wanda oder Seiler und Speer.

Unser Tipp: Suchen Sie den Liedtext im Internet, hören Sie das Lied mehrmals und singen Sie mit. Beim Singen merkt man sich Wörter besser als beim Lesen einer langen Liste.`,
      [['der Goldene Bär', 'Golden Bear (Berlinale award) // Altın Ayı (Berlinale ödülü) // Zlatni medvjed (nagrada Berlinala)'], ['frech', 'cheeky // yaramaz, küstah // drzak|bezobrazan'], ['das Frauenwahlrecht', 'women\'s suffrage // kadınların seçme hakkı // pravo glasa žena'], ['der Hintergrund', 'background // geçmiş, köken // porijeklo|pozadina'], ['mehrmals', 'several times // birkaç kez // više puta']],
      [
        q('specific_information', 'Welcher Film eignet sich laut Text besser für Anfänger?', ['„Soul Kitchen"', '„Gegen die Wand"', '„Vorstadtweiber"'], 0),
        q('mc_comprehension', 'Worum geht es in „Die göttliche Ordnung"?', ['um das Frauenwahlrecht in der Schweiz', 'um eine Schule in Berlin', 'um ein Restaurant'], 0),
        TF('Deutsche Popmusik ist zum Lernen schlecht, weil man die Texte nicht versteht.', false),
        q('main_idea', 'Was ist der wichtigste Tipp am Ende?', ['Liedtexte suchen, oft hören und mitsingen', 'nur Rap hören', 'lange Wortlisten lesen'], 0),
      ]),
    x: [
      M('definition_matching', [['der Regisseur', 'macht den Film'], ['der Liedtext', 'die Wörter eines Songs'], ['die Kinokasse', 'Hier kauft man Tickets – und hier misst man den Erfolg.'], ['der Untertitel', 'Text unten im Bild']]),
      W('open_question', 'Recommend a film, series or song in German (or from your country) to a classmate. Use at least one comparative and one superlative before a noun. (60–80 words) // Bir sınıf arkadaşınıza Almanca (veya kendi ülkenizden) bir film, dizi veya şarkı önerin. İsimden önce en az bir karşılaştırma ve bir üstünlük kullanın. (60–80 sözcük) // Preporučite kolegi film, seriju ili pjesmu na njemačkom (ili iz vaše zemlje). Koristite bar jedan komparativ i jedan superlativ ispred imenice. (60–80 riječi)', 60, 80, ['grammar', 'task'],
        'Ich empfehle dir die Serie „Babylon Berlin". Sie spielt im Berlin der 1920er-Jahre und hat die schönsten Kostüme, die ich je gesehen habe. Die Handlung ist kompliziert, aber sehr spannend. Wenn du einen leichteren Einstieg suchst, schau zuerst „Soul Kitchen" – das ist eine lustigere Geschichte mit einfacherer Sprache. Ich habe beide mit Untertiteln gesehen und dabei viel gelernt.', ['comparative before noun // isimden önce karşılaştırma // komparativ ispred imenice', 'superlative before noun // isimden önce üstünlük // superlativ ispred imenice']),
    ],
  },
  8: {
    i: 'My recommendation. // Benim önerim. // Moja preporuka.',
    v: [w('Das musst du unbedingt sehen!', 'phrase', 'You absolutely have to see that! // Bunu mutlaka izlemelisin! // To obavezno moraš pogledati!', { id: 'das-musst-du-unbedingt-sehen' }), vb('empfehlen', 'empfiehlt|empfahl|hat empfohlen', 'to recommend // önermek, tavsiye etmek // preporučiti')],
    r: 'spannend langweilig film serie',
    x: [
      P('presentation', { q: 'Recommend a film, series or book in 1–2 minutes: what it is about, who plays/wrote it, what is best about it, who it is for. Use comparatives and superlatives. // 1–2 dakikada bir film, dizi veya kitap önerin: ne hakkında, kim oynuyor/yazdı, en iyi yanı ne, kimler için. Karşılaştırma ve üstünlük kullanın. // Za 1–2 minute preporučite film, seriju ili knjigu: o čemu je, ko glumi/ko je napisao, šta je najbolje, za koga je. Koristite komparativ i superlativ.', model: 'Ich möchte euch heute die Serie „Dark" empfehlen. Das ist eine deutsche Science-Fiction-Serie über ein kleines Dorf, in dem Kinder verschwinden. Die Handlung ist eine der kompliziertesten, die ich kenne – es gibt Zeitreisen und vier verschiedene Zeitebenen. Aber genau das macht sie so spannend. Die Schauspieler sind großartig, und die Musik ist sehr düster. Für Leute, die leichtere Unterhaltung suchen, ist die Serie nichts. Aber wer gern nachdenkt, wird sie lieben. Mein Tipp: Schaut sie auf Deutsch mit Untertiteln – und macht euch Notizen!' }),
      R('interactive_conversation', 'A friend asks you for a series tip. // Bir arkadaşınız dizi önerisi istiyor. // Prijatelj vas pita za preporuku serije.', [
        ['Freundin', 'Ich suche eine neue Serie. Hast du einen Tipp?', 'I\'m looking for a new series. Do you have a tip? // Yeni bir dizi arıyorum. Önerin var mı? // Tražim novu seriju. Imaš li preporuku?'],
        LT(['Ja! Das musst du unbedingt sehen: eine Krimiserie aus Wien, die beste, die ich kenne.', 'Ja, Serie.', 'Ich sehe nie fern, tschüss.'], 0),
        ['Freundin', 'Ist sie nicht zu brutal? Ich mag lieber etwas Leichteres.', 'Isn\'t it too brutal? I prefer something lighter. // Çok vahşi değil mi? Daha hafif bir şey tercih ederim. // Nije li previše brutalna? Više volim nešto lakše.'],
        LT(['Nein, sie ist eher lustig. Aber wenn du eine ruhigere Serie willst, empfehle ich dir eine Komödie.', 'Ja, sehr brutal, das ist gut.', 'Leichter ist schlechter.'], 0),
      ]),
    ],
  },
  9: {
    i: 'An online review. // Bir çevrimiçi değerlendirme. // Online recenzija.',
    g: ['de-g-adjective-declension-full', 'In reviews, use adjectives with correct endings and comparatives/superlatives: ein spannender Anfang, das überraschendste Ende, eine bessere Wahl als … // Değerlendirmelerde doğru ekli sıfatlar ve karşılaştırma/üstünlük kullanın: ein spannender Anfang, das überraschendste Ende, eine bessere Wahl als … // U recenzijama koristite pridjeve s tačnim nastavcima i komparativ/superlativ: ein spannender Anfang, das überraschendste Ende, eine bessere Wahl als …',
      [['Der Anfang ist etwas langsam, aber das Ende ist das beste, das ich seit Langem gesehen habe.', 'The beginning is a bit slow, but the ending is the best I\'ve seen in a long time. // Başlangıç biraz yavaş ama son, uzun zamandır gördüğüm en iyisi. // Početak je malo spor, ali kraj je najbolji koji sam odavno vidio.']]],
    r: 'kritik beruehrend ueberzeugend handlung empfehlen',
    x: [
      W('description', 'Write an online review (80–100 words) of a film, series, book or album: short content, what you liked, what you didn\'t, recommendation, stars. Use at least four declined adjectives and one comparative or superlative before a noun. // Bir film, dizi, kitap veya albüm için çevrimiçi değerlendirme yazın (80–100 sözcük): kısa içerik, neyi beğendiniz, neyi beğenmediniz, öneri, yıldız. En az dört çekimli sıfat ve isimden önce bir karşılaştırma veya üstünlük kullanın. // Napišite online recenziju (80–100 riječi) filma, serije, knjige ili albuma: kratak sadržaj, šta vam se svidjelo, šta ne, preporuka, zvjezdice. Koristite bar četiri deklinirana pridjeva i jedan komparativ ili superlativ ispred imenice.', 80, 100, ['grammar', 'coherence', 'task'],
        '★★★★☆ Ein berührender Roman über Heimat\n\n„Herkunft" von Saša Stanišić erzählt die Geschichte eines Jungen, der mit seiner Familie aus Bosnien nach Heidelberg flieht. Am besten gefallen hat mir der humorvolle Ton: Trotz des traurigen Themas musste ich oft lachen. Die kurzen Kapitel machen das Lesen leichter. Ein kleiner Nachteil: Manche Teile springen zu schnell zwischen den Zeiten, das fand ich verwirrend. Trotzdem ist es eines der ehrlichsten Bücher, die ich in den letzten Jahren gelesen habe. Für alle, die selbst eine Migrationsgeschichte haben, ist es eine klare Empfehlung!',
        ['content, opinion, recommendation // içerik, görüş, öneri // sadržaj, mišljenje, preporuka', 'four declined adjectives // dört çekimli sıfat // četiri deklinirana pridjeva', 'comparative or superlative before noun // isimden önce karşılaştırma veya üstünlük // komparativ ili superlativ ispred imenice']),
      W('text_correction', 'Correct the four adjective-ending mistakes in this review. // Bu değerlendirmedeki dört sıfat eki hatasını düzeltin. // Ispravite četiri greške u pridjevskim nastavcima u ovoj recenziji.', 0, 0, ['grammar'],
        'Ein spannender Film mit einem tollen Schauspieler. Die neue Folge ist die beste der ganzen Staffel. Ich empfehle ihn allen jungen Leuten.', [], { source: 'Ein spannende Film mit einem tolle Schauspieler. Die neue Folge ist die besten der ganzen Staffel. Ich empfehle ihn allen junge Leuten.' }),
    ],
  },
  10: {
    i: 'Review: media, comparatives and superlatives before nouns. // Tekrar: medya, isimden önce karşılaştırma ve üstünlük. // Ponavljanje: mediji, komparativ i superlativ ispred imenice.',
    r: 'handlung hauptrolle schauspieler regisseur staffel folge komoedie krimi untertitel streamen spannend kritik roman hoerbuch liedtext erfolgreich empfehlen',
    x: [
      Z('multiple_blanks', 'Das war der ___ Abend des Jahres (schön). Ich suche ein ___ Buch (kurz). Sie hat die ___ Rolle bekommen (wichtig – Superlativ). Hast du keinen ___ Vorschlag? (gut – Komparativ)', [['schönste'], ['kürzeres'], ['wichtigste'], ['besseren']]),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Das ist einer der erfolgreichsten Filme.', 'Das ist einer der erfolgreichste Film.', 'Das ist einer von erfolgreichster Film.'], 0),
      M('word_matching', [['die Staffel', 'season // sezon // sezona'], ['der Roman', 'novel // roman // roman'], ['das Hörbuch', 'audiobook // sesli kitap // audio knjiga'], ['empfehlen', 'to recommend // önermek // preporučiti']]),
      I('translate_sentence', 'Translate: I am looking for a more exciting film. // Çevirin: Daha heyecanlı bir film arıyorum. // Prevedite: Tražim napetiji film.', ['Ich suche einen spannenderen Film.']),
      P('answer_spoken_question', { q: 'Was ist der beste Film oder die beste Serie, die Sie in diesem Jahr gesehen haben?', model: 'Der beste Film in diesem Jahr war für mich eine türkische Komödie. Sie war lustiger als alle Filme, die ich im Kino gesehen habe.' }),
    ],
  },
};
