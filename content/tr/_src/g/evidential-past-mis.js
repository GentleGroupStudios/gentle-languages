const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-evidential-past-mis', level: 'A2', cat: 'verbs',
  t: 'Reported past: -mIş (gelmiş – apparently he came) // Berichtete Vergangenheit: -mIş (gelmiş – er ist angeblich gekommen) // Prenesena prošlost: -mIş (gelmiş – navodno je došao)', tr: 'Duyulan geçmiş zaman: -mIş',
  e: {
    en: `## Two past tenses

Turkish has two simple past tenses:
- **-DI** (*geldi*): I saw it / I know it for sure.
- **-mIş** (*gelmiş*): I **heard** it, **read** it, or I **see the result now** but didn't witness the event.

> Ali dün geldi. – Ali came yesterday. (I saw him.)
> Ali dün gelmiş. – Apparently Ali came yesterday. (Someone told me.)

### Form – 4-way vowel harmony: -mış / -miş / -muş / -müş
| | | | |
|---|---|---|---|
| ben | gelmişim | yapmışım | görmüşüm |
| sen | gelmişsin | yapmışsın | görmüşsün |
| o | gelmiş | yapmış | görmüş |
| biz | gelmişiz | yapmışız | görmüşüz |
| siz | gelmişsiniz | yapmışsınız | görmüşsünüz |
| onlar | gelmişler | yapmışlar | görmüşler |

Negative: **-mAmIş** – *gelmemiş, yapmamış*. Question: **mI** + ending – *gelmiş mi? gelmiş misin?*

### When do we use it?
1. **News and gossip:** *Duydun mu? Selin evlenmiş!* – Did you hear? Selin got married!
2. **Surprise / discovering a result:** *Aa, kar yağmış!* – Oh, it has snowed! (you look out of the window)
3. **Stories, tales, jokes:** *Bir varmış, bir yokmuş…* – Once upon a time…; Nasreddin Hoca stories.
4. **Things you did without knowing it** (asleep, as a baby, drunk): *Çok küçükken İstanbul'da yaşamışım.* – Apparently I lived in Istanbul when I was very small.

⚠ For your own conscious experiences use **-DI**: *Dün sinemaya gittim*, not ~~gitmişim~~.`,
    de: `## Zwei Vergangenheitsformen

- **-DI** (*geldi*): Ich habe es selbst erlebt / weiß es sicher.
- **-mIş** (*gelmiş*): Ich habe es **gehört**, **gelesen** oder sehe jetzt nur das **Ergebnis**.

> Ali dün geldi. – Ali kam gestern. (Ich habe ihn gesehen.)
> Ali dün gelmiş. – Ali ist gestern angeblich gekommen. (Man hat es mir erzählt.)

### Bildung – vierfache Vokalharmonie: -mış / -miş / -muş / -müş
*gelmişim, gelmişsin, gelmiş, gelmişiz, gelmişsiniz, gelmişler* · *görmüşüm, yapmışım …*
Verneinung: **-mAmIş** (*gelmemiş*). Frage: *gelmiş mi? gelmiş misin?*

### Gebrauch
1. **Nachrichten, Tratsch:** *Duydun mu? Selin evlenmiş!* – Hast du gehört? Selin hat geheiratet!
2. **Überraschung / Ergebnis entdecken:** *Aa, kar yağmış!* – Oh, es hat geschneit!
3. **Märchen, Witze:** *Bir varmış, bir yokmuş…* – Es war einmal…
4. **Unbewusst Erlebtes** (als Baby, im Schlaf): *Çok küçükken İstanbul'da yaşamışım.*

⚠ Für Selbsterlebtes **-DI**: *Dün sinemaya gittim*, nicht ~~gitmişim~~.`,
    bs: `## Dva prošla vremena

- **-DI** (*geldi*): vidio sam / sigurno znam.
- **-mIş** (*gelmiş*): **čuo** sam, **pročitao**, ili sada vidim samo **rezultat**.

> Ali dün geldi. – Ali je došao jučer. (Vidio sam ga.)
> Ali dün gelmiş. – Ali je navodno došao jučer. (Neko mi je rekao.)

### Tvorba – četverostruka harmonija: -mış / -miş / -muş / -müş
*gelmişim, gelmişsin, gelmiş, gelmişiz, gelmişsiniz, gelmişler* · *görmüşüm, yapmışım …*
Odrično: **-mAmIş** (*gelmemiş*). Pitanje: *gelmiş mi? gelmiş misin?*

### Upotreba
1. **Vijesti, tračevi:** *Duydun mu? Selin evlenmiş!* – Jesi li čuo? Selin se udala!
2. **Iznenađenje / otkriven rezultat:** *Aa, kar yağmış!* – Joj, pao je snijeg!
3. **Bajke, šale:** *Bir varmış, bir yokmuş…* – Bila jednom…
4. **Nesvjesno doživljeno** (kao beba, u snu): *Çok küçükken İstanbul'da yaşamışım.*

⚠ Za lično, svjesno iskustvo **-DI**: *Dün sinemaya gittim*, ne ~~gitmişim~~.`,
  },
  rules: [
    ['-DI vs. -mIş // -DI vs. -mIş // -DI i -mIş', '-DI = witnessed; -mIş = heard, read or inferred from the result. // -DI = selbst erlebt; -mIş = gehört/erschlossen. // -DI = svjedočeno; -mIş = čuto/zaključeno.', [
      ['Komşumuz Almanya\'ya taşınmış.', 'Apparently our neighbour has moved to Germany. // Unser Nachbar ist wohl nach Deutschland gezogen. // Naš komšija se navodno preselio u Njemačku.'],
      ['Aa, telefonum bozulmuş!', 'Oh, my phone has broken! // Oh, mein Handy ist kaputt! // Joj, pokvario mi se telefon!'],
    ]],
    ['Stories // Erzählungen // Priče', '-mIş is the tense of fairy tales and anecdotes. // -mIş ist die Märchenzeit. // -mIş je vrijeme bajki i anegdota.', [
      ['Bir varmış, bir yokmuş, bir köyde yaşlı bir adam varmış.', 'Once upon a time there was an old man in a village. // Es war einmal ein alter Mann in einem Dorf. // Bio jednom u nekom selu jedan starac.'],
    ]],
  ],
  mist: [
    ['Dün markete gitmişim. (normal memory)', 'Dün markete gittim.', 'Use -DI for your own experiences. // -DI für eigene Erlebnisse. // -DI za vlastita iskustva.'],
    ['Ali gelmışler.', 'Ali gelmiş.', 'Harmony: gel → -miş; singular subject. // Harmonie: gel → -miş. // Harmonija: gel → -miş.'],
    ['Görmişsin.', 'Görmüşsün.', 'ö → ü in the suffix. // ö → ü. // ö → ü.'],
  ],
  x: [
    Z('affix_exercise', 'Duydun mu? Emre ev al___! · Aa, yağmur dur___. · Onlar düğüne gel___.', ['mış :: mış,miş,muş', 'muş :: muş,mış,müş', 'memişler :: memişler,madılar,memiş']),
    C('tense_selection', 'You read in the news: "The president visited Sarajevo." // Du liest in der Zeitung … // Pročitao si u novinama…', ['Cumhurbaşkanı Saraybosna\'yı ziyaret etmiş.', 'Cumhurbaşkanı Saraybosna\'yı ziyaret ediyor.', 'Cumhurbaşkanı Saraybosna\'yı ziyaret etmeli.'], 0),
    I('sentence_transformation', 'Report it as hearsay: Kemal sınavı geçti. → … // Als Gehörtes wiedergeben. // Prenesi kao čuveno.', 'Kemal sınavı geçmiş.'),
  ],
  rel: 'past-tense-di past-continuous indefinite-pronouns',
};
