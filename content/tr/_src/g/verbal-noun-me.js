const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-verbal-noun-me', level: 'A2', cat: 'verbs',
  t: 'Verbal nouns -mA and -mAk with cases: yüzmeyi seviyorum // Verbalnomen -mA und -mAk mit Fällen: yüzmeyi seviyorum // Glagolske imenice -mA i -mAk s padežima: yüzmeyi seviyorum', tr: 'Ad-fiil -mA ve -mAk',
  e: {
    en: `## Verbs used as nouns

In "I like swimming" the verb *swim* acts as a noun. Turkish does this with **-mA** or **-mAk** – and, like any noun, they take **case endings** required by the main verb.

### sevmek (to like / love) → accusative -mAyI
| | |
|---|---|
| yüz-**me-yi** seviyorum | I like swimming |
| oku-**ma-yı** severim | I like reading |
| dans et-**me-yi** sevmem | I don't like dancing |

-mA + y + accusative -I. **et** → *etmeyi* (no softening: -mA starts with a consonant).

### hoşlanmak, nefret etmek, korkmak, bıkmak → ablative -mAktAn
| | |
|---|---|
| yüz-**mek-ten** hoşlanırım | I enjoy swimming |
| erken kalk-**mak-tan** nefret ediyorum | I hate getting up early |
| uç-**mak-tan** korkuyorum | I'm afraid of flying |

These verbs take the ablative (-DAn) with nouns too: *kediden korkuyorum*.

### tercih etmek → -mAyI tercih ederim
*Evde kalmayı tercih ederim.* – I prefer staying at home.

### istemek → bare -mAk (no case!)
*Yüzmek istiyorum.* – I want to swim. (A1 pattern)

### Summary table
| main verb | form |
|---|---|
| sevmek, tercih etmek, bitirmek, unutmak | **-mAyI** |
| hoşlanmak, nefret etmek, korkmak, vazgeçmek | **-mAktAn** |
| istemek, başlamak (+ -mAyA) | **-mAk** / **-mAyA** |`,
    de: `## Verben als Nomen

Im Deutschen sagt man *Ich schwimme gern*, im Türkischen „Ich liebe das Schwimmen“: Das Verb wird mit **-mA** oder **-mAk** zum Nomen und bekommt den **Fall**, den das Hauptverb verlangt.

### sevmek (mögen, lieben) → Akkusativ -mAyI
*yüz-**me-yi** seviyorum* (ich schwimme gern), *oku-**ma-yı** severim* (ich lese gern), *dans et-**me-yi** sevmem* (ich tanze nicht gern).

### hoşlanmak, nefret etmek, korkmak → Ablativ -mAktAn
*yüz-**mek-ten** hoşlanırım* (ich schwimme gern), *erken kalk-**mak-tan** nefret ediyorum* (ich hasse frühes Aufstehen), *uç-**mak-tan** korkuyorum* (ich habe Angst vorm Fliegen).

Diese Verben verlangen auch bei Nomen den Ablativ: *kediden korkuyorum* (vor der Katze).

### tercih etmek → -mAyI
*Evde kalmayı tercih ederim.* – Ich bleibe lieber zu Hause.

### istemek → -mAk ohne Fall
*Yüzmek istiyorum.* – Ich möchte schwimmen.

| Hauptverb | Form |
|---|---|
| sevmek, tercih etmek, unutmak | **-mAyI** |
| hoşlanmak, nefret etmek, korkmak | **-mAktAn** |
| istemek | **-mAk** |`,
    bs: `## Glagoli kao imenice

U bosanskom kažemo *volim plivati* (infinitiv). Turski kaže „volim plivanje“: glagol s **-mA** ili **-mAk** postaje imenica i dobija **padež** koji traži glavni glagol.

### sevmek (voljeti) → akuzativ -mAyI
*yüz-**me-yi** seviyorum* (volim plivati), *oku-**ma-yı** severim* (volim čitati), *dans et-**me-yi** sevmem* (ne volim plesati).

### hoşlanmak, nefret etmek, korkmak → ablativ -mAktAn
*yüz-**mek-ten** hoşlanırım* (uživam u plivanju), *erken kalk-**mak-tan** nefret ediyorum* (mrzim rano ustajati), *uç-**mak-tan** korkuyorum* (bojim se letenja).

Kao u bosanskom *bojim se* **mačke** (genitiv) – turski koristi ablativ: *kediden korkuyorum*.

### tercih etmek → -mAyI
*Evde kalmayı tercih ederim.* – Radije ostajem kod kuće.

### istemek → -mAk bez padeža
*Yüzmek istiyorum.* – Želim plivati.

| glavni glagol | oblik |
|---|---|
| sevmek, tercih etmek, unutmak | **-mAyI** |
| hoşlanmak, nefret etmek, korkmak | **-mAktAn** |
| istemek | **-mAk** |`,
  },
  rules: [
    ['sevmek + -mAyI // sevmek + -mAyI // sevmek + -mAyI', 'Stem + -mA + y + -I. // Stamm + -mA + y + -I. // Osnova + -mA + y + -I.', [
      ['Kitap okumayı çok severim.', 'I love reading books. // Ich lese sehr gern Bücher. // Jako volim čitati knjige.'],
      ['Yemek yapmayı sevmiyorum.', 'I don\'t like cooking. // Ich koche nicht gern. // Ne volim kuhati.'],
    ]],
    ['-mAktAn with emotion verbs // -mAktAn bei Gefühlsverben // -mAktAn uz glagole osjećanja', 'hoşlanmak, nefret etmek, korkmak, sıkılmak. // hoşlanmak, nefret etmek, korkmak, sıkılmak. // hoşlanmak, nefret etmek, korkmak, sıkılmak.', [
      ['Sırada beklemekten nefret ediyorum.', 'I hate waiting in queues. // Ich hasse es, Schlange zu stehen. // Mrzim čekati u redu.'],
      ['Denizde yüzmekten hoşlanırım.', 'I enjoy swimming in the sea. // Ich schwimme gern im Meer. // Uživam plivati u moru.'],
    ]],
  ],
  mist: [
    ['Yüzmek seviyorum.', 'Yüzmeyi seviyorum.', 'sevmek needs the accusative -mAyI. // sevmek braucht -mAyI. // sevmek traži -mAyI.'],
    ['Uçmayı korkuyorum.', 'Uçmaktan korkuyorum.', 'korkmak needs the ablative. // korkmak braucht den Ablativ. // korkmak traži ablativ.'],
    ['Okumayi seviyorum.', 'Okumayı seviyorum.', 'Harmony: okuma → -yı. // Harmonie: okuma → -yı. // Harmonija: okuma → -yı.'],
    ['Dans edmeyi severim.', 'Dans etmeyi severim.', 'No softening before -mA. // Keine Erweichung vor -mA. // Nema umekšavanja ispred -mA.'],
  ],
  x: [
    Z('affix_exercise', 'Yüz___ seviyorum. · Erken kalk___ nefret ediyorum. · Uç___ korkuyorum.', ['meyi :: meyi,mayı,mekten', 'maktan :: maktan,mayı,makta', 'maktan :: maktan,mayı,mak']),
    C('correct_sentence_selection', 'I like cooking. // Ich koche gern. // Volim kuhati.', ['Yemek yapmayı seviyorum.', 'Yemek yapmak seviyorum.', 'Yemek yapmaktan seviyorum.'], 0),
    I('translate_sentence', 'Translate: I prefer walking. // Übersetze: Ich gehe lieber zu Fuß. // Prevedi: Radije hodam.', 'Yürümeyi tercih ederim.|Yürümeyi tercih ediyorum.|Ben yürümeyi tercih ederim.'),
  ],
  rel: 'infinitive-mek accusative-case ablative-case need-gerek-lazim purpose-mek-icin aorist',
};
