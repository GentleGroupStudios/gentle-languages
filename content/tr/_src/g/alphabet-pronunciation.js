const { C, Z, I, K, M, P } = require('../h');
module.exports = {
  id: 'tr-g-alphabet-pronunciation', cat: 'phonology',
  t: 'The Turkish alphabet and pronunciation // Das türkische Alphabet und die Aussprache // Tursko pismo i izgovor', tr: 'Türk alfabesi ve söyleyiş',
  e: {
    en: `## 29 letters, one sound each

Turkish has used a Latin alphabet since 1928. Each letter stands for **one sound**, and every letter is pronounced – there are no silent letters and no letter combinations like English "sh" or "th".

**A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z**

There is no q, w or x (taksi, not "taxi").

### Letters that sound different from English
| Letter | Sound | Example |
|---|---|---|
| c | j in *jam* | cami (mosque) |
| ç | ch in *church* | çay (tea) |
| ş | sh in *ship* | şeker (sugar) |
| j | s in *measure* | jeton (token) |
| y | y in *yes* | yol (road) |
| ğ | silent – lengthens the vowel before it | dağ "daa" (mountain) |
| ı | dotless i: a short "uh", lips spread | kız (girl) |
| ö | like *e* with rounded lips (German ö) | göl (lake) |
| ü | like *ee* with rounded lips (German ü) | üzüm (grapes) |
| r | tapped, like Spanish r | araba |
| h | always pronounced | merhaba |

### Two i's
**i** (with dot) and **ı** (without dot) are different letters and change meaning: *kız* (girl) – *kir* (dirt). Capitals keep the difference: i → **İ**, ı → **I** (İstanbul, Iğdır). Never write "Istanbul" in Turkish.

### Vowels
Turkish has eight short, clear vowels: a e ı i o ö u ü. Don't turn them into English diphthongs: *otel* is "o-tel", not "oh-tel".

### Stress
Stress is light and usually on the last syllable (*araBA, kitapLAR*). Many place names and some words are exceptions (*İSTanbul, ANkara*).`,
    de: `## 29 Buchstaben, je ein Laut

Seit 1928 schreibt man Türkisch mit lateinischen Buchstaben. Jeder Buchstabe steht für **einen Laut**, und jeder wird gesprochen – es gibt keine stummen Buchstaben und keine Kombinationen wie „sch“ oder „ch“.

**A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z**

Es gibt kein q, w, x (taksi statt „Taxi“). ö und ü kennst du schon.

### Buchstaben, die anders klingen als im Deutschen
| Buchstabe | Laut | Beispiel |
|---|---|---|
| c | „dsch“ wie in *Dschungel* | cami (Moschee) |
| ç | „tsch“ | çay (Tee) |
| ş | „sch“ | şeker (Zucker) |
| j | „j“ wie in *Journal* | jeton (Münze, Token) |
| y | deutsches **j** | yol (Weg) |
| z | stimmhaftes s wie in *Sonne* | deniz (Meer) |
| s | immer stimmloses s (ß) | su (Wasser) |
| v | weiches w | ev (Haus) |
| ğ | stumm – dehnt den Vokal davor | dağ „daa“ (Berg) |
| ı | punktloses i: dumpfer Laut, Lippen nicht gerundet | kız (Mädchen) |
| h | wird immer gesprochen, auch am Wortende | merhaba, sabah |

### Zwei i
**i** (mit Punkt) und **ı** (ohne Punkt) sind verschiedene Buchstaben: *kız* (Mädchen) – *kir* (Schmutz). Auch groß: i → **İ**, ı → **I** (İstanbul, Iğdır).

### Vokale
Alle acht Vokale sind kurz und klar. Deutsche Sprecher dehnen gern Vokale (*„Hoootel“*) – im Türkischen bleibt *otel* kurz.

### Betonung
Meist leicht auf der letzten Silbe (*araBA*). Ortsnamen sind oft Ausnahmen (*İSTanbul, ANkara*).`,
    bs: `## 29 slova, svako jedan glas

Turski se od 1928. piše latinicom. Kao u bosanskom vrijedi **„piši kao što govoriš“**: svako slovo ima jedan glas i svako se izgovara.

**A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z**

Nema q, w, x. Mnoga slova su vam poznata, ali pazite na ova:

| tursko | bosansko | primjer |
|---|---|---|
| c | **dž** | cami (džamija), ceviz (orah) |
| ç | **č** | çay (čaj) |
| ş | **š** | şeker (šećer) |
| j | **ž** | jeton (žeton) |
| y | **j** | yol (put) |
| ğ | ne čita se – produžava prethodni vokal | dağ „daa“ (planina) |
| ı | i bez tačke: mutan glas, usne raširene | kız (djevojčica) |
| ö | e sa zaokruženim usnama (njemačko ö) | göl (jezero) |
| ü | i sa zaokruženim usnama (njemačko ü) | üzüm (grožđe) |
| h | uvijek se izgovara | merhaba |

Turski nema glasove ć, đ, lj, nj kao posebna slova. Bosansko c (kao u *cvijet*) ne postoji – tursko **c** je uvijek *dž*!

### Dva slova i
**i** (s tačkom) i **ı** (bez tačke) su različita slova: *kız* (djevojčica) – *kir* (prljavština). I velika slova se razlikuju: i → **İ**, ı → **I** (İstanbul, Iğdır).

### Naglasak
Obično lagano na posljednjem slogu (*araBA*), za razliku od bosanskog. Imena mjesta su često izuzeci (*İSTanbul, ANkara*).`,
  },
  rules: [
    ['One letter = one sound // Ein Buchstabe = ein Laut // Jedno slovo = jedan glas', 'Read every letter, always with the same value. No silent letters, no digraphs. // Jeder Buchstabe wird gelesen, immer mit demselben Wert. Keine stummen Buchstaben, keine Buchstabenkombinationen. // Čita se svako slovo, uvijek isto. Nema nijemih slova ni dvoslova.', [
      ['merhaba – mer-ha-ba', 'hello // hallo // zdravo'],
      ['otel – o-tel', 'hotel // Hotel // hotel'],
    ]],
    ['c, ç, ş, j, y // c, ç, ş, j, y // c, ç, ş, j, y', 'c = j (jam) / dsch / dž; ç = ch / tsch / č; ş = sh / sch / š; j = s in measure / j in Journal / ž; y = y / j / j. // c = j (jam) / dsch / dž; ç = ch / tsch / č; ş = sh / sch / š; j = s in measure / j in Journal / ž; y = y / j / j. // c = dž; ç = č; ş = š; j = ž; y = j.', [
      ['cami, çay, şeker, yol', 'mosque, tea, sugar, road // Moschee, Tee, Zucker, Weg // džamija, čaj, šećer, put'],
    ]],
    ['ğ – the soft g // ğ – das weiche g // ğ – meko g', 'ğ never starts a word and is never pronounced as g. After a back vowel it lengthens it (dağ = daa); between front vowels it sounds like a light y (değil = deyil). // ğ steht nie am Wortanfang und klingt nie wie g. Nach hinteren Vokalen dehnt es (dağ = daa), zwischen vorderen klingt es wie ein leichtes j (değil = dejil). // ğ nikad ne počinje riječ i ne izgovara se kao g. Iza zadnjih vokala produžava (dağ = daa), između prednjih zvuči kao lagano j (değil = dejil).', [
      ['dağ, ağaç, değil', 'mountain, tree, not // Berg, Baum, nicht // planina, drvo, nije'],
    ]],
    ['ı and i, I and İ // ı und i, I und İ // ı i i, I i İ', 'Dotless ı and dotted i are separate letters with their own capitals: ı/I and i/İ. // Punktloses ı und i mit Punkt sind eigene Buchstaben mit eigenen Großbuchstaben: ı/I und i/İ. // ı bez tačke i i s tačkom su posebna slova s vlastitim velikim slovima: ı/I i i/İ.', [
      ['kız – kir', 'girl – dirt // Mädchen – Schmutz // djevojčica – prljavština'],
      ['İstanbul, Iğdır', 'Istanbul, Iğdır // Istanbul, Iğdır // Istanbul, Iğdır'],
    ]],
  ],
  mist: [
    ['Istanbul', 'İstanbul', 'Turkish keeps the dot on the capital İ. // Im Türkischen behält das große İ seinen Punkt. // U turskom veliko İ zadržava tačku.'],
    ['kiz', 'kız', 'kız (girl) has dotless ı; i and ı are different letters, not decoration. // kız (Mädchen) hat ein punktloses ı; das ist keine Verzierung. // kız (djevojčica) ima ı bez tačke; to nije ukras nego drugo slovo.'],
    ['cay', 'çay', 'Without the cedilla c reads as "j/dž": cay would sound like "jay". // Ohne Häkchen liest man c als „dsch“. // Bez kvačice c se čita kao dž: „džaj“.'],
    ['dag (pronounced "dag")', 'dağ ("daa")', 'ğ is silent and lengthens the vowel. // ğ ist stumm und dehnt den Vokal. // ğ se ne čita, produžava vokal.'],
  ],
  x: [
    M('word_matching', [['c', 'cami'], ['ç', 'çay'], ['ş', 'şeker'], ['y', 'yol'], ['ğ', 'dağ']], { i: 'Match each letter with an example word. // Ordne jedem Buchstaben ein Beispielwort zu. // Spoji svako slovo s primjerom.' }),
    C('correct_sentence_selection', 'Which spelling is correct? // Welche Schreibung ist richtig? // Koje je pisanje tačno?', ['İzmir', 'Izmir', 'izmir'], 0),
    P('pronunciation', { t: 'çay, şeker, cami, dağ, kız' }),
  ],
  rel: 'vowel-harmony-two-way vowel-harmony-four-way apostrophe-proper-nouns',
};
