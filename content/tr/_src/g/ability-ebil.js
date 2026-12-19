const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-ability-ebil', level: 'A2', cat: 'verbs',
  t: 'Can and can\'t: -(y)Abil- and -(y)AmA- // Können und nicht können: -(y)Abil- und -(y)AmA- // Moći i ne moći: -(y)Abil- i -(y)AmA-', tr: 'Yeterlilik fiili',
  e: {
    en: `## "Can" is a suffix

**-(y)Abil-** (two-way harmony: *-abil / -ebil*; *y* after a vowel) goes between the stem and the tense:

| | |
|---|---|
| yüz-**ebil**-ir-im | I can swim (in general) – aorist |
| yüz-**ebil**-iyor-um | I can swim (now / these days) |
| yüz-**ebil**-di-m | I could / I managed to swim |
| oku-**yabil**-ir-im | I can read |

The most common form is the **aorist**: *yapabilirim, yapabilirsin, yapabilir, yapabiliriz, yapabilirsiniz, yapabilirler*.

### Can't: -(y)AmA-
The negative is **not** *-ebilme-*; it is a short **-(y)AmA-**:

| positive | negative |
|---|---|
| yapabilirim | yap**am**am – I can't |
| gelebilirsin | gel**eme**zsin – you can't come |
| okuyabiliyorum | oku**yamı**yorum – I can't read (now) |
| bulabildim | bul**ama**dım – I couldn't find |

Aorist negative: *-AmAm, -AmAzsIn, -AmAz, -AmAyIz, -AmAzsInIz, -AmAzlAr*.

### Questions
*Yüzebilir misin?* (Can you swim?) – *Gelemez misin?* (Can't you come?)

### Three meanings
1. **Ability**: *Üç dil konuşabilirim.*
2. **Permission / requests**: *Girebilir miyim?* (May I come in?) *Yardım edebilir misiniz?*
3. **Possibility**: *Yarın yağmur yağabilir.* (It may rain tomorrow.)`,
    de: `## „Können“ ist eine Endung

**-(y)Abil-** (zweifache Harmonie: *-abil / -ebil*; *y* nach Vokal) steht zwischen Stamm und Zeit:

*yüz-**ebil**-ir-im* (ich kann schwimmen), *yüz-**ebil**-iyor-um* (ich kann jetzt schwimmen), *yüz-**ebil**-di-m* (ich konnte schwimmen), *oku-**yabil**-ir-im* (ich kann lesen).

Am häufigsten mit Aorist: *yapabilirim, yapabilirsin, yapabilir, yapabiliriz, yapabilirsiniz, yapabilirler*.

### Nicht können: -(y)AmA-
Die Verneinung ist **nicht** *-ebilme-*, sondern kurz **-(y)AmA-**:
*yapamam* (ich kann nicht), *gelemezsin* (du kannst nicht kommen), *okuyamıyorum* (ich kann gerade nicht lesen), *bulamadım* (ich konnte nicht finden).

### Fragen
*Yüzebilir misin?* – *Gelemez misin?*

### Drei Bedeutungen
1. **Fähigkeit**: *Üç dil konuşabilirim.*
2. **Erlaubnis / Bitte**: *Girebilir miyim?* (Darf ich reinkommen?)
3. **Möglichkeit**: *Yarın yağmur yağabilir.* (Morgen kann es regnen.)`,
    bs: `## „Moći“ je nastavak

**-(y)Abil-** (dvostruka harmonija: *-abil / -ebil*; *y* iza vokala) stoji između osnove i vremena:

*yüz-**ebil**-ir-im* (mogu plivati), *yüz-**ebil**-iyor-um* (mogu sada plivati), *yüz-**ebil**-di-m* (mogao sam / uspio sam plivati), *oku-**yabil**-ir-im* (mogu čitati).

Najčešće uz aorist: *yapabilirim, yapabilirsin, yapabilir, yapabiliriz, yapabilirsiniz, yapabilirler*.

### Ne moći: -(y)AmA-
Odrični oblik **nije** *-ebilme-*, nego kratko **-(y)AmA-**:
*yapamam* (ne mogu), *gelemezsin* (ne možeš doći), *okuyamıyorum* (ne mogu sada čitati), *bulamadım* (nisam mogao naći).

### Pitanja
*Yüzebilir misin?* (Znaš li plivati? / Možeš li plivati?) – *Gelemez misin?*

### Tri značenja
1. **Sposobnost**: *Üç dil konuşabilirim.* (Znam tri jezika.)
2. **Dozvola / molba**: *Girebilir miyim?* (Mogu li ući?)
3. **Mogućnost**: *Yarın yağmur yağabilir.* (Sutra bi mogla padati kiša.)

Bosanski razlikuje *znati* (plivati) i *moći*; turski za oboje koristi -(y)Abil-.`,
  },
  rules: [
    ['-(y)Abil- + tense // -(y)Abil- + Zeit // -(y)Abil- + vrijeme', 'Mostly with the aorist. // Meist mit Aorist. // Najčešće s aoristom.', [
      ['Biraz Türkçe konuşabilirim.', 'I can speak a little Turkish. // Ich kann ein bisschen Türkisch. // Znam malo turski.'],
      ['Sonunda anahtarımı bulabildim.', 'In the end I managed to find my key. // Endlich konnte ich meinen Schlüssel finden. // Napokon sam uspio naći ključ.'],
    ]],
    ['-(y)AmA- = can\'t // -(y)AmA- = nicht können // -(y)AmA- = ne moći', 'Replaces -(y)Abil- in the negative. // Ersetzt -(y)Abil- in der Verneinung. // Zamjenjuje -(y)Abil- u odričnom obliku.', [
      ['Bugün gelemem, hastayım.', 'I can\'t come today, I\'m ill. // Ich kann heute nicht kommen, ich bin krank. // Danas ne mogu doći, bolestan sam.'],
      ['Dün gece uyuyamadım.', 'I couldn\'t sleep last night. // Ich konnte letzte Nacht nicht schlafen. // Sinoć nisam mogao spavati.'],
    ]],
  ],
  mist: [
    ['Yüzebilmem.', 'Yüzemem.', 'Negative = -(y)AmA-. // Verneinung = -(y)AmA-. // Odrično = -(y)AmA-.'],
    ['Okuabilirim.', 'Okuyabilirim.', 'y after a vowel. // y nach Vokal. // y iza vokala.'],
    ['Gelabilirim.', 'Gelebilirim.', 'Harmony: e → -ebil. // Harmonie: e → -ebil. // Harmonija: e → -ebil.'],
    ['Yapabilirim değil.', 'Yapamam.', 'No değil with verbs. // Kein değil bei Verben. // Nema değil uz glagole.'],
  ],
  x: [
    Z('affix_exercise', 'yüz___irim · oku___irim · yap___m (can\'t)', ['ebil :: ebil,abil,yebil', 'yabil :: yabil,abil,yebil', 'ama :: ama,eme,abilme']),
    M('word_matching', [['yapabilirim', 'yapamam'], ['gelebilirim', 'gelemem'], ['okuyabilirim', 'okuyamam'], ['görebilirim', 'göremem']], { i: 'Match can / can\'t. // Ordne können / nicht können zu. // Spoji mogu / ne mogu.' }),
    I('translate_sentence', 'Translate: Can I come in? // Übersetze: Darf ich reinkommen? // Prevedi: Mogu li ući?', 'Girebilir miyim?|İçeri girebilir miyim?|Gelebilir miyim?'),
  ],
  rel: 'aorist polite-requests verb-negation-me suggestions-invitations',
};
