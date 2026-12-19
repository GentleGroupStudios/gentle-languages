const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-possibility-ebilir', level: 'B1', cat: 'verbs',
  t: 'Possibility: -(y)Abilir, olabilir, -mAyAbilir, -mIş olabilir // Möglichkeit: -(y)Abilir, olabilir, -mAyAbilir // Mogućnost: -(y)Abilir, olabilir, -mAyAbilir', tr: 'olasılık bildiren -(y)Abilir',
  e: {
    en: `## -(y)Abilir: "can" and "may / might"

You already know **-(y)Abil** for ability: *Türkçe konuşabilirim* – I can speak Turkish. In the aorist (**-(y)Abilir**) it also expresses **possibility**:

| sentence | meaning |
|---|---|
| Yarın yağmur yağ**abilir**. | It may rain tomorrow. |
| Trafik ol**abilir**, erken çıkalım. | There might be traffic, let's leave early. |
| Bu doğru ol**abilir**. | This could be true. |
| Ali evde ol**abilir**. | Ali might be at home. |

### olabilir – "could be"
*olabilir* alone is a very common answer: *– Kapıdaki kim? – Kargocu olabilir.* (– Who's at the door? – It could be the courier.)
Questions: *Nerede olabilir?* (Where can she be?) *Kim olabilir?* *Ne olabilir?*

### Negative: two different meanings!
| form | meaning |
|---|---|
| gel**emez** (-(y)AmAz) | **can't** come / it's impossible that he comes |
| gel**meyebilir** (-mAyAbilir) | **might not** come |
*Toplantıya gelmeyebilir, çok meşgul.* – He might not come to the meeting, he's very busy.
*Bu doğru olamaz!* – This can't be true!

### Past possibility: -mIş olabilir
*Anahtarı arabada unutmuş olabilirim.* – I might have left the key in the car.
*Mesajı görmemiş olabilir.* – She might not have seen the message.

### Compare with -DIr
*Evdedir* (I'm fairly sure: probably) – *Evde olabilir* (it's possible: might be) – *Evde olamaz* (impossible).`,
    de: `## -(y)Abilir: „können“ und „vielleicht / es kann sein“

**-(y)Abilir** drückt neben Fähigkeit auch **Möglichkeit** aus: *Yarın yağmur yağabilir.* – Morgen kann es regnen. *Ali evde olabilir.* – Ali könnte zu Hause sein.
- **olabilir** allein = „kann sein“: *Kargocu olabilir.* Fragen: *Nerede olabilir? Kim olabilir?*
- Verneinung: **-(y)AmAz** = kann nicht / unmöglich (*Bu doğru olamaz!*), **-mAyAbilir** = vielleicht nicht (*Gelmeyebilir.* – Er kommt vielleicht nicht).
- Vergangenheit: **-mIş olabilir** = könnte … haben: *Anahtarı arabada unutmuş olabilirim.*
- Vergleich: *Evdedir* (wohl) – *Evde olabilir* (möglich) – *Evde olamaz* (unmöglich).`,
    bs: `## -(y)Abilir: „moći“ i „možda / moguće je“

**-(y)Abilir** osim sposobnosti izražava i **mogućnost**: *Yarın yağmur yağabilir.* – Sutra može padati kiša. *Ali evde olabilir.* – Ali je možda kod kuće.
- **olabilir** samo = „moguće je“: *Kargocu olabilir.* Pitanja: *Nerede olabilir? Kim olabilir?*
- Negacija: **-(y)AmAz** = ne može / nemoguće (*Bu doğru olamaz!*), **-mAyAbilir** = možda neće (*Gelmeyebilir.* – Možda neće doći).
- Prošlost: **-mIş olabilir** = možda je …: *Anahtarı arabada unutmuş olabilirim.*
- Poređenje: *Evdedir* (vjerovatno) – *Evde olabilir* (moguće) – *Evde olamaz* (nemoguće).`,
  },
  rules: [
    ['-(y)Abilir = may, might // kann sein // može biti', 'yağabilir, olabilir, gecikebilir', [
      ['Uçak hava yüzünden gecikebilir.', 'The plane may be delayed because of the weather. // Der Flug kann sich wegen des Wetters verspäten. // Avion može kasniti zbog vremena.'],
    ]],
    ['-mAyAbilir vs. -(y)AmAz // vielleicht nicht vs. kann nicht // možda neće vs. ne može', 'gelmeyebilir ≠ gelemez', [
      ['Bu akşam gelmeyebilirim, işim var.', 'I might not come this evening, I have work. // Ich komme heute Abend vielleicht nicht. // Možda večeras neću doći, imam posla.'],
      ['Bu kadar ucuz olamaz, bir sorun var.', 'It can\'t be this cheap; there\'s a problem. // So billig kann es nicht sein, da stimmt was nicht. // Ne može biti ovoliko jeftino, nešto nije u redu.'],
    ]],
    ['-mIş olabilir = might have // könnte … haben // možda je', 'unutmuş olabilir, görmemiş olabilir', [
      ['Cüzdanımı otobüste düşürmüş olabilirim.', 'I might have dropped my wallet on the bus. // Ich könnte meinen Geldbeutel im Bus verloren haben. // Možda sam ispustio novčanik u autobusu.'],
    ]],
  ],
  mist: [
    ['Gelemeyebilir. (= he might not come)', 'Gelmeyebilir.', '"might not" = -mAyAbilir. // „vielleicht nicht“ = -mAyAbilir. // „možda neće“ = -mAyAbilir.'],
    ['Bu doğru olmayabilir! (= it can\'t be true)', 'Bu doğru olamaz!', '"can\'t be" = olamaz. // „kann nicht sein“ = olamaz. // „ne može biti“ = olamaz.'],
    ['Unutabilirdi. (= might have forgotten)', 'Unutmuş olabilir.', 'Past possibility: -mIş olabilir. // Vergangene Möglichkeit: -mIş olabilir. // Prošla mogućnost: -mIş olabilir.'],
  ],
  x: [
    C('correct_sentence_selection', 'Which means "She might not come"? // Welcher Satz bedeutet „Sie kommt vielleicht nicht“? // Koja rečenica znači „Možda neće doći“?', ['Gelmeyebilir.', 'Gelemez.', 'Gelmez.'], 0),
    Z('verb_conjugation', 'Yarın kar (yağmak) ___ , sıkı giyin. · Anahtarı evde (unutmak) ___ olabilirim.', ['yağabilir :: yağabilir,yağamaz,yağdı', 'unutmuş :: unutmuş,unutacak,unutur']),
    I('sentence_transformation', 'Express possibility: Belki geç kalırım. → // Drücke Möglichkeit aus. // Izrazi mogućnost.', 'Geç kalabilirim.'),
    M('word_matching', [['Evdedir.', 'probably at home // wohl zu Hause // vjerovatno kod kuće'], ['Evde olabilir.', 'might be at home // könnte zu Hause sein // možda je kod kuće'], ['Evde olamaz.', 'can\'t be at home // kann nicht zu Hause sein // ne može biti kod kuće'], ['Evde olmayabilir.', 'might not be at home // vielleicht nicht zu Hause // možda nije kod kuće']]),
  ],
  rel: 'ability-ebil supposition-dir aorist',
};
