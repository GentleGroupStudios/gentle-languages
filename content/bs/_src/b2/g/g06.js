// B2 grammar topics for chapters 23–33: academic-style-intro, narrative-tenses, purpose-clauses-advanced, word-formation, wordplay, idioms-intro, future-exact
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-academic-style-intro', level: 'B2', cat: 'style',
    t: 'Academic style: utvrđeno je da, rezultati pokazuju, vjerovatno // Wissenschaftlicher Stil // Akademik üslup',
    e: [
      'Academic Bosnian (seminar papers, abstracts, reports) is **impersonal, precise and cautious**.\n\n**1. Impersonal constructions** instead of “I”/“we”:\n- *Utvrđeno je da …* (It was found that …), *Pokazalo se da …*, *Može se zaključiti da …*\n- se-passive: *U radu se analizira …*, *Ispitivanje se provodilo …*\n- biti-passive: *Podaci su prikupljeni anketom.*\n- In BiH, an author-“we” is also common: *U ovom radu analiziramo …* – choose one and stay consistent.\n\n**2. Reporting results and sources:** *Rezultati pokazuju/ukazuju na …*, *Prema podacima …*, *Kako navodi X (2020), …*, *U skladu s ranijim istraživanjima …*\n\n**3. Hedging (degrees of certainty):**\n\n| certainty | expressions |\n|---|---|\n| high | *nesumnjivo, nedvojbeno, jasno je da* |\n| medium | *vjerovatno, po svemu sudeći, čini se da, moguće je da* |\n| low | *nije isključeno da, može se pretpostaviti da* |\n\n**4. Nominal style:** *provođenje istraživanja, analiza podataka, prikupljanje uzoraka*.\n\n**5. Text structure:** *Cilj rada je …; Rad se sastoji od …; U prvom dijelu …; Zaključno …; Ograničenje istraživanja je …*\n\nAvoid colloquial words (*super, skroz, baš*), emotional evaluation and unsupported absolutes (*uvijek, svi*).',
      'Akademisches Bosnisch ist **unpersönlich, präzise, vorsichtig**: unpersönliche Formen (*Utvrđeno je da …, U radu se analizira …, Podaci su prikupljeni …*) oder konsequent ein Autoren-„wir“; Ergebnisse und Quellen (*Rezultati pokazuju …, Kako navodi X (2020) …*); Abschwächung nach Gewissheit (*nesumnjivo – vjerovatno, čini se da – nije isključeno da*); Nominalstil; Strukturformeln (*Cilj rada je …, Zaključno …*). Keine Umgangssprache, keine unbelegten Absolutheiten.',
      'Akademik Boşnakça **kişisiz, kesin ve temkinlidir**: kişisiz yapılar (*Utvrđeno je da …, U radu se analizira …, Podaci su prikupljeni …*) ya da tutarlı bir yazar “biz”i; sonuç ve kaynak bildirme (*Rezultati pokazuju …, Kako navodi X (2020) …*); kesinlik derecesine göre yumuşatma (*nesumnjivo – vjerovatno, čini se da – nije isključeno da*); isim üslubu; yapı kalıpları (*Cilj rada je …, Zaključno …*). Günlük dil ve kanıtsız mutlak ifadelerden kaçının.',
    ],
    rules: [
      ['Impersonal reporting // Unpersönlich berichten // Kişisiz aktarma', 'Utvrđeno je da …, U radu se … // It was found that … // Saptanmıştır ki …', [['U radu se analiziraju navike čitanja kod studenata.', 'The paper analyses students’ reading habits. // Die Arbeit analysiert die Lesegewohnheiten von Studierenden. // Çalışmada öğrencilerin okuma alışkanlıkları analiz ediliyor.']]],
      ['Hedging // Abschwächung // Temkinli ifade', 'vjerovatno, čini se da, nije isključeno da // wahrscheinlich, es scheint // muhtemelen, görünüşe göre', [['Čini se da veličina uzorka utiče na rezultate.', 'It seems that the sample size affects the results. // Es scheint, dass die Stichprobengröße die Ergebnisse beeinflusst. // Örneklem büyüklüğünün sonuçları etkilediği görülüyor.']]],
    ],
    mist: [
      ['Rezultati su super i dokazuju sve.', 'Rezultati ukazuju na jasnu povezanost.', 'No colloquial words or absolute claims. // Keine Umgangssprache, keine Absolutheit. // Günlük dil ve mutlak iddia yok.'],
      ['Ja mislim da je anketa pokazala …', 'Anketa je pokazala da …', 'Use impersonal reporting. // Unpersönlich berichten. // Kişisiz aktarın.'],
    ],
    x: [
      C('correct_sentence_selection', 'Which sentence fits an academic abstract? // Welcher Satz passt zu einem Abstract? // Hangi cümle bir özete uyar?', ['Rezultati ukazuju na povezanost između sna i uspjeha na ispitima.', 'Skroz je jasno da svi studenti malo spavaju.', 'Ja sam baš otkrila nešto super.'], 0),
      K('word_categorization', [['high certainty // hohe Gewissheit // yüksek kesinlik', ['nesumnjivo', 'nedvojbeno', 'jasno je da']], ['cautious // vorsichtig // temkinli', ['vjerovatno', 'čini se da', 'nije isključeno da']]]),
      I('sentence_transformation', 'Impersonal: “Mi smo prikupili podatke anketom.” → Podaci … // Unpersönlich: // Kişisiz:', 'Podaci su prikupljeni anketom.'),
    ],
    rel: ['bs-g-passive-biti', 'bs-g-nominal-style', 'bs-g-academic-style'],
  },
  {
    id: 'bs-g-narrative-tenses', level: 'B2', cat: 'verbs',
    t: 'Narrative tenses: historic present, perfect, aorist, pluperfect // Erzähltempora // Anlatı zamanları',
    e: [
      'When telling a story or summarising a plot, Bosnian combines several tenses:\n\n| tense | use in narration | example |\n|---|---|---|\n| **historic present** | plot summaries, lively oral stories | *Glavni junak dolazi u grad i upoznaje …* |\n| **perfect** | neutral past narration (the default) | *Junak je došao u grad i upoznao …* |\n| **aorist** | dramatic, sudden events; literary style | *Uđe, pogleda i ode.* |\n| **pluperfect** | events before the main story line | *Nekoliko godina ranije bio je izgubio posao.* |\n| **imperfect** | (literature only) background states | *Bijaše hladno …* |\n\n**Plot summaries** (film, book) are normally in the **present**: *Film prati porodicu koja …, Na kraju saznajemo da …* Earlier events are then in the perfect: *Otac je prije rata radio kao …*\n\n**Oral stories** often switch from perfect to present at the exciting moment: *Išli smo kući, kad odjednom – izlazi pred nas medvjed!*\n\n**Consistency:** choose a main tense and switch only for a reason (earlier event, dramatic effect).',
      'Erzähltempora: historisches Präsens (Inhaltsangaben, lebendiges Erzählen), Perfekt (neutral), Aorist (dramatisch, literarisch), Plusquamperfekt (Vorgeschichte), Imperfekt (nur Literatur). Inhaltsangaben im Präsens, Vorzeitiges im Perfekt. Mündlich oft Wechsel ins Präsens im spannenden Moment. Haupttempus wählen und nur begründet wechseln.',
      'Anlatı zamanları: tarihî şimdiki zaman (özetler, canlı anlatım), perfekat (nötr), aorist (dramatik, edebî), pluskvamperfekt (önceki olaylar), imperfekt (yalnızca edebiyat). Film/kitap özetleri şimdiki zamanda, öncekiler perfekatta. Sözlü anlatımda heyecanlı anda şimdiki zamana geçilir. Bir ana zaman seçin, gerekçesiz değiştirmeyin.',
    ],
    rules: [
      ['Plot summary in the present // Inhaltsangabe im Präsens // Özet şimdiki zamanda', 'Film prati …, Na kraju … // Der Film folgt … // Film … izliyor', [['Film prati dvojicu vojnika koji se nađu između dvije linije.', 'The film follows two soldiers who find themselves between two lines. // Der Film folgt zwei Soldaten, die zwischen zwei Linien geraten. // Film iki hat arasında kalan iki askeri izliyor.']]],
      ['Switch for drama // Wechsel für Spannung // Gerilim için geçiş', 'perfect → present at the key moment // Perfekt → Präsens // perfekat → şimdiki zaman', [['Sjedili smo u kafani, kad odjednom ulazi moj bivši šef.', 'We were sitting in the café when suddenly my ex-boss walks in. // Wir saßen im Café, als plötzlich mein Ex-Chef hereinkommt. // Kafede oturuyorduk, birden eski patronum içeri giriyor.']]],
    ],
    mist: [
      ['Film prati porodicu koja je živjela … i na kraju je otac otišao, a sin ostaje.', 'Film prati porodicu … Na kraju otac odlazi, a sin ostaje.', 'Keep the main tense of the summary. // Haupttempus beibehalten. // Özetin ana zamanını koruyun.'],
      ['Kad smo stigli, voz je otišao (= meaning before).', 'Kad smo stigli, voz je već bio otišao.', 'Use pluperfect or “već” for earlier events. // Plusquamperfekt oder „već“. // Önceki olay için pluskvamperfekt ya da “već”.'],
    ],
    x: [
      C('tense_selection', 'Which tense is normal for a film summary? // Welches Tempus für eine Filminhaltsangabe? // Film özeti için hangi zaman?', ['present // Präsens // şimdiki zaman', 'aorist // Aorist // aorist', 'future // Futur // gelecek zaman'], 0),
      I('sentence_transformation', 'Plot summary (present): “Junakinja je otputovala u Mostar i upoznala slikara.” → // Inhaltsangabe (Präsens): // Özet (şimdiki zaman):', 'Junakinja putuje u Mostar i upoznaje slikara.|Junakinja otputuje u Mostar i upozna slikara.'),
      C('correct_sentence_selection', WHICH, ['Na kraju filma saznajemo da je otac godinama ranije bio napustio porodicu.', 'Na kraju filma saznajemo da otac će napustiti porodicu ranije.', 'Na kraju filma saznali bijaše otac.'], 0),
    ],
    rel: ['bs-g-aorist', 'bs-g-pluperfect', 'bs-g-imperfect-recognition'],
  },
  {
    id: 'bs-g-purpose-clauses-advanced', level: 'B2', cat: 'syntax',
    t: 'Purpose: da bi, kako bi, radi, u cilju, s ciljem // Zweck: damit, um … zu // Amaç: -mek için',
    e: [
      'Purpose (“in order to / so that”) can be expressed in several registers:\n\n| expression | register | example |\n|---|---|---|\n| **da** + present | neutral, speech | *Došao sam da ti pomognem.* |\n| **da bi** + conditional | neutral, written | *Učim da bih položio ispit.* |\n| **kako bi** + conditional | formal | *Uvedene su mjere kako bi se smanjila potrošnja.* |\n| **radi** + genitive | neutral/formal, with nouns | *radi uštede, radi sigurnosti* |\n| **u cilju / s ciljem** + genitive | formal, administrative | *u cilju poboljšanja usluga* (often criticised as bureaucratic) |\n| **zbog toga da** | colloquial | avoid in writing |\n\n**Conditional forms with da bi / kako bi:** *da bih, da bi, da bismo, da biste, da bi* + participle: *Radimo prekovremeno da bismo završili projekat.*\n\n**Negative purpose:** *da ne bi* / *kako ne bi* (so that … not): *Ponesi kišobran da ne bi pokisao.*\n\n**Style tip:** a chain of *u cilju* phrases sounds heavy; in modern texts *kako bi* + verb is often clearer than *u cilju* + verbal noun.',
      'Zweck in verschiedenen Registern: *da* + Präsens (mündlich), *da bi* + Konditional (neutral), *kako bi* (formell), *radi* + Gen. (mit Nomen), *u cilju/s ciljem* + Gen. (Amtssprache, oft schwerfällig). Verneint: *da ne bi, kako ne bi*. *kako bi* + Verb ist oft klarer als *u cilju* + Verbalnomen.',
      'Amaç farklı üsluplarda: *da* + şimdiki zaman (konuşma), *da bi* + şart kipi (nötr), *kako bi* (resmî), *radi* + -in hali (isimle), *u cilju/s ciljem* + -in hali (bürokratik). Olumsuz: *da ne bi, kako ne bi*. *kako bi* + fiil çoğu zaman *u cilju* + eylem adından daha açıktır.',
    ],
    rules: [
      ['da bi / kako bi + conditional // + Konditional // + şart kipi', 'Person forms: da bih, da bismo … // Personalformen // Şahıs biçimleri', [['Firma je uvela klizno radno vrijeme kako bi zaposleni lakše uskladili posao i porodicu.', 'The company introduced flexitime so that employees could balance work and family more easily. // Die Firma führte Gleitzeit ein, damit Beschäftigte Beruf und Familie besser vereinbaren. // Şirket, çalışanların iş ve aileyi daha kolay dengelemesi için esnek mesai getirdi.']]],
      ['Negative purpose // Verneinter Zweck // Olumsuz amaç', 'da ne bi / kako ne bi // damit nicht // -mesin diye', [['Spremio sam sve unaprijed da ne bih kasnio.', 'I prepared everything in advance so as not to be late. // Ich habe alles vorbereitet, um nicht zu spät zu kommen. // Geç kalmamak için her şeyi önceden hazırladım.']]],
    ],
    mist: [
      ['Učim da bi položio ispit. (ja)', 'Učim da bih položio ispit.', 'The conditional agrees with the person. // Konditional richtet sich nach der Person. // Şart kipi şahısla uyumlu.'],
      ['u cilju da smanjimo troškove', 'kako bismo smanjili troškove / u cilju smanjenja troškova', 'Don’t mix the two constructions. // Konstruktionen nicht mischen. // İki yapıyı karıştırmayın.'],
    ],
    x: [
      Z('fill_blank', 'Radimo vikendom da ___ završili projekat na vrijeme. :: bismo,bi,bih', ['bismo'], 'We work at weekends so that we finish the project on time. // Wir arbeiten am Wochenende, um das Projekt rechtzeitig abzuschließen. // Projeyi zamanında bitirmek için hafta sonları çalışıyoruz.'),
      I('sentence_transformation', 'Less bureaucratic: “U cilju smanjenja troškova uvedene su mjere.” → Mjere su uvedene kako bi … // Weniger bürokratisch: // Daha az bürokratik:', 'Mjere su uvedene kako bi se smanjili troškovi.'),
      C('correct_sentence_selection', WHICH, ['Ponesi jaknu da ne bi ozebao.', 'Ponesi jaknu da ne bih ozebao ti.', 'Ponesi jaknu kako ne ozebao.'], 0),
    ],
    rel: ['bs-g-purpose-clauses', 'bs-g-purpose-clauses-da', 'bs-g-formal-register'],
  },
  {
    id: 'bs-g-word-formation', level: 'B2', cat: 'word-formation',
    t: 'Word formation: prefixes, suffixes, compounds (ne-, pre-, -ost, -nje, -telj) // Wortbildung // Sözcük türetme',
    e: [
      'Knowing the building blocks helps you guess and form new words.\n\n**Prefixes on verbs** change meaning and usually make the verb perfective:\n\n| prefix | meaning | example |\n|---|---|---|\n| *pre-* | over, re-, across | *preraditi* (rework), *precijeniti* (overestimate) |\n| *pod-* | under | *podcijeniti* (underestimate) |\n| *raz-/ras-* | apart, dis- | *razviti, rasprodati* |\n| *pri-* | towards, add | *pridodati, prilagoditi* |\n| *iz-* | out | *izvoziti, isključiti* |\n| *ne-* (with nouns/adjectives) | negation | *nepravda, neodgovoran* |\n\n**Noun suffixes:**\n- *-ost*: abstract quality – *odgovoran → odgovornost, održiv → održivost*\n- *-nje/-enje*: action – *čitati → čitanje, rješavati → rješavanje*\n- *-telj/-ač/-ik*: agent – *istraživati → istraživač, učiti → učitelj, radnik*\n- *-ište*: place – *igralište, parkiralište, skladište*\n- *-ica / -ka*: feminine or diminutive – *učiteljica, kućica*\n\n**Adjective suffixes:** *-ljiv/-iv* (able to: *čitljiv, vidljiv*), *-ski/-čki* (relation: *naučni, tehnički*), *-ast* (like: *zelenkast*).\n\n**Compounds** with a linking *-o-*: *samopouzdanje, vodovod, kišobran, bosanskohercegovački*.\n\nModern vocabulary also borrows and adapts: *digitalizacija, influenser, startap* – with Bosnian endings.',
      'Bausteine: verbale Präfixe (*pre-, pod-, raz-, pri-, iz-*) ändern Bedeutung und machen meist perfektiv; *ne-* verneint. Nominalsuffixe: *-ost* (Eigenschaft), *-nje* (Handlung), *-telj/-ač/-ik* (Täter), *-ište* (Ort), *-ica/-ka* (feminin, Diminutiv). Adjektive: *-iv/-ljiv, -ski, -ast*. Komposita mit *-o-*: *samopouzdanje, kišobran*. Entlehnungen erhalten bosnische Endungen.',
      'Yapı taşları: fiil önekleri (*pre-, pod-, raz-, pri-, iz-*) anlamı değiştirir ve genellikle bitmiş görünüş yapar; *ne-* olumsuzlar. İsim sonekleri: *-ost* (nitelik), *-nje* (eylem), *-telj/-ač/-ik* (eden), *-ište* (yer), *-ica/-ka* (dişil, küçültme). Sıfatlar: *-iv/-ljiv, -ski, -ast*. *-o-* ile bileşikler: *samopouzdanje, kišobran*. Alıntılar Boşnakça ekler alır.',
    ],
    rules: [
      ['-ost for qualities // -ost für Eigenschaften // nitelik için -ost', 'održiv → održivost, odgovoran → odgovornost // nachhaltig → Nachhaltigkeit // sürdürülebilir → sürdürülebilirlik', [['Održivost projekta zavisi od lokalne zajednice.', 'The sustainability of the project depends on the local community. // Die Nachhaltigkeit des Projekts hängt von der Gemeinschaft ab. // Projenin sürdürülebilirliği yerel topluluğa bağlı.']]],
      ['pre- vs. pod- // pre- vs. pod- // pre- ve pod-', 'precijeniti (overestimate) – podcijeniti (underestimate) // überschätzen – unterschätzen // abartmak – küçümsemek', [['Nemoj podcijeniti koliko vremena treba za prevod.', 'Don’t underestimate how much time a translation needs. // Unterschätze nicht, wie viel Zeit eine Übersetzung braucht. // Bir çevirinin ne kadar zaman aldığını küçümseme.']]],
    ],
    mist: [
      ['neodgovornstvo', 'neodgovornost', 'Abstract nouns from adjectives in -an take -ost. // -an → -ost. // -an sıfatlarından -ost.'],
      ['parkingište', 'parkiralište', 'Place nouns from verbs: parkirati → parkiralište. // Ort von Verb. // Fiilden yer ismi.'],
    ],
    x: [
      M('word_matching', [['odgovoran', 'odgovornost'], ['čitati', 'čitanje'], ['istraživati', 'istraživač'], ['igrati', 'igralište']], { i: 'Match base and derived word. // Grundwort und Ableitung zuordnen. // Kök ve türemiş sözcüğü eşleştirin.' }),
      Z('affix_exercise', 'Nemoj ___cijeniti protivnika – jači je nego što misliš. :: pod,pre,raz', ['pod'], 'Don’t underestimate the opponent – he’s stronger than you think. // Unterschätze den Gegner nicht. // Rakibi küçümseme.'),
      C('correct_sentence_selection', WHICH, ['Vidljivost je bila loša zbog magle.', 'Vidljivstvo je bilo loše zbog magle.', 'Vidnost je bila loša zbog magle.'], 0),
    ],
    rel: ['bs-g-word-formation-intro', 'bs-g-adjective-derivation', 'bs-g-verbal-nouns-advanced'],
  },
  {
    id: 'bs-g-wordplay', level: 'B2', cat: 'style',
    t: 'Wordplay and humour: double meanings, puns, “sarajevski” jokes // Wortspiele und Humor // Kelime oyunları ve mizah',
    e: [
      'Bosnian humour – from Mujo-and-Haso jokes to satire and graffiti – often plays with language:\n\n- **Double meanings (polysemy):** *Ode on u vojsku, a mi u vodu.* – *ići u vodu* = to fall through. *Pala je kiša, a pala je i vlada.*\n- **Homonyms:** *luk* (onion / bow / arch), *kosa* (hair / scythe), *grad* (city / hail): *Pao grad na grad.*\n- **Taking idioms literally:** *Prodao mu je rog za svijeću* (sold him a horn for a candle = cheated him) – a joke may show a literal horn.\n- **Mixing registers:** official words in a banal situation for comic effect: *Izvršeno je uklanjanje kafe iz šoljice.* (= I drank the coffee.)\n- **Understatement and irony**, typical of Sarajevo humour: *Malo je bilo gužve* (when it was chaos).\n- **Puns with names and places** in headlines and adverts.\n\nTo understand a joke, ask: which word has two meanings? Which idiom is taken literally? Which register doesn’t fit?\n\n**Sensitivity:** ethnic and stereotype jokes exist in the whole region; in a class or at work, humour that targets groups can hurt. Language-based humour is the safer choice.',
      'Bosnischer Humor spielt mit Sprache: Doppeldeutigkeit (*ići u vodu*), Homonyme (*grad* = Stadt/Hagel), wörtlich genommene Redewendungen, Registermischung (*Izvršeno je uklanjanje kafe …*), Untertreibung und Ironie (*Malo je bilo gužve*). Fragen: Welches Wort ist doppeldeutig? Welche Redewendung wird wörtlich genommen? Welches Register passt nicht? Humor über Gruppen kann verletzen – Sprachwitz ist sicherer.',
      'Boşnak mizahı dille oynar: çift anlam (*ići u vodu*), eş sesliler (*grad* = şehir/dolu), deyimlerin gerçek anlamda alınması, üslup karışımı (*Izvršeno je uklanjanje kafe …*), hafife alma ve ironi (*Malo je bilo gužve*). Sorun: Hangi sözcük çift anlamlı? Hangi deyim gerçek anlamda alınmış? Hangi üslup uymuyor? Gruplarla dalga geçen mizah incitebilir – dil oyunu daha güvenlidir.',
    ],
    rules: [
      ['Homonyms // Homonyme // Eş sesliler', 'grad = city/hail, luk = onion/arch // Stadt/Hagel // şehir/dolu', [['Pao je grad na cijeli grad.', 'Hail fell on the whole city. // Hagel fiel auf die ganze Stadt. // Bütün şehre dolu yağdı.']]],
      ['Register mix // Registermischung // Üslup karışımı', 'Official words + banal action = comic. // Amtssprache + Banalität = komisch. // Resmî dil + sıradan eylem = komik.', [['Konstatovano je potpuno odsustvo kafe u kući.', 'A complete absence of coffee in the house has been established. // Es wurde ein völliges Fehlen von Kaffee festgestellt. // Evde tam bir kahve yokluğu tespit edilmiştir.']]],
    ],
    mist: [
      ['Explaining every joke literally', 'Find the double meaning first', 'A pun works through two meanings at once. // Ein Wortspiel nutzt zwei Bedeutungen. // Kelime oyunu iki anlamı birden kullanır.'],
      ['Using group stereotypes for humour at work', 'Using language-based humour', 'Avoid humour that targets groups. // Gruppenhumor vermeiden. // Grupları hedef alan mizahtan kaçının.'],
    ],
    x: [
      C('correct_sentence_selection', 'Which sentence plays with a homonym? // Welcher Satz spielt mit einem Homonym? // Hangi cümle eş sesliyle oynuyor?', ['Pao je grad na grad.', 'Pala je kiša u gradu.', 'Grad je velik.'], 0),
      M('word_matching', [['grad', 'city / hail'], ['luk', 'onion / arch'], ['kosa', 'hair / scythe'], ['ići u vodu', 'to fall through']], { i: 'Match word and meanings. // Wort und Bedeutungen zuordnen. // Sözcük ve anlamları eşleştirin.' }),
      C('vocabulary_in_context', '„Malo je bilo gužve“, rekao je, iako je čekao tri sata. To je primjer ___.', ['ironije', 'statistike', 'gramatike'], 0),
    ],
    rel: ['bs-g-idioms-intro', 'bs-g-register-styles', 'bs-g-stylistic-devices'],
  },
  {
    id: 'bs-g-idioms-intro', level: 'B2', cat: 'vocabulary',
    t: 'Idioms: pasti s Marsa, prodavati maglu, nema veze // Redewendungen // Deyimler',
    e: [
      'Idioms (*frazemi*) are fixed expressions whose meaning is not the sum of their words. At B2 you should understand common ones and use some in informal speech.\n\n| idiom | meaning |\n|---|---|\n| *pasti s Marsa* | to be clueless about what is going on |\n| *prodavati maglu* | to talk nonsense, make empty promises |\n| *mlatiti praznu slamu* | to waste words on nothing |\n| *ići nekome na živce* | to get on someone’s nerves |\n| *biti na sedmom nebu* | to be over the moon |\n| *uzeti nešto zdravo za gotovo* | to take for granted |\n| *rezati granu na kojoj sjediš* | to harm yourself |\n| *kupiti mačka u vreći* | to buy a pig in a poke |\n| *nema veze* | never mind, it doesn’t matter |\n| *ne pada mi na pamet* | no way, I wouldn’t dream of it |\n\n**Grammar inside idioms:** verbs conjugate normally (*Ideš mi na živce*, *Pala je s Marsa*), but word order and the nouns usually stay fixed – you can’t say *prodavati oblake*.\n\n**Register:** most idioms are informal or neutral; in formal writing use them sparingly.\n\n**Comparison:** many idioms have parallels in other languages (*kupiti mačka u vreći* – *die Katze im Sack kaufen*), others are culture-specific (*ćorav posao* – a pointless job, from Turkish *kör*).',
      'Frazeme sind feste Wendungen: *pasti s Marsa* (ahnungslos sein), *prodavati maglu* (leere Versprechen), *ići nekome na živce*, *biti na sedmom nebu*, *uzeti zdravo za gotovo*, *kupiti mačka u vreći* … Verben werden konjugiert, Nomen und Wortstellung bleiben fest. Meist informell; im formellen Text sparsam.',
      'Deyimler kalıplaşmış ifadelerdir: *pasti s Marsa* (olan bitenden habersiz olmak), *prodavati maglu* (boş vaat), *ići nekome na živce* (sinirine dokunmak), *biti na sedmom nebu* (havalara uçmak), *uzeti zdravo za gotovo*, *kupiti mačka u vreći* … Fiiller çekimlenir, isimler ve sıra sabittir. Çoğunlukla gündelik; resmî metinde az kullanın.',
    ],
    rules: [
      ['Verbs conjugate // Verben konjugieren // Fiiller çekimlenir', 'Ideš mi na živce. / Išao mi je na živce. // Du nervst mich. // Sinirime dokunuyorsun.', [['Taj zvuk mi baš ide na živce.', 'That sound really gets on my nerves. // Dieses Geräusch nervt mich wirklich. // O ses gerçekten sinirime dokunuyor.']]],
      ['Nouns stay fixed // Nomen bleiben fest // İsimler sabit kalır', 'prodavati maglu (not: prodavati oblake) // nicht variieren // değiştirilmez', [['Političari opet prodaju maglu.', 'The politicians are making empty promises again. // Die Politiker versprechen wieder das Blaue vom Himmel. // Politikacılar yine boş vaatler veriyor.']]],
    ],
    mist: [
      ['prodavati oblake', 'prodavati maglu', 'The noun in an idiom is fixed. // Das Nomen ist fest. // Deyimdeki isim sabittir.'],
      ['Pao je od Marsa.', 'Pao je s Marsa.', 'Fixed preposition: s Marsa. // Feste Präposition. // Sabit edat.'],
    ],
    x: [
      M('word_matching', [['pasti s Marsa', 'ne znati šta se dešava'], ['prodavati maglu', 'davati prazna obećanja'], ['biti na sedmom nebu', 'biti jako sretan'], ['ići na živce', 'nervirati']], { i: 'Match idiom and meaning. // Redewendung und Bedeutung zuordnen. // Deyim ve anlamı eşleştirin.' }),
      Z('fill_blank', 'Kad je dobila posao, bila je na sedmom ___. :: nebu,spratu,mjestu', ['nebu'], 'When she got the job, she was over the moon. // Als sie den Job bekam, war sie im siebten Himmel. // İşi alınca havalara uçtu.'),
      C('correct_sentence_selection', WHICH, ['Ti kao da si pao s Marsa!', 'Ti kao da si pao od Marsa!', 'Ti kao da si pao na Mars!'], 0),
    ],
    rel: ['bs-g-wordplay', 'bs-g-idioms', 'bs-g-register-styles'],
  },
  {
    id: 'bs-g-future-exact', level: 'B2', cat: 'verbs',
    t: 'The future perfect (futur II): kad budem završio … // Futur II: kad budem završio // İkinci gelecek zaman: kad budem završio',
    e: [
      'The **future II** (*futur drugi*, future exact) expresses a future action that happens **before** another future action. It is used only in **subordinate clauses** after *kad, ako, čim, dok, nakon što*, etc.\n\n**Form:** *budem, budeš, bude, budemo, budete, budu* + active participle:\n\n| | masc. | fem. |\n|---|---|---|\n| ja | *budem završio* | *budem završila* |\n| ti | *budeš završio* | *budeš završila* |\n| on/ona | *bude završio* | *bude završila* |\n| mi | *budemo završili* | *budemo završile* |\n| vi | *budete završili* | *budete završile* |\n| oni/one | *budu završili* | *budu završile* |\n\n**Use:** main clause in future I (or imperative), subordinate clause in future II:\n- *Kad **budem završila** studij, **vratit ću se** u Tuzlu.*\n- *Ako **budeš imao** vremena, **javi** mi se.*\n- *Čim **budu stigli** rezultati, **obavijestit ćemo** vas.*\n\n**Alternatives:** with perfective verbs the present is often used instead: *Kad završim studij, vratit ću se.* *Ako imaš vremena, javi se.* Both are correct; future II sounds more precise and slightly more formal. With *biti*, the form is just *budem/budeš …*: *Kad budem u Sarajevu, nazvat ću te.*\n\n**Never** use future II in a main clause: ~~*Ja budem završio sutra.*~~',
      'Das **Futur II** drückt eine zukünftige Handlung aus, die vor einer anderen zukünftigen geschieht – nur in Nebensätzen nach *kad, ako, čim, dok, nakon što*. Form: *budem/budeš/bude …* + Partizip. Hauptsatz im Futur I oder Imperativ: *Kad budem završila studij, vratit ću se.* Alternativ (perfektive Verben) Präsens: *Kad završim …* Nie im Hauptsatz.',
      '**İkinci gelecek zaman**, başka bir gelecek eylemden önce olacak bir eylemi anlatır; yalnızca *kad, ako, čim, dok, nakon što* gibi yan cümlelerde. Biçim: *budem/budeš/bude …* + ortaç. Ana cümle birinci gelecek zaman ya da emir kipinde: *Kad budem završila studij, vratit ću se* (okulu bitirince döneceğim). Bitmiş görünüşlü fiillerle şimdiki zaman da olur: *Kad završim …* Ana cümlede asla kullanılmaz.',
    ],
    rules: [
      ['Only in subordinate clauses // Nur im Nebensatz // Yalnızca yan cümlede', 'kad/ako/čim + budem + participle // kad/ako/čim + budem + Partizip // kad/ako/čim + budem + ortaç', [['Čim budem dobio odgovor, javit ću ti.', 'As soon as I get an answer, I’ll let you know. // Sobald ich eine Antwort habe, melde ich mich. // Cevap alır almaz sana haber vereceğim.']]],
      ['With biti // Mit biti // biti ile', 'Kad budem u Mostaru … // Wenn ich in Mostar bin … // Mostar’da olduğumda …', [['Ako budete u blizini, svratite na kafu.', 'If you are nearby, drop in for coffee. // Wenn Sie in der Nähe sind, kommen Sie auf einen Kaffee vorbei. // Yakınlarda olursanız kahveye uğrayın.']]],
    ],
    mist: [
      ['Kad ću završiti studij, vratit ću se.', 'Kad budem završio studij, vratit ću se. / Kad završim studij, vratit ću se.', 'No future I after “kad”. // Kein Futur I nach „kad“. // “kad”dan sonra birinci gelecek zaman olmaz.'],
      ['Ja budem završio sutra.', 'Ja ću završiti sutra.', 'Future II is never used in main clauses. // Nie im Hauptsatz. // Ana cümlede kullanılmaz.'],
    ],
    x: [
      Z('verb_conjugation', 'Kad ___ završila fakultet, otvorit ću svoju firmu. :: budem,bude,ću', ['budem'], 'When I have finished university, I’ll open my own company. // Wenn ich das Studium beendet habe, gründe ich eine Firma. // Üniversiteyi bitirince kendi şirketimi açacağım.'),
      C('correct_sentence_selection', WHICH, ['Ako budeš imao vremena, pomozi mi.', 'Ako ćeš imati vremena, pomozi mi.', 'Budeš imao vremena, pomozi mi.'], 0),
      I('sentence_transformation', 'Future II: “Kad stignem u Sarajevo, nazvat ću te.” → Kad budem … // Futur II: // İkinci gelecek zaman:', 'Kad budem stigao u Sarajevo, nazvat ću te.|Kad budem stigla u Sarajevo, nazvat ću te.'),
    ],
    rel: ['bs-g-future-exact-intro', 'bs-g-future-tense', 'bs-g-time-conjunctions'],
  },
];
