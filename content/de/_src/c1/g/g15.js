const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-word-formation', cat: 'word-formation',
  title: 'Word formation: compounds, derivation, conversion // Sözcük türetme: birleşik sözcükler, türetme, sözcük türü değiştirme // Tvorba riječi: složenice, izvođenje, konverzija',
  exp: {
    en: `German builds most of its abstract vocabulary from a limited set of stems. Analysing words is a key C1 reading skill – and lets you understand words you have never seen.

**1. Compounds (Komposita)**
- The **last** element is the head: it determines gender and basic meaning. *die Erkenntnis + die Theorie → **die** Erkenntnistheorie* (a kind of theory).
- The elements before it specify: *Willens|freiheit* = freedom of the will.
- **Linking elements (Fugenelemente)**: *-s-* (*Arbeit**s**markt, Wahrheit**s**begriff* – always after -heit, -keit, -ung, -schaft, -ion, -tät), *-n-/-en-* (*Straße**n**bahn*), *-es-* (*Geschicht**s**schreibung*, *Bundes|tag*), *-e-* (*Hund**e**hütte*), or none (*Vernunft|begriff*). There is no perfect rule; learn common patterns.
- Read long compounds from right to left: *Bundes|verfassungs|gericht* = court (for the) constitution (of the) federation.

**2. Derivation (Ableitung)**
- Noun suffixes: *-heit/-keit* (Freiheit, Möglichkeit), *-ung* (Erfahrung), *-nis* (Erkenntnis), *-schaft* (Wissenschaft), *-tum* (Irrtum), *-ismus* (Determinismus), *-ität* (Rationalität).
- Adjective suffixes: *-bar* (denkbar – can be thought), *-lich* (verständlich), *-ig* (gültig), *-haft* (fehlerhaft), *-los* (grundlos), *-sam* (wirksam).
- Prefixes: *un-* (unmündig), *miss-* (Missverständnis), *ur-* (Ursache), *ver-, er-, ent-* for verbs.

**3. Conversion (Konversion)**: a word changes class without a suffix.
- Infinitive → neuter noun: *sein → **das** Sein*, *denken → das Denken*, *da sein → das Dasein*.
- Adjective → noun: *gut → das Gute*, *wahr → das Wahre*.
- Pronoun/particle → noun: *nichts → das Nichts*, *ich → das Ich*, *warum → das Warum*.
Philosophical German uses conversion constantly: *das Sein und das Nichts, das Ding an sich*.`,
    tr: `Almanca soyut sözcüklerinin çoğunu sınırlı sayıda kökten üretir. Sözcük çözümlemesi C1'de önemli bir okuma becerisidir.

**1. Birleşik sözcükler**
- **Son** öğe baştır: cinsiyeti ve temel anlamı belirler. *die Erkenntnis + die Theorie → die Erkenntnistheorie* (bilgi kuramı).
- **Bağlantı öğeleri**: *-s-* (*Arbeitsmarkt*; -heit, -keit, -ung, -schaft, -ion, -tät'ten sonra her zaman), *-n-/-en-* (*Straßenbahn*), *-es-*, *-e-* ya da hiçbiri. Kesin kural yok; sık kalıpları öğrenin.
- Uzun birleşik sözcükleri sağdan sola okuyun: *Bundesverfassungsgericht* = federal anayasa mahkemesi. Türkçe tamlamalarda da baş öğe sondadır (*bilgi kuramı*).

**2. Türetme**
- Ad ekleri: *-heit/-keit, -ung, -nis, -schaft, -tum, -ismus, -ität*.
- Sıfat ekleri: *-bar* (düşünülebilir), *-lich, -ig, -haft, -los, -sam*.
- Önekler: *un-, miss-, ur-*.

**3. Sözcük türü değiştirme**: ek olmadan tür değişir.
- Mastar → nötr ad: *das Sein, das Denken, das Dasein*.
- Sıfat → ad: *das Gute, das Wahre*.
- Zamir/edat → ad: *das Nichts, das Ich, das Warum*.`,
    bs: `Njemački gradi većinu apstraktnog vokabulara od ograničenog broja osnova. Analiza riječi ključna je čitalačka vještina na C1.

**1. Složenice**
- **Posljednji** dio je glavni: određuje rod i osnovno značenje. *die Erkenntnis + die Theorie → die Erkenntnistheorie* (teorija spoznaje).
- **Spojni elementi**: *-s-* (*Arbeitsmarkt*; uvijek iza -heit, -keit, -ung, -schaft, -ion, -tät), *-n-/-en-* (*Straßenbahn*), *-es-*, *-e-* ili ništa. Nema savršenog pravila; naučite česte obrasce.
- Duge složenice čitajte zdesna nalijevo: *Bundesverfassungsgericht* = savezni ustavni sud.

**2. Izvođenje**
- Imenički sufiksi: *-heit/-keit, -ung, -nis, -schaft, -tum, -ismus, -ität*.
- Pridjevski sufiksi: *-bar* (zamisliv), *-lich, -ig, -haft, -los, -sam*.
- Prefiksi: *un-, miss-, ur-*.

**3. Konverzija**: riječ mijenja vrstu bez sufiksa.
- Infinitiv → imenica srednjeg roda: *das Sein, das Denken, das Dasein*.
- Pridjev → imenica: *das Gute, das Wahre*.
- Zamjenica/čestica → imenica: *das Nichts, das Ich, das Warum*.`,
  },
  rules: [
    ['The last element decides // Son öğe belirler // Odlučuje posljednji dio',
     'Gender and core meaning of a compound come from its last element. // Birleşik sözcüğün cinsiyeti ve temel anlamı son öğeden gelir. // Rod i osnovno značenje složenice dolaze od posljednjeg dijela.',
     [['das Wissen + die Schaft → die Wissenschaft; der Staat + die Bürger + das Recht → das Staatsbürgerrecht', 'science; civil right // bilim; vatandaşlık hakkı // nauka; građansko pravo']]],
    ['-s- after -heit, -keit, -ung, -schaft, -ion, -tät // bu eklerden sonra -s- // -s- iza ovih sufiksa',
     'These suffixes always take -s- when they are the first element. // Bu ekler ilk öğe olduğunda her zaman -s- alır. // Ovi sufiksi kao prvi dio uvijek dobijaju -s-.',
     [['Freiheitsbegriff, Erfahrungswissen, Gesellschaftsvertrag', 'concept of freedom, experiential knowledge, social contract // özgürlük kavramı, deneyim bilgisi, toplum sözleşmesi // pojam slobode, iskustveno znanje, društveni ugovor']]],
  ],
  mist: [
    ['die Freiheitbegriff', 'der Freiheitsbegriff', 'Linking -s- after -heit; gender from Begriff (der). // -heit sonrası -s-; cinsiyet Begriff\'ten. // Spojno -s- iza -heit; rod od Begriff.'],
    ['das sein (as noun)', 'das Sein', 'Converted infinitives are nouns and capitalised. // Ada dönüşen mastarlar büyük harfle yazılır. // Imenice od infinitiva pišu se velikim slovom.'],
  ],
  x: [
    Z('affix_exercise', 'die Wahrheit___liebe, die Erfahrung___welt, die Vernunft___ehe', [['s', ['s', 'n', '–']], ['s', ['s', 'en', '–']], ['–', ['–', 's', 'es']]]),
    C('article_selection', '___ Erkenntnistheorie', ['die', 'der', 'das'], 0),
    K('word_categorization', [['Ableitung', ['Freiheit', 'denkbar', 'Irrtum']], ['Konversion', ['das Sein', 'das Gute', 'das Nichts']], ['Kompositum', ['Willensfreiheit', 'Menschenwürde', 'Gedankenexperiment']]]),
    I('sentence_transformation', 'Adjektiv auf -bar: etwas, das man denken kann, ist …', ['denkbar']),
  ],
  rel: ['de-g-noun-suffixes', 'de-g-nominal-style', 'de-g-verb-prefixes-advanced'],
},
];
