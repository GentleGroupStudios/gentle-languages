const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-spatial-nouns', level: 'A2', cat: 'postpositions',
  t: 'Spatial nouns: önünde, arkasında, yanında, arasında // Raumnomen: önünde, arkasında, yanında, arasında // Prostorne imenice: önünde, arkasında, yanında, arasında', tr: 'Yer bildiren isimler',
  e: {
    en: `## "In front of", "behind", "next to" are nouns

Turkish has no prepositions like *in front of*. It uses **nouns** for positions: *ön* (front), *arka* (back), *yan* (side), *üst* (top), *alt* (bottom), *iç* (inside), *dış* (outside), *karşı* (opposite), *ara* (space between), *etraf* (surroundings).

### The pattern: X-(n)In + spatial noun + -(s)I + case
| | |
|---|---|
| banka**nın** ön**ü**n**de** | in front of the bank |
| okul**un** arka**sı**n**da** | behind the school |
| ev**in** yan**ı**n**da** | next to the house |
| masa**nın** üst**ü**n**de** | on the table |
| park**ın** karşı**sı**n**da** | opposite the park |
| iki bina**nın** ara**sı**n**da** | between two buildings |

The **n** before the case is the buffer used after the 3rd-person possessive (-I/-sI).

### Three cases = three meanings
| case | meaning | example |
|---|---|---|
| **-DA** | where? | *Evin önünde bekliyorum.* (I'm waiting in front of the house.) |
| **-(y)A** | where to? | *Arabayı evin önüne park et.* (Park the car in front of the house.) |
| **-DAn** | from where / past | *Evin önünden geçtim.* (I went past the house.) |

### With pronouns
*benim yanımda* (next to me), *senin arkanda* (behind you), *onun önünde*, *bizim aramızda* (between us).

### Short forms
In everyday speech the genitive is often dropped with buildings: *okul yanında, ev önünde*. Learn the full form first.`,
    de: `## „Vor“, „hinter“, „neben“ sind Nomen

Das Türkische hat keine Präpositionen wie *vor* oder *neben*. Es verwendet **Nomen**: *ön* (Vorderseite), *arka* (Rückseite), *yan* (Seite), *üst* (Oberseite), *alt* (Unterseite), *iç* (Innere), *karşı* (Gegenüber), *ara* (Zwischenraum), *etraf* (Umgebung).

### Muster: X-(n)In + Raumnomen + -(s)I + Fall
*bankanın önünde* (vor der Bank), *okulun arkasında* (hinter der Schule), *evin yanında* (neben dem Haus), *masanın üstünde* (auf dem Tisch), *parkın karşısında* (gegenüber dem Park), *iki binanın arasında* (zwischen zwei Gebäuden).

### Drei Fälle – wie im Deutschen Dativ/Akkusativ!
| Fall | Bedeutung | Beispiel |
|---|---|---|
| **-DA** | wo? | *Evin önünde bekliyorum.* (vor **dem** Haus) |
| **-(y)A** | wohin? | *Arabayı evin önüne park et.* (vor **das** Haus) |
| **-DAn** | woher / vorbei | *Evin önünden geçtim.* (am Haus vorbei) |

### Mit Pronomen
*benim yanımda* (neben mir), *senin arkanda* (hinter dir), *bizim aramızda* (zwischen uns).`,
    bs: `## „Ispred“, „iza“, „pored“ su imenice

Turski nema prijedloge kao *ispred* ili *pored*. Koristi **imenice**: *ön* (prednja strana), *arka* (stražnja strana), *yan* (strana), *üst* (gornja strana), *alt* (donja strana), *iç* (unutrašnjost), *karşı* (suprotna strana), *ara* (prostor između), *etraf* (okolina).

### Obrazac: X-(n)In + prostorna imenica + -(s)I + padež
*bankanın önünde* (ispred banke), *okulun arkasında* (iza škole), *evin yanında* (pored kuće), *masanın üstünde* (na stolu), *parkın karşısında* (preko puta parka), *iki binanın arasında* (između dvije zgrade).

### Tri padeža – kao bosanski lokativ/akuzativ!
| padež | značenje | primjer |
|---|---|---|
| **-DA** | gdje? | *Evin önünde bekliyorum.* (Čekam ispred kuće.) |
| **-(y)A** | kamo? | *Arabayı evin önüne park et.* (Parkiraj auto ispred kuće.) |
| **-DAn** | odakle / pored | *Evin önünden geçtim.* (Prošao sam pored kuće.) |

### Sa zamjenicama
*benim yanımda* (pored mene), *senin arkanda* (iza tebe), *bizim aramızda* (među nama).`,
  },
  rules: [
    ['Genitive + spatial noun + possessive + case // Genitiv + Raumnomen + Possessiv + Fall // Genitiv + prostorna imenica + posvojni nastavak + padež', 'The n before -DA/-(y)A/-DAn is a buffer. // Das n vor dem Fall ist ein Bindelaut. // n ispred padeža je spojni glas.', [
      ['Eczane postanenin karşısında.', 'The pharmacy is opposite the post office. // Die Apotheke ist gegenüber der Post. // Apoteka je preko puta pošte.'],
      ['Kedi kanepenin altında uyuyor.', 'The cat is sleeping under the sofa. // Die Katze schläft unter dem Sofa. // Mačka spava ispod kauča.'],
    ]],
    ['Where / where to / from where // wo / wohin / woher // gdje / kamo / odakle', '-DA / -(y)A / -DAn on the spatial noun. // Fall am Raumnomen. // Padež na prostornoj imenici.', [
      ['Çantayı masanın üstüne koydum.', 'I put the bag on the table. // Ich habe die Tasche auf den Tisch gelegt. // Stavio sam torbu na sto.'],
      ['Köprünün altından geçiyoruz.', 'We\'re going under the bridge. // Wir fahren unter der Brücke durch. // Prolazimo ispod mosta.'],
    ]],
  ],
  mist: [
    ['bankanın önde', 'bankanın önünde', 'Add the possessive + n: ön-ü-n-de. // Possessiv + n hinzufügen. // Dodaj posvojni nastavak + n.'],
    ['evin yanıda', 'evin yanında', 'Buffer n before the case. // Bindelaut n. // Spojno n.'],
    ['önünde bankanın', 'bankanın önünde', 'The reference noun comes first. // Bezugswort zuerst. // Imenica na koju se odnosi ide prva.'],
  ],
  x: [
    Z('affix_exercise', 'Okulun ön___ bekliyorum. · Arabayı evin yan___ park et. · Parkın iç___ geçtik.', ['ünde :: ünde,üne,ünden', 'ına :: ına,ında,ından', 'inden :: inden,inde,ine']),
    M('word_matching', [['önünde', 'in front of // vor // ispred'], ['arkasında', 'behind // hinter // iza'], ['yanında', 'next to // neben // pored'], ['karşısında', 'opposite // gegenüber // preko puta'], ['arasında', 'between // zwischen // između']]),
    I('translate_sentence', 'Translate: The café is between the bank and the hotel. // Übersetze: Das Café ist zwischen der Bank und dem Hotel. // Prevedi: Kafić je između banke i hotela.', 'Kafe bankayla otelin arasında.|Kafe banka ile otelin arasında.|Kafe, banka ile otelin arasında.'),
  ],
  rel: 'locative-case dative-case ablative-case genitive-case possessive-suffixes postpositions-basic suffix-ki',
};
