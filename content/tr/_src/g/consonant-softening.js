const { C, Z, K } = require('../h');
module.exports = {
  id: 'tr-g-consonant-softening', cat: 'phonology',
  t: 'Softening: kitap → kitabı // Erweichung: kitap → kitabı // Omekšavanje: kitap → kitabı', tr: 'Ünsüz yumuşaması',
  e: {
    en: `## p ç t k → b c d ğ before a vowel

| ending | + vowel | example |
|---|---|---|
| p → **b** | kitap → kita**b**ı | dolap → dola**b**ım |
| ç → **c** | ağaç → ağa**c**ı | ilaç → ila**c**ı |
| t → **d** | yoğurt → yoğur**d**u | kanat → kana**d**ı |
| k → **ğ** | ekmek → ekme**ğ**i | çocuk → çocu**ğ**um |
| nk → **ng** | renk → ren**g**i | |

It happens when a **vowel-initial suffix** is added: accusative -(y)I, possessive -Im/-I, dative -(y)A, -Iyor etc. Consonant-initial suffixes don't trigger it: kitap**ta**, kitap**lar**.

### Who softens?
- Most words of **two or more syllables**: kitap, ekmek, çocuk, ağaç.
- Most **one-syllable** words don't: süt → süt**ü**, top → top**u**, at → at**ı**, saç → saç**ı**. Exceptions exist: renk → rengi, kap → kabı.
- Some longer words don't either (often loanwords): saat → saat**i**, bisiklet → bisiklet**i**, millet → millet**i**.
- **Names** keep their spelling: *Mehmet'i, Burak'ı* (pronunciation may soften).

### Verbs
Some verb stems in -t soften too: git → **gid**iyorum, et → **ed**iyorum.

The dictionary always shows the softened form: *kitap (-bı)*.`,
    de: `## p ç t k → b c d ğ vor Vokal

| Ende | + Vokal | Beispiel |
|---|---|---|
| p → **b** | kitap → kita**b**ı | |
| ç → **c** | ağaç → ağa**c**ı | |
| t → **d** | yoğurt → yoğur**d**u | |
| k → **ğ** | ekmek → ekme**ğ**i | |
| nk → **ng** | renk → ren**g**i | |

Nur vor **vokalisch anlautenden Endungen** (Akkusativ, Possessiv, Dativ, -Iyor). Nicht vor Konsonant: kitap**ta**, kitap**lar**.

### Wer erweicht?
- Meist **mehrsilbige** Wörter.
- **Einsilbige** meist nicht: sütü, topu, saçı (Ausnahmen: rengi).
- Manche Lehnwörter nicht: saati, bisikleti.
- **Namen** behalten die Schreibung: *Mehmet'i*.

### Verben
git → **gid**iyorum, et → **ed**iyorum.

Im Wörterbuch steht die erweichte Form dabei: *kitap (-bı)*.`,
    bs: `## p ç t k → b c d ğ ispred vokala

| kraj | + vokal | primjer |
|---|---|---|
| p → **b** | kitap → kita**b**ı | |
| ç → **c** | ağaç → ağa**c**ı | |
| t → **d** | yoğurt → yoğur**d**u | |
| k → **ğ** | ekmek → ekme**ğ**i | |
| nk → **ng** | renk → ren**g**i | |

Samo ispred **nastavaka koji počinju vokalom** (akuzativ, posvojni, dativ, -Iyor). Ne ispred suglasnika: kitap**ta**, kitap**lar**.

### Ko omekšava?
- Uglavnom **višesložne** riječi.
- **Jednosložne** uglavnom ne: sütü, topu, saçı (izuzeci: rengi).
- Neke posuđenice ne: saati, bisikleti.
- **Imena** zadržavaju pisanje: *Mehmet'i*.

### Glagoli
git → **gid**iyorum, et → **ed**iyorum.

U rječniku stoji omekšani oblik: *kitap (-bı)*.`,
  },
  rules: [
    ['Before a vowel // Vor Vokal // Ispred vokala', 'p→b, ç→c, t→d, k→ğ in longer words. // In mehrsilbigen Wörtern. // U višesložnim riječima.', [
      ['kitabım, ağacı, yoğurdu, çocuğu', 'my book, its tree, his yoghurt, her child // mein Buch, sein Baum, sein Joghurt, ihr Kind // moja knjiga, njegovo drvo, njegov jogurt, njeno dijete'],
    ]],
    ['No softening // Keine Erweichung // Bez omekšavanja', 'One syllable, some loanwords, names, before consonants. // Einsilbig, Lehnwörter, Namen, vor Konsonant. // Jednosložne, neke posuđenice, imena, ispred suglasnika.', [
      ['sütü, saati, Mehmet\'i, kitapta', 'the milk, the hour, Mehmet, in the book // die Milch, die Stunde, Mehmet, im Buch // mlijeko, sat, Mehmeta, u knjizi'],
    ]],
  ],
  mist: [
    ['kitapı', 'kitabı', 'p → b before a vowel. // p → b vor Vokal. // p → b ispred vokala.'],
    ['kitablar', 'kitaplar', 'No softening before a consonant. // Keine Erweichung vor Konsonant. // Nema omekšavanja ispred suglasnika.'],
    ['südü', 'sütü', 'One syllable → no softening. // Einsilbig → keine Erweichung. // Jednosložno → bez omekšavanja.'],
  ],
  x: [
    Z('affix_exercise', 'çocuk + um → ___ · ağaç + ı → ___ · kitap + ta → ___', ['çocuğum :: çocuğum,çocukum,çocugum', 'ağacı :: ağacı,ağaçı,ağağı', 'kitapta :: kitapta,kitabta,kitabda']),
    K('word_categorization', [['softens // erweicht // omekšava', ['ekmek', 'kitap', 'ağaç']], ['does not // erweicht nicht // ne omekšava', ['süt', 'saat', 'saç']]]),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Rengi mavi.', 'Renki mavi.', 'Renği mavi.'], 0),
  ],
  rel: 'accusative-case possessive-suffixes consonant-assimilation dative-case',
};
