const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Idioms with body parts: Hals- und Beinbruch! // Vücut bölümleriyle deyimler. // Idiomi s dijelovima tijela.",
    v: [
      n('Redewendung', 'f', 'die Redewendungen', "idiom, set phrase // deyim // idiom|frazem"),
      w('Hals- und Beinbruch!', 'phrase', "Break a leg! Good luck! // Bol şans! (lit. boyun ve bacak kırığı) // Sretno! (dosl. slomljen vrat i noga)"),
      w('jemandem die Daumen drücken', 'phrase', "to keep one's fingers crossed for someone // birine şans dilemek // držati nekome palčeve"),
      w('etwas auf dem Herzen haben', 'phrase', "to have something on one's mind // içinde bir dert olmak // imati nešto na srcu"),
      w('die Nase voll haben', 'phrase', "to be fed up // bıkmış olmak // biti sit nečega"),
      w('ein Auge zudrücken', 'phrase', "to turn a blind eye // göz yummak // progledati kroz prste"),
      w('sich etwas hinter die Ohren schreiben', 'phrase', "to make sure to remember something (as a lesson) // kulağına küpe etmek // zapamtiti nešto (kao pouku)"),
      w('jemandem auf der Zunge liegen', 'phrase', "to be on the tip of one's tongue // dilinin ucunda olmak // biti nekome na vrh jezika"),
      w('den Kopf verlieren', 'phrase', "to lose one's head, to panic // aklını kaybetmek, paniğe kapılmak // izgubiti glavu"),
      w('mit einem blauen Auge davonkommen', 'phrase', "to get off lightly // ucuz atlatmak // proći s manjom štetom"),
    ],
    r: 'auge kopf',
    s: [
      s('Morgen hast du deine Prüfung? Ich drücke dir die Daumen!', "You've got your exam tomorrow? I'll keep my fingers crossed for you! // Yarın sınavın mı var? Sana şans diliyorum! // Sutra imaš ispit? Držim ti palčeve!", 'drücke dir die Daumen'),
      s('Bei dem Unfall ist er zum Glück mit einem blauen Auge davongekommen.', "Luckily he got off lightly in the accident. // Kazayı neyse ki ucuz atlattı. // U nesreći je srećom prošao s manjom štetom.", 'mit einem blauen Auge davongekommen'),
    ],
    x: [
      M('definition_matching', [['die Nase voll haben', 'genug von etwas haben'], ['ein Auge zudrücken', 'etwas nicht so streng sehen'], ['den Kopf verlieren', 'in Panik geraten'], ['jemandem auf der Zunge liegen', 'man kommt gerade nicht auf ein Wort']]),
      C('vocabulary_in_context', 'Du siehst traurig aus. Hast du etwas auf dem ___?', ['Herzen', 'Kopf', 'Auge'], 0),
      C('appropriate_response', 'Ihre Freundin hat morgen ein Vorstellungsgespräch. Was sagen Sie?', ['Ich drücke dir die Daumen!', 'Ich habe die Nase voll!', 'Schreib dir das hinter die Ohren!'], 0),
      I('vocabulary_recall', 'Ergänzen Sie die Redewendung: Diesen Fehler mache ich nie wieder – das schreibe ich mir hinter die ___.', ['Ohren']),
    ],
  },
  2: {
    i: "Where do idioms come from? Popular explanations – and why they are not always certain. // Deyimler nereden geliyor? Yaygın açıklamalar – ve neden her zaman kesin değiller. // Odakle dolaze idiomi? Popularna objašnjenja – i zašto nisu uvijek sigurna.",
    v: [
      n('Sprachgeschichte', 'f', '(kein Plural)', "history of language // dil tarihi // historija jezika"),
      w('gesichert', 'adjective', "established, certain // kesinleşmiş // utvrđen|siguran"),
      n('Volksetymologie', 'f', 'die Volksetymologien', "folk etymology // halk etimolojisi // narodna etimologija"),
    ],
    r: 'herkunft redewendung hals-und-beinbruch bahnhof bank',
    rd: rd('Woher kommt eigentlich …?', 'culture', `
Viele Redewendungen benutzen wir, ohne über ihre Herkunft nachzudenken. Fragt man doch einmal nach, hört man oft spannende Geschichten. Allerdings sollte man vorsichtig sein: Für viele Wendungen gibt es mehrere Erklärungen, und nicht alle sind sprachgeschichtlich gesichert. Manchmal handelt es sich um Volksetymologie – also um eine nachträglich erfundene, plausible Geschichte.

„Jemandem auf den Leim gehen“ bedeutet, auf einen Trick hereinzufallen. Diese Erklärung gilt als recht sicher: Früher wurden Vögel mit klebrigem Leim gefangen, den man auf Äste strich. Wer sich darauf setzte, kam nicht mehr los.

„Etwas auf die lange Bank schieben“ heißt, eine Aufgabe zu verschieben. Eine verbreitete Erklärung lautet, dass in Gerichten und Ämtern früher Akten in langen, truhenartigen Bänken aufbewahrt wurden – was dort landete, wurde nicht so schnell bearbeitet.

Bei „Hals- und Beinbruch“ ist die Lage unklarer. Oft liest man, der Ausdruck gehe auf eine jiddische oder hebräische Segensformel zurück, die so ähnlich klang und „Glück und Segen“ bedeutete. Andere halten es für einen alten Aberglauben: Man wünscht das Schlechte, um das Unglück zu täuschen. Welche Erklärung stimmt, ist umstritten.

Auch „Ich verstehe nur Bahnhof“ wird gern mit einer Geschichte verbunden: Soldaten, die am Ende des Ersten Weltkriegs nur noch nach Hause wollten, hätten bei allem anderen abgeschaltet und nur noch das Wort „Bahnhof“ gehört. Ob das wirklich der Ursprung ist, lässt sich jedoch schwer belegen.

Für den Alltag ist die Herkunft ohnehin zweitrangig. Wichtig ist, dass man die Bedeutung kennt – und weiß, in welcher Situation eine Redewendung passt.`,
      [['nachträglich', "subsequently, after the fact // sonradan // naknadno"], ['klebrig', "sticky // yapışkan // ljepljiv"], ['die Akte', "file, record // dosya // spis|akt"], ['die Segensformel', "blessing formula // dua kalıbı // formula blagoslova"], ['zweitrangig', "secondary // ikinci derecede önemli // drugorazredan"]],
      [
        q('main_idea', 'Was ist die wichtigste Botschaft des Textes?', ['Für die Herkunft vieler Redewendungen gibt es Erklärungen, aber nicht alle sind gesichert.', 'Alle Redewendungen kommen aus dem Jiddischen.', 'Redewendungen sollte man nicht benutzen.'], 0),
        q('specific_information', 'Welche Erklärung gilt laut Text als recht sicher?', ['die Erklärung zu „jemandem auf den Leim gehen“', 'die Erklärung zu „Hals- und Beinbruch“', 'die Erklärung zu „Ich verstehe nur Bahnhof“'], 0),
        q('mc_comprehension', 'Was ist Volksetymologie?', ['eine später erfundene, plausible Geschichte zur Herkunft eines Wortes', 'die offizielle Wortgeschichte im Wörterbuch', 'ein Dialekt'], 0),
        TF('Laut Text ist eindeutig bewiesen, dass „Ich verstehe nur Bahnhof“ von Soldaten stammt.', false),
        q('contextual_vocabulary', '„Die Herkunft ist zweitrangig“ bedeutet:', ['Sie ist weniger wichtig.', 'Sie ist doppelt so wichtig.', 'Sie ist unbekannt.'], 0),
      ]),
    x: [
      M('word_matching', [['jemandem auf den Leim gehen', 'auf einen Trick hereinfallen'], ['etwas auf die lange Bank schieben', 'etwas aufschieben'], ['Ich verstehe nur Bahnhof.', 'Ich verstehe gar nichts.']]),
    ],
  },
  3: {
    i: "Idioms with animals and food: Das ist nicht mein Bier. // Hayvanlar ve yiyeceklerle deyimler. // Idiomi sa životinjama i hranom.",
    v: [
      w('Schwein haben', 'phrase', "to be lucky // şansı yaver gitmek // imati sreće"),
      w('Das ist nicht mein Bier.', 'phrase', "That's not my business. // Bu benim meselem değil. // To nije moja stvar."),
      w('Das ist mir Wurst.', 'phrase', "I don't care. // Umurumda değil. // Svejedno mi je."),
      w('Tomaten auf den Augen haben', 'phrase', "to not see something obvious // gözü bir şey görmemek // ne vidjeti ono što je očito"),
      w('Da haben wir den Salat!', 'phrase', "Now we're in a mess! There you go! // Al işte, başımıza geleni gör! // Eto ti sad!|Eto belaja!"),
      w('wie die Katze um den heißen Brei herumschleichen', 'phrase', "to beat about the bush // lafı dolandırmak // okolišati"),
      w('Da liegt der Hund begraben.', 'phrase', "That's the crux of the matter. // İşin püf noktası bu. // Tu je zec!"),
      w('die Katze im Sack kaufen', 'phrase', "to buy a pig in a poke // görmeden almak // kupiti mačka u vreći"),
      w('Käse!', 'phrase', "Nonsense! // Saçmalık! // Glupost!", { n: "Colloquial. // Günlük dil. // Kolokvijalno." }),
    ],
    r: 'wurst kaese salat katze hund',
    s: [
      s('Hör auf, wie die Katze um den heißen Brei herumzuschleichen, und sag mir einfach, was los ist.', "Stop beating about the bush and just tell me what's going on. // Lafı dolandırmayı bırak da bana ne olduğunu söyle. // Prestani okolišati i samo mi reci šta se dešava.", 'um den heißen Brei'),
      s('Ich habe den letzten Zug noch erwischt – Schwein gehabt!', "I still caught the last train – lucky me! // Son trene yetiştim – şansım yaver gitti! // Stigao sam još na zadnji voz – imao sam sreće!", 'Schwein gehabt'),
    ],
    x: [
      M('definition_matching', [['Schwein haben', 'Glück haben'], ['Das ist mir Wurst.', 'Das ist mir egal.'], ['die Katze im Sack kaufen', 'etwas kaufen, ohne es geprüft zu haben'], ['Tomaten auf den Augen haben', 'etwas Offensichtliches nicht sehen']]),
      C('vocabulary_in_context', 'Wir haben vergessen, das Hotel zu buchen, und jetzt ist alles voll. Na toll, da haben wir den ___!', ['Salat', 'Käse', 'Brei'], 0),
      C('synonym_selection', 'Was bedeutet „Da liegt der Hund begraben“?', ['Das ist der Kern des Problems.', 'Dort ist ein Tier gestorben.', 'Das ist mir egal.'], 0),
      K('word_categorization', [['Glück / Pech', ['Schwein haben', 'mit einem blauen Auge davonkommen']], ['Gleichgültigkeit', ['Das ist mir Wurst.', 'Das ist nicht mein Bier.']], ['Probleme', ['Da haben wir den Salat!', 'Da liegt der Hund begraben.']]]),
    ],
  },
  4: {
    i: "Prefixes that change meaning: ver-, zer-, er-, ent-. // Anlamı değiştiren önekler: ver-, zer-, er-, ent-. // Prefiksi koji mijenjaju značenje: ver-, zer-, er-, ent-.",
    g: ['de-g-verb-prefixes', "ver- often = wrong/too much (verschlafen, sich verhören), zer- = into pieces (zerbrechen), er- = result (erfinden, ertrinken), ent- = away/beginning (entfernen, entstehen). No ge- in the participle. // ver- yanlış/fazla, zer- parçalara, er- sonuç, ent- uzaklaşma/başlangıç. Ortaçta ge- yok. // ver- pogrešno/previše, zer- na komade, er- rezultat, ent- udaljavanje/početak. Bez ge- u participu.",
      [['Ich habe mich verhört – ich dachte, du hast „Mittwoch“ gesagt.', "I misheard – I thought you said 'Wednesday'. // Yanlış duymuşum – 'çarşamba' dedin sandım. // Pogrešno sam čuo – mislio sam da si rekao 'srijeda'."]]],
    v: [
      vb('sich verhören', 'verhört sich|verhörte sich|hat sich verhört', "to mishear // yanlış duymak // pogrešno čuti"),
      vb('sich verschreiben', 'verschreibt sich|verschrieb sich|hat sich verschrieben', "to make a slip of the pen // yanlış yazmak // pogrešno napisati|zapisati"),
      vb('zerbrechen', 'zerbricht|zerbrach|ist zerbrochen', "to break (into pieces) // kırılıp parçalanmak // razbiti se"),
      vb('zerreißen', 'zerreißt|zerriss|hat zerrissen', "to tear up // yırtıp parçalamak // pocijepati"),
      vb('ertrinken', 'ertrinkt|ertrank|ist ertrunken', "to drown // boğulmak // utopiti se"),
      vb('entfernen', 'entfernt|entfernte|hat entfernt', "to remove // kaldırmak, uzaklaştırmak // ukloniti"),
    ],
    r: 'verschlafen erfinden vergessen',
    s: [
      s('Vor Wut hat sie den Brief zerrissen.', "In anger she tore up the letter. // Öfkeden mektubu yırttı. // Od bijesa je pocijepala pismo.", 'zerrissen'),
    ],
    x: [
      Z('affix_exercise', 'Entschuldigung, ich habe mich ___schrieben. – Pass auf, das Glas ___bricht leicht! – Bitte ___fernen Sie den Aufkleber.', [['ver', ['ver', 'zer', 'er']], ['zer', ['zer', 'ver', 'ent']], ['ent', ['ent', 'er', 'zer']]]),
      Z('verb_conjugation', 'Perfekt: Ich ___ heute leider ___. (verschlafen)', [['habe', ['habe', 'bin', 'hat']], ['verschlafen', ['verschlafen', 'geverschlafen', 'verschlaft']]]),
      M('word_matching', [['sprechen', 'sich versprechen (falsch sprechen)'], ['brechen', 'zerbrechen (in Stücke)'], ['stehen', 'entstehen (anfangen zu existieren)'], ['finden', 'erfinden (etwas Neues schaffen)']]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Tasse ist zerbrochen.', 'Die Tasse ist gezerbrochen.', 'Die Tasse hat zerbrochen.'], 0),
      C('vocabulary_in_context', 'Ich dachte, du hast „neun“ gesagt – ich habe mich wohl ___.', ['verhört', 'zerhört', 'erhört'], 0),
    ],
  },
  5: {
    i: "über-, unter-, durch-, um-: separable or inseparable? // über-, unter-, durch-, um-: ayrılabilir mi, ayrılmaz mı? // über-, unter-, durch-, um-: odvojivi ili neodvojivi?",
    g: ['de-g-verb-prefixes', "Stress on the prefix → separable, mostly literal (Er fährt das Schild UM.). Stress on the verb → inseparable, mostly figurative (Er umFÄHRT den Stau.). // Vurgu önekte → ayrılabilir, genellikle gerçek anlam. Vurgu fiilde → ayrılmaz, genellikle mecaz. // Naglasak na prefiksu → odvojiv, uglavnom doslovno. Naglasak na glagolu → neodvojiv, uglavnom preneseno.",
      [['Sie hat seinen Plan sofort durchschaut.', "She saw through his plan immediately. // Onun planını hemen anladı. // Odmah je prozrela njegov plan."]]],
    v: [
      vb('durchschauen', 'durchschaut|durchschaute|hat durchschaut', "to see through (a person, a trick) // (birinin oyununu) anlamak // prozreti"),
      vb('umfahren', 'fährt um|fuhr um|hat umgefahren', "to knock down (with a vehicle) // (araçla) çarpıp devirmek // oboriti (vozilom)", { id: 'umfahren-trennbar', n: "Inseparable umfahren (umfährt, hat umfahren) = to drive around. // Ayrılmaz umfahren = etrafından dolaşmak. // Neodvojivo umfahren = zaobići." }),
      vb('unterhalten', 'unterhält|unterhielt|hat unterhalten', "to entertain // eğlendirmek // zabavljati", { id: 'unterhalten-publikum' }),
      vb('übersetzen', 'setzt über|setzte über|hat übergesetzt', "to ferry across // (karşıya) geçirmek // prevesti (preko rijeke)", { id: 'uebersetzen-faehre' }),
      vb('überlegen', 'überlegt|überlegte|hat überlegt', "to consider, to think over // düşünmek, tartmak // razmisliti", { id: 'ueberlegen-nachdenken' }),
    ],
    r: 'uebersetzen',
    s: [
      s('Der Fährmann setzt die Wanderer ans andere Ufer über.', "The ferryman takes the hikers across to the other bank. // Kayıkçı yürüyüşçüleri karşı kıyıya geçiriyor. // Skeledžija prevozi planinare na drugu obalu.", 'setzt'),
    ],
    x: [
      C('correct_sentence_selection', 'Was bedeutet „Er hat den Stau umfahren“ (Betonung auf -fah-)?', ['Er ist um den Stau herumgefahren.', 'Er hat Autos umgestoßen.', 'Er stand im Stau.'], 0),
      Z('verb_conjugation', 'Präsens: Er ___ beinahe ein Verkehrsschild ___. (umfahren, trennbar)', [['fährt', ['fährt', 'umfährt', 'fahrt']], ['um', ['um', 'umgefahren', 'ab']]]),
      K('word_categorization', [['trennbar (wörtlich)', ['das Schild umfahren', 'mit der Fähre übersetzen']], ['untrennbar (übertragen)', ['einen Trick durchschauen', 'Gäste unterhalten', 'einen Text übersetzen']]]),
      Z('fill_blank', 'Hast du dir das gut ___? (überlegen, Partizip II)', [['überlegt', ['überlegt', 'übergelegt', 'geüberlegt']]]),
      C('mc_comprehension', 'Wo liegt die Betonung in „Sie übersetzt das Buch“?', ['über-SETZT', 'ÜBER-setzt', 'über-setzt (gleichmäßig)'], 0),
    ],
  },
  6: {
    i: "Da haben wir den Salat! Idioms in a real-life conversation. // Gerçek bir konuşmada deyimler. // Idiomi u stvarnom razgovoru.",
    v: [
      w('ins Fettnäpfchen treten', 'phrase', "to put one's foot in it // pot kırmak // napraviti gaf"),
      w('jemandem einen Bären aufbinden', 'phrase', "to pull someone's leg, to tell a tall story // birine masal anlatmak, kandırmak // nekome prodavati maglu"),
      w('auf dem Schlauch stehen', 'phrase', "to be slow on the uptake // bir şeyi anlayamamak // ne kopčati"),
      w('die Kirche im Dorf lassen', 'phrase', "to not get carried away, to keep things in proportion // abartmamak // ne pretjerivati"),
    ],
    r: 'salat schwein-haben die-nase-voll-haben',
    d: dl("Da haben wir den Salat! // Al işte! // Eto ti sad!", "Two flatmates, Kerstin and Emir, are preparing a dinner party. Things go wrong. // İki ev arkadaşı, Kerstin ve Emir, bir akşam yemeği hazırlıyor. İşler ters gidiyor. // Dvoje cimera, Kerstin i Emir, pripremaju večeru za goste. Stvari krenu naopako.", [
      ['Kerstin', 'Emir, hast du den Kuchen für heute Abend abgeholt?', "Emir, did you pick up the cake for tonight? // Emir, bu akşam için pastayı aldın mı? // Emire, jesi li pokupio tortu za večeras?"],
      ['Emir', 'Den Kuchen? Moment, ich stehe gerade auf dem Schlauch … Oh nein. Den habe ich völlig vergessen. Und die Bäckerei hat schon zu.', "The cake? Hang on, I'm not with you … Oh no. I completely forgot it. And the bakery's already closed. // Pastayı mı? Dur, anlamadım … Eyvah. Tamamen unuttum. Fırın da çoktan kapandı. // Tortu? Čekaj, ne kopčam … O ne. Potpuno sam zaboravio. A pekara je već zatvorena."],
      ['Kerstin', 'Na super, da haben wir den Salat! Und Lenas Mutter kommt auch noch, die backt selbst wie eine Weltmeisterin.', "Great, now we're in a mess! And Lena's mother is coming too – she bakes like a world champion. // Harika, al işte! Üstelik Lena'nın annesi de geliyor, kendisi şampiyon gibi pasta yapar. // Super, eto ti sad! A dolazi i Lenina mama, ona peče kao svjetska prvakinja."],
      ['Emir', 'Jetzt lass mal die Kirche im Dorf. Dann gibt es eben Obstsalat zum Nachtisch. Niemand wird verhungern.', "Now let's not get carried away. Then we'll just have fruit salad for dessert. Nobody will starve. // Hadi abartma şimdi. O zaman tatlı olarak meyve salatası yaparız. Kimse açlıktan ölmez. // Ma nemoj pretjerivati. Onda ćemo za desert imati voćnu salatu. Niko neće umrijeti od gladi."],
      ['Kerstin', 'Hm, stimmt. Aber sag bitte nicht wieder vor allen, dass Lenas Kuchen beim letzten Mal zu trocken war. Da bist du richtig ins Fettnäpfchen getreten.', "Hm, true. But please don't say again in front of everyone that Lena's cake was too dry last time. You really put your foot in it there. // Hmm, doğru. Ama lütfen yine herkesin önünde Lena'nın geçen seferki pastasının kuru olduğunu söyleme. Orada gerçekten pot kırmıştın. // Hm, tačno. Ali molim te nemoj opet pred svima reći da je Lenina torta prošli put bila suha. Tad si baš napravio gaf."],
      ['Emir', 'Das war ein Witz! Ich wollte ihr doch nur einen Bären aufbinden.', "That was a joke! I only wanted to pull her leg. // Şakaydı! Sadece onunla dalga geçmek istemiştim. // To je bila šala! Samo sam htio malo da je zezam."],
      ['Kerstin', 'Sie hat es aber ernst genommen. Na ja, wenn wenigstens das Essen gelingt, haben wir noch mal Schwein gehabt.', "But she took it seriously. Oh well, if at least the food turns out well, we'll have been lucky after all. // Ama o ciddiye aldı. Neyse, en azından yemek güzel olursa yine şansımız yaver gitmiş olur. // Ali ona je to bilo ozbiljno. Dobro, ako barem jelo uspije, opet smo imali sreće."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist das Problem?', ['Emir hat vergessen, den Kuchen abzuholen.', 'Lena kommt nicht.', 'Das Essen ist verbrannt.'], 0),
      M('listen_match', [['auf dem Schlauch stehen', 'etwas nicht sofort verstehen'], ['die Kirche im Dorf lassen', 'nicht übertreiben'], ['ins Fettnäpfchen treten', 'etwas Peinliches sagen'], ['jemandem einen Bären aufbinden', 'jemandem etwas Falsches erzählen, aus Spaß']]),
      C('speaker_intention', 'Warum sagt Emir „Jetzt lass mal die Kirche im Dorf“?', ['Er findet, Kerstin übertreibt.', 'Er will in die Kirche gehen.', 'Er möchte im Dorf wohnen.'], 0),
      I('listen_type', 'Was gibt es jetzt zum Nachtisch? (ein Wort)', ['Obstsalat']),
    ],
  },
  7: {
    i: "Lost in idioms: asking what an expression means. // Deyimlerin içinde kaybolmak: bir ifadenin ne anlama geldiğini sormak. // Izgubljeni u idiomima: pitati šta neki izraz znači.",
    v: [
      w('im übertragenen Sinn', 'phrase', "figuratively // mecazi anlamda // u prenesenom smislu"),
      w('wörtlich', 'adjective', "literal(ly) // kelimesi kelimesine // doslovan|doslovno"),
      vb('auf etwas anspielen', 'spielt an|spielte an|hat angespielt', "to allude to something // bir şeye ima etmek // aludirati na nešto"),
    ],
    r: 'redewendung bahnhof auf-dem-schlauch-stehen',
    d: dl("Ich verstehe nur Bahnhof // Hiçbir şey anlamıyorum // Ništa ne razumijem", "In the staff kitchen. Jana from Poland started at the company recently; her colleague Uwe uses a lot of idioms. // Personel mutfağında. Polonyalı Jana şirkette yeni başladı; iş arkadaşı Uwe çok deyim kullanıyor. // U kuhinji za zaposlene. Jana iz Poljske je nedavno počela raditi u firmi; njen kolega Uwe koristi mnogo idioma.", [
      ['Uwe', 'Na, Jana, wie läuft das neue Projekt? Der Chef hat ja Haare auf den Zähnen.', "So, Jana, how's the new project going? The boss is a tough nut, isn't he. // Eee Jana, yeni proje nasıl gidiyor? Patron da amma sert biri. // Pa, Jana, kako ide novi projekat? Šef je baš oštar."],
      ['Jana', 'Haare auf den Zähnen? Entschuldige, das verstehe ich nicht. Ist das wörtlich gemeint?', "Hair on his teeth? Sorry, I don't understand that. Is that meant literally? // Dişlerinde kıl mı? Pardon, anlamadım. Bu kelimesi kelimesine mi? // Dlake na zubima? Izvini, ne razumijem. Je li to doslovno?"],
      ['Uwe', '(lacht) Nein, nur im übertragenen Sinn. Das heißt, dass jemand sehr streng und schlagfertig ist.', "(laughs) No, only figuratively. It means that someone is very strict and quick-witted. // (güler) Hayır, sadece mecazi anlamda. Birinin çok sert ve hazırcevap olduğu anlamına geliyor. // (smije se) Ne, samo u prenesenom smislu. To znači da je neko vrlo strog i brz na jeziku."],
      ['Jana', 'Ach so! Na ja, streng ist er. Aber ich komme klar. Gestern meinte er übrigens, ich solle „keinen Staub aufwirbeln“. Hat er auf etwas angespielt?', "Oh, I see! Well, he is strict. But I'm managing. By the way, yesterday he said I shouldn't 'stir up dust'. Was he alluding to something? // Ha, anladım! Evet, sert biri. Ama idare ediyorum. Bu arada dün 'toz kaldırmamamı' söyledi. Bir şeye mi ima etti? // Aha! Pa, strog jeste. Ali snalazim se. Usput, jučer je rekao da ne trebam 'dizati prašinu'. Je li na nešto aludirao?"],
      ['Uwe', 'Wahrscheinlich auf deine E-Mail an die Geschäftsleitung. Das heißt: kein großes Aufsehen erregen.', "Probably your email to the management. It means: don't cause a big stir. // Muhtemelen yönetime yazdığın e-postaya. Anlamı: ortalığı karıştırma. // Vjerovatno na tvoj e-mail upravi. To znači: ne izazivati veliku pažnju."],
      ['Jana', 'Interessant – bei uns sagt man fast dasselbe. Manche Redewendungen kann man wohl direkt übersetzen, andere überhaupt nicht.', "Interesting – we say almost the same thing. Some idioms can apparently be translated directly, others not at all. // İlginç – bizde de neredeyse aynısı söylenir. Bazı deyimler doğrudan çevrilebiliyor, bazıları hiç çevrilemiyor. // Zanimljivo – kod nas se kaže skoro isto. Neki idiomi se izgleda mogu direktno prevesti, drugi nikako."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was bedeutet „Haare auf den Zähnen haben“?', ['sehr streng und schlagfertig sein', 'sich nicht die Zähne putzen', 'sehr alt sein'], 0),
      C('appropriate_response', 'Jemand benutzt eine Redewendung, die Sie nicht kennen. Wie fragen Sie höflich nach?', ['Entschuldigung, was meinen Sie mit diesem Ausdruck?', 'Sprechen Sie normal!', 'Das ist falsch.'], 0),
      C('true_false', 'Jana kennt in ihrer Sprache eine ähnliche Redewendung wie „Staub aufwirbeln“.', ['richtig', 'falsch'], 0),
      R('roleplay', "A colleague says: 'Das ist doch ein Katzensprung!' You don't know the expression. Ask what it means and react. // Bir iş arkadaşınız 'Das ist doch ein Katzensprung!' diyor. İfadeyi bilmiyorsunuz. Ne anlama geldiğini sorun ve tepki verin. // Kolega kaže: 'Das ist doch ein Katzensprung!' Ne znate izraz. Pitajte šta znači i reagujte.", [
        ['Kollegin', 'Zum Restaurant laufen wir zu Fuß, das ist doch nur ein Katzensprung.', "We'll walk to the restaurant – it's only a stone's throw away. // Restorana yürüyerek gideriz, şuracıkta zaten. // Do restorana idemo pješke, to je samo mačji skok."],
        { learner: true, speaker: 'Sie', t: 'Entschuldigung, was meinst du mit „Katzensprung“? Ist das wörtlich gemeint?' },
        ['Kollegin', 'Nein, das bedeutet nur, dass es ganz nah ist. Etwa fünf Minuten.', "No, it just means that it's very close. About five minutes. // Hayır, sadece çok yakın olduğu anlamına geliyor. Beş dakika kadar. // Ne, to samo znači da je vrlo blizu. Otprilike pet minuta."],
        { learner: true, speaker: 'Sie', t: 'Ach so, danke! Dann laufen wir gern. Den Ausdruck schreibe ich mir hinter die Ohren.' },
      ]),
    ],
  },
  8: {
    i: "Other countries, other proverbs: comparing idioms across languages. // Başka ülkeler, başka atasözleri: dillerdeki deyimleri karşılaştırmak. // Druge zemlje, druge poslovice: poređenje idioma u različitim jezicima.",
    v: [
      n('Sprichwort', 'n', 'die Sprichwörter', "proverb // atasözü // poslovica"),
      n('Entsprechung', 'f', 'die Entsprechungen', "equivalent // karşılık // ekvivalent"),
      w('bildhaft', 'adjective', "figurative, vivid // imgesel, canlı // slikovit"),
      n('Lebensweisheit', 'f', 'die Lebensweisheiten', "piece of wisdom // hayat dersi, bilgelik // životna mudrost"),
    ],
    r: 'redewendung im-uebertragenen-sinn woertlich',
    rd: rd('Andere Länder, andere Sprichwörter', 'culture', `
Schon das Sprichwort „Andere Länder, andere Sitten“ zeigt, dass Sprichwörter oft Lebensweisheiten in eine kurze, bildhafte Form bringen. Interessant wird es, wenn man Sprachen vergleicht.

Manchmal sind die Bilder fast gleich. „Die Katze im Sack kaufen“ gibt es in ähnlicher Form in mehreren europäischen Sprachen, etwa im Bosnischen („kupiti mačka u vreći“). Solche Gemeinsamkeiten entstehen oft durch lange gemeinsame Geschichte, Handel oder gemeinsame Texte.

Häufiger ist jedoch, dass die Idee gleich bleibt, das Bild aber wechselt. Wenn es auf Deutsch heißt „Da liegt der Hund begraben“, sagt man im Bosnischen „Tu je zec!“ – dort versteckt sich also ein Hase, kein Hund. Und wer im Deutschen „Tomaten auf den Augen hat“, übersieht etwas Offensichtliches – andere Sprachen wählen dafür ganz andere Bilder.

Ein typischer Fehler von Lernenden ist es, Redewendungen aus der Muttersprache Wort für Wort zu übersetzen. Das kann zu lustigen Missverständnissen führen, manchmal aber auch zu peinlichen Situationen. Sicherer ist es, eine Redewendung erst dann aktiv zu verwenden, wenn man sie in mehreren Situationen gehört oder gelesen hat.

Wer Sprichwörter vergleicht, lernt übrigens nicht nur Sprache, sondern auch etwas über Kultur: Welche Tiere, Speisen und Berufe in Redewendungen vorkommen, verrät viel über den Alltag früherer Generationen.`,
      [['die Sitte', "custom // gelenek, âdet // običaj"], ['die Gemeinsamkeit', "common feature // ortak nokta // zajedničko obilježje"], ['übersehen', "to overlook // gözden kaçırmak // previdjeti"], ['peinlich', "embarrassing // utandırıcı // neugodan"], ['verraten', "to reveal // ele vermek, göstermek // otkriti"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Gemeinsamkeiten und Unterschiede von Redewendungen in verschiedenen Sprachen', 'um die Geschichte der Katze', 'um Regeln der Grammatik'], 0),
        q('specific_information', 'Welche bosnische Entsprechung zu „Da liegt der Hund begraben“ nennt der Text?', ['„Tu je zec!“', '„kupiti mačka u vreći“', 'Es gibt keine.'], 0),
        q('mc_comprehension', 'Welchen Rat gibt der Text Lernenden?', ['Redewendungen erst aktiv benutzen, wenn man sie mehrmals gehört oder gelesen hat', 'Redewendungen immer wörtlich übersetzen', 'nie Redewendungen benutzen'], 0),
        TF('Laut Text haben alle Sprachen für dieselbe Idee dasselbe Bild.', false),
        q('contextual_vocabulary', '„Das verrät viel über den Alltag“ bedeutet:', ['Man kann daraus viel über den Alltag lernen.', 'Man lügt über den Alltag.', 'Der Alltag ist geheim.'], 0),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Nennen Sie ein Sprichwort oder eine Redewendung aus Ihrer Muttersprache. Übersetzen Sie es wörtlich und erklären Sie die Bedeutung. Gibt es eine deutsche Entsprechung?', model: 'In meiner Sprache sagt man wörtlich: „…“. Gemeint ist, dass … Auf Deutsch würde man vielleicht sagen: „…“.' }, { hint: 'Wörtlich heißt es … / Gemeint ist … / Auf Deutsch sagt man … // Kelimesi kelimesine … / Anlamı … / Almancada … denir // Doslovno znači … / Misli se na … / Na njemačkom se kaže …' }),
    ],
  },
  9: {
    i: "Writing a short story with idioms. // Deyimlerle kısa bir öykü yazmak. // Pisanje kratke priče s idiomima.",
    g: ['de-g-verb-prefixes', "In stories, prefix verbs make the narration precise: Sie verschlief, das Glas zerbrach, er entdeckte … Remember: inseparable prefixes keep the verb together and have no ge-. // Öykülerde önekli fiiller anlatımı kesinleştirir. Ayrılmayan önekler ayrılmaz ve ge- almaz. // U pričama glagoli s prefiksima čine pripovijedanje preciznim. Neodvojivi prefiksi nemaju ge-.",
      [['Als er ankam, entdeckte er, dass er den Schlüssel vergessen hatte.', "When he arrived he discovered that he had forgotten the key. // Vardığında anahtarı unuttuğunu fark etti. // Kad je stigao, otkrio je da je zaboravio ključ."]]],
    v: [n('Pointe', 'f', 'die Pointen', "punchline // espri, can alıcı nokta // poenta")],
    r: 'redewendung schwein-haben ins-fettnaepfchen-treten auf-dem-schlauch-stehen da-haben-wir-den-salat verschlafen zerbrechen entdecken',
    x: [
      W('story', "Write a short humorous story (160–200 words) titled 'Ein Tag, an dem alles schiefging'. Use at least five idioms from this chapter naturally and at least four verbs with ver-, zer-, er- or ent-. Use Präteritum and give the story a punchline. // 'Her şeyin ters gittiği bir gün' başlıklı esprili kısa bir öykü yazın (160–200 sözcük). // Napišite kratku duhovitu priču 'Dan kad je sve pošlo naopako' (160–200 riječi).", 160, 200, ['task', 'vocabulary', 'grammar', 'coherence'],
        'Ein Tag, an dem alles schiefging\n\nAm Montag verschlief ich natürlich – ausgerechnet am Tag meines Vorstellungsgesprächs. In der Eile zerbrach ich meine Lieblingstasse, und als ich schließlich aus dem Haus rannte, entdeckte ich, dass ich mein Handy vergessen hatte. Da hatten wir den Salat!\n\nIm Bus stand ich völlig auf dem Schlauch: Ich hatte die Adresse der Firma nur auf dem Handy. Zum Glück erinnerte ich mich an den Straßennamen – Schwein gehabt! Ich kam zehn Minuten zu spät an, verlor aber nicht den Kopf.\n\nIm Gespräch trat ich dann gleich ins Fettnäpfchen. Ich erzählte, dass ich gerade „eine schreckliche Firma“ verlassen hatte – und erfuhr, dass der Chef dort früher gearbeitet hatte. Er drückte aber ein Auge zu und lachte.\n\nAm Ende des Gesprächs fragte er: „Und warum sollen wir gerade Sie nehmen?“ Mir lag die Antwort auf der Zunge, aber ich sagte nur: „Weil ich auch unter schwierigen Bedingungen ankomme.“ Zwei Tage später bekam ich die Stelle.',
        ["five idioms // beş deyim // pet idioma", "four prefix verbs // dört önekli fiil // četiri glagola s prefiksom", "Präteritum // Präteritum // Präteritum", "clear sequence of events // net olay sırası // jasan slijed događaja", "punchline // can alıcı son // poenta"]),
    ],
  },
  10: {
    i: "Review: idioms and verb prefixes. // Tekrar: deyimler ve fiil önekleri. // Ponavljanje: idiomi i glagolski prefiksi.",
    g: ['de-g-separable-verbs', "Separable prefixes split off in main clauses (Er fährt das Schild um.) and join in subordinate clauses (…, weil er das Schild umfährt) and the participle (umgefahren). // Ayrılabilen önekler ana cümlede ayrılır, yan cümlede ve ortaçta birleşir. // Odvojivi prefiksi se u glavnoj rečenici odvajaju, a u zavisnoj i participu spajaju.",
      [['Der Fährmann setzt uns über. – Ich weiß, dass er uns übersetzt. – Er hat uns übergesetzt.', "The ferryman takes us across. – I know that he takes us across. – He took us across. // Kayıkçı bizi karşıya geçiriyor. – Bizi geçireceğini biliyorum. – Bizi geçirdi. // Skeledžija nas prevozi. – Znam da nas prevozi. – Prevezao nas je."]]],
    r: 'redewendung hals-und-beinbruch jemandem-die-daumen-druecken die-nase-voll-haben ein-auge-zudruecken den-kopf-verlieren schwein-haben das-ist-mir-wurst tomaten-auf-den-augen-haben da-liegt-der-hund-begraben ins-fettnaepfchen-treten auf-dem-schlauch-stehen die-kirche-im-dorf-lassen sich-verhoeren zerbrechen zerreissen ertrinken entfernen durchschauen sprichwort bildhaft',
    x: [
      M('definition_matching', [['Schwein haben', 'Glück haben'], ['ins Fettnäpfchen treten', 'etwas Peinliches sagen oder tun'], ['die Nase voll haben', 'genug haben'], ['auf dem Schlauch stehen', 'etwas nicht verstehen']]),
      C('vocabulary_in_context', 'Mein Bruder hat mir erzählt, er hätte im Lotto gewonnen – aber er hat mir nur einen ___ aufgebunden.', ['Bären', 'Hund', 'Salat'], 0),
      Z('multiple_blanks', 'Ich habe ___schlafen, dabei ist mir ein Teller ___brochen, und dann habe ich ___deckt, dass kein Kaffee mehr da war.', [['ver', ['ver', 'zer', 'ent']], ['zer', ['zer', 'ver', 'er']], ['ent', ['ent', 'er', 'ver']]]),
      Z('verb_conjugation', 'Perfekt: Sie ___ den Trick sofort ___. (durchschauen, untrennbar)', [['hat', ['hat', 'ist', 'wird']], ['durchschaut', ['durchschaut', 'durchgeschaut', 'gedurchschaut']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Er fuhr fast eine Laterne um.', 'Er umfuhr fast eine Laterne um.', 'Er hat fast eine Laterne umfahren um.'], 0),
      I('translate_sentence', 'Übersetzen Sie mit einer Redewendung: I\'m fed up with the noise.', ['Ich habe die Nase voll von dem Lärm.', 'Ich habe die Nase voll vom Lärm.']),
    ],
  },
};
