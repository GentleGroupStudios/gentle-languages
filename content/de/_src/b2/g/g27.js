const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-verb-prefixes', cat: 'word-formation',
  title: 'Verb prefixes: ver-, zer-, er-, ent- and über-, unter-, durch- // Fiil önekleri: ver-, zer-, er-, ent- ve über-, unter-, durch- // Glagolski prefiksi: ver-, zer-, er-, ent- i über-, unter-, durch-',
  exp: {
    en: `Prefixes change the meaning of a verb – often in predictable ways.

**Inseparable prefixes (never separated, no ge- in the participle)**
| prefix | typical meaning | examples |
|---|---|---|
| **ver-** | wrong / too much; change; using up | *schlafen → **ver**schlafen* (oversleep), *sich **ver**hören* (mishear), *Geld **ver**brauchen* |
| **zer-** | into pieces | *brechen → **zer**brechen*, *reißen → **zer**reißen* |
| **er-** | reaching a result; (sometimes) death | *arbeiten → sich etwas **er**arbeiten*, *finden → **er**finden*, *trinken → **er**trinken* (drown) |
| **ent-** | away, removal; beginning | *fernen → **ent**fernen*, *decken → **ent**decken*, *stehen → **ent**stehen* |
| also **be-, ge-, emp-, miss-** | | *besprechen, gehören, empfehlen, missverstehen* |

Participle: *Ich habe **verschlafen**. Das Glas ist **zerbrochen**.* (no ge-)

**Two-way prefixes: durch-, über-, unter-, um-, wider-, wieder-**
- **separable** (stress on the prefix) → usually **literal**, spatial meaning:
  *Der Fährmann **setzt** uns ans andere Ufer **über**.* (ferry across) – *ÜBERsetzen*
- **inseparable** (stress on the verb) → usually **figurative** meaning:
  *Sie **übersetzt** den Roman ins Türkische.* (translate) – *überSETZen*
- More pairs: *UMfahren* (knock down) vs. *umFAHRen* (drive around); *DURCHschauen* (look through) vs. *durchSCHAUen* (see through a person/trick); *UNTERhalten* (hold underneath) vs. *unterHALten* (entertain).

**Tip**: In speech, listen for the stress; in writing, the participle shows it: *übergesetzt* (separable) vs. *übersetzt* (inseparable).`,
    tr: `Önekler fiilin anlamını değiştirir – çoğu zaman tahmin edilebilir şekilde.

**Ayrılmayan önekler (hiç ayrılmaz, ortaçta ge- yok)**
- **ver-**: yanlış / fazla; değişim; tüketme: *verschlafen* (uyuya kalmak), *sich verhören* (yanlış duymak), *verbrauchen* (tüketmek)
- **zer-**: parçalara: *zerbrechen* (kırılıp parçalanmak), *zerreißen* (yırtıp parçalamak)
- **er-**: bir sonuca ulaşmak; (bazen) ölüm: *erfinden* (icat etmek), *ertrinken* (boğulmak)
- **ent-**: uzaklaşma, giderme; başlangıç: *entfernen* (uzaklaştırmak), *entdecken* (keşfetmek), *entstehen* (oluşmak)
- ayrıca **be-, ge-, emp-, miss-**: *besprechen, empfehlen, missverstehen*

Ortaç: *Ich habe verschlafen. Das Glas ist zerbrochen.* (ge- yok)

**İki yönlü önekler: durch-, über-, unter-, um-**
- **ayrılabilen** (vurgu önekte) → genellikle **gerçek, mekânsal** anlam: *Der Fährmann setzt uns ans andere Ufer über.* (karşıya geçirmek)
- **ayrılmayan** (vurgu fiilde) → genellikle **mecazi** anlam: *Sie übersetzt den Roman.* (çevirmek)
- diğer çiftler: *UMfahren* (çarpıp devirmek) / *umFAHRen* (etrafından dolaşmak); *DURCHschauen* (içinden bakmak) / *durchSCHAUen* (birinin oyununu anlamak).

**İpucu:** Ortaç gösterir: *übergesetzt* (ayrılabilen) – *übersetzt* (ayrılmayan).`,
    bs: `Prefiksi mijenjaju značenje glagola – često na predvidiv način, slično kao u bosanskom (spavati → *prespavati*, lomiti → *razlomiti*).

**Neodvojivi prefiksi (nikad se ne odvajaju, bez ge- u participu)**
- **ver-**: pogrešno / previše; promjena; trošenje: *verschlafen* (uspavati se), *sich verhören* (pogrešno čuti), *verbrauchen* (potrošiti)
- **zer-**: na komade: *zerbrechen* (razbiti se), *zerreißen* (rascijepati)
- **er-**: postizanje rezultata; (ponekad) smrt: *erfinden* (izumiti), *ertrinken* (utopiti se)
- **ent-**: udaljavanje, uklanjanje; početak: *entfernen* (ukloniti), *entdecken* (otkriti), *entstehen* (nastati)
- također **be-, ge-, emp-, miss-**: *besprechen, empfehlen, missverstehen*

Particip: *Ich habe verschlafen. Das Glas ist zerbrochen.* (bez ge-)

**Dvosmjerni prefiksi: durch-, über-, unter-, um-**
- **odvojivi** (naglasak na prefiksu) → obično **doslovno, prostorno** značenje: *Der Fährmann setzt uns ans andere Ufer über.* (prevesti preko rijeke)
- **neodvojivi** (naglasak na glagolu) → obično **preneseno** značenje: *Sie übersetzt den Roman.* (prevoditi tekst)
- drugi parovi: *UMfahren* (oboriti vozilom) / *umFAHRen* (zaobići); *DURCHschauen* (gledati kroz) / *durchSCHAUen* (prozreti nekoga).

**Savjet:** Particip pokazuje razliku: *übergesetzt* (odvojivi) – *übersetzt* (neodvojivi).`,
  },
  rules: [
    [t3('ver- / zer- / er- / ent-'), 'inseparable, no ge- in participle; typical meanings // ayrılmaz, ortaçta ge- yok // neodvojivi, bez ge- u participu',
     [['Ich habe heute Morgen leider verschlafen.', "Unfortunately I overslept this morning. // Bu sabah maalesef uyuya kaldım. // Jutros sam se nažalost uspavao."], ['Die Vase ist beim Umzug zerbrochen.', "The vase broke during the move. // Vazo taşınma sırasında kırıldı. // Vaza se razbila tokom selidbe."]]],
    [t3('ÜBERsetzen / überSETZen'), 'separable = literal, inseparable = figurative // ayrılabilen = gerçek, ayrılmayan = mecazi anlam // odvojivi = doslovno, neodvojivi = preneseno značenje',
     [['Wir setzen mit der Fähre über. – Sie übersetzt den Text.', "We cross with the ferry. – She translates the text. // Feribotla karşıya geçiyoruz. – O metni çeviriyor. // Prelazimo trajektom. – Ona prevodi tekst."]]],
    [t3('UMfahren / umFAHRen'), 'stress decides meaning and separability // vurgu anlamı ve ayrılabilirliği belirler // naglasak određuje značenje i odvojivost',
     [['Er hat das Schild umgefahren. – Er hat den Stau umfahren.', "He knocked the sign down. – He drove around the traffic jam. // Tabelaya çarpıp devirdi. – Trafik sıkışıklığının etrafından dolaştı. // Oborio je znak. – Zaobišao je gužvu."]]],
  ],
  mist: [
    ['Ich habe geverschlafen.', 'Ich habe verschlafen.', 'Inseparable prefixes: no ge-. // Ayrılmayan öneklerde ge- yok. // Neodvojivi prefiksi: bez ge-.'],
    ['Sie setzt den Roman ins Türkische über.', 'Sie übersetzt den Roman ins Türkische.', 'Translate = inseparable. // Çevirmek = ayrılmaz. // Prevoditi = neodvojivo.'],
  ],
  x: [
    M('word_matching', [['verschlafen', 'zu lange schlafen'], ['zerbrechen', 'in Stücke gehen'], ['ertrinken', 'im Wasser sterben'], ['entfernen', 'wegmachen']]),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Er hat den Brief ins Deutsche übersetzt.', 'Er hat den Brief ins Deutsche übergesetzt.', 'Er setzte den Brief ins Deutsche über.'], 0),
    Z('affix_exercise', 'Das Glas ist ___brochen. Ich habe mich ___hört. Wer hat das Telefon ___funden?', [['zer', ['zer', 'ver', 'er']], ['ver', ['ver', 'zer', 'ent']], ['er', ['er', 'ent', 'zer']]]),
    K('word_categorization', [['trennbar', ['umfahren (ein Schild)', 'übersetzen (mit der Fähre)']], ['untrennbar', ['übersetzen (einen Text)', 'umfahren (einen Stau)', 'verschlafen']]]),
  ],
  rel: ['de-g-separable-verbs', 'de-g-noun-suffixes', 'de-g-word-formation-adjectives'],
},
];
