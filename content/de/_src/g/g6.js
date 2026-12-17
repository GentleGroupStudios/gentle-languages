const { C, Z, I, O, M, K } = require('../h');

module.exports = [
{
  id: 'de-g-local-adverbs', cat: 'adverbs',
  title: 'Local adverbs: hin/her, oben/unten, rauf/runter // Yer zarfları: hin/her, oben/unten, rauf/runter // Prilozi mjesta: hin/her, oben/unten, rauf/runter',
  exp: {
    en: `German distinguishes **location** (*where?*) from **direction** (*where to? where from?*) — and direction is seen **from the speaker**:
- **her** = towards the speaker: *Komm **her**!* — Come here!
- **hin** = away from the speaker: *Geh **hin**!* — Go there!

Questions: ***Wo** bist du? – **Wohin** gehst du? (Wo gehst du **hin**?) – **Woher** kommst du? (Wo kommst du **her**?)*

| location (wo?) | direction (wohin?) |
|---|---|
| **oben** (upstairs/above) | nach oben, **rauf/hinauf** |
| **unten** (downstairs/below) | nach unten, **runter/hinunter** |
| **drinnen** (inside) | **rein/hinein** |
| **draußen** (outside) | **raus/hinaus** |
| **vorne / hinten** | nach vorne / nach hinten |
| **links / rechts** | nach links / nach rechts |

In everyday speech, *hin-/her-* are shortened to **r-**: *rein, raus, rauf, runter, rüber* — the speaker's point of view doesn't matter then.

- *Die Toiletten sind **unten**. Gehen Sie die Treppe **runter**.*
- *Es ist kalt **draußen**. Komm doch **rein**!*

English uses the same word (*upstairs*) for both; German doesn't: *Ich bin **oben**.* but *Ich gehe **nach oben**.*`,
    tr: `Almanca **konumu** (*nerede?*) ve **yönü** (*nereye? nereden?*) ayırır — ve yön **konuşana göre** belirlenir:
- **her** = konuşana doğru: *Komm **her**!* — Buraya gel!
- **hin** = konuşandan uzağa: *Geh **hin**!* — Oraya git!

Türkçedeki hâl ekleri bu ayrımı zaten yapar: *nerede – nereye – nereden*, *yukarıda – yukarıya*.

Sorular: ***Wo** bist du? – **Wohin** gehst du? (Wo gehst du **hin**?) – **Woher** kommst du? (Wo kommst du **her**?)*

| konum (wo?) | yön (wohin?) |
|---|---|
| **oben** (yukarıda) | nach oben, **rauf/hinauf** (yukarıya) |
| **unten** (aşağıda) | nach unten, **runter/hinunter** (aşağıya) |
| **drinnen** (içeride) | **rein/hinein** (içeriye) |
| **draußen** (dışarıda) | **raus/hinaus** (dışarıya) |
| **vorne / hinten** (önde/arkada) | nach vorne / nach hinten |
| **links / rechts** | nach links / nach rechts |

Günlük konuşmada *hin-/her-* kısaltılır: *rein, raus, rauf, runter, rüber*.

- *Die Toiletten sind **unten**.* — Tuvaletler **aşağıda**. *Gehen Sie die Treppe **runter**.* — Merdivenden **aşağı** inin.
- *Es ist kalt **draußen**. Komm doch **rein**!* — Dışarısı soğuk. **İçeri** gelsene!`,
    bs: `Njemački razlikuje **mjesto** (*gdje?*) i **smjer** (*kuda/kamo? odakle?*) — baš kao bosanski (*gore – gore/nagore*, *unutra – unutra*). Smjer se gleda **iz perspektive govornika**:
- **her** = prema govorniku: *Komm **her**!* — Dođi **ovamo**!
- **hin** = od govornika: *Geh **hin**!* — Idi **tamo**!

Pitanja: ***Wo** bist du? – **Wohin** gehst du? (Wo gehst du **hin**?) – **Woher** kommst du? (Wo kommst du **her**?)*

| mjesto (wo?) | smjer (wohin?) |
|---|---|
| **oben** (gore) | nach oben, **rauf/hinauf** (gore, nagore) |
| **unten** (dolje) | nach unten, **runter/hinunter** (dolje, nadolje) |
| **drinnen** (unutra) | **rein/hinein** (unutra) |
| **draußen** (vani) | **raus/hinaus** (van, napolje) |
| **vorne / hinten** (naprijed/pozadi) | nach vorne / nach hinten |
| **links / rechts** | nach links / nach rechts |

U svakodnevnom govoru *hin-/her-* se skraćuju na **r-**: *rein, raus, rauf, runter, rüber*.

Bosanski često koristi istu riječ za mjesto i smjer (*Gore sam. Idem gore.*), a njemački ne: *Ich bin **oben**.* ali *Ich gehe **nach oben** / **rauf**.*`,
  },
  rules: [
    ['her = towards me, hin = away from me // her = bana doğru, hin = benden uzağa // her = prema meni, hin = od mene',
     'Also as separable prefixes: herkommen, hingehen, herbringen. // Ayrılabilen önek olarak da: herkommen, hingehen, herbringen. // I kao odvojivi prefiksi: herkommen, hingehen, herbringen.',
     [['Wo kommen Sie her? – Aus Izmir.', 'Where are you from? – From Izmir. // Nerelisiniz? – İzmirliyim. // Odakle ste? – Iz Izmira.'],
      ['Die Party ist bei Tom. Gehst du auch hin?', 'The party is at Tom\'s. Are you going too? // Parti Tom\'da. Sen de gidiyor musun? // Žurka je kod Toma. Ideš li i ti?']]],
    ['Location vs. direction // Konum ve yön // Mjesto i smjer',
     'oben/unten/drinnen/draußen vs. nach oben, runter, rein, raus. // oben/unten/drinnen/draußen ile nach oben, runter, rein, raus. // oben/unten/drinnen/draußen i nach oben, runter, rein, raus.',
     [['Der Wartebereich ist oben. Nehmen Sie den Aufzug nach oben.', 'The waiting area is upstairs. Take the lift up. // Bekleme alanı yukarıda. Asansörle yukarı çıkın. // Čekaonica je gore. Idite liftom gore.']]],
  ],
  mist: [
    ['Ich gehe oben.', 'Ich gehe nach oben.', 'Direction: nach oben / rauf. // Yön: nach oben / rauf. // Smjer: nach oben / rauf.'],
    ['Komm hin!', 'Komm her!', 'Towards the speaker: her. // Konuşana doğru: her. // Prema govorniku: her.'],
    ['Wo gehst du?', 'Wohin gehst du? / Wo gehst du hin?', 'Direction needs wohin or wo … hin. // Yön için wohin ya da wo … hin. // Za smjer: wohin ili wo … hin.'],
  ],
  x: [
    Z('fill_blank', 'Entschuldigung, wo ist der Ausgang? – Gehen Sie die Treppe ___ , der Ausgang ist ganz ___ links.', [['runter', ['runter', 'unten', 'her']], ['unten', ['unten', 'runter', 'hin']]]),
    K('word_categorization', [['Wo?', ['oben', 'drinnen', 'draußen', 'hinten']], ['Wohin?', ['nach oben', 'rein', 'raus', 'runter']]]),
    C('scenario_decision', 'Sie stehen an der Tür und möchten, dass Ihr Kind zu Ihnen kommt. Sie sagen:', ['Komm her!', 'Geh hin!', 'Komm hin!'], 0),
    M('word_matching', [['oben', 'nach oben / rauf'], ['unten', 'nach unten / runter'], ['drinnen', 'rein'], ['draußen', 'raus']]),
  ],
  rel: ['de-g-directional-prepositions', 'de-g-two-way-prepositions', 'de-g-separable-verbs'],
},
{
  id: 'de-g-nominalized-infinitives', cat: 'nouns',
  title: 'Infinitives as nouns: das Lernen, beim Kochen, zum Üben // İsim olarak mastar: das Lernen, beim Kochen, zum Üben // Infinitiv kao imenica: das Lernen, beim Kochen, zum Üben',
  exp: {
    en: `Any infinitive can become a **neuter noun** with a capital letter: *lernen → **das Lernen*** (learning), *lesen → **das Lesen***.

This is like the English **-ing form** as a noun (*Learning is fun* — *Das Lernen macht Spaß*).

**Very frequent with prepositions + article contractions:**
| | meaning | example |
|---|---|---|
| **beim** + inf. | while doing | ***Beim Kochen** höre ich Podcasts.* — While cooking … |
| **zum** + inf. | for doing (purpose) | *Ich brauche Ruhe **zum Lernen**.* |
| **vom** + inf. | from doing | *Ich bin müde **vom Laufen**.* |
| **ins** + inf. | into doing | ***ins Schwitzen** kommen* (start sweating) |

With objects, they combine into one word: *das Vokabel**lernen**, beim Zeitung**lesen**, zum Deutsch**üben**.*

**Verbal vs. nominal style:**
- *Ich brauche Ruhe, **um zu lernen**.* (verbal)
- *Ich brauche Ruhe **zum Lernen**.* (nominal — shorter, typical of written German)`,
    tr: `Her mastar büyük harfle **nötr bir isim** olabilir: *lernen → **das Lernen*** (öğrenme), *lesen → **das Lesen*** (okuma).

Türkçedeki **-me/-ma** ile isimleşmeye çok benzer: *okumak → okuma*.

**Edat + artikel kaynaşmasıyla çok sık kullanılır:**
| | anlam | örnek |
|---|---|---|
| **beim** + mastar | -ırken | ***Beim Kochen** höre ich Podcasts.* — Yemek **yaparken** podcast dinliyorum. |
| **zum** + mastar | -mek için | *Ich brauche Ruhe **zum Lernen**.* — Ders **çalışmak için** sessizliğe ihtiyacım var. |
| **vom** + mastar | -mekten | *Ich bin müde **vom Laufen**.* — **Koşmaktan** yoruldum. |
| **ins** + mastar | -meye başlamak | ***ins Schwitzen** kommen* — terlemeye başlamak |

Nesneyle birlikte tek sözcük olur: *das Vokabel**lernen**, beim Zeitung**lesen**, zum Deutsch**üben**.*

**Fiil üslubu ve isim üslubu:**
- *Ich brauche Ruhe, **um zu lernen**.* (fiil)
- *Ich brauche Ruhe **zum Lernen**.* (isim — daha kısa, yazı dilinde tipik)`,
    bs: `Svaki infinitiv može postati **imenica srednjeg roda** s velikim slovom: *lernen → **das Lernen*** (učenje), *lesen → **das Lesen*** (čitanje).

To odgovara bosanskim glagolskim imenicama na **-nje/-će**: *učiti → učenje, piti → piće*.

**Vrlo često s prijedlozima i stopljenim članom:**
| | značenje | primjer |
|---|---|---|
| **beim** + inf. | dok, pri | ***Beim Kochen** höre ich Podcasts.* — **Dok kuham** slušam podkaste. |
| **zum** + inf. | za (namjena) | *Ich brauche Ruhe **zum Lernen**.* — Treba mi mir **za učenje**. |
| **vom** + inf. | od | *Ich bin müde **vom Laufen**.* — Umoran sam **od trčanja**. |
| **ins** + inf. | početi | ***ins Schwitzen** kommen* — oznojiti se |

S objektom se spajaju u jednu riječ: *das Vokabel**lernen**, beim Zeitung**lesen**, zum Deutsch**üben**.*

**Glagolski i imenski stil:**
- *Ich brauche Ruhe, **um zu lernen**.* (glagolski)
- *Ich brauche Ruhe **zum Lernen**.* (imenski — kraće, tipično za pisani jezik)

Svi su **srednjeg roda**: *das Lernen*, iako je *učenje* u bosanskom također srednjeg roda — lako za pamćenje!`,
  },
  rules: [
    ['das + infinitive (capitalized, neuter) // das + mastar (büyük harf, nötr) // das + infinitiv (veliko slovo, srednji rod)',
     'No plural. Objects join the noun: das Autofahren. // Çoğulu yok. Nesne isimle birleşir: das Autofahren. // Nema množine. Objekat se spaja: das Autofahren.',
     [['Das Lernen mit Karteikarten hilft mir sehr.', 'Learning with flashcards helps me a lot. // Kartlarla öğrenmek bana çok yardımcı oluyor. // Učenje s karticama mi mnogo pomaže.']]],
    ['beim / zum / vom + infinitive // beim / zum / vom + mastar // beim / zum / vom + infinitiv',
     'beim = while, zum = for, vom = from. // beim = -ırken, zum = -mek için, vom = -mekten. // beim = dok/pri, zum = za, vom = od.',
     [['Beim Autofahren telefoniert man nicht.', 'You don\'t make phone calls while driving. // Araba kullanırken telefonla konuşulmaz. // Dok se vozi, ne telefonira se.'],
      ['Hast du ein Heft zum Mitschreiben?', 'Do you have a notebook for taking notes? // Not almak için bir defterin var mı? // Imaš li svesku za bilješke?']]],
  ],
  mist: [
    ['Beim kochen höre ich Musik.', 'Beim Kochen höre ich Musik.', 'Nominalized infinitives are capitalized. // İsimleşmiş mastarlar büyük harfle yazılır. // Poimeničeni infinitivi pišu se velikim slovom.'],
    ['Ich brauche Zeit für lernen.', 'Ich brauche Zeit zum Lernen.', 'Purpose: zum + infinitive. // Amaç: zum + mastar. // Namjena: zum + infinitiv.'],
    ['Die Lernen ist wichtig.', 'Das Lernen ist wichtig.', 'Always neuter: das. // Her zaman nötr: das. // Uvijek srednji rod: das.'],
  ],
  x: [
    Z('fill_blank', '___ Joggen höre ich Hörbücher. Ich brauche mein Notizbuch ___ Aufschreiben neuer Wörter.', [['Beim', ['Beim', 'Zum', 'Vom']], ['zum', ['zum', 'beim', 'vom']]]),
    I('sentence_transformation', 'Nominalstil: Ich brauche eine Brille, um zu lesen.', ['Ich brauche eine Brille zum Lesen.']),
    I('sentence_transformation', 'Nominalstil: Während ich koche, höre ich Radio. → Beim …', ['Beim Kochen höre ich Radio.']),
    M('word_matching', [['beim Lesen', 'while reading // okurken // dok čitam'], ['zum Lesen', 'for reading // okumak için // za čitanje'], ['vom Lesen', 'from reading // okumaktan // od čitanja'], ['das Lesen', 'reading // okuma // čitanje']]),
  ],
  rel: ['de-g-um-zu-damit', 'de-g-infinitive-with-zu'],
},
{
  id: 'de-g-indefinite-pronouns', cat: 'pronouns',
  title: 'Indefinite pronouns: jemand, niemand, etwas, nichts, einer, keiner, welche // Belgisiz zamirler // Neodređene zamjenice',
  exp: {
    en: `**For people:** *jemand* (somebody/anybody), *niemand* (nobody), *man* (one/people), *jeder* (everybody), *alle* (all)
**For things:** *etwas* (something; colloquial *was*), *nichts* (nothing), *alles* (everything)

*jemand* and *niemand* have optional endings: *Ich habe **niemand(en)** gesehen. Ich spreche mit **jemand(em)**.*

**einer / keiner / welche** replace a noun with an indefinite article:
| | m | f | n | pl |
|---|---|---|---|---|
| Nom. | **einer** | **eine** | **ein(e)s** | **welche** |
| Akk. | **einen** | **eine** | **ein(e)s** | **welche** |
| Dat. | **einem** | **einer** | **einem** | **welchen** |
Negative: *keiner, keine, kein(e)s, keine*.

- *Hast du einen Stift? – Ja, ich habe **einen**. / Nein, ich habe **keinen**.*
- *Brauchst du Eier? – Nein, wir haben noch **welche**.* (English: *some*)

Note: *etwas/nichts + adjective* → *etwas Neues, nichts Besonderes*. And German has **no double negation**: *Niemand hat **etwas** gesagt* (not *nichts*).`,
    tr: `**İnsanlar için:** *jemand* (birisi), *niemand* (hiç kimse), *man* (insan, biri — genel özne), *jeder* (herkes), *alle* (hepsi)
**Şeyler için:** *etwas* (bir şey; konuşmada *was*), *nichts* (hiçbir şey), *alles* (her şey)

*jemand* ve *niemand* isteğe bağlı ek alabilir: *Ich habe **niemand(en)** gesehen.*

**einer / keiner / welche** belirsiz artikelli bir ismin yerini tutar:
| | m | f | n | pl |
|---|---|---|---|---|
| Nom. | **einer** | **eine** | **ein(e)s** | **welche** |
| Akk. | **einen** | **eine** | **ein(e)s** | **welche** |
| Dat. | **einem** | **einer** | **einem** | **welchen** |
Olumsuz: *keiner, keine, kein(e)s, keine*.

- *Hast du einen Stift? – Ja, ich habe **einen**.* — Kalemin var mı? – Evet, **var** (bir tane).
- *Brauchst du Eier? – Nein, wir haben noch **welche**.* — Yumurta lazım mı? – Hayır, daha **var**.

Türkçede sadece "var/yok" deriz; Almancada zamir şarttır!

**Çift olumsuzluk yoktur:** Türkçede *Kimse bir şey söylemedi* / *Hiç kimse hiçbir şey söylemedi* doğrudur; Almancada sadece bir olumsuz sözcük: *Niemand hat **etwas** gesagt.*`,
    bs: `**Za osobe:** *jemand* (neko), *niemand* (niko), *man* (opći subjekat: *se*), *jeder* (svako), *alle* (svi)
**Za stvari:** *etwas* (nešto; razgovorno *was*), *nichts* (ništa), *alles* (sve)

*jemand* i *niemand* mogu imati nastavke: *Ich habe **niemand(en)** gesehen.*

**einer / keiner / welche** zamjenjuju imenicu s neodređenim članom:
| | m | ž | s | mn |
|---|---|---|---|---|
| Nom. | **einer** | **eine** | **ein(e)s** | **welche** |
| Akk. | **einen** | **eine** | **ein(e)s** | **welche** |
| Dat. | **einem** | **einer** | **einem** | **welchen** |
Negacija: *keiner, keine, kein(e)s, keine*.

- *Hast du einen Stift? – Ja, ich habe **einen**.* — Imaš li olovku? – Da, **imam** (jednu).
- *Brauchst du Eier? – Nein, wir haben noch **welche**.* — Trebaju li ti jaja? – Ne, imamo još.

U bosanskom zamjenica nije potrebna (*Da, imam.*), u njemačkom jeste!

**Nema dvostruke negacije** — za govornike bosanskog to je najvažnija tačka: *Niko ništa nije rekao* → *Niemand hat **etwas** gesagt* (ne ~~nichts~~).`,
  },
  rules: [
    ['jemand / niemand / etwas / nichts // jemand / niemand / etwas / nichts // jemand / niemand / etwas / nichts',
     'Only one negative word per clause. // Bir cümlede tek olumsuz sözcük. // Samo jedna negativna riječ u rečenici.',
     [['Hat jemand meinen Schlüssel gesehen?', 'Has anyone seen my key? // Anahtarımı gören oldu mu? // Je li neko vidio moj ključ?'],
      ['Niemand hat etwas gehört.', 'Nobody heard anything. // Kimse bir şey duymadı. // Niko ništa nije čuo.']]],
    ['einer / keiner / welche // einer / keiner / welche // einer / keiner / welche',
     'Endings like der/die/das. Plural positive: welche. // Ekler der/die/das gibi. Olumlu çoğul: welche. // Nastavci kao der/die/das. Pozitivna množina: welche.',
     [['Wir brauchen noch Helfer. – Ich kenne welche.', 'We still need helpers. – I know some. // Hâlâ yardımcıya ihtiyacımız var. – Birkaç kişi tanıyorum. // Trebamo još pomagača. – Znam neke.'],
      ['Hast du ein Fahrrad? – Nein, ich habe keins.', 'Do you have a bike? – No, I don\'t have one. // Bisikletin var mı? – Hayır, yok. // Imaš li bicikl? – Ne, nemam.']]],
  ],
  mist: [
    ['Niemand hat nichts gesagt.', 'Niemand hat etwas gesagt.', 'No double negation. // Çift olumsuzluk yok. // Nema dvostruke negacije.'],
    ['Hast du einen Schirm? – Ja, ich habe.', 'Ja, ich habe einen.', 'The pronoun is required. // Zamir zorunludur. // Zamjenica je obavezna.'],
    ['Brauchst du Tomaten? – Nein, ich habe einige.', 'Nein, ich habe noch welche.', 'Plural "some" = welche. // Çoğul "biraz" = welche. // Množina "nekih" = welche.'],
  ],
  x: [
    Z('fill_blank', 'Hast du einen Kuli? – Nein, ich habe ___. Aber Max hat bestimmt ___.', [['keinen', ['keinen', 'keiner', 'nichts']], ['einen', ['einen', 'einer', 'eins']]]),
    C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Ich habe niemanden gesehen und nichts gehört.', 'Ich habe niemanden nicht gesehen und nichts gehört.', 'Ich habe nicht niemanden gesehen.'], 0),
    M('word_matching', [['jemand', 'niemand'], ['etwas', 'nichts'], ['einer', 'keiner'], ['welche', 'keine']]),
    I('complete_sentence', 'Antworten Sie mit einem Pronomen: Gibt es hier ein Café? – Ja, da vorne ist …', ['eins', 'eines']),
  ],
  rel: ['de-g-negation-nicht-kein', 'de-g-adjectives-as-nouns', 'de-g-relative-clauses-was-wo'],
},
{
  id: 'de-g-comparative-attributive', cat: 'adjectives',
  title: 'Comparatives and superlatives before nouns // İsimden önce karşılaştırma ve en üstünlük // Komparativ i superlativ ispred imenice',
  exp: {
    en: `Before a noun, comparatives and superlatives take **normal adjective endings** — on top of *-er* / *-(e)st*:

**Comparative:** stem + **er** + ending
*ein spannend**er** Film → ein **spannenderer** Film; den spannend**eren** Film; mit einem kürz**eren** Roman*

**Superlative:** stem + **(e)st** + ending (always with an article)
*der **beste** Film, die **schönsten** Lieder, mit dem **lustigsten** Video*

Irregular forms stay irregular: *gut – besser – best-*, *viel – mehr – meist-*, *gern – lieber – liebst-*, *hoch – höher – höchst-*, *nah – näher – nächst-*.
Note: *mehr* and *weniger* never take endings: *mehr Zeit, weniger Geld*.

Compare predicative use (no noun after it): *Dieser Film ist **spannender**. Dieser Film ist **am spannendsten**.*

Often with a relative clause: *Das ist **das lustigste** Video, **das** ich kenne.*

English: *a more exciting film / the most exciting film* → German just adds endings: *ein spannenderer Film / der spannendste Film*.`,
    tr: `İsimden önce karşılaştırma ve en üstünlük biçimleri, *-er* / *-(e)st* ekinin üstüne **normal sıfat eklerini** de alır. Türkçede *daha* ve *en* sözcükleri hiç değişmez (*daha heyecanlı bir film, en heyecanlı film*); Almancada ise sıfatın kendisi çekimlenir:

**Karşılaştırma:** kök + **er** + ek
*ein spannend**er** Film → ein **spannenderer** Film* (daha heyecanlı bir film); *den spannend**eren** Film; mit einem kürz**eren** Roman*

**En üstünlük:** kök + **(e)st** + ek (her zaman artikelli)
*der **beste** Film* (en iyi film), *die **schönsten** Lieder, mit dem **lustigsten** Video*

Düzensizler düzensiz kalır: *gut – besser – best-*, *viel – mehr – meist-*, *gern – lieber – liebst-*, *hoch – höher – höchst-*, *nah – näher – nächst-*.
Not: *mehr* ve *weniger* hiç ek almaz: *mehr Zeit, weniger Geld*.

Yüklem olarak (arkasında isim yok): *Dieser Film ist **spannender** / **am spannendsten**.*

Sık olarak ilgi cümlesiyle: *Das ist **das lustigste** Video, **das** ich kenne.* — Bu, bildiğim **en komik** video.`,
    bs: `Ispred imenice komparativ i superlativ dobijaju **obične pridjevske nastavke** — iza *-er* / *-(e)st*. To je kao u bosanskom: *zanimljiviji film, zanimljivijeg filma, najzanimljiviji film* — i bosanski komparativ se deklinira!

**Komparativ:** osnova + **er** + nastavak
*ein **spannenderer** Film* (napetiji film); *den spannend**eren** Film; mit einem kürz**eren** Roman* (s kraćim romanom)

**Superlativ:** osnova + **(e)st** + nastavak (uvijek s članom)
*der **beste** Film* (najbolji film), *die **schönsten** Lieder, mit dem **lustigsten** Video*

Nepravilni ostaju nepravilni: *gut – besser – best-*, *viel – mehr – meist-*, *gern – lieber – liebst-*, *hoch – höher – höchst-*, *nah – näher – nächst-*.
Napomena: *mehr* i *weniger* nikad ne dobijaju nastavak: *mehr Zeit, weniger Geld*.

Predikativno (bez imenice): *Dieser Film ist **spannender** / **am spannendsten**.*

Često s relativnom rečenicom: *Das ist **das lustigste** Video, **das** ich kenne.* — To je najsmješniji video koji znam.`,
  },
  rules: [
    ['Comparative + ending // Karşılaştırma + ek // Komparativ + nastavak',
     'ein besserer Vorschlag, eine längere Serie, mit größeren Problemen. // ein besserer Vorschlag, eine längere Serie, mit größeren Problemen. // ein besserer Vorschlag, eine längere Serie, mit größeren Problemen.',
     [['Hast du keinen kürzeren Film gefunden?', 'Didn\'t you find a shorter film? // Daha kısa bir film bulamadın mı? // Nisi našao kraći film?']]],
    ['Superlative + ending // En üstünlük + ek // Superlativ + nastavak',
     'der/die/das + -(e)ste; plural and oblique cases -(e)sten. // der/die/das + -(e)ste; çoğul ve diğer hâller -(e)sten. // der/die/das + -(e)ste; množina i ostali padeži -(e)sten.',
     [['Das ist die spannendste Serie, die ich je gesehen habe.', 'That\'s the most exciting series I have ever seen. // Bu, şimdiye kadar izlediğim en heyecanlı dizi. // To je najnapetija serija koju sam ikad gledao.'],
      ['Sie hat den wichtigsten Preis gewonnen.', 'She won the most important prize. // En önemli ödülü kazandı. // Osvojila je najvažniju nagradu.']]],
  ],
  mist: [
    ['ein spannender Film als …', 'ein spannenderer Film als …', 'Comparative needs -er + ending. // Karşılaştırma -er + ek ister. // Komparativ traži -er + nastavak.'],
    ['der am besten Film', 'der beste Film', 'am …sten only without a noun. // am …sten yalnızca isimsiz kullanılır. // am …sten samo bez imenice.'],
    ['mehrere Zeit', 'mehr Zeit', 'mehr has no endings (mehrere = several). // mehr ek almaz (mehrere = birkaç). // mehr nema nastavaka (mehrere = nekoliko).'],
  ],
  x: [
    Z('multiple_blanks', 'Ich suche einen kürz___ Roman für den Urlaub. – Nimm doch das neu___ Buch von Juli Zeh, das ist ihr best___ Roman!', [['eren', ['eren', 'er', 'esten']], ['este', ['este', 'ere', 'esten']], ['er', ['er', 'e', 'en']]]),
    C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Das war der lustigste Abend des Jahres.', 'Das war der am lustigsten Abend des Jahres.', 'Das war der lustigere Abend des Jahres.'], 0),
    I('sentence_transformation', 'Superlativ: Das ist ein guter Film. → Das ist der …', ['Das ist der beste Film.']),
    Z('fill_blank', 'Ich wünsche mir eine ___ (groß) Wohnung mit ___ (hell) Zimmern.', ['größere', 'helleren']),
  ],
  rel: ['de-g-comparative-superlative', 'de-g-adjective-declension-full', 'de-g-comparison'],
},
{
  id: 'de-g-sentence-structure-b1', cat: 'word-order',
  title: 'Sentence structure at B1: complex sentences and connectors // B1\'de cümle yapısı: birleşik cümleler ve bağlayıcılar // Struktura rečenice na B1: složene rečenice i veznici',
  exp: {
    en: `At B1 you combine everything into **connected texts**. Three types of linking words decide word order:

**1. Coordinating conjunctions (position 0 — no change):** *und, aber, oder, denn, sondern*
*Ich war müde, **aber** ich **habe** weitergearbeitet.*

**2. Subordinating conjunctions (verb at the end):** *weil, da, dass, ob, wenn, als, obwohl, nachdem, bevor, während, seit, bis, damit, sodass*, question words, relative pronouns
*…, **obwohl** ich müde **war**.*

**3. Adverbs (position 1 → verb directly after):** *deshalb, trotzdem, außerdem, dann, danach, schließlich, allerdings, folglich, stattdessen*
*Ich war müde. **Trotzdem habe** ich weitergearbeitet.*

**Subordinate clause first → verb–subject in the main clause** ("verb, comma, verb"):
***Als** ich nach Deutschland **kam**, **sprach** ich kaum Deutsch.*

**Nested clauses:** *Obwohl ich, **als** ich **ankam**, kaum Deutsch **sprach**, **fand** ich schnell Arbeit.*

**Text structure:** *Zuerst … Dann … Danach … Schließlich …* / *Einerseits … andererseits …* / *Außerdem … Allerdings … Zusammenfassend …*`,
    tr: `B1'de her şeyi **bağlantılı metinler** halinde birleştirirsiniz. Üç tür bağlayıcı sözcük sırasını belirler:

**1. Sıralama bağlaçları (0. pozisyon — değişiklik yok):** *und, aber, oder, denn, sondern*
*Ich war müde, **aber** ich **habe** weitergearbeitet.* — Yorgundum **ama** çalışmaya devam ettim.

**2. Yan cümle bağlaçları (fiil sonda):** *weil, da, dass, ob, wenn, als, obwohl, nachdem, bevor, während, seit, bis, damit, sodass*, soru sözcükleri, ilgi zamirleri
*…, **obwohl** ich müde **war**.*

**3. Zarflar (1. pozisyon → hemen ardından fiil):** *deshalb, trotzdem, außerdem, dann, danach, schließlich, allerdings, folglich, stattdessen*
*Ich war müde. **Trotzdem habe** ich weitergearbeitet.*

**Yan cümle önce gelirse → ana cümlede fiil–özne** ("fiil, virgül, fiil"):
***Als** ich nach Deutschland **kam**, **sprach** ich kaum Deutsch.*

Türkçede yan cümle genellikle ana cümleden önce gelir ve fiil hep sondadır; Almancada ise ana cümlede fiil **2. sıradadır** — bu en sık yapılan hatadır.

**İç içe cümleler:** *Obwohl ich, **als** ich **ankam**, kaum Deutsch **sprach**, **fand** ich schnell Arbeit.*

**Metin yapısı:** *Zuerst … Dann … Danach … Schließlich …* / *Einerseits … andererseits …* / *Außerdem … Allerdings … Zusammenfassend …*`,
    bs: `Na B1 sve povezujete u **povezane tekstove**. Tri vrste veznih riječi određuju red riječi:

**1. Naporedni veznici (pozicija 0 — bez promjene):** *und, aber, oder, denn, sondern*
*Ich war müde, **aber** ich **habe** weitergearbeitet.* — Bio sam umoran, **ali** sam nastavio raditi.

**2. Zavisni veznici (glagol na kraju):** *weil, da, dass, ob, wenn, als, obwohl, nachdem, bevor, während, seit, bis, damit, sodass*, upitne riječi, relativne zamjenice
*…, **obwohl** ich müde **war**.*

**3. Prilozi (pozicija 1 → odmah glagol):** *deshalb, trotzdem, außerdem, dann, danach, schließlich, allerdings, folglich, stattdessen*
*Ich war müde. **Trotzdem habe** ich weitergearbeitet.*

**Zavisna rečenica prva → u glavnoj glagol–subjekat** ("glagol, zarez, glagol"):
***Als** ich nach Deutschland **kam**, **sprach** ich kaum Deutsch.*

Bosanski ima slobodan red riječi, pa su ova pravila najčešći izvor grešaka. Posebno: *außerdem, deshalb, trotzdem* nisu veznici — iza njih ide glagol!

**Umetnute rečenice:** *Obwohl ich, **als** ich **ankam**, kaum Deutsch **sprach**, **fand** ich schnell Arbeit.*

**Struktura teksta:** *Zuerst … Dann … Danach … Schließlich …* / *Einerseits … andererseits …* / *Außerdem … Allerdings … Zusammenfassend …*`,
  },
  rules: [
    ['Three types of connectors // Üç tür bağlayıcı // Tri vrste veznih riječi',
     'und/aber/oder/denn: no change; weil/dass/obwohl…: verb at the end; deshalb/trotzdem/außerdem…: verb right after. // und/aber/oder/denn: değişiklik yok; weil/dass/obwohl…: fiil sonda; deshalb/trotzdem/außerdem…: fiil hemen ardından. // und/aber/oder/denn: bez promjene; weil/dass/obwohl…: glagol na kraju; deshalb/trotzdem/außerdem…: glagol odmah iza.',
     [['Ich lerne Deutsch, denn ich will hier studieren. Deshalb besuche ich einen Kurs, obwohl er teuer ist.', 'I\'m learning German because I want to study here. That\'s why I\'m taking a course, although it\'s expensive. // Almanca öğreniyorum, çünkü burada okumak istiyorum. Bu yüzden pahalı olmasına rağmen bir kursa gidiyorum. // Učim njemački jer ovdje želim studirati. Zato pohađam kurs, iako je skup.']]],
    ['Subordinate clause first: verb, comma, verb // Önce yan cümle: fiil, virgül, fiil // Prvo zavisna rečenica: glagol, zarez, glagol',
     'The whole subordinate clause counts as position 1. // Bütün yan cümle 1. pozisyon sayılır. // Cijela zavisna rečenica računa se kao pozicija 1.',
     [['Nachdem ich die Prüfung bestanden hatte, bekam ich eine Stelle.', 'After I had passed the exam, I got a job. // Sınavı geçtikten sonra bir iş buldum. // Nakon što sam položio ispit, dobio sam posao.']]],
  ],
  mist: [
    ['Außerdem ich arbeite am Wochenende.', 'Außerdem arbeite ich am Wochenende.', 'Adverb in position 1 → verb follows. // 1. pozisyonda zarf → ardından fiil. // Prilog na 1. mjestu → slijedi glagol.'],
    ['Weil ich krank war, ich bin zu Hause geblieben.', 'Weil ich krank war, bin ich zu Hause geblieben.', 'After a subordinate clause: verb first. // Yan cümleden sonra önce fiil. // Poslije zavisne rečenice prvo glagol.'],
    ['Ich bleibe zu Hause, denn ich bin krank bin.', 'Ich bleibe zu Hause, denn ich bin krank.', 'denn does not change word order. // denn sözcük sırasını değiştirmez. // denn ne mijenja red riječi.'],
  ],
  x: [
    K('word_categorization', [['Position 0', ['und', 'aber', 'denn', 'oder']], ['Verb am Ende', ['weil', 'obwohl', 'nachdem', 'damit']], ['Verb direkt danach', ['deshalb', 'trotzdem', 'außerdem', 'schließlich']]]),
    Z('multiple_blanks', 'Ich lebe seit drei Jahren in Köln. ___ ich hier ankam, kannte ich niemanden. ___ habe ich schnell Freunde gefunden, ___ ich in einem Verein Fußball spiele.', [['Als', ['Als', 'Wenn', 'Deshalb']], ['Trotzdem', ['Trotzdem', 'Obwohl', 'Aber']], ['weil', ['weil', 'denn', 'deshalb']]]),
    I('grammar_correction', 'Korrigieren Sie: Obwohl ich hatte wenig Zeit, ich habe den Kurs gemacht.', ['Obwohl ich wenig Zeit hatte, habe ich den Kurs gemacht.']),
    O('sentence_ordering', 'Bringen Sie den Text in die richtige Reihenfolge.', 'Zuerst habe ich einen Integrationskurs besucht. || Danach habe ich ein Praktikum in einer Klinik gemacht. || Dort hat man mir eine feste Stelle angeboten. || Schließlich habe ich die Stelle angenommen.'),
  ],
  rel: ['de-g-subordinate-clauses', 'de-g-word-order-v2', 'de-g-connecting-adverbs', 'de-g-two-part-conjunctions'],
},
];
