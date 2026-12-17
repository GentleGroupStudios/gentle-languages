const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-ablative-case', cat: 'cases',
  t: 'The ablative -DAn: where from? // Der Ablativ -DAn: woher? // Ablativ -DAn: odakle?', tr: 'Ayrılma hâli -DAn',
  e: {
    en: `## -den / -dan / -ten / -tan = from, out of

| | after a voiced sound | after f s t k ç ş h p |
|---|---|---|
| e i ö ü | ev**den** | iş**ten**, ofis**ten** |
| a ı o u | okul**dan**, Ankara**'dan** | park**tan**, sokak**tan** |

No buffer consonant: araba**dan**, anne**den**. After a 3rd-person possessive: n (*evi**nden***).

### Uses
- **Origin / starting point**: *Bosna'dan geliyorum.* (I come from Bosnia.) *Evden çıkıyorum.* (I'm leaving the house.)
- **From … to …** with the dative: *Saraybosna'**dan** İstanbul'**a***.
- **Buying somewhere**: *Marketten ekmek alıyorum.* (Turkish thinks "from the shop".)
- **Through / via**: *Köprüden geçiyoruz.* (We cross the bridge.)
- **Verbs**: *korkmak* (be afraid of: *köpekten korkuyorum*), *hoşlanmak* (like), *nefret etmek* (hate).
- **Comparison** (A2): *Ali'den uzun* (taller than Ali).

### Pronouns
benden, senden, ondan, bizden, sizden, onlardan.`,
    de: `## -den / -dan / -ten / -tan = von, aus

| | nach stimmhaftem Laut | nach f s t k ç ş h p |
|---|---|---|
| e i ö ü | ev**den** | iş**ten** |
| a ı o u | okul**dan** | park**tan** |

Kein Bindekonsonant: araba**dan**. Nach Possessiv 3. Person n: *evinden*.

### Gebrauch
- **Herkunft**: *Bosna'dan geliyorum.* *Evden çıkıyorum.*
- **Von … nach …**: *Saraybosna'dan İstanbul'a*.
- **Einkaufen in**: *Marketten ekmek alıyorum.* (wörtlich „vom Markt“)
- **Durch / über**: *Köprüden geçiyoruz.*
- **Verben**: *korkmak* (Angst haben vor), *hoşlanmak* (mögen).
- **Vergleich** (A2): *Ali'den uzun* (größer als Ali).

### Pronomen
benden, senden, ondan, bizden, sizden, onlardan.`,
    bs: `## -den / -dan / -ten / -tan = iz, od, s

| | iza zvučnog glasa | iza f s t k ç ş h p |
|---|---|---|
| e i ö ü | ev**den** | iş**ten** |
| a ı o u | okul**dan** | park**tan** |

Bez umetnutog suglasnika: araba**dan**. Iza posvojnog 3. lica n: *evinden*.

### Upotreba
- **Porijeklo**: *Bosna'dan geliyorum.* (Dolazim iz Bosne.) *Evden çıkıyorum.* (Izlazim iz kuće.)
- **Od … do …**: *Saraybosna'dan İstanbul'a* (iz Sarajeva u Istanbul).
- **Kupovina**: *Marketten ekmek alıyorum.* (Kupujem hljeb u marketu – doslovno „iz marketa“.)
- **Preko**: *Köprüden geçiyoruz.* (Prelazimo preko mosta.)
- **Glagoli**: *korkmak* (bojati se – kao bosanski genitiv: *bojim se psa = köpekten korkuyorum*), *hoşlanmak* (sviđati se).
- **Poređenje** (A2): *Ali'den uzun* (viši od Alije).

### Zamjenice
benden, senden, ondan, bizden, sizden, onlardan.`,
  },
  rules: [
    ['Form // Form // Oblik', 'Two-way harmony + d/t. // Zweifache Harmonie + d/t. // Dvostruka harmonija + d/t.', [
      ['evden, okuldan, işten, parktan', 'from home, from school, from work, from the park // von zu Hause, aus der Schule, von der Arbeit, aus dem Park // iz kuće, iz škole, s posla, iz parka'],
    ]],
    ['From … to … // Von … nach … // Od … do …', '-DAn + -(y)A. // -DAn + -(y)A. // -DAn + -(y)A.', [
      ['Evden okula yürüyorum.', 'I walk from home to school. // Ich gehe von zu Hause zur Schule. // Od kuće do škole idem pješke.'],
    ]],
  ],
  mist: [
    ['Bosna\'da geliyorum.', 'Bosna\'dan geliyorum.', 'Origin → ablative. // Herkunft → Ablativ. // Porijeklo → ablativ.'],
    ['işden', 'işten', 'After ş: -ten. // Nach ş: -ten. // Iza ş: -ten.'],
    ['Köpeği korkuyorum.', 'Köpekten korkuyorum.', 'korkmak takes the ablative. // korkmak + Ablativ. // korkmak + ablativ.'],
  ],
  x: [
    Z('affix_exercise', 'Ofis___ çıkıyorum. Sokak___ geçiyorum. Ev___ dönüyorum.', ['ten :: ten,den,te', 'tan :: tan,dan,ta', 'e :: e,den,de']),
    C('case_selection', 'Uçak ___ geliyor. (Berlin) // aus Berlin // iz Berlina', ['Berlin\'den', 'Berlin\'e', 'Berlin\'de'], 0),
    I('translate_sentence', 'Translate: I\'m coming from work. // Übersetze: Ich komme von der Arbeit. // Prevedi: Dolazim s posla.', 'İşten geliyorum.|Ben işten geliyorum.'),
  ],
  rel: 'dative-case locative-case consonant-assimilation',
};
