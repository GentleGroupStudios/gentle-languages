// B2 grammar topics for chapters 3–5: argument-structure, concessive-clauses, verbal-adjectives, reported-speech-advanced
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';

module.exports = [
  {
    id: 'bs-g-argument-structure', level: 'B2', cat: 'discourse',
    t: 'Structuring an argument: kao prvo, osim toga, s druge strane, dakle // Argumentieren: kao prvo, osim toga, s druge strane, dakle // Argüman kurma: kao prvo, osim toga, s druge strane, dakle',
    e: [
      'A B2 essay, debate contribution or presentation needs a visible **structure**. Bosnian uses fixed connectors for each step:\n\n| step | connectors |\n|---|---|\n| opening the topic | *U posljednje vrijeme sve se više govori o …; Pitanje … izaziva brojne rasprave.* |\n| thesis / own view | *Smatram da …; Po mom mišljenju …; Uvjeren(a) sam da …* |\n| first point | *Kao prvo, …; Prije svega, …; Za početak, …* |\n| adding | *Osim toga, …; Nadalje, …; Štaviše, …; Također, …* |\n| example | *Na primjer, …; Recimo, …; To pokazuje primjer …* |\n| contrast | *S jedne strane … s druge strane …; Međutim, …; Za razliku od …* |\n| concession | *Istina je da …, ali …; Iako …, …; Ne može se poreći da …* |\n| cause / consequence | *zato što, jer, budući da; stoga, zbog toga, prema tome* |\n| conclusion | *Dakle, …; Kao zaključak, …; Sve u svemu, …; Na kraju, …* |\n\n**Paragraph rule:** one paragraph = one claim + reason + example (PEE: point – explanation – example).\n\n**Fairness:** at B2 you should present the other side before you reject it: *Neki tvrde da … Ipak, …*.\n\n**Comma:** connectors at the start of a sentence are followed by a comma (*Osim toga, …*); *jer* and *zato što* are not preceded by a comma when the clause follows the main clause (*Ostao sam kod kuće jer sam bio bolestan*).',
      'Eine B2-Erörterung braucht klare **Struktur**: Einstieg (*Sve se više govori o …*), These (*Smatram da …; Po mom mišljenju …*), erster Punkt (*Kao prvo; Prije svega*), Ergänzung (*Osim toga; Nadalje; Štaviše*), Beispiel (*Na primjer*), Gegensatz (*S jedne strane … s druge strane; Međutim*), Einräumung (*Istina je da …, ali …*), Folge (*stoga, zbog toga, prema tome*), Schluss (*Dakle; Kao zaključak; Sve u svemu*).\n\nAbsatz = Behauptung + Begründung + Beispiel. Erst die Gegenseite fair darstellen (*Neki tvrde da … Ipak …*), dann widerlegen. Komma nach Konnektoren am Satzanfang.',
      'B2 düzeyinde bir yazı açık bir **yapı** ister: giriş (*Sve se više govori o …*), tez (*Smatram da …; Po mom mišljenju …*), ilk nokta (*Kao prvo; Prije svega*), ekleme (*Osim toga; Nadalje; Štaviše*), örnek (*Na primjer*), karşıtlık (*S jedne strane … s druge strane; Međutim*), kabul (*Istina je da …, ali …*), sonuç bağlantısı (*stoga, zbog toga, prema tome*), sonuç (*Dakle; Kao zaključak; Sve u svemu*).\n\nParagraf = iddia + gerekçe + örnek. Önce karşı tarafı adilce sunun (*Neki tvrde da … Ipak …*), sonra çürütün. Cümle başındaki bağlaçlardan sonra virgül.',
    ],
    rules: [
      ['Concede, then reject // Einräumen, dann widerlegen // Kabul et, sonra çürüt', 'Istina je da …, ali … // Es stimmt, dass …, aber … // … doğru, ama …', [['Istina je da su električni automobili skupi, ali troškovi održavanja su niži.', 'It is true that electric cars are expensive, but maintenance costs are lower. // Es stimmt, dass E-Autos teuer sind, aber die Wartungskosten sind niedriger. // Elektrikli arabaların pahalı olduğu doğru ama bakım masrafları daha düşük.']]],
      ['Consequence // Folge // Sonuç', 'stoga, zbog toga, prema tome // daher, deshalb, folglich // bu yüzden, dolayısıyla', [['Broj učenika opada; stoga će se neke škole spojiti.', 'The number of pupils is falling; therefore some schools will merge. // Die Schülerzahl sinkt; daher werden einige Schulen zusammengelegt. // Öğrenci sayısı azalıyor; bu yüzden bazı okullar birleşecek.']]],
    ],
    mist: [
      ['Kao prvo … Kao prvo … Kao prvo …', 'Kao prvo … Osim toga … Na kraju …', 'Vary your connectors. // Variiere die Konnektoren. // Bağlaçları çeşitlendirin.'],
      ['Ostao sam kod kuće, jer sam bio bolestan.', 'Ostao sam kod kuće jer sam bio bolestan.', 'No comma before jer after the main clause. // Kein Komma vor jer nach dem Hauptsatz. // Ana cümleden sonra jer’den önce virgül yok.'],
    ],
    x: [
      K('word_categorization', [['adding // ergänzen // ekleme', ['osim toga', 'nadalje', 'također']], ['consequence // Folge // sonuç', ['stoga', 'zbog toga', 'prema tome']], ['conclusion // Schluss // bitiş', ['dakle', 'sve u svemu', 'kao zaključak']]]),
      O('sentence_ordering', 'Put the paragraph in order. // Ordne den Absatz. // Paragrafı sıralayın.', 'Smatram da bi javni prevoz trebao biti besplatan. || Kao prvo, manje automobila znači čistiji zrak. || Istina je da bi to koštalo grad, ali bi se uštedjelo na održavanju cesta. || Dakle, besplatan prevoz je dugoročno isplativ.'),
      C('correct_sentence_selection', WHICH, ['Istina je da je skupo, ali se isplati.', 'Istina je da je skupo, dakle se isplati ali.', 'Istina da je skupo, ali isplati se je.'], 0),
    ],
    rel: ['bs-g-concessive-clauses', 'bs-g-discourse-markers', 'bs-g-connectors'],
  },
  {
    id: 'bs-g-concessive-clauses', level: 'B2', cat: 'syntax',
    t: 'Concessive clauses: iako, mada, premda, i pored toga što, makar // Konzessivsätze: iako, mada, premda, i pored toga što, makar // Karşıtlık cümleleri: iako, mada, premda, i pored toga što, makar',
    e: [
      'A **concessive clause** names a circumstance that would be expected to prevent the main action, but does not.\n\n| conjunction | register | example |\n|---|---|---|\n| **iako** | neutral | ***Iako** je padala kiša, utakmica je odigrana.* |\n| **mada** | neutral/literary | ***Mada** nije imao iskustva, dobio je posao.* |\n| **premda** | formal | ***Premda** su rezultati dobri, potrebno je dodatno istraživanje.* |\n| **i pored toga što / uprkos tome što** | formal, emphatic | ***Uprkos tome što** je bila bolesna, došla je.* |\n| **makar (i)** | “even if, even though” | *Završit ću to, **makar** radio cijelu noć.* |\n| **ma koliko / ma kako** | “however much/however” | ***Ma koliko** se trudio, nije uspio.* |\n\n**Prepositional alternative:** *uprkos* / *usprkos* + Dat, *bez obzira na* + Acc: *Uprkos kiši, utakmica je odigrana.* *Bez obzira na rezultat, ponosni smo.*\n\n**Main clause:** often reinforced with *ipak* or *svejedno*: *Iako je skupo, ipak ću kupiti.*\n\n**Style:** *iako … ali* in one sentence is common in speech but avoided in careful writing.\n\n**Word order:** the concessive clause can come first or second; when it comes first, it is followed by a comma.',
      '**Konzessivsätze** nennen einen Umstand, der die Haupthandlung nicht verhindert: *iako* (neutral), *mada* (neutral/literarisch), *premda* (formell), *i pored toga što / uprkos tome što* (trotz der Tatsache, dass), *makar (i)* (selbst wenn), *ma koliko* (wie sehr auch).\n\nPräpositional: *uprkos* + Dativ (*Uprkos kiši …*), *bez obzira na* + Akk. Hauptsatz oft mit *ipak/svejedno*. *iako … ali* im sorgfältigen Stil vermeiden. Steht der Nebensatz vorn, folgt ein Komma.',
      '**Karşıtlık cümleleri** ana eylemi engellemesi beklenen ama engellemeyen bir durumu bildirir: *iako* (nötr), *mada* (nötr/edebî), *premda* (resmî), *i pored toga što / uprkos tome što* (-mesine rağmen), *makar (i)* (-se bile), *ma koliko* (ne kadar … -se de).\n\nEdatla: *uprkos* + yönelme hâli (*Uprkos kiši …*), *bez obzira na* + belirtme hâli. Ana cümlede sık sık *ipak/svejedno*. Özenli yazıda *iako … ali* birlikte kullanılmaz. Yan cümle önde ise virgül gelir.',
    ],
    rules: [
      ['premda (formal) // premda (formell) // premda (resmî)', 'Typical of reports and academic texts. // Typisch für Berichte. // Rapor ve akademik metinlerde.', [['Premda je uzorak mali, rezultati su zanimljivi.', 'Although the sample is small, the results are interesting. // Obwohl die Stichprobe klein ist, sind die Ergebnisse interessant. // Örneklem küçük olsa da sonuçlar ilginç.']]],
      ['uprkos + dative // uprkos + Dativ // uprkos + yönelme hâli', 'Noun instead of a clause. // Nomen statt Nebensatz. // Yan cümle yerine isim.', [['Uprkos velikoj gužvi, stigli smo na vrijeme.', 'Despite the heavy traffic, we arrived on time. // Trotz des starken Verkehrs kamen wir pünktlich an. // Yoğun trafiğe rağmen zamanında vardık.']]],
      ['makar = even if // makar = selbst wenn // makar = -se bile', 'Often hypothetical. // Oft hypothetisch. // Çoğunlukla varsayımsal.', [['Reći ću mu istinu, makar se naljutio.', 'I’ll tell him the truth, even if he gets angry. // Ich sage ihm die Wahrheit, selbst wenn er sich ärgert. // Kızsa bile ona gerçeği söyleyeceğim.']]],
    ],
    mist: [
      ['Uprkos kiša, išli smo.', 'Uprkos kiši, išli smo.', 'uprkos + dative. // uprkos + Dativ. // uprkos + yönelme hâli.'],
      ['Iako je bio umoran, ali je radio.', 'Iako je bio umoran, (ipak) je radio.', 'Avoid iako … ali in writing. // iako … ali vermeiden. // Yazıda iako … ali’den kaçının.'],
    ],
    x: [
      C('case_selection', 'Uprkos ___, nastava je održana.', ['štrajku', 'štrajk', 'štrajka'], 0, { i: FORM }),
      I('sentence_transformation', 'Use uprkos + noun: “Iako je bilo hladno, igrali smo vani.” → Uprkos … // Mit uprkos + Nomen: // uprkos + isim ile:', 'Uprkos hladnoći, igrali smo vani.|Uprkos hladnom vremenu, igrali smo vani.'),
      C('correct_sentence_selection', WHICH, ['Premda je projekat skup, vrijedi ga podržati.', 'Premda je projekat skup, ali vrijedi ga podržati.', 'Premda projekat skup je, vrijedi podržati ga.'], 0),
    ],
    rel: ['bs-g-conjunctions-advanced', 'bs-g-argument-structure', 'bs-g-conjunctions-jer-ali'],
  },
  {
    id: 'bs-g-verbal-adjectives', level: 'B2', cat: 'verbs',
    t: 'Verbal adjectives: propisan, preporučen, zaposlen, umoran // Verbaladjektive: propisan, preporučen, zaposlen // Fiilden sıfatlar: propisan, preporučen, zaposlen',
    e: [
      '**Verbal adjectives** are adjectives formed from verbs. At B2 you need two kinds:\n\n**1. Passive verbal adjective** (*glagolski pridjev trpni*): *-n, -en, -jen, -t*. It describes the result of an action and declines like an adjective:\n\n| verb | adjective | example |\n|---|---|---|\n| propisati | propis**an** | ***propisana** terapija* (prescribed therapy) |\n| preporučiti | preporuč**en** | ***preporučena** doza* (recommended dose) |\n| zabraniti | zabranj**en** | ***zabranjeno** pušenje* (smoking prohibited) |\n| uzeti | uze**t** | ***uzeti** uzorak* (the sample taken) |\n| liječiti | liječ**en** | *ranije **liječeni** pacijenti* |\n\nForm: perfective -iti → -jen with sound changes (*nositi → nošen, platiti → plaćen, osloboditi → oslobođen, upraviti → upravljen*); -ati → -an (*napisati → napisan*); -nuti/-eti → -t (*zatvoriti → zatvoren*, but *uzeti → uzet, prekinuti → prekinut*).\n\n**2. Active verbal adjective** (*glagolski pridjev radni*) used as a real adjective: *umoran* (tired), *zreo* (ripe, mature), *ostarjeli* (aged), *nestali* (missing), *preminuli* (deceased), *prošli* (past): ***nestala** djeca*, ***preminuli** pacijent*.\n\n**In medical and official texts** these adjectives are very frequent: *propisani lijekovi, zakazani pregled, odobreno bolovanje, ovjerena uputnica.*\n\n**Long (definite) form** is used for known things: *propisana terapija* (a prescribed therapy) – *propisanu terapiju treba nastaviti* (the prescribed therapy should be continued).',
      '**Verbaladjektive:** (1) passives Verbaladjektiv auf *-n/-en/-jen/-t* beschreibt ein Ergebnis und wird wie ein Adjektiv dekliniert: *propisana terapija, preporučena doza, zabranjeno pušenje, uzeti uzorak*. Lautwechsel: *nositi → nošen, platiti → plaćen*. (2) Aktives Verbaladjektiv als Adjektiv: *umoran, nestali, preminuli, prošli*.\n\nIn medizinischen und amtlichen Texten sehr häufig: *propisani lijekovi, zakazani pregled, odobreno bolovanje, ovjerena uputnica*.',
      '**Fiilden sıfatlar:** (1) edilgen sıfat (*-n/-en/-jen/-t*) bir eylemin sonucunu anlatır ve sıfat gibi çekilir: *propisana terapija* (yazılan tedavi), *preporučena doza* (önerilen doz), *zabranjeno pušenje* (sigara içmek yasak). Ses değişimleri: *nositi → nošen, platiti → plaćen*. (2) Etken sıfat, gerçek sıfat olarak: *umoran, nestali, preminuli, prošli*.\n\nTıbbi ve resmî metinlerde çok sık: *propisani lijekovi, zakazani pregled, odobreno bolovanje, ovjerena uputnica*.',
    ],
    rules: [
      ['-iti → -jen (sound change) // -iti → -jen (Lautwechsel) // -iti → -jen (ses değişimi)', 'platiti → plaćen, nositi → nošen, zakazati → zakazan // bezahlt, getragen, vereinbart // ödenmiş, taşınmış, randevusu verilmiş', [['Račun je plaćen, a pregled je zakazan za utorak.', 'The bill has been paid and the check-up is scheduled for Tuesday. // Die Rechnung ist bezahlt, und die Untersuchung ist für Dienstag angesetzt. // Fatura ödendi, muayene de salıya ayarlandı.']]],
      ['Agreement // Kongruenz // Uyum', 'Like any adjective. // Wie jedes Adjektiv. // Her sıfat gibi.', [['Uzmite propisane tablete nakon jela.', 'Take the prescribed tablets after meals. // Nehmen Sie die verschriebenen Tabletten nach dem Essen. // Reçete edilen tabletleri yemekten sonra alın.']]],
    ],
    mist: [
      ['propisani terapija', 'propisana terapija', 'Agreement in gender. // Genuskongruenz. // Cinsiyet uyumu.'],
      ['plačen račun', 'plaćen račun', 't + j → ć. // t + j → ć. // t + j → ć.'],
    ],
    x: [
      Z('affix_exercise', 'Preporuče___ doza je jedna tableta dnevno.', ['na'], 'The recommended dose is one tablet a day. // Die empfohlene Dosis ist eine Tablette täglich. // Önerilen doz günde bir tablettir.'),
      M('word_matching', [['propisati', 'propisan'], ['platiti', 'plaćen'], ['zabraniti', 'zabranjen'], ['uzeti', 'uzet']], { i: 'Match the verb and the verbal adjective. // Verb und Verbaladjektiv zuordnen. // Fiil ile fiilden sıfatı eşleştirin.' }),
      C('case_selection', 'Pacijent mora nastaviti ___ terapiju.', ['propisanu', 'propisana', 'propisanoj'], 0, { i: FORM }),
    ],
    rel: ['bs-g-passive-participle', 'bs-g-passive-biti', 'bs-g-verbal-adjectives-intro'],
  },
  {
    id: 'bs-g-reported-speech-advanced', level: 'B2', cat: 'syntax',
    t: 'Reported speech (advanced): rekao je da će …, pitala je da li …, rekli su mi da dođem // Indirekte Rede (fortgeschritten) // Dolaylı anlatım (ileri)',
    e: [
      'In Bosnian, **reported speech keeps the tense of the original** – there is no backshift as in English or German:\n\n| direct | reported |\n|---|---|\n| *„Vratit ću se.“* | *Rekao je **da će se vratiti**.* (he said he **would** return) |\n| *„Radim u Beču.“* | *Rekla je **da radi** u Beču.* (she said she **worked/was working**) |\n| *„Bio sam bolestan.“* | *Rekao je **da je bio** bolestan.* |\n\n**Questions**\n- yes/no: *da li* (or verb + *li*): *Pitala me **da li** dolazim.* / *Pitala me **dolazim li**.*\n- wh-questions keep the question word: *Pitao je **gdje** živimo.*\n\n**Commands and requests** – *da* + present (often perfective): *„Dođi sutra!“ → Rekao mi je **da dođem** sutra.* *Zamolila nas je **da ne kasnimo**.*\n\n**Pronouns and time words** change logically: *„Ja ću ti pisati sutra“ → Rekao je da će mi pisati sljedeći dan / sutradan.*\n\n**Reporting verbs** (B2): *tvrditi* (claim), *navesti* (state), *istaći* (point out), *priznati* (admit), *poricati* (deny), *obećati* (promise), *upozoriti* (warn), *dodati* (add), *žaliti se* (complain).\n\n**Distance in journalism:** *navodno* (allegedly), *kako kaže / kako tvrdi* (as he says/claims), *prema riječima* + Gen (according to).',
      'Im Bosnischen **bleibt die Zeit der direkten Rede** erhalten – keine Zeitverschiebung: *„Vratit ću se.“ → Rekao je da će se vratiti.* Fragen: *da li* (oder Verb + *li*): *Pitala me da li dolazim.*; W-Fragen behalten das Fragewort. Aufforderungen: *da* + Präsens: *Rekao mi je da dođem.* Pronomen und Zeitangaben ändern sich logisch (*sutra → sutradan*).\n\nRedeeinleitende Verben: *tvrditi, navesti, istaći, priznati, poricati, obećati, upozoriti, dodati*. Distanz: *navodno, kako tvrdi, prema riječima* + Gen.',
      'Boşnakçada **dolaylı anlatımda zaman değişmez**: *„Vratit ću se.“ → Rekao je da će se vratiti.* Sorular: *da li* (ya da fiil + *li*): *Pitala me da li dolazim.*; soru kelimeleri korunur. Emir ve rica: *da* + şimdiki zaman: *Rekao mi je da dođem.* Zamirler ve zaman sözcükleri mantığa göre değişir (*sutra → sutradan*).\n\nAktarma fiilleri: *tvrditi, navesti, istaći, priznati, poricati, obećati, upozoriti, dodati*. Mesafe: *navodno, kako tvrdi, prema riječima* + -in hâli.',
    ],
    rules: [
      ['No backshift // Keine Zeitverschiebung // Zaman kaydırması yok', 'Keep the original tense. // Ursprüngliche Zeit beibehalten. // Asıl zaman korunur.', [['Napisao je da je sretan u Kanadi, ali da mu nedostaje porodica.', 'He wrote that he was happy in Canada but that he missed his family. // Er schrieb, er sei glücklich in Kanada, aber seine Familie fehle ihm. // Kanada’da mutlu olduğunu ama ailesini özlediğini yazdı.']]],
      ['Requests: da + present // Bitten: da + Präsens // Ricalar: da + şimdiki zaman', '“Javi se!” → Rekla je da se javim. // „Javi se!“ → Rekla je da se javim. // “Javi se!” → Rekla je da se javim.', [['Mama me zamolila da joj pošaljem slike iz Beča.', 'Mum asked me to send her photos from Vienna. // Mama bat mich, ihr Fotos aus Wien zu schicken. // Annem ona Viyana’dan fotoğraf göndermemi istedi.']]],
    ],
    mist: [
      ['Rekao je da bi se vratio. (for “Vratit ću se.”)', 'Rekao je da će se vratiti.', 'Keep the future; no English-style “would”. // Futur beibehalten. // Gelecek zaman korunur.'],
      ['Pitala me ako dolazim.', 'Pitala me da li dolazim.', '“whether” = da li, not ako. // „ob“ = da li, nicht ako. // “-ip -mediği” = da li, ako değil.'],
    ],
    x: [
      I('sentence_transformation', 'Report: Emir: „Ostat ću u Njemačkoj još godinu dana.“ → Emir je rekao … // Indirekte Rede: // Dolaylı anlatım:', 'Emir je rekao da će ostati u Njemačkoj još godinu dana.'),
      I('sentence_transformation', 'Report the question: Lejla: „Kad se vraćaš?“ → Lejla me pitala … // Indirekte Frage: // Dolaylı soru:', 'Lejla me pitala kad se vraćam.|Lejla me pitala kada se vraćam.'),
      C('correct_sentence_selection', WHICH, ['Upozorio nas je da ne idemo sami u planinu.', 'Upozorio nas je da ne bismo išli sami u planinu ako.', 'Upozorio nas je ako ne idemo sami u planinu.'], 0),
    ],
    rel: ['bs-g-reported-speech', 'bs-g-indirect-speech-intro', 'bs-g-indirect-questions'],
  },
];
