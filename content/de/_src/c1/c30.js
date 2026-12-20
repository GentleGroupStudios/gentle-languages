const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Humour vocabulary: joke, punchline, irony, satire. // Mizah sözcükleri. // Vokabular humora.",
    v: [
      n('Ironie', 'f', '(kein Plural)', "irony // ironi // ironija"),
      n('Sarkasmus', 'm', '(kein Plural)', "sarcasm // alay, iğneleme // sarkazam"),
      n('Kalauer', 'm', 'die Kalauer', "corny pun // soğuk espri, kelime oyunu // otrcana igra riječi"),
      n('Selbstironie', 'f', '(kein Plural)', "self-irony // kendiyle dalga geçme // samoironija"),
      w('schlagfertig', 'adjective', "quick-witted // hazırcevap // duhovito spreman na odgovor"),
      w('jemanden auf den Arm nehmen', 'phrase', "to pull someone's leg // birine işletmek // nekoga zafrkavati"),
      n('Spott', 'm', '(kein Plural)', "mockery // alay // poruga|ruganje"),
      n('Parodie', 'f', 'die Parodien', "parody // parodi // parodija"),
    ],
    r: 'satire pointe ironisch augenzwinkernd',
    s: [
      s('Sie reagierte schlagfertig und hatte die Lacher sofort auf ihrer Seite.', "She reacted quick-wittedly and had the laughs on her side at once. // Hazırcevap bir tepki verdi ve kahkahaları hemen kendi tarafına çekti. // Reagovala je spremno i odmah imala smijeh publike na svojoj strani.", 'schlagfertig'),
      s('Du nimmst mich doch auf den Arm, oder?', "You're pulling my leg, aren't you? // Bana işletiyorsun, değil mi? // Zafrkavaš me, zar ne?", 'auf den Arm'),
    ],
    x: [
      M('definition_matching', [['die Ironie', 'man sagt das Gegenteil von dem, was man meint'], ['der Sarkasmus', 'bissige, verletzende Ironie'], ['die Parodie', 'übertriebene Nachahmung'], ['der Kalauer', 'einfacher, oft platter Wortwitz']]),
      K('word_categorization', [['eher freundlich', ['Selbstironie', 'augenzwinkernd', 'jemanden auf den Arm nehmen']], ['eher verletzend', ['Sarkasmus', 'Spott', 'Häme']]]),
      C('vocabulary_in_context', 'Der Komiker ___ sich gern selbst auf die Schippe – das macht ihn sympathisch.', ['nimmt', 'legt', 'bringt'], 0),
    ],
  },
  2: {
    i: "Reading: Teekesselchen and Kalauer – wordplay. // Okuma: Teekesselchen ve Kalauer – söz oyunları. // Čitanje: Teekesselchen i Kalauer – igre riječi.",
    g: ['de-g-wordplay-ambiguity', "Lexical ambiguity: homonyms (Bank, Schloss) and words whose gender changes the meaning (der/die Leiter). // Sözcüksel çok anlamlılık. // Leksička dvosmislenost.",
      [['Das Schloss am Schloss war verrostet.', "The lock on the castle was rusty. // Şatonun kilidi paslanmıştı. // Brava na dvorcu je bila zahrđala."]]],
    v: [n('Teekesselchen', 'n', 'die Teekesselchen', "word game with homonyms // eşsesli kelime oyunu // igra s homonimima"), n('Doppelsinn', 'm', '(kein Plural)', "double meaning // çift anlam // dvostruko značenje"), w('zweideutig', 'adjective', "ambiguous, suggestive // iki anlamlı // dvosmislen")],
    r: 'wortspiel mehrdeutig kalauer',
    rd: rd('Teekesselchen und Kalauer', 'article', `
„Mein Teekesselchen steht im Park, und man kann darauf sitzen. Mein anderes Teekesselchen verwahrt dein Geld.“ – Wer als Kind in Deutschland Teekesselchen gespielt hat, kennt die Antwort sofort: die Bank. Das Spiel ist denkbar einfach. Zwei Spielende einigen sich auf ein Wort mit zwei Bedeutungen und beschreiben abwechselnd „ihr“ Teekesselchen, bis die anderen es erraten. Nebenbei lernen Kinder dabei etwas, das Sprachwissenschaftler Homonymie und Polysemie nennen: dass ein Wort mehrere, manchmal völlig unverbundene Bedeutungen haben kann.

Das Deutsche bietet dafür reichlich Material. Ein Schloss kann man besichtigen oder aufschließen, am Ball kann man spielen oder tanzen, und ein Strauß ist mal ein Vogel, mal eine Handvoll Blumen. Besonders tückisch für Lernende sind Wörter, bei denen sich mit dem Artikel auch die Bedeutung ändert: der Leiter einer Abteilung steigt nur ungern auf die Leiter, der See liegt im Binnenland, die See dagegen ist das Meer.

Aus diesem Material entsteht auch der Kalauer – ein Wortwitz, über den man eher stöhnt als lacht. „Was ist grün und klopft an die Tür? Ein Klopfsalat.“ Oder: „Treffen sich zwei Jäger. Beide tot.“ Kalauer leben davon, dass sie bewusst platt sind; wer sie erzählt, erntet ein Augenrollen und freut sich darüber.

Anspruchsvoller ist das Wortspiel in Werbung und Schlagzeilen. Ein fiktiver Optiker wirbt mit „Wir haben Sie im Blick“, eine erfundene Bäckerei mit „Unser Brot – Ihr täglich Glück“. Solche Slogans funktionieren nur, wenn die Leserinnen und Leser die Doppeldeutigkeit erkennen. Für Lernende sind sie deshalb ein guter Test: Wer über ein deutsches Wortspiel lachen kann, hat ein hohes Sprachniveau erreicht.`,
      [['verwahren', "to keep safe // saklamak, korumak // čuvati"], ['tückisch', "tricky, treacherous // sinsi, aldatıcı // podmukao|varljiv"], ['stöhnen', "to groan // inlemek, of çekmek // stenjati|uzdahnuti"], ['platt', "flat, corny // sığ, basit // plitak|otrcan"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Wörter mit mehreren Bedeutungen und wie sie in Spiel, Witz und Werbung genutzt werden', 'um die Geschichte des Tees', 'um Kinderspiele im Allgemeinen'], 0),
        q('specific_information', 'Was ist ein Kalauer laut Text?', ['ein bewusst platter Wortwitz', 'ein politischer Witz', 'ein Werbeslogan'], 0),
        q('mc_comprehension', 'Warum sind „der See“ und „die See“ für Lernende tückisch?', ['Der Artikel ändert die Bedeutung.', 'Sie werden unterschiedlich ausgesprochen.', 'Beide bedeuten genau dasselbe.'], 0),
        TF('Die Werbeslogans im Text stammen von echten Firmen.', false),
      ]),
    x: [
      M('word_matching', [['der Strauß', 'Vogel / Blumen'], ['der Ball', 'Spielgerät / Tanzfest'], ['das Schloss', 'Gebäude / Verschluss'], ['der Zug', 'Bahn / Spielzug']]),
    ],
  },
  3: {
    i: "Structural ambiguity: Ich sah den Mann mit dem Fernglas. // Yapısal belirsizlik. // Strukturna dvosmislenost.",
    g: ['de-g-wordplay-ambiguity', "Structural ambiguity arises from attachment, genitives and scope; resolve it with word order, relative clauses or other prepositions. // Söz dizimi ya da ilgi cümlesiyle çözülür. // Razrješava se redom riječi ili relativnom rečenicom.",
      [['Die Befragung der Zeugen dauerte Stunden.', "The questioning of the witnesses (or: by the witnesses) took hours. // Tanıkların sorgulanması saatler sürdü. // Saslušanje svjedoka trajalo je satima."]]],
    v: [w('eindeutig', 'adjective', "unambiguous, clear // açık, tek anlamlı // jednoznačan", { id: 'eindeutig-sprache' }), w('missverständlich', 'adjective', "misleading, open to misunderstanding // yanlış anlaşılabilir // nejasan|podložan nesporazumu")],
    x: [
      C('mc_comprehension', '„Ich sah den Mann mit dem Fernglas.“ Welche Lesarten gibt es?', ['Ich benutzte das Fernglas – oder der Mann hatte ein Fernglas.', 'Nur: Der Mann hatte ein Fernglas.', 'Nur: Ich hatte ein Fernglas.'], 0),
      I('sentence_transformation', 'Eindeutig machen (der Mann trägt den Hut): Sie fotografierte den Mann mit dem Hut.', ['Sie fotografierte den Mann, der einen Hut trug.', 'Sie fotografierte den Mann, der den Hut trug.']),
      I('sentence_transformation', 'Eindeutig machen (die Frauen sind nicht unbedingt alt): Es kamen alte Männer und Frauen.', ['Es kamen Frauen und alte Männer.', 'Es kamen alte Männer und Frauen jeden Alters.']),
      C('correct_sentence_selection', 'Welche Schlagzeile ist eindeutig?', ['Polizei nimmt Dieb mit Hund fest – das Tier half bei der Suche.', 'Polizei nimmt Dieb mit Hund fest.', 'Dieb mit Hund festgenommen.'], 0),
    ],
  },
  4: {
    i: "Listening: political cabaret (fictional). // Dinleme: siyasi kabare (kurgusal). // Slušanje: politički kabare (izmišljeno).",
    v: [n('Kabarettist', 'm', 'die Kabarettisten', "cabaret artist // kabare sanatçısı // kabaretista"), w('überspitzt', 'adjective', "exaggerated (for effect) // abartılı // prenaglašen|zaoštren"), n('Seitenhieb', 'm', 'die Seitenhiebe', "dig, side-swipe // iğneleme, laf sokma // bockanje|žaoka")],
    r: 'kabarett satire ironie',
    d: dl("Politisches Kabarett // Siyasi kabare // Politički kabare", "A fictional cabaret artist mocks the bureaucracy around a digitalisation project. No real politicians are named. // Kurgusal bir kabare sanatçısı bir dijitalleşme projesindeki bürokrasiyle alay ediyor. // Izmišljeni kabaretista ismijava birokratiju oko projekta digitalizacije.", [
      ['Kabarettist', 'Gute Nachrichten, meine Damen und Herren: Die Digitalisierung der Verwaltung kommt voran! Seit letzter Woche kann man den Antrag auf einen digitalen Antrag online herunterladen.', "Good news, ladies and gentlemen: the digitalisation of the administration is progressing! Since last week you can download the application for a digital application online. // İyi haber bayanlar baylar: İdarenin dijitalleşmesi ilerliyor! Geçen haftadan beri dijital başvuru için başvuru formunu internetten indirebilirsiniz. // Dobre vijesti, dame i gospodo: digitalizacija uprave napreduje! Od prošle sedmice zahtjev za digitalni zahtjev možete preuzeti online."],
      ['Kabarettist', 'Dann druckt man ihn aus, unterschreibt ihn und schickt ihn per Fax. Fax! Das ist das Gerät, das im Museum neben dem Faustkeil steht.', "Then you print it, sign it and send it by fax. Fax! That's the device in the museum next to the hand axe. // Sonra çıktısını alıyor, imzalıyor ve faksla gönderiyorsunuz. Faks! Müzede taş baltanın yanında duran cihaz. // Onda ga odštampate, potpišete i pošaljete faksom. Faks! To je uređaj koji u muzeju stoji pored kamene sjekire."],
      ['Kabarettist', 'Der zuständige Staatssekretär – ein Mann, der „Cloud“ für eine Wetterlage hält – sagt, man sei „auf einem guten Weg“. Ja. Auf dem Weg ins Jahr 1995 sind wir sehr gut unterwegs.', "The responsible state secretary – a man who thinks 'cloud' is a weather condition – says we are 'on a good path'. Yes. We're making excellent progress on the path to 1995. // Sorumlu müsteşar – 'bulut'u hava durumu sanan bir adam – 'iyi bir yolda olduğumuzu' söylüyor. Evet. 1995 yılına giden yolda çok iyi ilerliyoruz. // Nadležni državni sekretar – čovjek koji misli da je 'cloud' vremenska prilika – kaže da smo 'na dobrom putu'. Da. Na putu u 1995. godinu napredujemo odlično."],
      ['Publikum', '(Lachen, Applaus)', "(laughter, applause) // (kahkaha, alkış) // (smijeh, aplauz)"],
      ['Kabarettist', 'Aber ich will nicht ungerecht sein. Es gibt Fortschritte. Die Warteschleife am Telefon hat jetzt Musik. In vier Sprachen.', "But I don't want to be unfair. There is progress. The phone queue now has music. In four languages. // Ama haksızlık etmek istemem. İlerleme var. Telefondaki bekleme hattında artık müzik çalıyor. Dört dilde. // Ali ne želim biti nepravedan. Ima napretka. Čekanje na telefonu sad ima muziku. Na četiri jezika."],
    ]),
    x: [
      C('extended_listening', 'Was kritisiert der Kabarettist?', ['die langsame und umständliche Digitalisierung der Verwaltung', 'das Wetter', 'Museen'], 0),
      C('speaker_intention', 'Wie ist „Auf dem Weg ins Jahr 1995 sind wir sehr gut unterwegs“ gemeint?', ['ironisch – die Verwaltung ist technisch rückständig', 'als echtes Lob', 'als historische Information'], 0),
      C('extended_listening', 'Welcher „Fortschritt“ wird am Ende genannt?', ['Musik in der Telefon-Warteschleife in vier Sprachen', 'ein neues Online-Portal', 'kürzere Wartezeiten'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Seit letzter Woche kann man den Antrag auf einen digitalen Antrag online herunterladen.'], { audio: 'Seit letzter Woche kann man den Antrag auf einen digitalen Antrag online herunterladen.' }),
    ],
  },
  5: {
    i: "Lexical ambiguity: Bank, Schloss, Leiter – homonyms for effect. // Sözcüksel belirsizlik: Bank, Schloss, Leiter. // Leksička dvosmislenost.",
    g: ['de-g-wordplay-ambiguity', "Homonyms with different genders: der/die Leiter, der/die Kiefer, das/die Steuer, der/die See, der/das Band. // Farklı cinsiyetli eşsesliler. // Homonimi različitog roda.",
      [['Das Band zwischen den beiden Brüdern war eng; trotzdem gründeten sie keine gemeinsame Band.', "The bond between the two brothers was close; still they didn't start a band together. // İki kardeş arasındaki bağ güçlüydü; yine de birlikte grup kurmadılar. // Veza između dvojice braće bila je bliska; ipak nisu osnovali zajednički bend."]]],
    v: [n('Homonym', 'n', 'die Homonyme', "homonym // eşsesli sözcük // homonim"), n('Steuer', 'n', 'die Steuer', "steering wheel // direksiyon // volan", { id: 'steuer-lenkrad' }), n('Kiefer', 'f', 'die Kiefern', "pine tree // çam ağacı // bor", { id: 'kiefer-baum' })],
    x: [
      C('article_selection', 'Im Wald stehen vor allem ___ Kiefern.', ['die (Plural von die Kiefer)', 'die (Plural von der Kiefer)', 'der'], 0),
      Z('multiple_blanks', 'Nach dem Unfall saß er nie wieder am ___ (Lenkrad). Er hatte sich ___ (Knochen) gebrochen.', [['Steuer', ['Steuer', 'Steuern', 'Steuers']], ['den Kiefer', ['den Kiefer', 'die Kiefer', 'das Kiefer']]]),
      W('short_message', "Write a slogan for a fictional business (café, bike shop, language school …) using a word with two meanings, and explain the pun in one sentence (30–50 words). // Kurgusal bir işletme için iki anlamlı bir sözcükle slogan yazın ve açıklayın (30–50 sözcük). // Napišite slogan za izmišljenu firmu s riječju dvostrukog značenja i objasnite je (30–50 riječi).", 30, 50, ['vocabulary', 'clarity', 'task'],
        'Fiktive Fahrradwerkstatt „Speiche“: „Bei uns läuft alles rund.“ – Das Wortspiel: „rund laufen“ heißt umgangssprachlich „gut funktionieren“, und gleichzeitig drehen sich Räder wörtlich rund. Der Slogan verbindet also Qualität mit dem Produkt.',
        ["two meanings // iki anlam // dva značenja", "explanation // açıklama // objašnjenje", "labelled fictional // kurgusal olarak belirtilmiş // označeno kao izmišljeno"]),
    ],
  },
  6: {
    i: "Reading: an ironic gloss – detecting irony signals. // Okuma: ironik bir köşe yazısı. // Čitanje: ironična glosa.",
    g: ['de-g-wordplay-ambiguity', "Irony signals: exaggeration, quotation marks, register clash, natürlich / selbstverständlich, praise for obviously bad things. // İroni işaretleri. // Signali ironije.",
      [['Natürlich ist es völlig normal, dass ein Zug zwanzig Minuten an einem leeren Bahnsteig wartet.', "Of course it's completely normal for a train to wait twenty minutes at an empty platform. // Tabii ki bir trenin boş bir peronda yirmi dakika beklemesi gayet normal. // Naravno, sasvim je normalno da voz čeka dvadeset minuta na praznom peronu."]]],
    v: [n('Ironiesignal', 'n', 'die Ironiesignale', "irony marker // ironi işareti // signal ironije"), w('vorgeblich', 'adjective', "ostensible, purported // görünüşte, sözde // tobožnji|navodni")],
    r: 'glosse ironisch ueberspitzt',
    rd: rd('Eine ironische Glosse', 'essay', `
Fiktives Beispiel

Endlich: die perfekte Baustelle

Man muss es einfach einmal loben: Die Baustelle an der Hauptstraße ist ein Meisterwerk. Seit nunmehr drei Jahren gibt sie uns allen das gute Gefühl, dass sich in unserer Stadt etwas bewegt – wenn auch nicht der Verkehr.

Besonders gelungen ist die „vorübergehende“ Umleitung. Wer früher in fünf Minuten zum Bahnhof kam, erlebt heute eine abwechslungsreiche Stadtrundfahrt von einer halben Stunde, inklusive Besichtigung sämtlicher Gewerbegebiete. Kostenlos! Wo gibt es das sonst?

Auch die Kommunikation der Stadt verdient höchste Anerkennung. Das Schild „Fertigstellung voraussichtlich Herbst“ wurde vorbildlich gewartet; nur die Jahreszahl wurde sicherheitshalber weggelassen. So bleibt die Spannung erhalten.

Kritikerinnen und Kritiker bemängeln, an manchen Tagen sei auf der Baustelle niemand zu sehen. Diese Menschen verkennen natürlich, dass auch Bagger Ruhepausen brauchen. Und wer sagt eigentlich, dass eine Baustelle fertig werden muss? Vielleicht ist sie längst ein Kunstwerk – eine Installation über die Vergänglichkeit aller Pläne.

Ich jedenfalls werde sie vermissen, wenn sie eines Tages verschwindet. Also etwa 2040.`,
      [['nunmehr', "now (formal) // artık // sada već"], ['bemängeln', "to criticise, find fault with // kusur bulmak // zamjerati"], ['verkennen', "to fail to recognise // yanlış değerlendirmek // pogrešno procijeniti|ne prepoznati"], ['die Vergänglichkeit', "transience // geçicilik // prolaznost"]],
      [
        q('main_idea', 'Was ist die eigentliche Botschaft der Glosse?', ['Die Baustelle dauert viel zu lange und ist schlecht organisiert.', 'Die Baustelle ist ein Meisterwerk.', 'Die Stadt hat eine schöne Umleitung gebaut.'], 0),
        q('specific_information', 'Was fehlt auf dem Schild?', ['die Jahreszahl', 'die Jahreszeit', 'der Name der Firma'], 0),
        q('mc_comprehension', 'Welches Ironiesignal enthält „Kostenlos! Wo gibt es das sonst?“?', ['vorgebliches Lob für etwas offensichtlich Negatives', 'eine Statistik', 'ein Zitat'], 0),
        TF('Die Autorin oder der Autor freut sich wirklich auf das Jahr 2040.', false),
      ]),
    x: [
      K('word_categorization', [['Ironiesignal', ['„vorübergehende“ in Anführungszeichen', 'Kostenlos! Wo gibt es das sonst?', 'Diese Menschen verkennen natürlich …']], ['sachliche Information', ['seit drei Jahren', 'Umleitung von einer halben Stunde']]]),
    ],
  },
  7: {
    i: "Dialogue: Was that ironic? Clarifying sarcasm. // Diyalog: Bu ironik miydi? // Dijalog: Je li to bilo ironično?",
    v: [w('Wie war das gemeint?', 'phrase', "How was that meant? // Bu ne anlamda söylendi? // Kako je to mišljeno?", { id: 'wie-war-das-gemeint' }), w('nicht böse gemeint', 'phrase', "no offence meant // kötü niyetle söylenmedi // nije zlonamjerno"), w('humorlos', 'adjective', "humourless // espri anlayışı olmayan // bez smisla za humor")],
    r: 'ironie sarkasmus jemanden-auf-den-arm-nehmen',
    d: dl("War das ironisch gemeint? // Bu ironik miydi? // Je li to bilo ironično?", "New team member Darius isn't sure how to take a comment from colleague Birgit. // Yeni ekip üyesi Darius, meslektaşı Birgit'in yorumunu nasıl anlaması gerektiğinden emin değil. // Novi član tima Darius nije siguran kako da shvati Birgitin komentar.", [
      ['Birgit', 'Na, Darius, schon wieder der Erste im Büro? Du machst uns ja alle schlecht.', "Well, Darius, first in the office again? You're making us all look bad. // Eee Darius, yine ofise ilk sen mi geldin? Hepimizi kötü gösteriyorsun. // E, Dariuse, opet prvi u uredu? Sve nas ćeš ocrniti."],
      ['Darius', 'Äh … Entschuldigung. Wie war das gemeint? Soll ich später kommen?', "Er … sorry. How was that meant? Should I come later? // Ee … pardon. Bu ne anlamda? Daha geç mi geleyim? // Ovaj … izvini. Kako je to mišljeno? Da dolazim kasnije?"],
      ['Birgit', '(lacht) Nein, nein! Das war nur ein Spaß. Nicht böse gemeint. Ich finde es super, dass du so motiviert bist.', "(laughs) No, no! It was just a joke. No offence meant. I think it's great that you're so motivated. // (güler) Hayır, hayır! Şakaydı. Kötü niyetle söylemedim. Bu kadar motive olman harika. // (smije se) Ne, ne! Šalila sam se. Nije zlonamjerno. Super mi je što si tako motivisan."],
      ['Darius', 'Ah, okay. In meiner Sprache würde man so etwas eher nicht sagen, deshalb war ich unsicher.', "Ah, OK. In my language you wouldn't really say something like that, so I wasn't sure. // Ha, tamam. Benim dilimde böyle bir şey pek söylenmez, o yüzden emin olamadım. // Aha, dobro. Na mom jeziku se tako nešto baš ne bi reklo, zato nisam bio siguran."],
      ['Birgit', 'Versteh ich total. Ironie ist schwierig in einer Fremdsprache. Frag ruhig immer nach – lieber einmal zu viel als einmal zu wenig.', "I totally get it. Irony is hard in a foreign language. Always feel free to ask – better once too often than once too few. // Çok iyi anlıyorum. Yabancı dilde ironi zor. Her zaman sormaktan çekinme – bir kez fazla sormak az sormaktan iyidir. // Potpuno razumijem. Ironija je teška na stranom jeziku. Slobodno uvijek pitaj – bolje jednom previše nego jednom premalo."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum fragt Darius nach?', ['Er ist unsicher, ob Birgits Bemerkung ironisch oder ernst gemeint war.', 'Er hat Birgit akustisch nicht verstanden.', 'Er will früher nach Hause.'], 0),
      C('appropriate_response', 'Ein Kollege sagt mit unbewegter Miene: „Tolle Idee, das Meeting auf Freitag 17 Uhr zu legen.“ Sie sind unsicher. Was sagen Sie?', ['Meinst du das ernst oder ironisch?', 'Danke, ich weiß.', 'Freitag passt mir auch nicht.'], 0),
      R('guided_conversation', "Someone makes an ironic remark about your work. React: clarify, then answer with light self-irony. // Biri işinizle ilgili ironik bir yorum yapıyor. Netleştirin ve hafif öz ironiyle cevap verin. // Neko daje ironičan komentar o vašem radu. Razjasnite i odgovorite uz blagu samoironiju.", [
        ['Kollege', 'Wow, deine Präsentation hatte ja nur 48 Folien. Sehr knapp.', "Wow, your presentation only had 48 slides. Very concise. // Vay, sunumun sadece 48 slayttı. Çok kısa. // Vau, tvoja prezentacija imala je samo 48 slajdova. Baš sažeto."],
        LT(['Ich nehme an, das war ironisch gemeint? … Stimmt, nächstes Mal kürze ich auf 47.', 'Danke für das Lob!', 'Das ist eine Frechheit!'], 0),
      ]),
    ],
  },
  8: {
    i: "Culture: Do Germans have a sense of humour? Discussing a stereotype. // Kültür: Almanların espri anlayışı var mı? // Kultura: Imaju li Nijemci smisla za humor?",
    c: "Austrian humour is often associated with 'Schmäh' – a mix of charm, irony and black humour, particularly in Vienna. // Avusturya mizahı genellikle 'Schmäh' ile ilişkilendirilir. // Austrijski humor često se povezuje sa 'Schmäh'.",
    v: [n('Klischee', 'n', 'die Klischees', "cliché, stereotype // klişe // klišej", { id: 'klischee-humor' }), w('trocken', 'adjective', "dry (humour) // kuru (espri) // suh (humor)", { id: 'trocken-humor' }), n('Schmäh', 'm', '(kein Plural)', "Viennese humour, banter (Austria) // Viyana mizahı // bečki humor (Austrija)")],
    r: 'satire kabarett selbstironie',
    rd: rd('Haben Deutsche Humor?', 'culture', `
Kaum ein Klischee über Deutschland hält sich so hartnäckig wie dieses: Die Deutschen hätten keinen Humor. In internationalen Umfragen und Witzen tauchen sie gern als pünktlich, fleißig und ernst auf. Doch wer genauer hinsieht, findet eine vielfältige Humorlandschaft.

Da ist zum einen eine lange Tradition des Kabaretts, das politische Missstände mit spitzer Zunge kommentiert, sowie Satiremagazine und Satiresendungen im Fernsehen. Da ist der feinsinnige Humor eines Loriot (Vicco von Bülow, 1923–2011), der in Sketchen über verkorkste Gespräche zwischen Eheleuten oder steife Festessen die deutsche Bürgerlichkeit liebevoll vorführte. Da sind regionale Traditionen wie der Karneval im Rheinland mit seinen Büttenreden. Und da ist ein trockener, oft lakonischer Alltagshumor, der Fremden leicht entgeht, weil er ohne Lachen und ohne Augenzwinkern auskommt.

Woher kommt dann das Klischee? Eine mögliche Erklärung liegt in der Arbeitskultur: In vielen beruflichen Situationen gilt in Deutschland eine klare Trennung von Sachebene und Beziehungsebene. Wer im Meeting keine Witze macht, ist deshalb nicht humorlos, sondern folgt einer Norm. Hinzu kommt, dass Humor stark an Sprache gebunden ist. Wortspiele, Anspielungen und Ironie lassen sich schwer übersetzen, und was nicht verstanden wird, wirkt schnell ernst.

Klischees sagen oft mehr über die Betrachter als über die Betrachteten. Ob ein Volk „Humor hat“, lässt sich ohnehin kaum messen – Menschen lachen überall, nur nicht immer über dasselbe.`,
      [['hartnäckig', "persistent // inatçı, kalıcı // uporan|tvrdokoran"], ['feinsinnig', "subtle, refined // ince zevkli // suptilan|profinjen"], ['verkorkst', "botched, messed up // berbat edilmiş // zabrljan"], ['die Büttenrede', "carnival speech (in rhyme, Rhineland) // karnaval konuşması // karnevalski govor"], ['lakonisch', "laconic // az ve öz // lakoničan"]],
      [
        q('main_idea', 'Wie bewertet der Text das Klischee vom humorlosen Deutschen?', ['als zu einfach; es gibt vielfältige Humorformen, und das Klischee hat andere Gründe', 'als völlig zutreffend', 'als wissenschaftlich bewiesen'], 0),
        q('specific_information', 'Wer war Loriot?', ['ein Humorist, der die deutsche Bürgerlichkeit liebevoll vorführte', 'ein Politiker', 'ein Karnevalsprinz'], 0),
        q('mc_comprehension', 'Welche zwei Erklärungen für das Klischee nennt der Text?', ['Trennung von Sach- und Beziehungsebene im Beruf und die Sprachgebundenheit von Humor', 'Wetter und Essen', 'Schule und Religion'], 0),
      ]),
    x: [
      W('argument', "Discuss (150–180 words): 'Humour does not translate.' Use examples from your own languages and experience. Stay balanced; avoid stereotypes about any group. // Tartışın (150–180 sözcük): 'Mizah tercüme edilemez.' // Raspravite (150–180 riječi): 'Humor se ne može prevesti.'", 150, 180, ['coherence', 'structure', 'vocabulary', 'task'],
        'Die These, Humor lasse sich nicht übersetzen, ist meines Erachtens nur teilweise richtig. Zutreffend ist sie für Wortspiele: Ein Kalauer wie „Klopfsalat“ funktioniert nur, wenn man „Kopfsalat“ und „klopfen“ kennt; übersetzt bleibt nichts übrig. Ähnlich ist es mit Anspielungen auf Politiker, Fernsehsendungen oder Lieder, die nur ein bestimmtes Publikum kennt.\n\nAndererseits gibt es Humor, der fast überall verstanden wird. Situationskomik – jemand rutscht aus, ein Plan geht schief – braucht kaum Sprache. Auch Selbstironie und das Lachen über Alltagsprobleme verbinden Menschen über Grenzen hinweg. Als ich die ersten Monate in Deutschland war, habe ich mit Kolleginnen aus vier Ländern über die Bürokratie gelacht, obwohl wir alle unterschiedliche Muttersprachen hatten.\n\nFazit: Nicht der Humor ist unübersetzbar, sondern seine sprachliche Verpackung. Wer eine Sprache lernt, lernt deshalb auch, worüber man in ihr lacht – und das ist vielleicht der schönste Beweis, dass man angekommen ist.',
        ["thesis and counter-argument // tez ve karşı argüman // teza i protuargument", "own examples // kendi örnekleri // vlastiti primjeri", "no stereotypes // klişe yok // bez stereotipa"]),
    ],
  },
  9: {
    i: "Writing: a short satirical text. // Yazma: kısa bir hiciv metni. // Pisanje: kratki satirični tekst.",
    g: ['de-g-wordplay-ambiguity', "Satire uses exaggeration, mock praise, official register for absurd content and wordplay. // Hiciv abartı, sahte övgü ve resmî üslup kullanır. // Satira koristi pretjerivanje, lažnu pohvalu i službeni registar.",
      [['Das Ministerium für Wartezeiten teilt mit, dass Wartezeiten künftig digital verlängert werden.', "The Ministry of Waiting Times announces that waiting times will be extended digitally in future. // Bekleme Süreleri Bakanlığı, bekleme sürelerinin bundan böyle dijital olarak uzatılacağını duyurdu. // Ministarstvo za čekanje saopštava da će se čekanje ubuduće produžavati digitalno."]]],
    v: [w('bitterböse', 'adjective', "scathing, darkly satirical // acımasızca alaycı // zajedljivo zao"), vb('verulken', 'verulkt|verulkte|hat verulkt', "to make fun of // dalga geçmek // zafrkavati|ismijavati")],
    r: 'ueberzeichnen ueberspitzt ironiesignal parodie',
    x: [
      W('story', "Write a short satirical text (180–220 words) in the form of a fictional press release or news item about an everyday annoyance (e.g. self-service checkouts, endless app updates, meetings). Use mock praise, official language and at least one pun. Label it as satire/fiction. // Gündelik bir sıkıntı hakkında kurgusal bir basın bülteni biçiminde kısa bir hiciv yazın (180–220 sözcük). // Napišite kratki satirični tekst (180–220 riječi) u formi izmišljenog saopštenja o svakodnevnoj smetnji.", 180, 220, ['vocabulary', 'formality', 'coherence', 'task'],
        'Satire – fiktive Pressemitteilung\n\nSupermarktkette „FrischFix“ schafft Kassierer endgültig ab – und ersetzt sie durch Kundschaft\n\nDie Supermarktkette FrischFix freut sich, einen weiteren Meilenstein der Kundenorientierung bekannt zu geben: Ab sofort dürfen Kundinnen und Kunden an allen Kassen selbst scannen, wiegen, einpacken und bezahlen. „Wir geben den Menschen damit etwas zurück, das ihnen lange vorenthalten wurde: Verantwortung“, erklärte ein Unternehmenssprecher.\n\nIn einer zweiten Ausbaustufe sollen Kundinnen und Kunden auch Regale auffüllen und abends den Boden wischen dürfen. Als Dank erhalten besonders fleißige Einkäufer ein Namensschild und einen Platz im Dienstplan.\n\nKritik, die Selbstbedienungskasse melde zu oft „Unerwarteter Artikel im Ablagebereich“, weist das Unternehmen zurück. Es handle sich nicht um einen Fehler, sondern um eine „philosophische Einladung, über Erwartungen nachzudenken“.\n\nAuf die Frage, ob die Preise nun sinken würden, reagierte der Sprecher mit Unverständnis: „Preise sind bei uns Kopfsache. Und die Kasse ist jetzt ja Ihre Sache.“\n\nFrischFix – Wir machen das. Also Sie.',
        ["labelled satire // hiciv olarak belirtilmiş // označeno kao satira", "mock praise // sahte övgü // lažna pohvala", "official register // resmî üslup // službeni registar", "pun // kelime oyunu // igra riječi"]),
    ],
  },
  10: {
    i: "Review: humour and irony. // Tekrar: mizah ve ironi. // Ponavljanje: humor i ironija.",
    g: ['de-g-wordplay-ambiguity', "Ambiguity can be a stylistic device (humour, advertising) or a mistake (formal texts). // Belirsizlik bir üslup aracı ya da hata olabilir. // Dvosmislenost može biti stilsko sredstvo ili greška.",
      [['In einem Vertrag sollte jede Formulierung eindeutig sein.', "In a contract every wording should be unambiguous. // Bir sözleşmede her ifade açık olmalıdır. // U ugovoru svaka formulacija treba biti jednoznačna."]]],
    r: 'ironie sarkasmus kalauer selbstironie schlagfertig parodie teekesselchen doppelsinn zweideutig missverstaendlich kabarettist seitenhieb vorgeblich humorlos bitterboese verulken',
    x: [
      M('definition_matching', [['schlagfertig', 'reagiert schnell und witzig'], ['der Seitenhieb', 'kleine, nebenbei geäußerte Kritik'], ['zweideutig', 'mit zwei möglichen Bedeutungen'], ['vorgeblich', 'angeblich, nur zum Schein']]),
      C('article_selection', 'Welcher Artikel? ___ See (= das Meer) war stürmisch.', ['Die', 'Der', 'Das'], 0),
      I('sentence_transformation', 'Eindeutig machen (die Lehrerin bewertet): Die Bewertung der Lehrerin war fair.', ['Die Bewertung durch die Lehrerin war fair.']),
      C('scenario_decision', 'Jemand sagt bei strömendem Regen: „Herrliches Wetter heute!“ Was ist das?', ['Ironie', 'ein Kalauer', 'ein Teekesselchen'], 0),
    ],
  },
};
