const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-conjunction-de-da', level: 'A2', cat: 'conjunctions',
  t: 'de/da: too, also, either – Ben de! // de/da: auch, ebenfalls – Ben de! // de/da: i, također – Ben de!', tr: 'Bağlaç olan de/da',
  e: {
    en: `## de / da = "too, also" (and "either" in negatives)

**de/da** is a separate word placed **after** the word it refers to:

- *Ben **de** çay istiyorum.* – I want tea too. (me too)
- *Ben çay **da** istiyorum.* – I want tea as well. (tea too)
- *Ben **de** gitmedim.* – I didn't go either.

### Two-way harmony – but never t
de after e i ö ü, da after a ı o u: *sen de, biz de, Ali de, kahve de, çay da, okul da*. It **never** becomes *te/ta* – unlike the locative suffix (*kitapta*).

### Write it separately!
| | meaning |
|---|---|
| **ben de** | me too |
| **bende** | on me / I have (locative) |
| **okul da** | the school too |
| **okulda** | at school |

A good test: if you can remove it and the sentence still makes sense, it is the separate **de**.

### de … de = both … and
*Ali **de** Ayşe **de** geldi.* – Both Ali and Ayşe came.

### Useful short replies
*Ben de!* (Me too!) – *Sen de mi?* (You too?) – *Ben de öyle düşünüyorum.* (I think so too.)

In negatives "me neither" is also *Ben de*: *– Ben kahve içmiyorum. – **Ben de** (içmiyorum).*`,
    de: `## de / da = „auch“ (verneint: „auch nicht“)

**de/da** ist ein eigenes Wort und steht **nach** dem Wort, auf das es sich bezieht:

- *Ben **de** çay istiyorum.* – Ich möchte auch Tee. (ich auch)
- *Ben çay **da** istiyorum.* – Ich möchte auch Tee. (auch Tee)
- *Ben **de** gitmedim.* – Ich bin auch nicht gegangen.

### Zweifache Harmonie – aber nie t
de nach e i ö ü, da nach a ı o u: *sen de, çay da, okul da*. **Nie** *te/ta* – anders als der Lokativ (*kitapta*).

### Getrennt schreiben!
| | Bedeutung |
|---|---|
| **ben de** | ich auch |
| **bende** | bei mir / ich habe |
| **okul da** | auch die Schule |
| **okulda** | in der Schule |

Test: Lässt sich das Wort weglassen und der Satz bleibt sinnvoll, ist es das getrennte **de**.

### de … de = sowohl … als auch
*Ali **de** Ayşe **de** geldi.*

### Kurze Antworten
*Ben de!* (Ich auch!) – *Sen de mi?* (Du auch?) – verneint ebenfalls *Ben de* = ich auch nicht.`,
    bs: `## de / da = „i, također“ (u odričnim rečenicama: „ni“)

**de/da** je posebna riječ i stoji **iza** riječi na koju se odnosi:

- *Ben **de** çay istiyorum.* – I ja želim čaj.
- *Ben çay **da** istiyorum.* – Želim i čaj.
- *Ben **de** gitmedim.* – Ni ja nisam otišao.

Primijetite: u bosanskom „i“ stoji **ispred** riječi (*i ja*), a u turskom **iza** (*ben de*).

### Dvostruka harmonija – ali nikad t
de iza e i ö ü, da iza a ı o u: *sen de, çay da, okul da*. **Nikad** *te/ta* – za razliku od lokativa (*kitapta*).

### Piše se odvojeno!
| | značenje |
|---|---|
| **ben de** | i ja |
| **bende** | kod mene / imam |
| **okul da** | i škola |
| **okulda** | u školi |

Test: ako riječ možeš izbaciti, a rečenica i dalje ima smisla, to je odvojeno **de**.

### de … de = i … i
*Ali **de** Ayşe **de** geldi.* – Došli su i Ali i Ayşe.

### Kratki odgovori
*Ben de!* (I ja!) – *Sen de mi?* (I ti?) – u odričnim: *Ben de* = ni ja.`,
  },
  rules: [
    ['Position // Stellung // Položaj', 'de/da follows the word it highlights. // de/da folgt dem betonten Wort. // de/da slijedi naglašenu riječ.', [
      ['Annem de geldi.', 'My mother came too. // Meine Mutter kam auch. // Došla je i mama.'],
      ['Annem pasta da getirdi.', 'My mother brought cake as well. // Meine Mutter hat auch Kuchen mitgebracht. // Mama je donijela i tortu.'],
    ]],
    ['de … de // de … de // de … de', 'both … and // sowohl … als auch // i … i', [
      ['Kızım da oğlum da öğrenci.', 'Both my daughter and my son are students. // Sowohl meine Tochter als auch mein Sohn sind Studenten. // I kćerka i sin su mi studenti.'],
    ]],
  ],
  mist: [
    ['Bende gidiyorum.', 'Ben de gidiyorum.', 'Separate word = too. bende = on me. // Getrennt = auch. bende = bei mir. // Odvojeno = i. bende = kod mene.'],
    ['Kitap ta istiyorum.', 'Kitap da istiyorum.', 'The particle never becomes ta/te. // Die Partikel wird nie zu ta/te. // Čestica nikad ne postaje ta/te.'],
    ['De ben geldim.', 'Ben de geldim.', 'de comes after the word. // de steht nach dem Wort. // de dolazi iza riječi.'],
  ],
  x: [
    Z('fill_blank', 'Ben çay içiyorum. – Ben ___! · Kahve ___ var mı?', ['de :: de,da,te', 'de :: de,da,te'], 'I\'m drinking tea. – Me too! · Is there coffee too? // Ich trinke Tee. – Ich auch! · Gibt es auch Kaffee? // Pijem čaj. – I ja! · Ima li i kafe?'),
    C('correct_sentence_selection', 'Which sentence means "I have a pen"? // Welcher Satz bedeutet „Ich habe einen Stift“? // Koja rečenica znači „Imam olovku“?', ['Bende kalem var.', 'Ben de kalem var.', 'Ben da kalem var.'], 0),
    I('translate_sentence', 'Translate: Both Ali and Ayşe came. // Übersetze: Sowohl Ali als auch Ayşe sind gekommen. // Prevedi: Došli su i Ali i Ayşe.', 'Ali de Ayşe de geldi.|Ali de Ayşe de geldiler.'),
  ],
  rel: 'conjunctions-basic locative-case vowel-harmony-two-way',
};
