const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Big words: talking about freedom, justice, dignity and other values. // Büyük sözcükler: özgürlük, adalet, onur ve diğer değerler hakkında konuşmak. // Velike riječi: govor o slobodi, pravdi, dostojanstvu i drugim vrijednostima.",
    v: [
      n('Freiheit', 'f', 'die Freiheiten', "freedom // özgürlük // sloboda"),
      n('Gleichheit', 'f', 'die Gleichheiten', "equality // eşitlik // jednakost"),
      n('Ehrlichkeit', 'f', '(kein Plural)', "honesty // dürüstlük // iskrenost|poštenje"),
      n('Selbstbestimmung', 'f', '(kein Plural)', "self-determination // kendi kaderini belirleme // samoodređenje"),
      n('Ideal', 'n', 'die Ideale', "ideal // ideal, ülkü // ideal"),
      n('Tugend', 'f', 'die Tugenden', "virtue // erdem // vrlina"),
      n('Moral', 'f', '(kein Plural)', "morality, morals // ahlak // moral"),
      n('Wertvorstellung', 'f', 'die Wertvorstellungen', "value, idea of values // değer anlayışı // vrijednosni stav|predstava o vrijednostima"),
      w('unantastbar', 'adjective', "inviolable // dokunulmaz // nepovrediv"),
      vb('achten', 'achtet|achtete|hat geachtet', "to respect // saygı göstermek // poštovati", { id: 'achten-respektieren' }),
    ],
    r: 'gerechtigkeit wuerde verantwortung vertrauen solidaritaet toleranz respekt',
    s: [
      s('Für viele Menschen ist Freiheit wichtiger als Sicherheit, für andere ist es umgekehrt.', "For many people freedom is more important than security; for others it's the other way round. // Birçok insan için özgürlük güvenlikten daha önemlidir, başkaları için tam tersi. // Za mnoge ljude sloboda je važnija od sigurnosti, za druge je obrnuto.", 'Freiheit'),
      s('Ehrlichkeit gilt in fast allen Kulturen als Tugend.', "Honesty is regarded as a virtue in almost all cultures. // Dürüstlük hemen hemen bütün kültürlerde bir erdem sayılır. // Iskrenost se u gotovo svim kulturama smatra vrlinom.", 'Tugend'),
    ],
    x: [
      M('definition_matching', [['die Selbstbestimmung', 'selbst über sein Leben entscheiden können'], ['die Gleichheit', 'alle haben die gleichen Rechte'], ['die Tugend', 'eine gute, moralisch wertvolle Eigenschaft'], ['unantastbar', 'darf auf keinen Fall verletzt werden']]),
      C('vocabulary_in_context', 'Im Grundgesetz heißt es, die Würde des Menschen sei ___.', ['unantastbar', 'ehrlich', 'gleich'], 0),
      K('word_categorization', [['Wert / Ideal', ['die Freiheit', 'die Gleichheit', 'die Gerechtigkeit']], ['persönliche Eigenschaft', ['die Ehrlichkeit', 'die Geduld', 'die Hilfsbereitschaft']]]),
      I('vocabulary_recall', 'Wie heißt das Wort? Man respektiert jemanden – man ___ ihn. (Infinitiv)', ['achten']),
    ],
  },
  2: {
    i: "Forming feminine abstract nouns with -heit, -keit and -ung. // -heit, -keit ve -ung ile dişil soyut isimler türetmek. // Građenje apstraktnih imenica ženskog roda sa -heit, -keit i -ung.",
    g: ['de-g-noun-suffixes', "-heit, -keit and -ung always make feminine nouns: frei → die Freiheit, möglich → die Möglichkeit, bedeuten → die Bedeutung. -keit often follows -ig, -lich, -bar, -sam. // -heit, -keit ve -ung her zaman dişil isim yapar. -keit çoğunlukla -ig, -lich, -bar, -sam sonrasında gelir. // -heit, -keit i -ung uvijek grade imenice ženskog roda. -keit često dolazi poslije -ig, -lich, -bar, -sam.",
      [['dankbar → die Dankbarkeit; gelassen → die Gelassenheit; erfahren → die Erfahrung', "grateful → gratitude; calm → calmness; to experience → experience // minnettar → minnettarlık; sakin → sakinlik; yaşamak → deneyim // zahvalan → zahvalnost; staložen → staloženost; iskusiti → iskustvo"]]],
    v: [
      n('Dankbarkeit', 'f', '(kein Plural)', "gratitude // minnettarlık // zahvalnost"),
      n('Gelassenheit', 'f', '(kein Plural)', "calmness, composure // soğukkanlılık // staloženost|smirenost"),
      n('Achtsamkeit', 'f', '(kein Plural)', "mindfulness // farkındalık // svjesnost|pažnja"),
      n('Wahrhaftigkeit', 'f', '(kein Plural)', "truthfulness // doğruluk, samimiyet // istinoljubivost"),
    ],
    r: 'moeglichkeit freiheit ehrlichkeit',
    s: [
      s('Mit zunehmendem Alter wächst bei vielen Menschen die Gelassenheit.', "With increasing age, many people become more composed. // Yaş ilerledikçe birçok insanda sükûnet artar. // S godinama kod mnogih ljudi raste staloženost.", 'Gelassenheit'),
    ],
    x: [
      I('write_word', 'Bilden Sie das Nomen mit Artikel: dankbar', ['die Dankbarkeit']),
      I('write_word', 'Bilden Sie das Nomen mit Artikel: gesund', ['die Gesundheit']),
      I('write_word', 'Bilden Sie das Nomen mit Artikel: entscheiden', ['die Entscheidung']),
      C('article_selection', '___ Sauberkeit', ['die', 'der', 'das'], 0),
      K('word_categorization', [['-heit', ['frei', 'krank', 'sicher']], ['-keit', ['ehrlich', 'freundlich', 'pünktlich']], ['-ung', ['erklären', 'hoffen', 'wohnen']]]),
      Z('fill_blank', 'Die ___ (sauber + Suffix) in der Stadt hat sich verbessert.', [['Sauberkeit', ['Sauberkeit', 'Sauberheit', 'Säuberung']]]),
    ],
  },
  3: {
    i: "What makes us happy? A magazine article on happiness research. // Bizi ne mutlu eder? Mutluluk araştırmaları üzerine bir dergi makalesi. // Šta nas čini sretnim? Članak iz časopisa o istraživanju sreće.",
    v: [
      n('Glücksforschung', 'f', '(kein Plural)', "happiness research // mutluluk araştırması // istraživanje sreće"),
      n('Lebenszufriedenheit', 'f', '(kein Plural)', "life satisfaction // yaşam memnuniyeti // zadovoljstvo životom"),
      vb('sich gewöhnen an', 'gewöhnt sich|gewöhnte sich|hat sich gewöhnt', "to get used to // alışmak // naviknuti se na"),
      w('nachhaltig', 'adjective', "lasting, sustainable // kalıcı // trajan|održiv", { id: 'nachhaltig-dauerhaft' }),
    ],
    r: 'glueck wohlstand einsamkeit dankbarkeit',
    rd: rd('Was macht uns glücklich?', 'article', `
Glück lässt sich nicht kaufen – diesen Satz kennt fast jeder. Doch stimmt er auch? Die Glücksforschung, ein Gebiet zwischen Psychologie und Wirtschaftswissenschaft, beschäftigt sich seit Jahrzehnten mit dieser Frage. Ihre Antworten sind differenzierter als das Sprichwort.

Zunächst unterscheiden Forschende zwischen kurzfristigen Glücksgefühlen und der langfristigen Lebenszufriedenheit. Ein gutes Essen oder ein Sieg der Lieblingsmannschaft machen uns für einen Moment froh, verändern aber kaum, wie wir unser Leben insgesamt bewerten.

Geld spielt durchaus eine Rolle: Wer arm ist, gewinnt durch mehr Einkommen oft deutlich an Sicherheit und Zufriedenheit. Viele Studien deuten jedoch darauf hin, dass zusätzlicher Wohlstand ab einem gewissen Niveau weniger bewirkt. Ein Grund dafür ist die Gewöhnung: An ein neues Auto oder eine größere Wohnung gewöhnen wir uns erstaunlich schnell, und bald erscheint uns das Neue selbstverständlich.

Als besonders wichtig gelten dagegen stabile soziale Beziehungen. Menschen, die sich auf Freunde und Familie verlassen können, sind im Durchschnitt zufriedener als einsame Menschen. Auch das Gefühl, etwas Sinnvolles zu tun, sowie ein gewisses Maß an Selbstbestimmung hängen mit der Lebenszufriedenheit zusammen.

Bleibt die Frage, ob man Glück üben kann. Manche Psychologen empfehlen einfache Gewohnheiten, etwa regelmäßig aufzuschreiben, wofür man dankbar ist. Ob solche Übungen nachhaltig wirken, ist allerdings umstritten. Sicher scheint nur: Ein Patentrezept für das Glück gibt es nicht.`,
      [['differenziert', "nuanced // ayrıntılı, farklılaşmış // nijansiran|diferenciran"], ['bewirken', "to bring about // sağlamak, yol açmak // prouzročiti|postići"], ['die Gewöhnung', "habituation, getting used to // alışma // navikavanje"], ['selbstverständlich', "taken for granted // doğal, olağan // samo po sebi razumljiv"], ['das Patentrezept', "magic formula, cure-all // sihirli formül // čarobni recept"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Artikels?', ['Glück hängt von mehreren Faktoren ab; ein einfaches Rezept gibt es nicht.', 'Geld macht immer glücklich.', 'Glück kann man in wenigen Tagen lernen.'], 0),
        q('specific_information', 'Was unterscheidet die Glücksforschung laut Text?', ['kurzfristige Glücksgefühle und langfristige Lebenszufriedenheit', 'reiche und arme Länder', 'Psychologie und Medizin'], 0),
        q('mc_comprehension', 'Warum bewirkt zusätzlicher Wohlstand ab einem gewissen Niveau weniger?', ['weil wir uns schnell an Neues gewöhnen', 'weil reiche Menschen keine Freunde haben', 'weil Geld nicht wichtig ist'], 0),
        TF('Laut Text ist eindeutig bewiesen, dass Dankbarkeitsübungen dauerhaft glücklich machen.', false),
        q('contextual_vocabulary', '„Das Neue erscheint uns selbstverständlich“ bedeutet:', ['Wir bemerken das Neue kaum noch als etwas Besonderes.', 'Wir verstehen das Neue nicht.', 'Wir wollen das Neue verkaufen.'], 0),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Welcher Faktor aus dem Text ist für Ihre eigene Zufriedenheit am wichtigsten? Begründen Sie kurz.', model: 'Für mich sind soziale Beziehungen am wichtigsten. Wenn ich mit Freunden Zeit verbringe, bin ich zufriedener als nach jedem Einkauf.' }, { hint: 'Für mich ist … am wichtigsten, weil … // Für mich ist … (en önemlisi), weil … (çünkü) // Für mich ist … (najvažnije), weil … (jer)' }),
    ],
  },
  4: {
    i: "More suffixes: -schaft, -tum, -nis, -ismus and their gender. // Diğer ekler: -schaft, -tum, -nis, -ismus ve cinsiyetleri. // Još sufiksa: -schaft, -tum, -nis, -ismus i njihov rod.",
    g: ['de-g-noun-suffixes', "-schaft → feminine (die Freundschaft); -tum → mostly neuter (das Eigentum, but der Irrtum, der Reichtum); -nis → mostly neuter (das Ergebnis, but die Erlaubnis, die Kenntnis); -ismus → masculine (der Optimismus). // -schaft dişil; -tum çoğunlukla nötr (istisna der Irrtum, der Reichtum); -nis çoğunlukla nötr (istisna die Erlaubnis, die Kenntnis); -ismus eril. // -schaft ženski rod; -tum uglavnom srednji (izuzeci der Irrtum, der Reichtum); -nis uglavnom srednji (izuzeci die Erlaubnis, die Kenntnis); -ismus muški rod.",
      [['die Gemeinschaft, das Eigentum, das Verständnis, der Egoismus', "community, property, understanding, egoism // topluluk, mülkiyet, anlayış, bencillik // zajednica, vlasništvo, razumijevanje, egoizam"]]],
    v: [
      n('Eigentum', 'n', '(kein Plural)', "property, ownership // mülkiyet // vlasništvo"),
      n('Irrtum', 'm', 'die Irrtümer', "error, mistake // yanılgı // zabluda|greška"),
      n('Erkenntnis', 'f', 'die Erkenntnisse', "insight, finding // bilgi, kavrayış // spoznaja|saznanje"),
      n('Egoismus', 'm', '(kein Plural)', "egoism, selfishness // bencillik // egoizam|sebičnost"),
      n('Bereitschaft', 'f', '(kein Plural)', "willingness, readiness // istekli olma, hazır olma // spremnost"),
    ],
    r: 'ergebnis verstaendnis wachstum zeugnis',
    s: [
      s('Es ist ein weitverbreiteter Irrtum, dass Egoismus immer zum Erfolg führt.', "It is a widespread misconception that selfishness always leads to success. // Bencilliğin her zaman başarıya götürdüğü yaygın bir yanılgıdır. // Rasprostranjena je zabluda da egoizam uvijek vodi uspjehu.", 'Irrtum'),
      s('Die wichtigste Erkenntnis der Untersuchung war überraschend einfach.', "The most important finding of the study was surprisingly simple. // Araştırmanın en önemli bulgusu şaşırtıcı derecede basitti. // Najvažnije saznanje istraživanja bilo je iznenađujuće jednostavno.", 'Erkenntnis'),
    ],
    x: [
      C('article_selection', '___ Eigentum', ['das', 'die', 'der'], 0),
      C('article_selection', '___ Irrtum', ['der', 'das', 'die'], 0),
      C('article_selection', '___ Erlaubnis', ['die', 'das', 'der'], 0),
      K('word_categorization', [['der', ['der Optimismus', 'der Reichtum', 'der Tourismus']], ['die', ['die Wissenschaft', 'die Kenntnis', 'die Mannschaft']], ['das', ['das Ergebnis', 'das Eigentum', 'das Hindernis']]]),
      I('write_word', 'Bilden Sie das Nomen mit Artikel: Freund + -schaft', ['die Freundschaft']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Das Ergebnis der Wahl war knapp.', 'Die Ergebnis der Wahl war knapp.', 'Der Ergebnis der Wahl war knapp.'], 0),
    ],
  },
  5: {
    i: "At a philosophy café: listening to a discussion about freedom (fictional event). // Bir felsefe kafesinde: özgürlük üzerine bir tartışmayı dinlemek (kurgusal etkinlik). // U filozofskom kafeu: slušanje diskusije o slobodi (izmišljen događaj).",
    v: [
      n('Gesprächsleiterin', 'f', 'die Gesprächsleiterinnen', "(female) moderator // (kadın) moderatör // voditeljica razgovora"),
      vb('einschränken', 'schränkt ein|schränkte ein|hat eingeschränkt', "to restrict, to limit // kısıtlamak // ograničiti"),
      n('Zwang', 'm', 'die Zwänge', "compulsion, coercion // zorlama, baskı // prisila"),
      w('willkürlich', 'adjective', "arbitrary // keyfi // proizvoljan"),
    ],
    r: 'freiheit selbstbestimmung verantwortung',
    d: dl("Im philosophischen Café // Felsefe kafesinde // U filozofskom kafeu", "A monthly evening at a café where people discuss a philosophical question. Fictional event and persons. // İnsanların felsefi bir soruyu tartıştığı aylık bir kafe akşamı. Kurgusal etkinlik ve kişiler. // Mjesečno veče u kafeu gdje ljudi raspravljaju o filozofskom pitanju. Izmišljen događaj i osobe.", [
      ['Gesprächsleiterin', 'Herzlich willkommen zum philosophischen Café! Unsere Frage heute lautet: Was ist Freiheit? Wer möchte anfangen?', "A warm welcome to the philosophy café! Our question today is: what is freedom? Who would like to start? // Felsefe kafesine hoş geldiniz! Bugünkü sorumuz: Özgürlük nedir? Kim başlamak ister? // Dobro došli u filozofski kafe! Naše današnje pitanje glasi: šta je sloboda? Ko želi početi?"],
      ['Herr Brandt', 'Für mich bedeutet Freiheit, tun und lassen zu können, was ich will – solange ich niemandem schade.', "For me freedom means being able to do as I please – as long as I don't harm anyone. // Benim için özgürlük, kimseye zarar vermediğim sürece istediğimi yapabilmek demek. // Za mene sloboda znači moći raditi šta hoću – dok god nikome ne štetim."],
      ['Frau Yilmaz', 'Das ist mir zu einfach. Man kann frei von Zwang sein und trotzdem nicht frei sein, etwas zu tun. Wer kein Geld hat, darf zwar reisen, kann es aber nicht.', "That's too simple for me. You can be free from coercion and still not be free to do something. Someone with no money is allowed to travel but can't. // Bu bana fazla basit geliyor. İnsan zorlamadan özgür olabilir ama yine de bir şeyi yapmakta özgür olmayabilir. Parası olmayan biri seyahat edebilir ama bunu yapamaz. // To mi je previše jednostavno. Čovjek može biti slobodan od prisile, a ipak ne biti slobodan da nešto uradi. Ko nema novca, smije putovati, ali ne može."],
      ['Gesprächsleiterin', 'Sie unterscheiden also eine „Freiheit von“ und eine „Freiheit zu“. Herr Brandt, was sagen Sie dazu?', "So you distinguish 'freedom from' and 'freedom to'. Mr Brandt, what do you say to that? // Yani 'bir şeyden özgürlük' ve 'bir şeyi yapma özgürlüğü' ayırıyorsunuz. Bay Brandt, siz ne dersiniz? // Dakle razlikujete 'slobodu od' i 'slobodu za'. Gospodine Brandt, šta vi kažete na to?"],
      ['Herr Brandt', 'Ein guter Punkt. Aber wenn der Staat dafür sorgen soll, dass alle reisen können, muss er Steuern erheben – und das schränkt wiederum meine Freiheit ein.', "A good point. But if the state is supposed to make sure everyone can travel, it has to levy taxes – and that in turn restricts my freedom. // İyi bir nokta. Ama devletin herkesin seyahat edebilmesini sağlaması gerekiyorsa vergi alması gerekir – bu da benim özgürlüğümü kısıtlar. // Dobra poenta. Ali ako država treba osigurati da svi mogu putovati, mora ubirati poreze – a to opet ograničava moju slobodu."],
      ['Frau Yilmaz', 'Nur wenn die Regeln willkürlich sind. Regeln, die wir gemeinsam beschließen, können Freiheit auch erst möglich machen. Denken Sie an den Straßenverkehr.', "Only if the rules are arbitrary. Rules that we decide on together can actually make freedom possible in the first place. Think of road traffic. // Sadece kurallar keyfi ise. Birlikte kararlaştırdığımız kurallar özgürlüğü ancak mümkün de kılabilir. Trafiği düşünün. // Samo ako su pravila proizvoljna. Pravila o kojima zajedno odlučimo mogu slobodu tek i omogućiti. Sjetite se saobraćaja."],
      ['Gesprächsleiterin', 'Damit sind wir schon mitten in der Diskussion über Freiheit und Gerechtigkeit. Wer möchte darauf antworten?', "That brings us right into the discussion about freedom and justice. Who would like to respond? // Böylece özgürlük ve adalet tartışmasının tam ortasındayız. Kim cevap vermek ister? // Time smo već usred rasprave o slobodi i pravdi. Ko želi odgovoriti?"],
    ]),
    x: [
      C('dialogue_comprehension', 'Wie definiert Herr Brandt Freiheit?', ['tun können, was man will, solange man niemandem schadet', 'gemeinsam Regeln beschließen', 'genug Geld zum Reisen haben'], 0),
      C('speaker_intention', 'Warum nennt Frau Yilmaz das Beispiel Straßenverkehr?', ['Sie will zeigen, dass Regeln Freiheit auch ermöglichen können.', 'Sie beschwert sich über Staus.', 'Sie möchte Autofahren verbieten.'], 0),
      C('listen_select', 'Was hören Sie? „Wer kein Geld hat, darf zwar reisen, …“', ['… kann es aber nicht.', '… will es aber nicht.', '… muss es aber nicht.'], 0),
      C('true_false', 'Die Gesprächsleiterin unterscheidet zwischen „Freiheit von“ und „Freiheit zu“.', ['richtig', 'falsch'], 0),
      Z('listen_complete', 'Regeln, die wir gemeinsam beschließen, können Freiheit auch erst möglich ___.', [['machen', ['machen', 'sein', 'lassen']]]),
    ],
  },
  6: {
    i: "Is that fair? Discussing justice in everyday situations. // Bu adil mi? Günlük durumlarda adaleti tartışmak. // Je li to pravedno? Rasprava o pravdi u svakodnevnim situacijama.",
    v: [
      w('gerecht', 'adjective', "just, fair // adil // pravedan"),
      n('Leistung', 'f', 'die Leistungen', "performance, achievement // başarı, performans // učinak|postignuće", { id: 'leistung-erbracht' }),
      n('Chancengleichheit', 'f', '(kein Plural)', "equal opportunities // fırsat eşitliği // jednake šanse"),
      vb('benachteiligen', 'benachteiligt|benachteiligte|hat benachteiligt', "to disadvantage // dezavantajlı duruma düşürmek // zapostaviti|diskriminisati"),
    ],
    r: 'gerechtigkeit gleichheit fairness',
    d: dl("Ist das gerecht? // Bu adil mi? // Je li to pravedno?", "Two siblings, Lea and Jonas, argue about how to split an inheritance from their grandmother. // İki kardeş, Lea ve Jonas, büyükannelerinden kalan mirası nasıl paylaşacaklarını tartışıyor. // Brat i sestra, Lea i Jonas, raspravljaju kako podijeliti nasljedstvo od bake.", [
      ['Jonas', 'Ich finde, wir teilen das Geld einfach durch zwei. Halbe-halbe ist doch am gerechtesten.', "I think we just split the money in two. Fifty-fifty is surely the fairest. // Bence parayı ikiye bölelim. Yarı yarıya en adilidir. // Mislim da novac jednostavno podijelimo na dva dijela. Pola-pola je ipak najpravednije."],
      ['Lea', 'Gleich ist nicht immer gerecht. Ich habe Oma die letzten drei Jahre jede Woche gepflegt, du warst zweimal im Jahr da.', "Equal isn't always fair. I looked after Grandma every week for the last three years; you came twice a year. // Eşit her zaman adil değildir. Son üç yıl Büyükanneye her hafta ben baktım, sen yılda iki kez geldin. // Jednako nije uvijek pravedno. Ja sam se zadnje tri godine svake sedmice brinula o baki, ti si dolazio dvaput godišnje."],
      ['Jonas', 'Das ist unfair. Ich wohne fünfhundert Kilometer entfernt, das weißt du. Soll ich dafür benachteiligt werden?', "That's unfair. I live five hundred kilometres away, you know that. Should I be disadvantaged for that? // Bu haksızlık. Beş yüz kilometre uzakta oturuyorum, biliyorsun. Bu yüzden dezavantajlı mı olmalıyım? // To je nepravedno. Živim petsto kilometara daleko, znaš to. Trebam li zbog toga biti zapostavljen?"],
      ['Lea', 'Es geht nicht um Strafe. Aber meine Leistung sollte doch irgendwie zählen. Ich habe dafür Stunden reduziert und weniger verdient.', "It's not about punishment. But what I did should count somehow. I reduced my hours for it and earned less. // Mesele ceza değil. Ama emeğim bir şekilde sayılmalı. Bunun için çalışma saatlerimi azalttım ve daha az kazandım. // Ne radi se o kazni. Ali moj trud bi ipak trebao nekako da se računa. Zbog toga sam smanjila sate i manje zarađivala."],
      ['Jonas', 'Okay, das sehe ich ein. Was wäre denn für dich ein fairer Vorschlag?', "Okay, I accept that. What would be a fair proposal for you, then? // Tamam, bunu kabul ediyorum. Senin için adil bir öneri ne olurdu? // Dobro, to uviđam. Šta bi za tebe bio pošten prijedlog?"],
      ['Lea', 'Vielleicht ersetzen wir zuerst meinen Verdienstausfall und teilen den Rest dann gleichmäßig?', "Maybe we first make up for my loss of earnings and then split the rest equally? // Belki önce benim kazanç kaybımı karşılarız, sonra kalanı eşit böleriz? // Možda prvo nadoknadimo moj gubitak zarade, a ostatak onda podijelimo jednako?"],
      ['Jonas', 'Damit kann ich leben. Oma hätte das sicher auch so gewollt.', "I can live with that. Grandma would surely have wanted it that way too. // Buna razıyım. Büyükanne de kesinlikle böyle isterdi. // S tim mogu živjeti. Baka bi to sigurno isto tako htjela."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum hält Lea eine Teilung „halbe-halbe“ nicht für gerecht?', ['Sie hat die Großmutter jahrelang gepflegt und dafür weniger verdient.', 'Sie braucht das Geld dringender.', 'Jonas hat schon ein Haus geerbt.'], 0),
      C('speaker_intention', 'Was drückt Jonas mit „Das sehe ich ein“ aus?', ['Er akzeptiert Leas Argument.', 'Er kann sie nicht sehen.', 'Er lehnt den Vorschlag ab.'], 0),
      M('word_matching', [['Gleichheit', 'alle bekommen dasselbe'], ['Leistungsgerechtigkeit', 'wer mehr tut, bekommt mehr'], ['Bedarfsgerechtigkeit', 'wer mehr braucht, bekommt mehr']]),
      C('appropriate_response', 'Ihr Kollege sagt: „Ich finde, alle sollten gleich viel Urlaub bekommen.“ Sie sind teilweise anderer Meinung. Was sagen Sie?', ['Grundsätzlich ja, aber sollten Eltern in den Schulferien nicht Vorrang haben?', 'Das ist totaler Unsinn.', 'Urlaub ist mir egal.'], 0),
      R('roleplay', "You and a flatmate share the costs of internet and electricity. You mostly work at the office; she is almost always at home. Discuss a fair split. // Siz ve bir ev arkadaşınız internet ve elektrik masraflarını paylaşıyorsunuz. Siz çoğunlukla ofiste çalışıyorsunuz, o neredeyse hep evde. Adil bir paylaşımı tartışın. // Vi i cimerka dijelite troškove interneta i struje. Vi uglavnom radite u kancelariji, ona je skoro uvijek kod kuće. Raspravite pravednu podjelu.", [
        ['Mitbewohnerin', 'Ich finde, wir teilen alle Kosten genau durch zwei, wie bisher.', "I think we split all costs exactly in two, as before. // Bence bütün masrafları eskisi gibi tam ikiye bölelim. // Mislim da sve troškove dijelimo tačno na pola, kao do sada."],
        { learner: true, speaker: 'Sie', t: 'Ich verstehe das, aber du bist fast immer zu Hause und verbrauchst mehr Strom. Wäre es nicht gerechter, wenn wir den Strom nach Verbrauch aufteilen?' },
        ['Mitbewohnerin', 'Hm. Und wie sollen wir das genau berechnen?', "Hm. And how exactly are we supposed to calculate that? // Hmm. Peki bunu tam olarak nasıl hesaplayacağız? // Hm. A kako ćemo to tačno izračunati?"],
        { learner: true, speaker: 'Sie', t: 'Wir könnten das Internet halbe-halbe teilen und beim Strom sagen: Du zahlst sechzig, ich vierzig Prozent. Wäre das für dich in Ordnung?' },
      ]),
    ],
  },
  7: {
    i: "Defining concepts: how to explain what a word means. // Kavramları tanımlamak: bir sözcüğün anlamını nasıl açıklarız. // Definisanje pojmova: kako objasniti šta riječ znači.",
    v: [
      vb('definieren', 'definiert|definierte|hat definiert', "to define // tanımlamak // definisati"),
      n('Oberbegriff', 'm', 'die Oberbegriffe', "generic term, umbrella term // üst kavram // nadređeni pojam"),
      n('Merkmal', 'n', 'die Merkmale', "characteristic, feature // özellik // obilježje|odlika"),
      vb('abgrenzen', 'grenzt ab|grenzte ab|hat abgegrenzt', "to distinguish, to delimit // ayırt etmek, sınırlarını çizmek // razgraničiti"),
      vb('umfassen', 'umfasst|umfasste|hat umfasst', "to include, to comprise // kapsamak // obuhvatati"),
      w('im engeren Sinne', 'phrase', "in the narrower sense // dar anlamda // u užem smislu"),
    ],
    r: 'begriff bedeutung',
    s: [
      s('Unter Toleranz versteht man die Bereitschaft, andere Meinungen zu ertragen, auch wenn man sie nicht teilt.', "Tolerance is understood as the willingness to put up with other opinions, even if you don't share them. // Hoşgörü, paylaşmasanız bile başka görüşlere katlanma isteği olarak anlaşılır. // Pod tolerancijom se podrazumijeva spremnost da se podnose druga mišljenja, čak i ako ih ne dijelimo.", 'versteht man'),
      s('Mut lässt sich von Leichtsinn dadurch abgrenzen, dass man das Risiko kennt.', "Courage can be distinguished from recklessness by the fact that you know the risk. // Cesaret, riski bilmekle pervasızlıktan ayrılabilir. // Hrabrost se od nepromišljenosti može razgraničiti time što poznajemo rizik.", 'abgrenzen'),
    ],
    x: [
      O('word_ordering', 'Bilden Sie eine Definition.', 'Unter || Solidarität || versteht || man || den Zusammenhalt || einer Gruppe'),
      M('word_matching', [['Unter X versteht man …', 'Definition einleiten'], ['Im Gegensatz zu Y …', 'abgrenzen'], ['Ein typisches Merkmal ist …', 'Eigenschaft nennen'], ['X ist ein Oberbegriff für …', 'Kategorie nennen']]),
      C('vocabulary_in_context', '„Gefühl“ ist ein ___ für Freude, Angst und Wut.', ['Oberbegriff', 'Merkmal', 'Irrtum'], 0),
      P('answer_spoken_question', { q: 'Definieren Sie ein abstraktes Wort Ihrer Wahl (z. B. Heimat, Mut, Vertrauen) in drei Sätzen: Definition, Merkmal, Abgrenzung.', model: 'Unter Vertrauen versteht man die Erwartung, dass sich ein anderer Mensch verlässlich verhält. Ein typisches Merkmal ist, dass man sich verletzlich macht. Im Gegensatz zur Kontrolle verzichtet man beim Vertrauen darauf, alles zu überprüfen.' }, { hint: 'definition – feature – distinction: Unter … versteht man … / Ein Merkmal ist … / Im Gegensatz zu … // tanım – özellik – ayrım: Unter … versteht man … / Ein Merkmal ist … / Im Gegensatz zu … // definicija – obilježje – razgraničenje: Unter … versteht man … / Ein Merkmal ist … / Im Gegensatz zu …' }),
    ],
  },
  8: {
    i: "Gemütlichkeit and Fernweh: German words that are said to be hard to translate. // Gemütlichkeit ve Fernweh: çevrilmesi zor olduğu söylenen Almanca sözcükler. // Gemütlichkeit i Fernweh: njemačke riječi za koje se kaže da ih je teško prevesti.",
    v: [
      n('Gemütlichkeit', 'f', '(kein Plural)', "cosiness, comfortable atmosphere // rahatlık, sıcak ortam // ugodnost|ušuškanost"),
      n('Fernweh', 'n', '(kein Plural)', "longing for faraway places, wanderlust // uzaklara özlem // čežnja za dalekim krajevima"),
      n('Geborgenheit', 'f', '(kein Plural)', "feeling of security, being safe and cared for // güven ve huzur duygusu // osjećaj sigurnosti i zaštićenosti"),
      n('Sehnsucht', 'f', 'die Sehnsüchte', "longing, yearning // özlem // čežnja"),
      n('Schadenfreude', 'f', '(kein Plural)', "pleasure at someone else's misfortune // başkasının zararına sevinme // zluradost"),
      w('unübersetzbar', 'adjective', "untranslatable // çevrilemez // neprevodiv"),
    ],
    r: 'heimweh feierabend',
    rd: rd('Gemütlichkeit, Fernweh & Co.', 'culture', `
Jede Sprache hat Wörter, für die es in anderen Sprachen keine genaue Entsprechung gibt. Im Deutschen werden häufig „Gemütlichkeit“, „Fernweh“, „Geborgenheit“ und „Schadenfreude“ genannt. Ob sie wirklich unübersetzbar sind, ist eine andere Frage – meist kann man ihre Bedeutung mit mehreren Wörtern gut umschreiben.

Gemütlichkeit beschreibt eine Atmosphäre, in der man sich wohl und entspannt fühlt: ein warmes Zimmer, gedämpftes Licht, gute Gesellschaft, keine Eile. Das Wort bezieht sich also nicht nur auf einen bequemen Sessel, sondern auf ein Gefühl.

Fernweh ist gewissermaßen das Gegenteil von Heimweh: die Sehnsucht nach fernen Orten, an denen man vielleicht noch nie war. Wer Fernweh hat, schaut sich Fotos von fremden Ländern an und plant in Gedanken schon die nächste Reise.

Geborgenheit bezeichnet das Gefühl, sicher, beschützt und angenommen zu sein – wie ein Kind in den Armen seiner Eltern. Schadenfreude dagegen ist die Freude über das Missgeschick eines anderen. Das Wort ist in einige andere Sprachen sogar als Lehnwort übernommen worden.

Interessant ist, dass auch andere Sprachen solche „Lieblingswörter“ haben. Viele Lernende entdecken beim Vergleich, dass ihre Muttersprache ebenfalls Begriffe kennt, die sich nur schwer ins Deutsche übertragen lassen.`,
      [['die Entsprechung', "equivalent // karşılık // ekvivalent|odgovarajuća riječ"], ['umschreiben', "to paraphrase // başka sözcüklerle anlatmak // opisati drugim riječima"], ['gedämpft', "dimmed, muted // loş, kısık // prigušen"], ['das Missgeschick', "mishap // talihsizlik, aksilik // nezgoda"], ['das Lehnwort', "loanword // alıntı sözcük // posuđenica"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Manche Wörter haben keine genaue Entsprechung, lassen sich aber umschreiben.', 'Deutsch ist die einzige Sprache mit unübersetzbaren Wörtern.', 'Man sollte nur Lehnwörter benutzen.'], 0),
        q('specific_information', 'Was ist laut Text das Gegenteil von Heimweh?', ['Fernweh', 'Geborgenheit', 'Gemütlichkeit'], 0),
        q('mc_comprehension', 'Worauf bezieht sich „Gemütlichkeit“ laut Text?', ['auf ein Gefühl und eine Atmosphäre', 'nur auf bequeme Möbel', 'auf eine Reise'], 0),
        TF('Laut Text ist „Schadenfreude“ in einige andere Sprachen als Lehnwort übernommen worden.', true),
        q('contextual_vocabulary', '„gewissermaßen“ bedeutet hier:', ['in gewisser Weise', 'auf keinen Fall', 'ganz genau'], 0),
      ]),
    x: [
      M('definition_matching', [['die Geborgenheit', 'sich sicher und beschützt fühlen'], ['das Fernweh', 'Sehnsucht nach fernen Orten'], ['die Schadenfreude', 'Freude über das Pech anderer'], ['die Gemütlichkeit', 'entspannte, angenehme Atmosphäre']]),
      P('answer_spoken_question', { q: 'Gibt es in Ihrer Muttersprache ein Wort, das man schwer übersetzen kann? Erklären Sie es auf Deutsch.', model: 'In meiner Muttersprache gibt es ein Wort für das Gefühl, wenn man … Auf Deutsch würde ich es so umschreiben: …' }, { hint: 'Das Wort bezeichnet … / Man benutzt es, wenn … // Das Wort bezeichnet … (ifade eder) / Man benutzt es, wenn … (kullanılır) // Das Wort bezeichnet … (označava) / Man benutzt es, wenn … (koristi se)' }),
    ],
  },
  9: {
    i: "Writing a reflective text: What does freedom mean to me? // Düşünsel bir metin yazmak: Özgürlük benim için ne anlama geliyor? // Pisanje refleksivnog teksta: šta za mene znači sloboda?",
    g: ['de-g-noun-suffixes', "In reflective texts, abstract nouns let you name ideas precisely: Unabhängigkeit, Verantwortung, Gemeinschaft. Check the gender via the suffix. // Düşünsel metinlerde soyut isimler fikirleri net adlandırmayı sağlar. Cinsiyeti ekten kontrol edin. // U refleksivnim tekstovima apstraktne imenice omogućavaju precizno imenovanje ideja. Rod provjerite prema sufiksu.",
      [['Freiheit ohne Verantwortung führt leicht zu Rücksichtslosigkeit.', "Freedom without responsibility easily leads to recklessness. // Sorumluluksuz özgürlük kolayca pervasızlığa yol açar. // Sloboda bez odgovornosti lako vodi do bezobzirnosti."]]],
    v: [
      n('Unabhängigkeit', 'f', '(kein Plural)', "independence // bağımsızlık // nezavisnost"),
      n('Rücksichtslosigkeit', 'f', '(kein Plural)', "recklessness, lack of consideration // düşüncesizlik // bezobzirnost"),
      vb('reflektieren', 'reflektiert|reflektierte|hat reflektiert', "to reflect (on) // üzerine düşünmek // razmišljati o|reflektovati"),
    ],
    r: 'freiheit selbstbestimmung verantwortung gelassenheit abhaengigkeit',
    x: [
      W('essay', "Write a reflective text 'Was bedeutet Freiheit für mich?' (180–230 words). Define freedom in your own words, give personal examples, distinguish 'Freiheit von' and 'Freiheit zu', discuss a limit of freedom and conclude. Use at least six abstract nouns with suffixes. // 'Özgürlük benim için ne anlama geliyor?' başlıklı düşünsel bir metin yazın (180–230 sözcük). // Napišite refleksivni tekst 'Šta za mene znači sloboda?' (180–230 riječi).", 180, 230, ['task', 'coherence', 'vocabulary', 'grammar', 'structure'],
        'Was bedeutet Freiheit für mich?\n\nFreiheit ist ein großes Wort, das jeder ein wenig anders versteht. Für mich bedeutet Freiheit vor allem Selbstbestimmung: die Möglichkeit, über mein eigenes Leben zu entscheiden.\n\nAls ich nach dem Studium in eine andere Stadt gezogen bin, habe ich zum ersten Mal echte Unabhängigkeit gespürt. Ich konnte meinen Alltag selbst gestalten. Gleichzeitig wurde mir klar, dass Freiheit auch Verantwortung bedeutet: Niemand hat mehr meine Rechnungen bezahlt oder mich an Termine erinnert.\n\nMan kann zwischen einer „Freiheit von“ und einer „Freiheit zu“ unterscheiden. Frei von Zwang zu sein, reicht nicht. Wer keine Bildung oder kein Einkommen hat, ist zwar nicht eingesperrt, hat aber wenige Möglichkeiten. Deshalb gehören für mich Chancengleichheit und Freiheit zusammen.\n\nNatürlich hat Freiheit Grenzen. Meine Freiheit endet dort, wo ich andere verletze. Freiheit ohne Rücksicht wird schnell zu Egoismus.\n\nInsgesamt ist Freiheit für mich kein Zustand, den man einmal erreicht, sondern eine tägliche Aufgabe. Sie verlangt Mut, Gelassenheit und die Bereitschaft, Entscheidungen zu treffen.',
        ["own definition // kendi tanımınız // vlastita definicija", "personal example // kişisel örnek // lični primjer", "'Freiheit von' vs. 'Freiheit zu' // 'Freiheit von' ve 'Freiheit zu' // 'Freiheit von' i 'Freiheit zu'", "a limit of freedom // özgürlüğün bir sınırı // granica slobode", "six abstract nouns // altı soyut isim // šest apstraktnih imenica", "conclusion // sonuç // zaključak"]),
      I('write_word', 'Bilden Sie das Nomen mit Artikel: unabhängig', ['die Unabhängigkeit']),
    ],
  },
  10: {
    i: "Review: abstract nouns, suffixes and nominal style. // Tekrar: soyut isimler, ekler ve isim ağırlıklı üslup. // Ponavljanje: apstraktne imenice, sufiksi i nominalni stil.",
    g: ['de-g-nominalization', "Abstract nouns are the basis of nominal style: weil die Menschen frei sind → wegen der Freiheit der Menschen. // Soyut isimler isim ağırlıklı üslubun temelidir. // Apstraktne imenice su osnova nominalnog stila.",
      [['Weil das Vertrauen fehlt, scheitern viele Projekte. → Wegen fehlenden Vertrauens scheitern viele Projekte.', "Many projects fail because trust is lacking. // Güven eksik olduğu için birçok proje başarısız olur. // Mnogi projekti propadaju zbog nedostatka povjerenja."]]],
    r: 'freiheit gleichheit ehrlichkeit selbstbestimmung tugend unantastbar dankbarkeit gelassenheit eigentum irrtum erkenntnis egoismus bereitschaft einschraenken willkuerlich gerecht chancengleichheit benachteiligen definieren oberbegriff merkmal abgrenzen gemuetlichkeit fernweh geborgenheit sehnsucht unabhaengigkeit',
    x: [
      K('word_categorization', [['der', ['der Irrtum', 'der Egoismus', 'der Zwang']], ['die', ['die Erkenntnis', 'die Bereitschaft', 'die Geborgenheit']], ['das', ['das Eigentum', 'das Ideal', 'das Fernweh']]]),
      I('sentence_transformation', 'Nominalisieren Sie: Weil sie ehrlich war, bekam sie die Stelle. → Wegen ihrer ___ bekam sie die Stelle.', ['Ehrlichkeit']),
      Z('multiple_blanks', 'Wer ___ (unabhängig) will, braucht auch ___ (bereit + -schaft), Verantwortung zu übernehmen.', [['Unabhängigkeit', ['Unabhängigkeit', 'Unabhängigheit', 'Unabhängung']], ['Bereitschaft', ['Bereitschaft', 'Bereitheit', 'Bereitung']]]),
      C('synonym_selection', 'Welches Wort passt am besten zu „Sehnsucht nach fernen Ländern“?', ['Fernweh', 'Heimweh', 'Schadenfreude'], 0),
      C('antonym_selection', 'Was ist das Gegenteil von „gerecht“?', ['ungerecht', 'gerechtfertigt', 'gerade'], 0),
      I('translate_sentence', 'Übersetzen Sie: Human dignity is inviolable.', ['Die Würde des Menschen ist unantastbar.', 'Die Menschenwürde ist unantastbar.']),
    ],
  },
};
