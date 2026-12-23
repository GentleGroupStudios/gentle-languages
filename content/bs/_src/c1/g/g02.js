// C1 grammar topics (chapters 6–10): narrative-perspective, colloquial-style, poetic-language, accent-system,
// word-formation-advanced, abstract-nouns, complex-subordination, legal-style
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-narrative-perspective', level: 'C1', cat: 'style',
    t: 'Narrative perspective: ja-pripovijedanje, sveznajući pripovjedač, slobodni neupravni govor // Erzählperspektive // Anlatı bakış açısı',
    e: [
      '**Who tells the story and what can they know?**\n\n| perspective | Bosnian term | features |\n|---|---|---|\n| first person | *ja-pripovijedanje, pripovjedač u prvom licu* | subjective, close, possibly unreliable |\n| third person, omniscient | *sveznajući pripovjedač* | knows all thoughts, comments, may judge |\n| third person, limited | *personalni pripovjedač* | sees through one character |\n| second person | *ti-pripovijedanje* | rare, creates intimacy or accusation |\n\n**Free indirect speech** (*slobodni neupravni govor*) keeps the third person and the past tense but adopts the character’s words, exclamations and questions: *Opet je kasnio. Pa šta, neka ga čeka!*\n\n**Signals of unreliability:** self-justification (*valjda, tako bar kažem sebi*), contradictions, gaps (*prešućivanje*), excessive certainty.\n\n**Tenses:** a past narrative may switch to the **historical present** for vividness (*Ulazim u sobu i vidim …*). Literary texts may use aorist and imperfect. When analysing, name the perspective **and** its effect: *Prvo lice stvara blizinu, ali i sumnju.*',
      '**Wer erzählt, und was kann er wissen?** Ich-Erzählung (subjektiv, evtl. unzuverlässig), allwissender Erzähler, personaler Erzähler, selten Du-Erzählung. **Erlebte Rede** (*slobodni neupravni govor*): dritte Person, Vergangenheit, aber Worte und Ausrufe der Figur: *Opet je kasnio. Pa šta, neka ga čeka!* Signale der Unzuverlässigkeit: Selbstrechtfertigung (*valjda*), Widersprüche, Lücken. Historisches Präsens für Lebendigkeit. Analyse: Perspektive **und** Wirkung benennen.',
      '**Kim anlatıyor, ne bilebilir?** Birinci şahıs (öznel, güvenilmez olabilir), her şeyi bilen anlatıcı, tek karaktere bağlı anlatıcı, nadiren ikinci şahıs. **Serbest dolaylı anlatım** (*slobodni neupravni govor*): üçüncü şahıs ve geçmiş zaman korunur ama karakterin sözleri ve ünlemleri kullanılır: *Opet je kasnio. Pa šta, neka ga čeka!* Güvenilmezlik işaretleri: kendini haklı çıkarma (*valjda*), çelişkiler, boşluklar. Canlılık için anlatı şimdiki zamanı. Çözümlemede bakış açısını **ve** etkisini belirtin.',
    ],
    rules: [
      ['Free indirect speech // Erlebte Rede // Serbest dolaylı anlatım', 'Third person + character’s voice. // Dritte Person + Stimme der Figur. // Üçüncü şahıs + karakterin sesi.', [['Pogledala je pismo. Zar opet on? Nikad mu neće oprostiti.', 'She looked at the letter. Him again? She would never forgive him. // Sie sah den Brief an. Schon wieder er? Nie würde sie ihm verzeihen. // Mektuba baktı. Yine mi o? Onu asla affetmeyecekti.']]],
      ['Historical present // Historisches Präsens // Anlatı şimdiki zamanı', 'Present tense inside a past story for immediacy. // Präsens in einer Vergangenheitserzählung. // Geçmiş anlatıda canlılık için şimdiki zaman.', [['Bilo je kasno. Otvaram vrata, a u hodniku – niko.', 'It was late. I open the door, and in the hallway – nobody. // Es war spät. Ich öffne die Tür, und im Flur – niemand. // Geç olmuştu. Kapıyı açıyorum, koridorda – kimse yok.']]],
    ],
    mist: [
      ['Mixing persons accidentally: „Ušla sam u sobu i ona je sjela.“ (same person)', 'Ušla sam u sobu i sjela.', 'Keep the narrator’s person consistent. // Person konsistent halten. // Şahsı tutarlı tutun.'],
      ['Calling every first-person narrator unreliable', 'Look for signals: contradictions, self-justification.', 'First person ≠ unreliable by default. // Ich-Form ist nicht automatisch unzuverlässig. // Birinci şahıs kendiliğinden güvenilmez değildir.'],
    ],
    x: [
      C('correct_sentence_selection', 'Which sentence contains free indirect speech? // Welcher Satz enthält erlebte Rede? // Hangisi serbest dolaylı anlatım?', ['Sjeo je za sto. Koliko još mora čekati, za ime Boga?', 'Rekao je: „Koliko još moram čekati?“', 'Pitao je koliko još mora čekati.'], 0),
      I('sentence_transformation', 'Third person: “Nisam znala šta da kažem.” → // Dritte Person: // Üçüncü şahıs:', 'Nije znala šta da kaže.'),
      K('word_categorization', [['signals of unreliability // Signale der Unzuverlässigkeit // güvenilmezlik işaretleri', ['valjda', 'tako bar kažem sebi', 'nije važno šta sam tada mislio']], ['neutral narration // neutrales Erzählen // tarafsız anlatım', ['Bilo je osam sati.', 'Voz je kasnio.', 'Ušla je u sobu.']]]),
    ],
    rel: ['bs-g-narrative-tenses', 'bs-g-literary-style', 'bs-g-colloquial-style', 'bs-g-reported-speech-advanced'],
  },
  {
    id: 'bs-g-colloquial-style', level: 'C1', cat: 'style',
    t: 'Colloquial style: particles, contractions, Sarajevo slang // Umgangssprache // Konuşma dili',
    e: [
      'The **colloquial style** (*razgovorni stil*) is the language of everyday conversation, informal messages and dialogue in fiction.\n\n**Features:**\n- **ellipsis and short turns:** *Kući? – Ne sad. – Što? – Eto tako.*\n- **discourse particles:** *ma, de, ba, bona, hajde/ajde, eto, ono, kao, bre* (more eastern)\n- **contractions:** *k’o (kao), ’ajmo (hajdemo), šta’š (šta ćeš), oćeš (hoćeš), nem’o (nemoj)*\n- **slang and loanwords:** *raja* (friends, people), *faca* (a cool person), *haman* (almost), *keva/ćale* (mum/dad), *fora* (joke, trick), *kul*, *ful*\n- **expressive word order and repetition:** *Lijepo, lijepo, nema šta.*\n- **Turkisms used affectionately:** *džaba, merak, ćeif, aman*\n\n**Register awareness:** colloquial forms are perfectly normal in conversation and messages to friends, in dialogue in fiction and in some columns; they are inappropriate in formal letters, academic texts and official communication. At C1 the challenge is to **switch** registers, not to avoid colloquial speech.',
      'Der **umgangssprachliche Stil**: Ellipsen, Diskurspartikeln (*ma, de, ba, bona, hajde, eto, ono, kao*), Verkürzungen (*k’o, ’ajmo, šta’š, oćeš*), Slang (*raja, faca, haman, keva/ćale, fora, kul*), expressive Wortstellung, liebevoll gebrauchte Turzismen (*džaba, merak, ćeif*). Normal im Gespräch, in Nachrichten, im literarischen Dialog; unpassend in formellen und wissenschaftlichen Texten. C1: Register **wechseln** können.',
      '**Konuşma dili**: eksiltili cümleler, söylem edatları (*ma, de, ba, bona, hajde, eto, ono, kao*), kısaltmalar (*k’o, ’ajmo, šta’š, oćeš*), argo (*raja, faca, haman, keva/ćale, fora, kul*), anlatımsal söz dizimi, sevgiyle kullanılan Türkçe alıntılar (*džaba, merak, ćeif*). Sohbette, arkadaş mesajlarında, edebî diyalogda doğaldır; resmî ve akademik metinlerde uygunsuzdur. C1’de amaç üslup **değiştirebilmektir**.',
    ],
    rules: [
      ['Particles // Partikeln // Edatlar', 'ma (dismissal), de (encouragement), ba/bona (address, Bosnian), eto (there you are). // ma, de, ba/bona, eto. // ma, de, ba/bona, eto.', [['Ma pusti ga, de, sjedi malo s nama.', 'Oh, leave him, come on, sit with us a bit. // Ach lass ihn, komm, setz dich zu uns. // Boş ver onu, hadi biraz otur bizimle.']]],
      ['Switching register // Registerwechsel // Üslup değiştirme', 'Same content, different style. // Gleicher Inhalt, anderer Stil. // Aynı içerik, farklı üslup.', [['Raja, nema me sutra, ful sam zauzet. → Nažalost, sutra neću moći doći jer imam obaveze.', 'Guys, I’m out tomorrow, totally busy. → Unfortunately I won’t be able to come tomorrow as I have commitments. // Leute, morgen bin ich weg … → Leider kann ich morgen nicht kommen. // Millet, yarın yokum … → Maalesef yarın gelemeyeceğim.']]],
    ],
    mist: [
      ['Using “ful” or “kul” in a formal e-mail', 'potpuno, odlično', 'Replace slang with neutral words in formal texts. // Slang ersetzen. // Resmî metinde argoyu değiştirin.'],
      ['Writing “ko” for “kao” in an essay', 'kao', 'Contractions belong to dialogue. // Verkürzungen nur im Dialog. // Kısaltmalar diyalogda.'],
    ],
    x: [
      I('sentence_transformation', 'Formal style: “Raja, haman sam zakasnio, sorry!” → // Formell: // Resmî:', 'Izvinjavam se, skoro sam zakasnio.|Izvinite, gotovo sam zakasnio.'),
      M('word_matching', [['haman', 'skoro'], ['raja', 'prijatelji'], ['džaba', 'besplatno'], ['fora', 'šala']], { i: 'Match colloquial and neutral. // Umgangssprachlich ↔ neutral. // Gündelik ↔ tarafsız.' }),
      C('scenario_decision', 'Where is “Ma daj, bona!” appropriate? // Wo passt „Ma daj, bona!“? // “Ma daj, bona!” nerede uygun?', ['in a chat with a close friend // im Chat mit einer Freundin // yakın bir arkadaşla sohbette', 'in a job application // in einer Bewerbung // iş başvurusunda', 'in a thesis // in einer Abschlussarbeit // tezde'], 0),
    ],
    rel: ['bs-g-register-styles', 'bs-g-slang', 'bs-g-discourse-markers', 'bs-g-narrative-perspective'],
  },
  {
    id: 'bs-g-poetic-language', level: 'C1', cat: 'style',
    t: 'Poetic language: inversion, fixed epithets, Slavic antithesis, decasyllable // Poetische Sprache // Şiir dili',
    e: [
      '**Oral and poetic tradition** has its own grammar of style:\n\n1. **Inversion:** adjective or possessive after the noun (*gora zelena, majka njegova*), verb at the end (*Bijelu kulu u gori gradio*).\n2. **Fixed epithets** (*stalni epiteti*): *bijela kula, sivi soko, ljuta rana, crna zemlja, mlada nevjesta*.\n3. **Slavic antithesis** (*slavenska antiteza*): question → wrong guesses → true answer: *Što se bijeli u gori zelenoj? / Al’ su snijezi, al’ su labudovi? / … Nit’ su snijezi nit’ su labudovi, / nego šator …*\n4. **Decasyllable** (*deseterac*): ten syllables, caesura after the 4th (4 + 6).\n5. **Repetition and parallelism:** *Plače majka, plače sestra mila.*\n6. **Diminutives and affectionate forms:** *majčica, dušo moja, sunce moje*.\n7. **Archaic tenses:** aorist (*ode, reče*), imperfect (*bijaše*), short forms (*dvoru bijelome*).\n\nIn modern poetry these devices may be quoted, varied or parodied. Using them in your own text signals a deliberate traditional tone.',
      '**Poetische Sprache**: 1. Inversion (*gora zelena, majka njegova*); 2. stehende Beiwörter (*bijela kula, sivi soko*); 3. slawische Antithese (Frage → falsche Vermutungen → Antwort); 4. Zehnsilber mit Zäsur nach der 4. Silbe; 5. Wiederholung, Parallelismus; 6. Diminutive (*majčica*); 7. archaische Tempora (*ode, bijaše*). In moderner Lyrik zitiert, variiert oder parodiert.',
      '**Şiir dili**: 1. devrik yapı (*gora zelena, majka njegova*); 2. kalıp sıfatlar (*bijela kula, sivi soko*); 3. Slav antitezi (soru → yanlış tahminler → cevap); 4. dördüncü heceden sonra duraklı onlu ölçü; 5. tekrar ve koşutluk; 6. küçültmeler (*majčica*); 7. eski zamanlar (*ode, bijaše*). Modern şiirde alıntılanır, değiştirilir ya da parodisi yapılır.',
    ],
    rules: [
      ['Slavic antithesis // Slawische Antithese // Slav antitezi', 'Three steps: question, rejected options, answer. // Drei Schritte. // Üç adım.', [['Šta se čuje kroz noć tihu? / Je l’ to vjetar, je l’ to rijeka? / Nit’ je vjetar, nit’ je rijeka, / već pjesma iz daleka.', 'What is heard through the quiet night? Is it wind, is it the river? Neither wind nor river, but a song from afar. // Was hört man in der stillen Nacht? … weder Wind noch Fluss, sondern ein Lied aus der Ferne. // Sessiz gecede ne duyuluyor? Rüzgâr mı, nehir mi? Ne rüzgâr ne nehir, uzaktan bir şarkı.']]],
      ['Fixed epithets // Stehende Beiwörter // Kalıp sıfatlar', 'The adjective is part of the formula, not new information. // Teil der Formel. // Formülün parçasıdır.', [['Ode soko u planinu crnu.', 'The falcon flew off to the dark mountain. // Der Falke flog in den dunklen Wald. // Şahin kara dağa uçtu.']]],
    ],
    mist: [
      ['Using inversion in a report: „Sastanak bijaše dugi.“', 'Sastanak je bio dug.', 'Poetic devices are marked; avoid them in neutral texts. // In neutralen Texten vermeiden. // Tarafsız metinlerde kaçının.'],
      ['Counting syllables by letters', 'Count vowels (and syllabic r): bi-je-li = 3', 'Each vowel = one syllable; ije counts as two. // Jeder Vokal = eine Silbe; ije zählt zwei. // Her ünlü bir hece; ije iki sayılır.'],
    ],
    x: [
      C('correct_sentence_selection', 'Which line shows a fixed epithet and inversion? // Welcher Vers? // Hangi dize?', ['Ode majka dvoru bijelome.', 'Majka je otišla u bijelu kuću.', 'Majka ide kući.'], 0),
      O('sentence_ordering', 'Order the Slavic antithesis. // Ordne die Antithese. // Antitezi sıralayın.', 'Što se crni nasred polja? || Je l’ to oblak, je l’ to šuma? || Nit’ je oblak, nit’ je šuma, || već se vojska vraća s druma.'),
      C('specific_information', 'Where is the caesura in the decasyllable? // Wo liegt die Zäsur? // Durak nerede?', ['after the 4th syllable // nach der 4. Silbe // 4. heceden sonra', 'after the 5th // nach der 5. // 5.’den sonra', 'there is none // keine // yok'], 0),
    ],
    rel: ['bs-g-poetic-word-order', 'bs-g-literary-style', 'bs-g-stylistic-devices', 'bs-g-aorist'],
  },
  {
    id: 'bs-g-accent-system', level: 'C1', cat: 'pronunciation',
    t: 'The accent system: four accents and post-accent length // Das Akzentsystem // Vurgu sistemi',
    e: [
      'Standard Bosnian (like Croatian and Serbian) has a **pitch-accent** system with **four accents**, distinguished by **length** and **tone**:\n\n| accent | sign | example |\n|---|---|---|\n| short falling (*kratkosilazni*) | ȁ | *kȕća, gȍre* |\n| long falling (*dugosilazni*) | ȃ | *grȃd, mȇso* |\n| short rising (*kratkouzlazni*) | à | *vòda, sèstra* |\n| long rising (*dugouzlazni*) | á | *rúka, zíma* |\n\n**Post-accent length** (*postakcenatska dužina*, ā): an unstressed long vowel after the accent: *jùnāk, pìtānje*.\n\n**Distribution rules (standard):**\n1. Falling accents only on the **first** syllable (*kȕća, grȃd*).\n2. Rising accents on **any syllable except the last** (*vòda, govòriti*).\n3. **Monosyllables** have only falling accents.\n4. Proclitics (*u, na, ne*) can take over the accent: *ù grad, nè znām*.\n\n**Minimal pairs:** *grȃd* (city) – *grȁd* (hail); *lȗk* (arch) – *lȕk* (onion); *pȃs* (belt) – *pȁs* (dog).\n\n**In practice:** many speakers, including in Sarajevo, have a simplified system; accent marks appear only in dictionaries and textbooks. You will be understood without perfect accents, but correct length and stress position improve naturalness.',
      'Das Standardbosnische hat ein **Tonakzent**-System mit **vier Akzenten**: kurz fallend (ȁ *kȕća*), lang fallend (ȃ *grȃd*), kurz steigend (à *vòda*), lang steigend (á *rúka*), dazu die **Nachakzentlänge** (ā *jùnāk*). Regeln: fallend nur auf der 1. Silbe; steigend nie auf der letzten; Einsilber nur fallend; Proklitika können den Akzent übernehmen (*ù grad*). Minimalpaare: *grȃd – grȁd, lȗk – lȕk, pȃs – pȁs*. Viele Sprecher haben vereinfachte Systeme; Akzentzeichen nur in Wörterbüchern.',
      'Standart Boşnakçada **dört vurgulu** bir **ton vurgusu** sistemi vardır: kısa düşen (ȁ *kȕća*), uzun düşen (ȃ *grȃd*), kısa yükselen (à *vòda*), uzun yükselen (á *rúka*); ayrıca **vurgu sonrası uzunluk** (ā *jùnāk*). Kurallar: düşen yalnızca ilk hecede; yükselen son hecede asla; tek heceliler yalnızca düşen; önekli edatlar vurguyu alabilir (*ù grad*). Asgari çiftler: *grȃd – grȁd, lȗk – lȕk, pȃs – pȁs*. Birçok konuşur sadeleşmiş sistem kullanır; vurgu işaretleri yalnızca sözlüklerde görülür.',
    ],
    rules: [
      ['Falling = first syllable // Fallend = erste Silbe // Düşen = ilk hece', 'kȕća, grȃd, sȕnce // kȕća, grȃd // kȕća, grȃd', [['Grȃd je velik, ali kȕća je mala.', 'The city is big, but the house is small. // Die Stadt ist groß, das Haus klein. // Şehir büyük ama ev küçük.']]],
      ['Rising = not the last syllable // Steigend = nicht die letzte // Yükselen = son hece değil', 'vòda, žèna, govòriti // vòda, žèna // vòda, žèna', [['Vòda je hladna, a žèna se smije.', 'The water is cold and the woman is laughing. // Das Wasser ist kalt, die Frau lacht. // Su soğuk, kadın gülüyor.']]],
    ],
    mist: [
      ['Stressing the last syllable: voDA', 'VOda (vòda)', 'Bosnian never stresses the final syllable in the standard. // Nie die letzte Silbe. // Son hece asla vurgulanmaz.'],
      ['Ignoring length: grad (short) for “city”', 'grȃd (long falling)', 'Length can distinguish meanings. // Länge unterscheidet Bedeutungen. // Uzunluk anlam ayırt eder.'],
    ],
    x: [
      C('correct_sentence_selection', 'Which statement is correct? // Welche Aussage stimmt? // Hangisi doğru?', ['Monosyllabic words have only falling accents. // Einsilber nur fallend. // Tek heceliler yalnızca düşen vurgu alır.', 'Falling accents can be on the last syllable. // Fallend auf der letzten Silbe. // Düşen vurgu son hecede olabilir.', 'There are six accents. // Es gibt sechs Akzente. // Altı vurgu vardır.'], 0),
      M('word_matching', [['grȃd', 'city // Stadt // şehir'], ['grȁd', 'hail // Hagel // dolu'], ['lȕk', 'onion // Zwiebel // soğan'], ['lȗk', 'arch // Bogen // kemer']]),
      C('specific_information', 'Which accent does “vòda” have? // Welcher Akzent? // Hangi vurgu?', ['short rising // kurz steigend // kısa yükselen', 'long falling // lang fallend // uzun düşen', 'short falling // kurz fallend // kısa düşen'], 0),
    ],
    rel: ['bs-g-alphabet-pronunciation', 'bs-g-standard-variants', 'bs-g-word-formation-advanced'],
  },
  {
    id: 'bs-g-word-formation-advanced', level: 'C1', cat: 'word-formation',
    t: 'Advanced word formation: -ost, -stvo, -lac, -ljiv, compounds // Wortbildung für Fortgeschrittene // İleri sözcük türetme',
    e: [
      'At C1 you can **decode and build** complex words from known parts.\n\n**Nouns**\n- abstract: *-ost/-nost* (odgovornost, prolaznost), *-stvo* (prijateljstvo, čovječanstvo), *-izam* (sekularizam), *-acija* (organizacija)\n- agents: *-lac* (*podnosilac, nosilac, posmatralac*), *-telj* (učitelj, roditelj), *-ač* (istraživač, pjevač), *-ar* (ribar)\n- feminine: *-ica* (istraživačica, učiteljica), *-ka* (novinarka, Bosanka), *-inja* (junakinja)\n- places/instruments: *-ište* (igralište, sjedište), *-onica/-ionica* (radionica, čekaonica), *-lo* (ogledalo)\n- verbal nouns: *-nje/-enje/-anje* (pisanje, mišljenje)\n\n**Adjectives:** *-ski/-čki/-ački* (jezički, naučni), *-an/-ni* (pravedan), *-iv/-ljiv* (razumljiv, prihvatljiv), *-ast* (žućkast), *ne-* (nepravedan), *bez-* (bezvrijedan)\n\n**Verbs:** prefixes change aspect and meaning: *pre-* (preispitati = re-examine; precijeniti = overestimate), *pod-* (podcijeniti), *nad-* (nadmašiti), *raz-* (raspraviti), *iz-* (izraziti), *u-/o-* (urediti, osnažiti); suffix *-ovati/-irati* for loans (analizirati, organizovati).\n\n**Compounds** with linking *-o-/-e-*: *jezikoslovlje, zemljotres, brodogradnja, vodovod, Sarajevo-centar* (hyphenated proper names).\n\n**Sound changes** in formation: *k/g/h → č/ž/š* before *-ica, -ski* (ruka → ručica; Bihać → bihaćki); assimilation (*pod + pis → potpis*).',
      'C1: komplexe Wörter **zerlegen und bilden**. Nomen: Abstrakta (*-ost, -stvo, -izam, -acija*), Täter (*-lac, -telj, -ač, -ar*), Feminina (*-ica, -ka, -inja*), Orte/Werkzeuge (*-ište, -onica, -lo*). Adjektive: *-ski/-čki, -an, -iv/-ljiv, ne-, bez-*. Verben: Präfixe *pre-, pod-, nad-, raz-, iz-*; *-ovati/-irati* für Lehnwörter. Komposita mit *-o-/-e-*. Lautwechsel: *k/g/h → č/ž/š* (ruka → ručica), Assimilation (*potpis*).',
      'C1: karmaşık sözcükleri **çözümleyin ve kurun**. İsimler: soyut (*-ost, -stvo, -izam, -acija*), yapan (*-lac, -telj, -ač, -ar*), dişil (*-ica, -ka, -inja*), yer/araç (*-ište, -onica, -lo*). Sıfatlar: *-ski/-čki, -an, -iv/-ljiv, ne-, bez-*. Fiiller: *pre-, pod-, nad-, raz-, iz-* önekleri; alıntılarda *-ovati/-irati*. *-o-/-e-* ile birleşikler. Ses değişmeleri: *k/g/h → č/ž/š* (ruka → ručica), benzeşme (*potpis*).',
    ],
    rules: [
      ['Decoding // Zerlegen // Çözümleme', 'ne + prihvat + ljiv + ost = unacceptability // Unannehmbarkeit // kabul edilemezlik', [['Neprihvatljivost prijedloga bila je razlog za odbijanje.', 'The unacceptability of the proposal was the reason for rejection. // Die Unannehmbarkeit war der Ablehnungsgrund. // Önerinin kabul edilemezliği ret nedeniydi.']]],
      ['Prefixes and meaning // Präfixe und Bedeutung // Önekler ve anlam', 'cijeniti → precijeniti / podcijeniti // über-/unterschätzen // abartmak / küçümsemek', [['Nemojte podcijeniti protivnika, ali ni precijeniti sebe.', 'Don’t underestimate your opponent, but don’t overestimate yourself either. // Unterschätzen Sie den Gegner nicht, überschätzen Sie sich aber auch nicht. // Rakibinizi küçümsemeyin ama kendinizi de abartmayın.']]],
      ['Places in -onica/-ište // Orte auf -onica/-ište // -onica/-ište ile yerler', 'čekati → čekaonica; igrati → igralište // Wartesaal; Spielplatz // bekleme salonu; oyun alanı', [['U čekaonici je bilo hladno.', 'It was cold in the waiting room. // Im Warteraum war es kalt. // Bekleme salonunda hava soğuktu.']]],
    ],
    mist: [
      ['istraživačka (for a female researcher)', 'istraživačica', '-čka is an adjective ending; the person is -ica. // -čka ist Adjektiv. // -čka sıfat ekidir.'],
      ['podpis', 'potpis', 'Assimilation: d → t before p. // Assimilation. // Benzeşme.'],
    ],
    x: [
      Z('affix_exercise', 'čekati → čeka___ (room); igrati → igral___ (place); posmatrati → posmatra___ (person)', ['onica :: onica,ište,ač', 'ište :: ište,onica,lac', 'č :: č,lac,ište'], 'waiting room; playground; observer // Warteraum; Spielplatz; Beobachter // bekleme salonu; oyun alanı; gözlemci', { i: 'Complete with the correct suffix. // Ergänze das Suffix. // Doğru soneki ekleyin.' }),
      C('correct_sentence_selection', WHICH, ['Potpis je nečitak.', 'Podpis je nečitak.', 'Potpis je nečitljiv i podpisan.'], 0),
      C('vocabulary_in_context', '„Preispitati“ znači …', ['ponovo kritički razmotriti', 'ispitati prvi put', 'zaboraviti'], 0),
    ],
    rel: ['bs-g-word-formation', 'bs-g-word-formation-intro', 'bs-g-adjective-derivation', 'bs-g-abstract-nouns'],
  },
  {
    id: 'bs-g-abstract-nouns', level: 'C1', cat: 'nouns',
    t: 'Abstract nouns: sloboda, smisao, bit, čovječnost – gender, forms, collocations // Abstrakte Nomen // Soyut isimler',
    e: [
      '**Abstract nouns** name qualities, states and ideas. They are central to philosophy, essays, politics and academic writing.\n\n**Formation:** *-ost/-nost* (feminine: *pravednost, odgovornost*), *-stvo* (neuter: *prijateljstvo*), *-nje* (neuter: *postojanje*), *-ba* (feminine: *borba*), *-izam* (masculine: *determinizam*), *-ija* (feminine: *demokratija*), plus old roots: *bit* (f.), *smisao* (m.), *zlo* (n.), *sreća* (f.), *čast* (f.).\n\n**Tricky forms:**\n- *smisao* – gen. *smisla* (fleeting a), *misao* – gen. *misli* (feminine!)\n- *bit* – feminine i-stem: *biti, u biti*\n- *čast, mast, radost, smrt* – feminine i-stems: instr. *s radošću, čašću*\n- *zlo* – plural *zla* (evils)\n\n**Plural:** many abstract nouns have no plural, or the plural changes meaning: *sloboda* (freedom) → *slobode* (liberties); *istina* → *istine* (truths, specific facts).\n\n**Collocations:** *pitanje smisla, osjećaj odgovornosti, granice slobode, u ime pravde, izraz čovječnosti, put do istine, borba protiv zla, s radošću*.\n\n**Style:** a text with too many abstract nouns becomes vague. Anchor abstractions in examples.',
      '**Abstrakta** benennen Eigenschaften, Zustände, Ideen. Bildung: *-ost/-nost* (f.), *-stvo* (n.), *-nje* (n.), *-ba* (f.), *-izam* (m.), *-ija* (f.), alte Wurzeln: *bit* (f.), *smisao* (m.), *zlo* (n.). Knifflig: *smisao – smisla*, *misao – misli* (f.!), *bit – biti*, i-Stämme *s radošću*. Plural oft fehlend oder mit Bedeutungswechsel (*slobode* = Freiheiten). Kollokationen: *pitanje smisla, osjećaj odgovornosti, u ime pravde*. Zu viele Abstrakta machen den Text vage.',
      '**Soyut isimler** nitelik, durum ve fikirleri adlandırır. Yapım: *-ost/-nost* (d.), *-stvo* (n.), *-nje* (n.), *-ba* (d.), *-izam* (e.), *-ija* (d.), eski kökler: *bit* (d.), *smisao* (e.), *zlo* (n.). Zor biçimler: *smisao – smisla*, *misao – misli* (dişil!), *bit – biti*, i-gövdeli *s radošću*. Çoğul çoğu zaman yok ya da anlam değişir (*slobode* = özgürlükler). Eşdizimler: *pitanje smisla, osjećaj odgovornosti, u ime pravde*. Fazla soyut isim metni belirsizleştirir.',
    ],
    rules: [
      ['Fleeting a // Flüchtiges a // Düşen a', 'smisao → smisla, smislu; misao (f.) → misli // smisao – smisla; misao – misli // smisao – smisla; misao – misli', [['Bez smisla nema ni sreće.', 'Without meaning there is no happiness either. // Ohne Sinn gibt es auch kein Glück. // Anlam olmadan mutluluk da olmaz.']]],
      ['i-stem instrumental // i-Stamm Instrumental // i-gövdeli araç hâli', 'radost → s radošću; čast → s čašću // mit Freude; mit Ehre // sevinçle; onurla', [['Prihvatila je poziv s radošću.', 'She accepted the invitation with joy. // Sie nahm die Einladung mit Freude an. // Daveti sevinçle kabul etti.']]],
    ],
    mist: [
      ['Ta misao je dobar.', 'Ta misao je dobra.', 'misao is feminine. // misao ist feminin. // misao dişildir.'],
      ['u bitu', 'u biti', 'bit is a feminine i-stem. // bit ist feminin. // bit dişildir.'],
    ],
    x: [
      C('case_selection', 'Govorio je o pitanju ___ (smisao) života.', ['smisla', 'smisao', 'smislom'], 0),
      C('correct_sentence_selection', WHICH, ['To je bila lijepa misao.', 'To je bio lijep misao.', 'To je bilo lijepo misao.'], 0),
      Z('fill_blank', 'Prihvatio je nagradu s ___ (radost).', ['radošću :: radošću,radosti,radostom'], 'He accepted the award with joy. // Er nahm den Preis mit Freude an. // Ödülü sevinçle kabul etti.'),
    ],
    rel: ['bs-g-word-formation-advanced', 'bs-g-nominalisation', 'bs-g-complex-subordination'],
  },
  {
    id: 'bs-g-complex-subordination', level: 'C1', cat: 'syntax',
    t: 'Complex subordination: ukoliko, osim ako, utoliko što, ono o čemu // Komplexe Satzgefüge // Karmaşık yan cümleler',
    e: [
      'C1 texts combine several subordinate clauses. Key connectors beyond B2:\n\n**Conditional/restrictive:** *ukoliko* (formal if), *ukoliko ne*, *osim ako (ne)* (unless), *samo ukoliko* (only if), *pod uslovom da*, *u slučaju da*, *pod pretpostavkom da*.\n**Degree and respect:** *utoliko što* (in so far as), *utoliko više/manje što* (all the more/less since), *ukoliko … utoliko* (the more … the more), *u mjeri u kojoj* (to the extent that).\n**Relative with pronouns:** *ono što*, *ono o čemu*, *ono čime*, *ono zbog čega*, *ono na šta/što* (= what, that which): *Ono o čemu se ne govori, ne nestaje.*\n**Concessive:** *iako, premda, mada, makar, ma koliko, ma kako, ma šta*.\n**Purpose and result:** *kako bi*, *da bi*, *tako da*, *toliko … da*.\n\n**Nesting:** *Ukoliko prihvatimo da je jezik dio identiteta, onda moramo pitati ono o čemu se rijetko govori: šta se dešava s onima koji žive između dva jezika.*\n\n**Punctuation:** subordinate clauses that come first are followed by a comma; *da*, *što*, *koji* clauses after the main clause usually have no comma unless they are non-restrictive.',
      'C1-Satzgefüge: Bedingung (*ukoliko, osim ako, samo ukoliko, pod uslovom da, u slučaju da*), Grad (*utoliko što, ukoliko … utoliko, u mjeri u kojoj*), Relativsätze mit *ono što / ono o čemu / ono čime*, Konzessiv (*iako, premda, mada, ma koliko*), Zweck/Folge (*kako bi, tako da, toliko … da*). Verschachtelung ist möglich. Komma nach vorangestelltem Nebensatz.',
      'C1 cümle yapıları: koşul (*ukoliko, osim ako, samo ukoliko, pod uslovom da, u slučaju da*), derece (*utoliko što, ukoliko … utoliko, u mjeri u kojoj*), *ono što / ono o čemu / ono čime* ile ilgi cümleleri, ödünleme (*iako, premda, mada, ma koliko*), amaç/sonuç (*kako bi, tako da, toliko … da*). İç içe kullanılabilir. Başta gelen yan cümleden sonra virgül.',
    ],
    rules: [
      ['ono o čemu / ono čime // ono o čemu / ono čime // ono o čemu / ono čime', 'The preposition and case follow the verb of the relative clause. // Präposition und Fall richten sich nach dem Verb. // Edat ve hâl ilgi cümlesindeki fiile göre.', [['Ono čime se bavim nije uvijek ono o čemu sam sanjala.', 'What I do is not always what I dreamed of. // Womit ich mich beschäftige, ist nicht immer das, wovon ich träumte. // Uğraştığım şey her zaman hayalini kurduğum şey değil.']]],
      ['ukoliko … utoliko // je … desto // ne kadar … o kadar', 'Proportion. // Proportion. // Orantı.', [['Ukoliko je pitanje jednostavnije, utoliko je odgovor teži.', 'The simpler the question, the harder the answer. // Je einfacher die Frage, desto schwerer die Antwort. // Soru ne kadar basitse cevap o kadar zor.']]],
      ['utoliko što // insofern als // … olması bakımından', 'Limits a claim. // Schränkt ein. // İddiayı sınırlar.', [['Rad je koristan utoliko što otvara nova pitanja.', 'The paper is useful in so far as it opens new questions. // Die Arbeit ist insofern nützlich, als sie neue Fragen eröffnet. // Çalışma yeni sorular açması bakımından yararlıdır.']]],
    ],
    mist: [
      ['Ono što se ne govori o tome …', 'Ono o čemu se ne govori …', 'govoriti o + loc. → o čemu. // o + Lokativ. // o + bulunma hâli.'],
      ['Osim ako ne dođeš, nećemo početi. (intending “if you come”)', 'Ako ne dođeš, nećemo početi.', 'osim ako = unless; check the logic. // osim ako = es sei denn. // osim ako = -medikçe.'],
    ],
    x: [
      Z('fill_blank', 'Ono o ___ razmišljam ne mogu nikome reći.', ['čemu :: čemu,čega,šta'], 'What I am thinking about I can’t tell anyone. // Woran ich denke, kann ich niemandem sagen. // Düşündüğüm şeyi kimseye söyleyemem.'),
      I('sentence_transformation', 'Use “ukoliko … utoliko”: “Što više čitamo, više razumijemo.” → // Mit „ukoliko … utoliko“: // “ukoliko … utoliko” ile:', 'Ukoliko više čitamo, utoliko više razumijemo.'),
      C('correct_sentence_selection', WHICH, ['Doći ću, osim ako ne bude padala kiša.', 'Doći ću, osim ako da pada kiša.', 'Doći ću, osim kiša.'], 0),
    ],
    rel: ['bs-g-subordinate-clauses', 'bs-g-conjunctions-advanced', 'bs-g-concessive-advanced', 'bs-g-relative-sto'],
  },
  {
    id: 'bs-g-legal-style', level: 'C1', cat: 'style',
    t: 'Legal style: present of obligation, definitions, legal fictions, cross-references // Rechtssprache // Hukuk dili',
    e: [
      '**Laws and contracts** have a fixed, highly predictable style.\n\n**Structure:** *Dio – Glava – Odjeljak – Član – Stav – Tačka – Alineja*. Citation: *član 12. stav 2. tačka a) ovog zakona*.\n\n**Obligation and permission:**\n- present tense = obligation: *Stranka podnosi zahtjev u roku od 15 dana.*\n- *je dužan/dužna* + inf.: *Poslodavac je dužan …*\n- *može* = may: *Rok se može produžiti.*\n- prohibition: *Zabranjeno je …, Ne smije se …*\n\n**Formulas:**\n- *U smislu ovog zakona, pojedini izrazi imaju sljedeće značenje: …* (definitions)\n- *Ako zakonom nije drugačije propisano …* (default rule)\n- *Izuzetno od stava 1. ovog člana …* (exception)\n- *Smatra se da … / … se smatra …* (legal fiction or presumption)\n- *Na pitanja koja nisu uređena ovim zakonom primjenjuju se odredbe …* (subsidiarity)\n- *Ovaj zakon stupa na snagu osmog dana od dana objavljivanja u Službenom glasniku.*\n\n**Gender-sensitive formulation:** newer texts add *Izrazi koji se koriste u muškom rodu obuhvataju i ženski rod* or use doublets (*građanin/građanka*).\n\n**Contracts:** *Ugovorne strane su saglasne da …; Zakupac se obavezuje …; U slučaju spora nadležan je sud u …*',
      '**Gesetzessprache**: Gliederung *član – stav – tačka*; Präsens = Pflicht (*Stranka podnosi zahtjev*), *je dužan*, *može* = darf, *Zabranjeno je*. Formeln: Begriffsbestimmungen (*U smislu ovog zakona …*), Grundregel (*Ako zakonom nije drugačije propisano*), Ausnahme (*Izuzetno od stava 1.*), Fiktion (*Smatra se da …*), Subsidiarität, Inkrafttreten. Gendergerecht: Hinweis, dass maskuline Formen beide Geschlechter umfassen, oder Doppelformen. Verträge: *Ugovorne strane su saglasne …; Zakupac se obavezuje …*',
      '**Kanun dili**: yapı *član – stav – tačka*; şimdiki zaman = yükümlülük (*Stranka podnosi zahtjev*), *je dužan*, *može* = -ebilir, *Zabranjeno je*. Kalıplar: tanımlar (*U smislu ovog zakona …*), genel kural (*Ako zakonom nije drugačije propisano*), istisna (*Izuzetno od stava 1.*), varsayım (*Smatra se da …*), tamamlayıcılık, yürürlüğe giriş. Cinsiyete duyarlı dil: eril biçimlerin her iki cinsi kapsadığı notu ya da çift biçimler. Sözleşmeler: *Ugovorne strane su saglasne …; Zakupac se obavezuje …*',
    ],
    rules: [
      ['Present = obligation // Präsens = Pflicht // Şimdiki zaman = yükümlülük', 'Organ donosi rješenje u roku od 30 dana. // Die Behörde erlässt binnen 30 Tagen … // Makam 30 gün içinde karar verir.', [['Poslodavac isplaćuje platu najkasnije do 15. u mjesecu.', 'The employer pays wages by the 15th of the month at the latest. // Der Arbeitgeber zahlt den Lohn spätestens bis zum 15. // İşveren maaşı en geç ayın 15’ine kadar öder.']]],
      ['Exception and default // Ausnahme und Grundregel // İstisna ve genel kural', 'Izuzetno od … / Ako zakonom nije drugačije propisano … // Abweichend von … / Sofern nicht anders bestimmt … // … istisna olarak / aksi belirtilmedikçe', [['Izuzetno od stava 1. ovog člana, maloljetnik može zaključiti ugovor uz saglasnost roditelja.', 'By way of exception to paragraph 1, a minor may conclude a contract with parental consent. // Abweichend von Absatz 1 kann ein Minderjähriger mit Zustimmung der Eltern … // 1. fıkraya istisna olarak, küçük ebeveyn onayıyla sözleşme yapabilir.']]],
    ],
    mist: [
      ['Stranka mora da podnese zahtjev (in a law)', 'Stranka podnosi zahtjev / Stranka je dužna podnijeti zahtjev', 'Laws prefer the present or je dužan. // Präsens oder je dužan. // Şimdiki zaman ya da je dužan.'],
      ['člana 5 stava 2', 'člana 5. stav 2.', 'Ordinal full stop; stav stays in the nominative in citations. // Ordinalpunkt; stav im Nominativ. // Sıra noktası; stav yalın hâlde.'],
    ],
    x: [
      I('sentence_transformation', 'Legal style: “Vlasnik mora održavati zgradu.” → Vlasnik je … // Rechtsstil: // Hukuk üslubu:', 'Vlasnik je dužan održavati zgradu.|Vlasnik održava zgradu.'),
      C('correct_sentence_selection', 'Which sentence introduces an exception? // Welcher Satz führt eine Ausnahme ein? // Hangi cümle istisna getirir?', ['Izuzetno od stava 1. ovog člana, rok se može produžiti.', 'Ovaj zakon stupa na snagu osmog dana.', 'U smislu ovog zakona, „stan“ je prostor za stanovanje.'], 0),
      O('sentence_ordering', 'Order the units of a law from largest to smallest. // Von groß nach klein. // Büyükten küçüğe sıralayın.', 'glava || član || stav || tačka'),
    ],
    rel: ['bs-g-administrative-style', 'bs-g-nominalisation', 'bs-g-passive-se-formal', 'bs-g-gender-sensitive-language'],
  },
];
